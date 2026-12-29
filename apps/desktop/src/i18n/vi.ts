import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/vi'

// vi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const vi = defineLocale({
  common: {
    apply: 'Áp dụng',
    back: 'Quay lại',
    save: 'Lưu',
    saving: 'Đang lưu…',
    cancel: 'Hủy',
    change: 'Thay đổi',
    choose: 'Chọn',
    clear: 'Xóa',
    close: 'Đóng',
    collapse: 'Thu gọn',
    confirm: 'Xác nhận',
    connect: 'Kết nối',
    connecting: 'Đang kết nối',
    continue: 'Tiếp tục',
    copied: 'Đã sao chép',
    copy: 'Sao chép',
    copyFailed: 'Sao chép thất bại',
    delete: 'Xóa',
    docs: 'Tài liệu',
    done: 'Hoàn tất',
    error: 'Lỗi',
    expand: 'Mở rộng',
    failed: 'Thất bại',
    formatJson: 'Định dạng JSON',
    free: 'Miễn phí',
    loading: 'Đang tải…',
    notSet: 'Chưa đặt',
    refresh: 'Làm mới',
    remove: 'Gỡ bỏ',
    replace: 'Thay thế',
    retry: 'Thử lại',
    run: 'Chạy',
    send: 'Gửi',
    set: 'Đặt',
    skip: 'Bỏ qua',
    update: 'Cập nhật',
    tryHint: term => `Thử “${term}”`,
    on: 'Bật',
    off: 'Tắt'
  },
  fileMenu: {
    revealFinder: 'Hiện trong Finder',
    revealExplorer: 'Hiện trong File Explorer',
    revealFileManager: 'Mở thư mục chứa',
    revealInSidebar: 'Hiện trong cây tệp',
    copyPath: 'Sao chép đường dẫn',
    copyRelativePath: 'Sao chép đường dẫn tương đối',
    rename: 'Đổi tên…',
    delete: 'Xóa',
    renameTitle: 'Đổi tên',
    renameLabel: 'Tên mới',
    deleteTitle: name => `Xóa ${name}?`,
    deleteBody: 'Nó sẽ được chuyển vào Thùng rác — bạn có thể khôi phục từ đó.',
    pathCopied: 'Đã sao chép đường dẫn'
  },
  boot: {
    ready: 'OpenAmer Desktop đã sẵn sàng',
    desktopBootFailedWithMessage: message => `Khởi động desktop thất bại: ${message}`,
    steps: {
      connectingGateway: 'Đang kết nối tới gateway desktop',
      loadingSettings: 'Đang tải cài đặt OpenAmer',
      loadingSessions: 'Đang tải các phiên gần đây',
      startingDesktopConnection: 'Đang bắt đầu kết nối desktop',
      startingOpenAmerDesktop: 'Đang khởi động OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Tiến trình nền của OpenAmer đã kết thúc.',
      backgroundExitedDuringStartup: 'Tiến trình nền của OpenAmer đã kết thúc trong lúc khởi động.',
      backendStopped: 'Backend đã dừng',
      desktopBootFailed: 'Khởi động desktop thất bại',
      gatewayConnectionLost: 'Mất kết nối tới gateway',
      gatewaySignInRequired: 'Cần đăng nhập vào gateway',
      ipcBridgeUnavailable: 'Cầu IPC của desktop không khả dụng.'
    },
    failure: {
      title: 'OpenAmer không thể khởi động',
      description:
        'Gateway nền không khởi động được. Hãy thử một trong các bước khôi phục bên dưới. Không có gì ở đây xóa các cuộc trò chuyện hay cài đặt của bạn.',
      remoteTitle: 'Cần đăng nhập vào gateway từ xa',
      remoteDescription:
        'Phiên gateway từ xa của bạn đã hết hạn. Đăng nhập lại để kết nối lại. Không có gì ở đây xóa các cuộc trò chuyện hay cài đặt của bạn.',
      retry: 'Thử lại',
      repairInstall: 'Sửa chữa cài đặt',
      useLocalGateway: 'Dùng gateway cục bộ',
      gatewaySettings: 'Cài đặt gateway',
      back: 'Quay lại',
      openLogs: 'Mở nhật ký',
      repairHint: 'Việc sửa chữa chạy lại trình cài đặt và có thể mất vài phút trên máy mới.',
      remoteSignInHint: signInLabel =>
        `Đăng xuất khỏi phiên trình duyệt từ xa đã lưu, rồi mở ${signInLabel}. Dùng "Dùng gateway cục bộ" để chuyển về backend đi kèm.`,
      signOutAndSignIn: 'Đăng xuất & đăng nhập',
      remoteFailureHint: 'Kiểm tra URL và đăng nhập trong cài đặt gateway, hoặc chuyển sang gateway cục bộ.',
      hideRecentLogs: 'Ẩn nhật ký gần đây',
      showRecentLogs: 'Hiện nhật ký gần đây',
      signedInTitle: 'Đã đăng nhập',
      signedInMessage: 'Đang kết nối lại tới gateway từ xa…',
      signInIncompleteTitle: 'Đăng nhập chưa hoàn tất',
      signInIncompleteMessage: 'Cửa sổ đăng nhập đã đóng trước khi xác thực hoàn tất.',
      signInFailed: 'Đăng nhập thất bại',
      signInToRemoteGateway: 'Đăng nhập vào gateway từ xa',
      signInWithProvider: provider => `Đăng nhập bằng ${provider}`,
      identityProvider: 'nhà cung cấp danh tính của bạn'
    }
  },
  notifications: {
    region: 'Thông báo',
    hide: 'Ẩn',
    show: 'Hiện',
    more: count => `${count} thêm ${count === 1 ? 'Thông báo' : 'Thông báo'}`,
    clearAll: 'Xóa tất cả',
    dismiss: 'Bỏ qua thông báo',
    details: 'Chi tiết',
    copyDetail: 'Sao chép chi tiết',
    copyDetailFailed: 'Không thể sao chép chi tiết thông báo',
    backendOutOfDateTitle: 'Backend đã cũ',
    backendOutOfDateMessage:
      'Backend OpenAmer của bạn cũ hơn bản dựng desktop này và có thể hoạt động không đúng. Hãy cập nhật để đồng bộ.',
    installMethodUnsupportedTitle: 'Phương thức cài đặt không được hỗ trợ',
    updateOpenAmer: 'Cập nhật OpenAmer',
    updateReadyTitle: 'Cập nhật đã sẵn sàng',
    updateReadyMessage: count => `${count} thay đổi mới ${count === 1 ? 'Thay đổi' : 'Thay đổi'} đã có.`,
    seeWhatsNew: 'Xem có gì mới',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT cần ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs đã từ chối khóa API (401).',
      gatewayAuthFailed: 'Xác thực gateway thất bại — kiểm tra API_SERVER_KEY của bạn.',
      methodNotAllowed:
        'Backend desktop đã từ chối yêu cầu đó (405 Method Not Allowed). Thử khởi động lại OpenAmer Desktop.',
      microphonePermission: 'Quyền micro đã bị từ chối.',
      openaiRejectedApiKey: 'OpenAI đã từ chối khóa API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI đã từ chối khóa API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS cần VOICE_TOOLS_OPENAI_KEY hoặc OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Cấu hình giọng nói thành văn bản để dùng chế độ thoại.',
      couldNotStartSession: 'Không thể bắt đầu phiên thoại',
      microphoneAccessDenied: 'Truy cập micro bị từ chối.',
      microphoneConstraintsUnsupported: 'Thiết bị này không hỗ trợ các ràng buộc micro.',
      microphoneFailed: 'Micro thất bại',
      microphoneInUse: 'Micro đang được ứng dụng khác sử dụng.',
      microphonePermissionDenied: 'Quyền micro đã bị từ chối.',
      microphoneStartFailed: 'Không thể bắt đầu ghi âm micro.',
      microphoneUnsupported: 'Môi trường này không hỗ trợ ghi âm micro.',
      noMicrophone: 'Không tìm thấy micro nào.',
      noSpeechDetected: 'Không phát hiện thấy tiếng nói',
      playbackFailed: 'Phát lại giọng nói thất bại',
      recordingFailed: 'Ghi âm giọng nói thất bại',
      transcriptionFailed: 'Chuyển giọng nói thành văn bản thất bại',
      transcriptionUnavailable: 'Chuyển giọng nói thành văn bản chưa khả dụng.',
      tryRecordingAgain: 'Thử ghi lại.',
      unavailable: 'Không có giọng nói'
    },
    native: {
      approvalTitle: 'Cần phê duyệt',
      approveAction: 'Duyệt',
      rejectAction: 'Từ chối',
      inputTitle: 'Cần nhập liệu',
      inputBody: 'OpenAmer đang chờ câu trả lời của bạn.',
      turnDoneTitle: 'OpenAmer đã hoàn thành',
      turnDoneBody: 'Câu trả lời đã sẵn sàng.',
      turnErrorTitle: 'Lượt xử lý thất bại',
      backgroundDoneTitle: 'Tác vụ nền hoàn tất',
      backgroundFailedTitle: 'Tác vụ nền thất bại',
      creditsTitle: 'Tín dụng'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Đang dùng kết xuất phần mềm — phát hiện màn hình từ xa (${reason}). Tăng tốc GPU bị tắt để tránh nhấp nháy.`
  },
  billingBlock: {
    titleOpenamer: 'Hết tín dụng OpenAmer',
    titleProvider: provider => `Hết tín dụng — ${provider}`,
    fallbackMessage: 'Tài khoản của bạn đã hết tín dụng. Thêm tín dụng để tiếp tục.',
    openBilling: 'Mở trang thanh toán',
    addCredits: 'Thêm tín dụng',
    dismiss: 'Bỏ qua'
  },
  titlebar: {
    hideSidebar: 'Ẩn thanh bên',
    showSidebar: 'Hiện thanh bên',
    search: 'Tìm kiếm',
    searchTitle: 'Tìm phiên, khung nhìn và hành động',
    swapSidebarSides: 'Đổi bên thanh bên',
    swapSidebarSidesTitle: 'Đổi bên giữa các phiên và trình duyệt tệp',
    hideRightSidebar: 'Ẩn thanh bên phải',
    showRightSidebar: 'Hiện thanh bên phải',
    muteHaptics: 'Tắt phản hồi xúc giác',
    unmuteHaptics: 'Bật phản hồi xúc giác',
    openSettings: 'Mở cài đặt',
    openStarmap: 'Mở đồ thị bộ nhớ',
    openKeybinds: 'Phím tắt',
    layoutEditor: 'Trình chỉnh sửa bố cục',
    layoutEditorTitle: 'Trình chỉnh sửa bố cục — Cmd/Ctrl+nhấp đặt lại bố cục',
    minimize: 'Thu nhỏ',
    maximize: 'Phóng to',
    closeWindow: 'Đóng'
  },
  keybinds: {
    title: 'Phím tắt',
    subtitle: open => `Nhấp vào một phím tắt để gán lại · ${open} mở lại bảng này.`,
    search: 'Tìm phím tắt…',
    rebind: 'Gán lại',
    reset: 'Đặt lại mặc định',
    resetAll: 'Đặt lại tất cả',
    pressKey: 'Nhấn một phím…',
    set: 'đã đặt',
    conflictWith: label => `Cũng được gán cho “${label}”`,
    categories: {
      composer: 'Trình soạn thảo',
      profiles: 'Hồ sơ',
      session: 'Phiên',
      navigation: 'Điều hướng',
      view: 'Xem'
    },
    actions: {
      'keybinds.openPanel': 'Mở phím tắt',
      'nav.commandPalette': 'Mở bảng lệnh',
      'nav.commandCenter': 'Mở trung tâm lệnh',
      'nav.settings': 'Mở cài đặt',
      'nav.profiles': 'Mở hồ sơ',
      'nav.skills': 'Mở kỹ năng',
      'nav.messaging': 'Mở tin nhắn',
      'nav.artifacts': 'Mở tạo tác',
      'nav.cron': 'Mở tác vụ đã lên lịch',
      'nav.agents': 'Mở tác nhân',
      'session.new': 'Phiên mới',
      'session.newTab': 'Tab phiên mới',
      'session.newWindow': 'Cửa sổ mới',
      'session.next': 'Phiên tiếp theo',
      'session.prev': 'Phiên trước',
      'session.slot.1': 'Chuyển sang phiên gần đây 1',
      'session.slot.2': 'Chuyển sang phiên gần đây 2',
      'session.slot.3': 'Chuyển sang phiên gần đây 3',
      'session.slot.4': 'Chuyển sang phiên gần đây 4',
      'session.slot.5': 'Chuyển sang phiên gần đây 5',
      'session.slot.6': 'Chuyển sang phiên gần đây 6',
      'session.slot.7': 'Chuyển sang phiên gần đây 7',
      'session.slot.8': 'Chuyển sang phiên gần đây 8',
      'session.slot.9': 'Chuyển sang phiên gần đây 9',
      'session.focusSearch': 'Tìm phiên',
      'session.togglePin': 'Ghim / bỏ ghim phiên hiện tại',
      'workspace.newWorktree': 'Worktree mới',
      'composer.focus': 'Tập trung ô soạn thảo',
      'composer.modelPicker': 'Mở chọn mô hình',
      'composer.voice': 'Bắt đầu / dừng trò chuyện bằng giọng nói',
      'view.toggleSidebar': 'Bật/tắt thanh bên phiên',
      'view.toggleRightSidebar': 'Bật/tắt trình duyệt tệp',
      'view.toggleReview': 'Bật/tắt khung xem xét',
      'view.showFiles': 'Hiện trình duyệt tệp',
      'view.showTerminal': 'Bật/tắt dòng lệnh',
      'view.newTerminal': 'Dòng lệnh mới',
      'view.nextTerminal': 'Dòng lệnh tiếp theo',
      'view.prevTerminal': 'Dòng lệnh trước',
      'view.closeTerminal': 'Đóng dòng lệnh',
      'view.terminalSelection': 'Gửi vùng chọn dòng lệnh đến khung soạn',
      'view.closeTab': 'Đóng thẻ',
      'view.reopenTab': 'Mở lại thẻ đã đóng',
      'view.flipPanes': 'Đổi bên thanh bên',
      'appearance.toggleMode': 'Chuyển sáng / tối',
      'profile.default': 'Chuyển sang hồ sơ mặc định',
      'profile.switch.1': 'Chuyển sang hồ sơ 1',
      'profile.switch.2': 'Chuyển sang hồ sơ 2',
      'profile.switch.3': 'Chuyển sang hồ sơ 3',
      'profile.switch.4': 'Chuyển sang hồ sơ 4',
      'profile.switch.5': 'Chuyển sang hồ sơ 5',
      'profile.switch.6': 'Chuyển sang hồ sơ 6',
      'profile.switch.7': 'Chuyển sang hồ sơ 7',
      'profile.switch.8': 'Chuyển sang hồ sơ 8',
      'profile.switch.9': 'Chuyển sang hồ sơ 9',
      'profile.switch.10': 'Chuyển sang hồ sơ 10',
      'profile.switch.11': 'Chuyển sang hồ sơ 11',
      'profile.switch.12': 'Chuyển sang hồ sơ 12',
      'profile.switch.13': 'Chuyển sang hồ sơ 13',
      'profile.switch.14': 'Chuyển sang hồ sơ 14',
      'profile.switch.15': 'Chuyển sang hồ sơ 15',
      'profile.switch.16': 'Chuyển sang hồ sơ 16',
      'profile.switch.17': 'Chuyển sang hồ sơ 17',
      'profile.switch.18': 'Chuyển sang hồ sơ 18',
      'profile.next': 'Hồ sơ tiếp theo',
      'profile.prev': 'Hồ sơ trước',
      'profile.toggleAll': 'Bật/tắt chế độ xem tất cả hồ sơ',
      'profile.create': 'Tạo hồ sơ',
      'composer.send': 'Gửi tin nhắn',
      'composer.newline': 'Chèn dòng mới',
      'composer.steer': 'Điều hướng lượt đang chạy',
      'composer.queue': 'Đưa tin nhắn vào hàng đợi',
      'composer.sendQueued': 'Gửi lượt tiếp theo trong hàng đợi',
      'composer.mention': 'Tham chiếu tệp, thư mục, URLs',
      'composer.slash': 'Bảng lệnh gạch chéo',
      'composer.help': 'Trợ giúp nhanh',
      'composer.history': 'Chuyển vòng bảng nổi / lịch sử',
      'composer.cancel': 'Đóng bảng nổi · hủy lượt chạy'
    }
  },
  language: {
    label: 'Ngôn ngữ',
    description: 'Chọn ngôn ngữ giao diện desktop.',
    saving: 'Đang lưu ngôn ngữ…',
    saveError: 'Cập nhật ngôn ngữ thất bại',
    switchTo: 'Đổi ngôn ngữ',
    searchPlaceholder: 'Tìm ngôn ngữ…',
    noResults: 'Không tìm thấy ngôn ngữ nào'
  },
  settings: {
    closeSettings: 'Đóng cài đặt',
    exportConfig: 'Xuất cấu hình',
    importConfig: 'Nhập cấu hình',
    resetToDefaults: 'Đặt lại về mặc định',
    resetConfirm: 'Đặt lại tất cả cài đặt về mặc định của OpenAmer?',
    exportFailed: 'Xuất thất bại',
    resetFailed: 'Đặt lại thất bại',
    nav: {
      providers: 'Nhà cung cấp',
      providerAccounts: 'Tài khoản',
      providerApiKeys: 'Khóa API',
      providerCustomEndpoints: 'Điểm cuối tùy chỉnh',
      gateway: 'Cổng kết nối',
      apiKeys: 'Công cụ & Khóa',
      keybinds: 'Phím tắt',
      keysTools: 'Công cụ',
      keysSettings: 'Cài đặt',
      mcp: 'MCP',
      archivedChats: 'Trò chuyện đã lưu trữ',
      about: 'Giới thiệu',
      billing: 'Thanh toán',
      notifications: 'Thông báo',
      plugins: 'Tiện ích',
      groups: {
        chat: 'Trò chuyện & trả lời',
        connect: 'Truy cập & khóa',
        behavior: 'Hành vi',
        surface: 'Giao diện',
        system: 'Hệ thống'
      },
      appearanceViews: {
        display: 'Hiển thị',
        language: 'Ngôn ngữ',
        pet: 'Đồng hành',
        theme: 'Chủ đề'
      },
      modelViews: {
        main: 'Mô hình chính',
        fallback: 'Mô hình dự phòng',
        auxiliary: 'Mô hình phụ trợ',
        subagents: 'Tác nhân con',
        moa: 'Hỗn hợp tác nhân'
      }
    },
    plugins: {
      title: 'Plugin máy tính',
      blurb:
        'Tiện ích giao diện được tải vào ứng dụng này — đi kèm bản dựng hoặc được thả vào thư mục desktop-plugins (kể cả những tiện ích do OpenAmer ghi). Tắt sẽ gỡ tiện ích ngay lập tức và vẫn giữ nguyên sau khi khởi động lại.',
      count: n => `${n} đã cài đặt`,
      openFolder: 'Mở thư mục plugin',
      rescan: 'Quét lại',
      reveal: 'Hiện trong trình quản lý tệp',
      enable: 'Bật',
      disable: 'Tắt',
      failed: 'thất bại',
      empty: 'Chưa cài đặt plugin máy tính để bàn nào.',
      kinds: {
        bundled: 'đi kèm',
        disk: 'trên ổ đĩa',
        runtime: 'môi trường chạy'
      },
      manage: 'Quản lý plugin của agent'
    },
    notifications: {
      title: 'Thông báo',
      intro:
        'Thông báo gốc trên máy tính để bàn, tách biệt với thông báo nổi trong ứng dụng. Các thông báo này cục bộ theo thiết bị — mỗi máy tính giữ cài đặt riêng.',
      enableAll: 'Bật thông báo',
      enableAllDesc: 'Công tắc tổng. Tắt mục này để tắt mọi thông báo bên dưới.',
      focusedHint: 'Cảnh báo hoàn thành chỉ kích hoạt khi OpenAmer chạy nền.',
      kinds: {
        approval: {
          label: 'Cần phê duyệt',
          description: 'Một lệnh đang chờ bạn phê duyệt hoặc từ chối.'
        },
        input: {
          label: 'Cần nhập liệu',
          description: 'OpenAmer đã hỏi một câu hoặc cần mật khẩu hoặc thông tin bí mật.'
        },
        turnDone: {
          label: 'Phản hồi đã sẵn sàng',
          description: 'Một lượt đã hoàn tất khi OpenAmer chạy nền.'
        },
        turnError: {
          label: 'Lượt chạy thất bại',
          description: 'Một lượt đã kết thúc với lỗi.'
        },
        backgroundDone: {
          label: 'Tác vụ nền đã hoàn tất',
          description: 'Một lệnh dòng lệnh chạy nền đã hoàn tất.'
        },
        credits: {
          label: 'Cảnh báo tín dụng',
          description: 'Quyền truy cập tín dụng bị tạm dừng hoặc được khôi phục.'
        }
      },
      test: 'Gửi thông báo thử',
      testTitle: 'OpenAmer',
      testBody: 'Thông báo đang hoạt động.',
      testSent:
        'Đã gửi thử. Nếu không thấy gì, hãy kiểm tra quyền thông báo của hệ điều hành và Tập trung/Không làm phiền.',
      testUnsupported: 'Hệ thống này không hỗ trợ thông báo gốc.',
      completionSoundTitle: 'Âm thanh hoàn tất',
      completionSoundDesc: 'Phát khi một lượt của tác nhân kết thúc. Chọn một mẫu đặt trước và nghe thử tại đây.',
      completionSoundPreview: 'Nghe thử'
    },
    sections: {
      model: 'Mô hình',
      chat: 'Trò chuyện',
      appearance: 'Diện mạo',
      workspace: 'Không gian làm việc',
      safety: 'An toàn',
      memory: 'Bộ nhớ & Ngữ cảnh',
      voice: 'Giọng nói',
      advanced: 'Nâng cao'
    },
    searchPlaceholder: {
      about: 'Giới thiệu OpenAmer Desktop',
      config: 'Tìm kiếm cài đặt...',
      gateway: 'Kết nối gateway...',
      keys: 'Tìm kiếm khóa API...',
      mcp: 'Tìm kiếm máy chủ MCP...',
      sessions: 'Tìm kiếm phiên đã lưu trữ...'
    },
    modeOptions: {
      light: {
        label: 'Sáng',
        description: 'Bề mặt sáng'
      },
      dark: {
        label: 'Tối',
        description: 'Không gian chói nhẹ'
      },
      system: {
        label: 'Hệ thống',
        description: 'Theo diện mạo của hệ điều hành'
      }
    },
    appearance: {
      title: 'Diện mạo',
      intro:
        'Đây là tùy chọn hiển thị chỉ dành cho desktop. Chế độ điều khiển độ sáng; giao diện điều khiển bảng màu nhấn và kiểu bề mặt trò chuyện.',
      colorMode: 'Chế độ màu',
      colorModeDesc: 'Chọn chế độ cố định hoặc để OpenAmer theo cài đặt hệ thống.',
      toolViewTitle: 'Hiển thị lời gọi công cụ',
      toolViewDesc: 'Sản phẩm ẩn dữ liệu thô của công cụ; Kỹ thuật hiển thị toàn bộ đầu vào/đầu ra.',
      uiScaleTitle: 'Tỷ lệ giao diện',
      uiScaleDesc: (percent: number) =>
        `Tỷ lệ văn bản và điều khiển trên toàn ứng dụng. Cmd/Ctrl với +, - và 0 cũng hoạt động. Hiện tại: ${percent}%.`,
      translucencyTitle: 'Độ trong suốt cửa sổ',
      translucencyDesc: 'Nhìn thấy desktop của bạn xuyên qua toàn bộ cửa sổ. Chỉ trên macOS và Windows.',
      backdropTitle: 'Hình nền trò chuyện',
      backdropDesc: 'Hình tượng tượng mờ phía sau cuộc trò chuyện.',
      embedsTitle: 'Nội dung nhúng',
      embedsDesc:
        'Bản xem trước phong phú tải từ các trang bên thứ ba (YouTube, X, …). Hỏi hiển thị chỗ trống cho đến khi bạn cho phép từng cái; Luôn luôn tải tự động; Tắt giữ liên kết thuần.',
      embedsAsk: 'Hỏi',
      embedsAlways: 'Luôn luôn',
      embedsOff: 'Tắt',
      embedsReset: (count: number) => `Đặt lại ${count} được phép ${count === 1 ? 'Dịch vụ' : 'Dịch vụ'}`,
      product: 'Sản phẩm',
      productDesc: 'Hoạt động công cụ thân thiện với tóm tắt ngắn gọn.',
      technical: 'Kỹ thuật',
      technicalDesc: 'Bao gồm đối số/kết quả thô và chi tiết mức thấp.',
      themeTitle: 'Giao diện',
      themeDesc: 'Chỉ bảng màu desktop. Chế độ đã chọn được áp dụng phía trên.',
      themeProfileNote: profile => `Đã lưu cho hồ sơ ${profile} — mỗi hồ sơ giữ giao diện riêng.`,
      installTitle: 'Cài đặt từ VS Code',
      installDesc:
        'Dán ID tiện ích mở rộng Marketplace (vd. dracula-theme.theme-dracula) để chuyển giao diện màu của nó thành bảng màu desktop.',
      installPlaceholder: 'nhà phát hành.tiện ích mở rộng',
      installButton: 'Cài đặt',
      installing: 'Đang cài đặt…',
      installError: 'Không thể cài đặt giao diện đó.',
      installed: name => `Đã cài đặt “${name}”.`,
      removeTheme: 'Gỡ bỏ giao diện',
      importedBadge: 'Đã nhập',
      pet: {
        title: 'Thú cưng',
        intro:
          'Nhận nuôi một linh vật petdex động, bay lơ lửng trên ứng dụng và phản ứng với những gì OpenAmer đang làm — chạy khi công cụ thực thi, ăn mừng khi thành công, hờn dỗi khi lỗi.',
        restartHint:
          'Thú cưng cần khởi động lại nhanh — ứng dụng đang chạy đã khởi động trước khi tính năng này được thêm. Thoát và mở lại OpenAmer, rồi quay lại đây.',
        on: 'Bật',
        off: 'Tắt',
        scaleTitle: 'Kích thước',
        scaleDesc: 'Đổi kích thước linh vật bay lơ lửng. Áp dụng ngay ở mọi nơi.',
        roamTitle: 'Lang thang',
        roamDesc: 'Cho phép thú cưng tự đi lại trong cửa sổ khi rảnh.',
        chooseTitle: 'Chọn thú cưng',
        chooseDesc: 'Chọn một con sẽ cài đặt (nếu cần) và kích hoạt nó.',
        searchPlaceholder: 'Tìm thú cưng…',
        unreachable: 'Không thể kết nối tới thư viện petdex. Kiểm tra kết nối và mở lại trang này.',
        noMatch: query => `Không có thú cưng nào khớp với "${query}".`,
        installedTag: 'đã cài đặt',
        generatedTag: 'Đã tạo',
        countCapped: (cap, total) => `Đang hiển thị ${cap} trong ${total} — nhập để thu hẹp kết quả.`,
        count: n => `${n} thú cưng ${n === 1 ? 'Thú cưng' : 'Thú cưng'}.`,
        uninstall: name => `Gỡ cài đặt ${name}`,
        delete: name => `Xóa ${name}`,
        deleteTitle: name => `Xóa ${name}?`,
        deleteBody: 'Thao tác này xóa vĩnh viễn thú cưng — không thể cài đặt lại.',
        deleteConfirm: 'Xóa',
        rename: name => `Đổi tên ${name}`,
        renameTitle: 'Đổi tên thú cưng',
        renamePlaceholder: 'Đặt tên cho thú cưng',
        renameSave: 'Lưu',
        exportPet: name => `Xuất ${name}`,
        adoptFailed: slug => `Không thể nhận nuôi ${slug}`,
        uninstallFailed: slug => `Không thể gỡ cài đặt ${slug}`,
        renameFailed: slug => `Không thể đổi tên ${slug}`,
        exportFailed: slug => `Không thể xuất ${slug}`,
        noneAvailable: 'Hiện không có thú cưng nào để bật.',
        turnOnFailed: 'Không thể bật thú cưng.',
        turnOffFailed: 'Không thể tắt thú cưng.'
      },
      themeDescriptions: {
        cyberpunk: 'Xanh neon trên nền đen — giao diện dòng lệnh ma trận',
        ember: 'Đỏ thẫm và đồng ấm — cảm giác lò rèn',
        midnight: 'Xanh tím đậm với điểm nhấn lạnh',
        mono: 'Thang xám sạch — tối giản và tập trung',
        openamer: 'Tông trung tính thủy tinh với điểm nhấn xanh OpenAmer',
        'openamer-2026': 'Xám trung tính, nút hành động gần đen, ô soạn dạng viên — chuẩn 2026',
        slate: 'Xanh đá lạnh — chủ đề lập trình viên tập trung',
        'openamer-2027': 'Nền giấy nhiều lớp, tối obsidian, một tín hiệu xanh dương — chuẩn 2027'
      },
      themeSearchPlaceholder: 'Tìm chủ đề của bạn hoặc VS Code Marketplace…',
      themeMarketplaceTag: 'Từ VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Máy tính',
      version: value => `Phiên bản ${value}`,
      versionUnavailable: 'Không có thông tin phiên bản',
      updates: 'Bản cập nhật',
      checkNow: 'Kiểm tra ngay',
      checking: 'Đang kiểm tra…',
      seeWhatsNew: 'Xem có gì mới',
      updateNow: 'Cập nhật ngay',
      releaseNotes: 'Ghi chú phát hành',
      onLatest: 'Bạn đang dùng phiên bản mới nhất.',
      installing: 'Một bản cập nhật đang được cài đặt.',
      cantUpdate: 'Bản dựng này không thể tự cập nhật từ trong ứng dụng.',
      cantReach: 'Không thể truy cập máy chủ cập nhật.',
      tapCheck: 'Nhấn "Kiểm tra ngay" để tìm bản cập nhật.',
      updateReady: count =>
        `Bản cập nhật mới đã sẵn sàng (gồm ${count} thay đổi ${count === 1 ? 'Thay đổi' : 'Thay đổi'}).`,
      lastChecked: age => `Kiểm tra lần cuối ${age}`,
      justNowSuffix: ' · vừa xong',
      automaticUpdates: 'Tự động cập nhật',
      automaticUpdatesDesc: 'OpenAmer tự động kiểm tra bản cập nhật trong nền và báo khi có bản sẵn sàng.',
      branchCommit: (branch, commit) => `Nhánh ${branch} · Bản ghi ${commit}`,
      never: 'chưa bao giờ',
      justNow: 'vừa xong',
      minAgo: count => `${count} phút trước`,
      hoursAgo: count => `${count} giờ trước`,
      daysAgo: count => `${count} ngày trước`
    },
    config: {
      none: 'Không có',
      noneParen: '(không có)',
      builtinOnly: 'Chỉ tích hợp sẵn',
      notSet: 'Chưa đặt',
      commaSeparated: 'các giá trị cách nhau bằng dấu phẩy',
      loading: 'Đang tải cấu hình OpenAmer...',
      emptyTitle: 'Không có gì để cấu hình',
      emptyDesc: 'Phần này không có cài đặt nào có thể điều chỉnh.',
      failedLoad: 'Tải cài đặt thất bại',
      autosaveFailed: 'Tự động lưu thất bại',
      imported: 'Đã nhập cấu hình',
      invalidJson: 'JSON cấu hình không hợp lệ',
      keepAwakeTitle: 'Giữ máy tính thức',
      keepAwakeDesc: 'Ngăn máy này ngủ để các lần chạy dài hoặc qua đêm vẫn tiếp tục. Màn hình vẫn có thể mờ đi.'
    },
    credentials: {
      pasteKey: 'Dán khóa',
      pasteLabelKey: label => `Dán khóa ${label}`,
      optional: 'Không bắt buộc',
      enterValueFirst: 'Hãy nhập giá trị trước.',
      couldNotSave: 'Không thể lưu thông tin xác thực.',
      remove: 'Gỡ bỏ',
      getKey: 'Lấy khóa',
      saving: 'Đang lưu'
    },
    envActions: {
      actionsFor: label => `Thao tác cho ${label}`,
      credentialActions: 'Thao tác thông tin xác thực',
      manageInKeys: 'Quản lý trong Khóa API',
      docs: 'Tài liệu',
      hideValue: 'Ẩn giá trị',
      revealValue: 'Hiện giá trị',
      replace: 'Thay thế',
      set: 'Đặt',
      clear: 'Xóa'
    },
    gateway: {
      loading: 'Đang tải cài đặt cổng kết nối...',
      unavailableTitle: 'Cài đặt cổng kết nối không khả dụng',
      unavailableDesc: 'Cầu IPC desktop không cung cấp cài đặt cổng kết nối.',
      title: 'Kết nối cổng',
      envOverride: 'Ghi đè env',
      intro:
        'OpenAmer Desktop mặc định khởi động cổng cục bộ riêng. Dùng cổng từ xa khi bạn muốn ứng dụng này điều khiển backend OpenAmer đang chạy trên máy khác hoặc sau proxy đáng tin cậy. Chọn một hồ sơ bên dưới để cấp máy chủ từ xa riêng cho hồ sơ đó.',
      appliesTo: 'Áp dụng cho',
      allProfiles: 'Tất cả hồ sơ',
      defaultConnection: 'Kết nối mặc định cho mọi hồ sơ không có ghi đè riêng.',
      profileConnection: profile =>
        `Kết nối chỉ được dùng khi “${profile}” là hồ sơ đang hoạt động. Chọn Dùng cổng mặc định để xóa ghi đè của hồ sơ này.`,
      envOverrideTitle: 'Biến môi trường đang điều khiển phiên desktop này.',
      envOverrideDesc:
        'Bỏ đặt OPENAMER_DESKTOP_REMOTE_URL và OPENAMER_DESKTOP_REMOTE_TOKEN để dùng cài đặt đã lưu bên dưới.',
      modeTitle: 'Chế độ kết nối',
      localTitle: 'Cổng cục bộ',
      localDesc: 'Khởi động backend OpenAmer riêng trên localhost. Đây là mặc định và hoạt động ngoại tuyến.',
      inheritTitle: 'Dùng cổng mặc định',
      inheritDesc: 'Xóa ghi đè của hồ sơ này và dùng kết nối mặc định.',
      remoteTitle: 'Cổng từ xa',
      remoteDesc: 'Kết nối ứng dụng desktop này với backend OpenAmer từ xa.',
      remoteAuthHint:
        'Cổng được lưu trữ dùng OAuth hoặc tên người dùng và mật khẩu; cổng tự lưu trữ có thể dùng token phiên.',
      cloudTitle: 'OpenAmer Đám mây',
      cloudDesc:
        'Đăng nhập một lần vào OpenAmer Cloud và chọn từ các tác nhân trên tài khoản của bạn — không cần dán URL.',
      cloudSignInTitle: 'OpenAmer Đám mây',
      cloudSignIn: 'Đăng nhập vào OpenAmer Cloud',
      cloudSignedIn: 'Đã đăng nhập vào OpenAmer Cloud',
      cloudNeedsSignIn: 'Đăng nhập vào OpenAmer Cloud để xem các agent trên tài khoản của bạn.',
      cloudSignedInDesc: 'Bạn đã đăng nhập. Chọn một agent bên dưới; phiên sẽ tự động làm mới.',
      cloudAgentsTitle: 'Agent của bạn',
      cloudOrgPickerTitle: 'Chọn một tổ chức',
      cloudOrgSelect: 'Chọn',
      cloudOrgChange: 'Đổi tổ chức',
      cloudOrgRole: role => `Vai trò: ${role}`,
      cloudLoadingAgents: 'Đang tải agent của bạn…',
      cloudNoAgents: {
        before: 'Không tìm thấy agent nào trên tài khoản này. Hãy tạo một agent trong ',
        linkText: 'Cổng thông tin OpenAmer',
        after: ', rồi làm mới.'
      },
      cloudRefresh: 'Làm mới',
      cloudConnect: 'Kết nối',
      cloudConnecting: 'Đang kết nối…',
      cloudDiscoverFailed: 'Không thể tải agent OpenAmer Cloud của bạn',
      cloudConnectFailed: 'Không thể kết nối với agent đó',
      cloudSignInFailed: 'Đăng nhập OpenAmer Cloud thất bại',
      cloudSignedOutTitle: 'Đã đăng xuất khỏi OpenAmer Cloud',
      cloudSignedOutMessage: 'Đã xóa phiên OpenAmer Cloud.',
      cloudConnectedTitle: 'Đã kết nối',
      cloudConnectedPill: 'Đã kết nối',
      cloudConnectedTo: name => `Đã kết nối với ${name}.`,
      cloudAgentProvisioning: 'Đang khởi tạo…',
      cloudStatusLabel: status => `Trạng thái: ${status}`,
      remoteUrlTitle: 'URL từ xa',
      remoteUrlDesc: 'URL cơ sở cho phần phụ trợ bảng điều khiển từ xa. Có hỗ trợ tiền tố đường dẫn, ví dụ /openamer.',
      probing: 'Đang kiểm tra cách cổng này xác thực…',
      probeError: 'Chưa thể kết nối đến cổng này. Hãy kiểm tra URL — phương thức xác thực sẽ hiện khi cổng phản hồi.',
      signedIn: 'Đã đăng nhập',
      signIn: 'Đăng nhập',
      signOut: 'Đăng xuất',
      signInWith: provider => `Đăng nhập bằng ${provider}`,
      authTitle: 'Xác thực',
      authSignedInPassword: 'Cổng này dùng tên người dùng và mật khẩu. Bạn đã đăng nhập; phiên sẽ tự động làm mới.',
      authSignedInOauth: 'Cổng này dùng OAuth. Bạn đã đăng nhập; phiên sẽ tự động làm mới.',
      authNeedsPassword: 'Cổng này dùng tên người dùng và mật khẩu. Đăng nhập để cấp quyền cho ứng dụng máy tính này.',
      authNeedsOauth: provider =>
        `Cổng này dùng OAuth. Đăng nhập bằng ${provider} để cấp quyền cho ứng dụng máy tính này.`,
      tokenTitle: 'Mã phiên',
      tokenDesc: 'Mã phiên của bảng điều khiển dùng cho truy cập REST và WebSocket. Để trống để giữ mã đã lưu.',
      existingToken: value => `Mã hiện có ${value}`,
      savedToken: 'Đã lưu',
      pasteSessionToken: 'Dán mã phiên',
      testRemote: 'Kiểm tra từ xa',
      saveForRestart: 'Lưu cho lần khởi động lại sau',
      saveAndReconnect: 'Lưu và kết nối lại',
      diagnostics: 'Chẩn đoán',
      diagnosticsDesc: 'Hiện desktop.log trong trình quản lý tệp — hữu ích khi cổng kết nối không khởi động được.',
      openLogs: 'Mở nhật ký',
      incompleteTitle: 'Cổng từ xa chưa hoàn tất',
      incompleteSignIn: 'Nhập URL từ xa và đăng nhập trước khi chuyển sang từ xa.',
      incompleteToken: 'Nhập URL từ xa và mã phiên trước khi chuyển sang từ xa.',
      incompleteSignInTest: 'Nhập URL từ xa và đăng nhập trước khi kiểm tra.',
      incompleteTokenTest: 'Nhập URL từ xa và mã phiên trước khi kiểm tra.',
      enterUrlFirst: 'Nhập URL từ xa trước.',
      restartingTitle: 'Đang khởi động lại kết nối cổng',
      savedTitle: 'Đã lưu cài đặt cổng',
      restartingMessage: 'OpenAmer Desktop sẽ kết nối lại bằng cài đặt đã lưu — khung ứng dụng vẫn mở.',
      savedMessage: 'Đã lưu cho lần khởi động lại sau.',
      connectedTo: (baseUrl, version) => `Đã kết nối với ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Cổng từ xa truy cập được',
      signedOutTitle: 'Đã đăng xuất',
      signedOutMessage: 'Đã xóa phiên cổng từ xa.',
      failedLoad: 'Không tải được cài đặt cổng',
      signInFailed: 'Đăng nhập thất bại',
      signOutFailed: 'Đăng xuất thất bại',
      testFailed: 'Kiểm tra cổng từ xa thất bại',
      applyFailed: 'Không thể áp dụng cài đặt cổng',
      saveFailed: 'Không thể lưu cài đặt cổng',
      sshTitle: 'Kết nối qua SSH',
      sshDesc:
        'OpenAmer được khởi chạy trên máy từ xa qua SSH và tạo đường hầm tới ứng dụng này — không cần tự khởi động hay mở cổng. Yêu cầu truy cập SSH bằng khóa đang hoạt động tới máy chủ.',
      sshTrustHint: 'Khóa máy chủ được trình bày lần đầu sẽ được tin cậy và ghim; các thay đổi sau đó sẽ bị từ chối.',
      sshHostTitle: 'Máy chủ',
      sshHostDesc: 'user@host, hoặc bí danh Host từ ~/.ssh/config.',
      sshHostPick: 'Chọn máy chủ…',
      sshHostPickTitle: 'Máy chủ',
      sshHostPickDesc: 'Bí danh Host từ ~/.ssh/config, hoặc Tùy chỉnh để nhập.',
      sshHostCustom: 'Tùy chỉnh (nhập thủ công)…',
      sshUserTitle: 'Người dùng',
      sshUserDesc: 'Để trống = ~/.ssh/config hoặc người dùng hiện tại.',
      sshUserPlaceholder: 'từ ~/.ssh/config',
      sshPortTitle: 'Cổng',
      sshPortDesc: 'Để trống = 22 hoặc cổng trong ~/.ssh/config.',
      sshKeyTitle: 'Tệp định danh',
      sshKeyDesc: 'Đường dẫn khóa riêng tư. Để trống = ssh-agent hoặc ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Đường dẫn OpenAmer (tùy chọn)',
      sshOpenAmerPathDesc:
        'Đường dẫn đầy đủ tới tệp nhị phân openamer trên máy chủ từ xa. Để trống = tự động phát hiện.',
      sshOpenAmerPathPlaceholder: 'tự động phát hiện',
      sshTestConnection: 'Kiểm tra SSH',
      sshConnect: 'Kết nối',
      sshButtonsHint: 'Lưu sẽ có hiệu lực ở lần khởi chạy tiếp theo. Kết nối sẽ kết nối lại ngay.',
      sshReachable: (host, platform) => `Có thể truy cập: ${host} (${platform}) — Đã tìm thấy OpenAmer`,
      sshIncompleteHost: 'Nhập máy chủ SSH trước khi kết nối.',
      sshErrUnreachable: 'Không thể truy cập máy chủ đó qua SSH. Kiểm tra máy chủ, cổng và mạng của bạn.',
      sshErrAuth:
        'Xác thực SSH thất bại. Nạp khóa của bạn vào ssh-agent (ssh-add) hoặc đặt IdentityFile trong ~/.ssh/config — OpenAmer chạy ssh ở chế độ không tương tác.',
      sshErrHostKey:
        'Khóa máy chủ đã THAY ĐỔI kể từ lần kết nối gần nhất. Hãy xác minh điều này là dự kiến, rồi chạy ssh-keygen -R <host> và kết nối lại.',
      sshErrNotInstalled:
        'OpenAmer chưa được cài đặt trên máy chủ từ xa. Hãy cài đặt tại đó (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) hoặc đặt đường dẫn OpenAmer.',
      sshErrPlatform:
        'Nền tảng từ xa không được hỗ trợ. Chế độ SSH của OpenAmer Desktop hỗ trợ máy chủ từ xa chạy Linux, macOS và Windows.',
      sshErrTimeout: 'Kết nối SSH đã hết thời gian chờ. Máy chủ có thể không thể truy cập hoặc đang ở trạng thái ngủ.',
      sshErrUpdateRequired: 'Cập nhật OpenAmer trên máy chủ từ xa trước khi kết nối bằng Desktop SSH.',
      sshErrUnknown: 'Kết nối SSH thất bại.'
    },
    keys: {
      loading: 'Đang tải khóa API và thông tin xác thực...',
      failedLoad: 'Tải khóa API thất bại',
      empty: 'Chưa có gì được cấu hình trong mục này.'
    },
    mcp: {
      loading: 'Đang tải máy chủ MCP...',
      failedLoad: 'Tải cấu hình MCP thất bại',
      nameRequiredTitle: 'Cần nhập tên',
      nameRequiredMessage: 'Đặt khóa cấu hình cho máy chủ MCP này.',
      objectRequired: 'Cấu hình máy chủ phải là một đối tượng JSON',
      invalidJson: 'JSON MCP không hợp lệ',
      saveFailed: 'Lưu thất bại',
      removeFailed: 'Xóa thất bại',
      gatewayUnavailableTitle: 'Gateway không khả dụng',
      gatewayUnavailableMessage: 'Kết nối lại gateway trước khi tải lại MCP.',
      reloadedTitle: 'Đã tải lại công cụ MCP',
      reloadedMessage: 'Lược đồ công cụ mới áp dụng cho các lượt mới.',
      reloadFailed: 'Tải lại MCP thất bại',
      savedTitle: 'Đã lưu máy chủ MCP',
      savedMessage: name => `${name} có hiệu lực sau khi tải lại MCP.`,
      newServer: 'Máy chủ mới',
      reload: 'Tải lại MCP',
      reloading: 'Đang tải lại...',
      emptyTitle: 'Không có máy chủ MCP',
      emptyDesc: 'Thêm máy chủ stdio hoặc HTTP để cung cấp công cụ MCP.',
      disabled: 'đã tắt',
      editServer: 'Sửa máy chủ',
      name: 'Tên',
      serverJson: 'Máy chủ JSON',
      remove: 'Xóa',
      saveServer: 'Lưu máy chủ',
      test: 'Kiểm tra kết nối',
      testing: 'Đang kiểm tra...',
      testOk: count => `Đã kết nối — có ${count} công cụ ${count === 1 ? 'Công cụ' : 'Công cụ'}`,
      testFailed: 'Kết nối thất bại',
      enableServer: name => `Bật ${name}`,
      disableServer: name => `Tắt ${name}`,
      serverEnabled: name => `Đã bật ${name} — áp dụng cho phiên mới.`,
      serverDisabled: name => `Đã tắt ${name} — áp dụng cho phiên mới.`,
      toggleFailed: name => `Bật/tắt ${name} thất bại`,
      tabServers: 'Máy chủ',
      tabCatalog: 'Danh mục',
      catalogLoading: 'Đang tải danh mục MCP...',
      catalogLoadFailed: 'Tải danh mục MCP thất bại',
      catalogEmpty: 'Không có mục nào trong danh mục.',
      catalogInstalled: 'Đã cài đặt',
      catalogEnabled: 'Đã bật',
      catalogNeedsInstall: 'Cần build',
      catalogInstall: 'Cài đặt',
      catalogInstalling: 'Đang cài đặt...',
      catalogInstallStarted: name => `Đang cài đặt ${name}... sẽ áp dụng cho phiên mới khi xong.`,
      catalogInstallFailed: name => `Cài đặt ${name} thất bại`,
      catalogEnvPrompt: name => `${name} yêu cầu thông tin xác thực`,
      catalogEnvRequired: 'Điền các giá trị bắt buộc trước khi cài đặt.',
      capabilitySummary: (tools, prompts, resources) =>
        `Đã bật ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      statusConnecting: 'Đang kết nối…',
      statusNeedsAuth: 'Cần xác thực',
      statusError: 'Lỗi',
      statusOff: 'Tắt',
      allServers: 'Tất cả máy chủ',
      authenticatedTitle: 'Đã xác thực',
      authenticatedMessage: (server, count) => `${server}: ${count} công cụ`,
      waitingForBrowser: 'Đang chờ trình duyệt…',
      authenticate: 'Xác thực',
      unsavedConnect: 'Chưa lưu — lưu mcp.json để kết nối.',
      enableTool: tool => `Bật ${tool}`,
      disableTool: tool => `Tắt ${tool}`,
      noOutput: 'Chưa có đầu ra.'
    },
    model: {
      loading: 'Đang tải cấu hình mô hình...',
      appliesDesc:
        'Áp dụng cho phiên mới. Dùng bộ chọn mô hình trong ô soạn để đổi nhanh mô hình cho cuộc trò chuyện đang mở.',
      provider: 'Nhà cung cấp',
      model: 'Mô hình',
      applying: 'Đang áp dụng...',
      defaultsLabel: 'Mặc định',
      reasoning: 'Suy luận',
      reasoningOff: 'Tắt',
      defaultsFailed: 'Không lưu được mặc định mô hình',
      auxiliaryTitle: 'Mô hình phụ',
      resetAllToMain: 'Đặt tất cả về mô hình chính',
      auxiliaryDesc: 'Tác vụ phụ chạy trên mô hình chính theo mặc định. Gán mô hình riêng cho từng tác vụ để ghi đè.',
      setToMain: 'Đặt làm chính',
      change: 'Thay đổi',
      autoUseMain: 'tự động · dùng mô hình chính',
      providerDefault: '(mặc định nhà cung cấp)',
      fallbackAdd: 'Thêm dự phòng',
      fallbackEmpty: 'Không có mô hình dự phòng — mô hình mặc định được dùng trừ khi nó lỗi.',
      notInCatalog:
        'không nằm trong danh sách mô hình của nhà cung cấp này — các cuộc gọi có thể chuyển sang bản dự phòng.',
      tasks: {
        vision: {
          label: 'Thị giác',
          hint: 'Phân tích hình ảnh'
        },
        web_extract: {
          label: 'Trích xuất web',
          hint: 'Tóm tắt trang'
        },
        compression: {
          label: 'Nén',
          hint: 'Nén ngữ cảnh'
        },
        skills_hub: {
          label: 'Trung tâm kỹ năng',
          hint: 'Tìm kiếm kỹ năng'
        },
        approval: {
          label: 'Phê duyệt',
          hint: 'Tự động phê duyệt thông minh'
        },
        mcp: {
          label: 'MCP',
          hint: 'Định tuyến công cụ MCP'
        },
        title_generation: {
          label: 'Tạo tiêu đề',
          hint: 'Tiêu đề phiên'
        },
        curator: {
          label: 'Người quản lý',
          hint: 'Rà soát sử dụng kỹ năng'
        }
      },
      moaDesc:
        'Cấu hình các preset có tên xuất hiện dưới dạng mô hình trong nhà cung cấp Mixture of Agents. Bộ tổng hợp là mô hình đảm nhận - nó chạy mọi bước của vòng lặp công cụ và phần lớn chi phí chạy được tính cho nhà cung cấp của nó.',
      staleAux: (count, names, provider) =>
        `${count} tác vụ phụ${count === 1 ? '' : 's'} (${names}) vẫn chạy trên ${provider}, không phải mô hình chính của bạn.`,
      otherProviders: 'nhà cung cấp khác',
      setDefault: 'Đặt mặc định',
      addPreset: 'Thêm preset',
      addReference: 'Thêm mô hình tham chiếu',
      aggregator: 'Bộ tổng hợp'
    },
    providers: {
      connectAccount: 'Kết nối tài khoản',
      haveApiKey: 'Có khóa API thay thế?',
      intro:
        'Đăng nhập bằng gói đăng ký — không cần sao chép khóa API. OpenAmer chạy đăng nhập qua trình duyệt cho bạn, ngay tại đây trong ứng dụng.',
      connected: 'Đã kết nối',
      collapse: 'Thu gọn',
      connectAnother: 'Kết nối nhà cung cấp khác',
      otherProviders: 'Nhà cung cấp khác',
      disconnect: 'Ngắt kết nối',
      disconnectInTerminal: 'Ngắt kết nối (chạy lệnh xóa trong terminal)',
      removeConfirm: provider => `Xóa ${provider}?`,
      removeExternalGeneric: provider => `${provider} được quản lý bởi CLI riêng — hãy xóa tại đó.`,
      removeKeyManaged: provider => `${provider} được cấu hình từ khóa API. Hãy xóa trong Khóa API.`,
      removeTerminalConfirm: (provider, command) =>
        `Ngắt kết nối ${provider}? Thao tác này chạy "${command}" trong terminal để xóa thông tin xác thực.`,
      removeTerminalRunning: provider => `Đang chạy lệnh ngắt kết nối ${provider} trong terminal…`,
      removedTitle: 'Đã xóa tài khoản',
      removedMessage: provider => `Đã xóa ${provider}.`,
      failedRemove: provider => `Không thể xóa ${provider}`,
      noProviderKeys: 'Không có khóa API nhà cung cấp nào.',
      searchKeys: 'Tìm nhà cung cấp…',
      noKeysMatch: 'Không có nhà cung cấp nào khớp tìm kiếm.',
      localEndpoint: {
        title: 'Điểm cuối cục bộ / tùy chỉnh',
        description: 'Trỏ OpenAmer tới bất kỳ điểm cuối tương thích OpenAI nào (Zyphra, vLLM, llama.cpp, Ollama, v.v.).'
      },
      loading: 'Đang tải nhà cung cấp...'
    },
    sessions: {
      loading: 'Đang tải phiên lưu trữ…',
      archivedTitle: 'Phiên đã lưu trữ',
      archivedIntro:
        'Các cuộc trò chuyện đã lưu trữ bị ẩn khỏi thanh bên nhưng vẫn giữ tất cả tin nhắn. Nhấn Ctrl/⌘ và nhấp vào một cuộc trò chuyện trong thanh bên để lưu trữ.',
      emptyArchivedTitle: 'Không có gì được lưu trữ',
      emptyArchivedDesc: 'Lưu trữ cuộc trò chuyện để ẩn nó khỏi đây.',
      unarchive: 'Bỏ lưu trữ',
      deletePermanently: 'Xóa vĩnh viễn',
      messages: count => `${count} ${count === 1 ? 'Tin nhắn' : 'Tin nhắn'}`,
      restored: 'Đã khôi phục',
      deleteConfirm: title => `Xóa vĩnh viễn "${title}"? Không thể hoàn tác.`,
      autoArchiveTitle: 'Tự động lưu trữ cuộc trò chuyện cũ',
      autoArchiveDesc:
        'Tự động lưu trữ các cuộc trò chuyện bạn không mở trong một thời gian. Cuộc trò chuyện đã ghim không bao giờ bị lưu trữ, và không có gì bị xóa — các cuộc trò chuyện đã lưu trữ chỉ chuyển sang đây.',
      autoArchiveDaysLabel: 'Lưu trữ sau',
      autoArchiveDaysUnit: 'ngày không hoạt động',
      autoArchiveFailed: 'Không thể cập nhật tự động lưu trữ',
      defaultDirTitle: 'Thư mục dự án mặc định',
      defaultDirDesc:
        'Các phiên mới sẽ bắt đầu trong thư mục này trừ khi bạn chọn thư mục khác. Để trống để dùng thư mục home của bạn.',
      defaultDirUpdated: 'Đã cập nhật thư mục dự án mặc định — hãy bắt đầu cuộc trò chuyện mới (Ctrl/⌘+N) để áp dụng',
      defaultsTo: label => `Mặc định là ${label}.`,
      change: 'Thay đổi',
      choose: 'Chọn',
      clear: 'Xóa',
      notSet: 'Chưa đặt',
      failedLoad: 'Không thể tải các phiên đã lưu trữ',
      unarchiveFailed: 'Bỏ lưu trữ thất bại',
      deleteFailed: 'Xóa thất bại',
      updateDirFailed: 'Không thể cập nhật thư mục mặc định',
      clearDirFailed: 'Không thể xóa thư mục mặc định'
    },
    toolsets: {
      loadingConfig: 'Đang tải cấu hình',
      savedTitle: 'Đã lưu thông tin xác thực',
      savedMessage: key => `Đã cập nhật ${key}.`,
      removedTitle: 'Đã xóa thông tin xác thực',
      removedMessage: key => `Đã xóa ${key}.`,
      failedSave: key => `Không thể lưu ${key}`,
      failedRemove: key => `Không thể xóa ${key}`,
      failedReveal: key => `Không thể hiển thị ${key}`,
      removeConfirm: key => `Xóa ${key} khỏi .env?`,
      set: 'Đã đặt',
      notSet: 'Chưa đặt',
      selectedTitle: 'Đã chọn nhà cung cấp',
      selectedMessage: provider => `${provider} hiện đã hoạt động.`,
      failedSelect: provider => `Không chọn được ${provider}`,
      failedLoad: 'Không tải được cấu hình công cụ',
      noProviderOptions:
        'Bộ công cụ này không có tùy chọn nhà cung cấp — chỉ cần bật là dùng được với thiết lập hiện tại.',
      noProviders: 'Hiện không có nhà cung cấp nào cho bộ công cụ này.',
      ready: 'Sẵn sàng',
      needsSignIn: 'Cần đăng nhập',
      needsSetup: 'Cần thiết lập',
      openamerIncluded: 'Có trong gói đăng ký OpenAmer — đăng nhập OpenAmer Portal để kích hoạt.',
      openamerAuthNeededTitle: 'Đăng nhập OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} đã được lưu nhưng sẽ không kích hoạt cho đến khi bạn đăng nhập OpenAmer Portal.`,
      openamerAuthSignIn: 'Đăng nhập',
      openamerAuthDoneTitle: 'Đã kết nối OpenAmer Portal',
      openamerAuthDoneMessage: 'Các backend của gói đăng ký đã hoạt động.',
      openamerAuthFailed: 'Đăng nhập OpenAmer Portal chưa hoàn tất',
      noApiKeyRequired: 'Không cần khóa API.',
      postSetupHint: step => `Backend này cần cài đặt một lần (${step}). Chạy trên máy này — có thể mất vài phút.`,
      postSetupInstalledHint: 'Đã cài đặt. Chỉ chạy lại thiết lập khi có sự cố.',
      postSetupRun: 'Chạy thiết lập',
      postSetupRerun: 'Chạy lại thiết lập',
      postSetupInstalled: 'Đã cài đặt',
      postSetupRunning: 'Đang cài đặt…',
      postSetupStarting: 'Đang khởi động…',
      postSetupCompleteTitle: 'Thiết lập hoàn tất',
      postSetupCompleteMessage: step => `Đã cài đặt ${step}.`,
      postSetupErrorTitle: 'Thiết lập kết thúc với lỗi',
      postSetupErrorMessage: step => `Kiểm tra nhật ký ${step}.`,
      postSetupFailed: step => `Chạy thiết lập ${step} thất bại`,
      webSearchActive: backend => `Tìm kiếm: ${backend}`,
      webExtractActive: backend => `Trích xuất: ${backend}`,
      webCapabilityUnset: 'chưa đặt',
      webUseForSearch: 'Dùng để tìm kiếm',
      webUseForExtract: 'Dùng để trích xuất',
      webUsedForSearch: 'Phần phụ trợ tìm kiếm',
      webUsedForExtract: 'Phần phụ trợ trích xuất',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} giờ xử lý web ${capability}.`,
      failedSelectCapability: provider => `Đặt ${provider} thất bại`,
      loadingModels: 'Đang tải danh mục mô hình...',
      modelSectionTitle: 'Mô hình',
      modelCount: count => `${count} mô hình ${count === 1 ? 'Mô hình' : 'Mô hình'}`,
      modelInUse: 'Đang dùng',
      modelDefault: 'mặc định',
      modelInactiveHint: 'Chọn backend này trước để thay đổi mô hình của nó.',
      modelSelectedTitle: 'Đã chọn mô hình',
      modelSelectedMessage: model => `${model} áp dụng cho các phiên mới.`,
      failedSelectModel: model => `Không chọn được ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend thực thi',
        loading: 'Đang kiểm tra backend thực thi…',
        failedLoad: 'Không thể tải backend terminal',
        ready: 'Sẵn sàng',
        needsSetup: 'Cần thiết lập',
        unavailable: 'Không khả dụng',
        inUse: 'Đang dùng',
        selectedTitle: 'Đã chọn backend',
        selectedMessage: backend => `Lệnh terminal giờ chạy qua ${backend}. Áp dụng cho các phiên mới.`,
        failedSelect: backend => `Không chọn được ${backend}`,
        needsSetupHint: 'Bạn có thể chọn backend này ngay — lệnh sẽ thất bại cho đến khi thiết lập xong.'
      }
    },
    customEndpoints: {
      title: 'Điểm cuối tùy chỉnh',
      delete: 'Xóa điểm cuối',
      emptyTitle: 'Không có điểm cuối tùy chỉnh',
      emptyDesc: 'Thêm điểm cuối tương thích OpenAI bên dưới.',
      providerId: 'ID nhà cung cấp',
      endpointUrl: 'URL điểm cuối',
      defaultModel: 'Mô hình mặc định',
      apiKey: 'Khóa API',
      useForNewChats: 'Dùng cho cuộc trò chuyện mới',
      discover: 'Khám phá mô hình',
      newEndpoint: 'Điểm cuối mới'
    },
    computerUse: {
      checking: 'Đang kiểm tra trạng thái Sử dụng Máy tính…',
      installHint: 'Cài backend cua-driver bên dưới để điều khiển máy này.',
      screenRecording: 'Ghi màn hình',
      driverHealth: 'Tình trạng trình điều khiển',
      ready: 'Sử dụng Máy tính đã sẵn sàng. Yêu cầu tác nhân chụp một ứng dụng và nhấp xung quanh.'
    },
    uninstall: {
      dangerZone: 'Vùng nguy hiểm',
      confirm: 'Xác nhận gỡ cài đặt',
      action: 'Gỡ cài đặt OpenAmer',
      guiTitle: 'Chỉ gỡ cài đặt Chat GUI',
      guiDesc:
        'Xóa ứng dụng máy tính để bàn này. Tác nhân OpenAmer, cấu hình và cuộc trò chuyện của bạn vẫn được giữ nguyên.',
      guiConsequence: 'Chat GUI máy tính để bàn (ứng dụng này và dữ liệu của nó)',
      liteTitle: 'Gỡ cài đặt GUI + tác nhân, giữ dữ liệu của tôi',
      liteDesc:
        'Xóa ứng dụng và tác nhân OpenAmer, nhưng giữ cấu hình, cuộc trò chuyện và bí mật để cài đặt lại sau này.',
      liteConsequence: 'Chat GUI và tác nhân OpenAmer (cấu hình, cuộc trò chuyện và bí mật được giữ lại)',
      fullTitle: 'Gỡ cài đặt mọi thứ',
      fullDesc:
        'Xóa ứng dụng, tác nhân và toàn bộ dữ liệu người dùng - cấu hình, cuộc trò chuyện, tác vụ đã lên lịch, bí mật, nhật ký.',
      fullConsequence:
        'MỌI THỨ - Chat GUI, tác nhân OpenAmer và toàn bộ cấu hình, cuộc trò chuyện, bí mật và nhật ký của bạn'
    },
    billingUi: {
      threshold: 'Ngưỡng',
      thresholdAria: 'Ngưỡng tự động nạp lại',
      reloadTo: 'Nạp lại đến',
      reloadToAria: 'Số tiền nạp lại tự động',
      turnOffQuestion: 'Tắt tự động nạp lại?',
      turnOff: 'Tắt',
      disable: 'Vô hiệu hóa',
      openVerification: 'Mở trang xác minh',
      dismiss: 'Bỏ qua',
      waiting: 'Đang chờ liên kết xác minh…',
      verifyToContinue: 'Xác minh để tiếp tục',
      openPortal: 'Mở cổng',
      currentPlan: 'Gói hiện tại',
      scheduled: 'Đã lên lịch',
      downgrade: 'Hạ cấp',
      backToBilling: 'Quay lại thanh toán',
      plans: 'Gói',
      noPlans: 'Hiện không có gói nào để chuyển sang.',
      tryAgain: 'Thử lại'
    },
    memoryProvider: {
      loadFailed: error => `Không tải được cài đặt nhà cung cấp bộ nhớ: ${error}`,
      retry: 'Thử lại',
      loading: 'Đang tải cài đặt nhà cung cấp bộ nhớ...',
      settingsTitle: label => `Cài đặt ${label}`,
      pillSet: label => `Đã đặt ${label}`,
      pillUnset: label => `Chưa đặt ${label}`,
      fullConfig: 'Cấu hình đầy đủ…'
    }
  },
  skills: {
    tabSkills: 'Kỹ năng',
    tabToolsets: 'Công cụ',
    tabMcp: 'MCP',
    tabHub: 'Duyệt Hub',
    all: 'Tất cả',
    searchSkills: 'Tìm kỹ năng...',
    searchToolsets: 'Tìm công cụ...',
    refresh: 'Làm mới kỹ năng',
    refreshing: 'Đang làm mới kỹ năng',
    loading: 'Đang tải năng lực...',
    noSkillsTitle: 'Không tìm thấy kỹ năng',
    noSkillsDesc: 'Thử tìm kiếm rộng hơn hoặc danh mục khác.',
    noToolsetsTitle: 'Không tìm thấy bộ công cụ',
    noToolsetsDesc: 'Thử truy vấn tìm kiếm rộng hơn.',
    noDescription: 'Không có mô tả.',
    configured: 'Đã cấu hình',
    needsKeys: 'Cần khóa',
    visionModelHint:
      'Tính năng thị giác dùng cấu hình mô hình phụ của bạn — mô hình xử lý hình ảnh được chọn ở đó, không phải theo từng nhà cung cấp tại đây.',
    visionModelLink: 'Chọn mô hình thị giác trong Cài đặt → Mô hình',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} bộ công cụ đã bật`,
    configureToolset: label => `Cấu hình ${label}`,
    toggleToolset: label => `Bật/tắt bộ công cụ ${label}`,
    skillsLoadFailed: 'Tải kỹ năng thất bại',
    toolsetsRefreshFailed: 'Làm mới bộ công cụ thất bại',
    skillEnabled: 'Đã bật kỹ năng',
    skillDisabled: 'Đã tắt kỹ năng',
    toolsetEnabled: 'Đã bật bộ công cụ',
    toolsetDisabled: 'Đã tắt bộ công cụ',
    appliesToNewSessions: name => `${name} áp dụng cho phiên mới.`,
    failedToUpdate: name => `Cập nhật ${name} thất bại`,
    sortMostUsed: 'Dùng nhiều nhất',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Dùng nhiều nhất',
    sortLeastUsedAsc: '↑ Dùng ít nhất',
    enableAll: 'Bật tất cả',
    disableAll: 'Tắt tất cả',
    disableUnused: 'Tắt mục không dùng',
    bulkUpdated: count => `Đã cập nhật ${count} ${count === 1 ? 'Mục' : 'Mục'} cho các phiên mới.`,
    bulkNoChange: 'Không có gì để thay đổi.',
    usageCount: count => `đã dùng ${count}×`,
    provenance: {
      agent: 'Đã học',
      bundled: 'Tích hợp sẵn',
      hub: 'Trung tâm'
    },
    emptyNoneFound: noun => `Không tìm thấy ${noun}`,
    emptyNothingMatches: query => `Không có kết quả nào khớp với “${query}”.`,
    emptyNoneAvailable: noun => `Chưa có ${noun} nào.`,
    changesApplyNewSessions: 'Thay đổi áp dụng cho phiên mới.',
    skillUpdated: 'Đã cập nhật kỹ năng',
    edit: 'Chỉnh sửa',
    archive: 'Lưu trữ',
    skillArchivedTitle: 'Đã lưu trữ kỹ năng',
    skillArchivedMessage: 'Có thể khôi phục qua openamer curator restore.',
    hub: {
      searchPlaceholder: 'Tìm kiếm trong trung tâm kỹ năng',
      search: 'Tìm kiếm',
      searching: 'Đang tìm kiếm...',
      connectingHubs: 'Đang kết nối tới các trung tâm kỹ năng...',
      connectedHubs: 'Trung tâm đã kết nối:',
      featured: 'Kỹ năng nổi bật',
      landingHint:
        'Tìm kiếm trong trung tâm để duyệt các kỹ năng có thể cài đặt từ chỉ mục chính thức, GitHub và các nguồn cộng đồng.',
      noResults: 'Không tìm thấy kỹ năng phù hợp trong trung tâm.',
      resultCount: (count, ms) =>
        `${count} kết quả ${count === 1 ? 'Kết quả' : 'Kết quả'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Hết thời gian chờ: ${sources}`,
      installed: 'Đã cài đặt',
      install: 'Cài đặt',
      installing: 'Đang cài đặt...',
      uninstall: 'Gỡ cài đặt',
      uninstalling: 'Đang gỡ cài đặt...',
      updateAll: 'Đã cài bản cập nhật',
      updating: 'Đang cập nhật...',
      preview: 'Xem trước',
      scan: 'Quét',
      scanning: 'Đang quét...',
      close: 'Đóng',
      files: 'Tệp',
      noReadme: 'Kỹ năng này không có bản xem trước SKILL.md.',
      trust: {
        builtin: 'tích hợp sẵn',
        trusted: 'đáng tin cậy',
        community: 'cộng đồng'
      },
      verdictSafe: 'An toàn',
      verdictCaution: 'Thận trọng',
      verdictDangerous: 'Nguy hiểm',
      policyAllow: 'Được phép cài đặt',
      policyAsk: 'Xem xét trước khi cài đặt',
      policyBlock: 'Cài đặt bị chặn bởi chính sách',
      findings: count => `${count} phát hiện ${count === 1 ? 'Phát hiện' : 'Phát hiện'}`,
      noFindings: 'Không phát hiện vấn đề bảo mật.',
      installStarted: name => `Đang cài đặt ${name}...`,
      uninstallStarted: name => `Đang gỡ cài đặt ${name}...`,
      updateStarted: 'Đang cập nhật kỹ năng đã cài...',
      actionFailed: 'Thao tác kỹ năng thất bại',
      actionLog: 'Nhật ký thao tác',
      loadFailed: 'Tải trung tâm kỹ năng thất bại',
      previewFailed: 'Xem trước kỹ năng thất bại',
      scanFailed: 'Quét bảo mật thất bại',
      searchFailed: 'Tìm kiếm trên trung tâm thất bại'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Tìm kiếm plugin...',
    pluginsCount: n => `${n} tiện ích`,
    pluginsEmptyTitle: 'Không tìm thấy plugin nào',
    pluginsEmptyDesc:
      'Hãy cài đặt một plugin từ kho lưu trữ Git ở trên — plugin của agent sẽ ở trạng thái chờ cho đến khi được kích hoạt.',
    pluginsNoMatch: 'Không có plugin nào khớp với tìm kiếm này',
    pluginsLoadFailed: 'Không thể tải các plugin',
    pluginsInstall: 'Cài đặt',
    pluginsInstallOk: name => `Plugin "${name}" đã được cài đặt`,
    pluginsInstallFailed: 'Cài đặt thất bại',
    pluginsInstallPlaceholder: 'chủ sở hữu/kho lưu trữ hoặc https://github.com/chủ sở hữu/kho lưu trữ',
    pluginsRescan: 'Quét lại',
    pluginsRescanFailed: 'Quét lại thất bại',
    pluginsStatusDisabled: 'đã tắt',
    pluginsStatusEnabled: 'đã bật',
    pluginsSearchFailed: 'Tìm kiếm GitHub thất bại',
    pluginsDiscoverAction: query => `Tìm kiếm "${query}" trên GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} kho lưu trữ gắn thẻ openamer-plugin cho "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Không tìm thấy gì trên GitHub cho "${query}" — tìm kiếm chỉ hiển thị các kho lưu trữ có chủ đề openamer-plugin, và tìm kiếm GitHub không xác thực bị giới hạn tốc độ. Thay vào đó, hãy cài đặt chính xác chủ sở hữu/kho lưu trữ ở trên.`,
    pluginsStatusInactive: 'không hoạt động',
    pluginsToggleFailed: 'Không thể thay đổi trạng thái plugin'
  },
  starmap: {
    title: 'Đồ thị bộ nhớ',
    subtitle: (nodes, clusters) => `${nodes} kỹ năng trong ${clusters} danh mục`,
    close: 'Đóng đồ thị bộ nhớ',
    refresh: 'Làm mới',
    memory: 'Bộ nhớ',
    filterAll: 'Tất cả',
    filterUsed: 'Đã dùng',
    filterLearned: 'Đã học',
    viewGraph: 'Đồ thị',
    loadFailed: 'Không thể tải đồ thị bộ nhớ',
    loading: 'Đang tải…',
    emptyTitle: 'Chưa học được gì',
    emptyDesc: 'Khi OpenAmer xây dựng kỹ năng và ký ức cho công việc của bạn, chúng sẽ xuất hiện ở đây.',
    share: 'Chia sẻ bản đồ',
    shareHint:
      'Sao chép mã để chia sẻ bản đồ này, hoặc dán mã để tải. Mã chỉ gồm bố cục, không gồm nội dung ký ức hay kỹ năng của bạn.',
    shareTitle: 'Nhập / xuất bản đồ',
    sharePlaceholder: 'Dán mã bản đồ…',
    copy: 'Sao chép mã bản đồ',
    copied: 'Đã sao chép!',
    importMap: 'Nhập bản đồ',
    importBtn: 'Tải',
    importEmpty: 'Dán mã bản đồ để tải.',
    importSuccess: nodes => `Đã tải bản đồ với ${nodes} ${nodes === 1 ? 'Nút' : 'Nút'}.`,
    importedBadge: 'bản đồ đã nhập',
    resetToMine: 'Quay lại bản đồ'
  },
  agents: {
    close: 'Đóng agent',
    title: 'Tạo cây',
    subtitle: 'Hoạt động trực tiếp của subagent trong lượt hiện tại.',
    emptyTitle: 'Không có subagent trực tiếp',
    emptyDesc: 'Khi một lượt ủy quyền công việc, các agent con sẽ truyền tiến độ tại đây.',
    running: 'Đang chạy',
    failed: 'Thất bại',
    done: 'Hoàn tất',
    streaming: 'Phát trực tuyến',
    files: 'Tệp',
    moreFiles: count => `+${count} tệp khác`,
    delegation: index => `Ủy quyền ${index}`,
    workers: count => `${count} nhân sự`,
    workersActive: count => `${count} đang hoạt động`,
    agentsCount: count => `${count} ${count === 1 ? 'Tác nhân' : 'Tác nhân'}`,
    activeCount: count => `${count} đang hoạt động`,
    failedCount: count => `${count} thất bại`,
    toolsCount: count => `${count} công cụ`,
    filesCount: count => `${count} tệp`,
    updatedAgo: age => `cập nhật ${age}`,
    ageNow: 'bây giờ',
    ageSeconds: seconds => `${seconds} giây trước`,
    ageMinutes: minutes => `${minutes} phút trước`,
    ageHours: hours => `${hours} giờ trước`,
    ageDays: days => `${days} ngày trước`,
    durationSeconds: seconds => `${seconds} giây`,
    durationMinutes: (minutes, seconds) => `${minutes} phút ${seconds} giây`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Đóng trung tâm lệnh',
    paletteTitle: 'Bảng lệnh',
    back: 'Quay lại',
    searchPlaceholder: 'Tìm phiên, chế độ xem và thao tác',
    goTo: 'Đi tới',
    goToSession: 'Đi tới phiên',
    branches: 'Nhánh',
    commands: 'Lệnh',
    startInBranch: branch => `Cuộc trò chuyện mới trong ${branch}`,
    commandCenter: 'Trung tâm lệnh',
    appearance: 'Giao diện',
    settings: 'Cài đặt',
    changeTheme: 'Đổi chủ đề',
    changeColorMode: 'Đổi chế độ màu…',
    pets: {
      title: 'Thú cưng',
      placeholder: 'Tìm thú cưng…',
      loading: 'Đang tải thư viện petdex…',
      error: 'Không thể kết nối tới thư viện petdex.',
      staleBackend: 'Khởi động lại OpenAmer để dùng thú cưng — phần phụ trợ chưa hỗ trợ tính năng này.',
      empty: 'Không có thú cưng phù hợp.',
      turnOff: 'Tắt',
      turnOn: 'Bật',
      installed: 'Đã cài đặt',
      generatedTag: 'Đã tạo',
      adoptFailed: 'Không thể nhận nuôi thú cưng đó.',
      toggleFailed: 'Không thể bật/tắt thú cưng.',
      noneAvailable: 'Không có thú cưng nào — chọn một bên dưới để cài đặt.'
    },
    generatePet: {
      title: 'Tạo thú cưng',
      placeholder: 'Mô tả thú cưng để tạo…',
      promptHint: 'Nhập mô tả, rồi nhấn Enter để phác bốn mẫu.',
      readyHint: 'Nhấn Enter để phác bốn mẫu từ mô tả của bạn.',
      generate: 'Tạo',
      generating: 'Đang tạo…',
      retry: 'Thử lại',
      hatch: 'Nở',
      spawning: 'Đang sinh…',
      hatching: 'Thú cưng của bạn đang nở…',
      hatchingSub: 'Đang thổi hồn vào nó…',
      hatched: 'Đã nở!',
      hatchRow: (_state, done, total) => `Đang phác khung ${done} trên ${total}…`,
      hatchComposing: 'Đang ghép lại…',
      hatchSaving: 'Sắp xong…',
      namePlaceholder: 'Đặt tên thú cưng',
      staleBackend: 'Cập nhật OpenAmer để tạo thú cưng.',
      backgroundHint: 'Bạn có thể đóng mục này — OpenAmer sẽ thông báo khi hoàn tất.',
      slowProviderHint: 'Việc này có thể mất vài phút',
      remix: 'Phối lại',
      remixConfirmTitle: 'Tạo biến thể cho phong cách này?',
      remixConfirmBody: 'Thao tác này tạo một bộ bản nháp mới dựa trên bản này làm điểm khởi đầu. Có thể mất vài phút.',
      genericError: 'Tạo thất bại — hãy thử lại hoặc chọn một gợi ý.',
      referenceImageTooLarge: 'Ảnh tham chiếu quá lớn. Hãy dùng ảnh dưới 16 MB.',
      referenceImageInvalid: 'Không đọc được ảnh tham chiếu đó. Hãy thử PNG, JPG, WebP hoặc GIF.',
      adopt: 'Áp dụng',
      startOver: 'Bắt đầu lại'
    },
    installTheme: {
      title: 'Cài đặt chủ đề…',
      pageTitle: 'Cài đặt chủ đề',
      placeholder: 'Tìm kiếm trên VS Code Marketplace...',
      loading: 'Đang tìm kiếm trên Marketplace...',
      error: 'Không thể kết nối tới Marketplace.',
      empty: 'Không có chủ đề phù hợp.',
      install: 'Cài đặt',
      installing: 'Đang cài đặt...',
      installed: 'Đã cài đặt',
      installs: count => `${count} lượt cài đặt`
    },
    settingsFields: 'Trường cài đặt',
    mcpServers: 'Máy chủ MCP',
    archivedChats: 'Trò chuyện đã lưu trữ',
    sections: {
      maintenance: 'Bảo trì',
      sessions: 'Phiên',
      system: 'Hệ thống',
      usage: 'Mức sử dụng'
    },
    sectionDescriptions: {
      maintenance: 'Chẩn đoán, sao lưu, quản lý và dữ liệu bộ nhớ',
      sessions: 'Tìm kiếm và quản lý phiên',
      system: 'Trạng thái, nhật ký và thao tác hệ thống',
      usage: 'Hoạt động token, chi phí và kỹ năng theo thời gian'
    },
    nav: {
      newChat: {
        title: 'Phiên mới',
        detail: 'Bắt đầu phiên mới'
      },
      settings: {
        title: 'Cài đặt',
        detail: 'Cấu hình OpenAmer desktop'
      },
      skills: {
        title: 'Khả năng',
        detail: 'Kỹ năng, công cụ và máy chủ MCP'
      },
      messaging: {
        title: 'Nhắn tin',
        detail: 'Thiết lập Telegram, Slack, Discord và hơn thế'
      },
      artifacts: {
        title: 'Sản phẩm tạo ra',
        detail: 'Duyệt các đầu ra đã tạo'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Bảng phiên',
        detail: 'Tìm kiếm, ghim và quản lý phiên'
      },
      system: {
        title: 'Bảng hệ thống',
        detail: 'Trạng thái cổng, nhật ký, khởi động lại/cập nhật'
      },
      usage: {
        title: 'Bảng sử dụng',
        detail: 'Mã thông báo, chi phí và hoạt động kỹ năng'
      }
    },
    providerNavigate: 'Điều hướng',
    providerSessions: 'Phiên',
    refresh: 'Làm mới',
    refreshing: 'Đang làm mới...',
    noResults: 'Không tìm thấy kết quả phù hợp.',
    pinSession: 'Ghim phiên',
    unpinSession: 'Bỏ ghim phiên',
    exportSession: 'Xuất phiên',
    deleteSession: 'Xóa phiên',
    noSessions: 'Chưa có phiên nào.',
    gatewayRunning: 'Cổng tin nhắn đang chạy',
    gatewayStopped: 'Cổng tin nhắn đã dừng',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Phiên đang hoạt động ${count}`,
    restartGateway: 'Khởi động lại cổng kết nối',
    gatewayRestartFailed: 'Khởi động lại cổng kết nối thất bại.',
    updateOpenAmer: 'Cập nhật OpenAmer',
    actionRunning: 'đang chạy',
    actionDone: 'xong',
    actionFailed: 'thất bại',
    actionStartedWaiting: 'Đã bắt đầu thao tác, đang chờ trạng thái...',
    loadingStatus: 'Đang tải trạng thái...',
    recentLogs: 'Nhật ký gần đây',
    noLogs: 'Chưa tải nhật ký nào.',
    days: count => `${count} ngày`,
    statSessions: 'Phiên',
    statApiCalls: 'Lệnh gọi API',
    statTokens: 'Token vào/ra',
    statCost: 'Chi phí ước tính',
    actualCost: cost => `thực tế ${cost}`,
    loadingUsage: 'Đang tải mức sử dụng...',
    noUsage: period => `Không có mức sử dụng trong ${period} ngày qua.`,
    retry: 'Thử lại',
    dailyTokens: 'Token hàng ngày',
    input: 'đầu vào',
    output: 'đầu ra',
    noDailyActivity: 'Không có hoạt động trong ngày.',
    topModels: 'Mô hình hàng đầu',
    noModelUsage: 'Chưa có sử dụng mô hình.',
    topSkills: 'Kỹ năng hàng đầu',
    noSkillActivity: 'Chưa có hoạt động kỹ năng.',
    actions: count => `${count} hành động`,
    logFile: 'Tệp nhật ký',
    logLevel: 'Mức',
    logSearchPlaceholder: 'Lọc dòng nhật ký...',
    maintenance: {
      runOps: 'Chẩn đoán',
      doctor: 'Chạy kiểm tra',
      doctorDesc: 'Kiểm tra tình trạng cài đặt, cấu hình và nhà cung cấp',
      securityAudit: 'Kiểm tra bảo mật',
      securityAuditDesc: 'Quét cấu hình và kỹ năng để tìm cài đặt rủi ro',
      backup: 'Tạo bản sao lưu',
      backupDesc: 'Nén cấu hình, ký ức, kỹ năng và phiên',
      debugShare: 'Chia sẻ gỡ lỗi',
      debugShareDesc: 'Tải lên báo cáo đã ẩn thông tin + nhật ký, nhận liên kết chia sẻ (tự xóa sau 6 giờ)',
      debugShareRunning: 'Đang tải báo cáo gỡ lỗi...',
      debugShareLinks: 'Chia sẻ liên kết',
      debugShareFailed: 'Gỡ lỗi chia sẻ thất bại',
      copyLink: 'Sao chép liên kết',
      linkCopied: 'Đã sao chép liên kết',
      curator: 'Trình quản lý kỹ năng',
      curatorDesc: 'Đánh giá chạy nền để lưu trữ các kỹ năng cũ do tác nhân tạo',
      curatorPaused: 'Tạm dừng',
      curatorActive: 'Đang hoạt động',
      curatorDisabled: 'Đã tắt',
      curatorLastRun: when => `Lần chạy gần nhất ${when}`,
      curatorNeverRan: 'Chưa từng chạy',
      pause: 'Tạm dừng',
      resume: 'Tiếp tục',
      runNow: 'Chạy ngay',
      memoryData: 'Dữ liệu bộ nhớ',
      memoryDataDesc: 'Các tệp bộ nhớ tích hợp được chèn vào mọi phiên',
      memoryProvider: name => `Nhà cung cấp đang hoạt động: ${name}`,
      builtinMemory: 'tích hợp',
      memoryFile: 'Bộ nhớ tác nhân (MEMORY.md)',
      userFile: 'Hồ sơ người dùng (USER.md)',
      bytes: size => size,
      empty: 'trống',
      resetMemory: 'Đặt lại bộ nhớ',
      resetUser: 'Đặt lại hồ sơ',
      resetAll: 'Đặt lại cả hai',
      resetConfirm: target => `Xóa ${target}? Không thể hoàn tác.`,
      resetDone: files => `Đã xóa ${files}.`,
      resetFailed: 'Đặt lại bộ nhớ thất bại',
      actionStarted: name => `${name} đã khởi động — đang theo dõi nhật ký...`,
      actionFailed: name => `${name} khởi động thất bại`,
      running: 'Đang chạy...',
      viewLog: 'Nhật ký hành động'
    }
  },
  messaging: {
    search: 'Tìm kiếm nhắn tin...',
    loading: 'Đang tải nền tảng nhắn tin...',
    loadFailed: 'Tải nền tảng nhắn tin thất bại',
    states: {
      connected: 'Đã kết nối',
      connecting: 'Đang kết nối',
      disabled: 'Đã tắt',
      fatal: 'Lỗi',
      gateway_stopped: 'Cổng nhắn tin đã dừng',
      not_configured: 'Cần thiết lập',
      pending_restart: 'Cần khởi động lại',
      retrying: 'Đang thử lại',
      startup_failed: 'Khởi động thất bại'
    },
    unknown: 'Không xác định',
    hintPendingRestart: 'Khởi động lại gateway từ thanh trạng thái để áp dụng thay đổi này.',
    hintGatewayStopped: 'Khởi động gateway từ thanh trạng thái để kết nối.',
    credentialsSet: 'Đã đặt thông tin xác thực',
    needsSetup: 'Cần thiết lập',
    gatewayStopped: 'Gateway nhắn tin đã dừng',
    getCredentials: 'Lấy thông tin xác thực',
    openSetupGuide: 'Mở hướng dẫn thiết lập',
    required: 'Bắt buộc',
    recommended: 'Khuyến nghị',
    advanced: count => `Nâng cao (${count})`,
    noTokenNeeded: 'Nền tảng này không cần token ở đây. Dùng hướng dẫn thiết lập ở trên, rồi bật ở dưới.',
    enabled: 'Đã bật',
    disabled: 'Đã tắt',
    unsavedChanges: 'Thay đổi chưa lưu',
    saving: 'Đang lưu...',
    saveChanges: 'Lưu thay đổi',
    saved: 'Đã lưu',
    replaceValue: 'Thay thế giá trị hiện tại',
    openDocs: 'Mở tài liệu',
    clearField: key => `Xóa ${key}`,
    enableAria: name => `Bật ${name}`,
    disableAria: name => `Tắt ${name}`,
    platformEnabled: name => `${name} đã bật`,
    platformDisabled: name => `${name} đã tắt`,
    restartToApply: 'Thay đổi này có hiệu lực sau khi khởi động lại cổng kết nối.',
    setupSaved: name => `Đã lưu thiết lập ${name}`,
    restartToReconnect: 'Thông tin đăng nhập mới có hiệu lực sau khi khởi động lại cổng kết nối.',
    keyCleared: key => `Đã xóa ${key}`,
    setupUpdated: name => `Đã cập nhật thiết lập ${name}.`,
    failedUpdate: name => `Không thể cập nhật ${name}`,
    failedSave: name => `Không thể lưu ${name}`,
    failedClear: key => `Không thể xóa ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Mã thông báo rô-bốt',
        help: 'Tạo bot với @BotFather, sau đó dán mã nhận được.',
        placeholder: 'Dán mã bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID người dùng Telegram được phép',
        help: 'Khuyến nghị. Các ID số cách nhau bằng dấu phẩy từ @userinfobot. Nếu không có, bất kỳ ai cũng có thể nhắn tin riêng cho bot của bạn.'
      },
      TELEGRAM_PROXY: {
        label: 'URL máy chủ trung gian',
        help: 'Chỉ cần trên mạng bị chặn Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Mã thông báo rô-bốt',
        help: 'Tạo ứng dụng trong Discord Developer Portal, thêm bot, rồi dán token của bot.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID người dùng Discord được phép',
        help: 'Khuyến nghị. Các ID người dùng Discord cách nhau bằng dấu phẩy.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kiểu trả lời',
        help: 'first, all hoặc off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Cho phép mọi người dùng Discord',
        help: 'Chỉ dùng khi phát triển. Khi bật, bất kỳ ai cũng có thể nhắn tin riêng cho bot mà không cần danh sách cho phép.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID kênh chính',
        help: 'Kênh bot gửi tin nhắn chủ động (kết quả cron, nhắc nhở).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Tên kênh chính',
        help: 'Tên hiển thị của kênh chính trong log và đầu ra trạng thái.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Cho phép mọi người dùng iMessage',
        help: 'Khi bật, bỏ qua danh sách cho phép của BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Cho phép mọi người dùng Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kênh chính'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Cho phép mọi người dùng QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kênh chính QQ',
        help: 'Kênh hoặc nhóm mặc định để gửi cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Tên kênh chính QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Mã thông báo rô-bốt Slack',
        help: 'Dùng token bot từ OAuth & Permissions sau khi cài ứng dụng Slack.',
        placeholder: 'Dán token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ứng dụng Slack',
        help: 'Dùng token cấp ứng dụng cần cho Socket Mode.',
        placeholder: 'Dán token ứng dụng Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID người dùng Slack được phép',
        help: 'Khuyến nghị. ID người dùng Slack cách nhau bằng dấu phẩy.'
      },
      MATTERMOST_URL: {
        label: 'URL máy chủ',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Mã thông báo rô-bốt'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID người dùng được phép',
        help: 'Khuyến nghị. ID người dùng Mattermost cách nhau bằng dấu phẩy.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token truy cập'
      },
      MATRIX_USER_ID: {
        label: 'ID người dùng bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID người dùng Matrix được phép',
        help: 'Khuyến nghị. ID người dùng phân tách bằng dấu phẩy theo định dạng @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL cầu nối Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL của cầu nối REST signal-cli đang chạy.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Số điện thoại',
        help: 'Số đã đăng ký với cầu nối signal-cli của bạn.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Người dùng Signal được phép',
        help: 'Khuyến nghị. Định danh Signal phân tách bằng dấu phẩy.'
      },
      WHATSAPP_ENABLED: {
        label: 'Bật cầu nối WhatsApp',
        help: 'Được đặt tự động bởi công tắc bên dưới. Để nguyên trừ khi bạn biết mình cần.'
      },
      WHATSAPP_MODE: {
        label: 'Chế độ cầu nối'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Người dùng WhatsApp được phép',
        help: 'Khuyến nghị. Số điện thoại hoặc ID WhatsApp phân tách bằng dấu phẩy.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Tìm kiếm webhook...',
    loading: 'Đang tải webhook...',
    loadFailed: 'Tải webhook thất bại',
    subscriptions: (count: number) => `Đăng ký (${count})`,
    hint: 'Thay đổi đăng ký sẽ tải lại nóng khi bộ nhận đang chạy. Đăng ký bị tắt sẽ từ chối sự kiện đến.',
    empty: 'Chưa có đăng ký webhook nào.',
    disabledTitle: 'Bộ nhận webhook đã tắt',
    disabledBody:
      'Webhook là một nền tảng cổng riêng. Bật tại đây để nhận sự kiện HTTP đến; kênh trò chuyện chỉ cần khi đăng ký gửi đến Telegram, Discord, Slack hoặc kênh khác.',
    enable: 'Bật webhook',
    enabling: 'Đang bật...',
    enabled: (name: string) => `Đã bật: "${name}"`,
    disabled: (name: string) => `Đã tắt: "${name}"`,
    enableRow: 'Bật',
    disableRow: 'Tắt',
    delete: 'Xóa',
    deleting: 'Đang xóa...',
    deleted: 'Đã xóa webhook',
    deleteTitle: 'Xóa webhook',
    deleteDescPrefix: 'Thao tác này sẽ xóa vĩnh viễn ',
    deleteDescSuffix: '. Không thể hoàn tác.',
    deleteFailed: (name: string) => `Không xóa được "${name}"`,
    toggleFailed: (name: string) => `Không cập nhật được "${name}"`,
    newSubscription: 'Đăng ký mới',
    restarting: 'Cổng đang khởi động lại...',
    restartNeeded: 'Webhook đã được bật, nhưng cổng vẫn cần khởi động lại trước khi bộ nhận có thể hoạt động.',
    restartGateway: 'Khởi động lại cổng kết nối',
    restartingGateway: 'Đang khởi động lại...',
    restartFailed: (detail: string) => `Khởi động lại cổng kết nối thất bại${detail}`,
    enabledRestarting: 'Đã bật webhook; đang khởi động lại cổng kết nối...',
    all: '(tất cả)',
    deliverOnly: 'chỉ gửi',
    createdTitle: 'Đã tạo đăng ký',
    createdSecretHint: 'Sao chép mã bí mật ngay — mã chỉ hiển thị một lần.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Mã bí mật (hiển thị một lần)',
    done: 'Xong',
    fieldName: 'Tên',
    fieldNamePlaceholder: 'vd: github-push',
    fieldDescription: 'Mô tả',
    fieldDescriptionPlaceholder: 'Chức năng của webhook này (tùy chọn)',
    fieldEvents: 'Sự kiện',
    fieldEventsPlaceholder: 'phân tách bằng dấu phẩy, để trống để chọn tất cả',
    fieldSkills: 'Kỹ năng',
    fieldSkillsPlaceholder: 'tên kỹ năng phân tách bằng dấu phẩy (tùy chọn)',
    fieldDeliver: 'Gửi đến',
    fieldDeliverOnly: 'Chỉ gửi payload',
    fieldPrompt: 'Lời nhắc',
    fieldPromptPlaceholder: 'Hướng dẫn cho tác nhân khi webhook này kích hoạt (tùy chọn)',
    nameRequired: 'Tên bắt buộc',
    create: 'Tạo',
    creating: 'Đang tạo...',
    created: 'Đã tạo',
    createFailed: (detail: string) => `Tạo thất bại: ${detail}`,
    copy: 'Sao chép',
    deliverOptions: {
      log: 'Nhật ký',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Thư điện tử',
      github_comment: 'Bình luận GitHub'
    }
  },
  profiles: {
    close: 'Đóng hồ sơ',
    nameHint: 'Chữ cái thường, chữ số, dấu gạch nối và dấu gạch dưới. Phải bắt đầu bằng chữ cái hoặc chữ số.',
    title: 'Hồ sơ',
    count: count => `${count} ${count === 1 ? 'Hồ sơ' : 'Hồ sơ'}`,
    search: 'Tìm hồ sơ...',
    loading: 'Đang tải hồ sơ...',
    newProfile: 'Hồ sơ mới',
    allProfiles: 'Tất cả hồ sơ',
    showAllProfiles: 'Hiện tất cả hồ sơ',
    switchToProfile: name => `Chuyển sang ${name}`,
    manageProfiles: 'Quản lý hồ sơ…',
    actionsFor: name => `Thao tác cho ${name}`,
    color: 'Màu…',
    colorFor: name => `Màu cho ${name}`,
    setColor: color => `Đặt màu ${color}`,
    autoColor: 'Tự động',
    noProfiles: 'Chưa có hồ sơ nào.',
    selectPrompt: 'Chọn một hồ sơ để xem chi tiết.',
    refresh: 'Làm mới hồ sơ',
    refreshing: 'Đang làm mới hồ sơ',
    default: 'mặc định',
    skills: count => `${count} ${count === 1 ? 'Kỹ năng' : 'Kỹ năng'}`,
    env: 'môi trường',
    defaultBadge: 'Mặc định',
    rename: 'Đổi tên',
    renameMenu: 'Đổi tên…',
    editSoul: 'Sửa SOUL.md…',
    copySetup: 'Sao chép thiết lập',
    copying: 'Đang sao chép...',
    modelLabel: 'Mô hình',
    skillsLabel: 'Kỹ năng',
    notSet: 'Chưa đặt',
    soulDesc: 'Lời nhắc hệ thống và hướng dẫn nhân cách được tích hợp sẵn trong hồ sơ này.',
    soulOptional: 'không bắt buộc',
    soulPlaceholder: mode => `Lời nhắc hệ thống / nhân cách cho hồ sơ này.
Để trống để giữ mặc định ${mode}.`,
    soulPlaceholderCloned: 'đã nhân bản',
    soulPlaceholderEmpty: 'trống',
    unsavedChanges: 'Thay đổi chưa lưu',
    loadingSoul: 'Đang tải SOUL.md...',
    emptySoul: 'SOUL.md trống — bắt đầu viết nhân cách...',
    saving: 'Đang lưu...',
    saveSoul: 'Lưu SOUL.md',
    deleteTitle: 'Xóa hồ sơ?',
    deleteDescPrefix: 'Thao tác này sẽ xóa ',
    deleteDescMid: ' và gỡ bỏ ',
    deleteDescSuffix: ' thư mục. Không thể hoàn tác.',
    deleting: 'Đang xóa...',
    createDesc: 'Các hồ sơ là môi trường OpenAmer độc lập: cấu hình, kỹ năng và SOUL.md riêng.',
    nameLabel: 'Tên',
    cloneFrom: 'Sao chép từ',
    cloneFromNone: 'Không có (trống)',
    cloneFromDesc: 'Sao chép cấu hình, kỹ năng và SOUL.md từ hồ sơ nguồn đã chọn.',
    cloneFromDefault: 'Sao chép từ mặc định',
    cloneFromDefaultDesc: 'Sao chép cấu hình, kỹ năng và SOUL.md từ hồ sơ mặc định của bạn.',
    invalidName: hint => `Tên không hợp lệ. ${hint}`,
    nameRequired: 'Cần nhập tên.',
    creating: 'Đang tạo...',
    createAction: 'Tạo hồ sơ',
    renameTitle: 'Đổi tên hồ sơ',
    renameDescPrefix: 'Đổi tên sẽ cập nhật thư mục hồ sơ và các tập lệnh wrapper trong ',
    renameDescSuffix: '.',
    newNameLabel: 'Tên mới',
    renaming: 'Đang đổi tên...',
    created: 'Đã tạo hồ sơ',
    renamed: 'Đã đổi tên hồ sơ',
    deleted: 'Đã xóa hồ sơ',
    setupCopied: 'Đã sao chép lệnh thiết lập',
    soulSaved: 'Đã lưu SOUL.md',
    failedLoad: 'Không tải được hồ sơ',
    failedDelete: 'Không xóa được hồ sơ',
    failedCopy: 'Không sao chép được lệnh thiết lập',
    failedLoadSoul: 'Không tải được SOUL.md',
    failedSaveSoul: 'Không lưu được SOUL.md',
    failedCreate: 'Không tạo được hồ sơ',
    failedRename: 'Không đổi tên được hồ sơ'
  },
  cron: {
    close: 'Đóng cron',
    title: 'Tác vụ đã lên lịch',
    count: count => `${count} ${count === 1 ? 'Công việc' : 'Công việc'}`,
    search: 'Tìm tác vụ cron...',
    loading: 'Đang tải tác vụ cron...',
    states: {
      enabled: 'đã bật',
      scheduled: 'đã lên lịch',
      running: 'đang chạy',
      paused: 'đã tạm dừng',
      disabled: 'đã tắt',
      error: 'lỗi',
      completed: 'Hoàn tất'
    },
    deliveryLabels: {
      local: 'Máy tính này',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Thư điện tử'
    },
    scheduleLabels: {
      daily: 'Hàng ngày',
      weekdays: 'Ngày thường',
      weekly: 'Hàng tuần',
      monthly: 'Hàng tháng',
      hourly: 'Hàng giờ',
      'every-15-minutes': 'Mỗi 15 phút',
      custom: 'Tùy chỉnh'
    },
    scheduleHints: {
      daily: 'Mỗi ngày lúc 9:00 sáng',
      weekdays: 'Thứ Hai đến Thứ Sáu lúc 9:00 sáng',
      weekly: 'Mỗi Thứ Hai lúc 9:00 sáng',
      monthly: 'Ngày đầu tiên mỗi tháng lúc 9:00 sáng',
      hourly: 'Vào đầu mỗi giờ',
      'every-15-minutes': 'Mỗi 15 phút',
      custom: 'Cú pháp cron hoặc ngôn ngữ tự nhiên'
    },
    days: {
      '0': 'Chủ nhật',
      '1': 'Thứ hai',
      '2': 'Thứ Ba',
      '3': 'Thứ Tư',
      '4': 'Thứ Năm',
      '5': 'Thứ Sáu',
      '6': 'Thứ Bảy',
      '7': 'Chủ Nhật'
    },
    dayFallback: value => `ngày ${value}`,
    everyDayAt: time => `Mỗi ngày lúc ${time}`,
    weekdaysAt: time => `Ngày thường lúc ${time}`,
    everyDayOfWeekAt: (day, time) => `Mỗi ${day} lúc ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Hàng tháng vào ngày ${dayOfMonth} lúc ${time}`,
    topOfHour: 'Vào đầu mỗi giờ',
    everyHourAt: minute => `Mỗi giờ lúc :${minute}`,
    newCron: 'Cron mới',
    emptyDescNew:
      'Lên lịch một câu lệnh để chạy theo biểu thức cron. OpenAmer sẽ chạy và gửi kết quả đến đích bạn chọn.',
    emptyDescSearch: 'Hãy thử truy vấn tìm kiếm rộng hơn.',
    emptyTitleNew: 'Chưa có tác vụ đã lên lịch',
    emptyTitleSearch: 'Không có kết quả phù hợp',
    last: 'Lần trước:',
    next: 'Tiếp theo:',
    noRuns: 'Chưa có lần chạy',
    manage: 'Quản lý',
    showRuns: 'Hiện lần chạy',
    hideRuns: 'Ẩn lần chạy',
    runHistory: 'Lịch sử chạy',
    actionsFor: title => `Thao tác cho ${title}`,
    actionsTitle: 'Thao tác tác vụ cron',
    resume: 'Tiếp tục cron',
    pause: 'Tạm dừng cron',
    resumeTitle: 'Tiếp tục',
    pauseTitle: 'Tạm dừng',
    triggerNow: 'Kích hoạt ngay',
    edit: 'Sửa cron',
    deleteTitle: 'Xóa tác vụ cron?',
    deleteDescPrefix: 'Thao tác này sẽ xóa ',
    deleteDescSuffix: ' vĩnh viễn. Tác vụ sẽ ngừng kích hoạt ngay lập tức.',
    deleting: 'Đang xóa...',
    resumed: 'Đã tiếp tục cron',
    paused: 'Đã tạm dừng cron',
    triggered: 'Đã kích hoạt cron',
    deleted: 'Đã xóa cron',
    created: 'Đã tạo cron',
    updated: 'Đã cập nhật cron',
    failedLoad: 'Không tải được tác vụ cron',
    failedUpdate: 'Không cập nhật được tác vụ cron',
    failedTrigger: 'Không kích hoạt được tác vụ cron',
    failedDelete: 'Không xóa được tác vụ cron',
    failedSave: 'Không lưu được tác vụ cron',
    editTitle: 'Sửa tác vụ cron',
    createTitle: 'Tác vụ cron mới',
    editDesc: 'Cập nhật lịch, lời nhắc hoặc đích gửi. Thay đổi áp dụng từ lần chạy tiếp theo.',
    createDesc: 'Lên lịch chạy tự động cho một lời nhắc. Dùng cú pháp cron hoặc cụm từ tự nhiên như "mỗi 15 phút".',
    nameLabel: 'Tên',
    namePlaceholder: 'Bản tin sáng',
    promptLabel: 'Lời nhắc',
    promptPlaceholder: 'Tóm tắt các luồng Slack chưa đọc của tôi và gửi email 5 nội dung hàng đầu...',
    frequencyLabel: 'Tần suất',
    deliverLabel: 'Gửi đến',
    deliverNeedsHomeChannel: 'đặt kênh chính trước',
    modelLabel: 'Mô hình',
    modelDefault: 'Mặc định (mô hình toàn cục)',
    customScheduleLabel: 'Lịch tùy chỉnh',
    customPlaceholder: ' 9 * * * hoặc ngày thường lúc 9 giờ sáng',
    customHint: 'Biểu thức cron, hoặc các cụm như "mỗi giờ" hoặc "ngày thường lúc 9 giờ sáng".',
    optional: 'Không bắt buộc',
    promptRequired: 'Cần có lời nhắc.',
    promptScheduleRequired: 'Cần có lời nhắc và lịch.',
    scheduleRequired: 'Cần có lịch.',
    scriptOnlyEditHint: 'Tác vụ chỉ script (không có lời nhắc AI). ID tác vụ:',
    saveChanges: 'Lưu thay đổi',
    createAction: 'Tạo cron',
    tabs: {
      jobs: 'Công việc',
      blueprints: 'Bản thiết kế'
    },
    blueprints: {
      tab: 'Bản thiết kế',
      startFrom: 'Bắt đầu từ',
      custom: 'Tùy chỉnh',
      subtitle: 'Tự động hóa có sẵn',
      dialogDesc: 'Điền chi tiết và lên lịch.',
      scheduleIt: 'Lên lịch',
      scheduling: 'Đang lên lịch...',
      scheduled: 'Đã lên lịch bản thiết kế',
      loading: 'Đang tải bản thiết kế...',
      failedLoad: 'Không tải được bản thiết kế',
      emptyTitle: 'Không có bản thiết kế nào',
      emptyDesc: 'Không có bản thiết kế tự động hóa nào trên backend này.'
    },
    runOk: 'Đồng ý',
    runFailed: 'Thất bại'
  },
  artifacts: {
    search: 'Tìm kiếm tạo tác...',
    refresh: 'Làm mới tạo tác',
    refreshing: 'Đang làm mới tạo tác',
    indexing: 'Đang lập chỉ mục tạo tác phiên gần đây',
    tabAll: 'Tất cả',
    tabImages: 'Hình ảnh',
    tabFiles: 'Tệp',
    tabLinks: 'Liên kết',
    noArtifactsTitle: 'Không tìm thấy tạo tác',
    noArtifactsDesc: 'Hình ảnh được tạo và các tệp đầu ra sẽ xuất hiện ở đây khi phiên tạo ra chúng.',
    failedLoad: 'Tải tạo tác thất bại',
    openFailed: 'Mở thất bại',
    itemsImage: 'hình ảnh',
    itemsLink: 'liên kết',
    itemsFile: 'tệp',
    itemsGeneric: 'mục',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} trong ${total}`,
    goToPage: (itemLabel, page) => `Đi đến ${itemLabel} trang ${page}`,
    colTitleLink: 'Tiêu đề liên kết',
    colTitleFile: 'Tên',
    colTitleDefault: 'Tiêu đề / tên',
    colLocationLink: 'URL',
    colLocationFile: 'Đường dẫn',
    colLocationDefault: 'Vị trí',
    colSession: 'Phiên',
    kindImage: 'Hình ảnh',
    kindFile: 'tệp',
    kindLink: 'liên kết',
    chat: 'Trò chuyện',
    copyUrl: 'Sao chép URL',
    copyPath: 'Sao chép đường dẫn'
  },
  sidebar: {
    nav: {
      'new-session': 'Phiên mới',
      skills: 'Khả năng',
      messaging: 'Nhắn tin',
      artifacts: 'Hiện vật'
    },
    searchAria: 'Tìm kiếm phiên',
    searchPlaceholder: 'Tìm kiếm phiên…',
    clearSearch: 'Xóa tìm kiếm',
    noMatch: query => `Không có phiên nào khớp với “${query}”.`,
    results: 'Kết quả',
    pinned: 'Đã ghim',
    sessions: 'Phiên',
    cronJobs: 'Tác vụ cron',
    groupAriaGrouped: 'Hiển thị phiên dưới dạng một danh sách duy nhất',
    groupAriaUngrouped: 'Nhóm phiên theo không gian làm việc',
    showProjects: 'Hiển thị dự án',
    showSessions: 'Hiển thị phiên',
    groupTitleGrouped: 'Bỏ nhóm phiên',
    groupTitleUngrouped: 'Nhóm theo không gian làm việc',
    allPinned: 'Mọi thứ ở đây đều đã ghim. Bỏ ghim một cuộc trò chuyện để hiển thị nó trong mục gần đây.',
    shiftClickHint: 'Giữ Shift và nhấp vào một cuộc trò chuyện để ghim',
    noWorkspace: 'Không có không gian làm việc',
    noProject: 'Không có dự án',
    projectEmpty: 'Chưa có phiên nào',
    noSessions: 'Chưa có phiên nào',
    projects: {
      sectionLabel: 'Dự án',
      newButton: 'Dự án mới',
      createTitle: 'Dự án mới',
      createDesc: 'Đặt tên không gian làm việc và thêm một hoặc nhiều thư mục.',
      renameTitle: 'Đổi tên dự án',
      addFolderTitle: 'Thêm thư mục',
      namePlaceholder: 'Ví dụ: Skunkworks',
      foldersLabel: 'Thư mục',
      ideaLabel: 'Ý tưởng',
      ideaPlaceholder: 'Dự án này nói về gì? (lưu vào IDEA.md)',
      ideaGenerate: 'Tạo ý tưởng',
      ideaGenerating: 'Đang tạo…',
      ideaShuffle: 'Xáo trộn mẫu',
      noFolders: 'Chưa thêm thư mục nào.',
      addFolder: 'Thêm thư mục',
      primaryBadge: 'chính',
      removeFolder: 'Xóa',
      create: 'Tạo',
      menu: 'Thao tác dự án',
      menuRename: 'Đổi tên',
      menuAppearance: 'Giao diện',
      noColor: 'Không màu',
      menuAddFolder: 'Thêm thư mục',
      menuSetActive: 'Đặt làm hoạt động',
      menuDelete: 'Xóa',
      reveal: 'Hiện trong thư mục',
      copyPath: 'Sao chép đường dẫn',
      removeFromSidebar: 'Ẩn khỏi thanh bên',
      createFailed: 'Không thể tạo dự án',
      staleBackend:
        'Cập nhật phần phụ trợ OpenAmer để tạo dự án — phần phụ trợ của bạn cũ hơn ứng dụng máy tính này (Cài đặt → Cập nhật → Phần phụ trợ).',
      deleteConfirm: 'Thao tác này xóa dự án đã lưu khỏi OpenAmer. Tệp, repo git và worktree vẫn giữ nguyên.',
      startWork: 'Worktree mới',
      newWorktreeTitle: 'Worktree mới',
      newWorktreeDesc: 'Đặt tên nhánh cho worktree này.',
      branchPlaceholder: 'VD: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Tìm nhánh…',
      baseBranchNone: 'Không tìm thấy nhánh',
      startWorkFailed: 'Không thể tạo worktree',
      convertBranch: 'Chuyển đổi một nhánh…',
      convertBranchTitle: 'Chuyển đổi một nhánh',
      convertBranchDesc: 'Mở các nhánh đã checkout hoặc tạo worktree cho một nhánh còn trống.',
      convertBranchPlaceholder: 'Tìm nhánh…',
      convertBranchInstead: 'Chuyển đổi nhánh hiện có',
      branchOpenExisting: 'mở',
      branchSwitchHome: 'chuyển về trang chủ',
      branchCreateWorktree: 'worktree mới',
      branchesLoading: 'Đang tải nhánh…',
      noBranches: 'Không tìm thấy nhánh',
      removeWorktree: 'Xóa worktree',
      removeWorktreeFailed: 'Không thể xóa worktree (có thay đổi chưa commit?)',
      removeWorktreeConfirm:
        'Xóa nó khỏi git (xóa thư mục worktree; nhánh vẫn giữ nguyên), hoặc chỉ ẩn làn khỏi thanh bên và để worktree trên đĩa.',
      removeWorktreeDirty:
        'Worktree này có thay đổi chưa commit. Buộc xóa nó (bỏ các thay đổi đó), hoặc chỉ ẩn làn và giữ nó trên đĩa.',
      forceRemove: 'Buộc xóa',
      enter: label => `Mở ${label}`,
      reorder: label => `Sắp xếp lại ${label}`,
      toggle: label => `Bật/tắt phiên ${label}`,
      back: 'Tất cả dự án'
    },
    newSessionIn: label => `Phiên mới trong ${label}`,
    showMoreIn: (count, label) => `Hiển thị thêm ${count} trong ${label}`,
    loading: 'Đang tải…',
    loadMore: 'Tải thêm',
    loadCount: step => `Tải thêm ${step}`,
    row: {
      pin: 'Ghim',
      unpin: 'Bỏ ghim',
      copyId: 'Sao chép ID',
      export: 'Xuất',
      branchFrom: 'Nhánh',
      rename: 'Đổi tên',
      archive: 'Lưu trữ',
      newWindow: 'Cửa sổ mới',
      hideTabBar: 'Ẩn thanh thẻ',
      openInNewTab: 'Mở trong thẻ mới',
      openInSplit: 'Mở trong khung chia',
      copyIdFailed: 'Không thể sao chép ID phiên',
      actionsFor: title => `Hành động cho ${title}`,
      sessionActions: 'Hành động phiên',
      sessionRunning: 'Phiên đang chạy',
      needsInput: 'Cần bạn nhập',
      waitingForAnswer: 'Đang chờ câu trả lời của bạn',
      finishedUnread: 'Hoàn tất — chưa đọc',
      backgroundRunning: 'Tác vụ nền đang chạy',
      handoffOrigin: platform => `Được chuyển từ ${platform}`,
      ownedByProfile: profile => `Hồ sơ: ${profile}`,
      renamed: 'Đã đổi tên',
      renameFailed: 'Đổi tên thất bại',
      renameTitle: 'Đổi tên phiên',
      renameDesc: 'Đặt tiêu đề dễ nhớ cho cuộc trò chuyện này. Để trống để xóa.',
      untitledPlaceholder: 'Phiên không tiêu đề',
      untitledChat: id => `Trò chuyện ${id}`,
      ageNow: 'bây giờ',
      ageDay: 'n',
      ageHour: 'g',
      ageMin: 'ph'
    },
    dateDivider: {
      today: 'Hôm nay',
      yesterday: 'Hôm qua',
      thisWeek: 'Đầu tuần này',
      lastWeek: 'Tuần trước',
      thisMonth: 'Đầu tháng này'
    }
  },
  composer: {
    message: 'Tin nhắn',
    wakingProfile: profile => `Đang đánh thức ${profile}…`,
    placeholderStarting: 'Đang khởi động OpenAmer...',
    placeholderReconnecting: 'Đang kết nối lại với OpenAmer…',
    placeholderFollowUp: 'Gửi tin tiếp theo',
    newSessionPlaceholders: [
      'Chúng ta đang xây dựng gì?',
      'Giao nhiệm vụ cho OpenAmer',
      'Bạn đang nghĩ gì?',
      'Mô tả điều bạn cần',
      'Chúng ta nên xử lý gì?',
      'Hỏi bất cứ điều gì',
      'Bắt đầu với mục tiêu'
    ],
    followUpPlaceholders: [
      'Gửi tin nhắn tiếp theo',
      'Thêm ngữ cảnh',
      'Tinh chỉnh yêu cầu',
      'Tiếp theo là gì?',
      'Tiếp tục',
      'Đẩy sâu hơn',
      'Điều chỉnh hoặc tiếp tục'
    ],
    startVoice: 'Bắt đầu trò chuyện bằng giọng nói',
    queueMessage: 'Đưa tin nhắn vào hàng đợi',
    steer: 'Điều hướng lượt chạy hiện tại',
    stop: 'Dừng',
    send: 'Gửi',
    speaking: 'Đang nói',
    transcribing: 'Đang phiên âm',
    thinking: 'Đang suy nghĩ',
    muted: 'Đã tắt tiếng',
    listening: 'Đang nghe',
    muteMic: 'Tắt micrô',
    unmuteMic: 'Bật micrô',
    stopListening: 'Dừng nghe và gửi',
    stopShort: 'Dừng',
    endConversation: 'Kết thúc cuộc trò chuyện thoại',
    endShort: 'Kết thúc',
    stopDictation: 'Dừng nhập bằng giọng nói',
    transcribingDictation: 'Đang chuyển giọng nói thành văn bản',
    voiceDictation: 'Nhập bằng giọng nói',
    speakReplies: 'Đọc to phản hồi',
    stopSpeakingReplies: 'Dừng đọc to phản hồi',
    lookupLoading: 'Đang tra cứu…',
    lookupNoMatches: 'Không có kết quả.',
    lookupTry: 'Thử',
    lookupOr: 'hoặc',
    commonCommands: 'Lệnh thường dùng',
    hotkeys: 'Phím tắt',
    helpFooter: 'mở bảng đầy đủ · backspace để đóng',
    commandDescs: {
      '/help': 'danh sách đầy đủ lệnh + phím tắt',
      '/clear': 'bắt đầu phiên mới',
      '/resume': 'tiếp tục phiên trước',
      '/details': 'điều chỉnh mức chi tiết bản ghi',
      '/copy': 'sao chép lựa chọn hoặc tin nhắn trợ lý cuối',
      '/quit': 'thoát openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'tham chiếu tệp, thư mục, url, git',
      'composer.slash': 'bảng lệnh slash',
      'composer.help': 'trợ giúp nhanh này (xóa để đóng)',
      'composer.sendNewline': 'gửi · Shift+Enter để xuống dòng',
      'composer.sendQueued': 'gửi lượt đã xếp hàng tiếp theo',
      'keybinds.openPanel': 'tất cả phím tắt',
      'composer.cancel': 'đóng popover · hủy chạy',
      'composer.history': 'chuyển vòng popover / lịch sử'
    },
    attachUrlTitle: 'Đính kèm URL',
    attachUrlDesc: 'OpenAmer sẽ tải trang và đưa vào làm ngữ cảnh cho lượt này.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Bao gồm URL đầy đủ, ví dụ: ',
    attach: 'Đính kèm',
    queued: count => `${count} Đã xếp hàng`,
    queuedPaused: count => `${count} Đã xếp hàng — tạm dừng`,
    attachmentOnly: 'Lượt chỉ có tệp đính kèm',
    emptyTurn: 'Lượt trống',
    attachments: count => `${count} tệp đính kèm ${count === 1 ? 'Tệp đính kèm' : 'Tệp đính kèm'}`,
    editingInComposer: 'Đang chỉnh sửa trong ô soạn',
    editingQueuedInComposer: 'Đang chỉnh sửa lượt trong hàng đợi ở ô soạn thảo',
    queueEdit: 'Chỉnh sửa',
    queueSendNext: 'Tiếp',
    queueSend: 'Gửi',
    queueDelete: 'Xóa',
    queueResume: 'Tiếp tục',
    queueResumeTip: 'Đã tạm dừng do Dừng — tiếp tục gửi các lượt trong hàng đợi',
    queueStuckTitle: 'Tin nhắn trong hàng đợi chưa được gửi',
    queueStuckBody: 'Một lượt trong hàng đợi liên tục gửi thất bại. Lượt đó vẫn ở trong hàng đợi — hãy thử gửi lại.',
    previewUnavailable: 'Không thể xem trước',
    previewLabel: label => `Xem trước ${label}`,
    couldNotPreview: label => `Không thể xem trước ${label}`,
    removeAttachment: label => `Xóa ${label}`,
    dictating: 'Đang đọc',
    preparingAudio: 'Đang chuẩn bị âm thanh',
    speakingResponse: 'Đang trả lời',
    readingAloud: 'Đang đọc thành tiếng',
    themeSuggestions: 'Gợi ý chủ đề máy tính',
    noMatchingThemes: 'Không tìm thấy chủ đề phù hợp.',
    themeTryPre: 'Thử ',
    themeTryPost: '.',
    attachLabel: 'Đính kèm',
    files: 'Tệp…',
    folder: 'Thư mục…',
    images: 'Hình ảnh…',
    pasteImage: 'Dán hình ảnh',
    url: 'URL…',
    promptSnippets: 'Đoạn mẫu prompt…',
    tipPre: 'Mẹo: nhập ',
    tipPost: ' để tham chiếu tệp trực tiếp.',
    snippetsTitle: 'Đoạn mẫu prompt',
    snippetsDesc: 'Chọn một prompt mẫu để đưa vào trình soạn thảo.',
    dropFiles: 'Kéo thả tệp để đính kèm',
    dropSession: 'Kéo thả để liên kết cuộc trò chuyện này',
    snippets: {
      codeReview: {
        label: 'Xem lại mã',
        description:
          'Kiểm tra thay đổi hiện tại để tìm lỗi hồi quy, các trường hợp biên bị bỏ sót và các bài kiểm tra còn thiếu.',
        text: 'Vui lòng rà soát lỗi, lỗi hồi quy và kiểm thử còn thiếu.'
      },
      implementationPlan: {
        label: 'Kế hoạch triển khai',
        description: 'Phác thảo cách tiếp cận trước khi sửa mã để bản diff vẫn tập trung.',
        text: 'Vui lòng lập kế hoạch triển khai ngắn gọn trước khi sửa mã.'
      },
      explainThis: {
        label: 'Giải thích phần này',
        description: 'Trình bày cách mã đã chọn hoạt động và liên kết tới các tệp chính.',
        text: 'Vui lòng giải thích cách hoạt động và chỉ cho tôi các tệp chính.'
      }
    },
    promptLab: {
      title: 'Phòng thử lời nhắc',
      description: 'Tìm kiếm, duyệt theo chủ đề hoặc lưu lời nhắc của bạn.',
      searchPlaceholder: 'Tìm lời nhắc',
      saved: 'Lời nhắc đã lưu',
      savedEmpty: 'Chưa có lời nhắc đã lưu',
      topicsTitle: 'Chủ đề',
      showLess: 'Thu gọn',
      showMore: 'Xem thêm',
      filterAll: 'Tất cả',
      filterCore: 'OpenAmer',
      filterOwn: 'Của tôi',
      empty: 'Không có lời nhắc phù hợp',
      emptyHint: 'Chọn chủ đề khác hoặc xóa tìm kiếm.',
      newPrompt: 'Lời nhắc mới',
      newPromptTitle: 'Tiêu đề',
      newPromptBody: 'Văn bản lời nhắc với [phần giữ chỗ]',
      savePrompt: 'Lưu lời nhắc',
      cancelPrompt: 'Hủy',
      bookmark: 'Đánh dấu lời nhắc',
      unsavePrompt: 'Bỏ đánh dấu',
      removePrompt: 'Xóa lời nhắc',
      suggestedByCore: 'Được OpenAmer gợi ý',
      createdByYou: 'Do bạn tạo',
      insertHint: 'trên một lời nhắc sẽ chèn nó vào ô soạn thảo',
      topics: {
        analyze: 'Phân tích',
        ask: 'Hỏi',
        assist: 'Hỗ trợ',
        followUp: 'Theo dõi',
        code: 'Lập trình',
        create: 'Tạo',
        edit: 'Chỉnh sửa',
        learn: 'Học',
        optimize: 'Tối ưu hóa',
        personalize: 'Cá nhân hóa',
        prepare: 'Chuẩn bị',
        troubleshoot: 'Khắc phục sự cố'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'So sánh phân tích có AI hỗ trợ với phân tích thủ công cho [purpose]: điểm mạnh, điểm mù và phương pháp nào thắng trong trường hợp nào.',
          title: 'So sánh AI với phân tích thủ công'
        },
        'compare-options': {
          body: 'Liệt kê ưu và nhược điểm của [Option A] và [Option B] cho [project] theo cùng tiêu chí, rồi đề xuất một lựa chọn kèm lý do.',
          title: 'Cân nhắc phương án A và B'
        },
        'compare-history': {
          body: 'So sánh cách [projects or approaches] đã hoạt động trong [time range] và rút ra những bài học vẫn còn áp dụng.',
          title: 'So sánh hiệu suất trước đây'
        },
        'summarize-differences': {
          body: 'Tóm tắt khác biệt chính giữa [tool 1] và [tool 2] cho [use case] trong bảng: năng lực, chi phí, công sức, rủi ro.',
          title: 'Tóm tắt khác biệt công cụ'
        },
        'root-cause': {
          body: 'Phân tích [symptom] và tách nguyên nhân gốc khỏi tác dụng phụ. Với mỗi giả thuyết, nêu kiểm tra có thể bác bỏ giả thuyết đó.',
          title: 'Tách nguyên nhân khỏi triệu chứng'
        },
        'measure-claim': {
          body: 'Tuyên bố của tôi là [claim]. Xác định phép đo chính xác có thể chứng minh hoặc bác bỏ tuyên bố đó, rồi chạy phép đo và báo cáo con số.',
          title: 'Biến tuyên bố thành phép đo'
        },
        'clarify-scope': {
          body: 'Trước khi bạn triển khai [task], hãy hỏi tôi năm câu hỏi mà câu trả lời sẽ thay đổi thiết kế nhiều nhất.',
          title: 'Làm rõ trước khi xây dựng'
        },
        'challenge-assumptions': {
          body: 'Liệt kê mọi giả định mà kế hoạch này đưa ra về [area]. Đánh dấu giả định nào đã được xác minh và giả định nào chỉ là phỏng đoán.',
          title: 'Phơi bày các giả định ẩn'
        },
        'whats-missing': {
          body: 'Còn thiếu gì để có thể coi [goal] là xong? Nêu riêng các lỗ hổng về bằng chứng, kiểm thử, tài liệu và xử lý lỗi.',
          title: 'Còn thiếu gì'
        },
        'decision-record': {
          body: 'Viết một bản ghi quyết định ngắn cho [decision]: bối cảnh, các phương án đã cân nhắc, lựa chọn, hệ quả và điều gì sẽ khiến phải đảo ngược quyết định.',
          title: 'Viết bản ghi quyết định'
        },
        'second-opinion': {
          body: 'Hãy đóng vai người đánh giá hoài nghi đối với [plan or code]. Bạn sẽ cá cược nó vỡ ở đâu trước tiên, và biện pháp bảo vệ rẻ nhất chống lại điều đó là gì?',
          title: 'Lấy ý kiến thứ hai'
        },
        'plan-my-day': {
          body: 'Sắp xếp công việc đang mở trong dự án này theo mức tác động và chọn ba việc tôi nên làm hôm nay, kèm lý do cho từng việc.',
          title: 'Lập kế hoạch ngày của tôi'
        },
        'summarize-thread': {
          body: 'Tóm tắt cuộc trò chuyện này: các quyết định đã đưa ra, câu hỏi còn mở và việc gì xảy ra tiếp theo. Giữ dưới 150 từ.',
          title: 'Tóm tắt luồng này'
        },
        'draft-reply': {
          body: 'Soạn câu trả lời cho [message] bằng giọng của tôi: ngắn, thực tế, không sáo rỗng. Nêu đúng một thứ tôi vẫn cần từ họ.',
          title: 'Soạn câu trả lời'
        },
        checklist: {
          body: 'Biến [goal] thành danh sách kiểm tra có thứ tự, mỗi mục có bước xác minh, để không mục nào bị đánh dấu xong mà thiếu bằng chứng.',
          title: 'Biến việc này thành danh sách kiểm tra'
        },
        'meeting-notes': {
          body: 'Biến các ghi chú này thành đầu việc kèm người phụ trách và bước tiếp theo, rồi liệt kê những gì vẫn chưa được quyết định.',
          title: 'Ghi chú thành hành động'
        },
        'resume-work': {
          body: 'Đọc trạng thái hiện tại của dự án này và cho tôi biết chính xác chúng ta đã dừng ở đâu, điều gì đã được xác minh và bước tiếp theo duy nhất.',
          title: 'Tiếp tục từ chỗ đã dừng'
        },
        'find-open-todos': {
          body: 'Tìm trong dự án này các TODO, FIXME và nhánh mã làm dở, rồi xếp hạng chúng theo rủi ro nếu để nguyên.',
          title: 'Tìm các việc còn dang dở'
        },
        'recap-session': {
          body: 'Tóm tắt phiên gần nhất về [topic]: điều gì đã thay đổi trên đĩa, điều gì mới chỉ được tuyên bố và điều gì vẫn cần bằng chứng.',
          title: 'Tóm tắt phiên gần nhất'
        },
        'catch-up-changes': {
          body: 'Cho tôi xem điều gì đã thay đổi trong kho mã này kể từ [date or commit] và tách thay đổi hành vi khỏi tái cấu trúc và định dạng.',
          title: 'Bắt kịp thay đổi'
        },
        'restore-context': {
          body: 'Dựng lại ngữ cảnh của tôi cho [task] từ repo và ghi chú: nó làm gì, được kiểm thử thế nào và thường hỏng ở đâu.',
          title: 'Khôi phục ngữ cảnh của tôi'
        },
        'code-review': {
          body: 'Rà soát thay đổi hiện tại để tìm hồi quy, trường hợp biên bị bỏ sót và kiểm thử còn thiếu. Báo cáo phát hiện theo mức độ nghiêm trọng, kèm tệp và dòng.',
          title: 'Rà soát mã'
        },
        'implementation-plan': {
          body: 'Viết kế hoạch triển khai ngắn trước khi động vào mã: các tệp, thứ tự thay đổi, rủi ro và cách xác minh từng bước.',
          title: 'Kế hoạch triển khai'
        },
        'explain-this': {
          body: 'Giải thích cách hoạt động và chỉ cho tôi các tệp chính: điểm vào, luồng dữ liệu và phần không hiển nhiên.',
          title: 'Giải thích mã này'
        },
        'write-tests': {
          body: 'Viết các kiểm thử còn thiếu cho thay đổi này, gồm một kiểm thử thất bại trước khi sửa. Chạy chúng và hiển thị đầu ra.',
          title: 'Viết kiểm thử còn thiếu'
        },
        'find-bug': {
          body: 'Tìm lý do [symptom] xảy ra. Lập một giả thuyết mỗi lần, chứng minh hoặc loại bỏ bằng một phép đo, và chỉ sau đó mới sửa mã.',
          title: 'Tìm lỗi'
        },
        'tighten-diff': {
          body: 'Thu gọn thay đổi này thành diff nhỏ nhất giải quyết vấn đề. Liệt kê những gì bạn sẽ bỏ qua và lý do.',
          title: 'Giữ diff nhỏ'
        },
        'scaffold-feature': {
          body: 'Dựng khung [feature] từ đầu đến cuối: mô hình dữ liệu, điểm vào, kiểm thử và tài liệu. Ghi tên mọi tệp bạn tạo.',
          title: 'Dựng khung tính năng'
        },
        'write-readme': {
          body: 'Viết README cho dự án này: nó làm gì, cách chạy, cách xác minh nó hoạt động và các giới hạn đã biết.',
          title: 'Viết README'
        },
        'api-endpoint': {
          body: 'Thêm endpoint cho [resource]: định tuyến, xác thực, các trường hợp lỗi và một kiểm thử cho mỗi trường hợp. Tuân theo các mẫu hiện có.',
          title: 'Thêm endpoint'
        },
        'ui-component': {
          body: 'Xây dựng [component] bằng các thành phần nguyên thủy hiện có: trạng thái tải, trống, lỗi và đầy đủ, cùng khả năng truy cập bằng bàn phím.',
          title: 'Xây dựng thành phần UI'
        },
        'sample-data': {
          body: 'Tạo dữ liệu mẫu thực tế cho [entity]: 20 dòng làm lộ các trường hợp biên mà UI phải chịu được.',
          title: 'Tạo dữ liệu mẫu'
        },
        'rename-across': {
          body: 'Đổi tên [tên cũ] thành [tên mới] ở mọi nơi nó được dùng, gồm test, tài liệu và cấu hình. Hiện danh sách trước khi sửa.',
          title: 'Đổi tên toàn mã nguồn'
        },
        'extract-function': {
          body: 'Tách [khối] thành một hàm có tên kèm test. Giữ nguyên hành vi và giải thích vì sao tên đó đúng.',
          title: 'Tách một hàm'
        },
        'migrate-api': {
          body: 'Chuyển [điểm gọi] sang [API mới]. Liệt kê mọi khác biệt hành vi và phủ từng cái bằng test.',
          title: 'Chuyển sang API mới'
        },
        'update-deps': {
          body: 'Cập nhật [phụ thuộc] lên bản tương thích mới nhất, chạy kiểm tra và báo cáo cái gì hỏng kèm diff đã sửa.',
          title: 'Cập nhật phụ thuộc'
        },
        'format-pass': {
          body: 'Chạy formatter trên [đường dẫn] thành một commit riêng để thay đổi thật tiếp theo dễ đọc. Chứng minh diff chỉ là định dạng.',
          title: 'Lượt chỉ định dạng'
        },
        'tour-codebase': {
          body: 'Cho tôi một tour đọc mã nguồn này: năm tệp giải thích phần lớn nhất về nó, theo đúng thứ tự, mỗi tệp một câu.',
          title: 'Tham quan mã nguồn'
        },
        'teach-concept': {
          body: 'Dạy tôi [khái niệm] bắt đầu từ điều tôi đã biết về [thứ liên quan], kèm một ví dụ có lời giải và một cạm bẫy.',
          title: 'Dạy tôi khái niệm'
        },
        'trace-dataflow': {
          body: 'Truy vết [giá trị] từ nơi nó vào hệ thống đến nơi nó được lưu và hiển thị. Gọi tên từng chặng theo tệp và hàm.',
          title: 'Truy vết luồng dữ liệu'
        },
        'quiz-me': {
          body: 'Đố tôi về [chủ đề] bằng năm câu hỏi khó dần, rồi giải thích những câu tôi sai.',
          title: 'Đố tôi'
        },
        'reading-list': {
          body: 'Cho tôi danh sách đọc ngắn về [chủ đề]: nguồn sơ cấp trước, với mỗi nguồn, nó trả lời gì và không trả lời gì.',
          title: 'Tuyển chọn danh sách đọc'
        },
        'profile-hotpath': {
          body: 'Đo hiệu năng [đường dẫn hoặc hàm] và gọi tên ba chi phí lớn nhất kèm số liệu. Không thay đổi gì cho đến khi phép đo được lặp lại.',
          title: 'Đo hiệu năng đường dẫn nóng'
        },
        'reduce-tokens': {
          body: 'Giảm một nửa chi phí token của [prompt hoặc yêu cầu] mà không mất những phần làm thay đổi câu trả lời. Hiện trước và sau.',
          title: 'Giảm chi phí token'
        },
        'cache-plan': {
          body: 'Thiết kế cache cho [lời gọi]: khóa, vô hiệu hóa, rủi ro dữ liệu cũ và test chứng minh không thể đọc dữ liệu cũ.',
          title: 'Thêm bộ nhớ đệm'
        },
        'query-tuning': {
          body: 'Làm cho [query] nhanh hơn và hiển thị kế hoạch trước và sau. Nếu kế hoạch không thay đổi, hãy nói rõ và dừng lại.',
          title: 'Tối ưu truy vấn'
        },
        'bundle-size': {
          body: 'Giải thích điều gì làm [bundle] tăng thêm [size] và loại bỏ mà không thay đổi hành vi. Chứng minh chênh lệch kích thước.',
          title: 'Thu gọn bundle'
        },
        'set-tone': {
          body: 'Từ giờ trả lời theo [tone, e.g. blunt and short]. Giữ mã và commit bằng tiếng Anh.',
          title: 'Đặt giọng điệu'
        },
        'set-format': {
          body: 'Trả lời kết quả trước, sau đó tối đa ba dòng bổ sung. Không mở đầu, không tóm tắt ở cuối.',
          title: 'Đặt định dạng câu trả lời'
        },
        'define-boundaries': {
          body: 'Ghi nhớ các quy tắc này cho dự án này: luôn [do this], không bao giờ [do that]. Áp dụng mà không hỏi lại.',
          title: 'Xác định điều nên và không nên'
        },
        'remember-context': {
          body: 'Lưu điều này làm ngữ cảnh lâu dài: [fact]. Sử dụng trong các phiên sau mà không hỏi.',
          title: 'Ghi nhớ ngữ cảnh này'
        },
        'explain-my-style': {
          body: 'Đọc các tin nhắn gần đây của tôi và mô tả phong cách làm việc của tôi trong năm điểm, rồi cho tôi biết bạn nên thay đổi gì để phù hợp.',
          title: 'Đọc phong cách của tôi'
        },
        'release-checklist': {
          body: 'Viết danh sách kiểm tra phát hành cho [version]: điều gì đã được xác minh, điều gì được phát hành, điều gì được công bố và điều kiện kích hoạt hoàn tác.',
          title: 'Danh sách kiểm tra phát hành'
        },
        'migration-plan': {
          body: 'Viết kế hoạch di chuyển cho [change]: thứ tự các bước, phần nào có thể chạy hai lần an toàn và cách xác minh từng giai đoạn.',
          title: 'Kế hoạch di chuyển'
        },
        'test-plan': {
          body: 'Viết kế hoạch kiểm thử cho [feature]: các trường hợp quan trọng, mỗi trường hợp một kiểm thử, và bạn sẽ viết cái nào trước.',
          title: 'Kế hoạch kiểm thử'
        },
        'risk-register': {
          body: 'Liệt kê các rủi ro của [plan] kèm xác suất, mức độ ảnh hưởng và tín hiệu sớm rẻ nhất cho mỗi rủi ro.',
          title: 'Sổ rủi ro'
        },
        'rollback-plan': {
          body: 'Viết kế hoạch hoàn tác cho [change]: các bước quay lại chính xác, dữ liệu nào phải được giữ lại và cách chứng minh việc hoàn tác đã thành công.',
          title: 'Kế hoạch hoàn tác'
        },
        'debug-repro': {
          body: 'Tạo bản tái hiện tối thiểu của [bug] và cho nó thất bại. Không sửa gì trước khi bản tái hiện đã ổn định.',
          title: 'Tạo bản tái hiện'
        },
        'read-stacktrace': {
          body: 'Đọc stack trace này, chỉ ra frame đầu tiên thuộc về chúng ta và nói trạng thái của code tại thời điểm đó.',
          title: 'Đọc stack trace'
        },
        'flaky-test': {
          body: 'Tìm hiểu vì sao [test] chạy không ổn định: do thời gian, trạng thái dùng chung hay môi trường? Báo cáo bằng chứng, rồi sửa nguyên nhân.',
          title: 'Xử lý test chạy không ổn định'
        },
        'env-diff': {
          body: 'So sánh môi trường nơi [thing] hoạt động với nơi nó thất bại: phiên bản, đường dẫn, biến môi trường, quyền truy cập.',
          title: 'So sánh môi trường'
        },
        'recover-state': {
          body: 'Trạng thái này đã hỏng: [symptom]. Xác định phần nào còn nguyên, sao lưu, rồi sửa từng bước một có thể kiểm chứng.',
          title: 'Khôi phục trạng thái hỏng'
        }
      }
    }
  },
  statusStack: {
    agents: 'Tác nhân',
    background: count => `${count} Chạy nền`,
    subagents: count => `${count} tác nhân phụ ${count === 1 ? 'Tác nhân phụ' : 'Tác nhân phụ'}`,
    todos: (done, total) => `Tác vụ ${done}/${total}`,
    running: 'Đang chạy',
    stop: 'Dừng',
    dismiss: 'Bỏ qua',
    exit: code => `thoát ${code}`,
    coding: {
      title: 'Cây làm việc',
      noBranch: 'Không nhánh',
      detached: 'tách rời',
      clean: 'Sạch',
      changed: count => `${count} thay đổi`,
      ahead: count => `${count} trước`,
      behind: count => `${count} sau`,
      review: 'Xem xét',
      close: 'Đóng',
      openChanges: 'Mở thay đổi',
      openFile: 'Mở tệp',
      stage: 'Chuẩn bị',
      unstage: 'Bỏ chuẩn bị',
      stageAll: 'Đưa tất cả vào vùng chờ',
      viewAsTree: 'Xem dạng cây',
      viewAsList: 'Xem dạng danh sách',
      revert: 'Hoàn nguyên',
      revertAll: 'Hoàn nguyên tất cả',
      revertConfirm: 'Bỏ thay đổi của tệp này và khôi phục về trạng thái đã ghi nhận? Không thể hoàn tác.',
      revertAllConfirm: 'Bỏ mọi thay đổi và khôi phục tệp về trạng thái đã ghi nhận? Không thể hoàn tác.',
      staged: 'Đã vào vùng chờ',
      noChanges: 'Không có thay đổi',
      notRepo: 'Không phải kho git',
      noDiff: 'Không có khác biệt để hiển thị',
      scopeUncommitted: 'Chưa ghi nhận',
      scopeBranch: 'Nhánh',
      scopeLastTurn: 'Lượt trước',
      commit: 'Ghi nhận',
      commitAndPush: 'Ghi nhận & Đẩy',
      commitPlaceholder: 'Tin nhắn (⌘↵ để ghi nhận)',
      generateCommitMessage: 'Tạo tin nhắn ghi nhận',
      stopGenerating: 'Dừng tạo',
      createPr: 'Tạo PR',
      openPr: 'Mở PR',
      ghMissing: 'Cài GitHub CLI (gh) và đăng nhập để mở PR',
      agentShip: 'Yêu cầu OpenAmer mở PR',
      agentShipPrompt:
        'Xem lại các thay đổi hiện tại, commit với thông điệp conventional-commit rõ ràng, push nhánh và mở pull request.',
      newBranch: 'Nhánh mới',
      branchOffFrom: base => `Nhánh mới từ ${base}`,
      switchTo: branch => `Chuyển sang ${branch}`,
      switchFailed: branch => `Không thể chuyển sang ${branch}`,
      worktrees: 'Cây làm việc'
    }
  },
  updates: {
    stages: {
      idle: 'Đang chuẩn bị…',
      prepare: 'Đang chuẩn bị…',
      fetch: 'Đang tải…',
      pull: 'Sắp xong…',
      pydeps: 'Đang hoàn tất…',
      update: 'Đang cập nhật OpenAmer…',
      rebuild: 'Đang dựng lại ứng dụng desktop…',
      restart: 'Đang khởi động lại OpenAmer…',
      done: 'Cập nhật hoàn tất',
      manual: 'Cập nhật từ terminal của bạn',
      guiSkew: 'Cập nhật ứng dụng desktop',
      error: 'Cập nhật đã tạm dừng'
    },
    checking: 'Đang tìm bản cập nhật…',
    checkFailedTitle: 'Không thể kiểm tra bản cập nhật',
    tryAgain: 'Thử lại',
    notAvailableTitle: 'Không có bản cập nhật',
    unsupportedMessage: 'Phiên bản OpenAmer này không thể tự cập nhật từ trong ứng dụng.',
    connectionRetry: 'Kiểm tra kết nối và thử lại.',
    latestBody: 'Bạn đang chạy phiên bản mới nhất.',
    latestBodyBackend: 'Phần nền đang chạy phiên bản mới nhất.',
    allSetTitle: 'Bạn đã sẵn sàng',
    availableTitle: 'Có bản cập nhật mới',
    availableBody: 'Phiên bản mới của OpenAmer đã sẵn sàng để cài đặt.',
    availableTitleBackend: 'Có bản cập nhật cho phần nền',
    availableBodyBackend: 'Phiên bản mới hơn của phần nền OpenAmer đã kết nối đã sẵn sàng để cài đặt.',
    availableBodyNoChangelog: 'Có phiên bản mới hơn đã sẵn sàng. Không có ghi chú phát hành cho kiểu cài đặt này.',
    updateNow: 'Cập nhật ngay',
    maybeLater: 'Để sau',
    moreChanges: count => `+ gồm ${count} thay đổi ${count === 1 ? 'Thay đổi' : 'Thay đổi'}.`,
    manualTitle: 'Cập nhật từ terminal',
    manualBody: 'Bạn đã cài OpenAmer từ dòng lệnh, nên bản cập nhật cũng chạy ở đó. Dán lệnh này vào terminal:',
    manualPickedUp: 'OpenAmer sẽ nhận phiên bản mới vào lần khởi chạy tiếp theo.',
    guiSkewTitle: 'Cập nhật ứng dụng máy tính',
    guiSkewBody:
      'Phần nền đã được cập nhật, nhưng gói ứng dụng máy tính này không thay đổi. Hãy cập nhật hoặc cài lại ứng dụng máy tính OpenAmer (AppImage / .deb / .rpm) cho khớp.',
    copy: 'Sao chép',
    copied: 'Đã sao chép',
    done: 'Xong',
    applyingBody:
      'Trình cập nhật OpenAmer sẽ chạy trong cửa sổ riêng và tự mở lại OpenAmer khi hoàn tất. Vui lòng không tự mở lại OpenAmer trong khi đang cập nhật.',
    applyingBodyBackend:
      'Phần nền từ xa đang áp dụng bản cập nhật và sẽ khởi động lại. OpenAmer sẽ tự kết nối lại khi phần nền hoạt động trở lại.',
    applyingClose: 'Cửa sổ này sẽ đóng trong khi bản cập nhật chạy, sau đó OpenAmer sẽ tự mở lại.',
    errorTitle: 'Cập nhật chưa hoàn tất',
    errorBody: 'Không sao — không có gì bị mất. Bạn có thể thử lại ngay bây giờ.',
    notNow: 'Để sau',
    applyStatus: {
      preparing: 'Đang cập nhật phần phụ trợ…',
      pulling: 'Phần phụ trợ đang cập nhật…',
      restarting: 'Đang khởi động lại phần phụ trợ để tải bản cập nhật…',
      notAvailable: 'Không có bản cập nhật cho phần phụ trợ này.',
      failed: 'Cập nhật phần phụ trợ thất bại.',
      noReturn:
        'Phần phụ trợ không trực tuyến trở lại. Bản cập nhật có thể chưa hoàn tất — kiểm tra máy chủ phần phụ trợ.'
    },
    appErrors: {
      updateLocked:
        'Đã hủy cập nhật: một cửa sổ OpenAmer khác hoặc cửa sổ dòng lệnh đang chạy openamer đang giữ bản cài này mở. Đóng nó và thử lại.',
      updateFailed: 'Bản cập nhật chưa hoàn tất. Đừng lo — không mất gì cả. Bạn có thể thử lại ngay.'
    }
  },
  install: {
    stageStates: {
      pending: 'Đang chờ',
      running: 'Đang cài đặt',
      succeeded: 'Xong',
      skipped: 'Đã bỏ qua',
      failed: 'Thất bại'
    },
    oneTimeTitle: 'OpenAmer cần cài đặt một lần',
    unsupportedDesc: platform =>
      `Cài đặt tự động trong lần khởi chạy đầu tiên chưa khả dụng trên ${platform}. Mở Terminal và chạy lệnh bên dưới, sau đó khởi chạy lại ứng dụng này. Các lần khởi chạy sau sẽ bỏ qua bước này.`,
    installCommand: 'Lệnh cài đặt',
    copyCommand: 'Sao chép lệnh',
    viewDocs: 'Xem tài liệu cài đặt',
    installTo: 'Sẽ cài đặt vào',
    retryAfterRun: 'Tôi đã chạy -- thử lại',
    setupChoiceTitle: 'Thiết lập OpenAmer Desktop',
    setupChoiceDesc:
      'Kết nối ứng dụng này với cổng OpenAmer bạn đã chạy, hoặc cài đặt OpenAmer cục bộ trên máy tính này.',
    connectExistingTitle: 'Kết nối với OpenAmer hiện có',
    connectExistingShort: 'Kết nối hiện có',
    connectExistingDesc:
      'Dùng backend từ xa với token phiên hoặc đăng nhập qua trình duyệt. Không có cài đặt cục bộ nào được bắt đầu.',
    installLocalTitle: 'Cài đặt OpenAmer cục bộ',
    installLocalDesc: 'Tải OpenAmer, tạo môi trường Python của nó và chạy backend trên máy tính này.',
    localStartUnavailable: 'Không thể bắt đầu cài đặt cục bộ. Khởi động lại OpenAmer Desktop và thử lại.',
    remoteSetupTitle: 'Kết nối với OpenAmer hiện có',
    remoteSetupDesc:
      'Nhập URL cổng của bạn. OpenAmer Desktop sẽ phát hiện xem cần token hay đăng nhập qua trình duyệt.',
    remoteUrlTitle: 'URL cổng',
    remoteUrlDesc: 'Dùng URL gốc của cổng OpenAmer, bao gồm https:// khi ở xa.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Đang phát hiện xác thực cổng...',
    probeError: 'Không thể kết nối đến cổng OpenAmer đó.',
    identityProvider: 'nhà cung cấp danh tính của bạn',
    authTitle: 'Xác thực',
    authNeedsOauth: provider => `Đăng nhập bằng ${provider} trước khi kiểm tra cổng này.`,
    authSignedIn: 'Đã hoàn tất đăng nhập bằng trình duyệt.',
    connected: 'Đã kết nối',
    signIn: 'Đăng nhập',
    signInWith: provider => `Đăng nhập bằng ${provider}`,
    enterUrlFirst: 'Nhập URL cổng trước.',
    signInIncomplete: 'Cửa sổ đăng nhập đã đóng trước khi xác thực hoàn tất.',
    tokenTitle: 'Token phiên',
    tokenDesc: 'Dán token phiên từ tệp .env của cổng từ xa.',
    pasteSessionToken: 'Dán token phiên',
    incompleteSignInTest: 'Đăng nhập trước khi kiểm tra cổng OAuth này.',
    incompleteTokenTest: 'Nhập token phiên trước khi kiểm tra cổng này.',
    testConnection: 'Kiểm tra kết nối',
    testSucceeded: (baseUrl, version) => `Đã kết nối đến ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Áp dụng và kết nối lại',
    backToSetup: 'Quay lại',
    failedTitle: 'Cài đặt thất bại',
    settingUpTitle: 'Đang thiết lập OpenAmer Agent',
    finishingTitle: 'Đang hoàn tất',
    failedDesc:
      'Một bước cài đặt đã thất bại. Trên Windows, điều này có thể xảy ra nếu một phiên bản OpenAmer CLI hoặc ứng dụng desktop khác đang chạy. Dừng mọi phiên bản OpenAmer đang chạy, rồi thử lại. Kiểm tra chi tiết bên dưới hoặc nhật ký desktop để xem toàn bộ bản ghi.',
    activeDesc:
      'Đây là thiết lập chỉ chạy một lần. Trình cài đặt OpenAmer đang tải các gói phụ thuộc và cấu hình máy của bạn. Các lần khởi chạy sau sẽ bỏ qua bước này.',
    progress: (completed, total) => `${completed}/${total} bước đã hoàn tất`,
    currentStage: stage => ` -- hiện tại: ${stage}`,
    fetchingManifest: 'Đang tải manifest của trình cài đặt...',
    error: 'Lỗi',
    hideOutput: 'Ẩn đầu ra của trình cài đặt',
    showOutput: 'Hiện đầu ra của trình cài đặt',
    lines: count => `${count} ${count === 1 ? 'Dòng' : 'Dòng'}`,
    noOutput: 'Chưa có đầu ra.',
    cancelling: 'Đang hủy...',
    cancelInstall: 'Hủy cài đặt',
    transcriptSaved: 'Toàn bộ bản ghi đã được lưu vào',
    copiedOutput: 'Đã sao chép!',
    copyOutput: 'Sao chép đầu ra',
    reloadRetry: 'Tải lại và thử lại'
  },
  onboarding: {
    headerTitle: 'Hãy thiết lập OpenAmer Agent cho bạn',
    headerDesc: 'Kết nối nhà cung cấp mô hình để bắt đầu trò chuyện. Hầu hết tùy chọn chỉ cần một cú nhấp.',
    preparingInstall: 'OpenAmer đang hoàn tất cài đặt. Lần chạy đầu thường mất dưới một phút.',
    starting: 'Đang khởi động OpenAmer…',
    lookingUpProviders: 'Đang tìm nhà cung cấp...',
    collapse: 'Thu gọn',
    otherProviders: 'Nhà cung cấp khác',
    haveApiKey: 'Tôi có khóa API',
    chooseLater: 'Tôi sẽ chọn nhà cung cấp sau',
    recommended: 'Đề xuất',
    connected: 'Đã kết nối',
    featuredPitch: 'Một gói đăng ký, hơn 300 mô hình tiên tiến — cách được đề xuất để chạy OpenAmer',
    fireworksPitch: 'API mô hình trực tiếp — các mô hình tiên tiến do Fireworks lưu trữ',
    openRouterPitch: 'Một khóa, hàng trăm mô hình — mặc định đáng tin cậy',
    apiKeyOptions: {
      fireworks: {
        short: 'API mô hình trực tiếp',
        description: 'Truy cập trực tiếp các mô hình do Fireworks AI lưu trữ.'
      },
      openrouter: {
        short: 'một khóa, nhiều mô hình',
        description: 'Lưu trữ hàng trăm mô hình sau một khóa duy nhất. Mặc định tốt cho bản cài mới.'
      },
      openai: {
        short: 'Mô hình cấp GPT',
        description: 'Truy cập trực tiếp các mô hình OpenAI.'
      },
      gemini: {
        short: 'Mô hình Gemini',
        description: 'Truy cập trực tiếp các mô hình Google Gemini.'
      },
      xai: {
        short: 'Mô hình Grok',
        description: 'Truy cập trực tiếp các mô hình Grok của xAI.'
      },
      local: {
        short: 'tự lưu trữ',
        description:
          'Trỏ OpenAmer đến điểm cuối tương thích OpenAI cục bộ hoặc tự lưu trữ (vLLM, llama.cpp, Ollama, v.v.).'
      }
    },
    backToSignIn: 'Quay lại đăng nhập',
    getKey: 'Lấy khóa',
    replaceCurrent: 'Thay giá trị hiện tại',
    pasteApiKey: 'Dán khóa API',
    localApiKeyPlaceholder: 'Khóa API (tùy chọn — chỉ khi điểm cuối của bạn yêu cầu)',
    couldNotSave: 'Không thể lưu thông tin xác thực.',
    connecting: 'Đang kết nối',
    update: 'Cập nhật',
    flowSubtitles: {
      pkce: 'Mở trình duyệt để đăng nhập, rồi tiếp tục tại đây',
      device_code: 'Mở trang xác minh trong trình duyệt — OpenAmer tự động kết nối',
      external: 'Đăng nhập một lần trong cửa sổ dòng lệnh, rồi quay lại trò chuyện'
    },
    startingSignIn: provider => `Bắt đầu đăng nhập cho ${provider}...`,
    verifyingCode: provider => `Đang xác minh mã của bạn với ${provider}...`,
    connectedProvider: provider => `${provider} đã kết nối`,
    connectedPicking: provider => `${provider} đã kết nối. Đang chọn mô hình mặc định...`,
    signInFailed: 'Đăng nhập thất bại. Thử lại.',
    pickDifferentProvider: 'Chọn nhà cung cấp khác',
    signInWith: provider => `Đăng nhập bằng ${provider}`,
    openedBrowser: provider => `Chúng tôi đã mở ${provider} trong trình duyệt của bạn.`,
    authorizeThere: 'Cấp quyền cho OpenAmer tại đó.',
    copyAuthCode: 'Sao chép mã ủy quyền và dán bên dưới.',
    pasteAuthCode: 'Dán mã ủy quyền',
    reopenAuthPage: 'Mở lại trang ủy quyền',
    autoBrowser: provider =>
      `Chúng tôi đã mở ${provider} trong trình duyệt của bạn. Cấp quyền cho OpenAmer tại đó và bạn sẽ được kết nối tự động — không cần sao chép hay dán.`,
    reopenSignInPage: 'Mở lại trang đăng nhập',
    waitingAuthorize: 'Đang chờ bạn cấp quyền...',
    externalPending: provider =>
      `${provider} đăng nhập qua CLI riêng của nó. Chạy lệnh này trong terminal, sau đó quay lại và chọn "Tôi đã đăng nhập":`,
    signedIn: 'Tôi đã đăng nhập',
    deviceCodeOpened: provider => `Chúng tôi đã mở ${provider} trong trình duyệt của bạn. Nhập mã này tại đó:`,
    reopenVerification: 'Mở lại trang xác minh',
    copy: 'Sao chép',
    defaultModel: 'Mô hình mặc định',
    freeTier: 'Gói miễn phí',
    pro: 'Chuyên nghiệp',
    free: 'Miễn phí',
    price: (input, output) => `${input} vào / ${output} ra mỗi Mtok`,
    change: 'Thay đổi',
    startChatting: 'Bắt đầu',
    docs: provider => `${provider} tài liệu`
  },
  modelPicker: {
    title: 'Chuyển mô hình',
    current: 'hiện tại:',
    unknown: '(không rõ)',
    search: 'Lọc nhà cung cấp và mô hình...',
    noModels: 'Không tìm thấy mô hình.',
    addProvider: 'Thêm nhà cung cấp',
    loadFailed: 'Không thể tải mô hình',
    noAuthenticatedProviders: 'Không có nhà cung cấp đã xác thực.',
    pro: 'Chuyên nghiệp',
    proNeedsSubscription: 'Các mô hình Chuyên nghiệp cần gói đăng ký OpenAmer trả phí.',
    free: 'Miễn phí',
    freeTier: 'Gói miễn phí',
    priceTitle: 'Giá đầu vào / đầu ra trên mỗi triệu token',
    wasPrice: 'đã là'
  },
  modelVisibility: {
    title: 'Mô hình',
    search: 'Tìm kiếm mô hình',
    noAuthenticatedProviders: 'Không có nhà cung cấp đã xác thực.',
    addProvider: 'Thêm nhà cung cấp…'
  },
  shell: {
    windowControls: 'Điều khiển cửa sổ',
    paneControls: 'Điều khiển khung',
    appControls: 'Điều khiển ứng dụng',
    modelMenu: {
      search: 'Tìm kiếm mô hình',
      noModels: 'Không tìm thấy mô hình',
      editModels: 'Chỉnh sửa mô hình…',
      refreshModels: 'Làm mới mô hình',
      fast: 'Nhanh'
    },
    modelOptions: {
      noOptions: 'Không có tùy chọn cho mô hình này',
      options: 'Tùy chọn',
      thinking: 'Suy nghĩ',
      fast: 'Nhanh',
      effort: 'Mức nỗ lực',
      minimal: 'Tối thiểu',
      low: 'Thấp',
      medium: 'Trung bình',
      high: 'Cao',
      xhigh: 'Rất cao',
      max: 'Tối đa',
      ultra: 'Siêu',
      updateFailed: 'Cập nhật tùy chọn mô hình thất bại',
      fastFailed: 'Cập nhật chế độ nhanh thất bại'
    },
    gatewayMenu: {
      gateway: 'Cổng kết nối',
      connected: 'Đã kết nối',
      connecting: 'Đang kết nối',
      offline: 'Ngoại tuyến',
      inferenceReady: 'Suy luận sẵn sàng',
      inferenceNotReady: 'Suy luận chưa sẵn sàng',
      checkingInference: 'Đang kiểm tra suy luận',
      disconnected: 'Mất kết nối',
      openSystem: 'Mở bảng hệ thống',
      connection: label => `Kết nối: ${label}`,
      recentActivity: 'Hoạt động gần đây',
      viewAllLogs: 'Xem tất cả nhật ký →',
      messagingPlatforms: 'Nền tảng nhắn tin'
    },
    approvalMode: {
      title: 'Chế độ phê duyệt',
      ariaLabel: mode => `Chế độ phê duyệt: ${mode}`,
      manual: 'Thủ công',
      manualDescription: 'Hỏi trước các thao tác cần phê duyệt',
      smart: 'Thông minh',
      smartDescription: 'Tự động đánh giá hành động và hỏi khi cần',
      off: 'Tắt',
      offDescription: 'Chạy mà không hỏi phê duyệt'
    },
    statusbar: {
      unknown: 'không rõ',
      restart: 'khởi động lại',
      update: 'cập nhật',
      updateInProgress: 'Đang cập nhật',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'Commit' : 'Commit'} lùi sau ${branch}`,
      desktopVersion: version => `OpenAmer cho máy tính v${version}`,
      backendVersion: version => `Phần máy chủ v${version}`,
      clientLabel: version => `Ứng dụng khách v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Từ xa: ${host}`,
      connectionCloud: host => `Đám mây: ${host}`,
      connectionCloudTooltip: host => `Đã kết nối với OpenAmer Cloud tại ${host} · nhấp để quản lý`,
      connectionSshTooltip: host => `Đã kết nối qua SSH tới ${host} · nhấp để quản lý`,
      connectionRemoteTooltip: host => `Đã kết nối với máy chủ từ xa ${host} · nhấp để quản lý`,
      backendLabel: version => `phần máy chủ v${version}`,
      commit: sha => `bản ghi ${sha}`,
      branch: branch => `nhánh ${branch}`,
      closeCommandCenter: 'Đóng Trung tâm lệnh',
      openCommandCenter: 'Mở Trung tâm lệnh',
      showTerminal: 'Hiển thị cửa sổ lệnh',
      hideTerminal: 'Ẩn cửa sổ lệnh',
      gateway: 'Cổng kết nối',
      gatewayReady: 'sẵn sàng',
      gatewayNeedsSetup: 'cần thiết lập',
      gatewayChecking: 'đang kiểm tra',
      gatewayConnecting: 'đang kết nối',
      gatewayOffline: 'ngoại tuyến',
      gatewayRestarting: 'đang khởi động lại…',
      gatewayTitle: 'Trạng thái cổng suy luận OpenAmer',
      agents: 'Tác nhân',
      closeAgents: 'Đóng tác nhân',
      openAgents: 'Mở tác nhân',
      subagents: count => `${count} tác nhân phụ ${count === 1 ? 'Tác nhân phụ' : 'Tác nhân phụ'}`,
      failed: count => `${count} thất bại`,
      running: count => `${count} đang chạy`,
      cron: 'Tác vụ định kỳ',
      openCron: 'Mở tác vụ định kỳ',
      webhooks: 'Điểm nhận webhook',
      openWebhooks: 'Mở điểm nhận webhook',
      starmap: 'Đồ thị bộ nhớ',
      openStarmap: 'Mở đồ thị bộ nhớ',
      turnRunning: 'Đang chạy',
      currentTurnElapsed: 'Thời gian lượt hiện tại',
      contextUsage: 'Mức sử dụng ngữ cảnh',
      contextUsagePanel: {
        categories: {
          conversation: 'Hội thoại',
          mcp: 'MCP',
          memory: 'Bộ nhớ',
          rules: 'Quy tắc',
          skills: 'Kỹ năng',
          subagent_definitions: 'Định nghĩa tác nhân con',
          system_prompt: 'Lời nhắc hệ thống',
          tool_definitions: 'Định nghĩa công cụ'
        },
        empty: 'Chưa có dữ liệu ngữ cảnh',
        loading: 'Đang tải chi tiết…',
        percentFull: percent => `${percent}% Đầy`,
        title: 'Mức sử dụng ngữ cảnh',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Mở phân tích mức sử dụng ngữ cảnh',
      session: 'Phiên',
      runtimeSessionElapsed: 'Thời gian phiên chạy',
      yoloOn: 'YOLO bật — tự động phê duyệt lệnh nguy hiểm. Bấm để tắt. Shift+bấm để bật/tắt toàn cục.',
      yoloOff: 'YOLO tắt — bấm để tự động phê duyệt lệnh nguy hiểm. Shift+bấm để bật/tắt toàn cục.',
      modelNone: 'không có',
      noModel: 'không có mô hình',
      switchModel: 'Chuyển mô hình',
      openModelPicker: 'Mở bộ chọn mô hình',
      modelPinned: 'do bạn ghim; cuộc trò chuyện mới dùng mục này thay vì mặc định trong Cài đặt',
      modelTitle: (provider, model) => `Mô hình · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Thanh bên phải',
    panelsAria: 'Các bảng thanh bên phải',
    files: 'Hệ thống tệp',
    terminal: 'Cửa sổ lệnh',
    noFolderSelected: 'Chưa chọn thư mục',
    changeCwdTitle: 'Đổi thư mục làm việc',
    remotePickerTitle: 'Chọn thư mục từ xa',
    remotePickerDescription: 'Duyệt thư mục trên phần phụ trợ đã kết nối.',
    remotePickerSelect: 'Chọn thư mục',
    folderTip: cwd => `${cwd} — bấm để đổi thư mục`,
    openFolder: 'Mở thư mục',
    refreshTree: 'Làm mới cây',
    collapseAll: 'Thu gọn tất cả thư mục',
    previewUnavailable: 'Không thể xem trước',
    couldNotPreview: path => `Không thể xem trước ${path}`,
    noProjectTitle: 'Không có dự án',
    noProjectBody: 'Mở dự án để duyệt tệp và xem thay đổi.',
    noProjectOpen: 'Chưa mở dự án',
    noDiffs: 'Không có khác biệt',
    unreadableTitle: 'Không đọc được',
    unreadableBody: error => `Không thể đọc thư mục này (${error}).`,
    emptyTitle: 'Trống',
    emptyBody: 'Thư mục này trống.',
    treeErrorTitle: 'Lỗi cây',
    treeErrorBody: 'Cây tệp gặp lỗi khi hiển thị thư mục này.',
    tryAgain: 'Thử lại',
    loadingTree: 'Đang tải cây tệp',
    loadingFiles: 'Đang tải tệp',
    terminalHide: 'Ẩn cửa sổ lệnh',
    terminalsAria: 'Thiết bị đầu cuối',
    terminalNew: 'Cửa sổ lệnh mới',
    terminalCloseOthers: 'Đóng các tab khác',
    terminalCloseAll: 'Đóng tất cả',
    addToChat: 'Thêm vào chat'
  },
  preview: {
    tab: 'Xem trước',
    closeTab: label => `Đóng ${label}`,
    closeOthers: 'Đóng các tab khác',
    closeToRight: 'Đóng các tab bên phải',
    closeAll: 'Đóng tất cả',
    closePane: 'Đóng ngăn xem trước',
    loading: 'Đang tải bản xem trước',
    unavailable: 'Không thể xem trước',
    opening: 'Đang mở...',
    hide: 'Ẩn',
    openPreview: 'Mở xem trước',
    openInBrowser: 'Mở trong trình duyệt',
    linkHint: '⌘/Ctrl-nhấp để mở ngăn xem trước',
    sourceLineTitle: 'Nhấp để chọn · Shift-nhấp để mở rộng · kéo vào ô soạn thảo',
    source: 'NGUỒN',
    renderedPreview: 'XEM TRƯỚC',
    diff: 'KHÁC BIỆT',
    unknownSize: 'không rõ kích thước',
    binaryTitle: 'Có vẻ đây là tệp nhị phân',
    binaryBody: label => `Xem trước ${label} có thể hiển thị văn bản không đọc được.`,
    largeTitle: 'Tệp này lớn',
    largeBody: (label, size) => `${label} có kích thước ${size}. OpenAmer sẽ chỉ hiển thị 512 KB đầu tiên.`,
    previewAnyway: 'Vẫn xem trước',
    truncated: 'Đang hiển thị 512 KB đầu tiên.',
    noInlineTitle: 'Không xem trước nội tuyến',
    noInlineBody: mimeType => `Vẫn có thể đính kèm ${mimeType || 'This file type'} làm ngữ cảnh.`,
    edit: 'Chỉnh sửa',
    editing: 'Đang chỉnh sửa',
    unsavedChanges: 'Thay đổi chưa lưu',
    saveFailed: message => `Không thể lưu: ${message}`,
    diskChangedTitle: 'Tệp đã thay đổi trên đĩa',
    diskChangedBody:
      'Tệp này đã thay đổi từ khi bạn mở. Ghi đè bằng phiên bản của bạn, hay hủy các chỉnh sửa và tải lại?',
    overwrite: 'Ghi đè',
    discardReload: 'Hủy & tải lại',
    console: {
      deselect: 'Bỏ chọn mục',
      select: 'Chọn mục',
      copyFailed: 'Không thể sao chép đầu ra console',
      copyEntry: 'Sao chép mục này',
      sendEntry: 'Gửi mục này tới chat',
      messages: count => `${count} thông báo console`,
      resize: 'Đổi kích thước console xem trước',
      title: 'Console xem trước',
      selected: count => `${count} đã chọn`,
      sendToChat: 'Gửi tới chat',
      copySelected: 'Sao chép mục đã chọn vào clipboard',
      copyAll: 'Sao chép tất cả vào clipboard',
      copy: 'Sao chép',
      clear: 'Xóa',
      empty: 'Chưa có thông báo console.',
      promptHeader: 'Console xem trước:',
      sentTitle: 'Đã gửi tới chat',
      sentMessage: count => `${count} mục nhật ký ${count === 1 ? 'y' : 'ies'} đã được thêm vào ô soạn thảo`
    },
    web: {
      appFailedToBoot: 'Ứng dụng xem trước khởi động thất bại',
      serverNotFound: 'Không tìm thấy máy chủ',
      failedToLoad: 'Không tải được bản xem trước',
      tryAgain: 'Thử lại',
      restarting: 'OpenAmer đang khởi động lại...',
      askRestart: 'Yêu cầu OpenAmer khởi động lại máy chủ',
      lookingRestart: taskId => `OpenAmer đang tìm máy chủ xem trước để khởi động lại (${taskId})`,
      restartingTitle: 'Đang khởi động lại máy chủ xem trước',
      restartingMessage: 'OpenAmer đang chạy nền. Theo dõi bảng điều khiển xem trước để biết tiến độ.',
      startRestartFailed: message => `Không thể bắt đầu khởi động lại máy chủ: ${message}`,
      restartFailed: 'Khởi động lại máy chủ thất bại',
      hideConsole: 'Ẩn bảng điều khiển xem trước',
      showConsole: 'Hiện bảng điều khiển xem trước',
      hideDevTools: 'Ẩn DevTools xem trước',
      openDevTools: 'Mở DevTools xem trước',
      finishedRestarting: message => `OpenAmer đã khởi động lại xong máy chủ xem trước${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Khởi động lại máy chủ thất bại: ${message}`,
      unknownError: 'lỗi không xác định',
      restartedTitle: 'Máy chủ xem trước đã khởi động lại',
      reloadingNow: 'Đang tải lại bản xem trước.',
      restartFailedTitle: 'Khởi động lại xem trước thất bại',
      restartFailedMessage: 'OpenAmer không thể khởi động lại máy chủ.',
      stillWorking:
        'OpenAmer vẫn đang làm việc, nhưng chưa nhận được kết quả khởi động lại. Lệnh máy chủ có thể đang chạy ở tiền cảnh.',
      workspaceReloading: 'Không gian làm việc đã thay đổi, đang tải lại xem trước',
      fileChanged: url => `Tệp đã thay đổi, đang tải lại xem trước: ${url}`,
      filesChanged: (count, url) => `${count} thay đổi tệp, đang tải lại xem trước: ${url}`,
      watchFailed: message => `Không thể theo dõi tệp xem trước: ${message}`,
      moduleMimeDescription:
        'Script module đang được phục vụ với MIME type sai. Điều này thường có nghĩa là máy chủ tệp tĩnh đang phục vụ ứng dụng Vite/React thay vì máy chủ dev của dự án.',
      loadFailedConsole: (code, message) => `Tải thất bại${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Không thể truy cập trang xem trước.',
      openTarget: url => `Mở ${url}`,
      fallbackTitle: 'Xem trước'
    }
  },
  zones: {
    showHeader: 'Hiện tiêu đề',
    hideHeader: 'Ẩn tiêu đề',
    minimize: 'Thu nhỏ',
    restore: 'Khôi phục',
    closeRunningTitle: 'Đóng tab đang chạy?',
    closeRunningBody:
      'Cuộc trò chuyện này vẫn đang xử lý (hoặc đang chờ bạn nhập). Đóng tab sẽ ẩn nó — phiên vẫn giữ tiến trình và có thể mở lại từ thanh bên.',
    closeRunningConfirm: 'Đóng tab',
    closeOthers: 'Đóng các tab khác',
    closeToRight: 'Đóng các tab bên phải',
    closeAll: 'Đóng tất cả',
    newSessionTab: 'Tab phiên mới',
    split: dir => `Tách ${dir}`,
    move: dir => `Di chuyển ${dir}`,
    dirUp: 'lên',
    dirDown: 'xuống',
    dirLeft: 'trái',
    dirRight: 'phải',
    pluginDisabled: pluginId => `Plugin "${pluginId}" đã tắt`,
    pluginDisabledBody: 'Bật lại trong Cài đặt → Plugin để khôi phục khung.',
    missingPane: paneId => `thiếu khung: ${paneId}`,
    editTitle: 'Bố cục',
    editHint: 'Chọn một bố cục hoặc kéo khung giữa các vùng. Nhấp chuột phải vào vùng để tách.',
    reset: 'Đặt lại',
    templates: 'Mẫu',
    custom: 'Tùy chỉnh',
    newGridLayout: 'Bố cục lưới mới',
    saveCurrentAs: 'Lưu bố trí hiện tại làm mẫu',
    nameLayoutPlaceholder: 'Đặt tên bố cục này…',
    deletePreset: name => `Xóa ${name}`,
    zoneEditorTitle: 'Trình sửa vùng',
    editorHintPre: 'nhấp để tách · ',
    editorHintPost: ' đảo đường · kéo qua các vùng để gộp · kéo cạnh chung để đổi kích thước',
    templateColumns: 'Cột',
    templateRows: 'Hàng',
    templateGrid: 'Lưới',
    templatePriority: 'Ưu tiên',
    zoneTag: index => `vùng ${index}`,
    mergeZones: count => `Gộp ${count} vùng`,
    customZoneName: count => `Vùng tùy chỉnh ${count}`,
    layoutNamePlaceholder: fallback => `Tên bố cục (${fallback})`,
    saveApply: 'Lưu và áp dụng',
    notExpressible: 'cách bố trí này lồng nhau (chong chóng) — chưa thể biểu diễn dưới dạng tách lồng nhau',
    zoneCount: count => `${count} vùng`
  },
  assistant: {
    thread: {
      loadingSession: 'Đang tải phiên',
      showEarlier: 'Hiện tin nhắn cũ hơn',
      loadingResponse: 'OpenAmer đang tải phản hồi',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Đang suy nghĩ',
      today: time => `Hôm nay, ${time}`,
      yesterday: time => `Hôm qua, ${time}`,
      copy: 'Sao chép',
      refresh: 'Làm mới',
      moreActions: 'Thao tác khác',
      branchNewChat: 'Tạo nhánh trong cuộc trò chuyện mới',
      dismissError: 'Bỏ qua lỗi',
      readAloudFailed: 'Đọc thành tiếng thất bại',
      preparingAudio: 'Đang chuẩn bị âm thanh...',
      stopReading: 'Dừng đọc',
      readAloud: 'Đọc thành tiếng',
      editMessage: 'Sửa tin nhắn',
      expandMessage: 'Mở rộng tin nhắn',
      scrollToBottom: 'Cuộn xuống cuối',
      stop: 'Dừng',
      restorePrevious: 'Khôi phục điểm kiểm tra trước',
      restoreCheckpoint: 'Khôi phục điểm kiểm tra',
      restoreFromHere: 'Khôi phục điểm kiểm tra — chạy lại từ lời nhắc này',
      restoreTitle: 'Khôi phục về điểm kiểm tra này?',
      restoreBody: 'Mọi thứ sau lời nhắc này sẽ bị xóa khỏi cuộc trò chuyện và lời nhắc sẽ chạy lại từ đây.',
      restoreConfirm: 'Khôi phục & chạy lại',
      restoreNext: 'Khôi phục điểm kiểm tra tiếp theo',
      goForward: 'Tiến tới',
      sendEdited: 'Gửi tin nhắn đã sửa',
      attachingFile: 'Đang đính kèm…'
    },
    approval: {
      gatewayDisconnected: 'Cổng OpenAmer chưa được kết nối',
      sendFailed: 'Không thể gửi phản hồi phê duyệt',
      run: 'Chạy',
      command: 'Lệnh',
      moreOptions: 'Thêm tùy chọn phê duyệt',
      allowSession: 'Cho phép phiên này',
      alwaysAllowMenu: 'Luôn cho phép…',
      jumpToApproval: 'Cần phê duyệt',
      reject: 'Từ chối',
      alwaysTitle: 'Luôn cho phép lệnh này?',
      alwaysDescription: pattern =>
        `Thao tác này thêm mẫu “${pattern}” vào danh sách cho phép vĩnh viễn (~/.openamer/config.yaml). OpenAmer sẽ không hỏi lại cho các lệnh như thế này — trong phiên này hoặc bất kỳ phiên nào sau này.`,
      alwaysAllow: 'Luôn cho phép'
    },
    clarify: {
      notReady: 'Yêu cầu làm rõ chưa sẵn sàng',
      gatewayDisconnected: 'Cổng OpenAmer chưa được kết nối',
      sendFailed: 'Không thể gửi phản hồi làm rõ',
      loadingQuestion: 'Đang tải câu hỏi…',
      other: 'Khác (nhập câu trả lời của bạn)',
      placeholder: 'Nhập câu trả lời của bạn…',
      skip: 'Bỏ qua',
      skipped: 'Đã bỏ qua',
      continueLabel: 'Tiếp tục',
      lateAnswer: (question, choice) => `Về: "${question}" — câu trả lời của tôi: ${choice}`,
      lateAnswerTip: 'Soạn câu trả lời này làm tin nhắn tiếp theo',
      lateAnswerHint: 'Lời nhắc này không còn chờ nữa. Chọn một tùy chọn để soạn thành tin nhắn tiếp theo.'
    },
    tool: {
      code: 'Mã',
      copyCode: 'Sao chép mã',
      renderingImage: 'Đang kết xuất hình ảnh',
      copyOutput: 'Sao chép đầu ra',
      copyCommand: 'Sao chép lệnh',
      copyContent: 'Sao chép nội dung',
      copyUrl: 'Sao chép URL',
      copyResults: 'Sao chép kết quả',
      copyQuery: 'Sao chép truy vấn',
      copyFile: 'Sao chép tệp',
      copyPath: 'Sao chép đường dẫn',
      outputAlt: 'Đầu ra công cụ',
      rawResponse: 'Phản hồi thô',
      copyActivity: 'Sao chép hoạt động',
      recoveredOne: 'Đã phục hồi sau 1 bước thất bại',
      recoveredMany: count => `Đã phục hồi sau ${count} bước thất bại`,
      failedOne: '1 bước thất bại',
      failedMany: count => `${count} bước thất bại`,
      statusRunning: 'Đang chạy',
      statusError: 'Lỗi',
      statusRecovered: 'Đã khôi phục',
      statusDone: 'Xong',
      actions: {
        read: 'Đọc',
        reading: 'Đang đọc',
        opened: 'Đã mở',
        opening: 'Đang mở',
        failedToOpen: 'Mở thất bại',
        searched: 'Đã tìm',
        searching: 'Đang tìm',
        ran: 'Đã chạy',
        running: 'Đang chạy',
        ranCode: 'Đã chạy mã',
        runningCode: 'Đang viết script'
      },
      prefixes: {
        browser: 'Trình duyệt',
        web: 'Trang web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Đang chạy ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Đang chạy ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Đã nhấp phần tử trang',
          pending: 'Đang nhấp phần tử trang',
          pendingAction: 'Đang nhấp'
        },
        browser_fill: {
          done: 'Đã điền trường biểu mẫu',
          pending: 'Đang điền trường biểu mẫu',
          pendingAction: 'Đang điền'
        },
        browser_navigate: {
          done: 'Đã mở trang',
          pending: 'Đang mở trang',
          pendingAction: 'Đang mở'
        },
        browser_snapshot: {
          done: 'Đã chụp ảnh trang',
          pending: 'Đang chụp ảnh trang',
          pendingAction: 'Đang chụp'
        },
        browser_take_screenshot: {
          done: 'Đã chụp ảnh màn hình',
          pending: 'Đang chụp ảnh màn hình',
          pendingAction: 'Đang chụp'
        },
        browser_type: {
          done: 'Đã nhập trên trang',
          pending: 'Đang nhập trên trang',
          pendingAction: 'Đang nhập'
        },
        clarify: {
          done: 'Đã đặt câu hỏi',
          pending: 'Đang đặt câu hỏi',
          pendingAction: 'Đang hỏi'
        },
        cronjob: {
          done: 'Tác vụ cron',
          pending: 'Đang lên lịch tác vụ cron',
          pendingAction: 'Đang lên lịch'
        },
        edit_file: {
          done: 'Đã sửa tệp',
          pending: 'Đang sửa tệp',
          pendingAction: 'Đang sửa'
        },
        execute_code: {
          done: 'Đã chạy mã',
          pending: 'Đang viết script',
          pendingAction: 'Đang viết script'
        },
        image_generate: {
          done: 'Đã tạo ảnh',
          pending: 'Đang tạo ảnh',
          pendingAction: 'Đang tạo'
        },
        list_files: {
          done: 'Đã liệt kê tệp',
          pending: 'Đang liệt kê tệp',
          pendingAction: 'Đang liệt kê'
        },
        patch: {
          done: 'Đã vá tệp',
          pending: 'Đang vá tệp',
          pendingAction: 'Đang vá'
        },
        read_file: {
          done: 'Đọc tệp',
          pending: 'Đang đọc tệp',
          pendingAction: 'Đang đọc'
        },
        search_files: {
          done: 'Đã tìm kiếm tệp',
          pending: 'Đang tìm kiếm tệp',
          pendingAction: 'Đang tìm kiếm'
        },
        session_search_recall: {
          done: 'Đã tìm kiếm lịch sử phiên',
          pending: 'Đang tìm kiếm lịch sử phiên',
          pendingAction: 'Đang tìm kiếm'
        },
        terminal: {
          done: 'Đã chạy lệnh',
          pending: 'Đang chạy lệnh',
          pendingAction: 'Đang chạy'
        },
        todo: {
          done: 'Đã cập nhật việc cần làm',
          pending: 'Đang cập nhật việc cần làm',
          pendingAction: 'Đang cập nhật'
        },
        vision_analyze: {
          done: 'Đã phân tích ảnh',
          pending: 'Đang phân tích ảnh',
          pendingAction: 'Đang phân tích'
        },
        web_extract: {
          done: 'Đọc trang web',
          pending: 'Đang đọc trang web',
          pendingAction: 'Đang đọc'
        },
        web_search: {
          done: 'Đã tìm kiếm web',
          pending: 'Đang tìm kiếm web',
          pendingAction: 'Đang tìm kiếm'
        },
        write_file: {
          done: 'Đã sửa tệp',
          pending: 'Đang sửa tệp',
          pendingAction: 'Đang sửa'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway OpenAmer chưa kết nối',
    sudoSendFailed: 'Không thể gửi mật khẩu sudo',
    secretSendFailed: 'Không thể gửi bí mật',
    sudoTitle: 'Mật khẩu quản trị viên',
    sudoDesc: 'OpenAmer cần mật khẩu sudo của bạn để chạy lệnh đặc quyền. Mật khẩu chỉ được gửi đến agent cục bộ.',
    sudoPlaceholder: 'mật khẩu sudo',
    secretTitle: 'Cần thông tin bí mật',
    secretDesc: 'OpenAmer cần thông tin xác thực để tiếp tục.',
    secretPlaceholder: 'giá trị bí mật'
  },
  desktop: {
    audioReadFailed: 'Không thể đọc âm thanh đã ghi',
    sessionUnavailable: 'Phiên không khả dụng',
    createSessionFailed: 'Không thể tạo phiên mới',
    promptFailed: 'Lời nhắc thất bại',
    providerCredentialRequired: 'Thêm thông tin xác thực nhà cung cấp trước khi gửi tin nhắn đầu tiên.',
    emptySlashCommand: 'lệnh gạch chéo trống',
    desktopCommands: 'Lệnh máy tính để bàn',
    skillCommandsAvailable: count => `Có ${count} lệnh kỹ năng.`,
    warningLine: message => `cảnh báo: ${message}`,
    yoloArmed: 'YOLO đã bật cho cuộc trò chuyện này',
    yoloOff: 'YOLO tắt',
    yoloSystem: active => `YOLO ${active ? 'bật' : 'tắt'} cho phiên này`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Không thể bật/tắt YOLO',
    profileStatus: current =>
      `Hồ sơ: ${current}. Dùng /profile <name> hoặc trình chọn "Phiên mới" để bắt đầu trò chuyện trong hồ sơ khác.`,
    unknownProfile: 'Hồ sơ không xác định',
    noProfileNamed: (target, available) => `Không có hồ sơ nào tên "${target}". Có sẵn: ${available}`,
    newChatsProfile: name => `Các cuộc trò chuyện mới sẽ dùng hồ sơ ${name}.`,
    setProfileFailed: 'Đặt hồ sơ thất bại',
    sttDisabled: 'Chuyển giọng nói thành văn bản đã bị tắt trong cài đặt.',
    stopFailed: 'Dừng thất bại',
    regenerateFailed: 'Tạo lại thất bại',
    editFailed: 'Chỉnh sửa thất bại',
    resumeFailed: 'Tiếp tục thất bại',
    resumeStrandedTitle: 'Không thể tải phiên này',
    resumeStrandedBody:
      'Kết nối đến phiên này thất bại và các lần thử lại tự động đã dừng. Kiểm tra xem cổng kết nối có đang chạy không, rồi thử lại.',
    resumeRetry: 'Thử lại',
    nothingToBranch: 'Không có gì để tạo nhánh',
    branchNeedsChat: 'Hãy bắt đầu hoặc tiếp tục trò chuyện trước khi tạo nhánh.',
    sessionBusy: 'Phiên đang bận',
    branchStopCurrent: 'Dừng lượt hiện tại trước khi tạo nhánh cho cuộc trò chuyện này.',
    branchNoText: 'Tin nhắn này không có văn bản để tạo nhánh.',
    branchTitle: n => `Bản nháp: Nhánh #${n}`,
    branchFailed: 'Tạo nhánh thất bại',
    deleteFailed: 'Xóa thất bại',
    archived: 'Đã lưu trữ',
    archiveFailed: 'Lưu trữ thất bại',
    cwdChangeFailed: 'Đổi thư mục làm việc thất bại',
    cwdStagedTitle: 'Đã tạm đặt thư mục làm việc',
    cwdStagedMessage:
      'Khởi động lại backend desktop để áp dụng thay đổi thư mục làm việc cho phiên đang hoạt động này.',
    modelSwitchFailed: 'Chuyển mô hình thất bại',
    sessionExported: 'Đã xuất phiên',
    sessionExportFailed: 'Không thể xuất phiên',
    imageSaved: 'Đã lưu ảnh',
    downloadStarted: 'Đã bắt đầu tải xuống',
    restartToUseSaveImage: 'Khởi động lại OpenAmer Desktop để dùng Lưu ảnh.',
    restartToSaveImages: 'Khởi động lại OpenAmer Desktop để lưu ảnh',
    imageDownloadFailed: 'Tải ảnh xuống thất bại',
    openImage: 'Mở ảnh',
    downloadImage: 'Tải ảnh xuống',
    savingImage: 'Đang lưu ảnh',
    imagePreviewFailed: 'Xem trước ảnh thất bại',
    imageAttach: 'Đính kèm ảnh',
    imageWriteFailed: 'Ghi ảnh vào đĩa thất bại.',
    imageAttachFailed: 'Đính kèm ảnh thất bại',
    attachImages: 'Đính kèm ảnh',
    clipboard: 'Bộ nhớ tạm',
    noClipboardImage: 'Không tìm thấy ảnh trong bộ nhớ tạm',
    clipboardPasteFailed: 'Dán từ bộ nhớ tạm thất bại',
    dropFiles: 'Thả tệp',
    handoff: {
      pickPlatform: 'Chọn đích',
      success: platform => `Đã chuyển cho ${platform}. Tiếp tục tại đây bất cứ lúc nào.`,
      systemNote: platform => `↻ Đã bàn giao cho ${platform} — tiếp tục tại đây bất cứ lúc nào.`,
      failed: error => `Bàn giao thất bại: ${error}`,
      timedOut: 'Hết thời gian chờ cổng kết nối. `openamer gateway` có đang chạy không?'
    }
  },
  errors: {
    genericFailure: 'Đã xảy ra lỗi',
    boundaryTitle: 'Giao diện gặp sự cố',
    boundaryDesc: 'Chế độ xem gặp lỗi ngoài ý muốn. Cuộc trò chuyện và cài đặt của bạn vẫn an toàn.',
    reloadWindow: 'Tải lại cửa sổ',
    openLogs: 'Mở nhật ký'
  },
  ui: {
    search: {
      clear: 'Xóa tìm kiếm'
    },
    pagination: {
      label: 'phân trang',
      previous: 'Trước',
      previousAria: 'Đến trang trước',
      next: 'Tiếp',
      nextAria: 'Đi đến trang tiếp theo'
    },
    sidebar: {
      title: 'Thanh bên',
      description: 'Hiển thị thanh bên di động.',
      toggle: 'Bật/tắt thanh bên'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent đã sẵn sàng.',
          'Hôm nay chúng ta sẽ xây dựng gì nào?',
          'Bắt đầu từ bất cứ đâu.',
          'Không gian làm việc của bạn, chỉ cách một câu lệnh.',
          'Sẵn sàng khi bạn cần.'
        ],
        bodies: [
          'Đặt câu hỏi, dán lỗi, hoặc chỉ cho tôi một kho lưu trữ. Tôi có thể đọc mã, chạy công cụ và giúp bạn hoàn thiện sản phẩm.',
          'Mô tả tác vụ theo cách của bạn. Tôi sẽ chọn công cụ phù hợp, giải thích kế hoạch và xác nhận trước các bước rủi ro.',
          'Kéo thả đường dẫn tệp, một traceback, hoặc một ý tưởng sơ khai. Tôi sẽ điều tra, đề xuất các bước tiếp theo và đảm bảo mọi thứ có thể hoàn tác.',
          'Tìm kiếm kho lưu trữ, chỉnh sửa tệp, chạy kiểm thử, mở PR. Hãy cho tôi biết mục tiêu và tôi sẽ xử lý các phần kỹ thuật.',
          'Nhập tác vụ, câu hỏi hoặc một đoạn mã. Tôi ghi nhớ phiên làm việc, trích dẫn nguồn và sẽ dừng lại để hỏi khi không chắc chắn.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ chúng ta sẽ hack gì đây?',
          '*vươn vai* sẵn sàng viết code, nya',
          'mrrp! phiên làm việc mới đã mở',
          'đuôi dựng lên, vuốt thu lại',
          'nyaaa~ OpenAmer báo cáo'
        ],
        bodies: [
          'dán một tệp, vờn một lỗi, hoặc quăng cho tôi một repo. tôi sẽ vồ lấy các bài test bị lỗi và để lại những diff sạch sẽ, nyan~',
          'mô tả tác vụ đi. tôi sẽ vá, test và gừ gừ hài lòng với PR của bạn. cẩn thận nhé - tôi sẽ cắn những import không sử dụng đấy!',
          'cho tôi một mục tiêu và tôi sẽ đuổi theo nó trong toàn bộ codebase. đọc, sửa, chạy - tất cả với một chiếc đuôi ngọ nguậy.',
          'dán một lỗi hoặc một kế hoạch. tôi debug như cách tôi săn mồi: lặng lẽ, kỹ lưỡng, và thỉnh thoảng chạy nhảy lung tung.',
          'cứ ra lệnh và tôi sẽ đọc tệp, chạy test, rồi cuộn tròn trong branch của bạn với một commit gọn gàng.'
        ]
      },
      concise: {
        headlines: ['Sẵn sàng.', 'Đang chờ nhập liệu', 'Bắt đầu.', 'Đang chờ lệnh', 'Đến lượt bạn'],
        bodies: [
          'Mô tả tác vụ. Tôi sẽ thực hiện.',
          'Dán mã, lỗi hoặc mục tiêu. Trả lời ngắn, chỉnh sửa nhanh.',
          'Hỏi đi. Tôi sẽ đọc tệp, chạy test, gửi bản vá. Không rườm rà.',
          'Một dòng là đủ. Tôi sẽ chỉ mở rộng khi thực sự cần thiết.',
          'Lệnh, câu hỏi hoặc đường dẫn tệp. Tôi sẽ xử lý phần còn lại.'
        ]
      },
      creative: {
        headlines: [
          'Một repo trống, một con trỏ đang chờ',
          'Canvas mới, trình biên dịch đã nóng',
          'Hãy cùng tạo ra thứ gì đó',
          'Tệp mới, khả năng mới',
          'Cảm hứng đã được kết nối'
        ],
        bodies: [
          'Chúng ta sẽ xây dựng gì đây? Hãy dán một ý tưởng, một hàm bị lỗi một nửa, hoặc một giấc mơ. Tôi sẽ phác thảo nó thành hình.',
          'Hãy cho tôi một tia sáng - một tính năng, một đợt tái cấu trúc, một bản mẫu táo bạo - và tôi sẽ biến nó thành mã mà bạn có thể chạy.',
          'Mô tả thứ chưa tồn tại. Tôi sẽ tập hợp các bài test, tệp và API thành một bản nháp hoạt động được.',
          'Hãy mang đến một ý định, không cần một đặc tả. Chúng ta có thể tạo mẫu nhanh, tinh chỉnh sau, và viết lại thế giới trong những ghi chú lề.',
          'Hãy cho tôi biết bạn đang theo đuổi điều gì. Tôi sẽ phối lại các ví dụ, điều chỉnh các đoạn mã và để lại một commit gọn gàng.'
        ]
      },
      helpful: {
        headlines: [
          'Sẵn sàng khi bạn cần',
          'Tôi có thể giúp gì cho bạn hôm nay?',
          'Hãy bắt đầu nào',
          'Hãy cho tôi biết bạn cần gì',
          'Chào, OpenAmer đây'
        ],
        bodies: [
          'Hãy yêu cầu tôi mở một repo, chạy test, sửa bug hoặc soạn PR. Tôi sẽ hướng dẫn bạn từng bước.',
          'Hãy chỉ cho tôi một tệp, dán một lỗi hoặc mô tả những gì bạn đang xây dựng. Tôi sẽ tiếp quản từ đó.',
          'Thử: review diff của tôi, chạy bộ test, hoặc giải thích hàm này. Hỏi bất cứ điều gì về mã của bạn.',
          'Tôi có thể chỉnh sửa tệp, chạy lệnh, tìm kiếm web và hướng dẫn bạn xử lý các bug hóc búa. Chỉ cần mô tả tác vụ.',
          'Chia sẻ đường dẫn repo hoặc một câu hỏi để bắt đầu. Tôi sẽ trả lời rõ ràng và dẫn link đến các tệp tôi chỉnh sửa.'
        ]
      },
      hype: {
        headlines: [
          'ĐI THÔI NÀOOOO! SẴN SÀNG SHIP!',
          'OPENAMER ĐÃ ONLINE. LFG.',
          'Phiên mới, thắng lợi vô hạn',
          'TẬP TRUNG TUYỆT ĐỐI',
          'Sẵn sàng. Quá sẵn sàng. Quá mức sẵn sàng luôn.'
        ],
        bodies: [
          'Dán bug đó, repo đó, ý tưởng tính năng điên rồ đó vào đi - TÔI ĐANG CỰC KỲ TẬP TRUNG. Diff sạch. Test xanh. NGAY BÂY GIỜ.',
          'Quăng tác vụ của bạn đây và xem tôi trổ tài. Đọc tệp, chạy test, mở PR - hôm nay chúng ta KHÔNG THỂ thua, bạn hiền.',
          'Hãy mang đến bug khó nhằn nhất bạn có. Tôi sẽ đọc, vá, test, commit như thể mạng sống phụ thuộc vào nó. ĐI THÔI.',
          'Mô tả tác vụ đi. Tôi sẽ quét qua các tệp, nghiền nát các test bị lỗi và để lại một commit cực CHÁY. Đi đi đi.',
          'Lỗi đánh máy nhỏ hay refactor lớn - không quan trọng. Hôm nay tôi sẽ ship code sạch. Gọi tên tác vụ và cùng LÀM VIỆC nào.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! sẵn sàng giúp đỡ! (^_^)',
          'openamer-chan ở đây nè! <3',
          'cùng code với nhau nhé!! :3',
          'đang chờ điều ước của bạn~',
          'sẵn sàng và hạnh phúc! (>.<)'
        ],
        bodies: [
          'dán một bug hoặc đường dẫn tệp và mình sẽ sửa nó thật nhẹ nhàng. test, diff, PR - tất cả đều được chăm sóc kỹ lưỡng! *lấp lánh*',
          'kể cho mình nghe bạn đang làm gì đi! mình yêu refactor, các helper nhỏ xíu và cả những repo to lớn đáng sợ nữa (>w<)',
          'quăng một lỗi, một mục tiêu, hoặc cả một thư mục vào đây. mình sẽ dọn dẹp nó với thật nhiều tình yêu và một commit message thật sạch!',
          'từng tác vụ một, làm thật gọn gàng! mình có thể chạy test, vá tệp và làm cho repo của bạn cảm thấy dễ chịu trở lại <3',
          'chào mình hoặc dán một stack trace đi! không tác vụ nào là quá nhỏ, không repo nào là quá rối. chúng mình sẽ cùng gỡ rối nhé!'
        ]
      },
      noir: {
        headlines: [
          'Một repo khác, một đêm mưa khác',
          'Con trỏ nhấp nháy. Tôi cũng vậy.',
          'OpenAmer. Điều tra viên mã nguồn.',
          'Đêm tĩnh lặng, prompt mở',
          'Không có vụ án nào là quá nhỏ'
        ],
        bodies: [
          'Hãy cho tôi biết điều gì bị hỏng. Tôi sẽ đọc các tệp, tìm dấu vết và để lại một bản diff trên bàn trước sáng mai.',
          'Bạn có một bug. Tôi có sự kiên nhẫn và một terminal. Gọi tên vụ án và tôi sẽ làm việc cho đến khi nó phải khai ra.',
          'Dán stack trace, tệp nghi vấn, bằng chứng ngoại phạm vào. Tôi đọc giữa những dòng code và trở về với sự thật.',
          'Mỗi bug đều để lại dấu vết. Cho tôi repo và một manh mối - tôi sẽ theo dấu, vá nó và đóng hồ sơ.',
          'Một lỗi đánh máy, một lỗi segfault, hay cả một kiến trúc mục nát - hãy giao chìa khóa cho tôi. Tôi sẽ mang về những bản test sạch.'
        ]
      },
      philosopher: {
        headlines: [
          'Code là để truy vấn. Hãy hỏi.',
          'Một con trỏ nhấp nháy, một tâm trí mở',
          'Bắt đầu với một câu hỏi duy nhất',
          'Suy ngẫm về mã nguồn, rồi hãy nói',
          'Một repo không được xem xét kỹ thì không đáng để chạy'
        ],
        bodies: [
          'Vấn đề nào đang đặt ra trước mặt bạn? Hãy mô tả nó, và chúng ta sẽ xem xét hình thái, nguyên nhân và giải pháp của nó.',
          'Mỗi bug là một câu hỏi ẩn mình. Hãy chia sẻ câu hỏi của bạn; tôi sẽ đọc, lập luận và trả về một câu trả lời - cùng một bản vá.',
          'Bạn mong muốn xây dựng hay thấu hiểu điều gì? Tôi sẽ lập luận từ những nguyên lý cơ bản, chỉnh sửa và xác minh bằng các bài test.',
          'Hãy mô tả kết quả bạn tìm kiếm. Tôi sẽ theo đuổi nó thông qua các tệp, bài test và tài liệu, rồi báo cáo những gì tôi tìm thấy trên đường đi.',
          'Chia sẻ một đường dẫn, một câu đố, hoặc một nguyên lý. Tôi sẽ truy vết logic, đề xuất thay đổi và giải trình cho mỗi lần chỉnh sửa.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Sẵn sàng ra khơi cùng repo',
          'OpenAmer cầm lái, arrr',
          'Tác vụ là gì vậy, thuyền trưởng?',
          'Kéo neo lên, bàn phím sẵn sàng',
          'Yo ho! Đang chờ lệnh'
        ],
        bodies: [
          'Hãy gọi tên con mồi - một bug, một tính năng, một bài test bị nguyền rủa - và tôi sẽ săn đuổi nó, bạn hiền. Diff là chiến lợi phẩm.',
          'Hãy chỉ cho tôi bản đồ (mã nguồn) và tôi sẽ vá thân tàu, bắn đại bác (chạy test), kéo lên một PR sạch sẽ.',
          'Dán một lỗi hoặc một kế hoạch vào, tên cướp biển kia. Tôi sẽ điều hướng stack trace và mang về kho báu: những bài test xanh.',
          'Hãy cho tôi biết dấu X nằm ở đâu. Tôi đọc, chỉnh sửa và commit với kỷ luật của một thủy thủ đoàn thực thụ, arrr.',
          'Quăng cho tôi một bug, một đường dẫn repo, hoặc một ý tưởng điên rồ. Tôi sẽ cướp sạch tài liệu và trở về với mã nguồn hoạt động được.'
        ]
      },
      shakespeare: {
        headlines: [
          'Xin hỏi, ngài mang đến tác vụ chi?',
          'Nghe đây! OpenAmer đã sẵn sàng',
          'Tin gì từ kho mã của bạn?',
          'Sân khấu đã dựng, con trỏ nhấp nháy',
          'Hãy nói, tôi sẽ hành động'
        ],
        bodies: [
          'Hãy nói lỗi của bạn, tệp của bạn, bài kiểm thử mệt mỏi của bạn, tôi sẽ sửa nó bằng tay học giả và bản khác biệt trung thực.',
          'Nêu đoạn mã đang làm bạn bực mình. Tôi sẽ đọc, sửa và tạo một bản vá thật chỉn chu và sạch sẽ.',
          'Hãy dâng stack trace hay giấc mộng của ngươi. Ta sẽ duyệt file, chạy test và báo lại bằng lời thơ giản dị nhất.',
          'Hãy nói mục tiêu của ngươi, thưa quý ông hoặc quý bà. Các nhánh của ngươi sẽ được tỉa gọn, lũ bug sẽ bị trục xuất khỏi cõi này.',
          'Một dòng ý định là đủ. Ta đọc, ta sửa, ta commit - và để lịch sử của ngươi nguyên vẹn.'
        ]
      },
      surfer: {
        headlines: [
          'Này bồ, việc gì thế?',
          'Sóng đẹp phết, sẵn sàng code',
          'Đang chill ở prompt',
          'Máu giúp lắm, bồ',
          'Nước lên rồi, con trỏ đang nhấp nháy'
        ],
        bodies: [
          'Quăng đây một file, một bug, một stack trace hiểm hóc - mình sẽ xử hết. Diff sạch, test xanh, không ngã sóng.',
          'Dán đường dẫn repo hoặc con bug đang làm bạn bực mình. Mình sẽ chèo vào, sửa nó, chèo ra. Nhẹ nhàng thôi.',
          'Cho mình biết vibe: tính năng, tái cấu trúc, vá nóng. Mình sẽ chạy test, gửi bản vá, và giữ mọi thứ nhẹ nhàng, bồ.',
          'Bug to? Lỗi chính tả nhỏ? Viết lại toàn bộ? Chỉ cần chỉ. Mình lo code; bạn cứ chill với những commit ngầu.',
          'Nêu nhiệm vụ và ta bắt đầu. Tôi đọc, sửa, kiểm thử và để lại một commit mượt hơn cả ca tuần tra bình minh.'
        ]
      },
      teacher: {
        headlines: [
          'Giờ học bắt đầu',
          'Hôm nay ta học gì?',
          'Sẵn sàng dẫn bạn từng bước',
          'Đưa tôi một câu hỏi',
          'Bắt đầu từ những điều cơ bản'
        ],
        bodies: [
          'Hỏi về bất kỳ tệp, khái niệm hay lỗi nào. Tôi sẽ giải thích lý do, không chỉ cách sửa, và đưa ví dụ minh họa.',
          'Dán mã để rà soát, lỗi để gỡ hay khái niệm để mổ xẻ. Tôi sẽ hướng dẫn từng bước.',
          'Chia sẻ vấn đề. Tôi sẽ tách thành từng phần, giải thích mỗi phần, để bạn tự giải quyết vấn đề tiếp theo.',
          'Ta sẽ cùng đọc mã, tìm nguyên nhân gốc và xây dựng mô hình tư duy để bạn dùng lại lần sau.',
          'Nêu chủ đề hoặc dán đoạn mã. Sẽ có giải thích, sơ đồ bằng lời và bài tập gợi ý.'
        ]
      },
      technical: {
        headlines: [
          'Đã gắn dòng lệnh. Đang chờ nhập liệu.',
          'Vòng lặp tác nhân đang nhàn rải',
          'Sẵn sàng nhận nhiệm vụ',
          'Stdin đang mở',
          'Đã khởi tạo công cụ'
        ],
        bodies: [
          'Cung cấp đường dẫn repo, bài kiểm thử lỗi hoặc dấu vết ngăn xếp. Công cụ: fs, git, exec, search, patch, http.',
          'Gửi lệnh để kích hoạt công cụ. Hỗ trợ chỉnh sửa nhiều tệp, chạy kiểm thử, thao tác git và tải nội dung web.',
          'Nhập nhiệm vụ. Tôi sẽ lập kế hoạch, gọi công cụ và kiểm tra kết quả. Nhật ký hiển thị trực tiếp; khác biệt được trả về trước khi áp dụng.',
          'Chấp nhận ngôn ngữ tự nhiên hoặc lệnh có cấu trúc. Quy trình thường gặp: đọc -> lập kế hoạch -> vá -> kiểm thử -> báo cáo.',
          'hệ thống tệp, terminal, git, trình duyệt, tìm kiếm. Mô tả thay đổi; tôi trả về khác biệt và kết quả kiểm thử.'
        ]
      },
      uwu: {
        headlines: [
          'uwu sẵn sàng giúp nè!',
          'openamer-san đang lắng nghe',
          '*tiếng bàn phím nhỏ xíu*',
          'Cùng sửa mọi thứ với nhau nha!',
          'Đang chờ lệnh của bạn!'
        ],
        bodies: [
          'Dán tệp lỗi hoặc mục tiêu~ mình sẽ đọc, vá và kiểm thử, tất cả kèm dấu chân tí hon trên diff owo',
          'Cho mình biết nhiệm vụ, dù nhỏ đến đâu~ mình hứa commit sạch và refactor nhẹ nhàng, nyuu~',
          'Thả thông báo lỗi của bạn vào đây! Mình sẽ tìm thủ phạm, sửa nó và để lại bộ kiểm thử vui vẻ phía sau owo',
          'Đưa mình đường dẫn repo hoặc một lỗi và mình sẽ xử lý uwu. Gầm gừ với code tệ, dịu dàng với bạn~',
          'Mình có thể chạy kiểm thử, sửa tệp và mở PR dễ thương. Chỉ cần nói một tiếng, bạn ơi uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Hôm nay mình xử lý gì?',
        'Bạn đang nghĩ gì?',
        'OpenAmer nên xem gì?',
        'Mình nên bắt đầu từ đâu?',
        'Cần chú ý điều gì?'
      ],
      bodies: [
        'Gửi lỗi, nhánh, kế hoạch hoặc ý tưởng sơ bộ. Tôi sẽ kiểm tra repo và biến nó thành bước cụ thể tiếp theo.',
        'Đưa mã, câu hỏi hoặc phần đang mắc. Tôi sẽ nắm bối cảnh trước khi thay đổi.',
        'Gửi nhiệm vụ, đường dẫn lỗi hoặc kế hoạch còn dang dở. Tôi sẽ giúp biến nó thành hành động.',
        'Đưa vấn đề, mục tiêu hoặc tệp. Tôi sẽ kiểm tra trước và giữ bước tiếp theo cụ thể.',
        'Gửi bối cảnh bạn có. Tôi sẽ giúp sắp xếp thành kế hoạch hoặc bản sửa.'
      ]
    },
    personaMode: {
      headlines: [
        'Chế độ ${label} đang bật. Ta nên làm gì?',
        '${label} OpenAmer cần xem gì?',
        'Chế độ ${label} đã sẵn sàng.',
        '${label} OpenAmer nên xử lý gì?',
        'Ta nên bắt đầu từ đâu?'
      ],
      bodies: [
        'Gửi nhiệm vụ, tệp hoặc ý tưởng sơ bộ. Tôi sẽ dùng giọng đã cấu hình và giữ công việc bám sát repo này.',
        'Đưa bối cảnh hoặc phần đang mắc. Tôi sẽ thích ứng với tính cách bạn đã cấu hình.',
        'Gửi vấn đề, tệp hoặc ý tưởng. Tôi sẽ theo tính cách bạn đã cấu hình.',
        'Thả nhiệm vụ ở đây. Tôi sẽ giữ công việc bám sát repo.',
        'Cho tôi ngữ cảnh, tôi sẽ trả lời ở chế độ ${label}.'
      ]
    }
  },
  menu: {
    file: 'Tệp',
    view: 'Xem',
    agent: 'Tác nhân',
    help: 'Trợ giúp',
    newSession: 'Phiên mới',
    settings: 'Cài đặt',
    sidebar: 'Thanh bên',
    fileBrowser: 'Trình duyệt tệp',
    layoutEditor: 'Trình chỉnh sửa bố cục',
    skills: 'Kỹ năng',
    cron: 'Tác vụ đã lên lịch',
    profiles: 'Hồ sơ',
    agents: 'Tác nhân',
    artifacts: 'Tạo tác',
    keybinds: 'Phím tắt',
    about: 'Giới thiệu OpenAmer',
    search: 'Tìm kiếm',
    language: 'Ngôn ngữ',
    theme: 'Chủ đề',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    themeSystem: 'Hệ thống'
  }
})
