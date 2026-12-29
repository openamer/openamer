import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/th'

// th — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const th = defineLocale({
  common: {
    apply: 'นำไปใช้',
    back: 'ย้อนกลับ',
    save: 'บันทึก',
    saving: 'กำลังบันทึก…',
    cancel: 'ยกเลิก',
    change: 'เปลี่ยน',
    choose: 'เลือก',
    clear: 'ล้าง',
    close: 'ปิด',
    collapse: 'ย่อ',
    confirm: 'ยืนยัน',
    connect: 'เชื่อมต่อ',
    connecting: 'กำลังเชื่อมต่อ',
    continue: 'ดำเนินการต่อ',
    copied: 'คัดลอกแล้ว',
    copy: 'คัดลอก',
    copyFailed: 'คัดลอกไม่สำเร็จ',
    delete: 'ลบ',
    docs: 'เอกสาร',
    done: 'เสร็จสิ้น',
    error: 'ข้อผิดพลาด',
    expand: 'ขยาย',
    failed: 'ล้มเหลว',
    formatJson: 'จัดรูปแบบ JSON',
    free: 'ฟรี',
    loading: 'กำลังโหลด…',
    notSet: 'ยังไม่ได้ตั้งค่า',
    refresh: 'รีเฟรช',
    remove: 'เอาออก',
    replace: 'แทนที่',
    retry: 'ลองอีกครั้ง',
    run: 'เรียกใช้',
    send: 'ส่ง',
    set: 'ตั้งค่า',
    skip: 'ข้าม',
    update: 'อัปเดต',
    tryHint: term => `ลอง “${term}”`,
    on: 'เปิด',
    off: 'ปิด'
  },
  fileMenu: {
    revealFinder: 'แสดงใน Finder',
    revealExplorer: 'แสดงใน File Explorer',
    revealFileManager: 'เปิดโฟลเดอร์ที่มีไฟล์นี้',
    revealInSidebar: 'แสดงในแผนผังไฟล์',
    copyPath: 'คัดลอกพาธ',
    copyRelativePath: 'คัดลอกพาธสัมพัทธ์',
    rename: 'เปลี่ยนชื่อ…',
    delete: 'ลบ',
    renameTitle: 'เปลี่ยนชื่อ',
    renameLabel: 'ชื่อใหม่',
    deleteTitle: name => `ลบ ${name}?`,
    deleteBody: 'จะถูกย้ายไปที่ถังขยะ — กู้คืนได้จากที่นั่น',
    pathCopied: 'คัดลอกพาธแล้ว'
  },
  boot: {
    ready: 'OpenAmer Desktop พร้อมใช้งาน',
    desktopBootFailedWithMessage: message => `บูตเดสก์ท็อปล้มเหลว: ${message}`,
    steps: {
      connectingGateway: 'กำลังเชื่อมต่อเกตเวย์เดสก์ท็อป',
      loadingSettings: 'กำลังโหลดการตั้งค่า OpenAmer',
      loadingSessions: 'กำลังโหลดเซสชันล่าสุด',
      startingDesktopConnection: 'กำลังเริ่มการเชื่อมต่อเดสก์ท็อป',
      startingOpenAmerDesktop: 'กำลังเริ่ม OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'กระบวนการพื้นหลังของ OpenAmer จบการทำงาน',
      backgroundExitedDuringStartup: 'กระบวนการพื้นหลังของ OpenAmer จบลงระหว่างการเริ่มต้น',
      backendStopped: 'แบ็กเอนด์หยุดทำงาน',
      desktopBootFailed: 'บูตเดสก์ท็อปล้มเหลว',
      gatewayConnectionLost: 'การเชื่อมต่อเกตเวย์ขาดหาย',
      gatewaySignInRequired: 'ต้องลงชื่อเข้าใช้เกตเวย์',
      ipcBridgeUnavailable: 'สะพาน IPC ของเดสก์ท็อปใช้ไม่ได้'
    },
    failure: {
      title: 'OpenAmer เริ่มทำงานไม่ได้',
      description:
        'เกตเวย์พื้นหลังไม่สามารถเริ่มได้ ลองขั้นตอนกู้คืนด้านล่างหนึ่งข้อ ไม่มีอะไรที่นี่ลบแชทหรือการตั้งค่าของคุณ',
      remoteTitle: 'ต้องลงชื่อเข้าใช้เกตเวย์ระยะไกล',
      remoteDescription:
        'เซสชันเกตเวย์ระยะไกลของคุณหมดอายุ ลงชื่อเข้าใช้อีกครั้งเพื่อเชื่อมต่อใหม่ ไม่มีอะไรที่นี่ลบแชทหรือการตั้งค่าของคุณ',
      retry: 'ลองอีกครั้ง',
      repairInstall: 'ซ่อมแซมการติดตั้ง',
      useLocalGateway: 'ใช้เกตเวย์ภายในเครื่อง',
      gatewaySettings: 'การตั้งค่าเกตเวย์',
      back: 'ย้อนกลับ',
      openLogs: 'เปิดล็อก',
      repairHint: 'การซ่อมแซมจะรันตัวติดตั้งอีกครั้ง และอาจใช้เวลาสักครู่บนเครื่องใหม่',
      remoteSignInHint: signInLabel =>
        `ออกจากเซสชันเบราว์เซอร์ระยะไกลที่บันทึกไว้ แล้วเปิด ${signInLabel} ใช้ "ใช้เกตเวย์ภายในเครื่อง" เพื่อสลับไปยังแบ็กเอนด์ในตัว`,
      signOutAndSignIn: 'ออกจากระบบและเข้าสู่ระบบ',
      remoteFailureHint: 'ตรวจสอบ URL และการลงชื่อเข้าใช้ในการตั้งค่าเกตเวย์ หรือสลับไปยังเกตเวย์ภายในเครื่อง',
      hideRecentLogs: 'ซ่อนล็อกล่าสุด',
      showRecentLogs: 'แสดงล็อกล่าสุด',
      signedInTitle: 'เข้าสู่ระบบแล้ว',
      signedInMessage: 'กำลังเชื่อมต่อกับเกตเวย์ระยะไกลอีกครั้ง…',
      signInIncompleteTitle: 'การเข้าสู่ระบบไม่สมบูรณ์',
      signInIncompleteMessage: 'หน้าต่างลงชื่อเข้าใช้ปิดก่อนการยืนยันตัวตนเสร็จสิ้น',
      signInFailed: 'การเข้าสู่ระบบล้มเหลว',
      signInToRemoteGateway: 'ลงชื่อเข้าใช้เกตเวย์ระยะไกล',
      signInWithProvider: provider => `เข้าสู่ระบบด้วย ${provider}`,
      identityProvider: 'ผู้ให้บริการยืนยันตัวตนของคุณ'
    }
  },
  notifications: {
    region: 'การแจ้งเตือน',
    hide: 'ซ่อน',
    show: 'แสดง',
    more: count => `${count} อีก ${count === 1 ? 'การแจ้งเตือน' : 'การแจ้งเตือน'}`,
    clearAll: 'ล้างทั้งหมด',
    dismiss: 'ปิดการแจ้งเตือน',
    details: 'รายละเอียด',
    copyDetail: 'คัดลอกรายละเอียด',
    copyDetailFailed: 'คัดลอกรายละเอียดการแจ้งเตือนไม่สำเร็จ',
    backendOutOfDateTitle: 'แบ็กเอนด์เก่าเกินไป',
    backendOutOfDateMessage:
      'แบ็กเอนด์ OpenAmer ของคุณเก่ากว่าบิลด์เดสก์ท็อปนี้และอาจทำงานไม่ถูกต้อง อัปเดตเพื่อให้ตรงกัน',
    installMethodUnsupportedTitle: 'วิธีติดตั้งที่ไม่รองรับ',
    updateOpenAmer: 'อัปเดต OpenAmer',
    updateReadyTitle: 'อัปเดตพร้อมแล้ว',
    updateReadyMessage: count =>
      `${count} การเปลี่ยนแปลงใหม่${count === 1 ? 'การเปลี่ยนแปลง' : 'การเปลี่ยนแปลง'} พร้อมใช้งาน.`,
    seeWhatsNew: 'ดูสิ่งใหม่',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ต้องการ ELEVENLABS_API_KEY',
      elevenLabsRejectedKey: 'ElevenLabs ปฏิเสธคีย์ API (401)',
      gatewayAuthFailed: 'การยืนยันตัวตนเกตเวย์ล้มเหลว — ตรวจสอบ API_SERVER_KEY ของคุณ',
      methodNotAllowed: 'แบ็กเอนด์เดสก์ท็อปปฏิเสธคำขอนั้น (405 Method Not Allowed) ลองรีสตาร์ท OpenAmer Desktop',
      microphonePermission: 'สิทธิ์ไมโครโฟนถูกปฏิเสธ',
      openaiRejectedApiKey: 'OpenAI ปฏิเสธคีย์ API',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ปฏิเสธคีย์ API (${status} invalid_api_key)`,
      openaiTtsNeedsKey: 'OpenAI TTS ต้องการ VOICE_TOOLS_OPENAI_KEY หรือ OPENAI_API_KEY'
    },
    voice: {
      configureSpeechToText: 'กำหนดค่าการแปลงเสียงพูดเป็นข้อความเพื่อใช้โหมดเสียง',
      couldNotStartSession: 'เริ่มเซสชันเสียงไม่ได้',
      microphoneAccessDenied: 'การเข้าถึงไมโครโฟนถูกปฏิเสธ',
      microphoneConstraintsUnsupported: 'อุปกรณ์นี้ไม่รองรับข้อจำกัดของไมโครโฟน',
      microphoneFailed: 'ไมโครโฟนล้มเหลว',
      microphoneInUse: 'ไมโครโฟนถูกใช้โดยแอปอื่นอยู่',
      microphonePermissionDenied: 'สิทธิ์ไมโครโฟนถูกปฏิเสธ',
      microphoneStartFailed: 'เริ่มการบันทึกไมโครโฟนไม่ได้',
      microphoneUnsupported: 'รันไทม์นี้ไม่รองรับการบันทึกไมโครโฟน',
      noMicrophone: 'ไม่พบไมโครโฟน',
      noSpeechDetected: 'ไม่พบเสียงพูด',
      playbackFailed: 'การเล่นเสียงล้มเหลว',
      recordingFailed: 'การบันทึกเสียงล้มเหลว',
      transcriptionFailed: 'การแปลงเสียงเป็นข้อความล้มเหลว',
      transcriptionUnavailable: 'การแปลงเสียงเป็นข้อความยังไม่พร้อมใช้งาน',
      tryRecordingAgain: 'ลองบันทึกอีกครั้ง',
      unavailable: 'เสียงไม่พร้อมใช้งาน'
    },
    native: {
      approvalTitle: 'ต้องได้รับอนุมัติ',
      approveAction: 'อนุมัติ',
      rejectAction: 'ปฏิเสธ',
      inputTitle: 'ต้องการข้อมูลนำเข้า',
      inputBody: 'OpenAmer กำลังรอคำตอบของคุณ',
      turnDoneTitle: 'OpenAmer เสร็จสิ้นแล้ว',
      turnDoneBody: 'คำตอบพร้อมแล้ว',
      turnErrorTitle: 'รอบนี้ล้มเหลว',
      backgroundDoneTitle: 'งานพื้นหลังเสร็จสิ้น',
      backgroundFailedTitle: 'งานพื้นหลังล้มเหลว',
      creditsTitle: 'เครดิต'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `กำลังเรนเดอร์ด้วยซอฟต์แวร์ — ตรวจพบจอภาพระยะไกล (${reason}) ปิดการเร่งความเร็ว GPU เพื่อป้องกันการกะพริบ`
  },
  billingBlock: {
    titleOpenamer: 'เครดิต OpenAmer หมด',
    titleProvider: provider => `เครดิตหมด — ${provider}`,
    fallbackMessage: 'บัญชีของคุณหมดเครดิต เพิ่มเครดิตเพื่อใช้งานต่อ',
    openBilling: 'เปิดการเรียกเก็บเงิน',
    addCredits: 'เพิ่มเครดิต',
    dismiss: 'ปิด'
  },
  titlebar: {
    hideSidebar: 'ซ่อนแถบข้าง',
    showSidebar: 'แสดงแถบข้าง',
    search: 'ค้นหา',
    searchTitle: 'ค้นหาเซสชัน มุมมอง และการกระทำ',
    swapSidebarSides: 'สลับด้านแถบข้าง',
    swapSidebarSidesTitle: 'สลับด้านของเซสชันและเบราว์เซอร์ไฟล์',
    hideRightSidebar: 'ซ่อนแถบข้างขวา',
    showRightSidebar: 'แสดงแถบข้างขวา',
    muteHaptics: 'ปิดเสียงสัมผัส',
    unmuteHaptics: 'เปิดเสียงสัมผัส',
    openSettings: 'เปิดการตั้งค่า',
    openStarmap: 'เปิดกราฟความจำ',
    openKeybinds: 'แป้นพิมพ์ลัด',
    layoutEditor: 'ตัวแก้ไขเลย์เอาต์',
    layoutEditorTitle: 'ตัวแก้ไขเลย์เอาต์ — Cmd/Ctrl+คลิกจะรีเซ็ตเลย์เอาต์',
    minimize: 'ย่อ',
    maximize: 'ขยาย',
    closeWindow: 'ปิด'
  },
  keybinds: {
    title: 'แป้นพิมพ์ลัด',
    subtitle: open => `คลิกแป้นพิมพ์ลัดเพื่อผูกใหม่ · ${open} เปิดแผงนี้อีกครั้ง`,
    search: 'ค้นหาแป้นพิมพ์ลัด…',
    rebind: 'ผูกใหม่',
    reset: 'รีเซ็ตเป็นค่าเริ่มต้น',
    resetAll: 'รีเซ็ตทั้งหมด',
    pressKey: 'กดปุ่ม…',
    set: 'ตั้งค่า',
    conflictWith: label => `ผูกไว้กับ “${label}” ด้วย`,
    categories: {
      composer: 'การเขียน',
      profiles: 'โปรไฟล์',
      session: 'เซสชัน',
      navigation: 'การนำทาง',
      view: 'มุมมอง'
    },
    actions: {
      'keybinds.openPanel': 'เปิดแป้นพิมพ์ลัด',
      'nav.commandPalette': 'เปิดแผงคำสั่ง',
      'nav.commandCenter': 'เปิดศูนย์คำสั่ง',
      'nav.settings': 'เปิดการตั้งค่า',
      'nav.profiles': 'เปิดโปรไฟล์',
      'nav.skills': 'เปิดทักษะ',
      'nav.messaging': 'เปิดการส่งข้อความ',
      'nav.artifacts': 'เปิดอาร์ติแฟกต์',
      'nav.cron': 'เปิดงานที่ตั้งเวลาไว้',
      'nav.agents': 'เปิดเอเจนต์',
      'session.new': 'เซสชันใหม่',
      'session.newTab': 'แท็บเซสชันใหม่',
      'session.newWindow': 'หน้าต่างใหม่',
      'session.next': 'เซสชันถัดไป',
      'session.prev': 'เซสชันก่อนหน้า',
      'session.slot.1': 'สลับไปยังเซสชันล่าสุด 1',
      'session.slot.2': 'สลับไปยังเซสชันล่าสุด 2',
      'session.slot.3': 'สลับไปยังเซสชันล่าสุด 3',
      'session.slot.4': 'สลับไปยังเซสชันล่าสุด 4',
      'session.slot.5': 'สลับไปยังเซสชันล่าสุด 5',
      'session.slot.6': 'สลับไปยังเซสชันล่าสุด 6',
      'session.slot.7': 'สลับไปยังเซสชันล่าสุด 7',
      'session.slot.8': 'สลับไปยังเซสชันล่าสุด 8',
      'session.slot.9': 'สลับไปยังเซสชันล่าสุด 9',
      'session.focusSearch': 'ค้นหาเซสชัน',
      'session.togglePin': 'ปักหมุด / เลิกปักหมุดเซสชันปัจจุบัน',
      'workspace.newWorktree': 'เวิร์กทรีใหม่',
      'composer.focus': 'โฟกัสช่องเขียน',
      'composer.modelPicker': 'เปิดตัวเลือกโมเดล',
      'composer.voice': 'เริ่ม / หยุดการสนทนาด้วยเสียง',
      'view.toggleSidebar': 'สลับแถบด้านข้างเซสชัน',
      'view.toggleRightSidebar': 'สลับตัวเรียกดูไฟล์',
      'view.toggleReview': 'สลับบานหน้าต่างตรวจทาน',
      'view.showFiles': 'แสดงเบราว์เซอร์ไฟล์',
      'view.showTerminal': 'สลับเทอร์มินัล',
      'view.newTerminal': 'เทอร์มินัลใหม่',
      'view.nextTerminal': 'เทอร์มินัลถัดไป',
      'view.prevTerminal': 'เทอร์มินัลก่อนหน้า',
      'view.closeTerminal': 'ปิดเทอร์มินัล',
      'view.terminalSelection': 'ส่งส่วนที่เลือกในเทอร์มินัลไปยังคอมโพเซอร์',
      'view.closeTab': 'ปิดแท็บ',
      'view.reopenTab': 'เปิดแท็บที่ปิดไปอีกครั้ง',
      'view.flipPanes': 'สลับด้านแถบด้านข้าง',
      'appearance.toggleMode': 'สลับโหมดสว่าง / มืด',
      'profile.default': 'สลับไปยังโปรไฟล์เริ่มต้น',
      'profile.switch.1': 'สลับไปยังโปรไฟล์ 1',
      'profile.switch.2': 'สลับไปยังโปรไฟล์ 2',
      'profile.switch.3': 'สลับไปยังโปรไฟล์ 3',
      'profile.switch.4': 'สลับไปยังโปรไฟล์ 4',
      'profile.switch.5': 'สลับไปยังโปรไฟล์ 5',
      'profile.switch.6': 'สลับไปยังโปรไฟล์ 6',
      'profile.switch.7': 'สลับไปยังโปรไฟล์ 7',
      'profile.switch.8': 'สลับไปยังโปรไฟล์ 8',
      'profile.switch.9': 'สลับไปยังโปรไฟล์ 9',
      'profile.switch.10': 'สลับไปยังโปรไฟล์ 10',
      'profile.switch.11': 'สลับไปยังโปรไฟล์ 11',
      'profile.switch.12': 'สลับไปยังโปรไฟล์ 12',
      'profile.switch.13': 'สลับไปยังโปรไฟล์ 13',
      'profile.switch.14': 'สลับไปยังโปรไฟล์ 14',
      'profile.switch.15': 'สลับไปยังโปรไฟล์ 15',
      'profile.switch.16': 'สลับไปยังโปรไฟล์ 16',
      'profile.switch.17': 'สลับไปยังโปรไฟล์ 17',
      'profile.switch.18': 'สลับไปยังโปรไฟล์ 18',
      'profile.next': 'โปรไฟล์ถัดไป',
      'profile.prev': 'โปรไฟล์ก่อนหน้า',
      'profile.toggleAll': 'สลับมุมมองทุกโปรไฟล์',
      'profile.create': 'สร้างโปรไฟล์',
      'composer.send': 'ส่งข้อความ',
      'composer.newline': 'แทรกบรรทัดใหม่',
      'composer.steer': 'ควบคุมเทิร์นที่กำลังทำงาน',
      'composer.queue': 'จัดคิวข้อความ',
      'composer.sendQueued': 'ส่งเทิร์นถัดไปในคิว',
      'composer.mention': 'อ้างอิงไฟล์ โฟลเดอร์ URL',
      'composer.slash': 'พาเลตคำสั่งสแลช',
      'composer.help': 'ช่วยเหลือด่วน',
      'composer.history': 'สลับป็อปโอเวอร์ / ประวัติ',
      'composer.cancel': 'ปิดป็อปโอเวอร์ · ยกเลิกการรัน'
    }
  },
  language: {
    label: 'ภาษา',
    description: 'เลือกภาษาของอินเทอร์เฟซเดสก์ท็อป',
    saving: 'กำลังบันทึกภาษา…',
    saveError: 'อัปเดตภาษาล้มเหลว',
    switchTo: 'เปลี่ยนภาษา',
    searchPlaceholder: 'ค้นหาภาษา…',
    noResults: 'ไม่พบภาษา'
  },
  settings: {
    closeSettings: 'ปิดการตั้งค่า',
    exportConfig: 'ส่งออกการกำหนดค่า',
    importConfig: 'นำเข้าการกำหนดค่า',
    resetToDefaults: 'รีเซ็ตเป็นค่าเริ่มต้น',
    resetConfirm: 'รีเซ็ตการตั้งค่าทั้งหมดเป็นค่าเริ่มต้นของ OpenAmer?',
    exportFailed: 'การส่งออกล้มเหลว',
    resetFailed: 'การรีเซ็ตล้มเหลว',
    nav: {
      providers: 'ผู้ให้บริการ',
      providerAccounts: 'บัญชี',
      providerApiKeys: 'คีย์ API',
      providerCustomEndpoints: 'จุดปลายทางแบบกำหนดเอง',
      gateway: 'เกตเวย์',
      apiKeys: 'เครื่องมือและคีย์',
      keybinds: 'แป้นพิมพ์ลัด',
      keysTools: 'เครื่องมือ',
      keysSettings: 'การตั้งค่า',
      mcp: 'MCP',
      archivedChats: 'แชทที่เก็บถาวร',
      about: 'เกี่ยวกับ',
      billing: 'การเรียกเก็บเงิน',
      notifications: 'การแจ้งเตือน',
      plugins: 'ปลั๊กอิน',
      groups: {
        chat: 'แชตและคำตอบ',
        connect: 'การเข้าถึงและคีย์',
        behavior: 'พฤติกรรม',
        surface: 'อินเทอร์เฟซ',
        system: 'ระบบ'
      },
      appearanceViews: {
        display: 'การแสดงผล',
        language: 'ภาษา',
        pet: 'คู่หู',
        theme: 'ธีม'
      },
      modelViews: {
        main: 'โมเดลหลัก',
        fallback: 'โมเดลสำรอง',
        auxiliary: 'โมเดลเสริม',
        subagents: 'เอเจนต์ย่อย',
        moa: 'การผสมผสานเอเจนต์'
      }
    },
    plugins: {
      title: 'ปลั๊กอินเดสก์ท็อป',
      blurb:
        'ส่วนขยาย UI ที่โหลดเข้าแอปนี้ — มาพร้อมบิลด์ หรือวางในโฟลเดอร์ desktop-plugins (รวมถึงตัวที่ OpenAmer เขียน) การปิดใช้งานจะถอดปลั๊กอินทันทีและคงอยู่หลังรีสตาร์ต',
      count: n => `${n} ติดตั้งแล้ว`,
      openFolder: 'เปิดโฟลเดอร์ปลั๊กอิน',
      rescan: 'สแกนใหม่',
      reveal: 'แสดงในตัวจัดการไฟล์',
      enable: 'เปิดใช้งาน',
      disable: 'ปิดใช้งาน',
      failed: 'ล้มเหลว',
      empty: 'ยังไม่มีปลั๊กอินเดสก์ท็อปที่ติดตั้ง',
      kinds: {
        bundled: 'มาพร้อมแอป',
        disk: 'บนดิสก์',
        runtime: 'รันไทม์'
      },
      manage: 'จัดการปลั๊กอินของเอเจนต์'
    },
    notifications: {
      title: 'การแจ้งเตือน',
      intro:
        'การแจ้งเตือนเดสก์ท็อปแบบเนทีฟ แยกจากทอสต์ในแอป การตั้งค่าเหล่านี้เป็นแบบเฉพาะอุปกรณ์ — แต่ละคอมพิวเตอร์จะเก็บการตั้งค่าของตัวเอง',
      enableAll: 'เปิดการแจ้งเตือน',
      enableAllDesc: 'สวิตช์หลัก ปิดสิ่งนี้เพื่อปิดการแจ้งเตือนทั้งหมดด้านล่าง',
      focusedHint: 'การแจ้งเตือนเมื่อทำงานเสร็จจะแสดงเฉพาะเมื่อ OpenAmer อยู่เบื้องหลัง',
      kinds: {
        approval: {
          label: 'ต้องอนุมัติ',
          description: 'มีคำสั่งรอให้คุณอนุมัติหรือปฏิเสธ'
        },
        input: {
          label: 'ต้องป้อนข้อมูล',
          description: 'OpenAmer ถามคำถามหรือต้องการรหัสผ่านหรือข้อมูลลับ'
        },
        turnDone: {
          label: 'คำตอบพร้อมแล้ว',
          description: 'รอบการทำงานเสร็จสิ้นขณะ OpenAmer อยู่เบื้องหลัง'
        },
        turnError: {
          label: 'รอบการทำงานล้มเหลว',
          description: 'รอบการทำงานสิ้นสุดด้วยข้อผิดพลาด'
        },
        backgroundDone: {
          label: 'งานเบื้องหลังเสร็จสิ้น',
          description: 'คำสั่งเทอร์มินัลที่ทำงานเบื้องหลังเสร็จสมบูรณ์'
        },
        credits: {
          label: 'การแจ้งเตือนเครดิต',
          description: 'การเข้าถึงเครดิตถูกหยุดชั่วคราวหรือกลับมาใช้งานแล้ว'
        }
      },
      test: 'ส่งการแจ้งเตือนทดสอบ',
      testTitle: 'OpenAmer',
      testBody: 'การแจ้งเตือนทำงานปกติ',
      testSent: 'ส่งทดสอบแล้ว หากไม่มีอะไรปรากฏ ให้ตรวจสอบสิทธิ์การแจ้งเตือนของระบบปฏิบัติการและโฟกัส/ห้ามรบกวน',
      testUnsupported: 'ระบบนี้ไม่รองรับการแจ้งเตือนแบบเนทีฟ',
      completionSoundTitle: 'เสียงเมื่อเสร็จสิ้น',
      completionSoundDesc: 'เล่นเมื่อเอเจนต์จบเทิร์น เลือกพรีเซ็ตและพรีวิวได้ที่นี่',
      completionSoundPreview: 'พรีวิว'
    },
    sections: {
      model: 'โมเดล',
      chat: 'แชท',
      appearance: 'รูปลักษณ์',
      workspace: 'พื้นที่ทำงาน',
      safety: 'ความปลอดภัย',
      memory: 'ความจำและบริบท',
      voice: 'เสียง',
      advanced: 'ขั้นสูง'
    },
    searchPlaceholder: {
      about: 'เกี่ยวกับ OpenAmer Desktop',
      config: 'ค้นหาการตั้งค่า...',
      gateway: 'การเชื่อมต่อเกตเวย์...',
      keys: 'ค้นหาคีย์ API...',
      mcp: 'ค้นหาเซิร์ฟเวอร์ MCP...',
      sessions: 'ค้นหาเซสชันที่เก็บถาวร...'
    },
    modeOptions: {
      light: {
        label: 'สว่าง',
        description: 'พื้นผิวสว่าง'
      },
      dark: {
        label: 'มืด',
        description: 'พื้นที่แสงต่ำ'
      },
      system: {
        label: 'ระบบ',
        description: 'ตามรูปลักษณ์ของ OS'
      }
    },
    appearance: {
      title: 'รูปลักษณ์',
      intro: 'นี่คือการตั้งค่าการแสดงผลเฉพาะเดสก์ท็อป โหมดควบคุมความสว่าง ธีมควบคุมพาเลตสีเน้นและสไตล์พื้นผิวแชท',
      colorMode: 'โหมดสี',
      colorModeDesc: 'เลือกโหมดคงที่ หรือให้ OpenAmer ตามการตั้งค่าระบบ',
      toolViewTitle: 'การแสดงการเรียกเครื่องมือ',
      toolViewDesc: 'โหมดผลิตภัณฑ์ซ่อนข้อมูลดิบของเครื่องมือ โหมดเทคนิคแสดงข้อมูลเข้า/ออกเต็มรูปแบบ',
      uiScaleTitle: 'มาตราส่วน UI',
      uiScaleDesc: (percent: number) =>
        `ปรับขนาดข้อความและตัวควบคุมทั่วทั้งแอป Cmd/Ctrl +, - และ 0 ก็ใช้ได้ ปัจจุบัน: ${percent}%`,
      translucencyTitle: 'ความโปร่งใสของหน้าต่าง',
      translucencyDesc: 'เห็นเดสก์ท็อปของคุณผ่านหน้าต่างทั้งหมด เฉพาะ macOS และ Windows',
      backdropTitle: 'พื้นหลังแชท',
      backdropDesc: 'ภาพรูปปั้นจางๆ ด้านหลังบทสนทนา',
      embedsTitle: 'เนื้อหาฝังตัว',
      embedsDesc:
        'พรีวิวโหลดจากเว็บไซต์บุคคลที่สาม (YouTube, X, …) ถามจะแสดงตัวแทนจนกว่าคุณจะอนุญาตแต่ละรายการ เสมอจะโหลดอัตโนมัติ ปิดจะคงลิงก์ธรรมดา',
      embedsAsk: 'ถาม',
      embedsAlways: 'เสมอ',
      embedsOff: 'ปิด',
      embedsReset: (count: number) => `รีเซ็ต ${count} อนุญาต ${count === 1 ? 'บริการ' : 'บริการ'}`,
      product: 'ผลิตภัณฑ์',
      productDesc: 'กิจกรรมเครื่องมือที่เป็นมิตรพร้อมสรุปกระชับ',
      technical: 'เทคนิค',
      technicalDesc: 'รวมอาร์กิวเมนต์/ผลลัพธ์ดิบและรายละเอียดระดับต่ำ',
      themeTitle: 'ธีม',
      themeDesc: 'เฉพาะพาเลตเดสก์ท็อป โหมดที่เลือกจะใช้ทับด้านบน',
      themeProfileNote: profile => `บันทึกไว้สำหรับโปรไฟล์ ${profile} — แต่ละโปรไฟล์เก็บธีมของตัวเอง`,
      installTitle: 'ติดตั้งจาก VS Code',
      installDesc:
        'วาง ID ส่วนขยาย Marketplace (เช่น dracula-theme.theme-dracula) เพื่อแปลงธีมสีของมันเป็นพาเลตเดสก์ท็อป',
      installPlaceholder: 'ผู้เผยแพร่.ส่วนขยาย',
      installButton: 'ติดตั้ง',
      installing: 'กำลังติดตั้ง…',
      installError: 'ไม่สามารถติดตั้งธีมนั้นได้',
      installed: name => `ติดตั้ง “${name}” แล้ว`,
      removeTheme: 'เอาธีมออก',
      importedBadge: 'นำเข้าแล้ว',
      pet: {
        title: 'สัตว์เลี้ยง',
        intro:
          'รับเลี้ยงมาสคอต petdex แบบแอนิเมชันที่ลอยอยู่เหนือแอปและตอบสนองต่อสิ่งที่ OpenAmer กำลังทำ — วิ่งขณะเครื่องมือทำงาน ฉลองเมื่อสำเร็จ และงอนเมื่อเกิดข้อผิดพลาด',
        restartHint:
          'สัตว์เลี้ยงต้องรีสตาร์ตสักครั้ง — แอปที่กำลังรันเริ่มทำงานก่อนเพิ่มฟีเจอร์นี้ ออกและเปิด OpenAmer ใหม่ แล้วกลับมาที่นี่',
        on: 'เปิด',
        off: 'ปิด',
        scaleTitle: 'ขนาด',
        scaleDesc: 'ปรับขนาดมาสคอตที่ลอยอยู่ มีผลทุกที่ทันที',
        roamTitle: 'เดินเล่น',
        roamDesc: 'ให้สัตว์เลี้ยงเดินไปทั่วหน้าต่างเองขณะไม่ได้ใช้งาน',
        chooseTitle: 'เลือกสัตว์เลี้ยง',
        chooseDesc: 'เมื่อเลือกแล้วจะติดตั้ง (หากจำเป็น) และเปิดใช้งาน',
        searchPlaceholder: 'ค้นหาสัตว์เลี้ยง…',
        unreachable: 'ไม่สามารถเชื่อมต่อแกลเลอรี petdex ได้ ตรวจสอบการเชื่อมต่อแล้วเปิดหน้านี้ใหม่',
        noMatch: query => `ไม่พบสัตว์เลี้ยงที่ตรงกับ "${query}"`,
        installedTag: 'ติดตั้งแล้ว',
        generatedTag: 'สร้างขึ้น',
        countCapped: (cap, total) => `แสดง ${cap} จาก ${total} — พิมพ์เพื่อกรอง`,
        count: n => `${n} สัตว์เลี้ยง ${n === 1 ? 'สัตว์เลี้ยง' : 'สัตว์เลี้ยง'}.`,
        uninstall: name => `ถอนการติดตั้ง ${name}`,
        delete: name => `ลบ ${name}`,
        deleteTitle: name => `ลบ ${name}?`,
        deleteBody: 'การดำเนินการนี้จะลบสัตว์เลี้ยงอย่างถาวร — ไม่สามารถติดตั้งใหม่ได้',
        deleteConfirm: 'ลบ',
        rename: name => `เปลี่ยนชื่อ ${name}`,
        renameTitle: 'เปลี่ยนชื่อสัตว์เลี้ยง',
        renamePlaceholder: 'ตั้งชื่อสัตว์เลี้ยงของคุณ',
        renameSave: 'บันทึก',
        exportPet: name => `ส่งออก ${name}`,
        adoptFailed: slug => `ไม่สามารถรับเลี้ยง ${slug}`,
        uninstallFailed: slug => `ไม่สามารถถอนการติดตั้ง ${slug}`,
        renameFailed: slug => `ไม่สามารถเปลี่ยนชื่อ ${slug}`,
        exportFailed: slug => `ไม่สามารถส่งออก ${slug}`,
        noneAvailable: 'ไม่มีสัตว์เลี้ยงให้เปิดในขณะนี้',
        turnOnFailed: 'ไม่สามารถเปิดสัตว์เลี้ยงได้',
        turnOffFailed: 'ไม่สามารถปิดสัตว์เลี้ยงได้'
      },
      themeDescriptions: {
        cyberpunk: 'เขียวนีออนบนพื้นดำ — เทอร์มินัลเมทริกซ์',
        ember: 'แดงอุ่นและสำริด — บรรยากาศเหมือนโรงตีเหล็ก',
        midnight: 'สีน้ำเงินม่วงเข้มพร้อมโทนเย็น',
        mono: 'ระดับเทาสะอาด — เรียบง่ายและกระชับ',
        openamer: 'โทนกลางแบบแก้วพร้อมสีน้ำเงิน OpenAmer',
        'openamer-2026': 'เทากลาง ปุ่มสีดำเกือบดำ ช่องพิมพ์แบบเม็ดยา — มาตรฐานปี 2026',
        slate: 'สีน้ำเงินสไลต์เย็น — ธีมสำหรับนักพัฒนาแบบกระชับ',
        'openamer-2027': 'แคนวาสกระดาษแบบหลายชั้น สีดำออบซิเดียน สัญญาณสีน้ำเงินหนึ่งจุด — มาตรฐานปี 2027'
      },
      themeSearchPlaceholder: 'ค้นหาธีมของคุณหรือ VS Code Marketplace…',
      themeMarketplaceTag: 'จาก VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer เดสก์ท็อป',
      version: value => `เวอร์ชัน ${value}`,
      versionUnavailable: 'เวอร์ชันไม่พร้อมใช้งาน',
      updates: 'การอัปเดต',
      checkNow: 'ตรวจสอบตอนนี้',
      checking: 'กำลังตรวจสอบ…',
      seeWhatsNew: 'ดูสิ่งใหม่',
      updateNow: 'อัปเดตตอนนี้',
      releaseNotes: 'บันทึกประจำรุ่น',
      onLatest: 'คุณใช้เวอร์ชันล่าสุดแล้ว',
      installing: 'กำลังติดตั้งการอัปเดต',
      cantUpdate: 'บิลด์นี้ไม่สามารถอัปเดตตัวเองจากภายในแอปได้',
      cantReach: 'เข้าถึงเซิร์ฟเวอร์อัปเดตไม่ได้',
      tapCheck: 'แตะ "ตรวจสอบตอนนี้" เพื่อค้นหาการอัปเดต',
      updateReady: count =>
        `มีอัปเดตใหม่พร้อมใช้งาน (รวม ${count} การเปลี่ยนแปลง ${count === 1 ? 'การเปลี่ยนแปลง' : 'การเปลี่ยนแปลง'}).`,
      lastChecked: age => `ตรวจสอบล่าสุด ${age}`,
      justNowSuffix: ' · เมื่อสักครู่',
      automaticUpdates: 'การอัปเดตอัตโนมัติ',
      automaticUpdatesDesc: 'OpenAmer ตรวจสอบการอัปเดตอัตโนมัติในพื้นหลัง และแจ้งคุณเมื่อพร้อม',
      branchCommit: (branch, commit) => `สาขา ${branch} · คอมมิต ${commit}`,
      never: 'ไม่เคย',
      justNow: 'เมื่อสักครู่',
      minAgo: count => `${count} นาทีที่แล้ว`,
      hoursAgo: count => `${count} ชั่วโมงที่แล้ว`,
      daysAgo: count => `${count} วันที่แล้ว`
    },
    config: {
      none: 'ไม่มี',
      noneParen: '(ไม่มี)',
      builtinOnly: 'เฉพาะในตัว',
      notSet: 'ยังไม่ได้ตั้งค่า',
      commaSeparated: 'ค่าที่คั่นด้วยจุลภาค',
      loading: 'กำลังโหลดการกำหนดค่า OpenAmer...',
      emptyTitle: 'ไม่มีอะไรให้กำหนดค่า',
      emptyDesc: 'ส่วนนี้ไม่มีการตั้งค่าที่ปรับได้',
      failedLoad: 'โหลดการตั้งค่าไม่สำเร็จ',
      autosaveFailed: 'บันทึกอัตโนมัติไม่สำเร็จ',
      imported: 'นำเข้าการกำหนดค่าแล้ว',
      invalidJson: 'JSON การกำหนดค่าไม่ถูกต้อง',
      keepAwakeTitle: 'ทำให้คอมพิวเตอร์ไม่หลับ',
      keepAwakeDesc: 'ป้องกันไม่ให้เครื่องนี้หลับ เพื่อให้การรันระยะยาวหรือข้ามคืนดำเนินต่อได้ จอยังสามารถหรี่ลงได้'
    },
    credentials: {
      pasteKey: 'วางคีย์',
      pasteLabelKey: label => `วางคีย์ ${label}`,
      optional: 'ไม่บังคับ',
      enterValueFirst: 'กรอกค่าก่อน',
      couldNotSave: 'บันทึกข้อมูลรับรองไม่ได้',
      remove: 'ลบ',
      getKey: 'รับคีย์',
      saving: 'กำลังบันทึก'
    },
    envActions: {
      actionsFor: label => `การดำเนินการสำหรับ ${label}`,
      credentialActions: 'การดำเนินการข้อมูลรับรอง',
      manageInKeys: 'จัดการในคีย์ API',
      docs: 'เอกสาร',
      hideValue: 'ซ่อนค่า',
      revealValue: 'แสดงค่า',
      replace: 'แทนที่',
      set: 'ตั้งค่า',
      clear: 'ล้าง'
    },
    gateway: {
      loading: 'กำลังโหลดการตั้งค่าเกตเวย์...',
      unavailableTitle: 'การตั้งค่าเกตเวย์ไม่พร้อมใช้งาน',
      unavailableDesc: 'บริดจ์ IPC ของเดสก์ท็อปไม่เปิดเผยการตั้งค่าเกตเวย์',
      title: 'การเชื่อมต่อเกตเวย์',
      envOverride: 'การแทนที่ด้วย env',
      intro:
        'OpenAmer Desktop จะเริ่มเกตเวย์ภายในเครื่องของตนเองเป็นค่าเริ่มต้น ใช้เกตเวย์ระยะไกลเมื่อคุณต้องการให้แอปนี้ควบคุมแบ็กเอนด์ OpenAmer ที่ทำงานอยู่แล้วบนเครื่องอื่นหรือหลังพร็อกซีที่เชื่อถือได้ เลือกโปรไฟล์ด้านล่างเพื่อกำหนดโฮสต์ระยะไกลของตัวเอง',
      appliesTo: 'ใช้กับ',
      allProfiles: 'ทุกโปรไฟล์',
      defaultConnection: 'การเชื่อมต่อเริ่มต้นสำหรับทุกโปรไฟล์ที่ไม่มีการแทนที่ของตนเอง',
      profileConnection: profile =>
        `การเชื่อมต่อที่ใช้เฉพาะเมื่อ “${profile}” เป็นโปรไฟล์ที่ใช้งานอยู่ เลือก ใช้เกตเวย์เริ่มต้น เพื่อลบการแทนที่ของโปรไฟล์นี้`,
      envOverrideTitle: 'ตัวแปรสภาพแวดล้อมกำลังควบคุมเซสชันเดสก์ท็อปนี้',
      envOverrideDesc:
        'ยกเลิกการตั้งค่า OPENAMER_DESKTOP_REMOTE_URL และ OPENAMER_DESKTOP_REMOTE_TOKEN เพื่อใช้การตั้งค่าที่บันทึกไว้ด้านล่าง',
      modeTitle: 'โหมดการเชื่อมต่อ',
      localTitle: 'เกตเวย์ภายในเครื่อง',
      localDesc: 'เริ่มแบ็กเอนด์ OpenAmer ส่วนตัวบน localhost นี่คือค่าเริ่มต้นและทำงานแบบออฟไลน์',
      inheritTitle: 'ใช้เกตเวย์เริ่มต้น',
      inheritDesc: 'ลบการแทนที่ของโปรไฟล์นี้ แล้วใช้การเชื่อมต่อเริ่มต้น',
      remoteTitle: 'เกตเวย์ระยะไกล',
      remoteDesc: 'เชื่อมต่อเชลล์เดสก์ท็อปนี้กับแบ็กเอนด์ OpenAmer ระยะไกล',
      remoteAuthHint: 'เกตเวย์ที่โฮสต์ใช้ OAuth หรือชื่อผู้ใช้และรหัสผ่าน ส่วนเกตเวย์ที่โฮสต์เองอาจใช้โทเค็นเซสชัน',
      cloudTitle: 'OpenAmer คลาวด์',
      cloudDesc: 'ลงชื่อเข้าใช้ OpenAmer Cloud ครั้งเดียว แล้วเลือกเอเจนต์ในบัญชีของคุณ — ไม่ต้องวาง URL',
      cloudSignInTitle: 'OpenAmer คลาวด์',
      cloudSignIn: 'ลงชื่อเข้าใช้ OpenAmer Cloud',
      cloudSignedIn: 'ลงชื่อเข้าใช้ OpenAmer Cloud แล้ว',
      cloudNeedsSignIn: 'ลงชื่อเข้าใช้ OpenAmer Cloud เพื่อค้นหาเอเจนต์ในบัญชีของคุณ',
      cloudSignedInDesc: 'คุณลงชื่อเข้าใช้แล้ว เลือกเอเจนต์ด้านล่าง เซสชันจะรีเฟรชอัตโนมัติ',
      cloudAgentsTitle: 'เอเจนต์ของคุณ',
      cloudOrgPickerTitle: 'เลือกองค์กร',
      cloudOrgSelect: 'เลือก',
      cloudOrgChange: 'เปลี่ยนองค์กร',
      cloudOrgRole: role => `บทบาท: ${role}`,
      cloudLoadingAgents: 'กำลังโหลดเอเจนต์ของคุณ…',
      cloudNoAgents: {
        before: 'ไม่พบเอเจนต์ในบัญชีนี้ สร้างเอเจนต์ใน ',
        linkText: 'พอร์ทัล OpenAmer',
        after: ', แล้วรีเฟรช'
      },
      cloudRefresh: 'รีเฟรช',
      cloudConnect: 'เชื่อมต่อ',
      cloudConnecting: 'กำลังเชื่อมต่อ…',
      cloudDiscoverFailed: 'โหลดเอเจนต์ OpenAmer Cloud ของคุณไม่ได้',
      cloudConnectFailed: 'เชื่อมต่อกับเอเจนต์นั้นไม่ได้',
      cloudSignInFailed: 'ลงชื่อเข้าใช้ OpenAmer คลาวด์ไม่สำเร็จ',
      cloudSignedOutTitle: 'ออกจากระบบ OpenAmer คลาวด์แล้ว',
      cloudSignedOutMessage: 'ล้างเซสชัน OpenAmer คลาวด์แล้ว',
      cloudConnectedTitle: 'เชื่อมต่อแล้ว',
      cloudConnectedPill: 'เชื่อมต่อแล้ว',
      cloudConnectedTo: name => `เชื่อมต่อกับ ${name} แล้ว`,
      cloudAgentProvisioning: 'กำลังจัดเตรียม…',
      cloudStatusLabel: status => `สถานะ: ${status}`,
      remoteUrlTitle: 'URL ระยะไกล',
      remoteUrlDesc: 'Base URL สำหรับแบ็กเอนด์แดชบอร์ดระยะไกล รองรับคำนำหน้าเส้นทาง เช่น /openamer',
      probing: 'กำลังตรวจสอบวิธีรับรองความถูกต้องของเกตเวย์นี้…',
      probeError: 'ยังเข้าถึงเกตเวย์นี้ไม่ได้ ตรวจสอบ URL — วิธีรับรองความถูกต้องจะแสดงเมื่อเกตเวย์ตอบสนอง',
      signedIn: 'ลงชื่อเข้าใช้แล้ว',
      signIn: 'ลงชื่อเข้าใช้',
      signOut: 'ออกจากระบบ',
      signInWith: provider => `ลงชื่อเข้าใช้ด้วย ${provider}`,
      authTitle: 'การรับรองความถูกต้อง',
      authSignedInPassword: 'เกตเวย์นี้ใช้ชื่อผู้ใช้และรหัสผ่าน คุณลงชื่อเข้าใช้แล้ว เซสชันจะรีเฟรชอัตโนมัติ',
      authSignedInOauth: 'เกตเวย์นี้ใช้ OAuth คุณลงชื่อเข้าใช้แล้ว เซสชันจะรีเฟรชอัตโนมัติ',
      authNeedsPassword: 'เกตเวย์นี้ใช้ชื่อผู้ใช้และรหัสผ่าน ลงชื่อเข้าใช้เพื่ออนุญาตแอปเดสก์ท็อปนี้',
      authNeedsOauth: provider => `เกตเวย์นี้ใช้ OAuth ลงชื่อเข้าใช้ด้วย${provider}เพื่ออนุญาตแอปเดสก์ท็อปนี้`,
      tokenTitle: 'โทเค็นเซสชัน',
      tokenDesc:
        'โทเค็นเซสชันของแดชบอร์ดที่ใช้สำหรับการเข้าถึง REST และ WebSocket เว้นว่างไว้เพื่อใช้โทเค็นที่บันทึกไว้',
      existingToken: value => `โทเค็นที่มีอยู่ ${value}`,
      savedToken: 'บันทึกแล้ว',
      pasteSessionToken: 'วางโทเค็นเซสชัน',
      testRemote: 'ทดสอบระยะไกล',
      saveForRestart: 'บันทึกสำหรับการรีสตาร์ทครั้งถัดไป',
      saveAndReconnect: 'บันทึกและเชื่อมต่อใหม่',
      diagnostics: 'การวินิจฉัย',
      diagnosticsDesc: 'แสดง desktop.log ในตัวจัดการไฟล์ — มีประโยชน์เมื่อเกตเวย์เริ่มทำงานไม่สำเร็จ',
      openLogs: 'เปิดบันทึก',
      incompleteTitle: 'เกตเวย์ระยะไกลไม่สมบูรณ์',
      incompleteSignIn: 'ป้อน URL ระยะไกลและลงชื่อเข้าใช้ก่อนสลับไปยังโหมดระยะไกล',
      incompleteToken: 'ป้อน URL ระยะไกลและโทเค็นเซสชันก่อนสลับไปยังโหมดระยะไกล',
      incompleteSignInTest: 'ป้อน URL ระยะไกลและลงชื่อเข้าใช้ก่อนทดสอบ',
      incompleteTokenTest: 'ป้อน URL ระยะไกลและโทเค็นเซสชันก่อนทดสอบ',
      enterUrlFirst: 'ป้อน URL ระยะไกลก่อน',
      restartingTitle: 'กำลังรีสตาร์ทการเชื่อมต่อเกตเวย์',
      savedTitle: 'บันทึกการตั้งค่าเกตเวย์แล้ว',
      restartingMessage: 'OpenAmer Desktop จะเชื่อมต่อใหม่โดยใช้การตั้งค่าที่บันทึกไว้ — เชลล์จะยังเปิดอยู่',
      savedMessage: 'บันทึกไว้สำหรับการรีสตาร์ทครั้งถัดไป',
      connectedTo: (baseUrl, version) => `เชื่อมต่อกับ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'เข้าถึงเกตเวย์ระยะไกลได้',
      signedOutTitle: 'ออกจากระบบแล้ว',
      signedOutMessage: 'ล้างเซสชันเกตเวย์ระยะไกลแล้ว',
      failedLoad: 'โหลดการตั้งค่าเกตเวย์ไม่สำเร็จ',
      signInFailed: 'เข้าสู่ระบบไม่สำเร็จ',
      signOutFailed: 'ออกจากระบบไม่สำเร็จ',
      testFailed: 'ทดสอบเกตเวย์ระยะไกลไม่สำเร็จ',
      applyFailed: 'ไม่สามารถใช้การตั้งค่าเกตเวย์ได้',
      saveFailed: 'ไม่สามารถบันทึกการตั้งค่าเกตเวย์ได้',
      sshTitle: 'เชื่อมต่อผ่าน SSH',
      sshDesc:
        'OpenAmer จะถูกรันบนรีโมทผ่าน SSH และส่งต่อมายังแอปนี้ โดยที่คุณไม่ต้องเริ่มการทำงานหรือเปิดพอร์ตเอง จำเป็นต้องมีการเข้าถึง SSH แบบใช้คีย์ที่ใช้งานได้',
      sshTrustHint:
        'โฮสต์คีย์แรกที่ได้รับจะถูกเชื่อถือและปักหมุดไว้ หากมีการเปลี่ยนแปลงในภายหลังการเชื่อมต่อจะถูกปฏิเสธ',
      sshHostTitle: 'โฮสต์',
      sshHostDesc: 'user@host หรือนามแฝงโฮสต์จาก ~/.ssh/config',
      sshHostPick: 'เลือกโฮสต์…',
      sshHostPickTitle: 'โฮสต์',
      sshHostPickDesc: 'นามแฝงโฮสต์จาก ~/.ssh/config หรือเลือก Custom เพื่อพิมพ์เอง',
      sshHostCustom: 'Custom (พิมพ์เอง)…',
      sshUserTitle: 'ผู้ใช้',
      sshUserDesc: 'ว่างไว้ = ใช้ ~/.ssh/config หรือผู้ใช้ปัจจุบัน',
      sshUserPlaceholder: 'จาก ~/.ssh/config',
      sshPortTitle: 'พอร์ต',
      sshPortDesc: 'ว่างไว้ = 22 หรือพอร์ตใน ~/.ssh/config',
      sshKeyTitle: 'ไฟล์ระบุตัวตน',
      sshKeyDesc: 'เส้นทางคีย์ส่วนตัว ว่างไว้ = ใช้ ssh-agent หรือ ~/.ssh/config',
      sshOpenAmerPathTitle: 'เส้นทาง OpenAmer (ไม่บังคับ)',
      sshOpenAmerPathDesc: 'เส้นทางเต็มไปยังไบนารี openamer บนรีโมท ว่างไว้ = ตรวจหาอัตโนมัติ',
      sshOpenAmerPathPlaceholder: 'ตรวจหาอัตโนมัติ',
      sshTestConnection: 'ทดสอบ SSH',
      sshConnect: 'เชื่อมต่อ',
      sshButtonsHint: 'การบันทึกจะมีผลในการเปิดใช้งานครั้งถัดไป การเชื่อมต่อจะทำการเชื่อมต่อใหม่ทันที',
      sshReachable: (host, platform) => `เข้าถึงได้: ${host} (${platform}) — พบ OpenAmer`,
      sshIncompleteHost: 'กรอกโฮสต์ SSH ก่อนเชื่อมต่อ',
      sshErrUnreachable: 'ไม่สามารถเข้าถึงโฮสต์นั้นผ่าน SSH ได้ ตรวจสอบโฮสต์ พอร์ต และเครือข่ายของคุณ',
      sshErrAuth:
        'การยืนยันตัวตน SSH ไม่สำเร็จ โหลดคีย์ของคุณเข้า ssh-agent (ssh-add) หรือตั้งค่า IdentityFile ใน ~/.ssh/config — OpenAmer รัน ssh แบบไม่โต้ตอบ',
      sshErrHostKey:
        'คีย์โฮสต์มีการเปลี่ยนแปลงตั้งแต่การเชื่อมต่อครั้งล่าสุด ตรวจสอบว่าเป็นสิ่งที่คาดไว้ แล้วรัน ssh-keygen -R <host> และเชื่อมต่อใหม่',
      sshErrNotInstalled:
        'OpenAmer ยังไม่ได้ติดตั้งบนโฮสต์ระยะไกล ติดตั้งที่นั่น (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) หรือตั้งค่าเส้นทาง OpenAmer',
      sshErrPlatform:
        'แพลตฟอร์มระยะไกลไม่รองรับ โหมด SSH ของ OpenAmer Desktop รองรับโฮสต์ระยะไกล Linux, macOS และ Windows',
      sshErrTimeout: 'การเชื่อมต่อ SSH หมดเวลา โฮสต์อาจไม่สามารถเข้าถึงได้หรืออยู่ในโหมดสลีป',
      sshErrUpdateRequired: 'อัปเดต OpenAmer บนโฮสต์ระยะไกลก่อนเชื่อมต่อด้วย Desktop SSH',
      sshErrUnknown: 'การเชื่อมต่อ SSH ล้มเหลว'
    },
    keys: {
      loading: 'กำลังโหลดคีย์ API และข้อมูลรับรอง...',
      failedLoad: 'โหลดคีย์ API ไม่สำเร็จ',
      empty: 'ยังไม่มีการกำหนดค่าในหมวดนี้'
    },
    mcp: {
      loading: 'กำลังโหลดเซิร์ฟเวอร์ MCP...',
      failedLoad: 'โหลดการกำหนดค่า MCP ไม่สำเร็จ',
      nameRequiredTitle: 'ต้องระบุชื่อ',
      nameRequiredMessage: 'กำหนดคีย์การกำหนดค่าให้เซิร์ฟเวอร์ MCP นี้',
      objectRequired: 'การกำหนดค่าเซิร์ฟเวอร์ต้องเป็นออบเจ็กต์ JSON',
      invalidJson: 'JSON ของ MCP ไม่ถูกต้อง',
      saveFailed: 'บันทึกไม่สำเร็จ',
      removeFailed: 'ลบไม่สำเร็จ',
      gatewayUnavailableTitle: 'เกตเวย์ไม่พร้อมใช้งาน',
      gatewayUnavailableMessage: 'เชื่อมต่อเกตเวย์ใหม่ก่อนโหลด MCP ใหม่',
      reloadedTitle: 'โหลดเครื่องมือ MCP ใหม่แล้ว',
      reloadedMessage: 'สคีมาเครื่องมือใหม่จะมีผลกับรอบสนทนาใหม่',
      reloadFailed: 'โหลด MCP ใหม่ไม่สำเร็จ',
      savedTitle: 'บันทึกเซิร์ฟเวอร์ MCP แล้ว',
      savedMessage: name => `${name} จะมีผลหลังโหลด MCP ใหม่`,
      newServer: 'เซิร์ฟเวอร์ใหม่',
      reload: 'โหลด MCP ใหม่',
      reloading: 'กำลังโหลดใหม่...',
      emptyTitle: 'ไม่มีเซิร์ฟเวอร์ MCP',
      emptyDesc: 'เพิ่มเซิร์ฟเวอร์ stdio หรือ HTTP เพื่อเปิดใช้เครื่องมือ MCP',
      disabled: 'ปิดใช้งาน',
      editServer: 'แก้ไขเซิร์ฟเวอร์',
      name: 'ชื่อ',
      serverJson: 'เซิร์ฟเวอร์ JSON',
      remove: 'ลบ',
      saveServer: 'บันทึกเซิร์ฟเวอร์',
      test: 'ทดสอบการเชื่อมต่อ',
      testing: 'กำลังทดสอบ...',
      testOk: count =>
        `เชื่อมต่อแล้ว — มี ${count} เครื่องมือ ${count === 1 ? 'เครื่องมือ' : 'เครื่องมือ'} พร้อมใช้งาน`,
      testFailed: 'เชื่อมต่อไม่สำเร็จ',
      enableServer: name => `เปิดใช้งาน ${name}`,
      disableServer: name => `ปิดใช้งาน ${name}`,
      serverEnabled: name => `เปิดใช้ ${name} แล้ว — มีผลกับเซสชันใหม่`,
      serverDisabled: name => `ปิดใช้ ${name} แล้ว — มีผลกับเซสชันใหม่`,
      toggleFailed: name => `สลับ ${name} ไม่สำเร็จ`,
      tabServers: 'เซิร์ฟเวอร์',
      tabCatalog: 'แค็ตตาล็อก',
      catalogLoading: 'กำลังโหลดแคตตาล็อก MCP...',
      catalogLoadFailed: 'โหลดแคตตาล็อก MCP ไม่สำเร็จ',
      catalogEmpty: 'ไม่มีรายการในแคตตาล็อก',
      catalogInstalled: 'ติดตั้งแล้ว',
      catalogEnabled: 'เปิดใช้งานแล้ว',
      catalogNeedsInstall: 'ต้องบิลด์',
      catalogInstall: 'ติดตั้ง',
      catalogInstalling: 'กำลังติดตั้ง...',
      catalogInstallStarted: name => `กำลังติดตั้ง ${name}... จะมีผลกับเซสชันใหม่เมื่อเสร็จ`,
      catalogInstallFailed: name => `ติดตั้ง ${name} ไม่สำเร็จ`,
      catalogEnvPrompt: name => `${name} ต้องใช้ข้อมูลรับรอง`,
      catalogEnvRequired: 'กรอกค่าที่จำเป็นก่อนติดตั้ง',
      capabilitySummary: (tools, prompts, resources) =>
        `เปิดใช้งาน ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} แล้ว`,
      statusConnecting: 'กำลังเชื่อมต่อ…',
      statusNeedsAuth: 'ต้องยืนยันตัวตน',
      statusError: 'ข้อผิดพลาด',
      statusOff: 'ปิด',
      allServers: 'เซิร์ฟเวอร์ทั้งหมด',
      authenticatedTitle: 'ยืนยันตัวตนแล้ว',
      authenticatedMessage: (server, count) => `${server}: ${count} รายการเครื่องมือ`,
      waitingForBrowser: 'กำลังรอเบราว์เซอร์…',
      authenticate: 'ยืนยันตัวตน',
      unsavedConnect: 'ยังไม่บันทึก — บันทึก mcp.json เพื่อเชื่อมต่อ',
      enableTool: tool => `เปิดใช้งาน ${tool}`,
      disableTool: tool => `ปิดใช้งาน ${tool}`,
      noOutput: 'ยังไม่มีเอาต์พุต'
    },
    model: {
      loading: 'กำลังโหลดการกำหนดค่าโมเดล...',
      appliesDesc: 'มีผลกับเซสชันใหม่ ใช้ตัวเลือกโมเดลในช่องเขียนเพื่อสลับโมเดลของแชทที่ใช้งานอยู่',
      provider: 'ผู้ให้บริการ',
      model: 'โมเดล',
      applying: 'กำลังใช้งาน...',
      defaultsLabel: 'ค่าเริ่มต้น',
      reasoning: 'การให้เหตุผล',
      reasoningOff: 'ปิด',
      defaultsFailed: 'บันทึกค่าเริ่มต้นของโมเดลไม่สำเร็จ',
      auxiliaryTitle: 'โมเดลเสริม',
      resetAllToMain: 'รีเซ็ตทั้งหมดเป็นโมเดลหลัก',
      auxiliaryDesc: 'งานช่วยเหลือจะใช้โมเดลหลักเป็นค่าเริ่มต้น กำหนดโมเดลเฉพาะให้งานใด ๆ เพื่อแทนที่',
      setToMain: 'ตั้งเป็นโมเดลหลัก',
      change: 'เปลี่ยน',
      autoUseMain: 'อัตโนมัติ · ใช้โมเดลหลัก',
      providerDefault: '(ค่าเริ่มต้นผู้ให้บริการ)',
      fallbackAdd: 'เพิ่มตัวสำรอง',
      fallbackEmpty: 'ไม่มีโมเดลสำรอง — ใช้โมเดลเริ่มต้นเว้นแต่โมเดลนั้นล้มเหลว',
      notInCatalog: 'ไม่อยู่ในรายการโมเดลของผู้ให้บริการนี้ — การเรียกอาจเปลี่ยนไปใช้ตัวสำรอง',
      tasks: {
        vision: {
          label: 'การมองเห็น',
          hint: 'การวิเคราะห์ภาพ'
        },
        web_extract: {
          label: 'การดึงข้อมูลเว็บ',
          hint: 'การสรุปหน้า'
        },
        compression: {
          label: 'การบีบอัด',
          hint: 'การบีบอัดบริบท'
        },
        skills_hub: {
          label: 'ศูนย์ทักษะ',
          hint: 'ค้นหาทักษะ'
        },
        approval: {
          label: 'การอนุมัติ',
          hint: 'อนุมัติอัตโนมัติอัจฉริยะ'
        },
        mcp: {
          label: 'MCP',
          hint: 'การกำหนดเส้นทางเครื่องมือ MCP'
        },
        title_generation: {
          label: 'การสร้างชื่อเรื่อง',
          hint: 'ชื่อเรื่องเซสชัน'
        },
        curator: {
          label: 'ผู้คัดสรร',
          hint: 'การตรวจสอบการใช้ทักษะ'
        }
      },
      moaDesc:
        'ตั้งค่าพรีเซ็ตที่ตั้งชื่อไว้ ซึ่งจะแสดงเป็นโมเดลภายใต้ผู้ให้บริการ Mixture of Agents ตัวรวมคือโมเดลที่ทำงานจริง - เป็นผู้ดำเนินทุกขั้นตอนของวงรอบเครื่องมือ และค่าใช้จ่ายส่วนใหญ่ของการรันจะถูกคิดบัญชีกับผู้ให้บริการของมัน',
      staleAux: (count, names, provider) =>
        `${count} งานเสริม${count === 1 ? '' : 's'} (${names}) ยังทำงานบน ${provider} ไม่ใช่โมเดลหลักของคุณ`,
      otherProviders: 'ผู้ให้บริการอื่น',
      setDefault: 'ตั้งเป็นค่าเริ่มต้น',
      addPreset: 'เพิ่มพรีเซ็ต',
      addReference: 'เพิ่มโมเดลอ้างอิง',
      aggregator: 'ตัวรวม'
    },
    providers: {
      connectAccount: 'เชื่อมต่อบัญชี',
      haveApiKey: 'ใช้คีย์ API แทนหรือไม่?',
      intro:
        'ลงชื่อเข้าใช้ด้วยการสมัครสมาชิก — ไม่ต้องคัดลอกคีย์ API OpenAmer จะทำการลงชื่อเข้าใช้ผ่านเบราว์เซอร์ให้คุณที่นี่ในแอป',
      connected: 'เชื่อมต่อแล้ว',
      collapse: 'ย่อ',
      connectAnother: 'เชื่อมต่อผู้ให้บริการรายอื่น',
      otherProviders: 'ผู้ให้บริการอื่น',
      disconnect: 'ยกเลิกการเชื่อมต่อ',
      disconnectInTerminal: 'ยกเลิกการเชื่อมต่อ (เรียกใช้คำสั่งลบในเทอร์มินัล)',
      removeConfirm: provider => `ลบ ${provider} หรือไม่?`,
      removeExternalGeneric: provider => `${provider} จัดการผ่าน CLI ของตัวเอง — ให้ลบที่นั่น`,
      removeKeyManaged: provider => `${provider} กำหนดค่าจากคีย์ API ให้ลบจากคีย์ API`,
      removeTerminalConfirm: (provider, command) =>
        `ยกเลิกการเชื่อมต่อ ${provider} หรือไม่? การดำเนินการนี้จะเรียกใช้ "${command}" ในเทอร์มินัลเพื่อล้างข้อมูลรับรอง`,
      removeTerminalRunning: provider => `กำลังยกเลิกการเชื่อมต่อ ${provider} ในเทอร์มินัล…`,
      removedTitle: 'ลบบัญชีแล้ว',
      removedMessage: provider => `ลบ ${provider} แล้ว`,
      failedRemove: provider => `ไม่สามารถลบ ${provider}`,
      noProviderKeys: 'ไม่มีคีย์ API ของผู้ให้บริการ',
      searchKeys: 'ค้นหาผู้ให้บริการ…',
      noKeysMatch: 'ไม่มีผู้ให้บริการที่ตรงกับการค้นหา',
      localEndpoint: {
        title: 'ปลายทางภายในเครื่อง / กำหนดเอง',
        description: 'ชี้ OpenAmer ไปยังปลายทางใด ๆ ที่เข้ากันได้กับ OpenAI (Zyphra, vLLM, llama.cpp, Ollama ฯลฯ)'
      },
      loading: 'กำลังโหลดผู้ให้บริการ...'
    },
    sessions: {
      loading: 'กำลังโหลดเซสชันที่เก็บเข้าคลัง…',
      archivedTitle: 'เซสชันที่เก็บเข้าคลัง',
      archivedIntro:
        'แชทที่เก็บเข้าคลังจะถูกซ่อนจากแถบด้านข้างแต่ยังเก็บข้อความทั้งหมดไว้ Ctrl/⌘-คลิกแชทในแถบด้านข้างเพื่อเก็บเข้าคลัง',
      emptyArchivedTitle: 'ไม่มีรายการที่เก็บเข้าคลัง',
      emptyArchivedDesc: 'เก็บแชทเข้าคลังเพื่อซ่อนไว้ที่นี่',
      unarchive: 'นำออกจากคลัง',
      deletePermanently: 'ลบถาวร',
      messages: count => `${count} ${count === 1 ? 'ข้อความ' : 'ข้อความ'}`,
      restored: 'กู้คืนแล้ว',
      deleteConfirm: title => `ลบ "${title}" อย่างถาวรหรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้`,
      autoArchiveTitle: 'เก็บแชทที่ไม่ได้ใช้งานเข้าคลังอัตโนมัติ',
      autoArchiveDesc:
        'เก็บแชทที่ไม่ได้ใช้งานมาระยะหนึ่งเข้าคลังโดยอัตโนมัติ แชทที่ปักหมุดจะไม่ถูกเก็บเข้าคลัง และจะไม่มีการลบใด ๆ — แชทที่เก็บเข้าคลังจะย้ายมาที่นี่',
      autoArchiveDaysLabel: 'เก็บเข้าคลังหลังจาก',
      autoArchiveDaysUnit: 'วันโดยไม่มีการใช้งาน',
      autoArchiveFailed: 'อัปเดตการเก็บเข้าคลังอัตโนมัติไม่ได้',
      defaultDirTitle: 'โฟลเดอร์โปรเจกต์เริ่มต้น',
      defaultDirDesc:
        'เซสชันใหม่จะเริ่มในโฟลเดอร์นี้ เว้นแต่คุณจะเลือกโฟลเดอร์อื่น ปล่อยว่างไว้เพื่อใช้โฟลเดอร์บ้านของคุณ',
      defaultDirUpdated: 'อัปเดตไดเรกทอรีโปรเจกต์เริ่มต้นแล้ว — เริ่มแชทใหม่ (Ctrl/⌘+N) เพื่อให้มีผล',
      defaultsTo: label => `ค่าเริ่มต้นคือ ${label}`,
      change: 'เปลี่ยน',
      choose: 'เลือก',
      clear: 'ล้าง',
      notSet: 'ยังไม่ได้ตั้งค่า',
      failedLoad: 'ไม่สามารถโหลดเซสชันที่เก็บถาวรได้',
      unarchiveFailed: 'ยกเลิกการเก็บถาวรไม่สำเร็จ',
      deleteFailed: 'ลบไม่สำเร็จ',
      updateDirFailed: 'ไม่สามารถอัปเดตไดเรกทอรีเริ่มต้นได้',
      clearDirFailed: 'ไม่สามารถล้างไดเรกทอรีเริ่มต้นได้'
    },
    toolsets: {
      loadingConfig: 'กำลังโหลดการกำหนดค่า',
      savedTitle: 'บันทึกข้อมูลรับรองแล้ว',
      savedMessage: key => `อัปเดต ${key} แล้ว`,
      removedTitle: 'ลบข้อมูลรับรองแล้ว',
      removedMessage: key => `ลบ ${key} แล้ว`,
      failedSave: key => `บันทึก ${key} ไม่สำเร็จ`,
      failedRemove: key => `ลบ ${key} ไม่สำเร็จ`,
      failedReveal: key => `เปิดเผย ${key} ไม่สำเร็จ`,
      removeConfirm: key => `ลบ ${key} ออกจาก .env หรือไม่?`,
      set: 'ตั้งค่าแล้ว',
      notSet: 'ยังไม่ได้ตั้งค่า',
      selectedTitle: 'เลือกผู้ให้บริการแล้ว',
      selectedMessage: provider => `${provider} เปิดใช้งานแล้ว`,
      failedSelect: provider => `เลือก ${provider} ไม่สำเร็จ`,
      failedLoad: 'โหลดการกำหนดค่าเครื่องมือไม่สำเร็จ',
      noProviderOptions: 'ชุดเครื่องมือนี้ไม่มีตัวเลือกผู้ให้บริการ — เปิดใช้งานแล้วจะทำงานกับการตั้งค่าปัจจุบันของคุณ',
      noProviders: 'ขณะนี้ไม่มีผู้ให้บริการสำหรับชุดเครื่องมือนี้',
      ready: 'พร้อม',
      needsSignIn: 'ต้องลงชื่อเข้าใช้',
      needsSetup: 'ต้องตั้งค่า',
      openamerIncluded: 'รวมอยู่ในการสมัครสมาชิก OpenAmer — ลงชื่อเข้าใช้ OpenAmer Portal เพื่อเปิดใช้งาน',
      openamerAuthNeededTitle: 'ลงชื่อเข้าใช้ OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `บันทึก ${provider} แล้ว แต่จะไม่เปิดใช้งานจนกว่าคุณจะลงชื่อเข้าใช้ OpenAmer Portal`,
      openamerAuthSignIn: 'ลงชื่อเข้าใช้',
      openamerAuthDoneTitle: 'เชื่อมต่อ OpenAmer Portal แล้ว',
      openamerAuthDoneMessage: 'แบ็กเอนด์การสมัครสมาชิกของคุณเปิดใช้งานแล้ว',
      openamerAuthFailed: 'การลงชื่อเข้าใช้ OpenAmer Portal ไม่เสร็จสมบูรณ์',
      noApiKeyRequired: 'ไม่ต้องใช้คีย์ API',
      postSetupHint: step => `แบ็กเอนด์นี้ต้องติดตั้งครั้งเดียว (${step}) ทำงานบนเครื่องนี้ — อาจใช้เวลาสองสามนาที`,
      postSetupInstalledHint: 'ติดตั้งแล้ว เรียกใช้การตั้งค่าอีกครั้งเฉพาะเมื่อมีปัญหา',
      postSetupRun: 'เรียกใช้การตั้งค่า',
      postSetupRerun: 'เรียกใช้การตั้งค่าอีกครั้ง',
      postSetupInstalled: 'ติดตั้งแล้ว',
      postSetupRunning: 'กำลังติดตั้ง…',
      postSetupStarting: 'กำลังเริ่ม…',
      postSetupCompleteTitle: 'ตั้งค่าเสร็จสิ้น',
      postSetupCompleteMessage: step => `${step} ติดตั้งแล้ว`,
      postSetupErrorTitle: 'ตั้งค่าเสร็จสิ้นโดยมีข้อผิดพลาด',
      postSetupErrorMessage: step => `ตรวจสอบบันทึก ${step}`,
      postSetupFailed: step => `เรียกใช้การตั้งค่า ${step} ไม่สำเร็จ`,
      webSearchActive: backend => `ค้นหา: ${backend}`,
      webExtractActive: backend => `ดึงข้อมูล: ${backend}`,
      webCapabilityUnset: 'ยังไม่ได้ตั้งค่า',
      webUseForSearch: 'ใช้สำหรับค้นหา',
      webUseForExtract: 'ใช้สำหรับดึงข้อมูล',
      webUsedForSearch: 'แบ็กเอนด์ค้นหา',
      webUsedForExtract: 'แบ็กเอนด์ดึงข้อมูล',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} จัดการเว็บ ${capability} แล้ว`,
      failedSelectCapability: provider => `ตั้งค่า ${provider} ไม่สำเร็จ`,
      loadingModels: 'กำลังโหลดแค็ตตาล็อกโมเดล...',
      modelSectionTitle: 'โมเดล',
      modelCount: count => `${count} ${count === 1 ? 'โมเดล' : 'โมเดล'}`,
      modelInUse: 'กำลังใช้งาน',
      modelDefault: 'ค่าเริ่มต้น',
      modelInactiveHint: 'เลือกแบ็กเอนด์นี้ก่อนเพื่อเปลี่ยนโมเดล',
      modelSelectedTitle: 'เลือกโมเดลแล้ว',
      modelSelectedMessage: model => `${model} มีผลกับเซสชันใหม่`,
      failedSelectModel: model => `เลือก ${model} ไม่สำเร็จ`,
      terminalBackend: {
        sectionTitle: 'แบ็กเอนด์ที่ใช้รัน',
        loading: 'กำลังตรวจสอบแบ็กเอนด์ที่ใช้รัน…',
        failedLoad: 'โหลดแบ็กเอนด์เทอร์มินัลไม่ได้',
        ready: 'พร้อม',
        needsSetup: 'ต้องตั้งค่า',
        unavailable: 'ไม่พร้อมใช้งาน',
        inUse: 'กำลังใช้งาน',
        selectedTitle: 'เลือกแบ็กเอนด์แล้ว',
        selectedMessage: backend => `คำสั่งเทอร์มินัลจะรันผ่าน ${backend} มีผลกับเซสชันใหม่`,
        failedSelect: backend => `เลือก ${backend} ไม่สำเร็จ`,
        needsSetupHint: 'เลือกแบ็กเอนด์นี้ได้เลย — คำสั่งจะล้มเหลวจนกว่าจะตั้งค่าเสร็จ'
      }
    },
    customEndpoints: {
      title: 'เอนด์พอยต์กำหนดเอง',
      delete: 'ลบเอนด์พอยต์',
      emptyTitle: 'ไม่มีเอนด์พอยต์กำหนดเอง',
      emptyDesc: 'เพิ่มเอนด์พอยต์ที่เข้ากันได้กับ OpenAI ด้านล่าง',
      providerId: 'รหัสผู้ให้บริการ',
      endpointUrl: 'URL เอนด์พอยต์',
      defaultModel: 'โมเดลเริ่มต้น',
      apiKey: 'คีย์ API',
      useForNewChats: 'ใช้สำหรับแชทใหม่',
      discover: 'สำรวจโมเดล',
      newEndpoint: 'ปลายทางใหม่'
    },
    computerUse: {
      checking: 'กำลังตรวจสอบสถานะการใช้คอมพิวเตอร์…',
      installHint: 'ติดตั้งแบ็กเอนด์ cua-driver ด้านล่างเพื่อควบคุมเครื่องนี้',
      screenRecording: 'การบันทึกหน้าจอ',
      driverHealth: 'สุขภาพไดรเวอร์',
      ready: 'การใช้คอมพิวเตอร์พร้อมแล้ว สั่งเอเจนต์ให้จับภาพแอปและคลิกไปรอบ ๆ'
    },
    uninstall: {
      dangerZone: 'โซนอันตราย',
      confirm: 'ยืนยันการถอนการติดตั้ง',
      action: 'ถอนการติดตั้ง OpenAmer',
      guiTitle: 'ถอนการติดตั้งเฉพาะแชท GUI',
      guiDesc: 'ลบแอปเดสก์ท็อปนี้ ส่วนเอเจนต์ OpenAmer การตั้งค่าและแชทของคุณจะยังอยู่',
      guiConsequence: 'แชท GUI บนเดสก์ท็อป (แอปนี้และข้อมูล)',
      liteTitle: 'ถอนการติดตั้ง GUI + เอเจนต์ เก็บข้อมูลของฉันไว้',
      liteDesc: 'ลบแอปและเอเจนต์ OpenAmer แต่เก็บการตั้งค่า แชท และข้อมูลลับไว้สำหรับการติดตั้งใหม่ในอนาคต',
      liteConsequence: 'แชท GUI และเอเจนต์ OpenAmer (เก็บการตั้งค่า แชท และข้อมูลลับไว้)',
      fullTitle: 'ถอนการติดตั้งทุกอย่าง',
      fullDesc: 'ลบแอป เอเจนต์ และข้อมูลผู้ใช้ทั้งหมด - การตั้งค่า แชท งานตามกำหนด ข้อมูลลับ และบันทึก',
      fullConsequence: 'ทุกอย่าง - แชท GUI เอเจนต์ OpenAmer และการตั้งค่า แชท ข้อมูลลับ และบันทึกทั้งหมดของคุณ'
    },
    billingUi: {
      threshold: 'เกณฑ์',
      thresholdAria: 'เกณฑ์เติมอัตโนมัติ',
      reloadTo: 'เติมถึง',
      reloadToAria: 'จำนวนที่เติมอัตโนมัติถึง',
      turnOffQuestion: 'ปิดการเติมอัตโนมัติหรือไม่?',
      turnOff: 'ปิด',
      disable: 'ปิดใช้งาน',
      openVerification: 'เปิดหน้ายืนยัน',
      dismiss: 'ปิด',
      waiting: 'กำลังรอลิงก์ยืนยัน…',
      verifyToContinue: 'ยืนยันเพื่อดำเนินการต่อ',
      openPortal: 'เปิดพอร์ทัล',
      currentPlan: 'แพ็กเกจปัจจุบัน',
      scheduled: 'กำหนดไว้',
      downgrade: 'ลดระดับ',
      backToBilling: 'กลับไปหน้าการเรียกเก็บเงิน',
      plans: 'แพ็กเกจ',
      noPlans: 'ขณะนี้ไม่มีแพ็กเกจให้เปลี่ยนได้',
      tryAgain: 'ลองอีกครั้ง'
    },
    memoryProvider: {
      loadFailed: error => `โหลดการตั้งค่าผู้ให้บริการหน่วยความจำไม่สำเร็จ: ${error}`,
      retry: 'ลองใหม่',
      loading: 'กำลังโหลดการตั้งค่าผู้ให้บริการหน่วยความจำ...',
      settingsTitle: label => `${label} การตั้งค่า`,
      pillSet: label => `${label} ตั้งไว้แล้ว`,
      pillUnset: label => `${label} ยังไม่ได้ตั้งค่า`,
      fullConfig: 'การกำหนดค่าเต็มรูปแบบ…'
    }
  },
  skills: {
    tabSkills: 'ทักษะ',
    tabToolsets: 'เครื่องมือ',
    tabMcp: 'MCP',
    tabHub: 'เรียกดูฮับ',
    all: 'ทั้งหมด',
    searchSkills: 'ค้นหาทักษะ...',
    searchToolsets: 'ค้นหาเครื่องมือ...',
    refresh: 'รีเฟรชทักษะ',
    refreshing: 'กำลังรีเฟรชทักษะ',
    loading: 'กำลังโหลดความสามารถ...',
    noSkillsTitle: 'ไม่พบทักษะ',
    noSkillsDesc: 'ลองค้นหาให้กว้างขึ้นหรือเปลี่ยนหมวดหมู่',
    noToolsetsTitle: 'ไม่พบชุดเครื่องมือ',
    noToolsetsDesc: 'ลองใช้คำค้นที่กว้างขึ้น',
    noDescription: 'ไม่มีคำอธิบาย',
    configured: 'กำหนดค่าแล้ว',
    needsKeys: 'ต้องใช้คีย์',
    visionModelHint:
      'การมองเห็นใช้การกำหนดค่าโมเดลเสริมของคุณ — โมเดลที่รองรับภาพจะถูกเลือกที่นั่น ไม่ใช่กำหนดต่อผู้ให้บริการที่นี่',
    visionModelLink: 'เลือกโมเดลการมองเห็นในการตั้งค่า → โมเดล',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ชุดเครื่องมือที่เปิดใช้งาน`,
    configureToolset: label => `กำหนดค่า ${label}`,
    toggleToolset: label => `สลับชุดเครื่องมือ ${label}`,
    skillsLoadFailed: 'โหลดทักษะไม่สำเร็จ',
    toolsetsRefreshFailed: 'รีเฟรชชุดเครื่องมือไม่สำเร็จ',
    skillEnabled: 'เปิดใช้งานทักษะแล้ว',
    skillDisabled: 'ปิดใช้งานทักษะแล้ว',
    toolsetEnabled: 'เปิดใช้งานชุดเครื่องมือแล้ว',
    toolsetDisabled: 'ปิดใช้งานชุดเครื่องมือแล้ว',
    appliesToNewSessions: name => `${name} มีผลกับเซสชันใหม่`,
    failedToUpdate: name => `อัปเดต ${name} ไม่สำเร็จ`,
    sortMostUsed: 'ใช้มากที่สุด',
    sortAlpha: 'ก–ฮ',
    sortMostUsedDesc: '↓ ใช้มากที่สุด',
    sortLeastUsedAsc: '↑ ใช้น้อยที่สุด',
    enableAll: 'เปิดใช้งานทั้งหมด',
    disableAll: 'ปิดใช้งานทั้งหมด',
    disableUnused: 'ปิดใช้งานรายการที่ไม่ได้ใช้',
    bulkUpdated: count => `อัปเดต ${count} ${count === 1 ? 'ไอเท็ม' : 'ไอเท็ม'} สำหรับเซสชันใหม่.`,
    bulkNoChange: 'ไม่มีอะไรต้องเปลี่ยน',
    usageCount: count => `ใช้ ${count}×`,
    provenance: {
      agent: 'เรียนรู้แล้ว',
      bundled: 'ในตัว',
      hub: 'ฮับ'
    },
    emptyNoneFound: noun => `ไม่พบ ${noun}`,
    emptyNothingMatches: query => `ไม่มีรายการที่ตรงกับ “${query}”`,
    emptyNoneAvailable: noun => `ยังไม่มี ${noun} ให้ใช้`,
    changesApplyNewSessions: 'การเปลี่ยนแปลงมีผลกับเซสชันใหม่',
    skillUpdated: 'อัปเดตสกิลแล้ว',
    edit: 'แก้ไข',
    archive: 'เก็บถาวร',
    skillArchivedTitle: 'สกิลถูกเก็บถาวรแล้ว',
    skillArchivedMessage: 'กู้คืนได้ผ่าน openamer curator restore',
    hub: {
      searchPlaceholder: 'ค้นหาฮับสกิล',
      search: 'ค้นหา',
      searching: 'กำลังค้นหา...',
      connectingHubs: 'กำลังเชื่อมต่อฮับสกิล...',
      connectedHubs: 'ฮับที่เชื่อมต่อ:',
      featured: 'สกิลแนะนำ',
      landingHint: 'ค้นหาฮับเพื่อเรียกดูสกิลที่ติดตั้งได้จากดัชนีทางการ GitHub และแหล่งชุมชน',
      noResults: 'ไม่พบสกิลที่ตรงกันในฮับ',
      resultCount: (count, ms) =>
        `${count} ผลลัพธ์ ${count === 1 ? 'ผลลัพธ์' : 'ผลลัพธ์'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `หมดเวลา: ${sources}`,
      installed: 'ติดตั้งแล้ว',
      install: 'ติดตั้ง',
      installing: 'กำลังติดตั้ง...',
      uninstall: 'ถอนการติดตั้ง',
      uninstalling: 'กำลังถอนการติดตั้ง...',
      updateAll: 'ติดตั้งอัปเดตแล้ว',
      updating: 'กำลังอัปเดต...',
      preview: 'ตัวอย่าง',
      scan: 'สแกน',
      scanning: 'กำลังสแกน...',
      close: 'ปิด',
      files: 'ไฟล์',
      noReadme: 'สกิลนี้ไม่มีตัวอย่าง SKILL.md',
      trust: {
        builtin: 'ในตัว',
        trusted: 'เชื่อถือได้',
        community: 'ชุมชน'
      },
      verdictSafe: 'ปลอดภัย',
      verdictCaution: 'ระวัง',
      verdictDangerous: 'อันตราย',
      policyAllow: 'อนุญาตให้ติดตั้ง',
      policyAsk: 'ตรวจสอบก่อนติดตั้ง',
      policyBlock: 'การติดตั้งถูกบล็อกตามนโยบาย',
      findings: count => `${count} ข้อค้นพบ ${count === 1 ? 'ข้อค้นพบ' : 'ข้อค้นพบ'}`,
      noFindings: 'ไม่พบปัญหาด้านความปลอดภัย',
      installStarted: name => `กำลังติดตั้ง ${name}...`,
      uninstallStarted: name => `กำลังถอนการติดตั้ง ${name}...`,
      updateStarted: 'กำลังอัปเดตสกิลที่ติดตั้ง...',
      actionFailed: 'ดำเนินการกับสกิลไม่สำเร็จ',
      actionLog: 'บันทึกการดำเนินการ',
      loadFailed: 'โหลดศูนย์รวมสกิลไม่สำเร็จ',
      previewFailed: 'แสดงตัวอย่างสกิลไม่สำเร็จ',
      scanFailed: 'สแกนความปลอดภัยไม่สำเร็จ',
      searchFailed: 'ค้นหาศูนย์รวมไม่สำเร็จ'
    },
    tabPlugins: 'ปลั๊กอิน',
    searchPlugins: 'ค้นหาปลั๊กอิน...',
    pluginsCount: n => `ปลั๊กอิน ${n} รายการ`,
    pluginsEmptyTitle: 'ไม่พบปลั๊กอิน',
    pluginsEmptyDesc: 'ติดตั้งจาก Git repository ด้านบน — ปลั๊กอินของเอเจนต์จะยังไม่ทำงานจนกว่าจะถูกเปิดใช้งาน',
    pluginsNoMatch: 'ไม่พบปลั๊กอินที่ตรงกับการค้นหานี้',
    pluginsLoadFailed: 'ไม่สามารถโหลดปลั๊กอินได้',
    pluginsInstall: 'ติดตั้ง',
    pluginsInstallOk: name => `ติดตั้งปลั๊กอิน "${name}" แล้ว`,
    pluginsInstallFailed: 'การติดตั้งล้มเหลว',
    pluginsInstallPlaceholder: 'เจ้าของ/เรโป หรือ https://github.com/owner/repo',
    pluginsRescan: 'สแกนใหม่',
    pluginsRescanFailed: 'การสแกนใหม่ล้มเหลว',
    pluginsStatusDisabled: 'ปิดใช้งาน',
    pluginsStatusEnabled: 'เปิดใช้งาน',
    pluginsSearchFailed: 'การค้นหา GitHub ล้มเหลว',
    pluginsDiscoverAction: query => `ค้นหา "${query}" บน GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} รีโพซิทอรีที่ติดแท็ก openamer-plugin สำหรับ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `ไม่พบอะไรบน GitHub สำหรับ "${query}" — การค้นหาจะพบเฉพาะเรโปที่มีหัวข้อ openamer-plugin และการค้นหา GitHub แบบไม่ระบุตัวตนจะถูกจำกัดจำนวนครั้ง โปรดติดตั้งโดยระบุเจ้าของ/เรโปที่ถูกต้องด้านบนแทน`,
    pluginsStatusInactive: 'ไม่ทำงาน',
    pluginsToggleFailed: 'ไม่สามารถเปลี่ยนสถานะของปลั๊กอินได้'
  },
  starmap: {
    title: 'กราฟความจำ',
    subtitle: (nodes, clusters) => `${nodes} ทักษะใน ${clusters} หมวดหมู่`,
    close: 'ปิดกราฟความจำ',
    refresh: 'รีเฟรช',
    memory: 'ความจำ',
    filterAll: 'ทั้งหมด',
    filterUsed: 'ใช้แล้ว',
    filterLearned: 'เรียนรู้แล้ว',
    viewGraph: 'กราฟ',
    loadFailed: 'ไม่สามารถโหลดกราฟความจำ',
    loading: 'กำลังโหลด…',
    emptyTitle: 'ยังไม่มีสิ่งที่เรียนรู้',
    emptyDesc: 'เมื่อ OpenAmer สร้างสกิลและความจำสำหรับงานของคุณ รายการจะปรากฏที่นี่',
    share: 'แชร์แผนที่',
    shareHint:
      'คัดลอกโค้ดเพื่อแชร์แผนที่นี้ หรือวางโค้ดเพื่อโหลด โดยจะรวมเฉพาะเลย์เอาต์ ไม่รวมข้อความความจำหรือสกิลของคุณ',
    shareTitle: 'นำเข้า / ส่งออกแผนที่',
    sharePlaceholder: 'วางโค้ดแผนที่…',
    copy: 'คัดลอกโค้ดแผนที่',
    copied: 'คัดลอกแล้ว!',
    importMap: 'นำเข้าแผนที่',
    importBtn: 'โหลด',
    importEmpty: 'วางโค้ดแผนที่เพื่อโหลด',
    importSuccess: nodes => `โหลดแผนที่ที่มี ${nodes} ${nodes === 1 ? 'โหนด' : 'โหนด'} แล้ว.`,
    importedBadge: 'แผนที่ที่นำเข้า',
    resetToMine: 'กลับไปยังแผนที่ของฉัน'
  },
  agents: {
    close: 'ปิดเอเจนต์',
    title: 'ทรีการสร้าง',
    subtitle: 'กิจกรรมสดของซับเอเจนต์ในเทิร์นปัจจุบัน',
    emptyTitle: 'ไม่มีซับเอเจนต์ที่กำลังทำงาน',
    emptyDesc: 'เมื่อเทิร์นมอบหมายงาน เอเจนต์ลูกจะสตรีมความคืบหน้าที่นี่',
    running: 'กำลังทำงาน',
    failed: 'ล้มเหลว',
    done: 'เสร็จสิ้น',
    streaming: 'การสตรีม',
    files: 'ไฟล์',
    moreFiles: count => `+${count} ไฟล์เพิ่มเติม`,
    delegation: index => `การมอบหมาย ${index}`,
    workers: count => `${count} ผู้ปฏิบัติงาน`,
    workersActive: count => `${count} ใช้งานอยู่`,
    agentsCount: count => `${count} ${count === 1 ? 'เอเจนต์' : 'เอเจนต์'}`,
    activeCount: count => `${count} ใช้งานอยู่`,
    failedCount: count => `${count} ล้มเหลว`,
    toolsCount: count => `${count} เครื่องมือ`,
    filesCount: count => `${count} ไฟล์`,
    updatedAgo: age => `อัปเดต ${age}`,
    ageNow: 'ตอนนี้',
    ageSeconds: seconds => `${seconds} วินาทีที่แล้ว`,
    ageMinutes: minutes => `${minutes} นาทีที่แล้ว`,
    ageHours: hours => `${hours} ชั่วโมงที่แล้ว`,
    ageDays: days => `${days} วันที่แล้ว`,
    durationSeconds: seconds => `${seconds} วินาที`,
    durationMinutes: (minutes, seconds) => `${minutes} นาที ${seconds} วินาที`,
    tokens: value => `${value} โทเคน`
  },
  commandCenter: {
    close: 'ปิดศูนย์คำสั่ง',
    paletteTitle: 'แผงคำสั่ง',
    back: 'กลับ',
    searchPlaceholder: 'ค้นหาเซสชัน มุมมอง และการกระทำ',
    goTo: 'ไปที่',
    goToSession: 'ไปที่เซสชัน',
    branches: 'สาขา',
    commands: 'คำสั่ง',
    startInBranch: branch => `บทสนทนาใหม่ใน ${branch}`,
    commandCenter: 'ศูนย์คำสั่ง',
    appearance: 'รูปลักษณ์',
    settings: 'การตั้งค่า',
    changeTheme: 'เปลี่ยนธีม',
    changeColorMode: 'เปลี่ยนโหมดสี…',
    pets: {
      title: 'สัตว์เลี้ยง',
      placeholder: 'ค้นหาสัตว์เลี้ยง…',
      loading: 'กำลังโหลดแกลเลอรี petdex…',
      error: 'เข้าถึงแกลเลอรี petdex ไม่ได้',
      staleBackend: 'รีสตาร์ท OpenAmer เพื่อใช้สัตว์เลี้ยง — แบ็กเอนด์เก่ากว่าฟีเจอร์นี้',
      empty: 'ไม่พบสัตว์เลี้ยงที่ตรงกัน',
      turnOff: 'ปิด',
      turnOn: 'เปิด',
      installed: 'ติดตั้งแล้ว',
      generatedTag: 'สร้างแล้ว',
      adoptFailed: 'ไม่สามารถรับเลี้ยงสัตว์เลี้ยงตัวนั้นได้',
      toggleFailed: 'ไม่สามารถเปิด/ปิดสัตว์เลี้ยงได้',
      noneAvailable: 'ไม่มีสัตว์เลี้ยงให้เลือก — เลือกตัวด้านล่างเพื่อติดตั้ง'
    },
    generatePet: {
      title: 'สร้างสัตว์เลี้ยง',
      placeholder: 'อธิบายสัตว์เลี้ยงที่ต้องการสร้าง…',
      promptHint: 'พิมพ์คำอธิบาย แล้วกด Enter เพื่อร่าง 4 รูปลักษณ์',
      readyHint: 'กด Enter เพื่อร่าง 4 รูปลักษณ์จากคำอธิบายของคุณ',
      generate: 'สร้าง',
      generating: 'กำลังสร้าง…',
      retry: 'ลองใหม่',
      hatch: 'ฟัก',
      spawning: 'กำลังเกิด…',
      hatching: 'กำลังฟักสัตว์เลี้ยงของคุณ…',
      hatchingSub: 'กำลังทำให้มีชีวิต…',
      hatched: 'ฟักออกมาแล้ว!',
      hatchRow: (_state, done, total) => `กำลังร่างเฟรม ${done} จาก ${total}…`,
      hatchComposing: 'กำลังประกอบชิ้นส่วน…',
      hatchSaving: 'เกือบเสร็จแล้ว…',
      namePlaceholder: 'ตั้งชื่อสัตว์เลี้ยงของคุณ',
      staleBackend: 'อัปเดต OpenAmer เพื่อสร้างสัตว์เลี้ยง',
      backgroundHint: 'คุณปิดหน้านี้ได้ — OpenAmer จะแจ้งเตือนเมื่อเสร็จ',
      slowProviderHint: 'อาจใช้เวลาหลายนาที',
      remix: 'รีมิกซ์',
      remixConfirmTitle: 'รีมิกซ์ลุคนี้ไหม',
      remixConfirmBody: 'ระบบจะสร้างชุดแบบร่างใหม่โดยใช้ชิ้นนี้เป็นจุดเริ่มต้น อาจใช้เวลาหลายนาที',
      genericError: 'สร้างไม่สำเร็จ — ลองอีกครั้งหรือเลือกข้อเสนอแนะ',
      referenceImageTooLarge: 'ภาพอ้างอิงมีขนาดใหญ่เกินไป ใช้ภาพที่เล็กกว่า 16 MB',
      referenceImageInvalid: 'อ่านภาพอ้างอิงนั้นไม่ได้ ลองใช้ PNG, JPG, WebP หรือ GIF',
      adopt: 'รับเลี้ยง',
      startOver: 'เริ่มใหม่'
    },
    installTheme: {
      title: 'ติดตั้งธีม…',
      pageTitle: 'ติดตั้งธีม',
      placeholder: 'ค้นหาใน VS Code Marketplace...',
      loading: 'กำลังค้นหาใน Marketplace...',
      error: 'เชื่อมต่อ Marketplace ไม่ได้',
      empty: 'ไม่พบธีมที่ตรงกัน',
      install: 'ติดตั้ง',
      installing: 'กำลังติดตั้ง...',
      installed: 'ติดตั้งแล้ว',
      installs: count => `ติดตั้ง ${count} ครั้ง`
    },
    settingsFields: 'ฟิลด์การตั้งค่า',
    mcpServers: 'เซิร์ฟเวอร์ MCP',
    archivedChats: 'แชทที่เก็บถาวร',
    sections: {
      maintenance: 'การบำรุงรักษา',
      sessions: 'เซสชัน',
      system: 'ระบบ',
      usage: 'การใช้งาน'
    },
    sectionDescriptions: {
      maintenance: 'ข้อมูลการวินิจฉัย การสำรองข้อมูล คิวเรเตอร์ และหน่วยความจำ',
      sessions: 'ค้นหาและจัดการเซสชัน',
      system: 'สถานะ บันทึก และการดำเนินการระบบ',
      usage: 'กิจกรรมโทเคน ค่าใช้จ่าย และสกิลตามช่วงเวลา'
    },
    nav: {
      newChat: {
        title: 'เซสชันใหม่',
        detail: 'เริ่มเซสชันใหม่'
      },
      settings: {
        title: 'การตั้งค่า',
        detail: 'กำหนดค่า OpenAmer เดสก์ท็อป'
      },
      skills: {
        title: 'ความสามารถ',
        detail: 'สกิล เครื่องมือ และเซิร์ฟเวอร์ MCP'
      },
      messaging: {
        title: 'การส่งข้อความ',
        detail: 'ตั้งค่า Telegram, Slack, Discord และอื่น ๆ'
      },
      artifacts: {
        title: 'อาร์ติแฟกต์',
        detail: 'เรียกดูผลลัพธ์ที่สร้างขึ้น'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'แผงเซสชัน',
        detail: 'ค้นหา ปักหมุด และจัดการเซสชัน'
      },
      system: {
        title: 'แผงระบบ',
        detail: 'สถานะเกตเวย์ บันทึก การรีสตาร์ท/อัปเดต'
      },
      usage: {
        title: 'แผงการใช้งาน',
        detail: 'กิจกรรมโทเคน ค่าใช้จ่าย และสกิล'
      }
    },
    providerNavigate: 'นำทาง',
    providerSessions: 'เซสชัน',
    refresh: 'รีเฟรช',
    refreshing: 'กำลังรีเฟรช...',
    noResults: 'ไม่พบผลลัพธ์ที่ตรงกัน',
    pinSession: 'ปักหมุดเซสชัน',
    unpinSession: 'เลิกปักหมุดเซสชัน',
    exportSession: 'ส่งออกเซสชัน',
    deleteSession: 'ลบเซสชัน',
    noSessions: 'ยังไม่มีเซสชัน',
    gatewayRunning: 'เกตเวย์ข้อความกำลังทำงาน',
    gatewayStopped: 'เกตเวย์ข้อความหยุดทำงาน',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · เซสชันที่ใช้งานอยู่ ${count}`,
    restartGateway: 'รีสตาร์ทเกตเวย์',
    gatewayRestartFailed: 'รีสตาร์ทเกตเวย์ไม่สำเร็จ',
    updateOpenAmer: 'อัปเดต OpenAmer',
    actionRunning: 'กำลังทำงาน',
    actionDone: 'เสร็จสิ้น',
    actionFailed: 'ล้มเหลว',
    actionStartedWaiting: 'เริ่มดำเนินการแล้ว กำลังรอสถานะ...',
    loadingStatus: 'กำลังโหลดสถานะ...',
    recentLogs: 'บันทึกล่าสุด',
    noLogs: 'ยังไม่มีบันทึกที่โหลด',
    days: count => `${count} วัน`,
    statSessions: 'เซสชัน',
    statApiCalls: 'การเรียก API',
    statTokens: 'โทเคนเข้า/ออก',
    statCost: 'ค่าใช้จ่ายโดยประมาณ',
    actualCost: cost => `ตามจริง ${cost}`,
    loadingUsage: 'กำลังโหลดการใช้งาน...',
    noUsage: period => `ไม่มีการใช้งานใน ${period} วันที่ผ่านมา`,
    retry: 'ลองใหม่',
    dailyTokens: 'โทเค็นรายวัน',
    input: 'อินพุต',
    output: 'เอาต์พุต',
    noDailyActivity: 'ไม่มีกิจกรรมรายวัน',
    topModels: 'โมเดลยอดนิยม',
    noModelUsage: 'ยังไม่มีการใช้โมเดล',
    topSkills: 'สกิลยอดนิยม',
    noSkillActivity: 'ยังไม่มีกิจกรรมสกิล',
    actions: count => `${count} การดำเนินการ`,
    logFile: 'ไฟล์บันทึก',
    logLevel: 'ระดับ',
    logSearchPlaceholder: 'กรองบรรทัดบันทึก...',
    maintenance: {
      runOps: 'การวินิจฉัย',
      doctor: 'รัน doctor',
      doctorDesc: 'ตรวจสอบสุขภาพการติดตั้ง การกำหนดค่า และผู้ให้บริการ',
      securityAudit: 'ตรวจสอบความปลอดภัย',
      securityAuditDesc: 'สแกนการกำหนดค่าและสกิลเพื่อหาการตั้งค่าที่เสี่ยง',
      backup: 'สร้างแบ็กอัป',
      backupDesc: 'บีบอัดการกำหนดค่า ความจำ สกิล และเซสชันเป็น ZIP',
      debugShare: 'แชร์ดีบัก',
      debugShareDesc: 'อัปโหลดรายงานที่ปกปิดข้อมูล + บันทึก รับลิงก์แชร์ (ลบอัตโนมัติใน 6 ชม.)',
      debugShareRunning: 'กำลังอัปโหลดรายงานดีบัก...',
      debugShareLinks: 'ลิงก์แชร์',
      debugShareFailed: 'แชร์ดีบักล้มเหลว',
      copyLink: 'คัดลอกลิงก์',
      linkCopied: 'คัดลอกลิงก์แล้ว',
      curator: 'ผู้ดูแลสกิล',
      curatorDesc: 'การตรวจสอบเบื้องหลังเพื่อเก็บสกิลที่สร้างโดยเอเจนต์และล้าสมัยแล้ว',
      curatorPaused: 'หยุดชั่วคราว',
      curatorActive: 'ใช้งานอยู่',
      curatorDisabled: 'ปิดใช้งาน',
      curatorLastRun: when => `รันล่าสุด ${when}`,
      curatorNeverRan: 'ยังไม่เคยรัน',
      pause: 'หยุดชั่วคราว',
      resume: 'ดำเนินการต่อ',
      runNow: 'รันตอนนี้',
      memoryData: 'ข้อมูลหน่วยความจำ',
      memoryDataDesc: 'ไฟล์หน่วยความจำในตัวที่ถูกใส่ในทุกเซสชัน',
      memoryProvider: name => `ผู้ให้บริการที่ใช้งาน: ${name}`,
      builtinMemory: 'ในตัว',
      memoryFile: 'หน่วยความจำเอเจนต์ (MEMORY.md)',
      userFile: 'โปรไฟล์ผู้ใช้ (USER.md)',
      bytes: size => size,
      empty: 'ว่าง',
      resetMemory: 'รีเซ็ตหน่วยความจำ',
      resetUser: 'รีเซ็ตโปรไฟล์',
      resetAll: 'รีเซ็ตทั้งสอง',
      resetConfirm: target => `ลบ ${target}? การดำเนินการนี้ไม่สามารถย้อนกลับได้`,
      resetDone: files => `ลบ ${files} แล้ว`,
      resetFailed: 'รีเซ็ตหน่วยความจำไม่สำเร็จ',
      actionStarted: name => `${name} เริ่มทำงานแล้ว — กำลังติดตามบันทึก...`,
      actionFailed: name => `${name} เริ่มไม่สำเร็จ`,
      running: 'กำลังทำงาน...',
      viewLog: 'บันทึกการกระทำ'
    }
  },
  messaging: {
    search: 'ค้นหาการรับส่งข้อความ...',
    loading: 'กำลังโหลดแพลตฟอร์มข้อความ...',
    loadFailed: 'โหลดแพลตฟอร์มข้อความไม่สำเร็จ',
    states: {
      connected: 'เชื่อมต่อแล้ว',
      connecting: 'กำลังเชื่อมต่อ',
      disabled: 'ปิดใช้งาน',
      fatal: 'ข้อผิดพลาด',
      gateway_stopped: 'เกตเวย์รับส่งข้อความหยุดแล้ว',
      not_configured: 'ต้องตั้งค่า',
      pending_restart: 'ต้องรีสตาร์ต',
      retrying: 'กำลังลองใหม่',
      startup_failed: 'เริ่มต้นไม่สำเร็จ'
    },
    unknown: 'ไม่ทราบ',
    hintPendingRestart: 'รีสตาร์ตเกตเวย์จากแถบสถานะเพื่อให้การเปลี่ยนแปลงมีผล',
    hintGatewayStopped: 'เริ่มเกตเวย์จากแถบสถานะเพื่อเชื่อมต่อ',
    credentialsSet: 'ตั้งค่าข้อมูลรับรองแล้ว',
    needsSetup: 'ต้องตั้งค่า',
    gatewayStopped: 'เกตเวย์ข้อความหยุดทำงาน',
    getCredentials: 'รับข้อมูลรับรองของคุณ',
    openSetupGuide: 'เปิดคู่มือตั้งค่า',
    required: 'จำเป็น',
    recommended: 'แนะนำ',
    advanced: count => `ขั้นสูง (${count})`,
    noTokenNeeded: 'แพลตฟอร์มนี้ไม่ต้องใช้โทเคนที่นี่ ใช้คู่มือตั้งค่าด้านบน แล้วเปิดใช้งานด้านล่าง',
    enabled: 'เปิดใช้งานแล้ว',
    disabled: 'ปิดใช้งานแล้ว',
    unsavedChanges: 'มีการเปลี่ยนแปลงที่ยังไม่ได้บันทึก',
    saving: 'กำลังบันทึก...',
    saveChanges: 'บันทึกการเปลี่ยนแปลง',
    saved: 'บันทึกแล้ว',
    replaceValue: 'แทนที่ค่าปัจจุบัน',
    openDocs: 'เปิดเอกสาร',
    clearField: key => `ล้าง ${key}`,
    enableAria: name => `เปิดใช้งาน ${name}`,
    disableAria: name => `ปิดใช้งาน ${name}`,
    platformEnabled: name => `${name} เปิดใช้งานแล้ว`,
    platformDisabled: name => `${name} ปิดใช้งานแล้ว`,
    restartToApply: 'การเปลี่ยนแปลงนี้จะมีผลหลังจากรีสตาร์ตเกตเวย์',
    setupSaved: name => `บันทึกการตั้งค่า ${name} แล้ว`,
    restartToReconnect: 'ข้อมูลรับรองใหม่จะมีผลหลังจากรีสตาร์ตเกตเวย์',
    keyCleared: key => `ล้าง ${key} แล้ว`,
    setupUpdated: name => `อัปเดตการตั้งค่า ${name} แล้ว`,
    failedUpdate: name => `อัปเดต ${name} ไม่สำเร็จ`,
    failedSave: name => `บันทึก ${name} ไม่สำเร็จ`,
    failedClear: key => `ล้าง ${key} ไม่สำเร็จ`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'โทเค็นบอท',
        help: 'สร้างบอตกับ @BotFather แล้ววางโทเค็นที่ได้',
        placeholder: 'วางโทเค็นบอต Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID ผู้ใช้ Telegram ที่อนุญาต',
        help: 'แนะนำ: ID ตัวเลขคั่นด้วยจุลภาคจาก @userinfobot หากไม่ใส่ ใครก็ส่ง DM ถึงบอตคุณได้'
      },
      TELEGRAM_PROXY: {
        label: 'URL พร็อกซี่',
        help: 'จำเป็นเฉพาะบนเครือข่ายที่ Telegram ถูกบล็อก'
      },
      DISCORD_BOT_TOKEN: {
        label: 'โทเค็นบอท',
        help: 'สร้างแอปใน Discord Developer Portal เพิ่มบอต แล้ววางโทเค็นของบอต'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID ผู้ใช้ Discord ที่อนุญาต',
        help: 'แนะนำ: ID ผู้ใช้ Discord คั่นด้วยจุลภาค'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'รูปแบบการตอบ',
        help: 'แบบแรก, ทั้งหมด หรือปิด'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'อนุญาตผู้ใช้ Discord ทั้งหมด',
        help: 'สำหรับการพัฒนเท่านั้น เมื่อเป็น true ใครก็สามารถ DM บอตได้โดยไม่มีรายการอนุญาต'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ช่องหลัก',
        help: 'ช่องที่บอทส่งข้อความเชิงรุก (ผลลัพธ์ cron, การแจ้งเตือน)'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ชื่อช่องหลัก',
        help: 'ชื่อที่แสดงของช่องหลักในบันทึกและผลลัพธ์สถานะ'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'อนุญาตผู้ใช้ iMessage ทั้งหมด',
        help: 'เมื่อเป็น true ให้ข้ามรายการอนุญาตของ BlueBubbles'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'อนุญาตผู้ใช้ Mattermost ทั้งหมด'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ช่องหลัก'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'อนุญาตผู้ใช้ QQ ทั้งหมด'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'ช่องหลัก QQ',
        help: 'ช่องหรือกลุ่มเริ่มต้นสำหรับการส่งด้วย cron'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'ชื่อช่องหลัก QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'โทเค็นบอท Slack',
        help: 'ใช้โทเค็นบอทจาก OAuth & Permissions หลังจากติดตั้งแอป Slack แล้ว',
        placeholder: 'วางโทเค็นบอท Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'โทเค็นแอป Slack',
        help: 'ใช้โทเค็นระดับแอปที่จำเป็นสำหรับ Socket Mode',
        placeholder: 'วางโทเค็นแอป Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID ผู้ใช้ Slack ที่อนุญาต',
        help: 'แนะนำ: ID ผู้ใช้ Slack คั่นด้วยเครื่องหมายจุลภาค'
      },
      MATTERMOST_URL: {
        label: 'URL เซิร์ฟเวอร์',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'โทเค็นบอท'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID ผู้ใช้ที่อนุญาต',
        help: 'แนะนำ: ID ผู้ใช้ Mattermost คั่นด้วยจุลภาค'
      },
      MATRIX_HOMESERVER: {
        label: 'URL โฮมเซิร์ฟเวอร์',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'โทเคนการเข้าถึง'
      },
      MATRIX_USER_ID: {
        label: 'ID ผู้ใช้บอต',
        placeholder: '@โอเพนอาเมอร์:เอ็กแซมเพิล.ออร์ก'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID ผู้ใช้ Matrix ที่อนุญาต',
        help: 'แนะนำ: ID ผู้ใช้ในรูปแบบ @user:server คั่นด้วยจุลภาค'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL บริดจ์ Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ของบริดจ์ signal-cli REST ที่กำลังทำงาน'
      },
      SIGNAL_ACCOUNT: {
        label: 'หมายเลขโทรศัพท์',
        help: 'หมายเลขที่ลงทะเบียนกับบริดจ์ signal-cli ของคุณ'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ผู้ใช้ Signal ที่อนุญาต',
        help: 'แนะนำ: ตัวระบุ Signal คั่นด้วยจุลภาค'
      },
      WHATSAPP_ENABLED: {
        label: 'เปิดใช้บริดจ์ WhatsApp',
        help: 'ตั้งค่าอัตโนมัติด้วยสวิตช์ด้านล่าง อย่าแก้ไขเว้นแต่คุณแน่ใจว่าต้องการ'
      },
      WHATSAPP_MODE: {
        label: 'โหมดบริดจ์'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ผู้ใช้ WhatsApp ที่อนุญาต',
        help: 'แนะนำ: หมายเลขโทรศัพท์หรือ WhatsApp ID คั่นด้วยเครื่องหมายจุลภาค'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'ค้นหาเว็บฮุก...',
    loading: 'กำลังโหลดเว็บฮุก...',
    loadFailed: 'โหลดเว็บฮุกไม่สำเร็จ',
    subscriptions: (count: number) => `การสมัครรับ (${count})`,
    hint: 'การเปลี่ยนแปลงการสมัครรับจะโหลดซ้ำทันทีเมื่อตัวรับทำงานอยู่ การสมัครรับที่ปิดใช้งานจะปฏิเสธเหตุการณ์ขาเข้า',
    empty: 'ยังไม่มีการสมัครรับเว็บฮุก',
    disabledTitle: 'ตัวรับเว็บฮุกถูกปิดใช้งาน',
    disabledBody:
      'เว็บฮุกเป็นแพลตฟอร์มเกตเวย์ของตัวเอง เปิดใช้งานที่นี่เพื่อรับเหตุการณ์ HTTP ขาเข้า; ช่องแชทจำเป็นเฉพาะเมื่อการสมัครรับส่งไปยัง Telegram, Discord, Slack หรือช่องอื่น',
    enable: 'เปิดใช้งานเว็บฮุก',
    enabling: 'กำลังเปิดใช้งาน...',
    enabled: (name: string) => `เปิดใช้งานแล้ว: "${name}"`,
    disabled: (name: string) => `ปิดใช้งานแล้ว: "${name}"`,
    enableRow: 'เปิดใช้งาน',
    disableRow: 'ปิดใช้งาน',
    delete: 'ลบ',
    deleting: 'กำลังลบ...',
    deleted: 'ลบเว็บฮุกแล้ว',
    deleteTitle: 'ลบเว็บฮุก',
    deleteDescPrefix: 'การดำเนินการนี้จะลบอย่างถาวร ',
    deleteDescSuffix: '. ไม่สามารถย้อนกลับได้',
    deleteFailed: (name: string) => `ลบ "${name}" ไม่สำเร็จ`,
    toggleFailed: (name: string) => `อัปเดต "${name}" ไม่สำเร็จ`,
    newSubscription: 'การสมัครรับใหม่',
    restarting: 'กำลังรีสตาร์ทเกตเวย์...',
    restartNeeded: 'เปิดใช้งานเว็บฮุกแล้ว แต่ยังต้องรีสตาร์ทเกตเวย์ก่อนที่ตัวรับจะออนไลน์ได้',
    restartGateway: 'รีสตาร์ทเกตเวย์',
    restartingGateway: 'กำลังรีสตาร์ท...',
    restartFailed: (detail: string) => `รีสตาร์ทเกตเวย์ไม่สำเร็จ${detail}`,
    enabledRestarting: 'เปิดใช้งานเว็บฮุกแล้ว; กำลังรีสตาร์ทเกตเวย์...',
    all: '(ทั้งหมด)',
    deliverOnly: 'ส่งเท่านั้น',
    createdTitle: 'สร้างการสมัครรับแล้ว',
    createdSecretHint: 'คัดลอกรหัสลับตอนนี้ — จะแสดงเพียงครั้งเดียว',
    webhookUrl: 'URL ของเว็บฮุก',
    secretOnce: 'รหัสลับ (แสดงครั้งเดียว)',
    done: 'เสร็จสิ้น',
    fieldName: 'ชื่อ',
    fieldNamePlaceholder: 'เช่น github-push',
    fieldDescription: 'คำอธิบาย',
    fieldDescriptionPlaceholder: 'สิ่งที่เว็บฮุกนี้ทำ (ไม่บังคับ)',
    fieldEvents: 'เหตุการณ์',
    fieldEventsPlaceholder: 'คั่นด้วยจุลภาค เว้นว่างเพื่อใช้ทั้งหมด',
    fieldSkills: 'สกิล',
    fieldSkillsPlaceholder: 'ชื่อสกิลคั่นด้วยจุลภาค (ไม่บังคับ)',
    fieldDeliver: 'ส่งไปยัง',
    fieldDeliverOnly: 'ส่งเฉพาะเพย์โหลด',
    fieldPrompt: 'พรอมต์',
    fieldPromptPlaceholder: 'คำแนะนำสำหรับเอเจนต์เมื่อเว็บฮุกนี้ทำงาน (ไม่บังคับ)',
    nameRequired: 'ต้องระบุชื่อ',
    create: 'สร้าง',
    creating: 'กำลังสร้าง...',
    created: 'สร้างแล้ว',
    createFailed: (detail: string) => `สร้างไม่สำเร็จ: ${detail}`,
    copy: 'คัดลอก',
    deliverOptions: {
      log: 'บันทึก',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'อีเมล',
      github_comment: 'คอมเมนต์ GitHub'
    }
  },
  profiles: {
    close: 'ปิดโปรไฟล์',
    nameHint: 'ตัวพิมพ์เล็ก ตัวเลข ยัติภังค์ และขีดล่าง ต้องขึ้นต้นด้วยตัวอักษรหรือตัวเลข',
    title: 'โปรไฟล์',
    count: count => `${count} ${count === 1 ? 'โปรไฟล์' : 'โปรไฟล์'}`,
    search: 'ค้นหาโปรไฟล์...',
    loading: 'กำลังโหลดโปรไฟล์...',
    newProfile: 'โปรไฟล์ใหม่',
    allProfiles: 'โปรไฟล์ทั้งหมด',
    showAllProfiles: 'แสดงโปรไฟล์ทั้งหมด',
    switchToProfile: name => `สลับไปที่ ${name}`,
    manageProfiles: 'จัดการโปรไฟล์…',
    actionsFor: name => `การดำเนินการสำหรับ ${name}`,
    color: 'สี…',
    colorFor: name => `สีสำหรับ ${name}`,
    setColor: color => `ตั้งค่าสี ${color}`,
    autoColor: 'อัตโนมัติ',
    noProfiles: 'ยังไม่มีโปรไฟล์',
    selectPrompt: 'เลือกโปรไฟล์เพื่อดูรายละเอียด',
    refresh: 'รีเฟรชโปรไฟล์',
    refreshing: 'กำลังรีเฟรชโปรไฟล์',
    default: 'ค่าเริ่มต้น',
    skills: count => `${count} ${count === 1 ? 'ทักษะ' : 'ทักษะ'}`,
    env: 'สภาพแวดล้อม',
    defaultBadge: 'ค่าเริ่มต้น',
    rename: 'เปลี่ยนชื่อ',
    renameMenu: 'เปลี่ยนชื่อ…',
    editSoul: 'แก้ไข SOUL.md…',
    copySetup: 'คัดลอกการตั้งค่า',
    copying: 'กำลังคัดลอก...',
    modelLabel: 'โมเดล',
    skillsLabel: 'ทักษะ',
    notSet: 'ยังไม่ได้ตั้งค่า',
    soulDesc: 'พรอมต์ระบบและคำแนะนำบุคลิกที่ฝังอยู่ในโปรไฟล์นี้',
    soulOptional: 'ไม่บังคับ',
    soulPlaceholder: mode => `พรอมต์ระบบ / บุคลิกสำหรับโปรไฟล์นี้
เว้นว่างไว้เพื่อใช้ค่าเริ่มต้น ${mode}`,
    soulPlaceholderCloned: 'โคลนแล้ว',
    soulPlaceholderEmpty: 'ว่าง',
    unsavedChanges: 'การเปลี่ยนแปลงที่ยังไม่บันทึก',
    loadingSoul: 'กำลังโหลด SOUL.md...',
    emptySoul: 'SOUL.md ว่าง — เริ่มเขียนเพอร์โซนา...',
    saving: 'กำลังบันทึก...',
    saveSoul: 'บันทึก SOUL.md',
    deleteTitle: 'ลบโปรไฟล์?',
    deleteDescPrefix: 'การดำเนินการนี้จะลบ ',
    deleteDescMid: ' และลบไดเรกทอรี ',
    deleteDescSuffix: ' การดำเนินการนี้ไม่สามารถย้อนกลับได้',
    deleting: 'กำลังลบ...',
    createDesc: 'โปรไฟล์เป็นสภาพแวดล้อม OpenAmer ที่แยกจากกัน: การตั้งค่า ทักษะ และ SOUL.md แยกกัน',
    nameLabel: 'ชื่อ',
    cloneFrom: 'โคลนจาก',
    cloneFromNone: 'ไม่มี (ว่าง)',
    cloneFromDesc: 'คัดลอก config, skills และ SOUL.md จากโปรไฟล์ต้นทางที่เลือก',
    cloneFromDefault: 'โคลนจากค่าเริ่มต้น',
    cloneFromDefaultDesc: 'คัดลอก config, skills และ SOUL.md จากโปรไฟล์ค่าเริ่มต้นของคุณ',
    invalidName: hint => `ชื่อไม่ถูกต้อง ${hint}`,
    nameRequired: 'ต้องระบุชื่อ',
    creating: 'กำลังสร้าง...',
    createAction: 'สร้างโปรไฟล์',
    renameTitle: 'เปลี่ยนชื่อโปรไฟล์',
    renameDescPrefix: 'การเปลี่ยนชื่อจะอัปเดตไดเรกทอรีโปรไฟล์และ wrapper scripts ใน ',
    renameDescSuffix: '.',
    newNameLabel: 'ชื่อใหม่',
    renaming: 'กำลังเปลี่ยนชื่อ...',
    created: 'สร้างโปรไฟล์แล้ว',
    renamed: 'เปลี่ยนชื่อโปรไฟล์แล้ว',
    deleted: 'ลบโปรไฟล์แล้ว',
    setupCopied: 'คัดลอกคำสั่ง setup แล้ว',
    soulSaved: 'บันทึก SOUL.md แล้ว',
    failedLoad: 'โหลดโปรไฟล์ไม่สำเร็จ',
    failedDelete: 'ลบโปรไฟล์ไม่สำเร็จ',
    failedCopy: 'คัดลอกคำสั่ง setup ไม่สำเร็จ',
    failedLoadSoul: 'โหลด SOUL.md ไม่สำเร็จ',
    failedSaveSoul: 'บันทึก SOUL.md ไม่สำเร็จ',
    failedCreate: 'สร้างโปรไฟล์ไม่สำเร็จ',
    failedRename: 'เปลี่ยนชื่อโปรไฟล์ไม่สำเร็จ'
  },
  cron: {
    close: 'ปิด cron',
    title: 'งานที่ตั้งเวลาไว้',
    count: count => `${count} ${count === 1 ? 'งาน' : 'งาน'}`,
    search: 'ค้นหางาน cron...',
    loading: 'กำลังโหลดงาน cron...',
    states: {
      enabled: 'เปิดใช้งาน',
      scheduled: 'กำหนดเวลา',
      running: 'กำลังทำงาน',
      paused: 'หยุดชั่วคราว',
      disabled: 'ปิดใช้งาน',
      error: 'ข้อผิดพลาด',
      completed: 'เสร็จสิ้น'
    },
    deliveryLabels: {
      local: 'เดสก์ท็อปนี้',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'อีเมล'
    },
    scheduleLabels: {
      daily: 'รายวัน',
      weekdays: 'วันธรรมดา',
      weekly: 'รายสัปดาห์',
      monthly: 'รายเดือน',
      hourly: 'รายชั่วโมง',
      'every-15-minutes': 'ทุก 15 นาที',
      custom: 'กำหนดเอง'
    },
    scheduleHints: {
      daily: 'ทุกวันเวลา 9:00 น.',
      weekdays: 'วันจันทร์ถึงวันศุกร์เวลา 9:00 น.',
      weekly: 'ทุกวันจันทร์เวลา 9:00 น.',
      monthly: 'วันแรกของทุกเดือนเวลา 9:00 น.',
      hourly: 'ทุกต้นชั่วโมง',
      'every-15-minutes': 'ทุก 15 นาที',
      custom: 'ไวยากรณ์ Cron หรือภาษาธรรมชาติ'
    },
    days: {
      '0': 'วันอาทิตย์',
      '1': 'วันจันทร์',
      '2': 'วันอังคาร',
      '3': 'วันพุธ',
      '4': 'วันพฤหัสบดี',
      '5': 'วันศุกร์',
      '6': 'วันเสาร์',
      '7': 'วันอาทิตย์'
    },
    dayFallback: value => `วันที่ ${value}`,
    everyDayAt: time => `ทุกวันเวลา ${time}`,
    weekdaysAt: time => `วันธรรมดาเวลา ${time}`,
    everyDayOfWeekAt: (day, time) => `ทุก ${day} เวลา ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ทุกเดือนวันที่ ${dayOfMonth} เวลา ${time}`,
    topOfHour: 'ทุกต้นชั่วโมง',
    everyHourAt: minute => `ทุกชั่วโมงเวลา :${minute}`,
    newCron: 'สร้าง cron ใหม่',
    emptyDescNew: 'ตั้งเวลาให้พรอมต์ทำงานตามนิพจน์ cron OpenAmer จะรันและส่งผลลัพธ์ไปยังปลายทางที่คุณเลือก',
    emptyDescSearch: 'ลองค้นหาด้วยคำที่กว้างขึ้น',
    emptyTitleNew: 'ยังไม่มีงานที่ตั้งเวลาไว้',
    emptyTitleSearch: 'ไม่พบรายการที่ตรงกัน',
    last: 'ล่าสุด:',
    next: 'ถัดไป:',
    noRuns: 'ยังไม่มีการรัน',
    manage: 'จัดการ',
    showRuns: 'แสดงการรัน',
    hideRuns: 'ซ่อนการรัน',
    runHistory: 'ประวัติการรัน',
    actionsFor: title => `การดำเนินการสำหรับ ${title}`,
    actionsTitle: 'การดำเนินการของงาน cron',
    resume: 'ทำงาน cron ต่อ',
    pause: 'หยุด cron ชั่วคราว',
    resumeTitle: 'ทำงานต่อ',
    pauseTitle: 'หยุดชั่วคราว',
    triggerNow: 'เรียกใช้ทันที',
    edit: 'แก้ไข cron',
    deleteTitle: 'ลบงาน cron?',
    deleteDescPrefix: 'สิ่งนี้จะลบ ',
    deleteDescSuffix: ' อย่างถาวร และจะหยุดทำงานทันที',
    deleting: 'กำลังลบ...',
    resumed: 'cron กลับมาทำงานแล้ว',
    paused: 'cron หยุดชั่วคราวแล้ว',
    triggered: 'เรียกใช้ cron แล้ว',
    deleted: 'ลบ cron แล้ว',
    created: 'สร้าง cron แล้ว',
    updated: 'อัปเดต cron แล้ว',
    failedLoad: 'โหลดงาน cron ไม่สำเร็จ',
    failedUpdate: 'อัปเดตงาน cron ไม่สำเร็จ',
    failedTrigger: 'เรียกใช้งาน cron ไม่สำเร็จ',
    failedDelete: 'ลบงาน cron ไม่สำเร็จ',
    failedSave: 'บันทึกงาน cron ไม่สำเร็จ',
    editTitle: 'แก้ไขงาน cron',
    createTitle: 'งาน cron ใหม่',
    editDesc: 'อัปเดตกำหนดการ พรอมต์ หรือเป้าหมายการส่ง การเปลี่ยนแปลงจะมีผลในการรันครั้งถัดไป',
    createDesc: 'กำหนดเวลาพรอมต์ให้ทำงานอัตโนมัติ ใช้ไวยากรณ์ cron หรือวลีธรรมชาติ เช่น "ทุก 15 นาที"',
    nameLabel: 'ชื่อ',
    namePlaceholder: 'สรุปข่าวเช้า',
    promptLabel: 'พรอมต์',
    promptPlaceholder: 'สรุปเธรด Slack ที่ยังไม่ได้อ่าน แล้วส่งอีเมล 5 รายการแรกถึงฉัน...',
    frequencyLabel: 'ความถี่',
    deliverLabel: 'ส่งไปที่',
    deliverNeedsHomeChannel: 'ตั้งค่าช่องหลักก่อน',
    modelLabel: 'โมเดล',
    modelDefault: 'ค่าเริ่มต้น (โมเดลส่วนกลาง)',
    customScheduleLabel: 'กำหนดเวลาเอง',
    customPlaceholder: '0 9 * * * หรือวันธรรมดาเวลา 9:00',
    customHint: 'นิพจน์ cron หรือวลี เช่น "ทุกชั่วโมง" หรือ "วันธรรมดาเวลา 9:00"',
    optional: 'ไม่บังคับ',
    promptRequired: 'ต้องระบุพรอมต์',
    promptScheduleRequired: 'ต้องระบุพรอมต์และกำหนดเวลา',
    scheduleRequired: 'ต้องระบุกำหนดเวลา',
    scriptOnlyEditHint: 'งานสคริปต์เท่านั้น (ไม่มีพรอมต์ AI) รหัสงาน:',
    saveChanges: 'บันทึกการเปลี่ยนแปลง',
    createAction: 'สร้าง cron',
    tabs: {
      jobs: 'งาน',
      blueprints: 'บลูพรินต์'
    },
    blueprints: {
      tab: 'บลูพรินต์',
      startFrom: 'เริ่มจาก',
      custom: 'กำหนดเอง',
      subtitle: 'ระบบอัตโนมัติพร้อมใช้',
      dialogDesc: 'กรอกรายละเอียดแล้วตั้งเวลา',
      scheduleIt: 'ตั้งเวลา',
      scheduling: 'กำลังตั้งเวลา...',
      scheduled: 'ตั้งเวลาบลูพรินต์แล้ว',
      loading: 'กำลังโหลดบลูพรินต์...',
      failedLoad: 'โหลดบลูพรินต์ไม่สำเร็จ',
      emptyTitle: 'ไม่มีบลูพรินต์ที่ใช้ได้',
      emptyDesc: 'ไม่มีบลูพรินต์ระบบอัตโนมัติบนแบ็กเอนด์นี้'
    },
    runOk: 'ตกลง',
    runFailed: 'ล้มเหลว'
  },
  artifacts: {
    search: 'ค้นหาอาร์ติแฟกต์...',
    refresh: 'รีเฟรชอาร์ติแฟกต์',
    refreshing: 'กำลังรีเฟรชอาร์ติแฟกต์',
    indexing: 'กำลังจัดทำดัชนีอาร์ติแฟกต์เซสชันล่าสุด',
    tabAll: 'ทั้งหมด',
    tabImages: 'รูปภาพ',
    tabFiles: 'ไฟล์',
    tabLinks: 'ลิงก์',
    noArtifactsTitle: 'ไม่พบอาร์ติแฟกต์',
    noArtifactsDesc: 'รูปภาพและไฟล์เอาต์พุตที่สร้างขึ้นจะแสดงที่นี่เมื่อเซสชันสร้างผลลัพธ์',
    failedLoad: 'โหลดอาร์ติแฟกต์ไม่สำเร็จ',
    openFailed: 'เปิดไม่สำเร็จ',
    itemsImage: 'รูปภาพ',
    itemsLink: 'ลิงก์',
    itemsFile: 'ไฟล์',
    itemsGeneric: 'รายการ',
    zero: '๐',
    rangeOf: (start, end, total) => `${start}-${end} จาก ${total}`,
    goToPage: (itemLabel, page) => `ไปที่ ${itemLabel} หน้า ${page}`,
    colTitleLink: 'ชื่อลิงก์',
    colTitleFile: 'ชื่อ',
    colTitleDefault: 'ชื่อเรื่อง / ชื่อ',
    colLocationLink: 'URL',
    colLocationFile: 'พาธ',
    colLocationDefault: 'ตำแหน่ง',
    colSession: 'เซสชัน',
    kindImage: 'รูปภาพ',
    kindFile: 'ไฟล์',
    kindLink: 'ลิงก์',
    chat: 'แชท',
    copyUrl: 'คัดลอก URL',
    copyPath: 'คัดลอกพาธ'
  },
  sidebar: {
    nav: {
      'new-session': 'เซสชันใหม่',
      skills: 'ความสามารถ',
      messaging: 'การส่งข้อความ',
      artifacts: 'อาร์ติแฟกต์'
    },
    searchAria: 'ค้นหาเซสชัน',
    searchPlaceholder: 'ค้นหาเซสชัน…',
    clearSearch: 'ล้างการค้นหา',
    noMatch: query => `ไม่มีเซสชันที่ตรงกับ “${query}”. `,
    results: 'ผลลัพธ์',
    pinned: 'ปักหมุด',
    sessions: 'เซสชัน',
    cronJobs: 'งาน Cron',
    groupAriaGrouped: 'แสดงเซสชันเป็นรายการเดียว',
    groupAriaUngrouped: 'จัดกลุ่มเซสชันตามเวิร์กสเปซ',
    showProjects: 'แสดงโปรเจกต์',
    showSessions: 'แสดงเซสชัน',
    groupTitleGrouped: 'แยกกลุ่มเซสชัน',
    groupTitleUngrouped: 'จัดกลุ่มตามเวิร์กสเปซ',
    allPinned: 'ทุกอย่างที่นี่ถูกปักหมุด ยกเลิกการปักหมุดแชทเพื่อให้แสดงในรายการล่าสุด',
    shiftClickHint: 'Shift-คลิกแชทเพื่อปักหมุด',
    noWorkspace: 'ไม่มีเวิร์กสเปซ',
    noProject: 'ไม่มีโปรเจกต์',
    projectEmpty: 'ยังไม่มีเซสชัน',
    noSessions: 'ยังไม่มีเซสชัน',
    projects: {
      sectionLabel: 'โปรเจกต์',
      newButton: 'โปรเจกต์ใหม่',
      createTitle: 'โปรเจกต์ใหม่',
      createDesc: 'ตั้งชื่อเวิร์กสเปซและเพิ่มโฟลเดอร์อย่างน้อยหนึ่งโฟลเดอร์',
      renameTitle: 'เปลี่ยนชื่อโปรเจกต์',
      addFolderTitle: 'เพิ่มโฟลเดอร์',
      namePlaceholder: 'เช่น Skunkworks',
      foldersLabel: 'โฟลเดอร์',
      ideaLabel: 'แนวคิด',
      ideaPlaceholder: 'โปรเจกต์นี้เกี่ยวกับอะไร (บันทึกไว้ใน IDEA.md)',
      ideaGenerate: 'สร้างไอเดีย',
      ideaGenerating: 'กำลังสร้าง…',
      ideaShuffle: 'สลับเทมเพลต',
      noFolders: 'ยังไม่ได้เพิ่มโฟลเดอร์',
      addFolder: 'เพิ่มโฟลเดอร์',
      primaryBadge: 'หลัก',
      removeFolder: 'นำออก',
      create: 'สร้าง',
      menu: 'การดำเนินการโปรเจกต์',
      menuRename: 'เปลี่ยนชื่อ',
      menuAppearance: 'รูปลักษณ์',
      noColor: 'ไม่มีสี',
      menuAddFolder: 'เพิ่มโฟลเดอร์',
      menuSetActive: 'ตั้งเป็นใช้งาน',
      menuDelete: 'ลบ',
      reveal: 'แสดงในโฟลเดอร์',
      copyPath: 'คัดลอกพาธ',
      removeFromSidebar: 'ซ่อนจากแถบด้านข้าง',
      createFailed: 'ไม่สามารถสร้างโปรเจกต์',
      staleBackend:
        'อัปเดตแบ็กเอนด์ของ OpenAmer เพื่อสร้างโปรเจกต์ — แบ็กเอนด์ของคุณเก่ากว่าแอปเดสก์ท็อปนี้ (การตั้งค่า → อัปเดต → แบ็กเอนด์)',
      deleteConfirm: 'การดำเนินการนี้จะลบโปรเจกต์ที่บันทึกไว้ออกจาก OpenAmer ไฟล์ รีโป git และเวิร์กทรีจะไม่ถูกแตะต้อง',
      startWork: 'เวิร์กทรีใหม่',
      newWorktreeTitle: 'เวิร์กทรีใหม่',
      newWorktreeDesc: 'ตั้งชื่อสาขาสำหรับเวิร์กทรีนี้',
      branchPlaceholder: 'เช่น my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ค้นหาสาขา…',
      baseBranchNone: 'ไม่พบสาขา',
      startWorkFailed: 'ไม่สามารถสร้างเวิร์กทรี',
      convertBranch: 'แปลงสาขา…',
      convertBranchTitle: 'แปลงสาขา',
      convertBranchDesc: 'เปิดสาขาที่เช็กเอาต์แล้ว หรือสร้างเวิร์กทรีสำหรับสาขาที่ว่าง',
      convertBranchPlaceholder: 'ค้นหาสาขา…',
      convertBranchInstead: 'แปลงสาขาที่มีอยู่',
      branchOpenExisting: 'เปิด',
      branchSwitchHome: 'สลับหน้าหลัก',
      branchCreateWorktree: 'เวิร์กทรีใหม่',
      branchesLoading: 'กำลังโหลดสาขา…',
      noBranches: 'ไม่พบสาขา',
      removeWorktree: 'ลบเวิร์กทรี',
      removeWorktreeFailed: 'ไม่สามารถลบเวิร์กทรี (มีการเปลี่ยนแปลงที่ยังไม่คอมมิต?)',
      removeWorktreeConfirm:
        'ลบออกจาก git (ลบไดเรกทอรี worktree; สาขายังอยู่) หรือเพียงซ่อนเลนจากแถบด้านข้างและเก็บ worktree ไว้ในดิสก์',
      removeWorktreeDirty:
        'worktree นี้มีการเปลี่ยนแปลงที่ยังไม่ commit บังคับลบ (ทิ้งการเปลี่ยนแปลงเหล่านั้น) หรือเพียงซ่อนเลนและเก็บไว้ในดิสก์',
      forceRemove: 'บังคับลบ',
      enter: label => `เปิด ${label}`,
      reorder: label => `จัดลำดับ ${label}`,
      toggle: label => `สลับเซสชัน ${label}`,
      back: 'ทุกโปรเจกต์'
    },
    newSessionIn: label => `เซสชันใหม่ใน ${label}`,
    showMoreIn: (count, label) => `แสดง ${count} เพิ่มเติมใน ${label}`,
    loading: 'กำลังโหลด…',
    loadMore: 'โหลดเพิ่มเติม',
    loadCount: step => `โหลดอีก ${step}`,
    row: {
      pin: 'ปักหมุด',
      unpin: 'เลิกปักหมุด',
      copyId: 'คัดลอก ID',
      export: 'ส่งออก',
      branchFrom: 'สาขา',
      rename: 'เปลี่ยนชื่อ',
      archive: 'เก็บถาวร',
      newWindow: 'หน้าต่างใหม่',
      hideTabBar: 'ซ่อนแถบแท็บ',
      openInNewTab: 'เปิดในแท็บใหม่',
      openInSplit: 'เปิดในมุมมองแยก',
      copyIdFailed: 'คัดลอก ID เซสชันไม่ได้',
      actionsFor: title => `การดำเนินการสำหรับ ${title}`,
      sessionActions: 'การดำเนินการเซสชัน',
      sessionRunning: 'เซสชันกำลังทำงาน',
      needsInput: 'ต้องการข้อมูลจากคุณ',
      waitingForAnswer: 'รอคำตอบของคุณ',
      finishedUnread: 'เสร็จแล้ว — ยังไม่ได้อ่าน',
      backgroundRunning: 'งานเบื้องหลังกำลังทำงาน',
      handoffOrigin: platform => `ส่งต่อจาก ${platform}`,
      ownedByProfile: profile => `โปรไฟล์: ${profile}`,
      renamed: 'เปลี่ยนชื่อแล้ว',
      renameFailed: 'เปลี่ยนชื่อไม่สำเร็จ',
      renameTitle: 'เปลี่ยนชื่อเซสชัน',
      renameDesc: 'ตั้งชื่อที่น่าจดจำให้แชตนี้ เว้นว่างเพื่อล้าง',
      untitledPlaceholder: 'เซสชันไม่มีชื่อ',
      untitledChat: id => `แชต ${id}`,
      ageNow: 'ตอนนี้',
      ageDay: 'วัน',
      ageHour: 'ชม.',
      ageMin: 'ม.'
    },
    dateDivider: {
      today: 'วันนี้ก่อนหน้านี้',
      yesterday: 'เมื่อวาน',
      thisWeek: 'สัปดาห์นี้ก่อนหน้านี้',
      lastWeek: 'สัปดาห์ที่แล้ว',
      thisMonth: 'เดือนนี้ก่อนหน้านี้'
    }
  },
  composer: {
    message: 'ข้อความ',
    wakingProfile: profile => `กำลังตื่นขึ้น ${profile}…`,
    placeholderStarting: 'กำลังเริ่ม OpenAmer...',
    placeholderReconnecting: 'กำลังเชื่อมต่อ OpenAmer ใหม่…',
    placeholderFollowUp: 'ส่งข้อความติดตาม',
    newSessionPlaceholders: [
      'เรากำลังสร้างอะไร?',
      'มอบงานให้ OpenAmer',
      'คุณกำลังคิดอะไรอยู่?',
      'อธิบายสิ่งที่คุณต้องการ',
      'เราควรจัดการเรื่องอะไร?',
      'ถามได้ทุกเรื่อง',
      'เริ่มด้วยเป้าหมาย'
    ],
    followUpPlaceholders: [
      'ส่งข้อความติดตาม',
      'เพิ่มบริบท',
      'ปรับคำขอให้ชัดขึ้น',
      'ต่อไปคืออะไร?',
      'ทำต่อไป',
      'ต่อยอดอีก',
      'ปรับหรือทำต่อ'
    ],
    startVoice: 'เริ่มสนทนาด้วยเสียง',
    queueMessage: 'จัดคิวข้อความ',
    steer: 'ควบคุมการทำงานปัจจุบัน',
    stop: 'หยุด',
    send: 'ส่ง',
    speaking: 'กำลังพูด',
    transcribing: 'กำลังถอดเสียง',
    thinking: 'กำลังคิด',
    muted: 'ปิดเสียง',
    listening: 'กำลังฟัง',
    muteMic: 'ปิดไมโครโฟน',
    unmuteMic: 'เปิดไมโครโฟน',
    stopListening: 'หยุดฟังและส่ง',
    stopShort: 'หยุด',
    endConversation: 'จบการสนทนาด้วยเสียง',
    endShort: 'จบ',
    stopDictation: 'หยุดการป้อนด้วยเสียง',
    transcribingDictation: 'กำลังถอดความการป้อนด้วยเสียง',
    voiceDictation: 'การป้อนด้วยเสียง',
    speakReplies: 'อ่านคำตอบออกเสียง',
    stopSpeakingReplies: 'หยุดอ่านคำตอบออกเสียง',
    lookupLoading: 'กำลังค้นหา…',
    lookupNoMatches: 'ไม่พบรายการที่ตรงกัน',
    lookupTry: 'ลอง',
    lookupOr: 'หรือ',
    commonCommands: 'คำสั่งที่ใช้บ่อย',
    hotkeys: 'ปุ่มลัด',
    helpFooter: 'เปิดแผงแบบเต็ม · backspace เพื่อปิด',
    commandDescs: {
      '/help': 'รายการคำสั่งและปุ่มลัดทั้งหมด',
      '/clear': 'เริ่มเซสชันใหม่',
      '/resume': 'กลับไปยังเซสชันก่อนหน้า',
      '/details': 'ควบคุมระดับรายละเอียดของบันทึก',
      '/copy': 'คัดลอกส่วนที่เลือกหรือข้อความล่าสุดของผู้ช่วย',
      '/quit': 'ออกจาก openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'อ้างอิงไฟล์ โฟลเดอร์ url, git',
      'composer.slash': 'พาเลตคำสั่ง slash',
      'composer.help': 'วิธีใช้ด่วนนี้ (ลบเพื่อปิด)',
      'composer.sendNewline': 'ส่ง · Shift+Enter ขึ้นบรรทัดใหม่',
      'composer.sendQueued': 'ส่งคิวถัดไป',
      'keybinds.openPanel': 'ทางลัดแป้นพิมพ์ทั้งหมด',
      'composer.cancel': 'ปิดป๊อปโอเวอร์ · ยกเลิกการรัน',
      'composer.history': 'สลับป๊อปโอเวอร์ / ประวัติ'
    },
    attachUrlTitle: 'แนบ URL',
    attachUrlDesc: 'OpenAmer จะดึงหน้าเว็บและรวมเป็นบริบทสำหรับเทิร์นนี้',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ระบุ URL แบบเต็ม เช่น ',
    attach: 'แนบ',
    queued: count => `${count} เข้าคิว`,
    queuedPaused: count => `${count} เข้าคิว — หยุดชั่วคราว`,
    attachmentOnly: 'เทิร์นที่มีเฉพาะไฟล์แนบ',
    emptyTurn: 'เทิร์นว่าง',
    attachments: count => `${count} ไฟล์แนบ ${count === 1 ? 'ไฟล์แนบ' : 'ไฟล์แนบ'}`,
    editingInComposer: 'กำลังแก้ไขในคอมโพเซอร์',
    editingQueuedInComposer: 'กำลังแก้ไขเทิร์นที่เข้าคิวในคอมโพเซอร์',
    queueEdit: 'แก้ไข',
    queueSendNext: 'ถัดไป',
    queueSend: 'ส่ง',
    queueDelete: 'ลบ',
    queueResume: 'ดำเนินการต่อ',
    queueResumeTip: 'หยุดชั่วคราวด้วย Stop — ดำเนินการส่งเทิร์นที่เข้าคิวต่อ',
    queueStuckTitle: 'ข้อความในคิวไม่ได้ถูกส่ง',
    queueStuckBody: 'เทิร์นในคิวส่งไม่สำเร็จซ้ำ ๆ ยังอยู่ในคิว — ลองส่งอีกครั้ง',
    previewUnavailable: 'ไม่สามารถแสดงตัวอย่างได้',
    previewLabel: label => `ดูตัวอย่าง ${label}`,
    couldNotPreview: label => `ไม่สามารถแสดงตัวอย่าง ${label}`,
    removeAttachment: label => `ลบ ${label}`,
    dictating: 'กำลังถอดเสียงพูด',
    preparingAudio: 'กำลังเตรียมเสียง',
    speakingResponse: 'กำลังพูดคำตอบ',
    readingAloud: 'กำลังอ่านออกเสียง',
    themeSuggestions: 'คำแนะนำธีมเดสก์ท็อป',
    noMatchingThemes: 'ไม่พบธีมที่ตรงกัน',
    themeTryPre: 'ลอง ',
    themeTryPost: '.',
    attachLabel: 'แนบ',
    files: 'ไฟล์…',
    folder: 'โฟลเดอร์…',
    images: 'รูปภาพ…',
    pasteImage: 'วางรูปภาพ',
    url: 'URL…',
    promptSnippets: 'ตัวอย่างพรอมต์…',
    tipPre: 'เคล็ดลับ: พิมพ์ ',
    tipPost: ' เพื่ออ้างอิงไฟล์แบบอินไลน์',
    snippetsTitle: 'ตัวอย่างพรอมต์',
    snippetsDesc: 'เลือกพรอมต์เริ่มต้นเพื่อใส่ในช่องเขียน',
    dropFiles: 'วางไฟล์เพื่อแนบ',
    dropSession: 'วางเพื่อเชื่อมแชตนี้',
    snippets: {
      codeReview: {
        label: 'รีวิวโค้ด',
        description: 'ตรวจสอบการเปลี่ยนแปลงปัจจุบันสำหรับรีเกรสชัน เคสขอบที่ตกหล่น และเทสต์ที่ขาดหาย',
        text: 'โปรดตรวจสิ่งนี้หาบั๊ก รีเกรสชัน และเทสต์ที่ขาด'
      },
      implementationPlan: {
        label: 'แผนการพัฒนา',
        description: 'ร่างแนวทางก่อนแตะโค้ด เพื่อให้ diff กระชับ',
        text: 'โปรดทำแผนการพัฒนาที่กระชับก่อนแก้โค้ด'
      },
      explainThis: {
        label: 'อธิบายสิ่งนี้',
        description: 'อธิบายการทำงานของโค้ดที่เลือกและลิงก์ไปยังไฟล์สำคัญ',
        text: 'โปรดอธิบายการทำงานและชี้ไปยังไฟล์สำคัญ'
      }
    },
    promptLab: {
      title: 'แล็บพรอมป์',
      description: 'ค้นหา เรียกดูตามหัวข้อ หรือบันทึกพรอมป์ของคุณเอง',
      searchPlaceholder: 'ค้นหาพรอมป์',
      saved: 'พรอมป์ที่บันทึกไว้',
      savedEmpty: 'ยังไม่มีพรอมป์ที่บันทึกไว้',
      topicsTitle: 'หัวข้อ',
      showLess: 'แสดงน้อยลง',
      showMore: 'แสดงเพิ่มเติม',
      filterAll: 'ทั้งหมด',
      filterCore: 'OpenAmer',
      filterOwn: 'ของฉัน',
      empty: 'ไม่พบพรอมป์ที่ตรงกัน',
      emptyHint: 'เลือกหัวข้ออื่นหรือล้างการค้นหา',
      newPrompt: 'พรอมป์ใหม่',
      newPromptTitle: 'ชื่อเรื่อง',
      newPromptBody: 'ข้อความพรอมป์พร้อม [ตัวยึดตำแหน่ง]',
      savePrompt: 'บันทึกพรอมป์',
      cancelPrompt: 'ยกเลิก',
      bookmark: 'บุ๊กมาร์กพรอมป์',
      unsavePrompt: 'ลบบุ๊กมาร์ก',
      removePrompt: 'ลบพรอมป์',
      suggestedByCore: 'แนะนำโดย OpenAmer',
      createdByYou: 'สร้างโดยคุณ',
      insertHint: 'บนพรอมป์เพื่อแทรกลงในช่องเขียน',
      topics: {
        analyze: 'วิเคราะห์',
        ask: 'ถาม',
        assist: 'ช่วย',
        followUp: 'ติดตามผล',
        code: 'เขียนโค้ด',
        create: 'สร้าง',
        edit: 'แก้ไข',
        learn: 'เรียนรู้',
        optimize: 'เพิ่มประสิทธิภาพ',
        personalize: 'ปรับให้เป็นส่วนตัว',
        prepare: 'เตรียม',
        troubleshoot: 'แก้ปัญหา'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'เปรียบเทียบการวิเคราะห์ที่ AI ช่วยกับการวิเคราะห์ด้วยมือสำหรับ [เป้าหมาย]: จุดแข็ง จุดบอด และวิธีใดชนะในกรณีใด',
          title: 'เปรียบเทียบ AI กับการวิเคราะห์ด้วยมือ'
        },
        'compare-options': {
          body: 'ระบุข้อดีและข้อเสียของ [ตัวเลือก ก] และ [ตัวเลือก ข] สำหรับ [โครงการ] เทียบกับเกณฑ์เดียวกัน แล้วแนะนำหนึ่งตัวพร้อมเหตุผล',
          title: 'ชั่งน้ำหนักตัวเลือก ก และ ข'
        },
        'compare-history': {
          body: 'เปรียบเทียบผลการดำเนินงานของ [โครงการหรือแนวทาง] ในช่วง [ช่วงเวลา] แล้วดึงบทเรียนที่ยังใช้ได้ออกมา',
          title: 'เปรียบเทียบผลงานที่ผ่านมา'
        },
        'summarize-differences': {
          body: 'สรุปความแตกต่างสำคัญระหว่าง [เครื่องมือ 1] และ [เครื่องมือ 2] สำหรับ [กรณีใช้งาน] ในตาราง: ความสามารถ ต้นทุน ความพยายาม ความเสี่ยง',
          title: 'สรุปความแตกต่างของเครื่องมือ'
        },
        'root-cause': {
          body: 'วิเคราะห์ [อาการ] และแยกสาเหตุรากออกจากอาการข้างเคียง สำหรับแต่ละสมมติฐาน ให้ระบุการตรวจสอบที่จะหักล้างสมมติฐานนั้น',
          title: 'แยกสาเหตุออกจากอาการ'
        },
        'measure-claim': {
          body: 'ข้อกล่าวอ้างของฉันคือ [ข้อกล่าวอ้าง] กำหนดการวัดที่แน่นอนซึ่งจะพิสูจน์หรือหักล้างข้อกล่าวอ้างนั้น แล้วดำเนินการและรายงานตัวเลข',
          title: 'เปลี่ยนข้อกล่าวอ้างให้เป็นการวัด'
        },
        'clarify-scope': {
          body: 'ก่อนลงมือทำ [งาน] ให้ถามฉันห้าคำถามที่คำตอบจะเปลี่ยนการออกแบบมากที่สุด',
          title: 'ทำให้ชัดก่อนลงมือสร้าง'
        },
        'challenge-assumptions': {
          body: 'ระบุทุกข้อสมมติฐานที่แผนนี้ตั้งไว้เกี่ยวกับ [area] พร้อมทำเครื่องหมายว่าข้อใดได้รับการยืนยันแล้วและข้อใดเป็นเพียงการคาดเดา',
          title: 'เปิดเผยข้อสมมติฐานที่ซ่อนอยู่'
        },
        'whats-missing': {
          body: 'อะไรยังขาดไปที่นี่จึงจะเรียก [goal] ว่าเสร็จสิ้นได้ ระบุช่องว่างด้านหลักฐาน การทดสอบ เอกสาร และการจัดการข้อผิดพลาดแยกกัน',
          title: 'อะไรยังขาดอยู่'
        },
        'decision-record': {
          body: 'เขียนบันทึกการตัดสินใจสั้น ๆ สำหรับ [decision]: บริบท ตัวเลือกที่พิจารณา ข้อสรุป ผลกระทบ และอะไรที่จะทำให้กลับการตัดสินใจนี้',
          title: 'เขียนบันทึกการตัดสินใจ'
        },
        'second-opinion': {
          body: 'ทำหน้าที่ผู้ตรวจสอบที่ไม่เชื่อ [plan or code] คุณคิดว่ามันจะพังที่ไหนก่อน และอะไรคือการป้องกันที่ถูกที่สุด',
          title: 'ขอความเห็นที่สอง'
        },
        'plan-my-day': {
          body: 'จัดลำดับงานที่ค้างอยู่ในโปรเจกต์นี้ตามผลกระทบ แล้วเลือกสามสิ่งที่ฉันควรทำวันนี้ พร้อมเหตุผลของแต่ละข้อ',
          title: 'วางแผนวันของฉัน'
        },
        'summarize-thread': {
          body: 'สรุปบทสนทนานี้: การตัดสินใจที่ทำ คำถามที่ยังค้าง และขั้นตอนถัดไป ให้อยู่ภายใน 150 คำ',
          title: 'สรุปการสนทนานี้'
        },
        'draft-reply': {
          body: 'ร่างคำตอบถึง [message] ในสไตล์ของฉัน: สั้น ตรงไปตรงมา ไม่มีคำเผิ่ม ระบุสิ่งเดียวที่ฉันยังต้องการจากพวกเขา',
          title: 'ร่างคำตอบ'
        },
        checklist: {
          body: 'แปลง [goal] เป็นรายการตรวจสอบเรียงลำดับ พร้อมขั้นตอนการยืนยันในแต่ละข้อ เพื่อไม่ให้อะไรถูกทำเครื่องหมายว่าเสร็จโดยไม่มีหลักฐาน',
          title: 'แปลงสิ่งนี้เป็นรายการตรวจสอบ'
        },
        'meeting-notes': {
          body: 'แปลงโน้ตเหล่านี้เป็นงานที่ต้องทำ พร้อมผู้รับผิดชอบและขั้นตอนถัดไป แล้วระบุสิ่งที่ยังไม่ได้ตัดสินใจ',
          title: 'โน้ตเป็นงานที่ต้องทำ'
        },
        'resume-work': {
          body: 'อ่านสถานะปัจจุบันของโปรเจกต์นี้ แล้วบอกฉันอย่างชัดเจนว่าเราหยุดที่ตรงไหน อะไรได้รับการยืนยันแล้ว และขั้นตอนถัดไปเพียงข้อเดียว',
          title: 'ทำต่อจากที่เราหยุดไว้'
        },
        'find-open-todos': {
          body: 'ค้นหา TODO, FIXME และโค้ดที่ทำค้างไว้ครึ่ง ๆ ในโปรเจกต์นี้ แล้วจัดอันดับตามความเสี่ยงหากปล่อยทิ้งไว้',
          title: 'ค้นหางานที่ค้างอยู่'
        },
        'recap-session': {
          body: 'สรุปเซสชันล่าสุดเกี่ยวกับ [topic]: อะไรเปลี่ยนไปบนดิสก์ อะไรเป็นแค่คำกล่าวอ้าง และอะไรยังต้องการหลักฐาน',
          title: 'สรุปเซสชันล่าสุด'
        },
        'catch-up-changes': {
          body: 'แสดงให้ฉันเห็นว่าอะไรเปลี่ยนไปในรีโปนี้ตั้งแต่ [date or commit] และแยกการเปลี่ยนพฤติกรรมออกจากการรีแฟกเตอร์และการจัดรูปแบบ',
          title: 'อัปเดตการเปลี่ยนแปลง'
        },
        'restore-context': {
          body: 'สร้างบริบทของฉันสำหรับ [task] ใหม่จากรีโปและโน้ต: มันทำอะไร ทดสอบอย่างไร และมักพังตรงไหน',
          title: 'กู้คืนบริบทของฉัน'
        },
        'code-review': {
          body: 'ตรวจการเปลี่ยนแปลงปัจจุบันหาการถดถอย กรณีขอบที่ตกหล่น และการทดสอบที่ขาดหาย รายงานสิ่งที่พบตามระดับความรุนแรง พร้อมไฟล์และบรรทัด',
          title: 'ตรวจโค้ด'
        },
        'implementation-plan': {
          body: 'เขียนแผนลงมือทำสั้น ๆ ก่อนแก้โค้ด: ไฟล์ ลำดับการเปลี่ยนแปลง ความเสี่ยง และวิธีตรวจสอบแต่ละขั้น',
          title: 'แผนลงมือทำ'
        },
        'explain-this': {
          body: 'อธิบายว่าสิ่งนี้ทำงานอย่างไรและชี้ไฟล์สำคัญให้ฉัน: จุดเริ่มต้น การไหลของข้อมูล และส่วนที่ไม่ชัดเจน',
          title: 'อธิบายโค้ดนี้'
        },
        'write-tests': {
          body: 'เขียนการทดสอบที่การเปลี่ยนแปลงนี้ขาดไป รวมถึงหนึ่งรายการที่ล้มเหลวก่อนการแก้ไข รันและแสดงผลลัพธ์',
          title: 'เขียนการทดสอบที่ขาดไป'
        },
        'find-bug': {
          body: 'หาสาเหตุที่ [symptom] เกิดขึ้น ตั้งสมมติฐานทีละข้อ พิสูจน์หรือหักล้างด้วยการวัด แล้วจึงแก้โค้ด',
          title: 'หาบั๊ก'
        },
        'tighten-diff': {
          body: 'ลดการเปลี่ยนแปลงนี้ให้เหลือดิฟฟ์ที่เล็กที่สุดที่แก้ปัญหาได้ ระบุสิ่งที่จะตัดออกและเหตุผล',
          title: 'ทำให้ดิฟฟ์เล็กไว้'
        },
        'scaffold-feature': {
          body: 'วางโครง [feature] แบบครบวงจร: โมเดลข้อมูล จุดเริ่มต้น การทดสอบ และเอกสาร ตั้งชื่อทุกไฟล์ที่สร้าง',
          title: 'วางโครงฟีเจอร์'
        },
        'write-readme': {
          body: 'เขียน README สำหรับโปรเจกต์นี้: มันทำอะไร วิธีรัน วิธีตรวจสอบว่าทำงานได้ และข้อจำกัดที่ทราบ',
          title: 'เขียน README'
        },
        'api-endpoint': {
          body: 'เพิ่มเอนด์พอยต์สำหรับ [resource]: เส้นทาง การตรวจสอบความถูกต้อง กรณีข้อผิดพลาด และการทดสอบหนึ่งรายการต่อกรณี ทำตามรูปแบบที่มีอยู่',
          title: 'เพิ่มเอนด์พอยต์'
        },
        'ui-component': {
          body: 'สร้าง [component] ด้วยองค์ประกอบพื้นฐานที่มีอยู่: สถานะกำลังโหลด ว่าง ข้อผิดพลาด และเต็ม พร้อมการเข้าถึงด้วยคีย์บอร์ด',
          title: 'สร้างคอมโพเนนต์ UI'
        },
        'sample-data': {
          body: 'สร้างข้อมูลตัวอย่างสมจริงสำหรับ [entity]: 20 แถวที่เผยกรณีขอบที่ UI ต้องรองรับ',
          title: 'สร้างข้อมูลตัวอย่าง'
        },
        'rename-across': {
          body: 'เปลี่ยนชื่อ [old name] เป็น [new name] ในทุกที่ที่ใช้ รวมถึงเทสต์ เอกสาร และคอนฟิก แสดงรายการก่อนแก้ไข',
          title: 'เปลี่ยนชื่อทั่วทั้งโค้ดเบส'
        },
        'extract-function': {
          body: 'แยก [block] ออกมาเป็นฟังก์ชันที่มีชื่อ พร้อมเทสต์ คงพฤติกรรมเดิมไว้ และอธิบายว่าทำไมชื่อนี้จึงเหมาะสม',
          title: 'แยกเป็นฟังก์ชัน'
        },
        'migrate-api': {
          body: 'ย้าย [call site] ไปใช้ [new API] ระบุความต่างด้านพฤติกรรมทุกข้อ และครอบคลุมแต่ละข้อด้วยเทสต์',
          title: 'ย้ายไปใช้ API ใหม่'
        },
        'update-deps': {
          body: 'อัปเดต [dependency] เป็นเวอร์ชันที่เข้ากันได้ล่าสุด รันการตรวจสอบ และรายงานว่าอะไรพัง พร้อมกับ diff ที่แก้ไข',
          title: 'อัปเดต dependency'
        },
        'format-pass': {
          body: 'รันฟอร์แมตเตอร์บน [path] เป็นคอมมิตแยกต่างหาก เพื่อให้การเปลี่ยนแปลงจริงครั้งถัดไปอ่านง่าย พิสูจน์ว่า diff เป็นการจัดรูปแบบเท่านั้น',
          title: 'ปรับแต่งเฉพาะรูปแบบ'
        },
        'tour-codebase': {
          body: 'พาเดินชมโค้ดเบสนี้: ไฟล์ห้าไฟล์ที่อธิบายได้มากที่สุด เรียงตามลำดับที่ถูกต้อง พร้อมคำอธิบายหนึ่งประโยคต่อไฟล์',
          title: 'พาเดินชมโค้ดเบส'
        },
        'teach-concept': {
          body: 'สอนเรื่อง [concept] โดยเริ่มจากสิ่งที่ฉันรู้อยู่แล้วเกี่ยวกับ [related thing] พร้อมตัวอย่างที่คำนวณแล้วหนึ่งข้อ และกับดักหนึ่งข้อ',
          title: 'สอนแนวคิดนี้'
        },
        'trace-dataflow': {
          body: 'ตาม [value] ตั้งแต่จุดที่เข้ามาในระบบจนถึงจุดที่ถูกเก็บและแสดงผล เรียกแต่ละจุดที่ผ่านตามชื่อไฟล์และฟังก์ชัน',
          title: 'ตามการไหลของข้อมูล'
        },
        'quiz-me': {
          body: 'ทดสอบฉันเรื่อง [topic] ด้วยคำถามห้าข้อที่ยากขึ้นเรื่อย ๆ แล้วอธิบายข้อที่ฉันพลาด',
          title: 'ทดสอบฉัน'
        },
        'reading-list': {
          body: 'ให้รายการอ่านสั้น ๆ เกี่ยวกับ [topic]: เรียงแหล่งข้อมูลหลักมาก่อน พร้อมบอกว่าแต่ละแหล่งตอบคำถามอะไรและตอบไม่ได้อะไร',
          title: 'คัดสรรรายการอ่าน'
        },
        'profile-hotpath': {
          body: 'โปรไฟล์ [path or function] และระบุสามต้นทุนสูงสุดพร้อมตัวเลข อย่าเปลี่ยนอะไรจนกว่าจะวัดซ้ำ',
          title: 'โปรไฟล์จุดร้อน'
        },
        'reduce-tokens': {
          body: 'ลดต้นทุนโทเคนของ [prompt or request] ลงครึ่งหนึ่งโดยไม่ทำให้ส่วนที่เปลี่ยนคำตอบหายไป แสดงก่อนและหลัง',
          title: 'ลดต้นทุนโทเคน'
        },
        'cache-plan': {
          body: 'ออกแบบแคชสำหรับ [call]: คีย์ การรีเฟรช ความเสี่ยงที่ข้อมูลจะค้างเก่า และเทสต์ที่พิสูจน์ว่าการอ่านค่าค้างเก่าเป็นไปไม่ได้',
          title: 'เพิ่มแคช'
        },
        'query-tuning': {
          body: 'ทำให้ [คิวรี] เร็วขึ้นและแสดงแผนก่อนและหลัง ถ้าแผนไม่เปลี่ยน ให้บอกเช่นนั้นแล้วหยุด',
          title: 'ปรับแต่งคิวรี'
        },
        'bundle-size': {
          body: 'อธิบายว่าอะไรทำให้ [บันเดิล] โตขึ้น [ขนาด] และลบมันออกโดยไม่เปลี่ยนพฤติกรรม พิสูจน์ส่วนต่างขนาด',
          title: 'ลดขนาดบันเดิล'
        },
        'set-tone': {
          body: 'จากนี้ไปตอบเป็น [โทน เช่น ตรงและสั้น] เก็บโค้ดและคอมมิตเป็นภาษาอังกฤษ',
          title: 'ตั้งโทน'
        },
        'set-format': {
          body: 'ตอบด้วยผลลัพธ์ก่อน แล้วตามด้วยบรรทัดสนับสนุนไม่เกินสามบรรทัด ไม่มีคำนำ ไม่มีสรุปตอนท้าย',
          title: 'ตั้งรูปแบบคำตอบ'
        },
        'define-boundaries': {
          body: 'จำกฎเหล่านี้สำหรับโปรเจกต์นี้: ทำ [สิ่งนี้] เสมอ ห้าม [ทำสิ่งนั้น] ใช้กฎโดยไม่ถามอีก',
          title: 'กำหนดสิ่งที่ทำและไม่ทำ'
        },
        'remember-context': {
          body: 'เก็บสิ่งนี้เป็นบริบทถาวร: [ข้อเท็จจริง] ใช้ในเซสชันถัดไปโดยไม่ถาม',
          title: 'จำบริบทนี้'
        },
        'explain-my-style': {
          body: 'อ่านข้อความล่าสุดของฉันและอธิบายสไตล์การทำงานของฉันเป็นห้าข้อ แล้วบอกว่าคุณควรเปลี่ยนอะไรเพื่อให้เข้ากับมัน',
          title: 'อ่านสไตล์ของฉัน'
        },
        'release-checklist': {
          body: 'เขียนเช็กลิสต์การเผยแพร่สำหรับ [เวอร์ชัน]: อะไรได้รับการตรวจสอบ อะไรจัดส่ง อะไรประกาศ และเงื่อนไขการย้อนกลับ',
          title: 'เช็กลิสต์การเผยแพร่'
        },
        'migration-plan': {
          body: 'เขียนแผนการย้ายสำหรับ [การเปลี่ยนแปลง]: ลำดับขั้นตอน อะไรที่รันซ้ำได้อย่างปลอดภัย และวิธีตรวจสอบแต่ละระยะ',
          title: 'แผนการย้าย'
        },
        'test-plan': {
          body: 'เขียนแผนการทดสอบสำหรับ [ฟีเจอร์]: เคสที่สำคัญ หนึ่งการทดสอบต่อเคส และคุณจะเขียนอันไหนก่อน',
          title: 'แผนการทดสอบ'
        },
        'risk-register': {
          body: 'ระบุความเสี่ยงของ [แผน] พร้อมโอกาสเกิด ผลกระทบ และสัญญาณเตือนเร็วที่สุดที่ถูกที่สุดสำหรับแต่ละข้อ',
          title: 'ทะเบียนความเสี่ยง'
        },
        'rollback-plan': {
          body: 'เขียนแผนการย้อนกลับสำหรับ [การเปลี่ยนแปลง]: ขั้นตอนย้อนกลับที่แน่นอน ข้อมูลใดต้องเก็บรักษา และวิธีพิสูจน์ว่าการย้อนกลับได้ผล',
          title: 'แผนการย้อนกลับ'
        },
        'debug-repro': {
          body: 'สร้างตัวอย่างทำซ้ำที่เล็กที่สุดของ [bug] และแสดงว่ามันล้มเหลว อย่าแก้ก่อนที่ตัวอย่างทำซ้ำจะเชื่อถือได้',
          title: 'สร้างตัวอย่างทำซ้ำ'
        },
        'read-stacktrace': {
          body: 'อ่านสแต็กเทรซนี้ ระบุเฟรมแรกที่เป็นของเรา และบอกว่าโค้ดอยู่ในสถานะใด ณ จุดนั้น',
          title: 'อ่านสแต็กเทรซ'
        },
        'flaky-test': {
          body: 'หาสาเหตุที่ [test] ไม่เสถียร: เป็นเรื่องจังหวะ สถานะที่ใช้ร่วมกัน หรือสภาพแวดล้อม? รายงานหลักฐาน แล้วแก้ที่ต้นเหตุ',
          title: 'จัดการทดสอบที่ไม่เสถียร'
        },
        'env-diff': {
          body: 'เปรียบเทียบสภาพแวดล้อมที่ [thing] ทำงานได้กับที่มันล้มเหลว: เวอร์ชัน พาธ ตัวแปรสภาพแวดล้อม สิทธิ์',
          title: 'เปรียบเทียบสภาพแวดล้อม'
        },
        'recover-state': {
          body: 'สถานะนี้เสียหาย: [symptom] ระบุว่าอะไรยังสมบูรณ์อยู่ สำรองข้อมูลไว้ แล้วซ่อมด้วยขั้นตอนที่ตรวจสอบได้ทีละขั้น',
          title: 'กู้คืนสถานะที่เสียหาย'
        }
      }
    }
  },
  statusStack: {
    agents: 'เอเจนต์',
    background: count => `${count} พื้นหลัง`,
    subagents: count => `${count} ซับเอเจนต์ ${count === 1 ? 'เอเจนต์ย่อย' : 'เอเจนต์ย่อย'}`,
    todos: (done, total) => `งาน ${done}/${total}`,
    running: 'กำลังทำงาน',
    stop: 'หยุด',
    dismiss: 'ปิด',
    exit: code => `ออก ${code}`,
    coding: {
      title: 'เวิร์กกิงทรี',
      noBranch: 'ไม่มีสาขา',
      detached: 'ดีทาชด์',
      clean: 'สะอาด',
      changed: count => `เปลี่ยนแปลง ${count}`,
      ahead: count => `นำหน้า ${count}`,
      behind: count => `ตามหลัง ${count}`,
      review: 'ตรวจสอบ',
      close: 'ปิด',
      openChanges: 'เปิดการเปลี่ยนแปลง',
      openFile: 'เปิดไฟล์',
      stage: 'สเตจ',
      unstage: 'ยกเลิกสเตจ',
      stageAll: 'สเตจทั้งหมด',
      viewAsTree: 'ดูแบบทรี',
      viewAsList: 'ดูแบบรายการ',
      revert: 'ย้อนกลับ',
      revertAll: 'ย้อนกลับทั้งหมด',
      revertConfirm: 'ทิ้งการเปลี่ยนแปลงของไฟล์นี้และคืนค่าเป็นสถานะที่คอมมิตไว้? ไม่สามารถย้อนกลับได้',
      revertAllConfirm: 'ทิ้งการเปลี่ยนแปลงทั้งหมดและคืนค่าไฟล์เป็นสถานะที่คอมมิตไว้? ไม่สามารถย้อนกลับได้',
      staged: 'อยู่ในสเตจ',
      noChanges: 'ไม่มีการเปลี่ยนแปลง',
      notRepo: 'ไม่ใช่ที่เก็บโค้ด git',
      noDiff: 'ไม่มีความต่างให้แสดง',
      scopeUncommitted: 'ยังไม่คอมมิต',
      scopeBranch: 'สาขา',
      scopeLastTurn: 'รอบล่าสุด',
      commit: 'คอมมิต',
      commitAndPush: 'คอมมิตและพุช',
      commitPlaceholder: 'ข้อความ (⌘↵ เพื่อคอมมิต)',
      generateCommitMessage: 'สร้างข้อความคอมมิต',
      stopGenerating: 'หยุดสร้าง',
      createPr: 'สร้าง PR',
      openPr: 'เปิด PR',
      ghMissing: 'ติดตั้ง GitHub CLI (gh) และลงชื่อเข้าใช้เพื่อเปิด PR',
      agentShip: 'ขอให้ OpenAmer เปิด PR',
      agentShipPrompt:
        'ตรวจสอบการเปลี่ยนแปลงปัจจุบัน, commit ด้วยข้อความ conventional-commit ที่ชัดเจน, push สาขา และเปิด pull request',
      newBranch: 'สาขาใหม่',
      branchOffFrom: base => `สร้างสาขาใหม่จาก ${base}`,
      switchTo: branch => `สลับไปที่ ${branch}`,
      switchFailed: branch => `ไม่สามารถสลับไปที่ ${branch} ได้`,
      worktrees: 'เวิร์กทรี'
    }
  },
  updates: {
    stages: {
      idle: 'กำลังเตรียมการ…',
      prepare: 'กำลังเตรียมการ…',
      fetch: 'กำลังดาวน์โหลด…',
      pull: 'ใกล้เสร็จแล้ว…',
      pydeps: 'กำลังดำเนินการขั้นสุดท้าย…',
      update: 'กำลังอัปเดต OpenAmer…',
      rebuild: 'กำลังสร้างแอปเดสก์ท็อปใหม่…',
      restart: 'กำลังรีสตาร์ท OpenAmer…',
      done: 'อัปเดตเสร็จสมบูรณ์',
      manual: 'อัปเดตจากเทอร์มินัลของคุณ',
      guiSkew: 'อัปเดตแอปเดสก์ท็อป',
      error: 'หยุดการอัปเดตชั่วคราว'
    },
    checking: 'กำลังค้นหาการอัปเดต…',
    checkFailedTitle: 'ไม่สามารถตรวจสอบการอัปเดตได้',
    tryAgain: 'ลองอีกครั้ง',
    notAvailableTitle: 'ไม่มีอัปเดต',
    unsupportedMessage: 'OpenAmer เวอร์ชันนี้ไม่สามารถอัปเดตตัวเองจากภายในแอปได้',
    connectionRetry: 'ตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง',
    latestBody: 'คุณกำลังใช้เวอร์ชันล่าสุด',
    latestBodyBackend: 'แบ็กเอนด์กำลังใช้เวอร์ชันล่าสุด',
    allSetTitle: 'พร้อมใช้งานแล้ว',
    availableTitle: 'มีอัปเดตใหม่',
    availableBody: 'OpenAmer เวอร์ชันใหม่พร้อมติดตั้งแล้ว',
    availableTitleBackend: 'มีอัปเดตแบ็กเอนด์',
    availableBodyBackend: 'แบ็กเอนด์ OpenAmer ที่เชื่อมต่อมีเวอร์ชันใหม่พร้อมติดตั้งแล้ว',
    availableBodyNoChangelog: 'เวอร์ชันใหม่พร้อมแล้ว ไม่มีบันทึกประจำรุ่นสำหรับการติดตั้งประเภทนี้',
    updateNow: 'อัปเดตตอนนี้',
    maybeLater: 'ไว้ทีหลัง',
    moreChanges: count =>
      `+ รวมการเปลี่ยนแปลงเพิ่มอีก ${count} รายการ ${count === 1 ? 'การเปลี่ยนแปลง' : 'การเปลี่ยนแปลง'}.`,
    manualTitle: 'อัปเดตจากเทอร์มินัลของคุณ',
    manualBody: 'คุณติดตั้ง OpenAmer จากบรรทัดคำสั่ง การอัปเดตจึงทำจากที่นั่นด้วย วางสิ่งนี้ในเทอร์มินัลของคุณ:',
    manualPickedUp: 'OpenAmer จะใช้เวอร์ชันใหม่เมื่อคุณเปิดแอปครั้งถัดไป',
    guiSkewTitle: 'อัปเดตแอปเดสก์ท็อป',
    guiSkewBody:
      'แบ็กเอนด์ได้รับการอัปเดตแล้ว แต่แพ็กเกจแอปเดสก์ท็อปนี้ไม่ได้เปลี่ยนแปลง อัปเดตหรือติดตั้ง OpenAmer เดสก์ท็อปแอปใหม่ (AppImage / .deb / .rpm ของคุณ) ให้ตรงกัน',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    done: 'เสร็จสิ้น',
    applyingBody:
      'ตัวอัปเดต OpenAmer จะทำงานในหน้าต่างของตัวเองและเปิด OpenAmer ใหม่โดยอัตโนมัติเมื่อเสร็จ โปรดอย่าเปิด OpenAmer เองขณะกำลังอัปเดต',
    applyingBodyBackend:
      'แบ็กเอนด์ระยะไกลกำลังติดตั้งการอัปเดตและจะรีสตาร์ท OpenAmer จะเชื่อมต่อใหม่โดยอัตโนมัติเมื่อกลับมา',
    applyingClose: 'หน้าต่างนี้จะปิดระหว่างการอัปเดต จากนั้น OpenAmer จะเปิดขึ้นใหม่เอง',
    errorTitle: 'การอัปเดตไม่เสร็จสิ้น',
    errorBody: 'ไม่ต้องกังวล — ไม่มีข้อมูลสูญหาย คุณลองอีกครั้งได้เลยตอนนี้',
    notNow: 'ไม่ใช่ตอนนี้',
    applyStatus: {
      preparing: 'กำลังอัปเดตแบ็กเอนด์…',
      pulling: 'แบ็กเอนด์กำลังอัปเดต…',
      restarting: 'กำลังรีสตาร์ทแบ็กเอนด์เพื่อโหลดการอัปเดต…',
      notAvailable: 'ไม่มีอัปเดตสำหรับแบ็กเอนด์นี้',
      failed: 'อัปเดตแบ็กเอนด์ล้มเหลว',
      noReturn: 'แบ็กเอนด์กลับมาออนไลน์ไม่สำเร็จ การอัปเดตอาจไม่เสร็จสมบูรณ์ — ตรวจสอบโฮสต์แบ็กเอนด์'
    },
    appErrors: {
      updateLocked:
        'การอัปเดตถูกยกเลิก: หน้าต่าง OpenAmer อื่นหรือเทอร์มินัลที่รัน openamer อยู่กำลังถือการติดตั้งนี้ไว้ ปิดแล้วลองอีกครั้ง',
      updateFailed: 'การอัปเดตไม่เสร็จสมบูรณ์ ไม่ต้องกังวล — ไม่มีข้อมูลสูญหาย คุณลองอีกครั้งได้เลยตอนนี้'
    }
  },
  install: {
    stageStates: {
      pending: 'รอดำเนินการ',
      running: 'กำลังติดตั้ง',
      succeeded: 'เสร็จสิ้น',
      skipped: 'ข้ามแล้ว',
      failed: 'ล้มเหลว'
    },
    oneTimeTitle: 'OpenAmer ต้องติดตั้งครั้งเดียว',
    unsupportedDesc: platform =>
      `ยังไม่มีการติดตั้งอัตโนมัติเมื่อเปิดครั้งแรกบน ${platform} เปิดเทอร์มินัลและรันคำสั่งด้านล่าง จากนั้นเปิดแอปนี้อีกครั้ง การเปิดครั้งถัดไปจะข้ามขั้นตอนนี้`,
    installCommand: 'คำสั่งติดตั้ง',
    copyCommand: 'คัดลอกคำสั่ง',
    viewDocs: 'ดูเอกสารติดตั้ง',
    installTo: 'จะติดตั้งไปที่',
    retryAfterRun: 'รันแล้ว -- ลองใหม่',
    setupChoiceTitle: 'ตั้งค่า OpenAmer Desktop',
    setupChoiceDesc: 'เชื่อมต่อแอปนี้กับเกตเวย์ OpenAmer ที่คุณใช้งานอยู่แล้ว หรือติดตั้ง OpenAmer ในเครื่องนี้',
    connectExistingTitle: 'เชื่อมต่อกับ OpenAmer ที่มีอยู่แล้ว',
    connectExistingShort: 'เชื่อมต่อที่มีอยู่',
    connectExistingDesc: 'ใช้แบ็กเอนด์ระยะไกลด้วยโทเคนเซสชันหรือเข้าสู่ระบบผ่านเบราว์เซอร์ จะไม่มีการติดตั้งในเครื่อง',
    installLocalTitle: 'ติดตั้ง OpenAmer ในเครื่อง',
    installLocalDesc: 'ดาวน์โหลด OpenAmer สร้างสภาพแวดล้อม Python และเรียกใช้แบ็กเอนด์บนเครื่องนี้',
    localStartUnavailable: 'ไม่สามารถเริ่มการติดตั้งในเครื่องได้ กรุณาเริ่ม OpenAmer Desktop ใหม่แล้วลองอีกครั้ง',
    remoteSetupTitle: 'เชื่อมต่อกับ OpenAmer ที่มีอยู่แล้ว',
    remoteSetupDesc: 'ป้อน URL เกตเวย์ของคุณ OpenAmer Desktop จะตรวจสอบว่าต้องใช้โทเคนหรือเข้าสู่ระบบผ่านเบราว์เซอร์',
    remoteUrlTitle: 'URL เกตเวย์',
    remoteUrlDesc: 'ใช้ URL หลักของเกตเวย์ OpenAmer โดยรวม https:// เมื่อเป็นแบบระยะไกล',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'กำลังตรวจสอบการยืนยันตัวตนของเกตเวย์...',
    probeError: 'ไม่สามารถเข้าถึงเกตเวย์ OpenAmer นั้นได้',
    identityProvider: 'ผู้ให้บริการยืนยันตัวตนของคุณ',
    authTitle: 'การยืนยันตัวตน',
    authNeedsOauth: provider => `ลงชื่อเข้าใช้ด้วย ${provider} ก่อนทดสอบเกตเวย์นี้`,
    authSignedIn: 'เข้าสู่ระบบผ่านเบราว์เซอร์สำเร็จแล้ว',
    connected: 'เชื่อมต่อแล้ว',
    signIn: 'เข้าสู่ระบบ',
    signInWith: provider => `ลงชื่อเข้าใช้ด้วย ${provider}`,
    enterUrlFirst: 'ป้อน URL เกตเวย์ก่อน',
    signInIncomplete: 'หน้าต่างเข้าสู่ระบบปิดก่อนที่การยืนยันตัวตนจะเสร็จสมบูรณ์',
    tokenTitle: 'โทเคนเซสชัน',
    tokenDesc: 'วางโทเคนเซสชันจากไฟล์ .env ของเกตเวย์ระยะไกล',
    pasteSessionToken: 'วางโทเค็นเซสชัน',
    incompleteSignInTest: 'ลงชื่อเข้าใช้ก่อนทดสอบเกตเวย์ที่ต้องใช้ OAuth นี้',
    incompleteTokenTest: 'ป้อนโทเค็นเซสชันก่อนทดสอบเกตเวย์นี้',
    testConnection: 'ทดสอบการเชื่อมต่อ',
    testSucceeded: (baseUrl, version) => `เชื่อมต่อกับ ${baseUrl}${version ? ` (${version})` : ''} แล้ว`,
    applyRemote: 'นำไปใช้และเชื่อมต่อใหม่',
    backToSetup: 'กลับ',
    failedTitle: 'ติดตั้งไม่สำเร็จ',
    settingUpTitle: 'กำลังตั้งค่า OpenAmer Agent',
    finishingTitle: 'กำลังเสร็จสิ้น',
    failedDesc:
      'มีขั้นตอนการติดตั้งขั้นตอนหนึ่งล้มเหลว บน Windows อาจเกิดขึ้นได้หากมี OpenAmer CLI หรือแอปเดสก์ท็อปอีกตัวกำลังทำงานอยู่ หยุดอินสแตนซ์ OpenAmer ที่กำลังทำงานทั้งหมด แล้วลองอีกครั้ง ตรวจสอบรายละเอียดด้านล่างหรือบันทึกของเดสก์ท็อปสำหรับข้อความเต็ม',
    activeDesc:
      'นี่เป็นการตั้งค่าครั้งเดียว ตัวติดตั้ง OpenAmer กำลังดาวน์โหลด dependencies และกำหนดค่าคอมพิวเตอร์ของคุณ การเปิดครั้งถัดไปจะข้ามขั้นตอนนี้',
    progress: (completed, total) => `${completed} จาก ${total} ขั้นตอนเสร็จสิ้น`,
    currentStage: stage => ` -- ตอนนี้: ${stage}`,
    fetchingManifest: 'กำลังดึงรายการติดตั้ง...',
    error: 'ข้อผิดพลาด',
    hideOutput: 'ซ่อนเอาต์พุตตัวติดตั้ง',
    showOutput: 'แสดงเอาต์พุตตัวติดตั้ง',
    lines: count => `${count} บรรทัด ${count === 1 ? 'บรรทัด' : 'บรรทัด'}`,
    noOutput: 'ยังไม่มีเอาต์พุต',
    cancelling: 'กำลังยกเลิก...',
    cancelInstall: 'ยกเลิกการติดตั้ง',
    transcriptSaved: 'บันทึกข้อความเต็มไว้ที่',
    copiedOutput: 'คัดลอกแล้ว!',
    copyOutput: 'คัดลอกเอาต์พุต',
    reloadRetry: 'โหลดใหม่และลองอีกครั้ง'
  },
  onboarding: {
    headerTitle: 'มาตั้งค่า OpenAmer Agent กันเถอะ',
    headerDesc: 'เชื่อมต่อผู้ให้บริการโมเดลเพื่อเริ่มแชต ตัวเลือกส่วนใหญ่ใช้คลิกเดียว',
    preparingInstall: 'OpenAmer กำลังติดตั้งให้เสร็จ โดยปกติใช้เวลาไม่ถึงหนึ่งนาทีในการเปิดครั้งแรก',
    starting: 'กำลังเริ่ม OpenAmer…',
    lookingUpProviders: 'กำลังค้นหาผู้ให้บริการ...',
    collapse: 'ย่อ',
    otherProviders: 'ผู้ให้บริการอื่น',
    haveApiKey: 'ฉันมีคีย์ API',
    chooseLater: 'จะเลือกผู้ให้บริการภายหลัง',
    recommended: 'แนะนำ',
    connected: 'เชื่อมต่อแล้ว',
    featuredPitch: 'สมัครครั้งเดียว โมเดลล้ำสมัย 300+ — วิธีที่แนะนำในการรัน OpenAmer',
    fireworksPitch: 'API โมเดลโดยตรง — โมเดลล้ำสมัยที่โฮสต์โดย Fireworks',
    openRouterPitch: 'คีย์เดียว หลายร้อยโมเดล — ค่าเริ่มต้นที่มั่นคง',
    apiKeyOptions: {
      fireworks: {
        short: 'API โมเดลโดยตรง',
        description: 'เข้าถึงโมเดลที่โฮสต์โดย Fireworks AI โดยตรง'
      },
      openrouter: {
        short: 'คีย์เดียว หลายโมเดล',
        description: 'โฮสต์หลายร้อยโมเดลด้วยคีย์เดียว เหมาะเป็นค่าเริ่มต้นสำหรับการติดตั้งใหม่'
      },
      openai: {
        short: 'โมเดลระดับ GPT',
        description: 'เข้าถึงโมเดล OpenAI โดยตรง'
      },
      gemini: {
        short: 'โมเดล Gemini',
        description: 'เข้าถึงโมเดล Google Gemini โดยตรง'
      },
      xai: {
        short: 'โมเดล Grok',
        description: 'เข้าถึงโมเดล xAI Grok โดยตรง'
      },
      local: {
        short: 'โฮสต์เอง',
        description:
          'ชี้ OpenAmer ไปยังปลายทางที่รองรับ OpenAI ภายในเครื่องหรือที่โฮสต์เอง (vLLM, llama.cpp, Ollama ฯลฯ)'
      }
    },
    backToSignIn: 'กลับไปเข้าสู่ระบบ',
    getKey: 'รับคีย์',
    replaceCurrent: 'แทนที่ค่าปัจจุบัน',
    pasteApiKey: 'วางคีย์ API',
    localApiKeyPlaceholder: 'API key (ไม่บังคับ — ใช้เฉพาะเมื่อ endpoint ของคุณต้องการ)',
    couldNotSave: 'ไม่สามารถบันทึกข้อมูลรับรองได้',
    connecting: 'กำลังเชื่อมต่อ',
    update: 'อัปเดต',
    flowSubtitles: {
      pkce: 'เปิดเบราว์เซอร์เพื่อเข้าสู่ระบบ แล้วกลับมาต่อที่นี่',
      device_code: 'เปิดหน้ายืนยันในเบราว์เซอร์ของคุณ — OpenAmer เชื่อมต่อให้อัตโนมัติ',
      external: 'เข้าสู่ระบบในเทอร์มินัลหนึ่งครั้ง แล้วกลับมาที่แชท'
    },
    startingSignIn: provider => `กำลังเริ่มเข้าสู่ระบบสำหรับ ${provider}...`,
    verifyingCode: provider => `กำลังยืนยันรหัสของคุณกับ ${provider}...`,
    connectedProvider: provider => `${provider} เชื่อมต่อแล้ว`,
    connectedPicking: provider => `${provider} เชื่อมต่อแล้ว กำลังเลือกโมเดลเริ่มต้น...`,
    signInFailed: 'เข้าสู่ระบบไม่สำเร็จ ลองอีกครั้ง',
    pickDifferentProvider: 'เลือกผู้ให้บริการอื่น',
    signInWith: provider => `เข้าสู่ระบบด้วย ${provider}`,
    openedBrowser: provider => `เราเปิด ${provider} ในเบราว์เซอร์ของคุณแล้ว`,
    authorizeThere: 'อนุญาตให้ OpenAmer ที่นั่น',
    copyAuthCode: 'คัดลอกรหัสการอนุญาตแล้ววางด้านล่าง',
    pasteAuthCode: 'วางรหัสการอนุญาต',
    reopenAuthPage: 'เปิดหน้าอนุญาตอีกครั้ง',
    autoBrowser: provider =>
      `เราเปิด ${provider} ในเบราว์เซอร์ของคุณแล้ว อนุญาตให้ OpenAmer ที่นั่น แล้วคุณจะเชื่อมต่อได้อัตโนมัติ — ไม่ต้องคัดลอกหรือวางอะไร`,
    reopenSignInPage: 'เปิดหน้าเข้าสู่ระบบอีกครั้ง',
    waitingAuthorize: 'กำลังรอคุณอนุญาต...',
    externalPending: provider =>
      `${provider} เข้าสู่ระบบผ่าน CLI ของตัวเอง เรียกคำสั่งนี้ในเทอร์มินัล แล้วกลับมาเลือก "ฉันเข้าสู่ระบบแล้ว":`,
    signedIn: 'ฉันเข้าสู่ระบบแล้ว',
    deviceCodeOpened: provider => `เราเปิด ${provider} ในเบราว์เซอร์ของคุณแล้ว กรอกรหัสนี้ที่นั่น:`,
    reopenVerification: 'เปิดหน้าการยืนยันอีกครั้ง',
    copy: 'คัดลอก',
    defaultModel: 'โมเดลเริ่มต้น',
    freeTier: 'ระดับฟรี',
    pro: 'โปร',
    free: 'ฟรี',
    price: (input, output) => `${input} ขาเข้า / ${output} ขาออก ต่อล้านโทเคน`,
    change: 'เปลี่ยน',
    startChatting: 'เริ่ม',
    docs: provider => `${provider} เอกสาร`
  },
  modelPicker: {
    title: 'สลับโมเดล',
    current: 'ปัจจุบัน:',
    unknown: '(ไม่ทราบ)',
    search: 'กรองผู้ให้บริการและโมเดล...',
    noModels: 'ไม่พบโมเดล',
    addProvider: 'เพิ่มผู้ให้บริการ',
    loadFailed: 'ไม่สามารถโหลดโมเดลได้',
    noAuthenticatedProviders: 'ไม่มีผู้ให้บริการที่ผ่านการยืนยันตัวตน',
    pro: 'โปร',
    proNeedsSubscription: 'โมเดลโปรต้องใช้การสมัครสมาชิก OpenAmer แบบชำระเงิน',
    free: 'ฟรี',
    freeTier: 'ระดับฟรี',
    priceTitle: 'ราคาอินพุต / เอาต์พุตต่อล้านโทเค็น',
    wasPrice: 'เคยเป็น'
  },
  modelVisibility: {
    title: 'โมเดล',
    search: 'ค้นหาโมเดล',
    noAuthenticatedProviders: 'ไม่มีผู้ให้บริการที่ผ่านการยืนยันตัวตน',
    addProvider: 'เพิ่มผู้ให้บริการ…'
  },
  shell: {
    windowControls: 'การควบคุมหน้าต่าง',
    paneControls: 'การควบคุมแผง',
    appControls: 'การควบคุมแอป',
    modelMenu: {
      search: 'ค้นหาโมเดล',
      noModels: 'ไม่พบโมเดล',
      editModels: 'แก้ไขโมเดล…',
      refreshModels: 'รีเฟรชโมเดล',
      fast: 'เร็ว'
    },
    modelOptions: {
      noOptions: 'ไม่มีตัวเลือกสำหรับโมเดลนี้',
      options: 'ตัวเลือก',
      thinking: 'การคิด',
      fast: 'เร็ว',
      effort: 'ความพยายาม',
      minimal: 'น้อยที่สุด',
      low: 'ต่ำ',
      medium: 'กลาง',
      high: 'สูง',
      xhigh: 'สูงมาก',
      max: 'สูงสุด',
      ultra: 'อัลตร้า',
      updateFailed: 'อัปเดตตัวเลือกโมเดลไม่สำเร็จ',
      fastFailed: 'อัปเดตโหมดเร็วไม่สำเร็จ'
    },
    gatewayMenu: {
      gateway: 'เกตเวย์',
      connected: 'เชื่อมต่อแล้ว',
      connecting: 'กำลังเชื่อมต่อ',
      offline: 'ออฟไลน์',
      inferenceReady: 'พร้อมอนุมาน',
      inferenceNotReady: 'ยังไม่พร้อมอนุมาน',
      checkingInference: 'กำลังตรวจสอบการอนุมาน',
      disconnected: 'ไม่ได้เชื่อมต่อ',
      openSystem: 'เปิดแผงระบบ',
      connection: label => `การเชื่อมต่อ: ${label}`,
      recentActivity: 'กิจกรรมล่าสุด',
      viewAllLogs: 'ดูบันทึกทั้งหมด →',
      messagingPlatforms: 'แพลตฟอร์มการส่งข้อความ'
    },
    approvalMode: {
      title: 'โหมดอนุมัติ',
      ariaLabel: mode => `โหมดอนุมัติ: ${mode}`,
      manual: 'ด้วยตนเอง',
      manualDescription: 'ถามก่อนดำเนินการที่ต้องอนุมัติ',
      smart: 'อัจฉริยะ',
      smartDescription: 'ประเมินการดำเนินการอัตโนมัติและถามเมื่อจำเป็น',
      off: 'ปิด',
      offDescription: 'ทำงานโดยไม่มีการแจ้งขออนุมัติ'
    },
    statusbar: {
      unknown: 'ไม่ทราบ',
      restart: 'รีสตาร์ท',
      update: 'อัปเดต',
      updateInProgress: 'กำลังอัปเดต',
      commitsBehind: (count, branch) => `${count} คอมมิต ${count === 1 ? 'คอมมิต' : 'คอมมิต'} อยู่หลัง ${branch}`,
      desktopVersion: version => `OpenAmer เดสก์ท็อป v${version}`,
      backendVersion: version => `แบ็กเอนด์ v${version}`,
      clientLabel: version => `ไคลเอนต์ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `รีโมต: ${host}`,
      connectionCloud: host => `คลาวด์: ${host}`,
      connectionCloudTooltip: host => `เชื่อมต่อกับ OpenAmer Cloud ที่ ${host} · คลิกเพื่อจัดการ`,
      connectionSshTooltip: host => `เชื่อมต่อผ่าน SSH ไปยัง ${host} · คลิกเพื่อจัดการ`,
      connectionRemoteTooltip: host => `เชื่อมต่อกับแบ็กเอนด์ระยะไกล ${host} · คลิกเพื่อจัดการ`,
      backendLabel: version => `แบ็กเอนด์ v${version}`,
      commit: sha => `คอมมิต ${sha}`,
      branch: branch => `สาขา ${branch}`,
      closeCommandCenter: 'ปิดศูนย์คำสั่ง',
      openCommandCenter: 'เปิดศูนย์คำสั่ง',
      showTerminal: 'แสดงเทอร์มินัล',
      hideTerminal: 'ซ่อนเทอร์มินัล',
      gateway: 'เกตเวย์',
      gatewayReady: 'พร้อม',
      gatewayNeedsSetup: 'ต้องตั้งค่า',
      gatewayChecking: 'กำลังตรวจสอบ',
      gatewayConnecting: 'กำลังเชื่อมต่อ',
      gatewayOffline: 'ออฟไลน์',
      gatewayRestarting: 'กำลังรีสตาร์ท…',
      gatewayTitle: 'สถานะเกตเวย์การอนุมาน OpenAmer',
      agents: 'เอเจนต์',
      closeAgents: 'ปิดเอเจนต์',
      openAgents: 'เปิดเอเจนต์',
      subagents: count => `${count} ซับเอเจนต์ ${count === 1 ? 'เอเจนต์ย่อย' : 'เอเจนต์ย่อย'}`,
      failed: count => `${count} ล้มเหลว`,
      running: count => `${count} กำลังทำงาน`,
      cron: 'ครอน',
      openCron: 'เปิดงานครอน',
      webhooks: 'เว็บฮุก',
      openWebhooks: 'เปิดเว็บฮุก',
      starmap: 'กราฟหน่วยความจำ',
      openStarmap: 'เปิดกราฟหน่วยความจำ',
      turnRunning: 'กำลังทำงาน',
      currentTurnElapsed: 'เวลาที่ผ่านไปของเทิร์นปัจจุบัน',
      contextUsage: 'การใช้บริบท',
      contextUsagePanel: {
        categories: {
          conversation: 'บทสนทนา',
          mcp: 'MCP',
          memory: 'หน่วยความจำ',
          rules: 'กฎ',
          skills: 'ทักษะ',
          subagent_definitions: 'คำจำกัดความเอเจนต์ย่อย',
          system_prompt: 'พรอมต์ระบบ',
          tool_definitions: 'คำจำกัดความเครื่องมือ'
        },
        empty: 'ยังไม่มีข้อมูลบริบท',
        loading: 'กำลังโหลดการแจกแจง…',
        percentFull: percent => `${percent}% เต็ม`,
        title: 'การใช้บริบท',
        tokenSummary: (used, max) => `${used} / ${max} โทเค็น`
      },
      openContextUsage: 'เปิดการแจกแจงการใช้บริบท',
      session: 'เซสชัน',
      runtimeSessionElapsed: 'เวลาที่ผ่านไปของเซสชันรันไทม์',
      yoloOn: 'YOLO เปิดอยู่ — อนุมัติคำสั่งอันตรายอัตโนมัติ คลิกเพื่อปิด Shift+คลิกเพื่อสลับทั้งระบบ',
      yoloOff: 'YOLO ปิดอยู่ — คลิกเพื่ออนุมัติคำสั่งอันตรายอัตโนมัติ Shift+คลิกเพื่อสลับทั้งระบบ',
      modelNone: 'ไม่มี',
      noModel: 'ไม่มีโมเดล',
      switchModel: 'สลับโมเดล',
      openModelPicker: 'เปิดตัวเลือกโมเดล',
      modelPinned: 'ปักหมุดโดยคุณ; แชทใหม่ใช้ค่านี้แทนค่าเริ่มต้นในการตั้งค่า',
      modelTitle: (provider, model) => `โมเดล · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'แถบด้านขวา',
    panelsAria: 'แผงแถบด้านขวา',
    files: 'ระบบไฟล์',
    terminal: 'เทอร์มินัล',
    noFolderSelected: 'ยังไม่ได้เลือกโฟลเดอร์',
    changeCwdTitle: 'เปลี่ยนไดเรกทอรีทำงาน',
    remotePickerTitle: 'เลือกโฟลเดอร์ระยะไกล',
    remotePickerDescription: 'เรียกดูโฟลเดอร์บนแบ็กเอนด์ที่เชื่อมต่อ',
    remotePickerSelect: 'เลือกโฟลเดอร์',
    folderTip: cwd => `${cwd} — คลิกเพื่อเปลี่ยนโฟลเดอร์`,
    openFolder: 'เปิดโฟลเดอร์',
    refreshTree: 'รีเฟรชแผนผัง',
    collapseAll: 'ย่อโฟลเดอร์ทั้งหมด',
    previewUnavailable: 'ดูตัวอย่างไม่ได้',
    couldNotPreview: path => `ไม่สามารถดูตัวอย่าง ${path}`,
    noProjectTitle: 'ไม่มีโปรเจกต์',
    noProjectBody: 'เปิดโปรเจกต์เพื่อเรียกดูไฟล์และตรวจสอบการเปลี่ยนแปลง',
    noProjectOpen: 'ไม่มีโปรเจกต์ที่เปิดอยู่',
    noDiffs: 'ไม่มีความต่าง',
    unreadableTitle: 'อ่านไม่ได้',
    unreadableBody: error => `ไม่สามารถอ่านโฟลเดอร์นี้ (${error}) ได้`,
    emptyTitle: 'ว่าง',
    emptyBody: 'โฟลเดอร์นี้ว่างเปล่า',
    treeErrorTitle: 'ข้อผิดพลาดของทรี',
    treeErrorBody: 'ทรีไฟล์เกิดข้อผิดพลาดในการแสดงโฟลเดอร์นี้',
    tryAgain: 'ลองอีกครั้ง',
    loadingTree: 'กำลังโหลดทรีไฟล์',
    loadingFiles: 'กำลังโหลดไฟล์',
    terminalHide: 'ซ่อนเทอร์มินัล',
    terminalsAria: 'เทอร์มินัล',
    terminalNew: 'เทอร์มินัลใหม่',
    terminalCloseOthers: 'ปิดแท็บอื่นๆ',
    terminalCloseAll: 'ปิดทั้งหมด',
    addToChat: 'เพิ่มไปยังแชต'
  },
  preview: {
    tab: 'พรีวิว',
    closeTab: label => `ปิด ${label}`,
    closeOthers: 'ปิดแท็บอื่นๆ',
    closeToRight: 'ปิดแท็บด้านขวา',
    closeAll: 'ปิดทั้งหมด',
    closePane: 'ปิดแผงพรีวิว',
    loading: 'กำลังโหลดพรีวิว',
    unavailable: 'พรีวิวไม่พร้อมใช้งาน',
    opening: 'กำลังเปิด...',
    hide: 'ซ่อน',
    openPreview: 'เปิดพรีวิว',
    openInBrowser: 'เปิดในเบราว์เซอร์',
    linkHint: '⌘/Ctrl-คลิกเพื่อเปิดแผงพรีวิว',
    sourceLineTitle: 'คลิกเพื่อเลือก · shift-คลิกเพื่อขยายช่วง · ลากไปยังช่องพิมพ์',
    source: 'ต้นฉบับ',
    renderedPreview: 'พรีวิว',
    diff: 'ส่วนต่าง',
    unknownSize: 'ไม่ทราบขนาด',
    binaryTitle: 'ไฟล์นี้ดูเหมือนไฟล์ไบนารี',
    binaryBody: label => `การพรีวิว ${label} อาจแสดงข้อความที่อ่านไม่ได้`,
    largeTitle: 'ไฟล์นี้มีขนาดใหญ่',
    largeBody: (label, size) => `${label} มีขนาด ${size} OpenAmer จะแสดงเพียง 512 KB แรก`,
    previewAnyway: 'พรีวิวต่อไป',
    truncated: 'กำลังแสดง 512 KB แรก',
    noInlineTitle: 'ไม่มีพรีวิวแบบอินไลน์',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ยังแนบเป็นบริบทได้`,
    edit: 'แก้ไข',
    editing: 'กำลังแก้ไข',
    unsavedChanges: 'การเปลี่ยนแปลงที่ยังไม่ได้บันทึก',
    saveFailed: message => `บันทึกไม่สำเร็จ: ${message}`,
    diskChangedTitle: 'ไฟล์เปลี่ยนบนดิสก์',
    diskChangedBody: 'ไฟล์นี้เปลี่ยนไปตั้งแต่คุณเปิด จะเขียนทับด้วยเวอร์ชันของคุณ หรือทิ้งการแก้ไขแล้วโหลดใหม่?',
    overwrite: 'เขียนทับ',
    discardReload: 'ทิ้งและโหลดใหม่',
    console: {
      deselect: 'ยกเลิกการเลือกรายการ',
      select: 'เลือกรายการ',
      copyFailed: 'คัดลอกเอาต์พุตคอนโซลไม่ได้',
      copyEntry: 'คัดลอกรายการนี้',
      sendEntry: 'ส่งรายการนี้ไปยังแชต',
      messages: count => `ข้อความคอนโซล ${count}`,
      resize: 'ปรับขนาดคอนโซลตัวอย่าง',
      title: 'คอนโซลตัวอย่าง',
      selected: count => `เลือกแล้ว ${count}`,
      sendToChat: 'ส่งไปยังแชต',
      copySelected: 'คัดลอกรายการที่เลือกไปยังคลิปบอร์ด',
      copyAll: 'คัดลอกทั้งหมดไปยังคลิปบอร์ด',
      copy: 'คัดลอก',
      clear: 'ล้าง',
      empty: 'ยังไม่มีข้อความในคอนโซล',
      promptHeader: 'คอนโซลพรีวิว:',
      sentTitle: 'ส่งไปยังแชตแล้ว',
      sentMessage: count => `เพิ่ม ${count} รายการบันทึก ${count === 1 ? 'y' : 'ies'} ลงในช่องเขียนข้อความแล้ว`
    },
    web: {
      appFailedToBoot: 'แอปพรีวิวเริ่มทำงานไม่สำเร็จ',
      serverNotFound: 'ไม่พบเซิร์ฟเวอร์',
      failedToLoad: 'โหลดพรีวิวไม่สำเร็จ',
      tryAgain: 'ลองอีกครั้ง',
      restarting: 'OpenAmer กำลังรีสตาร์ท...',
      askRestart: 'ขอให้ OpenAmer รีสตาร์ทเซิร์ฟเวอร์',
      lookingRestart: taskId => `OpenAmer กำลังมองหาเซิร์ฟเวอร์พรีวิวเพื่อรีสตาร์ท (${taskId})`,
      restartingTitle: 'กำลังรีสตาร์ทเซิร์ฟเวอร์พรีวิว',
      restartingMessage: 'OpenAmer กำลังทำงานเบื้องหลัง ติดตามคอนโซลพรีวิวเพื่อดูความคืบหน้า',
      startRestartFailed: message => `ไม่สามารถเริ่มการรีสตาร์ทเซิร์ฟเวอร์: ${message}`,
      restartFailed: 'รีสตาร์ทเซิร์ฟเวอร์ไม่สำเร็จ',
      hideConsole: 'ซ่อนคอนโซลพรีวิว',
      showConsole: 'แสดงคอนโซลพรีวิว',
      hideDevTools: 'ซ่อน DevTools พรีวิว',
      openDevTools: 'เปิด DevTools พรีวิว',
      finishedRestarting: message => `OpenAmer รีสตาร์ทเซิร์ฟเวอร์พรีวิวเสร็จแล้ว${message ? `: ${message}` : ''}`,
      failedRestarting: message => `รีสตาร์ทเซิร์ฟเวอร์ล้มเหลว: ${message}`,
      unknownError: 'ข้อผิดพลาดที่ไม่ทราบสาเหตุ',
      restartedTitle: 'รีสตาร์ทเซิร์ฟเวอร์พรีวิวแล้ว',
      reloadingNow: 'กำลังโหลดพรีวิวใหม่',
      restartFailedTitle: 'รีสตาร์ทพรีวิวล้มเหลว',
      restartFailedMessage: 'OpenAmer ไม่สามารถรีสตาร์ทเซิร์ฟเวอร์ได้',
      stillWorking: 'OpenAmer ยังทำงานอยู่ แต่ยังไม่มีผลการรีสตาร์ทเข้ามา คำสั่งเซิร์ฟเวอร์อาจกำลังทำงานในเบื้องหน้า',
      workspaceReloading: 'พื้นที่ทำงานเปลี่ยน กำลังโหลดพรีวิวใหม่',
      fileChanged: url => `ไฟล์เปลี่ยน กำลังโหลดพรีวิวใหม่: ${url}`,
      filesChanged: (count, url) => `ไฟล์เปลี่ยนแปลง ${count} รายการ กำลังโหลดพรีวิวใหม่: ${url}`,
      watchFailed: message => `ไม่สามารถติดตามไฟล์พรีวิว: ${message}`,
      moduleMimeDescription:
        'สคริปต์โมดูลถูกส่งด้วยชนิด MIME ที่ไม่ถูกต้อง ซึ่งมักหมายความว่าเซิร์ฟเวอร์ไฟล์สแตติกกำลังให้บริการแอป Vite/React แทนเซิร์ฟเวอร์สำหรับพัฒนาโปรเจกต์',
      loadFailedConsole: (code, message) => `โหลดล้มเหลว${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'ไม่สามารถเข้าถึงหน้าพรีวิวได้',
      openTarget: url => `เปิด ${url}`,
      fallbackTitle: 'พรีวิว'
    }
  },
  zones: {
    showHeader: 'แสดงส่วนหัว',
    hideHeader: 'ซ่อนส่วนหัว',
    minimize: 'ย่อเล็กสุด',
    restore: 'เรียกคืน',
    closeRunningTitle: 'ปิดแท็บที่กำลังทำงานอยู่?',
    closeRunningBody:
      'แชทนี้ยังทำงานอยู่ (หรือกำลังรออินพุตของคุณ) การปิดแท็บจะซ่อนแชทนี้ — เซสชันจะเก็บความคืบหน้าไว้และสามารถเปิดใหม่ได้จากแถบด้านข้าง',
    closeRunningConfirm: 'ปิดแท็บ',
    closeOthers: 'ปิดแท็บอื่น',
    closeToRight: 'ปิดแท็บด้านขวา',
    closeAll: 'ปิดทั้งหมด',
    newSessionTab: 'แท็บเซสชันใหม่',
    split: dir => `แยก ${dir}`,
    move: dir => `ย้าย ${dir}`,
    dirUp: 'ขึ้น',
    dirDown: 'ลง',
    dirLeft: 'ซ้าย',
    dirRight: 'ขวา',
    pluginDisabled: pluginId => `ปลั๊กอิน "${pluginId}" ถูกปิดใช้งาน`,
    pluginDisabledBody: 'เปิดใช้งานอีกครั้งในการตั้งค่า → ปลั๊กอิน เพื่อให้บานหน้าต่างกลับมา',
    missingPane: paneId => `ไม่พบบานหน้าต่าง: ${paneId}`,
    editTitle: 'เค้าโครง',
    editHint: 'เลือกเลย์เอาต์ หรือลากบานหน้าต่างระหว่างโซน คลิกขวาที่โซนเพื่อแยก',
    reset: 'รีเซ็ต',
    templates: 'เทมเพลต',
    custom: 'กำหนดเอง',
    newGridLayout: 'เลย์เอาต์กริดใหม่',
    saveCurrentAs: 'บันทึกการจัดวางปัจจุบันเป็นเทมเพลต',
    nameLayoutPlaceholder: 'ตั้งชื่อเลย์เอาต์นี้…',
    deletePreset: name => `ลบ ${name}`,
    zoneEditorTitle: 'ตัวแก้ไขโซน',
    editorHintPre: 'คลิกเพื่อแยก · ',
    editorHintPost: ' พลิกเส้น · ลากข้ามโซนเพื่อรวม · ลากขอบร่วมเพื่อปรับขนาด',
    templateColumns: 'คอลัมน์',
    templateRows: 'แถว',
    templateGrid: 'กริด',
    templatePriority: 'ลำดับความสำคัญ',
    zoneTag: index => `โซน ${index}`,
    mergeZones: count => `รวม ${count} โซน`,
    customZoneName: count => `โซนกำหนดเอง ${count}`,
    layoutNamePlaceholder: fallback => `ชื่อเลย์เอาต์ (${fallback})`,
    saveApply: 'บันทึกและใช้',
    notExpressible: 'การจัดวางนี้ประสานกัน (กังหัน) — ยังแสดงเป็นการแบ่งซ้อนไม่ได้',
    zoneCount: count => `${count} โซน`
  },
  assistant: {
    thread: {
      loadingSession: 'กำลังโหลดเซสชัน',
      showEarlier: 'แสดงข้อความก่อนหน้า',
      loadingResponse: 'OpenAmer กำลังโหลดคำตอบ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'จะกลับมาทำงานต่อเมื่องานเบื้องหลังเสร็จสิ้น'
          : `จะกลับมาทำงานต่อเมื่องานเบื้องหลัง ${count} รายการเสร็จสิ้น`,
      thinking: 'กำลังคิด',
      today: time => `วันนี้, ${time}`,
      yesterday: time => `เมื่อวาน, ${time}`,
      copy: 'คัดลอก',
      refresh: 'รีเฟรช',
      moreActions: 'การดำเนินการเพิ่มเติม',
      branchNewChat: 'แยกสาขาในแชตใหม่',
      dismissError: 'ปิดข้อผิดพลาด',
      readAloudFailed: 'อ่านออกเสียงไม่สำเร็จ',
      preparingAudio: 'กำลังเตรียมเสียง...',
      stopReading: 'หยุดอ่าน',
      readAloud: 'อ่านออกเสียง',
      editMessage: 'แก้ไขข้อความ',
      expandMessage: 'ขยายข้อความ',
      scrollToBottom: 'เลื่อนไปด้านล่าง',
      stop: 'หยุด',
      restorePrevious: 'คืนค่าจุดตรวจสอบก่อนหน้า',
      restoreCheckpoint: 'คืนค่าจุดตรวจสอบ',
      restoreFromHere: 'คืนค่าจุดตรวจสอบ — รันใหม่จากพรอมต์นี้',
      restoreTitle: 'คืนค่าถึงจุดตรวจสอบนี้หรือไม่',
      restoreBody: 'ทุกอย่างหลังพรอมต์นี้จะถูกลบออกจากบทสนทนา และพรอมต์จะรันอีกครั้งจากจุดนี้',
      restoreConfirm: 'คืนค่าและรันใหม่',
      restoreNext: 'คืนค่าจุดตรวจสอบถัดไป',
      goForward: 'ไปข้างหน้า',
      sendEdited: 'ส่งข้อความที่แก้ไขแล้ว',
      attachingFile: 'กำลังแนบ…'
    },
    approval: {
      gatewayDisconnected: 'เกตเวย์ OpenAmer ไม่ได้เชื่อมต่อ',
      sendFailed: 'ส่งการตอบกลับการอนุมัติไม่ได้',
      run: 'เรียกใช้',
      command: 'คำสั่ง',
      moreOptions: 'ตัวเลือกการอนุมัติเพิ่มเติม',
      allowSession: 'อนุญาตสำหรับเซสชันนี้',
      alwaysAllowMenu: 'อนุญาตเสมอ…',
      jumpToApproval: 'ต้องได้รับการอนุมัติ',
      reject: 'ปฏิเสธ',
      alwaysTitle: 'อนุญาตคำสั่งนี้เสมอหรือไม่?',
      alwaysDescription: pattern =>
        `การดำเนินการนี้จะเพิ่มรูปแบบ “${pattern}” ลงในรายการอนุญาตถาวรของคุณ (~/.openamer/config.yaml) OpenAmer จะไม่ถามอีกสำหรับคำสั่งลักษณะนี้ — ทั้งในเซสชันนี้หรือเซสชันในอนาคต`,
      alwaysAllow: 'อนุญาตเสมอ'
    },
    clarify: {
      notReady: 'คำขอชี้แจงยังไม่พร้อม',
      gatewayDisconnected: 'เกตเวย์ OpenAmer ไม่ได้เชื่อมต่อ',
      sendFailed: 'ไม่สามารถส่งคำตอบเพื่อชี้แจงได้',
      loadingQuestion: 'กำลังโหลดคำถาม…',
      other: 'อื่นๆ (พิมพ์คำตอบของคุณ)',
      placeholder: 'พิมพ์คำตอบของคุณ…',
      skip: 'ข้าม',
      skipped: 'ข้ามแล้ว',
      continueLabel: 'ดำเนินการต่อ',
      lateAnswer: (question, choice) => `ตอบกลับ: "${question}" — คำตอบของฉัน: ${choice}`,
      lateAnswerTip: 'ร่างคำตอบนี้เป็นข้อความติดตามผล',
      lateAnswerHint: 'พรอมต์นี้ไม่ได้อยู่ในสถานะรอแล้ว เลือกตัวเลือกเพื่อร่างเป็นข้อความติดตามผล'
    },
    tool: {
      code: 'โค้ด',
      copyCode: 'คัดลอกโค้ด',
      renderingImage: 'กำลังประมวลผลรูปภาพ',
      copyOutput: 'คัดลอกผลลัพธ์',
      copyCommand: 'คัดลอกคำสั่ง',
      copyContent: 'คัดลอกเนื้อหา',
      copyUrl: 'คัดลอก URL',
      copyResults: 'คัดลอกผลลัพธ์',
      copyQuery: 'คัดลอกคำถาม',
      copyFile: 'คัดลอกไฟล์',
      copyPath: 'คัดลอกเส้นทาง',
      outputAlt: 'ผลลัพธ์จากเครื่องมือ',
      rawResponse: 'คำตอบแบบดิบ',
      copyActivity: 'คัดลอกกิจกรรม',
      recoveredOne: 'กู้คืนหลังจากล้มเหลว 1 ขั้นตอน',
      recoveredMany: count => `ฟื้นตัวแล้วหลังจาก ${count} ขั้นตอนที่ล้มเหลว`,
      failedOne: 'มี 1 ขั้นตอนล้มเหลว',
      failedMany: count => `มี ${count} ขั้นตอนล้มเหลว`,
      statusRunning: 'กำลังทำงาน',
      statusError: 'ข้อผิดพลาด',
      statusRecovered: 'กู้คืนแล้ว',
      statusDone: 'เสร็จแล้ว',
      actions: {
        read: 'อ่านแล้ว',
        reading: 'กำลังอ่าน',
        opened: 'เปิดแล้ว',
        opening: 'กำลังเปิด',
        failedToOpen: 'เปิดไม่สำเร็จ',
        searched: 'ค้นหาแล้ว',
        searching: 'กำลังค้นหา',
        ran: 'รันแล้ว',
        running: 'กำลังทำงาน',
        ranCode: 'รันโค้ดแล้ว',
        runningCode: 'กำลังสคริปต์'
      },
      prefixes: {
        browser: 'เบราว์เซอร์',
        web: 'เว็บ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `กำลังรัน ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `กำลังรัน ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'คลิกองค์ประกอบหน้าแล้ว',
          pending: 'กำลังคลิกองค์ประกอบหน้า',
          pendingAction: 'กำลังคลิก'
        },
        browser_fill: {
          done: 'กรอกช่องฟอร์มแล้ว',
          pending: 'กำลังกรอกช่องฟอร์ม',
          pendingAction: 'กำลังกรอก'
        },
        browser_navigate: {
          done: 'เปิดหน้าเว็บแล้ว',
          pending: 'กำลังเปิดหน้าเว็บ',
          pendingAction: 'กำลังเปิด'
        },
        browser_snapshot: {
          done: 'จับภาพหน้าเว็บแล้ว',
          pending: 'กำลังจับภาพหน้าเว็บ',
          pendingAction: 'กำลังจับภาพ'
        },
        browser_take_screenshot: {
          done: 'จับภาพหน้าจอแล้ว',
          pending: 'กำลังจับภาพหน้าจอ',
          pendingAction: 'กำลังจับภาพ'
        },
        browser_type: {
          done: 'พิมพ์ลงในหน้าเว็บแล้ว',
          pending: 'กำลังพิมพ์ลงในหน้าเว็บ',
          pendingAction: 'กำลังพิมพ์'
        },
        clarify: {
          done: 'ถามคำถามแล้ว',
          pending: 'กำลังถามคำถาม',
          pendingAction: 'กำลังถาม'
        },
        cronjob: {
          done: 'งาน Cron',
          pending: 'กำลังตั้งเวลา cron job',
          pendingAction: 'กำลังตั้งเวลา'
        },
        edit_file: {
          done: 'แก้ไขไฟล์แล้ว',
          pending: 'กำลังแก้ไขไฟล์',
          pendingAction: 'กำลังแก้ไข'
        },
        execute_code: {
          done: 'รันโค้ดแล้ว',
          pending: 'กำลังเขียนสคริปต์',
          pendingAction: 'กำลังเขียนสคริปต์'
        },
        image_generate: {
          done: 'สร้างรูปภาพแล้ว',
          pending: 'กำลังสร้างรูปภาพ',
          pendingAction: 'กำลังสร้าง'
        },
        list_files: {
          done: 'แสดงรายการไฟล์แล้ว',
          pending: 'กำลังแสดงรายการไฟล์',
          pendingAction: 'กำลังแสดงรายการ'
        },
        patch: {
          done: 'แพตช์ไฟล์แล้ว',
          pending: 'กำลังแพตช์ไฟล์',
          pendingAction: 'กำลังแพตช์'
        },
        read_file: {
          done: 'อ่านไฟล์แล้ว',
          pending: 'กำลังอ่านไฟล์',
          pendingAction: 'กำลังอ่าน'
        },
        search_files: {
          done: 'ค้นหาไฟล์แล้ว',
          pending: 'กำลังค้นหาไฟล์',
          pendingAction: 'กำลังค้นหา'
        },
        session_search_recall: {
          done: 'ค้นหาประวัติเซสชันแล้ว',
          pending: 'กำลังค้นหาประวัติเซสชัน',
          pendingAction: 'กำลังค้นหา'
        },
        terminal: {
          done: 'รันคำสั่งแล้ว',
          pending: 'กำลังรันคำสั่ง',
          pendingAction: 'กำลังรัน'
        },
        todo: {
          done: 'อัปเดตงานแล้ว',
          pending: 'กำลังอัปเดตงาน',
          pendingAction: 'กำลังอัปเดต'
        },
        vision_analyze: {
          done: 'วิเคราะห์รูปภาพแล้ว',
          pending: 'กำลังวิเคราะห์รูปภาพ',
          pendingAction: 'กำลังวิเคราะห์'
        },
        web_extract: {
          done: 'อ่านหน้าเว็บแล้ว',
          pending: 'กำลังอ่านหน้าเว็บ',
          pendingAction: 'กำลังอ่าน'
        },
        web_search: {
          done: 'ค้นหาเว็บแล้ว',
          pending: 'กำลังค้นหาเว็บ',
          pendingAction: 'กำลังค้นหา'
        },
        write_file: {
          done: 'แก้ไขไฟล์แล้ว',
          pending: 'กำลังแก้ไขไฟล์',
          pendingAction: 'กำลังแก้ไข'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'เกตเวย์ OpenAmer ไม่ได้เชื่อมต่อ',
    sudoSendFailed: 'ส่งรหัสผ่าน sudo ไม่ได้',
    secretSendFailed: 'ส่งข้อมูลลับไม่ได้',
    sudoTitle: 'รหัสผ่านผู้ดูแลระบบ',
    sudoDesc:
      'OpenAmer ต้องใช้รหัสผ่าน sudo ของคุณเพื่อรันคำสั่งที่มีสิทธิ์พิเศษ โดยจะส่งไปยังเอเจนต์ในเครื่องของคุณเท่านั้น',
    sudoPlaceholder: 'รหัสผ่าน sudo',
    secretTitle: 'ต้องใช้ข้อมูลลับ',
    secretDesc: 'OpenAmer ต้องมีข้อมูลรับรองเพื่อดำเนินการต่อ',
    secretPlaceholder: 'ค่าลับ'
  },
  desktop: {
    audioReadFailed: 'อ่านเสียงที่บันทึกไว้ไม่ได้',
    sessionUnavailable: 'เซสชันไม่พร้อมใช้งาน',
    createSessionFailed: 'สร้างเซสชันใหม่ไม่ได้',
    promptFailed: 'พรอมต์ล้มเหลว',
    providerCredentialRequired: 'เพิ่มข้อมูลรับรองผู้ให้บริการก่อนส่งข้อความแรก',
    emptySlashCommand: 'คำสั่ง slash ว่าง',
    desktopCommands: 'คำสั่งเดสก์ท็อป',
    skillCommandsAvailable: count => `มีคำสั่งทักษะ ${count} รายการ`,
    warningLine: message => `คำเตือน: ${message}`,
    yoloArmed: 'YOLO พร้อมแล้วสำหรับแชทนี้',
    yoloOff: 'YOLO ปิด',
    yoloSystem: active => `YOLO ${active ? 'เปิด' : 'ปิด'} สำหรับเซสชันนี้`,
    yoloTitle: 'ใช้ชีวิตครั้งเดียว',
    yoloToggleFailed: 'สลับ YOLO ไม่ได้',
    profileStatus: current =>
      `โปรไฟล์: ${current} ใช้ /profile <name> หรือตัวเลือก "เซสชันใหม่" เพื่อเริ่มแชทในโปรไฟล์อื่น`,
    unknownProfile: 'ไม่รู้จักโปรไฟล์',
    noProfileNamed: (target, available) => `ไม่มีโปรไฟล์ชื่อ "${target}" ที่ใช้ได้: ${available}`,
    newChatsProfile: name => `แชทใหม่จะใช้โปรไฟล์ ${name}`,
    setProfileFailed: 'ตั้งค่าโปรไฟล์ไม่สำเร็จ',
    sttDisabled: 'การแปลงเสียงเป็นข้อความถูกปิดในการตั้งค่า',
    stopFailed: 'หยุดไม่สำเร็จ',
    regenerateFailed: 'สร้างใหม่ไม่สำเร็จ',
    editFailed: 'แก้ไขไม่สำเร็จ',
    resumeFailed: 'กลับเข้าสู่เซสชันไม่สำเร็จ',
    resumeStrandedTitle: 'โหลดเซสชันนี้ไม่ได้',
    resumeStrandedBody:
      'การเชื่อมต่อกับเซสชันนี้ล้มเหลวและการลองใหม่อัตโนมัติหยุดแล้ว ตรวจสอบว่าเกตเวย์กำลังทำงาน แล้วลองอีกครั้ง',
    resumeRetry: 'ลองใหม่',
    nothingToBranch: 'ไม่มีอะไรให้แตกสาขา',
    branchNeedsChat: 'เริ่มหรือกลับเข้าสู่แชตก่อนแตกสาขา',
    sessionBusy: 'เซสชันไม่ว่าง',
    branchStopCurrent: 'หยุดเทิร์นปัจจุบันก่อนแตกสาขาแชทนี้',
    branchNoText: 'ข้อความนี้ไม่มีข้อความให้แตกสาขา',
    branchTitle: n => `ฉบับร่าง: สาขา #${n}`,
    branchFailed: 'แตกสาขาไม่สำเร็จ',
    deleteFailed: 'ลบไม่สำเร็จ',
    archived: 'เก็บถาวรแล้ว',
    archiveFailed: 'เก็บถาวรไม่สำเร็จ',
    cwdChangeFailed: 'เปลี่ยนไดเรกทอรีทำงานไม่สำเร็จ',
    cwdStagedTitle: 'เตรียมไดเรกทอรีทำงานแล้ว',
    cwdStagedMessage: 'รีสตาร์ทแบ็กเอนด์เดสก์ท็อปเพื่อนำการเปลี่ยนแปลง cwd ไปใช้กับเซสชันที่ใช้งานอยู่นี้',
    modelSwitchFailed: 'สลับโมเดลไม่สำเร็จ',
    sessionExported: 'ส่งออกเซสชันแล้ว',
    sessionExportFailed: 'ไม่สามารถส่งออกเซสชันได้',
    imageSaved: 'บันทึกรูปภาพแล้ว',
    downloadStarted: 'เริ่มดาวน์โหลดแล้ว',
    restartToUseSaveImage: 'รีสตาร์ท OpenAmer Desktop เพื่อใช้บันทึกรูปภาพ',
    restartToSaveImages: 'รีสตาร์ท OpenAmer Desktop เพื่อบันทึกรูปภาพ',
    imageDownloadFailed: 'ดาวน์โหลดรูปภาพไม่สำเร็จ',
    openImage: 'เปิดรูปภาพ',
    downloadImage: 'ดาวน์โหลดรูปภาพ',
    savingImage: 'กำลังบันทึกรูปภาพ',
    imagePreviewFailed: 'แสดงตัวอย่างรูปภาพล้มเหลว',
    imageAttach: 'แนบรูปภาพ',
    imageWriteFailed: 'เขียนรูปภาพลงดิสก์ล้มเหลว',
    imageAttachFailed: 'แนบรูปภาพล้มเหลว',
    attachImages: 'แนบรูปภาพ',
    clipboard: 'คลิปบอร์ด',
    noClipboardImage: 'ไม่พบรูปภาพในคลิปบอร์ด',
    clipboardPasteFailed: 'วางจากคลิปบอร์ดล้มเหลว',
    dropFiles: 'วางไฟล์ที่นี่',
    handoff: {
      pickPlatform: 'เลือกปลายทาง',
      success: platform => `ส่งต่อให้ ${platform} แล้ว กลับมาดำเนินการต่อที่นี่ได้ทุกเมื่อ`,
      systemNote: platform => `↻ ส่งต่อให้ ${platform} แล้ว — กลับมาดำเนินการต่อที่นี่ได้ทุกเมื่อ`,
      failed: error => `ส่งต่อล้มเหลว: ${error}`,
      timedOut: 'หมดเวลาการรอเกตเวย์ `openamer gateway` กำลังทำงานอยู่หรือไม่?'
    }
  },
  errors: {
    genericFailure: 'เกิดข้อผิดพลาดบางอย่าง',
    boundaryTitle: 'อินเทอร์เฟซทำงานผิดพลาด',
    boundaryDesc: 'มุมมองเกิดข้อผิดพลาดที่ไม่คาดคิด แชทและการตั้งค่าของคุณยังคงปลอดภัย',
    reloadWindow: 'โหลดหน้าต่างใหม่',
    openLogs: 'เปิดบันทึก'
  },
  ui: {
    search: {
      clear: 'ล้างการค้นหา'
    },
    pagination: {
      label: 'การแบ่งหน้า',
      previous: 'ก่อนหน้า',
      previousAria: 'ไปหน้าก่อนหน้า',
      next: 'ถัดไป',
      nextAria: 'ไปหน้าถัดไป'
    },
    sidebar: {
      title: 'แถบด้านข้าง',
      description: 'แสดงแถบด้านข้างบนมือถือ',
      toggle: 'สลับแถบด้านข้าง'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent พร้อมใช้งานแล้ว',
          'วันนี้เราจะสร้างอะไรกันดี?',
          'เริ่มได้จากทุกที่',
          'พื้นที่ทำงานของคุณ อยู่ห่างออกไปเพียงหนึ่งพรอมต์',
          'พร้อมเมื่อคุณพร้อม'
        ],
        bodies: [
          'ถามคำถาม วางข้อผิดพลาด หรือชี้เป้าไปที่เรโป ฉันสามารถอ่านโค้ด รันเครื่องมือ และช่วยคุณส่งงานได้',
          'อธิบายงานด้วยคำพูดของคุณเอง ฉันจะเลือกเครื่องมือที่เหมาะสม อธิบายแผนงาน และตรวจสอบก่อนเริ่มขั้นตอนที่มีความเสี่ยง',
          'วางเส้นทางไฟล์ Traceback หรือไอเดียคร่าวๆ ฉันจะตรวจสอบ แนะนำขั้นตอนถัดไป และทำให้ทุกอย่างย้อนกลับได้',
          'ค้นหาเรโป แก้ไขไฟล์ รันการทดสอบ เปิด PR บอกเป้าหมายมา แล้วฉันจะจัดการส่วนที่เป็นงานเทคนิคเอง',
          'พิมพ์งาน คำถาม หรือชิ้นส่วนโค้ด ฉันจำเซสชันได้ อ้างอิงแหล่งที่มา และจะหยุดถามเมื่อไม่แน่ใจ'
        ]
      },
      catgirl: {
        headlines: [
          'เนีย~ เราจะแฮ็กอะไรกันดี?',
          '*บิดขี้เกียจ* พร้อมเขียนโค้ดแล้วเนีย',
          'มรึ๊บ! เปิดเซสชันใหม่แล้ว',
          'หางตั้ง กรงเล็บเก็บ',
          'เนียาาา~ OpenAmer รายงานตัว'
        ],
        bodies: [
          'วางไฟล์ ตะปบ บั๊ก หรือโยนเรโปมาให้ฉัน ฉันจะกระโดดใส่การทดสอบที่ล้มเหลวและทิ้ง diff ที่สะอาดไว้ให้ เนียน~',
          'อธิบายงานมาเลย ฉันจะแพตช์ ทดสอบ และครางอย่างพอใจกับ PR ของคุณ ระวังนะ — ฉันจะงับพวก import ที่ไม่ได้ใช้งาน!',
          'บอกเป้าหมายมา แล้วฉันจะไล่ล่ามันผ่านโค้ดเบส อ่าน แก้ไข รัน — ทั้งหมดนี้พร้อมหางที่กระดิกไปมา',
          'วางข้อผิดพลาดหรือแผนงาน ฉันดีบั๊กเหมือนตอนล่าสัตว์: เงียบเชียบ ละเอียดถี่ถ้วน และมีอาการดีดเป็นพักๆ',
          'สั่งมาคำเดียว แล้วฉันจะอ่านไฟล์ รันการทดสอบ และขดตัวอยู่ใน branch ของคุณพร้อม commit ที่เรียบร้อย'
        ]
      },
      concise: {
        headlines: ['พร้อม', 'กำลังรอข้อมูล', 'เริ่ม', 'เตรียมพร้อม', 'ตาคุณแล้ว'],
        bodies: [
          'อธิบายงานมา แล้วฉันจะจัดการให้',
          'วางโค้ด ข้อผิดพลาด หรือเป้าหมาย คำตอบสั้นๆ แก้ไขรวดเร็ว',
          'ถามมาได้เลย ฉันจะอ่านไฟล์ รันการทดสอบ ส่งแพตช์ แบบไม่มีน้ำ',
          'บรรทัดเดียวก็พอ ฉันจะขยายความเมื่อจำเป็นเท่านั้น',
          'คำสั่ง คำถาม หรือเส้นทางไฟล์ ฉันจัดการส่วนที่เหลือเอง'
        ]
      },
      creative: {
        headlines: [
          'เรโปที่ว่างเปล่า เคอร์เซอร์ที่กำลังรอ',
          'ผืนผ้าใบใหม่ คอมไพเลอร์ที่อุ่นพร้อม',
          'มาสร้างบางอย่างกันเถอะ',
          'ไฟล์ใหม่ ความเป็นไปได้ใหม่',
          'แรงบันดาลใจถูกแพตช์เข้ามาแล้ว'
        ],
        bodies: [
          'เราจะสร้างอะไรกันดี? วางไอเดีย ฟังก์ชันที่พังครึ่งหนึ่ง หรือความฝันของคุณมา ฉันจะร่างมันให้เป็นรูปเป็นร่าง',
          'ส่งประกายไฟมาให้ฉัน — ฟีเจอร์ การรีแฟกเตอร์ โปรโตไทป์สุดล้ำ — แล้วฉันจะเปลี่ยนมันเป็นโค้ดที่คุณรันได้',
          'อธิบายสิ่งที่ยังไม่มีอยู่จริง ฉันจะดึงการทดสอบ ไฟล์ และ API มาสร้างเป็นฉบับร่างที่ใช้งานได้',
          'นำความตั้งใจมา ไม่ต้องนำสเปกมา เราสามารถทำโปรโตไทป์ได้อย่างรวดเร็ว ปรับแต่งภายหลัง และเขียนโลกใบใหม่ในช่องว่าง',
          'บอกฉันว่าคุณกำลังไล่ล่าอะไร ฉันจะรีมิกซ์ตัวอย่าง ปรับแต่งชิ้นส่วนโค้ด และทิ้ง commit ที่เรียบร้อยไว้ให้'
        ]
      },
      helpful: {
        headlines: [
          'พร้อมเมื่อคุณพร้อม',
          'วันนี้ให้ช่วยอะไรดีครับ?',
          'มาเริ่มกันเลย',
          'บอกสิ่งที่ต้องการได้เลย',
          'สวัสดี OpenAmer พร้อมช่วยแล้ว'
        ],
        bodies: [
          'สั่งให้ฉันเปิด repo, รันเทสต์, แก้บั๊ก หรือร่าง PR ได้เลย ฉันจะพาคุณทำทีละขั้นตอน',
          'ชี้เป้าไฟล์, วางข้อความ error หรืออธิบายสิ่งที่คุณกำลังสร้าง แล้วฉันจะจัดการต่อเอง',
          'ลอง: รีวิว diff ของฉัน, รันชุดทดสอบ หรืออธิบายฟังก์ชันนี้ ถามอะไรก็ได้เกี่ยวกับโค้ดของคุณ',
          'ฉันแก้ไขไฟล์, รันคำสั่ง, ค้นหาเว็บ และช่วยคุณแก้บั๊กยากๆ ได้ แค่อธิบายงานมาเลย',
          'แชร์พาธของ repo หรือคำถามเพื่อเริ่มต้น ฉันจะตอบให้ชัดเจนและลิงก์กลับไปยังไฟล์ที่ฉันแก้ไข'
        ]
      },
      hype: {
        headlines: [
          'ลุยเลยยย! พร้อมส่งงานแล้ว!',
          'OPENAMER ออนไลน์แล้ว ลุย!',
          'เซสชันใหม่ ชนะรัวๆ',
          'มีสมาธิขั้นสุด',
          'พร้อมแล้ว พร้อมมาก พร้อมที่สุด'
        ],
        bodies: [
          'วางบั๊กนั้น, repo นั้น หรือไอเดียฟีเจอร์สุดล้ำมาเลย - ฉันจดจ่อเต็มที่ Diff ต้องสะอาด เทสต์ต้องผ่าน เดี๋ยวนี้เลย',
          'ส่งงานมาแล้วรอดูฉันโชว์ฝีมือ อ่านไฟล์, รันเทสต์, เปิด PR - วันนี้เราไม่มีคำว่าแพ้ เพื่อน',
          'เอาบั๊กที่หินที่สุดมาเลย ฉันจะอ่าน, แพตช์, เทสต์ และคอมมิตเหมือนชีวิตนี้ขึ้นอยู่กับมัน ลุย!',
          'อธิบายงานมา ฉันจะลุยผ่านไฟล์ต่างๆ ถล่มเทสต์ที่พัง และทิ้งคอมมิตที่เฉียบขาดไว้ให้ ลุย ลุย ลุย',
          'จะพิมพ์ผิดนิดเดียวหรือรีแฟกเตอร์ครั้งใหญ่ - ไม่สำคัญ วันนี้ฉันจะส่งโค้ดที่สะอาดกริบ บอกงานมาแล้วเริ่มงานกัน'
        ]
      },
      kawaii: {
        headlines: [
          'ไฮ้! พร้อมช่วยแล้วค่า! (^_^)',
          'openamer-chan มาแล้ว! <3',
          'มาเขียนโค้ดด้วยกันนะ!! :3',
          'รอรับคำสั่งอยู่น้า~',
          'พร้อมและมีความสุขมาก! (>.<)'
        ],
        bodies: [
          'วางบั๊กหรือพาธไฟล์มาเลย เดี๋ยวเค้าแก้ให้แบบเบามือที่สุด ทั้งเทสต์, diff, PR - ใส่ใจให้เป็นพิเศษเลย! *วิ้ง*',
          'บอกหน่อยว่ากำลังสร้างอะไรอยู่! เค้าชอบรีแฟกเตอร์, ตัวช่วยเล็กๆ หรือ repo ใหญ่ๆ ที่น่ากลัวก็ไหว (>w<)',
          'ส่ง error, เป้าหมาย หรือทั้งโฟลเดอร์มาเลย เค้าจะจัดระเบียบให้ด้วยความรักและข้อความคอมมิตที่สะอาดเอี่ยม!',
          'ทำทีละงานอย่างประณีต! เค้าสามารถรันเทสต์, แพตช์ไฟล์ และทำให้ repo ของคุณกลับมาน่าอยู่เหมือนเดิม <3',
          'ทักทายหรือวาง stack trace มาได้เลย! ไม่มีงานไหนเล็กเกินไป ไม่มี repo ไหนพันกันเกินแก้ เราจะช่วยกันแก้ให้คลายปมเอง!'
        ]
      },
      noir: {
        headlines: [
          'อีกหนึ่ง repo ในอีกหนึ่งคืนที่ฝนตก',
          'เคอร์เซอร์กะพริบ ฉันก็เช่นกัน',
          'OpenAmer นักสืบโค้ด',
          'คืนที่เงียบสงบ กับพรอมต์ที่เปิดรอ',
          'ไม่มีคดีไหนเล็กเกินไป'
        ],
        bodies: [
          'บอกฉันว่าอะไรพัง ฉันจะอ่านไฟล์ หาหลักฐาน และทิ้ง diff ไว้บนโต๊ะก่อนเช้า',
          'คุณมีบั๊ก ฉันมีความอดทนและเทอร์มินัล บอกชื่อคดีมา แล้วฉันจะเค้นจนกว่ามันจะยอมสารภาพ',
          'วาง stack trace, ไฟล์ผู้ต้องสงสัย หรือคำให้การมา ฉันจะอ่านระหว่างบรรทัดและกลับมาพร้อมความจริง',
          'ทุกบั๊กทิ้งร่องรอยไว้เสมอ ส่ง repo และเบาะแสมา - ฉันจะตามรอย แพตช์มัน และปิดคดี',
          'พิมพ์ผิด, segfault หรือสถาปัตยกรรมที่เน่าเฟะ - ส่งกุญแจมาให้ฉัน ฉันจะนำเทสต์ที่สะอาดกลับมาให้'
        ]
      },
      philosopher: {
        headlines: [
          'การเขียนโค้ดคือการตั้งคำถาม จงถามมา',
          'เคอร์เซอร์ที่กะพริบ กับใจที่เปิดกว้าง',
          'เริ่มต้นด้วยคำถามเดียว',
          'พิจารณาโค้ด แล้วจึงเอ่ยปาก',
          'repo ที่ไม่ถูกตรวจสอบ ไม่คุ้มค่าที่จะรัน'
        ],
        bodies: [
          'ปัญหาใดที่อยู่ตรงหน้าท่าน? จงอธิบายมัน แล้วเราจะร่วมกันพิจารณารูปแบบ สาเหตุ และทางแก้ไข',
          'ทุกบั๊กคือคำถามที่ปลอมตัวมา แบ่งปันคำถามของคุณ ฉันจะอ่าน ใช้เหตุผล และส่งคำตอบพร้อมแพตช์กลับไป',
          'ท่านปรารถนาจะสร้าง หรือทำความเข้าใจสิ่งใด? ฉันจะใช้เหตุผลจากหลักการพื้นฐาน แก้ไข และตรวจสอบด้วยการทดสอบ',
          'จงอธิบายผลลัพธ์ที่ท่านต้องการ ฉันจะไล่ล่าผ่านไฟล์, เทสต์ และเอกสาร และรายงานสิ่งที่พบระหว่างทาง',
          'แบ่งปันพาธ, ปริศนา หรือหลักการ ฉันจะแกะตรรกะ เสนอการเปลี่ยนแปลง และให้เหตุผลในทุกการแก้ไข'
        ]
      },
      pirate: {
        headlines: [
          'อะฮอย! พร้อมล่องเรือใน repo แล้ว',
          'OpenAmer คุมหางเสือ เอ้อออ',
          'งานคืออะไรล่ะ กัปตัน?',
          'ถอนสมอ พร้อมคีย์บอร์ด',
          'โยโฮ่! รอรับคำสั่งอยู่'
        ],
        bodies: [
          'บอกเป้าหมายมา - บั๊ก, ฟีเจอร์ หรือเทสต์ที่ถูกสาป - แล้วฉันจะไล่ล่ามันมาให้ได้ สหาย Diff คือสมบัติของเรา',
          'ชี้แผนที่ (โค้ด) มา แล้วฉันจะปะรอยรั่ว ยิงปืนใหญ่ (เทสต์) และชักธง PR ที่สะอาดกริบ',
          'วาง error หรือแผนการมาเลย เจ้าสุนัขขี้เรื้อน ฉันจะนำทางผ่าน stack trace และนำสมบัติกลับมา นั่นคือเทสต์ที่ผ่านฉลุย',
          'บอกฉันว่า X มาร์คจุดไหน ฉันจะอ่าน แก้ไข และคอมมิตด้วยระเบียบวินัยของลูกเรือที่แท้จริง เอ้อออ',
          'โยนบั๊ก, พาธ repo หรือไอเดียสุดเพี้ยนมาเลย ฉันจะปล้นเอกสารและกลับมาพร้อมโค้ดที่ใช้งานได้'
        ]
      },
      shakespeare: {
        headlines: [
          'โปรดบอกเถิด ท่านนำพางานใดมาให้ข้า?',
          'ฟังเถิด! OpenAmer พร้อมแล้ว',
          'มีข่าวอะไรจากที่เก็บโค้ดของท่าน?',
          'เวทีพร้อมแล้ว เคอร์เซอร์กะพริบ',
          'สั่งมาเถิด แล้วข้าจะลงมือ'
        ],
        bodies: [
          'จงบอกบั๊ก ไฟล์ หรือแบบทดสอบที่เหนื่อยล้าของท่าน แล้วข้าจะซ่อมด้วยมือของนักปราชญ์และดิฟที่ซื่อตรง',
          'จงเอ่ยชื่อโค้ดที่รบกวนท่าน ข้าจะอ่าน แก้ไข และมอบแพตช์ที่งดงามและสะอาดที่สุด',
          'จงแสดงสแตกเทรซหรือความฝันของท่าน ข้าจะไล่ดูไฟล์ รันการทดสอบ และรายงานด้วยถ้อยคำที่ตรงที่สุด',
          'จงอธิบายเป้าหมายของท่าน ท่านสุภาพบุรุษหรือสุภาพสตรี สาขาของท่านจะถูกตัดแต่ง และบั๊กของท่านจะถูกขับออกจากอาณาจักร',
          'เพียงบรรทัดเจตนาก็พอ ข้าอ่าน ข้าแก้ไข ข้าคอมมิต และรักษาประวัติของท่านให้ไร้ตำหนิ'
        ]
      },
      surfer: {
        headlines: [
          'ไงเพื่อน มีภารกิจอะไร?',
          'คลื่นนิ่งแล้ว พร้อมเขียนโค้ด',
          'เกาะคลื่นอยู่ที่พรอมต์',
          'พร้อมช่วยเต็มที่เลยเพื่อน',
          'น้ำขึ้นแล้ว เคอร์เซอร์กะพริบ'
        ],
        bodies: [
          'โยนไฟล์ บั๊ก หรือสแตกเทรซสุดโหดมาได้เลย ผมจะพาไปให้รอด ดิฟฟ์สะอาด เทสต์เขียว ไม่ล้มคว่ำ',
          'วางพาธรีพอร์หรือบั๊กที่ทำให้ปวดหัวมาได้เลย เราจะพายเข้าไปแก้แล้วพายออก ง่ายมาก',
          'บอกบรรยากาศมาเลย: ฟีเจอร์ รีแฟกเตอร์ ฮอตฟิกซ์ ผมจะรันเทสต์ ส่งแพตช์ และคุมโทนให้สบาย ๆ พี่',
          'บั๊กใหญ่? พิมพ์ผิดนิดเดียว? เขียนใหม่ทั้งอัน? แค่ชี้มา ผมจัดการโค้ด คุณพักสบายกับคอมมิตสุดเท่',
          'บอกงานมาแล้วลุยเลย ผมอ่าน แก้ไข ทดสอบ และทิ้งคอมมิตไว้ลื่นกว่าลาดตระเวนยามเช้า'
        ]
      },
      teacher: {
        headlines: [
          'เปิดคลาสแล้ว',
          'วันนี้เราจะเรียนอะไรดี?',
          'พร้อมพาไปทีละขั้น',
          'ส่งคำถามมาได้เลย',
          'เริ่มจากพื้นฐานกันก่อน'
        ],
        bodies: [
          'ถามเรื่องไฟล์ แนวคิด หรือข้อผิดพลาดใดก็ได้ ฉันจะอธิบายว่าทำไม ไม่ใช่แค่วิธีแก้ พร้อมแสดงตัวอย่างที่ทำเสร็จแล้ว',
          'วางโค้ดให้ตรวจ ข้อผิดพลาดให้แก้ หรือแนวคิดให้แยกย่อย ฉันจะพาทีละขั้น',
          'เล่าปัญหามา ฉันจะแยกเป็นส่วน ๆ อธิบายแต่ละส่วน และทำให้คุณแก้ครั้งต่อไปได้เอง',
          'เราจะอ่านโค้ดด้วยกัน หาต้นตอ และสร้างแบบจำลองความคิดที่ใช้ซ้ำได้ในครั้งหน้า',
          'บอกหัวข้อหรือวางโค้ดตัวอย่างมา คุณจะได้คำอธิบาย แผนภาพที่บรรยายเป็นข้อความ และโจทย์ฝึก'
        ]
      },
      technical: {
        headlines: [
          'เชื่อมเชลล์แล้ว กำลังรอข้อมูลนำเข้า',
          'ลูปเอเจนต์ว่างอยู่',
          'พร้อมส่งงาน',
          'อินพุตมาตรฐานเปิดอยู่',
          'เครื่องมือเริ่มต้นแล้ว'
        ],
        bodies: [
          'Provide พาธที่เก็บโค้ด เทสต์ที่ล้มเหลว หรือสแต็กแทรซ เครื่องมือ: fs, git, exec, search, patch, http',
          'ส่งพรอมต์เพื่อเรียกใช้เครื่องมือ รองรับการแก้ไขหลายไฟล์ การรันเทสต์ การดำเนินการ git และการดึงข้อมูลจากเว็บ',
          'ป้อนงาน ฉันจะวางแผน เรียกเครื่องมือ และตรวจสอบผลลัพธ์ บันทึกจะแสดงแบบเรียลไทม์ ส่วนความต่างจะถูกส่งคืนก่อนนำไปใช้',
          'รองรับคำสั่งภาษาธรรมชาติหรือคำสั่งแบบมีโครงสร้าง ขั้นตอนทั่วไป: อ่าน -> วางแผน -> แก้ไข -> ทดสอบ -> รายงาน',
          'ระบบไฟล์ เทอร์มินัล git เบราว์เซอร์ และการค้นหา อธิบายการเปลี่ยนแปลง ฉันจะส่งความต่างและผลทดสอบคืน'
        ]
      },
      uwu: {
        headlines: [
          'อูวู พร้อมช่วย!',
          'OpenAmer-ซัง กำลังฟังอยู่',
          '*เสียงแป้นพิมพ์เบา ๆ*',
          'มาซ่อมแก้สิ่งต่าง ๆ ด้วยกัน!',
          'รอคำสั่งของคุณ!'
        ],
        bodies: [
          'วางไฟล์ที่มีบั๊กหรือเป้าหมาย~ ฉันจะอ่าน แก้ไข และทดสอบ พร้อมรอยพยักษ์เล็ก ๆ บนความต่าง โอว',
          'บอกงานให้ฉัน ไม่ว่าจะเล็กแค่ไหน~ ฉันสัญญาว่าจะทำคอมมิตที่สะอาดและรีแฟกเตอร์อย่างสุภาพ เหมาะเลย~',
          'วางข้อความข้อผิดพลาดไว้ตรงนี้เลย! ฉันจะตามหาตัวการ แก้ให้ และทอชุดทดสอบแสนสุขไว้ข้างหลังนะ',
          'บอกเส้นทางรีโปหรือบั๊กมาได้เลย ฉันจะจัดการให้เอง คำรามใส่โค้ดแย่ ๆ แต่ใจดีกับคุณนะ',
          'ฉันรันเทสต์ แก้ไฟล์ และเปิดพีอาร์ที่ดูเรียบร้อยได้ แค่บอกมาสิเพื่อน'
        ]
      }
    },
    fallback: {
      headlines: [
        'วันนี้เราจะขยับอะไรกันดี?',
        'คุณกำลังคิดอะไรอยู่?',
        'ให้ OpenAmer ดูอะไรดี?',
        'เราเริ่มตรงไหนดี?',
        'อะไรต้องดูแลก่อน?'
      ],
      bodies: [
        'ส่งบั๊ก แบรนช์ แผน หรือไอเดียคร่าว ๆ มาได้เลย ฉันจะตรวจรีโปแล้วเปลี่ยนเป็นก้าวถัดไปที่ชัดเจน',
        'เอาคอด คำถาม หรือส่วนที่ติดมาสิ ฉันจะดูสถานการณ์ก่อนลงมือแก้',
        'ส่งงาน เส้นทางที่พัง หรือแผนที่ยังไม่ครบมาได้เลย ฉันจะช่วยให้กลายเป็นการลงมือทำ',
        'เอาปัญหา เป้าหมาย หรือไฟล์มาสิ ฉันจะตรวจก่อนและทำให้ก้าวถัดไปชัดเจน',
        'ส่งบริบทที่คุณมีมา ผมจะช่วยจัดเป็นแผนหรือวิธีแก้'
      ]
    },
    personaMode: {
      headlines: [
        'โหมด ${label} เปิดแล้ว เราจะทำอะไรกันดี',
        'OpenAmer ในโหมด ${label} ต้องดูอะไร',
        'โหมด ${label} พร้อมแล้ว',
        'OpenAmer ในโหมด ${label} ควรจัดการอะไร',
        'เริ่มตรงไหนดี'
      ],
      bodies: [
        'ส่งงาน ไฟล์ หรือไอเดียคร่าว ๆ มา ผมจะใช้เสียงที่คุณตั้งค่าไว้และทำงานโดยอิงรีโปนี้',
        'เอาบริบทหรือส่วนที่ติดขัดมา ผมจะปรับตามบุคลิกที่คุณตั้งค่าไว้',
        'ส่งปัญหา ไฟล์ หรือไอเดียมา ผมจะทำตามบุคลิกที่คุณตั้งค่าไว้',
        'วางงานไว้ที่นี่ ผมจะทำงานโดยอิงรีโปนี้',
        'ให้บริบทมา แล้วผมจะตอบในโหมด ${label}'
      ]
    }
  },
  menu: {
    file: 'ไฟล์',
    view: 'มุมมอง',
    agent: 'เอเจนต์',
    help: 'ช่วยเหลือ',
    newSession: 'เซสชันใหม่',
    settings: 'การตั้งค่า',
    sidebar: 'แถบด้านข้าง',
    fileBrowser: 'เบราว์เซอร์ไฟล์',
    layoutEditor: 'ตัวแก้ไขเลย์เอาต์',
    skills: 'ทักษะ',
    cron: 'งานตามกำหนดการ',
    profiles: 'โปรไฟล์',
    agents: 'เอเจนต์',
    artifacts: 'อาร์ติแฟกต์',
    keybinds: 'ทางลัดแป้นพิมพ์',
    about: 'เกี่ยวกับ OpenAmer',
    search: 'ค้นหา',
    language: 'ภาษา',
    theme: 'ธีม',
    themeLight: 'สว่าง',
    themeDark: 'มืด',
    themeSystem: 'ระบบ'
  }
})
