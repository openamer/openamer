import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/ko'

// ko — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ko = defineLocale({
  common: {
    apply: '적용',
    back: '뒤로',
    save: '저장',
    saving: '저장 중…',
    cancel: '취소',
    change: '변경',
    choose: '선택',
    clear: '지우기',
    close: '닫기',
    collapse: '접기',
    confirm: '확인',
    connect: '연결',
    connecting: '연결 중',
    continue: '계속',
    copied: '복사됨',
    copy: '복사',
    copyFailed: '복사 실패',
    delete: '삭제',
    docs: '문서',
    done: '완료',
    error: '오류',
    expand: '펼치기',
    failed: '실패',
    formatJson: 'JSON 서식 지정',
    free: '무료',
    loading: '불러오는 중…',
    notSet: '설정되지 않음',
    refresh: '새로 고침',
    remove: '제거',
    replace: '바꾸기',
    retry: '다시 시도',
    run: '실행',
    send: '보내기',
    set: '설정',
    skip: '건너뛰기',
    update: '업데이트',
    tryHint: term => `“${term}” 시도`,
    on: '켬',
    off: '끔'
  },
  fileMenu: {
    revealFinder: 'Finder에서 보기',
    revealExplorer: '파일 탐색기에서 보기',
    revealFileManager: '포함된 폴더 열기',
    revealInSidebar: '파일 트리에서 보기',
    copyPath: '경로 복사',
    copyRelativePath: '상대 경로 복사',
    rename: '이름 바꾸기…',
    delete: '삭제',
    renameTitle: '이름 바꾸기',
    renameLabel: '새 이름',
    deleteTitle: name => `${name}을(를) 삭제할까요?`,
    deleteBody: '휴지통으로 이동됩니다 — 거기서 복원할 수 있습니다.',
    pathCopied: '경로 복사됨'
  },
  boot: {
    ready: 'OpenAmer Desktop 준비 완료',
    desktopBootFailedWithMessage: message => `데스크톱 부팅 실패: ${message}`,
    steps: {
      connectingGateway: '데스크톱 게이트웨이에 연결 중',
      loadingSettings: 'OpenAmer 설정 불러오는 중',
      loadingSessions: '최근 세션 불러오는 중',
      startingDesktopConnection: '데스크톱 연결 시작 중',
      startingOpenAmerDesktop: 'OpenAmer Desktop 시작 중…'
    },
    errors: {
      backgroundExited: 'OpenAmer 백그라운드 프로세스가 종료되었습니다.',
      backgroundExitedDuringStartup: 'OpenAmer 백그라운드 프로세스가 시작 중 종료되었습니다.',
      backendStopped: '백엔드 중지됨',
      desktopBootFailed: '데스크톱 부팅 실패',
      gatewayConnectionLost: '게이트웨이 연결 끊김',
      gatewaySignInRequired: '게이트웨이 로그인 필요',
      ipcBridgeUnavailable: '데스크톱 IPC 브리지를 사용할 수 없습니다.'
    },
    failure: {
      title: 'OpenAmer를 시작할 수 없습니다',
      description:
        '백그라운드 게이트웨이가 시작되지 않았습니다. 아래 복구 단계 중 하나를 시도하세요. 여기서 채팅이나 설정이 삭제되지는 않습니다.',
      remoteTitle: '원격 게이트웨이 로그인 필요',
      remoteDescription:
        '원격 게이트웨이 세션이 만료되었습니다. 다시 연결하려면 다시 로그인하세요. 여기서 채팅이나 설정이 삭제되지는 않습니다.',
      retry: '다시 시도',
      repairInstall: '설치 복구',
      useLocalGateway: '로컬 게이트웨이 사용',
      gatewaySettings: '게이트웨이 설정',
      back: '뒤로',
      openLogs: '로그 열기',
      repairHint: '복구는 설치 프로그램을 다시 실행하며 새 컴퓨터에서는 몇 분 걸릴 수 있습니다.',
      remoteSignInHint: signInLabel =>
        `저장된 원격 브라우저 세션에서 로그아웃한 뒤 ${signInLabel}을(를) 엽니다. 번들 백엔드로 전환하려면 "로컬 게이트웨이 사용"을 선택하세요.`,
      signOutAndSignIn: '로그아웃 후 로그인',
      remoteFailureHint: '게이트웨이 설정에서 URL과 로그인을 확인하거나 로컬 게이트웨이로 전환하세요.',
      hideRecentLogs: '최근 로그 숨기기',
      showRecentLogs: '최근 로그 보기',
      signedInTitle: '로그인됨',
      signedInMessage: '원격 게이트웨이에 다시 연결하는 중…',
      signInIncompleteTitle: '로그인 미완료',
      signInIncompleteMessage: '인증이 끝나기 전에 로그인 창이 닫혔습니다.',
      signInFailed: '로그인 실패',
      signInToRemoteGateway: '원격 게이트웨이에 로그인',
      signInWithProvider: provider => `${provider}(으)로 로그인`,
      identityProvider: '내 아이덴티티 공급자'
    }
  },
  notifications: {
    region: '알림',
    hide: '숨기기',
    show: '보기',
    more: count => `${count}개 더 ${count === 1 ? '알림' : '알림'}`,
    clearAll: '모두 지우기',
    dismiss: '알림 닫기',
    details: '세부 정보',
    copyDetail: '세부 정보 복사',
    copyDetailFailed: '알림 세부 정보를 복사할 수 없습니다',
    backendOutOfDateTitle: '백엔드가 오래되었습니다',
    backendOutOfDateMessage:
      'OpenAmer 백엔드가 이 데스크톱 빌드보다 오래되어 제대로 작동하지 않을 수 있습니다. 맞추려면 업데이트하세요.',
    installMethodUnsupportedTitle: '지원되지 않는 설치 방법',
    updateOpenAmer: 'OpenAmer 업데이트',
    updateReadyTitle: '업데이트 준비됨',
    updateReadyMessage: count => `${count}개의 새 변경 사항 ${count === 1 ? '변경' : '변경'} 사용 가능.`,
    seeWhatsNew: '새 소식 보기',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT에는 ELEVENLABS_API_KEY가 필요합니다.',
      elevenLabsRejectedKey: 'ElevenLabs가 API 키를 거부했습니다 (401).',
      gatewayAuthFailed: '게이트웨이 인증 실패 — API_SERVER_KEY를 확인하세요.',
      methodNotAllowed:
        '데스크톱 백엔드가 해당 요청을 거부했습니다 (405 Method Not Allowed). OpenAmer Desktop을 재시작해 보세요.',
      microphonePermission: '마이크 권한이 거부되었습니다.',
      openaiRejectedApiKey: 'OpenAI가 API 키를 거부했습니다.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI가 API 키를 거부했습니다 (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS에는 VOICE_TOOLS_OPENAI_KEY 또는 OPENAI_API_KEY가 필요합니다.'
    },
    voice: {
      configureSpeechToText: '음성 모드를 사용하려면 음성 인식을 구성하세요.',
      couldNotStartSession: '음성 세션을 시작할 수 없습니다',
      microphoneAccessDenied: '마이크 접근이 거부되었습니다.',
      microphoneConstraintsUnsupported: '이 기기는 마이크 제약 조건을 지원하지 않습니다.',
      microphoneFailed: '마이크 실패',
      microphoneInUse: '마이크가 다른 앱에서 사용 중입니다.',
      microphonePermissionDenied: '마이크 권한이 거부되었습니다.',
      microphoneStartFailed: '마이크 녹음을 시작할 수 없습니다.',
      microphoneUnsupported: '이 런타임은 마이크 녹음을 지원하지 않습니다.',
      noMicrophone: '마이크를 찾을 수 없습니다.',
      noSpeechDetected: '음성이 감지되지 않았습니다',
      playbackFailed: '음성 재생 실패',
      recordingFailed: '음성 녹음 실패',
      transcriptionFailed: '음성 변환 실패',
      transcriptionUnavailable: '음성 변환을 아직 사용할 수 없습니다.',
      tryRecordingAgain: '다시 녹음해 보세요.',
      unavailable: '음성 사용 불가'
    },
    native: {
      approvalTitle: '승인 필요',
      approveAction: '승인',
      rejectAction: '거부',
      inputTitle: '입력 필요',
      inputBody: 'OpenAmer가 응답을 기다리고 있습니다.',
      turnDoneTitle: 'OpenAmer 완료',
      turnDoneBody: '응답이 준비되었습니다.',
      turnErrorTitle: '턴 실패',
      backgroundDoneTitle: '백그라운드 작업 완료',
      backgroundFailedTitle: '백그라운드 작업 실패',
      creditsTitle: '크레딧'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `소프트웨어 렌더링 활성화 — 원격 디스플레이 감지(${reason}). 깜빡임을 방지하기 위해 GPU 가속이 비활성화되었습니다.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer 크레딧 소진',
    titleProvider: provider => `크레딧 소진 — ${provider}`,
    fallbackMessage: '계정의 크레딧이 소진되었습니다. 계속하려면 크레딧을 추가하세요.',
    openBilling: '결제 열기',
    addCredits: '크레딧 추가',
    dismiss: '닫기'
  },
  titlebar: {
    hideSidebar: '사이드바 숨기기',
    showSidebar: '사이드바 보기',
    search: '검색',
    searchTitle: '세션, 보기, 작업 검색',
    swapSidebarSides: '사이드바 위치 바꾸기',
    swapSidebarSidesTitle: '세션과 파일 탐색기 위치 바꾸기',
    hideRightSidebar: '오른쪽 사이드바 숨기기',
    showRightSidebar: '오른쪽 사이드바 보기',
    muteHaptics: '햅틱 음소거',
    unmuteHaptics: '햅틱 켜기',
    openSettings: '설정 열기',
    openStarmap: '메모리 그래프 열기',
    openKeybinds: '키보드 단축키',
    layoutEditor: '레이아웃 편집기',
    layoutEditorTitle: '레이아웃 편집기 — Cmd/Ctrl+클릭으로 레이아웃 초기화',
    minimize: '최소화',
    maximize: '최대화',
    closeWindow: '닫기'
  },
  keybinds: {
    title: '키보드 단축키',
    subtitle: open => `단축키를 클릭하면 다시 바인딩됩니다 · ${open}을(를) 누르면 이 패널이 다시 열립니다.`,
    search: '단축키 검색…',
    rebind: '다시 바인딩',
    reset: '기본값으로 재설정',
    resetAll: '모두 재설정',
    pressKey: '키를 누르세요…',
    set: '설정됨',
    conflictWith: label => `“${label}”에 추가로 바인딩됨`,
    categories: {
      composer: '컴포저',
      profiles: '프로필',
      session: '세션',
      navigation: '탐색',
      view: '보기'
    },
    actions: {
      'keybinds.openPanel': '키보드 단축키 열기',
      'nav.commandPalette': '명령 팔레트 열기',
      'nav.commandCenter': '명령 센터 열기',
      'nav.settings': '설정 열기',
      'nav.profiles': '프로필 열기',
      'nav.skills': '스킬 열기',
      'nav.messaging': '메시징 열기',
      'nav.artifacts': '아티팩트 열기',
      'nav.cron': '예약된 작업 열기',
      'nav.agents': '에이전트 열기',
      'session.new': '새 세션',
      'session.newTab': '새 세션 탭',
      'session.newWindow': '새 창',
      'session.next': '다음 세션',
      'session.prev': '이전 세션',
      'session.slot.1': '최근 세션 1로 전환',
      'session.slot.2': '최근 세션 2로 전환',
      'session.slot.3': '최근 세션 3로 전환',
      'session.slot.4': '최근 세션 4로 전환',
      'session.slot.5': '최근 세션 5로 전환',
      'session.slot.6': '최근 세션 6로 전환',
      'session.slot.7': '최근 세션 7로 전환',
      'session.slot.8': '최근 세션 8로 전환',
      'session.slot.9': '최근 세션 9로 전환',
      'session.focusSearch': '세션 검색',
      'session.togglePin': '현재 세션 고정/고정 해제',
      'workspace.newWorktree': '새 워크트리',
      'composer.focus': '입력창 포커스',
      'composer.modelPicker': '모델 선택기 열기',
      'composer.voice': '음성 대화 시작/중지',
      'view.toggleSidebar': '세션 사이드바 전환',
      'view.toggleRightSidebar': '파일 브라우저 전환',
      'view.toggleReview': '검토 창 전환',
      'view.showFiles': '파일 브라우저 표시',
      'view.showTerminal': '터미널 전환',
      'view.newTerminal': '새 터미널',
      'view.nextTerminal': '다음 터미널',
      'view.prevTerminal': '이전 터미널',
      'view.closeTerminal': '터미널 닫기',
      'view.terminalSelection': '터미널 선택 항목을 컴포저로 보내기',
      'view.closeTab': '탭 닫기',
      'view.reopenTab': '닫은 탭 다시 열기',
      'view.flipPanes': '사이드바 위치 바꾸기',
      'appearance.toggleMode': '라이트/다크 전환',
      'profile.default': '기본 프로필로 전환',
      'profile.switch.1': '프로필 1로 전환',
      'profile.switch.2': '프로필 2로 전환',
      'profile.switch.3': '프로필 3로 전환',
      'profile.switch.4': '프로필 4로 전환',
      'profile.switch.5': '프로필 5로 전환',
      'profile.switch.6': '프로필 6로 전환',
      'profile.switch.7': '프로필 7로 전환',
      'profile.switch.8': '프로필 8로 전환',
      'profile.switch.9': '프로필 9로 전환',
      'profile.switch.10': '프로필 10로 전환',
      'profile.switch.11': '프로필 11로 전환',
      'profile.switch.12': '프로필 12로 전환',
      'profile.switch.13': '프로필 13로 전환',
      'profile.switch.14': '프로필 14로 전환',
      'profile.switch.15': '프로필 15로 전환',
      'profile.switch.16': '프로필 16으로 전환',
      'profile.switch.17': '프로필 17로 전환',
      'profile.switch.18': '프로필 18로 전환',
      'profile.next': '다음 프로필',
      'profile.prev': '이전 프로필',
      'profile.toggleAll': '전체 프로필 보기 전환',
      'profile.create': '프로필 만들기',
      'composer.send': '메시지 보내기',
      'composer.newline': '줄바꿈 삽입',
      'composer.steer': '실행 중인 턴 조정',
      'composer.queue': '메시지 대기열 추가',
      'composer.sendQueued': '다음 대기 턴 보내기',
      'composer.mention': '파일, 폴더, URLs 참조',
      'composer.slash': '슬래시 명령 팔레트',
      'composer.help': '빠른 도움말',
      'composer.history': '팝오버 / 기록 순환',
      'composer.cancel': '팝오버 닫기 · 실행 중단'
    }
  },
  language: {
    label: '언어',
    description: '데스크톱 인터페이스 언어를 선택하세요.',
    saving: '언어 저장 중…',
    saveError: '언어 업데이트 실패',
    switchTo: '언어 변경',
    searchPlaceholder: '언어 검색…',
    noResults: '언어를 찾을 수 없습니다'
  },
  settings: {
    closeSettings: '설정 닫기',
    exportConfig: '설정 내보내기',
    importConfig: '설정 가져오기',
    resetToDefaults: '기본값으로 초기화',
    resetConfirm: '모든 설정을 OpenAmer 기본값으로 초기화할까요?',
    exportFailed: '내보내기 실패',
    resetFailed: '초기화 실패',
    nav: {
      providers: '공급자',
      providerAccounts: '계정',
      providerApiKeys: 'API 키',
      providerCustomEndpoints: '사용자 지정 엔드포인트',
      gateway: '게이트웨이',
      apiKeys: '도구 및 키',
      keybinds: '키보드 단축키',
      keysTools: '도구',
      keysSettings: '설정',
      mcp: 'MCP',
      archivedChats: '보관된 채팅',
      about: '정보',
      billing: '결제',
      notifications: '알림',
      plugins: '플러그인',
      groups: {
        chat: '채팅 및 답변',
        connect: '액세스 및 키',
        behavior: '동작',
        surface: '인터페이스',
        system: '시스템'
      },
      appearanceViews: {
        display: '디스플레이',
        language: '언어',
        pet: '컴패니언',
        theme: '테마'
      },
      modelViews: {
        main: '주 모델',
        fallback: '대체 모델',
        auxiliary: '보조 모델',
        subagents: '하위 에이전트',
        moa: '에이전트 혼합'
      }
    },
    plugins: {
      title: '데스크톱 플러그인',
      blurb:
        '이 앱에 로드된 UI 확장 기능 — 빌드에 포함되거나 데스크톱 플러그인 폴더에 넣은 것(OpenAmer가 작성한 것 포함). 비활성화하면 플러그인이 즉시 언로드되며 재시작 후에도 유지됩니다.',
      count: n => `${n} 설치됨`,
      openFolder: '플러그인 폴더 열기',
      rescan: '다시 검사',
      reveal: '파일 관리자에서 보기',
      enable: '사용',
      disable: '사용 안 함',
      failed: '실패',
      empty: '아직 설치된 데스크톱 플러그인이 없습니다.',
      kinds: {
        bundled: '내장',
        disk: '디스크에 있음',
        runtime: '런타임'
      },
      manage: '에이전트 플러그인 관리'
    },
    notifications: {
      title: '알림',
      intro:
        '네이티브 데스크톱 알림으로, 앱 내 토스트와 별개입니다. 기기 로컬 설정이므로 각 컴퓨터가 자체 설정을 유지합니다.',
      enableAll: '알림 사용',
      enableAllDesc: '마스터 스위치입니다. 끄면 아래 모든 알림이 꺼집니다.',
      focusedHint: '완료 알림은 OpenAmer가 백그라운드에 있을 때만 표시됩니다.',
      kinds: {
        approval: {
          label: '승인 필요',
          description: '명령이 승인 또는 거부를 기다리고 있습니다.'
        },
        input: {
          label: '입력 필요',
          description: 'OpenAmer가 질문했거나 비밀번호 또는 시크릿이 필요합니다.'
        },
        turnDone: {
          label: '응답 준비됨',
          description: 'OpenAmer가 백그라운드에 있는 동안 턴이 완료되었습니다.'
        },
        turnError: {
          label: '턴 실패',
          description: '턴이 오류로 종료되었습니다.'
        },
        backgroundDone: {
          label: '백그라운드 작업 완료',
          description: '백그라운드 터미널 명령이 완료되었습니다.'
        },
        credits: {
          label: '크레딧 알림',
          description: '크레딧 액세스가 일시 중지되거나 복원되었습니다.'
        }
      },
      test: '테스트 알림 보내기',
      testTitle: 'OpenAmer',
      testBody: '알림이 정상 작동합니다.',
      testSent: '테스트를 보냈습니다. 아무것도 표시되지 않으면 OS 알림 권한과 집중 모드/방해 금지를 확인하세요.',
      testUnsupported: '이 시스템은 기본 알림을 지원하지 않습니다.',
      completionSoundTitle: '완료 소리',
      completionSoundDesc: '에이전트 턴이 끝나면 재생됩니다. 여기서 프리셋을 선택하고 미리 들어보세요.',
      completionSoundPreview: '미리 듣기'
    },
    sections: {
      model: '모델',
      chat: '채팅',
      appearance: '모양',
      workspace: '워크스페이스',
      safety: '보안',
      memory: '메모리 및 컨텍스트',
      voice: '음성',
      advanced: '고급'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop 정보',
      config: '설정 검색...',
      gateway: '게이트웨이 연결...',
      keys: 'API 키 검색...',
      mcp: 'MCP 서버 검색...',
      sessions: '보관된 세션 검색...'
    },
    modeOptions: {
      light: {
        label: '라이트',
        description: '밝은 화면'
      },
      dark: {
        label: '다크',
        description: '눈부심이 적은 화면'
      },
      system: {
        label: '시스템',
        description: 'OS 설정 따르기'
      }
    },
    appearance: {
      title: '모양',
      intro: '데스크톱 전용 표시 환경설정입니다. 모드는 밝기를, 테마는 강조 팔레트와 채팅 표면 스타일을 제어합니다.',
      colorMode: '색상 모드',
      colorModeDesc: '고정 모드를 선택하거나 OpenAmer가 시스템 설정을 따르게 하세요.',
      toolViewTitle: '도구 호출 표시',
      toolViewDesc: '제품은 도구의 원시 데이터를 숨기고, 기술은 전체 입출력을 보여줍니다.',
      uiScaleTitle: 'UI 배율',
      uiScaleDesc: (percent: number) =>
        `앱 전체의 텍스트와 컨트롤 크기를 조절합니다. Cmd/Ctrl + +, -, 0도 작동합니다. 현재: ${percent}%.`,
      translucencyTitle: '창 반투명도',
      translucencyDesc: '전체 창을 통해 데스크톱이 보입니다. macOS와 Windows 전용.',
      backdropTitle: '채팅 배경',
      backdropDesc: '대화 뒤의 희미한 석상 이미지.',
      embedsTitle: '인라인 임베드',
      embedsDesc:
        '풍부한 미리보기는 타사 사이트(YouTube, X 등)에서 로드됩니다. 묻기는 허용할 때까지 자리표시자를 보여주고, 항상은 자동 로드하며, 끔은 일반 링크를 유지합니다.',
      embedsAsk: '묻기',
      embedsAlways: '항상',
      embedsOff: '끔',
      embedsReset: (count: number) => `재설정 ${count} 허용됨 ${count === 1 ? '서비스' : '서비스'}`,
      product: '제품',
      productDesc: '간결한 요약이 있는 친절한 도구 활동.',
      technical: '기술',
      technicalDesc: '원시 인수/결과와 저수준 세부정보를 포함합니다.',
      themeTitle: '테마',
      themeDesc: '데스크톱 팔레트 전용. 선택한 모드가 위에 적용됩니다.',
      themeProfileNote: profile => `${profile} 프로필에 저장됨 — 각 프로필은 자체 테마를 유지합니다.`,
      installTitle: 'VS Code에서 설치',
      installDesc:
        '마켓플레이스 확장 ID(예: dracula-theme.theme-dracula)를 붙여넣으면 색 테마가 데스크톱 팔레트로 변환됩니다.',
      installPlaceholder: '게시자.확장',
      installButton: '설치',
      installing: '설치 중…',
      installError: '해당 테마를 설치할 수 없습니다.',
      installed: name => `“${name}” 설치됨.`,
      removeTheme: '테마 제거',
      importedBadge: '가져옴',
      pet: {
        title: '펫',
        intro:
          'OpenAmer가 하는 일에 반응하며 앱 위에 떠다니는 애니메이션 petdex 마스코트를 입양하세요 — 도구 실행 중에는 달리고, 성공하면 축하하고, 오류가 나면 시무룩해집니다.',
        restartHint:
          '펫을 사용하려면 빠르게 재시작해야 합니다 — 실행 중인 앱이 이 기능이 추가되기 전에 시작되었습니다. OpenAmer를 종료하고 다시 연 뒤 여기로 돌아오세요.',
        on: '켜기',
        off: '끄기',
        scaleTitle: '크기',
        scaleDesc: '떠다니는 마스코트 크기를 조절합니다. 모든 곳에 즉시 적용됩니다.',
        roamTitle: '돌아다니기',
        roamDesc: '유휴 상태일 때 펫이 창을 스스로 돌아다니게 합니다.',
        chooseTitle: '펫 선택',
        chooseDesc: '하나를 선택하면 (필요한 경우) 설치되고 활성화됩니다.',
        searchPlaceholder: '펫 검색…',
        unreachable: 'petdex 갤러리에 연결할 수 없습니다. 연결을 확인하고 이 페이지를 다시 여세요.',
        noMatch: query => `"${query}"에 일치하는 펫이 없습니다.`,
        installedTag: '설치됨',
        generatedTag: '생성됨',
        countCapped: (cap, total) => `${cap}개 중 ${total}개 표시 중 — 입력하여 좁히세요.`,
        count: n => `${n}개 펫 ${n === 1 ? '펫' : '펫'}.`,
        uninstall: name => `${name} 제거`,
        delete: name => `${name} 삭제`,
        deleteTitle: name => `${name} 삭제할까요?`,
        deleteBody: '이 펫을 영구 삭제하며 다시 설치할 수 없습니다.',
        deleteConfirm: '삭제',
        rename: name => `${name} 이름 변경`,
        renameTitle: '펫 이름 변경',
        renamePlaceholder: '펫 이름 지정',
        renameSave: '저장',
        exportPet: name => `${name} 내보내기`,
        adoptFailed: slug => `${slug} 입양할 수 없습니다`,
        uninstallFailed: slug => `${slug} 제거할 수 없습니다`,
        renameFailed: slug => `${slug} 이름을 변경할 수 없습니다`,
        exportFailed: slug => `${slug} 내보낼 수 없습니다`,
        noneAvailable: '지금 켤 수 있는 펫이 없습니다.',
        turnOnFailed: '펫을 켤 수 없습니다.',
        turnOffFailed: '펫을 끌 수 없습니다.'
      },
      themeDescriptions: {
        cyberpunk: '검정 배경의 네온 그린 — 매트릭스 터미널',
        ember: '따뜻한 크림슨과 브론즈 — 대장간 분위기',
        midnight: '시원한 악센트가 있는 깊은 파랑-보라',
        mono: '깨끗한 그레이스케일 — 최소화 및 집중',
        openamer: '유리 같은 중성 색상에 OpenAmer 파랑 악센트',
        'openamer-2026': '중성 회색, 거의 검은 액션, 필 컴포저 — 2026 표준',
        slate: '시원한 슬레이트 블루 — 집중된 개발자 테마',
        'openamer-2027': '겹겹이 쌓인 종이 캔버스, 흑요석처럼 어두운 톤, 하나의 푸른 신호 — 2027 표준'
      },
      themeSearchPlaceholder: '테마 또는 VS Code Marketplace 검색…',
      themeMarketplaceTag: 'VS Code Marketplace에서'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer 데스크톱',
      version: value => `버전 ${value}`,
      versionUnavailable: '버전 알 수 없음',
      updates: '업데이트',
      checkNow: '지금 확인',
      checking: '확인 중…',
      seeWhatsNew: '새 소식 보기',
      updateNow: '지금 업데이트',
      releaseNotes: '릴리스 노트',
      onLatest: '최신 버전입니다.',
      installing: '업데이트를 설치하는 중입니다.',
      cantUpdate: '이 빌드는 앱 내부에서 자체 업데이트를 할 수 없습니다.',
      cantReach: '업데이트 서버에 연결할 수 없습니다.',
      tapCheck: '업데이트를 확인하려면 "지금 확인"을 누르세요.',
      updateReady: count =>
        `새 업데이트가 준비되었습니다 (${count}개 변경 사항 ${count === 1 ? '변경' : '변경'} 포함).`,
      lastChecked: age => `마지막 확인: ${age}`,
      justNowSuffix: ' · 방금',
      automaticUpdates: '자동 업데이트',
      automaticUpdatesDesc: 'OpenAmer가 백그라운드에서 자동으로 업데이트를 확인하고 준비되면 알려줍니다.',
      branchCommit: (branch, commit) => `브랜치 ${branch} · 커밋 ${commit}`,
      never: '안 함',
      justNow: '방금',
      minAgo: count => `${count}분 전`,
      hoursAgo: count => `${count}시간 전`,
      daysAgo: count => `${count}일 전`
    },
    config: {
      none: '없음',
      noneParen: '(없음)',
      builtinOnly: '내장만',
      notSet: '설정 안 됨',
      commaSeparated: '쉼표로 구분된 값',
      loading: 'OpenAmer 구성 로드 중...',
      emptyTitle: '구성할 항목 없음',
      emptyDesc: '이 섹션에는 조정할 설정이 없습니다.',
      failedLoad: '설정을 로드하지 못했습니다',
      autosaveFailed: '자동 저장 실패',
      imported: '구성 가져옴',
      invalidJson: '잘못된 구성 JSON',
      keepAwakeTitle: '컴퓨터 깨어 있게 유지',
      keepAwakeDesc: '장시간 또는 야간 실행이 계속되도록 이 컴퓨터의 절전을 막습니다. 화면은 어두워질 수 있습니다.'
    },
    credentials: {
      pasteKey: '키 붙여넣기',
      pasteLabelKey: label => `${label} 키 붙여넣기`,
      optional: '선택 사항',
      enterValueFirst: '먼저 값을 입력하세요.',
      couldNotSave: '자격 증명을 저장하지 못했습니다.',
      remove: '제거',
      getKey: '키 받기',
      saving: '저장 중'
    },
    envActions: {
      actionsFor: label => `${label}에 대한 작업`,
      credentialActions: '자격 증명 작업',
      manageInKeys: 'API 키에서 관리',
      docs: '문서',
      hideValue: '값 숨기기',
      revealValue: '값 표시',
      replace: '교체',
      set: '설정',
      clear: '지우기'
    },
    gateway: {
      loading: '게이트웨이 설정 불러오는 중...',
      unavailableTitle: '게이트웨이 설정을 사용할 수 없음',
      unavailableDesc: '데스크톱 IPC 브리지가 게이트웨이 설정을 제공하지 않습니다.',
      title: '게이트웨이 연결',
      envOverride: '환경 변수 재정의',
      intro:
        'OpenAmer Desktop은 기본적으로 자체 로컬 게이트웨이를 시작합니다. 다른 머신이나 신뢰할 수 있는 프록시 뒤에서 이미 실행 중인 OpenAmer 백엔드를 이 앱에서 제어하려면 원격 게이트웨이를 사용하세요. 아래에서 프로필을 선택해 해당 프로필에 원격 호스트를 지정하세요.',
      appliesTo: '적용 대상',
      allProfiles: '모든 프로필',
      defaultConnection: '자체 재정의가 없는 모든 프로필의 기본 연결입니다.',
      profileConnection: profile =>
        `“${profile}”이(가) 활성 프로필일 때만 사용되는 연결입니다. 재정의를 제거하려면 기본 게이트웨이 사용을 선택하세요.`,
      envOverrideTitle: '환경 변수가 이 데스크톱 세션을 제어하고 있습니다.',
      envOverrideDesc:
        '아래 저장된 설정을 사용하려면 OPENAMER_DESKTOP_REMOTE_URL 및 OPENAMER_DESKTOP_REMOTE_TOKEN을 해제하세요.',
      modeTitle: '연결 모드',
      localTitle: '로컬 게이트웨이',
      localDesc: 'localhost에서 비공개 OpenAmer 백엔드를 시작합니다. 기본값이며 오프라인에서도 작동합니다.',
      inheritTitle: '기본 게이트웨이 사용',
      inheritDesc: '이 프로필의 재정의를 제거하고 기본 연결을 사용하세요.',
      remoteTitle: '원격 게이트웨이',
      remoteDesc: '이 데스크톱 셸을 원격 OpenAmer 백엔드에 연결합니다.',
      remoteAuthHint:
        '호스팅 게이트웨이는 OAuth 또는 사용자 이름과 비밀번호를 사용하며, 자체 호스팅 게이트웨이는 세션 토큰을 사용할 수 있습니다.',
      cloudTitle: 'OpenAmer 클라우드',
      cloudDesc: 'OpenAmer Cloud에 한 번 로그인하고 계정의 에이전트 중에서 선택하세요. URL을 붙여넣을 필요가 없습니다.',
      cloudSignInTitle: 'OpenAmer 클라우드',
      cloudSignIn: 'OpenAmer Cloud에 로그인',
      cloudSignedIn: 'OpenAmer Cloud에 로그인됨',
      cloudNeedsSignIn: 'OpenAmer Cloud에 로그인하여 계정의 에이전트를 찾아보세요.',
      cloudSignedInDesc: '로그인되었습니다. 아래에서 에이전트를 선택하세요. 세션은 자동으로 갱신됩니다.',
      cloudAgentsTitle: '내 에이전트',
      cloudOrgPickerTitle: '조직 선택',
      cloudOrgSelect: '선택',
      cloudOrgChange: '조직 변경',
      cloudOrgRole: role => `역할: ${role}`,
      cloudLoadingAgents: '에이전트 불러오는 중…',
      cloudNoAgents: {
        before: '이 계정에서 에이전트를 찾을 수 없습니다. 다음에서 생성하세요: ',
        linkText: 'OpenAmer 포털',
        after: ', 그런 다음 새로 고침하세요.'
      },
      cloudRefresh: '새로 고침',
      cloudConnect: '연결',
      cloudConnecting: '연결 중…',
      cloudDiscoverFailed: 'OpenAmer 클라우드 에이전트를 불러올 수 없습니다',
      cloudConnectFailed: '해당 에이전트에 연결할 수 없습니다',
      cloudSignInFailed: 'OpenAmer 클라우드 로그인에 실패했습니다',
      cloudSignedOutTitle: 'OpenAmer 클라우드에서 로그아웃되었습니다',
      cloudSignedOutMessage: 'OpenAmer 클라우드 세션을 지웠습니다.',
      cloudConnectedTitle: '연결됨',
      cloudConnectedPill: '연결됨',
      cloudConnectedTo: name => `${name}에 연결됨.`,
      cloudAgentProvisioning: '프로비저닝 중…',
      cloudStatusLabel: status => `상태: ${status}`,
      remoteUrlTitle: '원격 URL',
      remoteUrlDesc: '원격 대시보드 백엔드의 기본 URL입니다. 경로 접두사를 지원합니다(예: /openamer).',
      probing: '이 게이트웨이의 인증 방식을 확인하는 중…',
      probeError: '아직 이 게이트웨이에 연결할 수 없습니다. URL을 확인하세요 — 응답하면 인증 방식이 표시됩니다.',
      signedIn: '로그인됨',
      signIn: '로그인',
      signOut: '로그아웃',
      signInWith: provider => `${provider}로 로그인`,
      authTitle: '인증',
      authSignedInPassword:
        '이 게이트웨이는 사용자 이름과 비밀번호를 사용합니다. 로그인되어 있으며 세션이 자동으로 갱신됩니다.',
      authSignedInOauth: '이 게이트웨이는 OAuth를 사용합니다. 로그인되어 있으며 세션이 자동으로 갱신됩니다.',
      authNeedsPassword:
        '이 게이트웨이는 사용자 이름과 비밀번호를 사용합니다. 이 데스크톱 앱을 승인하려면 로그인하세요.',
      authNeedsOauth: provider =>
        `이 게이트웨이는 OAuth를 사용합니다. 이 데스크톱 앱을 승인하려면 ${provider}로 로그인하세요.`,
      tokenTitle: '세션 토큰',
      tokenDesc: 'REST 및 WebSocket 액세스에 사용되는 대시보드 세션 토큰입니다. 저장된 토큰을 유지하려면 비워 두세요.',
      existingToken: value => `기존 토큰 ${value}`,
      savedToken: '저장됨',
      pasteSessionToken: '세션 토큰 붙여넣기',
      testRemote: '원격 테스트',
      saveForRestart: '다음 재시작용으로 저장',
      saveAndReconnect: '저장 후 다시 연결',
      diagnostics: '진단',
      diagnosticsDesc: '파일 관리자에서 desktop.log 표시 — 게이트웨이가 시작되지 않을 때 유용합니다.',
      openLogs: '로그 열기',
      incompleteTitle: '원격 게이트웨이 설정 불완전',
      incompleteSignIn: '원격으로 전환하기 전에 원격 URL을 입력하고 로그인하세요.',
      incompleteToken: '원격으로 전환하기 전에 원격 URL과 세션 토큰을 입력하세요.',
      incompleteSignInTest: '테스트하기 전에 원격 URL을 입력하고 로그인하세요.',
      incompleteTokenTest: '테스트하기 전에 원격 URL과 세션 토큰을 입력하세요.',
      enterUrlFirst: '먼저 원격 URL을 입력하세요.',
      restartingTitle: '게이트웨이 연결 다시 시작 중',
      savedTitle: '게이트웨이 설정 저장됨',
      restartingMessage: 'OpenAmer Desktop이 저장된 설정으로 다시 연결합니다 — 셸은 열린 상태로 유지됩니다.',
      savedMessage: '다음 재시작용으로 저장됨',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}에 연결됨`,
      reachableTitle: '원격 게이트웨이 연결 가능',
      signedOutTitle: '로그아웃됨',
      signedOutMessage: '원격 게이트웨이 세션을 지웠습니다.',
      failedLoad: '게이트웨이 설정을 불러오지 못했습니다',
      signInFailed: '로그인 실패',
      signOutFailed: '로그아웃 실패',
      testFailed: '원격 게이트웨이 테스트 실패',
      applyFailed: '게이트웨이 설정을 적용하지 못했습니다',
      saveFailed: '게이트웨이 설정을 저장하지 못했습니다',
      sshTitle: 'SSH로 연결',
      sshDesc:
        'OpenAmer는 SSH를 통해 원격에서 실행되어 이 앱으로 터널링됩니다. 직접 시작하거나 노출할 필요가 없습니다. 호스트에 키 기반 SSH 액세스가 되어 있어야 합니다.',
      sshTrustHint: '처음 제시된 호스트 키를 신뢰하고 고정합니다. 이후 변경되면 연결이 거부됩니다.',
      sshHostTitle: '호스트',
      sshHostDesc: 'user@host 또는 ~/.ssh/config의 Host 별칭.',
      sshHostPick: '호스트 선택…',
      sshHostPickTitle: '호스트',
      sshHostPickDesc: '~/.ssh/config의 Host 별칭 또는 직접 입력하려면 사용자 지정.',
      sshHostCustom: '사용자 지정(직접 입력)…',
      sshUserTitle: '사용자',
      sshUserDesc: '비워 두면 ~/.ssh/config 또는 현재 사용자.',
      sshUserPlaceholder: '~/.ssh/config에서',
      sshPortTitle: '포트',
      sshPortDesc: '비워 두면 22 또는 ~/.ssh/config의 포트를 사용합니다.',
      sshKeyTitle: 'ID 파일',
      sshKeyDesc: '개인 키 경로. 비워 두면 ssh-agent 또는 ~/.ssh/config를 사용합니다.',
      sshOpenAmerPathTitle: 'OpenAmer 경로(선택 사항)',
      sshOpenAmerPathDesc: '원격 openamer 바이너리의 전체 경로. 비워 두면 자동 감지합니다.',
      sshOpenAmerPathPlaceholder: '자동 감지',
      sshTestConnection: 'SSH 테스트',
      sshConnect: '연결',
      sshButtonsHint: '저장은 다음 실행 시 적용됩니다. 연결을 누르면 지금 다시 연결합니다.',
      sshReachable: (host, platform) => `연결 가능: ${host} (${platform}) — OpenAmer 발견됨`,
      sshIncompleteHost: '연결하기 전에 SSH 호스트를 입력하세요.',
      sshErrUnreachable: 'SSH로 해당 호스트에 연결할 수 없습니다. 호스트, 포트 및 네트워크를 확인하세요.',
      sshErrAuth:
        'SSH 인증에 실패했습니다. 키를 ssh-agent에 로드(ssh-add)하거나 ~/.ssh/config에 IdentityFile을 설정하세요. OpenAmer는 ssh를 비대화식으로 실행합니다.',
      sshErrHostKey:
        '마지막 연결 이후 호스트 키가 변경되었습니다. 예상된 변경인지 확인한 후 ssh-keygen -R <host>를 실행하고 다시 연결하세요.',
      sshErrNotInstalled:
        '원격 호스트에 OpenAmer가 설치되어 있지 않습니다. 해당 호스트에 설치하거나(curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) OpenAmer 경로를 설정하세요.',
      sshErrPlatform:
        '지원되지 않는 원격 플랫폼입니다. OpenAmer Desktop SSH 모드는 Linux, macOS, Windows 원격 호스트를 지원합니다.',
      sshErrTimeout: 'SSH 연결 시간이 초과되었습니다. 호스트에 연결할 수 없거나 절전 상태일 수 있습니다.',
      sshErrUpdateRequired: 'Desktop SSH로 연결하기 전에 원격 호스트의 OpenAmer를 업데이트하세요.',
      sshErrUnknown: 'SSH 연결에 실패했습니다.'
    },
    keys: {
      loading: 'API 키와 자격 증명을 불러오는 중...',
      failedLoad: 'API 키를 불러오지 못했습니다',
      empty: '이 카테고리에는 아직 구성된 항목이 없습니다.'
    },
    mcp: {
      loading: 'MCP 서버 로드 중...',
      failedLoad: 'MCP 구성을 불러오지 못했습니다',
      nameRequiredTitle: '이름 필요',
      nameRequiredMessage: '이 MCP 서버에 구성 키를 지정하세요.',
      objectRequired: '서버 구성은 JSON 객체여야 합니다',
      invalidJson: '잘못된 MCP JSON',
      saveFailed: '저장 실패',
      removeFailed: '제거 실패',
      gatewayUnavailableTitle: '게이트웨이 사용 불가',
      gatewayUnavailableMessage: 'MCP를 다시 로드하기 전에 게이트웨이를 다시 연결하세요.',
      reloadedTitle: 'MCP 도구 다시 로드됨',
      reloadedMessage: '새 도구 스키마는 새 턴에 적용됩니다.',
      reloadFailed: 'MCP 다시 로드 실패',
      savedTitle: 'MCP 서버 저장됨',
      savedMessage: name => `${name}은(는) MCP 다시 로드 후 적용됩니다.`,
      newServer: '새 서버',
      reload: 'MCP 다시 로드',
      reloading: '다시 로드 중...',
      emptyTitle: 'MCP 서버 없음',
      emptyDesc: 'MCP 도구를 노출하려면 stdio 또는 HTTP 서버를 추가하세요.',
      disabled: '비활성화됨',
      editServer: '서버 편집',
      name: '이름',
      serverJson: '서버 JSON',
      remove: '제거',
      saveServer: '서버 저장',
      test: '연결 테스트',
      testing: '테스트 중...',
      testOk: count => `연결됨 — ${count}개 도구 ${count === 1 ? '도구' : '도구'} 사용 가능`,
      testFailed: '연결 실패',
      enableServer: name => `${name} 활성화`,
      disableServer: name => `${name} 비활성화`,
      serverEnabled: name => `${name} 활성화됨 — 새 세션에 적용됩니다.`,
      serverDisabled: name => `${name} 비활성화됨 — 새 세션에 적용됩니다.`,
      toggleFailed: name => `${name} 전환 실패`,
      tabServers: '서버',
      tabCatalog: '카탈로그',
      catalogLoading: 'MCP 카탈로그 로드 중...',
      catalogLoadFailed: 'MCP 카탈로그 로드 실패',
      catalogEmpty: '사용 가능한 카탈로그 항목이 없습니다.',
      catalogInstalled: '설치됨',
      catalogEnabled: '활성화됨',
      catalogNeedsInstall: '빌드 필요',
      catalogInstall: '설치',
      catalogInstalling: '설치 중...',
      catalogInstallStarted: name => `설치 중 ${name}... 완료 후 새 세션에 적용됩니다.`,
      catalogInstallFailed: name => `${name} 설치 실패`,
      catalogEnvPrompt: name => `${name}에 자격 증명이 필요합니다`,
      catalogEnvRequired: '설치 전에 필수 값을 입력하세요.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} 활성화됨`,
      statusConnecting: '연결 중…',
      statusNeedsAuth: '인증 필요',
      statusError: '오류',
      statusOff: '꺼짐',
      allServers: '모든 서버',
      authenticatedTitle: '인증됨',
      authenticatedMessage: (server, count) => `${server}: ${count} 도구`,
      waitingForBrowser: '브라우저 대기 중…',
      authenticate: '인증',
      unsavedConnect: '저장되지 않음 — 연결하려면 mcp.json을 저장하세요.',
      enableTool: tool => `사용 ${tool}`,
      disableTool: tool => `사용 안 함 ${tool}`,
      noOutput: '아직 출력이 없습니다.'
    },
    model: {
      loading: '모델 구성 불러오는 중...',
      appliesDesc: '새 세션에 적용됩니다. 작성기의 모델 선택기로 활성 채팅을 즉시 전환하세요.',
      provider: '제공자',
      model: '모델',
      applying: '적용 중...',
      defaultsLabel: '기본값',
      reasoning: '추론',
      reasoningOff: '끔',
      defaultsFailed: '모델 기본값을 저장하지 못했습니다',
      auxiliaryTitle: '보조 모델',
      resetAllToMain: '모두 기본 모델로 재설정',
      auxiliaryDesc: '도우미 작업은 기본적으로 기본 모델에서 실행됩니다. 작업에 전용 모델을 지정해 재정의하세요.',
      setToMain: '기본 모델로 설정',
      change: '변경',
      autoUseMain: '자동 · 기본 모델 사용',
      providerDefault: '(제공자 기본값)',
      fallbackAdd: '대체 추가',
      fallbackEmpty: '대체 모델 없음 — 기본 모델이 실패하지 않으면 기본 모델 사용.',
      notInCatalog: '이 공급자의 모델 목록에 없음 — 호출이 백업으로 대체될 수 있음.',
      tasks: {
        vision: {
          label: '비전',
          hint: '이미지 분석'
        },
        web_extract: {
          label: '웹 추출',
          hint: '페이지 요약'
        },
        compression: {
          label: '압축',
          hint: '컨텍스트 압축'
        },
        skills_hub: {
          label: '스킬 허브',
          hint: '스킬 검색'
        },
        approval: {
          label: '승인',
          hint: '스마트 자동 승인'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP 도구 라우팅'
        },
        title_generation: {
          label: '제목 생성',
          hint: '세션 제목'
        },
        curator: {
          label: '큐레이터',
          hint: '스킬 사용 검토'
        }
      },
      moaDesc:
        'Mixture of Agents 공급자 아래에 모델로 표시되는 명명된 프리셋을 구성합니다. 집계기는 실행 모델이며, 도구 루프의 모든 단계에서 실행되고 대부분의 실행 비용은 공급자에게 청구됩니다.',
      staleAux: (count, names, provider) =>
        `${count} 보조 작업${count === 1 ? '' : 's'} (${names}) 여전히 ${provider}에서 실행됩니다, 메인 모델이 아닙니다.`,
      otherProviders: '다른 공급자',
      setDefault: '기본값 설정',
      addPreset: '프리셋 추가',
      addReference: '참조 모델 추가',
      aggregator: '집계기'
    },
    providers: {
      connectAccount: '계정 연결',
      haveApiKey: '대신 API 키가 있나요?',
      intro: '구독으로 로그인하세요 — 복사할 API 키가 없습니다. OpenAmer가 앱 안에서 브라우저 로그인을 실행합니다.',
      connected: '연결됨',
      collapse: '접기',
      connectAnother: '다른 공급자 연결',
      otherProviders: '기타 공급자',
      disconnect: '연결 해제',
      disconnectInTerminal: '연결 해제 (터미널에서 제거 명령 실행)',
      removeConfirm: provider => `${provider} 제거할까요?`,
      removeExternalGeneric: provider => `${provider} — 자체 CLI로 관리됩니다. 그곳에서 제거하세요.`,
      removeKeyManaged: provider => `${provider} — API 키로 설정됩니다. API 키에서 제거하세요.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} 연결을 끊을까요? 자격 증명을 지우기 위해 터미널에서 "${command}"을 실행합니다.`,
      removeTerminalRunning: provider => `터미널에서 ${provider} 연결 끊기 실행 중…`,
      removedTitle: '계정 제거됨',
      removedMessage: provider => `${provider} 제거됨.`,
      failedRemove: provider => `${provider} 제거할 수 없음`,
      noProviderKeys: '사용 가능한 공급자 API 키가 없습니다.',
      searchKeys: '공급자 검색…',
      noKeysMatch: '검색과 일치하는 공급자가 없습니다.',
      localEndpoint: {
        title: '로컬 / 사용자 지정 엔드포인트',
        description: 'OpenAmer을 모든 OpenAI 호환 엔드포인트(Zyphra, vLLM, llama.cpp, Ollama 등)에 연결하세요.'
      },
      loading: '제공자 로드 중...'
    },
    sessions: {
      loading: '보관된 세션 불러오는 중…',
      archivedTitle: '보관된 세션',
      archivedIntro:
        '보관된 채팅은 사이드바에서 숨겨지지만 모든 메시지는 유지됩니다. 사이드바에서 채팅을 Ctrl/⌘-클릭해 보관하세요.',
      emptyArchivedTitle: '보관된 채팅 없음',
      emptyArchivedDesc: '채팅을 보관하면 여기에 숨겨집니다.',
      unarchive: '보관 해제',
      deletePermanently: '영구 삭제',
      messages: count => `${count} ${count === 1 ? '메시지' : '메시지'}`,
      restored: '복원됨',
      deleteConfirm: title => `“${title}”을(를) 영구 삭제할까요? 이 작업은 되돌릴 수 없습니다.`,
      autoArchiveTitle: '오래된 채팅 자동 보관',
      autoArchiveDesc:
        '일정 기간 손대지 않은 채팅을 자동으로 보관합니다. 고정된 채팅은 절대 보관되지 않으며, 삭제되는 것은 없습니다 — 보관된 채팅은 여기로 이동할 뿐입니다.',
      autoArchiveDaysLabel: '보관 기준',
      autoArchiveDaysUnit: '일 비활성',
      autoArchiveFailed: '자동 보관 업데이트 실패',
      defaultDirTitle: '기본 프로젝트 디렉터리',
      defaultDirDesc:
        '다른 폴더를 선택하지 않는 한 새 세션은 이 폴더에서 시작합니다. 설정하지 않으면 홈 디렉터리를 사용합니다.',
      defaultDirUpdated: '기본 프로젝트 디렉터리 업데이트됨 — 적용하려면 새 채팅(Ctrl/⌘+N)을 시작하세요',
      defaultsTo: label => `기본값은 ${label}입니다.`,
      change: '변경',
      choose: '선택',
      clear: '지우기',
      notSet: '설정 안 됨',
      failedLoad: '보관된 세션을 불러올 수 없습니다',
      unarchiveFailed: '보관 해제 실패',
      deleteFailed: '삭제 실패',
      updateDirFailed: '기본 디렉터리를 업데이트할 수 없습니다',
      clearDirFailed: '기본 디렉터리를 지울 수 없습니다'
    },
    toolsets: {
      loadingConfig: '구성 로드 중',
      savedTitle: '자격 증명 저장됨',
      savedMessage: key => `${key} 업데이트됨.`,
      removedTitle: '자격 증명 제거됨',
      removedMessage: key => `${key} 제거됨.`,
      failedSave: key => `${key} 저장 실패`,
      failedRemove: key => `${key} 제거 실패`,
      failedReveal: key => `${key} 표시 실패`,
      removeConfirm: key => `.env에서 ${key}을(를) 제거할까요?`,
      set: '설정',
      notSet: '설정 안 됨',
      selectedTitle: '공급자 선택됨',
      selectedMessage: provider => `${provider} 활성화됨.`,
      failedSelect: provider => `${provider} 선택 실패`,
      failedLoad: '도구 구성 로드 실패',
      noProviderOptions: '이 도구 세트에는 공급자 옵션이 없습니다 — 활성화하면 현재 설정으로 바로 작동합니다.',
      noProviders: '현재 이 도구 세트에 사용 가능한 공급자가 없습니다.',
      ready: '준비됨',
      needsSignIn: '로그인 필요',
      needsSetup: '설정 필요',
      openamerIncluded: 'OpenAmer 구독에 포함됨 — 활성화하려면 OpenAmer Portal에 로그인하세요.',
      openamerAuthNeededTitle: 'OpenAmer Portal 로그인',
      openamerAuthNeededMessage: provider => `${provider} 저장됨. OpenAmer Portal에 로그인해야 활성화됩니다.`,
      openamerAuthSignIn: '로그인',
      openamerAuthDoneTitle: 'OpenAmer Portal 연결됨',
      openamerAuthDoneMessage: '구독 백엔드가 활성화되었습니다.',
      openamerAuthFailed: 'OpenAmer Portal 로그인이 완료되지 않았습니다',
      noApiKeyRequired: 'API 키 필요 없음.',
      postSetupHint: step =>
        `이 백엔드는 일회성 설치(${step})가 필요합니다. 이 컴퓨터에서 실행되며 몇 분 걸릴 수 있습니다.`,
      postSetupInstalledHint: '설치됨. 문제가 있을 때만 설정을 다시 실행하세요.',
      postSetupRun: '설치 실행',
      postSetupRerun: '설치 다시 실행',
      postSetupInstalled: '설치됨',
      postSetupRunning: '설치 중…',
      postSetupStarting: '시작 중…',
      postSetupCompleteTitle: '설치 완료',
      postSetupCompleteMessage: step => `${step}개 설치됨.`,
      postSetupErrorTitle: '오류와 함께 설치 완료',
      postSetupErrorMessage: step => `${step} 로그를 확인하세요.`,
      postSetupFailed: step => `${step} 설치 실행 실패`,
      webSearchActive: backend => `검색: ${backend}`,
      webExtractActive: backend => `추출: ${backend}`,
      webCapabilityUnset: '설정 안 됨',
      webUseForSearch: '검색에 사용',
      webUseForExtract: '추출에 사용',
      webUsedForSearch: '검색 백엔드',
      webUsedForExtract: '추출 백엔드',
      webCapabilitySelectedMessage: (provider, capability) => `이제 ${provider}이 웹 ${capability}을 처리합니다.`,
      failedSelectCapability: provider => `${provider} 설정 실패`,
      loadingModels: '모델 카탈로그 로드 중…',
      modelSectionTitle: '모델',
      modelCount: count => `${count} 모델 ${count === 1 ? '모델' : '모델'}`,
      modelInUse: '사용 중',
      modelDefault: '기본',
      modelInactiveHint: '모델을 변경하려면 먼저 이 백엔드를 선택하세요.',
      modelSelectedTitle: '모델 선택됨',
      modelSelectedMessage: model => `${model}은(는) 새 세션에 적용됩니다.`,
      failedSelectModel: model => `${model} 선택 실패`,
      terminalBackend: {
        sectionTitle: '실행 백엔드',
        loading: '실행 백엔드 확인 중…',
        failedLoad: '터미널 백엔드를 불러오지 못했습니다',
        ready: '준비됨',
        needsSetup: '설정 필요',
        unavailable: '사용 불가',
        inUse: '사용 중',
        selectedTitle: '백엔드 선택됨',
        selectedMessage: backend => `이제 터미널 명령이 ${backend}을(를) 통해 실행됩니다. 새 세션에 적용됩니다.`,
        failedSelect: backend => `${backend} 선택 실패`,
        needsSetupHint: '이제 이 백엔드를 선택할 수 있습니다 — 설정이 완료될 때까지 명령이 실패합니다.'
      }
    },
    customEndpoints: {
      title: '사용자 지정 엔드포인트',
      delete: '엔드포인트 삭제',
      emptyTitle: '사용자 지정 엔드포인트 없음',
      emptyDesc: '아래에 OpenAI 호환 엔드포인트를 추가하세요.',
      providerId: '공급자 ID',
      endpointUrl: '엔드포인트 URL',
      defaultModel: '기본 모델',
      apiKey: 'API 키',
      useForNewChats: '새 채팅에 사용',
      discover: '모델 탐색',
      newEndpoint: '새 엔드포인트'
    },
    computerUse: {
      checking: '컴퓨터 사용 상태 확인 중…',
      installHint: '이 머신을 제어하려면 아래에서 cua-driver 백엔드를 설치하세요.',
      screenRecording: '화면 기록',
      driverHealth: '드라이버 상태',
      ready: '컴퓨터 사용 준비 완료. 에이전트에게 앱을 캡처하고 여기저기 클릭해 보도록 요청하세요.'
    },
    uninstall: {
      dangerZone: '위험 구역',
      confirm: '제거 확인',
      action: 'OpenAmer 제거',
      guiTitle: '채팅 GUI만 제거',
      guiDesc: '이 데스크톱 앱을 제거합니다. OpenAmer 에이전트, 설정, 채팅은 모두 유지됩니다.',
      guiConsequence: '데스크톱 채팅 GUI(이 앱과 해당 데이터)',
      liteTitle: 'GUI + 에이전트 제거, 데이터 유지',
      liteDesc: '앱과 OpenAmer 에이전트를 제거하지만, 나중에 다시 설치할 수 있도록 설정, 채팅, 비밀 정보는 유지합니다.',
      liteConsequence: '채팅 GUI 및 OpenAmer 에이전트(설정, 채팅, 비밀 정보 유지)',
      fullTitle: '모두 제거',
      fullDesc: '앱, 에이전트, 모든 사용자 데이터(설정, 채팅, 예약 작업, 비밀 정보, 로그)를 제거합니다.',
      fullConsequence: '모든 항목 - 채팅 GUI, OpenAmer 에이전트, 모든 설정, 채팅, 비밀 정보, 로그'
    },
    billingUi: {
      threshold: '임계값',
      thresholdAria: '자동 재충전 임계값',
      reloadTo: '재충전 목표',
      reloadToAria: '자동 재충전 목표 금액',
      turnOffQuestion: '자동 재충전을 끌까요?',
      turnOff: '끄기',
      disable: '비활성화',
      openVerification: '인증 페이지 열기',
      dismiss: '닫기',
      waiting: '인증 링크 대기 중…',
      verifyToContinue: '계속하려면 인증하세요',
      openPortal: '포털 열기',
      currentPlan: '현재 요금제',
      scheduled: '예약됨',
      downgrade: '다운그레이드',
      backToBilling: '결제로 돌아가기',
      plans: '요금제',
      noPlans: '지금은 변경할 수 있는 요금제가 없습니다.',
      tryAgain: '다시 시도'
    },
    memoryProvider: {
      loadFailed: error => `메모리 제공자 설정을 불러오지 못했습니다: ${error}`,
      retry: '재시도',
      loading: '메모리 제공자 설정 불러오는 중...',
      settingsTitle: label => `${label} 설정`,
      pillSet: label => `${label} 설정됨`,
      pillUnset: label => `${label} 설정 안 됨`,
      fullConfig: '전체 구성…'
    }
  },
  skills: {
    tabSkills: '스킬',
    tabToolsets: '도구',
    tabMcp: 'MCP',
    tabHub: '허브 둘러보기',
    all: '전체',
    searchSkills: '스킬 검색...',
    searchToolsets: '도구 검색...',
    refresh: '스킬 새로 고침',
    refreshing: '스킬 새로 고침 중',
    loading: '기능 로드 중...',
    noSkillsTitle: '스킬을 찾을 수 없음',
    noSkillsDesc: '더 넓게 검색하거나 다른 카테고리를 선택하세요.',
    noToolsetsTitle: '도구 세트를 찾을 수 없음',
    noToolsetsDesc: '더 넓은 검색어를 사용해 보세요.',
    noDescription: '설명 없음.',
    configured: '구성됨',
    needsKeys: '키 필요',
    visionModelHint:
      '비전은 보조 모델 구성을 사용합니다 — 이미지 지원 모델은 거기서 선택되며, 여기서 공급자별로 선택하지 않습니다.',
    visionModelLink: '설정 → 모델에서 비전 모델 선택',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} 도구 세트 활성화됨`,
    configureToolset: label => `${label} 구성`,
    toggleToolset: label => `${label} 도구 세트 전환`,
    skillsLoadFailed: '스킬 로드 실패',
    toolsetsRefreshFailed: '도구 세트 새로 고침 실패',
    skillEnabled: '스킬 활성화됨',
    skillDisabled: '스킬 비활성화됨',
    toolsetEnabled: '도구 세트 활성화됨',
    toolsetDisabled: '도구 세트 비활성화됨',
    appliesToNewSessions: name => `${name}이(가) 새 세션에 적용됩니다.`,
    failedToUpdate: name => `${name} 업데이트 실패`,
    sortMostUsed: '사용 많은 순',
    sortAlpha: '가나다순',
    sortMostUsedDesc: '↓ 사용 많은 순',
    sortLeastUsedAsc: '↑ 사용 적은 순',
    enableAll: '모두 활성화',
    disableAll: '모두 비활성화',
    disableUnused: '미사용 항목 비활성화',
    bulkUpdated: count => `새 세션을 위해 ${count} ${count === 1 ? '항목' : '항목'} 업데이트되었습니다.`,
    bulkNoChange: '변경할 사항이 없습니다.',
    usageCount: count => `${count}× 사용됨`,
    provenance: {
      agent: '학습됨',
      bundled: '내장',
      hub: '허브'
    },
    emptyNoneFound: noun => `${noun}을(를) 찾을 수 없습니다`,
    emptyNothingMatches: query => `“${query}”과(와) 일치하는 항목이 없습니다.`,
    emptyNoneAvailable: noun => `아직 ${noun}을(를) 사용할 수 없습니다.`,
    changesApplyNewSessions: '변경 사항은 새 세션에 적용됩니다.',
    skillUpdated: '스킬이 업데이트되었습니다',
    edit: '편집',
    archive: '보관',
    skillArchivedTitle: '스킬이 보관되었습니다',
    skillArchivedMessage: 'openamer curator restore로 복원할 수 있습니다.',
    hub: {
      searchPlaceholder: '스킬 허브 검색',
      search: '검색',
      searching: '검색 중...',
      connectingHubs: '스킬 허브에 연결 중...',
      connectedHubs: '연결된 허브:',
      featured: '추천 스킬',
      landingHint: '허브를 검색하여 공식 인덱스, GitHub 및 커뮤니티 소스에서 설치 가능한 스킬을 살펴보세요.',
      noResults: '허브에서 일치하는 스킬을 찾을 수 없습니다.',
      resultCount: (count, ms) =>
        `${count}개 결과 ${count === 1 ? '결과' : '결과'} ${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `시간 초과: ${sources}`,
      installed: '설치됨',
      install: '설치',
      installing: '설치 중...',
      uninstall: '제거',
      uninstalling: '제거 중...',
      updateAll: '설치된 항목 업데이트',
      updating: '업데이트 중...',
      preview: '미리보기',
      scan: '검사',
      scanning: '검사 중...',
      close: '닫기',
      files: '파일',
      noReadme: '이 스킬에는 SKILL.md 미리보기가 없습니다.',
      trust: {
        builtin: '내장',
        trusted: '신뢰됨',
        community: '커뮤니티'
      },
      verdictSafe: '안전',
      verdictCaution: '주의',
      verdictDangerous: '위험',
      policyAllow: '설치 허용됨',
      policyAsk: '설치 전 검토',
      policyBlock: '정책에 의해 설치 차단됨',
      findings: count => `${count}개 발견 사항 ${count === 1 ? '발견 사항' : '발견 사항'}`,
      noFindings: '보안 문제가 없습니다.',
      installStarted: name => `${name} 설치 중...`,
      uninstallStarted: name => `${name} 제거 중...`,
      updateStarted: '설치된 스킬 업데이트 중...',
      actionFailed: '스킬 작업 실패',
      actionLog: '작업 로그',
      loadFailed: '스킬 허브 로드 실패',
      previewFailed: '스킬 미리보기 실패',
      scanFailed: '보안 스캔 실패',
      searchFailed: '허브 검색 실패'
    },
    tabPlugins: '플러그인',
    searchPlugins: '플러그인 검색...',
    pluginsCount: n => `${n} 플러그인`,
    pluginsEmptyTitle: '플러그인을 찾을 수 없음',
    pluginsEmptyDesc:
      '위의 Git 저장소에서 하나를 설치하세요. 에이전트 플러그인은 활성화될 때까지 비활성 상태로 유지됩니다.',
    pluginsNoMatch: '검색 결과와 일치하는 플러그인이 없습니다',
    pluginsLoadFailed: '플러그인을 로드할 수 없습니다',
    pluginsInstall: '설치',
    pluginsInstallOk: name => `플러그인 "${name}" 설치됨`,
    pluginsInstallFailed: '설치 실패',
    pluginsInstallPlaceholder: '소유자/저장소 또는 https://github.com/소유자/저장소',
    pluginsRescan: '재검색',
    pluginsRescanFailed: '재검색 실패',
    pluginsStatusDisabled: '비활성화됨',
    pluginsStatusEnabled: '활성화됨',
    pluginsSearchFailed: 'GitHub 검색 실패',
    pluginsDiscoverAction: query => `"${query}" GitHub 검색`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin 태그가 지정된 저장소 ${n}개: "${query}"`,
    pluginsDiscoverEmpty: query =>
      `"${query}"에 대한 GitHub 결과가 없습니다. 검색은 openamer-plugin 토픽이 있는 저장소만 찾으며, 인증되지 않은 GitHub 검색은 속도 제한이 있습니다. 대신 정확한 소유자/저장소를 입력하여 설치하세요.`,
    pluginsStatusInactive: '비활성',
    pluginsToggleFailed: '플러그인 상태를 변경할 수 없습니다'
  },
  starmap: {
    title: '메모리 그래프',
    subtitle: (nodes, clusters) => `${nodes}개의 스킬, ${clusters}개의 카테고리`,
    close: '메모리 그래프 닫기',
    refresh: '새로고침',
    memory: '메모리',
    filterAll: '전체',
    filterUsed: '사용됨',
    filterLearned: '학습됨',
    viewGraph: '그래프',
    loadFailed: '메모리 그래프를 불러올 수 없습니다',
    loading: '불러오는 중…',
    emptyTitle: '아직 학습된 것이 없습니다',
    emptyDesc: 'OpenAmer가 업무를 위한 스킬과 메모리를 만들면 여기에 표시됩니다.',
    share: '맵 공유',
    shareHint:
      '코드를 복사해 이 맵을 공유하거나, 코드를 붙여넣어 불러오세요. 레이아웃만 포함되며 메모리나 스킬 내용은 포함되지 않습니다.',
    shareTitle: '맵 가져오기 / 내보내기',
    sharePlaceholder: '맵 코드를 붙여넣으세요…',
    copy: '맵 코드 복사',
    copied: '복사됨!',
    importMap: '맵 가져오기',
    importBtn: '불러오기',
    importEmpty: '불러올 맵 코드를 붙여넣으세요.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? '노드' : '노드'}을 포함하는 맵을 불러왔습니다.`,
    importedBadge: '가져온 맵',
    resetToMine: '내 맵으로 돌아가기'
  },
  agents: {
    close: '에이전트 닫기',
    title: '트리 생성',
    subtitle: '현재 턴의 실시간 하위 에이전트 활동.',
    emptyTitle: '실시간 하위 에이전트 없음',
    emptyDesc: '턴이 작업을 위임하면 하위 에이전트 진행 상황이 여기에 스트리밍됩니다.',
    running: '실행 중',
    failed: '실패',
    done: '완료',
    streaming: '스트리밍',
    files: '파일',
    moreFiles: count => `+${count}개 파일 더 보기`,
    delegation: index => `위임 ${index}`,
    workers: count => `워커 ${count}개`,
    workersActive: count => `${count} 활성`,
    agentsCount: count => `${count} ${count === 1 ? '에이전트' : '에이전트'}`,
    activeCount: count => `${count} 활성`,
    failedCount: count => `${count} 실패`,
    toolsCount: count => `${count} 도구`,
    filesCount: count => `${count} 파일`,
    updatedAgo: age => `업데이트됨 ${age}`,
    ageNow: '지금',
    ageSeconds: seconds => `${seconds}초 전`,
    ageMinutes: minutes => `${minutes}분 전`,
    ageHours: hours => `${hours}시간 전`,
    ageDays: days => `${days}일 전`,
    durationSeconds: seconds => `${seconds}초`,
    durationMinutes: (minutes, seconds) => `${minutes}분 ${seconds}초`,
    tokens: value => `${value} 토큰`
  },
  commandCenter: {
    close: '명령 센터 닫기',
    paletteTitle: '명령 팔레트',
    back: '뒤로',
    searchPlaceholder: '세션, 보기 및 작업 검색',
    goTo: '이동',
    goToSession: '세션으로 이동',
    branches: '브랜치',
    commands: '명령어',
    startInBranch: branch => `${branch}에서 새 대화`,
    commandCenter: '명령 센터',
    appearance: '모양',
    settings: '설정',
    changeTheme: '테마 변경',
    changeColorMode: '색상 모드 변경…',
    pets: {
      title: '펫',
      placeholder: '펫 검색…',
      loading: '펫덱스 갤러리 불러오는 중…',
      error: 'petdex 갤러리에 연결할 수 없습니다.',
      staleBackend: '펫을 사용하려면 OpenAmer를 다시 시작하세요 — 백엔드가 이 기능보다 오래되었습니다.',
      empty: '일치하는 펫이 없습니다.',
      turnOff: '끄기',
      turnOn: '켜기',
      installed: '설치됨',
      generatedTag: '생성됨',
      adoptFailed: '해당 펫을 입양할 수 없습니다.',
      toggleFailed: '펫을 켜거나 끌 수 없습니다.',
      noneAvailable: '사용 가능한 펫이 없습니다 — 아래에서 설치할 펫을 선택하세요.'
    },
    generatePet: {
      title: '펫 생성',
      placeholder: '생성할 펫을 설명하세요…',
      promptHint: '설명을 입력한 뒤 Enter를 눌러 네 가지 모습을 초안으로 만드세요.',
      readyHint: 'Enter를 눌러 설명에서 네 가지 모습을 초안으로 만드세요.',
      generate: '생성',
      generating: '생성 중…',
      retry: '다시 시도',
      hatch: '부화',
      spawning: '소환 중…',
      hatching: '펫을 부화하는 중…',
      hatchingSub: '생명을 불어넣는 중…',
      hatched: '부화했습니다!',
      hatchRow: (_state, done, total) => `프레임 ${done}/${total} 스케치 중…`,
      hatchComposing: '조각을 맞추는 중…',
      hatchSaving: '거의 다 됐습니다…',
      namePlaceholder: '펫 이름 지정',
      staleBackend: '펫을 생성하려면 OpenAmer를 업데이트하세요.',
      backgroundHint: '이 창은 닫아도 됩니다 — 완료되면 OpenAmer가 알려드립니다.',
      slowProviderHint: '몇 분 정도 걸릴 수 있습니다',
      remix: '리믹스',
      remixConfirmTitle: '이 스타일을 리믹스할까요?',
      remixConfirmBody: '이 스타일을 시작점으로 새 초안 세트를 생성합니다. 몇 분 정도 걸릴 수 있습니다.',
      genericError: '생성 실패 — 다시 시도하거나 제안을 선택하세요.',
      referenceImageTooLarge: '참조 이미지가 너무 큽니다. 16MB 미만의 이미지를 사용하세요.',
      referenceImageInvalid: '참조 이미지를 읽을 수 없습니다. PNG, JPG, WebP 또는 GIF를 사용해 보세요.',
      adopt: '채택',
      startOver: '처음부터 시작'
    },
    installTheme: {
      title: '테마 설치…',
      pageTitle: '테마 설치',
      placeholder: 'VS Code 마켓플레이스 검색...',
      loading: '마켓플레이스 검색 중...',
      error: '마켓플레이스에 연결할 수 없습니다.',
      empty: '일치하는 테마가 없습니다.',
      install: '설치',
      installing: '설치 중...',
      installed: '설치됨',
      installs: count => `${count} 설치`
    },
    settingsFields: '설정 필드',
    mcpServers: 'MCP 서버',
    archivedChats: '보관된 채팅',
    sections: {
      maintenance: '유지 관리',
      sessions: '세션',
      system: '시스템',
      usage: '사용량'
    },
    sectionDescriptions: {
      maintenance: '진단, 백업, 큐레이터 및 메모리 데이터',
      sessions: '세션 검색 및 관리',
      system: '상태, 로그 및 시스템 작업',
      usage: '시간 경과에 따른 토큰, 비용 및 스킬 활동'
    },
    nav: {
      newChat: {
        title: '새 세션',
        detail: '새 세션 시작'
      },
      settings: {
        title: '설정',
        detail: 'OpenAmer 데스크톱 구성'
      },
      skills: {
        title: '기능',
        detail: '스킬, 도구 및 MCP 서버'
      },
      messaging: {
        title: '메시징',
        detail: 'Telegram, Slack, Discord 등 설정'
      },
      artifacts: {
        title: '아티팩트',
        detail: '생성된 출력 탐색'
      }
    },
    sectionEntries: {
      sessions: {
        title: '세션 패널',
        detail: '세션 검색, 고정 및 관리'
      },
      system: {
        title: '시스템 패널',
        detail: '게이트웨이 상태, 로그, 재시작/업데이트'
      },
      usage: {
        title: '사용량 패널',
        detail: '토큰, 비용 및 스킬 활동'
      }
    },
    providerNavigate: '탐색',
    providerSessions: '세션',
    refresh: '새로 고침',
    refreshing: '새로 고침 중...',
    noResults: '일치하는 결과가 없습니다.',
    pinSession: '세션 고정',
    unpinSession: '세션 고정 해제',
    exportSession: '세션 내보내기',
    deleteSession: '세션 삭제',
    noSessions: '아직 세션이 없습니다.',
    gatewayRunning: '메시징 게이트웨이 실행 중',
    gatewayStopped: '메시징 게이트웨이 중지됨',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · 활성 세션 ${count}`,
    restartGateway: '게이트웨이 재시작',
    gatewayRestartFailed: '게이트웨이 재시작 실패.',
    updateOpenAmer: 'OpenAmer 업데이트',
    actionRunning: '실행 중',
    actionDone: '완료',
    actionFailed: '실패',
    actionStartedWaiting: '작업이 시작되었습니다. 상태를 기다리는 중...',
    loadingStatus: '상태 로드 중...',
    recentLogs: '최근 로그',
    noLogs: '아직 불러온 로그가 없습니다.',
    days: count => `${count}일`,
    statSessions: '세션',
    statApiCalls: 'API 호출',
    statTokens: '토큰 입/출력',
    statCost: '예상 비용',
    actualCost: cost => `실제 ${cost}`,
    loadingUsage: '사용량 불러오는 중...',
    noUsage: period => `최근 ${period}일 동안 사용량이 없습니다.`,
    retry: '재시도',
    dailyTokens: '일별 토큰',
    input: '입력',
    output: '출력',
    noDailyActivity: '일별 활동이 없습니다.',
    topModels: '상위 모델',
    noModelUsage: '아직 모델 사용량이 없습니다.',
    topSkills: '상위 스킬',
    noSkillActivity: '아직 스킬 활동이 없습니다.',
    actions: count => `${count}개 작업`,
    logFile: '로그 파일',
    logLevel: '레벨',
    logSearchPlaceholder: '로그 줄 필터...',
    maintenance: {
      runOps: '진단',
      doctor: '닥터 실행',
      doctorDesc: '설치, 설정, 제공자 상태 점검',
      securityAudit: '보안 감사',
      securityAuditDesc: '설정과 스킬의 위험 설정 스캔',
      backup: '백업 생성',
      backupDesc: '설정, 메모리, 스킬, 세션 압축',
      debugShare: '디버그 공유',
      debugShareDesc: '민감 정보 제거한 보고서 + 로그 업로드, 공유 링크 받기 (6시간 후 자동 삭제)',
      debugShareRunning: '디버그 보고서 업로드 중...',
      debugShareLinks: '공유 링크',
      debugShareFailed: '디버그 공유 실패',
      copyLink: '링크 복사',
      linkCopied: '링크 복사됨',
      curator: '스킬 큐레이터',
      curatorDesc: '에이전트 생성 스킬 중 오래된 것을 보관하는 백그라운드 검토',
      curatorPaused: '일시 중지됨',
      curatorActive: '활성',
      curatorDisabled: '사용 안 함',
      curatorLastRun: when => `마지막 실행 ${when}`,
      curatorNeverRan: '실행 기록 없음',
      pause: '일시 중지',
      resume: '재개',
      runNow: '지금 실행',
      memoryData: '메모리 데이터',
      memoryDataDesc: '모든 세션에 주입되는 내장 메모리 파일',
      memoryProvider: name => `활성 제공자: ${name}`,
      builtinMemory: '내장',
      memoryFile: '에이전트 메모리 (MEMORY.md)',
      userFile: '사용자 프로필 (USER.md)',
      bytes: size => size,
      empty: '비어 있음',
      resetMemory: '메모리 초기화',
      resetUser: '프로필 초기화',
      resetAll: '둘 다 초기화',
      resetConfirm: target => `${target}을(를) 삭제할까요? 이 작업은 되돌릴 수 없습니다.`,
      resetDone: files => `${files}을(를) 삭제했습니다.`,
      resetFailed: '메모리 초기화 실패',
      actionStarted: name => `${name} 시작됨 — 로그 추적 중...`,
      actionFailed: name => `${name} 시작 실패`,
      running: '실행 중...',
      viewLog: '작업 로그'
    }
  },
  messaging: {
    search: '메시징 검색...',
    loading: '메시징 플랫폼 로드 중...',
    loadFailed: '메시징 플랫폼 로드 실패',
    states: {
      connected: '연결됨',
      connecting: '연결 중',
      disabled: '비활성화됨',
      fatal: '오류',
      gateway_stopped: '메시징 게이트웨이 중지됨',
      not_configured: '설정 필요',
      pending_restart: '재시작 필요',
      retrying: '재시도 중',
      startup_failed: '시작 실패'
    },
    unknown: '알 수 없음',
    hintPendingRestart: '이 변경 사항을 적용하려면 상태 표시줄에서 게이트웨이를 재시작하세요.',
    hintGatewayStopped: '연결하려면 상태 표시줄에서 게이트웨이를 시작하세요.',
    credentialsSet: '자격 증명 설정됨',
    needsSetup: '설정 필요',
    gatewayStopped: '메시징 게이트웨이 중지됨',
    getCredentials: '자격 증명 가져오기',
    openSetupGuide: '설정 가이드 열기',
    required: '필수',
    recommended: '추천',
    advanced: count => `고급 (${count})`,
    noTokenNeeded: '이 플랫폼은 여기서 토큰이 필요하지 않습니다. 위의 설정 가이드를 사용한 후 아래에서 활성화하세요.',
    enabled: '활성화됨',
    disabled: '비활성화됨',
    unsavedChanges: '저장되지 않은 변경 사항',
    saving: '저장 중...',
    saveChanges: '변경 사항 저장',
    saved: '저장됨',
    replaceValue: '현재 값 대체',
    openDocs: '문서 열기',
    clearField: key => `${key} 지우기`,
    enableAria: name => `${name} 활성화`,
    disableAria: name => `${name} 비활성화`,
    platformEnabled: name => `${name} 활성화됨`,
    platformDisabled: name => `${name} 비활성화됨`,
    restartToApply: '이 변경 사항은 게이트웨이 재시작 후 적용됩니다.',
    setupSaved: name => `${name} 설정 저장됨`,
    restartToReconnect: '새 자격 증명은 게이트웨이 재시작 후 적용됩니다.',
    keyCleared: key => `${key} 지워짐`,
    setupUpdated: name => `${name} 설정이 업데이트되었습니다.`,
    failedUpdate: name => `${name} 업데이트 실패`,
    failedSave: name => `${name} 저장 실패`,
    failedClear: key => `${key} 지우기 실패`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: '봇 토큰',
        help: '@BotFather로 봇을 만들고, 받은 토큰을 붙여넣으세요.',
        placeholder: 'Telegram 봇 토큰 붙여넣기'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: '허용된 Telegram 사용자 ID',
        help: '권장. @userinfobot에서 받은 숫자 ID를 쉼표로 구분해 입력하세요. 없으면 누구나 봇에 DM을 보낼 수 있습니다.'
      },
      TELEGRAM_PROXY: {
        label: '프록시 URL',
        help: 'Telegram이 차단된 네트워크에서만 필요합니다.'
      },
      DISCORD_BOT_TOKEN: {
        label: '봇 토큰',
        help: 'Discord 개발자 포털에서 애플리케이션을 만들고 봇을 추가한 뒤, 해당 토큰을 붙여넣으세요.'
      },
      DISCORD_ALLOWED_USERS: {
        label: '허용된 Discord 사용자 ID',
        help: '권장. Discord 사용자 ID를 쉼표로 구분해 입력하세요.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: '응답 방식',
        help: 'first, all 또는 off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: '모든 Discord 사용자 허용',
        help: '개발 전용. true이면 허용 목록 없이 누구나 봇에 DM을 보낼 수 있습니다.'
      },
      DISCORD_HOME_CHANNEL: {
        label: '홈 채널 ID',
        help: '봇이 능동적 메시지(크론 출력, 알림)를 보내는 채널입니다.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: '홈 채널 이름',
        help: '로그 및 상태 출력에서 홈 채널의 표시 이름입니다.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: '모든 iMessage 사용자 허용',
        help: 'true이면 BlueBubbles 허용 목록을 건너뜁니다.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: '모든 Mattermost 사용자 허용'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: '홈 채널'
      },
      QQ_ALLOW_ALL_USERS: {
        label: '모든 QQ 사용자 허용'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ 홈 채널',
        help: 'cron 전달용 기본 채널 또는 그룹입니다.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ 홈 채널 이름'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack 봇 토큰',
        help: 'Slack 앱 설치 후 OAuth & Permissions에서 봇 토큰을 사용하세요.',
        placeholder: 'Slack 봇 토큰 붙여넣기'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack 앱 토큰',
        help: 'Socket Mode에 필요한 앱 레벨 토큰을 사용하세요.',
        placeholder: 'Slack 앱 토큰 붙여넣기'
      },
      SLACK_ALLOWED_USERS: {
        label: '허용된 Slack 사용자 ID',
        help: '권장됩니다. 쉼표로 구분된 Slack 사용자 ID입니다.'
      },
      MATTERMOST_URL: {
        label: '서버 URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: '봇 토큰'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: '허용 사용자 ID',
        help: '권장. 쉼표로 구분된 Mattermost 사용자 ID.'
      },
      MATRIX_HOMESERVER: {
        label: '홈서버 URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: '액세스 토큰'
      },
      MATRIX_USER_ID: {
        label: '봇 사용자 ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: '허용 Matrix 사용자 ID',
        help: '권장. @user:server 형식의 쉼표로 구분된 사용자 ID.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal 브리지 URL',
        placeholder: 'http://127.0.0.1:8080',
        help: '실행 중인 signal-cli REST 브리지의 URL입니다.'
      },
      SIGNAL_ACCOUNT: {
        label: '전화번호',
        help: 'signal-cli 브리지에 등록된 번호입니다.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: '허용된 Signal 사용자',
        help: '권장 사항. 쉼표로 구분된 Signal 식별자입니다.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp 브리지 활성화',
        help: '아래 토글로 자동 설정됩니다. 필요한 경우에만 수정하십시오.'
      },
      WHATSAPP_MODE: {
        label: '브리지 모드'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: '허용된 WhatsApp 사용자',
        help: '권장 사항. 쉼표로 구분된 전화번호 또는 WhatsApp ID입니다.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: '웹후크 검색...',
    loading: '웹후크 로딩 중...',
    loadFailed: '웹후크 로드 실패',
    subscriptions: (count: number) => `구독 (${count})`,
    hint: '수신기가 실행 중이면 구독 변경 사항이 즉시 반영됩니다. 비활성화된 구독은 수신 이벤트를 거부합니다.',
    empty: '등록된 웹후크 구독이 없습니다.',
    disabledTitle: '웹후크 수신기 비활성화됨',
    disabledBody:
      '웹후크는 자체 게이트웨이 플랫폼입니다. 여기서 활성화하여 수신 HTTP 이벤트를 수락하십시오. 채팅 채널은 Telegram, Discord, Slack 또는 다른 채널로 전달할 때만 필요합니다.',
    enable: '웹후크 활성화',
    enabling: '활성화 중...',
    enabled: (name: string) => `활성화됨: "${name}"`,
    disabled: (name: string) => `비활성화됨: "${name}"`,
    enableRow: '활성화',
    disableRow: '비활성화',
    delete: '삭제',
    deleting: '삭제 중...',
    deleted: '웹훅 삭제됨',
    deleteTitle: '웹훅 삭제',
    deleteDescPrefix: '이 작업은 다음을 영구적으로 제거합니다 ',
    deleteDescSuffix: '. 이 작업은 되돌릴 수 없습니다.',
    deleteFailed: (name: string) => `"${name}" 삭제 실패`,
    toggleFailed: (name: string) => `"${name}" 업데이트 실패`,
    newSubscription: '새 구독',
    restarting: '게이트웨이 재시작 중...',
    restartNeeded: '웹훅은 활성화되었지만 수신기가 온라인되려면 게이트웨이를 다시 시작해야 합니다.',
    restartGateway: '게이트웨이 재시작',
    restartingGateway: '재시작 중...',
    restartFailed: (detail: string) => `게이트웨이 재시작 실패${detail}`,
    enabledRestarting: '웹훅 활성화됨; 게이트웨이 재시작 중...',
    all: '(전체)',
    deliverOnly: '전달만',
    createdTitle: '구독 생성됨',
    createdSecretHint: '지금 시크릿을 복사하세요 — 한 번만 표시됩니다.',
    webhookUrl: '웹훅 URL',
    secretOnce: '시크릿 (한 번만 표시)',
    done: '완료',
    fieldName: '이름',
    fieldNamePlaceholder: '예: github-push',
    fieldDescription: '설명',
    fieldDescriptionPlaceholder: '이 웹훅의 역할 (선택 사항)',
    fieldEvents: '이벤트',
    fieldEventsPlaceholder: '쉼표로 구분, 비워 두면 전체',
    fieldSkills: '스킬',
    fieldSkillsPlaceholder: '쉼표로 구분된 스킬 이름(선택 사항)',
    fieldDeliver: '전달 대상',
    fieldDeliverOnly: '페이로드만 전달',
    fieldPrompt: '프롬프트',
    fieldPromptPlaceholder: '이 웹훅이 실행될 때 에이전트에 대한 지침(선택 사항)',
    nameRequired: '이름 필수',
    create: '생성',
    creating: '생성 중...',
    created: '생성됨',
    createFailed: (detail: string) => `생성 실패: ${detail}`,
    copy: '복사',
    deliverOptions: {
      log: '로그',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: '이메일',
      github_comment: 'GitHub 댓글'
    }
  },
  profiles: {
    close: '프로필 닫기',
    nameHint: '소문자, 숫자, 하이픈, 밑줄만 사용할 수 있습니다. 문자나 숫자로 시작해야 합니다.',
    title: '프로필',
    count: count => `${count} ${count === 1 ? '프로필' : '프로필'}`,
    search: '프로필 검색...',
    loading: '프로필 불러오는 중...',
    newProfile: '새 프로필',
    allProfiles: '모든 프로필',
    showAllProfiles: '모든 프로필 표시',
    switchToProfile: name => `${name}로 전환`,
    manageProfiles: '프로필 관리…',
    actionsFor: name => `${name} 작업`,
    color: '색상…',
    colorFor: name => `${name} 색상`,
    setColor: color => `${color} 색상 설정`,
    autoColor: '자동',
    noProfiles: '아직 프로필이 없습니다.',
    selectPrompt: '세부 정보를 보려면 프로필을 선택하세요.',
    refresh: '프로필 새로 고침',
    refreshing: '프로필 새로 고침 중',
    default: '기본',
    skills: count => `${count} ${count === 1 ? '스킬' : '스킬'}`,
    env: '환경',
    defaultBadge: '기본',
    rename: '이름 변경',
    renameMenu: '이름 변경…',
    editSoul: 'SOUL.md 편집…',
    copySetup: '설정 복사',
    copying: '복사 중...',
    modelLabel: '모델',
    skillsLabel: '스킬',
    notSet: '설정되지 않음',
    soulDesc: '이 프로필에 내장된 시스템 프롬프트 및 페르소나 지침입니다.',
    soulOptional: '선택 사항',
    soulPlaceholder: mode => `이 프로필의 시스템 프롬프트 / 페르소나입니다.
${mode} 기본값을 유지하려면 비워 두세요.`,
    soulPlaceholderCloned: '복제됨',
    soulPlaceholderEmpty: '비어 있음',
    unsavedChanges: '저장되지 않은 변경 사항',
    loadingSoul: 'SOUL.md 로딩 중...',
    emptySoul: 'SOUL.md가 비어 있습니다 — 페르소나 작성을 시작하세요...',
    saving: '저장 중...',
    saveSoul: 'SOUL.md 저장',
    deleteTitle: '프로필을 삭제하시겠습니까?',
    deleteDescPrefix: '다음 항목이 삭제됩니다: ',
    deleteDescMid: ' 및 해당 ',
    deleteDescSuffix: ' 디렉토리가 제거됩니다. 이 작업은 취소할 수 없습니다.',
    deleting: '삭제 중...',
    createDesc: '프로필은 독립적인 OpenAmer 환경입니다: 설정, 스킬, SOUL.md가 각각 분리됩니다.',
    nameLabel: '이름',
    cloneFrom: '복제 대상',
    cloneFromNone: '없음 (빈칸)',
    cloneFromDesc: '선택한 소스 프로필에서 설정, 스킬, SOUL.md를 복사합니다.',
    cloneFromDefault: '기본값에서 복제',
    cloneFromDefaultDesc: '기본 프로필에서 설정, 스킬, SOUL.md를 복사합니다.',
    invalidName: hint => `잘못된 이름입니다. ${hint}`,
    nameRequired: '이름은 필수입니다.',
    creating: '생성 중...',
    createAction: '프로필 생성',
    renameTitle: '프로필 이름 변경',
    renameDescPrefix: '이름을 변경하면 프로필 디렉토리와 다음의 래퍼 스크립트가 업데이트됩니다: ',
    renameDescSuffix: '.',
    newNameLabel: '새 이름',
    renaming: '이름 변경 중...',
    created: '프로필이 생성되었습니다',
    renamed: '프로필 이름이 변경되었습니다',
    deleted: '프로필이 삭제되었습니다',
    setupCopied: '설정 명령어가 복사되었습니다',
    soulSaved: 'SOUL.md가 저장되었습니다',
    failedLoad: '프로필 로드 실패',
    failedDelete: '프로필 삭제 실패',
    failedCopy: '설정 명령어 복사 실패',
    failedLoadSoul: 'SOUL.md 로드 실패',
    failedSaveSoul: 'SOUL.md 저장 실패',
    failedCreate: '프로필 생성 실패',
    failedRename: '프로필 이름 변경 실패'
  },
  cron: {
    close: 'cron 닫기',
    title: '예약된 작업',
    count: count => `${count} ${count === 1 ? '작업' : '작업'}`,
    search: 'cron 작업 검색...',
    loading: 'cron 작업 로딩 중...',
    states: {
      enabled: '활성화됨',
      scheduled: '예약됨',
      running: '실행 중',
      paused: '일시 중지됨',
      disabled: '비활성화됨',
      error: '오류',
      completed: '완료됨'
    },
    deliveryLabels: {
      local: '이 데스크톱',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: '이메일'
    },
    scheduleLabels: {
      daily: '매일',
      weekdays: '평일',
      weekly: '매주',
      monthly: '매월',
      hourly: '매시간',
      'every-15-minutes': '15분마다',
      custom: '사용자 지정'
    },
    scheduleHints: {
      daily: '매일 오전 9:00',
      weekdays: '월요일부터 금요일까지 오전 9:00',
      weekly: '매주 월요일 오전 9:00',
      monthly: '매월 1일 오전 9:00',
      hourly: '매시간 정각',
      'every-15-minutes': '15분마다',
      custom: 'Cron 구문 또는 자연어'
    },
    days: {
      '0': '일요일',
      '1': '월요일',
      '2': '화요일',
      '3': '수요일',
      '4': '목요일',
      '5': '금요일',
      '6': '토요일',
      '7': '일요일'
    },
    dayFallback: value => `${value}일`,
    everyDayAt: time => `매일 ${time}에`,
    weekdaysAt: time => `평일 ${time}에`,
    everyDayOfWeekAt: (day, time) => `매 ${day} ${time}에`,
    monthlyOnDayAt: (dayOfMonth, time) => `매월 ${dayOfMonth}일 ${time}에`,
    topOfHour: '매시 정각',
    everyHourAt: minute => `매시간 :${minute}`,
    newCron: '새 크론',
    emptyDescNew:
      '프롬프트를 크론 표현식으로 실행하도록 예약하세요. OpenAmer가 실행하고 선택한 대상으로 결과를 전달합니다.',
    emptyDescSearch: '더 넓은 검색어를 사용해 보세요.',
    emptyTitleNew: '예약된 작업이 아직 없습니다',
    emptyTitleSearch: '일치하는 항목 없음',
    last: '마지막:',
    next: '다음:',
    noRuns: '실행 기록이 아직 없습니다',
    manage: '관리',
    showRuns: '실행 보기',
    hideRuns: '실행 숨기기',
    runHistory: '실행 기록',
    actionsFor: title => `${title}에 대한 작업`,
    actionsTitle: '크론 작업 메뉴',
    resume: '크론 재개',
    pause: '크론 일시중지',
    resumeTitle: '재개',
    pauseTitle: '일시중지',
    triggerNow: '지금 실행',
    edit: '크론 편집',
    deleteTitle: '크론 작업을 삭제할까요?',
    deleteDescPrefix: '이 항목을 삭제합니다 ',
    deleteDescSuffix: ' 영구적으로. 즉시 실행이 중지됩니다.',
    deleting: '삭제 중...',
    resumed: '크론 재개됨',
    paused: '크론 일시중지됨',
    triggered: '크론 실행됨',
    deleted: '크론 삭제됨',
    created: '크론 생성됨',
    updated: '크론이 업데이트됨',
    failedLoad: '크론 작업 로드 실패',
    failedUpdate: '크론 작업 업데이트 실패',
    failedTrigger: '크론 작업 실행 실패',
    failedDelete: '크론 작업 삭제 실패',
    failedSave: '크론 작업 저장 실패',
    editTitle: '크론 작업 편집',
    createTitle: '새 크론 작업',
    editDesc: '일정, 프롬프트 또는 전달 대상을 업데이트하세요. 변경 사항은 다음 실행 시 적용됩니다.',
    createDesc: '자동으로 실행될 프롬프트를 예약하세요. 크론 구문이나 "15분마다"와 같은 자연어를 사용하세요.',
    nameLabel: '이름',
    namePlaceholder: '모닝 브리핑',
    promptLabel: '프롬프트',
    promptPlaceholder: '읽지 않은 Slack 스레드를 요약하여 상위 5개를 이메일로 보내줘...',
    frequencyLabel: '빈도',
    deliverLabel: '전달 대상',
    deliverNeedsHomeChannel: '홈 채널을 먼저 설정하세요',
    modelLabel: '모델',
    modelDefault: '기본값 (글로벌 모델)',
    customScheduleLabel: '사용자 정의 일정',
    customPlaceholder: '0 9 * * * 또는 평일 오전 9시',
    customHint: '크론 표현식 또는 "매시간", "평일 오전 9시"와 같은 문구.',
    optional: '선택 사항',
    promptRequired: '프롬프트가 필요합니다.',
    promptScheduleRequired: '프롬프트와 일정이 필요합니다.',
    scheduleRequired: '일정이 필요합니다.',
    scriptOnlyEditHint: '스크립트 전용 작업(AI 프롬프트 없음). 작업 ID:',
    saveChanges: '변경 사항 저장',
    createAction: '크론 생성',
    tabs: {
      jobs: '작업',
      blueprints: '블루프린트'
    },
    blueprints: {
      tab: '블루프린트',
      startFrom: '시작 기준',
      custom: '사용자 지정',
      subtitle: '기성 자동화',
      dialogDesc: '세부 정보를 입력하고 예약하세요.',
      scheduleIt: '예약하기',
      scheduling: '예약 중...',
      scheduled: '블루프린트 예약됨',
      loading: '블루프린트 로드 중...',
      failedLoad: '블루프린트를 로드하지 못했습니다',
      emptyTitle: '사용 가능한 블루프린트 없음',
      emptyDesc: '이 백엔드에서 사용 가능한 자동화 블루프린트가 없습니다.'
    },
    runOk: '확인',
    runFailed: '실패'
  },
  artifacts: {
    search: '아티팩트 검색...',
    refresh: '아티팩트 새로 고침',
    refreshing: '아티팩트 새로 고침 중',
    indexing: '최근 세션 아티팩트 색인 중',
    tabAll: '전체',
    tabImages: '이미지',
    tabFiles: '파일',
    tabLinks: '링크',
    noArtifactsTitle: '아티팩트 없음',
    noArtifactsDesc: '생성된 이미지와 파일 출력은 세션이 생성하는 대로 여기에 표시됩니다.',
    failedLoad: '아티팩트 로드 실패',
    openFailed: '열기 실패',
    itemsImage: '이미지',
    itemsLink: '링크',
    itemsFile: '파일',
    itemsGeneric: '항목',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} 페이지 ${page}로 이동`,
    colTitleLink: '링크 제목',
    colTitleFile: '이름',
    colTitleDefault: '제목 / 이름',
    colLocationLink: 'URL',
    colLocationFile: '경로',
    colLocationDefault: '위치',
    colSession: '세션',
    kindImage: '이미지',
    kindFile: '파일',
    kindLink: '링크',
    chat: '채팅',
    copyUrl: 'URL 복사',
    copyPath: '경로 복사'
  },
  sidebar: {
    nav: {
      'new-session': '새 세션',
      skills: '기능',
      messaging: '메시징',
      artifacts: '아티팩트'
    },
    searchAria: '세션 검색',
    searchPlaceholder: '세션 검색…',
    clearSearch: '검색 지우기',
    noMatch: query => `“${query}”과 일치하는 세션이 없습니다.`,
    results: '결과',
    pinned: '고정됨',
    sessions: '세션',
    cronJobs: 'Cron 작업',
    groupAriaGrouped: '세션을 단일 목록으로 표시',
    groupAriaUngrouped: '워크스페이스별로 세션 그룹화',
    showProjects: '프로젝트 표시',
    showSessions: '세션 표시',
    groupTitleGrouped: '세션 그룹 해제',
    groupTitleUngrouped: '워크스페이스별로 그룹화',
    allPinned: '여기의 모든 항목은 고정되어 있습니다. 채팅 고정을 해제하면 최근 항목에 표시됩니다.',
    shiftClickHint: 'Shift-클릭하여 채팅 고정',
    noWorkspace: '워크스페이스 없음',
    noProject: '프로젝트 없음',
    projectEmpty: '아직 세션 없음',
    noSessions: '아직 세션 없음',
    projects: {
      sectionLabel: '프로젝트',
      newButton: '새 프로젝트',
      createTitle: '새 프로젝트',
      createDesc: '워크스페이스 이름을 지정하고 하나 이상의 폴더를 추가하세요.',
      renameTitle: '프로젝트 이름 변경',
      addFolderTitle: '폴더 추가',
      namePlaceholder: '예: 스컹크웍스',
      foldersLabel: '폴더',
      ideaLabel: '아이디어',
      ideaPlaceholder: '이 프로젝트는 무엇인가요? (IDEA.md에 저장)',
      ideaGenerate: '아이디어 생성',
      ideaGenerating: '생성 중…',
      ideaShuffle: '템플릿 섞기',
      noFolders: '아직 추가된 폴더가 없습니다.',
      addFolder: '폴더 추가',
      primaryBadge: '기본',
      removeFolder: '제거',
      create: '생성',
      menu: '프로젝트 작업',
      menuRename: '이름 변경',
      menuAppearance: '모양',
      noColor: '색상 없음',
      menuAddFolder: '폴더 추가',
      menuSetActive: '활성화',
      menuDelete: '삭제',
      reveal: '폴더에서 보기',
      copyPath: '경로 복사',
      removeFromSidebar: '사이드바에서 숨기기',
      createFailed: '프로젝트를 만들 수 없음',
      staleBackend:
        'OpenAmer 백엔드를 업데이트하여 프로젝트를 만드세요 — 백엔드가 이 데스크톱 앱보다 오래되었습니다 (설정 → 업데이트 → 백엔드).',
      deleteConfirm: 'OpenAmer에서 저장된 프로젝트를 제거합니다. 파일, Git 저장소, 작업 트리는 그대로 유지됩니다.',
      startWork: '새 작업 트리',
      newWorktreeTitle: '새 작업 트리',
      newWorktreeDesc: '이 작업 트리의 브랜치 이름을 지정하세요.',
      branchPlaceholder: '예: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: '브랜치 검색…',
      baseBranchNone: '브랜치를 찾을 수 없음',
      startWorkFailed: '작업 트리를 만들 수 없음',
      convertBranch: '브랜치 변환…',
      convertBranchTitle: '브랜치 변환',
      convertBranchDesc: '체크아웃된 브랜치를 열거나, 사용 가능한 브랜치에 대한 작업 트리를 만드세요.',
      convertBranchPlaceholder: '브랜치 검색…',
      convertBranchInstead: '기존 브랜치 변환',
      branchOpenExisting: '열기',
      branchSwitchHome: '홈으로 전환',
      branchCreateWorktree: '새 작업 트리',
      branchesLoading: '브랜치 불러오는 중…',
      noBranches: '브랜치 없음',
      removeWorktree: '워크트리 제거',
      removeWorktreeFailed: '워크트리를 제거할 수 없음 (커밋되지 않은 변경 사항?)',
      removeWorktreeConfirm:
        'git에서 제거하거나(워크트리 디렉터리가 삭제되고 브랜치는 유지됨), 사이드바에서 레인만 숨기고 워크트리는 디스크에 남겨 두세요.',
      removeWorktreeDirty:
        '이 워크트리에 커밋되지 않은 변경 사항이 있습니다. 강제 제거하거나(변경 사항 폐기), 레인만 숨기고 디스크에 남겨 두세요.',
      forceRemove: '강제 제거',
      enter: label => `열기 ${label}`,
      reorder: label => `${label} 순서 변경`,
      toggle: label => `${label} 세션 토글`,
      back: '모든 프로젝트'
    },
    newSessionIn: label => `${label}에서 새 세션`,
    showMoreIn: (count, label) => `Show ${count} more in ${label}`,
    loading: '불러오는 중…',
    loadMore: '더 불러오기',
    loadCount: step => `${step}개 더 불러오기`,
    row: {
      pin: '고정',
      unpin: '고정 해제',
      copyId: 'ID 복사',
      export: '내보내기',
      branchFrom: '브랜치',
      rename: '이름 바꾸기',
      archive: '보관',
      newWindow: '새 창',
      hideTabBar: '탭 표시줄 숨기기',
      openInNewTab: '새 탭에서 열기',
      openInSplit: '분할에서 열기',
      copyIdFailed: '세션 ID를 복사하지 못했습니다',
      actionsFor: title => `${title}에 대한 작업`,
      sessionActions: '세션 작업',
      sessionRunning: '세션 실행 중',
      needsInput: '입력이 필요합니다',
      waitingForAnswer: '답변을 기다리는 중',
      finishedUnread: '완료됨 — 읽지 않음',
      backgroundRunning: '백그라운드 작업 실행 중',
      handoffOrigin: platform => `${platform}에서 인계됨`,
      ownedByProfile: profile => `프로필: ${profile}`,
      renamed: '이름 변경됨',
      renameFailed: '이름 변경 실패',
      renameTitle: '세션 이름 변경',
      renameDesc: '이 채팅에 기억에 남는 제목을 지정하세요. 비워 두면 해제됩니다.',
      untitledPlaceholder: '제목 없는 세션',
      untitledChat: id => `채팅 ${id}`,
      ageNow: '지금',
      ageDay: '일',
      ageHour: '시',
      ageMin: '분'
    },
    dateDivider: {
      today: '오늘 이른 시간',
      yesterday: '어제',
      thisWeek: '이번 주 초',
      lastWeek: '지난주',
      thisMonth: '이번 달 초'
    }
  },
  composer: {
    message: '메시지',
    wakingProfile: profile => `${profile} 깨우는 중…`,
    placeholderStarting: 'OpenAmer 시작 중...',
    placeholderReconnecting: 'OpenAmer에 다시 연결 중…',
    placeholderFollowUp: '후속 메시지 보내기',
    newSessionPlaceholders: [
      '무엇을 만들까요?',
      'OpenAmer에 작업 부여',
      '어떤 생각을 하고 계신가요?',
      '필요한 내용을 설명하세요',
      '무엇을 해결해 볼까요?',
      '무엇이든 물어보세요',
      '목표부터 설정하세요'
    ],
    followUpPlaceholders: [
      '후속 메시지 보내기',
      '컨텍스트 추가',
      '요청 수정',
      '다음은 무엇인가요?',
      '계속 진행',
      '더 발전시키기',
      '조정 또는 계속'
    ],
    startVoice: '음성 대화 시작',
    queueMessage: '메시지 대기열 추가',
    steer: '현재 실행 제어',
    stop: '중지',
    send: '전송',
    speaking: '말하는 중',
    transcribing: '텍스트 변환 중',
    thinking: '생각 중',
    muted: '음소거',
    listening: '듣는 중',
    muteMic: '마이크 음소거',
    unmuteMic: '마이크 음소거 해제',
    stopListening: '듣기 중지 후 전송',
    stopShort: '중지',
    endConversation: '음성 대화 종료',
    endShort: '종료',
    stopDictation: '받아쓰기 중지',
    transcribingDictation: '받아쓰기 전사 중',
    voiceDictation: '음성 받아쓰기',
    speakReplies: '응답 소리 내어 읽기',
    stopSpeakingReplies: '응답 소리 내어 읽기 중지',
    lookupLoading: '조회 중…',
    lookupNoMatches: '일치 항목 없음.',
    lookupTry: '해 보기',
    lookupOr: '또는',
    commonCommands: '자주 쓰는 명령',
    hotkeys: '단축키',
    helpFooter: '전체 패널 열기 · 백스페이스로 닫기',
    commandDescs: {
      '/help': '명령 + 단축키 전체 목록',
      '/clear': '새 세션 시작',
      '/resume': '이전 세션 재개',
      '/details': '대화 기록 상세 수준 제어',
      '/copy': '선택 항목 또는 마지막 어시스턴트 메시지 복사',
      '/quit': 'openamer 종료'
    },
    hotkeyDescs: {
      'composer.mention': '파일, 폴더, URL, git 참조',
      'composer.slash': '슬래시 명령 팔레트',
      'composer.help': '이 빠른 도움말(Delete로 닫기)',
      'composer.sendNewline': '전송 · 줄바꿈은 Shift+Enter',
      'composer.sendQueued': '대기 중인 다음 턴 전송',
      'keybinds.openPanel': '모든 키보드 단축키',
      'composer.cancel': '팝오버 닫기 · 실행 취소',
      'composer.history': '팝오버/기록 순환'
    },
    attachUrlTitle: 'URL 첨부',
    attachUrlDesc: 'OpenAmer가 페이지를 가져와 이번 턴의 컨텍스트로 포함합니다.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: '전체 URL을 포함하세요. 예: ',
    attach: '첨부',
    queued: count => `${count} 대기 중`,
    queuedPaused: count => `${count} 대기 중 — 일시정지됨`,
    attachmentOnly: '첨부만 있는 턴',
    emptyTurn: '빈 턴',
    attachments: count => `${count}개 첨부 파일 ${count === 1 ? '첨부 파일' : '첨부 파일'}`,
    editingInComposer: '작성창에서 편집 중',
    editingQueuedInComposer: '작성창에서 대기 턴 편집 중',
    queueEdit: '편집',
    queueSendNext: '다음',
    queueSend: '전송',
    queueDelete: '삭제',
    queueResume: '재개',
    queueResumeTip: '중지로 일시정지됨 — 대기 턴 전송 재개',
    queueStuckTitle: '대기 메시지가 전송되지 않음',
    queueStuckBody: '대기 중인 턴을 계속 전송하지 못했습니다. 아직 대기열에 있으니 다시 전송해 보세요.',
    previewUnavailable: '미리보기 사용 불가',
    previewLabel: label => `미리보기 ${label}`,
    couldNotPreview: label => `${label} 미리보기 실패`,
    removeAttachment: label => `${label} 제거`,
    dictating: '받아쓰기 중',
    preparingAudio: '오디오 준비 중',
    speakingResponse: '응답 음성 출력 중',
    readingAloud: '소리 내어 읽는 중',
    themeSuggestions: '데스크톱 테마 제안',
    noMatchingThemes: '일치하는 테마가 없습니다.',
    themeTryPre: '시도해 보세요: ',
    themeTryPost: '.',
    attachLabel: '첨부',
    files: '파일…',
    folder: '폴더…',
    images: '이미지…',
    pasteImage: '이미지 붙여넣기',
    url: 'URL…',
    promptSnippets: '프롬프트 스니펫…',
    tipPre: '팁: ',
    tipPost: ' 입력하여 파일을 인라인으로 참조하세요.',
    snippetsTitle: '프롬프트 스니펫',
    snippetsDesc: '입력창에 넣을 시작 프롬프트를 선택하세요.',
    dropFiles: '파일을 끌어다 놓아 첨부하세요',
    dropSession: '이 채팅을 연결하려면 여기에 놓으세요',
    snippets: {
      codeReview: {
        label: '코드 리뷰',
        description: '현재 변경 사항의 회귀, 누락된 엣지 케이스, 빠진 테스트를 점검합니다.',
        text: '버그, 회귀, 누락된 테스트가 없는지 검토해 주세요.'
      },
      implementationPlan: {
        label: '구현 계획',
        description: '코드를 건드리기 전에 접근 방식을 정리해 diff가 집중되도록 합니다.',
        text: '코드를 변경하기 전에 간결한 구현 계획을 세워 주세요.'
      },
      explainThis: {
        label: '이것 설명',
        description: '선택한 코드의 동작을 단계별로 설명하고 주요 파일을 연결합니다.',
        text: '이것이 어떻게 동작하는지 설명하고 주요 파일을 알려 주세요.'
      }
    },
    promptLab: {
      title: '프롬프트 랩',
      description: '검색하거나 주제별로 둘러보고, 나만의 프롬프트를 저장하세요.',
      searchPlaceholder: '프롬프트 찾기',
      saved: '저장된 프롬프트',
      savedEmpty: '저장된 프롬프트가 없습니다',
      topicsTitle: '주제',
      showLess: '간단히 보기',
      showMore: '더 보기',
      filterAll: '전체',
      filterCore: 'OpenAmer',
      filterOwn: '내 것',
      empty: '일치하는 프롬프트 없음',
      emptyHint: '다른 주제를 선택하거나 검색을 지우세요.',
      newPrompt: '새 프롬프트',
      newPromptTitle: '제목',
      newPromptBody: '[자리표시자]가 포함된 프롬프트 텍스트',
      savePrompt: '프롬프트 저장',
      cancelPrompt: '취소',
      bookmark: '프롬프트 북마크',
      unsavePrompt: '북마크 삭제',
      removePrompt: '프롬프트 삭제',
      suggestedByCore: 'OpenAmer 추천',
      createdByYou: '내가 만든 프롬프트',
      insertHint: '프롬프트에서 누르면 작성창에 삽입됩니다',
      topics: {
        analyze: '분석',
        ask: '질문',
        assist: '지원',
        followUp: '후속',
        code: '코드',
        create: '생성',
        edit: '편집',
        learn: '학습',
        optimize: '최적화',
        personalize: '개인화',
        prepare: '준비',
        troubleshoot: '문제 해결'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[목적]에 대해 인공지능 지원 분석과 수동 분석을 비교: 강점, 사각지대, 어떤 경우에 어느 방법이 더 나은지.',
          title: '인공지능과 수동 분석 비교'
        },
        'compare-options': {
          body: '[프로젝트]에 대해 [옵션 가]와 [옵션 나]의 장단점을 같은 기준으로 나열한 뒤 이유와 함께 하나를 추천하세요.',
          title: '옵션 가와 나 비교 검토'
        },
        'compare-history': {
          body: '[프로젝트 또는 접근법]이 [시간 범위] 동안 어떻게 수행됐는지 비교하고 여전히 적용되는 교훈을 추출하세요.',
          title: '과거 성과 비교'
        },
        'summarize-differences': {
          body: '[사용 사례]에 대해 [도구 1]과 [도구 2]의 핵심 차이를 표로 요약: 기능, 비용, 노력, 위험.',
          title: '도구 차이 요약'
        },
        'root-cause': {
          body: '[증상]을 분석하고 근본 원인을 부수 효과와 분리하세요. 각 가설마다 이를 반증할 검사를 명시하세요.',
          title: '원인과 증상 분리'
        },
        'measure-claim': {
          body: '내 주장은 [주장]입니다. 이를 입증하거나 반증할 정확한 측정을 정의한 뒤 실행하고 수치를 보고하세요.',
          title: '주장을 측정으로 전환'
        },
        'clarify-scope': {
          body: '[작업]을 구현하기 전에 답변이 설계를 가장 크게 바꿀 다섯 가지 질문을 저에게 물으세요.',
          title: '구축 전 명확화'
        },
        'challenge-assumptions': {
          body: '이 계획이 [영역]에 대해 전제하는 모든 가정을 나열해. 검증된 것과 추측인 것을 표시해.',
          title: '숨은 가정 드러내기'
        },
        'whats-missing': {
          body: '여기서 [목표]를 완료라고 하려면 무엇이 빠졌어? 증거, 테스트, 문서, 오류 처리의 공백을 각각 따로 말해.',
          title: '아직 빠진 것'
        },
        'decision-record': {
          body: '[결정]에 대한 짧은 결정 기록을 써 줘: 맥락, 검토한 선택지, 선택, 결과, 그리고 이를 뒤집을 조건.',
          title: '결정 기록 작성'
        },
        'second-opinion': {
          body: '[계획 또는 코드]의 회의적인 검토자로 행동해. 어디서 가장 먼저 깨질 것 같고, 그에 대한 가장 저렴한 방어책은 뭐야?',
          title: '두 번째 의견 구하기'
        },
        'plan-my-day': {
          body: '이 프로젝트의 미완료 작업을 영향도순으로 정렬하고, 오늘 해야 할 세 가지를 각각의 이유와 함께 골라 줘.',
          title: '내 하루 계획'
        },
        'summarize-thread': {
          body: '이 대화를 요약해: 내린 결정, 열린 질문, 다음에 일어날 일. 150단어 이내로 유지해.',
          title: '이 스레드 요약'
        },
        'draft-reply': {
          body: '[메시지]에 대한 답장을 내 말투로 초안 작성해: 짧고 사실만, 군더더기 없이. 그들에게서 내가 아직 필요한 한 가지를 꼽아.',
          title: '답장 초안'
        },
        checklist: {
          body: '[목표]를 항목별 검증 단계가 있는 순서형 체크리스트로 바꿔, 증거 없이는 완료 표시할 수 없게 해.',
          title: '체크리스트로 바꾸기'
        },
        'meeting-notes': {
          body: '이 메모를 담당자와 다음 단계가 있는 실행 항목으로 바꾸고, 아직 정해지지 않은 것을 나열해.',
          title: '메모를 실행 항목으로'
        },
        'resume-work': {
          body: '이 프로젝트의 현재 상태를 읽고, 우리가 정확히 어디서 멈췄는지, 무엇이 검증됐는지, 단 하나의 다음 단계를 말해.',
          title: '멈춘 곳에서 이어가기'
        },
        'find-open-todos': {
          body: '이 프로젝트에서 TODO, FIXME, 절반만 끝난 코드 경로를 찾고, 방치할 경우 위험도순으로 순위를 매겨.',
          title: '미완료 지점 찾기'
        },
        'recap-session': {
          body: '[주제]에 대한 지난 세션을 다시 정리해: 디스크에서 무엇이 바뀌었는지, 무엇이 주장만 됐는지, 무엇이 아직 증명이 필요한지.',
          title: '지난 세션 다시 정리'
        },
        'catch-up-changes': {
          body: '[날짜 또는 커밋] 이후 이 저장소에서 무엇이 바뀌었는지 보여 주고, 동작 변경과 리팩터링 및 포맷팅을 분리해.',
          title: '변경 사항 파악하기'
        },
        'restore-context': {
          body: '[task]에 대한 컨텍스트를 저장소와 노트를 바탕으로 다시 구성: 무엇을 하는지, 어떻게 테스트되는지, 어디에서 주로 깨지는지.',
          title: '컨텍스트 복원하기'
        },
        'code-review': {
          body: '현재 변경 사항을 회귀, 빠진 엣지 케이스, 누락된 테스트 관점에서 리뷰. 심각도별로 파일과 라인 번호와 함께 결과 보고.',
          title: '코드 리뷰'
        },
        'implementation-plan': {
          body: '코드를 건드리기 전에 짧은 구현 계획 작성: 파일, 변경 순서, 위험 요소, 각 단계 검증 방법.',
          title: '구현 계획'
        },
        'explain-this': {
          body: '이것이 어떻게 동작하는지 설명하고 핵심 파일 안내: 진입점, 데이터 흐름, 눈에 잘 띄지 않는 부분.',
          title: '이 코드 설명하기'
        },
        'write-tests': {
          body: '이 변경 사항에 빠진 테스트 작성. 수정 전에는 실패하는 테스트 하나 포함. 실행하고 결과 출력.',
          title: '빠진 테스트 작성하기'
        },
        'find-bug': {
          body: '[symptom]이 왜 발생하는지 찾기. 한 번에 하나의 가설을 세우고 측정으로 증명하거나 기각한 뒤에야 코드 변경.',
          title: '버그 찾기'
        },
        'tighten-diff': {
          body: '이 변경 사항을 문제를 해결하는 최소 diff로 축소. 제외할 항목과 그 이유를 나열.',
          title: 'diff 최소화하기'
        },
        'scaffold-feature': {
          body: '[feature]을 엔드투엔드로 스캐폴딩: 데이터 모델, 진입점, 테스트, 문서. 생성하는 모든 파일명 명시.',
          title: '기능 스캐폴딩하기'
        },
        'write-readme': {
          body: '이 프로젝트의 README 작성: 무엇을 하는지, 실행 방법, 동작 검증 방법, 알려진 한계.',
          title: 'README 작성하기'
        },
        'api-endpoint': {
          body: '[resource]용 엔드포인트 추가: 라우트, 검증, 오류 케이스, 케이스별 테스트. 기존 패턴 따르기.',
          title: '엔드포인트 추가하기'
        },
        'ui-component': {
          body: '[component]을 기존 프리미티브로 구현: 로딩, 빈 상태, 오류, 전체 상태와 키보드 접근성 포함.',
          title: 'UI 컴포넌트 만들기'
        },
        'sample-data': {
          body: '[entity]용 현실적인 샘플 데이터 생성: UI가 견뎌야 할 엣지 케이스를 드러내는 20개 행.',
          title: '샘플 데이터 생성하기'
        },
        'rename-across': {
          body: '테스트, 문서, 설정을 포함해 [old name]이(가) 쓰이는 모든 곳을 [new name](으)로 바꿔라. 수정 전에 목록을 먼저 보여줘.',
          title: '코드베이스 전체 이름 변경'
        },
        'extract-function': {
          body: '[block]을(를) 테스트가 있는 이름 있는 함수로 추출해라. 동작은 그대로 유지하고 그 이름이 맞는 이유를 말해라.',
          title: '함수 추출'
        },
        'migrate-api': {
          body: '[call site]을(를) [new API](으)로 마이그레이션해라. 모든 동작 차이를 나열하고 각각을 테스트로 덮어라.',
          title: '새 API로 마이그레이션'
        },
        'update-deps': {
          body: '[dependency]을(를) 최신 호환 버전으로 업데이트하고 검사를 실행한 뒤, 무엇이 깨졌는지와 이를 고친 변경 내용을 보고해라.',
          title: '의존성 업데이트'
        },
        'format-pass': {
          body: '[path]에 포매터를 별도 커밋으로 실행해 다음 실제 변경을 읽기 쉽게 해라. 변경 내용이 포맷팅뿐임을 증명해라.',
          title: '포맷만 적용'
        },
        'tour-codebase': {
          body: '이 코드베이스 읽기 투어를 해줘: 전체를 가장 잘 설명하는 다섯 파일을 올바른 순서로, 각각 한 문장으로.',
          title: '코드베이스 투어'
        },
        'teach-concept': {
          body: '[related thing]에 대해 내가 아는 것에서 시작해 [concept]을(를) 가르쳐줘. 예제 하나와 함정 하나를 포함해서.',
          title: '개념을 가르쳐줘'
        },
        'trace-dataflow': {
          body: '[value]이(가) 시스템에 들어오는 곳부터 저장되고 렌더링되는 곳까지 추적해라. 각 단계를 파일과 함수로 밝혀라.',
          title: '데이터 흐름 추적'
        },
        'quiz-me': {
          body: '[topic]에 대해 점점 어려워지는 다섯 문제로 퀴즈를 내고, 내가 틀린 문제를 설명해줘.',
          title: '퀴즈 내줘'
        },
        'reading-list': {
          body: '[topic]에 대한 짧은 읽기 목록을 줘: 1차 자료를 먼저, 각각 무엇을 답하고 무엇을 답하지 않는지.',
          title: '읽기 목록 큐레이션'
        },
        'profile-hotpath': {
          body: '[path or function]을(를) 프로파일링하고 상위 세 비용을 숫자로 밝혀라. 측정이 반복될 때까지 아무것도 바꾸지 마라.',
          title: '핫 패스 프로파일링'
        },
        'reduce-tokens': {
          body: '답을 바꾸는 부분은 잃지 않고 [prompt or request]의 토큰 비용을 절반으로 줄여라. 전후를 보여줘.',
          title: '토큰 비용 줄이기'
        },
        'cache-plan': {
          body: '[call]의 캐시를 설계해라: 키, 무효화, 오래된 데이터 위험, 그리고 오래된 읽기가 발생할 수 없음을 증명하는 테스트.',
          title: '캐시 추가'
        },
        'query-tuning': {
          body: '[query]를 더 빠르게 만들고 전후 실행 계획을 보여줘. 계획이 바뀌지 않으면 그 사실을 알리고 멈춰.',
          title: '쿼리 튜닝'
        },
        'bundle-size': {
          body: '[bundle]이 [size]만큼 커진 원인을 설명하고 동작을 바꾸지 않고 제거해. 크기 차이를 증명해.',
          title: '번들 크기 줄이기'
        },
        'set-tone': {
          body: '이제부터 [tone, e.g. blunt and short] 스타일로 답해. 코드와 커밋은 영어로 유지해.',
          title: '말투 설정'
        },
        'set-format': {
          body: '결론을 먼저 답하고, 보조 설명은 최대 세 줄로. 도입 설명 없이, 마지막에 요약도 없이.',
          title: '답변 형식 설정'
        },
        'define-boundaries': {
          body: '이 프로젝트에 다음 규칙을 기억해: 항상 [do this], 절대 [do that]. 다시 묻지 말고 적용해.',
          title: '해야 할 것과 하지 않을 것 정의'
        },
        'remember-context': {
          body: '이것을 지속 컨텍스트로 저장해: [fact]. 다시 묻지 않고 앞으로의 세션에서 사용해.',
          title: '이 컨텍스트 기억하기'
        },
        'explain-my-style': {
          body: '내 최근 메시지를 읽고 작업 스타일을 다섯 가지로 요약한 뒤, 그에 맞추기 위해 무엇을 바꿔야 하는지 알려줘.',
          title: '내 스타일 읽기'
        },
        'release-checklist': {
          body: '[version]의 릴리스 체크리스트를 작성해: 무엇을 검증했는지, 무엇을 배포하는지, 무엇을 공지하는지, 롤백 트리거는 무엇인지.',
          title: '릴리스 체크리스트'
        },
        'migration-plan': {
          body: '[change]의 마이그레이션 계획을 작성해: 단계 순서, 두 번 실행해도 안전한 것, 각 단계를 검증하는 방법.',
          title: '마이그레이션 계획'
        },
        'test-plan': {
          body: '[feature]의 테스트 계획을 작성해: 중요한 케이스, 각 케이스당 테스트 하나, 무엇을 먼저 작성할지.',
          title: '테스트 계획'
        },
        'risk-register': {
          body: '[plan]의 위험 요소를 발생 가능성, 영향도, 가장 저렴한 조기 신호와 함께 나열해.',
          title: '위험 목록'
        },
        'rollback-plan': {
          body: '[change]의 롤백 계획을 작성해: 정확한 복구 단계, 보존해야 할 데이터, 롤백 성공을 증명하는 방법.',
          title: '롤백 계획'
        },
        'debug-repro': {
          body: '[버그]의 최소 재현을 만들고 실패하는 모습을 보여 주세요. 재현이 안정적이기 전에는 수정하지 마세요.',
          title: '재현 만들기'
        },
        'read-stacktrace': {
          body: '이 스택 트레이스를 읽고, 우리 코드에 속한 첫 프레임을 지목한 뒤, 그 시점의 코드 상태를 말하세요.',
          title: '스택 트레이스 읽기'
        },
        'flaky-test': {
          body: '[테스트]가 불안정한 이유를 찾으세요: 타이밍, 공유 상태, 환경 중 무엇인가요? 증거를 보고한 뒤 원인을 고치세요.',
          title: '불안정한 테스트 다루기'
        },
        'env-diff': {
          body: '[대상]이 작동하는 환경과 실패하는 환경을 비교하세요: 버전, 경로, 환경 변수, 권한.',
          title: '환경 비교'
        },
        'recover-state': {
          body: '이 상태는 손상되었습니다: [증상]. 무엇이 아직 온전한지 확인하고 백업한 뒤, 검증 가능한 단계를 하나씩 밟아 복구하세요.',
          title: '손상된 상태 복구'
        }
      }
    }
  },
  statusStack: {
    agents: '에이전트',
    background: count => `${count} 백그라운드`,
    subagents: count => `${count} ${count === 1 ? '서브에이전트' : '서브에이전트'}`,
    todos: (done, total) => `작업 ${done}/${total}`,
    running: '실행 중',
    stop: '중지',
    dismiss: '닫기',
    exit: code => `종료 ${code}`,
    coding: {
      title: '작업 트리',
      noBranch: '브랜치 없음',
      detached: '분리됨',
      clean: '변경 없음',
      changed: count => `${count} 변경됨`,
      ahead: count => `${count} 앞섬`,
      behind: count => `${count} 뒤짐`,
      review: '리뷰',
      close: '닫기',
      openChanges: '변경 사항 열기',
      openFile: '파일 열기',
      stage: '스테이지',
      unstage: '스테이지 해제',
      stageAll: '모두 스테이지',
      viewAsTree: '트리로 보기',
      viewAsList: '목록으로 보기',
      revert: '되돌리기',
      revertAll: '모두 되돌리기',
      revertConfirm: '이 파일의 변경 사항을 버리고 커밋된 상태로 복원할까요? 이 작업은 취소할 수 없습니다.',
      revertAllConfirm: '모든 변경 사항을 버리고 파일을 커밋된 상태로 복원할까요? 이 작업은 취소할 수 없습니다.',
      staged: '스테이지됨',
      noChanges: '변경 사항 없음',
      notRepo: 'Git 저장소 아님',
      noDiff: '표시할 차이 없음',
      scopeUncommitted: '커밋되지 않음',
      scopeBranch: '브랜치',
      scopeLastTurn: '마지막 턴',
      commit: '커밋',
      commitAndPush: '커밋 및 푸시',
      commitPlaceholder: '메시지 (⌘↵로 커밋)',
      generateCommitMessage: '커밋 메시지 생성',
      stopGenerating: '생성 중지',
      createPr: 'PR 생성',
      openPr: 'PR 열기',
      ghMissing: 'PR을 열려면 GitHub CLI(gh)를 설치하고 로그인하세요',
      agentShip: 'OpenAmer에 PR 열기 요청',
      agentShipPrompt:
        '현재 변경 사항을 검토하고 명확한 컨벤셔널 커밋 메시지로 커밋한 후 브랜치를 푸시하고 풀 리퀘스트를 여세요.',
      newBranch: '새 브랜치',
      branchOffFrom: base => `${base}에서 새 브랜치`,
      switchTo: branch => `${branch}로 전환`,
      switchFailed: branch => `${branch}(으)로 전환할 수 없습니다`,
      worktrees: '워크트리'
    }
  },
  updates: {
    stages: {
      idle: '준비 중…',
      prepare: '준비 중…',
      fetch: '다운로드 중…',
      pull: '거의 완료…',
      pydeps: '마무리 중…',
      update: 'OpenAmer 업데이트 중…',
      rebuild: '데스크톱 앱 다시 빌드 중…',
      restart: 'OpenAmer 다시 시작 중…',
      done: '업데이트 완료',
      manual: '터미널에서 업데이트',
      guiSkew: '데스크톱 앱 업데이트',
      error: '업데이트 일시 중지됨'
    },
    checking: '업데이트 확인 중…',
    checkFailedTitle: '업데이트를 확인할 수 없음',
    tryAgain: '다시 시도',
    notAvailableTitle: '업데이트 없음',
    unsupportedMessage: '이 OpenAmer 버전은 앱 내에서 자체 업데이트할 수 없습니다.',
    connectionRetry: '연결을 확인하고 다시 시도하세요.',
    latestBody: '최신 버전을 실행 중입니다.',
    latestBodyBackend: '백엔드가 최신 버전을 실행 중입니다.',
    allSetTitle: '준비 완료',
    availableTitle: '새 업데이트 사용 가능',
    availableBody: '새 OpenAmer 버전을 설치할 준비가 되었습니다.',
    availableTitleBackend: '백엔드 업데이트 사용 가능',
    availableBodyBackend: '연결된 OpenAmer 백엔드의 새 버전을 설치할 준비가 되었습니다.',
    availableBodyNoChangelog: '새 버전이 준비되었습니다. 이 설치 유형에는 릴리스 노트가 없습니다.',
    updateNow: '지금 업데이트',
    maybeLater: '나중에',
    moreChanges: count => `+ ${count}개의 변경 사항 ${count === 1 ? '변경' : '변경'}이 추가로 포함되었습니다.`,
    manualTitle: '터미널에서 업데이트',
    manualBody: 'OpenAmer를 명령줄에서 설치했으므로 업데이트도 거기서 실행됩니다. 터미널에 다음을 붙여넣으세요:',
    manualPickedUp: '다음에 OpenAmer를 실행할 때 새 버전이 적용됩니다.',
    guiSkewTitle: '데스크톱 앱 업데이트',
    guiSkewBody:
      '백엔드는 업데이트되었지만 이 데스크톱 앱 패키지는 변경되지 않았습니다. 일치하도록 OpenAmer 데스크톱 앱(AppImage / .deb / .rpm)을 업데이트하거나 다시 설치하세요.',
    copy: '복사',
    copied: '복사됨',
    done: '완료',
    applyingBody:
      'OpenAmer 업데이터가 자체 창에서 진행되며 완료되면 OpenAmer를 자동으로 다시 엽니다. 업데이트 중에는 OpenAmer를 직접 다시 열지 마세요.',
    applyingBodyBackend:
      '원격 백엔드가 업데이트를 적용하고 재시작합니다. 다시 돌아오면 OpenAmer가 자동으로 다시 연결됩니다.',
    applyingClose: '업데이트가 실행되는 동안 이 창이 닫히고, 그다음 OpenAmer가 자동으로 다시 열립니다.',
    errorTitle: '업데이트가 완료되지 않았습니다',
    errorBody: '걱정 마세요. 아무것도 손실되지 않았습니다. 지금 다시 시도할 수 있습니다.',
    notNow: '지금 안 함',
    applyStatus: {
      preparing: '백엔드 업데이트 중…',
      pulling: '백엔드 업데이트 중…',
      restarting: '업데이트를 로드하기 위해 백엔드 재시작 중…',
      notAvailable: '이 백엔드에서는 업데이트를 사용할 수 없습니다.',
      failed: '백엔드 업데이트 실패.',
      noReturn:
        '백엔드가 다시 온라인으로 돌아오지 않았습니다. 업데이트가 완료되지 않았을 수 있습니다 — 백엔드 호스트를 확인하세요.'
    },
    appErrors: {
      updateLocked:
        '업데이트 중단됨: 다른 OpenAmer 창이나 openamer를 실행 중인 터미널이 이 설치를 열어 두고 있습니다. 닫고 다시 시도하세요.',
      updateFailed:
        '업데이트가 완료되지 않았습니다. 걱정 마세요 — 아무것도 손실되지 않았습니다. 지금 다시 시도할 수 있습니다.'
    }
  },
  install: {
    stageStates: {
      pending: '대기 중',
      running: '설치 중',
      succeeded: '완료',
      skipped: '건너뜀',
      failed: '실패'
    },
    oneTimeTitle: 'OpenAmer 일회성 설치 필요',
    unsupportedDesc: platform =>
      `자동 첫 실행 설치는 아직 ${platform}에서 사용할 수 없습니다. 터미널을 열고 아래 명령을 실행한 다음 이 앱을 다시 실행하세요. 이후 실행에서는 이 단계를 건너뜁니다.`,
    installCommand: '설치 명령',
    copyCommand: '명령 복사',
    viewDocs: '설치 문서 보기',
    installTo: '설치 위치',
    retryAfterRun: '실행했습니다 -- 다시 시도',
    setupChoiceTitle: 'OpenAmer Desktop 설정',
    setupChoiceDesc: '이 앱을 이미 실행 중인 OpenAmer 게이트웨이에 연결하거나, 이 컴퓨터에 OpenAmer를 로컬 설치하세요.',
    connectExistingTitle: '기존 OpenAmer에 연결',
    connectExistingShort: '기존 항목 연결',
    connectExistingDesc: '세션 토큰 또는 브라우저 로그인으로 원격 백엔드를 사용하세요. 로컬 설치는 시작되지 않습니다.',
    installLocalTitle: 'OpenAmer를 로컬에 설치',
    installLocalDesc: 'OpenAmer를 다운로드하고 Python 환경을 만든 뒤 이 컴퓨터에서 백엔드를 실행하세요.',
    localStartUnavailable: '로컬 설치를 시작할 수 없습니다. OpenAmer Desktop을 다시 시작한 후 다시 시도하세요.',
    remoteSetupTitle: '기존 OpenAmer에 연결',
    remoteSetupDesc: '게이트웨이 URL을 입력하세요. OpenAmer Desktop이 토큰 또는 브라우저 로그인이 필요한지 감지합니다.',
    remoteUrlTitle: '게이트웨이 URL',
    remoteUrlDesc: 'OpenAmer 게이트웨이의 기본 URL을 사용하세요. 원격일 때는 https://를 포함하세요.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: '게이트웨이 인증 감지 중...',
    probeError: '해당 OpenAmer 게이트웨이에 연결할 수 없습니다.',
    identityProvider: 'ID 공급자',
    authTitle: '인증',
    authNeedsOauth: provider => `이 게이트웨이를 테스트하기 전에 ${provider}로 로그인하세요.`,
    authSignedIn: '브라우저 로그인 완료.',
    connected: '연결됨',
    signIn: '로그인',
    signInWith: provider => `${provider}로 로그인`,
    enterUrlFirst: '먼저 게이트웨이 URL을 입력하세요.',
    signInIncomplete: '인증이 완료되기 전에 로그인 창이 닫혔습니다.',
    tokenTitle: '세션 토큰',
    tokenDesc: '원격 게이트웨이의 .env 파일에서 세션 토큰을 붙여넣으세요.',
    pasteSessionToken: '세션 토큰 붙여넣기',
    incompleteSignInTest: '이 OAuth 보호 게이트웨이를 테스트하기 전에 로그인하세요.',
    incompleteTokenTest: '이 게이트웨이를 테스트하기 전에 세션 토큰을 입력하세요.',
    testConnection: '연결 테스트',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}에 연결되었습니다.`,
    applyRemote: '적용 후 다시 연결',
    backToSetup: '뒤로',
    failedTitle: '설치 실패',
    settingUpTitle: 'OpenAmer Agent 설정 중',
    finishingTitle: '마무리 중',
    failedDesc:
      '설치 단계 중 하나가 실패했습니다. Windows에서는 다른 OpenAmer CLI 또는 데스크톱 인스턴스가 실행 중일 때 발생할 수 있습니다. 실행 중인 OpenAmer 인스턴스를 모두 중지한 후 다시 시도하세요. 아래 세부 정보 또는 전체 기록은 데스크톱 로그를 확인하세요.',
    activeDesc:
      '일회성 설정입니다. OpenAmer 설치 프로그램이 종속성을 다운로드하고 머신을 구성하고 있습니다. 이후 실행에서는 이 단계를 건너뜁니다.',
    progress: (completed, total) => `${completed}/${total} 단계 완료`,
    currentStage: stage => ` -- 현재: ${stage}`,
    fetchingManifest: '설치 프로그램 매니페스트 가져오는 중...',
    error: '오류',
    hideOutput: '설치 프로그램 출력 숨기기',
    showOutput: '설치 프로그램 출력 표시',
    lines: count => `${count}줄 ${count === 1 ? '줄' : '줄'}`,
    noOutput: '아직 출력이 없습니다.',
    cancelling: '취소 중...',
    cancelInstall: '설치 취소',
    transcriptSaved: '전체 기록 저장 위치',
    copiedOutput: '복사됨!',
    copyOutput: '출력 복사',
    reloadRetry: '새로고침 후 다시 시도'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent 설정을 시작하겠습니다',
    headerDesc: '채팅을 시작하려면 모델 제공자를 연결하세요. 대부분의 옵션은 클릭 한 번이면 됩니다.',
    preparingInstall: 'OpenAmer가 설치를 마무리하고 있습니다. 첫 실행에서는 보통 1분 이내에 완료됩니다.',
    starting: 'OpenAmer 시작 중…',
    lookingUpProviders: '제공자 찾는 중...',
    collapse: '접기',
    otherProviders: '기타 제공자',
    haveApiKey: 'API 키가 있습니다',
    chooseLater: '나중에 제공자 선택',
    recommended: '권장',
    connected: '연결됨',
    featuredPitch: '구독 하나로 300+ 프런티어 모델 — OpenAmer 실행에 권장되는 방법',
    fireworksPitch: '직접 모델 API — Fireworks에서 호스팅하는 프런티어 모델',
    openRouterPitch: '키 하나로 수백 개 모델 — 좋은 기본값',
    apiKeyOptions: {
      fireworks: {
        short: '직접 모델 API',
        description: 'Fireworks AI에서 호스팅하는 모델에 직접 접근.'
      },
      openrouter: {
        short: '키 하나, 많은 모델',
        description: '키 하나로 수백 개 모델 호스팅. 신규 설치에 좋은 기본값.'
      },
      openai: {
        short: 'GPT급 모델',
        description: 'OpenAI 모델에 직접 접근.'
      },
      gemini: {
        short: 'Gemini 모델',
        description: 'Google Gemini 모델에 직접 접근.'
      },
      xai: {
        short: 'Grok 모델',
        description: 'xAI Grok 모델에 직접 접근.'
      },
      local: {
        short: '자체 호스팅',
        description: 'OpenAmer를 로컬 또는 자체 호스팅 OpenAI 호환 엔드포인트(vLLM, llama.cpp, Ollama 등)로 지정하세요.'
      }
    },
    backToSignIn: '로그인으로 돌아가기',
    getKey: '키 받기',
    replaceCurrent: '현재 값 바꾸기',
    pasteApiKey: 'API 키 붙여넣기',
    localApiKeyPlaceholder: 'API 키 (선택 — 엔드포인트에서 요구하는 경우에만)',
    couldNotSave: '자격 증명을 저장하지 못했습니다.',
    connecting: '연결 중',
    update: '업데이트',
    flowSubtitles: {
      pkce: '브라우저에서 로그인한 후 여기로 이어집니다',
      device_code: '브라우저에서 인증 페이지를 엽니다 — OpenAmer가 자동으로 연결됩니다',
      external: '터미널에서 한 번 로그인한 후 채팅으로 돌아오세요'
    },
    startingSignIn: provider => `${provider} 로그인 시작 중...`,
    verifyingCode: provider => `${provider}에서 코드 확인 중...`,
    connectedProvider: provider => `${provider} 연결됨`,
    connectedPicking: provider => `${provider} 연결됨. 기본 모델 선택 중...`,
    signInFailed: '로그인 실패. 다시 시도하세요.',
    pickDifferentProvider: '다른 제공자 선택',
    signInWith: provider => `${provider}로 로그인`,
    openedBrowser: provider => `브라우저에서 ${provider}을 열었습니다.`,
    authorizeThere: '거기에서 OpenAmer를 승인하세요.',
    copyAuthCode: '인증 코드를 복사해 아래에 붙여넣으세요.',
    pasteAuthCode: '인증 코드 붙여넣기',
    reopenAuthPage: '인증 페이지 다시 열기',
    autoBrowser: provider =>
      `브라우저에서 ${provider}을 열었습니다. 거기에서 OpenAmer를 승인하면 자동으로 연결됩니다 — 복사하거나 붙여넣을 필요가 없습니다.`,
    reopenSignInPage: '로그인 페이지 다시 열기',
    waitingAuthorize: '승인을 기다리는 중...',
    externalPending: provider =>
      `${provider}은(는) 자체 CLI로 로그인합니다. 터미널에서 이 명령을 실행한 후 돌아와서 "로그인했습니다"를 선택하세요:`,
    signedIn: '로그인했습니다',
    deviceCodeOpened: provider => `브라우저에서 ${provider}을(를) 열었습니다. 거기에 이 코드를 입력하세요:`,
    reopenVerification: '인증 페이지 다시 열기',
    copy: '복사',
    defaultModel: '기본 모델',
    freeTier: '무료 등급',
    pro: '프로',
    free: '무료',
    price: (input, output) => `Mtok당 ${input} 입력 / ${output} 출력`,
    change: '변경',
    startChatting: '시작',
    docs: provider => `${provider} 문서`
  },
  modelPicker: {
    title: '모델 전환',
    current: '현재:',
    unknown: '(알 수 없음)',
    search: '공급자 및 모델 필터링...',
    noModels: '모델을 찾을 수 없습니다.',
    addProvider: '공급자 추가',
    loadFailed: '모델을 불러올 수 없습니다',
    noAuthenticatedProviders: '인증된 공급자가 없습니다.',
    pro: '프로',
    proNeedsSubscription: '프로 모델은 유료 OpenAmer 구독이 필요합니다.',
    free: '무료',
    freeTier: '무료 티어',
    priceTitle: '백만 토큰당 입출력 가격',
    wasPrice: '이었음'
  },
  modelVisibility: {
    title: '모델',
    search: '모델 검색',
    noAuthenticatedProviders: '인증된 제공자가 없습니다.',
    addProvider: '제공자 추가…'
  },
  shell: {
    windowControls: '창 제어',
    paneControls: '창 제어',
    appControls: '앱 제어',
    modelMenu: {
      search: '모델 검색',
      noModels: '찾은 모델이 없습니다',
      editModels: '모델 편집…',
      refreshModels: '모델 새로고침',
      fast: '빠름'
    },
    modelOptions: {
      noOptions: '이 모델에 사용할 수 있는 옵션이 없습니다',
      options: '옵션',
      thinking: '사고',
      fast: '빠름',
      effort: '노력 수준',
      minimal: '최소',
      low: '낮음',
      medium: '중간',
      high: '높음',
      xhigh: '매우 높음',
      max: '맥스',
      ultra: '울트라',
      updateFailed: '모델 옵션 업데이트 실패',
      fastFailed: '빠른 모드 업데이트 실패'
    },
    gatewayMenu: {
      gateway: '게이트웨이',
      connected: '연결됨',
      connecting: '연결 중',
      offline: '오프라인',
      inferenceReady: '추론 준비됨',
      inferenceNotReady: '추론 준비 안 됨',
      checkingInference: '추론 확인 중',
      disconnected: '연결 끊김',
      openSystem: '시스템 패널 열기',
      connection: label => `연결: ${label}`,
      recentActivity: '최근 활동',
      viewAllLogs: '모든 로그 보기 →',
      messagingPlatforms: '메시징 플랫폼'
    },
    approvalMode: {
      title: '승인 모드',
      ariaLabel: mode => `승인 모드: ${mode}`,
      manual: '수동',
      manualDescription: '승인이 필요한 작업 전에 질문',
      smart: '스마트',
      smartDescription: '작업을 자동 평가하고 필요 시 질문',
      off: '끔',
      offDescription: '승인 프롬프트 없이 실행'
    },
    statusbar: {
      unknown: '알 수 없음',
      restart: '재시작',
      update: '업데이트',
      updateInProgress: '업데이트 진행 중',
      commitsBehind: (count, branch) => `${count}개 커밋 ${count === 1 ? '커밋' : '커밋'}이 ${branch}만큼 뒤처져 있음`,
      desktopVersion: version => `OpenAmer 데스크톱 v${version}`,
      backendVersion: version => `백엔드 v${version}`,
      clientLabel: version => `클라이언트 v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `원격: ${host}`,
      connectionCloud: host => `클라우드: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud에 연결됨(${host}) · 클릭하여 관리`,
      connectionSshTooltip: host => `SSH로 연결됨: ${host} · 클릭하여 관리`,
      connectionRemoteTooltip: host => `원격 백엔드에 연결됨: ${host} · 클릭하여 관리`,
      backendLabel: version => `백엔드 v${version}`,
      commit: sha => `커밋 ${sha}`,
      branch: branch => `브랜치 ${branch}`,
      closeCommandCenter: '명령 센터 닫기',
      openCommandCenter: '명령 센터 열기',
      showTerminal: '터미널 표시',
      hideTerminal: '터미널 숨기기',
      gateway: '게이트웨이',
      gatewayReady: '준비됨',
      gatewayNeedsSetup: '설정 필요',
      gatewayChecking: '확인 중',
      gatewayConnecting: '연결 중',
      gatewayOffline: '오프라인',
      gatewayRestarting: '재시작 중…',
      gatewayTitle: 'OpenAmer 추론 게이트웨이 상태',
      agents: '에이전트',
      closeAgents: '에이전트 닫기',
      openAgents: '에이전트 열기',
      subagents: count => `${count} ${count === 1 ? '서브에이전트' : '서브에이전트'}`,
      failed: count => `${count} 실패`,
      running: count => `${count} 실행 중`,
      cron: '크론',
      openCron: '크론 작업 열기',
      webhooks: '웹훅',
      openWebhooks: '웹훅 열기',
      starmap: '메모리 그래프',
      openStarmap: '메모리 그래프 열기',
      turnRunning: '실행 중',
      currentTurnElapsed: '현재 턴 경과 시간',
      contextUsage: '컨텍스트 사용량',
      contextUsagePanel: {
        categories: {
          conversation: '대화',
          mcp: 'MCP',
          memory: '메모리',
          rules: '규칙',
          skills: '스킬',
          subagent_definitions: '서브에이전트 정의',
          system_prompt: '시스템 프롬프트',
          tool_definitions: '도구 정의'
        },
        empty: '아직 컨텍스트 데이터 없음',
        loading: '내역 불러오는 중…',
        percentFull: percent => `${percent}% 가득 참`,
        title: '컨텍스트 사용량',
        tokenSummary: (used, max) => `${used} / ${max} 토큰`
      },
      openContextUsage: '컨텍스트 사용량 내역 열기',
      session: '세션',
      runtimeSessionElapsed: '런타임 세션 경과 시간',
      yoloOn: 'YOLO 켜짐 — 위험한 명령을 자동 승인합니다. 끄려면 클릭하세요. Shift+클릭하면 전역으로 전환됩니다.',
      yoloOff: 'YOLO 꺼짐 — 클릭하면 위험한 명령을 자동 승인합니다. Shift+클릭하면 전역으로 전환됩니다.',
      modelNone: '없음',
      noModel: '모델 없음',
      switchModel: '모델 전환',
      openModelPicker: '모델 선택기 열기',
      modelPinned: '사용자가 고정함; 새 채팅은 설정 기본값 대신 이를 사용합니다',
      modelTitle: (provider, model) => `모델 · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: '오른쪽 사이드바',
    panelsAria: '오른쪽 사이드바 패널',
    files: '파일 시스템',
    terminal: '터미널',
    noFolderSelected: '선택된 폴더 없음',
    changeCwdTitle: '작업 디렉터리 변경',
    remotePickerTitle: '원격 폴더 선택',
    remotePickerDescription: '연결된 백엔드에서 폴더를 탐색하세요.',
    remotePickerSelect: '폴더 선택',
    folderTip: cwd => `${cwd} — 클릭하여 폴더 변경`,
    openFolder: '폴더 열기',
    refreshTree: '트리 새로 고침',
    collapseAll: '모든 폴더 접기',
    previewUnavailable: '미리보기 사용 불가',
    couldNotPreview: path => `${path} 미리보기 실패`,
    noProjectTitle: '프로젝트 없음',
    noProjectBody: '프로젝트를 열어 파일을 찾아보고 변경 사항을 검토하세요.',
    noProjectOpen: '열린 프로젝트 없음',
    noDiffs: '차이점 없음',
    unreadableTitle: '읽을 수 없음',
    unreadableBody: error => `이 폴더를 읽을 수 없음 (${error}).`,
    emptyTitle: '비어 있음',
    emptyBody: '이 폴더는 비어 있습니다.',
    treeErrorTitle: '트리 오류',
    treeErrorBody: '파일 트리가 이 폴더를 렌더링하는 중 오류가 발생했습니다.',
    tryAgain: '다시 시도',
    loadingTree: '파일 트리 로드 중',
    loadingFiles: '파일 로드 중',
    terminalHide: '터미널 숨기기',
    terminalsAria: '터미널',
    terminalNew: '새 터미널',
    terminalCloseOthers: '다른 터미널 닫기',
    terminalCloseAll: '모두 닫기',
    addToChat: '채팅에 추가'
  },
  preview: {
    tab: '미리보기',
    closeTab: label => `${label} 닫기`,
    closeOthers: '다른 터미널 닫기',
    closeToRight: '오른쪽 탭 닫기',
    closeAll: '모두 닫기',
    closePane: '미리보기 패널 닫기',
    loading: '미리보기 불러오는 중',
    unavailable: '미리보기를 사용할 수 없음',
    opening: '여는 중...',
    hide: '숨기기',
    openPreview: '미리보기 열기',
    openInBrowser: '브라우저에서 열기',
    linkHint: '미리보기 패널을 보려면 ⌘/Ctrl 클릭',
    sourceLineTitle: '클릭하여 선택 · Shift 클릭하여 확장 · 작성창으로 드래그',
    source: '소스',
    renderedPreview: '미리보기',
    diff: '차이',
    unknownSize: '크기 알 수 없음',
    binaryTitle: '바이너리 파일로 보입니다',
    binaryBody: label => `${label} 미리보기 시 읽을 수 없는 텍스트가 표시될 수 있습니다.`,
    largeTitle: '이 파일은 큽니다',
    largeBody: (label, size) => `${label}은(는) ${size}입니다. OpenAmer는 처음 512 KB만 표시합니다.`,
    previewAnyway: '그래도 미리보기',
    truncated: '처음 512 KB만 표시 중.',
    noInlineTitle: '인라인 미리보기 없음',
    noInlineBody: mimeType => `${mimeType || 'This file type'}은(는) 여전히 컨텍스트로 첨부할 수 있습니다.`,
    edit: '편집',
    editing: '편집 중',
    unsavedChanges: '저장되지 않은 변경 사항',
    saveFailed: message => `저장 실패: ${message}`,
    diskChangedTitle: '디스크에서 파일 변경됨',
    diskChangedBody:
      '이 파일은 연 후 변경되었습니다. 내 버전으로 덮어쓰거나, 편집 내용을 버리고 다시 불러오시겠습니까?',
    overwrite: '덮어쓰기',
    discardReload: '버리고 다시 불러오기',
    console: {
      deselect: '항목 선택 해제',
      select: '항목 선택',
      copyFailed: '콘솔 출력 복사 실패',
      copyEntry: '이 항목 복사',
      sendEntry: '이 항목을 채팅으로 보내기',
      messages: count => `${count} 콘솔 메시지`,
      resize: '미리보기 콘솔 크기 조정',
      title: '미리보기 콘솔',
      selected: count => `${count} 선택됨`,
      sendToChat: '채팅으로 보내기',
      copySelected: '선택 항목을 클립보드에 복사',
      copyAll: '클립보드에 모두 복사',
      copy: '복사',
      clear: '지우기',
      empty: '아직 콘솔 메시지가 없습니다.',
      promptHeader: '미리보기 콘솔:',
      sentTitle: '채팅으로 전송됨',
      sentMessage: count => `${count}개 로그 항목 ${count === 1 ? 'y' : 'ies'}이 작성창에 추가됨`
    },
    web: {
      appFailedToBoot: '미리보기 앱 부팅 실패',
      serverNotFound: '서버를 찾을 수 없음',
      failedToLoad: '미리보기를 불러오지 못함',
      tryAgain: '다시 시도',
      restarting: 'OpenAmer가 다시 시작하는 중...',
      askRestart: 'OpenAmer에 서버 다시 시작 요청',
      lookingRestart: taskId => `OpenAmer가 다시 시작할 미리보기 서버를 찾는 중 (${taskId})`,
      restartingTitle: '미리보기 서버 다시 시작 중',
      restartingMessage: 'OpenAmer가 백그라운드에서 작업 중입니다. 진행 상황은 미리보기 콘솔에서 확인하세요.',
      startRestartFailed: message => `서버 다시 시작을 시작할 수 없습니다: ${message}`,
      restartFailed: '서버 다시 시작 실패',
      hideConsole: '미리보기 콘솔 숨기기',
      showConsole: '미리보기 콘솔 표시',
      hideDevTools: '미리보기 개발자 도구 숨기기',
      openDevTools: '미리보기 개발자 도구 열기',
      finishedRestarting: message =>
        `OpenAmer가 미리보기 서버 다시 시작을 완료했습니다${message ? `: ${message}` : ''}`,
      failedRestarting: message => `서버 다시 시작 실패: ${message}`,
      unknownError: '알 수 없는 오류',
      restartedTitle: '미리보기 서버가 다시 시작됨',
      reloadingNow: '미리보기를 다시 불러오는 중입니다.',
      restartFailedTitle: '미리보기 재시작 실패',
      restartFailedMessage: 'OpenAmer이 서버를 다시 시작하지 못했습니다.',
      stillWorking:
        'OpenAmer은 계속 작업 중이지만 아직 재시작 결과가 도착하지 않았습니다. 서버 명령이 포그라운드에서 실행 중일 수 있습니다.',
      workspaceReloading: '워크스페이스가 변경되어 미리보기를 다시 불러옵니다',
      fileChanged: url => `파일 변경됨, 미리보기 다시 불러오기: ${url}`,
      filesChanged: (count, url) => `파일 변경 ${count}건, 미리보기 다시 불러오기: ${url}`,
      watchFailed: message => `미리보기 파일을 감시할 수 없음: ${message}`,
      moduleMimeDescription:
        '모듈 스크립트가 잘못된 MIME 타입으로 제공되고 있습니다. 일반적으로 정적 파일 서버가 프로젝트 개발 서버 대신 Vite/React 앱을 제공하고 있음을 의미합니다.',
      loadFailedConsole: (code, message) => `불러오기 실패${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: '미리보기 페이지에 접속할 수 없습니다.',
      openTarget: url => `${url} 열기`,
      fallbackTitle: '미리보기'
    }
  },
  zones: {
    showHeader: '헤더 표시',
    hideHeader: '헤더 숨기기',
    minimize: '최소화',
    restore: '복원',
    closeRunningTitle: '실행 중인 탭을 닫을까요?',
    closeRunningBody:
      '이 채팅은 아직 작업 중입니다(또는 입력을 기다리는 중). 탭을 닫으면 숨겨지며, 세션은 진행 상태를 유지하고 사이드바에서 다시 열 수 있습니다.',
    closeRunningConfirm: '탭 닫기',
    closeOthers: '다른 탭 닫기',
    closeToRight: '오른쪽 탭 닫기',
    closeAll: '모두 닫기',
    newSessionTab: '새 세션 탭',
    split: dir => `${dir} 분할`,
    move: dir => `이동 ${dir}`,
    dirUp: '위',
    dirDown: '아래',
    dirLeft: '왼쪽',
    dirRight: '오른쪽',
    pluginDisabled: pluginId => `플러그인 "${pluginId}" 비활성화됨`,
    pluginDisabledBody: '패널을 다시 표시하려면 설정 → 플러그인에서 다시 활성화하세요.',
    missingPane: paneId => `패널 없음: ${paneId}`,
    editTitle: '배치',
    editHint: '레이아웃을 선택하거나 영역 간에 패널을 드래그하세요. 영역을 마우스 오른쪽 버튼으로 클릭해 분할하세요.',
    reset: '초기화',
    templates: '템플릿',
    custom: '사용자 지정',
    newGridLayout: '새 그리드 레이아웃',
    saveCurrentAs: '현재 배치를 템플릿으로 저장',
    nameLayoutPlaceholder: '이 레이아웃 이름 지정…',
    deletePreset: name => `${name} 삭제`,
    zoneEditorTitle: '영역 편집기',
    editorHintPre: '클릭하여 분할 · ',
    editorHintPost: ' 선 뒤집기 · 영역을 가로질러 드래그하여 병합 · 공유 가장자리를 드래그하여 크기 조정',
    templateColumns: '열',
    templateRows: '행',
    templateGrid: '그리드',
    templatePriority: '우선순위',
    zoneTag: index => `영역 ${index}`,
    mergeZones: count => `${count}개 영역 병합`,
    customZoneName: count => `사용자 지정 ${count}-구역`,
    layoutNamePlaceholder: fallback => `레이아웃 이름 (${fallback})`,
    saveApply: '저장 및 적용',
    notExpressible: '이 배치는 서로 맞물립니다(핀휠) — 아직 중첩 분할로 표현할 수 없습니다',
    zoneCount: count => `영역 ${count}개`
  },
  assistant: {
    thread: {
      loadingSession: '세션 로드 중',
      showEarlier: '이전 메시지 표시',
      loadingResponse: 'OpenAmer가 응답을 불러오는 중',
      resumeWhenBackgroundDone: count =>
        count === 1 ? '백그라운드 작업이 완료되면 재개합니다' : `백그라운드 작업 ${count}개가 완료되면 재개합니다`,
      thinking: '생각 중',
      today: time => `오늘, ${time}`,
      yesterday: time => `어제, ${time}`,
      copy: '복사',
      refresh: '새로 고침',
      moreActions: '추가 작업',
      branchNewChat: '새 채팅에서 분기',
      dismissError: '오류 닫기',
      readAloudFailed: '소리 내어 읽기 실패',
      preparingAudio: '오디오 준비 중...',
      stopReading: '읽기 중지',
      readAloud: '소리 내어 읽기',
      editMessage: '메시지 편집',
      expandMessage: '메시지 펼치기',
      scrollToBottom: '맨 아래로 스크롤',
      stop: '중지',
      restorePrevious: '이전 체크포인트 복원',
      restoreCheckpoint: '체크포인트 복원',
      restoreFromHere: '체크포인트 복원 — 이 프롬프트에서 다시 실행',
      restoreTitle: '이 체크포인트로 복원할까요?',
      restoreBody: '이 프롬프트 이후의 모든 내용은 대화에서 제거되며, 프롬프트가 여기서부터 다시 실행됩니다.',
      restoreConfirm: '복원 및 다시 실행',
      restoreNext: '다음 체크포인트 복원',
      goForward: '앞으로 이동',
      sendEdited: '편집한 메시지 보내기',
      attachingFile: '첨부 중…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer 게이트웨이가 연결되지 않았습니다',
      sendFailed: '승인 응답을 보낼 수 없습니다',
      run: '실행',
      command: '명령',
      moreOptions: '추가 승인 옵션',
      allowSession: '이 세션 허용',
      alwaysAllowMenu: '항상 허용…',
      jumpToApproval: '승인 필요',
      reject: '거부',
      alwaysTitle: '이 명령을 항상 허용할까요?',
      alwaysDescription: pattern =>
        `이렇게 하면 “${pattern}” 패턴이 영구 허용 목록(~/.openamer/config.yaml)에 추가됩니다. OpenAmer는 이 세션 또는 향후 세션에서 이런 명령을 다시 묻지 않습니다.`,
      alwaysAllow: '항상 허용'
    },
    clarify: {
      notReady: '명확화 요청이 아직 준비되지 않았습니다',
      gatewayDisconnected: 'OpenAmer 게이트웨이가 연결되지 않았습니다',
      sendFailed: '명확화 응답을 보내지 못했습니다',
      loadingQuestion: '질문 불러오는 중…',
      other: '기타(답변 입력)',
      placeholder: '답변을 입력하세요…',
      skip: '건너뛰기',
      skipped: '건너뜀',
      continueLabel: '계속',
      lateAnswer: (question, choice) => `회신: "${question}" — 내 답변: ${choice}`,
      lateAnswerTip: '이 답변을 후속 메시지로 작성',
      lateAnswerHint: '이 프롬프트는 더 이상 대기 중이 아닙니다. 후속 메시지로 작성하려면 옵션을 선택하세요.'
    },
    tool: {
      code: '코드',
      copyCode: '코드 복사',
      renderingImage: '이미지 렌더링 중',
      copyOutput: '출력 복사',
      copyCommand: '명령 복사',
      copyContent: '콘텐츠 복사',
      copyUrl: 'URL 복사',
      copyResults: '결과 복사',
      copyQuery: '쿼리 복사',
      copyFile: '파일 복사',
      copyPath: '경로 복사',
      outputAlt: '도구 출력',
      rawResponse: '원시 응답',
      copyActivity: '활동 복사',
      recoveredOne: '단계 1개 실패 후 복구됨',
      recoveredMany: count => `단계 ${count}개 실패 후 복구됨`,
      failedOne: '단계 1개 실패',
      failedMany: count => `단계 ${count}개 실패`,
      statusRunning: '실행 중',
      statusError: '오류',
      statusRecovered: '복구됨',
      statusDone: '완료',
      actions: {
        read: '읽음',
        reading: '읽는 중',
        opened: '열림',
        opening: '여는 중',
        failedToOpen: '열기 실패',
        searched: '검색함',
        searching: '검색 중',
        ran: '실행함',
        running: '실행 중',
        ranCode: '코드 실행함',
        runningCode: '스크립트 실행 중'
      },
      prefixes: {
        browser: '브라우저',
        web: '웹'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${command} ${action}`,
        actionQuoted: (action, value) => `“${value}” ${action}`,
        actionTarget: (action, target) => `${target} ${action}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `실행 중 ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `실행 중 ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: '페이지 요소 클릭함',
          pending: '페이지 요소 클릭 중',
          pendingAction: '클릭 중'
        },
        browser_fill: {
          done: '양식 필드 채움',
          pending: '양식 필드 채우는 중',
          pendingAction: '입력 중'
        },
        browser_navigate: {
          done: '페이지 열림',
          pending: '페이지 여는 중',
          pendingAction: '여는 중'
        },
        browser_snapshot: {
          done: '페이지 스냅샷 캡처됨',
          pending: '페이지 스냅샷 캡처 중',
          pendingAction: '캡처 중'
        },
        browser_take_screenshot: {
          done: '스크린샷 캡처됨',
          pending: '스크린샷 캡처 중',
          pendingAction: '캡처 중'
        },
        browser_type: {
          done: '페이지에서 입력함',
          pending: '페이지에서 입력 중',
          pendingAction: '입력 중'
        },
        clarify: {
          done: '질문함',
          pending: '질문하는 중',
          pendingAction: '질문 중'
        },
        cronjob: {
          done: 'Cron 작업',
          pending: 'Cron 작업 예약 중',
          pendingAction: '예약 중'
        },
        edit_file: {
          done: '파일 편집함',
          pending: '파일 편집 중',
          pendingAction: '편집 중'
        },
        execute_code: {
          done: '코드 실행함',
          pending: '스크립트 실행 중',
          pendingAction: '스크립트 실행 중'
        },
        image_generate: {
          done: '이미지 생성됨',
          pending: '이미지 생성 중',
          pendingAction: '생성 중'
        },
        list_files: {
          done: '파일 목록 조회됨',
          pending: '파일 목록 조회 중',
          pendingAction: '조회 중'
        },
        patch: {
          done: '파일 패치됨',
          pending: '파일 패치 중',
          pendingAction: '패치 중'
        },
        read_file: {
          done: '파일 읽음',
          pending: '파일 읽는 중',
          pendingAction: '읽는 중'
        },
        search_files: {
          done: '파일 검색됨',
          pending: '파일 검색 중',
          pendingAction: '검색 중'
        },
        session_search_recall: {
          done: '세션 기록 검색됨',
          pending: '세션 기록 검색 중',
          pendingAction: '검색 중'
        },
        terminal: {
          done: '명령어 실행됨',
          pending: '명령어 실행 중',
          pendingAction: '실행 중'
        },
        todo: {
          done: '할 일 목록 업데이트됨',
          pending: '할 일 목록 업데이트 중',
          pendingAction: '업데이트 중'
        },
        vision_analyze: {
          done: '이미지 분석됨',
          pending: '이미지 분석 중',
          pendingAction: '분석 중'
        },
        web_extract: {
          done: '웹페이지 읽기',
          pending: '웹페이지 읽는 중',
          pendingAction: '읽는 중'
        },
        web_search: {
          done: '웹 검색함',
          pending: '웹 검색 중',
          pendingAction: '검색 중'
        },
        write_file: {
          done: '파일 편집함',
          pending: '파일 편집 중',
          pendingAction: '편집 중'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer 게이트웨이가 연결되지 않음',
    sudoSendFailed: 'sudo 비밀번호를 보낼 수 없음',
    secretSendFailed: '시크릿을 보낼 수 없음',
    sudoTitle: '관리자 비밀번호',
    sudoDesc:
      'OpenAmer가 권한 명령을 실행하려면 sudo 비밀번호가 필요합니다. 이 비밀번호는 로컬 에이전트에만 전송됩니다.',
    sudoPlaceholder: 'sudo 비밀번호',
    secretTitle: '시크릿 필요',
    secretDesc: '계속하려면 OpenAmer에 자격 증명이 필요합니다.',
    secretPlaceholder: '시크릿 값'
  },
  desktop: {
    audioReadFailed: '녹음된 오디오를 읽지 못했습니다',
    sessionUnavailable: '세션을 사용할 수 없습니다',
    createSessionFailed: '새 세션을 만들 수 없습니다',
    promptFailed: '프롬프트 실패',
    providerCredentialRequired: '첫 메시지를 보내기 전에 제공자 자격 증명을 추가하세요.',
    emptySlashCommand: '빈 슬래시 명령',
    desktopCommands: '데스크톱 명령',
    skillCommandsAvailable: count => `${count}개 스킬 명령을 사용할 수 있습니다.`,
    warningLine: message => `경고: ${message}`,
    yoloArmed: '이 채팅에 YOLO 적용됨',
    yoloOff: 'YOLO 끔',
    yoloSystem: active => `이번 세션에 YOLO ${active ? '켜기' : '끄기'} 적용`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO를 전환할 수 없습니다',
    profileStatus: current =>
      `프로필: ${current}. 다른 프로필에서 채팅을 시작하려면 /profile <name> 또는 "새 세션" 선택기를 사용하세요.`,
    unknownProfile: '알 수 없는 프로필',
    noProfileNamed: (target, available) => `이름이 "${target}"인 프로필이 없습니다. 사용 가능: ${available}`,
    newChatsProfile: name => `새 채팅은 프로필 ${name}을 사용합니다.`,
    setProfileFailed: '프로필 설정 실패',
    sttDisabled: '설정에서 음성 텍스트 변환이 비활성화되어 있습니다.',
    stopFailed: '중지 실패',
    regenerateFailed: '재생성 실패',
    editFailed: '편집 실패',
    resumeFailed: '재개 실패',
    resumeStrandedTitle: '이 세션을 불러오지 못했습니다',
    resumeStrandedBody:
      '이 세션 연결에 실패했고 자동 재시도가 중단되었습니다. 게이트웨이가 실행 중인지 확인한 후 다시 시도하세요.',
    resumeRetry: '다시 시도',
    nothingToBranch: '분기할 항목 없음',
    branchNeedsChat: '분기하기 전에 채팅을 시작하거나 재개하세요.',
    sessionBusy: '세션 사용 중',
    branchStopCurrent: '이 채팅을 분기하기 전에 현재 턴을 중지하세요.',
    branchNoText: '이 메시지에는 분기할 텍스트가 없습니다.',
    branchTitle: n => `초안: 분기 #${n}`,
    branchFailed: '분기 실패',
    deleteFailed: '삭제 실패',
    archived: '보관됨',
    archiveFailed: '보관 실패',
    cwdChangeFailed: '작업 디렉터리 변경 실패',
    cwdStagedTitle: '작업 디렉터리 준비됨',
    cwdStagedMessage: '이 활성 세션에 cwd 변경을 적용하려면 데스크톱 백엔드를 다시 시작하세요.',
    modelSwitchFailed: '모델 전환 실패',
    sessionExported: '세션 내보냄',
    sessionExportFailed: '세션을 내보낼 수 없습니다',
    imageSaved: '이미지 저장됨',
    downloadStarted: '다운로드 시작됨',
    restartToUseSaveImage: '이미지 저장을 사용하려면 OpenAmer Desktop을 다시 시작하세요.',
    restartToSaveImages: '이미지를 저장하려면 OpenAmer Desktop을 다시 시작하세요',
    imageDownloadFailed: '이미지 다운로드 실패',
    openImage: '이미지 열기',
    downloadImage: '이미지 다운로드',
    savingImage: '이미지 저장 중',
    imagePreviewFailed: '이미지 미리보기 실패',
    imageAttach: '이미지 첨부',
    imageWriteFailed: '이미지를 디스크에 쓰지 못했습니다.',
    imageAttachFailed: '이미지 첨부 실패',
    attachImages: '이미지 첨부',
    clipboard: '클립보드',
    noClipboardImage: '클립보드에 이미지가 없습니다',
    clipboardPasteFailed: '클립보드 붙여넣기 실패',
    dropFiles: '파일 놓기',
    handoff: {
      pickPlatform: '대상 선택',
      success: platform => `${platform}로 인계했습니다. 언제든 여기서 재개하세요.`,
      systemNote: platform => `↻ ${platform}로 인계했습니다 — 언제든 여기서 재개하세요.`,
      failed: error => `인계 실패: ${error}`,
      timedOut: '게이트웨이 대기 시간 초과. `openamer gateway`가 실행 중인가요?'
    }
  },
  errors: {
    genericFailure: '문제가 발생했습니다',
    boundaryTitle: '인터페이스에 문제가 발생했습니다',
    boundaryDesc: '화면에 예상치 못한 오류가 발생했습니다. 채팅과 설정은 안전합니다.',
    reloadWindow: '창 새로고침',
    openLogs: '로그 열기'
  },
  ui: {
    search: {
      clear: '검색 지우기'
    },
    pagination: {
      label: '페이지네이션',
      previous: '이전',
      previousAria: '이전 페이지로 이동',
      next: '다음',
      nextAria: '다음 페이지로 이동'
    },
    sidebar: {
      title: '사이드바',
      description: '모바일 사이드바를 표시합니다.',
      toggle: '사이드바 전환'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer 에이전트가 준비되었습니다.',
          '오늘은 무엇을 만들어볼까요?',
          '어디서든 시작하세요.',
          '프롬프트 하나로 연결되는 당신의 워크스페이스.',
          '준비되었습니다.'
        ],
        bodies: [
          '질문을 하거나, 오류를 붙여넣거나, 저장소를 알려주세요. 코드를 읽고 도구를 실행하며 배포를 도와드릴 수 있습니다.',
          '작업 내용을 직접 설명해 주세요. 적절한 도구를 선택하고 계획을 설명하며, 위험한 단계 전에는 확인을 요청하겠습니다.',
          '파일 경로, 트레이스백 또는 대략적인 아이디어를 입력하세요. 조사하고 다음 단계를 제안하며, 모든 변경 사항은 되돌릴 수 있게 유지하겠습니다.',
          '저장소 검색, 파일 수정, 테스트 실행, PR 생성을 수행합니다. 목표를 알려주시면 기계적인 작업은 제가 처리하겠습니다.',
          '작업, 질문 또는 코드 조각을 입력하세요. 세션을 기억하고 출처를 인용하며, 불확실할 때는 멈춰서 질문하겠습니다.'
        ]
      },
      catgirl: {
        headlines: [
          '냐~ 오늘은 뭘 해킹해볼까요?',
          '*기지개* 코딩 준비 완료, 냐',
          '무르릅! 새 세션이 열렸어요',
          '꼬리 세우고, 발톱은 숨기고',
          '냐아~ OpenAmer 보고합니다'
        ],
        bodies: [
          '파일을 붙여넣거나, 버그를 툭툭 건드리거나, 저장소를 던져주세요. 실패하는 테스트를 덮치고 깔끔한 diff를 남길게요, 냥~',
          '작업을 설명해 주세요. 패치하고 테스트하고 당신의 PR을 보며 가르릉거릴게요. 조심하세요 - 사용하지 않는 import는 앙 물어버릴 거예요!',
          '목표를 알려주시면 코드베이스 전체를 쫓아갈게요. 읽기, 수정, 실행 - 모두 씰룩이는 꼬리와 함께.',
          '오류나 계획을 붙여넣어 주세요. 사냥하듯 디버깅할게요: 조용하게, 철저하게, 가끔은 우다다하며.',
          '말씀만 하세요. 파일을 읽고 테스트를 실행하고, 깔끔한 커밋과 함께 당신의 브랜치에 웅크리고 있을게요.'
        ]
      },
      concise: {
        headlines: ['준비됨.', '입력 대기 중', '시작', '대기 중', '당신 차례입니다'],
        bodies: [
          '작업을 설명해 주세요. 제가 처리하겠습니다.',
          '코드, 오류 또는 목표를 붙여넣으세요. 짧은 답변, 빠른 수정.',
          '질문하세요. 파일을 읽고 테스트를 실행하고 패치를 배포합니다. 군더더기 없이.',
          '한 줄이면 충분합니다. 중요한 경우에만 상세히 설명하겠습니다.',
          '명령, 질문 또는 파일 경로를 입력하세요. 나머지는 제가 처리합니다.'
        ]
      },
      creative: {
        headlines: [
          '빈 저장소, 기다리는 커서',
          '새 캔버스, 따뜻한 컴파일러',
          '무언가 만들어 봅시다',
          '새 파일, 새로운 가능성',
          '뮤즈가 패치되었습니다'
        ],
        bodies: [
          '무엇을 만들어볼까요? 아이디어, 반쯤 망가진 함수, 혹은 꿈을 붙여넣어 주세요. 구체적인 형태로 스케치해 드릴게요.',
          '불꽃을 일으켜 주세요 - 기능, 리팩토링, 혹은 파격적인 프로토타입. 실행 가능한 코드로 바꿔 드릴게요.',
          '아직 존재하지 않는 것을 설명해 주세요. 테스트, 파일, API를 모아 작동하는 초안을 만들겠습니다.',
          '명세서가 아닌 의도를 가져오세요. 빠르게 프로토타입을 만들고, 나중에 다듬고, 여백에서 세상을 다시 쓸 수 있습니다.',
          '무엇을 쫓고 있는지 알려주세요. 예제를 리믹스하고 코드 조각을 조정하여 깔끔한 커밋을 남기겠습니다.'
        ]
      },
      helpful: {
        headlines: [
          '준비되었습니다',
          '오늘 무엇을 도와드릴까요?',
          '시작해 봅시다',
          '필요한 것을 말해 주세요',
          '안녕하세요, OpenAmer입니다'
        ],
        bodies: [
          '저장소 열기, 테스트 실행, 버그 수정, PR 초안 작성 중 무엇이든 요청하세요. 단계별로 함께 진행할게요.',
          '파일을 지정하거나, 오류를 붙여넣거나, 만들고 있는 것을 설명하세요. 그다음은 제가 맡을게요.',
          '시도해 보세요: 변경 사항 검토, 테스트 모음 실행, 이 함수 설명. 코드에 대해 무엇이든 물어보세요.',
          '파일 편집, 명령 실행, 웹 검색, 까다로운 버그 안내를 할 수 있어요. 작업만 설명해 주세요.',
          '저장소 경로나 질문을 공유해 시작하세요. 답변은 명확하게 유지하고, 제가 건드린 파일로 다시 연결해 드려요.'
        ]
      },
      hype: {
        headlines: [
          '가자! 출시할 준비 완료!',
          'OpenAmer 온라인. 가자.',
          '새 세션, 무한 승리',
          '완전히 준비 완료',
          '준비됐어요. 아주 준비됐어요. 너무 준비됐어요.'
        ],
        bodies: [
          '그 버그, 그 저장소, 그 엉뚱한 기능 아이디어를 붙여넣으세요. 저는 완전히 집중했어요. 깔끔한 변경 사항. 테스트 통과. 지금 바로.',
          '작업을 던져 주고 제가 해내는 걸 지켜보세요. 파일 읽기, 테스트 실행, PR 생성. 오늘은 절대 지지 않아요, 친구.',
          '제일 까다로운 버그를 가져와. 목숨 걸고 읽고, 패치하고, 테스트하고, 커밋할게. 가자!',
          '작업을 설명해 줘. 파일을 빠르게 훑고, 실패한 테스트를 박살 내고, 끝내주는 커밋을 남길게. 가자 가자!',
          '사소한 오타든 대규모 리팩터든 상관없어. 오늘은 깔끔한 코드를 내보낼 거야. 작업을 말해 주고 함께 일하자.'
        ]
      },
      kawaii: {
        headlines: [
          '안녕하세요! 도울 준비 됐어요! (^_^)',
          'OpenAmer짱이 왔어요! <3',
          '같이 코딩해요!! :3',
          '당신의 소원을 기다릴게요~',
          '준비 완료, 행복해요! (>.<)'
        ],
        bodies: [
          '버그나 파일 경로를 붙여 넣어 주세요. 아주 살살 고쳐 드릴게요. 테스트, 변경 사항, PR까지 모두 각별한 마음으로! *반짝*',
          '무엇을 만드는지 알려 주세요! 리팩터, 작은 도우미, 크고 무서운 저장소를 모두 좋아해요 (>w<)',
          '오류, 목표, 아니면 폴더 전체를 던져 주세요. 사랑 듬뿍 담아 깔끔한 커밋 메시지로 정리해 드릴게요!',
          '한 번에 하나씩, 깔끔하게 끝내요! 테스트를 돌리고, 파일을 패치하고, 저장소를 다시 아늑하게 만들어 드릴 수 있어요 <3',
          '안녕이라고 말하거나 스택 트레이스를 붙여넣으세요! 너무 작은 작업도, 너무 얽힌 저장소도 없습니다. 함께 풀어 봅시다!'
        ]
      },
      noir: {
        headlines: [
          '또 다른 저장소, 또 다른 비 오는 밤',
          '커서가 깜박이네요. 저도요.',
          'OpenAmer. 코드 조사관.',
          '조용한 밤, 열린 프롬프트',
          '작은 사건도 없어요'
        ],
        bodies: [
          '무엇이 고장 났는지 알려 주세요. 파일을 읽고, 지문을 찾고, 아침까지 책상 위에 변경 내역을 남겨 둘게요.',
          '버그가 있네요. 저에겐 인내심과 터미널이 있어요. 사건을 지정하면 입을 열 때까지 파헤칠게요.',
          '스택 트레이스, 용의자 파일, 알리바이를 붙여넣으세요. 행간을 읽고 진실을 가지고 돌아오겠습니다.',
          '모든 버그는 흔적을 남깁니다. 저장소와 단서를 주세요. 따라가서 패치하고 사건 파일을 닫겠습니다.',
          '오타, 세그폴트, 완전히 썩은 아키텍처까지 - 열쇠를 넘겨주세요. 깨끗한 테스트를 가지고 돌아오겠습니다.'
        ]
      },
      philosopher: {
        headlines: [
          '코딩은 곧 탐구입니다. 질문하세요.',
          '깜빡이는 커서, 열린 마음',
          '한 가지 질문으로 시작하세요',
          '코드를 살펴본 뒤 말하세요',
          '검토하지 않은 저장소는 실행할 가치가 없다'
        ],
        bodies: [
          '당신 앞에 어떤 문제가 있나요? 설명해 주세요. 그 형태와 원인, 해결책을 살펴보겠습니다.',
          '모든 버그는 변장한 질문입니다. 질문을 공유해 주세요. 읽고 추론한 뒤 답과 패치를 돌려드리겠습니다.',
          '무엇을 만들거나 이해하고 싶나요? 기본 원리부터 추론하고, 편집하고, 테스트로 검증하겠습니다.',
          '원하는 목표를 설명해 주세요. 파일과 테스트, 문서를 통해 추구하고, 그 과정에서 찾은 것을 보고하겠습니다.',
          '경로나 퍼즐, 원칙을 공유해 주세요. 논리를 추적하고, 변경을 제안하며, 각 편집을 정당화하겠습니다.'
        ]
      },
      pirate: {
        headlines: [
          '아호이! 저장소를 항해할 준비 완료',
          '키를 잡은 OpenAmer, 아르르',
          '선장님, 무슨 작업인가요?',
          '닻을 올려라, 키보드 준비 완료',
          '요호! 명령 대기 중'
        ],
        bodies: [
          '사냥감을 대라—버그, 기능, 저주받은 테스트—내가 쫓아가 잡는다, 친구. 차이는 전리품.',
          '해도를 가리켜라(코드), 선체를 수리하고 대포(테스트)를 쏘고 깨끗한 PR을 올리겠다.',
          '오류나 계획을 붙여넣어라, 이 망할 놈아. 스택 트레이스를 헤치고 보물을 가져오마: 통과한 테스트.',
          '표시된 곳이 어디인지 말해라. 나는 제대로 된 선원의 규율로 읽고, 고치고, 커밋한다, 아르르.',
          '버그, 저장소 경로, 엉뚱한 아이디어를 던져라. 문서를 털어 작동하는 코드로 돌아오마.'
        ]
      },
      shakespeare: {
        headlines: [
          '무슨 작업을 가져왔느냐?',
          '들어라! OpenAmer 준비됐다',
          '저장소 소식은 무엇이냐?',
          '무대는 준비됐고, 커서가 깜빡인다',
          '말해라, 내가 행동하마'
        ],
        bodies: [
          '버그와 파일, 지친 테스트를 말하라. 학자의 손과 정직한 디프로 고치리라.',
          '그대를 괴롭히는 코드를 말하라. 읽고 고쳐 가장 깔끔하고 공정한 패치를 만들리라.',
          '스택 트레이스나 꿈을 내놓으라. 파일을 넘나들고 테스트를 실행해 가장 평이한 시로 보고하리라.',
          '목표를 설명하라, 그대여. 브랜치는 가지런히 정리되고 버그는 이 땅에서 쫓겨나리라.',
          '의도 한 줄이면 충분하다. 읽고, 고치고, 커밋해 그대의 기록을 흠 없이 남기리라.'
        ]
      },
      surfer: {
        headlines: [
          '이봐 친구, 무슨 작업이야?',
          '파도가 깔끔하네, 코딩 준비 완료',
          '프롬프트에서 파도 타는 중',
          '도와줄 생각에 신나, 친구',
          '조수가 들어왔고, 커서가 깜빡여'
        ],
        bodies: [
          '파일이든 버그든 험한 스택 트레이스든 던져봐 - 내가 헤쳐 나갈게. 깔끔한 디프, 테스트 통과, 실패 없음.',
          '저장소 경로나 널 괴롭히는 버그를 붙여넣어. 함께 들어가 고치고 나오면 끝. 쉬워.',
          '분위기만 말해줘: 기능, 리팩터, 핫픽스. 테스트 돌리고 패치 배포하고 느긋하게 갈게, 친구.',
          '큰 버그? 작은 오타? 전면 재작성? 그냥 알려줘. 코드는 내가 처리하고, 넌 멋진 커밋들로 느긋하게 쉬어.',
          '작업 이름만 말해, 바로 시작할게. 읽고, 고치고, 테스트하고, 새벽 순찰보다 매끄러운 커밋을 남길게.'
        ]
      },
      teacher: {
        headlines: [
          '수업 시작',
          '오늘은 무엇을 배울까?',
          '차근차근 안내할 준비됐어',
          '질문을 가져와',
          '기초부터 시작하자'
        ],
        bodies: [
          '파일, 개념, 오류 무엇이든 물어봐. 해결법만이 아니라 이유를 설명하고, 예제도 보여줄게.',
          '리뷰할 코드, 디버깅할 버그, 풀어볼 개념을 붙여넣어. 단계별로 안내할게.',
          '문제를 공유해. 부분으로 나눠 설명하고, 다음 문제는 혼자 풀 수 있게 만들어줄게.',
          '함께 코드를 읽고 근본 원인을 찾아, 다음에 재사용할 수 있는 사고 모델을 만들자.',
          '주제를 입력하거나 스니펫을 붙여넣으세요. 설명, 글로 된 도식, 연습 문제를 제공합니다.'
        ]
      },
      technical: {
        headlines: [
          '셸 마운트됨. 입력 대기 중.',
          '에이전트 루프 유휴',
          '디스패치 준비 완료',
          '표준 입력 열림',
          '도구 초기화됨'
        ],
        bodies: [
          '저장소 경로, 실패한 테스트 또는 스택 트레이스를 제공하세요. 도구: 파일 시스템, 깃, 실행, 검색, 패치, HTTP.',
          '도구 호출을 트리거하려면 프롬프트를 보내세요. 다중 파일 편집, 테스트 실행, 깃 작업, 웹 가져오기를 지원합니다.',
          '작업을 입력하세요. 계획하고 도구를 호출하며 출력을 검증합니다. 로그는 인라인으로 스트리밍되고, 차이는 적용 전에 반환됩니다.',
          '자연어 또는 구조화된 명령을 받습니다. 일반 흐름: 읽기 -> 계획 -> 패치 -> 테스트 -> 보고.',
          '파일 시스템, 터미널, 깃, 브라우저, 검색. 변경 사항을 설명하세요. 차이와 테스트 출력을 반환합니다.'
        ]
      },
      uwu: {
        headlines: [
          '우우, 도와줄 준비 완료!',
          'OpenAmer 님이 듣고 있어요',
          '*작은 키보드 소리*',
          '우리 같이 고쳐요!',
          '명령을 기다리고 있어요!'
        ],
        bodies: [
          '버그 있는 파일이나 목표를 붙여 넣어 주세요~ 읽고, 고치고, 테스트할게요. 변경 내용마다 작은 발자국을 남겨요 우우',
          '작업을 말해 주세요, 아무리 작아도~ 깔끔한 커밋과 부드러운 리팩터링을 약속해요, 냐아~',
          '여기에 오류 메시지를 넣어 주세요! 범인을 찾아 고치고, 뒤에 행복한 테스트 스위트를 남길게요 우우',
          '저장소 경로나 버그를 주세요. 제가 처리할게요 우우. 나쁜 코드에는 으르렁, 당신에게는 친절하게~',
          '테스트를 실행하고, 파일을 편집하고, 한번 봐 달라는 PR을 열 수 있어요. 말만 해 주세요, 친구 우우'
        ]
      }
    },
    fallback: {
      headlines: [
        '오늘은 무엇을 옮길까요?',
        '무슨 생각 중이세요?',
        'OpenAmer가 무엇을 살펴봐야 할까요?',
        '어디서부터 시작할까요?',
        '무엇을 먼저 살펴봐야 할까요?'
      ],
      bodies: [
        '버그, 브랜치, 계획 또는 대략적인 아이디어를 보내 주세요. 저장소를 살펴보고 다음 구체적인 단계로 바꿔 드릴게요.',
        '코드, 질문 또는 막힌 부분을 가져오세요. 변경하기 전에 상황을 먼저 파악할게요.',
        '작업, 실패 경로 또는 미완성 계획을 보내 주세요. 실행으로 옮길 수 있게 도와드릴게요.',
        '문제, 목표 또는 파일을 가져오세요. 먼저 살펴보고 다음 단계를 구체적으로 유지할게요.',
        '가지고 있는 맥락을 보내 주세요. 계획이나 수정안으로 정리하도록 도와드릴게요.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} 모드가 켜져 있습니다. 무엇을 작업할까요?',
        '${label} OpenAmer가 무엇을 확인해야 할까요?',
        '${label} 모드가 준비되었습니다.',
        '${label} OpenAmer가 무엇을 처리해야 할까요?',
        '어디부터 시작할까요?'
      ],
      bodies: [
        '작업, 파일 또는 대략적인 아이디어를 보내 주세요. 설정하신 보이스를 사용하고 이 저장소에 기반해 작업하겠습니다.',
        '맥락이나 막힌 부분을 가져오세요. 설정하신 성격에 맞춰 드릴게요.',
        '문제, 파일 또는 아이디어를 보내 주세요. 설정하신 성격을 따르겠습니다.',
        '여기에 작업을 남겨 주세요. 작업이 저장소에 기반하도록 유지할게요.',
        '맥락을 알려주시면 ${label} 모드로 답변할게요.'
      ]
    }
  },
  menu: {
    file: '파일',
    view: '보기',
    agent: '에이전트',
    help: '도움말',
    newSession: '새 세션',
    settings: '설정',
    sidebar: '사이드바',
    fileBrowser: '파일 브라우저',
    layoutEditor: '레이아웃 편집기',
    skills: '스킬',
    cron: '예약된 작업',
    profiles: '프로필',
    agents: '에이전트',
    artifacts: '아티팩트',
    keybinds: '키보드 단축키',
    about: 'OpenAmer 정보',
    search: '검색',
    language: '언어',
    theme: '테마',
    themeLight: '라이트',
    themeDark: '다크',
    themeSystem: '시스템'
  }
})
