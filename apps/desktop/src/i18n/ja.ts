import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/ja'

// ja — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ja = defineLocale({
  common: {
    apply: '適用',
    back: '戻る',
    save: '保存',
    saving: '保存中…',
    cancel: 'キャンセル',
    change: '変更',
    choose: '選択',
    clear: 'クリア',
    close: '閉じる',
    collapse: '折りたたむ',
    confirm: '確認',
    connect: '接続',
    connecting: '接続中',
    continue: '続ける',
    copied: 'コピーしました',
    copy: 'コピー',
    copyFailed: 'コピーに失敗しました',
    delete: '削除',
    docs: 'ドキュメント',
    done: '完了',
    error: 'エラー',
    expand: '展開',
    failed: '失敗',
    formatJson: 'JSONを整形',
    free: '無料',
    loading: '読み込み中…',
    notSet: '未設定',
    refresh: '更新',
    remove: '削除',
    replace: '置き換え',
    retry: '再試行',
    run: '実行',
    send: '送信',
    set: '設定',
    skip: 'スキップ',
    update: '更新',
    tryHint: term => `「${term}」を試す`,
    on: 'オン',
    off: 'オフ'
  },
  fileMenu: {
    revealFinder: 'Finder で表示',
    revealExplorer: 'エクスプローラーで表示',
    revealFileManager: '格納フォルダーを開く',
    revealInSidebar: 'ファイルツリーで表示',
    copyPath: 'パスをコピー',
    copyRelativePath: '相対パスをコピー',
    rename: '名前を変更…',
    delete: '削除',
    renameTitle: '名前を変更',
    renameLabel: '新しい名前',
    deleteTitle: name => `${name} を削除しますか？`,
    deleteBody: 'ゴミ箱に移動します。そこから復元できます。',
    pathCopied: 'パスをコピーしました'
  },
  boot: {
    ready: 'OpenAmer Desktop の準備ができました',
    desktopBootFailedWithMessage: message => `デスクトップの起動に失敗しました: ${message}`,
    steps: {
      connectingGateway: 'ライブデスクトップゲートウェイに接続中',
      loadingSettings: 'OpenAmer の設定を読み込み中',
      loadingSessions: '最近のセッションを読み込み中',
      startingDesktopConnection: 'デスクトップ接続を開始中',
      startingOpenAmerDesktop: 'OpenAmer Desktop を起動中…'
    },
    errors: {
      backgroundExited: 'OpenAmer バックグラウンドプロセスが終了しました。',
      backgroundExitedDuringStartup: '起動中に OpenAmer バックグラウンドプロセスが終了しました。',
      backendStopped: 'バックエンドが停止しました',
      desktopBootFailed: 'デスクトップの起動に失敗しました',
      gatewayConnectionLost: 'ゲートウェイへの接続が切断されました',
      gatewaySignInRequired: 'ゲートウェイへのサインインが必要です',
      ipcBridgeUnavailable: 'デスクトップ IPC ブリッジが利用できません。'
    },
    failure: {
      title: 'OpenAmer を起動できませんでした',
      description:
        'バックグラウンドゲートウェイが起動しませんでした。以下の回復手順をお試しください。チャットや設定は削除されません。',
      remoteTitle: 'リモートゲートウェイへのサインインが必要です',
      remoteDescription:
        'リモートゲートウェイのセッションが期限切れです。再接続するにはもう一度サインインしてください。チャットや設定は削除されません。',
      retry: '再試行',
      repairInstall: 'インストールを修復',
      useLocalGateway: 'ローカルゲートウェイを使用',
      gatewaySettings: 'ゲートウェイ設定',
      back: '戻る',
      openLogs: 'ログを開く',
      repairHint: '修復はインストーラーを再実行します。新しいマシンでは数分かかる場合があります。',
      remoteSignInHint: signInLabel =>
        `保存済みのリモートブラウザセッションからサインアウトし、${signInLabel}を開きます。代わりにバンドルされたバックエンドに切り替えるには「ローカルゲートウェイを使用」を選択してください。`,
      signOutAndSignIn: 'サインアウトして再サインイン',
      remoteFailureHint:
        '「ゲートウェイ設定」でゲートウェイの URL とサインインを確認するか、ローカルゲートウェイに切り替えてください。',
      hideRecentLogs: '最近のログを非表示',
      showRecentLogs: '最近のログを表示',
      signedInTitle: 'サインインしました',
      signedInMessage: 'リモートゲートウェイに再接続中…',
      signInIncompleteTitle: 'サインインが完了していません',
      signInIncompleteMessage: '認証が完了する前にログインウィンドウが閉じられました。',
      signInFailed: 'サインインに失敗しました',
      signInToRemoteGateway: 'リモートゲートウェイにサインイン',
      signInWithProvider: provider => `${provider} でサインイン`,
      identityProvider: 'ID プロバイダー'
    }
  },
  notifications: {
    region: '通知',
    hide: '非表示',
    show: '表示',
    more: count => `${count} 件追加 ${count === 1 ? '通知' : '通知'}`,
    clearAll: 'すべてクリア',
    dismiss: '通知を閉じる',
    details: '詳細',
    copyDetail: '詳細をコピー',
    copyDetailFailed: '通知の詳細をコピーできませんでした',
    backendOutOfDateTitle: 'バックエンドが古いです',
    backendOutOfDateMessage:
      'OpenAmer バックエンドがこのデスクトップビルドより古く、正常に動作しない場合があります。更新して揃えてください。',
    installMethodUnsupportedTitle: 'サポート対象外のインストール方法',
    updateOpenAmer: 'OpenAmer を更新',
    updateReadyTitle: '更新の準備ができました',
    updateReadyMessage: count => `${count} 件の新しい変更 ${count === 1 ? '変更' : '変更'} が利用可能です。`,
    seeWhatsNew: '新機能を見る',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT には ELEVENLABS_API_KEY が必要です。',
      elevenLabsRejectedKey: 'ElevenLabs が API キーを拒否しました (401)。',
      gatewayAuthFailed: 'ゲートウェイ認証に失敗しました — API_SERVER_KEY を確認してください。',
      methodNotAllowed:
        'デスクトップバックエンドがそのリクエストを拒否しました (405 Method Not Allowed)。OpenAmer Desktop を再起動してください。',
      microphonePermission: 'マイクのアクセス許可が拒否されました。',
      openaiRejectedApiKey: 'OpenAI が API キーを拒否しました。',
      openaiRejectedApiKeyWithStatus: status => `OpenAI が API キーを拒否しました (${status} invalid_api_key)。`,
      openaiTtsNeedsKey: 'OpenAI TTS には VOICE_TOOLS_OPENAI_KEY または OPENAI_API_KEY が必要です。'
    },
    voice: {
      configureSpeechToText: '音声モードを使用するには音声認識を設定してください。',
      couldNotStartSession: '音声セッションを開始できませんでした',
      microphoneAccessDenied: 'マイクへのアクセスが拒否されました。',
      microphoneConstraintsUnsupported: 'このデバイスはマイクの制約をサポートしていません。',
      microphoneFailed: 'マイクが失敗しました',
      microphoneInUse: 'マイクは他のアプリで使用中です。',
      microphonePermissionDenied: 'マイクのアクセス許可が拒否されました。',
      microphoneStartFailed: 'マイクの録音を開始できませんでした。',
      microphoneUnsupported: 'このランタイムはマイク録音をサポートしていません。',
      noMicrophone: 'マイクが見つかりませんでした。',
      noSpeechDetected: '音声が検出されませんでした',
      playbackFailed: '音声再生に失敗しました',
      recordingFailed: '音声録音に失敗しました',
      transcriptionFailed: '音声文字起こしに失敗しました',
      transcriptionUnavailable: '音声文字起こしはまだ利用できません。',
      tryRecordingAgain: 'もう一度録音してください。',
      unavailable: '音声は利用できません'
    },
    native: {
      approvalTitle: '承認が必要です',
      approveAction: '承認',
      rejectAction: '拒否',
      inputTitle: '入力が必要です',
      inputBody: 'OpenAmer が応答を待っています。',
      turnDoneTitle: 'OpenAmer が完了しました',
      turnDoneBody: '応答の準備ができました。',
      turnErrorTitle: 'ターンが失敗しました',
      backgroundDoneTitle: 'バックグラウンドタスクが完了しました',
      backgroundFailedTitle: 'バックグラウンドタスクが失敗しました',
      creditsTitle: 'クレジット'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ソフトウェアレンダリングが有効です — リモートディスプレイを検出しました（${reason}）。ちらつきを防ぐため GPU アクセラレーションは無効化されています。`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer クレジットが不足しています',
    titleProvider: provider => `クレジット不足 — ${provider}`,
    fallbackMessage: 'アカウントのクレジットが不足しています。続行するにはクレジットを追加してください。',
    openBilling: '請求を開く',
    addCredits: 'クレジットを追加',
    dismiss: '閉じる'
  },
  titlebar: {
    hideSidebar: 'サイドバーを非表示',
    showSidebar: 'サイドバーを表示',
    search: '検索',
    searchTitle: 'セッション、ビュー、アクションを検索',
    swapSidebarSides: 'サイドバーの向きを切り替え',
    swapSidebarSidesTitle: 'セッションとファイルブラウザーの位置を入れ替える',
    hideRightSidebar: '右サイドバーを非表示',
    showRightSidebar: '右サイドバーを表示',
    muteHaptics: '触覚フィードバックをオフ',
    unmuteHaptics: '触覚フィードバックをオン',
    openSettings: '設定を開く',
    openStarmap: 'メモリグラフを開く',
    openKeybinds: 'キーボードショートカット',
    layoutEditor: 'レイアウトエディター',
    layoutEditorTitle: 'レイアウトエディター — ⌘クリックでレイアウトをリセット',
    minimize: '最小化',
    maximize: '最大化',
    closeWindow: '閉じる'
  },
  keybinds: {
    title: 'キーボードショートカット',
    subtitle: open => `ショートカットをクリックして再割り当て · ${open} でこのパネルを再度開きます。`,
    search: 'ショートカットを検索…',
    rebind: '再割り当て',
    reset: '既定に戻す',
    resetAll: 'すべてリセット',
    pressKey: 'キーを押してください…',
    set: '設定済み',
    conflictWith: label => `「${label}」にも割り当て済み`,
    categories: {
      composer: 'コンポーザー',
      profiles: 'プロファイル',
      session: 'セッション',
      navigation: 'ナビゲーション',
      view: '表示'
    },
    actions: {
      'keybinds.openPanel': 'キーボードショートカットを開く',
      'nav.commandPalette': 'コマンドパレットを開く',
      'nav.commandCenter': 'コマンドセンターを開く',
      'nav.settings': '設定を開く',
      'nav.profiles': 'プロファイルを開く',
      'nav.skills': 'スキルを開く',
      'nav.messaging': 'メッセージングを開く',
      'nav.artifacts': 'アーティファクトを開く',
      'nav.cron': 'スケジュールされたジョブを開く',
      'nav.agents': 'エージェントを開く',
      'session.new': '新しいセッション',
      'session.newTab': '新しいセッションタブ',
      'session.newWindow': '新しいウィンドウ',
      'session.next': '次のセッション',
      'session.prev': '前のセッション',
      'session.slot.1': '最近のセッション1に切り替え',
      'session.slot.2': '最近のセッション2に切り替え',
      'session.slot.3': '最近のセッション3に切り替え',
      'session.slot.4': '最近のセッション4に切り替え',
      'session.slot.5': '最近のセッション5に切り替え',
      'session.slot.6': '最近のセッション6に切り替え',
      'session.slot.7': '最近のセッション7に切り替え',
      'session.slot.8': '最近のセッション8に切り替え',
      'session.slot.9': '最近のセッション9に切り替え',
      'session.focusSearch': 'セッションを検索',
      'session.togglePin': '現在のセッションをピン留め / 解除',
      'workspace.newWorktree': '新しいワークツリー',
      'composer.focus': 'コンポーザーにフォーカス',
      'composer.modelPicker': 'モデル選択を開く',
      'composer.voice': '音声会話を開始 / 停止',
      'view.toggleSidebar': 'セッションサイドバーを切り替え',
      'view.toggleRightSidebar': 'ファイルブラウザを切り替え',
      'view.toggleReview': 'レビューペインを切り替え',
      'view.showFiles': 'ファイルブラウザを表示',
      'view.showTerminal': 'ターミナルを切り替え',
      'view.newTerminal': '新しいターミナル',
      'view.nextTerminal': '次のターミナル',
      'view.prevTerminal': '前のターミナル',
      'view.closeTerminal': 'ターミナルを閉じる',
      'view.terminalSelection': 'ターミナルの選択範囲をコンポーザーに送信',
      'view.closeTab': 'タブを閉じる',
      'view.reopenTab': '閉じたタブを再度開く',
      'view.flipPanes': 'サイドバーの左右を入れ替え',
      'appearance.toggleMode': 'ライト / ダークを切り替え',
      'profile.default': '既定のプロファイルに切り替え',
      'profile.switch.1': 'プロファイル 1 に切り替え',
      'profile.switch.2': 'プロファイル 2 に切り替え',
      'profile.switch.3': 'プロファイル 3 に切り替え',
      'profile.switch.4': 'プロファイル 4 に切り替え',
      'profile.switch.5': 'プロファイル 5 に切り替え',
      'profile.switch.6': 'プロファイル 6 に切り替え',
      'profile.switch.7': 'プロファイル 7 に切り替え',
      'profile.switch.8': 'プロファイル 8 に切り替え',
      'profile.switch.9': 'プロファイル 9 に切り替え',
      'profile.switch.10': 'プロファイル 10 に切り替え',
      'profile.switch.11': 'プロファイル 11 に切り替え',
      'profile.switch.12': 'プロファイル12に切り替え',
      'profile.switch.13': 'プロファイル13に切り替え',
      'profile.switch.14': 'プロファイル14に切り替え',
      'profile.switch.15': 'プロファイル15に切り替え',
      'profile.switch.16': 'プロファイル16に切り替え',
      'profile.switch.17': 'プロファイル17に切り替え',
      'profile.switch.18': 'プロファイル18に切り替え',
      'profile.next': '次のプロファイル',
      'profile.prev': '前のプロファイル',
      'profile.toggleAll': '全プロファイル表示を切り替え',
      'profile.create': 'プロファイルを作成',
      'composer.send': 'メッセージを送信',
      'composer.newline': '改行を挿入',
      'composer.steer': '実行中のターンを誘導',
      'composer.queue': 'メッセージをキューに追加',
      'composer.sendQueued': 'キューの次のターンを送信',
      'composer.mention': 'ファイル、フォルダー、URLを参照',
      'composer.slash': 'スラッシュコマンドパレット',
      'composer.help': 'クイックヘルプ',
      'composer.history': 'ポップオーバー / 履歴を循環',
      'composer.cancel': 'ポップオーバーを閉じる · 実行をキャンセル'
    }
  },
  language: {
    label: '言語',
    description: 'デスクトップインターフェイスの言語を選択します。',
    saving: '言語を保存中…',
    saveError: '言語の更新に失敗しました',
    switchTo: '言語を切り替え',
    searchPlaceholder: '言語を検索…',
    noResults: '言語が見つかりません'
  },
  settings: {
    closeSettings: '設定を閉じる',
    exportConfig: '設定を書き出す',
    importConfig: '設定を読み込む',
    resetToDefaults: 'デフォルトに戻す',
    resetConfirm: 'すべての設定を OpenAmer のデフォルトに戻しますか？',
    exportFailed: '書き出しに失敗しました',
    resetFailed: 'リセットに失敗しました',
    nav: {
      providers: 'プロバイダー',
      providerAccounts: 'アカウント',
      providerApiKeys: 'API キー',
      providerCustomEndpoints: 'カスタムエンドポイント',
      gateway: 'ゲートウェイ',
      apiKeys: 'ツールとキー',
      keybinds: 'キーボードショートカット',
      keysTools: 'ツール',
      keysSettings: '設定',
      mcp: 'MCP',
      archivedChats: 'アーカイブ済みチャット',
      about: '情報',
      billing: '請求',
      notifications: '通知',
      plugins: 'プラグイン',
      groups: {
        chat: 'チャットと回答',
        connect: 'アクセスとキー',
        behavior: '動作',
        surface: 'インターフェース',
        system: 'システム'
      },
      appearanceViews: {
        display: '表示',
        language: '言語',
        pet: 'コンパニオン',
        theme: 'テーマ'
      },
      modelViews: {
        main: 'メインモデル',
        fallback: 'フォールバックモデル',
        auxiliary: '補助モデル',
        subagents: 'サブエージェント',
        moa: 'エージェントの混合'
      }
    },
    plugins: {
      title: 'デスクトッププラグイン',
      blurb:
        'このアプリに読み込まれるUI拡張 — ビルドに同梱、またはdesktop-pluginsフォルダーに配置（OpenAmerが書き込むものも含む）。無効化するとプラグインは即時にアンロードされ、再起動後も維持されます。',
      count: n => `${n} 件インストール済み`,
      openFolder: 'プラグインフォルダを開く',
      rescan: '再スキャン',
      reveal: 'ファイルマネージャーで表示',
      enable: '有効にする',
      disable: '無効にする',
      failed: '失敗',
      empty: 'デスクトッププラグインはまだインストールされていません。',
      kinds: {
        bundled: '同梱',
        disk: 'ディスク上',
        runtime: 'ランタイム'
      },
      manage: 'エージェントプラグインの管理'
    },
    notifications: {
      title: '通知',
      intro: 'アプリ内トーストとは別の、ネイティブのデスクトップ通知です。設定は端末ごとに保存されます。',
      enableAll: '通知を有効にする',
      enableAllDesc: 'マスタースイッチ。オフにすると以下のすべての通知を無効にします。',
      focusedHint: '完了通知は OpenAmer がバックグラウンドにあるときのみ表示されます。',
      kinds: {
        approval: {
          label: '承認が必要',
          description: 'コマンドが承認または拒否を待っています。'
        },
        input: {
          label: '入力が必要',
          description: 'OpenAmer が質問したか、パスワードやシークレットを必要としています。'
        },
        turnDone: {
          label: '応答完了',
          description: 'OpenAmer がバックグラウンドのときにターンが完了しました。'
        },
        turnError: {
          label: 'ターン失敗',
          description: 'ターンがエラーで終了しました。'
        },
        backgroundDone: {
          label: 'バックグラウンドタスク完了',
          description: 'バックグラウンドのターミナルコマンドが完了しました。'
        },
        credits: {
          label: 'クレジット通知',
          description: 'クレジットの利用が停止または復旧しました。'
        }
      },
      test: 'テスト通知を送信',
      testTitle: 'OpenAmer',
      testBody: '通知は正常に動作しています。',
      testSent:
        'テストを送信しました。表示されない場合は、OS の通知許可と集中モード／おやすみモードを確認してください。',
      testUnsupported: 'このシステムはネイティブ通知に対応していません。',
      completionSoundTitle: '完了サウンド',
      completionSoundDesc: 'エージェントのターン終了時に再生されます。プリセットを選んでここで試聴できます。',
      completionSoundPreview: '試聴'
    },
    sections: {
      model: 'モデル',
      chat: 'チャット',
      appearance: '外観',
      workspace: 'ワークスペース',
      safety: '安全性',
      memory: 'メモリとコンテキスト',
      voice: '音声',
      advanced: '詳細'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop について',
      config: '設定を検索…',
      gateway: 'ゲートウェイ接続…',
      keys: 'API キーを検索…',
      mcp: 'MCP サーバーを検索…',
      sessions: 'アーカイブ済みセッションを検索…'
    },
    modeOptions: {
      light: {
        label: 'ライト',
        description: '明るいデスクトップ表示'
      },
      dark: {
        label: 'ダーク',
        description: 'まぶしさを抑えたワークスペース'
      },
      system: {
        label: 'システム',
        description: 'OS の外観に合わせる'
      }
    },
    appearance: {
      title: '外観',
      intro:
        'デスクトップ専用の表示設定です。モードは明るさ、テーマはアクセントカラーとチャット面のスタイルを制御します。',
      colorMode: 'カラーモード',
      colorModeDesc: '固定モードを選ぶか、OpenAmer をシステム設定に合わせます。',
      toolViewTitle: 'ツール呼び出しの表示',
      toolViewDesc: 'プロダクト表示は生のツールペイロードを隠し、テクニカル表示は入出力をすべて表示します。',
      uiScaleTitle: 'UI スケール',
      uiScaleDesc: (percent: number) =>
        `アプリ全体の文字と UI を拡大縮小します。Cmd/Ctrl と +、-、0 でも変更できます。現在: ${percent}%`,
      translucencyTitle: 'ウィンドウの透過',
      translucencyDesc: 'ウィンドウ全体を透過させてデスクトップを表示します。macOS と Windows のみ。',
      backdropTitle: 'チャット背景',
      backdropDesc: '会話の背後に表示される淡い彫像の画像。',
      embedsTitle: 'インライン埋め込み',
      embedsDesc:
        'リッチプレビューは第三者サイト（YouTube、X など）から読み込まれます。確認は許可するまでプレースホルダーを表示し、常には自動で読み込み、オフはリンクのままにします。',
      embedsAsk: '確認',
      embedsAlways: '常に',
      embedsOff: 'オフ',
      embedsReset: (count: number) => `${count} のリセットが許可されました ${count === 1 ? 'サービス' : 'サービス'}`,
      product: '製品',
      productDesc: '読みやすいツール活動と簡潔な要約を表示します。',
      technical: 'テクニカル',
      technicalDesc: '生のツール引数、結果、低レベルの詳細を含めます。',
      themeTitle: 'テーマ',
      themeDesc: 'デスクトップ専用のパレットです。選択したモードの上に適用されます。',
      themeProfileNote: profile =>
        `「${profile}」プロファイルに保存されます。プロファイルごとに個別のテーマを保持します。`,
      installTitle: 'VS Code から導入',
      installDesc:
        'Marketplace の拡張機能 ID（例: dracula-theme.theme-dracula）を貼り付けると、その配色テーマをデスクトップ用パレットに変換します。',
      installPlaceholder: '発行者.拡張機能',
      installButton: 'インストール',
      installing: 'インストール中…',
      installError: 'そのテーマをインストールできませんでした。',
      installed: name => `「${name}」をインストールしました。`,
      removeTheme: 'テーマを削除',
      importedBadge: 'インポート済み',
      pet: {
        title: 'ペット',
        intro:
          'アプリ上に浮かぶ petdex のアニメーションマスコットを採用しましょう。ツール実行中は走り、成功すると喜び、エラーでしょんぼりと、OpenAmer の状態に反応します。',
        restartHint:
          'ペット機能には再起動が必要です。この機能が追加される前に起動したアプリが動作中です。OpenAmer を終了して再度開き、このページに戻ってください。',
        on: 'オン',
        off: 'オフ',
        scaleTitle: 'サイズ',
        scaleDesc: '浮遊マスコットの大きさを変更します。すべての画面に即時反映されます。',
        roamTitle: '散歩',
        roamDesc: 'アイドル中にペットがウィンドウ内を自由に歩き回ります。',
        chooseTitle: 'ペットを選ぶ',
        chooseDesc: '選ぶと（必要に応じて）インストールされ、アクティブになります。',
        searchPlaceholder: 'ペットを検索…',
        unreachable: 'petdex ギャラリーに接続できませんでした。接続を確認してこのページを開き直してください。',
        noMatch: query => `「${query}」に一致するペットがありません。`,
        installedTag: 'インストール済み',
        generatedTag: '生成',
        countCapped: (cap, total) => `${cap} / ${total} 件を表示中 — 入力して絞り込みます。`,
        count: n => `${n} 匹のペット ${n === 1 ? 'ペット' : 'ペット'}。`,
        uninstall: name => `${name} をアンインストール`,
        delete: name => `${name} を削除`,
        deleteTitle: name => `${name} を削除しますか？`,
        deleteBody: 'ペットを完全に削除します。再インストールはできません。',
        deleteConfirm: '削除',
        rename: name => `${name} の名前を変更`,
        renameTitle: 'ペットの名前を変更',
        renamePlaceholder: 'ペットに名前を付ける',
        renameSave: '保存',
        exportPet: name => `${name} をエクスポート`,
        adoptFailed: slug => `${slug} を採用できませんでした`,
        uninstallFailed: slug => `${slug} をアンインストールできませんでした`,
        renameFailed: slug => `${slug} の名前を変更できませんでした`,
        exportFailed: slug => `${slug} をエクスポートできませんでした`,
        noneAvailable: 'オンにできるペットがありません。',
        turnOnFailed: 'ペットをオンにできませんでした。',
        turnOffFailed: 'ペットをオフにできませんでした。'
      },
      themeDescriptions: {
        cyberpunk: '黒地にネオングリーン — マトリックスターミナル',
        ember: '暖かい深紅とブロンズ — 鍛冶の雰囲気',
        midnight: '深い青紫にクールなアクセント',
        mono: 'クリーンなグレースケール — ミニマルで集中',
        openamer: 'ガラスのニュートラルにOpenAmerブルーのアクセント',
        'openamer-2026': 'ニュートラルグレー、ニアブラックの操作、ピル型コンポーザー — 2026年の標準',
        slate: 'クールなスレートブルー — 開発者に集中したテーマ'
      },
      themeSearchPlaceholder: 'テーマまたはVS Codeマーケットプレイスを検索…',
      themeMarketplaceTag: 'VS Codeマーケットプレイスから'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer デスクトップ',
      version: value => `バージョン ${value}`,
      versionUnavailable: 'バージョンを取得できません',
      updates: '更新',
      checkNow: '今すぐ確認',
      checking: '確認中…',
      seeWhatsNew: '新機能を見る',
      updateNow: '今すぐ更新',
      releaseNotes: 'リリースノート',
      onLatest: '最新バージョンです。',
      installing: '更新をインストール中です。',
      cantUpdate: 'このビルドはアプリ内から更新できません。',
      cantReach: '更新サーバーに接続できませんでした。',
      tapCheck: '更新を探すには「今すぐ確認」を押してください。',
      updateReady: count =>
        `新しいアップデートが準備できました (${count} 件の変更 ${count === 1 ? '変更' : '変更'} を含む)。`,
      lastChecked: age => `前回確認: ${age}`,
      justNowSuffix: ' · たった今',
      automaticUpdates: '自動更新',
      automaticUpdatesDesc: 'OpenAmer はバックグラウンドで自動的に更新を確認し、利用可能になったら通知します。',
      branchCommit: (branch, commit) => `ブランチ ${branch} · コミット ${commit}`,
      never: '未確認',
      justNow: 'たった今',
      minAgo: count => `${count} 分前`,
      hoursAgo: count => `${count} 時間前`,
      daysAgo: count => `${count} 日前`
    },
    config: {
      none: 'なし',
      noneParen: '(なし)',
      builtinOnly: '内蔵のみ',
      notSet: '未設定',
      commaSeparated: 'カンマ区切りの値',
      loading: 'OpenAmer の設定を読み込み中...',
      emptyTitle: '設定項目がありません',
      emptyDesc: 'このセクションには調整できる設定がありません。',
      failedLoad: '設定の読み込みに失敗しました',
      autosaveFailed: '自動保存に失敗しました',
      imported: '設定をインポートしました',
      invalidJson: '設定 JSON が無効です',
      keepAwakeTitle: 'コンピューターをスリープさせない',
      keepAwakeDesc: '本体のスリープを防ぎ、長時間や夜通しの実行を継続します。画面は暗転できます。'
    },
    credentials: {
      pasteKey: 'キーを貼り付け',
      pasteLabelKey: label => `${label} キーを貼り付け`,
      optional: '任意',
      enterValueFirst: '最初に値を入力してください。',
      couldNotSave: '認証情報を保存できませんでした。',
      remove: '削除',
      getKey: 'キーを取得',
      saving: '保存中'
    },
    envActions: {
      actionsFor: label => `${label} のアクション`,
      credentialActions: '認証情報のアクション',
      manageInKeys: 'API キーで管理',
      docs: 'ドキュメント',
      hideValue: '値を非表示',
      revealValue: '値を表示',
      replace: '置き換え',
      set: '設定',
      clear: 'クリア'
    },
    gateway: {
      loading: 'ゲートウェイ設定を読み込み中...',
      unavailableTitle: 'ゲートウェイ設定は利用できません',
      unavailableDesc: 'デスクトップ IPC ブリッジはゲートウェイ設定を公開していません。',
      title: 'ゲートウェイ接続',
      envOverride: 'env オーバーライド',
      intro:
        'OpenAmer Desktop はデフォルトで独自のローカルゲートウェイを起動します。別のマシンや信頼できるプロキシの背後で既に動作している OpenAmer バックエンドをこのアプリで制御する場合は、リモートゲートウェイを使用してください。以下でプロファイルを選択して、それぞれのリモートホストを設定します。',
      appliesTo: '適用対象',
      allProfiles: 'すべてのプロファイル',
      defaultConnection: '独自のオーバーライドがないすべてのプロファイルのデフォルト接続。',
      profileConnection: profile =>
        `"${profile}" がアクティブプロファイルのときのみ使用される接続。「デフォルトゲートウェイを使用」を選ぶとオーバーライドが削除されます。`,
      envOverrideTitle: '環境変数がこのデスクトップセッションを制御しています。',
      envOverrideDesc:
        '保存された設定を使用するには OPENAMER_DESKTOP_REMOTE_URL と OPENAMER_DESKTOP_REMOTE_TOKEN の設定を解除してください。',
      modeTitle: '接続モード',
      localTitle: 'ローカルゲートウェイ',
      localDesc:
        'ローカルホストでプライベートな OpenAmer バックエンドを起動します。これがデフォルトで、オフラインでも動作します。',
      inheritTitle: 'デフォルトゲートウェイを使用',
      inheritDesc: 'このプロファイルのオーバーライドを削除し、デフォルト接続を使用します。',
      remoteTitle: 'リモートゲートウェイ',
      remoteDesc:
        'このデスクトップシェルをリモートの OpenAmer バックエンドに接続します。ホスト型ゲートウェイは OAuth またはユーザー名とパスワードを使用します。自己ホスト型はセッショントークンを使用する場合があります。',
      remoteAuthHint:
        'ホスト型ゲートウェイは OAuth またはユーザー名とパスワードを使用します。セルフホスト型ではセッショントークンを使用する場合があります。',
      cloudTitle: 'OpenAmer クラウド',
      cloudDesc:
        'OpenAmer Cloud に一度サインインすると、アカウントのエージェントから選択できます。URL の貼り付けは不要です。',
      cloudSignInTitle: 'OpenAmer クラウド',
      cloudSignIn: 'OpenAmer Cloud にサインイン',
      cloudSignedIn: 'OpenAmer Cloud にサインイン済み',
      cloudNeedsSignIn: 'アカウント内のエージェントを見つけるには、OpenAmer Cloud にサインインしてください。',
      cloudSignedInDesc: 'サインイン済みです。下からエージェントを選択してください。セッションは自動的に更新されます。',
      cloudAgentsTitle: 'あなたのエージェント',
      cloudOrgPickerTitle: '組織を選択',
      cloudOrgSelect: '選択',
      cloudOrgChange: '組織を変更',
      cloudOrgRole: role => `ロール: ${role}`,
      cloudLoadingAgents: 'エージェントを読み込み中…',
      cloudNoAgents: {
        before: 'このアカウント에 エージェントが見つかりません。作成するには ',
        linkText: 'OpenAmer ポータル',
        after: 'で作成し、更新してください。'
      },
      cloudRefresh: '更新',
      cloudConnect: '接続',
      cloudConnecting: '接続中…',
      cloudDiscoverFailed: 'OpenAmer Cloud のエージェントを読み込めませんでした',
      cloudConnectFailed: 'そのエージェントに接続できませんでした',
      cloudSignInFailed: 'OpenAmer Cloud へのサインインに失敗しました',
      cloudSignedOutTitle: 'OpenAmer Cloud からサインアウトしました',
      cloudSignedOutMessage: 'OpenAmer Cloud のセッションをクリアしました。',
      cloudConnectedTitle: '接続済み',
      cloudConnectedPill: '接続済み',
      cloudConnectedTo: name => `${name} に接続しました。`,
      cloudAgentProvisioning: 'プロビジョニング中…',
      cloudStatusLabel: status => `ステータス: ${status}`,
      remoteUrlTitle: 'リモート URL',
      remoteUrlDesc:
        'リモートダッシュボードバックエンドのベース URL。/openamer などのパスプレフィックスもサポートしています。',
      probing: 'このゲートウェイの認証方法を確認中…',
      probeError: 'このゲートウェイにまだ到達できません。URL を確認してください。応答後に認証方法が表示されます。',
      signedIn: 'サインイン済み',
      signIn: 'サインイン',
      signOut: 'サインアウト',
      signInWith: provider => `${provider} でサインイン`,
      authTitle: '認証',
      authSignedInPassword:
        'このゲートウェイはユーザー名とパスワードを使用します。サインイン済みです。セッションは自動的に更新されます。',
      authSignedInOauth:
        'このゲートウェイは OAuth を使用します。サインイン済みです。セッションは自動的に更新されます。',
      authNeedsPassword:
        'このゲートウェイはユーザー名とパスワードを使用します。このデスクトップアプリを承認するにはサインインしてください。',
      authNeedsOauth: provider =>
        `このゲートウェイは OAuth を使用します。このデスクトップアプリを承認するには ${provider} でサインインしてください。`,
      tokenTitle: 'セッショントークン',
      tokenDesc:
        'REST および WebSocket アクセスに使用するダッシュボードセッショントークン。保存済みトークンを維持するには空欄にしてください。',
      existingToken: value => `既存のトークン ${value}`,
      savedToken: '保存済み',
      pasteSessionToken: 'セッショントークンを貼り付け',
      testRemote: 'リモートをテスト',
      saveForRestart: '次回起動時のために保存',
      saveAndReconnect: '保存して再接続',
      diagnostics: '診断',
      diagnosticsDesc: 'ファイルマネージャーで desktop.log を表示します。ゲートウェイの起動に失敗した際に役立ちます。',
      openLogs: 'ログを開く',
      incompleteTitle: 'リモートゲートウェイの設定が不完全です',
      incompleteSignIn: 'リモートに切り替える前にリモート URL を入力してサインインしてください。',
      incompleteToken: 'リモートに切り替える前にリモート URL とセッショントークンを入力してください。',
      incompleteSignInTest: 'テストする前にリモート URL を入力してサインインしてください。',
      incompleteTokenTest: 'テストする前にリモート URL とセッショントークンを入力してください。',
      enterUrlFirst: '最初にリモート URL を入力してください。',
      restartingTitle: 'ゲートウェイ接続を再起動中',
      savedTitle: 'ゲートウェイ設定を保存しました',
      restartingMessage: 'OpenAmer Desktop は保存された設定を使用して再接続します。',
      savedMessage: '次回起動時に保存されます。',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} に接続しました`,
      reachableTitle: 'リモートゲートウェイに到達可能',
      signedOutTitle: 'サインアウトしました',
      signedOutMessage: 'リモートゲートウェイセッションをクリアしました。',
      failedLoad: 'ゲートウェイ設定の読み込みに失敗しました',
      signInFailed: 'サインインに失敗しました',
      signOutFailed: 'サインアウトに失敗しました',
      testFailed: 'リモートゲートウェイのテストに失敗しました',
      applyFailed: 'ゲートウェイ設定を適用できませんでした',
      saveFailed: 'ゲートウェイ設定を保存できませんでした',
      sshTitle: 'SSH で接続',
      sshDesc:
        'OpenAmer は SSH 経由でリモート上に起動され、このアプリにトンネルされます。リモート側で何かを起動・公開する必要はありません。ホストへの鍵ベースの SSH アクセスが前提です。',
      sshTrustHint: '初回に提示されたホスト鍵を信頼して固定し、以後の変更は拒否します。',
      sshHostTitle: 'ホスト',
      sshHostDesc: 'user@host、または ~/.ssh/config の Host エイリアス。',
      sshHostPick: 'ホストを選択…',
      sshHostPickTitle: 'ホスト',
      sshHostPickDesc: '~/.ssh/config の Host エイリアス、または「カスタム」で手入力。',
      sshHostCustom: 'カスタム（手入力）…',
      sshUserTitle: 'ユーザー',
      sshUserDesc: '空欄 = ~/.ssh/config または現在のユーザー。',
      sshUserPlaceholder: '~/.ssh/config から',
      sshPortTitle: 'ポート',
      sshPortDesc: '空欄 = 22 または ~/.ssh/config のポート。',
      sshKeyTitle: '鍵ファイル',
      sshKeyDesc: '秘密鍵のパス。空欄 = ssh-agent または ~/.ssh/config。',
      sshOpenAmerPathTitle: 'OpenAmer パス（任意）',
      sshOpenAmerPathDesc: 'リモートの openamer バイナリへのフルパス。空欄 = 自動検出。',
      sshOpenAmerPathPlaceholder: '自動検出',
      sshTestConnection: 'SSH接続テスト',
      sshConnect: '接続',
      sshButtonsHint: '「保存」は次回起動時に適用され、「接続」は今すぐ再接続します。',
      sshReachable: (host, platform) => `接続可能: ${host}（${platform}）— OpenAmer を検出`,
      sshIncompleteHost: '接続する前に SSH ホストを入力してください。',
      sshErrUnreachable: 'SSH でそのホストに到達できませんでした。ホスト、ポート、ネットワークを確認してください。',
      sshErrAuth:
        'SSH 認証に失敗しました。鍵を ssh-agent に読み込む（ssh-add）か、~/.ssh/config に IdentityFile を設定してください。OpenAmer は非対話的に ssh を実行します。',
      sshErrHostKey:
        '前回の接続以降、ホスト鍵が変更されています。想定どおりか確認し、ssh-keygen -R <host> を実行してから再接続してください。',
      sshErrNotInstalled:
        'リモートホストに OpenAmer がインストールされていません。リモートでインストールする（curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh）か、OpenAmer パスを設定してください。',
      sshErrPlatform:
        'サポートされていないリモートプラットフォームです。OpenAmer Desktop の SSH モードは Linux、macOS、Windows のリモートホストに対応しています。',
      sshErrTimeout: 'SSH 接続がタイムアウトしました。ホストが到達不能、またはスリープ中の可能性があります。',
      sshErrUpdateRequired: 'Desktop SSH で接続する前に、リモートホストの OpenAmer を更新してください。',
      sshErrUnknown: 'SSH 接続に失敗しました。'
    },
    keys: {
      loading: 'API キーと認証情報を読み込み中...',
      failedLoad: 'API キーの読み込みに失敗しました',
      empty: 'このカテゴリーにはまだ設定がありません。'
    },
    mcp: {
      loading: 'MCP サーバーを読み込み中...',
      failedLoad: 'MCP 設定の読み込みに失敗しました',
      nameRequiredTitle: '名前が必要です',
      nameRequiredMessage: 'この MCP サーバーに設定キーを付けてください。',
      objectRequired: 'サーバー設定は JSON オブジェクトである必要があります',
      invalidJson: '無効な MCP JSON',
      saveFailed: '保存に失敗しました',
      removeFailed: '削除に失敗しました',
      gatewayUnavailableTitle: 'ゲートウェイが利用できません',
      gatewayUnavailableMessage: 'MCP を再読み込みする前にゲートウェイを再接続してください。',
      reloadedTitle: 'MCP ツールを再読み込みしました',
      reloadedMessage: '新しいツールスキーマは新しいターンに適用されます。',
      reloadFailed: 'MCP の再読み込みに失敗しました',
      savedTitle: 'MCP サーバーを保存しました',
      savedMessage: name => `${name} は MCP の再読み込み後に適用されます。`,
      newServer: '新しいサーバー',
      reload: 'MCP を再読み込み',
      reloading: '再読み込み中...',
      emptyTitle: 'MCP サーバーがありません',
      emptyDesc: 'MCP ツールを公開するには stdio または HTTP サーバーを追加してください。',
      disabled: '無効',
      editServer: 'サーバーを編集',
      name: '名前',
      serverJson: 'サーバーJSON',
      remove: '削除',
      saveServer: 'サーバーを保存',
      test: '接続をテスト',
      testing: 'テスト中...',
      testOk: count => `接続済み — ${count} 個のツール ${count === 1 ? 'ツール' : 'ツール'} が利用可能です`,
      testFailed: '接続に失敗しました',
      enableServer: name => `${name} を有効化`,
      disableServer: name => `${name} を無効化`,
      serverEnabled: name => `${name} を有効にしました — 新しいセッションに適用されます。`,
      serverDisabled: name => `${name} を無効にしました — 新しいセッションに適用されます。`,
      toggleFailed: name => `${name} の切り替えに失敗しました`,
      tabServers: 'サーバー',
      tabCatalog: 'カタログ',
      catalogLoading: 'MCPカタログを読み込み中...',
      catalogLoadFailed: 'MCPカタログの読み込みに失敗しました',
      catalogEmpty: '利用可能なカタログエントリがありません。',
      catalogInstalled: 'インストール済み',
      catalogEnabled: '有効',
      catalogNeedsInstall: 'ビルドが必要',
      catalogInstall: 'インストール',
      catalogInstalling: 'インストール中...',
      catalogInstallStarted: name => `${name}をインストール中... 完了後、新しいセッションに適用されます。`,
      catalogInstallFailed: name => `${name}のインストールに失敗しました`,
      catalogEnvPrompt: name => `${name}には認証情報が必要です`,
      catalogEnvRequired: 'インストール前に必須項目を入力してください。',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}を有効にしました`,
      statusConnecting: '接続中…',
      statusNeedsAuth: '認証が必要です',
      statusError: 'エラー',
      statusOff: 'オフ',
      allServers: 'すべてのサーバー',
      authenticatedTitle: '認証済み',
      authenticatedMessage: (server, count) => `${server}: ツール ${count} 個`,
      waitingForBrowser: 'ブラウザを待機中…',
      authenticate: '認証',
      unsavedConnect: '未保存 — 接続するには mcp.json を保存してください。',
      enableTool: tool => `${tool} を有効化`,
      disableTool: tool => `${tool} を無効化`,
      noOutput: 'まだ出力がありません。'
    },
    model: {
      loading: 'モデル設定を読み込み中...',
      appliesDesc:
        '新しいセッションに適用されます。コンポーザーのモデルピッカーを使ってアクティブなチャットをホットスワップできます。',
      provider: 'プロバイダー',
      model: 'モデル',
      applying: '適用中...',
      defaultsLabel: 'デフォルト',
      reasoning: '推論',
      reasoningOff: 'オフ',
      defaultsFailed: 'モデルのデフォルトを保存できませんでした',
      auxiliaryTitle: '補助モデル',
      resetAllToMain: 'すべてメインにリセット',
      auxiliaryDesc:
        'ヘルパータスクはデフォルトでメインモデルで実行されます。タスクに専用モデルを割り当てることでオーバーライドできます。',
      setToMain: 'メインに設定',
      change: '変更',
      autoUseMain: '自動 · メインモデルを使用',
      providerDefault: '(プロバイダーのデフォルト)',
      fallbackAdd: 'フォールバックを追加',
      fallbackEmpty: 'フォールバックモデルなし — 失敗しない限りデフォルトモデルが使用されます。',
      notInCatalog:
        'このプロバイダーのモデルリストにありません — 呼び出しはバックアップにフォールバックする場合があります。',
      tasks: {
        vision: {
          label: 'ビジョン',
          hint: '画像分析'
        },
        web_extract: {
          label: 'ウェブ抽出',
          hint: 'ページの要約'
        },
        compression: {
          label: '圧縮',
          hint: 'コンテキストの圧縮'
        },
        skills_hub: {
          label: 'スキルハブ',
          hint: 'スキル検索'
        },
        approval: {
          label: '承認',
          hint: 'スマート自動承認'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ツールルーティング'
        },
        title_generation: {
          label: 'タイトル生成',
          hint: 'セッションタイトル'
        },
        curator: {
          label: 'キュレーター',
          hint: 'スキル使用レビュー'
        }
      },
      moaDesc:
        'Mixture of Agentsプロバイダーの下にモデルとして表示される名前付きプリセットを設定します。アグリゲーターが実行モデルです。ツールループの各ステップを実行し、実行コストの大部分はそのプロバイダーに請求されます。',
      staleAux: (count, names, provider) =>
        `${count}の補助タスク${count === 1 ? '' : 's'}（${names}）は引き続き${provider}で実行され、メインモデルではありません。`,
      otherProviders: 'その他のプロバイダー',
      setDefault: 'デフォルトに設定',
      addPreset: 'プリセットを追加',
      addReference: '参照モデルを追加',
      aggregator: 'アグリゲーター'
    },
    providers: {
      connectAccount: 'アカウントを接続',
      haveApiKey: 'API キーをお持ちですか？',
      intro:
        'サブスクリプションでサインインします。API キーのコピーは不要です。OpenAmer がアプリ内でブラウザーサインインを代行します。',
      connected: '接続済み',
      collapse: '折りたたむ',
      connectAnother: '別のプロバイダーを接続',
      otherProviders: 'その他のプロバイダー',
      disconnect: '切断',
      disconnectInTerminal: '切断（ターミナルで削除コマンドを実行）',
      removeConfirm: provider => `${provider} を削除しますか？`,
      removeExternalGeneric: provider => `${provider} は独自の CLI で管理されています — そこで削除してください。`,
      removeKeyManaged: provider => `${provider} は API キーで設定されています。API Keys から削除してください。`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} を切断しますか？ターミナルで "${command}" を実行して認証情報を消去します。`,
      removeTerminalRunning: provider => `ターミナルで ${provider} の切断を実行中…`,
      removedTitle: 'アカウントを削除しました',
      removedMessage: provider => `${provider} を削除しました。`,
      failedRemove: provider => `${provider} を削除できませんでした`,
      noProviderKeys: '利用可能なプロバイダー API キーがありません。',
      searchKeys: 'プロバイダーを検索…',
      noKeysMatch: '一致するプロバイダーがありません。',
      localEndpoint: {
        title: 'ローカル / カスタムエンドポイント',
        description: 'OpenAI 互換のエンドポイント（Zyphra、vLLM、llama.cpp、Ollama など）を指定します。'
      },
      loading: 'プロバイダーを読み込み中...'
    },
    sessions: {
      loading: 'アーカイブ済みセッションを読み込み中…',
      archivedTitle: 'アーカイブ済みセッション',
      archivedIntro:
        'アーカイブ済みチャットはサイドバーでは非表示になりますが、すべてのメッセージは保持されます。サイドバーのチャットを Ctrl/⌘ クリックするとアーカイブできます。',
      emptyArchivedTitle: 'アーカイブがありません',
      emptyArchivedDesc: 'チャットをアーカイブするとここに表示されます。',
      unarchive: 'アーカイブを解除',
      deletePermanently: '完全に削除',
      messages: count => `${count} ${count === 1 ? 'メッセージ' : 'メッセージ'}`,
      restored: '復元しました',
      deleteConfirm: title => `"${title}" を完全に削除しますか？この操作は元に戻せません。`,
      autoArchiveTitle: '古いチャットを自動アーカイブ',
      autoArchiveDesc:
        'しばらく操作していないチャットを自動的にアーカイブします。ピン留めしたチャットはアーカイブされず、削除もされません。アーカイブされたチャットはここに移動します。',
      autoArchiveDaysLabel: 'アーカイブまでの日数',
      autoArchiveDaysUnit: '日間操作なし',
      autoArchiveFailed: '自動アーカイブを更新できませんでした',
      defaultDirTitle: 'デフォルトのプロジェクトディレクトリ',
      defaultDirDesc:
        '別のフォルダーを選択しない限り、新しいセッションはこのフォルダーで開始します。未設定の場合はホームディレクトリが使用されます。',
      defaultDirUpdated:
        'デフォルトのプロジェクトディレクトリを更新しました — 反映するには新しいチャットを開始してください (Ctrl/⌘+N)',
      defaultsTo: label => `デフォルト: ${label}。`,
      change: '変更',
      choose: '選択',
      clear: 'クリア',
      notSet: '未設定',
      failedLoad: 'アーカイブ済みセッションを読み込めませんでした',
      unarchiveFailed: 'アーカイブ解除に失敗しました',
      deleteFailed: '削除に失敗しました',
      updateDirFailed: 'デフォルトディレクトリを更新できませんでした',
      clearDirFailed: 'デフォルトディレクトリをクリアできませんでした'
    },
    toolsets: {
      loadingConfig: '設定を読み込み中',
      savedTitle: '認証情報を保存しました',
      savedMessage: key => `${key} を更新しました。`,
      removedTitle: '認証情報を削除しました',
      removedMessage: key => `${key} を削除しました。`,
      failedSave: key => `${key} の保存に失敗しました`,
      failedRemove: key => `${key} の削除に失敗しました`,
      failedReveal: key => `${key} の表示に失敗しました`,
      removeConfirm: key => `.env から ${key} を削除しますか？`,
      set: '設定済み',
      notSet: '未設定',
      selectedTitle: 'プロバイダーを選択しました',
      selectedMessage: provider => `${provider} が有効になりました。`,
      failedSelect: provider => `${provider} の選択に失敗しました`,
      failedLoad: 'ツール設定の読み込みに失敗しました',
      noProviderOptions:
        'このツールセットにはプロバイダーのオプションがありません。有効にすれば現在の設定で動作します。',
      noProviders: '現在このツールセットに利用可能なプロバイダーがありません。',
      ready: '準備完了',
      needsSignIn: 'サインインが必要',
      needsSetup: 'セットアップが必要',
      openamerIncluded:
        'OpenAmer サブスクリプションに含まれています。有効にするには OpenAmer Portal にサインインしてください。',
      openamerAuthNeededTitle: 'OpenAmer Portal にサインイン',
      openamerAuthNeededMessage: provider =>
        `${provider} は保存されましたが、OpenAmer Portal にサインインするまで有効になりません。`,
      openamerAuthSignIn: 'サインイン',
      openamerAuthDoneTitle: 'OpenAmer Portal に接続しました',
      openamerAuthDoneMessage: 'サブスクリプションのバックエンドが有効になりました。',
      openamerAuthFailed: 'OpenAmer Portal のサインインが完了しませんでした',
      noApiKeyRequired: 'API キーは不要です。',
      postSetupHint: step =>
        `このバックエンドは一度だけインストールが必要です (${step})。このマシン上で実行され、数分かかる場合があります。`,
      postSetupInstalledHint: 'インストール済みです。問題がある場合のみセットアップを再実行してください。',
      postSetupRun: 'セットアップを実行',
      postSetupRerun: 'セットアップを再実行',
      postSetupInstalled: 'インストール済み',
      postSetupRunning: 'インストール中…',
      postSetupStarting: '開始中…',
      postSetupCompleteTitle: 'セットアップ完了',
      postSetupCompleteMessage: step => `${step} をインストールしました。`,
      postSetupErrorTitle: 'セットアップはエラーで終了しました',
      postSetupErrorMessage: step => `${step} のログを確認してください。`,
      postSetupFailed: step => `${step} のセットアップの実行に失敗しました`,
      webSearchActive: backend => `検索: ${backend}`,
      webExtractActive: backend => `抽出: ${backend}`,
      webCapabilityUnset: '未設定',
      webUseForSearch: '検索に使用',
      webUseForExtract: '抽出に使用',
      webUsedForSearch: '検索バックエンド',
      webUsedForExtract: '抽出バックエンド',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} が Web ${capability} を処理するようになりました。`,
      failedSelectCapability: provider => `${provider} の設定に失敗しました`,
      loadingModels: 'モデルカタログを読み込み中...',
      modelSectionTitle: 'モデル',
      modelCount: count => `${count} モデル ${count === 1 ? 'モデル' : 'モデル'}`,
      modelInUse: '使用中',
      modelDefault: 'デフォルト',
      modelInactiveHint: 'モデルを変更するには、先にこのバックエンドを選択してください。',
      modelSelectedTitle: 'モデルを選択しました',
      modelSelectedMessage: model => `${model} は新しいセッションに適用されます。`,
      failedSelectModel: model => `${model} の選択に失敗しました`,
      terminalBackend: {
        sectionTitle: '実行バックエンド',
        loading: '実行バックエンドを確認中…',
        failedLoad: 'ターミナルバックエンドの読み込みに失敗しました',
        ready: '準備完了',
        needsSetup: 'セットアップが必要',
        unavailable: '利用不可',
        inUse: '使用中',
        selectedTitle: 'バックエンドを選択しました',
        selectedMessage: backend => `ターミナルコマンドは ${backend} で実行されます。新しいセッションに適用されます。`,
        failedSelect: backend => `${backend} の選択に失敗しました`,
        needsSetupHint: 'このバックエンドは今すぐ選択できますが、セットアップが完了するまでコマンドは失敗します。'
      }
    },
    customEndpoints: {
      title: 'カスタムエンドポイント',
      delete: 'エンドポイントを削除',
      emptyTitle: 'カスタムエンドポイントなし',
      emptyDesc: '下にOpenAI互換のエンドポイントを追加してください。',
      providerId: 'プロバイダーID',
      endpointUrl: 'エンドポイントURL',
      defaultModel: 'デフォルトモデル',
      apiKey: 'APIキー',
      useForNewChats: '新しいチャットで使用',
      discover: 'モデルを検出',
      newEndpoint: '新しいエンドポイント'
    },
    computerUse: {
      checking: 'コンピューター使用の状態を確認中…',
      installHint: 'このマシンを操作するには、以下からcua-driverバックエンドをインストールしてください。',
      screenRecording: '画面収録',
      driverHealth: 'ドライバーの状態',
      ready:
        'コンピューター使用の準備ができました。エージェントにアプリをキャプチャしてクリック操作するよう依頼してください。'
    },
    uninstall: {
      dangerZone: '危険ゾーン',
      confirm: 'アンインストールの確認',
      action: 'OpenAmerをアンインストール',
      guiTitle: 'チャットGUIのみをアンインストール',
      guiDesc: 'このデスクトップアプリを削除します。OpenAmerエージェント、設定、チャットはすべて保持されます。',
      guiConsequence: 'デスクトップチャットGUI（このアプリとそのデータ）',
      liteTitle: 'GUIとエージェントをアンインストールし、データを保持',
      liteDesc:
        'アプリとOpenAmerエージェントを削除しますが、将来の再インストール用に設定、チャット、シークレットを保持します。',
      liteConsequence: 'チャットGUIとOpenAmerエージェント（設定、チャット、シークレットは保持）',
      fullTitle: 'すべてをアンインストール',
      fullDesc:
        'アプリ、エージェント、すべてのユーザーデータ（設定、チャット、スケジュール済みジョブ、シークレット、ログ）を削除します。',
      fullConsequence: 'すべて - チャットGUI、OpenAmerエージェント、およびすべての設定、チャット、シークレット、ログ'
    },
    billingUi: {
      threshold: 'しきい値',
      thresholdAria: '自動補充のしきい値',
      reloadTo: '再読み込み先',
      reloadToAria: '自動補充の再読み込み量',
      turnOffQuestion: '自動補充をオフにしますか？',
      turnOff: 'オフにする',
      disable: '無効化',
      openVerification: '認証ページを開く',
      dismiss: '閉じる',
      waiting: '認証リンクを待機中…',
      verifyToContinue: '続行するには認証してください',
      openPortal: 'ポータルを開く',
      currentPlan: '現在のプラン',
      scheduled: '予定',
      downgrade: 'ダウングレード',
      backToBilling: '請求画面に戻る',
      plans: 'プラン',
      noPlans: '現在変更できるプランはありません。',
      tryAgain: '再試行する'
    },
    memoryProvider: {
      loadFailed: error => `メモリプロバイダーの設定の読み込みに失敗しました：${error}`,
      retry: '再試行',
      loading: 'メモリプロバイダーの設定を読み込み中...',
      settingsTitle: label => `${label}の設定`,
      pillSet: label => `${label}設定済み`,
      pillUnset: label => `${label}未設定`,
      fullConfig: '詳細設定…'
    }
  },
  skills: {
    tabSkills: 'スキル',
    tabToolsets: 'ツールセット',
    tabMcp: 'MCP',
    tabHub: 'Hub を閲覧',
    all: 'すべて',
    searchSkills: 'スキルを検索...',
    searchToolsets: 'ツールセットを検索...',
    refresh: 'スキルを更新',
    refreshing: 'スキルを更新中',
    loading: '機能を読み込み中...',
    noSkillsTitle: 'スキルが見つかりません',
    noSkillsDesc: '検索を広げるか、別のカテゴリーを試してください。',
    noToolsetsTitle: 'ツールセットが見つかりません',
    noToolsetsDesc: '検索キーワードを広げてください。',
    noDescription: '説明はありません。',
    configured: '設定済み',
    needsKeys: 'キーが必要',
    visionModelHint:
      'ビジョンは補助モデル設定を使用します。画像対応モデルはそこで選択され、ここでプロバイダーごとに選ぶものではありません。',
    visionModelLink: '設定 → モデル でビジョンモデルを選択',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ツールセットが有効`,
    configureToolset: label => `${label} を設定`,
    toggleToolset: label => `${label} ツールセットを切り替え`,
    skillsLoadFailed: 'スキルの読み込みに失敗しました',
    toolsetsRefreshFailed: 'ツールセットの更新に失敗しました',
    skillEnabled: 'スキルを有効にしました',
    skillDisabled: 'スキルを無効にしました',
    toolsetEnabled: 'ツールセットを有効にしました',
    toolsetDisabled: 'ツールセットを無効にしました',
    appliesToNewSessions: name => `${name} は新しいセッションに適用されます。`,
    failedToUpdate: name => `${name} の更新に失敗しました`,
    sortMostUsed: '使用頻度順',
    sortAlpha: 'アルファベット順',
    sortMostUsedDesc: '↓ 使用頻度順',
    sortLeastUsedAsc: '↑ 使用頻度が低い順',
    enableAll: 'すべて有効化',
    disableAll: 'すべて無効化',
    disableUnused: '未使用を無効化',
    bulkUpdated: count => `新しいセッション向けに ${count} ${count === 1 ? '項目' : '項目'} を更新しました。`,
    bulkNoChange: '変更するものはありません。',
    usageCount: count => `${count} 回使用`,
    provenance: {
      agent: '学習済み',
      bundled: '組み込み',
      hub: 'ハブ'
    },
    emptyNoneFound: noun => `${noun} が見つかりません`,
    emptyNothingMatches: query => `「${query}」に一致するものはありません。`,
    emptyNoneAvailable: noun => `利用可能な ${noun} はまだありません。`,
    changesApplyNewSessions: '変更は新しいセッションに適用されます。',
    skillUpdated: 'スキルを更新しました',
    edit: '編集',
    archive: 'アーカイブ',
    skillArchivedTitle: 'スキルをアーカイブしました',
    skillArchivedMessage: 'openamer curator restore で復元できます。',
    hub: {
      searchPlaceholder: 'スキルハブを検索',
      search: '検索',
      searching: '検索中...',
      connectingHubs: 'スキルハブに接続中...',
      connectedHubs: '接続済みハブ:',
      featured: 'おすすめスキル',
      landingHint:
        'ハブを検索して、公式インデックス、GitHub、コミュニティのソースからインストール可能なスキルを閲覧します。',
      noResults: 'ハブに一致するスキルが見つかりません。',
      resultCount: (count, ms) =>
        `${count} 件の結果 ${count === 1 ? '結果' : '結果'} ${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `タイムアウト: ${sources}`,
      installed: 'インストール済み',
      install: 'インストール',
      installing: 'インストール中...',
      uninstall: 'アンインストール',
      uninstalling: 'アンインストール中...',
      updateAll: 'インストール済みを更新',
      updating: '更新中...',
      preview: 'プレビュー',
      scan: 'スキャン',
      scanning: 'スキャン中...',
      close: '閉じる',
      files: 'ファイル',
      noReadme: 'このスキルには SKILL.md のプレビューがありません。',
      trust: {
        builtin: '組み込み',
        trusted: '信頼済み',
        community: 'コミュニティ'
      },
      verdictSafe: '安全',
      verdictCaution: '注意',
      verdictDangerous: '危険',
      policyAllow: 'インストール可',
      policyAsk: 'インストール前に確認',
      policyBlock: 'ポリシーによりインストール不可',
      findings: count => `${count} 件の検出 ${count === 1 ? '検出結果' : '検出結果'}`,
      noFindings: 'セキュリティ問題なし。',
      installStarted: name => `インストール中 ${name}...`,
      uninstallStarted: name => `アンインストール中 ${name}...`,
      updateStarted: 'インストール済みスキルを更新中...',
      actionFailed: 'スキル操作に失敗',
      actionLog: '操作ログ',
      loadFailed: 'スキルハブの読み込みに失敗',
      previewFailed: 'スキルプレビューに失敗',
      scanFailed: 'セキュリティスキャンに失敗',
      searchFailed: 'ハブ検索に失敗'
    },
    tabPlugins: 'プラグイン',
    searchPlugins: 'プラグインを検索...',
    pluginsCount: n => `${n} プラグイン`,
    pluginsEmptyTitle: 'プラグインが見つかりません',
    pluginsEmptyDesc:
      '上のGitリポジトリからインストールしてください。エージェントプラグインは有効にするまで動作しません。',
    pluginsNoMatch: '検索に一致するプラグインはありません',
    pluginsLoadFailed: 'プラグインを読み込めませんでした',
    pluginsInstall: 'インストール',
    pluginsInstallOk: name => `プラグイン「${name}」をインストールしました`,
    pluginsInstallFailed: 'インストールに失敗しました',
    pluginsInstallPlaceholder: 'オーナー/リポジトリ または https://github.com/owner/repo',
    pluginsRescan: '再スキャン',
    pluginsRescanFailed: '再スキャンに失敗しました',
    pluginsStatusDisabled: '無効',
    pluginsStatusEnabled: '有効',
    pluginsSearchFailed: 'GitHub検索に失敗しました',
    pluginsDiscoverAction: query => `GitHubで「${query}」を検索`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin タグ付きリポジトリ ${n}件（「${query}」向け）`,
    pluginsDiscoverEmpty: query =>
      `GitHubに「${query}」は見つかりませんでした。検索はopenamer-pluginトピックを持つリポジトリのみを対象としており、認証なしのGitHub検索は回数制限があります。代わりに正確なオーナー/リポジトリを上記に入力してインストールしてください。`,
    pluginsStatusInactive: '非アクティブ',
    pluginsToggleFailed: 'プラグインの状態を変更できませんでした'
  },
  starmap: {
    title: 'メモリグラフ',
    subtitle: (nodes, clusters) => `${nodes} スキル（${clusters} カテゴリ）`,
    close: 'メモリグラフを閉じる',
    refresh: '更新',
    memory: 'メモリ',
    filterAll: 'すべて',
    filterUsed: '使用済み',
    filterLearned: '学習済み',
    viewGraph: 'グラフ',
    loadFailed: 'メモリグラフを読み込めませんでした',
    loading: '読み込み中…',
    emptyTitle: 'まだ学習はありません',
    emptyDesc: 'OpenAmer がスキルやメモリを蓄積すると、ここに表示されます。',
    share: '共有マップ',
    shareHint:
      'このマップを共有するコードをコピー、またはコードを貼り付けて読み込みます。レイアウトのみで、メモリやスキルのテキストは含まれません。',
    shareTitle: 'マップのインポート / エクスポート',
    sharePlaceholder: 'マップコードを貼り付け…',
    copy: 'マップコードをコピー',
    copied: 'コピーしました！',
    importMap: 'マップをインポート',
    importBtn: '読み込む',
    importEmpty: 'マップコードを貼り付けて読み込みます。',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'ノード' : 'ノード'} を含むマップを読み込みました。`,
    importedBadge: 'インポートしたマップ',
    resetToMine: '自分のマップに戻る'
  },
  agents: {
    close: 'エージェントを閉じる',
    title: 'スポーンツリー',
    subtitle: '現在のターンのライブサブエージェントのアクティビティ。',
    emptyTitle: 'ライブサブエージェントはありません',
    emptyDesc: 'ターンで作業を委任すると、子エージェントの進捗状況がここにストリームされます。',
    running: '実行中',
    failed: '失敗',
    done: '完了',
    streaming: 'ストリーミング',
    files: 'ファイル',
    moreFiles: count => `+${count} 件のファイル`,
    delegation: index => `委譲 ${index}`,
    workers: count => `${count} ワーカー`,
    workersActive: count => `${count} アクティブ`,
    agentsCount: count => `${count} ${count === 1 ? 'エージェント' : 'エージェント'}`,
    activeCount: count => `${count} アクティブ`,
    failedCount: count => `${count} 失敗`,
    toolsCount: count => `${count} ツール`,
    filesCount: count => `${count} ファイル`,
    updatedAgo: age => `${age} に更新`,
    ageNow: 'たった今',
    ageSeconds: seconds => `${seconds}秒前`,
    ageMinutes: minutes => `${minutes}分前`,
    ageHours: hours => `${hours}時間前`,
    ageDays: days => `${days}日前`,
    durationSeconds: seconds => `${seconds}秒`,
    durationMinutes: (minutes, seconds) => `${minutes}分 ${seconds}秒`,
    tokens: value => `${value} トーク`
  },
  commandCenter: {
    close: 'コマンドセンターを閉じる',
    paletteTitle: 'コマンドパレット',
    back: '戻る',
    searchPlaceholder: 'セッション、ビュー、アクションを検索',
    goTo: '移動',
    goToSession: 'セッションへ移動',
    branches: 'ブランチ',
    commands: 'コマンド',
    startInBranch: branch => `${branch} で新しい会話`,
    commandCenter: 'コマンドセンター',
    appearance: '外観',
    settings: '設定',
    changeTheme: 'テーマを変更',
    changeColorMode: 'カラーモードを変更…',
    pets: {
      title: 'ペット',
      placeholder: 'ペットを検索…',
      loading: 'petdex ギャラリーを読み込み中…',
      error: 'petdex ギャラリーに接続できません。',
      staleBackend: 'ペット機能を使うには OpenAmer を再起動してください。',
      empty: '一致するペットがありません。',
      turnOff: 'オフ',
      turnOn: 'オン',
      installed: 'インストール済み',
      generatedTag: '生成',
      adoptFailed: 'ペットを採用できませんでした。',
      toggleFailed: 'ペットを切り替えできませんでした。',
      noneAvailable: '利用可能なペットがありません。'
    },
    generatePet: {
      title: 'ペットを生成',
      placeholder: '生成するペットを説明…',
      promptHint: '説明を入力して Enter を押すと、4 つの見た目を生成します。',
      readyHint: 'Enter を押すと、説明から 4 つの見た目を生成します。',
      generate: '生成',
      generating: '生成中…',
      retry: '再試行',
      hatch: '孵化',
      spawning: 'スポーン中…',
      hatching: 'ペットを孵化しています…',
      hatchingSub: '命を吹き込んでいます…',
      hatched: '孵化しました！',
      hatchRow: (_state, done, total) => `フレームを描画中… ${done}/${total}`,
      hatchComposing: 'まとめています…',
      hatchSaving: 'もうすぐです…',
      namePlaceholder: 'ペットに名前を付ける',
      staleBackend: 'ペットを生成するには OpenAmer を更新してください。',
      backgroundHint: 'このウィンドウは閉じても大丈夫です。完了したら OpenAmer が通知します。',
      slowProviderHint: '数分かかることがあります',
      remix: 'リミックス',
      remixConfirmTitle: 'この見た目でリミックスしますか？',
      remixConfirmBody: 'これを起点に新しい候補を生成します。数分かかることがあります。',
      genericError: '生成に失敗しました。もう一度試すか、候補を選んでください。',
      referenceImageTooLarge: '参照画像が大きすぎます。16 MB 未満の画像を使ってください。',
      referenceImageInvalid: '参照画像を読み込めませんでした。PNG/JPG/WebP/GIF を試してください。',
      adopt: '迎え入れる',
      startOver: 'やり直す'
    },
    installTheme: {
      title: 'テーマをインストール…',
      pageTitle: 'テーマをインストール',
      placeholder: 'VS Code Marketplace を検索...',
      loading: 'Marketplace を検索中...',
      error: 'Marketplace に接続できませんでした。',
      empty: '一致するテーマがありません。',
      install: 'インストール',
      installing: 'インストール中...',
      installed: 'インストール済み',
      installs: count => `${count} 回インストール`
    },
    settingsFields: '設定フィールド',
    mcpServers: 'MCP サーバー',
    archivedChats: 'アーカイブ済みチャット',
    sections: {
      maintenance: 'メンテナンス',
      sessions: 'セッション',
      system: 'システム',
      usage: '使用状況'
    },
    sectionDescriptions: {
      maintenance: '診断、バックアップ、キュレーター、メモリデータ',
      sessions: 'セッションの検索と管理',
      system: 'ステータス、ログ、システムアクション',
      usage: 'トークン、コスト、スキルの活動履歴'
    },
    nav: {
      newChat: {
        title: '新しいセッション',
        detail: '新しいセッションを開始'
      },
      settings: {
        title: '設定',
        detail: 'OpenAmer デスクトップを設定'
      },
      skills: {
        title: 'スキルとツール',
        detail: 'スキル、ツールセット、プロバイダーを有効化'
      },
      messaging: {
        title: 'メッセージング',
        detail: 'Telegram、Slack、Discord などを設定'
      },
      artifacts: {
        title: 'アーティファクト',
        detail: '生成された出力を閲覧'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'セッションパネル',
        detail: 'セッションの検索、ピン留め、管理'
      },
      system: {
        title: 'システムパネル',
        detail: 'ゲートウェイのステータス、ログ、再起動/更新'
      },
      usage: {
        title: '使用状況パネル',
        detail: 'トークン、コスト、スキルの活動'
      }
    },
    providerNavigate: 'ナビゲート',
    providerSessions: 'セッション',
    refresh: '更新',
    refreshing: '更新中...',
    noResults: '一致する結果が見つかりません。',
    pinSession: 'セッションをピン留め',
    unpinSession: 'セッションのピン留めを解除',
    exportSession: 'セッションをエクスポート',
    deleteSession: 'セッションを削除',
    noSessions: 'セッションはまだありません。',
    gatewayRunning: 'メッセージングゲートウェイが実行中',
    gatewayStopped: 'メッセージングゲートウェイが停止中',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · アクティブセッション ${count}`,
    restartGateway: 'ゲートウェイを再起動',
    gatewayRestartFailed: 'ゲートウェイの再起動に失敗しました。',
    updateOpenAmer: 'OpenAmer を更新',
    actionRunning: '実行中',
    actionDone: '完了',
    actionFailed: '失敗',
    actionStartedWaiting: 'アクションが開始されました。ステータスを待機中...',
    loadingStatus: 'ステータスを読み込み中...',
    recentLogs: '最近のログ',
    noLogs: 'ログはまだ読み込まれていません。',
    days: count => `${count}日`,
    statSessions: 'セッション',
    statApiCalls: 'API コール',
    statTokens: 'トークン入力/出力',
    statCost: '推定コスト',
    actualCost: cost => `実際 ${cost}`,
    loadingUsage: '使用状況を読み込み中...',
    noUsage: period => `過去 ${period} 日間に使用履歴がありません。`,
    retry: '再試行',
    dailyTokens: '日別トークン',
    input: '入力',
    output: '出力',
    noDailyActivity: '日別アクティビティがありません。',
    topModels: 'よく使うモデル',
    noModelUsage: 'モデルの使用履歴はまだありません。',
    topSkills: 'よく使うスキル',
    noSkillActivity: 'スキルのアクティビティはまだありません。',
    actions: count => `${count} アクション`,
    logFile: 'ログファイル',
    logLevel: 'レベル',
    logSearchPlaceholder: 'ログ行を絞り込む...',
    maintenance: {
      runOps: '診断',
      doctor: 'ドクターを実行',
      doctorDesc: 'インストール、設定、プロバイダーをヘルスチェック',
      securityAudit: 'セキュリティ監査',
      securityAuditDesc: '設定とスキルの危険な設定をスキャン',
      backup: 'バックアップを作成',
      backupDesc: '設定、メモリ、スキル、セッションをZIP化',
      debugShare: 'デバッグ共有',
      debugShareDesc: '秘匿化したレポートとログをアップロードし、共有リンクを取得（6時間で自動削除）',
      debugShareRunning: 'デバッグレポートをアップロード中...',
      debugShareLinks: '共有リンク',
      debugShareFailed: 'デバッグ共有に失敗',
      copyLink: 'リンクをコピー',
      linkCopied: 'リンクをコピーしました',
      curator: 'スキルキュレーター',
      curatorDesc: 'エージェントが作成した古いスキルをアーカイブするバックグラウンドレビュー',
      curatorPaused: '一時停止中',
      curatorActive: '有効',
      curatorDisabled: '無効',
      curatorLastRun: when => `最終実行 ${when}`,
      curatorNeverRan: '未実行',
      pause: '一時停止',
      resume: '再開',
      runNow: '今すぐ実行',
      memoryData: 'メモリデータ',
      memoryDataDesc: 'すべてのセッションに注入される組み込みメモリファイル',
      memoryProvider: name => `アクティブなプロバイダー: ${name}`,
      builtinMemory: '組み込み',
      memoryFile: 'エージェントメモリ (MEMORY.md)',
      userFile: 'ユーザープロフィール (USER.md)',
      bytes: size => size,
      empty: '空',
      resetMemory: 'メモリをリセット',
      resetUser: 'プロフィールをリセット',
      resetAll: '両方をリセット',
      resetConfirm: target => `${target}を削除しますか？この操作は元に戻せません。`,
      resetDone: files => `${files}を削除しました。`,
      resetFailed: 'メモリのリセットに失敗しました',
      actionStarted: name => `${name}を開始しました — ログを追跡中...`,
      actionFailed: name => `${name}の開始に失敗しました`,
      running: '実行中...',
      viewLog: 'アクションログ'
    }
  },
  messaging: {
    search: 'メッセージングを検索...',
    loading: 'メッセージングプラットフォームを読み込み中...',
    loadFailed: 'メッセージングプラットフォームの読み込みに失敗しました',
    states: {
      connected: '接続済み',
      connecting: '接続中',
      disabled: '無効',
      fatal: 'エラー',
      gateway_stopped: 'メッセージングゲートウェイが停止中',
      not_configured: '設定が必要',
      pending_restart: '再起動が必要',
      retrying: '再試行中',
      startup_failed: '起動失敗'
    },
    unknown: '不明',
    hintPendingRestart: 'この変更を適用するにはステータスバーからゲートウェイを再起動してください。',
    hintGatewayStopped: 'ステータスバーからゲートウェイを起動して接続してください。',
    credentialsSet: '認証情報を設定しました',
    needsSetup: '設定が必要',
    gatewayStopped: 'メッセージングゲートウェイが停止中',
    getCredentials: '認証情報を取得',
    openSetupGuide: 'セットアップガイドを開く',
    required: '必須',
    recommended: '推奨',
    advanced: count => `詳細設定 (${count})`,
    noTokenNeeded:
      'このプラットフォームはここでトークンが必要ありません。上のセットアップガイドを使用してから、以下で有効にしてください。',
    enabled: '有効',
    disabled: '無効',
    unsavedChanges: '未保存の変更',
    saving: '保存中...',
    saveChanges: '変更を保存',
    saved: '保存しました',
    replaceValue: '現在の値を置き換え',
    openDocs: 'ドキュメントを開く',
    clearField: key => `${key} をクリア`,
    enableAria: name => `${name} を有効にする`,
    disableAria: name => `${name} を無効にする`,
    platformEnabled: name => `${name} を有効にしました`,
    platformDisabled: name => `${name} を無効にしました`,
    restartToApply: 'この変更はゲートウェイの再起動後に有効になります。',
    setupSaved: name => `${name} の設定を保存しました`,
    restartToReconnect: '新しい認証情報はゲートウェイの再起動後に有効になります。',
    keyCleared: key => `${key} をクリアしました`,
    setupUpdated: name => `${name} の設定が更新されました。`,
    failedUpdate: name => `${name} の更新に失敗しました`,
    failedSave: name => `${name} の保存に失敗しました`,
    failedClear: key => `${key} のクリアに失敗しました`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ボットトークン',
        help: '@BotFather でボットを作成し、表示されたトークンを貼り付けてください。',
        placeholder: 'Telegram ボットトークンを貼り付け'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: '許可する Telegram ユーザー ID',
        help: '推奨。@userinfobot の数値 ID をカンマ区切りで。設定しないと誰でもボットに DM できます。'
      },
      TELEGRAM_PROXY: {
        label: 'プロキシURL',
        help: 'Telegram がブロックされているネットワークでのみ必要です。'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ボットトークン',
        help: 'Discord Developer Portal でアプリケーションを作成し、ボットを追加してからトークンを貼り付けてください。'
      },
      DISCORD_ALLOWED_USERS: {
        label: '許可する Discord ユーザー ID',
        help: '推奨。カンマ区切りの Discord ユーザー ID。'
      },
      DISCORD_REPLY_TO_MODE: {
        label: '返信スタイル',
        help: 'first、all、または off。'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'すべての Discord ユーザーを許可',
        help: '開発用のみ。true にすると、許可リストなしで誰でもボットに DM できます。'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ホームチャンネル ID',
        help: 'ボットがプロアクティブなメッセージを送信するチャンネル（Cron 出力、リマインダー）。'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ホームチャンネル名',
        help: 'ログやステータス出力でのホームチャンネルの表示名。'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'すべての iMessage ユーザーを許可',
        help: 'true にすると BlueBubbles の許可リストをスキップします。'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'すべての Mattermost ユーザーを許可'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ホームチャンネル'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'すべての QQ ユーザーを許可'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ホームチャンネル',
        help: 'Cron 配信のデフォルトチャンネルまたはグループ。'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ホームチャンネル名'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slackボットトークン',
        help: 'Slack アプリをインストール後、OAuth & Permissions のボットトークンを使用してください。',
        placeholder: 'Slack ボットトークンを貼り付け'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack アプリトークン',
        help: 'Socket Mode に必要なアプリレベルのトークンを使用してください。',
        placeholder: 'Slack アプリトークンを貼り付け'
      },
      SLACK_ALLOWED_USERS: {
        label: '許可する Slack ユーザー ID',
        help: '推奨。カンマ区切りの Slack ユーザー ID。'
      },
      MATTERMOST_URL: {
        label: 'サーバー URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ボットトークン'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: '許可するユーザー ID',
        help: '推奨。カンマ区切りの Mattermost ユーザー ID。'
      },
      MATRIX_HOMESERVER: {
        label: 'ホームサーバー URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'アクセストークン'
      },
      MATRIX_USER_ID: {
        label: 'ボットユーザー ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: '許可する Matrix ユーザー ID',
        help: '推奨。@user:server 形式のカンマ区切りユーザー ID。'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ブリッジ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: '実行中の signal-cli REST ブリッジの URL。'
      },
      SIGNAL_ACCOUNT: {
        label: '電話番号',
        help: 'signal-cli ブリッジに登録した番号。'
      },
      SIGNAL_ALLOWED_USERS: {
        label: '許可する Signal ユーザー',
        help: '推奨。カンマ区切りの Signal 識別子。'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ブリッジを有効にする',
        help: '以下のトグルで自動的に設定されます。必要な場合を除いてそのままにしてください。'
      },
      WHATSAPP_MODE: {
        label: 'ブリッジモード'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: '許可する WhatsApp ユーザー',
        help: '推奨。カンマ区切りの電話番号または WhatsApp ID。'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhookを検索...',
    loading: 'Webhookを読み込み中...',
    loadFailed: 'Webhookの読み込みに失敗しました',
    subscriptions: (count: number) => `サブスクリプション (${count})`,
    hint: 'レシーバーの稼働中は、サブスクリプションの変更がホットリロードされます。無効なサブスクリプションは受信イベントを拒否します。',
    empty: 'Webhookサブスクリプションはまだありません。',
    disabledTitle: 'Webhookレシーバーは無効です',
    disabledBody:
      'Webhookは独立したゲートウェイプラットフォームです。受信HTTPイベントを受け付けるには、ここで有効にします。チャットチャネルは、サブスクリプションがTelegram、Discord、Slack、または別のチャネルに配信する場合にのみ必要です。',
    enable: 'Webhookを有効にする',
    enabling: '有効化中...',
    enabled: (name: string) => `有効: "${name}"`,
    disabled: (name: string) => `無効: "${name}"`,
    enableRow: '有効にする',
    disableRow: '無効にする',
    delete: '削除',
    deleting: '削除中...',
    deleted: 'Webhookを削除しました',
    deleteTitle: 'ウェブフックを削除',
    deleteDescPrefix: '以下を完全に削除します: ',
    deleteDescSuffix: '。この操作は元に戻せません。',
    deleteFailed: (name: string) => `「${name}」の削除に失敗しました`,
    toggleFailed: (name: string) => `「${name}」の更新に失敗しました`,
    newSubscription: '新規サブスクリプション',
    restarting: 'ゲートウェイを再起動中...',
    restartNeeded: 'ウェブフックは有効ですが、レシーバーをオンラインにするにはゲートウェイの再起動が必要です。',
    restartGateway: 'ゲートウェイを再起動',
    restartingGateway: '再起動中...',
    restartFailed: (detail: string) => `ゲートウェイの再起動に失敗しました${detail}`,
    enabledRestarting: 'ウェブフック有効。ゲートウェイを再起動中...',
    all: '（すべて）',
    deliverOnly: '配信のみ',
    createdTitle: 'サブスクリプションを作成しました',
    createdSecretHint: 'シークレットは一度しか表示されません。今すぐコピーしてください。',
    webhookUrl: 'ウェブフック URL',
    secretOnce: 'シークレット（一度のみ表示）',
    done: '完了',
    fieldName: '名前',
    fieldNamePlaceholder: '例: github-push',
    fieldDescription: '説明',
    fieldDescriptionPlaceholder: 'このWebhookの動作（任意）',
    fieldEvents: 'イベント',
    fieldEventsPlaceholder: 'カンマ区切り、空欄で全て',
    fieldSkills: 'スキル',
    fieldSkillsPlaceholder: 'カンマ区切りのスキル名（任意）',
    fieldDeliver: '配信先',
    fieldDeliverOnly: 'ペイロードのみ配信',
    fieldPrompt: 'プロンプト',
    fieldPromptPlaceholder: 'このWebhook発火時のエージェントへの指示（任意）',
    nameRequired: '名前は必須',
    create: '作成',
    creating: '作成中...',
    created: '作成済み',
    createFailed: (detail: string) => `作成に失敗しました: ${detail}`,
    copy: 'コピー',
    deliverOptions: {
      log: 'ログ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'メール',
      github_comment: 'GitHubコメント'
    }
  },
  profiles: {
    close: 'プロファイルを閉じる',
    nameHint: '小文字、数字、ハイフン、アンダースコア。文字または数字で始める必要があります。',
    title: 'プロファイル',
    count: count => `${count} ${count === 1 ? 'プロファイル' : 'プロファイル'}`,
    search: 'プロファイルを検索...',
    loading: 'プロファイルを読み込み中...',
    newProfile: '新しいプロファイル',
    allProfiles: 'すべてのプロファイル',
    showAllProfiles: 'すべてのプロファイルを表示',
    switchToProfile: name => `${name} に切り替え`,
    manageProfiles: 'プロファイルを管理…',
    actionsFor: name => `${name} のアクション`,
    color: '色…',
    colorFor: name => `${name} のカラー`,
    setColor: color => `カラー ${color} に設定`,
    autoColor: '自動',
    noProfiles: 'プロファイルが見つかりません。',
    selectPrompt: '詳細を表示するにはプロファイルを選択してください。',
    refresh: 'プロファイルを更新',
    refreshing: 'プロファイルを更新中',
    default: 'デフォルト',
    skills: count => `${count} ${count === 1 ? 'スキル' : 'スキル'}`,
    env: '環境変数',
    defaultBadge: 'デフォルト',
    rename: '名前を変更',
    renameMenu: '名前を変更…',
    editSoul: 'SOUL.md を編集…',
    copySetup: 'セットアップをコピー',
    copying: 'コピー中...',
    modelLabel: 'モデル',
    skillsLabel: 'スキル',
    notSet: '未設定',
    soulDesc: 'このプロファイルに組み込まれたシステムプロンプトとペルソナの指示。',
    soulOptional: '任意',
    soulPlaceholder: mode => `このプロファイルのシステムプロンプト / ペルソナ。
空欄のままにすると ${mode} のデフォルトを使用します。`,
    soulPlaceholderCloned: 'クローン済み',
    soulPlaceholderEmpty: '空',
    unsavedChanges: '未保存の変更',
    loadingSoul: 'SOUL.md を読み込み中...',
    emptySoul: '空の SOUL.md — ペルソナの記述を始めてください...',
    saving: '保存中...',
    saveSoul: 'SOUL を保存',
    deleteTitle: 'プロファイルを削除しますか？',
    deleteDescPrefix: 'これにより ',
    deleteDescMid: ' が削除され、その ',
    deleteDescSuffix: ' ディレクトリが削除されます。この操作は元に戻せません。',
    deleting: '削除中...',
    createDesc: 'プロファイルは独立した OpenAmer 環境です：設定、スキル、SOUL.md が別々になります。',
    nameLabel: '名前',
    cloneFrom: '複製元',
    cloneFromNone: 'なし（空）',
    cloneFromDesc: '選択したプロファイルから設定、スキル、SOUL.md をコピーします。',
    cloneFromDefault: 'デフォルトプロファイルから設定を複製',
    cloneFromDefaultDesc: 'デフォルトプロファイルから設定、スキル、SOUL.md をコピーします。',
    invalidName: hint => `無効なプロファイル名。${hint}`,
    nameRequired: '名前は必須です',
    creating: '作成中...',
    createAction: 'プロファイルを作成',
    renameTitle: 'プロファイルの名前を変更',
    renameDescPrefix: '名前を変更するとプロファイルディレクトリと ',
    renameDescSuffix: ' 内のラッパースクリプトが更新されます。',
    newNameLabel: '新しい名前',
    renaming: '名前を変更中...',
    created: '作成しました',
    renamed: '名前を変更しました',
    deleted: '削除しました',
    setupCopied: 'セットアップコマンドをコピーしました',
    soulSaved: 'SOUL.md を保存しました',
    failedLoad: 'プロファイルの読み込みに失敗しました',
    failedDelete: 'プロファイルの削除に失敗しました',
    failedCopy: 'セットアップコマンドのコピーに失敗しました',
    failedLoadSoul: 'SOUL.md の読み込みに失敗しました',
    failedSaveSoul: 'SOUL.md の保存に失敗しました',
    failedCreate: 'プロファイルの作成に失敗しました',
    failedRename: 'プロファイルの名前変更に失敗しました'
  },
  cron: {
    close: 'Cron を閉じる',
    title: 'スケジュール済みジョブ',
    count: count => `${count} ${count === 1 ? 'ジョブ' : 'ジョブ'}`,
    search: 'Cron ジョブを検索...',
    loading: 'Cron ジョブを読み込み中...',
    states: {
      enabled: '有効',
      scheduled: 'スケジュール済み',
      running: '実行中',
      paused: '一時停止中',
      disabled: '無効',
      error: 'エラー',
      completed: '完了'
    },
    deliveryLabels: {
      local: 'このデスクトップ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'メール'
    },
    scheduleLabels: {
      daily: '毎日',
      weekdays: '平日',
      weekly: '毎週',
      monthly: '毎月',
      hourly: '毎時',
      'every-15-minutes': '15 分ごと',
      custom: 'カスタム'
    },
    scheduleHints: {
      daily: '毎日午前 9:00',
      weekdays: '月曜日から金曜日の午前 9:00',
      weekly: '毎週月曜日午前 9:00',
      monthly: '毎月 1 日午前 9:00',
      hourly: '毎時 0 分',
      'every-15-minutes': '15 分ごと',
      custom: 'Cron 構文または自然言語'
    },
    days: {
      '0': '日曜日',
      '1': '月曜日',
      '2': '火曜日',
      '3': '水曜日',
      '4': '木曜日',
      '5': '金曜日',
      '6': '土曜日',
      '7': '日曜日'
    },
    dayFallback: value => `${value}日`,
    everyDayAt: time => `毎日 ${time} に`,
    weekdaysAt: time => `平日 ${time} に`,
    everyDayOfWeekAt: (day, time) => `毎週 ${day} ${time} に`,
    monthlyOnDayAt: (dayOfMonth, time) => `毎月 ${dayOfMonth} 日 ${time} に`,
    topOfHour: '毎時 0 分',
    everyHourAt: minute => `毎時 :${minute} に`,
    newCron: '新しい Cron',
    emptyDescNew:
      'Cron 式でプロンプトを実行するスケジュールを設定します。OpenAmer が実行して、選択した宛先に結果を送信します。',
    emptyDescSearch: '検索キーワードを広げてください。',
    emptyTitleNew: 'スケジュールされたジョブがまだありません',
    emptyTitleSearch: '一致なし',
    last: '前回',
    next: '次回',
    noRuns: 'まだ実行されていません',
    manage: '管理',
    showRuns: '実行履歴を表示',
    hideRuns: '実行履歴を隠す',
    runHistory: '実行履歴',
    actionsFor: title => `${title} のアクション`,
    actionsTitle: 'Cron ジョブのアクション',
    resume: '再開',
    pause: '一時停止',
    resumeTitle: '再開',
    pauseTitle: '一時停止',
    triggerNow: '今すぐ実行',
    edit: 'Cron を編集',
    deleteTitle: 'Cron ジョブを削除しますか？',
    deleteDescPrefix: 'これにより ',
    deleteDescSuffix: ' が完全に削除され、即座に実行が停止されます。',
    deleting: '削除中...',
    resumed: 'Cron を再開しました',
    paused: 'Cron を一時停止しました',
    triggered: 'Cron をトリガーしました',
    deleted: 'Cron を削除しました',
    created: 'Cron を作成しました',
    updated: 'Cron を更新しました',
    failedLoad: 'Cron ジョブの読み込みに失敗しました',
    failedUpdate: 'Cron ジョブの更新に失敗しました',
    failedTrigger: 'Cron ジョブのトリガーに失敗しました',
    failedDelete: 'Cron ジョブの削除に失敗しました',
    failedSave: 'Cron ジョブの保存に失敗しました',
    editTitle: 'Cron ジョブを編集',
    createTitle: '新しい Cron ジョブ',
    editDesc: 'スケジュール、プロンプト、または配信先を更新します。変更は次回の実行時に適用されます。',
    createDesc:
      'プロンプトを自動実行するスケジュールを設定します。Cron 構文または「15 分ごと」などのフレーズを使用します。',
    nameLabel: '名前',
    namePlaceholder: '例: 日次サマリー',
    promptLabel: 'プロンプト',
    promptPlaceholder: '実行ごとにエージェントが行う内容は？',
    frequencyLabel: '頻度',
    deliverLabel: '配信先',
    deliverNeedsHomeChannel: '先にホームチャンネルを設定してください',
    modelLabel: 'モデル',
    modelDefault: 'デフォルト（グローバルモデル）',
    customScheduleLabel: 'カスタムスケジュール',
    customPlaceholder: '0 9 * * * または weekdays at 9am',
    customHint: 'Cron 式、または「every hour」「weekdays at 9am」のようなフレーズ。',
    optional: '任意',
    promptRequired: 'プロンプトは必須です。',
    promptScheduleRequired: 'プロンプトとスケジュールは必須です。',
    scheduleRequired: 'スケジュールは必須です。',
    scriptOnlyEditHint: 'スクリプトのみのジョブ（AI プロンプトなし）。ジョブ ID:',
    saveChanges: '変更を保存',
    createAction: 'Cron を作成',
    tabs: {
      jobs: 'ジョブ',
      blueprints: 'ブレーンプリント'
    },
    blueprints: {
      tab: 'ブレーンプリント',
      startFrom: '開始点',
      custom: 'カスタム',
      subtitle: 'すぐに使える自動化',
      dialogDesc: '詳細を入力してスケジュールします。',
      scheduleIt: 'スケジュールする',
      scheduling: 'スケジュール中...',
      scheduled: 'ブレーンプリントをスケジュールしました',
      loading: 'ブレーンプリントを読み込み中...',
      failedLoad: 'ブレーンプリントの読み込みに失敗しました',
      emptyTitle: '利用できるブレーンプリントはありません',
      emptyDesc: 'このバックエンドで利用できる自動化ブレーンプリントはありません。'
    }
  },
  artifacts: {
    search: 'アーティファクトを検索...',
    refresh: 'アーティファクトを更新',
    refreshing: 'アーティファクトを更新中',
    indexing: '最近のセッションのアーティファクトをインデックス中',
    tabAll: 'すべて',
    tabImages: '画像',
    tabFiles: 'ファイル',
    tabLinks: 'リンク',
    noArtifactsTitle: 'アーティファクトが見つかりません',
    noArtifactsDesc: 'セッションで生成された画像やファイルの出力がここに表示されます。',
    failedLoad: 'アーティファクトの読み込みに失敗しました',
    openFailed: '開くことができませんでした',
    itemsImage: '画像',
    itemsLink: 'リンク',
    itemsFile: 'ファイル',
    itemsGeneric: '項目',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end}（${total}件中）`,
    goToPage: (itemLabel, page) => `${itemLabel} ページ ${page} に移動`,
    colTitleLink: 'リンクタイトル',
    colTitleFile: '名前',
    colTitleDefault: 'タイトル / 名前',
    colLocationLink: 'URL',
    colLocationFile: 'パス',
    colLocationDefault: '場所',
    colSession: 'セッション',
    kindImage: '画像',
    kindFile: 'ファイル',
    kindLink: 'リンク',
    chat: 'チャット',
    copyUrl: 'URL をコピー',
    copyPath: 'パスをコピー'
  },
  sidebar: {
    nav: {
      'new-session': '新しいセッション',
      skills: 'スキルとツール',
      messaging: 'メッセージング',
      artifacts: 'アーティファクト'
    },
    searchAria: 'セッションを検索',
    searchPlaceholder: 'セッションを検索…',
    clearSearch: '検索をクリア',
    noMatch: query => `"${query}" に一致するセッションがありません。`,
    results: '結果',
    pinned: 'ピン留め',
    sessions: 'セッション',
    cronJobs: 'Cronジョブ',
    groupAriaGrouped: 'セッションを単一リストとして表示',
    groupAriaUngrouped: 'ワークスペースごとにセッションをグループ化',
    showProjects: 'プロジェクトを表示',
    showSessions: 'セッションを表示',
    groupTitleGrouped: 'セッションのグループ化を解除',
    groupTitleUngrouped: 'ワークスペースでグループ化',
    allPinned: 'ここにあるものはすべてピン留めされています。チャットのピン留めを解除すると最近のものに表示されます。',
    shiftClickHint: 'Shift クリックでピン留め · ドラッグで並べ替え',
    noWorkspace: 'ワークスペースなし',
    noProject: 'プロジェクトなし',
    projectEmpty: 'セッションはまだありません',
    noSessions: 'セッションはまだありません',
    projects: {
      sectionLabel: 'プロジェクト',
      newButton: '新規プロジェクト',
      createTitle: '新規プロジェクト',
      createDesc: 'ワークスペースに名前を付け、1つ以上のフォルダを追加します。',
      renameTitle: 'プロジェクト名を変更',
      addFolderTitle: 'フォルダを追加',
      namePlaceholder: '例: Skunkworks',
      foldersLabel: 'フォルダ',
      ideaLabel: 'アイデア',
      ideaPlaceholder: 'このプロジェクトは何ですか？（IDEA.md に保存）',
      ideaGenerate: 'アイデアを生成',
      ideaGenerating: '生成中…',
      ideaShuffle: 'テンプレートをシャッフル',
      noFolders: 'まだフォルダがありません。',
      addFolder: 'フォルダを追加',
      primaryBadge: 'メイン',
      removeFolder: '削除',
      create: '作成',
      menu: 'プロジェクト操作',
      menuRename: '名前を変更',
      menuAppearance: '外観',
      noColor: '色なし',
      menuAddFolder: 'フォルダを追加',
      menuSetActive: 'アクティブに設定',
      menuDelete: '削除',
      reveal: 'フォルダで表示',
      copyPath: 'パスをコピー',
      removeFromSidebar: 'サイドバーから削除',
      createFailed: 'プロジェクトを作成できませんでした',
      staleBackend:
        'プロジェクトを作成するには OpenAmer バックエンドを更新してください。バックエンドがこのデスクトップアプリより古いです（設定 → 更新 → バックエンド）。',
      deleteConfirm:
        'OpenAmer から保存済みプロジェクトを削除します。ファイル・git リポジトリ・ワークツリーはそのまま残ります。',
      startWork: '新しいワークツリー',
      newWorktreeTitle: '新しいワークツリー',
      newWorktreeDesc: 'このワークツリーのブランチ名を入力してください。',
      branchPlaceholder: '例: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ブランチを検索…',
      baseBranchNone: 'ブランチが見つかりません',
      startWorkFailed: 'ワークツリーを作成できませんでした',
      convertBranch: 'ブランチを変換…',
      convertBranchTitle: 'ブランチを変換',
      convertBranchDesc: 'チェックアウト済みのブランチを開くか、空いているブランチのワークツリーを作成します。',
      convertBranchPlaceholder: 'ブランチを検索…',
      convertBranchInstead: '既存のブランチを変換',
      branchOpenExisting: '開く',
      branchSwitchHome: 'ホームを切替',
      branchCreateWorktree: '新しいワークツリー',
      branchesLoading: 'ブランチを読み込み中…',
      noBranches: 'ブランチが見つかりません',
      removeWorktree: 'ワークツリーを削除',
      removeWorktreeFailed: 'ワークツリーを削除できませんでした（コミットされていない変更？）',
      removeWorktreeConfirm:
        'git から削除（ワークツリーのディレクトリを削除しますが、ブランチは残ります）するか、サイドバーからレーンを隠してワークツリーをディスク上に残します。',
      removeWorktreeDirty:
        'このワークツリーにはコミットされていない変更があります。強制削除（変更を破棄）するか、レーンを隠してディスク上に残します。',
      forceRemove: '強制削除',
      enter: label => `開く ${label}`,
      reorder: label => `${label}を並べ替え`,
      toggle: label => `${label}セッションを切り替え`,
      back: 'すべてのプロジェクト'
    },
    newSessionIn: label => `${label} で新しいセッション`,
    showMoreIn: (count, label) => `Show ${count} more in ${label}`,
    loading: '読み込み中…',
    loadMore: 'さらに読み込む',
    loadCount: step => `さらに ${step} 件を読み込む`,
    row: {
      pin: 'ピン留め',
      unpin: 'ピン留めを解除',
      copyId: 'ID をコピー',
      export: 'エクスポート',
      branchFrom: '分岐',
      rename: '名前を変更',
      archive: 'アーカイブ',
      newWindow: '新しいウィンドウ',
      hideTabBar: 'タブバーを非表示',
      openInNewTab: '新しいタブで開く',
      openInSplit: '分割で開く',
      copyIdFailed: 'セッション ID をコピーできませんでした',
      actionsFor: title => `${title} のアクション`,
      sessionActions: 'セッションアクション',
      sessionRunning: 'セッション実行中',
      needsInput: '入力が必要です',
      waitingForAnswer: '回答を待っています',
      finishedUnread: '完了 — 未読',
      backgroundRunning: 'バックグラウンドタスク実行中',
      handoffOrigin: platform => `${platform} から引き継ぎ`,
      ownedByProfile: profile => `プロファイル: ${profile}`,
      renamed: '名前を変更しました',
      renameFailed: '名前の変更に失敗しました',
      renameTitle: 'セッションの名前を変更',
      renameDesc: 'このチャットにわかりやすいタイトルをつけてください。空欄にするとクリアされます。',
      untitledPlaceholder: '無題のセッション',
      untitledChat: id => `チャット ${id}`,
      ageNow: 'たった今',
      ageDay: '日',
      ageHour: '時間',
      ageMin: '分'
    },
    dateDivider: {
      today: '今日の早い時間',
      yesterday: '昨日',
      thisWeek: '今週',
      lastWeek: '先週',
      thisMonth: '今月'
    }
  },
  composer: {
    message: 'メッセージ',
    wakingProfile: profile => `${profile} を起動中…`,
    placeholderStarting: 'OpenAmer を起動中...',
    placeholderReconnecting: 'OpenAmer に再接続中…',
    placeholderFollowUp: 'フォローアップを送信',
    newSessionPlaceholders: [
      '何を作りますか？',
      'OpenAmer にタスクを与える',
      '何か考えていることはありますか？',
      '必要なことを説明してください',
      '何に取り組みますか？',
      '何でも聞いてください',
      '目標から始める'
    ],
    followUpPlaceholders: [
      'フォローアップを送信',
      'さらにコンテキストを追加',
      'リクエストを改善',
      '次は何ですか？',
      '続けましょう',
      'さらに進める',
      '調整または続行'
    ],
    startVoice: '音声会話を開始',
    queueMessage: 'メッセージをキューに入れる',
    steer: '現在の実行を操作',
    stop: '停止',
    send: '送信',
    speaking: '話しています',
    transcribing: '文字起こし中',
    thinking: '考え中',
    muted: 'ミュート',
    listening: '聴いています',
    muteMic: 'マイクをミュート',
    unmuteMic: 'マイクのミュートを解除',
    stopListening: '聴き取りを停止して送信',
    stopShort: '停止',
    endConversation: '音声会話を終了',
    endShort: '終了',
    stopDictation: '口述を停止',
    transcribingDictation: '口述を文字起こし中',
    voiceDictation: '音声口述',
    speakReplies: '返信を読み上げる',
    stopSpeakingReplies: '返信の読み上げを停止',
    lookupLoading: '検索中…',
    lookupNoMatches: '一致なし。',
    lookupTry: '試す',
    lookupOr: 'または',
    commonCommands: '一般的なコマンド',
    hotkeys: 'ホットキー',
    helpFooter: 'フルパネルを開く · Backspace で閉じる',
    commandDescs: {
      '/help': 'コマンドとホットキーの全リスト',
      '/clear': '新しいセッションを開始',
      '/resume': '以前のセッションを再開',
      '/details': 'トランスクリプトの詳細レベルを制御',
      '/copy': '選択または最後のアシスタントメッセージをコピー',
      '/quit': 'openamer を終了'
    },
    hotkeyDescs: {
      'composer.mention': 'ファイル、フォルダー、URL、Git を参照',
      'composer.slash': 'スラッシュコマンドパレット',
      'composer.help': 'クイックヘルプ（削除で閉じる）',
      'composer.sendNewline': '送信 · 改行は Shift+Enter',
      'composer.sendQueued': '次のキュー済みターンを送信',
      'keybinds.openPanel': 'すべてのキーボードショートカット',
      'composer.cancel': 'ポップオーバーを閉じる · 実行をキャンセル',
      'composer.history': 'ポップオーバー / 履歴を切り替え'
    },
    attachUrlTitle: 'URL を添付',
    attachUrlDesc: 'OpenAmer がページを取得し、このターンのコンテキストとして含めます。',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: '完全な URL を入力してください。例: ',
    attach: '添付',
    queued: count => `${count} 件キュー済み`,
    queuedPaused: count => `${count} 件キュー済み — 一時停止中`,
    attachmentOnly: '添付のみのターン',
    emptyTurn: '空のターン',
    attachments: count => `${count} 件の添付ファイル ${count === 1 ? '添付ファイル' : '添付ファイル'}`,
    editingInComposer: 'コンポーザーで編集中',
    editingQueuedInComposer: 'コンポーザーでキュー済みターンを編集中',
    queueEdit: '編集',
    queueSendNext: '次に送信',
    queueSend: '送信',
    queueDelete: '削除',
    queueResume: '再開',
    queueResumeTip: '停止により一時停止中 — キュー済みターンの送信を再開します',
    queueStuckTitle: 'キュー内のメッセージを送信できません',
    queueStuckBody:
      'キューに入れたターンの送信が繰り返し失敗しました。まだキューに残っています。もう一度送信してください。',
    previewUnavailable: 'プレビューは利用できません',
    previewLabel: label => `${label} のプレビュー`,
    couldNotPreview: label => `${label} をプレビューできませんでした`,
    removeAttachment: label => `${label} を削除`,
    dictating: '口述中',
    preparingAudio: '音声を準備中',
    speakingResponse: '応答を読み上げ中',
    readingAloud: '読み上げ中',
    themeSuggestions: 'デスクトップテーマの候補',
    noMatchingThemes: '一致するテーマがありません。',
    themeTryPre: '試してみる: ',
    themeTryPost: '。',
    attachLabel: '添付',
    files: 'ファイル…',
    folder: 'フォルダー…',
    images: '画像…',
    pasteImage: '画像を貼り付け',
    url: 'URL…',
    promptSnippets: 'プロンプトスニペット…',
    tipPre: 'ヒント: ',
    tipPost: ' と入力してファイルをインラインで参照。',
    snippetsTitle: 'プロンプトスニペット',
    snippetsDesc: 'スターターのプロンプトをコンポーザーに挿入します。',
    dropFiles: 'ファイルをドロップして添付',
    dropSession: 'ドロップしてこのチャットをリンク',
    snippets: {
      codeReview: {
        label: 'コードレビュー',
        description: '回帰、エッジケースの欠落、テストの欠如を確認します。',
        text: 'バグ、回帰、テストの欠如を確認してください。'
      },
      implementationPlan: {
        label: '実装計画',
        description: 'コードに手をつける前にアプローチを概説して、差分を集中させます。',
        text: 'コードを変更する前に簡潔な実装計画を立ててください。'
      },
      explainThis: {
        label: 'これを説明する',
        description: '選択したコードがどのように機能するかを説明し、主要なファイルにリンクします。',
        text: 'これがどのように機能するか説明し、主要なファイルを教えてください。'
      }
    },
    promptLab: {
      title: 'プロンプト ラボ',
      description: '検索、トピック別の閲覧、自分のプロンプトの保存ができます。',
      searchPlaceholder: 'プロンプトを探す',
      saved: '保存したプロンプト',
      savedEmpty: '保存したプロンプトはまだありません',
      topicsTitle: 'トピック',
      showLess: '表示を減らす',
      showMore: 'さらに表示',
      filterAll: 'すべて',
      filterCore: 'OpenAmer',
      filterOwn: '自分のもの',
      empty: '一致するプロンプトがありません',
      emptyHint: '別のトピックを選ぶか、検索をクリアしてください。',
      newPrompt: '新規プロンプト',
      newPromptTitle: 'タイトル',
      newPromptBody: 'プロンプト本文（[プレースホルダー]可）',
      savePrompt: 'プロンプトを保存',
      cancelPrompt: 'キャンセル',
      bookmark: 'プロンプトをブックマーク',
      unsavePrompt: 'ブックマークを解除',
      removePrompt: 'プロンプトを削除',
      suggestedByCore: 'OpenAmer のおすすめ',
      createdByYou: 'あなたが作成',
      insertHint: 'プロンプトを選択するとコンポーザーに挿入されます',
      topics: {
        analyze: '分析する',
        ask: '質問する',
        assist: '支援する',
        followUp: 'フォローアップ',
        code: 'コード',
        create: '作成する',
        edit: '編集する',
        learn: '学ぶ',
        optimize: '最適化する',
        personalize: 'パーソナライズする',
        prepare: '準備する',
        troubleshoot: 'トラブルシュートする'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose]についてAI支援分析と手動分析を比較し、強み・盲点・どの場合にどちらが勝つかを整理する。',
          title: 'AIと手動分析を比較する'
        },
        'compare-options': {
          body: '同じ基準で[project]における[Option A]と[Option B]の長所と短所を列挙し、理由付きで一方を推奨する。',
          title: '選択肢AとBを比較検討する'
        },
        'compare-history': {
          body: '[time range]における[projects or approaches]の成果を比較し、今も通用する教訓を抽出する。',
          title: '過去の実績を比較する'
        },
        'summarize-differences': {
          body: '[use case]における[tool 1]と[tool 2]の主な差分を、能力・コスト・手間・リスクの表でまとめる。',
          title: 'ツールの差分をまとめる'
        },
        'root-cause': {
          body: '[symptom]を分析し、根本原因と副作用を切り分ける。各仮説について、それを反証する確認項目を示す。',
          title: '原因と症状を切り分ける'
        },
        'measure-claim': {
          body: '私の主張は[claim]です。証明または反証できる具体的な測定方法を定義し、実行して数値を報告する。',
          title: '主張を測定に変える'
        },
        'clarify-scope': {
          body: '[task]を実装する前に、設計を最も大きく変える5つの質問をする。',
          title: '着手前に確認する'
        },
        'challenge-assumptions': {
          body: 'この計画が[area]について置いている前提をすべて列挙し、検証済みと推測を区別する。',
          title: '隠れた前提を洗い出す'
        },
        'whats-missing': {
          body: '[goal]を完了とするには何が不足しているか。エビデンス・テスト・ドキュメント・エラー処理の不足をそれぞれ挙げる。',
          title: 'まだ不足している点'
        },
        'decision-record': {
          body: '[decision]について短い意思決定記録を書く。背景、検討した選択肢、選択、影響、そして何をすれば覆るかを記す。',
          title: '意思決定記録を書く'
        },
        'second-opinion': {
          body: '[plan or code]の懐疑的なレビュー者として振る舞う。最初にどこが壊れると思うか、そしてそれを防ぐ最も安価なガードは何か。',
          title: '第二の意見を得る'
        },
        'plan-my-day': {
          body: 'このプロジェクトの未完了タスクを影響度で並べ、今日やるべき3つを理由付きで選ぶ。',
          title: '今日の方針を決める'
        },
        'summarize-thread': {
          body: 'この会話を要約する。決定事項、未解決の質問、次のステップ。150語以内に収める。',
          title: 'このスレッドを要約する'
        },
        'draft-reply': {
          body: '[message]への返信を私の文体で下書きする。短く、事実に基づき、飾らない。彼らからまだ必要なものを1つ挙げる。',
          title: '返信の下書き'
        },
        checklist: {
          body: '[goal]を順序付きのチェックリストにし、各項目に確認手順を付ける。エビデンスなしでは完了にできないようにする。',
          title: 'チェックリストにする'
        },
        'meeting-notes': {
          body: 'これらのメモを担当者と次のステップ付きのアクションアイテムに変換し、まだ決まっていないことを挙げる。',
          title: 'メモをアクションに変換する'
        },
        'resume-work': {
          body: 'このプロジェクトの現在の状態を読み、どこで止まったか、何が検証済みか、次のステップは何かを正確に伝える。',
          title: '中断箇所から再開する'
        },
        'find-open-todos': {
          body: 'このプロジェクトからTODO、FIXME、未完成のコードパスを探し、放っておいた場合のリスク順に並べ替える。',
          title: '未完了部分を探す'
        },
        'recap-session': {
          body: '[topic]に関する前回のセッションを総括する。ディスク上で変更された点、主張されただけのこと、まだ証明が必要なことを挙げる。',
          title: '前回のセッションを総括する'
        },
        'catch-up-changes': {
          body: '[date or commit]以降、このリポジトリで変更された点を示し、挙動変更とリファクタリング・整形を区別する。',
          title: '変更点を把握する'
        },
        'restore-context': {
          body: 'リポジトリとメモから[task]のコンテキストを復元する。何をするものか、どのようにテストされるか、通常どこで壊れるか。',
          title: 'コンテキストを復元する'
        },
        'code-review': {
          body: '現在の変更をレビューし、リグレッション、落としわれたエッジケース、不足しているテストを確認する。重大度ごとにファイル名と行番号付きで報告する。',
          title: 'コードレビュー'
        },
        'implementation-plan': {
          body: 'コードに触れる前に短い実装計画を書く。対象ファイル、変更順序、リスク、各ステップの確認方法を記す。',
          title: '実装計画'
        },
        'explain-this': {
          body: 'これがどう動作するかを説明し、重要なファイルを指し示す。エントリポイント、データフロー、分かりにくい部分。',
          title: 'このコードを説明する'
        },
        'write-tests': {
          body: 'この変更に不足しているテストを書く。修正前に失敗するテストも1つ含める。実行して出力を示す。',
          title: '不足しているテストを書く'
        },
        'find-bug': {
          body: '[symptom] が起きる理由を特定する。仮説を1つずつ立て、計測で証明または棄却し、その後でのみコードを変更する。',
          title: 'バグを特定する'
        },
        'tighten-diff': {
          body: 'この変更を問題を解決する最小の差分に縮める。除外する内容と理由を列挙する。',
          title: '差分を小さく保つ'
        },
        'scaffold-feature': {
          body: '[feature] をエンドツーエンドでスキャフォールドする: データモデル、エントリポイント、テスト、ドキュメント。作成する全ファイルを列挙する。',
          title: '機能をスキャフォールドする'
        },
        'write-readme': {
          body: 'このプロジェクトの README を書く: 何をするか、実行方法、動作確認方法、既知の制限。',
          title: 'README を書く'
        },
        'api-endpoint': {
          body: '[resource] のエンドポイントを追加する: ルート、検証、エラーケース、各ケースのテスト。既存のパターンに従う。',
          title: 'エンドポイントを追加'
        },
        'ui-component': {
          body: '[component] を既存のプリミティブで構築する。読み込み中、空、エラー、完了の状態に加え、キーボード操作にも対応する。',
          title: 'UI コンポーネントを構築'
        },
        'sample-data': {
          body: '[entity] の現実的なサンプルデータを生成する。UI が耐えるべきエッジケースを明らかにする 20 行を含める。',
          title: 'サンプルデータを生成'
        },
        'rename-across': {
          body: '[old name] を [new name] に、テスト、ドキュメント、設定を含む使用箇所すべてで名前変更する。編集前に一覧を表示する。',
          title: 'コードベース全体でリネーム'
        },
        'extract-function': {
          body: '[block] をテスト付きの名前付き関数に抽出する。動作は同一に保ち、その名前が適切な理由を説明する。',
          title: '関数を抽出'
        },
        'migrate-api': {
          body: '[call site] を [new API] に移行する。すべての動作の違いを列挙し、それぞれをテストでカバーする。',
          title: '新しい API に移行'
        },
        'update-deps': {
          body: '[dependency] を互換性のある最新バージョンに更新し、チェックを実行し、壊れた箇所を修正した差分とともに報告する。',
          title: '依存関係を更新'
        },
        'format-pass': {
          body: '[パス]でフォーマッタを別コミットとして実行し、次の実際の変更を読みやすくする。差分が書式設定のみであることを証明する。',
          title: 'フォーマッタのみの適用'
        },
        'tour-codebase': {
          body: 'このコードベースの読解ツアーをしてほしい。全体を最もよく説明する5つのファイルを、適切な順に、それぞれ1文で示して。',
          title: 'コードベースを案内'
        },
        'teach-concept': {
          body: '[概念]を教えて。[関連する事柄]について既に知っていることから始め、実例を1つと落とし穴を1つ示して。',
          title: '概念を教えて'
        },
        'trace-dataflow': {
          body: '[値]がシステムに入るところから保存され描画されるところまで追跡して。各段階をファイルと関数の名前で示して。',
          title: 'データフローを追跡'
        },
        'quiz-me': {
          body: '[トピック]について5問のクイズを出して。難易度は徐々に上げ、間違えた問題は解説して。',
          title: 'クイズを出して'
        },
        'reading-list': {
          body: '[トピック]の短い読書リストを出して。一次資料を先に、それぞれが答えることと答えないことを示して。',
          title: '読書リストを厳選'
        },
        'profile-hotpath': {
          body: '[パスまたは関数]をプロファイルし、上位3つのコストを数値付きで特定してください。測定を再実行するまで何も変更しないでください。',
          title: 'ホットパスをプロファイル'
        },
        'reduce-tokens': {
          body: '[プロンプトまたはリクエスト]のトークンコストを半分にしつつ、回答を変える部分は失わないでください。変更前と変更後を示してください。',
          title: 'トークンコストを削減'
        },
        'cache-plan': {
          body: '[呼び出し]のキャッシュを設計してください。キー、無効化、古さのリスク、古い読み取りが起きないことを証明するテストを含めてください。',
          title: 'キャッシュを追加'
        },
        'query-tuning': {
          body: '[クエリ]を高速化し、実行計画の変更前後を示してください。計画が変わらない場合は、そう伝えて停止してください。',
          title: 'クエリを調整'
        },
        'bundle-size': {
          body: '[バンドル]が[サイズ]増えた原因を説明し、動作を変えずにそれを取り除いてください。サイズ差を証明してください。',
          title: 'バンドルを縮小'
        },
        'set-tone': {
          body: '今後は[口調、例：率直で簡潔]で回答してください。コードとコミットは英語のままにしてください。',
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
          body: 'Build the smallest reproduction of [bug] and show it failing. No fix before the repro is reliable.',
          title: 'Build a reproduction'
        },
        'read-stacktrace': {
          body: 'Read this stack trace, name the first frame that belongs to us, and say what state the code was in at that point.',
          title: 'Read the stack trace'
        },
        'flaky-test': {
          body: 'Find out why [test] is flaky: is it timing, shared state or the environment? Report the evidence, then fix the cause.',
          title: 'Tame a flaky test'
        },
        'env-diff': {
          body: 'Compare the environment where [thing] works with the one where it fails: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        }
      }
    }
  },
  statusStack: {
    agents: 'エージェント',
    background: count => `バックグラウンド ${count} 件`,
    subagents: count => `${count} ${count === 1 ? 'サブエージェント' : 'サブエージェント'}`,
    todos: (done, total) => `タスク ${done}/${total}`,
    running: '実行中',
    stop: '停止',
    dismiss: '閉じる',
    exit: code => `終了コード ${code}`,
    coding: {
      title: 'ワークツリー',
      noBranch: 'ブランチなし',
      detached: 'デタッチ',
      clean: 'クリーン',
      changed: count => `${count} 件変更`,
      ahead: count => `${count} 先行`,
      behind: count => `${count} 遅延`,
      review: 'レビュー',
      close: '閉じる',
      openChanges: '変更を開く',
      openFile: 'ファイルを開く',
      stage: 'ステージ',
      unstage: 'ステージ解除',
      stageAll: 'すべてステージ',
      viewAsTree: 'ツリー表示',
      viewAsList: 'リスト表示',
      revert: '取り消し',
      revertAll: 'すべて取り消し',
      revertConfirm: 'このファイルの変更を破棄してコミット済みの状態に戻しますか？この操作は元に戻せません。',
      revertAllConfirm: 'すべての変更を破棄してコミット済みの状態に戻しますか？この操作は元に戻せません。',
      staged: 'ステージ済み',
      noChanges: '変更なし',
      notRepo: 'Git リポジトリではありません',
      noDiff: '表示する差分がありません',
      scopeUncommitted: '未コミット',
      scopeBranch: 'ブランチ',
      scopeLastTurn: '前のターン',
      commit: 'コミット',
      commitAndPush: 'コミットしてプッシュ',
      commitPlaceholder: 'メッセージ（⌘↵ でコミット）',
      generateCommitMessage: 'コミットメッセージを生成',
      stopGenerating: '生成を停止',
      createPr: 'PR を作成',
      openPr: 'PR を開く',
      ghMissing: 'PR を開くには GitHub CLI (gh) をインストールしてサインインしてください',
      agentShip: 'OpenAmer にコミットと PR を任せる',
      agentShipPrompt:
        '現在の変更を確認し、分かりやすい Conventional Commits 形式でコミットし、ブランチをプッシュして、プルリクエストを作成してください。',
      newBranch: '新しいブランチ',
      branchOffFrom: base => `${base} から新しいブランチ`,
      switchTo: branch => `${branch} に切り替え`,
      switchFailed: branch => `${branch} に切り替えできませんでした`,
      worktrees: 'ワークツリー'
    }
  },
  updates: {
    stages: {
      idle: '準備中…',
      prepare: '準備中…',
      fetch: 'ダウンロード中…',
      pull: 'もうすぐ完了…',
      pydeps: '仕上げ中…',
      update: 'OpenAmer を更新中…',
      rebuild: 'デスクトップアプリを再ビルド中…',
      restart: 'OpenAmer を再起動中…',
      done: '更新が完了しました',
      manual: 'ターミナルから更新',
      guiSkew: 'デスクトップアプリを更新してください',
      error: '更新が一時停止中'
    },
    checking: '更新を確認中…',
    checkFailedTitle: '更新を確認できませんでした',
    tryAgain: '再試行',
    notAvailableTitle: '更新は利用できません',
    unsupportedMessage: 'このバージョンの OpenAmer はアプリ内から自分を更新できません。',
    connectionRetry: '接続を確認してもう一度試してください。',
    latestBody: '最新バージョンを実行しています。',
    latestBodyBackend: 'バックエンドは最新バージョンを実行しています。',
    allSetTitle: '準備完了',
    availableTitle: '新しい更新が利用可能',
    availableBody: '新しいバージョンの OpenAmer をインストールする準備ができています。',
    availableTitleBackend: 'バックエンドの更新があります',
    availableBodyBackend: '接続中の OpenAmer バックエンドの新しいバージョンをインストールできます。',
    availableBodyNoChangelog:
      '新しいバージョンを利用できます。このインストール形式ではリリースノートは表示できません。',
    updateNow: '今すぐ更新',
    maybeLater: '後で',
    moreChanges: count => `+ ${count} 件の追加変更 ${count === 1 ? '変更' : '変更'} を含みます。`,
    manualTitle: 'ターミナルから更新',
    manualBody:
      'OpenAmer をコマンドラインからインストールしたため、更新もそこで実行されます。これをターミナルに貼り付けてください:',
    manualPickedUp: 'OpenAmer は次回起動時に新しいバージョンを読み込みます。',
    guiSkewTitle: 'デスクトップアプリを更新してください',
    guiSkewBody:
      'バックエンドは更新されましたが、このデスクトップアプリのパッケージは変更されていません。一致させるために OpenAmer デスクトップアプリ（AppImage / .deb / .rpm）を更新または再インストールしてください。',
    copy: 'コピー',
    copied: 'コピーしました',
    done: '完了',
    applyingBody:
      'OpenAmer アップデーターが独自のウィンドウで引き継ぎ、完了後に自動的に OpenAmer を再度開きます。更新中はご自分で OpenAmer を開き直さないでください。',
    applyingBodyBackend:
      'リモートバックエンドが更新を適用して再起動します。復帰すると OpenAmer が自動的に再接続します。',
    applyingClose: 'このウィンドウは更新中に閉じ、その後 OpenAmer が自動的に再度開きます。',
    errorTitle: '更新が完了しませんでした',
    errorBody: 'ご安心ください。何も失われていません。今すぐ再試行できます。',
    notNow: '今は後で',
    applyStatus: {
      preparing: 'バックエンドを更新しています…',
      pulling: 'バックエンドを更新中…',
      restarting: 'バックエンドが更新を読み込むため再起動しています…',
      notAvailable: 'このバックエンドでは更新を利用できません。',
      failed: 'バックエンドの更新に失敗しました。',
      noReturn:
        'バックエンドがオンラインに戻りませんでした。更新が完了していない可能性があります。バックエンドホストを確認してください。'
    },
    appErrors: {
      updateLocked:
        '更新が中止されました: 別の OpenAmer ウィンドウまたは openamer を実行中のターミナルがこのインストールを保持しています。閉じて再試行してください。',
      updateFailed: '更新が完了しませんでした。心配はいりません — 何も失われていません。今すぐ再試行できます。'
    }
  },
  install: {
    stageStates: {
      pending: '待機中',
      running: 'インストール中',
      succeeded: '完了',
      skipped: 'スキップ',
      failed: '失敗'
    },
    oneTimeTitle: 'OpenAmer には一度限りのインストールが必要です',
    unsupportedDesc: platform =>
      `${platform} では自動の初回インストールはまだ利用できません。ターミナルを開いて以下のコマンドを実行し、このアプリを再起動してください。以降の起動ではこの手順はスキップされます。`,
    installCommand: 'インストールコマンド',
    copyCommand: 'コマンドをコピー',
    viewDocs: 'インストールドキュメントを見る',
    installTo: 'インストール先',
    retryAfterRun: '実行しました — 再試行',
    setupChoiceTitle: 'OpenAmer Desktop をセットアップ',
    setupChoiceDesc:
      'すでに実行している OpenAmer ゲートウェイに接続するか、このコンピューターに OpenAmer をローカルインストールします。',
    connectExistingTitle: '既存の OpenAmer に接続',
    connectExistingShort: '既存環境に接続',
    connectExistingDesc:
      'セッショントークンまたはブラウザーサインインでリモートバックエンドを使用します。ローカルインストールは開始されません。',
    installLocalTitle: 'OpenAmer をローカルにインストール',
    installLocalDesc:
      'OpenAmer をダウンロードし、Python 環境を作成して、このコンピューターでバックエンドを実行します。',
    localStartUnavailable:
      'ローカルインストールを開始できません。OpenAmer Desktop を再起動して、もう一度お試しください。',
    remoteSetupTitle: '既存の OpenAmer に接続',
    remoteSetupDesc:
      'ゲートウェイ URL を入力してください。OpenAmer Desktop がトークンとブラウザーサインインのどちらが必要かを検出します。',
    remoteUrlTitle: 'ゲートウェイ URL',
    remoteUrlDesc: 'OpenAmer ゲートウェイのベース URL を使用します。リモートの場合は https:// を含めてください。',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ゲートウェイ認証方式を検出中...',
    probeError: 'その OpenAmer ゲートウェイに到達できませんでした。',
    identityProvider: 'ID プロバイダー',
    authTitle: '認証',
    authNeedsOauth: provider => `このゲートウェイをテストする前に ${provider} でサインインしてください。`,
    authSignedIn: 'ブラウザーサインインが完了しました。',
    connected: '接続済み',
    signIn: 'サインイン',
    signInWith: provider => `${provider} でサインイン`,
    enterUrlFirst: '先にゲートウェイ URL を入力してください。',
    signInIncomplete: '認証が完了する前にサインインウィンドウが閉じられました。',
    tokenTitle: 'セッショントークン',
    tokenDesc: 'リモートゲートウェイの .env ファイルからセッショントークンを貼り付けます。',
    pasteSessionToken: 'セッショントークンを貼り付け',
    incompleteSignInTest: 'OAuth で保護されたこのゲートウェイをテストする前にサインインしてください。',
    incompleteTokenTest: 'このゲートウェイをテストする前にセッショントークンを入力してください。',
    testConnection: '接続をテスト',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} に接続しました。`,
    applyRemote: '適用して再接続',
    backToSetup: '戻る',
    failedTitle: 'インストールに失敗しました',
    settingUpTitle: 'OpenAmer Agent を設定中',
    finishingTitle: '仕上げ中',
    failedDesc:
      'インストール手順のいずれかが失敗しました。Windows では、別の OpenAmer CLI またはデスクトップインスタンスが実行中の場合に発生することがあります。実行中の OpenAmer インスタンスをすべて停止してから再試行してください。詳細は以下またはデスクトップログで確認できます。',
    activeDesc:
      'これは一回限りのセットアップです。OpenAmer インストーラーが依存関係をダウンロードしてマシンを設定しています。以降の起動ではこの手順はスキップされます。',
    progress: (completed, total) => `${completed} / ${total} ステップ完了`,
    currentStage: stage => ` — 現在: ${stage}`,
    fetchingManifest: 'インストーラーマニフェストを取得中...',
    error: 'エラー',
    hideOutput: 'インストーラーの出力を非表示',
    showOutput: 'インストーラーの出力を表示',
    lines: count => `${count} 行 ${count === 1 ? '行' : '行'}`,
    noOutput: 'まだ出力がありません。',
    cancelling: 'キャンセル中...',
    cancelInstall: 'インストールをキャンセル',
    transcriptSaved: 'フルトランスクリプトを保存しました:',
    copiedOutput: 'コピーしました！',
    copyOutput: '出力をコピー',
    reloadRetry: '再読み込みして再試行'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent のセットアップをしましょう',
    headerDesc: 'チャットを始めるにはモデルプロバイダーを接続してください。ほとんどのオプションはワンクリックです。',
    preparingInstall: 'OpenAmer はインストールを完了中です。初回実行では通常 1 分以内に完了します。',
    starting: 'OpenAmer を起動中…',
    lookingUpProviders: 'プロバイダーを検索中...',
    collapse: '折りたたむ',
    otherProviders: 'その他のプロバイダー',
    haveApiKey: 'API キーをお持ちです',
    chooseLater: '後でプロバイダーを選択します',
    recommended: '推奨',
    connected: '接続済み',
    featuredPitch: '1 つのサブスクリプションで 300 以上の最先端モデル — OpenAmer を実行するための推奨方法',
    fireworksPitch: '直接モデル API — Fireworks がホストする最先端モデル',
    openRouterPitch: '1 つのキーで数百のモデル — 堅実なデフォルト',
    apiKeyOptions: {
      fireworks: {
        short: 'モデル API に直接接続',
        description: 'Fireworks AI がホストするモデルに直接アクセスします。'
      },
      openrouter: {
        short: '1 つのキーで多くのモデル',
        description: '1 つのキーで数百のモデルをホスト。新規インストールのデフォルトとして最適。'
      },
      openai: {
        short: 'GPT クラスのモデル',
        description: 'OpenAI モデルへの直接アクセス。'
      },
      gemini: {
        short: 'Gemini モデル',
        description: 'Google Gemini モデルへの直接アクセス。'
      },
      xai: {
        short: 'Grok モデル',
        description: 'xAI Grok モデルへの直接アクセス。'
      },
      local: {
        short: 'セルフホスト',
        description:
          'ローカルまたはセルフホストの OpenAI 互換エンドポイント（vLLM、llama.cpp、Ollama など）に OpenAmer を接続。'
      }
    },
    backToSignIn: 'サインインに戻る',
    getKey: 'キーを取得',
    replaceCurrent: '現在の値を置き換え',
    pasteApiKey: 'API キーを貼り付け',
    localApiKeyPlaceholder: 'APIキー（任意 — エンドポイントで必要な場合のみ）',
    couldNotSave: '認証情報を保存できませんでした。',
    connecting: '接続中',
    update: '更新',
    flowSubtitles: {
      pkce: 'ブラウザーを開いてサインインし、ここに戻ります',
      device_code: 'ブラウザーで確認ページを開きます — OpenAmer が自動接続します',
      external: 'ターミナルで一度サインインして、チャットに戻ります'
    },
    startingSignIn: provider => `${provider} のサインインを開始中...`,
    verifyingCode: provider => `${provider} でコードを確認中...`,
    connectedProvider: provider => `${provider} が接続されました`,
    connectedPicking: provider => `${provider} が接続されました。デフォルトモデルを選択中...`,
    signInFailed: 'サインインに失敗しました。再試行してください。',
    pickDifferentProvider: '別のプロバイダーを選択',
    signInWith: provider => `${provider} でサインイン`,
    openedBrowser: provider => `${provider} をブラウザーで開きました。`,
    authorizeThere: 'そこで OpenAmer を承認してください。',
    copyAuthCode: '認証コードをコピーして以下に貼り付けてください。',
    pasteAuthCode: '認証コードを貼り付け',
    reopenAuthPage: '認証ページを再度開く',
    autoBrowser: provider =>
      `${provider} をブラウザーで開きました。OpenAmer をそこで承認すれば自動接続されます。コピーや貼り付けは不要です。`,
    reopenSignInPage: 'サインインページを再度開く',
    waitingAuthorize: '承認を待っています...',
    externalPending: provider =>
      `${provider} は独自の CLI からサインインします。ターミナルでこのコマンドを実行してから、戻って「サインインしました」を選択してください:`,
    signedIn: 'サインインしました',
    deviceCodeOpened: provider => `${provider} をブラウザーで開きました。そこにこのコードを入力してください:`,
    reopenVerification: '確認ページを再度開く',
    copy: 'コピー',
    defaultModel: 'デフォルトモデル',
    freeTier: '無料プラン',
    pro: 'プロ',
    free: '無料',
    price: (input, output) => `${input} 入力 / ${output} 出力 per Mtok`,
    change: '変更',
    startChatting: '始める',
    docs: provider => `${provider} ドキュメント`
  },
  modelPicker: {
    title: 'モデルを切り替え',
    current: '現在:',
    unknown: '(不明)',
    search: 'プロバイダーとモデルをフィルター...',
    noModels: 'モデルが見つかりません。',
    addProvider: 'プロバイダーを追加',
    loadFailed: 'モデルを読み込めませんでした',
    noAuthenticatedProviders: '認証済みプロバイダーがありません。',
    pro: 'プロ',
    proNeedsSubscription: 'Pro モデルには有料の OpenAmer サブスクリプションが必要です。',
    free: '無料',
    freeTier: '無料プラン',
    priceTitle: '100 万トークンあたりの入力/出力価格',
    wasPrice: '以前'
  },
  modelVisibility: {
    title: 'モデル',
    search: 'モデルを検索',
    noAuthenticatedProviders: '認証済みプロバイダーがありません。',
    addProvider: 'プロバイダーを追加…'
  },
  shell: {
    windowControls: 'ウィンドウコントロール',
    paneControls: 'ペインコントロール',
    appControls: 'アプリコントロール',
    modelMenu: {
      search: 'モデルを検索',
      noModels: 'モデルが見つかりません',
      editModels: 'モデルを編集…',
      refreshModels: 'モデルを更新',
      fast: '高速'
    },
    modelOptions: {
      noOptions: 'このモデルにはオプションがありません',
      options: 'オプション',
      thinking: '思考',
      fast: '高速',
      effort: '努力度',
      minimal: '最小',
      low: '低',
      medium: '中',
      high: '高',
      xhigh: '特高',
      max: '最大',
      ultra: 'ウルトラ',
      updateFailed: 'モデルオプションの更新に失敗しました',
      fastFailed: '高速モードの更新に失敗しました'
    },
    gatewayMenu: {
      gateway: 'ゲートウェイ',
      connected: '接続済み',
      connecting: '接続中',
      offline: 'オフライン',
      inferenceReady: '推論準備完了',
      inferenceNotReady: '推論準備未完了',
      checkingInference: '推論を確認中',
      disconnected: '切断済み',
      openSystem: 'システムパネルを開く',
      connection: label => `接続: ${label}`,
      recentActivity: '最近のアクティビティ',
      viewAllLogs: 'すべてのログを見る →',
      messagingPlatforms: 'メッセージングプラットフォーム'
    },
    approvalMode: {
      title: '承認モード',
      ariaLabel: mode => `承認モード: ${mode}`,
      manual: '手動',
      manualDescription: '承認が必要な操作の前に確認します',
      smart: 'スマート',
      smartDescription: '必要な場合にのみ確認します',
      off: 'オフ',
      offDescription: '承認プロンプトなしで実行します'
    },
    statusbar: {
      unknown: '不明',
      restart: '再起動',
      update: '更新',
      updateInProgress: '更新中',
      commitsBehind: (count, branch) =>
        `${count} 件のコミット ${count === 1 ? 'コミット' : 'コミット'} が ${branch} コミット分遅れています`,
      desktopVersion: version => `OpenAmer デスクトップ v${version}`,
      backendVersion: version => `バックエンド v${version}`,
      clientLabel: version => `クライアント v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `リモート: ${host}`,
      connectionCloud: host => `クラウド: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud ${host} に接続中 · クリックして管理`,
      connectionSshTooltip: host => `SSH 経由で ${host} に接続中 · クリックして管理`,
      connectionRemoteTooltip: host => `リモートバックエンド ${host} に接続中 · クリックして管理`,
      backendLabel: version => `バックエンド v${version}`,
      commit: sha => `コミット ${sha}`,
      branch: branch => `ブランチ ${branch}`,
      closeCommandCenter: 'コマンドセンターを閉じる',
      openCommandCenter: 'コマンドセンターを開く',
      showTerminal: 'ターミナルを表示',
      hideTerminal: 'ターミナルを非表示',
      gateway: 'ゲートウェイ',
      gatewayReady: '準備完了',
      gatewayNeedsSetup: '設定が必要',
      gatewayChecking: '確認中',
      gatewayConnecting: '接続中',
      gatewayOffline: 'オフライン',
      gatewayRestarting: '再起動中…',
      gatewayTitle: 'OpenAmer 推論ゲートウェイのステータス',
      agents: 'エージェント',
      closeAgents: 'エージェントを閉じる',
      openAgents: 'エージェントを開く',
      subagents: count => `${count} ${count === 1 ? 'サブエージェント' : 'サブエージェント'}`,
      failed: count => `${count} 失敗`,
      running: count => `${count} 実行中`,
      cron: '定期実行',
      openCron: 'Cron ジョブを開く',
      webhooks: 'ウェブフック',
      openWebhooks: 'ウェブフックを開く',
      starmap: 'メモリグラフ',
      openStarmap: 'メモリグラフを開く',
      turnRunning: '実行中',
      currentTurnElapsed: '現在のターン経過時間',
      contextUsage: 'コンテキスト使用状況',
      contextUsagePanel: {
        categories: {
          conversation: '会話',
          mcp: 'MCP',
          memory: 'メモリ',
          rules: 'ルール',
          skills: 'スキル',
          subagent_definitions: 'サブエージェント定義',
          system_prompt: 'システムプロンプト',
          tool_definitions: 'ツール定義'
        },
        empty: 'コンテキストデータはまだありません',
        loading: '内訳を読み込み中…',
        percentFull: percent => `${percent}% 使用中`,
        title: 'コンテキスト使用状況',
        tokenSummary: (used, max) => `${used} / ${max} トークン`
      },
      openContextUsage: 'コンテキスト使用状況の内訳を開く',
      session: 'セッション',
      runtimeSessionElapsed: 'ランタイムセッション経過時間',
      yoloOn: 'YOLO オン — 危険なコマンドを自動承認中。クリックでオフ。Shift+click でグローバルに切り替え。',
      yoloOff: 'YOLO オフ — クリックで危険なコマンドを自動承認。Shift+click でグローバルに切り替え。',
      modelNone: 'なし',
      noModel: 'モデルなし',
      switchModel: 'モデルを切り替え',
      openModelPicker: 'モデルピッカーを開く',
      modelPinned: '手動で固定中 — 新しいチャットは設定のデフォルトではなくこのモデルを使用します',
      modelTitle: (provider, model) => `モデル · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: '右サイドバー',
    panelsAria: '右サイドバーパネル',
    files: 'ファイルシステム',
    terminal: 'ターミナル',
    noFolderSelected: 'フォルダーが選択されていません',
    changeCwdTitle: '作業ディレクトリを変更',
    remotePickerTitle: 'リモートフォルダーを選択',
    remotePickerDescription: '接続中のバックエンド上のフォルダーを参照します。',
    remotePickerSelect: 'フォルダーを選択',
    folderTip: cwd => `${cwd} — クリックしてフォルダーを変更`,
    openFolder: 'フォルダーを開く',
    refreshTree: 'ツリーを更新',
    collapseAll: 'すべてのフォルダーを折りたたむ',
    previewUnavailable: 'プレビューは利用できません',
    couldNotPreview: path => `${path} をプレビューできませんでした`,
    noProjectTitle: 'プロジェクトなし',
    noProjectBody: 'プロジェクトを開くと、ファイルの閲覧と変更の確認ができます。',
    noProjectOpen: 'プロジェクト未選択',
    noDiffs: '差分なし',
    unreadableTitle: '読み取り不可',
    unreadableBody: error => `このフォルダーを読み取れませんでした (${error})。`,
    emptyTitle: '空',
    emptyBody: 'このフォルダーは空です。',
    treeErrorTitle: 'ツリーエラー',
    treeErrorBody: 'ファイルツリーがこのフォルダーのレンダリング中にエラーが発生しました。',
    tryAgain: '再試行',
    loadingTree: 'ファイルツリーを読み込み中',
    loadingFiles: 'ファイルを読み込み中',
    terminalHide: 'ターミナルを非表示',
    terminalsAria: 'ターミナル',
    terminalNew: '新しいターミナル',
    terminalCloseOthers: '他を閉じる',
    terminalCloseAll: 'すべて閉じる',
    addToChat: 'チャットに追加'
  },
  preview: {
    tab: 'プレビュー',
    closeTab: label => `${label} を閉じる`,
    closeOthers: '他を閉じる',
    closeToRight: '右側を閉じる',
    closeAll: 'すべて閉じる',
    closePane: 'プレビューペインを閉じる',
    loading: 'プレビューを読み込み中',
    unavailable: 'プレビューは利用できません',
    opening: '開いています...',
    hide: '非表示',
    openPreview: 'プレビューを開く',
    openInBrowser: 'ブラウザで開く',
    linkHint: '⌘/Ctrl+クリックでプレビューペイン',
    sourceLineTitle: 'クリックして選択 · Shift クリックで拡張 · コンポーザーにドラッグ',
    source: 'ソース',
    renderedPreview: 'プレビュー',
    diff: '差分',
    unknownSize: 'サイズ不明',
    binaryTitle: 'これはバイナリファイルのようです',
    binaryBody: label => `${label} をプレビューすると読み取り不能なテキストが表示される場合があります。`,
    largeTitle: 'このファイルは大きいです',
    largeBody: (label, size) => `${label} は ${size} です。OpenAmer は最初の 512 KB のみを表示します。`,
    previewAnyway: 'とにかくプレビュー',
    truncated: '最初の 512 KB を表示しています。',
    noInlineTitle: 'インラインプレビューなし',
    noInlineBody: mimeType => `${mimeType || 'This file type'} は引き続きコンテキストとして添付できます。`,
    edit: '編集',
    editing: '編集中',
    unsavedChanges: '未保存の変更',
    saveFailed: message => `保存できませんでした：${message}`,
    diskChangedTitle: 'ファイルがディスク上で変更されました',
    diskChangedBody:
      'このファイルは開いてから変更されています。あなたの版で上書きするか、編集を破棄して再読み込みしますか？',
    overwrite: '上書き',
    discardReload: '破棄して再読み込み',
    console: {
      deselect: 'エントリーの選択を解除',
      select: 'エントリーを選択',
      copyFailed: 'コンソール出力をコピーできませんでした',
      copyEntry: 'このエントリーをコピー',
      sendEntry: 'このエントリーをチャットに送信',
      messages: count => `${count} 件のコンソールメッセージ`,
      resize: 'プレビューコンソールのサイズ変更',
      title: 'プレビューコンソール',
      selected: count => `${count} 件選択`,
      sendToChat: 'チャットに送信',
      copySelected: '選択をクリップボードにコピー',
      copyAll: 'すべてをクリップボードにコピー',
      copy: 'コピー',
      clear: 'クリア',
      empty: 'コンソールメッセージはまだありません。',
      promptHeader: 'プレビューコンソール:',
      sentTitle: 'チャットに送信しました',
      sentMessage: count => `${count} 件のログエントリ ${count === 1 ? 'y' : 'ies'} をコンポーザーに追加しました`
    },
    web: {
      appFailedToBoot: 'プレビューアプリの起動に失敗しました',
      serverNotFound: 'サーバーが見つかりません',
      failedToLoad: 'プレビューの読み込みに失敗しました',
      tryAgain: '再試行',
      restarting: 'OpenAmer を再起動中...',
      askRestart: 'OpenAmer にサーバーの再起動を依頼',
      lookingRestart: taskId => `OpenAmer は再起動するプレビューサーバーを検索中です (${taskId})`,
      restartingTitle: 'プレビューサーバーを再起動中',
      restartingMessage: 'OpenAmer はバックグラウンドで作業中です。進捗はプレビューコンソールで確認してください。',
      startRestartFailed: message => `サーバー再起動を開始できませんでした: ${message}`,
      restartFailed: 'サーバーの再起動に失敗しました',
      hideConsole: 'プレビューコンソールを非表示',
      showConsole: 'プレビューコンソールを表示',
      hideDevTools: 'プレビュー DevTools を非表示',
      openDevTools: 'プレビュー DevTools を開く',
      finishedRestarting: message =>
        `OpenAmer がプレビューサーバーの再起動を完了しました${message ? `: ${message}` : ''}`,
      failedRestarting: message => `サーバーの再起動に失敗しました: ${message}`,
      unknownError: '不明なエラー',
      restartedTitle: 'プレビューサーバーが再起動しました',
      reloadingNow: 'プレビューを再読み込み中です。',
      restartFailedTitle: 'プレビューの再起動に失敗しました',
      restartFailedMessage: 'OpenAmer がサーバーを再起動できませんでした。',
      stillWorking:
        'OpenAmer はまだ作業中ですが、再起動の結果がまだ届いていません。サーバーコマンドがフォアグラウンドで実行されている可能性があります。',
      workspaceReloading: 'ワークスペースが変更され、プレビューを再読み込み中',
      fileChanged: url => `ファイルが変更され、プレビューを再読み込み中: ${url}`,
      filesChanged: (count, url) => `${count} 件のファイルが変更され、プレビューを再読み込み中: ${url}`,
      watchFailed: message => `プレビューファイルを監視できませんでした: ${message}`,
      moduleMimeDescription:
        'モジュールスクリプトが間違った MIME タイプで提供されています。通常、静的ファイルサーバーがプロジェクトの開発サーバーの代わりに Vite/React アプリを提供していることを意味します。',
      loadFailedConsole: (code, message) => `読み込みに失敗しました${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'プレビューページに到達できませんでした。',
      openTarget: url => `${url} を開く`,
      fallbackTitle: 'プレビュー'
    }
  },
  zones: {
    showHeader: 'ヘッダーを表示',
    hideHeader: 'ヘッダーを隠す',
    minimize: '最小化',
    restore: '復元',
    closeRunningTitle: '実行中のタブを閉じますか？',
    closeRunningBody:
      'このチャットはまだ実行中です（または入力待ちです）。タブを閉じると非表示になります — セッションの進行状況は保持され、サイドバーから再度開けます。',
    closeRunningConfirm: 'タブを閉じる',
    closeOthers: '他を閉じる',
    closeToRight: '右側を閉じる',
    closeAll: 'すべて閉じる',
    newSessionTab: '新しいセッションタブ',
    split: dir => `${dir}に分割`,
    move: dir => `${dir}へ移動`,
    dirUp: '上',
    dirDown: '下',
    dirLeft: '左',
    dirRight: '右',
    pluginDisabled: pluginId => `プラグイン「${pluginId}」を無効化しました`,
    pluginDisabledBody: '設定 → プラグイン で再有効化するとペインが戻ります。',
    missingPane: paneId => `ペインが見つかりません: ${paneId}`,
    editTitle: 'レイアウト',
    editHint: 'レイアウトを選ぶか、ペインをゾーン間へドラッグ。ゾーンを右クリックで分割。',
    reset: 'リセット',
    templates: 'テンプレート',
    custom: 'カスタム',
    newGridLayout: '新しいグリッドレイアウト',
    saveCurrentAs: '現在の配置をテンプレートとして保存',
    nameLayoutPlaceholder: 'レイアウト名を入力…',
    deletePreset: name => `${name} を削除`,
    zoneEditorTitle: 'ゾーンエディター',
    editorHintPre: 'クリックで分割 · ',
    editorHintPost: ' で線の向きを反転 · ゾーンをまたいでドラッグで結合 · 共有辺をドラッグでリサイズ',
    templateColumns: '列',
    templateRows: '行',
    templateGrid: 'グリッド',
    templatePriority: '優先',
    zoneTag: index => `ゾーン ${index}`,
    mergeZones: count => `${count} 個のゾーンを結合`,
    customZoneName: count => `カスタム ${count} ゾーン`,
    layoutNamePlaceholder: fallback => `レイアウト名（${fallback}）`,
    saveApply: '保存して適用',
    notExpressible: 'この配置は互いに噛み合っています（風車型）— 入れ子の分割では表現できません',
    zoneCount: count => `${count} ゾーン`
  },
  assistant: {
    thread: {
      loadingSession: 'セッションを読み込み中',
      showEarlier: '以前のメッセージを表示',
      loadingResponse: 'OpenAmer が応答を読み込み中',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'バックグラウンドタスクが完了すると再開します'
          : `バックグラウンドタスクが ${count} 件完了すると再開します`,
      thinking: '考え中',
      today: time => `今日 ${time}`,
      yesterday: time => `昨日 ${time}`,
      copy: 'コピー',
      refresh: '更新',
      moreActions: 'その他のアクション',
      branchNewChat: '新しいチャットでブランチ',
      dismissError: 'エラーを閉じる',
      readAloudFailed: '読み上げに失敗しました',
      preparingAudio: '音声を準備中...',
      stopReading: '読み上げを停止',
      readAloud: '読み上げ',
      editMessage: 'メッセージを編集',
      expandMessage: 'メッセージを展開',
      scrollToBottom: '最下部へスクロール',
      stop: '停止',
      restorePrevious: '前のチェックポイントに戻す',
      restoreCheckpoint: 'チェックポイントを復元',
      restoreFromHere: 'チェックポイントを復元 — このプロンプトから再実行',
      restoreTitle: 'このチェックポイントに復元しますか？',
      restoreBody: 'このプロンプト以降のメッセージは会話から削除され、ここからプロンプトが再実行されます。',
      restoreConfirm: '復元して再実行',
      restoreNext: '次のチェックポイントに戻す',
      goForward: '進む',
      sendEdited: '編集済みメッセージを送信',
      attachingFile: '添付中…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ゲートウェイが接続されていません',
      sendFailed: '承認応答を送信できませんでした',
      run: '実行',
      command: 'コマンド',
      moreOptions: 'その他の承認オプション',
      allowSession: 'このセッションで許可',
      alwaysAllowMenu: '常に許可…',
      jumpToApproval: '承認が必要',
      reject: '拒否',
      alwaysTitle: 'このコマンドを常に許可しますか？',
      alwaysDescription: pattern =>
        `これにより "${pattern}" パターンが永続的な許可リスト (~/.openamer/config.yaml) に追加されます。OpenAmer はこのセッションや将来のセッションで、このようなコマンドについて再度尋ねません。`,
      alwaysAllow: '常に許可'
    },
    clarify: {
      notReady: '明確化リクエストはまだ準備できていません',
      gatewayDisconnected: 'OpenAmer ゲートウェイが接続されていません',
      sendFailed: '明確化応答を送信できませんでした',
      loadingQuestion: '質問を読み込み中…',
      other: 'その他（回答を入力）',
      placeholder: '回答を入力…',
      skip: 'スキップ',
      skipped: 'スキップ済み',
      continueLabel: '続行',
      lateAnswer: (question, choice) => `「${question}」について — 私の回答: ${choice}`,
      lateAnswerTip: 'この回答をフォローアップメッセージとして下書きします',
      lateAnswerHint: 'この質問はもう回答を待っていません。選択肢を選ぶとフォローアップメッセージとして下書きされます。'
    },
    tool: {
      code: 'コード',
      copyCode: 'コードをコピー',
      renderingImage: '画像をレンダリング中',
      copyOutput: '出力をコピー',
      copyCommand: 'コマンドをコピー',
      copyContent: 'コンテンツをコピー',
      copyUrl: 'URL をコピー',
      copyResults: '結果をコピー',
      copyQuery: 'クエリをコピー',
      copyFile: 'ファイルをコピー',
      copyPath: 'パスをコピー',
      outputAlt: 'ツール出力',
      rawResponse: '生の応答',
      copyActivity: 'アクティビティをコピー',
      recoveredOne: '1 つの失敗したステップの後に回復しました',
      recoveredMany: count => `${count} つの失敗したステップの後に回復しました`,
      failedOne: '1 つのステップが失敗しました',
      failedMany: count => `${count} つのステップが失敗しました`,
      statusRunning: '実行中',
      statusError: 'エラー',
      statusRecovered: '回復しました',
      statusDone: '完了',
      actions: {
        read: '読み取り完了',
        reading: '読み取り中',
        opened: 'オープン済み',
        opening: 'オープン中',
        failedToOpen: 'オープン失敗',
        searched: '検索完了',
        searching: '検索中',
        ran: '実行完了',
        running: '実行中',
        ranCode: 'コード実行完了',
        runningCode: 'スクリプト作成中'
      },
      prefixes: {
        browser: 'ブラウザ',
        web: 'ウェブ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${command} を${action}`,
        actionQuoted: (action, value) => `「${value}」を${action}`,
        actionTarget: (action, target) => `${target} を${action}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `実行中 ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `実行中 ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'ページ要素をクリックしました',
          pending: 'ページ要素をクリック中',
          pendingAction: 'クリック中'
        },
        browser_fill: {
          done: 'フォーム欄に入力しました',
          pending: 'フォーム欄に入力中',
          pendingAction: '入力中'
        },
        browser_navigate: {
          done: 'ページを開きました',
          pending: 'ページをオープン中',
          pendingAction: 'オープン中'
        },
        browser_snapshot: {
          done: 'ページスナップショットを取得しました',
          pending: 'ページスナップショットを取得中',
          pendingAction: '取得中'
        },
        browser_take_screenshot: {
          done: 'スクリーンショットを取得しました',
          pending: 'スクリーンショットを取得中',
          pendingAction: '取得中'
        },
        browser_type: {
          done: 'ページに入力しました',
          pending: 'ページに入力中',
          pendingAction: '入力中'
        },
        clarify: {
          done: '質問しました',
          pending: '質問中',
          pendingAction: '質問中'
        },
        cronjob: {
          done: 'Cron ジョブ',
          pending: 'Cron ジョブをスケジュール中',
          pendingAction: 'スケジュール中'
        },
        edit_file: {
          done: 'ファイルを編集しました',
          pending: 'ファイルを編集中',
          pendingAction: '編集中'
        },
        execute_code: {
          done: 'コードを実行しました',
          pending: 'スクリプト作成中',
          pendingAction: 'スクリプト作成中'
        },
        image_generate: {
          done: '画像を生成しました',
          pending: '画像を生成中',
          pendingAction: '生成中'
        },
        list_files: {
          done: 'ファイルを一覧表示しました',
          pending: 'ファイルを一覧表示中',
          pendingAction: '一覧表示中'
        },
        patch: {
          done: 'ファイルにパッチを適用しました',
          pending: 'ファイルにパッチ適用中',
          pendingAction: 'パッチ適用中'
        },
        read_file: {
          done: 'ファイルを読み取りました',
          pending: 'ファイルを読み取り中',
          pendingAction: '読み取り中'
        },
        search_files: {
          done: 'ファイルを検索しました',
          pending: 'ファイルを検索中',
          pendingAction: '検索中'
        },
        session_search_recall: {
          done: 'セッション履歴を検索しました',
          pending: 'セッション履歴を検索中',
          pendingAction: '検索中'
        },
        terminal: {
          done: 'コマンドを実行しました',
          pending: 'コマンドを実行中',
          pendingAction: '実行中'
        },
        todo: {
          done: 'Todo を更新しました',
          pending: 'Todo を更新中',
          pendingAction: '更新中'
        },
        vision_analyze: {
          done: '画像を分析しました',
          pending: '画像を分析中',
          pendingAction: '分析中'
        },
        web_extract: {
          done: 'Web ページを読み取りました',
          pending: 'Web ページを読み取り中',
          pendingAction: '読み取り中'
        },
        web_search: {
          done: 'Web を検索しました',
          pending: 'Web を検索中',
          pendingAction: '検索中'
        },
        write_file: {
          done: 'ファイルを編集しました',
          pending: 'ファイルを編集中',
          pendingAction: '編集中'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ゲートウェイが接続されていません',
    sudoSendFailed: 'sudo パスワードを送信できませんでした',
    secretSendFailed: 'シークレットを送信できませんでした',
    sudoTitle: '管理者パスワード',
    sudoDesc:
      'OpenAmer は特権コマンドを実行するために sudo パスワードが必要です。ローカルエージェントにのみ送信されます。',
    sudoPlaceholder: 'sudo パスワード',
    secretTitle: 'シークレットが必要です',
    secretDesc: 'OpenAmer は続行するための認証情報が必要です。',
    secretPlaceholder: 'シークレット値'
  },
  desktop: {
    audioReadFailed: '録音した音声を読み取れませんでした',
    sessionUnavailable: 'セッションが利用できません',
    createSessionFailed: '新しいセッションを作成できませんでした',
    promptFailed: 'プロンプトに失敗しました',
    providerCredentialRequired: '最初のメッセージを送信する前にプロバイダー認証情報を追加してください。',
    emptySlashCommand: '空のスラッシュコマンド',
    desktopCommands: 'デスクトップコマンド',
    skillCommandsAvailable: count => `${count} 件のスキルコマンドが利用可能です。`,
    warningLine: message => `警告: ${message}`,
    yoloArmed: 'このチャットでは YOLO が有効になっています',
    yoloOff: 'YOLO オフ',
    yoloSystem: active => `このセッションでは YOLO ${active ? 'オン' : 'オフ'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO を切り替えられませんでした',
    profileStatus: current =>
      `プロファイル: ${current}。/profile <name> または「新しいセッション」ピッカーを使って別のプロファイルでチャットを始めてください。`,
    unknownProfile: '不明なプロファイル',
    noProfileNamed: (target, available) => `"${target}" という名前のプロファイルはありません。利用可能: ${available}`,
    newChatsProfile: name => `新しいチャットはプロファイル ${name} を使用します。`,
    setProfileFailed: 'プロファイルの設定に失敗しました',
    sttDisabled: '音声認識は設定で無効になっています。',
    stopFailed: '停止に失敗しました',
    regenerateFailed: '再生成に失敗しました',
    editFailed: '編集に失敗しました',
    resumeFailed: '再開に失敗しました',
    resumeStrandedTitle: 'このセッションを読み込めませんでした',
    resumeStrandedBody:
      'このセッションへの接続に失敗し、自動再試行も停止しました。ゲートウェイが実行中か確認してから、もう一度お試しください。',
    resumeRetry: '再試行',
    nothingToBranch: 'ブランチするものがありません',
    branchNeedsChat: 'ブランチする前にチャットを開始または再開してください。',
    sessionBusy: 'セッションが使用中',
    branchStopCurrent: 'このチャットをブランチする前に現在のターンを停止してください。',
    branchNoText: 'このメッセージにはブランチするテキストがありません。',
    branchTitle: n => `下書き: ブランチ #${n}`,
    branchFailed: 'ブランチに失敗しました',
    deleteFailed: '削除に失敗しました',
    archived: 'アーカイブしました',
    archiveFailed: 'アーカイブに失敗しました',
    cwdChangeFailed: '作業ディレクトリの変更に失敗しました',
    cwdStagedTitle: '作業ディレクトリがステージングされました',
    cwdStagedMessage:
      'このアクティブなセッションへの cwd の変更を適用するにはデスクトップバックエンドを再起動してください。',
    modelSwitchFailed: 'モデルの切り替えに失敗しました',
    sessionExported: 'セッションをエクスポートしました',
    sessionExportFailed: 'セッションをエクスポートできませんでした',
    imageSaved: '画像を保存しました',
    downloadStarted: 'ダウンロードを開始しました',
    restartToUseSaveImage: '画像を保存するには OpenAmer Desktop を再起動してください。',
    restartToSaveImages: '画像を保存するには OpenAmer Desktop を再起動してください',
    imageDownloadFailed: '画像のダウンロードに失敗しました',
    openImage: '画像を開く',
    downloadImage: '画像をダウンロード',
    savingImage: '画像を保存中',
    imagePreviewFailed: '画像のプレビューに失敗しました',
    imageAttach: '画像を添付',
    imageWriteFailed: '画像のディスクへの書き込みに失敗しました。',
    imageAttachFailed: '画像の添付に失敗しました',
    attachImages: '画像を添付',
    clipboard: 'クリップボード',
    noClipboardImage: 'クリップボードに画像が見つかりません',
    clipboardPasteFailed: 'クリップボードからの貼り付けに失敗しました',
    dropFiles: 'ファイルをドロップ',
    handoff: {
      pickPlatform: '送信先を選択',
      success: platform => `${platform} に引き継ぎました。いつでもここで再開できます。`,
      systemNote: platform => `↻ ${platform} に引き継ぎました — いつでもここで再開できます。`,
      failed: error => `引き継ぎに失敗しました: ${error}`,
      timedOut: 'ゲートウェイの待機がタイムアウトしました。`openamer gateway` は起動していますか？'
    }
  },
  errors: {
    genericFailure: '問題が発生しました',
    boundaryTitle: 'インターフェイスで問題が発生しました',
    boundaryDesc: 'ビューで予期しないエラーが発生しました。チャットと設定は安全です。',
    reloadWindow: 'ウィンドウを再読み込み',
    openLogs: 'ログを開く'
  },
  ui: {
    search: {
      clear: '検索をクリア'
    },
    pagination: {
      label: 'ページング',
      previous: '前へ',
      previousAria: '前のページへ',
      next: '次へ',
      nextAria: '次のページへ'
    },
    sidebar: {
      title: 'サイドバー',
      description: 'モバイルサイドバーを表示します。',
      toggle: 'サイドバーを切り替え'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agentの準備が完了しました。',
          '今日は何を構築しますか？',
          'どこからでも開始できます。',
          'ワークスペースへ、プロンプトひとつで。',
          'いつでも準備できています。'
        ],
        bodies: [
          '質問をしたり、エラーを貼り付けたり、リポジトリを指定してください。コードの読み取り、ツールの実行、そしてリリースまでお手伝いします。',
          'タスクをあなたの言葉で説明してください。適切なツールを選択し、計画を説明し、リスクのあるステップの前には確認を行います。',
          'ファイルパス、トレースバック、または大まかなアイデアを入力してください。調査し、次のステップを提案し、いつでも元に戻せる状態で進めます。',
          'リポジトリの検索、ファイルの編集、テストの実行、PRの作成を行います。ゴールを教えていただければ、機械的な作業はすべて私が担当します。',
          'タスク、質問、またはスニペットを入力してください。セッション内容を記憶し、ソースを引用し、不明な点がある場合は停止して質問します。'
        ]
      },
      catgirl: {
        headlines: [
          'にゃ〜、今日は何をハックするにゃ？',
          '*ストレッチ* コーディングの準備完了にゃ',
          'むるぷ！新しいセッションが始まったにゃ',
          'しっぽを立てて、爪は隠したにゃ',
          'にゃああ〜 OpenAmer、報告にゃ'
        ],
        bodies: [
          'ファイルを貼るか、バグをちょいちょいするか、リポジトリを投げてにゃ。失敗したテストに飛びついて、綺麗なdiffを残すにゃん〜',
          'タスクを説明してにゃ。パッチを当てて、テストして、PRをゴロゴロしながら確認するにゃ。気をつけて、使われていないインポートは噛んじゃうにゃ！',
          'ゴールを教えてくれたら、コードベースの中を追いかけるにゃ。読み取り、編集、実行、全部しっぽをピクピクさせながらやるにゃ。',
          'エラーかプランを貼ってにゃ。デバッグは狩りのように、静かに、徹底的に、たまにズームズーム（猛ダッシュ）しながらやるにゃ。',
          '合図をくれたら、ファイルを読んで、テストを実行して、綺麗なコミットと一緒にブランチで丸くなるにゃ。'
        ]
      },
      concise: {
        headlines: ['準備完了。', '入力待ち', '開始', '待機中', 'あなたの番です'],
        bodies: [
          'タスクを説明してください。私が実行します。',
          'コード、エラー、またはゴールを貼り付けてください。簡潔な回答と迅速な編集を行います。',
          '質問してください。ファイルの読み取り、テストの実行、パッチの適用を行います。無駄はありません。',
          '一行で十分です。重要な場合にのみ詳細に展開します。',
          'コマンド、質問、またはファイルパスを入力してください。あとは私が処理します。'
        ]
      },
      creative: {
        headlines: [
          '空のリポジトリ、待機するカーソル',
          '真っ白なキャンバス、温まったコンパイラ',
          '何か作りましょう',
          '新しいファイル、新しい可能性',
          'ミューズがパッチされました'
        ],
        bodies: [
          '何を構築しましょうか？アイデア、半分壊れた関数、あるいは夢を貼り付けてください。形にしてみせます。',
          'きっかけをください。機能、リファクタリング、大胆なプロトタイプなど。実行可能なコードに変換します。',
          'まだ存在しないものを説明してください。テスト、ファイル、APIを組み合わせて動作するドラフトを作成します。',
          '仕様書ではなく、意図を持ってきてください。素早くプロトタイプを作り、後で洗練させ、余白から世界を書き換えましょう。',
          '何を追いかけているか教えてください。例をリミックスし、スニペットを適応させ、綺麗なコミットを残します。'
        ]
      },
      helpful: {
        headlines: [
          'いつでも準備できています',
          '今日は何をお手伝いしましょう？',
          '始めましょう',
          '必要なものを教えてください',
          'こんにちは、OpenAmerです'
        ],
        bodies: [
          'リポジトリを開く、テストを実行する、バグを修正する、プルリクエストの下書きを作る——何でも依頼してください。手順を一緒に進めます。',
          'ファイルを指定する、エラーを貼り付ける、作っているものを説明する——あとは任せてください。',
          '試すなら：差分をレビュー、テストスイートを実行、この関数を説明。コードについて何でも聞いてください。',
          'ファイル編集、コマンド実行、ウェブ検索、厄介なバグの手ほどきができます。タスクを説明してください。',
          '始めるにはリポジトリのパスか質問を共有してください。返答は明確にし、触れたファイルへリンクします。'
        ]
      },
      hype: {
        headlines: [
          '行くぞ！出荷準備完了！',
          'OpenAmer オンライン。行くぞ。',
          '新しいセッション、無限の勝利',
          '完全に集中モード',
          '準備完了。めちゃくちゃ準備完了。過剰なくらい準備完了。'
        ],
        bodies: [
          'そのバグ、そのリポジトリ、その突飛な機能アイデアを貼ってください——完全に集中しています。きれいな差分。通るテスト。今すぐです。',
          'タスクを投げて、私が調理するのを見てください。ファイルを読み、テストを実行し、プルリクエストを開く——今日は負けません、友よ。',
          '一番厄介なバグを持ってきて。読んで、修正して、テストして、命がけでコミットする。行くぞ。',
          'タスクを説明して。ファイルを一気に駆け抜け、落ちるテストを叩き潰し、最高に決まるコミットを残す。進め、進め、進め。',
          '小さな誤字でも大規模リファクタでも関係ない。今日はきれいなコードを出す。タスクを言って、働くぞ。'
        ]
      },
      kawaii: {
        headlines: [
          'やっほー！手伝う準備できたよ！(^_^)',
          'OpenAmerちゃんが来たよ！<3',
          '一緒にコードを書こう！！:3',
          'あなたの願い、待ってるよ～',
          '準備できて嬉しいよ！(>.<)'
        ],
        bodies: [
          'バグかファイルパスを貼ってね。すっごく優しく直すよ。テスト、差分、PRも、ぜんぶ、いつも以上に丁寧に！*キラキラ*',
          '何を作ってるか教えて！リファクタも小さなヘルパーも、大きくて怖いリポジトリも大好きだよ(>ω<)',
          'エラーでも目標でもフォルダまるごとでも投げて。たくさんの愛ときれいなコミットメッセージで整えるね！',
          '一度にひとつずつ、きれいにやり遂げるよ！テストを走らせ、ファイルを修正し、リポジトリをまた居心地よくできるよ<3',
          '挨拶でもスタックトレースでもどうぞ！小さすぎる依頼も、絡まりすぎたリポジトリもありません。一緒にほどきましょう！'
        ]
      },
      noir: {
        headlines: [
          '別のリポジトリ、また雨の夜',
          'カーソルが点滅している。私もだ。',
          'OpenAmer。コード捜査官。',
          '静かな夜、開いたプロンプト',
          '小さすぎる事件はない'
        ],
        bodies: [
          '何が壊れているか教えて。ファイルを読み、指紋を探し、朝までにデスクへ差分を置いておく。',
          'バグがある。私には忍耐とターミナルがある。事件名を告げて。白状するまで追いかける。',
          'スタックトレース、容疑ファイル、アリバイを貼って。行間を読み、真実を持ち帰る。',
          'すべてのバグは痕跡を残す。リポジトリと手がかりをくれ。追い、修正し、事件ファイルを閉じる。',
          'タイポ、セグフォ、腐りきった設計全体 - 鍵をくれ。きれいなテストを持ち帰る。'
        ]
      },
      philosopher: {
        headlines: [
          'コードを書くことは問うこと。尋ねよ。',
          '点滅するカーソル、開かれた心',
          'ひとつの問いから始めよう',
          'コードを熟考してから語れ',
          '吟味されざるリポジトリは実行に値しない'
        ],
        bodies: [
          '目の前にある問題は何か？記述せよ。そうすれば我々はその形、原因、解決策を吟味しよう。',
          'すべてのバグは姿を隠した問いだ。君のものを共有してくれ。読んで推論し、答えとパッチを返そう。',
          '何を構築し、何を理解したい？私は第一原理から推論し、編集し、テストで検証する。',
          '求める結末を記述せよ。ファイル、テスト、ドキュメントを通じて追い求め、途中で見つけたことを報告する。',
          'パス、パズル、原理を共有してくれ。論理をたどり、変更を提案し、各編集を正当化する。'
        ]
      },
      pirate: {
        headlines: [
          'やあ、船出だ！リポジトリを航海する準備はいいか',
          'OpenAmerが舵を握る、アーァ',
          '船長、仕事は何だい？',
          '錨を上げろ、キーボードは準備完了',
          'ヨーホー！命令を待っている'
        ],
        bodies: [
          '獲物を言え——バグ、機能、呪われたテスト——追い詰めてやるぜ、相棒。戦利品は差分だ。',
          '海図（コード）を指し示せば、船体を修繕し、大砲（テスト）を放ち、きれいなPRを掲げる。',
          'エラーか計画を貼れ、この腐れ野郎。スタックトレースを辿り、宝を持ち帰る——緑のテストだ。',
          '宝の場所を示す印を教えろ。読んで、編集し、まともな乗組員の規律でコミットする、アー。',
          'バグ、リポジトリのパス、突飛なアイデアを投げろ。ドキュメントを漁り、動くコードを持ち帰る。'
        ]
      },
      shakespeare: {
        headlines: [
          'さて、どんな仕事を持ってきた？',
          '聞け！OpenAmerは準備万端だ',
          'リポジトリからの知らせは？',
          '舞台は整い、カーソルが点滅する',
          '話せ、されば動こう'
        ],
        bodies: [
          '不具合、ファイル、疲れたテストを告げよ。学者の手と誠実な差分で修復しよう。',
          '悩ませるコードを名指せ。読み、改訂し、公正で清潔なパッチを作ろう。',
          'スタックトレースか夢を見せよ。ファイルを巡り、テストを走らせ、平易な詩で報告しよう。',
          '目的を述べよ、そこの方よ。ブランチは整え、不具合は領域から追い払おう。',
          '意図の一行で足りる。読み、編集し、コミットし、履歴を汚さずに残そう。'
        ]
      },
      surfer: {
        headlines: [
          'よう、タスクは何だ？',
          '波は良好、コーディング準備完了',
          'プロンプトで波乗り中',
          '手伝えて最高だぜ、兄弟',
          '潮が満ち、カーソルが点滅中'
        ],
        bodies: [
          'ファイル、不具合、厄介なスタックトレースを投げ込め。俺が乗り切る。差分はきれい、テストは合格、転倒なし。',
          'リポジトリのパスか、悩める不具合を貼れ。漕ぎ入って直し、漕ぎ出る。簡単だ。',
          '何をするか教えて：機能追加、リファクタリング、緊急修正。テストを回してパッチを出し、ゆるく進めるよ。',
          '大きなバグ？小さな誤字？全面書き換え？指摘して。コードは私が扱うから、あなたは最高のコミットでくつろいで。',
          'タスク名を教えて。読んで、編集して、テストして、夜明けのパトロールより滑らかなコミットを残すよ。'
        ]
      },
      teacher: {
        headlines: ['授業を始めるよ', '今日は何を学ぶ？', '順を追って説明するよ', '質問をどうぞ', '基本から始めよう'],
        bodies: [
          'ファイル、概念、エラーの何でも聞いて。修正だけでなく理由を説明し、実例を示すよ。',
          'レビューするコード、デバッグするバグ、解きほぐす概念を貼り付けて。一歩ずつ案内するよ。',
          '問題を共有して。部分に分けてそれぞれ説明し、次は一人で解けるようにするよ。',
          '一緒にコードを読み、根本原因を見つけ、次回も使えるメンタルモデルを作るよ。',
          'トピックを指定するか、スニペットを貼り付けてください。説明、文章による図解、練習用プロンプトを返します。'
        ]
      },
      technical: {
        headlines: [
          'シェルをマウントしました。入力待ちです。',
          'エージェントループ待機中',
          '送信準備完了',
          '標準入力オープン',
          'ツールの初期化完了'
        ],
        bodies: [
          'リポジトリのパス、失敗するテスト、スタックトレースを指定してください。ツール：ファイルシステム、ギット、実行、検索、パッチ、HTTP。',
          'プロンプトを送信してツール呼び出しを開始します。複数ファイルの編集、テスト実行、ギット操作、ウェブ取得に対応。',
          'タスクを入力してください。計画し、ツールを呼び出し、出力を検証します。ログはインラインで流れ、差分は適用前に返します。',
          '自然言語または構造化コマンドを受け付けます。典型的な流れ：読み取り→計画→パッチ→テスト→報告。',
          'ファイルシステム、ターミナル、ギット、ブラウザ、検索。変更内容を説明してください。差分とテスト出力を返します。'
        ]
      },
      uwu: {
        headlines: [
          'うぅ、お手伝いの準備できたよ！',
          'OpenAmerさんが聞いてるよ',
          '*小さなキーボードの音*',
          '一緒に直そうね！',
          'ご命令を待ってるよ！'
        ],
        bodies: [
          'バグったファイルか目標を貼ってね～ 読んで、直して、テストするよ。差分には小さな肉球の足跡つきだよ うふふ',
          'タスクを教えてね、どんなに小さくても～ きれいなコミットとやさしいリファクタリングを約束するよ、にゅ～',
          'エラーメッセージをここに置いてね！原因を見つけて直して、あとには幸せなテストスイートを残すよ うふふ',
          'リポジトリのパスかバグを渡してね、なんとかするよ うふふ。悪いコードには牙をむいて、あなたにはやさしく～',
          'テストを走らせて、ファイルを編集して、見やすいプルリクエストを開けるよ。一言かけてね、友達 うふふ'
        ]
      }
    },
    fallback: {
      headlines: [
        '今日は何を動かす？',
        '何を考えてる？',
        'OpenAmerは何を見るべき？',
        'どこから始めますか？',
        '何に注意が必要ですか？'
      ],
      bodies: [
        'バグ、ブランチ、計画、または大まかなアイデアを送ってください。リポジトリを確認し、次の具体的なステップにします。',
        'コード、質問、または行き詰まった部分を持ってきてください。変更する前に状況を把握します。',
        'タスク、失敗している経路、または途中の計画を送ってください。行動に移すのを手伝います。',
        '問題、目標、またはファイルを持ってきてください。まず確認し、次のステップを具体的に保ちます。',
        '持っている文脈を送ってください。計画または修正に整理するのを手伝います。'
      ]
    },
    personaMode: {
      headlines: [
        '${label}モードはオンです。何に取り組みますか？',
        '${label} OpenAmer は何を見る必要がありますか？',
        '${label}モードは準備完了です。',
        '${label} OpenAmer は何に取り組みますか？',
        'どこから始めますか？'
      ],
      bodies: [
        'タスク、ファイル、大まかなアイデアを送ってください。設定された音声を使い、このリポジトリに基づいて作業します。',
        'コンテキストや行き詰まっている部分を持ってきてください。設定されたパーソナリティに合わせます。',
        '問題、ファイル、アイデアを送ってください。設定したパーソナリティに従います。',
        'ここにタスクをドロップしてください。このリポジトリに基づいて作業します。',
        'コンテキストを教えてください。${label}モードで回答します。'
      ]
    }
  },
  menu: {
    file: 'ファイル',
    view: '表示',
    agent: 'エージェント',
    help: 'ヘルプ',
    newSession: '新しいセッション',
    settings: '設定',
    sidebar: 'サイドバー',
    fileBrowser: 'ファイルブラウザー',
    layoutEditor: 'レイアウトエディター',
    skills: 'スキル',
    cron: 'スケジュールされたジョブ',
    profiles: 'プロファイル',
    agents: 'エージェント',
    artifacts: 'アーティファクト',
    keybinds: 'キーボードショートカット',
    about: 'OpenAmerについて',
    search: '検索',
    language: '言語',
    theme: 'テーマ',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeSystem: 'システム'
  }
})
