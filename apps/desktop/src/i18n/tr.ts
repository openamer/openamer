import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/tr'

// tr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tr = defineLocale({
  common: {
    apply: 'Uygula',
    back: 'Geri',
    save: 'Kaydet',
    saving: 'Kaydediliyor…',
    cancel: 'İptal',
    change: 'Değiştir',
    choose: 'Seç',
    clear: 'Temizle',
    close: 'Kapat',
    collapse: 'Daralt',
    confirm: 'Onayla',
    connect: 'Bağlan',
    connecting: 'Bağlanıyor',
    continue: 'Devam et',
    copied: 'Kopyalandı',
    copy: 'Kopyala',
    copyFailed: 'Kopyalama başarısız',
    delete: 'Sil',
    docs: 'Belgeler',
    done: 'Tamamlandı',
    error: 'Hata',
    expand: 'Genişlet',
    failed: 'Başarısız',
    formatJson: 'JSON Biçimlendir',
    free: 'Ücretsiz',
    loading: 'Yükleniyor…',
    notSet: 'Ayarlanmadı',
    refresh: 'Yenile',
    remove: 'Kaldır',
    replace: 'Değiştir',
    retry: 'Tekrar dene',
    run: 'Çalıştır',
    send: 'Gönder',
    set: 'Ayarla',
    skip: 'Atla',
    update: 'Güncelle',
    tryHint: term => `“${term}” deneyin`,
    on: 'Açık',
    off: 'Kapalı'
  },
  fileMenu: {
    revealFinder: 'Finder’da göster',
    revealExplorer: 'Dosya Gezgini’nde göster',
    revealFileManager: 'İçeren klasörü aç',
    revealInSidebar: 'Dosya ağacında göster',
    copyPath: 'Yolu kopyala',
    copyRelativePath: 'Göreli yolu kopyala',
    rename: 'Yeniden adlandır…',
    delete: 'Sil',
    renameTitle: 'Yeniden adlandır',
    renameLabel: 'Yeni ad',
    deleteTitle: name => `${name} silinsin mi?`,
    deleteBody: 'Geri Dönüşüm Kutusu’na taşınacak — oradan geri alabilirsiniz.',
    pathCopied: 'Yol kopyalandı'
  },
  boot: {
    ready: 'OpenAmer Desktop hazır',
    desktopBootFailedWithMessage: message => `Masaüstü başlatılamadı: ${message}`,
    steps: {
      connectingGateway: 'Masaüstü ağ geçidine bağlanılıyor',
      loadingSettings: 'OpenAmer ayarları yükleniyor',
      loadingSessions: 'Son oturumlar yükleniyor',
      startingDesktopConnection: 'Masaüstü bağlantısı başlatılıyor',
      startingOpenAmerDesktop: 'OpenAmer Desktop başlatılıyor…'
    },
    errors: {
      backgroundExited: 'OpenAmer arka plan süreci sonlandı.',
      backgroundExitedDuringStartup: 'OpenAmer arka plan süreci başlatma sırasında sonlandı.',
      backendStopped: 'Arka uç durduruldu',
      desktopBootFailed: 'Masaüstü başlatılamadı',
      gatewayConnectionLost: 'Ağ geçidi bağlantısı kayboldu',
      gatewaySignInRequired: 'Ağ geçidi girişi gerekli',
      ipcBridgeUnavailable: 'Masaüstü IPC köprüsü kullanılamıyor.'
    },
    failure: {
      title: 'OpenAmer başlatılamadı',
      description:
        'Arka plandaki ağ geçidi başlamadı. Aşağıdaki kurtarma adımlarından birini deneyin. Buradaki hiçbir şey sohbetlerinizi veya ayarlarınızı silmez.',
      remoteTitle: 'Uzak ağ geçidi girişi gerekli',
      remoteDescription:
        'Uzak ağ geçidi oturumunuzun süresi doldu. Yeniden bağlanmak için tekrar giriş yapın. Buradaki hiçbir şey sohbetlerinizi veya ayarlarınızı silmez.',
      retry: 'Tekrar dene',
      repairInstall: 'Kurulumu onar',
      useLocalGateway: 'Yerel ağ geçidini kullan',
      gatewaySettings: 'Ağ geçidi ayarları',
      back: 'Geri',
      openLogs: 'Günlükleri aç',
      repairHint: 'Onarım, yükleyiciyi yeniden çalıştırır ve yeni bir makinede birkaç dakika sürebilir.',
      remoteSignInHint: signInLabel =>
        `Kayıtlı uzak tarayıcı oturumunun çıkışını yapar, sonra ${signInLabel} açar. Dahili arka uca dönmek için "Yerel ağ geçidini kullan" seçeneğini kullanın.`,
      signOutAndSignIn: 'Çıkış yap ve giriş yap',
      remoteFailureHint: 'Ağ geçidi ayarlarında URL’yi ve girişi kontrol edin ya da yerel ağ geçidine geçin.',
      hideRecentLogs: 'Son günlükleri gizle',
      showRecentLogs: 'Son günlükleri göster',
      signedInTitle: 'Giriş yapıldı',
      signedInMessage: 'Uzak ağ geçidine yeniden bağlanılıyor…',
      signInIncompleteTitle: 'Giriş tamamlanmadı',
      signInIncompleteMessage: 'Giriş penceresi, kimlik doğrulama bitmeden kapandı.',
      signInFailed: 'Giriş başarısız',
      signInToRemoteGateway: 'Uzak ağ geçidine giriş yap',
      signInWithProvider: provider => `${provider} ile giriş yap`,
      identityProvider: 'kimlik sağlayıcınız'
    }
  },
  notifications: {
    region: 'Bildirimler',
    hide: 'Gizle',
    show: 'Göster',
    more: count => `${count} daha ${count === 1 ? 'bildirim' : 'bildirimler'}`,
    clearAll: 'Tümünü temizle',
    dismiss: 'Bildirimi kapat',
    details: 'Ayrıntılar',
    copyDetail: 'Ayrıntıyı kopyala',
    copyDetailFailed: 'Bildirim ayrıntısı kopyalanamadı',
    backendOutOfDateTitle: 'Arka uç güncel değil',
    backendOutOfDateMessage:
      'OpenAmer arka ucunuz bu masaüstü sürümünden daha eski ve düzgün çalışmayabilir. Hizalamak için güncelleyin.',
    installMethodUnsupportedTitle: 'Desteklenmeyen kurulum yöntemi',
    updateOpenAmer: 'OpenAmer’ı güncelle',
    updateReadyTitle: 'Güncelleme hazır',
    updateReadyMessage: count => `${count} yeni ${count === 1 ? 'değişiklik' : 'değişiklikler'} mevcut.`,
    seeWhatsNew: 'Yenilikleri görün',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT, ELEVENLABS_API_KEY gerektirir.',
      elevenLabsRejectedKey: 'ElevenLabs API anahtarını reddetti (401).',
      gatewayAuthFailed: 'Ağ geçidi kimlik doğrulaması başarısız — API_SERVER_KEY dosyanızı kontrol edin.',
      methodNotAllowed:
        'Masaüstü arka ucu bu isteği reddetti (405 Method Not Allowed). OpenAmer Desktop’ı yeniden başlatmayı deneyin.',
      microphonePermission: 'Mikrofon izni reddedildi.',
      openaiRejectedApiKey: 'OpenAI API anahtarını reddetti.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API anahtarını reddetti (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS, VOICE_TOOLS_OPENAI_KEY veya OPENAI_API_KEY gerektirir.'
    },
    voice: {
      configureSpeechToText: 'Sesli modu kullanmak için konuşma tanımayı yapılandırın.',
      couldNotStartSession: 'Sesli oturum başlatılamadı',
      microphoneAccessDenied: 'Mikrofon erişimi reddedildi.',
      microphoneConstraintsUnsupported: 'Mikrofon kısıtlamaları bu cihazda desteklenmiyor.',
      microphoneFailed: 'Mikrofon hatası',
      microphoneInUse: 'Mikrofon başka bir uygulama tarafından kullanılıyor.',
      microphonePermissionDenied: 'Mikrofon izni reddedildi.',
      microphoneStartFailed: 'Mikrofon kaydı başlatılamadı.',
      microphoneUnsupported: 'Bu ortam mikrofon kaydını desteklemiyor.',
      noMicrophone: 'Mikrofon bulunamadı.',
      noSpeechDetected: 'Konuşma algılanmadı',
      playbackFailed: 'Ses oynatma başarısız',
      recordingFailed: 'Ses kaydı başarısız',
      transcriptionFailed: 'Ses transkripsiyonu başarısız',
      transcriptionUnavailable: 'Ses transkripsiyonu henüz kullanılamıyor.',
      tryRecordingAgain: 'Tekrar kaydetmeyi deneyin.',
      unavailable: 'Ses kullanılamıyor'
    },
    native: {
      approvalTitle: 'Onay gerekli',
      approveAction: 'Onayla',
      rejectAction: 'Reddet',
      inputTitle: 'Girdi gerekli',
      inputBody: 'OpenAmer yanıtınızı bekliyor.',
      turnDoneTitle: 'OpenAmer tamamlandı',
      turnDoneBody: 'Yanıt hazır.',
      turnErrorTitle: 'Tur başarısız oldu',
      backgroundDoneTitle: 'Arka plan görevi tamamlandı',
      backgroundFailedTitle: 'Arka plan görevi başarısız oldu',
      creditsTitle: 'Krediler'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Yazılım işleme etkin — uzak ekran algılandı (${reason}). Titremeyi önlemek için GPU hızlandırma devre dışı.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredisi bitti',
    titleProvider: provider => `Kredi bitti — ${provider}`,
    fallbackMessage: 'Hesabınızda kredi kalmadı. Devam etmek için kredi ekleyin.',
    openBilling: 'Faturalandırmayı aç',
    addCredits: 'Kredi ekle',
    dismiss: 'Kapat'
  },
  titlebar: {
    hideSidebar: 'Kenar çubuğunu gizle',
    showSidebar: 'Kenar çubuğunu göster',
    search: 'Ara',
    searchTitle: 'Oturumları, görünümleri ve eylemleri ara',
    swapSidebarSides: 'Kenar çubuğu tarafını değiştir',
    swapSidebarSidesTitle: 'Oturumlar ve dosya tarayıcısı taraflarını değiştir',
    hideRightSidebar: 'Sağ kenar çubuğunu gizle',
    showRightSidebar: 'Sağ kenar çubuğunu göster',
    muteHaptics: 'Haptikleri sustur',
    unmuteHaptics: 'Haptikleri aç',
    openSettings: 'Ayarları aç',
    openStarmap: 'Bellek grafiğini aç',
    openKeybinds: 'Klavye kısayolları',
    layoutEditor: 'Düzen düzenleyici',
    layoutEditorTitle: 'Düzen düzenleyici — Cmd/Ctrl+tıklama düzeni sıfırlar',
    minimize: 'Küçült',
    maximize: 'Büyüt',
    closeWindow: 'Kapat'
  },
  keybinds: {
    title: 'Klavye kısayolları',
    subtitle: open => `Yeniden atamak için bir kısayola tıklayın · ${open} bu paneli yeniden açar.`,
    search: 'Kısayollarda ara…',
    rebind: 'Yeniden ata',
    reset: 'Varsayılana sıfırla',
    resetAll: 'Tümünü sıfırla',
    pressKey: 'Bir tuşa basın…',
    set: 'ayarlandı',
    conflictWith: label => `Ayrıca “${label}” ile de eşleşiyor`,
    categories: {
      composer: 'Oluşturucu',
      profiles: 'Profiller',
      session: 'Oturum',
      navigation: 'Gezinme',
      view: 'Görünüm'
    },
    actions: {
      'keybinds.openPanel': 'Klavye kısayollarını aç',
      'nav.commandPalette': 'Komut paletini aç',
      'nav.commandCenter': 'Komut merkezini aç',
      'nav.settings': 'Ayarları aç',
      'nav.profiles': 'Profilleri aç',
      'nav.skills': 'Yetenekleri aç',
      'nav.messaging': 'Mesajlaşmayı aç',
      'nav.artifacts': 'Çıktıları aç',
      'nav.cron': 'Zamanlanmış işleri aç',
      'nav.agents': 'Ajanları aç',
      'session.new': 'Yeni oturum',
      'session.newTab': 'Yeni oturum sekmesi',
      'session.newWindow': 'Yeni pencere',
      'session.next': 'Sonraki oturum',
      'session.prev': 'Önceki oturum',
      'session.slot.1': "Son oturum 1'e geç",
      'session.slot.2': "Son oturum 2'ye geç",
      'session.slot.3': "Son oturum 3'e geç",
      'session.slot.4': "Son oturum 4'e geç",
      'session.slot.5': "Son oturum 5'e geç",
      'session.slot.6': "Son oturum 6'ya geç",
      'session.slot.7': "Son oturum 7'ye geç",
      'session.slot.8': "Son oturum 8'e geç",
      'session.slot.9': "Son oturum 9'a geç",
      'session.focusSearch': 'Oturumlarda ara',
      'session.togglePin': 'Geçerli oturumu sabitle / sabitlemeyi kaldır',
      'workspace.newWorktree': 'Yeni çalışma ağacı',
      'composer.focus': 'Yazma alanına odaklan',
      'composer.modelPicker': 'Model seçiciyi aç',
      'composer.voice': 'Sesli sohbeti başlat / durdur',
      'view.toggleSidebar': 'Oturum kenar çubuğunu aç/kapat',
      'view.toggleRightSidebar': 'Dosya tarayıcısını aç/kapat',
      'view.toggleReview': 'İnceleme bölmesini aç/kapat',
      'view.showFiles': 'Dosya tarayıcısını göster',
      'view.showTerminal': 'Terminali aç/kapat',
      'view.newTerminal': 'Yeni terminal',
      'view.nextTerminal': 'Sonraki terminal',
      'view.prevTerminal': 'Önceki terminal',
      'view.closeTerminal': 'Terminali kapat',
      'view.terminalSelection': 'Terminal seçimini yazma alanına gönder',
      'view.closeTab': 'Sekmeyi kapat',
      'view.reopenTab': 'Kapatılan sekmeyi yeniden aç',
      'view.flipPanes': 'Kenar çubuğu taraflarını değiştir',
      'appearance.toggleMode': 'Açık / koyu arasında geçiş yap',
      'profile.default': 'Varsayılan profile geç',
      'profile.switch.1': "Profil 1'e geç",
      'profile.switch.2': "Profil 2'ye geç",
      'profile.switch.3': "Profil 3'e geç",
      'profile.switch.4': "Profil 4'e geç",
      'profile.switch.5': "Profil 5'e geç",
      'profile.switch.6': "Profil 6'ya geç",
      'profile.switch.7': "Profil 7'ye geç",
      'profile.switch.8': "Profil 8'e geç",
      'profile.switch.9': "Profil 9'a geç",
      'profile.switch.10': "Profil 10'a geç",
      'profile.switch.11': "Profil 11'e geç",
      'profile.switch.12': "Profil 12'ye geç",
      'profile.switch.13': "Profil 13'e geç",
      'profile.switch.14': "Profil 14'e geç",
      'profile.switch.15': "Profil 15'e geç",
      'profile.switch.16': "Profil 16'ya geç",
      'profile.switch.17': "Profil 17'ye geç",
      'profile.switch.18': "Profil 18'e geç",
      'profile.next': 'Sonraki profil',
      'profile.prev': 'Önceki profil',
      'profile.toggleAll': 'Tüm profiller görünümünü aç/kapat',
      'profile.create': 'Profil oluştur',
      'composer.send': 'Mesaj gönder',
      'composer.newline': 'Yeni satır ekle',
      'composer.steer': 'Çalışan turu yönlendir',
      'composer.queue': 'Mesajı kuyruğa al',
      'composer.sendQueued': 'Sıradaki kuyruklu turu gönder',
      'composer.mention': "Dosyalara, klasörlere, URL'lere başvur",
      'composer.slash': 'Eğik çizgi komut paleti',
      'composer.help': 'Hızlı yardım',
      'composer.history': 'Açılır pencere / geçmiş arasında geçiş yap',
      'composer.cancel': 'Açılır pencereyi kapat · çalıştırmayı iptal et'
    }
  },
  language: {
    label: 'Dil',
    description: 'Masaüstü arayüzünün dilini seçin.',
    saving: 'Dil kaydediliyor…',
    saveError: 'Dil güncellemesi başarısız',
    switchTo: 'Dili değiştir',
    searchPlaceholder: 'Dil ara…',
    noResults: 'Dil bulunamadı'
  },
  settings: {
    closeSettings: 'Ayarları kapat',
    exportConfig: 'Yapılandırmayı dışa aktar',
    importConfig: 'Yapılandırmayı içe aktar',
    resetToDefaults: 'Varsayılanlara döndür',
    resetConfirm: 'Tüm ayarlar OpenAmer varsayılanlarına döndürülsün mü?',
    exportFailed: 'Dışa aktarma başarısız',
    resetFailed: 'Sıfırlama başarısız',
    nav: {
      providers: 'Sağlayıcılar',
      providerAccounts: 'Hesaplar',
      providerApiKeys: 'API anahtarları',
      providerCustomEndpoints: 'Özel Uç Noktalar',
      gateway: 'Ağ geçidi',
      apiKeys: 'Araçlar ve Anahtarlar',
      keybinds: 'Klavye Kısayolları',
      keysTools: 'Araçlar',
      keysSettings: 'Ayarlar',
      mcp: 'MCP',
      archivedChats: 'Arşivlenen Sohbetler',
      about: 'Hakkında',
      billing: 'Faturalandırma',
      notifications: 'Bildirimler',
      plugins: 'Eklentiler',
      groups: {
        chat: 'Sohbet ve yanıtlar',
        connect: 'Erişim ve anahtarlar',
        behavior: 'Davranış',
        surface: 'Arayüz',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Görünüm',
        language: 'Dil',
        pet: 'Yardımcı',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Ana model',
        fallback: 'Yedek modeller',
        auxiliary: 'Yardımcı modeller',
        subagents: 'Alt ajanlar',
        moa: 'Ajan Karışımı'
      }
    },
    plugins: {
      title: 'Masaüstü eklentileri',
      blurb:
        "Bu uygulamaya yüklenen UI uzantıları — derlemeyle birlikte gelir veya desktop-plugins klasörüne bırakılır (OpenAmer'ın yazdıkları dahil). Devre dışı bırakmak bir eklentiyi anında kaldırır ve yeniden başlatmalarda da kalıcıdır.",
      count: n => `${n} yüklü`,
      openFolder: 'Eklentiler klasörünü aç',
      rescan: 'Yeniden tara',
      reveal: 'Dosya yöneticisinde göster',
      enable: 'Etkinleştir',
      disable: 'Devre dışı bırak',
      failed: 'başarısız',
      empty: 'Henüz masaüstü eklentisi yüklenmedi.',
      kinds: {
        bundled: 'pakete dahil',
        disk: 'diskte',
        runtime: 'çalışma zamanı'
      },
      manage: 'Ajan eklentilerini yönet'
    },
    notifications: {
      title: 'Bildirimler',
      intro:
        'Yerel masaüstü bildirimleri, uygulama içi açılır bildirimlerden ayrıdır. Cihaza özeldir — her bilgisayar kendi ayarlarını tutar.',
      enableAll: 'Bildirimleri etkinleştir',
      enableAllDesc: 'Ana anahtar. Aşağıdaki tüm bildirimleri susturmak için bunu kapatın.',
      focusedHint: 'Tamamlanma uyarıları yalnızca OpenAmer arka plandayken gösterilir.',
      kinds: {
        approval: {
          label: 'Onay gerekli',
          description: 'Bir komut onayınızı veya reddinizi bekliyor.'
        },
        input: {
          label: 'Girdi gerekli',
          description: 'OpenAmer bir soru sordu veya parola ya da gizli bilgi istiyor.'
        },
        turnDone: {
          label: 'Yanıt hazır',
          description: 'OpenAmer arka plandayken bir tur tamamlandı.'
        },
        turnError: {
          label: 'Tur başarısız',
          description: 'Bir tur hatayla sona erdi.'
        },
        backgroundDone: {
          label: 'Arka plan görevi tamamlandı',
          description: 'Arka planda çalışan bir terminal komutu tamamlandı.'
        },
        credits: {
          label: 'Kredi uyarıları',
          description: 'Kredi erişimi duraklatıldı veya geri açıldı.'
        }
      },
      test: 'Test bildirimi gönder',
      testTitle: 'OpenAmer',
      testBody: 'Bildirimler çalışıyor.',
      testSent:
        'Test gönderildi. Hiçbir şey görünmüyorsa işletim sistemi bildirim izinlerinizi ve Odak/Rahatsız Etmeyin ayarlarınızı kontrol edin.',
      testUnsupported: 'Bu sistem yerel bildirimleri desteklemiyor.',
      completionSoundTitle: 'Tamamlanma Sesi',
      completionSoundDesc: 'Bir ajan turu bittiğinde çalar. Bir hazır ayar seçin ve burada önizleyin.',
      completionSoundPreview: 'Önizle'
    },
    sections: {
      model: 'Model',
      chat: 'Sohbet',
      appearance: 'Görünüm',
      workspace: 'Çalışma alanı',
      safety: 'Güvenlik',
      memory: 'Bellek ve Bağlam',
      voice: 'Ses',
      advanced: 'Gelişmiş'
    },
    searchPlaceholder: {
      about: 'OpenAmer Masaüstü Hakkında',
      config: 'Ayarlarda ara...',
      gateway: 'Ağ geçidi bağlantısı...',
      keys: 'API anahtarlarında ara...',
      mcp: 'MCP sunucularında ara...',
      sessions: 'Arşivlenmiş oturumlarda ara...'
    },
    modeOptions: {
      light: {
        label: 'Açık',
        description: 'Parlak yüzeyler'
      },
      dark: {
        label: 'Koyu',
        description: 'Az parlaklık'
      },
      system: {
        label: 'Sistem',
        description: 'Sistem görünümünü takip et'
      }
    },
    appearance: {
      title: 'Görünüm',
      intro:
        'Bunlar yalnızca masaüstüne özel görüntüleme tercihleri. Mod parlaklığı kontrol eder; tema vurgu paletini ve sohbet yüzeyi stilini kontrol eder.',
      colorMode: 'Renk Modu',
      colorModeDesc: 'Sabit bir mod seçin veya OpenAmer’ın sistem ayarınızı takip etmesine izin verin.',
      toolViewTitle: 'Araç Çağrısı Görünümü',
      toolViewDesc: 'Ürün, araç ham verilerini gizler; Teknik, tüm giriş/çıkışı gösterir.',
      uiScaleTitle: 'Arayüz Ölçeği',
      uiScaleDesc: (percent: number) =>
        `Uygulama genelinde metni ve kontrolleri ölçekler. Cmd/Ctrl ile +, - ve 0 da çalışır. Şu an: %${percent}.`,
      translucencyTitle: 'Pencere Saydamlığı',
      translucencyDesc: 'Masaüstünüzü tüm pencereden görün. Yalnızca macOS ve Windows.',
      backdropTitle: 'Sohbet Arka Planı',
      backdropDesc: 'Konuşmanın arkasındaki soluk heykel görüntüsü.',
      embedsTitle: 'Gömülü İçerikler',
      embedsDesc:
        'Zengin önizlemeler üçüncü taraf sitelerden yüklenir (YouTube, X, …). Sor, her birine izin verene kadar yer tutucu gösterir; Her Zaman otomatik yükler; Kapalı yalnızca bağlantıları tutar.',
      embedsAsk: 'Sor',
      embedsAlways: 'Her Zaman',
      embedsOff: 'Kapalı',
      embedsReset: (count: number) => `Sıfırla ${count} izin verildi ${count === 1 ? 'hizmet' : 'hizmetler'}`,
      product: 'Ürün',
      productDesc: 'Kısa özetlerle kullanıcı dostu araç etkinliği.',
      technical: 'Teknik',
      technicalDesc: 'Ham bağımsız değişkenleri/sonuçları ve alt düzey ayrıntıları içerir.',
      themeTitle: 'Tema',
      themeDesc: 'Yalnızca masaüstü paletleri. Seçilen mod üzerinde uygulanır.',
      themeProfileNote: profile => `${profile} profili için kaydedildi — her profil kendi temasını tutar.`,
      installTitle: 'VS Code’dan yükle',
      installDesc:
        'Marketplace uzantı kimliğini (örn. dracula-theme.theme-dracula) yapıştırın; renk teması masaüstü paletine dönüştürülsün.',
      installPlaceholder: 'yayıncı.uzantı',
      installButton: 'Yükle',
      installing: 'Yükleniyor…',
      installError: 'Bu tema yüklenemedi.',
      installed: name => `“${name}” yüklendi.`,
      removeTheme: 'Temayı kaldır',
      importedBadge: 'İçe aktarıldı',
      pet: {
        title: 'Evcil Hayvan',
        intro:
          "Uygulamanın üzerinde yüzen ve OpenAmer'in yaptıklarına tepki veren animasyonlu bir petdex maskotu edinin — araçlar çalışırken koşar, başarıda kutlar, hatalarda küser.",
        restartHint:
          "Evcil hayvanlar için hızlı bir yeniden başlatma gerekiyor — çalışan uygulama bu özellik eklenmeden önce başlatılmış. OpenAmer'i kapatıp yeniden açın, sonra buraya dönün.",
        on: 'Açık',
        off: 'Kapalı',
        scaleTitle: 'Boyut',
        scaleDesc: 'Kayan maskotun boyutunu değiştir. Her yerde anında uygulanır.',
        roamTitle: 'Dolaş',
        roamDesc: 'Evcil hayvan boştayken pencerede kendi kendine dolaşsın.',
        chooseTitle: 'Bir evcil hayvan seç',
        chooseDesc: 'Birini seçmek, gerekirse kurar ve etkinleştirir.',
        searchPlaceholder: 'Evcil hayvan ara…',
        unreachable: 'petdex galerisine ulaşılamadı. Bağlantını kontrol edip bu sayfayı yeniden aç.',
        noMatch: query => `"${query}" ile eşleşen evcil hayvan yok.`,
        installedTag: 'kurulu',
        generatedTag: 'Oluşturuldu',
        countCapped: (cap, total) => `${cap} / ${total} gösteriliyor — daraltmak için yaz.`,
        count: n => `${n} evcil hayvan${n === 1 ? 'evcil hayvan' : 'evcil hayvanlar'}.`,
        uninstall: name => `${name} kaldır`,
        delete: name => `${name} sil`,
        deleteTitle: name => `${name} silinsin mi?`,
        deleteBody: 'Bu, evcil hayvanı kalıcı olarak siler — yeniden yüklenemez.',
        deleteConfirm: 'Sil',
        rename: name => `${name} adını değiştir`,
        renameTitle: 'Evcil hayvanın adını değiştir',
        renamePlaceholder: 'Evcil hayvanına ad ver',
        renameSave: 'Kaydet',
        exportPet: name => `${name} dışa aktar`,
        adoptFailed: slug => `${slug} sahiplenilemedi`,
        uninstallFailed: slug => `${slug} kaldırılamadı`,
        renameFailed: slug => `${slug} yeniden adlandırılamadı`,
        exportFailed: slug => `${slug} dışa aktarılamadı`,
        noneAvailable: 'Şu anda açılacak evcil hayvan yok.',
        turnOnFailed: 'Evcil hayvan açılamadı.',
        turnOffFailed: 'Evcil hayvan kapatılamadı.'
      },
      themeDescriptions: {
        cyberpunk: 'Siyah üzerine neon yeşili — matrix terminali',
        ember: 'Sıcak kızıl ve bronz — demirhane atmosferi',
        midnight: 'Derin mavi-mor, soğuk vurgularla',
        mono: 'Temiz gri tonlama — sade ve odaklı',
        openamer: 'Cam nötr tonlar, OpenAmer mavi vurgularıyla',
        'openamer-2026': 'Nötr griler, neredeyse siyah aksiyonlar, hap biçiminde composer — 2026 standardı',
        slate: 'Soğuk kayrak mavisi — odaklı geliştirici teması',
        'openamer-2027': 'Katmanlı kağıt tuval, obsidyen karanlık, tek mavi sinyal — 2027 standardı'
      },
      themeSearchPlaceholder: "Temalarınızı veya VS Code Marketplace'i arayın…",
      themeMarketplaceTag: "VS Code Marketplace'ten"
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Masaüstü',
      version: value => `Sürüm ${value}`,
      versionUnavailable: 'Sürüm kullanılamıyor',
      updates: 'Güncellemeler',
      checkNow: 'Şimdi kontrol et',
      checking: 'Kontrol ediliyor…',
      seeWhatsNew: 'Yenilikleri görün',
      updateNow: 'Şimdi güncelle',
      releaseNotes: 'Sürüm notları',
      onLatest: 'En son sürümdesiniz.',
      installing: 'Şu anda bir güncelleme yükleniyor.',
      cantUpdate: 'Bu derleme uygulama içinden kendi kendini güncelleyemez.',
      cantReach: 'Güncelleme sunucusuna ulaşılamadı.',
      tapCheck: 'Güncellemeleri aramak için "Şimdi kontrol et"e dokunun.',
      updateReady: count =>
        `Yeni bir güncelleme hazır (${count} ${count === 1 ? 'değişiklik' : 'değişiklikler'} dahil).`,
      lastChecked: age => `Son kontrol: ${age}`,
      justNowSuffix: ' · şu anda',
      automaticUpdates: 'Otomatik güncellemeler',
      automaticUpdatesDesc:
        'OpenAmer, güncellemeleri arka planda otomatik kontrol eder ve biri hazır olduğunda sizi bilgilendirir.',
      branchCommit: (branch, commit) => `Dal ${branch} · Gönderim ${commit}`,
      never: 'asla',
      justNow: 'şu anda',
      minAgo: count => `${count} dk önce`,
      hoursAgo: count => `${count} saat önce`,
      daysAgo: count => `${count} gün önce`
    },
    config: {
      none: 'Hiçbiri',
      noneParen: '(hiçbiri)',
      builtinOnly: 'Yalnızca yerleşik',
      notSet: 'Ayarlanmadı',
      commaSeparated: 'virgülle ayrılmış değerler',
      loading: 'OpenAmer yapılandırması yükleniyor...',
      emptyTitle: 'Yapılandırılacak bir şey yok',
      emptyDesc: 'Bu bölümde ayarlanabilir ayar yok.',
      failedLoad: 'Ayarlar yüklenemedi',
      autosaveFailed: 'Otomatik kaydetme başarısız',
      imported: 'Yapılandırma içe aktarıldı',
      invalidJson: 'Geçersiz yapılandırma JSON',
      keepAwakeTitle: 'Bilgisayarı uyanık tut',
      keepAwakeDesc:
        'Bu makinenin uyumasını engelle; uzun veya gece boyu çalışmalar devam etsin. Ekran yine de kararabilir.'
    },
    credentials: {
      pasteKey: 'Anahtarı yapıştır',
      pasteLabelKey: label => `${label} anahtarını yapıştır`,
      optional: 'İsteğe bağlı',
      enterValueFirst: 'Önce bir değer gir.',
      couldNotSave: 'Kimlik bilgisi kaydedilemedi.',
      remove: 'Kaldır',
      getKey: 'Anahtar al',
      saving: 'Kaydediliyor'
    },
    envActions: {
      actionsFor: label => `${label} için işlemler`,
      credentialActions: 'Kimlik bilgisi işlemleri',
      manageInKeys: "API Anahtarları'nda yönet",
      docs: 'Belgeler',
      hideValue: 'Değeri gizle',
      revealValue: 'Değeri göster',
      replace: 'Değiştir',
      set: 'Ayarla',
      clear: 'Temizle'
    },
    gateway: {
      loading: 'Ağ geçidi ayarları yükleniyor...',
      unavailableTitle: 'Ağ geçidi ayarları kullanılamıyor',
      unavailableDesc: 'Masaüstü IPC köprüsü ağ geçidi ayarlarını sunmuyor.',
      title: 'Ağ Geçidi Bağlantısı',
      envOverride: 'ortam değişkeni geçersiz kılması',
      intro:
        'OpenAmer Desktop varsayılan olarak kendi yerel ağ geçidini başlatır. Bu uygulamanın başka bir makinede veya güvenilir bir proxy arkasında zaten çalışan bir OpenAmer arka ucunu kontrol etmesini istediğinizde uzak ağ geçidi kullanın. Aşağıdan bir profil seçerek ona kendi uzak ana bilgisayarını atayın.',
      appliesTo: 'Şunlara uygulanır',
      allProfiles: 'Tüm profiller',
      defaultConnection: 'Kendi geçersiz kılması olmayan her profil için varsayılan bağlantı.',
      profileConnection: profile =>
        `Yalnızca “${profile}” etkin profil olduğunda kullanılan bağlantı. Geçersiz kılmasını kaldırmak için Varsayılan ağ geçidini kullan seçeneğini seçin.`,
      envOverrideTitle: 'Bu masaüstü oturumunu ortam değişkenleri kontrol ediyor.',
      envOverrideDesc:
        'Aşağıdaki kayıtlı ayarı kullanmak için OPENAMER_DESKTOP_REMOTE_URL ve OPENAMER_DESKTOP_REMOTE_TOKEN değişkenlerini kaldırın.',
      modeTitle: 'Bağlantı modu',
      localTitle: 'Yerel ağ geçidi',
      localDesc: 'localhost üzerinde özel bir OpenAmer arka ucu başlatın. Bu varsayılandır ve çevrimdışı çalışır.',
      inheritTitle: 'Varsayılan ağ geçidini kullan',
      inheritDesc: 'Bu profilin geçersiz kılmasını kaldırın ve varsayılan bağlantıyı kullanın.',
      remoteTitle: 'Uzak ağ geçidi',
      remoteDesc: 'Bu masaüstü kabuğunu uzak bir OpenAmer arka ucuna bağlayın.',
      remoteAuthHint:
        'Barındırılan ağ geçitleri OAuth ya da kullanıcı adı ve parola kullanır; kendi barındırılanlar oturum belirteci kullanabilir.',
      cloudTitle: 'OpenAmer Bulut',
      cloudDesc: "OpenAmer Cloud'a bir kez giriş yapın ve hesabınızdaki ajanlardan seçin — yapıştırılacak URL yok.",
      cloudSignInTitle: 'OpenAmer Bulut',
      cloudSignIn: "OpenAmer Cloud'a giriş yapın",
      cloudSignedIn: "OpenAmer Cloud'a giriş yapıldı",
      cloudNeedsSignIn: "Hesabınızdaki ajanları keşfetmek için OpenAmer Cloud'a giriş yapın.",
      cloudSignedInDesc: 'Giriş yaptınız. Aşağıdan bir ajan seçin; oturum otomatik olarak yenilenir.',
      cloudAgentsTitle: 'Ajanlarınız',
      cloudOrgPickerTitle: 'Bir kuruluş seçin',
      cloudOrgSelect: 'Seç',
      cloudOrgChange: 'Kuruluşu değiştir',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Ajanlarınız yükleniyor…',
      cloudNoAgents: {
        before: 'Bu hesapta ajan bulunamadı. Şurada bir tane oluşturun: ',
        linkText: 'OpenAmer portalı',
        after: ', ardından yenileyin.'
      },
      cloudRefresh: 'Yenile',
      cloudConnect: 'Bağlan',
      cloudConnecting: 'Bağlanıyor…',
      cloudDiscoverFailed: 'OpenAmer Cloud ajanlarınız yüklenemedi',
      cloudConnectFailed: 'Bu aracıya bağlanılamadı',
      cloudSignInFailed: 'OpenAmer Cloud oturum açma başarısız',
      cloudSignedOutTitle: 'OpenAmer Cloud oturumundan çıkıldı',
      cloudSignedOutMessage: 'OpenAmer Cloud oturumu temizlendi.',
      cloudConnectedTitle: 'Bağlandı',
      cloudConnectedPill: 'Bağlandı',
      cloudConnectedTo: name => `${name} konumuna bağlanıldı.`,
      cloudAgentProvisioning: 'Sağlanıyor…',
      cloudStatusLabel: status => `Durum: ${status}`,
      remoteUrlTitle: 'Uzak URL',
      remoteUrlDesc: 'Uzak kontrol paneli arka ucu için temel URL. Yol önekleri desteklenir, örneğin /openamer.',
      probing: 'Bu ağ geçidinin kimlik doğrulama yöntemi denetleniyor…',
      probeError:
        "Bu ağ geçidine henüz ulaşılamadı. URL'yi kontrol edin — yanıt verdiğinde kimlik doğrulama yöntemi görünecek.",
      signedIn: 'Oturum açıldı',
      signIn: 'Oturum aç',
      signOut: 'Oturum kapat',
      signInWith: provider => `${provider} ile oturum aç`,
      authTitle: 'Kimlik doğrulama',
      authSignedInPassword:
        'Bu ağ geçidi kullanıcı adı ve parola kullanır. Oturum açtınız; oturum otomatik olarak yenilenir.',
      authSignedInOauth: 'Bu ağ geçidi OAuth kullanır. Oturum açtınız; oturum otomatik olarak yenilenir.',
      authNeedsPassword:
        'Bu ağ geçidi kullanıcı adı ve parola kullanır. Bu masaüstü uygulamasını yetkilendirmek için oturum açın.',
      authNeedsOauth: provider =>
        `Bu ağ geçidi OAuth kullanır. Bu masaüstü uygulamasını yetkilendirmek için ${provider} ile oturum açın.`,
      tokenTitle: 'Oturum belirteci',
      tokenDesc:
        'REST ve WebSocket erişimi için kullanılan kontrol paneli oturum belirteci. Kayıtlı belirteci korumak için boş bırakın.',
      existingToken: value => `Mevcut belirteç ${value}`,
      savedToken: 'kaydedildi',
      pasteSessionToken: 'Oturum belirtecini yapıştır',
      testRemote: 'Uzak bağlantıyı test et',
      saveForRestart: 'Sonraki yeniden başlatma için kaydet',
      saveAndReconnect: 'Kaydet ve yeniden bağlan',
      diagnostics: 'Tanılama',
      diagnosticsDesc: 'Dosya yöneticinizde desktop.log dosyasını göster — ağ geçidi başlatılamadığında işe yarar.',
      openLogs: 'Günlükleri aç',
      incompleteTitle: 'Uzak ağ geçidi eksik',
      incompleteSignIn: 'Uzak moda geçmeden önce bir uzak URL girin ve oturum açın.',
      incompleteToken: 'Uzak moda geçmeden önce bir uzak URL ve oturum belirteci girin.',
      incompleteSignInTest: 'Test etmeden önce bir uzak URL girin ve oturum açın.',
      incompleteTokenTest: 'Test etmeden önce uzak bir URL ve oturum belirteci girin.',
      enterUrlFirst: 'Önce uzak bir URL girin.',
      restartingTitle: 'Ağ geçidi bağlantısı yeniden başlatılıyor',
      savedTitle: 'Ağ geçidi ayarları kaydedildi',
      restartingMessage: 'OpenAmer Desktop kaydedilen ayarlarla yeniden bağlanacak — kabuk açık kalır.',
      savedMessage: 'Bir sonraki yeniden başlatma için kaydedildi.',
      connectedTo: (baseUrl, version) => `Bağlanıldı: ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Uzak ağ geçidine ulaşılabilir',
      signedOutTitle: 'Oturum kapatıldı',
      signedOutMessage: 'Uzak ağ geçidi oturumu temizlendi.',
      failedLoad: 'Ağ geçidi ayarları yüklenemedi',
      signInFailed: 'Oturum açma başarısız',
      signOutFailed: 'Oturum kapatma başarısız',
      testFailed: 'Uzak ağ geçidi testi başarısız',
      applyFailed: 'Ağ geçidi ayarları uygulanamadı',
      saveFailed: 'Ağ geçidi ayarları kaydedilemedi',
      sshTitle: 'SSH üzerinden bağlan',
      sshDesc:
        'OpenAmer, SSH üzerinden uzakta başlatılır ve bu uygulamaya tünellenir — başlatmanız veya dışa açmanız gereken bir şey yoktur. Sunucuya çalışan anahtar tabanlı SSH erişimi gerektirir.',
      sshTrustHint:
        'İlk sunulan sunucu anahtarına güvenilir ve sabitlenir; sonraki değişiklikler güvenli şekilde reddedilir.',
      sshHostTitle: 'Sunucu',
      sshHostDesc: 'kullanıcı@sunucu veya ~/.ssh/config içinden bir Sunucu takma adı.',
      sshHostPick: 'Bir sunucu seçin…',
      sshHostPickTitle: 'Sunucu',
      sshHostPickDesc: '~/.ssh/config içinden bir Sunucu takma adı veya elle yazmak için Özel.',
      sshHostCustom: 'Özel (elle girin)…',
      sshUserTitle: 'Kullanıcı',
      sshUserDesc: 'Boş = ~/.ssh/config veya mevcut kullanıcınız.',
      sshUserPlaceholder: '~/.ssh/config içinden',
      sshPortTitle: 'Bağlantı noktası',
      sshPortDesc: 'Boş = 22 veya ~/.ssh/config bağlantı noktası.',
      sshKeyTitle: 'Kimlik dosyası',
      sshKeyDesc: 'Özel anahtar yolu. Boş = ssh-agent veya ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer yolu (isteğe bağlı)',
      sshOpenAmerPathDesc: 'Uzak openamer ikili dosyasının tam yolu. Boş = otomatik algıla.',
      sshOpenAmerPathPlaceholder: 'otomatik algıla',
      sshTestConnection: "SSH'yi Test Et",
      sshConnect: 'Bağlan',
      sshButtonsHint: 'Kaydet, sonraki açılışta uygulanır. Bağlan, hemen yeniden bağlanır.',
      sshReachable: (host, platform) => `Erişilebilir: ${host} (${platform}) — OpenAmer bulundu`,
      sshIncompleteHost: 'Bağlanmadan önce bir SSH sunucusu girin.',
      sshErrUnreachable:
        'Bu ana bilgisayara SSH üzerinden ulaşılamadı. Ana bilgisayarı, bağlantı noktasını ve ağınızı kontrol edin.',
      sshErrAuth:
        "SSH kimlik doğrulaması başarısız oldu. Anahtarınızı ssh-agent'a yükleyin (ssh-add) veya ~/.ssh/config içinde bir IdentityFile ayarlayın — OpenAmer ssh'ı etkileşimsiz çalıştırır.",
      sshErrHostKey:
        'Ana bilgisayar anahtarı son bağlantınızdan beri DEĞİŞTİ. Bunun beklenen bir durum olduğunu doğrulayın, ardından ssh-keygen -R <host> çalıştırıp yeniden bağlanın.',
      sshErrNotInstalled:
        'OpenAmer uzak ana bilgisayarda yüklü değil. Orada yükleyin (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) veya OpenAmer yolunu ayarlayın.',
      sshErrPlatform:
        'Desteklenmeyen uzak platform. OpenAmer Desktop SSH modu Linux, macOS ve Windows uzak ana bilgisayarlarını destekler.',
      sshErrTimeout: 'SSH bağlantısı zaman aşımına uğradı. Ana bilgisayara ulaşılamıyor veya uyku modunda olabilir.',
      sshErrUpdateRequired: "Desktop SSH ile bağlanmadan önce OpenAmer'ı uzak ana bilgisayarda güncelleyin.",
      sshErrUnknown: 'SSH bağlantısı başarısız oldu.'
    },
    keys: {
      loading: 'API anahtarları ve kimlik bilgileri yükleniyor...',
      failedLoad: 'API anahtarları yüklenemedi',
      empty: 'Bu kategoride henüz yapılandırılmış bir şey yok.'
    },
    mcp: {
      loading: 'MCP sunucuları yükleniyor...',
      failedLoad: 'MCP yapılandırması yüklenemedi',
      nameRequiredTitle: 'Ad gerekli',
      nameRequiredMessage: 'Bu MCP sunucusuna bir yapılandırma anahtarı verin.',
      objectRequired: 'Sunucu yapılandırması bir JSON nesnesi olmalı',
      invalidJson: 'Geçersiz MCP JSON',
      saveFailed: 'Kaydetme başarısız oldu',
      removeFailed: 'Kaldırma başarısız oldu',
      gatewayUnavailableTitle: 'Ağ geçidi kullanılamıyor',
      gatewayUnavailableMessage: "MCP'yi yeniden yüklemeden önce ağ geçidini yeniden bağlayın.",
      reloadedTitle: 'MCP araçları yeniden yüklendi',
      reloadedMessage: 'Yeni araç şemaları yeni turlarda geçerli olur.',
      reloadFailed: 'MCP yeniden yükleme başarısız',
      savedTitle: 'MCP sunucusu kaydedildi',
      savedMessage: name => `${name}, MCP yeniden yüklendikten sonra geçerli olur.`,
      newServer: 'Yeni sunucu',
      reload: "MCP'yi yeniden yükle",
      reloading: 'Yeniden yükleniyor...',
      emptyTitle: 'MCP sunucusu yok',
      emptyDesc: 'MCP araçlarını kullanıma açmak için bir stdio veya HTTP sunucusu ekleyin.',
      disabled: 'devre dışı',
      editServer: 'Sunucuyu düzenle',
      name: 'Ad',
      serverJson: 'Sunucu JSON',
      remove: 'Kaldır',
      saveServer: 'Sunucuyu kaydet',
      test: 'Bağlantıyı test et',
      testing: 'Test ediliyor...',
      testOk: count => `Bağlandı — ${count} ${count === 1 ? 'araç' : 'araçlar'} kullanılabilir`,
      testFailed: 'Bağlantı başarısız',
      enableServer: name => `${name} etkinleştir`,
      disableServer: name => `${name} devre dışı bırak`,
      serverEnabled: name => `${name} etkinleştirildi — yeni oturumlara uygulanır.`,
      serverDisabled: name => `${name} devre dışı bırakıldı — yeni oturumlara uygulanır.`,
      toggleFailed: name => `${name} açılıp kapatılamadı`,
      tabServers: 'Sunucular',
      tabCatalog: 'Katalog',
      catalogLoading: 'MCP kataloğu yükleniyor...',
      catalogLoadFailed: 'MCP kataloğu yüklenemedi',
      catalogEmpty: 'Katalog girdisi yok.',
      catalogInstalled: 'Kurulu',
      catalogEnabled: 'Etkin',
      catalogNeedsInstall: 'Derleme gerekli',
      catalogInstall: 'Kur',
      catalogInstalling: 'Kuruluyor...',
      catalogInstallStarted: name => `${name} kuruluyor... tamamlandığında yeni oturumlara uygulanır.`,
      catalogInstallFailed: name => `${name} kurulamadı`,
      catalogEnvPrompt: name => `${name} kimlik bilgileri gerektiriyor`,
      catalogEnvRequired: 'Kurmadan önce gerekli değerleri doldurun.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} etkin`,
      statusConnecting: 'Bağlanıyor…',
      statusNeedsAuth: 'Kimlik doğrulama gerekli',
      statusError: 'Hata',
      statusOff: 'Kapalı',
      allServers: 'Tüm sunucular',
      authenticatedTitle: 'Kimlik doğrulandı',
      authenticatedMessage: (server, count) => `${server}: ${count} araç`,
      waitingForBrowser: 'Tarayıcı bekleniyor…',
      authenticate: 'Kimlik doğrula',
      unsavedConnect: "Kaydedilmedi — bağlanmak için mcp.json'u kaydedin.",
      enableTool: tool => `${tool} etkinleştir`,
      disableTool: tool => `${tool} devre dışı bırak`,
      noOutput: 'Henüz çıktı yok.'
    },
    model: {
      loading: 'Model yapılandırması yükleniyor...',
      appliesDesc:
        'Yeni oturumlar için geçerlidir. Etkin sohbeti anında değiştirmek için mesaj oluşturucudaki model seçiciyi kullanın.',
      provider: 'Sağlayıcı',
      model: 'Model',
      applying: 'Uygulanıyor...',
      defaultsLabel: 'Varsayılanlar',
      reasoning: 'Muhakeme',
      reasoningOff: 'Kapalı',
      defaultsFailed: 'Model varsayılanları kaydedilemedi',
      auxiliaryTitle: 'Yardımcı modeller',
      resetAllToMain: 'Tümünü ana modele sıfırla',
      auxiliaryDesc:
        'Yardımcı görevler varsayılan olarak ana modelde çalışır. Geçersiz kılmak için herhangi bir göreve özel bir model atayın.',
      setToMain: 'Ana modele ayarla',
      change: 'Değiştir',
      autoUseMain: 'otomatik · ana modeli kullan',
      providerDefault: '(sağlayıcı varsayılanı)',
      fallbackAdd: 'Yedek ekle',
      fallbackEmpty: 'Yedek model yok — varsayılan model, başarısız olmadıkça kullanılır.',
      notInCatalog: 'bu sağlayıcının model listesinde değil — çağrılar bir yedeğe dönebilir.',
      tasks: {
        vision: {
          label: 'Görüntü',
          hint: 'Görüntü analizi'
        },
        web_extract: {
          label: 'Web çıkarma',
          hint: 'Sayfa özetleme'
        },
        compression: {
          label: 'Sıkıştırma',
          hint: 'Bağlam sıkıştırma'
        },
        skills_hub: {
          label: 'Beceri merkezi',
          hint: 'Beceri arama'
        },
        approval: {
          label: 'Onay',
          hint: 'Akıllı otomatik onay'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP araç yönlendirmesi'
        },
        title_generation: {
          label: 'Başlık oluşturma',
          hint: 'Oturum başlıkları'
        },
        curator: {
          label: 'Küratör',
          hint: 'Beceri kullanımı incelemesi'
        }
      },
      moaDesc:
        'Mixture of Agents sağlayıcısı altında modeller olarak görünen adlandırılmış ön ayarları yapılandırın. Birleştirici, görevde kullanılan modeldir — araç döngüsünün her adımını çalıştırır ve çalıştırma maliyetinin çoğu kendi sağlayıcısına faturalanır.',
      staleAux: (count, names, provider) =>
        `${count} yardımcı görev${count === 1 ? '' : 's'} (${names}) hâlâ ${provider} üzerinde çalışıyor, ana modelinizde değil.`,
      otherProviders: 'diğer sağlayıcılar',
      setDefault: 'Varsayılan olarak ayarla',
      addPreset: 'Ön ayar ekle',
      addReference: 'Referans model ekle',
      aggregator: 'Birleştirici'
    },
    providers: {
      connectAccount: 'Hesap bağla',
      haveApiKey: 'Bunun yerine API anahtarınız mı var?',
      intro:
        'Abonelikle giriş yapın — kopyalanacak API anahtarı yok. OpenAmer tarayıcı girişini sizin için tam burada, uygulamada yürütür.',
      connected: 'Bağlı',
      collapse: 'Daralt',
      connectAnother: 'Başka bir sağlayıcı bağla',
      otherProviders: 'Diğer sağlayıcılar',
      disconnect: 'Bağlantıyı kes',
      disconnectInTerminal: 'Bağlantıyı kes (kaldırma komutunu terminalde çalıştırır)',
      removeConfirm: provider => `${provider} kaldırılsın mı?`,
      removeExternalGeneric: provider => `${provider} kendi CLI'sı tarafından yönetilir — oradan kaldırın.`,
      removeKeyManaged: provider => `${provider} bir API anahtarıyla yapılandırılmış. API Anahtarları'ndan kaldırın.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} bağlantısı kesilsin mi? Bu, kimlik bilgisini temizlemek için terminalde "${command}" komutunu çalıştırır.`,
      removeTerminalRunning: provider => `Terminalde ${provider} bağlantısı kesiliyor…`,
      removedTitle: 'Hesap kaldırıldı',
      removedMessage: provider => `${provider} kaldırıldı.`,
      failedRemove: provider => `${provider} kaldırılamadı`,
      noProviderKeys: 'Kullanılabilir sağlayıcı API anahtarı yok.',
      searchKeys: 'Sağlayıcı ara…',
      noKeysMatch: 'Aramanızla eşleşen sağlayıcı yok.',
      localEndpoint: {
        title: 'Yerel / özel uç nokta',
        description:
          "OpenAmer'ı OpenAI uyumlu herhangi bir uç noktaya yönlendirin (Zyphra, vLLM, llama.cpp, Ollama vb.)."
      },
      loading: 'Sağlayıcılar yükleniyor...'
    },
    sessions: {
      loading: 'Arşivlenmiş oturumlar yükleniyor…',
      archivedTitle: 'Arşivlenmiş oturumlar',
      archivedIntro:
        'Arşivlenmiş sohbetler kenar çubuğunda gizlenir ancak tüm mesajlarını korur. Arşivlemek için kenar çubuğunda bir sohbete Ctrl/⌘-tıklayın.',
      emptyArchivedTitle: 'Arşivlenmiş öğe yok',
      emptyArchivedDesc: 'Burada gizlemek için bir sohbeti arşivleyin.',
      unarchive: 'Arşivden çıkar',
      deletePermanently: 'Kalıcı olarak sil',
      messages: count => `${count} ${count === 1 ? 'mesaj' : 'mesajlar'}`,
      restored: 'Geri yüklendi',
      deleteConfirm: title => `"${title}" kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`,
      autoArchiveTitle: 'Eski sohbetleri otomatik arşivle',
      autoArchiveDesc:
        'Bir süredir dokunmadığınız sohbetleri otomatik olarak arşivleyin. Sabitlenmiş sohbetler asla arşivlenmez ve hiçbir şey silinmez — arşivlenen sohbetler yalnızca buraya taşınır.',
      autoArchiveDaysLabel: 'Arşivle',
      autoArchiveDaysUnit: 'gün işlem yoksa',
      autoArchiveFailed: 'Otomatik arşiv güncellenemedi',
      defaultDirTitle: 'Varsayılan proje dizini',
      defaultDirDesc:
        'Yeni oturumlar, başka bir klasör seçmezseniz bu klasörde başlar. Ev dizininizi kullanmak için boş bırakın.',
      defaultDirUpdated: 'Varsayılan proje dizini güncellendi — etkili olması için yeni bir sohbet başlatın (Ctrl/⌘+N)',
      defaultsTo: label => `Varsayılan: ${label}.`,
      change: 'Değiştir',
      choose: 'Seç',
      clear: 'Temizle',
      notSet: 'Ayarlanmadı',
      failedLoad: 'Arşivlenmiş oturumlar yüklenemedi',
      unarchiveFailed: 'Arşivden çıkarma başarısız',
      deleteFailed: 'Silme başarısız',
      updateDirFailed: 'Varsayılan dizin güncellenemedi',
      clearDirFailed: 'Varsayılan dizin temizlenemedi'
    },
    toolsets: {
      loadingConfig: 'Yapılandırma yükleniyor',
      savedTitle: 'Kimlik bilgisi kaydedildi',
      savedMessage: key => `${key} güncellendi.`,
      removedTitle: 'Kimlik bilgisi kaldırıldı',
      removedMessage: key => `${key} kaldırıldı.`,
      failedSave: key => `${key} kaydedilemedi`,
      failedRemove: key => `${key} kaldırılamadı`,
      failedReveal: key => `${key} gösterilemedi`,
      removeConfirm: key => `.env dosyasından ${key} kaldırılsın mı?`,
      set: 'Ayarlı',
      notSet: 'Ayarlı değil',
      selectedTitle: 'Sağlayıcı seçildi',
      selectedMessage: provider => `${provider} artık etkin.`,
      failedSelect: provider => `${provider} seçilemedi`,
      failedLoad: 'Araç yapılandırması yüklenemedi',
      noProviderOptions: 'Bu araç setinde sağlayıcı seçenekleri yok — etkinleştirin, mevcut kurulumunuzla çalışır.',
      noProviders: 'Bu araç seti için şu anda sağlayıcı yok.',
      ready: 'Hazır',
      needsSignIn: 'Giriş gerekli',
      needsSetup: 'Kurulum gerekli',
      openamerIncluded: "OpenAmer aboneliğine dahildir — etkinleştirmek için OpenAmer Portal'da oturum açın.",
      openamerAuthNeededTitle: "OpenAmer Portal'da oturum açın",
      openamerAuthNeededMessage: provider =>
        `${provider} kaydedildi ancak OpenAmer Portal'da oturum açana kadar etkinleşmeyecek.`,
      openamerAuthSignIn: 'Oturum aç',
      openamerAuthDoneTitle: 'OpenAmer Portal bağlandı',
      openamerAuthDoneMessage: 'Abonelik arka uçlarınız artık etkin.',
      openamerAuthFailed: 'OpenAmer Portal oturum açma tamamlanmadı',
      noApiKeyRequired: 'API anahtarı gerekli değil.',
      postSetupHint: step =>
        `Bu arka uç tek seferlik kurulum gerektirir (${step}). Bu makinede çalışır — birkaç dakika sürebilir.`,
      postSetupInstalledHint: 'Kuruldu. Yalnızca bir sorun varsa kurulumu yeniden çalıştırın.',
      postSetupRun: 'Kurulumu çalıştır',
      postSetupRerun: 'Kurulumu yeniden çalıştır',
      postSetupInstalled: 'Kuruldu',
      postSetupRunning: 'Kuruluyor…',
      postSetupStarting: 'Başlatılıyor…',
      postSetupCompleteTitle: 'Kurulum tamamlandı',
      postSetupCompleteMessage: step => `${step} kuruldu.`,
      postSetupErrorTitle: 'Kurulum hatalarla tamamlandı',
      postSetupErrorMessage: step => `${step} günlüğünü kontrol edin.`,
      postSetupFailed: step => `${step} kurulumu çalıştırılamadı`,
      webSearchActive: backend => `Ara: ${backend}`,
      webExtractActive: backend => `Çıkar: ${backend}`,
      webCapabilityUnset: 'ayarlanmadı',
      webUseForSearch: 'Arama için kullan',
      webUseForExtract: 'Çıkarma için kullan',
      webUsedForSearch: 'Arama arka ucu',
      webUsedForExtract: 'Çıkarma arka ucu',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} artık web ${capability} öğesini işliyor.`,
      failedSelectCapability: provider => `${provider} ayarlanamadı`,
      loadingModels: 'Model kataloğu yükleniyor...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modeller'}`,
      modelInUse: 'Kullanımda',
      modelDefault: 'varsayılan',
      modelInactiveHint: 'Modelini değiştirmek için önce bu arka ucu seçin.',
      modelSelectedTitle: 'Model seçildi',
      modelSelectedMessage: model => `${model} yeni oturumlar için geçerli.`,
      failedSelectModel: model => `${model} seçilemedi`,
      terminalBackend: {
        sectionTitle: 'Çalıştırma arka ucu',
        loading: 'Çalıştırma arka uçları denetleniyor…',
        failedLoad: 'Terminal arka uçları yüklenemedi',
        ready: 'Hazır',
        needsSetup: 'Kurulum gerekli',
        unavailable: 'Kullanılamıyor',
        inUse: 'Kullanımda',
        selectedTitle: 'Arka uç seçildi',
        selectedMessage: backend =>
          `Terminal komutları artık ${backend} üzerinden çalışır. Yeni oturumlar için geçerlidir.`,
        failedSelect: backend => `${backend} seçilemedi`,
        needsSetupHint: 'Bu arka ucu şimdi seçebilirsiniz — kurulum tamamlanmadan komutlar çalışmaz.'
      }
    },
    customEndpoints: {
      title: 'Özel Uç Noktalar',
      delete: 'Uç noktayı sil',
      emptyTitle: 'Özel uç nokta yok',
      emptyDesc: 'Aşağıya OpenAI uyumlu bir uç nokta ekleyin.',
      providerId: 'Sağlayıcı Kimliği',
      endpointUrl: "Uç Nokta URL'si",
      defaultModel: 'Varsayılan Model',
      apiKey: 'API Anahtarı',
      useForNewChats: 'Yeni sohbetlerde kullan',
      discover: 'Modelleri keşfet',
      newEndpoint: 'Yeni uç nokta'
    },
    computerUse: {
      checking: 'Bilgisayar Kullanımı durumu denetleniyor…',
      installHint: 'Bu makineyi yönetmek için aşağıdan cua-driver arka ucunu yükleyin.',
      screenRecording: 'Ekran Kaydı',
      driverHealth: 'Sürücü durumu',
      ready: 'Bilgisayar Kullanımı hazır. Aracıdan bir uygulamayı yakalamasını ve tıklamalar yapmasını isteyin.'
    },
    uninstall: {
      dangerZone: 'Tehlikeli bölge',
      confirm: 'Kaldırmayı onayla',
      action: "OpenAmer'i kaldır",
      guiTitle: "Yalnızca Sohbet GUI'sini kaldır",
      guiDesc: 'Bu masaüstü uygulamasını kaldırın. OpenAmer aracısı, yapılandırmanız ve sohbetleriniz kalır.',
      guiConsequence: "masaüstü Sohbet GUI'si (bu uygulama ve verileri)",
      liteTitle: 'GUI + aracıyı kaldır, verilerim kalsın',
      liteDesc:
        'Uygulamayı ve OpenAmer aracısını kaldırın; ancak ileride yeniden kurulum için yapılandırma, sohbetler ve gizli bilgileri saklayın.',
      liteConsequence: "Sohbet GUI'si ve OpenAmer aracısı (yapılandırma, sohbetler ve gizli bilgiler saklanır)",
      fullTitle: 'Her şeyi kaldır',
      fullDesc:
        'Uygulamayı, aracıyı ve tüm kullanıcı verilerini kaldırın - yapılandırma, sohbetler, zamanlanmış görevler, gizli bilgiler, günlükler.',
      fullConsequence:
        "HER ŞEY - Sohbet GUI'si, OpenAmer aracısı ve tüm yapılandırmanız, sohbetleriniz, gizli bilgileriniz ve günlükleriniz"
    },
    billingUi: {
      threshold: 'Eşik',
      thresholdAria: 'Otomatik yeniden doldurma eşiği',
      reloadTo: 'Yeniden yüklemek için',
      reloadToAria: 'Otomatik doldurma hedef tutarı',
      turnOffQuestion: 'Otomatik doldurma kapatılsın mı?',
      turnOff: 'Kapat',
      disable: 'Devre dışı bırak',
      openVerification: 'Doğrulama sayfasını aç',
      dismiss: 'Yoksay',
      waiting: 'Doğrulama bağlantısı bekleniyor…',
      verifyToContinue: 'Devam etmek için doğrula',
      openPortal: 'Portalı aç',
      currentPlan: 'Mevcut plan',
      scheduled: 'Planlandı',
      downgrade: 'Alt plana geç',
      backToBilling: 'Faturalandırmaya dön',
      plans: 'Planlar',
      noPlans: 'Şu anda geçilebilecek plan yok.',
      tryAgain: 'Tekrar dene'
    },
    memoryProvider: {
      loadFailed: error => `Bellek sağlayıcısı ayarları yüklenemedi: ${error}`,
      retry: 'Yeniden dene',
      loading: 'Bellek sağlayıcısı ayarları yükleniyor...',
      settingsTitle: label => `${label} ayarları`,
      pillSet: label => `${label} ayarlandı`,
      pillUnset: label => `${label} ayarlanmadı`,
      fullConfig: 'Tam yapılandırma…'
    }
  },
  skills: {
    tabSkills: 'Yetenekler',
    tabToolsets: 'Araçlar',
    tabMcp: 'MCP',
    tabHub: "Hub'a Göz At",
    all: 'Tümü',
    searchSkills: 'Yetenek ara...',
    searchToolsets: 'Araç ara...',
    refresh: 'Yetenekleri yenile',
    refreshing: 'Yetenekler yenileniyor',
    loading: 'Yetenekler yükleniyor...',
    noSkillsTitle: 'Yetenek bulunamadı',
    noSkillsDesc: 'Daha geniş bir arama veya farklı bir kategori deneyin.',
    noToolsetsTitle: 'Araç seti bulunamadı',
    noToolsetsDesc: 'Daha geniş bir arama sorgusu deneyin.',
    noDescription: 'Açıklama yok.',
    configured: 'Yapılandırıldı',
    needsKeys: 'Anahtar gerekli',
    visionModelHint:
      'Görüntü, yardımcı model yapılandırmanızı kullanır — görüntü işleyebilen model orada seçilir, burada sağlayıcı başına değil.',
    visionModelLink: "Görüntü modelini Ayarlar → Modeller'de seçin",
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} araç seti etkin`,
    configureToolset: label => `${label} yapılandır`,
    toggleToolset: label => `${label} araç setini aç/kapat`,
    skillsLoadFailed: 'Beceriler yüklenemedi',
    toolsetsRefreshFailed: 'Araç setleri yenilenemedi',
    skillEnabled: 'Beceri etkinleştirildi',
    skillDisabled: 'Beceri devre dışı bırakıldı',
    toolsetEnabled: 'Araç seti etkinleştirildi',
    toolsetDisabled: 'Araç seti devre dışı bırakıldı',
    appliesToNewSessions: name => `${name} yeni oturumlar için geçerlidir.`,
    failedToUpdate: name => `${name} güncellenemedi`,
    sortMostUsed: 'En çok kullanılan',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ En çok kullanılan',
    sortLeastUsedAsc: '↑ En az kullanılan',
    enableAll: 'Tümünü etkinleştir',
    disableAll: 'Tümünü devre dışı bırak',
    disableUnused: 'Kullanılmayanları devre dışı bırak',
    bulkUpdated: count => `Yeni oturumlar için ${count} ${count === 1 ? 'öğe' : 'öğeler'} güncellendi.`,
    bulkNoChange: 'Değiştirilecek bir şey yok.',
    usageCount: count => `${count}× kullanıldı`,
    provenance: {
      agent: 'Öğrenildi',
      bundled: 'Yerleşik',
      hub: 'Merkez'
    },
    emptyNoneFound: noun => `${noun} bulunamadı`,
    emptyNothingMatches: query => `“${query}” ile eşleşen bir şey yok.`,
    emptyNoneAvailable: noun => `Henüz ${noun} yok.`,
    changesApplyNewSessions: 'Değişiklikler yeni oturumlara uygulanır.',
    skillUpdated: 'Beceri güncellendi',
    edit: 'Düzenle',
    archive: 'Arşivle',
    skillArchivedTitle: 'Beceri arşivlendi',
    skillArchivedMessage: 'openamer curator restore ile geri yüklenebilir.',
    hub: {
      searchPlaceholder: 'Beceri merkezinde ara',
      search: 'Ara',
      searching: 'Aranıyor...',
      connectingHubs: 'Beceri merkezlerine bağlanılıyor...',
      connectedHubs: 'Bağlı merkezler:',
      featured: 'Öne çıkan beceriler',
      landingHint:
        'Resmi dizin, GitHub ve topluluk kaynaklarından yüklenebilir becerilere göz atmak için merkezde arayın.',
      noResults: 'Merkezde eşleşen beceri bulunamadı.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'sonuç' : 'sonuçlar'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Zaman aşımı: ${sources}`,
      installed: 'Kurulu',
      install: 'Kur',
      installing: 'Kuruluyor...',
      uninstall: 'Kaldır',
      uninstalling: 'Kaldırılıyor...',
      updateAll: 'Kurulu sürümü güncelle',
      updating: 'Güncelleniyor...',
      preview: 'Önizle',
      scan: 'Tara',
      scanning: 'Taranıyor...',
      close: 'Kapat',
      files: 'Dosyalar',
      noReadme: 'Bu becerinin SKILL.md önizlemesi yok.',
      trust: {
        builtin: 'yerleşik',
        trusted: 'güvenilir',
        community: 'topluluk'
      },
      verdictSafe: 'Güvenli',
      verdictCaution: 'Dikkat',
      verdictDangerous: 'Tehlikeli',
      policyAllow: 'Yüklemeye izin var',
      policyAsk: 'Yüklemeden önce gözden geçir',
      policyBlock: 'Yükleme politikayla engellendi',
      findings: count => `${count} ${count === 1 ? 'bulgu' : 'bulgular'}`,
      noFindings: 'Güvenlik bulgusu yok.',
      installStarted: name => `${name} yükleniyor...`,
      uninstallStarted: name => `${name} kaldırılıyor...`,
      updateStarted: 'Yüklü beceriler güncelleniyor...',
      actionFailed: 'Beceri işlemi başarısız',
      actionLog: 'İşlem günlüğü',
      loadFailed: 'Beceri merkezi yüklenemedi',
      previewFailed: 'Beceri önizlemesi başarısız',
      scanFailed: 'Güvenlik taraması başarısız',
      searchFailed: 'Merkez araması başarısız'
    },
    tabPlugins: 'Eklentiler',
    searchPlugins: 'Eklentileri ara...',
    pluginsCount: n => `${n} eklenti`,
    pluginsEmptyTitle: 'Eklenti bulunamadı',
    pluginsEmptyDesc: 'Yukarıdaki bir Git deposundan yükleyin — ajan eklentileri etkinleştirilene kadar pasif kalır.',
    pluginsNoMatch: 'Bu aramayla eşleşen eklenti yok',
    pluginsLoadFailed: 'Eklentiler yüklenemedi',
    pluginsInstall: 'Yükle',
    pluginsInstallOk: name => `"${name}" eklentisi yüklendi`,
    pluginsInstallFailed: 'Yükleme başarısız',
    pluginsInstallPlaceholder: 'sahip/depo veya https://github.com/sahip/depo',
    pluginsRescan: 'Yeniden tara',
    pluginsRescanFailed: 'Yeniden tarama başarısız',
    pluginsStatusDisabled: 'devre dışı',
    pluginsStatusEnabled: 'etkin',
    pluginsSearchFailed: 'GitHub araması başarısız',
    pluginsDiscoverAction: query => `GitHub'da "${query}" ara`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin etiketli depo: "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub'da "${query}" için bir şey bulunamadı — arama yalnızca openamer-plugin etiketine sahip depoları bulur ve kimlik doğrulanmamış GitHub aramaları hız sınırına tabidir. Bunun yerine yukarıya tam bir sahip/depo girin.`,
    pluginsStatusInactive: 'pasif',
    pluginsToggleFailed: 'Eklenti durumu değiştirilemedi'
  },
  starmap: {
    title: 'Bellek Grafiği',
    subtitle: (nodes, clusters) => `${nodes} beceri, ${clusters} kategoride`,
    close: 'Bellek grafiğini kapat',
    refresh: 'Yenile',
    memory: 'Bellek',
    filterAll: 'Tümü',
    filterUsed: 'Kullanılan',
    filterLearned: 'Öğrenilen',
    viewGraph: 'Grafik',
    loadFailed: 'Bellek grafiği yüklenemedi',
    loading: 'Yükleniyor…',
    emptyTitle: 'Henüz bir şey öğrenilmedi',
    emptyDesc: 'OpenAmer işiniz için beceriler ve bellekler oluşturdukça burada görünürler.',
    share: 'Haritayı paylaş',
    shareHint:
      'Bu haritayı paylaşmak için kodu kopyalayın ya da yüklemek için kod yapıştırın. Yalnızca düzeni içerir, bellek veya beceri metninizi değil.',
    shareTitle: 'Haritayı içe / dışa aktar',
    sharePlaceholder: 'Harita kodu yapıştır…',
    copy: 'Harita kodunu kopyala',
    copied: 'Kopyalandı!',
    importMap: 'Harita içe aktar',
    importBtn: 'Yükle',
    importEmpty: 'Yüklemek için harita kodu yapıştır.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'düğüm' : 'düğümler'} içeren bir harita yüklendi.`,
    importedBadge: 'içe aktarılan harita',
    resetToMine: 'Haritama dön'
  },
  agents: {
    close: 'Ajanları kapat',
    title: 'Ağaç oluştur',
    subtitle: 'Geçerli tur için canlı alt ajan etkinliği.',
    emptyTitle: 'Canlı alt ajan yok',
    emptyDesc: 'Bir tur işi devrettiğinde, alt ajanlar ilerlemelerini burada canlı akıtır.',
    running: 'Çalışıyor',
    failed: 'Başarısız',
    done: 'Tamamlandı',
    streaming: 'Akış',
    files: 'Dosyalar',
    moreFiles: count => `+${count} dosya daha`,
    delegation: index => `Delegasyon ${index}`,
    workers: count => `${count} çalışan`,
    workersActive: count => `${count} etkin`,
    agentsCount: count => `${count} ${count === 1 ? 'ajan' : 'ajanlar'}`,
    activeCount: count => `${count} etkin`,
    failedCount: count => `${count} başarısız`,
    toolsCount: count => `${count} araç`,
    filesCount: count => `${count} dosya`,
    updatedAgo: age => `güncellendi ${age}`,
    ageNow: 'şimdi',
    ageSeconds: seconds => `${seconds} sn önce`,
    ageMinutes: minutes => `${minutes} dk önce`,
    ageHours: hours => `${hours} sa önce`,
    ageDays: days => `${days} gün önce`,
    durationSeconds: seconds => `${seconds} sn`,
    durationMinutes: (minutes, seconds) => `${minutes} dk ${seconds} sn`,
    tokens: value => `${value} jeton`
  },
  commandCenter: {
    close: 'Komut merkezini kapat',
    paletteTitle: 'Komut paleti',
    back: 'Geri',
    searchPlaceholder: 'Oturum, görünüm ve eylem ara',
    goTo: 'Git',
    goToSession: 'Oturuma git',
    branches: 'Dallar',
    commands: 'Komutlar',
    startInBranch: branch => `${branch} içinde yeni konuşma`,
    commandCenter: 'Komut Merkezi',
    appearance: 'Görünüm',
    settings: 'Ayarlar',
    changeTheme: 'Temayı değiştir',
    changeColorMode: 'Renk modunu değiştir…',
    pets: {
      title: 'Evcil hayvanlar',
      placeholder: 'Evcil hayvan ara…',
      loading: 'Petdex galerisi yükleniyor…',
      error: 'Petdex galerisine ulaşılamadı.',
      staleBackend: "Evcil hayvanlar için OpenAmer'i yeniden başlatın — arka uç bu özellikten eski.",
      empty: 'Eşleşen evcil hayvan yok.',
      turnOff: 'Kapat',
      turnOn: 'Aç',
      installed: 'Yüklü',
      generatedTag: 'Oluşturuldu',
      adoptFailed: 'Bu evcil hayvan sahiplenilemedi.',
      toggleFailed: 'Evcil hayvan açılıp kapatılamadı.',
      noneAvailable: 'Kullanılabilir evcil hayvan yok — kurmak için aşağıdan birini seçin.'
    },
    generatePet: {
      title: 'Evcil hayvan oluştur',
      placeholder: 'Oluşturmak için bir evcil hayvan tarif edin…',
      promptHint: "Bir açıklama yazın, dört görünüm taslağı için Enter'a basın.",
      readyHint: "Açıklamanızdan dört görünüm taslağı için Enter'a basın.",
      generate: 'Oluştur',
      generating: 'Oluşturuluyor…',
      retry: 'Yeniden dene',
      hatch: 'Yumurtadan çıkar',
      spawning: 'Doğuyor…',
      hatching: 'Evcil hayvanınız yumurtadan çıkıyor…',
      hatchingSub: 'Canlandırılıyor…',
      hatched: 'Yumurtadan çıktı!',
      hatchRow: (_state, done, total) => `Kare ${done} / ${total} çiziliyor…`,
      hatchComposing: 'Parçalar birleştiriliyor…',
      hatchSaving: 'Az kaldı…',
      namePlaceholder: 'Evcil hayvanı adlandır',
      staleBackend: "Evcil hayvan oluşturmak için OpenAmer'ı güncelleyin.",
      backgroundHint: 'Bunu kapatabilirsiniz — tamamlandığında OpenAmer size bildirecek.',
      slowProviderHint: 'Bu birkaç dakika sürebilir',
      remix: 'Remiks',
      remixConfirmTitle: 'Bu görünümü çeşitle?',
      remixConfirmBody: 'Bu, bunu başlangıç noktası alarak yeni taslaklar oluşturur. Birkaç dakika sürebilir.',
      genericError: 'Oluşturma başarısız oldu — tekrar deneyin veya bir öneri seçin.',
      referenceImageTooLarge: 'Referans görseli çok büyük. 16 MB altında bir görsel kullanın.',
      referenceImageInvalid: 'Bu referans görseli okunamadı. PNG, JPG, WebP veya GIF deneyin.',
      adopt: 'Benimse',
      startOver: 'Baştan başla'
    },
    installTheme: {
      title: 'Tema yükle…',
      pageTitle: 'Tema yükle',
      placeholder: "VS Code Marketplace'te ara...",
      loading: "Marketplace'te aranıyor...",
      error: "Marketplace'e ulaşılamadı.",
      empty: 'Eşleşen tema yok.',
      install: 'Yükle',
      installing: 'Yükleniyor...',
      installed: 'Yüklendi',
      installs: count => `${count} yükleme`
    },
    settingsFields: 'Ayar alanları',
    mcpServers: 'MCP sunucuları',
    archivedChats: 'Arşivlenmiş sohbetler',
    sections: {
      maintenance: 'Bakım',
      sessions: 'Oturumlar',
      system: 'Sistem',
      usage: 'Kullanım'
    },
    sectionDescriptions: {
      maintenance: 'Tanılama, yedeklemeler, küratör ve bellek verileri',
      sessions: 'Oturumları arayın ve yönetin',
      system: 'Durum, günlükler ve sistem eylemleri',
      usage: 'Zaman içinde token, maliyet ve beceri etkinliği'
    },
    nav: {
      newChat: {
        title: 'Yeni oturum',
        detail: 'Yeni bir oturum başlatın'
      },
      settings: {
        title: 'Ayarlar',
        detail: 'OpenAmer masaüstünü yapılandırın'
      },
      skills: {
        title: 'Yetenekler',
        detail: 'Beceriler, araçlar ve MCP sunucuları'
      },
      messaging: {
        title: 'Mesajlaşma',
        detail: 'Telegram, Slack, Discord ve daha fazlasını ayarlayın'
      },
      artifacts: {
        title: 'Yapıtlar',
        detail: 'Oluşturulan çıktılara göz atın'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Oturumlar paneli',
        detail: 'Oturumları ara, sabitle ve yönet'
      },
      system: {
        title: 'Sistem paneli',
        detail: 'Ağ geçidi durumu, günlükler, yeniden başlatma/güncelleme'
      },
      usage: {
        title: 'Kullanım paneli',
        detail: 'Token, maliyet ve beceri etkinliği'
      }
    },
    providerNavigate: 'Gezin',
    providerSessions: 'Oturumlar',
    refresh: 'Yenile',
    refreshing: 'Yenileniyor...',
    noResults: 'Eşleşen sonuç bulunamadı.',
    pinSession: 'Oturumu sabitle',
    unpinSession: 'Oturum sabitlemeyi kaldır',
    exportSession: 'Oturumu dışa aktar',
    deleteSession: 'Oturumu sil',
    noSessions: 'Henüz oturum yok.',
    gatewayRunning: 'Mesajlaşma ağ geçidi çalışıyor',
    gatewayStopped: 'Mesajlaşma ağ geçidi durduruldu',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Etkin oturumlar ${count}`,
    restartGateway: 'Ağ geçidini yeniden başlat',
    gatewayRestartFailed: 'Ağ geçidi yeniden başlatılamadı.',
    updateOpenAmer: "OpenAmer'ı güncelle",
    actionRunning: 'çalışıyor',
    actionDone: 'tamamlandı',
    actionFailed: 'başarısız',
    actionStartedWaiting: 'İşlem başlatıldı, durum bekleniyor...',
    loadingStatus: 'Durum yükleniyor...',
    recentLogs: 'Son günlükler',
    noLogs: 'Henüz günlük yüklenmedi.',
    days: count => `${count}g`,
    statSessions: 'Oturumlar',
    statApiCalls: 'API çağrıları',
    statTokens: 'Token giriş/çıkış',
    statCost: 'Tahmini maliyet',
    actualCost: cost => `gerçekleşen ${cost}`,
    loadingUsage: 'Kullanım yükleniyor...',
    noUsage: period => `Son ${period} günde kullanım yok.`,
    retry: 'Yeniden dene',
    dailyTokens: 'Günlük tokenlar',
    input: 'giriş',
    output: 'çıktı',
    noDailyActivity: 'Günlük etkinlik yok.',
    topModels: 'En çok kullanılan modeller',
    noModelUsage: 'Henüz model kullanımı yok.',
    topSkills: 'En çok kullanılan beceriler',
    noSkillActivity: 'Henüz beceri etkinliği yok.',
    actions: count => `${count} işlem`,
    logFile: 'Günlük dosyası',
    logLevel: 'Seviye',
    logSearchPlaceholder: 'Günlük satırlarını filtrele...',
    maintenance: {
      runOps: 'Tanılama',
      doctor: 'Doktoru çalıştır',
      doctorDesc: 'Kurulumu, yapılandırmayı ve sağlayıcıları denetle',
      securityAudit: 'Güvenlik denetimi',
      securityAuditDesc: 'Yapılandırma ve becerileri riskli ayarlar için tara',
      backup: 'Yedek oluştur',
      backupDesc: 'Yapılandırma, anılar, beceriler ve oturumları sıkıştır',
      debugShare: 'Hata ayıklama paylaşımı',
      debugShareDesc:
        'Sansürlenmiş rapor + günlükleri yükle, paylaşılabilir bağlantılar al (6 saatte otomatik silinir)',
      debugShareRunning: 'Hata ayıklama raporu yükleniyor...',
      debugShareLinks: 'Paylaşım bağlantıları',
      debugShareFailed: 'Hata ayıklama paylaşımı başarısız',
      copyLink: 'Bağlantıyı kopyala',
      linkCopied: 'Bağlantı kopyalandı',
      curator: 'Beceri küratörü',
      curatorDesc: 'Ajan tarafından oluşturulmuş eski becerileri arşivleyen arka plan incelemesi',
      curatorPaused: 'Duraklatıldı',
      curatorActive: 'Etkin',
      curatorDisabled: 'Devre dışı',
      curatorLastRun: when => `Son çalışma ${when}`,
      curatorNeverRan: 'Hiç çalışmadı',
      pause: 'Duraklat',
      resume: 'Devam ettir',
      runNow: 'Şimdi çalıştır',
      memoryData: 'Bellek verileri',
      memoryDataDesc: 'Her oturuma enjekte edilen yerleşik bellek dosyaları',
      memoryProvider: name => `Etkin sağlayıcı: ${name}`,
      builtinMemory: 'yerleşik',
      memoryFile: 'Ajan belleği (MEMORY.md)',
      userFile: 'Kullanıcı profili (USER.md)',
      bytes: size => size,
      empty: 'boş',
      resetMemory: 'Belleği sıfırla',
      resetUser: 'Profili sıfırla',
      resetAll: 'İkisini de sıfırla',
      resetConfirm: target => `${target} silinsin mi? Bu işlem geri alınamaz.`,
      resetDone: files => `${files} silindi.`,
      resetFailed: 'Bellek sıfırlama başarısız',
      actionStarted: name => `${name} başlatıldı — günlük izleniyor...`,
      actionFailed: name => `${name} başlatılamadı`,
      running: 'Çalışıyor...',
      viewLog: 'Eylem günlüğü'
    }
  },
  messaging: {
    search: 'Mesajlaşmada ara...',
    loading: 'Mesajlaşma platformları yükleniyor...',
    loadFailed: 'Mesajlaşma platformları yüklenemedi',
    states: {
      connected: 'Bağlandı',
      connecting: 'Bağlanıyor',
      disabled: 'Devre dışı',
      fatal: 'Hata',
      gateway_stopped: 'Mesajlaşma ağ geçidi durduruldu',
      not_configured: 'Kurulum gerekli',
      pending_restart: 'Yeniden başlatma gerekli',
      retrying: 'Yeniden deneniyor',
      startup_failed: 'Başlatma başarısız'
    },
    unknown: 'Bilinmiyor',
    hintPendingRestart: 'Bu değişikliği uygulamak için ağ geçidini durum çubuğundan yeniden başlatın.',
    hintGatewayStopped: 'Bağlanmak için ağ geçidini durum çubuğundan başlatın.',
    credentialsSet: 'Kimlik bilgileri ayarlandı',
    needsSetup: 'Kurulum gerekli',
    gatewayStopped: 'Mesajlaşma ağ geçidi durduruldu',
    getCredentials: 'Kimlik bilgilerinizi alın',
    openSetupGuide: 'Kurulum kılavuzunu aç',
    required: 'Gerekli',
    recommended: 'Önerilen',
    advanced: count => `Gelişmiş (${count})`,
    noTokenNeeded:
      'Bu platform burada token gerektirmez. Yukarıdaki kurulum kılavuzunu kullanın, sonra aşağıda etkinleştirin.',
    enabled: 'Etkin',
    disabled: 'Devre dışı',
    unsavedChanges: 'Kaydedilmemiş değişiklikler',
    saving: 'Kaydediliyor...',
    saveChanges: 'Değişiklikleri kaydet',
    saved: 'Kaydedildi',
    replaceValue: 'Mevcut değeri değiştir',
    openDocs: 'Belgeleri aç',
    clearField: key => `${key} temizle`,
    enableAria: name => `${name} etkinleştir`,
    disableAria: name => `${name} devre dışı bırak`,
    platformEnabled: name => `${name} etkin`,
    platformDisabled: name => `${name} devre dışı`,
    restartToApply: 'Bu değişiklik bir ağ geçidi yeniden başlatıldıktan sonra geçerli olur.',
    setupSaved: name => `${name} kurulumu kaydedildi`,
    restartToReconnect: 'Yeni kimlik bilgileri bir ağ geçidi yeniden başlatıldıktan sonra geçerli olur.',
    keyCleared: key => `${key} temizlendi`,
    setupUpdated: name => `${name} kurulumu güncellendi.`,
    failedUpdate: name => `${name} güncellenemedi`,
    failedSave: name => `${name} kaydedilemedi`,
    failedClear: key => `${key} temizlenemedi`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot belirteci',
        help: '@BotFather ile bir bot oluşturun, ardından size verdiği belirteci yapıştırın.',
        placeholder: 'Telegram bot belirtecini yapıştırın'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'İzin verilen Telegram kullanıcı kimlikleri',
        help: "Önerilir. @userinfobot'tan alınan virgülle ayrılmış sayısal kimlikler. Bu olmazsa herkes botunuza DM gönderebilir."
      },
      TELEGRAM_PROXY: {
        label: "Vekil sunucu URL'si",
        help: "Yalnızca Telegram'ın engellendiği ağlarda gereklidir."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot belirteci',
        help: "Discord Geliştirici Portalı'nda bir uygulama oluşturun, bir bot ekleyin ve ardından belirtecini yapıştırın."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'İzin verilen Discord kullanıcı kimlikleri',
        help: 'Önerilir. Virgülle ayrılmış Discord kullanıcı kimlikleri.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Yanıt stili',
        help: 'first, all veya off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tüm Discord kullanıcılarına izin ver',
        help: 'Yalnızca geliştirme için. Doğru olduğunda, herkes izin listesi olmadan bota DM gönderebilir.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Ana kanal kimliği',
        help: 'Botun proaktif mesajlar (cron çıktısı, hatırlatıcılar) gönderdiği kanal.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ana kanal adı',
        help: 'Günlüklerde ve durum çıktısında ana kanal için görünen ad.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tüm iMessage kullanıcılarına izin ver',
        help: 'Doğru olduğunda, BlueBubbles izin listesini atla.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tüm Mattermost kullanıcılarına izin ver'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ana kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tüm QQ kullanıcılarına izin ver'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ana kanalı',
        help: 'Cron teslimatı için varsayılan kanal veya grup.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ana kanal adı'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot belirteci',
        help: 'Slack uygulamanızı kurduktan sonra OAuth & Permissions bölümündeki bot belirtecini kullanın.',
        placeholder: 'Slack bot belirtecini yapıştır'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack uygulama belirteci',
        help: 'Socket Mode için gereken uygulama düzeyi belirtecini kullanın.',
        placeholder: 'Slack uygulama belirtecini yapıştır'
      },
      SLACK_ALLOWED_USERS: {
        label: 'İzin verilen Slack kullanıcı kimlikleri',
        help: 'Önerilir. Virgülle ayrılmış Slack kullanıcı kimlikleri.'
      },
      MATTERMOST_URL: {
        label: "Sunucu URL'si",
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot belirteci'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'İzin verilen kullanıcı kimlikleri',
        help: 'Önerilir. Virgülle ayrılmış Mattermost kullanıcı kimlikleri.'
      },
      MATRIX_HOMESERVER: {
        label: "Ana sunucu URL'si",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Erişim belirteci'
      },
      MATRIX_USER_ID: {
        label: 'Bot kullanıcı kimliği',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'İzin verilen Matrix kullanıcı kimlikleri',
        help: 'Önerilir. @user:server biçiminde virgülle ayrılmış kullanıcı kimlikleri.'
      },
      SIGNAL_HTTP_URL: {
        label: "Signal köprü URL'si",
        placeholder: 'http://127.0.0.1:8080',
        help: "Çalışan bir signal-cli REST köprüsünün URL'si."
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon numarası',
        help: 'signal-cli köprünüze kayıtlı numara.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'İzin verilen Signal kullanıcıları',
        help: 'Önerilir. Virgülle ayrılmış Signal tanımlayıcıları.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp köprüsünü etkinleştir',
        help: 'Aşağıdaki anahtar tarafından otomatik ayarlanır. İhtiyacınız olduğundan emin değilseniz dokunmayın.'
      },
      WHATSAPP_MODE: {
        label: 'Köprü modu'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'İzin verilen WhatsApp kullanıcıları',
        help: 'Önerilir. Virgülle ayrılmış telefon numaraları veya WhatsApp kimlikleri.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: "Webhook'ları ara...",
    loading: "Webhook'lar yükleniyor...",
    loadFailed: "Webhook'lar yüklenemedi",
    subscriptions: (count: number) => `Abonelikler (${count})`,
    hint: 'Alıcı çalışırken abonelik değişiklikleri anında yeniden yüklenir. Devre dışı abonelikler gelen olayları reddeder.',
    empty: 'Henüz webhook aboneliği yok.',
    disabledTitle: 'Webhook alıcısı devre dışı',
    disabledBody:
      "Webhook'lar kendi ağ geçidi platformlarıdır. Gelen HTTP olaylarını kabul etmek için burada etkinleştirin; sohbet kanalları yalnızca bir abonelik Telegram, Discord, Slack veya başka bir kanala ilettiğinde gerekir.",
    enable: "Webhook'ları etkinleştir",
    enabling: 'Etkinleştiriliyor...',
    enabled: (name: string) => `Etkin: "${name}"`,
    disabled: (name: string) => `Devre dışı: "${name}"`,
    enableRow: 'Etkinleştir',
    disableRow: 'Devre dışı bırak',
    delete: 'Sil',
    deleting: 'Siliniyor...',
    deleted: 'Web kancası silindi',
    deleteTitle: 'Web kancasını sil',
    deleteDescPrefix: 'Bu, şunu kalıcı olarak kaldıracak: ',
    deleteDescSuffix: '. Bu geri alınamaz.',
    deleteFailed: (name: string) => `"${name}" silinemedi`,
    toggleFailed: (name: string) => `"${name}" güncellenemedi`,
    newSubscription: 'Yeni abonelik',
    restarting: 'Ağ geçidi yeniden başlatılıyor...',
    restartNeeded:
      'Web kancaları etkin, ancak alıcının çevrimiçi olabilmesi için ağ geçidinin hâlâ yeniden başlatılması gerekiyor.',
    restartGateway: 'Ağ geçidini yeniden başlat',
    restartingGateway: 'Yeniden başlatılıyor...',
    restartFailed: (detail: string) => `Ağ geçidi yeniden başlatılamadı${detail}`,
    enabledRestarting: 'Web kancaları etkin; ağ geçidi yeniden başlatılıyor...',
    all: '(tümü)',
    deliverOnly: 'yalnızca teslim et',
    createdTitle: 'Abonelik oluşturuldu',
    createdSecretHint: 'Gizli anahtarı şimdi kopyalayın — yalnızca bir kez gösterilir.',
    webhookUrl: "Web kancası URL'si",
    secretOnce: 'Gizli anahtar (bir kez gösterilir)',
    done: 'Bitti',
    fieldName: 'Ad',
    fieldNamePlaceholder: 'örn. github-push',
    fieldDescription: 'Açıklama',
    fieldDescriptionPlaceholder: "Bu webhook'un ne yaptığı (isteğe bağlı)",
    fieldEvents: 'Olaylar',
    fieldEventsPlaceholder: 'virgülle ayrılmış, tümü için boş bırakın',
    fieldSkills: 'Yetenekler',
    fieldSkillsPlaceholder: 'virgülle ayrılmış yetenek adları (isteğe bağlı)',
    fieldDeliver: 'Teslim edilecek yer',
    fieldDeliverOnly: 'Yalnızca yükü teslim et',
    fieldPrompt: 'İstem',
    fieldPromptPlaceholder: 'Bu webhook tetiklendiğinde ajan için talimatlar (isteğe bağlı)',
    nameRequired: 'Ad gerekli',
    create: 'Oluştur',
    creating: 'Oluşturuluyor...',
    created: 'Oluşturuldu',
    createFailed: (detail: string) => `Oluşturulamadı: ${detail}`,
    copy: 'Kopyala',
    deliverOptions: {
      log: 'Günlük',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-posta',
      github_comment: 'GitHub yorumu'
    }
  },
  profiles: {
    close: 'Profilleri kapat',
    nameHint: 'Küçük harf, rakam, tire ve alt çizgi. Harf veya rakamla başlamalı.',
    title: 'Profiller',
    count: count => `${count} ${count === 1 ? 'profil' : 'profiller'}`,
    search: 'Profil ara...',
    loading: 'Profiller yükleniyor...',
    newProfile: 'Yeni profil',
    allProfiles: 'Tüm profiller',
    showAllProfiles: 'Tüm profilleri göster',
    switchToProfile: name => `${name} profiline geç`,
    manageProfiles: 'Profilleri yönet…',
    actionsFor: name => `${name} için işlemler`,
    color: 'Renk…',
    colorFor: name => `${name} için renk`,
    setColor: color => `${color} rengini ayarla`,
    autoColor: 'Otomatik',
    noProfiles: 'Henüz profil yok.',
    selectPrompt: 'Ayrıntılarını görmek için bir profil seçin.',
    refresh: 'Profilleri yenile',
    refreshing: 'Profiller yenileniyor',
    default: 'varsayılan',
    skills: count => `${count} ${count === 1 ? 'beceri' : 'beceriler'}`,
    env: 'ortam',
    defaultBadge: 'Varsayılan',
    rename: 'Yeniden adlandır',
    renameMenu: 'Yeniden adlandır…',
    editSoul: 'SOUL.md dosyasını düzenle…',
    copySetup: 'Kurulumu kopyala',
    copying: 'Kopyalanıyor...',
    modelLabel: 'Model',
    skillsLabel: 'Beceriler',
    notSet: 'Ayarlanmadı',
    soulDesc: 'Bu profile gömülü sistem istemi ve kişilik talimatları.',
    soulOptional: 'isteğe bağlı',
    soulPlaceholder: mode => `Bu profil için sistem istemi / kişilik.
${mode} varsayılanını korumak için boş bırakın.`,
    soulPlaceholderCloned: 'klonlandı',
    soulPlaceholderEmpty: 'boş',
    unsavedChanges: 'Kaydedilmemiş değişiklikler',
    loadingSoul: 'SOUL.md yükleniyor...',
    emptySoul: 'Boş SOUL.md — personayı yazmaya başlayın...',
    saving: 'Kaydediliyor...',
    saveSoul: 'SOUL.md Kaydet',
    deleteTitle: 'Profil silinsin mi?',
    deleteDescPrefix: 'Bu işlem ',
    deleteDescMid: ' profilini silecek ve ',
    deleteDescSuffix: ' dizinini kaldıracaktır. Bu işlem geri alınamaz.',
    deleting: 'Siliniyor...',
    createDesc: 'Profiller bağımsız OpenAmer ortamlarıdır: ayrı yapılandırma, yetenekler ve SOUL.md.',
    nameLabel: 'Ad',
    cloneFrom: 'Kopyala',
    cloneFromNone: 'Yok (boş)',
    cloneFromDesc: "Seçilen kaynak profilden yapılandırmayı, yetenekleri ve SOUL.md'yi kopyalar.",
    cloneFromDefault: 'Varsayılandan kopyala',
    cloneFromDefaultDesc: "Varsayılan profilinizden yapılandırmayı, yetenekleri ve SOUL.md'yi kopyalayın.",
    invalidName: hint => `Geçersiz isim. ${hint}`,
    nameRequired: 'İsim gereklidir.',
    creating: 'Oluşturuluyor...',
    createAction: 'Profil oluştur',
    renameTitle: 'Profili yeniden adlandır',
    renameDescPrefix: 'Yeniden adlandırma, profil dizinini ve şu konumdaki tüm sarmalayıcı betikleri günceller: ',
    renameDescSuffix: '.',
    newNameLabel: 'Yeni ad',
    renaming: 'Yeniden adlandırılıyor...',
    created: 'Profil oluşturuldu',
    renamed: 'Profil yeniden adlandırıldı',
    deleted: 'Profil silindi',
    setupCopied: 'Kurulum komutu kopyalandı',
    soulSaved: 'SOUL.md kaydedildi',
    failedLoad: 'Profiller yüklenemedi',
    failedDelete: 'Profil silinemedi',
    failedCopy: 'Kurulum komutu kopyalanamadı',
    failedLoadSoul: 'SOUL.md yüklenemedi',
    failedSaveSoul: 'SOUL.md kaydedilemedi',
    failedCreate: 'Profil oluşturulamadı',
    failedRename: 'Profil yeniden adlandırılamadı'
  },
  cron: {
    close: "Cron'u kapat",
    title: 'Zamanlanmış görevler',
    count: count => `${count} ${count === 1 ? 'iş' : 'işler'}`,
    search: 'Cron görevlerinde ara...',
    loading: 'Cron işleri yükleniyor...',
    states: {
      enabled: 'etkin',
      scheduled: 'planlandı',
      running: 'çalışıyor',
      paused: 'duraklatıldı',
      disabled: 'devre dışı',
      error: 'hata',
      completed: 'tamamlandı'
    },
    deliveryLabels: {
      local: 'Bu masaüstü',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-posta'
    },
    scheduleLabels: {
      daily: 'Günlük',
      weekdays: 'Hafta içi',
      weekly: 'Haftalık',
      monthly: 'Aylık',
      hourly: 'Saatlik',
      'every-15-minutes': 'Her 15 dakikada bir',
      custom: 'Özel'
    },
    scheduleHints: {
      daily: "Her gün 09:00'da",
      weekdays: "Pazartesi–Cuma 09:00'da",
      weekly: "Her Pazartesi 09:00'da",
      monthly: "Her ayın ilk günü 09:00'da",
      hourly: 'Her saatin başında',
      'every-15-minutes': 'Her 15 dakikada bir',
      custom: 'Cron sözdizimi veya doğal dil'
    },
    days: {
      '0': 'Pazar',
      '1': 'Pazartesi',
      '2': 'Salı',
      '3': 'Çarşamba',
      '4': 'Perşembe',
      '5': 'Cuma',
      '6': 'Cumartesi',
      '7': 'Pazar'
    },
    dayFallback: value => `gün ${value}`,
    everyDayAt: time => `Her gün saat ${time}`,
    weekdaysAt: time => `Hafta içi saat ${time}`,
    everyDayOfWeekAt: (day, time) => `Her ${day} saat ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Her ayın ${dayOfMonth}. günü saat ${time}`,
    topOfHour: 'Her saatin başında',
    everyHourAt: minute => `Her saat :${minute}`,
    newCron: 'Yeni cron',
    emptyDescNew:
      'Bir istemi cron ifadesine göre çalışacak şekilde zamanlayın. OpenAmer bunu çalıştırır ve sonuçları seçtiğiniz hedefe iletir.',
    emptyDescSearch: 'Daha geniş bir arama sorgusu deneyin.',
    emptyTitleNew: 'Henüz zamanlanmış görev yok',
    emptyTitleSearch: 'Eşleşme yok',
    last: 'Son:',
    next: 'Sonraki:',
    noRuns: 'Henüz çalıştırma yok',
    manage: 'Yönet',
    showRuns: 'Çalıştırmaları göster',
    hideRuns: 'Çalıştırmaları gizle',
    runHistory: 'Çalıştırma geçmişi',
    actionsFor: title => `${title} için işlemler`,
    actionsTitle: 'Cron görevi işlemleri',
    resume: "Cron'u devam ettir",
    pause: "Cron'u duraklat",
    resumeTitle: 'Devam ettir',
    pauseTitle: 'Duraklat',
    triggerNow: 'Şimdi tetikle',
    edit: "Cron'u düzenle",
    deleteTitle: 'Cron görevi silinsin mi?',
    deleteDescPrefix: 'Bu, ',
    deleteDescSuffix: ' kalıcı olarak kaldırılacak. Hemen tetiklenmeyi durduracak.',
    deleting: 'Siliniyor...',
    resumed: 'Cron devam ettirildi',
    paused: 'Cron duraklatıldı',
    triggered: 'Cron tetiklendi',
    deleted: 'Cron silindi',
    created: 'Cron oluşturuldu',
    updated: 'Cron güncellendi',
    failedLoad: 'Cron görevleri yüklenemedi',
    failedUpdate: 'Cron görevi güncellenemedi',
    failedTrigger: 'Cron görevi tetiklenemedi',
    failedDelete: 'Cron işi silinemedi',
    failedSave: 'Cron işi kaydedilemedi',
    editTitle: 'Cron işini düzenle',
    createTitle: 'Yeni cron işi',
    editDesc:
      'Zamanlamayı, istemi veya teslimat hedefini güncelleyin. Değişiklikler bir sonraki çalıştırmada uygulanır.',
    createDesc:
      'Bir istemin otomatik olarak çalışmasını planlayın. Cron sözdizimini veya "her 15 dakikada bir" gibi doğal bir ifadeyi kullanın.',
    nameLabel: 'Ad',
    namePlaceholder: 'Sabah özeti',
    promptLabel: 'İstem',
    promptPlaceholder: 'Okunmamış Slack başlıklarımı özetle ve en önemli 5 tanesini e-posta ile gönder...',
    frequencyLabel: 'Sıklık',
    deliverLabel: 'Şuraya gönder',
    deliverNeedsHomeChannel: 'önce bir ana kanal belirleyin',
    modelLabel: 'Model',
    modelDefault: 'Varsayılan (küresel model)',
    customScheduleLabel: 'Özel zamanlama',
    customPlaceholder: '0 9 * * * veya hafta içi saat 09:00',
    customHint: 'Cron ifadesi veya "her saat" veya "hafta içi saat 09:00" gibi ifadeler.',
    optional: 'İsteğe bağlı',
    promptRequired: 'İstem gereklidir.',
    promptScheduleRequired: 'İstem ve zamanlama gereklidir.',
    scheduleRequired: 'Zamanlama gereklidir.',
    scriptOnlyEditHint: 'Yalnızca betik işi (AI istemi yok). İş kimliği:',
    saveChanges: 'Değişiklikleri kaydet',
    createAction: 'Cron oluştur',
    tabs: {
      jobs: 'Görevler',
      blueprints: 'Şablonlar'
    },
    blueprints: {
      tab: 'Şablonlar',
      startFrom: 'Şuradan başla',
      custom: 'Özel',
      subtitle: 'Hazır otomasyonlar',
      dialogDesc: 'Ayrıntıları doldurup planla.',
      scheduleIt: 'Planla',
      scheduling: 'Planlanıyor...',
      scheduled: 'Şablon planlandı',
      loading: 'Şablonlar yükleniyor...',
      failedLoad: 'Şablonlar yüklenemedi',
      emptyTitle: 'Kullanılabilir şablon yok',
      emptyDesc: 'Bu arka uçta kullanılabilir otomasyon şablonu yok.'
    },
    runOk: 'Tamam',
    runFailed: 'Başarısız'
  },
  artifacts: {
    search: 'Yapıtları ara...',
    refresh: 'Yapıtları yenile',
    refreshing: 'Yapıtlar yenileniyor',
    indexing: 'Son oturum çıktıları dizinleniyor',
    tabAll: 'Tümü',
    tabImages: 'Görseller',
    tabFiles: 'Dosyalar',
    tabLinks: 'Bağlantılar',
    noArtifactsTitle: 'Çıktı bulunamadı',
    noArtifactsDesc: 'Oturumlar ürettikçe oluşturulan görseller ve dosya çıktıları burada görünür.',
    failedLoad: 'Çıktılar yüklenemedi',
    openFailed: 'Açılamadı',
    itemsImage: 'görseller',
    itemsLink: 'bağlantılar',
    itemsFile: 'dosyalar',
    itemsGeneric: 'öğeler',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} sayfasına git ${page}`,
    colTitleLink: 'Bağlantı başlığı',
    colTitleFile: 'Ad',
    colTitleDefault: 'Başlık / ad',
    colLocationLink: 'URL',
    colLocationFile: 'Yol',
    colLocationDefault: 'Konum',
    colSession: 'Oturum',
    kindImage: 'görsel',
    kindFile: 'dosya',
    kindLink: 'bağlantı',
    chat: 'Sohbet',
    copyUrl: "URL'yi kopyala",
    copyPath: 'Yolu kopyala'
  },
  sidebar: {
    nav: {
      'new-session': 'Yeni oturum',
      skills: 'Yetenekler',
      messaging: 'Mesajlaşma',
      artifacts: 'Çıktılar'
    },
    searchAria: 'Oturumları ara',
    searchPlaceholder: 'Oturumları ara…',
    clearSearch: 'Aramayı temizle',
    noMatch: query => `“${query}” ile eşleşen oturum yok.`,
    results: 'Sonuçlar',
    pinned: 'Sabitlenmiş',
    sessions: 'Oturumlar',
    cronJobs: 'Cron işleri',
    groupAriaGrouped: 'Oturumları tek bir liste olarak göster',
    groupAriaUngrouped: 'Oturumları çalışma alanına göre grupla',
    showProjects: 'Projeleri göster',
    showSessions: 'Oturumları göster',
    groupTitleGrouped: 'Oturum gruplarını çöz',
    groupTitleUngrouped: 'Çalışma alanına göre grupla',
    allPinned: 'Buradaki her şey sabitlenmiş. Sonlarda göstermek için bir sohbetin sabitini kaldırın.',
    shiftClickHint: 'Sabitlemek için Shift-tıklayın',
    noWorkspace: 'Çalışma alanı yok',
    noProject: 'Proje yok',
    projectEmpty: 'Henüz oturum yok',
    noSessions: 'Henüz oturum yok',
    projects: {
      sectionLabel: 'Projeler',
      newButton: 'Yeni proje',
      createTitle: 'Yeni proje',
      createDesc: 'Bir çalışma alanı adlandırın ve bir veya daha fazla klasör ekleyin.',
      renameTitle: 'Projeyi yeniden adlandır',
      addFolderTitle: 'Klasör ekle',
      namePlaceholder: 'örn. Skunkworks',
      foldersLabel: 'Klasörler',
      ideaLabel: 'Fikir',
      ideaPlaceholder: "Bu proje ne hakkında? (IDEA.md'ye kaydedilir)",
      ideaGenerate: 'Fikir oluştur',
      ideaGenerating: 'Oluşturuluyor…',
      ideaShuffle: 'Şablonları karıştır',
      noFolders: 'Henüz klasör eklenmedi.',
      addFolder: 'Klasör ekle',
      primaryBadge: 'birincil',
      removeFolder: 'Kaldır',
      create: 'Oluştur',
      menu: 'Proje işlemleri',
      menuRename: 'Yeniden adlandır',
      menuAppearance: 'Görünüm',
      noColor: 'Renk yok',
      menuAddFolder: 'Klasör ekle',
      menuSetActive: 'Etkin yap',
      menuDelete: 'Sil',
      reveal: 'Klasörde göster',
      copyPath: 'Yolu kopyala',
      removeFromSidebar: 'Kenar çubuğundan gizle',
      createFailed: 'Proje oluşturulamadı',
      staleBackend:
        'Proje oluşturmak için OpenAmer arka ucunu güncelleyin — arka ucunuz bu masaüstü uygulamasından daha eski (Ayarlar → Güncellemeler → Arka Uç).',
      deleteConfirm:
        "Bu, kaydedilen projeyi OpenAmer'den kaldırır. Dosyalar, git depoları ve çalışma ağaçları olduğu gibi kalır.",
      startWork: 'Yeni çalışma ağacı',
      newWorktreeTitle: 'Yeni çalışma ağacı',
      newWorktreeDesc: 'Bu çalışma ağacı için dalı adlandırın.',
      branchPlaceholder: 'örn. özelliğim',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Dal ara…',
      baseBranchNone: 'Dal bulunamadı',
      startWorkFailed: 'Çalışma ağacı oluşturulamadı',
      convertBranch: 'Bir dalı dönüştür…',
      convertBranchTitle: 'Bir dalı dönüştür',
      convertBranchDesc: 'Checkout edilmiş dalları açın veya boş bir dal için çalışma ağacı oluşturun.',
      convertBranchPlaceholder: 'Dal ara…',
      convertBranchInstead: 'Mevcut bir dalı dönüştür',
      branchOpenExisting: 'aç',
      branchSwitchHome: 'ana sayfaya geç',
      branchCreateWorktree: 'yeni çalışma ağacı',
      branchesLoading: 'Dallar yükleniyor…',
      noBranches: 'Dal bulunamadı',
      removeWorktree: 'Çalışma ağacını kaldır',
      removeWorktreeFailed: 'Çalışma ağacı kaldırılamadı (işlenmemiş değişiklikler?)',
      removeWorktreeConfirm:
        "Git'ten kaldırın (çalışma ağacı dizinini siler; dal kalır) veya şeridi kenar çubuğundan gizleyip çalışma ağacını diskte bırakın.",
      removeWorktreeDirty:
        'Bu çalışma ağacında işlenmemiş değişiklikler var. Zorla kaldırın (bu değişiklikler atılır) veya şeridi gizleyip diskte tutun.',
      forceRemove: 'Zorla kaldır',
      enter: label => `Aç ${label}`,
      reorder: label => `${label} yeniden sırala`,
      toggle: label => `${label} oturumlarını aç/kapat`,
      back: 'Tüm projeler'
    },
    newSessionIn: label => `${label} içinde yeni oturum`,
    showMoreIn: (count, label) => `${count} tane daha ${label} içinde göster`,
    loading: 'Yükleniyor…',
    loadMore: 'Daha fazla yükle',
    loadCount: step => `${step} tane daha yükle`,
    row: {
      pin: 'Sabitle',
      unpin: 'Sabitlemeyi kaldır',
      copyId: 'Kimliği kopyala',
      export: 'Dışa aktar',
      branchFrom: 'Dal oluştur',
      rename: 'Yeniden adlandır',
      archive: 'Arşivle',
      newWindow: 'Yeni pencere',
      hideTabBar: 'Sekme çubuğunu gizle',
      openInNewTab: 'Yeni sekmede aç',
      openInSplit: 'Bölünmüş ekranda aç',
      copyIdFailed: 'Oturum kimliği kopyalanamadı',
      actionsFor: title => `${title} için işlemler`,
      sessionActions: 'Oturum işlemleri',
      sessionRunning: 'Oturum çalışıyor',
      needsInput: 'Girdiniz bekleniyor',
      waitingForAnswer: 'Yanıtınız bekleniyor',
      finishedUnread: 'Tamamlandı — okunmadı',
      backgroundRunning: 'Arka plan görevi çalışıyor',
      handoffOrigin: platform => `${platform} tarafından devredildi`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Yeniden adlandırıldı',
      renameFailed: 'Yeniden adlandırma başarısız',
      renameTitle: 'Oturumu yeniden adlandır',
      renameDesc: 'Bu sohbete akılda kalıcı bir başlık ver. Temizlemek için boş bırak.',
      untitledPlaceholder: 'Başlıksız oturum',
      untitledChat: id => `Sohbet ${id}`,
      ageNow: 'şimdi',
      ageDay: 'g',
      ageHour: 's',
      ageMin: 'dk'
    },
    dateDivider: {
      today: 'Bugün erken saatlerde',
      yesterday: 'Dün',
      thisWeek: 'Bu hafta başlarında',
      lastWeek: 'Geçen hafta',
      thisMonth: 'Bu ay başlarında'
    }
  },
  composer: {
    message: 'Mesaj',
    wakingProfile: profile => `Uyandırılıyor ${profile}…`,
    placeholderStarting: 'OpenAmer başlatılıyor...',
    placeholderReconnecting: "OpenAmer'e yeniden bağlanılıyor…",
    placeholderFollowUp: 'Takip mesajı gönder',
    newSessionPlaceholders: [
      'Ne yapıyoruz?',
      "OpenAmer'e bir görev ver",
      'Aklında ne var?',
      'İhtiyacını açıkla',
      'Ne üzerinde çalışalım?',
      'Her şeyi sor',
      'Bir hedefle başla'
    ],
    followUpPlaceholders: [
      'Takip mesajı gönder',
      'Daha fazla bağlam ekle',
      'İsteği netleştir',
      'Sırada ne var?',
      'Devam et',
      'Daha ileri götür',
      'Düzenle veya devam et'
    ],
    startVoice: 'Sesli sohbeti başlat',
    queueMessage: 'Mesajı kuyruğa al',
    steer: 'Mevcut çalıştırmayı yönlendir',
    stop: 'Durdur',
    send: 'Gönder',
    speaking: 'Konuşuyor',
    transcribing: 'Yazıya dökülüyor',
    thinking: 'Düşünüyor',
    muted: 'Sessiz',
    listening: 'Dinliyor',
    muteMic: 'Mikrofonu sessize al',
    unmuteMic: 'Mikrofonun sesini aç',
    stopListening: 'Dinlemeyi durdur ve gönder',
    stopShort: 'Durdur',
    endConversation: 'Sesli görüşmeyi bitir',
    endShort: 'Bitir',
    stopDictation: 'Dikteyi durdur',
    transcribingDictation: 'Dikte yazıya dökülüyor',
    voiceDictation: 'Sesli dikte',
    speakReplies: 'Yanıtları sesli oku',
    stopSpeakingReplies: 'Yanıtları sesli okumayı durdur',
    lookupLoading: 'Aranıyor…',
    lookupNoMatches: 'Eşleşme yok.',
    lookupTry: 'Dene',
    lookupOr: 'veya',
    commonCommands: 'Sık kullanılan komutlar',
    hotkeys: 'Kısayollar',
    helpFooter: 'tam paneli açar · geri silme kapatır',
    commandDescs: {
      '/help': 'tüm komutlar ve kısayollar listesi',
      '/clear': 'yeni oturum başlat',
      '/resume': 'önceki oturuma devam et',
      '/details': 'transkript ayrıntı düzeyini kontrol et',
      '/copy': 'seçimi veya son asistan mesajını kopyala',
      '/quit': "openamer'dan çık"
    },
    hotkeyDescs: {
      'composer.mention': 'dosya, klasör, URL ve git referansı',
      'composer.slash': 'eğik çizgi komut paleti',
      'composer.help': 'bu hızlı yardım (kapatmak için sil)',
      'composer.sendNewline': 'gönder · yeni satır için Shift+Enter',
      'composer.sendQueued': 'kuyruktaki sonraki turu gönder',
      'keybinds.openPanel': 'tüm klavye kısayolları',
      'composer.cancel': 'açılır pencereyi kapat · çalıştırmayı iptal et',
      'composer.history': 'açılır pencere / geçmiş arasında geçiş'
    },
    attachUrlTitle: 'URL ekle',
    attachUrlDesc: 'OpenAmer sayfayı getirecek ve bu tur için bağlam olarak ekleyecektir.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Tam URL'yi ekleyin, örn. ",
    attach: 'Ekle',
    queued: count => `${count} Sırada`,
    queuedPaused: count => `${count} Sırada — duraklatıldı`,
    attachmentOnly: 'Sadece ek içeren tur',
    emptyTurn: 'Boş tur',
    attachments: count => `${count} ${count === 1 ? 'ek' : 'ekler'}`,
    editingInComposer: "Composer'da düzenleniyor",
    editingQueuedInComposer: "Sıradaki tur Composer'da düzenleniyor",
    queueEdit: 'Düzenle',
    queueSendNext: 'İleri',
    queueSend: 'Gönder',
    queueDelete: 'Sil',
    queueResume: 'Devam Et',
    queueResumeTip: 'Durdur ile duraklatıldı — sıradaki turları göndermeye devam et',
    queueStuckTitle: 'Sıradaki mesaj gönderilmedi',
    queueStuckBody: 'Sıradaki bir turun gönderimi sürekli başarısız oldu. Hala sırada — tekrar göndermeyi deneyin.',
    previewUnavailable: 'Önizleme kullanılamıyor',
    previewLabel: label => `Önizleme ${label}`,
    couldNotPreview: label => `${label} önizlenemedi`,
    removeAttachment: label => `${label} kaldır`,
    dictating: 'Dikte ediliyor',
    preparingAudio: 'Ses hazırlanıyor',
    speakingResponse: 'Yanıt konuşuluyor',
    readingAloud: 'Yüksek sesle okunuyor',
    themeSuggestions: 'Masaüstü teması önerileri',
    noMatchingThemes: 'Eşleşen tema yok.',
    themeTryPre: 'Deneyin ',
    themeTryPost: '.',
    attachLabel: 'Ekle',
    files: 'Dosyalar…',
    folder: 'Klasör…',
    images: 'Görseller…',
    pasteImage: 'Görsel yapıştır',
    url: 'URL…',
    promptSnippets: 'İstem parçacıkları…',
    tipPre: 'İpucu: yaz ',
    tipPost: ' dosyalara satır içi başvurmak için.',
    snippetsTitle: 'İstem parçacıkları',
    snippetsDesc: 'Mesaj alanına eklemek için bir başlangıç istemi seçin.',
    dropFiles: 'Eklemek için dosyaları bırakın',
    dropSession: 'Bu sohbeti bağlamak için bırakın',
    snippets: {
      codeReview: {
        label: 'Kod incelemesi',
        description: 'Mevcut değişikliği regresyonlar, atlanan uç durumlar ve eksik testler açısından denetleyin.',
        text: 'Lütfen bunu hatalar, regresyonlar ve eksik testler açısından inceleyin.'
      },
      implementationPlan: {
        label: 'Uygulama planı',
        description: 'Koda dokunmadan önce bir yaklaşımın ana hatlarını çizin ki değişiklik farkı odaklı kalsın.',
        text: 'Lütfen kodu değiştirmeden önce kısa bir uygulama planı yapın.'
      },
      explainThis: {
        label: 'Bunu açıklayın',
        description: 'Seçili kodun nasıl çalıştığını adım adım anlatın ve temel dosyalara bağlantı verin.',
        text: 'Lütfen bunun nasıl çalıştığını açıklayın ve temel dosyaları gösterin.'
      }
    },
    promptLab: {
      title: 'İstem laboratuvarı',
      description: 'İstemlerde arama yapın, konuya göre göz atın veya kendi istemlerinizi kaydedin.',
      searchPlaceholder: 'İstem bul',
      saved: 'Kayıtlı istemler',
      savedEmpty: 'Henüz kayıtlı istem yok',
      topicsTitle: 'Konular',
      showLess: 'Daha az göster',
      showMore: 'Daha fazla göster',
      filterAll: 'Tümü',
      filterCore: 'OpenAmer',
      filterOwn: 'Benimkiler',
      empty: 'Eşleşen istem yok',
      emptyHint: 'Başka bir konu seçin veya aramayı temizleyin.',
      newPrompt: 'Yeni istem',
      newPromptTitle: 'Başlık',
      newPromptBody: '[Yer tutucular] içeren istem metni',
      savePrompt: 'İstemi kaydet',
      cancelPrompt: 'İptal',
      bookmark: 'İstemi yer imlerine ekle',
      unsavePrompt: 'Yer imini kaldır',
      removePrompt: 'İstemi sil',
      suggestedByCore: 'OpenAmer tarafından önerildi',
      createdByYou: 'Sizin oluşturduğunuz',
      insertHint: 'bir istemde, onu oluşturucuya ekler',
      topics: {
        analyze: 'Analiz et',
        ask: 'Sor',
        assist: 'Yardım et',
        followUp: 'Takip',
        code: 'Kod',
        create: 'Oluştur',
        edit: 'Düzenle',
        learn: 'Öğren',
        optimize: 'Optimize et',
        personalize: 'Kişiselleştir',
        prepare: 'Hazırla',
        troubleshoot: 'Sorun gider'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[amaç] için yapay zeka destekli analizi manuel analizle karşılaştır: güçlü yönler, kör noktalar ve hangi durumda hangi yöntemin kazandığı.',
          title: 'Yapay zekayı manuel analizle karşılaştır'
        },
        'compare-options': {
          body: "[proje] için [A Seçeneği] ve [B Seçeneği]'nin aynı ölçütlere göre artı ve eksilerini listele, sonra gerekçesiyle birini öner.",
          title: 'A ve B seçeneklerini tart'
        },
        'compare-history': {
          body: '[projeler veya yaklaşımlar]ın [zaman aralığı] boyunca nasıl performans gösterdiğini karşılaştır ve hâlâ geçerli dersleri çıkar.',
          title: 'Geçmiş performansı karşılaştır'
        },
        'summarize-differences': {
          body: '[kullanım durumu] için [araç 1] ile [araç 2] arasındaki temel farkları tabloda özetle: yetenek, maliyet, emek, risk.',
          title: 'Araç farklarını özetle'
        },
        'root-cause': {
          body: '[belirti]yi analiz et ve kök nedeni yan etkiden ayır. Her hipotez için onu çürütecek kontrolü adlandır.',
          title: 'Nedeni belirtiden ayır'
        },
        'measure-claim': {
          body: 'İddiam şu: [iddia]. Onu kanıtlayacak veya çürütecek kesin ölçümü tanımla, sonra uygula ve sayıyı bildir.',
          title: 'Bir iddiayı ölçüme dönüştür'
        },
        'clarify-scope': {
          body: '[görev]i uygulamadan önce, yanıtları tasarımı en çok değiştirecek beş soruyu bana sor.',
          title: 'İnşa etmeden önce netleştir'
        },
        'challenge-assumptions': {
          body: '[area] hakkında bu planın yaptığı her varsayımı listele. Hangilerinin doğrulandığını, hangilerinin tahmin olduğunu belirt.',
          title: 'Gizli varsayımları ortaya çıkar'
        },
        'whats-missing': {
          body: '[goal] tamamlandı demek için burada ne eksik? Kanıt, test, dokümantasyon ve hata yönetimindeki eksikleri ayrı ayrı belirt.',
          title: 'Hâlâ ne eksik'
        },
        'decision-record': {
          body: '[decision] için kısa bir karar kaydı yaz: bağlam, değerlendirilen seçenekler, seçim, sonuçlar ve neyin bunu tersine çevireceği.',
          title: 'Karar kaydı yaz'
        },
        'second-opinion': {
          body: '[plan or code] için şüpheci bir gözden geçirici gibi davran. İlk nerede kırılacağına bahse girerdin ve buna karşı en ucuz koruma ne?',
          title: 'İkinci bir görüş al'
        },
        'plan-my-day': {
          body: 'Bu projedeki açık işleri etkiye göre sırala ve bugün yapmam gereken üç şeyi, her biri için gerekçesiyle birlikte seç.',
          title: 'Günümü planla'
        },
        'summarize-thread': {
          body: 'Bu konuşmayı özetle: alınan kararlar, açık sorular ve sırada ne var. 150 kelimeyi geçmesin.',
          title: 'Bu başlığı özetle'
        },
        'draft-reply': {
          body: '[message] için benim sesimde bir yanıt taslağı yaz: kısa, olgusal, dolgu yok. Hâlâ onlardan ihtiyacım olan tek şeyi belirt.',
          title: 'Yanıt taslağı yaz'
        },
        checklist: {
          body: '[goal] hedefini, her madde için bir doğrulama adımı içeren sıralı bir kontrol listesine dönüştür; böylece hiçbir şey kanıt olmadan tamamlandı işaretlenemez.',
          title: 'Bunu bir kontrol listesine dönüştür'
        },
        'meeting-notes': {
          body: 'Bu notları sahibi ve sonraki adımıyla eylem maddelerine dönüştür, sonra hâlâ karar verilmemiş olanları listele.',
          title: 'Notları eylemlere dönüştür'
        },
        'resume-work': {
          body: 'Bu projenin mevcut durumunu oku ve nerede durduğumuzu, neyin doğrulandığını ve tek sonraki adımı tam olarak bana söyle.',
          title: 'Kaldığımız yerden devam et'
        },
        'find-open-todos': {
          body: 'Bu projede TODO, FIXME ve yarım kalmış kod yollarını ara, sonra bırakılırsa risklerine göre sırala.',
          title: 'Açık uçları bul'
        },
        'recap-session': {
          body: '[topic] üzerine son oturumu özetle: diskte ne değişti, yalnızca iddia edilen ne, hâlâ kanıt gerektiren ne.',
          title: 'Son oturumu özetle'
        },
        'catch-up-changes': {
          body: 'Bu depoda [date or commit] tarihinden beri neyin değiştiğini göster ve davranış değişikliklerini yeniden düzenlemelerden ve biçimlendirmeden ayır.',
          title: 'Değişiklikleri takip et'
        },
        'restore-context': {
          body: 'Depo ve notlardan [task] için bağlamımı yeniden oluştur: ne yaptığını, nasıl test edildiğini ve genellikle nerede bozulduğunu.',
          title: 'Bağlamımı geri yükle'
        },
        'code-review': {
          body: 'Mevcut değişikliği regresyonlar, atlanan uç durumlar ve eksik testler açısından incele. Bulguları önem derecesine göre, dosya ve satır bilgisiyle raporla.',
          title: 'Kod incelemesi'
        },
        'implementation-plan': {
          body: 'Koda dokunmadan önce kısa bir uygulama planı yaz: dosyalar, değişiklik sırası, riskler ve her adımın nasıl doğrulanacağı.',
          title: 'Uygulama planı'
        },
        'explain-this': {
          body: 'Bu kodun nasıl çalıştığını açıkla ve beni ana dosyalara yönlendir: giriş noktası, veri akışı ve anlaşılması zor kısım.',
          title: 'Bu kodu açıkla'
        },
        'write-tests': {
          body: 'Bu değişikliğin eksik testlerini yaz; düzeltmeden önce başarısız olan bir test de dahil. Çalıştır ve çıktıyı göster.',
          title: 'Eksik testleri yaz'
        },
        'find-bug': {
          body: '[symptom] neden oluyor bul. Her seferinde tek bir hipotez kur, ölçümle kanıtla veya çürüt, ancak ondan sonra kodu değiştir.',
          title: 'Hatayı bul'
        },
        'tighten-diff': {
          body: 'Bu değişikliği sorunu çözen en küçük farka indir. Neyi dışarıda bırakacağını ve nedenini listele.',
          title: 'Farkı küçük tut'
        },
        'scaffold-feature': {
          body: '[feature] bileşenini uçtan uca iskeletlendir: veri modeli, giriş noktası, testler ve belgeler. Oluşturduğun her dosyayı adlandır.',
          title: 'Bir özellik iskeleti oluştur'
        },
        'write-readme': {
          body: 'Bu proje için README yaz: ne yaptığını, nasıl çalıştırılacağını, çalıştığının nasıl doğrulanacağını ve bilinen sınırları.',
          title: 'README yaz'
        },
        'api-endpoint': {
          body: '[resource] için bir uç nokta ekle: rota, doğrulama, hata durumları ve her durum için bir test. Mevcut kalıpları izle.',
          title: 'Bir uç nokta ekle'
        },
        'ui-component': {
          body: '[component] bileşenini mevcut temel bileşenlerle oluştur: yükleniyor, boş, hata ve dolu durumları ile klavye erişimi.',
          title: 'Bir arayüz bileşeni oluştur'
        },
        'sample-data': {
          body: '[entity] için gerçekçi örnek veri üret: arayüzün dayanması gereken uç durumları ortaya çıkaran 20 satır.',
          title: 'Örnek veri üret'
        },
        'rename-across': {
          body: '[Eski adı] kullanıldığı her yerde, testler, belgeler ve yapılandırma dahil, [yeni ad] olarak yeniden adlandır. Düzenlemeden önce listeyi göster.',
          title: 'Kod tabanında yeniden adlandır'
        },
        'extract-function': {
          body: '[blok] bölümünü testiyle birlikte adlandırılmış bir fonksiyona çıkar. Davranışı aynı tut ve adın neden doğru olduğunu söyle.',
          title: 'Fonksiyon çıkar'
        },
        'migrate-api': {
          body: "[çağrı noktası] kısmını [yeni API]'ye taşı. Her davranış farkını listele ve her birini bir testle kapsa.",
          title: "Yeni API'ye taşı"
        },
        'update-deps': {
          body: '[bağımlılık] en yeni uyumlu sürüme güncelle, kontrolleri çalıştır ve neyin bozulduğunu düzelten diff ile birlikte bildir.',
          title: 'Bağımlılıkları güncelle'
        },
        'format-pass': {
          body: "[yol] üzerinde biçimlendiriciyi ayrı bir commit olarak çalıştır, böylece sonraki gerçek değişiklik okunabilir olsun. Diff'in yalnızca biçimlendirme olduğunu kanıtla.",
          title: 'Yalnızca biçimlendirici geçişi'
        },
        'tour-codebase': {
          body: 'Bana bu kod tabanında bir okuma turu yaptır: çoğunu açıklayan beş dosya, doğru sırayla, her biri tek cümleyle.',
          title: 'Kod tabanında tur'
        },
        'teach-concept': {
          body: '[kavram] konusunu [ilgili şey] hakkında zaten bildiklerimden başlayarak öğret; bir çözümlü örnek ve bir tuzakla.',
          title: 'Kavramı öğret'
        },
        'trace-dataflow': {
          body: '[değer] değerini sisteme girdiği yerden depolandığı ve işlendiği yere kadar izle. Her adımı dosya ve fonksiyonla adlandır.',
          title: 'Veri akışını izle'
        },
        'quiz-me': {
          body: '[konu] hakkında giderek zorlaşan beş soruyla beni sına, sonra kaçırdıklarımı açıkla.',
          title: 'Beni sına'
        },
        'reading-list': {
          body: '[konu] hakkında kısa bir okuma listesi ver: önce birincil kaynaklar, her biri neyi yanıtlar neyi yanıtlamaz.',
          title: 'Okuma listesi hazırla'
        },
        'profile-hotpath': {
          body: '[yol veya fonksiyon] profilini çıkar ve en yüksek üç maliyeti sayılarla adlandır. Ölçüm tekrarlanana kadar hiçbir şeyi değiştirme.',
          title: 'Sıcak yolu profille'
        },
        'reduce-tokens': {
          body: '[komut veya istek] token maliyetini, yanıtı değiştiren kısımları kaybetmeden yarıya indir. Öncesini ve sonrasını göster.',
          title: 'Token maliyetini azalt'
        },
        'cache-plan': {
          body: '[çağrı] için önbelleği tasarla: anahtar, geçersizleştirme, bayatlama riski ve bayat okumanın olamayacağını kanıtlayan test.',
          title: 'Önbellek ekle'
        },
        'query-tuning': {
          body: '[query] sorgusunu hızlandır ve planı önce ve sonra göster. Plan değişmezse bunu söyle ve dur.',
          title: 'Sorguyu iyileştir'
        },
        'bundle-size': {
          body: '[bundle] paketinin [size] boyutuna çıkmasının nedenini açıkla ve davranışı değiştirmeden kaldır. Boyut farkını kanıtla.',
          title: 'Paketi küçült'
        },
        'set-tone': {
          body: 'Bundan sonra [tone, e.g. blunt and short] tonunda yanıt ver. Kod ve commit mesajları İngilizce kalsın.',
          title: 'Tonu ayarla'
        },
        'set-format': {
          body: 'Önce sonucu ver, ardından en fazla üç destek satırı. Ön giriş yok, son özet yok.',
          title: 'Yanıt biçimini ayarla'
        },
        'define-boundaries': {
          body: 'Bu kuralları bu proje için hatırla: her zaman [do this], asla [do that]. Tekrar sormadan uygula.',
          title: 'Yapılacakları ve yapılmayacakları tanımla'
        },
        'remember-context': {
          body: 'Bunu kalıcı bağlam olarak sakla: [fact]. Sormadan gelecek oturumlarda kullan.',
          title: 'Bu bağlamı hatırla'
        },
        'explain-my-style': {
          body: 'Son mesajlarımı oku ve çalışma tarzımı beş maddede tanımla, ardından buna uyum sağlamak için neyi değiştirmem gerektiğini söyle.',
          title: 'Tarzımı oku'
        },
        'release-checklist': {
          body: '[version] sürümü için yayın kontrol listesini yaz: neler doğrulandı, neler yayınlanıyor, neler duyuruluyor ve geri alma tetiği ne.',
          title: 'Yayın kontrol listesi'
        },
        'migration-plan': {
          body: '[change] değişikliği için taşıma planını yaz: adım sırası, nelerin iki kez güvenle çalıştığı ve her aşamanın nasıl doğrulanacağı.',
          title: 'Taşıma planı'
        },
        'test-plan': {
          body: '[feature] özelliği için test planını yaz: önemli durumlar, her biri için bir test ve hangisini önce yazardın.',
          title: 'Test planı'
        },
        'risk-register': {
          body: '[plan] planının risklerini olasılık, etki ve her biri için en ucuz erken sinyal ile listele.',
          title: 'Risk kaydı'
        },
        'rollback-plan': {
          body: '[change] değişikliği için geri alma planını yaz: geri dönüş adımları, hangi verinin korunması gerektiği ve geri almanın çalıştığının nasıl kanıtlanacağı.',
          title: 'Geri alma planı'
        },
        'debug-repro': {
          body: '[bug] için en küçük yeniden üretimi oluştur ve başarısız olduğunu göster. Yeniden üretim güvenilir olmadan düzeltme yapma.',
          title: 'Yeniden üretim oluştur'
        },
        'read-stacktrace': {
          body: 'Bu yığın izini oku, bize ait ilk çerçeveyi adlandır ve kodun o noktadaki durumunu söyle.',
          title: 'Yığın izini oku'
        },
        'flaky-test': {
          body: '[test] neden kararsız: zamanlama, paylaşılan durum mu yoksa ortam mı? Kanıtları raporla, sonra nedeni düzelt.',
          title: 'Kararsız testi dizginle'
        },
        'env-diff': {
          body: '[thing] çalıştığı ortamla başarısız olduğu ortamı karşılaştır: sürümler, yollar, ortam değişkenleri, izinler.',
          title: 'Ortamları karşılaştır'
        },
        'recover-state': {
          body: 'Bu durum bozuk: [symptom]. Neyin hâlâ sağlam olduğunu belirle, yedekle, sonra her seferinde doğrulanabilir tek adımla onar.',
          title: 'Bozuk bir durumu kurtar'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ajanlar',
    background: count => `${count} Arka plan`,
    subagents: count => `${count} Alt ajan${count === 1 ? 'Alt ajan' : 'Alt ajanlar'}`,
    todos: (done, total) => `Görevler ${done}/${total}`,
    running: 'Çalışıyor',
    stop: 'Durdur',
    dismiss: 'Yoksay',
    exit: code => `çıkış ${code}`,
    coding: {
      title: 'Çalışma ağacı',
      noBranch: 'Dal yok',
      detached: 'ayrık',
      clean: 'Temiz',
      changed: count => `${count} değişti`,
      ahead: count => `${count} önde`,
      behind: count => `${count} geride`,
      review: 'İncele',
      close: 'Kapat',
      openChanges: 'Değişiklikleri Aç',
      openFile: 'Dosyayı Aç',
      stage: 'Hazırla',
      unstage: 'Hazırlığı Kaldır',
      stageAll: 'Tümünü Hazırla',
      viewAsTree: 'Ağaç olarak görüntüle',
      viewAsList: 'Liste olarak görüntüle',
      revert: 'Geri Al',
      revertAll: 'Tümünü Geri Al',
      revertConfirm:
        'Bu dosyadaki değişiklikler atılsın ve dosya işlenmiş duruma geri getirilsin mi? Bu geri alınamaz.',
      revertAllConfirm: 'Tüm değişiklikler atılsın ve dosyalar işlenmiş duruma geri getirilsin mi? Bu geri alınamaz.',
      staged: 'Sahnelendi',
      noChanges: 'Değişiklik yok',
      notRepo: 'Git deposu değil',
      noDiff: 'Gösterilecek fark yok',
      scopeUncommitted: 'İşlenmemiş',
      scopeBranch: 'Dal',
      scopeLastTurn: 'Son tur',
      commit: 'İşle',
      commitAndPush: 'İşle ve Gönder',
      commitPlaceholder: 'Mesaj (işlemek için ⌘↵)',
      generateCommitMessage: 'İşleme mesajı oluştur',
      stopGenerating: 'Oluşturmayı durdur',
      createPr: 'PR oluştur',
      openPr: 'PR aç',
      ghMissing: "PR açmak için GitHub CLI'yi (gh) kurun ve oturum açın",
      agentShip: "OpenAmer'dan PR açmasını iste",
      agentShipPrompt:
        'Mevcut değişiklikleri inceleyin, bunları açık bir geleneksel işleme mesajıyla işleyin, dalı gönderin ve bir PR açın.',
      newBranch: 'Yeni dal',
      branchOffFrom: base => `${base} dalından yeni dal`,
      switchTo: branch => `${branch} dalına geç`,
      switchFailed: branch => `${branch} dalına geçilemedi`,
      worktrees: 'Çalışma ağaçları'
    }
  },
  updates: {
    stages: {
      idle: 'Hazırlanıyor…',
      prepare: 'Hazırlanıyor…',
      fetch: 'İndiriliyor…',
      pull: 'Neredeyse bitti…',
      pydeps: 'Tamamlanıyor…',
      update: 'OpenAmer güncelleniyor…',
      rebuild: 'Masaüstü uygulaması yeniden derleniyor…',
      restart: 'OpenAmer yeniden başlatılıyor…',
      done: 'Güncelleme tamamlandı',
      manual: 'Terminalinizden güncelleyin',
      guiSkew: 'Masaüstü uygulamasını güncelle',
      error: 'Güncelleme duraklatıldı'
    },
    checking: 'Güncellemeler aranıyor…',
    checkFailedTitle: 'Güncellemeler kontrol edilemedi',
    tryAgain: 'Tekrar dene',
    notAvailableTitle: 'Güncelleme kullanılamıyor',
    unsupportedMessage: "OpenAmer'ın bu sürümü uygulama içinden kendini güncelleyemiyor.",
    connectionRetry: 'Bağlantınızı kontrol edip tekrar deneyin.',
    latestBody: 'En son sürümü kullanıyorsunuz.',
    latestBodyBackend: 'Arka uç en son sürümü çalıştırıyor.',
    allSetTitle: 'Her şey hazır',
    availableTitle: 'Yeni güncelleme mevcut',
    availableBody: "OpenAmer'ın yeni bir sürümü yüklenmeye hazır.",
    availableTitleBackend: 'Arka uç güncellemesi mevcut',
    availableBodyBackend: 'Bağlı OpenAmer arka ucunun daha yeni bir sürümü yüklenmeye hazır.',
    availableBodyNoChangelog: 'Daha yeni bir sürüm hazır. Bu yükleme türü için sürüm notları mevcut değil.',
    updateNow: 'Şimdi güncelle',
    maybeLater: 'Belki daha sonra',
    moreChanges: count => `+ ${count} daha fazla ${count === 1 ? 'değişiklik' : 'değişiklikler'} dahil.`,
    manualTitle: 'Terminalinizden güncelleyin',
    manualBody:
      "OpenAmer'ı komut satırından yüklediniz, bu yüzden güncellemeler de orada çalışır. Bunu terminalinize yapıştırın:",
    manualPickedUp: 'OpenAmer bir sonraki açılışınızda yeni sürümü alacak.',
    guiSkewTitle: 'Masaüstü uygulamasını güncelleyin',
    guiSkewBody:
      'Arka uç güncellendi, ancak bu masaüstü uygulaması paketi değişmedi. Eşleşmesi için OpenAmer masaüstü uygulamasını güncelleyin veya yeniden yükleyin (AppImage / .deb / .rpm dosyanız).',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    done: 'Tamamlandı',
    applyingBody:
      'OpenAmer güncelleyicisi kendi penceresinde devreye girer ve işi bitince OpenAmer’ı otomatik olarak yeniden açar. Güncelleme sürerken lütfen OpenAmer’ı kendiniz yeniden açmayın.',
    applyingBodyBackend:
      'Uzak arka uç güncellemeyi uyguluyor ve yeniden başlayacak. Arka uç geri geldiğinde OpenAmer otomatik olarak yeniden bağlanır.',
    applyingClose: 'Güncelleme çalışırken bu pencere kapanacak, ardından OpenAmer kendiliğinden yeniden açılacak.',
    errorTitle: 'Güncelleme tamamlanmadı',
    errorBody: 'Sorun yok — hiçbir şey kaybolmadı. Şimdi yeniden deneyebilirsiniz.',
    notNow: 'Şimdi değil',
    applyStatus: {
      preparing: 'Arka uç güncelleniyor…',
      pulling: 'Arka uçta güncelleme sürüyor…',
      restarting: 'Güncellemeyi yüklemek için arka uç yeniden başlatılıyor…',
      notAvailable: 'Bu arka uç için güncelleme yok.',
      failed: 'Arka uç güncellemesi başarısız oldu.',
      noReturn: 'Arka uç yeniden çevrimiçi olmadı. Güncelleme tamamlanmamış olabilir — arka uç sunucusunu kontrol edin.'
    },
    appErrors: {
      updateLocked:
        'Güncelleme iptal edildi: başka bir OpenAmer penceresi veya openamer çalıştıran bir terminal bu kurulumu açık tutuyor. Kapatıp yeniden deneyin.',
      updateFailed: 'Güncelleme tamamlanmadı. Sorun yok — hiçbir şey kaybolmadı. Şimdi yeniden deneyebilirsiniz.'
    }
  },
  install: {
    stageStates: {
      pending: 'Bekliyor',
      running: 'Yükleniyor',
      succeeded: 'Tamamlandı',
      skipped: 'Atlandı',
      failed: 'Başarısız'
    },
    oneTimeTitle: 'OpenAmer tek seferlik kurulum gerektiriyor',
    unsupportedDesc: platform =>
      `Otomatik ilk açılış kurulumu henüz ${platform} üzerinde kullanılamıyor. Uçbirim'i açıp aşağıdaki komutu çalıştırın, ardından bu uygulamayı yeniden başlatın. Sonraki açılışlarda bu adım atlanır.`,
    installCommand: 'Kurulum komutu',
    copyCommand: 'Komutu kopyala',
    viewDocs: 'Kurulum belgelerini görüntüle',
    installTo: 'Şuraya kurulacak',
    retryAfterRun: 'Çalıştırdım -- yeniden dene',
    setupChoiceTitle: "OpenAmer Masaüstü'nü ayarla",
    setupChoiceDesc:
      "Bu uygulamayı zaten çalıştırdığınız bir OpenAmer ağ geçidine bağlayın veya OpenAmer'ı bu bilgisayara yerel olarak kurun.",
    connectExistingTitle: "Mevcut OpenAmer'a bağlan",
    connectExistingShort: 'Mevcut olana bağlan',
    connectExistingDesc:
      'Oturum belirteci veya tarayıcı oturum açma ile uzak bir arka uç kullanın. Yerel kurulum başlatılmaz.',
    installLocalTitle: "OpenAmer'ı yerel olarak kur",
    installLocalDesc: "OpenAmer'i indirin, Python ortamını oluşturun ve arka ucu bu bilgisayarda çalıştırın.",
    localStartUnavailable: "Yerel kurulum başlatılamadı. OpenAmer Desktop'u yeniden başlatıp tekrar deneyin.",
    remoteSetupTitle: "Mevcut OpenAmer'e bağlan",
    remoteSetupDesc:
      "Ağ geçidi URL'sini girin. OpenAmer Desktop, belirteç mi yoksa tarayıcıyla oturum açma mı gerektiğini algılar.",
    remoteUrlTitle: "Ağ geçidi URL'si",
    remoteUrlDesc: "OpenAmer ağ geçidinin temel URL'sini kullanın; uzak bağlantıda https:// ekleyin.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ağ geçidi kimlik doğrulaması algılanıyor...',
    probeError: 'Bu OpenAmer ağ geçidine ulaşılamadı.',
    identityProvider: 'kimlik sağlayıcınız',
    authTitle: 'Kimlik doğrulama',
    authNeedsOauth: provider => `Bu ağ geçidini test etmeden önce ${provider} ile oturum açın.`,
    authSignedIn: 'Tarayıcıyla oturum açma tamamlandı.',
    connected: 'Bağlandı',
    signIn: 'Oturum aç',
    signInWith: provider => `${provider} ile oturum aç`,
    enterUrlFirst: "Önce bir ağ geçidi URL'si girin.",
    signInIncomplete: 'Kimlik doğrulama tamamlanmadan oturum açma penceresi kapandı.',
    tokenTitle: 'Oturum belirteci',
    tokenDesc: 'Uzak ağ geçidinin .env dosyasındaki oturum belirtecini yapıştırın.',
    pasteSessionToken: 'Oturum belirtecini yapıştırın',
    incompleteSignInTest: 'Bu OAuth korumalı ağ geçidini test etmeden önce oturum açın.',
    incompleteTokenTest: 'Bu ağ geçidini test etmeden önce bir oturum belirteci girin.',
    testConnection: 'Bağlantıyı test et',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ile bağlantı kuruldu.`,
    applyRemote: 'Uygula ve yeniden bağlan',
    backToSetup: 'Geri',
    failedTitle: 'Kurulum başarısız oldu',
    settingUpTitle: 'OpenAmer Agent kuruluyor',
    finishingTitle: 'Tamamlanıyor',
    failedDesc:
      "Kurulum adımlarından biri başarısız oldu. Windows'ta bu, başka bir OpenAmer CLI veya masaüstü örneği çalışıyorsa olabilir. Çalışan tüm OpenAmer örneklerini durdurun, ardından yeniden deneyin. Tam kayıt için aşağıdaki ayrıntılara veya masaüstü günlüğüne bakın.",
    activeDesc:
      'Bu tek seferlik bir kurulumdur. OpenAmer yükleyicisi bağımlılıkları indiriyor ve makinenizi yapılandırıyor. Sonraki başlatmalarda bu adım atlanır.',
    progress: (completed, total) => `${completed} / ${total} adım tamamlandı`,
    currentStage: stage => ` -- şimdi: ${stage}`,
    fetchingManifest: 'Yükleyici bildirimi alınıyor...',
    error: 'Hata',
    hideOutput: 'Yükleyici çıktısını gizle',
    showOutput: 'Yükleyici çıktısını göster',
    lines: count => `${count} ${count === 1 ? 'satır' : 'satırlar'}`,
    noOutput: 'Henüz çıktı yok.',
    cancelling: 'İptal ediliyor...',
    cancelInstall: 'Kurulumu iptal et',
    transcriptSaved: 'Tam kayıt şuraya kaydedildi',
    copiedOutput: 'Kopyalandı!',
    copyOutput: 'Çıktıyı kopyala',
    reloadRetry: 'Yeniden yükle ve dene'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent kurulumuna başlayalım',
    headerDesc: 'Sohbete başlamak için bir model sağlayıcısı bağlayın. Çoğu seçenek tek tıklamayla yapılır.',
    preparingInstall: 'OpenAmer kurulumu tamamlıyor. İlk çalıştırmada genellikle bir dakikadan az sürer.',
    starting: 'OpenAmer başlatılıyor…',
    lookingUpProviders: 'Sağlayıcılar aranıyor...',
    collapse: 'Daralt',
    otherProviders: 'Diğer sağlayıcılar',
    haveApiKey: 'API anahtarım var',
    chooseLater: 'Sağlayıcıyı sonra seçeceğim',
    recommended: 'Önerilen',
    connected: 'Bağlandı',
    featuredPitch: "Tek abonelik, 300+ öncü model — OpenAmer'ı çalıştırmanın önerilen yolu",
    fireworksPitch: "Doğrudan model API'si — Fireworks tarafından barındırılan öncü modeller",
    openRouterPitch: 'Tek anahtar, yüzlerce model — sağlam bir varsayılan',
    apiKeyOptions: {
      fireworks: {
        short: "doğrudan model API'si",
        description: 'Fireworks AI tarafından barındırılan modellere doğrudan erişim.'
      },
      openrouter: {
        short: 'tek anahtar, birçok model',
        description: 'Tek anahtar arkasında yüzlerce model barındırır. Yeni kurulumlar için iyi bir varsayılan.'
      },
      openai: {
        short: 'GPT sınıfı modeller',
        description: 'OpenAI modellerine doğrudan erişim.'
      },
      gemini: {
        short: 'Gemini modelleri',
        description: 'Google Gemini modellerine doğrudan erişim.'
      },
      xai: {
        short: 'Grok modelleri',
        description: 'xAI Grok modellerine doğrudan erişim.'
      },
      local: {
        short: 'Kendi sunucunda barındırılan',
        description:
          "OpenAmer'ı yerel veya kendi sunucunda barındırılan OpenAI uyumlu bir uç noktaya yönlendir (vLLM, llama.cpp, Ollama, vb.)."
      }
    },
    backToSignIn: 'Oturum açmaya dön',
    getKey: 'Anahtar al',
    replaceCurrent: 'Mevcut değeri değiştir',
    pasteApiKey: 'API anahtarını yapıştır',
    localApiKeyPlaceholder: 'API anahtarı (isteğe bağlı — yalnızca uç noktanız gerektiriyorsa)',
    couldNotSave: 'Kimlik bilgisi kaydedilemedi.',
    connecting: 'Bağlanıyor',
    update: 'Güncelle',
    flowSubtitles: {
      pkce: 'Oturum açmak için tarayıcınızı açar, ardından burada devam eder',
      device_code: 'Tarayıcınızda bir doğrulama sayfası açar — OpenAmer otomatik olarak bağlanır',
      external: 'Terminalde bir kez oturum açın, ardından sohbete dönün'
    },
    startingSignIn: provider => `${provider} için oturum açma başlatılıyor...`,
    verifyingCode: provider => `Kodunuz ${provider} ile doğrulanıyor...`,
    connectedProvider: provider => `${provider} bağlandı`,
    connectedPicking: provider => `${provider} bağlandı. Varsayılan model seçiliyor...`,
    signInFailed: 'Oturum açma başarısız. Tekrar deneyin.',
    pickDifferentProvider: 'Farklı bir sağlayıcı seçin',
    signInWith: provider => `${provider} ile oturum aç`,
    openedBrowser: provider => `${provider} tarayıcınızda açıldı.`,
    authorizeThere: "Orada OpenAmer'a izin verin.",
    copyAuthCode: 'Yetkilendirme kodunu kopyalayıp aşağıya yapıştırın.',
    pasteAuthCode: 'Yetkilendirme kodunu yapıştır',
    reopenAuthPage: 'Yetkilendirme sayfasını yeniden aç',
    autoBrowser: provider =>
      `${provider} tarayıcınızda açıldı. Orada OpenAmer'a izin verin, otomatik olarak bağlanacaksınız — kopyalama veya yapıştırma gerekmez.`,
    reopenSignInPage: 'Oturum açma sayfasını yeniden aç',
    waitingAuthorize: 'İzin vermeniz bekleniyor...',
    externalPending: provider =>
      `${provider} kendi CLI'ı üzerinden oturum açar. Bu komutu terminalde çalıştırın, ardından geri dönün ve "Oturum açtım" seçeneğini seçin:`,
    signedIn: 'Oturum açtım',
    deviceCodeOpened: provider => `Tarayıcında ${provider} açtık. Bu kodu oraya gir:`,
    reopenVerification: 'Doğrulama sayfasını yeniden aç',
    copy: 'Kopyala',
    defaultModel: 'Varsayılan model',
    freeTier: 'Ücretsiz katman',
    pro: 'Profesyonel',
    free: 'Ücretsiz',
    price: (input, output) => `Mtok başına ${input} giriş / ${output} çıkış`,
    change: 'Değiştir',
    startChatting: 'Başla',
    docs: provider => `${provider} belgeleri`
  },
  modelPicker: {
    title: 'Modeli değiştir',
    current: 'mevcut:',
    unknown: '(bilinmiyor)',
    search: 'Sağlayıcıları ve modelleri filtrele...',
    noModels: 'Model bulunamadı.',
    addProvider: 'Sağlayıcı ekle',
    loadFailed: 'Modeller yüklenemedi',
    noAuthenticatedProviders: 'Kimliği doğrulanmış sağlayıcı yok.',
    pro: 'Profesyonel',
    proNeedsSubscription: 'Profesyonel modeller için ücretli bir OpenAmer aboneliği gerekir.',
    free: 'Ücretsiz',
    freeTier: 'Ücretsiz katman',
    priceTitle: 'Milyon token başına giriş / çıkış fiyatı',
    wasPrice: 'idi'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Model ara',
    noAuthenticatedProviders: 'Kimliği doğrulanmış sağlayıcı yok.',
    addProvider: 'Sağlayıcı ekle…'
  },
  shell: {
    windowControls: 'Pencere kontrolleri',
    paneControls: 'Bölme kontrolleri',
    appControls: 'Uygulama kontrolleri',
    modelMenu: {
      search: 'Model ara',
      noModels: 'Model bulunamadı',
      editModels: 'Modelleri Düzenle…',
      refreshModels: 'Modelleri Yenile',
      fast: 'Hızlı'
    },
    modelOptions: {
      noOptions: 'Bu model için seçenek yok',
      options: 'Seçenekler',
      thinking: 'Düşünme',
      fast: 'Hızlı',
      effort: 'Çaba',
      minimal: 'Asgari',
      low: 'Düşük',
      medium: 'Orta',
      high: 'Yüksek',
      xhigh: 'Çok Yüksek',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Model seçeneği güncellenemedi',
      fastFailed: 'Hızlı mod güncellenemedi'
    },
    gatewayMenu: {
      gateway: 'Ağ geçidi',
      connected: 'Bağlı',
      connecting: 'Bağlanıyor',
      offline: 'Çevrimdışı',
      inferenceReady: 'Çıkarım hazır',
      inferenceNotReady: 'Çıkarım hazır değil',
      checkingInference: 'Çıkarım denetleniyor',
      disconnected: 'Bağlantı kesildi',
      openSystem: 'Sistem panelini aç',
      connection: label => `Bağlantı: ${label}`,
      recentActivity: 'Son etkinlik',
      viewAllLogs: 'Tüm günlükleri görüntüle →',
      messagingPlatforms: 'Mesajlaşma platformları'
    },
    approvalMode: {
      title: 'Onay modu',
      ariaLabel: mode => `Onay modu: ${mode}`,
      manual: 'Manuel',
      manualDescription: 'Onay gerektiren eylemlerden önce sor',
      smart: 'Akıllı',
      smartDescription: 'Eylemleri otomatik değerlendir ve gerektiğinde sor',
      off: 'Kapalı',
      offDescription: 'Onay istemleri olmadan çalıştır'
    },
    statusbar: {
      unknown: 'bilinmiyor',
      restart: 'yeniden başlat',
      update: 'güncelle',
      updateInProgress: 'Güncelleme sürüyor',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'işleme' : 'işlemeler'} ${branch} geride`,
      desktopVersion: version => `OpenAmer Masaüstü v${version}`,
      backendVersion: version => `Arka uç v${version}`,
      clientLabel: version => `istemci v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Uzak: ${host}`,
      connectionCloud: host => `Bulut: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Bulut'a bağlandı: ${host} · yönetmek için tıklayın`,
      connectionSshTooltip: host => `SSH ile ${host} adresine bağlandı · yönetmek için tıklayın`,
      connectionRemoteTooltip: host => `Uzak arka uca bağlandı: ${host} · yönetmek için tıklayın`,
      backendLabel: version => `arka uç v${version}`,
      commit: sha => `gönderim ${sha}`,
      branch: branch => `dal ${branch}`,
      closeCommandCenter: 'Komut Merkezini Kapat',
      openCommandCenter: 'Komut Merkezini Aç',
      showTerminal: 'Terminali göster',
      hideTerminal: 'Terminali gizle',
      gateway: 'Ağ geçidi',
      gatewayReady: 'hazır',
      gatewayNeedsSetup: 'kurulum gerekli',
      gatewayChecking: 'kontrol ediliyor',
      gatewayConnecting: 'bağlanıyor',
      gatewayOffline: 'çevrimdışı',
      gatewayRestarting: 'yeniden başlatılıyor…',
      gatewayTitle: 'OpenAmer çıkarım ağ geçidi durumu',
      agents: 'Ajanlar',
      closeAgents: 'Ajanları kapat',
      openAgents: 'Ajanları aç',
      subagents: count => `${count} alt ajan${count === 1 ? 'alt ajan' : 'alt ajanlar'}`,
      failed: count => `${count} başarısız`,
      running: count => `${count} çalışıyor`,
      cron: 'Zamanlayıcı',
      openCron: 'Cron görevlerini aç',
      webhooks: 'Web kancaları',
      openWebhooks: 'Web kancalarını aç',
      starmap: 'Bellek Grafiği',
      openStarmap: 'Bellek grafiğini aç',
      turnRunning: 'Çalışıyor',
      currentTurnElapsed: 'Geçerli tur süresi',
      contextUsage: 'Bağlam kullanımı',
      contextUsagePanel: {
        categories: {
          conversation: 'Konuşma',
          mcp: 'MCP',
          memory: 'Bellek',
          rules: 'Kurallar',
          skills: 'Beceriler',
          subagent_definitions: 'Alt ajan tanımları',
          system_prompt: 'Sistem istemi',
          tool_definitions: 'Araç tanımları'
        },
        empty: 'Henüz bağlam verisi yok',
        loading: 'Dağılım yükleniyor…',
        percentFull: percent => `${percent}% Dolu`,
        title: 'Bağlam Kullanımı',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Bağlam kullanım dağılımını aç',
      session: 'Oturum',
      runtimeSessionElapsed: 'Çalışma oturumu süresi',
      yoloOn:
        'YOLO açık — tehlikeli komutları otomatik onaylıyor. Kapatmak için tıklayın. Shift+tıklama genel ayarı değiştirir.',
      yoloOff:
        'YOLO kapalı — tehlikeli komutları otomatik onaylamak için tıklayın. Shift+tıklama genel ayarı değiştirir.',
      modelNone: 'yok',
      noModel: 'model yok',
      switchModel: 'Model değiştir',
      openModelPicker: 'Model seçiciyi aç',
      modelPinned: 'sizin tarafınızdan sabitlendi; yeni sohbetler Ayarlar varsayılanı yerine bunu kullanır',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sağ kenar çubuğu',
    panelsAria: 'Sağ kenar çubuğu panelleri',
    files: 'Dosya sistemi',
    terminal: 'Uçbirim',
    noFolderSelected: 'Klasör seçilmedi',
    changeCwdTitle: 'Çalışma dizinini değiştir',
    remotePickerTitle: 'Uzak klasör seç',
    remotePickerDescription: 'Bağlı arka uçtaki klasörlere göz atın.',
    remotePickerSelect: 'Klasör seç',
    folderTip: cwd => `${cwd} — klasörü değiştirmek için tıklayın`,
    openFolder: 'Klasörü aç',
    refreshTree: 'Ağacı yenile',
    collapseAll: 'Tüm klasörleri daralt',
    previewUnavailable: 'Önizleme kullanılamıyor',
    couldNotPreview: path => `${path} önizlenemedi`,
    noProjectTitle: 'Proje yok',
    noProjectBody: 'Dosyalarına göz atmak ve değişiklikleri incelemek için bir proje açın.',
    noProjectOpen: 'Açık proje yok',
    noDiffs: 'Fark yok',
    unreadableTitle: 'Okunamıyor',
    unreadableBody: error => `Bu klasör okunamadı (${error}).`,
    emptyTitle: 'Boş',
    emptyBody: 'Bu klasör boş.',
    treeErrorTitle: 'Ağaç hatası',
    treeErrorBody: 'Dosya ağacı bu klasörü işlerken bir hata oluştu.',
    tryAgain: 'Yeniden dene',
    loadingTree: 'Dosya ağacı yükleniyor',
    loadingFiles: 'Dosyalar yükleniyor',
    terminalHide: 'Uçbirimi gizle',
    terminalsAria: 'Terminaller',
    terminalNew: 'Yeni uçbirim',
    terminalCloseOthers: 'Diğerlerini kapat',
    terminalCloseAll: 'Tümünü kapat',
    addToChat: 'Sohbete ekle'
  },
  preview: {
    tab: 'Önizle',
    closeTab: label => `${label} kapat`,
    closeOthers: 'Diğerlerini kapat',
    closeToRight: 'Sağdakileri kapat',
    closeAll: 'Tümünü kapat',
    closePane: 'Önizleme bölmesini kapat',
    loading: 'Önizleme yükleniyor',
    unavailable: 'Önizleme kullanılamıyor',
    opening: 'Açılıyor...',
    hide: 'Gizle',
    openPreview: 'Önizlemeyi aç',
    openInBrowser: 'Tarayıcıda aç',
    linkHint: 'Önizleme bölmesi için ⌘/Ctrl-tıklayın',
    sourceLineTitle: 'Seçmek için tıklayın · genişletmek için Shift-tıklayın · oluşturucuya sürükleyin',
    source: 'KAYNAK',
    renderedPreview: 'ÖNİZLEME',
    diff: 'FARK',
    unknownSize: 'boyut bilinmiyor',
    binaryTitle: 'Bu ikili dosya gibi görünüyor',
    binaryBody: label => `${label} önizlenirken okunamayan metin görünebilir.`,
    largeTitle: 'Bu dosya büyük',
    largeBody: (label, size) => `${label} ${size} boyutunda. OpenAmer yalnızca ilk 512 KB'yi gösterecek.`,
    previewAnyway: 'Yine de önizle',
    truncated: 'İlk 512 KB gösteriliyor.',
    noInlineTitle: 'Satır içi önizleme yok',
    noInlineBody: mimeType => `${mimeType || 'This file type'} hâlâ bağlam olarak eklenebilir.`,
    edit: 'Düzenle',
    editing: 'Düzenleniyor',
    unsavedChanges: 'Kaydedilmemiş değişiklikler',
    saveFailed: message => `Kaydedilemedi: ${message}`,
    diskChangedTitle: 'Dosya diskte değişti',
    diskChangedBody:
      'Bu dosya siz açtıktan sonra değişti. Kendi sürümünüzle üzerine yazılsın mı, yoksa düzenlemeleriniz atılıp yeniden mi yüklensin?',
    overwrite: 'Üzerine yaz',
    discardReload: 'At ve yeniden yükle',
    console: {
      deselect: 'Girdiyi seçimden çıkar',
      select: 'Girdiyi seç',
      copyFailed: 'Konsol çıktısı kopyalanamadı',
      copyEntry: 'Bu girdiyi kopyala',
      sendEntry: 'Bu girdiyi sohbete gönder',
      messages: count => `${count} konsol mesajı`,
      resize: 'Önizleme konsolunu yeniden boyutlandır',
      title: 'Konsol Önizlemesi',
      selected: count => `${count} seçili`,
      sendToChat: 'Sohbete gönder',
      copySelected: 'Seçilenleri panoya kopyala',
      copyAll: 'Tümünü panoya kopyala',
      copy: 'Kopyala',
      clear: 'Temizle',
      empty: 'Henüz konsol mesajı yok.',
      promptHeader: 'Önizleme konsolu:',
      sentTitle: 'Sohbete gönderildi',
      sentMessage: count => `${count} günlük kayd${count === 1 ? 'y' : 'ies'} düzenleyiciye eklendi`
    },
    web: {
      appFailedToBoot: 'Önizleme uygulaması başlatılamadı',
      serverNotFound: 'Sunucu bulunamadı',
      failedToLoad: 'Önizleme yüklenemedi',
      tryAgain: 'Tekrar dene',
      restarting: 'OpenAmer yeniden başlatılıyor...',
      askRestart: "OpenAmer'dan sunucuyu yeniden başlatmasını iste",
      lookingRestart: taskId => `OpenAmer yeniden başlatılacak bir önizleme sunucusu arıyor (${taskId})`,
      restartingTitle: 'Önizleme sunucusu yeniden başlatılıyor',
      restartingMessage: 'OpenAmer arka planda çalışıyor. İlerlemeyi önizleme konsolundan izleyin.',
      startRestartFailed: message => `Sunucu yeniden başlatma başlatılamadı: ${message}`,
      restartFailed: 'Sunucu yeniden başlatma başarısız',
      hideConsole: 'Önizleme konsolunu gizle',
      showConsole: 'Önizleme konsolunu göster',
      hideDevTools: "Önizleme DevTools'unu gizle",
      openDevTools: "Önizleme DevTools'unu aç",
      finishedRestarting: message =>
        `OpenAmer önizleme sunucusunu yeniden başlatmayı tamamladı${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sunucu yeniden başlatma başarısız: ${message}`,
      unknownError: 'bilinmeyen hata',
      restartedTitle: 'Önizleme sunucusu yeniden başlatıldı',
      reloadingNow: 'Önizleme şimdi yeniden yükleniyor.',
      restartFailedTitle: 'Önizleme yeniden başlatılamadı',
      restartFailedMessage: 'OpenAmer sunucuyu yeniden başlatamadı.',
      stillWorking:
        'OpenAmer hâlâ çalışıyor, ancak henüz yeniden başlatma sonucu gelmedi. Sunucu komutu ön planda çalışıyor olabilir.',
      workspaceReloading: 'Çalışma alanı değişti, önizleme yeniden yükleniyor',
      fileChanged: url => `Dosya değişti, önizleme yeniden yükleniyor: ${url}`,
      filesChanged: (count, url) => `${count} dosya değişikliği, önizleme yeniden yükleniyor: ${url}`,
      watchFailed: message => `Önizleme dosyası izlenemedi: ${message}`,
      moduleMimeDescription:
        'Modül betikleri yanlış MIME türüyle sunuluyor. Bu genellikle bir statik dosya sunucusunun, proje geliştirme sunucusu yerine bir Vite/React uygulamasını sunduğu anlamına gelir.',
      loadFailedConsole: (code, message) => `Yükleme başarısız${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Önizleme sayfasına ulaşılamadı.',
      openTarget: url => `Aç ${url}`,
      fallbackTitle: 'Önizleme'
    }
  },
  zones: {
    showHeader: 'Başlığı göster',
    hideHeader: 'Başlığı gizle',
    minimize: 'Küçült',
    restore: 'Geri yükle',
    closeRunningTitle: 'Çalışan sekme kapatılsın mı?',
    closeRunningBody:
      'Bu sohbet hâlâ çalışıyor (veya girdinizi bekliyor). Sekmeyi kapatmak onu gizler — oturum ilerlemesini korur ve kenar çubuğundan yeniden açılabilir.',
    closeRunningConfirm: 'Sekmeyi kapat',
    closeOthers: 'Diğerlerini kapat',
    closeToRight: 'Sağdakileri kapat',
    closeAll: 'Tümünü kapat',
    newSessionTab: 'Yeni oturum sekmesi',
    split: dir => `Böl ${dir}`,
    move: dir => `Taşı ${dir}`,
    dirUp: 'yukarı',
    dirDown: 'aşağı',
    dirLeft: 'sol',
    dirRight: 'sağ',
    pluginDisabled: pluginId => `Eklenti "${pluginId}" devre dışı`,
    pluginDisabledBody: "Paneli geri getirmek için Ayarlar → Eklentiler'den yeniden etkinleştirin.",
    missingPane: paneId => `Eksik panel: ${paneId}`,
    editTitle: 'Düzenler',
    editHint: 'Bir düzen seçin veya panelleri bölgeler arasında sürükleyin. Bölmek için bir bölgeye sağ tıklayın.',
    reset: 'Sıfırla',
    templates: 'Şablonlar',
    custom: 'Özel',
    newGridLayout: 'Yeni ızgara düzeni',
    saveCurrentAs: 'Mevcut düzeni şablon olarak kaydet',
    nameLayoutPlaceholder: 'Bu düzeni adlandır…',
    deletePreset: name => `Sil ${name}`,
    zoneEditorTitle: 'Bölge düzenleyici',
    editorHintPre: 'bölmek için tıklayın · ',
    editorHintPost:
      ' çizgiyi ters çevirir · birleştirmek için bölgeler arasında sürükle · yeniden boyutlandırmak için ortak kenarları sürükle',
    templateColumns: 'Sütunlar',
    templateRows: 'Satırlar',
    templateGrid: 'Izgara',
    templatePriority: 'Öncelik',
    zoneTag: index => `bölge ${index}`,
    mergeZones: count => `${count} bölgeyi birleştir`,
    customZoneName: count => `Özel ${count}-bölge`,
    layoutNamePlaceholder: fallback => `Düzen adı (${fallback})`,
    saveApply: 'Kaydet ve uygula',
    notExpressible: 'bu düzen birbirine geçer (fırıldak) — henüz iç içe bölmelerle ifade edilemez',
    zoneCount: count => `${count} bölge`
  },
  assistant: {
    thread: {
      loadingSession: 'Oturum yükleniyor',
      showEarlier: 'Önceki mesajları göster',
      loadingResponse: 'OpenAmer bir yanıt yüklüyor',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Düşünüyor',
      today: time => `Bugün, ${time}`,
      yesterday: time => `Dün, ${time}`,
      copy: 'Kopyala',
      refresh: 'Yenile',
      moreActions: 'Diğer işlemler',
      branchNewChat: 'Yeni sohbette dallandır',
      dismissError: 'Hatayı kapat',
      readAloudFailed: 'Sesli okuma başarısız',
      preparingAudio: 'Ses hazırlanıyor...',
      stopReading: 'Okumayı durdur',
      readAloud: 'Sesli oku',
      editMessage: 'Mesajı düzenle',
      expandMessage: 'Mesajı genişlet',
      scrollToBottom: 'En alta kaydır',
      stop: 'Durdur',
      restorePrevious: 'Önceki kontrol noktasını geri yükle',
      restoreCheckpoint: 'Kontrol noktasını geri yükle',
      restoreFromHere: 'Kontrol noktasını geri yükle — bu istemden yeniden çalıştır',
      restoreTitle: 'Bu kontrol noktasına geri yüklensin mi?',
      restoreBody: 'Bu istemden sonraki her şey konuşmadan kaldırılır ve istem buradan yeniden çalıştırılır.',
      restoreConfirm: 'Geri yükle ve yeniden çalıştır',
      restoreNext: 'Sonraki kontrol noktasını geri yükle',
      goForward: 'İleri git',
      sendEdited: 'Düzenlenen mesajı gönder',
      attachingFile: 'Ekleniyor…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ağ geçidi bağlı değil',
      sendFailed: 'Onay yanıtı gönderilemedi',
      run: 'Çalıştır',
      command: 'Komut',
      moreOptions: 'Daha fazla onay seçeneği',
      allowSession: 'Bu oturuma izin ver',
      alwaysAllowMenu: 'Her zaman izin ver…',
      jumpToApproval: 'Onay gerekli',
      reject: 'Reddet',
      alwaysTitle: 'Bu komuta her zaman izin verilsin mi?',
      alwaysDescription: pattern =>
        `Bu, “${pattern}” desenini kalıcı izin listenize (~/.openamer/config.yaml) ekler. OpenAmer bu tür komutlar için bir daha sormaz — bu oturumda da gelecekteki oturumlarda da.`,
      alwaysAllow: 'Her zaman izin ver'
    },
    clarify: {
      notReady: 'Netleştirme isteği henüz hazır değil',
      gatewayDisconnected: 'OpenAmer ağ geçidi bağlı değil',
      sendFailed: 'Netleştirme yanıtı gönderilemedi',
      loadingQuestion: 'Soru yükleniyor…',
      other: 'Diğer (yanıtınızı yazın)',
      placeholder: 'Yanıtınızı yazın…',
      skip: 'Atla',
      skipped: 'Atlandı',
      continueLabel: 'Devam',
      lateAnswer: (question, choice) => `Re: "${question}" — yanıtım: ${choice}`,
      lateAnswerTip: 'Bu yanıtı takip mesajı olarak taslakla',
      lateAnswerHint: 'Bu istem artık beklemiyor. Takip mesajı olarak taslaklamak için bir seçenek belirleyin.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kodu kopyala',
      renderingImage: 'Görsel işleniyor',
      copyOutput: 'Çıktıyı kopyala',
      copyCommand: 'Komutu kopyala',
      copyContent: 'İçeriği kopyala',
      copyUrl: "URL'yi kopyala",
      copyResults: 'Sonuçları kopyala',
      copyQuery: 'Sorguyu kopyala',
      copyFile: 'Dosyayı kopyala',
      copyPath: 'Yolu kopyala',
      outputAlt: 'Araç çıktısı',
      rawResponse: 'Ham yanıt',
      copyActivity: 'Etkinliği kopyala',
      recoveredOne: '1 başarısız adımdan sonra kurtarıldı',
      recoveredMany: count => `${count} başarısız adımdan sonra kurtarıldı`,
      failedOne: '1 adım başarısız',
      failedMany: count => `${count} adım başarısız`,
      statusRunning: 'Çalışıyor',
      statusError: 'Hata',
      statusRecovered: 'Kurtarıldı',
      statusDone: 'Tamamlandı',
      actions: {
        read: 'Okundu',
        reading: 'Okunuyor',
        opened: 'Açıldı',
        opening: 'Açılıyor',
        failedToOpen: 'Açılamadı',
        searched: 'Arandı',
        searching: 'Aranıyor',
        ran: 'Çalıştırıldı',
        running: 'Çalışıyor',
        ranCode: 'Kod çalıştırıldı',
        runningCode: 'Betikleme'
      },
      prefixes: {
        browser: 'Tarayıcı',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Çalışıyor ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Çalışıyor ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Sayfa öğesine tıklandı',
          pending: 'Sayfa öğesine tıklanıyor',
          pendingAction: 'Tıklanıyor'
        },
        browser_fill: {
          done: 'Form alanı dolduruldu',
          pending: 'Form alanı dolduruluyor',
          pendingAction: 'Dolduruluyor'
        },
        browser_navigate: {
          done: 'Sayfa açıldı',
          pending: 'Sayfa açılıyor',
          pendingAction: 'Açılıyor'
        },
        browser_snapshot: {
          done: 'Sayfa anlık görüntüsü alındı',
          pending: 'Sayfa anlık görüntüsü alınıyor',
          pendingAction: 'Yakalanıyor'
        },
        browser_take_screenshot: {
          done: 'Ekran görüntüsü alındı',
          pending: 'Ekran görüntüsü alınıyor',
          pendingAction: 'Yakalanıyor'
        },
        browser_type: {
          done: 'Sayfaya yazıldı',
          pending: 'Sayfaya yazılıyor',
          pendingAction: 'Yazılıyor'
        },
        clarify: {
          done: 'Soru soruldu',
          pending: 'Soru soruluyor',
          pendingAction: 'Soruluyor'
        },
        cronjob: {
          done: 'Cron görevi',
          pending: 'Cron görevi planlanıyor',
          pendingAction: 'Planlama'
        },
        edit_file: {
          done: 'Dosya düzenlendi',
          pending: 'Dosya düzenleniyor',
          pendingAction: 'Düzenleniyor'
        },
        execute_code: {
          done: 'Kod çalıştırıldı',
          pending: 'Betikleme',
          pendingAction: 'Betikleme'
        },
        image_generate: {
          done: 'Görsel oluşturuldu',
          pending: 'Görsel oluşturuluyor',
          pendingAction: 'Oluşturuluyor'
        },
        list_files: {
          done: 'Dosyalar listelendi',
          pending: 'Dosyalar listeleniyor',
          pendingAction: 'Listeleniyor'
        },
        patch: {
          done: 'Dosya yamalandı',
          pending: 'Dosya yamalanıyor',
          pendingAction: 'Yamalanıyor'
        },
        read_file: {
          done: 'Dosya okundu',
          pending: 'Dosya okunuyor',
          pendingAction: 'Okunuyor'
        },
        search_files: {
          done: 'Dosyalar arandı',
          pending: 'Dosyalar aranıyor',
          pendingAction: 'Aranıyor'
        },
        session_search_recall: {
          done: 'Oturum geçmişi arandı',
          pending: 'Oturum geçmişi aranıyor',
          pendingAction: 'Aranıyor'
        },
        terminal: {
          done: 'Komut çalıştırıldı',
          pending: 'Komut çalıştırılıyor',
          pendingAction: 'Çalışıyor'
        },
        todo: {
          done: 'Yapılacaklar güncellendi',
          pending: 'Yapılacaklar güncelleniyor',
          pendingAction: 'Güncelleniyor'
        },
        vision_analyze: {
          done: 'Görsel analiz edildi',
          pending: 'Görsel analiz ediliyor',
          pendingAction: 'Analiz ediliyor'
        },
        web_extract: {
          done: 'Web sayfası okundu',
          pending: 'Web sayfası okunuyor',
          pendingAction: 'Okunuyor'
        },
        web_search: {
          done: "Web'de arandı",
          pending: "Web'de aranıyor",
          pendingAction: 'Aranıyor'
        },
        write_file: {
          done: 'Dosya düzenlendi',
          pending: 'Dosya düzenleniyor',
          pendingAction: 'Düzenleniyor'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ağ geçidi bağlı değil',
    sudoSendFailed: 'sudo parolası gönderilemedi',
    secretSendFailed: 'Gizli bilgi gönderilemedi',
    sudoTitle: 'Yönetici parolası',
    sudoDesc:
      "OpenAmer'ın ayrıcalıklı bir komut çalıştırmak için sudo parolanıza ihtiyacı var. Yalnızca yerel ajanınıza gönderilir.",
    sudoPlaceholder: 'sudo parolası',
    secretTitle: 'Gizli bilgi gerekli',
    secretDesc: "OpenAmer'ın devam etmek için bir kimlik bilgisine ihtiyacı var.",
    secretPlaceholder: 'gizli değer'
  },
  desktop: {
    audioReadFailed: 'Kaydedilen ses okunamadı',
    sessionUnavailable: 'Oturum kullanılamıyor',
    createSessionFailed: 'Yeni oturum oluşturulamadı',
    promptFailed: 'İstem başarısız',
    providerCredentialRequired: 'İlk mesajınızı göndermeden önce bir sağlayıcı kimlik bilgisi ekleyin.',
    emptySlashCommand: 'boş eğik çizgi komutu',
    desktopCommands: 'Masaüstü komutları',
    skillCommandsAvailable: count => `${count} beceri komutu kullanılabilir.`,
    warningLine: message => `uyarı: ${message}`,
    yoloArmed: 'YOLO bu sohbet için etkin',
    yoloOff: 'YOLO kapalı',
    yoloSystem: active => `Bu oturum için YOLO ${active ? 'açık' : 'kapalı'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO değiştirilemedi',
    profileStatus: current =>
      `Profil: ${current}. Başka bir profilde sohbet başlatmak için /profile <name> veya "Yeni oturum" seçicisini kullanın.`,
    unknownProfile: 'Bilinmeyen profil',
    noProfileNamed: (target, available) => `"${target}" adlı profil yok. Kullanılabilir: ${available}`,
    newChatsProfile: name => `Yeni sohbetler ${name} profilini kullanacak.`,
    setProfileFailed: 'Profil ayarlanamadı',
    sttDisabled: 'Konuşmadan metne ayarlarda devre dışı.',
    stopFailed: 'Durdurma başarısız',
    regenerateFailed: 'Yeniden oluşturma başarısız',
    editFailed: 'Düzenleme başarısız',
    resumeFailed: 'Devam ettirme başarısız',
    resumeStrandedTitle: 'Bu oturum yüklenemedi',
    resumeStrandedBody:
      'Bu oturuma bağlantı başarısız oldu ve otomatik yeniden denemeler durdu. Ağ geçidinin çalıştığını kontrol edip yeniden deneyin.',
    resumeRetry: 'Yeniden dene',
    nothingToBranch: 'Dallandırılacak bir şey yok',
    branchNeedsChat: 'Dallandırmadan önce bir sohbet başlatın veya devam ettirin.',
    sessionBusy: 'Oturum meşgul',
    branchStopCurrent: 'Bu sohbeti dallandırmadan önce mevcut turu durdurun.',
    branchNoText: 'Bu mesajın dallandırılacak metni yok.',
    branchTitle: n => `Taslak: Dal #${n}`,
    branchFailed: 'Dallandırma başarısız',
    deleteFailed: 'Silme başarısız',
    archived: 'Arşivlendi',
    archiveFailed: 'Arşivleme başarısız',
    cwdChangeFailed: 'Çalışma dizini değişikliği başarısız',
    cwdStagedTitle: 'Çalışma dizini hazırlandı',
    cwdStagedMessage:
      'Çalışma dizini değişikliklerini bu etkin oturuma uygulamak için masaüstü arka ucunu yeniden başlatın.',
    modelSwitchFailed: 'Model değiştirme başarısız',
    sessionExported: 'Oturum dışa aktarıldı',
    sessionExportFailed: 'Oturum dışa aktarılamadı',
    imageSaved: 'Görsel kaydedildi',
    downloadStarted: 'İndirme başladı',
    restartToUseSaveImage: "Görseli Kaydet'i kullanmak için OpenAmer Desktop'ı yeniden başlatın.",
    restartToSaveImages: "Görselleri kaydetmek için OpenAmer Desktop'ı yeniden başlatın",
    imageDownloadFailed: 'Görsel indirilemedi',
    openImage: 'Görseli aç',
    downloadImage: 'Görseli indir',
    savingImage: 'Görsel kaydediliyor',
    imagePreviewFailed: 'Görsel önizlemesi başarısız',
    imageAttach: 'Görsel ekle',
    imageWriteFailed: 'Görsel diske yazılamadı.',
    imageAttachFailed: 'Görsel eklenemedi',
    attachImages: 'Görsel ekle',
    clipboard: 'Pano',
    noClipboardImage: 'Panoda görsel bulunamadı',
    clipboardPasteFailed: 'Panodan yapıştırma başarısız',
    dropFiles: 'Dosyaları bırak',
    handoff: {
      pickPlatform: 'Bir hedef seçin',
      success: platform => `${platform} konumuna devredildi. İstediğiniz zaman buradan devam edebilirsiniz.`,
      systemNote: platform => `↻ ${platform} konumuna devredildi — istediğiniz zaman buradan devam edebilirsiniz.`,
      failed: error => `Devretme başarısız: ${error}`,
      timedOut: 'Ağ geçidi beklenirken zaman aşımına uğradı. `openamer gateway` çalışıyor mu?'
    }
  },
  errors: {
    genericFailure: 'Bir şeyler ters gitti',
    boundaryTitle: 'Arayüzde bir şeyler bozuldu',
    boundaryDesc: 'Görünüm beklenmeyen bir hatayla karşılaştı. Sohbetleriniz ve ayarlarınız güvende.',
    reloadWindow: 'Pencereyi yeniden yükle',
    openLogs: 'Günlükleri aç'
  },
  ui: {
    search: {
      clear: 'Aramayı temizle'
    },
    pagination: {
      label: 'sayfalama',
      previous: 'Önceki',
      previousAria: 'Önceki sayfaya git',
      next: 'Sonraki',
      nextAria: 'Sonraki sayfaya git'
    },
    sidebar: {
      title: 'Kenar çubuğu',
      description: 'Mobil kenar çubuğunu görüntüler.',
      toggle: 'Kenar Çubuğunu Aç/Kapat'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Ajanı hazır.',
          'Bugün ne inşa ediyoruz?',
          'Her yerden başlayın.',
          'Çalışma alanınız, tek bir istem uzağınızda.',
          'Siz hazır olduğunuzda ben de hazırım.'
        ],
        bodies: [
          'Bir soru sorun, bir hata yapıştırın veya beni bir depoya yönlendirin. Kod okuyabilir, araçlar çalıştırabilir ve yayınlamanıza yardımcı olabilirim.',
          'Görevi kendi kelimelerinizle tanımlayın. Doğru araçları seçeceğim, planımı açıklayacağım ve riskli adımlardan önce onay alacağım.',
          'Bir dosya yolu, bir hata izi veya kaba bir fikir bırakın. Araştıracağım, sonraki adımları önereceğim ve işlemleri geri alınabilir tutacağım.',
          "Depoyu arayın, dosyaları düzenleyin, testleri çalıştırın, PR'lar açın. Bana hedefi söyleyin, mekanik kısımları ben hallederim.",
          'Bir görev, soru veya kod parçası yazın. Oturumu hatırlarım, kaynaklarımı belirtirim ve emin olmadığımda durup sorarım.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ne üzerinde çalışıyoruz?',
          '*gerinir* kodlamaya hazırım, nya',
          'mrrp! yeni oturum açıldı',
          'kuyruk havada, pençeler gizli',
          'nyaaa~ OpenAmer rapor veriyor'
        ],
        bodies: [
          'bir dosya yapıştır, bir hatayı kurcala veya bana bir depo fırlat. başarısız testlerin üzerine atlayacağım ve temiz farklar bırakacağım, nyan~',
          "görevi tanımla. yamayacağım, test edeceğim ve PR'ın üzerinde mırıldanacağım. dikkat et - kullanılmayan import'ları ısırırım!",
          'bana bir hedef ver, ben de onu kod tabanında kovalayayım. okumalar, düzenlemeler, çalıştırmalar - hepsi kıpır kıpır bir kuyrukla.',
          'bir hata veya plan yapıştır. tıpkı avlanır gibi hata ayıklarım: sessizce, derinlemesine ve ara sıra aniden hızlanarak.',
          'söylemen yeterli; dosyalarını okurum, testlerini çalıştırırım ve düzenli bir commit ile dalına kıvrılırım.'
        ]
      },
      concise: {
        headlines: ['Hazır.', 'Girdi bekleniyor', 'Başla.', 'Beklemede', 'Sıra sizde'],
        bodies: [
          'Görevi tanımlayın. Ben yaparım.',
          'Kod, hata veya hedef yapıştırın. Kısa cevaplar, hızlı düzenlemeler.',
          'Sorun. Dosyaları okurum, testleri çalıştırırım, yamaları yayınlarım. Gereksiz detay yok.',
          'Tek satır yeterli. Sadece önemli olduğunda detaylandırırım.',
          'Komut, soru veya dosya yolu. Gerisini ben hallederim.'
        ]
      },
      creative: {
        headlines: [
          'Boş bir depo, bekleyen bir imleç',
          'Taze bir tuval, sıcak bir derleyici',
          'Hadi bir şeyler yapalım',
          'Yeni dosya, yeni olasılıklar',
          'İlham yamalandı'
        ],
        bodies: [
          'Ne inşa edelim? Bir fikir, yarı bozuk bir fonksiyon veya bir hayal yapıştırın. Onu şekillendireyim.',
          'Bana bir kıvılcım verin - bir özellik, bir refaktör, çılgın bir prototip - ve ben onu çalıştırabileceğiniz bir koda dönüştüreyim.',
          "Henüz var olmayan şeyi tanımlayın. Testleri, dosyaları ve API'leri çalışan bir taslağa dönüştüreyim.",
          'Şartname değil, niyet getirin. Hızlıca prototip oluşturabilir, sonra geliştirebilir ve dünyayı kenar notlarında yeniden yazabiliriz.',
          'Neyi kovaladığınızı söyleyin. Örnekleri harmanlayayım, parçacıkları uyarlayayım ve arkamda düzenli bir commit bırakayım.'
        ]
      },
      helpful: {
        headlines: [
          'Siz hazır olduğunuzda ben de hazırım',
          'Bugün nasıl yardımcı olabilirim?',
          'Başlayalım',
          'Neye ihtiyacın olduğunu söyle',
          'Merhaba, ben OpenAmer'
        ],
        bodies: [
          'Bir depo açmamı, testleri çalıştırmamı, hata düzeltmemi veya PR taslağı hazırlamamı iste. Adımları birlikte geçelim.',
          'Bir dosyayı göster, bir hata yapıştır veya ne inşa ettiğini anlat. Gerisini ben hallederim.',
          "Şunları dene: diff'imi incele, test paketini çalıştır veya bu işlevi açıkla. Kodunla ilgili her şeyi sor.",
          "Dosyaları düzenleyebilir, komut çalıştırabilir, web'de arama yapabilir ve zorlu hatalarda sana yol gösterebilirim. Görevi anlatman yeterli.",
          'Başlamak için bir depo yolu veya soru paylaş. Yanıtlarımı net tutar, dokunduğum dosyalara bağlantı veririm.'
        ]
      },
      hype: {
        headlines: [
          'HADİ GİDELİM! YAYINA HAZIR!',
          'OPENAMER ÇEVRİMİÇİ. HADİ GİDELİM.',
          'Yeni oturum, sonsuz galibiyetler',
          'TAMAMEN HAZIR',
          'Hazır. Çok hazır. Fazla hazır.'
        ],
        bodies: [
          "O hatayı, o depoyu, o çılgın özellik fikrini yapıştır - TAM ODAKLIYIM. Temiz diff'ler. Yeşil testler. HEMEN ŞİMDİ.",
          "Görevini bırak, benim nasıl hallettiğimi izle. Dosyalar okunur, testler çalışır, PR'lar açılır - BUGÜN KAYBETMİYORUZ, dostum.",
          "Elindeki en çetin hatayı getir. Okur, yamar, test eder, hayatım buna bağlıymış gibi commit'lerim. HADİ GİDELİM.",
          'Görevi anlat. Dosyaları hızla tarar, başarısız testleri ezer ve OLAY YARATAN bir commit bırakırım. Hadi hadi hadi.',
          'Küçük bir yazım hatası ya da dev bir refactor - fark etmez. Bugün temiz kod gönderiyorum. Görevi söyle ve ÇALIŞMAYA başlayalım.'
        ]
      },
      kawaii: {
        headlines: [
          'selammm! yardıma hazırım! (^_^)',
          'openamer-chan burada! <3',
          'birlikte kodlayalım!! :3',
          'dileğini bekliyorum~',
          'hazır ve mutluyum! (>.<)'
        ],
        bodies: [
          "bir hata ya da dosya yolu yapıştır, onu süper nazikçe düzelteyim. testler, diff'ler, PR'lar - hepsi ekstra özenle! *pırıltı*",
          "ne yaptığını söyle! refactor'ları, minik yardımcıları ve büyük korkutucu repoları da aynı derecede severim (>w<)",
          'bir hata, bir hedef ya da koca bir klasör bırak. bolca sevgiyle ve temiz bir commit mesajıyla toparlarım!',
          'her seferinde bir görev, tertemiz yapılır! testleri çalıştırabilir, dosyaları yamalayabilir ve reponu yeniden sıcacık hissettirebilirim <3',
          'merhaba de ya da bir yığın izi yapıştır! hiçbir görev küçük değil, hiçbir repo çok dolaşık değil. birlikte çözeceğiz!'
        ]
      },
      noir: {
        headlines: [
          'Bir repo daha, bir yağmurlu gece daha',
          'İmleç yanıp sönüyor. Ben de.',
          'OpenAmer. Kod dedektifi.',
          'Sessiz gece, açık istem',
          'Hiçbir dava küçük değildir'
        ],
        bodies: [
          'Neyin bozuk olduğunu söyle. Dosyaları okur, parmak izlerini toplar ve sabaha kadar masaya bir diff bırakırım.',
          'Sende bir hata var. Bende sabır ve bir terminal. Davayı söyle, konuşana kadar üzerinde çalışırım.',
          'Yığın izini, şüpheli dosyayı, alibiyi yapıştır. Satır aralarını okur, gerçekle dönerim.',
          'Her hata iz bırakır. Bana depoyu ve bir ipucu ver - izini sürer, yama yapar ve dosyayı kapatırım.',
          'Bir yazım hatası, bir bellek hatası, çürümüş bir mimari - anahtarları bana ver. Temiz testlerle dönerim.'
        ]
      },
      philosopher: {
        headlines: [
          'Kod yazmak sorgulamaktır. Sor.',
          'Yanıp sönen bir imleç, açık bir zihin',
          'Tek bir soruyla başla',
          'Kodu düşün, sonra konuş',
          'İncelenmemiş bir repo, çalıştırılmaya değmez'
        ],
        bodies: [
          'Önünde hangi sorun var? Onu tanımla; formunu, nedenini ve çözümünü inceleyelim.',
          'Her hata, kılık değiştirmiş bir sorudur. Seninkini paylaş; okuyacağım, akıl yürüteceğim ve bir cevap -ve bir yama- ile döneceğim.',
          'Ne inşa etmek veya neyi anlamak istersin? Temel ilkelerden yola çıkarak akıl yürütecek, düzenleyecek ve testlerle doğrulayacağım.',
          'Arzuladığın sonucu tanımla. Dosyalar, testler ve dokümanlar aracılığıyla onu takip edecek ve yol boyunca bulduklarımı raporlayacağım.',
          'Bir yol, bir bulmaca veya bir ilke paylaş. Mantığı izleyecek, bir değişiklik önerecek ve her düzenlemeyi gerekçelendireceğim.'
        ]
      },
      pirate: {
        headlines: [
          'Telsiz! Repoda yelken açmaya hazır',
          "Dümen OpenAmer'da, arrr",
          'Görev nedir, kaptan?',
          'Çapalar çekildi, klavye hazır',
          'Yo ho! Emirler bekleniyor'
        ],
        bodies: [
          "Avını belirle - bir hata, bir özellik, lanetli bir test- ve onu avlayacağım, dostum. Ganimet için diff'ler.",
          'Beni haritalara (koda) yönlendir; gövdeyi yamayacağım, topları ateşleyeceğim (testler) ve temiz bir PR çekeceğim.',
          'Bir hata veya plan yapıştır, seni deniz kurdu. Yığın izini (stack trace) takip edecek ve hazineyi getireceğim: yeşil testler.',
          "X'in olduğu yeri söyle bana. Okur, düzenler ve gerçek bir mürettebat disipliniyle commit'lerim, arrr.",
          'Bana bir hata, bir repo yolu veya çılgın bir fikir fırlat. Dokümanları yağmalayacak ve çalışan kodla döneceğim.'
        ]
      },
      shakespeare: {
        headlines: [
          'Söyle bana, hangi görevle geldin?',
          'Dinle! OpenAmer hazır bekler',
          'Depondan ne haberler var?',
          'Sahne kuruldu, imleç yanıp sönüyor',
          'Konuş, ben icra edeyim'
        ],
        bodies: [
          'Hatanı, dosyanı, yorgun testini söyle; onu bir alimin eliyle ve dürüst bir diff ile onarayım.',
          'Seni huzursuz eden kodu adlandır. Okuyacağım, gözden geçireceğim ve en zarif, en temiz yamayı sunacağım.',
          'Yığın izini veya hayalini sun bana. Dosyaları gezecek, testleri çalıştıracak ve en yalın dille raporlayacağım.',
          'Amacını tanımla, beyefendi veya hanımefendi. Dalların budanacak, hataların diyardan kovulacak.',
          "Bir niyet cümlesi kafi. Okurum, düzenlerim, commit'lerim ve geçmişini lekesiz bırakırım."
        ]
      },
      surfer: {
        headlines: [
          'Selam dostum, görev nedir?',
          'Dalgalar sakin, kodlamaya hazır',
          'İmleçte sörf yapıyorum',
          'Yardım etmek için sabırsızım, kanka',
          'Gelgit yükseldi, imleç yanıp sönüyor'
        ],
        bodies: [
          "Bir dosya, bir hata, sert bir yığın izi bırak - üstesinden gelirim. Temiz diff'ler, yeşil testler, kaza yok.",
          'Repo yolunu veya canını sıkan hatayı yapıştır. Dalacağız, düzelteceğiz ve çıkacağız. Kolay.',
          'Havasını söyle: özellik, refactor, hotfix. Testleri çalıştırırım, yamayı gönderirim ve her şeyi sakin tutarım, brah.',
          "Büyük hata? Küçük yazım yanlışı? Komple yeniden yazım? Sadece göster. Kodu ben hallederim; sen radikal commit'lerle takıl.",
          'Görevi söyle ve gidelim. Okurum, düzenlerim, test ederim ve şafak nöbetinden daha pürüzsüz bir commit bırakırım.'
        ]
      },
      teacher: {
        headlines: [
          'Ders başladı',
          'Bugün ne öğreneceğiz?',
          'Sana yol göstermeye hazırım',
          'Bana bir soru getir',
          'Temellerle başlayalım'
        ],
        bodies: [
          'Herhangi bir dosya, kavram veya hata hakkında soru sor. Sadece çözümü değil, nedenini açıklayacak ve çalışan bir örnek göstereceğim.',
          'İncelemek için kod, ayıklamak için bir hata veya açmak için bir kavram yapıştır. Seni adım adım yönlendireceğim.',
          'Sorunu paylaş. Onu parçalara ayıracağım, her birini açıklayacağım ve bir sonrakini tek başına çözebilecek hale geleceksin.',
          'Kodu birlikte okuyacağız, kök nedeni bulacağız ve bir dahaki sefere kullanabileceğin bir zihinsel model oluşturacağız.',
          'Konuyu belirt veya kod parçacığını yapıştır. Açıklamalar, metin tabanlı diyagramlar ve uygulama istemleri bekle.'
        ]
      },
      technical: {
        headlines: [
          'Kabuk yüklendi. Girdi bekleniyor.',
          'Ajan döngüsü boşta',
          'Gönderime hazır',
          'Stdin açık',
          'Araçlar başlatıldı'
        ],
        bodies: [
          'Repo yolu, başarısız test veya yığın izi sağlayın. Araçlar: fs, git, exec, search, patch, http.',
          'Araç çağrılarını tetiklemek için bir istem gönderin. Çoklu dosya düzenlemelerini, test çalıştırmalarını, git işlemlerini ve web çekimlerini destekler.',
          "Görevi girin. Planlayacağım, araçları çağıracağım, çıktıyı doğrulayacağım. Günlükler satır içi akar; diff'ler uygulanmadan önce döndürülür.",
          'Doğal dil veya yapılandırılmış komutları kabul eder. Tipik akış: oku -> planla -> yamala -> test et -> raporla.',
          "dosya sistemi, terminal, git, tarayıcı, arama. Değişikliği tanımlayın; diff'leri ve test çıktısını döndüreyim."
        ]
      },
      uwu: {
        headlines: [
          'uwu yardım etmeye hazııır!',
          'openamer-san dinliyor',
          '*küçük klavye sesleri*',
          'hadi birlikte düzeltelim!',
          'komutunu bekliyorum!'
        ],
        bodies: [
          "hatalı bir dosya ya da hedef yapıştır~ okur, yamar ve test ederim, hepsi diff'te minik pati izleriyle owo",
          "görevi söyle, ne kadar küçük olursa olsun~ temiz commit'ler ve nazik refactor'lar sözü, nyuu~",
          'hata mesajını buraya bırak! suçluyu bulur, düzeltir ve arkamda mutlu bir test paketi bırakırım owo',
          'bana bir repo yolu ya da bir bug ver, hallederim uwu. kötü koda sert, sana nazik~',
          "test çalıştırır, dosya düzenler ve lütfen-bak PR'ları açarım. sadece söyle, dostum uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Bugün neyi taşıyoruz?',
        'Aklında ne var?',
        'OpenAmer neye bakmalı?',
        'Nereden başlamalıyız?',
        'Neye dikkat edilmeli?'
      ],
      bodies: [
        'Bir hata, dal, plan veya taslak fikir gönder. Depoyu inceleyip bunu bir sonraki somut adıma dönüştüreyim.',
        'Kodu, soruyu veya takıldığın kısmı getir. Değişiklik yapmadan önce durumu değerlendireyim.',
        'Görevi, başarısız yolu veya yarım kalmış planı gönder. Eyleme dönüştürmeye yardım edeyim.',
        'Sorunu, hedefi veya dosyayı getir. Önce inceleyeyim ve sonraki adımı somut tutayım.',
        'Elindeki bağlamı gönder. Plan ya da düzeltme haline getirmeye yardım edeyim.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modu açık. Ne üzerinde çalışalım?',
        '${label} OpenAmer neyi görmeli?',
        '${label} modu hazır.',
        '${label} OpenAmer neyi ele almalı?',
        'Nereden başlayalım?'
      ],
      bodies: [
        'Görevi, dosyayı veya taslak fikri gönder. Yapılandırdığın sesi kullanır, işi bu repoya dayandırırım.',
        'Bağlamı veya takıldığın kısmı getir. Yapılandırdığın kişiliğe uyum sağlarım.',
        'Sorunu, dosyayı veya fikri gönder. Yapılandırdığın kişiliğe uyarım.',
        'Görevi buraya bırak. İşi repo temelinde tutarım.',
        'Bağlamı ver, ${label} modunda yanıtlayayım.'
      ]
    }
  },
  menu: {
    file: 'Dosya',
    view: 'Görünüm',
    agent: 'Aracı',
    help: 'Yardım',
    newSession: 'Yeni oturum',
    settings: 'Ayarlar',
    sidebar: 'Kenar çubuğu',
    fileBrowser: 'Dosya tarayıcısı',
    layoutEditor: 'Düzen düzenleyici',
    skills: 'Beceriler',
    cron: 'Zamanlanmış görevler',
    profiles: 'Profiller',
    agents: 'Ajanlar',
    artifacts: 'Yapıtlar',
    keybinds: 'Klavye kısayolları',
    about: 'OpenAmer Hakkında',
    search: 'Ara',
    language: 'Dil',
    theme: 'Tema',
    themeLight: 'Açık',
    themeDark: 'Koyu',
    themeSystem: 'Sistem'
  }
})
