import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// az — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const az = defineLocale({
  common: {
    error: 'Xəta',
    expand: 'Genişləndir',
    failed: 'Uğursuz',
    formatJson: 'JSON formatla',
    free: 'Pulsuz',
    loading: 'Yüklənir…',
    notSet: 'Təyin edilməyib',
    refresh: 'Yenilə',
    remove: 'Sil',
    replace: 'Əvəz et',
    retry: 'Yenidən cəhd et',
    run: 'İşə sal',
    send: 'Göndər',
    set: 'Təyin et',
    skip: 'Keç',
    update: 'Güncəllə',
    on: 'Aktiv',
    off: 'Deaktiv',
    apply: 'Tətbiq et',
    back: 'Geri',
    save: 'Yadda saxla',
    saving: 'Yadda saxlanılır…',
    cancel: 'Ləğv et',
    change: 'Dəyiş',
    choose: 'Seç',
    clear: 'Təmizlə',
    close: 'Bağla',
    collapse: 'Yığ',
    confirm: 'Təsdiqlə',
    connect: 'Qoşul',
    connecting: 'Qoşulur',
    continue: 'Davam et',
    copied: 'Kopyalandı',
    copy: 'Kopyala',
    copyFailed: 'Kopyalama alınmadı',
    delete: 'Sil',
    docs: 'Sənədlər',
    done: 'Hazır',
    tryHint: term => `“${term}” cəhd et`
  },
  fileMenu: {
    revealFinder: 'Finder-də göstər',
    revealExplorer: 'File Explorer-də göstər',
    revealFileManager: 'Ehtiva edən qovluğu aç',
    revealInSidebar: 'Fayl ağacında göstər',
    copyPath: 'Yolu kopyala',
    copyRelativePath: 'Nisbi yolu kopyala',
    rename: 'Adını dəyiş…',
    delete: 'Sil',
    renameTitle: 'Adını dəyiş',
    renameLabel: 'Yeni ad',
    deleteBody: 'O, Zibil qutusuna köçürüləcək — oradan bərpa edə bilərsiniz.',
    pathCopied: 'Yol kopyalandı',
    deleteTitle: name => `${name} silinsin?`
  },
  boot: {
    ready: 'OpenAmer Desktop hazırdır',
    steps: {
      connectingGateway: 'Canlı masaüstü şlüzünə qoşulur',
      loadingSettings: 'OpenAmer parametrləri yüklənir',
      loadingSessions: 'Son sessiyalar yüklənir',
      startingDesktopConnection: 'Masaüstü bağlantısı başladılır',
      startingOpenAmerDesktop: 'OpenAmer Desktop başladılır…'
    },
    errors: {
      backgroundExited: 'OpenAmer fon prosesi dayandı.',
      backgroundExitedDuringStartup: 'OpenAmer fon prosesi başlatma zamanı dayandı.',
      backendStopped: 'Backend dayandı',
      desktopBootFailed: 'Masaüstü başlatma uğursuz oldu',
      gatewayConnectionLost: 'Şlüzə bağlantı itdi',
      gatewaySignInRequired: 'Şlüzə giriş tələb olunur',
      ipcBridgeUnavailable: 'Masaüstü IPC körpüsü əlçatan deyil.'
    },
    failure: {
      title: 'OpenAmer başlada bilmədi',
      description:
        'Fon şlüzü işə düşmədi. Aşağıdakı bərpa addımlarından birini sınayın. Burada heç nə söhbətlərinizi və ya tənzimləmələrinizi silmir.',
      remoteTitle: 'Uzaq şlüzə giriş tələb olunur',
      remoteDescription:
        'Uzaq şlüz sessiyanızın vaxtı bitib. Yenidən qoşulmaq üçün təkrar daxil olun. Burada heç nə söhbətlərinizi və ya tənzimləmələrinizi silmir.',
      retry: 'Yenidən cəhd et',
      repairInstall: 'Quraşdırmanı təmir et',
      useLocalGateway: 'Yerli şlüzdən istifadə et',
      gatewaySettings: 'Şlüz tənzimləmələri',
      back: 'Geri',
      openLogs: 'Qeydləri aç',
      repairHint: 'Təmir quraşdırıcını yenidən işlədir və yeni maşında bir neçə dəqiqə çəkə bilər.',
      signOutAndSignIn: 'Çıxış et və daxil ol',
      remoteFailureHint: 'Şlüz URL-ni və girişi Şlüz tənzimləmələrində yoxlayın və ya yerli şlüzə keçin.',
      hideRecentLogs: 'Son qeydləri gizlət',
      showRecentLogs: 'Son qeydləri göstər',
      signedInTitle: 'Daxil olunub',
      signedInMessage: 'Uzaq şlüzə yenidən qoşulur…',
      signInIncompleteTitle: 'Giriş tamamlanmadı',
      signInIncompleteMessage: 'Giriş pəncərəsi autentifikasiya tamamlanmadan bağlandı.',
      signInFailed: 'Giriş uğursuz oldu',
      signInToRemoteGateway: 'Uzaq şlüzə daxil olun',
      identityProvider: 'kimlik provayderiniz',
      remoteSignInHint: signInLabel =>
        `Yadda saxlanmış uzaq brauzer sessiyasından çıxır, sonra ${signInLabel} açır. Əvəzində daxili backend-ə keçmək üçün lokal gateway istifadə et.`,
      signInWithProvider: provider => `${provider} ilə daxil ol`
    },
    desktopBootFailedWithMessage: message => `Masaüstü işə salınmadı: ${message}`
  },
  notifications: {
    region: 'Bildirişlər',
    hide: 'Gizlət',
    show: 'Göstər',
    clearAll: 'Hamısını təmizlə',
    dismiss: 'Bildirişi bağla',
    details: 'Təfərrüatlar',
    copyDetail: 'Təfərrüatı kopyala',
    copyDetailFailed: 'Bildiriş təfərrüatını kopyalamaq mümkün olmadı',
    backendOutOfDateTitle: 'Backend köhnəlib',
    backendOutOfDateMessage:
      'OpenAmer backendiniz bu masaüstü buraxılışından köhnədir və düzgün işləməyə bilər. Uyğunlaşdırmaq üçün yeniləyin.',
    installMethodUnsupportedTitle: 'Dəstəklənməyən quraşdırma üsulu',
    updateOpenAmer: 'OpenAmer-i yenilə',
    updateReadyTitle: 'Yeniləmə hazırdır',
    seeWhatsNew: 'Yeniliklərə bax',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT üçün ELEVENLABS_API_KEY lazımdır.',
      elevenLabsRejectedKey: 'ElevenLabs API açarını rədd etdi (401).',
      gatewayAuthFailed: 'Gateway autentifikasiyası uğursuz oldu — API_SERVER_KEY dəyərini yoxlayın.',
      methodNotAllowed:
        'Desktop backend bu sorğunu rədd etdi (405 Method Not Allowed). OpenAmer Desktop-u yenidən başlatmağa çalışın.',
      microphonePermission: 'Mikrofon icazəsi rədd edildi.',
      openaiRejectedApiKey: 'OpenAI API açarını rədd etdi.',
      openaiTtsNeedsKey: 'OpenAI TTS üçün VOICE_TOOLS_OPENAI_KEY və ya OPENAI_API_KEY tələb olunur.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API açarını rədd etdi (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Nitqdən mətnə çevirməni səs rejimindən istifadə üçün konfiqurasiya edin.',
      couldNotStartSession: 'Səs sessiyası başladıla bilmədi',
      microphoneAccessDenied: 'Mikrofona giriş rədd edildi.',
      microphoneConstraintsUnsupported: 'Bu cihaz mikrofon məhdudiyyətlərini dəstəkləmir.',
      microphoneFailed: 'Mikrofon uğursuz oldu',
      microphoneInUse: 'Mikrofon artıq başqa tətbiq tərəfindən istifadə olunur.',
      microphonePermissionDenied: 'Mikrofon icazəsi rədd edildi.',
      microphoneStartFailed: 'Mikrofonla yazmağa başlamaq mümkün olmadı.',
      microphoneUnsupported: 'Bu runtime mikrofonla yazmanı dəstəkləmir.',
      noMicrophone: 'Mikrofon tapılmadı.',
      noSpeechDetected: 'Nitq aşkar edilmədi',
      playbackFailed: 'Səs oxutma uğursuz oldu',
      recordingFailed: 'Səs yazısı uğursuz oldu',
      transcriptionFailed: 'Səsin mətnə çevrilməsi uğursuz oldu',
      transcriptionUnavailable: 'Səs transkripsiyası hələ mövcud deyil.',
      tryRecordingAgain: 'Yenidən yazmağa cəhd edin.',
      unavailable: 'Səs mövcud deyil'
    },
    native: {
      approvalTitle: 'Təsdiq tələb olunur',
      approveAction: 'Təsdiqlə',
      rejectAction: 'Rədd et',
      inputTitle: 'Məlumat tələb olunur',
      inputBody: 'OpenAmer cavabınızı gözləyir.',
      turnDoneTitle: 'OpenAmer tamamlandı',
      turnDoneBody: 'Cavab hazırdır.',
      turnErrorTitle: 'Addım uğursuz oldu',
      backgroundDoneTitle: 'Fon tapşırığı tamamlandı',
      backgroundFailedTitle: 'Fon tapşırığı uğursuz oldu',
      creditsTitle: 'Kreditlər'
    },
    more: count => `daha ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} yeni dəyişiklik ${count === 1 ? '' : 's'} mövcuddur.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kreditləri bitdi',
    fallbackMessage: 'Hesabınızda kredit qalmayıb. Davam etmək üçün kredit əlavə edin.',
    openBilling: 'Ödənişləri aç',
    addCredits: 'Kredit əlavə et',
    dismiss: 'Bağla',
    titleProvider: provider => `Kredit bitdi — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Yan paneli gizlət',
    showSidebar: 'Yan paneli göstər',
    search: 'Axtar',
    searchTitle: 'Sessiyaları, görünüşləri və əməliyyatları axtar',
    swapSidebarSides: 'Yan panellərin tərəflərini dəyiş',
    swapSidebarSidesTitle: 'Sessiyalar və fayl brauzeri tərəflərini dəyiş',
    hideRightSidebar: 'Sağ yan paneli gizlət',
    showRightSidebar: 'Sağ yan paneli göstər',
    muteHaptics: 'Haptikanı söndür',
    unmuteHaptics: 'Haptikanı yandır',
    openSettings: 'Parametrləri aç',
    openStarmap: 'Yaddaş qrafikini aç',
    openKeybinds: 'Klaviatura qısayolları',
    layoutEditor: 'Düzən redaktoru',
    layoutEditorTitle: 'Düzən redaktoru — ⌘ klik düzəni sıfırlayır',
    minimize: 'Kiçilt',
    maximize: 'Böyüt',
    closeWindow: 'Bağla'
  },
  keybinds: {
    title: 'Klaviatura qısayolları',
    search: 'Qısayolları axtar…',
    rebind: 'Yenidən təyin et',
    reset: 'Standarta qaytar',
    resetAll: 'Hamısını sıfırla',
    pressKey: 'Bir düyməyə bas…',
    set: 'Təyin et',
    categories: {
      composer: 'Kompozitor',
      profiles: 'Profillər',
      session: 'Sessiya',
      navigation: 'Naviqasiya',
      view: 'Görünüş'
    },
    actions: {
      'keybinds.openPanel': 'Klaviatura qısayollarını aç',
      'nav.commandPalette': 'Əmr panelini aç',
      'nav.commandCenter': 'Əmr mərkəzini aç',
      'nav.settings': 'Parametrləri aç',
      'nav.profiles': 'Profilləri aç',
      'nav.skills': 'Bacarıqları aç',
      'nav.messaging': 'Mesajlaşmanı aç',
      'nav.artifacts': 'Artefaktları aç',
      'nav.cron': 'Planlaşdırılmış işləri aç',
      'nav.agents': 'Agentləri aç',
      'session.new': 'Yeni sessiya',
      'session.newTab': 'Yeni sessiya tabı',
      'session.newWindow': 'Yeni pəncərə',
      'session.next': 'Növbəti sessiya',
      'session.prev': 'Əvvəlki sessiya',
      'session.slot.1': 'Son sessiya 1-ə keç',
      'session.slot.2': 'Son sessiya 2-yə keç',
      'session.slot.3': 'Son sessiya 3-ə keç',
      'session.slot.4': 'Son sessiya 4-ə keç',
      'session.slot.5': 'Son sessiya 5-ə keç',
      'session.slot.6': 'Son sessiya 6-ya keç',
      'session.slot.7': 'Son sessiya 7-yə keç',
      'session.slot.8': 'Son sessiya 8-ə keç',
      'session.slot.9': 'Son sessiya 9-a keç',
      'session.focusSearch': 'Sessiyalarda axtar',
      'session.togglePin': 'Cari sessiyanı bərkit / bərkiti çıxar',
      'workspace.newWorktree': 'Yeni iş ağacı',
      'composer.focus': 'Kompozitora fokuslan',
      'composer.modelPicker': 'Model seçicisini aç',
      'composer.voice': 'Səsli söhbətə başla / dayandır',
      'view.toggleSidebar': 'Sessiyalar yan panelini aç/bağla',
      'view.toggleRightSidebar': 'Fayl brauzerini aç/bağla',
      'view.toggleReview': 'İcmal panelini aç/bağla',
      'view.showFiles': 'Fayl brauzerini göstər',
      'view.showTerminal': 'Terminalı göstər/gizlət',
      'view.newTerminal': 'Yeni terminal',
      'view.nextTerminal': 'Növbəti terminal',
      'view.prevTerminal': 'Əvvəlki terminal',
      'view.closeTerminal': 'Terminalı bağla',
      'view.terminalSelection': 'Terminal seçimini kompozitora göndər',
      'view.closeTab': 'Tabı bağla',
      'view.reopenTab': 'Bağlanmış tabı yenidən aç',
      'view.flipPanes': 'Yan panelin tərəflərini dəyiş',
      'appearance.toggleMode': 'Açıq/tünd rejimi dəyiş',
      'profile.default': 'Standart profilə keç',
      'profile.switch.1': '1-ci profilə keç',
      'profile.switch.2': '2-ci profilə keç',
      'profile.switch.3': '3-cü profilə keç',
      'profile.switch.4': '4-cü profilə keç',
      'profile.switch.5': '5-ci profilə keç',
      'profile.switch.6': '6-cı profilə keç',
      'profile.switch.7': '7-ci profilə keç',
      'profile.switch.8': '8-ci profilə keç',
      'profile.switch.9': '9-cu profilə keç',
      'profile.switch.10': '10-cu profilə keç',
      'profile.switch.11': '11-ci profilə keç',
      'profile.switch.12': '12-ci profilə keç',
      'profile.switch.13': '13-cü profilə keç',
      'profile.switch.14': '14-cü profilə keç',
      'profile.switch.15': '15-ci profilə keç',
      'profile.switch.16': '16-cı profilə keç',
      'profile.switch.17': '17-ci profilə keç',
      'profile.switch.18': '18-ci profilə keç',
      'profile.next': 'Növbəti profil',
      'profile.prev': 'Əvvəlki profil',
      'profile.toggleAll': 'Bütün profillər görünüşünü dəyiş',
      'profile.create': 'Profil yarat',
      'composer.send': 'Mesaj göndər',
      'composer.newline': 'Yeni sətir əlavə et',
      'composer.steer': 'İşləyən növbəni yönləndir',
      'composer.queue': 'Mesajı növbəyə qoy',
      'composer.sendQueued': 'Növbədəki növbəti növbəni göndər',
      'composer.mention': 'Fayl, qovluq və URL-lərə istinad et',
      'composer.slash': 'Slash əmrləri paneli',
      'composer.help': 'Sürətli yardım',
      'composer.history': 'Popover / tarixçəni dəyiş',
      'composer.cancel': 'Popoveri bağla · icranı ləğv et'
    },
    subtitle: open => `Qısayolu dəyişmək üçün üzərinə kliklə · ${open} bu paneli yenidən açır.`,
    conflictWith: label => `Həmçinin “${label}” ilə bağlıdır`
  },
  language: {
    label: 'Dil',
    description: 'Masaüstü interfeysi üçün dili seçin.',
    saving: 'Dil yadda saxlanılır…',
    saveError: 'Dil yenilənmədi',
    switchTo: 'Dili dəyiş',
    searchPlaceholder: 'Dil axtar…',
    noResults: 'Dil tapılmadı'
  },
  settings: {
    closeSettings: 'Parametrləri bağla',
    exportConfig: 'Konfiqurasiyanı ixrac et',
    importConfig: 'Konfiqurasiyanı idxal et',
    resetToDefaults: 'Defoltlara sıfırla',
    resetConfirm: 'Bütün parametrlər OpenAmer defoltlarına sıfırlansın?',
    exportFailed: 'İxrac uğursuz oldu',
    resetFailed: 'Sıfırlama uğursuz oldu',
    nav: {
      providers: 'Provayderlər',
      providerAccounts: 'Hesablar',
      providerApiKeys: 'API açarları',
      providerCustomEndpoints: 'Fərdi son nöqtələr',
      gateway: 'Şlüz',
      apiKeys: 'Alətlər və açarlar',
      keybinds: 'Klaviatura qısayolları',
      keysTools: 'Alətlər',
      keysSettings: 'Parametrlər',
      archivedChats: 'Arxivlənmiş çatlar',
      about: 'Haqqında',
      billing: 'Ödənişlər',
      notifications: 'Bildirişlər',
      plugins: 'Plaginlər',
      mcp: 'mcp',
      groups: {
        chat: 'Söhbət və cavablar',
        connect: 'Giriş və açarlar',
        behavior: 'Davranış',
        surface: 'İnterfeys',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Ekran',
        language: 'Dil',
        pet: 'Yoldaş',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Əsas model',
        fallback: 'Ehtiyat modellər',
        auxiliary: 'Köməkçi modellər',
        subagents: 'Alt agentlər',
        moa: 'Agentlər qarışığı'
      }
    },
    plugins: {
      title: 'Masaüstü plaginləri',
      blurb:
        'Bu tətbiqə yüklənən UI uzantıları — buraxılışla birlikdə gəlir və ya desktop-plugins qovluğuna atılır (OpenAmer-in yazdıqları da daxil olmaqla). Deaktiv etmək plaginin canlı yüklənməsini dayandırır və yenidən başlatmalardan sonra da qüvvədə qalır.',
      openFolder: 'Plaginlər qovluğunu aç',
      rescan: 'Yenidən skan et',
      reveal: 'Fayl menecerində göstər',
      enable: 'Aktiv et',
      disable: 'Deaktiv et',
      failed: 'uğursuz oldu',
      empty: 'Hələ masaüstü plaqini quraşdırılmayıb.',
      kinds: {
        bundled: 'daxil edilib',
        disk: 'disk üzərində',
        runtime: 'işləmə vaxtı'
      },
      count: n => `${n} quraşdırılıb`,
      manage: 'Agent plaginlərini idarə et'
    },
    notifications: {
      title: 'Bildirişlər',
      intro:
        'Doğma masaüstü bildirişləri, tətbiqdaxili toast-lardan ayrı. Bunlar cihaz-lokaldır — hər kompüter öz ayarlarını saxlayır.',
      enableAll: 'Bildirişləri aktivləşdir',
      enableAllDesc: 'Əsas açar. Aşağıdakı bütün bildirişləri susdurmaq üçün bunu söndürün.',
      focusedHint: 'Tamamlanma xəbərdarlıqları yalnız OpenAmer arxa planda olduqda işə düşür.',
      kinds: {
        approval: {
          label: 'Təsdiq lazımdır',
          description: 'Bir əmr təsdiq və ya rədd etməyinizi gözləyir.'
        },
        input: {
          label: 'Giriş lazımdır',
          description: 'OpenAmer sual verdi və ya parol/gizli məlumat tələb edir.'
        },
        turnDone: {
          label: 'Cavab hazırdır',
          description: 'OpenAmer arxa planda olduqda bir növbə bitdi.'
        },
        turnError: {
          label: 'Növbə uğursuz oldu',
          description: 'Bir növbə xəta ilə bitdi.'
        },
        backgroundDone: {
          label: 'Arxa plan tapşırığı bitdi',
          description: 'Arxa plana keçirilmiş terminal əmri tamamlandı.'
        },
        credits: {
          label: 'Kredit xəbərdarlıqları',
          description: 'Kredit girişi dayandırılıb və ya bərpa edilib.'
        }
      },
      test: 'Test bildirişi göndər',
      testTitle: 'OpenAmer',
      testBody: 'Bildirişlər işləyir.',
      testSent: 'Test göndərildi. Heç nə görünmürsə, OS bildiriş icazələrini və Fokus/Narahat etmə rejimini yoxlayın.',
      testUnsupported: 'Bu sistem yerli bildirişləri dəstəkləmir.',
      completionSoundTitle: 'Tamamlama səsi',
      completionSoundDesc: 'Agent növbəsi bitəndə çalınır. Preset seçib burada önizləyin.',
      completionSoundPreview: 'Önizləmə'
    },
    sections: {
      chat: 'Çat',
      appearance: 'Görünüş',
      workspace: 'İş sahəsi',
      safety: 'Təhlükəsizlik',
      memory: 'Yaddaş və Kontekst',
      voice: 'Səs',
      advanced: 'Ətraflı',
      model: 'model'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop haqqında',
      config: 'Parametrlərdə axtar...',
      gateway: 'Şlüz bağlantısı...',
      keys: 'API açarlarını axtar...',
      mcp: 'MCP serverlərini axtar...',
      sessions: 'Arxivlənmiş sessiyaları axtar...'
    },
    modeOptions: {
      light: {
        label: 'İşıqlı',
        description: 'Parlaq masaüstü səthləri'
      },
      dark: {
        label: 'Tünd',
        description: 'Az parıltılı iş sahəsi'
      },
      system: {
        label: 'Sistem',
        description: 'ƏS görünüşünü izlə'
      }
    },
    appearance: {
      title: 'Görünüş',
      intro:
        'Bunlar yalnız masaüstü üçün görünüş üstünlükləridir. Rejim parlaqlığı; tema vurğu palitrasını və söhbət səthi üslubunu idarə edir.',
      colorMode: 'Rəng rejimi',
      colorModeDesc: 'Sabit rejim seçin və ya OpenAmer sistem ayarınızı izləsin.',
      toolViewTitle: 'Alət çağırışının göstərilməsi',
      toolViewDesc: 'Məhsul xam alət yüklərini gizlədir; Texniki tam giriş/çıxışı göstərir.',
      uiScaleTitle: 'İnterfeys miqyası',
      translucencyTitle: 'Pəncərə yarımşəffaflığı',
      translucencyDesc: 'Bütün pəncərədən masaüstünüzü görün. Yalnız macOS və Windows.',
      backdropTitle: 'Söhbət fonu',
      backdropDesc: 'Söhbətin arxasındakı solğun heykəl şəkli.',
      embedsTitle: 'Daxili yerləşdirmələr',
      embedsDesc:
        'Zəngin önizləmələr üçüncü tərəf saytlarından (YouTube, X, …) yüklənir. “Sor” hər birinə icazə verənə qədər yer tutucu göstərir; “Həmişə” onları avtomatik yükləyir; “Bağlı” sadə linkləri saxlayır.',
      embedsAsk: 'Sor',
      embedsAlways: 'Həmişə',
      embedsOff: 'Bağlı',
      product: 'Məhsul',
      productDesc: 'Qısa xülasələrlə insan üçün rahat alət fəaliyyəti.',
      technical: 'Texniki',
      technicalDesc: 'Xam alət arqumentləri/nəticələri və aşağı səviyyəli təfərrüatları daxil et.',
      themeTitle: 'Mövzu',
      themeDesc: 'Yalnız masaüstü palitraları. Seçilmiş rejim üstünə tətbiq olunur.',
      installTitle: 'VS Code-dan quraşdır',
      installDesc:
        'Marketplace uzantı id-sini yapışdırın (məs. dracula-theme.theme-dracula) və onun rəng mövzusunu masaüstü palitrasına çevirin.',
      installButton: 'Quraşdır',
      installing: 'Quraşdırılır…',
      installError: 'Bu mövzunu quraşdırmaq mümkün olmadı.',
      removeTheme: 'Mövzunu sil',
      importedBadge: 'İdxal edilib',
      pet: {
        title: 'Ev heyvanı',
        intro:
          'Tətbiqin üzərində üzən, OpenAmer-in nə etdiyinə reaksiya verən animasiyalı petdex maskotunu sahiblən — alətlər icra olunarkən qaçır, uğurda sevinir, xətalarda küsür.',
        restartHint:
          'Ev heyvanları üçün qısa yenidən başlatma lazımdır — işləyən tətbiq bu funksiya əlavə edilməzdən əvvəl başladılıb. OpenAmer-dən çıxıb yenidən açın, sonra bura qayıdın.',
        on: 'Aktiv',
        off: 'Deaktiv',
        scaleTitle: 'Ölçü',
        scaleDesc: 'Üzən maskotun ölçüsünü dəyişin. Hər yerdə dərhal tətbiq olunur.',
        roamTitle: 'Gəz',
        roamDesc: 'Ev heyvanı boşdaykən pəncərədə öz-özünə gəzsin.',
        chooseTitle: 'Heyvan seç',
        chooseDesc: 'Birini seçmək onu (lazım olarsa) quraşdırır və aktiv edir.',
        searchPlaceholder: 'Heyvanlarda axtar…',
        unreachable: 'petdex qalereyasına çatmaq mümkün olmadı. Bağlantınızı yoxlayın və bu səhifəni yenidən açın.',
        installedTag: 'quraşdırılıb',
        generatedTag: 'Yaradılıb',
        deleteBody: 'Bu, ev heyvanını həmişəlik silir — onu yenidən quraşdırmaq mümkün olmayacaq.',
        deleteConfirm: 'Sil',
        renameTitle: 'Heyvanın adını dəyiş',
        renamePlaceholder: 'Heyvanına ad ver',
        renameSave: 'Yadda saxla',
        noneAvailable: 'Hazırda aktivləşdirmək üçün heç bir ev heyvanı yoxdur.',
        turnOnFailed: 'Peti aktivləşdirmək mümkün olmadı.',
        turnOffFailed: 'Peti deaktivləşdirmək mümkün olmadı.',
        noMatch: query => `Heç bir pet “${query}” ilə uyğun gəlmir.`,
        countCapped: (cap, total) => `${cap} / ${total} göstərilir — daraltmaq üçün yaz.`,
        count: n => `${n} ev heyvanı${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} sil`,
        delete: name => `${name} sil`,
        deleteTitle: name => `${name} silinsin?`,
        rename: name => `${name} adını dəyiş`,
        exportPet: name => `${name} ixrac et`,
        adoptFailed: slug => `${slug} qəbul edilə bilmədi`,
        uninstallFailed: slug => `${slug} silinə bilmədi`,
        renameFailed: slug => `${slug} adı dəyişdirilə bilmədi`,
        exportFailed: slug => `${slug} ixrac edilə bilmədi`
      },
      installPlaceholder: 'publisher extension',
      uiScaleDesc: (percent: number) =>
        `Bütün tətbiqdə mətni və idarəetmə elementlərini miqyaslayır. Cmd/Ctrl ilə +, - və 0 da işləyir. Hazırda: ${percent}%.`,
      embedsReset: (count: number) => `${count} icazəli ${count === 1 ? 'service' : 'services'} sıfırla`,
      themeProfileNote: profile => `${profile} profili üçün yadda saxlanılıb — hər profilin öz teması var.`,
      installed: name => `“${name}” quraşdırıldı.`,
      themeDescriptions: {
        cyberpunk: 'Qara üzərində neon yaşıl — matris terminalı',
        ember: 'İsti tünd qırmızı və bürünc — döymə ab-havası',
        midnight: 'Tünd mavi-bənövşəyi, soyuq vurğularla',
        mono: 'Təmiz boz tonlar — minimal və fokuslu',
        openamer: 'Şüşəvari neytral tonlar, OpenAmer mavi vurğuları ilə',
        'openamer-2026': 'Neytral bozlar, demək olar ki, qara əməliyyatlar, həbvari kompozitor — 2026 standartı',
        slate: 'Sərin şifer mavisi — fokuslanmış tərtibatçı teması',
        'openamer-2027': 'Qat-qat kağız kanvas, obsidian qaranlığı, bir mavi siqnal — 2027 standartı'
      },
      themeSearchPlaceholder: 'Temalarınızda və ya VS Code Marketplace-də axtarın…',
      themeMarketplaceTag: 'VS Code Marketplace-dən'
    },
    about: {
      heading: 'OpenAmer Masaüstü',
      versionUnavailable: 'Versiya əlçatmazdır',
      updates: 'Yeniləmələr',
      checkNow: 'İndi yoxla',
      checking: 'Yoxlanılır…',
      seeWhatsNew: 'Yeniliklərə bax',
      updateNow: 'İndi yenilə',
      releaseNotes: 'Buraxılış qeydləri',
      onLatest: 'Siz ən son versiyadasınız.',
      installing: 'Hazırda yeniləmə quraşdırılır.',
      cantUpdate: 'Bu versiya tətbiqin içindən özünü yeniləyə bilməz.',
      cantReach: 'Yeniləmə serverinə çata bilmədik.',
      tapCheck: 'Yeniləmələri axtarmaq üçün "İndi yoxla"ya toxunun.',
      justNowSuffix: '· indicə',
      automaticUpdates: 'Avtomatik yeniləmələr',
      automaticUpdatesDesc: 'OpenAmer yeniləmələri arxa planda avtomatik yoxlayır və biri hazır olduqda sizə bildirir.',
      never: 'heç vaxt',
      justNow: 'indicə',
      version: value => `Versiya ${value}`,
      updateReady: count => `Yeni yeniləmə hazırdır (${count} change${count === 1 ? '' : 's'} daxildir).`,
      lastChecked: age => `Son yoxlama ${age}`,
      branchCommit: (branch, commit) => `Budaq ${branch} · Kommit ${commit}`,
      minAgo: count => `${count} dəq əvvəl`,
      hoursAgo: count => `${count} saat əvvəl`,
      daysAgo: count => `${count} gün əvvəl`
    },
    config: {
      none: 'Heç biri',
      noneParen: '(heç biri)',
      builtinOnly: 'Yalnız daxili',
      notSet: 'Təyin edilməyib',
      commaSeparated: 'vergüllə ayrılmış dəyərlər',
      loading: 'OpenAmer konfiqurasiyası yüklənir...',
      emptyTitle: 'Konfiqurasiya üçün heç nə yoxdur',
      emptyDesc: 'Bu bölmədə tənzimlənən parametrlər yoxdur.',
      failedLoad: 'Parametrlər yüklənə bilmədi',
      autosaveFailed: 'Avtomatik yadda saxlama alınmadı',
      imported: 'Konfiqurasiya idxal edildi',
      invalidJson: 'Yanlış konfiqurasiya JSON-u',
      keepAwakeTitle: 'Kompüteri oyaq saxla',
      keepAwakeDesc:
        'Bu maşının yuxuya getməsinə mane ol ki, uzun və ya gecəboyu işlər davam etsin. Ekran yenə də qarala bilər.'
    },
    credentials: {
      pasteKey: 'Açarı yapışdır',
      optional: 'İstəyə bağlı',
      enterValueFirst: 'Əvvəlcə dəyər daxil edin.',
      couldNotSave: 'Etimad məlumatı yadda saxlanıla bilmədi.',
      remove: 'Sil',
      getKey: 'Açar əldə et',
      saving: 'Saxlanılır',
      pasteLabelKey: label => `${label} açarını yapışdır`
    },
    gateway: {
      modeTitle: 'Bağlantı rejimi',
      localTitle: 'Yerli şlüz',
      localDesc: 'localhost-da şəxsi OpenAmer backendini işə salın. Bu standart seçimdir və oflayn işləyir.',
      inheritTitle: 'Standart şlüzdən istifadə et',
      inheritDesc: 'Bu profilin əvəzləməsini silin və standart bağlantıdan istifadə edin.',
      remoteTitle: 'Uzaq şlüz',
      remoteDesc: 'Bu masaüstü qabığını uzaq OpenAmer backendinə qoşun.',
      remoteAuthHint:
        'Hostinq şlüzləri OAuth və ya istifadəçi adı və parol istifadə edir; özünütəşkil edilənlər sessiya tokenindən istifadə edə bilər.',
      cloudDesc: 'OpenAmer Cloud-a bir dəfə daxil olun və hesabınızdakı agentlərdən seçin — yapışdırılacaq URL yoxdur.',
      cloudSignIn: 'OpenAmer Cloud-a daxil olun',
      cloudSignedIn: 'OpenAmer Cloud-a daxil olmusunuz',
      cloudNeedsSignIn: 'Hesabınızdakı agentləri kəşf etmək üçün OpenAmer Cloud-a daxil olun.',
      cloudSignedInDesc: 'Siz daxil olmusunuz. Aşağıdan bir agent seçin; sessiya avtomatik yenilənir.',
      cloudAgentsTitle: 'Agentləriniz',
      cloudOrgPickerTitle: 'Təşkilat seçin',
      cloudOrgSelect: 'Seç',
      cloudOrgChange: 'Təşkilatı dəyiş',
      cloudLoadingAgents: 'Agentləriniz yüklənir…',
      loading: 'Şlüz ayarları yüklənir...',
      unavailableTitle: 'Şlüz ayarları mövcud deyil',
      unavailableDesc: 'Masaüstü IPC körpüsü şlüz ayarlarını təqdim etmir.',
      title: 'Şlüz bağlantısı',
      envOverride: 'mühit üstələməsi',
      intro:
        'OpenAmer Desktop defolt olaraq öz yerli şlüzünü işə salır. Bu tətbiqin başqa maşında və ya etibarlı proksinin arxasında artıq işləyən OpenAmer backendini idarə etməsini istədikdə uzaq şlüz istifadə edin. Aşağıdan profil seçərək ona öz uzaq hostunu təyin edin.',
      appliesTo: 'Tətbiq olunur',
      allProfiles: 'Bütün profillər',
      defaultConnection: 'Öz üstələməsi olmayan hər profil üçün defolt bağlantı.',
      envOverrideTitle: 'Bu masaüstü sessiyasını mühit dəyişənləri idarə edir.',
      envOverrideDesc:
        'Aşağıdakı yadda saxlanmış ayardan istifadə etmək üçün OPENAMER_DESKTOP_REMOTE_URL və OPENAMER_DESKTOP_REMOTE_TOKEN dəyişənlərini ləğv edin.',
      signOut: 'Hesabdan çıx',
      authTitle: 'Autentifikasiya',
      authSignedInPassword:
        'Bu şlüz istifadəçi adı və parol istifadə edir. Siz daxil olmusunuz; sessiya avtomatik yenilənir.',
      authSignedInOauth: 'Bu şlüz OAuth istifadə edir. Siz daxil olmusunuz; sessiya avtomatik yenilənir.',
      authNeedsPassword:
        'Bu şlüz istifadəçi adı və parol istifadə edir. Bu masaüstü tətbiqini avtorizasiya etmək üçün daxil olun.',
      tokenTitle: 'Sessiya tokeni',
      tokenDesc:
        'REST və WebSocket girişi üçün istifadə olunan idarə paneli sessiya tokeni. Saxlanmış tokeni saxlamaq üçün boş buraxın.',
      savedToken: 'saxlanılıb',
      pasteSessionToken: 'Sessiya tokenini yapışdırın',
      testRemote: 'Uzaq bağlantını sına',
      saveForRestart: 'Növbəti yenidən başlatma üçün saxla',
      saveAndReconnect: 'Saxla və yenidən qoşul',
      diagnostics: 'Diaqnostika',
      diagnosticsDesc: 'Fayl menecerinizdə desktop.log faylını göstər — şlüz işə başlamadıqda faydalıdır.',
      openLogs: 'Qeydləri aç',
      incompleteTitle: 'Uzaq şlüz natamamdır',
      incompleteSignIn: 'Uzaq rejimə keçməzdən əvvəl uzaq URL daxil edin və daxil olun.',
      incompleteToken: 'Uzaq rejimə keçməzdən əvvəl uzaq URL və sessiya tokeni daxil edin.',
      incompleteSignInTest: 'Sınamadan əvvəl uzaq URL daxil edin və daxil olun.',
      incompleteTokenTest: 'Sınamadan əvvəl uzaq URL və sessiya tokeni daxil edin.',
      cloudNoAgents: {
        before: 'Bu hesabda agent tapılmadı. Birini',
        linkText: 'OpenAmer portalında',
        after: 'yaradın, sonra yeniləyin.'
      },
      cloudRefresh: 'Yenilə',
      cloudConnect: 'Qoşul',
      cloudConnecting: 'Qoşulur…',
      cloudDiscoverFailed: 'OpenAmer Cloud agentləriniz yüklənə bilmədi',
      cloudConnectFailed: 'Həmin agentə qoşulmaq mümkün olmadı',
      cloudSignInFailed: 'OpenAmer Cloud-a giriş uğursuz oldu',
      cloudSignedOutTitle: 'OpenAmer Cloud-dan çıxış edildi',
      cloudSignedOutMessage: 'OpenAmer Cloud sessiyası təmizləndi.',
      cloudConnectedTitle: 'Qoşuldu',
      cloudConnectedPill: 'Qoşuldu',
      cloudAgentProvisioning: 'Hazırlanır…',
      remoteUrlTitle: 'Uzaq URL',
      remoteUrlDesc: 'Uzaq idarə paneli backend üçün baza URL. Yol prefiksləri dəstəklənir, məsələn /openamer.',
      probing: 'Bu şlüzün autentifikasiyası yoxlanılır…',
      probeError:
        'Bu şlüzə hələ çatmaq mümkün olmadı. URL-i yoxlayın — o cavab verəndə autentifikasiya üsulu görünəcək.',
      signedIn: 'Daxil olundu',
      signIn: 'Daxil ol',
      enterUrlFirst: 'Əvvəlcə uzaq URL daxil edin.',
      restartingTitle: 'Gateway bağlantısı yenidən başladılır',
      savedTitle: 'Gateway parametrləri yadda saxlanıldı',
      restartingMessage: 'OpenAmer Desktop yadda saxlanılmış parametrlərlə yenidən qoşulacaq — shell açıq qalacaq.',
      savedMessage: 'Növbəti yenidən başlatma üçün yadda saxlanıldı.',
      reachableTitle: 'Uzaq gateway əlçatandır',
      signedOutTitle: 'Hesabdan çıxıldı',
      signedOutMessage: 'Uzaq gateway sessiyası təmizləndi.',
      failedLoad: 'Gateway parametrləri yüklənə bilmədi',
      signInFailed: 'Daxil olma alınmadı',
      signOutFailed: 'Çıxış alınmadı',
      testFailed: 'Uzaq gateway testi alınmadı',
      applyFailed: 'Gateway parametrlərini tətbiq etmək mümkün olmadı',
      saveFailed: 'Gateway parametrlərini yadda saxlamaq mümkün olmadı',
      sshTitle: 'SSH ilə qoşul',
      sshDesc:
        'OpenAmer SSH vasitəsilə uzaqda işə salınır və bu tətbiqə tunellənir — başlatmaq və ya ifşa etmək lazım deyil. Hosta işləyən açar əsaslı SSH girişi tələb olunur.',
      sshTrustHint:
        'İlk təqdim olunan host açarı etibarlı sayılır və bərkidilir; sonrakı dəyişikliklər uğursuzluqla bağlanır.',
      sshHostDesc: 'user@host və ya ~/.ssh/config-dən Host aliası.',
      sshHostPick: 'Host seçin…',
      sshHostPickDesc: '~/.ssh/config-dən Host aliası və ya əl ilə yazmaq üçün Fərdi.',
      sshHostCustom: 'Fərdi (əl ilə daxil edin)…',
      sshUserTitle: 'İstifadəçi',
      sshUserDesc: 'Boş = ~/.ssh/config və ya cari istifadəçiniz.',
      sshUserPlaceholder: '~/.ssh/config-dən',
      sshPortDesc: 'Boş = 22 və ya ~/.ssh/config portu.',
      sshKeyTitle: 'Identifikasiya faylı',
      sshKeyDesc: 'Şəxsi açarın yolu. Boş = ssh-agent və ya ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer yolu (istəyə bağlı)',
      sshOpenAmerPathDesc: 'Uzaqdakı openamer ikili faylının tam yolu. Boş = avtomatik aşkarlama.',
      sshOpenAmerPathPlaceholder: 'avtomatik aşkarlama',
      sshTestConnection: 'SSH-i yoxla',
      sshConnect: 'Qoşul',
      sshButtonsHint: 'Saxla növbəti açılışda tətbiq olunur. Qoşul indi yenidən qoşulur.',
      sshIncompleteHost: 'Qoşulmazdan əvvəl SSH hostunu daxil edin.',
      sshErrUnreachable: 'Həmin hosta SSH ilə çatmaq mümkün olmadı. Hostu, portu və şəbəkənizi yoxlayın.',
      sshErrAuth:
        'SSH autentifikasiyası uğursuz oldu. Açarınızı ssh-agent-ə yükləyin (ssh-add) və ya ~/.ssh/config-də IdentityFile təyin edin — OpenAmer ssh-i interaktiv olmayan şəkildə işlədir.',
      sshErrHostKey:
        'Host açarı son qoşulduğunuzdan bəri DƏYİŞİB. Bunun gözlənilən olduğunu yoxlayın, sonra ssh-keygen -R <host> işlədin və yenidən qoşulun.',
      sshErrNotInstalled:
        'OpenAmer uzaq hostda quraşdırılmayıb. Onu orada quraşdırın (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) və ya OpenAmer yolunu təyin edin.',
      sshErrPlatform:
        'Dəstəklənməyən uzaq platforma. OpenAmer Desktop SSH rejimi Linux, macOS və Windows uzaq hostlarını dəstəkləyir.',
      sshErrTimeout: 'SSH bağlantısının vaxtı bitdi. Host əlçatmaz və ya yuxu rejimində ola bilər.',
      sshErrUpdateRequired: 'Desktop SSH ilə qoşulmazdan əvvəl uzaq hostda OpenAmer-i yeniləyin.',
      sshErrUnknown: 'SSH bağlantısı uğursuz oldu.',
      cloudTitle: 'OpenAmer Bulud',
      cloudSignInTitle: 'OpenAmer Bulud',
      sshHostTitle: 'host',
      sshHostPickTitle: 'host',
      sshPortTitle: 'port',
      profileConnection: profile =>
        `Yalnız “${profile}” aktiv profil olduqda istifadə olunan bağlantı. Onun üstələməsini silmək üçün Standart gateway istifadə et seç.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `${name} ilə bağlandı.`,
      cloudStatusLabel: status => `Vəziyyət: ${status}`,
      signInWith: provider => `${provider} ilə daxil ol`,
      authNeedsOauth: provider =>
        `Bu gateway OAuth istifadə edir. Bu masaüstü tətbiqi avtorizasiya etmək üçün ${provider} ilə daxil ol.`,
      existingToken: value => `Mövcud token ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ilə bağlandı`,
      sshReachable: (host, platform) => `Əlçatandır: ${host} (${platform}) — OpenAmer tapıldı`
    },
    envActions: {
      credentialActions: 'Etimad əməliyyatları',
      manageInKeys: 'API açarlarında idarə et',
      docs: 'Sənədlər',
      hideValue: 'Dəyəri gizlət',
      revealValue: 'Dəyəri göstər',
      replace: 'Əvəz et',
      set: 'Təyin et',
      clear: 'Təmizlə',
      actionsFor: label => `${label} üçün əməliyyatlar`
    },
    keys: {
      loading: 'API açarları və etimadnamələr yüklənir...',
      failedLoad: 'API açarları yüklənə bilmədi',
      empty: 'Bu kateqoriyada hələ heç nə konfiqurasiya edilməyib.'
    },
    mcp: {
      loading: 'MCP serverləri yüklənir...',
      failedLoad: 'MCP konfiqurasiyası yüklənə bilmədi',
      nameRequiredTitle: 'Ad tələb olunur',
      nameRequiredMessage: 'Bu MCP serverinə konfiqurasiya açarı verin.',
      objectRequired: 'Server konfiqurasiyası JSON obyekti olmalıdır',
      invalidJson: 'Etibarsız MCP JSON',
      saveFailed: 'Saxlama uğursuz oldu',
      removeFailed: 'Silinmə uğursuz oldu',
      gatewayUnavailableTitle: 'Gateway əlçatmazdır',
      gatewayUnavailableMessage: 'MCP-ni yenidən yükləməzdən əvvəl gateway-ə yenidən qoşulun.',
      reloadedTitle: 'MCP alətləri yenidən yükləndi',
      reloadedMessage: 'Yeni alət sxemləri yeni növbələrə tətbiq olunur.',
      reloadFailed: 'MCP yenidən yükləmə uğursuz oldu',
      savedTitle: 'MCP server yadda saxlanıldı',
      newServer: 'Yeni server',
      reload: 'MCP-ni yenidən yüklə',
      reloading: 'Yenidən yüklənir...',
      emptyTitle: 'MCP server yoxdur',
      emptyDesc: 'MCP alətlərini göstərmək üçün stdio və ya HTTP server əlavə edin.',
      disabled: 'deaktiv',
      editServer: 'Serveri redaktə et',
      name: 'Ad',
      remove: 'Sil',
      saveServer: 'Serveri yadda saxla',
      test: 'Bağlantını yoxla',
      testing: 'Yoxlanılır...',
      testFailed: 'Bağlantı uğursuz oldu',
      tabServers: 'Serverlər',
      tabCatalog: 'Kataloq',
      catalogLoading: 'MCP kataloqu yüklənir...',
      catalogLoadFailed: 'MCP kataloqu yüklənmədi',
      catalogEmpty: 'Kataloq qeydləri yoxdur.',
      catalogInstalled: 'Quraşdırılıb',
      catalogEnabled: 'Aktivdir',
      catalogNeedsInstall: 'Yığılmalıdır',
      catalogInstall: 'Quraşdır',
      catalogInstalling: 'Quraşdırılır...',
      catalogEnvRequired: 'Quraşdırmadan əvvəl tələb olunan dəyərləri doldurun.',
      statusConnecting: 'Qoşulur…',
      statusNeedsAuth: 'Autentifikasiya tələb olunur',
      statusError: 'Xəta',
      statusOff: 'Bağlı',
      allServers: 'Bütün serverlər',
      authenticatedTitle: 'Autentifikasiya olunub',
      waitingForBrowser: 'Brauzer gözlənilir…',
      authenticate: 'Autentifikasiya et',
      unsavedConnect: 'Yadda saxlanılmayıb — qoşulmaq üçün mcp.json faylını saxlayın.',
      noOutput: 'Hələ çıxış yoxdur.',
      serverJson: 'server json',
      savedMessage: name => `${name} MCP yenidən yükləndikdən sonra tətbiq olunur.`,
      testOk: count => `Bağlandı — ${count} tool${count === 1 ? '' : 's'} mövcuddur`,
      enableServer: name => `${name} aktiv et`,
      disableServer: name => `${name} deaktiv et`,
      serverEnabled: name => `${name} aktivdir — yeni sessiyalara tətbiq olunur.`,
      serverDisabled: name => `${name} deaktivdir — yeni sessiyalara tətbiq olunur.`,
      toggleFailed: name => `${name} dəyişdirilə bilmədi`,
      catalogInstallStarted: name => `${name} quraşdırılır... bitdikdə yeni sessiyalara tətbiq olunur.`,
      catalogInstallFailed: name => `${name} quraşdırıla bilmədi`,
      catalogEnvPrompt: name => `${name} etimad məlumatları tələb edir`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivdir`,
      authenticatedMessage: (server, count) => `${server}: ${count} alət`,
      enableTool: tool => `${tool} aktiv et`,
      disableTool: tool => `${tool} deaktiv et`
    },
    model: {
      loading: 'Model konfiqurasiyası yüklənir...',
      appliesDesc:
        'Yeni sessiyalara aiddir. Aktiv söhbəti dərhal dəyişmək üçün kompozerdəki model seçicisindən istifadə edin.',
      provider: 'Provayder',
      applying: 'Tətbiq edilir...',
      defaultsLabel: 'Standartlar',
      reasoning: 'Düşünmə',
      reasoningOff: 'Deaktiv',
      defaultsFailed: 'Model standartlarını yadda saxlamaq alınmadı',
      auxiliaryTitle: 'Köməkçi modellər',
      resetAllToMain: 'Hamısını əsas modelə sıfırla',
      auxiliaryDesc:
        'Köməkçi tapşırıqlar standart olaraq əsas modeldə işləyir. Dəyişmək üçün istənilən tapşırığa ayrı model təyin edin.',
      setToMain: 'Əsas modelə təyin et',
      change: 'Dəyişdir',
      autoUseMain: 'avto · əsas modeli istifadə et',
      providerDefault: '(provayder standartı)',
      fallbackAdd: 'Ehtiyat əlavə et',
      fallbackEmpty: 'Ehtiyat modellər yoxdur — uğursuz olmadıqca standart model istifadə olunur.',
      notInCatalog: 'bu provayderin model siyahısında deyil — çağırışlar ehtiyat varianta keçə bilər.',
      tasks: {
        vision: {
          label: 'Görmə',
          hint: 'Şəkil analizi'
        },
        web_extract: {
          label: 'Veb çıxarışı',
          hint: 'Səhifə xülasəsi'
        },
        compression: {
          label: 'Sıxılma',
          hint: 'Kontekstin sıxlaşdırılması'
        },
        skills_hub: {
          label: 'Bacarıqlar mərkəzi',
          hint: 'Bacarıq axtarışı'
        },
        approval: {
          label: 'Təsdiq',
          hint: 'Ağıllı avtomatik təsdiq'
        },
        mcp: {
          hint: 'MCP alət marşrutlaşdırması',
          label: 'mcp'
        },
        title_generation: {
          label: 'Başlıq generasiyası',
          hint: 'Sessiya başlıqları'
        },
        curator: {
          label: 'Kurator',
          hint: 'Bacarıq istifadəsinə baxış'
        }
      },
      model: 'model',
      moaDesc:
        'Mixture of Agents provayderi altında model kimi görünən adlandırılmış presetləri konfiqurasiya edin. Aqreqator icraçı modeldir - alət dövrünün hər addımını o işlədir və icra xərcinin çox hissəsi onun provayderinə hesablanır.',
      staleAux: (count, names, provider) =>
        `${count} köməkçi tapşırıq${count === 1 ? '' : 's'} (${names}) hələ də ${provider} üzərində işləyir, əsas modelinizdə deyil.`,
      otherProviders: 'digər provayderlər',
      setDefault: 'Defolt təyin et',
      addPreset: 'Preset əlavə et',
      addReference: 'Referens model əlavə et',
      aggregator: 'Aqreqator'
    },
    providers: {
      connectAccount: 'Hesab qoşun',
      haveApiKey: 'Əvəzində API açarınız var?',
      intro:
        'Abunəliklə daxil olun — kopyalanacaq API açarı yoxdur. OpenAmer brauzer girişini sizin üçün elə burada, tətbiqin içində həyata keçirir.',
      connected: 'Qoşuldu',
      collapse: 'Yığcamlaşdır',
      connectAnother: 'Başqa provayder qoşun',
      otherProviders: 'Digər provayderlər',
      disconnect: 'Ayır',
      disconnectInTerminal: 'Ayır (terminalda silmə əmrini işə salır)',
      removedTitle: 'Hesab silindi',
      noProviderKeys: 'Provayder API açarları yoxdur.',
      searchKeys: 'Provayderləri axtar…',
      noKeysMatch: 'Axtarışınıza uyğun provayder yoxdur.',
      localEndpoint: {
        title: 'Yerli / fərdi endpoint',
        description:
          'OpenAmer-i OpenAI ilə uyğun istənilən endpoint-ə yönəldin (Zyphra, vLLM, llama.cpp, Ollama və s.).'
      },
      loading: 'Provayderlər yüklənir...',
      removeConfirm: provider => `${provider} silinsin?`,
      removeExternalGeneric: provider => `${provider} öz CLI-ı ilə idarə olunur — orada sil.`,
      removeKeyManaged: provider => `${provider} API açarı ilə konfiqurasiya olunub. API açarlarında sil.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ilə bağlantı kəsilsin? Bu, etimad məlumatını silmək üçün terminalda “${command}” işlədir.`,
      removeTerminalRunning: provider => `Terminalda ${provider} bağlantısı kəsilir…`,
      removedMessage: provider => `${provider} silindi.`,
      failedRemove: provider => `${provider} silinə bilmədi`
    },
    sessions: {
      loading: 'Arxivlənmiş sessiyalar yüklənir…',
      archivedTitle: 'Arxivlənmiş sessiyalar',
      emptyArchivedTitle: 'Arxivdə heç nə yoxdur',
      emptyArchivedDesc: 'Söhbəti arxivləyin ki, burada gizlənsin.',
      unarchive: 'Arxivdən çıxar',
      deletePermanently: 'Həmişəlik sil',
      restored: 'Bərpa edildi',
      autoArchiveTitle: 'Köhnəlmiş söhbətləri avtomatik arxivləşdir',
      autoArchiveDesc:
        'Bir müddətdir toxunmadığınız söhbətləri avtomatik arxivləşdirin. Bərkidilmiş söhbətlər heç vaxt arxivləşdirilmir və heç nə silinmir — arxivlənmiş söhbətlər sadəcə bura köçür.',
      autoArchiveDaysLabel: 'Bu müddətdən sonra arxivləşdir',
      autoArchiveDaysUnit: 'gün fəaliyyətsizlik',
      autoArchiveFailed: 'Avtomatik arxiv yenilənə bilmədi',
      defaultDirTitle: 'Standart layihə qovluğu',
      defaultDirDesc:
        'Yeni sessiyalar, başqa birini seçməsəniz, bu qovluqda başlayır. Ev qovluğunuzdan istifadə etmək üçün onu təyin etməyin.',
      change: 'Dəyişdir',
      choose: 'Seç',
      clear: 'Təmizlə',
      notSet: 'Təyin edilməyib',
      failedLoad: 'Arxivlənmiş sessiyalar yüklənə bilmədi',
      unarchiveFailed: 'Arxivdən çıxarma alınmadı',
      deleteFailed: 'Silmə alınmadı',
      updateDirFailed: 'Standart qovluq yenilənə bilmədi',
      clearDirFailed: 'Standart qovluq təmizlənə bilmədi',
      archivedIntro:
        'Arxivlənmiş söhbətlər yan paneldən gizlədilir, lakin bütün mesajlarını saxlayır. Arxivləmək üçün yan paneldə söhbətə Ctrl/⌘ ilə klikləyin.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `“${title}” həmişəlik silinsin? Bu geri qaytarıla bilməz.`,
      defaultDirUpdated: 'Standart layihə qovluğu yeniləndi — qüvvəyə minməsi üçün yeni söhbət (Ctrl/⌘+N) başladın',
      defaultsTo: label => `Standart: ${label}.`
    },
    toolsets: {
      loadingConfig: 'Konfiqurasiya yüklənir',
      savedTitle: 'Kimlik məlumatı yadda saxlanıldı',
      removedTitle: 'Kimlik məlumatı silindi',
      set: 'Təyin edilib',
      notSet: 'Təyin edilməyib',
      selectedTitle: 'Provayder seçildi',
      failedLoad: 'Alət konfiqurasiyası yüklənə bilmədi',
      noProviderOptions: 'Bu alət dəstinin provayder seçimləri yoxdur — aktivləşdirin, cari quraşdırmanızla işləyəcək.',
      noProviders: 'Hazırda bu alət dəsti üçün provayder mövcud deyil.',
      ready: 'Hazır',
      needsSignIn: 'Giriş tələb edir',
      needsSetup: 'Quraşdırma tələb edir',
      openamerIncluded: 'OpenAmer abunəliyinə daxildir — aktivləşdirmək üçün OpenAmer Portalına daxil olun.',
      openamerAuthNeededTitle: 'OpenAmer Portalına daxil olun',
      openamerAuthSignIn: 'Daxil ol',
      openamerAuthDoneTitle: 'OpenAmer Portalı qoşuldu',
      openamerAuthDoneMessage: 'Abunəlik backend-ləriniz indi aktivdir.',
      openamerAuthFailed: 'OpenAmer Portalına giriş tamamlanmadı',
      noApiKeyRequired: 'API açarı tələb olunmur.',
      postSetupInstalledHint: 'Quraşdırılıb. Yalnız nəsə pozulubsa, quraşdırmanı yenidən işə salın.',
      postSetupRun: 'Quraşdırmanı işə sal',
      postSetupRerun: 'Quraşdırmanı yenidən işə sal',
      postSetupInstalled: 'Quraşdırılıb',
      postSetupRunning: 'Quraşdırılır…',
      postSetupStarting: 'Başladılır…',
      postSetupCompleteTitle: 'Quraşdırma tamamlandı',
      postSetupErrorTitle: 'Quraşdırma xətalarla tamamlandı',
      webCapabilityUnset: 'təyin edilməyib',
      webUseForSearch: 'Axtarış üçün istifadə et',
      webUseForExtract: 'Çıxarma üçün istifadə et',
      webUsedForSearch: 'Axtarış backend-i',
      webUsedForExtract: 'Çıxarma backend-i',
      loadingModels: 'Model kataloqu yüklənir...',
      modelInUse: 'İstifadədə',
      modelDefault: 'standart',
      modelInactiveHint: 'Modelini dəyişmək üçün əvvəlcə bu backend-i seçin.',
      modelSelectedTitle: 'Model seçildi',
      terminalBackend: {
        sectionTitle: 'İcra backend-i',
        loading: 'İcra backend-ləri yoxlanılır…',
        failedLoad: 'Terminal backend-ləri yüklənə bilmədi',
        ready: 'Hazır',
        needsSetup: 'Quraşdırma tələb edir',
        unavailable: 'Əlçatan deyil',
        inUse: 'İstifadədə',
        selectedTitle: 'Backend seçildi',
        needsSetupHint: 'İndi bu backend-i seçə bilərsiniz — quraşdırma tamamlanana qədər əmrlər uğursuz olacaq.',
        selectedMessage: backend =>
          `Terminal əmrləri artıq ${backend} vasitəsilə işləyir. Yeni sessiyalara tətbiq olunur.`,
        failedSelect: backend => `${backend} seçilə bilmədi`
      },
      modelSectionTitle: 'model',
      savedMessage: key => `${key} yeniləndi.`,
      removedMessage: key => `${key} silindi.`,
      failedSave: key => `${key} yadda saxlanıla bilmədi`,
      failedRemove: key => `${key} silinə bilmədi`,
      failedReveal: key => `${key} göstərilə bilmədi`,
      removeConfirm: key => `${key} .env-dən silinsin?`,
      selectedMessage: provider => `${provider} artıq aktivdir.`,
      failedSelect: provider => `${provider} seçilə bilmədi`,
      openamerAuthNeededMessage: provider =>
        `${provider} yadda saxlanılıb, lakin OpenAmer Portal-a daxil olmayana qədər aktivləşməyəcək.`,
      postSetupHint: step =>
        `Bu backend birdəfəlik quraşdırma tələb edir (${step}). Bu maşında işləyir — bir neçə dəqiqə çəkə bilər.`,
      postSetupCompleteMessage: step => `${step} quraşdırıldı.`,
      postSetupErrorMessage: step => `${step} loguna bax.`,
      postSetupFailed: step => `${step} quraşdırması işə salına bilmədi`,
      webSearchActive: backend => `Axtarış: ${backend}`,
      webExtractActive: backend => `Çıxarış: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} artıq web ${capability} ilə məşğul olur.`,
      failedSelectCapability: provider => `${provider} təyin edilə bilmədi`,
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} yeni sessiyalara tətbiq olunur.`,
      failedSelectModel: model => `${model} seçilə bilmədi`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Fərdi son nöqtələr',
      delete: 'Son nöqtəni sil',
      emptyTitle: 'Fərdi son nöqtə yoxdur',
      emptyDesc: 'Aşağıda OpenAI uyğun son nöqtə əlavə edin.',
      providerId: 'Provayder ID',
      endpointUrl: 'Son nöqtə URL-i',
      defaultModel: 'Standart model',
      apiKey: 'API açarı',
      useForNewChats: 'Yeni söhbətlər üçün istifadə et',
      discover: 'Modelləri kəşf et',
      newEndpoint: 'Yeni endpoint'
    },
    computerUse: {
      checking: 'Computer Use vəziyyəti yoxlanılır…',
      installHint: 'Bu maşını idarə etmək üçün aşağıdakı cua-driver backendini quraşdırın.',
      screenRecording: 'Ekran yazılışı',
      driverHealth: 'Drayver vəziyyəti',
      ready: 'Computer Use hazırdır. Agentdən bir tətbiqi çəkib ətrafında klikləməsini xahiş edin.'
    },
    uninstall: {
      dangerZone: 'Təhlükə zonası',
      confirm: 'Silməni təsdiqləyin',
      action: 'OpenAmer-i silin',
      guiTitle: 'Yalnız Chat GUI-ni silin',
      guiDesc: 'Bu masaüstü tətbiqini silin. OpenAmer agent, konfiqurasiyanız və çatlar qalır.',
      guiConsequence: 'masaüstü Chat GUI (bu tətbiq və onun məlumatları)',
      liteTitle: 'GUI + agent silinsin, məlumatlarım qalsın',
      liteDesc:
        'Tətbiqi və OpenAmer agenti silin, lakin konfiqurasiya, çatlar və sirrəri gələcək yeniden quraşdırma üçün saxlayın.',
      liteConsequence: 'Chat GUI və OpenAmer agent (konfiqurasiya, çatlar və sirrər saxlanılır)',
      fullTitle: 'Hər şeyi silin',
      fullDesc:
        'Tətbiqi, agenti və bütün istifadəçi məlumatlarını - konfiqurasiya, çatlar, planlaşdırılmış işlər, sirrər, loglar silin.',
      fullConsequence: 'HƏR ŞEY - Chat GUI, OpenAmer agent və bütün konfiqurasiyanız, çatlar, sirrər və loglar'
    },
    billingUi: {
      threshold: 'Hədd',
      thresholdAria: 'Avtomatik doldurma həddi',
      reloadTo: 'Yenidən doldur',
      reloadToAria: 'Avtomatik doldurmanın yenidən doldurma məbləği',
      turnOffQuestion: 'Avtomatik doldurma söndürülsün?',
      turnOff: 'Söndür',
      disable: 'Deaktiv et',
      openVerification: 'Təsdiqləmə səhifəsini aç',
      dismiss: 'Bağla',
      waiting: 'Təsdiqləmə linki gözlənilir…',
      verifyToContinue: 'Davam etmək üçün təsdiqlə',
      openPortal: 'Portalı aç',
      currentPlan: 'Cari plan',
      scheduled: 'Planlaşdırılıb',
      downgrade: 'Aşağı plana keç',
      backToBilling: 'Ödənişə qayıt',
      plans: 'Planlar',
      noPlans: 'Hazırda keçmək üçün əlçatan plan yoxdur.',
      tryAgain: 'Yenidən cəhd et'
    },
    memoryProvider: {
      loadFailed: error => `Yaddaş provayderinin parametrləri yüklənmədi: ${error}`,
      retry: 'Yenidən cəhd et',
      loading: 'Yaddaş provayderinin parametrləri yüklənir...',
      settingsTitle: label => `${label} parametrləri`,
      pillSet: label => `${label} təyin edilib`,
      pillUnset: label => `${label} təyin edilməyib`,
      fullConfig: 'Tam konfiqurasiya…'
    }
  },
  skills: {
    tabSkills: 'Bacarıqlar',
    tabToolsets: 'Alətlər',
    tabHub: 'Hubu nəzərdən keçir',
    all: 'Hamısı',
    searchSkills: 'Bacarıqları axtar...',
    searchToolsets: 'Alətləri axtar...',
    refresh: 'Bacarıqları yenilə',
    refreshing: 'Bacarıqlar yenilənir',
    loading: 'İmkanlar yüklənir...',
    noSkillsTitle: 'Bacarıq tapılmadı',
    noSkillsDesc: 'Daha geniş axtarış və ya fərqli kateqoriya sınayın.',
    noToolsetsTitle: 'Alət dəstləri tapılmadı',
    noToolsetsDesc: 'Daha geniş axtarış sorğusu sınayın.',
    noDescription: 'Təsvir yoxdur.',
    configured: 'Konfiqurasiya edilib',
    needsKeys: 'Açarlar lazımdır',
    visionModelHint:
      'Vision köməkçi model konfiqurasiyanızdan istifadə edir — şəkil qabiliyyəti olan model orada seçilir, burada provayder üzrə deyil.',
    visionModelLink: 'Görmə modelini Parametrlər → Modellər bölməsində seçin',
    skillsLoadFailed: 'Bacarıqları yükləmək alınmadı',
    toolsetsRefreshFailed: 'Alət dəstləri yenilənə bilmədi',
    skillEnabled: 'Bacarıq aktivdir',
    skillDisabled: 'Bacarıq deaktivdir',
    toolsetEnabled: 'Alət dəsti aktivdir',
    toolsetDisabled: 'Alət dəsti deaktivdir',
    sortMostUsed: 'Ən çox istifadə olunan',
    sortMostUsedDesc: '↓ Ən çox istifadə olunan',
    sortLeastUsedAsc: '↑ Ən az istifadə olunan',
    enableAll: 'Hamısını aktivləşdir',
    disableAll: 'Hamısını deaktiv et',
    disableUnused: 'İstifadə olunmayanları deaktiv et',
    bulkNoChange: 'Dəyişdiriləcək heç nə yoxdur.',
    provenance: {
      agent: 'Öyrənildi',
      bundled: 'Daxili',
      hub: 'Mərkəz'
    },
    changesApplyNewSessions: 'Dəyişikliklər yeni sessiyalara tətbiq olunur.',
    skillUpdated: 'Bacarıq yeniləndi',
    edit: 'Redaktə et',
    archive: 'Arxivlə',
    skillArchivedTitle: 'Bacarıq arxivləşdirildi',
    skillArchivedMessage: '`openamer curator restore` vasitəsilə bərpa oluna bilər.',
    hub: {
      searchPlaceholder: 'Bacarıq mərkəzində axtar',
      search: 'Axtar',
      searching: 'Axtarılır...',
      connectingHubs: 'Bacarıq mərkəzlərinə qoşulur...',
      connectedHubs: 'Qoşulmuş mərkəzlər:',
      featured: 'Seçilmiş bacarıqlar',
      landingHint:
        'Rəsmi indeks, GitHub və icma mənbələrindən quraşdırıla bilən bacarıqlara baxmaq üçün mərkəzdə axtarın.',
      noResults: 'Mərkəzdə uyğun bacarıq tapılmadı.',
      installed: 'Quraşdırılıb',
      install: 'Quraşdır',
      installing: 'Quraşdırılır...',
      uninstall: 'Sil',
      uninstalling: 'Silinir...',
      updateAll: 'Quraşdırılmışları yenilə',
      updating: 'Yenilənir...',
      preview: 'Önizləmə',
      scan: 'Skan et',
      scanning: 'Skan edilir...',
      close: 'Bağla',
      files: 'Fayllar',
      noReadme: 'Bu bacarığın SKILL.md önizləməsi yoxdur.',
      trust: {
        builtin: 'daxili',
        trusted: 'etibarlı',
        community: 'icma'
      },
      verdictSafe: 'Təhlükəsiz',
      verdictCaution: 'Diqqət',
      verdictDangerous: 'Təhlükəli',
      policyAllow: 'Quraşdırmaya icazə var',
      policyAsk: 'Quraşdırmadan əvvəl nəzərdən keçir',
      policyBlock: 'Quraşdırma siyasətlə bloklanıb',
      noFindings: 'Təhlükəsizlik tapıntısı yoxdur.',
      updateStarted: 'Quraşdırılmış bacarıqlar yenilənir...',
      actionFailed: 'Bacarıq əməliyyatı uğursuz oldu',
      actionLog: 'Əməliyyat jurnalı',
      loadFailed: 'Bacarıq mərkəzi yüklənə bilmədi',
      previewFailed: 'Bacarıq önizləməsi uğursuz oldu',
      scanFailed: 'Təhlükəsizlik skanı uğursuz oldu',
      searchFailed: 'Mərkəzdə axtarış uğursuz oldu',
      resultCount: (count, ms) => `${count} nəticə${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vaxt bitdi: ${sources}`,
      findings: count => `${count} tapıntı${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} quraşdırılır...`,
      uninstallStarted: name => `${name} silinir...`
    },
    tabMcp: 'mcp',
    sortAlpha: 'a–z',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} alət dəsti aktivdir`,
    configureToolset: label => `${label} konfiqurasiya et`,
    toggleToolset: label => `${label} alət dəstini dəyiş`,
    appliesToNewSessions: name => `${name} yeni sessiyalara tətbiq olunur.`,
    failedToUpdate: name => `${name} yenilənə bilmədi`,
    bulkUpdated: count => `Yeni sessiyalar üçün ${count} ${count === 1 ? 'item' : 'items'} yeniləndi.`,
    usageCount: count => `${count}× istifadə edilib`,
    emptyNoneFound: noun => `${noun} tapılmadı`,
    emptyNothingMatches: query => `“${query}” ilə heç nə uyğun gəlmir.`,
    emptyNoneAvailable: noun => `Hələ ${noun} mövcud deyil.`,
    tabPlugins: 'Plaginlər',
    searchPlugins: 'Plaginləri axtar...',
    pluginsCount: n => `${n} plagin`,
    pluginsEmptyTitle: 'Heç bir plagin tapılmadı',
    pluginsEmptyDesc:
      'Yuxarıdakı Git repozitoriyasından birini quraşdırın — agent plaginləri aktiv edilənə qədər sükutda qalır.',
    pluginsNoMatch: 'Axtarışa uyğun plagin tapılmadı',
    pluginsLoadFailed: 'Plaginlər yüklənə bilmədi',
    pluginsInstall: 'Quraşdır',
    pluginsInstallOk: name => `Plugin "${name}" quraşdırıldı`,
    pluginsInstallFailed: 'Quraşdırma uğursuz oldu',
    pluginsInstallPlaceholder: 'sahib/repo və ya https://github.com/sahib/repo',
    pluginsRescan: 'Yenidən skan et',
    pluginsRescanFailed: 'Yenidən skan etmək uğursuz oldu',
    pluginsStatusDisabled: 'deaktiv',
    pluginsStatusEnabled: 'aktiv',
    pluginsSearchFailed: 'GitHub axtarışı uğursuz oldu',
    pluginsDiscoverAction: query => `GitHub-da "${query}" axtar`,
    pluginsDiscoverResults: (n, query) => `${n} repositoriya "${query}" üçün openamer-plugin teqi ilə`,
    pluginsDiscoverEmpty: query =>
      `GitHub-da "${query}" üçün heç nə tapılmadı — axtarış yalnız openamer-plugin mövzusuna malik repozitoriyaları tapır və autentifikasiya olunmamış GitHub axtarışı limitlidir. Bunun əvəzinə yuxarıda dəqiq sahib/repo qeyd edin.`,
    pluginsStatusInactive: 'qeyri-aktiv',
    pluginsToggleFailed: 'Plagin vəziyyəti dəyişdirilə bilmədi'
  },
  starmap: {
    title: 'Yaddaş qrafiki',
    close: 'Yaddaş qrafikini bağla',
    refresh: 'Yenilə',
    memory: 'Yaddaş',
    filterAll: 'Hamısı',
    filterUsed: 'İstifadə olunan',
    filterLearned: 'Öyrənilən',
    viewGraph: 'Qrafik',
    loadFailed: 'Yaddaş qrafiki yüklənə bilmədi',
    loading: 'Yüklənir…',
    emptyTitle: 'Hələ heç nə öyrənilməyib',
    emptyDesc: 'OpenAmer işiniz üçün bacarıqlar və yaddaşlar qurduqca onlar burada görünür.',
    share: 'Xəritəni paylaş',
    shareHint:
      'Bu xəritəni paylaşmaq üçün kodu kopyalayın və ya yükləmək üçün bir kod yapışdırın. O, yalnız tərtibatı ehtiva edir, yaddaşınızı və ya bacarıq mətninizi deyil.',
    shareTitle: 'Xəritəni idxal / ixrac et',
    sharePlaceholder: 'Xəritə kodunu yapışdırın…',
    copy: 'Xəritə kodunu kopyala',
    copied: 'Kopyalandı!',
    importMap: 'Xəritə idxal et',
    importBtn: 'Yüklə',
    importEmpty: 'Yükləmək üçün xəritə kodu yapışdırın.',
    importedBadge: 'idxal edilmiş xəritə',
    resetToMine: 'Xəritəmə qayıt',
    subtitle: (nodes, clusters) => `${nodes} bacarıq, ${clusters} kateqoriyada`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} olan xəritə yükləndi.`
  },
  commandCenter: {
    branches: 'Budaqlar',
    commands: 'Əmrlər',
    commandCenter: 'Əmr Mərkəzi',
    appearance: 'Görünüş',
    settings: 'Parametrlər',
    changeTheme: 'Mövzunu dəyiş',
    changeColorMode: 'Rəng rejimini dəyiş…',
    pets: {
      title: 'Ev heyvanları',
      placeholder: 'Ev heyvanlarını axtar…',
      loading: 'Petdex qalereyası yüklənir…',
      error: 'Petdex qalereyasına çatmaq mümkün olmadı.',
      staleBackend:
        'Ev heyvanlarından istifadə etmək üçün OpenAmer-i yenidən başladın — backend bu funksiyadan əvvəl yaradılıb.',
      empty: 'Uyğun ev heyvanı yoxdur.',
      turnOff: 'Söndür',
      turnOn: 'Yandır',
      installed: 'Quraşdırılıb',
      generatedTag: 'Yaradılıb',
      adoptFailed: 'Həmin ev heyvanını qəbul etmək mümkün olmadı.',
      toggleFailed: 'Ev heyvanını yandırıb-söndürmək mümkün olmadı.',
      noneAvailable: 'Mövcud ev heyvanı yoxdur — quraşdırmaq üçün aşağıdan birini seçin.'
    },
    generatePet: {
      title: 'Ev heyvanı yarat',
      placeholder: 'Yaratmaq üçün ev heyvanını təsvir et…',
      promptHint: 'Təsvir yaz, sonra dörd görünüş hazırlamaq üçün Enter bas.',
      readyHint: 'Təsvirindən dörd görünüş hazırlamaq üçün Enter bas.',
      generate: 'Yarat',
      generating: 'Yaradılır…',
      retry: 'Yenidən cəhd et',
      hatch: 'Çıxart',
      spawning: 'Çıxarılır…',
      hatching: 'Ev heyvanın yumurtadan çıxır…',
      hatchingSub: 'Canlandırılır…',
      hatched: 'Yumurtadan çıxdı!',
      hatchComposing: 'Parçalar birləşdirilir…',
      hatchSaving: 'Az qaldı…',
      namePlaceholder: 'Ev heyvanına ad ver',
      staleBackend: 'Ev heyvanı yaratmaq üçün OpenAmer-i yenilə.',
      backgroundHint: 'Bunu bağlaya bilərsən — OpenAmer hazır olanda sənə bildirəcək.',
      slowProviderHint: 'Bu bir neçə dəqiqə çəkə bilər',
      remix: 'Remiks et',
      remixConfirmTitle: 'Bu görünüşü remiks edək?',
      remixConfirmBody:
        'Bu, bunu başlanğıc nöqtəsi kimi istifadə edərək yeni qaralamalar dəsti yaradır. Bir neçə dəqiqə çəkə bilər.',
      genericError: 'Yaratma uğursuz oldu — yenidən cəhd edin və ya təklif seçin.',
      referenceImageTooLarge: 'İstinad şəkli çox böyükdür. 16 MB-dan kiçik olanı istifadə edin.',
      referenceImageInvalid: 'Həmin istinad şəklini oxumaq mümkün olmadı. PNG, JPG, WebP və ya GIF sınayın.',
      adopt: 'Qəbul et',
      startOver: 'Yenidən başla',
      hatchRow: (_state, done, total) => `Kadr ${done} / ${total} eskizlənir…`
    },
    installTheme: {
      title: 'Tema quraşdır…',
      pageTitle: 'Tema quraşdır',
      placeholder: 'VS Code Marketplace-də axtar...',
      loading: 'Marketplace-də axtarılır...',
      error: 'Marketplace əlçatmazdır.',
      empty: 'Uyğun tema yoxdur.',
      install: 'Quraşdır',
      installing: 'Quraşdırılır...',
      installed: 'Quraşdırılıb',
      installs: count => `${count} quraşdırma`
    },
    settingsFields: 'Tənzimləmə sahələri',
    mcpServers: 'MCP serverləri',
    archivedChats: 'Arxivlənmiş söhbətlər',
    sections: {
      maintenance: 'Baxım',
      sessions: 'Sessiyalar',
      system: 'Sistem',
      usage: 'İstifadə'
    },
    sectionDescriptions: {
      maintenance: 'Diaqnostika, ehtiyat nüsxələr, kurator və yaddaş məlumatları',
      sessions: 'Sessiyaları axtar və idarə et',
      system: 'Status, jurnallar və sistem əməliyyatları',
      usage: 'Token, xərc və bacarıq fəaliyyəti zamanla'
    },
    nav: {
      newChat: {
        title: 'Yeni sessiya',
        detail: 'Yeni sessiya başlat'
      },
      settings: {
        title: 'Parametrlər',
        detail: 'OpenAmer masaüstünü konfiqurasiya et'
      },
      skills: {
        title: 'İmkanlar',
        detail: 'Bacarıqlar, alətlər və MCP serverləri'
      },
      messaging: {
        title: 'Mesajlaşma',
        detail: 'Telegram, Slack, Discord və digərlərini qur'
      },
      artifacts: {
        title: 'Artefaktlar',
        detail: 'Yaradılmış çıxışlara bax'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessiyalar paneli',
        detail: 'Sessiyaları axtar, bərkit və idarə et'
      },
      system: {
        title: 'Sistem paneli',
        detail: 'Gateway statusu, jurnallar, yenidən başlatma/yeniləmə'
      },
      usage: {
        title: 'İstifadə paneli',
        detail: 'Token, xərc və bacarıq fəaliyyəti'
      }
    },
    close: 'Əmr mərkəzini bağla',
    paletteTitle: 'Əmr palitrası',
    back: 'Geri',
    searchPlaceholder: 'Sessiyaları, görünüşləri və əməliyyatları axtar',
    goTo: 'Keç',
    goToSession: 'Sessiyaya keç',
    providerNavigate: 'Naviqasiya',
    providerSessions: 'Sessiyalar',
    refresh: 'Yenilə',
    refreshing: 'Yenilənir...',
    noResults: 'Uyğun nəticə tapılmadı.',
    pinSession: 'Sessiyanı bərkit',
    unpinSession: 'Sessiyanı bərkitmədən çıxar',
    exportSession: 'Sessiyanı ixrac et',
    deleteSession: 'Sessiyanı sil',
    noSessions: 'Hələ sessiya yoxdur.',
    gatewayRunning: 'Mesajlaşma şlüzü işləyir',
    gatewayStopped: 'Mesajlaşma şlüzü dayanıb',
    restartGateway: 'Şlüzü yenidən başlat',
    gatewayRestartFailed: 'Şlüzün yenidən başladılması alınmadı.',
    updateOpenAmer: 'OpenAmer-i yenilə',
    actionRunning: 'işləyir',
    actionDone: 'tamamlandı',
    actionFailed: 'uğursuz oldu',
    actionStartedWaiting: 'Əməliyyat başladı, vəziyyət gözlənilir...',
    loadingStatus: 'Vəziyyət yüklənir...',
    recentLogs: 'Son loqlar',
    noLogs: 'Hələ loq yüklənməyib.',
    statSessions: 'Sessiyalar',
    statApiCalls: 'API çağırışları',
    statTokens: 'Tokenlər daxil/xaric',
    statCost: 'Təxm. xərc',
    loadingUsage: 'İstifadə yüklənir...',
    retry: 'Yenidən cəhd et',
    dailyTokens: 'Gündəlik tokenlər',
    input: 'giriş',
    output: 'çıxış',
    noDailyActivity: 'Gündəlik aktivlik yoxdur.',
    topModels: 'Ən yaxşı modellər',
    noModelUsage: 'Hələ model istifadəsi yoxdur.',
    topSkills: 'Ən yaxşı bacarıqlar',
    noSkillActivity: 'Hələ bacarıq aktivliyi yoxdur.',
    logFile: 'Log faylı',
    logLevel: 'Səviyyə',
    logSearchPlaceholder: 'Log sətirlərini filtrlə...',
    maintenance: {
      runOps: 'Diaqnostika',
      doctor: 'Doktoru işə sal',
      doctorDesc: 'Quraşdırma, konfiq və provayderlərin sağlamlığını yoxla',
      securityAudit: 'Təhlükəsizlik auditi',
      securityAuditDesc: 'Konfiq və bacarıqları riskli parametrlər üçün skan et',
      backup: 'Ehtiyat nüsxə yarat',
      backupDesc: 'Konfiqi, yaddaşları, bacarıqları və sessiyaları zip-lə',
      debugShare: 'Debaq paylaşımı',
      debugShareDesc:
        'Məxfiləşdirilmiş hesabat + logları yüklə, paylaşıla bilən linklər al (6 saatda avtomatik silinir)',
      debugShareRunning: 'Debaq hesabatı yüklənir...',
      debugShareLinks: 'Paylaşım linkləri',
      debugShareFailed: 'Debaq paylaşımı uğursuz oldu',
      copyLink: 'Linki kopyala',
      linkCopied: 'Link kopyalandı',
      curator: 'Bacarıq kuratoru',
      curatorDesc: 'Agent tərəfindən yaradılmış köhnəlmiş bacarıqları arxivləşdirən fon yoxlaması',
      curatorPaused: 'Fasilə verilib',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktiv',
      curatorNeverRan: 'Heç vaxt işləməyib',
      pause: 'Fasilə',
      resume: 'Davam et',
      runNow: 'İndi işə sal',
      memoryData: 'Yaddaş məlumatları',
      memoryDataDesc: 'Hər sessiyaya yeridilən daxili yaddaş faylları',
      builtinMemory: 'daxili',
      memoryFile: 'Agent yaddaşı (MEMORY.md)',
      userFile: 'İstifadəçi profili (USER.md)',
      empty: 'boş',
      resetMemory: 'Yaddaşı sıfırla',
      resetUser: 'Profili sıfırla',
      resetAll: 'Hər ikisini sıfırla',
      resetFailed: 'Yaddaşın sıfırlanması alınmadı',
      running: 'İşləyir...',
      viewLog: 'Əməliyyat jurnalı',
      curatorLastRun: when => `Son işləmə ${when}`,
      memoryProvider: name => `Aktiv provayder: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} silinsin? Bu geri qaytarıla bilməz.`,
      resetDone: files => `${files} silindi.`,
      actionStarted: name => `${name} başladı — log izlənir...`,
      actionFailed: name => `${name} başlada bilmədi`
    },
    startInBranch: branch => `${branch}-də yeni söhbət`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiv sessiyalar ${count}`,
    days: count => `${count}g`,
    actualCost: cost => `faktiki ${cost}`,
    noUsage: period => `Son ${period} gündə istifadə yoxdur.`,
    actions: count => `${count} əməliyyat`
  },
  agents: {
    close: 'Agentləri bağla',
    title: 'Ağac yarat',
    subtitle: 'Cari dövr üçün canlı subagent fəaliyyəti.',
    emptyTitle: 'Canlı subagent yoxdur',
    emptyDesc: 'Dövr işi həvalə etdikdə, alt agentlər tərəqqilərini burada yayımlayır.',
    running: 'İşləyir',
    failed: 'Uğursuz',
    done: 'Tamamlandı',
    streaming: 'Yayımlanır',
    files: 'Fayllar',
    ageNow: 'indi',
    moreFiles: count => `+${count} fayl daha`,
    delegation: index => `Delegasiya ${index}`,
    workers: count => `${count} işçi`,
    workersActive: count => `${count} aktiv`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} uğursuz`,
    toolsCount: count => `${count} alət`,
    filesCount: count => `${count} fayl`,
    updatedAgo: age => `yeniləndi ${age}`,
    ageSeconds: seconds => `${seconds}s əvvəl`,
    ageMinutes: minutes => `${minutes}d əvvəl`,
    ageHours: hours => `${hours}s əvvəl`,
    ageDays: days => `${days}g əvvəl`,
    durationSeconds: seconds => `${seconds} san.`,
    durationMinutes: (minutes, seconds) => `${minutes}d ${seconds}s`,
    tokens: value => `${value} token`
  },
  messaging: {
    search: 'Mesajlaşmada axtar...',
    loading: 'Mesajlaşma platformaları yüklənir...',
    loadFailed: 'Mesajlaşma platformaları yüklənmədi',
    states: {
      connected: 'Qoşulub',
      connecting: 'Qoşulur',
      disabled: 'Deaktivdir',
      fatal: 'Xəta',
      gateway_stopped: 'Mesajlaşma şlüzü dayandırılıb',
      not_configured: 'Quraşdırma tələb edir',
      pending_restart: 'Yenidən başlatma lazımdır',
      retrying: 'Yenidən cəhd edilir',
      startup_failed: 'Başlatma uğursuz oldu'
    },
    unknown: 'Naməlum',
    hintPendingRestart: 'Bu dəyişikliyi tətbiq etmək üçün şlüzü status panelindən yenidən başladın.',
    hintGatewayStopped: 'Qoşulmaq üçün şlüzü status panelindən başladın.',
    credentialsSet: 'Giriş məlumatları təyin edilib',
    needsSetup: 'Quraşdırma tələb edir',
    gatewayStopped: 'Mesajlaşma şlüzü dayandırılıb',
    getCredentials: 'Giriş məlumatlarınızı əldə edin',
    openSetupGuide: 'Quraşdırma təlimatını aç',
    required: 'Tələb olunur',
    recommended: 'Tövsiyə olunur',
    noTokenNeeded:
      'Bu platforma burada token tələb etmir. Yuxarıdakı quraşdırma təlimatından istifadə edin, sonra aşağıda aktivləşdirin.',
    enabled: 'Aktivdir',
    disabled: 'Deaktiv',
    unsavedChanges: 'Yadda saxlanmamış dəyişikliklər',
    saving: 'Yadda saxlanılır...',
    saveChanges: 'Dəyişiklikləri yadda saxla',
    saved: 'Yadda saxlanıldı',
    replaceValue: 'Cari dəyəri əvəz et',
    openDocs: 'Sənədləri aç',
    restartToApply: 'Bu dəyişiklik gateway yenidən başladıldıqdan sonra qüvvəyə minir.',
    restartToReconnect: 'Yeni etimad məlumatları gateway yenidən başladıldıqdan sonra qüvvəyə minir.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot tokeni',
        help: '@BotFather ilə bot yaradın, sonra verdiyi tokeni yapışdırın.',
        placeholder: 'Telegram bot tokenini yapışdırın'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'İcazə verilmiş Telegram istifadəçi ID-ləri',
        help: 'Tövsiyə olunur. @userinfobot-dan vergüllə ayrılmış rəqəmsal ID-lər. Bu olmadan hər kəs botunuza DM göndərə bilər.'
      },
      TELEGRAM_PROXY: {
        help: 'Yalnız Telegramın bloklandığı şəbəkələrdə lazımdır.',
        label: 'proxy url'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot tokeni',
        help: 'Discord Developer Portal-da tətbiq yaradın, bot əlavə edin, sonra onun tokenini yapışdırın.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'İcazə verilmiş Discord istifadəçi ID-ləri',
        help: 'Tövsiyə olunur. Vergüllə ayrılmış Discord istifadəçi ID-ləri.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Cavab tərzi',
        help: 'birinci, hamısı və ya deaktiv.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Bütün Discord istifadəçilərinə icazə ver',
        help: 'Yalnız inkişaf üçün. Doğru olduqda, hər kəs icazə siyahısı olmadan botla DM edə bilər.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Əsas kanal ID-si',
        help: 'Botun proaktiv mesajlar göndərdiyi kanal (cron çıxışı, xatırlatmalar).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Əsas kanalın adı',
        help: 'Əsas kanalın loglarda və status çıxışında göstərilən adı.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Bütün iMessage istifadəçilərinə icazə ver',
        help: 'Doğru olduqda, BlueBubbles icazə siyahısını keç.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Bütün Mattermost istifadəçilərinə icazə ver'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Əsas kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Bütün QQ istifadəçilərinə icazə ver'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ əsas kanalı',
        help: 'Cron çatdırılması üçün standart kanal və ya qrup.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ əsas kanalının adı'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot tokeni',
        help: 'Slack tətbiqinizi quraşdırdıqdan sonra OAuth & Permissions-dan bot tokenindən istifadə edin.',
        placeholder: 'Slack bot tokenini yapışdır'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack tətbiq tokeni',
        help: 'Socket Mode üçün tələb olunan tətbiq səviyyəli tokendən istifadə edin.',
        placeholder: 'Slack tətbiq tokenini yapışdırın'
      },
      SLACK_ALLOWED_USERS: {
        label: 'İcazə verilən Slack istifadəçi ID-ləri',
        help: 'Tövsiyə olunur. Vergüllə ayrılmış Slack istifadəçi ID-ləri.'
      },
      MATTERMOST_URL: {
        label: 'Server URL-i',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokeni'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'İcazə verilən istifadəçi ID-ləri',
        help: 'Tövsiyə olunur. Vergüllə ayrılmış Mattermost istifadəçi ID-ləri.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver URL-i',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Giriş tokeni'
      },
      MATRIX_USER_ID: {
        label: 'Bot istifadəçi ID-si',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'İcazə verilən Matrix istifadəçi ID-ləri',
        help: 'Tövsiyə olunur. @user:server formatında vergüllə ayrılmış istifadəçi ID-ləri.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal körpü URL-i',
        placeholder: 'http://127.0.0.1:8080',
        help: 'İşləyən signal-cli REST körpüsünün URL-i.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon nömrəsi',
        help: 'signal-cli körpünüzdə qeydiyyatdan keçmiş nömrə.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'İcazə verilən Signal istifadəçiləri',
        help: 'Tövsiyə olunur. Vergüllə ayrılmış Signal identifikatorları.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp körpüsünü aktivləşdir',
        help: 'Aşağıdakı keçid tərəfindən avtomatik təyin edilir. Ehtiyacınız olduğunu bilmirsinizsə, toxunmayın.'
      },
      WHATSAPP_MODE: {
        label: 'Körpü rejimi'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'İcazə verilən WhatsApp istifadəçiləri',
        help: 'Tövsiyə olunur. Vergüllə ayrılmış telefon nömrələri və ya WhatsApp ID-ləri.'
      }
    },
    advanced: count => `Qabaqcıl (${count})`,
    clearField: key => `${key} təmizlə`,
    enableAria: name => `${name} aktiv et`,
    disableAria: name => `${name} deaktiv et`,
    platformEnabled: name => `${name} aktivdir`,
    platformDisabled: name => `${name} deaktivdir`,
    setupSaved: name => `${name} quraşdırması yadda saxlanıldı`,
    keyCleared: key => `${key} təmizləndi`,
    setupUpdated: name => `${name} quraşdırması yeniləndi.`,
    failedUpdate: name => `${name} yenilənə bilmədi`,
    failedSave: name => `${name} yadda saxlanıla bilmədi`,
    failedClear: key => `${key} təmizlənə bilmədi`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhook-ları axtar...',
    loading: 'Webhook-lar yüklənir...',
    loadFailed: 'Webhook-lar yüklənmədi',
    hint: 'Qəbuledici işləyəndə abunəlik dəyişiklikləri avtomatik yenilənir. Deaktiv abunəliklər daxil olan hadisələri rədd edir.',
    empty: 'Hələ webhook abunəliyi yoxdur.',
    disabledTitle: 'Webhook qəbuledicisi deaktivdir',
    disabledBody:
      'Webhook-lar ayrıca şlüz platformasıdır. Daxil olan HTTP hadisələrini qəbul etmək üçün onları burada aktivləşdirin; çat kanalları yalnız abunəlik Telegram, Discord, Slack və ya başqa kanala çatdırdıqda lazımdır.',
    enable: 'Webhook-ları aktivləşdir',
    enabling: 'Aktivləşdirilir...',
    enableRow: 'Aktivləşdir',
    disableRow: 'Deaktiv et',
    delete: 'Sil',
    deleting: 'Silinir...',
    deleted: 'Webhook silindi',
    deleteTitle: 'Webhooku sil',
    deleteDescPrefix: 'Bu birdəfəlik siləcək',
    deleteDescSuffix: '. Bu geri qaytarıla bilməz.',
    newSubscription: 'Yeni abunəlik',
    restarting: 'Gateway yenidən başladılır...',
    restartNeeded:
      'Webhooklar aktivdir, lakin qəbuledici onlayn olmazdan əvvəl gateway hələ də yenidən başladılmalıdır.',
    restartGateway: 'Gateway-i yenidən başlat',
    restartingGateway: 'Yenidən başladılır...',
    enabledRestarting: 'Webhooklar aktivdir; gateway yenidən başladılır...',
    all: '(hamısı)',
    deliverOnly: 'yalnız çatdır',
    createdTitle: 'Abunəlik yaradıldı',
    createdSecretHint: 'Sirri indi kopyalayın — o, yalnız bir dəfə göstərilir.',
    secretOnce: 'Sirr (bir dəfə göstərilir)',
    done: 'Hazır',
    fieldName: 'Ad',
    fieldNamePlaceholder: 'məs. github-push',
    fieldDescription: 'Təsvir',
    fieldDescriptionPlaceholder: 'Bu webhook nə edir (istəyə bağlı)',
    fieldEvents: 'Hadisələr',
    fieldEventsPlaceholder: 'vergüllə ayrılmış, hamısı üçün boş buraxın',
    fieldSkills: 'Bacarıqlar',
    fieldSkillsPlaceholder: 'vergüllə ayrılmış bacarıq adları (istəyə bağlı)',
    fieldDeliver: 'Çatdırılacaq yer',
    fieldDeliverOnly: 'Yalnız yükü çatdır',
    fieldPrompt: 'Sorğu',
    fieldPromptPlaceholder: 'Bu webhook işə düşəndə agent üçün təlimatlar (istəyə bağlı)',
    nameRequired: 'Ad tələb olunur',
    create: 'Yarat',
    creating: 'Yaradılır...',
    created: 'Yaradıldı',
    copy: 'Kopyala',
    deliverOptions: {
      log: 'Jurnal',
      email: 'E-poçt',
      github_comment: 'GitHub şərhi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    webhookUrl: 'webhook url',
    subscriptions: (count: number) => `Abunəliklər (${count})`,
    enabled: (name: string) => `Aktiv: “${name}”`,
    disabled: (name: string) => `Deaktiv: “${name}”`,
    deleteFailed: (name: string) => `“${name}” silinə bilmədi`,
    toggleFailed: (name: string) => `“${name}” yenilənə bilmədi`,
    restartFailed: (detail: string) => `Gateway yenidən başladıla bilmədi${detail}`,
    createFailed: (detail: string) => `Yaratmaq mümkün olmadı: ${detail}`
  },
  profiles: {
    close: 'Profilləri bağla',
    nameHint: 'Kiçik hərflər, rəqəmlər, defislər və alt xətlər. Hərf və ya rəqəmlə başlamalıdır.',
    title: 'Profillər',
    search: 'Profillərdə axtar...',
    loading: 'Profillər yüklənir...',
    newProfile: 'Yeni profil',
    allProfiles: 'Bütün profillər',
    showAllProfiles: 'Bütün profilləri göstər',
    manageProfiles: 'Profilləri idarə et…',
    color: 'Rəng…',
    autoColor: 'Avtomatik',
    noProfiles: 'Hələ profil yoxdur.',
    selectPrompt: 'Təfərrüatlarını görmək üçün profil seçin.',
    refresh: 'Profilləri yenilə',
    refreshing: 'Profillər yenilənir',
    default: 'standart',
    env: 'mühit',
    defaultBadge: 'Standart',
    rename: 'Adını dəyiş',
    renameMenu: 'Adını dəyiş…',
    editSoul: 'SOUL.md redaktə et…',
    copySetup: 'Quraşdırmanı kopyala',
    copying: 'Kopyalanır...',
    skillsLabel: 'Bacarıqlar',
    notSet: 'Təyin edilməyib',
    soulDesc: 'Bu profilə daxil edilmiş sistem promptu və persona təlimatları.',
    soulOptional: 'istəyə bağlı',
    soulPlaceholderCloned: 'klonlanıb',
    soulPlaceholderEmpty: 'boş',
    unsavedChanges: 'Yadda saxlanılmamış dəyişikliklər',
    loadingSoul: 'SOUL.md yüklənir...',
    emptySoul: 'SOUL.md boşdur — persona yazmağa başlayın...',
    saving: 'Yadda saxlanılır...',
    saveSoul: 'SOUL.md yadda saxla',
    deleteTitle: 'Profil silinsin?',
    deleteDescPrefix: 'Bu əməliyyat',
    deleteDescMid: 'və onun',
    deleteDescSuffix: 'qovluğunu siləcək. Bu geri qaytarıla bilməz.',
    deleting: 'Silinir...',
    createDesc: 'Profillər müstəqil OpenAmer mühitləridir: ayrı konfiqurasiya, bacarıqlar və SOUL.md.',
    nameLabel: 'Ad',
    cloneFrom: 'Klon mənbəyi',
    cloneFromNone: 'Heç biri (boş)',
    cloneFromDesc: 'Seçilmiş mənbə profildən konfiqurasiyanı, bacarıqları və SOUL.md faylını kopyalayır.',
    cloneFromDefault: 'Defolt profildən klonla',
    cloneFromDefaultDesc: 'Defolt profilinizdən konfiqurasiyanı, bacarıqları və SOUL.md faylını kopyalayın.',
    nameRequired: 'Ad tələb olunur.',
    creating: 'Yaradılır...',
    createAction: 'Profil yarat',
    renameTitle: 'Profilin adını dəyiş',
    renameDescPrefix: 'Adın dəyişdirilməsi profil qovluğunu və içindəki bütün wrapper skriptlərini yeniləyir',
    renameDescSuffix: '.',
    newNameLabel: 'Yeni ad',
    renaming: 'Ad dəyişdirilir...',
    created: 'Profil yaradıldı',
    renamed: 'Profilin adı dəyişdirildi',
    deleted: 'Profil silindi',
    setupCopied: 'Quraşdırma əmri kopyalandı',
    soulSaved: 'SOUL.md yadda saxlanıldı',
    failedLoad: 'Profilləri yükləmək alınmadı',
    failedDelete: 'Profili silmək alınmadı',
    failedCopy: 'Quraşdırma əmrini kopyalamaq alınmadı',
    failedLoadSoul: 'SOUL.md yükləmək alınmadı',
    failedSaveSoul: 'SOUL.md yadda saxlamaq alınmadı',
    failedCreate: 'Profil yaratmaq alınmadı',
    failedRename: 'Profilin adını dəyişmək alınmadı',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}-ə keç`,
    actionsFor: name => `${name} üçün əməliyyatlar`,
    colorFor: name => `${name} üçün rəng`,
    setColor: color => `${color} rəngini təyin et`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    modelLabel: 'Model',
    soulPlaceholder: mode => `Bu profil üçün sistem təlimatı / persona.
${mode} standartını saxlamaq üçün boş qoy.`,
    invalidName: hint => `Yanlış ad. ${hint}`
  },
  cron: {
    close: 'Cron-u bağla',
    title: 'Planlaşdırılmış işlər',
    search: 'Cron işlərini axtar...',
    loading: 'Cron işləri yüklənir...',
    states: {
      enabled: 'aktiv',
      scheduled: 'planlaşdırılıb',
      running: 'işləyir',
      paused: 'fasilədə',
      disabled: 'deaktiv',
      error: 'xəta',
      completed: 'tamamlanıb'
    },
    deliveryLabels: {
      local: 'Bu masaüstü',
      email: 'E-poçt',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Gündəlik',
      weekdays: 'İş günləri',
      weekly: 'Həftəlik',
      monthly: 'Aylıq',
      hourly: 'Saatlıq',
      'every-15-minutes': 'Hər 15 dəqiqədə',
      custom: 'Fərdi'
    },
    scheduleHints: {
      daily: 'Hər gün saat 9:00-da',
      weekdays: 'Bazar ertəsindən cüməyə qədər saat 9:00-da',
      weekly: 'Hər bazar ertəsi saat 9:00-da',
      monthly: 'Hər ayın ilk günü saat 9:00-da',
      hourly: 'Hər saatın əvvəlində',
      'every-15-minutes': 'Hər 15 dəqiqədə',
      custom: 'Cron sintaksisi və ya təbii dil'
    },
    days: {
      '0': 'Bazar günü',
      '1': 'Bazar ertəsi',
      '2': 'Çərşənbə axşamı',
      '3': 'Çərşənbə',
      '4': 'Cümə axşamı',
      '5': 'Cümə',
      '6': 'Şənbə',
      '7': 'Bazar'
    },
    topOfHour: 'Hər saatın əvvəlində',
    newCron: 'Yeni cron',
    emptyDescNew:
      'Promptu cron ifadəsi ilə işə salmağı planlaşdırın. OpenAmer onu işə salacaq və nəticələri seçdiyiniz təyinat yerinə çatdıracaq.',
    emptyDescSearch: 'Daha geniş axtarış sorğusu cəhd edin.',
    emptyTitleNew: 'Hələ planlaşdırılmış iş yoxdur',
    emptyTitleSearch: 'Uyğunluq yoxdur',
    last: 'Son:',
    next: 'Növbəti:',
    noRuns: 'Hələ icra yoxdur',
    manage: 'İdarə et',
    showRuns: 'İcraları göstər',
    hideRuns: 'İcraları gizlət',
    runHistory: 'İcra tarixçəsi',
    actionsTitle: 'Cron işi əməliyyatları',
    resume: 'Cronu davam etdir',
    pause: 'Cronu fasiləyə al',
    resumeTitle: 'Davam etdir',
    pauseTitle: 'Fasiləyə al',
    triggerNow: 'İndi işə sal',
    edit: 'Cronu redaktə et',
    deleteTitle: 'Cron tapşırığı silinsin?',
    deleteDescPrefix: 'Bu, həmişəlik siləcək:',
    deleteDescSuffix: '. O, dərhal işləməyi dayandıracaq.',
    deleting: 'Silinir...',
    resumed: 'Cron davam etdirildi',
    paused: 'Cron fasiləyə alındı',
    triggered: 'Cron işə salındı',
    deleted: 'Cron silindi',
    created: 'Cron yaradıldı',
    updated: 'Cron yeniləndi',
    failedLoad: 'Cron tapşırıqları yüklənə bilmədi',
    failedUpdate: 'Cron tapşırığı yenilənə bilmədi',
    failedTrigger: 'Cron tapşırığı işə salına bilmədi',
    failedDelete: 'Cron tapşırığı silinə bilmədi',
    failedSave: 'Cron tapşırığını yadda saxlamaq alınmadı',
    editTitle: 'Cron tapşırığını redaktə et',
    createTitle: 'Yeni cron tapşırığı',
    editDesc:
      'Cədvəli, promptu və ya çatdırılma hədəfini yeniləyin. Dəyişikliklər növbəti işə salınmada tətbiq olunur.',
    createDesc:
      'Promptun avtomatik işləməsi üçün cədvəl təyin edin. Cron sintaksisi və ya "hər 15 dəqiqədə" kimi təbii ifadə istifadə edin.',
    nameLabel: 'Ad',
    namePlaceholder: 'Səhər brifinqi',
    promptPlaceholder: 'Oxunmamış Slack müzakirələrimi ümumiləşdir və ilk 5-ni mənə e-poçtla göndər...',
    frequencyLabel: 'Tezlik',
    deliverLabel: 'Çatdırılacaq yer',
    deliverNeedsHomeChannel: 'əvvəlcə əsas kanal təyin edin',
    modelDefault: 'Standart (qlobal model)',
    customScheduleLabel: 'Fərdi cədvəl',
    customPlaceholder: '0 9 * * * və ya iş günləri saat 9-da',
    customHint: 'Cron ifadəsi və ya "hər saat", "iş günləri saat 9-da" kimi ifadələr.',
    optional: 'İstəyə bağlı',
    promptRequired: 'Prompt tələb olunur.',
    promptScheduleRequired: 'Prompt və cədvəl tələb olunur.',
    scheduleRequired: 'Cədvəl tələb olunur.',
    scriptOnlyEditHint: 'Yalnız skript işi (AI promptu yoxdur). İş id:',
    saveChanges: 'Dəyişiklikləri yadda saxla',
    createAction: 'Cron yarat',
    tabs: {
      jobs: 'İşlər',
      blueprints: 'Şablonlar'
    },
    blueprints: {
      tab: 'Şablonlar',
      startFrom: 'Başlanğıc',
      custom: 'Fərdi',
      subtitle: 'Hazır avtomatlaşdırmalar',
      dialogDesc: 'Detalları doldurun və cədvələ salın.',
      scheduleIt: 'Cədvələ sal',
      scheduling: 'Cədvələ salınır...',
      scheduled: 'Şablon cədvələ salındı',
      loading: 'Şablonlar yüklənir...',
      failedLoad: 'Şablonları yükləmək alınmadı',
      emptyTitle: 'Şablon yoxdur',
      emptyDesc: 'Bu backend-də avtomatlaşdırma şablonu yoxdur.'
    },
    promptLabel: 'Sorğu',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `gün ${value}`,
    everyDayAt: time => `Hər gün ${time}-da`,
    weekdaysAt: time => `İş günləri ${time}-da`,
    everyDayOfWeekAt: (day, time) => `Hər ${day} ${time}-da`,
    monthlyOnDayAt: (dayOfMonth, time) => `Hər ay ${dayOfMonth}-də ${time}-da`,
    everyHourAt: minute => `Hər saat :${minute}-da`,
    actionsFor: title => `${title} üçün əməliyyatlar`,
    modelLabel: 'Model',
    runOk: 'Tamam',
    runFailed: 'Uğursuz'
  },
  artifacts: {
    search: 'Artefaktları axtar...',
    refresh: 'Artefaktları yenilə',
    colLocationDefault: 'Məkan',
    colSession: 'Sessiya',
    kindImage: 'şəkil',
    kindFile: 'fayl',
    kindLink: 'keçid',
    chat: 'Çat',
    copyUrl: 'URL-i kopyala',
    copyPath: 'Yolu kopyala',
    refreshing: 'Artefaktlar yenilənir',
    indexing: 'Son sessiya artefaktları indeksləşdirilir',
    tabAll: 'Hamısı',
    tabImages: 'Şəkillər',
    tabFiles: 'Fayllar',
    tabLinks: 'Keçidlər',
    noArtifactsTitle: 'Artefakt tapılmadı',
    noArtifactsDesc: 'Yaradılan şəkillər və fayl çıxışları sessiyalar yaratdıqca burada görünəcək.',
    failedLoad: 'Artefaktlar yüklənə bilmədi',
    openFailed: 'Açmaq alınmadı',
    itemsImage: 'şəkillər',
    itemsLink: 'keçidlər',
    itemsFile: 'fayllar',
    itemsGeneric: 'elementlər',
    zero: '0',
    colTitleLink: 'Keçid başlığı',
    colTitleFile: 'Ad',
    colTitleDefault: 'Başlıq / ad',
    colLocationLink: 'URL',
    colLocationFile: 'Yol',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} səhifə ${page}-ə keç`
  },
  sidebar: {
    nav: {
      'new-session': 'Yeni sessiya',
      skills: 'İmkanlar',
      messaging: 'Mesajlaşma',
      artifacts: 'Artefaktlar'
    },
    searchAria: 'Sessiyaları axtar',
    searchPlaceholder: 'Sessiyaları axtar…',
    clearSearch: 'Axtarışı təmizlə',
    results: 'Nəticələr',
    pinned: 'Bərkidilmiş',
    sessions: 'Sessiyalar',
    cronJobs: 'Cron vəzifələri',
    groupAriaGrouped: 'Sessiyaları tək siyahı kimi göstər',
    groupAriaUngrouped: 'Seansları iş sahəsinə görə qruplaşdır',
    showProjects: 'Layihələri göstər',
    showSessions: 'Seansları göstər',
    groupTitleGrouped: 'Seansları qruplaşdırmadan çıxar',
    groupTitleUngrouped: 'İş sahəsinə görə qruplaşdır',
    allPinned:
      'Buradakı hər şey bərkidilib. Son istifadə olunanlarda göstərmək üçün söhbətin bərkidilməsini ləğv edin.',
    noWorkspace: 'İş sahəsi yoxdur',
    noProject: 'Layihə yoxdur',
    projectEmpty: 'Hələ seans yoxdur',
    noSessions: 'Hələ seans yoxdur',
    projects: {
      sectionLabel: 'Layihələr',
      newButton: 'Yeni layihə',
      createTitle: 'Yeni layihə',
      createDesc: 'İş sahəsinə ad verin və bir və ya bir neçə qovluq əlavə edin.',
      renameTitle: 'Layihənin adını dəyiş',
      addFolderTitle: 'Qovluq əlavə et',
      namePlaceholder: 'məs. Skunkworks',
      foldersLabel: 'Qovluqlar',
      ideaLabel: 'İdeya',
      ideaPlaceholder: 'Bu layihə nə haqqındadır? (IDEA.md-ə saxlanılır)',
      ideaGenerate: 'İdeya yarat',
      ideaGenerating: 'Yaradılır…',
      ideaShuffle: 'Şablonları qarışdır',
      noFolders: 'Hələ qovluq əlavə edilməyib.',
      addFolder: 'Qovluq əlavə et',
      primaryBadge: 'əsas',
      removeFolder: 'Sil',
      create: 'Yarat',
      menu: 'Layihə əməliyyatları',
      menuRename: 'Adını dəyiş',
      menuAppearance: 'Görünüş',
      noColor: 'Rəng yoxdur',
      menuAddFolder: 'Qovluq əlavə et',
      menuSetActive: 'Aktiv et',
      menuDelete: 'Sil',
      reveal: 'Qovluqda göstər',
      copyPath: 'Yolu kopyala',
      removeFromSidebar: 'Yan paneldən gizlət',
      createFailed: 'Layihə yaradıla bilmədi',
      staleBackend:
        'Layihələr yaratmaq üçün OpenAmer backendini yeniləyin — backendiniz bu masaüstü tətbiqdən köhnədir (Parametrlər → Yeniləmələr → Backend).',
      deleteConfirm:
        'Bu, yadda saxlanmış layihəni OpenAmer-dən silir. Fayllar, git repoları və worktree-lər toxunulmaz qalır.',
      startWork: 'Yeni worktree',
      newWorktreeTitle: 'Yeni worktree',
      newWorktreeDesc: 'Bu worktree üçün budağın adını verin.',
      branchPlaceholder: 'məs. my-feature',
      baseBranchPlaceholder: 'Budaqları axtar…',
      baseBranchNone: 'Budaq tapılmadı',
      startWorkFailed: 'Worktree yaradıla bilmədi',
      convertBranch: 'Budağı çevir…',
      convertBranchTitle: 'Budağı çevir',
      convertBranchDesc: 'Checkout edilmiş budaqları açın və ya sərbəst budaq üçün worktree yaradın.',
      convertBranchPlaceholder: 'Budaqları axtar…',
      convertBranchInstead: 'Mövcud budağı çevir',
      branchOpenExisting: 'aç',
      branchSwitchHome: 'ana səhifəyə keç',
      branchCreateWorktree: 'yeni worktree',
      branchesLoading: 'Budaqlar yüklənir…',
      noBranches: 'Budaq tapılmadı',
      removeWorktree: 'Worktree-ni sil',
      removeWorktreeFailed: 'Worktree silinə bilmədi (commit edilməmiş dəyişikliklər?)',
      removeWorktreeConfirm:
        'Onu git-dən çıxar (worktree qovluğunu silir; budaq qalır) və ya yalnız zolağı yan paneldən gizlət və worktree-ni diskdə saxla.',
      removeWorktreeDirty:
        'Bu worktree-də commit edilməmiş dəyişikliklər var. Məcburən sil (bu dəyişiklikləri atır) və ya yalnız zolağı gizlət və onu diskdə saxla.',
      forceRemove: 'Məcburən sil',
      back: 'Bütün layihələr',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} aç`,
      reorder: label => `${label} sırasını dəyiş`,
      toggle: label => `${label} sessiyalarını dəyiş`
    },
    loading: 'Yüklənir…',
    loadMore: 'Daha çox yüklə',
    row: {
      pin: 'Bərkit',
      unpin: 'Bərkitmə',
      copyId: 'ID-ni kopyala',
      export: 'İxrac et',
      branchFrom: 'Budaq',
      rename: 'Adını dəyiş',
      archive: 'Arxivlə',
      newWindow: 'Yeni pəncərə',
      hideTabBar: 'Tab panelini gizlət',
      openInNewTab: 'Yeni tabda aç',
      openInSplit: 'Bölünmüş paneldə aç',
      copyIdFailed: 'Sessiya ID-si kopyalana bilmədi',
      sessionActions: 'Sessiya əməliyyatları',
      sessionRunning: 'Sessiya işləyir',
      needsInput: 'Daxiletməniz lazımdır',
      waitingForAnswer: 'Cavabınız gözlənilir',
      finishedUnread: 'Bitdi — oxunmayıb',
      backgroundRunning: 'Fon tapşırığı işləyir',
      renamed: 'Ad dəyişdirildi',
      renameFailed: 'Ad dəyişdirmə alınmadı',
      renameTitle: 'Sessiyanın adını dəyiş',
      renameDesc: 'Bu söhbətə yadda qalan başlıq verin. Təmizləmək üçün boş buraxın.',
      untitledPlaceholder: 'Adsız sessiya',
      ageNow: 'indi',
      ageDay: 'g',
      ageHour: 's',
      ageMin: 'dəq',
      actionsFor: title => `${title} üçün əməliyyatlar`,
      handoffOrigin: platform => `${platform}-dən ötürüldü`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Çat ${id}`
    },
    dateDivider: {
      today: 'Bugün əvvəl',
      yesterday: 'Dünən',
      thisWeek: 'Bu həftə əvvəl',
      lastWeek: 'Keçən həftə',
      thisMonth: 'Bu ay əvvəl'
    },
    shiftClickHint: 'Söhbəti bərkitmək üçün söhbətə Shift-click edin',
    noMatch: query => `Heç bir sessiya “${query}” ilə uyğun gəlmir.`,
    newSessionIn: label => `${label}-də yeni sessiya`,
    showMoreIn: (count, label) => `${count} daha ${label}-də göstər`,
    loadCount: step => `Daha ${step} yüklə`
  },
  composer: {
    message: 'Mesaj',
    placeholderStarting: 'OpenAmer işə salınır...',
    placeholderReconnecting: 'OpenAmer-ə yenidən qoşulur…',
    placeholderFollowUp: 'Əlavə mesaj göndər',
    startVoice: 'Səsli söhbətə başla',
    queueMessage: 'Mesajı növbəyə sal',
    steer: 'Cari icranı yönləndir',
    stop: 'Dayandır',
    send: 'Göndər',
    speaking: 'Danışır',
    transcribing: 'Transkripsiya edilir',
    thinking: 'Düşünür',
    muted: 'Səssiz',
    listening: 'Dinləyir',
    muteMic: 'Mikrofonu səssiz et',
    unmuteMic: 'Mikrofonun səsini aç',
    stopListening: 'Dinləməni dayandır və göndər',
    stopShort: 'Dayandır',
    endConversation: 'Səsli söhbəti bitir',
    endShort: 'Bitir',
    stopDictation: 'Diktəni dayandır',
    transcribingDictation: 'Diktə yazılır',
    voiceDictation: 'Səsli diktə',
    speakReplies: 'Cavabları səslə oxu',
    stopSpeakingReplies: 'Cavabları səslə oxumağı dayandır',
    lookupLoading: 'Axtarılır…',
    lookupNoMatches: 'Uyğunluq yoxdur.',
    lookupTry: 'Sınayın',
    lookupOr: 'və ya',
    commonCommands: 'Ümumi əmrlər',
    hotkeys: 'Qısayollar',
    helpFooter: 'tam paneli açır · Backspace bağlayır',
    commandDescs: {
      '/help': 'bütün əmr və qısayolların siyahısı',
      '/clear': 'yeni sessiya başlat',
      '/resume': 'əvvəlki sessiyanı davam etdir',
      '/details': 'transkript detallılıq səviyyəsini idarə et',
      '/copy': 'seçimi və ya son köməkçi mesajını kopyala',
      '/quit': 'openamer-dən çıx'
    },
    hotkeyDescs: {
      'composer.mention': 'fayl, qovluq, URL, git istinadları',
      'composer.slash': 'slash əmr palitrası',
      'composer.help': 'bu qısa yardım (bağlamaq üçün Delete)',
      'composer.sendNewline': 'göndər · yeni sətir üçün Shift+Enter',
      'composer.sendQueued': 'növbədəki növbəti müraciəti göndər',
      'keybinds.openPanel': 'bütün klaviatura qısayolları',
      'composer.cancel': 'popoveri bağla · icranı ləğv et',
      'composer.history': 'popover / tarixçə arasında keç'
    },
    attachUrlTitle: 'URL əlavə et',
    attachUrlDesc: 'OpenAmer səhifəni gətirəcək və bu müraciət üçün kontekst kimi əlavə edəcək.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Tam URL-i daxil edin, məs.',
    attach: 'Əlavə et',
    attachmentOnly: 'Yalnız əlavəli müraciət',
    emptyTurn: 'Boş müraciət',
    editingInComposer: 'Yazı sahəsində redaktə edilir',
    editingQueuedInComposer: 'Növbədəki müraciət yazı sahəsində redaktə edilir',
    queueEdit: 'Redaktə et',
    queueSendNext: 'Növbəti',
    queueSend: 'Göndər',
    queueDelete: 'Sil',
    queueResume: 'Davam et',
    queueResumeTip: 'Stop ilə dayandırıldı — növbədəki müraciətləri göndərməyə davam et',
    queueStuckTitle: 'Növbədəki mesaj göndərilmədi',
    queueStuckBody:
      'Növbədə olan növbə göndərilməkdə təkrar uğursuz oldu. Hələ də növbədədir — yenidən göndərməyə çalışın.',
    previewUnavailable: 'Önizləmə mövcud deyil',
    dictating: 'Diktə edilir',
    preparingAudio: 'Audio hazırlanır',
    speakingResponse: 'Cavab səsləndirilir',
    readingAloud: 'Uca səslə oxunur',
    themeSuggestions: 'İş masası mövzu təklifləri',
    noMatchingThemes: 'Uyğun mövzu yoxdur.',
    themeTryPre: 'Cəhd edin',
    themeTryPost: '.',
    attachLabel: 'Əlavə et',
    files: 'Fayllar…',
    folder: 'Qovluq…',
    images: 'Şəkillər…',
    pasteImage: 'Şəkil yapışdır',
    promptSnippets: 'Sorğu fraqmentləri…',
    tipPre: 'İpucu: yazın',
    tipPost: 'fayllara sətir içi istinad üçün.',
    snippetsTitle: 'Prompt fraqmentləri',
    snippetsDesc: 'Kompozitora yerləşdirmək üçün başlanğıc prompt seçin.',
    dropFiles: 'Faylları əlavə etmək üçün buraxın',
    dropSession: 'Bu çatı bağlamaq üçün buraxın',
    snippets: {
      codeReview: {
        label: 'Kod icmalı',
        description: 'Cari dəyişikliyi reqressiyalar, buraxılmış kənar hallar və çatışmayan testlər üçün yoxlayın.',
        text: 'Bunu səhvlər, reqressiyalar və çatışmayan testlər üçün nəzərdən keçirin.'
      },
      implementationPlan: {
        label: 'İcra planı',
        description: 'Koda toxunmadan əvvəl yanaşmanı qeyd edin ki, diff fokuslu qalsın.',
        text: 'Kodu dəyişməzdən əvvəl qısa icra planı hazırlayın.'
      },
      explainThis: {
        label: 'Bunu izah et',
        description: 'Seçilmiş kodun necə işlədiyini izah edin və əsas fayllara keçid verin.',
        text: 'Bunun necə işlədiyini izah edin və əsas faylları göstərin.'
      }
    },
    wakingProfile: profile => `${profile} oyadılır…`,
    newSessionPlaceholders: [
      'Nə qururuq?',
      'OpenAmer-ə tapşırıq ver',
      'Nə düşünürsən?',
      'Nə lazım olduğunu təsvir et',
      'Nəyi həll edək?',
      'İstənilən şeyi soruş',
      'Məqsədlə başla'
    ],
    followUpPlaceholders: [
      'Davam göndər',
      'Daha çox kontekst əlavə et',
      'Sorğunu dəqiqləşdir',
      'Bundan sonra nə?',
      'Belə davam et',
      'Daha irəli apar',
      'Düzəlt və ya davam et'
    ],
    queued: count => `${count} növbədə`,
    queuedPaused: count => `${count} növbədə — dayandırılıb`,
    attachments: count => `${count} əlavə${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} önizləməsi`,
    couldNotPreview: label => `${label} önizlənə bilmədi`,
    removeAttachment: label => `${label} sil`,
    url: 'URL…',
    promptLab: {
      title: 'Prompt laboratoriyası',
      description: 'Axtarın, mövzular üzrə baxın və ya öz promptlarınızı yadda saxlayın.',
      searchPlaceholder: 'Promptları tap',
      saved: 'Yadda saxlanılan promptlar',
      savedEmpty: 'Hələ yadda saxlanılan prompt yoxdur',
      topicsTitle: 'Mövzular',
      showLess: 'Daha az göstər',
      showMore: 'Daha çox göstər',
      filterAll: 'Hamısı',
      filterCore: 'OpenAmer',
      filterOwn: 'Mənimkilər',
      empty: 'Uyğun prompt tapılmadı',
      emptyHint: 'Başqa mövzu seçin və ya axtarışı təmizləyin.',
      newPrompt: 'Yeni prompt',
      newPromptTitle: 'Başlıq',
      newPromptBody: '[yer tutuculu] prompt mətni',
      savePrompt: 'Promptu yadda saxla',
      cancelPrompt: 'Ləğv et',
      bookmark: 'Promptu nişanla',
      unsavePrompt: 'Nişanı sil',
      removePrompt: 'Promptu sil',
      suggestedByCore: 'OpenAmer tərəfindən təklif olunub',
      createdByYou: 'Sizin tərəfinizdən yaradılıb',
      insertHint: 'promptun üzərinə klikləmək onu redaktora əlavə edir',
      topics: {
        analyze: 'Analiz et',
        ask: 'Soruş',
        assist: 'Yardım et',
        followUp: 'İzləmə',
        code: 'Kodlaşdır',
        create: 'Yarat',
        edit: 'Düzəlt',
        learn: 'Öyrən',
        optimize: 'Optimallaşdır',
        personalize: 'Şəxsiləşdir',
        prepare: 'Hazırla',
        troubleshoot: 'Problem həll et'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI dəstəklənən təhlili əl təhlili ilə [purpose] müqayisə edin: güclü tərəflər, qaranlıq nöqtələr, və hansı metodun üstünlük təşkil etdiyini müəyyənləşdirin.',
          title: 'AI ilə əl təhlilini müqayisə edin'
        },
        'compare-options': {
          body: '[Option A] və [Option B] üçün [project] pros və cons-larını eyni meyarlar əsasında siyahıya alın, sonra səbəblə birini tövsiyə edin.',
          title: 'A və B variantlarını müqayisə edin'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] ərzində performansını müqayisə edin və hələ də tətbiq olunan dərsləri çıxarın.',
          title: 'Keçmiş performansı müqayisə edin'
        },
        'summarize-differences': {
          body: '[tool 1] və [tool 2] arasındakı əsas fərqləri [use case] üçün cədvəldə xülasə edin: qabiliyyət, xərc, səy, risk.',
          title: 'Alət fərqlərini xülasə edin'
        },
        'root-cause': {
          body: '[symptom] analiz edin və əsas səbəbi yan təsirdən ayırın. Hər hipotez üçün onu yanlış edən yoxlama adını verin.',
          title: 'Səbəbi simptomdan ayırın'
        },
        'measure-claim': {
          body: 'Mənim idməm [claim]dir. Onu sübut edən və ya çürütən dəqiq ölçümü təyin edin, sonra icra edin və nəticəni bildirin.',
          title: 'İddianı ölçücü ölçüyə çevirin'
        },
        'clarify-scope': {
          body: '[task] tətbiq etməzdən əvvəl, dizaynı ən çox dəyişdirəcək beş sualı mənə soruşun.',
          title: 'Yaratmadan əvvəl aydınlaşdırın'
        },
        'challenge-assumptions': {
          body: 'Bu planın [area] haqqında etdiyi bütün fərziyyələri sadalayın. Hansılar təsdiqlənmiş, hansılar isə fərziyyə olduğunu işarələyin.',
          title: 'Gizli fərziyyələri ortaya çıxarın'
        },
        'whats-missing': {
          body: '[goal] tamamlanmış saymaq üçün burada nə çatışmır? Sübut, test, sənəd və xəta idarəetmə boşluqlarını ayrı-ayrı göstərin.',
          title: 'Hələ nə çatışır'
        },
        'decision-record': {
          body: '[decision] üçün qısa qərar qeydi yazın: kontekst, nəzərdə tutulan seçimlər, seçim, nəticələr və nə onu geri qaytarardı.',
          title: 'Qərar qeydi yazın'
        },
        'second-opinion': {
          body: '[plan or code] üçün skeptik tənqidçi kimi çıxış edin. İlk harada qırılacağını düşünürsünüz və buna qarşı ən ucuz müdafiə nədir?',
          title: 'İkinci rəy alın'
        },
        'plan-my-day': {
          body: 'Bu layihədə açıq işləri təsirə görə sıralayın və bu gün etməli olduğum üç şeyi, hər birinin səbəbi ilə birlikdə seçin.',
          title: 'Günümü planlaşdırın'
        },
        'summarize-thread': {
          body: 'Bu söhbəti xülasə edin: qəbul edilmiş qərarlar, açıq suallar və nə baş verəcək. 150 sözün altında saxlayın.',
          title: 'Bu axını xülasə edin'
        },
        'draft-reply': {
          body: '[message] üçün mənim səsimdə cavab layihələndirin: qısa, faktiki, doldurucu mətn olmadan. Onlardan hələ bir şeyə ehtiyacım olduğunu qeyd edin.',
          title: 'Cavab layihələndirin'
        },
        checklist: {
          body: '[goal] hər bir elementi üçün yoxlama addımı olan sıralı yoxlama siyahısına çevirin, belə də heç biri sübut olmadan tamamlanmış işarələnə bilməsin.',
          title: 'Bunu yoxlama siyahısına çevirin'
        },
        'meeting-notes': {
          body: 'Bu qeydləri sahibi və növbəti addımı olan fəaliyyət maddələrinə çevirin, sonra hələ qərar verilməmiş olanları sadalayın.',
          title: 'Qeydləri fəaliyyətlərə çevirin'
        },
        'resume-work': {
          body: 'Bu layihənin cari vəziyyətini oxuyun və harada dayandığımızı, nəyin təsdiqləndiyini və vahid növbəti addımı dəqiq şəkildə bildirin.',
          title: 'Harada dayandıqdan davam edin'
        },
        'find-open-todos': {
          body: 'Bu layihədə TODO, FIXME və yarımçıq kod yollarını axtarın, sonra təkbaşına buraxıldıqda riskə görə sıralayın.',
          title: 'Açıq ucları tapın'
        },
        'recap-session': {
          body: '[topic] mövzusunda son sessiyanı xülasə edin: diskdə nə dəyişdi, nə yalnız iddia edildi və hələ sübut tələb edir.',
          title: 'Son sessiyanı xülasə edin'
        },
        'catch-up-changes': {
          body: 'Bu repoda [date or commit] tarixindən bəri nəyin dəyişdiyini göstərin və davarış dəyişikliklərini refaktorinq və formatlamadan ayırın.',
          title: 'Dəyişiklikləri tut'
        },
        'restore-context': {
          body: '[task] üçün kontekstimi repo və qeydlərdən yenidən qur: nə etdi, necə test olunur və adətən harada pozulur.',
          title: 'Kontekstimi bərpa et'
        },
        'code-review': {
          body: 'Cari dəyişikliyi reqresiya, itmiş kənar hallar və çatışmayan testlərə görə yoxla. Tapıntıları ciddilik dərəcəsinə görə, fayl və sətirlə birlikdə bildir.',
          title: 'Kod bəhisi'
        },
        'implementation-plan': {
          body: 'Koda toxunmadan əvvəl qısa icra planı yaz: fayllar, dəyişikliklərin ardıcıllığı, risklər və hər addımın necə yoxlanacağı.',
          title: 'İcra planı'
        },
        'explain-this': {
          body: 'Bunun necə işlədiyini izah et və məni əsas fayllara yönləndir: giriş nöqtəsi, məlumat axını və çətin hissə.',
          title: 'Bu kodu izah et'
        },
        'write-tests': {
          body: 'Bu dəyişikliyin üçün çatışan testləri yaz, düzəlişdən əvvəl fail olan bir test daxil. Onları icra et və nəticəni göstər.',
          title: 'Çatışan testləri yaz'
        },
        'find-bug': {
          body: '[symptom] niyə baş verdiyini tap. Hər dəfə bir fərziyyə qur, ölçmə ilə sübut et və ya dəf et, yalnız sonra kodu dəyiş.',
          title: 'Xətanı tap'
        },
        'tighten-diff': {
          body: 'Bu dəyişikliyi problemi həll edən ən kiçik fərə qədər azalt. Nəyi buraxacağını və niyə siyahıya al.',
          title: 'Fərqi kiçik saxla'
        },
        'scaffold-feature': {
          body: '[feature] funksiyasını başdan sona qur: məlumat modeli, giriş nöqtəsi, testlər və sənədlər. Yaratdığın hər faylın adını qeyd et.',
          title: 'Funksiyanı qur'
        },
        'write-readme': {
          body: 'Bu layihə üçün README yaz: nə etdi, necə işə salınır, işlədiyini necə yoxlamaq olar və bilinen məhdudiyyətlər.',
          title: 'README yaz'
        },
        'api-endpoint': {
          body: '[resource] üçün endpoint əlavə et: marşrut, doğrulama, xəta halları və hər hal üçün test. Mövcud şablonlara uyğunlaş.',
          title: 'Endpoint əlavə et'
        },
        'ui-component': {
          body: '[component] mövcud primitivlərlə qur: yüklənmə, boş, xəta və dolu vəziyyətlər, həmçinin klaviatura ilə idarəetmə.',
          title: 'UI komponenti qur'
        },
        'sample-data': {
          body: '[entity] üçün realist nümunə məlumat yarat: UI-nin dəstəmələməliyi 20 sətir.',
          title: 'Nümunə məlumat yarat'
        },
        'rename-across': {
          body: 'Bütün yerlərdə [old name] adlı şeyi [new name] olaraq yenilə, testlər, sənədlər və konfiqurasiya daxil olmaqla. Düzəlişdən əvvəl siyahını göstər.',
          title: 'Bütün kod bazasında yenilə'
        },
        'extract-function': {
          body: ' [block] blokunu adlandırılmış funksiyaya çıxar, testlə. Davranışı eyni saxla və adın niyə doğru olduğunu izah et.',
          title: 'Funksiya çıxar'
        },
        'migrate-api': {
          body: '[call site] çağırışını [new API]yə köçür. Hər bir davranış fərqini siyahıya al və hər birini testlə əhatə et.',
          title: 'Yeni API-yə köçür'
        },
        'update-deps': {
          body: '[dependency] asılılığını ən son uyğun versiyaya yenilə, yoxlamaları çalıştır və nə qırıldı, onu düzəldən fərqi bildir.',
          title: 'Asılılıqları yenilə'
        },
        'format-pass': {
          body: '[path] üzərində formatlayıcı çalıştır, bunu ayrıca commit olaraq et ki, növbəti real dəyişiklik oxuna bilsin. Diffin yalnız formatlama olduğunu sübut et.',
          title: 'Yalnız formatlama keçidi'
        },
        'tour-codebase': {
          body: 'Bu kod bazasına oxuma turu ver: ən çoxunu izah edən beş fayl, düzgün ardıcıllıqla, hər biri üçün bir cümlə.',
          title: 'Kod bazasını gəz'
        },
        'teach-concept': {
          body: '[concept] öyrədir, [related thing] haqqında biliklərimdən başlayaraq, bir işlənmiş nümunə və bir fəsadla.',
          title: 'Konsepti öyrədir'
        },
        'trace-dataflow': {
          body: '[value] dəyərini sistemə daxil olmasından, saxlanılmasına və göstərilməsinə qədər izlə. Hər bir addımı fayl və funksiya ilə adlandır.',
          title: 'Məlumat axınını izlə'
        },
        'quiz-me': {
          body: '[topic] haqqında məni beş sualla sın, hər biri daha çətin olsun, sonra mənim cavab verə bilmədiyim sualları izah et.',
          title: 'Sınav et'
        },
        'reading-list': {
          body: '[topic] haqqında qısa oxuma siyahısı ver: əsas mənbələr əvvəl, hər biri üçün nə cavab verir və nə vermir.',
          title: 'Oxuma siyahısı tərtib et'
        },
        'profile-hotpath': {
          body: '[path or function] profilini çıxar və ən yüksək üç xərci ədədlərlə adlandır. Ölçüm təkrarlanana qədər heç bir şeyi dəyişdir.',
          title: 'İsti yolu profil et'
        },
        'reduce-tokens': {
          body: '[prompt or request] token xərclərini yarıya endir, cavabı dəyişdirən hissələri itirmədən. Əvvəl və sonra göstər.',
          title: 'Token xərclərini azald'
        },
        'cache-plan': {
          body: '[call] üçün keşi dizayn et: açar, keçərsizləşdirmə, köhnəlmə riski və köhnəlmiş oxunuşun baş verməyəcəyini sübut edən test.',
          title: 'Keş əlavə et'
        },
        'query-tuning': {
          body: '[query]-i sürətləndir və planı əvvəl və sonra göstər. Əgər plan dəyişmirsə, bunu de və dayan.',
          title: 'Sorğunu tənzimlə'
        },
        'bundle-size': {
          body: '[bundle]-in [size] qədər böyüməsinə nə səbəb olduğunu izah et və davranışı dəyişmədən onu sil. Ölçü fərqini sübut et.',
          title: 'Paketi kiçilt'
        },
        'set-tone': {
          body: 'Bundan sonra [tone, e.g. blunt and short] stilində cavab ver. Kod və commit-ləri ingilis dilində saxla.',
          title: 'Stili təyin et'
        },
        'set-format': {
          body: 'Əvvəlcə nəticəni ver, sonra ən çoxu üç dəstəkləyici sətir. Giriş yoxdur, sonunda xülasə yoxdur.',
          title: 'Cavab formatını təyin et'
        },
        'define-boundaries': {
          body: 'Bu layihə üçün bu qaydaları yadda saxla: həmişə [do this], heç vaxt [do that]. Onları yenidən soruşmadan tətbiq et.',
          title: 'Etməli və etməməli qaydaları müəyyən et'
        },
        'remember-context': {
          body: 'Bunu davamlı kontekst kimi saxla: [fact]. Gələcək sessiyalarda soruşmadan istifadə et.',
          title: 'Bu konteksti yadda saxla'
        },
        'explain-my-style': {
          body: 'Son mesajlarımı oxu və iş stilimi beş nöqtədə təsvir et, sonra onu uyğunlaşdırmaq üçün nəyi dəyişməli olduğunu de.',
          title: 'Stilimi oxu'
        },
        'release-checklist': {
          body: '[version] üçün buraxma yoxlaması yaz: nə yoxlanılıb, nə göndərilir, nə elan olunur və geri qaytarma tetikleyicisi.',
          title: 'Buraxma yoxlaması'
        },
        'migration-plan': {
          body: '[change] üçün miqrasiya planı yaz: addımların sırası, iki dəfə təhlükəsiz icra olunan hissələr və hər mərhələni necə yoxlamaq olar.',
          title: 'Miqrasiya planı'
        },
        'test-plan': {
          body: '[feature] üçün test planı yaz: əhəmiyyətli olan hallar, hər biri üçün bir test və hansını birinci yazardın.',
          title: 'Test planı'
        },
        'risk-register': {
          body: '[plan] risklərini ehtimal, təsir və hər biri üçün ən ucuz erkən siqnal ilə sadala.',
          title: 'Risk reyestri'
        },
        'rollback-plan': {
          body: '[change] üçün geri qaytarma planı yaz: dəqiq geri addımlar, hansı məlumatın saxlanmalı olduğu və geri qaytarmanın işlədiyini necə sübut etmək olar.',
          title: 'Geri qaytarma planı'
        },
        'debug-repro': {
          body: 'Ən kiçik [bug] replikasiyasını yaradın və onun uğursuzluğunu göstərin. Repro etibarlı olana qədər heç bir düzəliş etməyin.',
          title: 'Replikasiya yaradın'
        },
        'read-stacktrace': {
          body: 'Bu stack trace-i oxuyun, bizim ilk çərçivəni adlandırın və kodun o anda hansı vəziyyətdə olduğunu deyin.',
          title: 'Stack trace-i oxuyun'
        },
        'flaky-test': {
          body: 'Niyə [test] qeyri-sabitdir? Zamanlama, paylaşılan vəziyyət və ya mühitdən mi? Dəlilləri bildirin, sonra səbəbi düzəldin.',
          title: 'Qeyri-sabit testi düzəldin'
        },
        'env-diff': {
          body: 'Hansı mühitdə [thing] işləyir, hansında isə uğursuz olur: versiyalar, yollar, mühit dəyişənləri, icazələr.',
          title: 'Mühitləri müqayisə edin'
        },
        'recover-state': {
          body: 'Bu vəziyyət pozulub: [symptom]. Hələ də nəyin sağlam olduğunu müəyyən edin, onu ehtiyatlayın, sonra bir addımla təsdiqlənə bilən şəkildə təmir edin.',
          title: 'Pozulmuş vəziyyəti bərpa edin'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentlər',
    running: 'İşləyir',
    stop: 'Dayandır',
    dismiss: 'Bağla',
    coding: {
      title: 'İş ağacı',
      noBranch: 'Budaq yoxdur',
      detached: 'ayrılmış',
      clean: 'Təmiz',
      review: 'Nəzərdən keçir',
      close: 'Bağla',
      openChanges: 'Dəyişiklikləri aç',
      openFile: 'Faylı aç',
      stage: 'Səhnələ',
      unstage: 'Səhnədən çıxar',
      stageAll: 'Hamısını səhnələ',
      viewAsTree: 'Ağac görünüşü',
      viewAsList: 'Siyahı görünüşü',
      revert: 'Geri qaytar',
      revertAll: 'Hamısını geri qaytar',
      revertConfirm:
        'Bu fayldakı dəyişiklikləri ləğv edib faylı kommit edilmiş vəziyyətə qaytarmaq? Bu geri qaytarıla bilməz.',
      revertAllConfirm:
        'Bütün dəyişiklikləri ləğv edib faylları kommit edilmiş vəziyyətə qaytarmaq? Bu geri qaytarıla bilməz.',
      staged: 'Səhnələnmiş',
      noChanges: 'Dəyişiklik yoxdur',
      notRepo: 'Git repozitoriyası deyil',
      noDiff: 'Göstəriləcək fərq yoxdur',
      scopeUncommitted: 'Kommit edilməmiş',
      scopeBranch: 'Budaq',
      scopeLastTurn: 'Son tur',
      commit: 'Kommit et',
      commitAndPush: 'Kommit et və Push et',
      generateCommitMessage: 'Kommit mesajı yarat',
      stopGenerating: 'Yaratmanı dayandır',
      createPr: 'PR yarat',
      openPr: 'PR aç',
      ghMissing: 'PR-ları açmaq üçün GitHub CLI (gh) quraşdırın və daxil olun',
      agentShip: 'OpenAmer-dən PR açmağı xahiş et',
      agentShipPrompt:
        'Cari dəyişiklikləri nəzərdən keçir, onları aydın konvensional commit mesajı ilə kommit et, budağı push et və PR aç.',
      newBranch: 'Yeni budaq',
      worktrees: 'İş ağacları',
      changed: count => `${count} dəyişdi`,
      ahead: count => `${count} irəlidə`,
      behind: count => `${count} geridə`,
      commitPlaceholder: 'Mesaj (⌘↵ ilə təsdiqlə)',
      branchOffFrom: base => `${base}-dən yeni branch`,
      switchTo: branch => `${branch}-ə keç`,
      switchFailed: branch => `${branch}-ə keçilə bilmədi`
    },
    background: count => `${count} fonda`,
    subagents: count => `${count} Alt agent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tapşırıqlar ${done}/${total}`,
    exit: code => `çıxış ${code}`
  },
  updates: {
    stages: {
      restart: 'OpenAmer yenidən işə salınır…',
      done: 'Yenilənmə tamamlandı',
      manual: 'Terminaldan yeniləyin',
      guiSkew: 'Masaüstü tətbiqi yeniləyin',
      error: 'Yenilənmə dayandırıldı',
      idle: 'Hazırlanır…',
      prepare: 'Hazırlanır…',
      fetch: 'Endirilir…',
      pull: 'Az qaldı…',
      pydeps: 'Yekunlaşdırılır…',
      update: 'OpenAmer yenilənir…',
      rebuild: 'Masaüstü tətbiq yenidən qurulur…'
    },
    checking: 'Yenilənmələr axtarılır…',
    checkFailedTitle: 'Yenilənmələri yoxlamaq mümkün olmadı',
    tryAgain: 'Yenidən cəhd edin',
    notAvailableTitle: 'Yenilənmə mövcud deyil',
    unsupportedMessage: 'OpenAmer-in bu versiyası tətbiqin içindən özünü yeniləyə bilməz.',
    connectionRetry: 'Bağlantınızı yoxlayın və yenidən cəhd edin.',
    latestBody: 'Siz ən son versiyanı işlədirsiniz.',
    latestBodyBackend: 'Backend ən son versiyanı işlədir.',
    allSetTitle: 'Hər şey hazırdır',
    availableTitle: 'Yeni yenilənmə mövcuddur',
    availableBody: 'OpenAmer-in yeni versiyası quraşdırmaq üçün hazırdır.',
    availableTitleBackend: 'Backend yenilənməsi mövcuddur',
    availableBodyBackend: 'Qoşulmuş OpenAmer backend-inin daha yeni versiyası quraşdırmaq üçün hazırdır.',
    availableBodyNoChangelog: 'Daha yeni versiya hazırdır. Bu quraşdırma növü üçün buraxılış qeydləri mövcud deyil.',
    updateNow: 'İndi yeniləyin',
    maybeLater: 'Bəlkə sonra',
    manualTitle: 'Terminaldan yeniləyin',
    manualBody:
      'OpenAmer-i əmr sətrindən quraşdırdınız, ona görə yeniləmələr də orada işləyir. Bunu terminalınıza yapışdırın:',
    manualPickedUp: 'OpenAmer növbəti dəfə işə saldığınızda yeni versiyanı qəbul edəcək.',
    guiSkewTitle: 'Masaüstü tətbiqi yeniləyin',
    guiSkewBody:
      'Backend yeniləndi, lakin bu masaüstü tətbiq paketi dəyişmədi. Uyğunlaşdırmaq üçün OpenAmer masaüstü tətbiqini (AppImage / .deb / .rpm) yeniləyin və ya yenidən quraşdırın.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    done: 'Hazırdır',
    applyingBody:
      'OpenAmer yeniləyicisi öz pəncərəsində idarəni ələ alır və bitdikdə OpenAmer-i avtomatik yenidən açır. Yenilənmə zamanı OpenAmer-i özünüz yenidən açmayın.',
    applyingBodyBackend:
      'Uzaq backend yeniləməni tətbiq edir və yenidən başlayacaq. Geri qayıtdıqda OpenAmer avtomatik yenidən qoşulur.',
    applyingClose: 'Yeniləmə işləyərkən bu pəncərə bağlanacaq, sonra OpenAmer özü yenidən açılacaq.',
    errorTitle: 'Yeniləmə tamamlanmadı',
    errorBody: 'Narahat olmayın — heç nə itirilmədi. İndi yenidən cəhd edə bilərsiniz.',
    notNow: 'İndi yox',
    applyStatus: {
      preparing: 'Backend yenilənir…',
      pulling: 'Backend yenilənir…',
      restarting: 'Yeniləməni yükləmək üçün backend yenidən başlayır…',
      notAvailable: 'Bu backend üçün yeniləmə mövcud deyil.',
      failed: 'Backend yeniləməsi uğursuz oldu.',
      noReturn: 'Backend yenidən onlayn olmadı. Yeniləmə tamamlanmamış ola bilər — backend hostunu yoxlayın.'
    },
    appErrors: {
      updateLocked:
        'Yeniləmə dayandırıldı: başqa OpenAmer pəncərəsi və ya openamer işləyən terminal bu quraşdırmanı açıq saxlayır. Onu bağlayın və yenidən cəhd edin.',
      updateFailed: 'Yeniləmə tamamlanmadı. Narahat olmayın — heç nə itirilmədi. İndi yenidən cəhd edə bilərsiniz.'
    },
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} əlavə daxildir.`
  },
  install: {
    stageStates: {
      pending: 'Gözləyir',
      running: 'Quraşdırılır',
      succeeded: 'Tamamlandı',
      skipped: 'Keçildi',
      failed: 'Uğursuz'
    },
    oneTimeTitle: 'OpenAmer birdəfəlik quraşdırma tələb edir',
    installCommand: 'Quraşdırma əmri',
    copyCommand: 'Əmri kopyala',
    viewDocs: 'Quraşdırma sənədlərinə bax',
    installTo: 'Buraya quraşdırılacaq',
    retryAfterRun: 'İşə saldım -- yenidən cəhd et',
    setupChoiceTitle: 'OpenAmer Desktop-u qur',
    setupChoiceDesc:
      'Bu tətbiqi artıq işlətdiyiniz OpenAmer gateway-ə qoşun və ya OpenAmer-i bu kompüterdə yerli olaraq quraşdırın.',
    connectExistingTitle: 'Mövcud OpenAmer-ə qoşul',
    connectExistingShort: 'Mövcudu qoş',
    connectExistingDesc:
      'Sessiya tokeni və ya brauzerdə giriş ilə uzaq backend istifadə edin. Lokal quraşdırma başlamayacaq.',
    installLocalTitle: 'OpenAmer-i lokal quraşdır',
    installLocalDesc: 'OpenAmer-i yükləyin, onun Python mühitini yaradın və backend-i bu kompüterdə işə salın.',
    localStartUnavailable:
      'Lokal quraşdırma başlaya bilmədi. OpenAmer Desktop-u yenidən işə salın və yenidən cəhd edin.',
    remoteSetupTitle: 'Mövcud OpenAmer-ə qoşulun',
    remoteSetupDesc:
      'Gateway URL-nizi daxil edin. OpenAmer Desktop token və ya brauzerdə giriş tələb olunduğunu müəyyən edəcək.',
    remoteUrlDesc: 'OpenAmer gateway-inin əsas URL-indən istifadə edin, uzaqdan qoşularkən https:// daxil olmaqla.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway autentifikasiyası müəyyən edilir...',
    probeError: 'Həmin OpenAmer gateway-inə çatmaq mümkün olmadı.',
    identityProvider: 'şəxsiyyət provayderiniz',
    authTitle: 'Autentifikasiya',
    authSignedIn: 'Brauzerdə giriş tamamlandı.',
    connected: 'Qoşuldu',
    signIn: 'Daxil ol',
    enterUrlFirst: 'Əvvəlcə gateway URL daxil edin.',
    signInIncomplete: 'Autentifikasiya tamamlanmadan giriş pəncərəsi bağlandı.',
    tokenTitle: 'Sessiya tokeni',
    tokenDesc: 'Uzaq gateway .env faylındakı sessiya tokenini yapışdırın.',
    pasteSessionToken: 'Sessiya tokenini yapışdırın',
    incompleteSignInTest: 'Bu OAuth ilə qorunan gateway-i yoxlamadan əvvəl daxil olun.',
    incompleteTokenTest: 'Bu şlüzü sınaqdan keçirməzdən əvvəl sessiya tokenu daxil edin.',
    testConnection: 'Bağlantını yoxla',
    applyRemote: 'Tətbiq et və yenidən qoşul',
    backToSetup: 'Geri',
    failedTitle: 'Quraşdırma uğursuz oldu',
    settingUpTitle: 'OpenAmer Agent qurulur',
    finishingTitle: 'Yekunlaşdırılır',
    failedDesc:
      'Quraşdırma addımlarından biri uğursuz oldu. Windows-da bu, başqa OpenAmer CLI və ya masaüstü nüsxəsi işləyərkən baş verə bilər. İşləyən bütün OpenAmer nüsxələrini dayandırın, sonra yenidən cəhd edin. Tam jurnal üçün aşağıdakı detallara və ya masaüstü jurnalına baxın.',
    activeDesc:
      'Bu birdəfəlik quraşdırmadır. OpenAmer quraşdırıcısı asılılıqları endirir və kompüterinizi konfiqurasiya edir. Sonrakı işə salmalarda bu addım atlanacaq.',
    fetchingManifest: 'Quraşdırıcı manifesti alınır...',
    error: 'Xəta',
    hideOutput: 'Quraşdırıcı çıxışını gizlət',
    showOutput: 'Quraşdırıcı çıxışını göstər',
    noOutput: 'Hələ çıxış yoxdur.',
    cancelling: 'Ləğv edilir...',
    cancelInstall: 'Quraşdırmanı ləğv et',
    transcriptSaved: 'Tam jurnal saxlanıldı:',
    copiedOutput: 'Kopyalandı!',
    copyOutput: 'Çıxışı kopyala',
    reloadRetry: 'Yenilə və yenidən cəhd et',
    remoteUrlTitle: 'Qapı URL-i',
    unsupportedDesc: platform =>
      `Avtomatik ilk işə salınma quraşdırması hələ ${platform}-də mövcud deyil. Terminalı aç və aşağıdakı əmri işlət, sonra tətbiqi yenidən başlat. Sonrakı işə salınmalar bu addımı atlayacaq.`,
    authNeedsOauth: provider => `Bu gateway-i sınaqdan keçirməzdən əvvəl ${provider} ilə daxil ol.`,
    signInWith: provider => `${provider} ilə daxil ol`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ilə bağlandı.`,
    progress: (completed, total) => `${completed} / ${total} addım tamamlandı`,
    currentStage: stage => `  -- indi: ${stage}`,
    lines: count => `${count} sətir${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent qurulumuna başlayaq',
    headerDesc: 'Söhbətə başlamaq üçün model provayderi qoşun. Əksər seçimlər bir kliklə edilir.',
    preparingInstall: 'OpenAmer quraşdırmanı tamamlayır. İlk işə salmada bu adətən bir dəqiqədən az çəkir.',
    starting: 'OpenAmer işə salınır…',
    lookingUpProviders: 'Provayderlər axtarılır...',
    collapse: 'Yığ',
    otherProviders: 'Digər provayderlər',
    haveApiKey: 'API açarım var',
    chooseLater: 'Provayderi sonra seçəcəyəm',
    recommended: 'Tövsiyə olunur',
    connected: 'Qoşuldu',
    featuredPitch: 'Bir abunəlik, 300+ qabaqcıl model — OpenAmer-i işə salmağın tövsiyə olunan yolu',
    fireworksPitch: 'Birbaşa model API — Fireworks-da yerləşən qabaqcıl modellər',
    openRouterPitch: 'Bir açar, yüzlərlə model — etibarlı standart',
    apiKeyOptions: {
      fireworks: {
        short: 'birbaşa model API',
        description: 'Fireworks AI tərəfindən yerləşdirilən modellərə birbaşa giriş.'
      },
      openrouter: {
        short: 'bir açar, çoxlu model',
        description: 'Yüzlərlə modeli bir açar arxasında yerləşdirir. Yeni quraşdırmalar üçün yaxşı standart.'
      },
      openai: {
        short: 'GPT səviyyəli modellər',
        description: 'OpenAI modellərinə birbaşa giriş.'
      },
      gemini: {
        short: 'Gemini modelləri',
        description: 'Google Gemini modellərinə birbaşa çıxış.'
      },
      xai: {
        short: 'Grok modelləri',
        description: 'xAI Grok modellərinə birbaşa çıxış.'
      },
      local: {
        short: 'öz serverində',
        description:
          'OpenAmer-i lokal və ya öz serverindəki OpenAI-uyğun endpoint-ə yönəldin (vLLM, llama.cpp, Ollama və s.).'
      }
    },
    backToSignIn: 'Girişə qayıt',
    getKey: 'Açar al',
    replaceCurrent: 'Cari dəyəri dəyiş',
    pasteApiKey: 'API açarını yapışdır',
    localApiKeyPlaceholder: 'API açarı (istəyə bağlı — yalnız endpointiniz tələb edirsə)',
    couldNotSave: 'Etibarnamə yadda saxlanıla bilmədi.',
    connecting: 'Qoşulur',
    update: 'Yenilə',
    flowSubtitles: {
      pkce: 'Giriş üçün brauzerinizi açır, sonra burada davam edir',
      device_code: 'Brauzerinizdə təsdiqləmə səhifəsi açır — OpenAmer avtomatik qoşulur',
      external: 'Terminalınızda bir dəfə giriş edin, sonra söhbətə qayıdın'
    },
    signInFailed: 'Giriş alınmadı. Yenidən cəhd edin.',
    pickDifferentProvider: 'Başqa provayder seç',
    authorizeThere: 'OpenAmer-i orada icazələndirin.',
    copyAuthCode: 'Avtorizasiya kodunu kopyalayın və aşağıya yapışdırın.',
    pasteAuthCode: 'Avtorizasiya kodunu yapışdırın',
    reopenAuthPage: 'Avtorizasiya səhifəsini yenidən açın',
    reopenSignInPage: 'Giriş səhifəsini yenidən açın',
    waitingAuthorize: 'Avtorizasiya gözlənilir...',
    signedIn: 'Daxil oldum',
    reopenVerification: 'Təsdiqləmə səhifəsini yenidən açın',
    copy: 'Kopyala',
    defaultModel: 'Standart model',
    freeTier: 'Pulsuz tarif',
    free: 'Pulsuz',
    change: 'Dəyişdir',
    startChatting: 'Başla',
    startingSignIn: provider => `${provider} üçün giriş başladılır...`,
    verifyingCode: provider => `Kodun ${provider} ilə yoxlanılır...`,
    connectedProvider: provider => `${provider} bağlandı`,
    connectedPicking: provider => `${provider} bağlandı. Standart model seçilir...`,
    signInWith: provider => `${provider} ilə daxil ol`,
    openedBrowser: provider => `${provider} brauzerində açdıq.`,
    autoBrowser: provider =>
      `${provider} brauzerində açdıq. Orada OpenAmer-i avtorizasiya et və avtomatik bağlanacaqsan — kopyalamaq və ya yapışdırmaq lazım deyil.`,
    externalPending: provider =>
      `${provider} öz CLI-ı ilə daxil olur. Bu əmri terminalda işlət, sonra qayıdıb “Daxil oldum” seç:`,
    deviceCodeOpened: provider => `${provider} brauzerində açdıq. Bu kodu orada daxil et:`,
    pro: 'Peşəkar',
    price: (input, output) => `${input} giriş / ${output} çıxış Mtok üçün`,
    docs: provider => `${provider} sənədləri`
  },
  modelPicker: {
    title: 'Modeli dəyişdir',
    current: 'cari:',
    unknown: '(naməlum)',
    search: 'Provayderləri və modelləri filtrlə...',
    noModels: 'Model tapılmadı.',
    addProvider: 'Provayder əlavə et',
    loadFailed: 'Modelləri yükləmək mümkün olmadı',
    noAuthenticatedProviders: 'Autentifikasiya olunmuş provayder yoxdur.',
    proNeedsSubscription: 'Pro modellər üçün ödənişli OpenAmer abunəliyi tələb olunur.',
    free: 'Pulsuz',
    freeTier: 'Pulsuz tarif',
    priceTitle: 'Milyon token üçün giriş / çıxış qiyməti',
    wasPrice: 'idi',
    pro: 'Peşəkar'
  },
  modelVisibility: {
    title: 'Modellər',
    search: 'Modelləri axtar',
    noAuthenticatedProviders: 'Autentifikasiya olunmuş provayder yoxdur.',
    addProvider: 'Provayder əlavə et…'
  },
  shell: {
    windowControls: 'Pəncərə idarəetmələri',
    paneControls: 'Panel idarəetmələri',
    appControls: 'Tətbiq idarəetmələri',
    modelMenu: {
      search: 'Modelləri axtar',
      noModels: 'Model tapılmadı',
      editModels: 'Modelləri redaktə et…',
      refreshModels: 'Modelləri yenilə',
      fast: 'Sürətli'
    },
    modelOptions: {
      noOptions: 'Bu model üçün seçim yoxdur',
      options: 'Seçimlər',
      thinking: 'Düşünmə',
      fast: 'Sürətli',
      effort: 'Səy',
      low: 'Aşağı',
      medium: 'Orta',
      high: 'Yüksək',
      xhigh: 'Çox yüksək',
      max: 'Maks',
      updateFailed: 'Model seçimi yenilənmədi',
      fastFailed: 'Sürətli rejim yenilənmədi',
      minimal: 'Minimal',
      ultra: 'Ultra'
    },
    gatewayMenu: {
      gateway: 'Şlüz',
      connected: 'Qoşulub',
      connecting: 'Qoşulur',
      offline: 'Oflayn',
      inferenceReady: 'İnferens hazırdır',
      inferenceNotReady: 'İnferens hazır deyil',
      checkingInference: 'İnferens yoxlanılır',
      disconnected: 'Bağlantı kəsildi',
      openSystem: 'Sistem panelini aç',
      recentActivity: 'Son fəaliyyət',
      viewAllLogs: 'Bütün jurnallara bax →',
      messagingPlatforms: 'Mesajlaşma platformaları',
      connection: label => `Bağlantı: ${label}`
    },
    statusbar: {
      hideTerminal: 'Terminalı gizlət',
      gateway: 'Şlüz',
      gatewayReady: 'hazır',
      gatewayNeedsSetup: 'qurulum lazımdır',
      gatewayChecking: 'yoxlanılır',
      gatewayConnecting: 'qoşulur',
      gatewayOffline: 'oflayn',
      gatewayRestarting: 'yenidən başladılır…',
      gatewayTitle: 'OpenAmer inference şlüz statusu',
      agents: 'Agentlər',
      closeAgents: 'Agentləri bağla',
      openAgents: 'Agentləri aç',
      openCron: 'Cron işlərini aç',
      webhooks: 'Vebhooklar',
      openWebhooks: 'Vebhookları aç',
      starmap: 'Yaddaş qrafiki',
      openStarmap: 'Yaddaş qrafikini aç',
      turnRunning: 'İşləyir',
      currentTurnElapsed: 'Cari növbənin keçən vaxtı',
      contextUsage: 'Kontekst istifadəsi',
      contextUsagePanel: {
        categories: {
          conversation: 'Söhbət',
          memory: 'Yaddaş',
          rules: 'Qaydalar',
          skills: 'Bacarıqlar',
          subagent_definitions: 'Subagent tərifləri',
          system_prompt: 'Sistem promptu',
          tool_definitions: 'Alət tərifləri',
          mcp: 'MCP'
        },
        empty: 'Hələ kontekst məlumatı yoxdur',
        loading: 'Bölgü yüklənir…',
        title: 'Kontekst İstifadəsi',
        percentFull: percent => `${percent}% dolu`,
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Kontekst istifadəsi bölgüsünü aç',
      session: 'Sessiya',
      runtimeSessionElapsed: 'İşləmə sessiyasının keçən vaxtı',
      modelNone: 'heç biri',
      noModel: 'model yoxdur',
      switchModel: 'Modeli dəyişdir',
      openModelPicker: 'Model seçicisini aç',
      modelPinned: 'Sizin tərəfindən bərkidilib; yeni söhbətlər Parametrlərdəki standart əvəzinə bundan istifadə edir',
      unknown: 'naməlum',
      restart: 'yenidən başlat',
      update: 'yenilə',
      updateInProgress: 'Yeniləmə davam edir',
      closeCommandCenter: 'Komanda Mərkəzini bağla',
      openCommandCenter: 'Komanda Mərkəzini aç',
      showTerminal: 'Terminalı göstər',
      yoloOn:
        'YOLO aktiv — təhlükəli əmrlər avtomatik təsdiqlənir. Söndürmək üçün click edin. Shift+click onu qlobal olaraq dəyişir.',
      yoloOff:
        'YOLO deaktiv — təhlükəli əmrləri avtomatik təsdiqləmək üçün click edin. Shift+click onu qlobal olaraq dəyişir.',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ${branch}-dən geridə`,
      desktopVersion: version => `OpenAmer Masaüstü v${version}`,
      backendVersion: version => `Arxa hissə v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Uzaq: ${host}`,
      connectionCloud: host => `Bulud: ${host}`,
      connectionCloudTooltip: host => `${host}-də OpenAmer Cloud-a bağlandı · idarə etmək üçün kliklə`,
      connectionSshTooltip: host => `SSH ilə ${host}-a bağlandı · idarə etmək üçün kliklə`,
      connectionRemoteTooltip: host => `Uzaq backend ${host}-a bağlandı · idarə etmək üçün kliklə`,
      backendLabel: version => `arxa hissə v${version}`,
      commit: sha => `kommit ${sha}`,
      branch: branch => `budaq ${branch}`,
      subagents: count => `${count} alt agent${count === 1 ? '' : 's'}`,
      failed: count => `${count} uğursuz`,
      running: count => `${count} işləyir`,
      cron: 'Kron',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'Təsdiq rejimi',
      manual: 'Əl ilə',
      manualDescription: 'Təsdiq tələb edən əməliyyatlardan əvvəl soruş',
      smart: 'Ağıllı',
      smartDescription: 'Əməliyyatları avtomatik qiymətləndir və lazım olduqda soruş',
      off: 'Bağlı',
      offDescription: 'Təsdiq sorğusu olmadan işlə',
      ariaLabel: mode => `Təsdiq rejimi: ${mode}`
    }
  },
  rightSidebar: {
    aria: 'Sağ yan panel',
    panelsAria: 'Sağ yan panel panelləri',
    files: 'Fayl sistemi',
    noFolderSelected: 'Qovluq seçilməyib',
    changeCwdTitle: 'İş qovluğunu dəyiş',
    remotePickerTitle: 'Uzaq qovluq seç',
    remotePickerDescription: 'Qoşulmuş backend-də qovluqlara bax.',
    remotePickerSelect: 'Qovluq seç',
    openFolder: 'Qovluğu aç',
    refreshTree: 'Ağacı yenilə',
    collapseAll: 'Bütün qovluqları yığ',
    previewUnavailable: 'Önizləmə mövcud deyil',
    noProjectTitle: 'Layihə yoxdur',
    noProjectBody: 'Fayllarına baxmaq və dəyişiklikləri nəzərdən keçirmək üçün layihə aç.',
    noProjectOpen: 'Açıq layihə yoxdur',
    noDiffs: 'Fərq yoxdur',
    unreadableTitle: 'Oxunmur',
    emptyTitle: 'Boş',
    emptyBody: 'Bu qovluq boşdur.',
    treeErrorTitle: 'Ağac xətası',
    treeErrorBody: 'Fayl ağacı bu qovluğu göstərərkən xəta ilə üzləşdi.',
    tryAgain: 'Yenidən cəhd et',
    loadingTree: 'Fayl ağacı yüklənir',
    loadingFiles: 'Fayllar yüklənir',
    terminalHide: 'Terminalı gizlət',
    terminalsAria: 'Terminallar',
    terminalNew: 'Yeni terminal',
    terminalCloseOthers: 'Digərlərini bağla',
    terminalCloseAll: 'Hamısını bağla',
    addToChat: 'Çata əlavə et',
    terminal: 'Terminal',
    folderTip: cwd => `${cwd} — qovluğu dəyişmək üçün kliklə`,
    couldNotPreview: path => `${path} önizlənə bilmədi`,
    unreadableBody: error => `Bu qovluq oxuna bilmədi (${error}).`
  },
  preview: {
    tab: 'Önizləmə',
    closeOthers: 'Digərlərini bağla',
    closeToRight: 'Sağdakıları bağla',
    closeAll: 'Hamısını bağla',
    closePane: 'Önizləmə panelini bağla',
    loading: 'Önizləmə yüklənir',
    unavailable: 'Önizləmə mövcud deyil',
    opening: 'Açılır...',
    hide: 'Gizlət',
    openPreview: 'Önizləməni aç',
    openInBrowser: 'Brauzerdə aç',
    sourceLineTitle: 'Seçmək üçün klik · uzatmaq üçün shift-klik · kompozitora sürüklə',
    source: 'MƏNBƏ',
    renderedPreview: 'ÖNİZLƏMƏ',
    diff: 'FƏRQ',
    unknownSize: 'naməlum ölçü',
    binaryTitle: 'Bu, ikili fayla bənzəyir',
    largeTitle: 'Bu fayl böyükdür',
    previewAnyway: 'Yenə də önizlə',
    truncated: 'İlk 512 KB göstərilir.',
    noInlineTitle: 'Daxili önizləmə yoxdur',
    edit: 'Redaktə et',
    editing: 'Redaktə olunur',
    unsavedChanges: 'Yadda saxlanmamış dəyişikliklər',
    diskChangedTitle: 'Fayl diskdə dəyişdi',
    diskChangedBody:
      'Bu fayl açdığınızdan bəri dəyişib. Onu öz versiyanızla üzərinə yazasınız, yoxsa redaktələrinizi atıb yenidən yükləyəsiniz?',
    overwrite: 'Üzərinə yaz',
    discardReload: 'At və yenidən yüklə',
    console: {
      deselect: 'Qeydi seçimdən çıxar',
      select: 'Qeydi seç',
      copyFailed: 'Konsol çıxışını kopyalamaq alınmadı',
      copyEntry: 'Bu qeydi kopyala',
      sendEntry: 'Bu qeydi çata göndər',
      resize: 'Önizləmə konsolunun ölçüsünü dəyiş',
      title: 'Önizləmə konsolu',
      sendToChat: 'Çata göndər',
      copySelected: 'Seçilmişi buferə kopyala',
      copyAll: 'Hamısını buferə kopyala',
      copy: 'Kopyala',
      clear: 'Təmizlə',
      empty: 'Hələ konsol mesajı yoxdur.',
      promptHeader: 'Önizləmə konsolu:',
      sentTitle: 'Çata göndərildi',
      messages: count => `${count} konsol mesajı`,
      selected: count => `${count} seçildi`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} redaktora əlavə edildi`
    },
    web: {
      appFailedToBoot: 'Önizləmə tətbiqi işə düşmədi',
      serverNotFound: 'Server tapılmadı',
      failedToLoad: 'Önizləmə yüklənə bilmədi',
      tryAgain: 'Yenidən cəhd edin',
      restarting: 'OpenAmer yenidən işə salınır...',
      askRestart: 'OpenAmerdən serveri yenidən işə salmağı xahiş edin',
      restartingTitle: 'Önizləmə serveri yenidən işə salınır',
      restartingMessage: 'OpenAmer arxa planda işləyir. Gedişat üçün önizləmə konsolunu izləyin.',
      restartFailed: 'Serverin yenidən işə salınması alınmadı',
      hideConsole: 'Önizləmə konsolunu gizlət',
      showConsole: 'Önizləmə konsolunu göstər',
      hideDevTools: 'Önizləmə DevTools-unu gizlət',
      openDevTools: 'Önizləmə DevTools-unu aç',
      unknownError: 'naməlum xəta',
      restartedTitle: 'Önizləmə serveri yenidən işə salındı',
      reloadingNow: 'Önizləmə indi yenidən yüklənir.',
      restartFailedTitle: 'Önizləmənin yenidən işə salınması alınmadı',
      restartFailedMessage: 'OpenAmer serveri yenidən işə sala bilmədi.',
      stillWorking:
        'OpenAmer hələ də işləyir, lakin yenidən işə salma nəticəsi hələ gəlməyib. Server əmri ön planda işləyə bilər.',
      workspaceReloading: 'İş sahəsi dəyişdi, önizləmə yenidən yüklənir',
      moduleMimeDescription:
        'Modul skriptləri yanlış MIME tipi ilə verilir. Bu adətən statik fayl serverinin layihənin inkişaf serveri əvəzinə Vite/React tətbiqini təqdim etməsi deməkdir.',
      unreachableDescription: 'Önizləmə səhifəsinə çatmaq mümkün olmadı.',
      fallbackTitle: 'Önizləmə',
      lookingRestart: taskId => `OpenAmer yenidən başladılacaq önizləmə serveri axtarır (${taskId})`,
      startRestartFailed: message => `Serverin yenidən başladılması başlana bilmədi: ${message}`,
      finishedRestarting: message => `OpenAmer önizləmə serverini yenidən başlatdı${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serverin yenidən başladılması alınmadı: ${message}`,
      fileChanged: url => `Fayl dəyişdi, önizləmə yenilənir: ${url}`,
      filesChanged: (count, url) => `${count} fayl dəyişikliyi, önizləmə yenilənir: ${url}`,
      watchFailed: message => `Önizləmə faylı izlənə bilmədi: ${message}`,
      loadFailedConsole: (code, message) => `Yükləmə alınmadı${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} aç`
    },
    closeTab: label => `${label} bağla`,
    linkHint: 'Önizləmə paneli üçün ⌘/Ctrl klikləyin',
    binaryBody: label => `${label} önizləməsi oxunmaz mətn göstərə bilər.`,
    largeBody: (label, size) => `${label} ${size}-dir. OpenAmer yalnız ilk 512 KB-ı göstərəcək.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} yenə də kontekst kimi əlavə oluna bilər.`,
    saveFailed: message => `Yadda saxlanıla bilmədi: ${message}`
  },
  zones: {
    showHeader: 'Başlığı göstər',
    hideHeader: 'Başlığı gizlət',
    minimize: 'Kiçilt',
    restore: 'Bərpa et',
    closeRunningTitle: 'İşləyən tab bağlansın?',
    closeRunningBody:
      'Bu söhbət hələ işləyir (və ya sizdən giriş gözləyir). Tabı bağlamaq onu gizlədir — sessiya öz gedişatını saxlayır və yan paneldən yenidən açıla bilər.',
    closeRunningConfirm: 'Tabı bağla',
    closeOthers: 'Digərlərini bağla',
    closeToRight: 'Sağdakıları bağla',
    closeAll: 'Hamısını bağla',
    newSessionTab: 'Yeni sessiya tabı',
    dirUp: 'yuxarı',
    dirDown: 'aşağı',
    dirLeft: 'sol',
    dirRight: 'sağ',
    pluginDisabledBody: 'Paneli geri gətirmək üçün onu Parametrlər → Plaginlər bölməsində yenidən aktivləşdirin.',
    editTitle: 'Düzənlər',
    editHint: 'Düzən seçin və ya panelləri zonalar arasında sürükləyin. Zonanı bölmək üçün ona sağ klikləyin.',
    reset: 'Sıfırla',
    templates: 'Şablonlar',
    custom: 'Fərdi',
    newGridLayout: 'Yeni şəbəkə düzümü',
    saveCurrentAs: 'Cari düzümü şablon kimi saxla',
    nameLayoutPlaceholder: 'Bu düzümə ad ver…',
    zoneEditorTitle: 'Zona redaktoru',
    editorHintPre: 'bölmək üçün kliklə ·',
    editorHintPost:
      'xətti çevirir · birləşdirmək üçün zonalar arasında sürüklə · ölçünü dəyişmək üçün ortaq kənarları sürüklə',
    templateColumns: 'Sütunlar',
    templateRows: 'Sətirlər',
    templateGrid: 'Şəbəkə',
    templatePriority: 'Prioritet',
    saveApply: 'Saxla və tətbiq et',
    notExpressible: 'bu düzüm bir-birinə keçir (fırlanan çarx) — hələ iç-içə bölmələr kimi ifadə oluna bilmir',
    split: dir => `${dir} böl`,
    move: dir => `${dir} köçür`,
    pluginDisabled: pluginId => `“${pluginId}” plagini deaktivdir`,
    missingPane: paneId => `panel yoxdur: ${paneId}`,
    deletePreset: name => `${name} sil`,
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `${count} zonanı birləşdir`,
    customZoneName: count => `Fərdi ${count}-zona`,
    layoutNamePlaceholder: fallback => `Düzəliş adı (${fallback})`,
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Sessiya yüklənir',
      showEarlier: 'Əvvəlki mesajları göstər',
      loadingResponse: 'OpenAmer cavab yükləyir',
      thinking: 'Düşünür',
      copy: 'Kopyala',
      refresh: 'Yenilə',
      moreActions: 'Daha çox əməliyyat',
      branchNewChat: 'Yeni söhbətdə budaqla',
      dismissError: 'Xətanı bağla',
      readAloudFailed: 'Ucadan oxuma alınmadı',
      preparingAudio: 'Audio hazırlanır...',
      stopReading: 'Oxutmanı dayandır',
      readAloud: 'Ucadan oxu',
      editMessage: 'Mesajı redaktə et',
      expandMessage: 'Mesajı genişləndir',
      scrollToBottom: 'Aşağı sürüşdür',
      stop: 'Dayandır',
      restorePrevious: 'Əvvəlki yoxlama nöqtəsini bərpa et',
      restoreCheckpoint: 'Yoxlama nöqtəsini bərpa et',
      restoreFromHere: 'Yoxlama nöqtəsini bərpa et — bu promptdan yenidən işə sal',
      restoreTitle: 'Bu yoxlama nöqtəsinə bərpa edilsin?',
      restoreBody: 'Bu promptdan sonrakı hər şey söhbətdən silinir və prompt buradan yenidən işə salınır.',
      restoreConfirm: 'Bərpa et və yenidən işə sal',
      restoreNext: 'Növbəti yoxlama nöqtəsini bərpa et',
      goForward: 'İrəli get',
      sendEdited: 'Redaktə edilmiş mesajı göndər',
      attachingFile: 'Qoşulur...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Bugün, ${time}`,
      yesterday: time => `Dünən, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer şlüzü qoşulmayıb',
      sendFailed: 'Təsdiq cavabı göndərilə bilmədi',
      run: 'İşə sal',
      command: 'Əmr',
      moreOptions: 'Daha çox təsdiq seçimi',
      allowSession: 'Bu sessiyaya icazə ver',
      alwaysAllowMenu: 'Həmişə icazə ver…',
      jumpToApproval: 'Təsdiq tələb olunur',
      reject: 'Rədd et',
      alwaysTitle: 'Bu əmrə həmişə icazə verilsin?',
      alwaysAllow: 'Həmişə icazə ver',
      alwaysDescription: pattern =>
        `Bu, “${pattern}” naxışını daimi icazə siyahına əlavə edir (~/.openamer/config.yaml). OpenAmer bu cür əmrlər üçün bir daha soruşmayacaq — nə bu sessiyada, nə də gələcəkdə.`
    },
    clarify: {
      notReady: 'Dəqiqləşdirmə sorğusu hələ hazır deyil',
      gatewayDisconnected: 'OpenAmer şlüzü qoşulmayıb',
      sendFailed: 'Dəqiqləşdirmə cavabı göndərilə bilmədi',
      loadingQuestion: 'Sual yüklənir…',
      other: 'Digər (cavabınızı yazın)',
      placeholder: 'Cavabınızı yazın…',
      skip: 'Keç',
      skipped: 'Keçildi',
      continueLabel: 'Davam et',
      lateAnswerTip: 'Bu cavabı davam mesajı kimi qaralama',
      lateAnswerHint: 'Bu sorğu artıq gözləmir. Onu davam mesajı kimi qaralamaq üçün variant seçin.',
      lateAnswer: (question, choice) => `Re: “${question}” — cavabım: ${choice}`
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kodu kopyala',
      renderingImage: 'Şəkil göstərilir',
      copyOutput: 'Çıxışı kopyala',
      copyCommand: 'Əmri kopyala',
      copyContent: 'Məzmunu kopyala',
      copyUrl: 'URL-i kopyala',
      copyResults: 'Nəticələri kopyala',
      copyQuery: 'Sorğunu kopyala',
      copyFile: 'Faylı kopyala',
      copyPath: 'Yolu kopyala',
      outputAlt: 'Alət çıxışı',
      rawResponse: 'Xam cavab',
      copyActivity: 'Fəaliyyəti kopyala',
      recoveredOne: '1 uğursuz addımdan sonra bərpa olundu',
      failedOne: '1 addım uğursuz oldu',
      statusRunning: 'İşləyir',
      statusError: 'Xəta',
      statusRecovered: 'Bərpa edildi',
      statusDone: 'Tamamlandı',
      actions: {
        read: 'Oxundu',
        reading: 'Oxunur',
        opened: 'Açıldı',
        opening: 'Açılır',
        failedToOpen: 'Açıla bilmədi',
        searched: 'Axtarıldı',
        searching: 'Axtarılır',
        ran: 'İcra edildi',
        running: 'İcra olunur',
        ranCode: 'Kod icra edildi',
        runningCode: 'Skript icra olunur'
      },
      prefixes: {
        browser: 'Brauzer',
        web: 'Veb'
      },
      titles: {
        browser_click: {
          done: 'Səhifə elementinə klikləndi',
          pending: 'Səhifə elementinə kliklənir',
          pendingAction: 'Kliklənir'
        },
        browser_fill: {
          done: 'Form sahəsi dolduruldu',
          pending: 'Form sahəsi doldurulur',
          pendingAction: 'Doldurulur'
        },
        browser_navigate: {
          done: 'Səhifə açıldı',
          pending: 'Səhifə açılır',
          pendingAction: 'Açılır'
        },
        browser_snapshot: {
          done: 'Səhifə anlıq görüntüsü alındı',
          pending: 'Səhifə anlıq görüntüsü alınır',
          pendingAction: 'Alınır'
        },
        browser_take_screenshot: {
          done: 'Ekran görüntüsü çəkildi',
          pending: 'Ekran görüntüsü çəkilir',
          pendingAction: 'Çəkilir'
        },
        browser_type: {
          done: 'Səhifədə yazıldı',
          pending: 'Səhifədə yazılır',
          pendingAction: 'Yazılır'
        },
        clarify: {
          done: 'Sual verildi',
          pending: 'Sual verilir',
          pendingAction: 'Sorulur'
        },
        cronjob: {
          done: 'Cron işi',
          pending: 'Cron işi planlaşdırılır',
          pendingAction: 'Planlaşdırılır'
        },
        edit_file: {
          done: 'Fayl redaktə edildi',
          pending: 'Fayl redaktə olunur',
          pendingAction: 'Redaktə olunur'
        },
        execute_code: {
          done: 'Kod icra edildi',
          pending: 'Skript yazılır',
          pendingAction: 'Skript yazılır'
        },
        image_generate: {
          done: 'Şəkil yaradıldı',
          pending: 'Şəkil yaradılır',
          pendingAction: 'Yaradılır'
        },
        list_files: {
          done: 'Fayllar siyahılandı',
          pending: 'Fayllar siyahılanır',
          pendingAction: 'Siyahılanır'
        },
        patch: {
          done: 'Fayl yamaqlandı',
          pending: 'Fayl yamaqlanır',
          pendingAction: 'Yamaqlanır'
        },
        read_file: {
          done: 'Fayl oxundu',
          pending: 'Fayl oxunur',
          pendingAction: 'Oxunur'
        },
        search_files: {
          done: 'Fayllar axtarıldı',
          pending: 'Fayllar axtarılır',
          pendingAction: 'Axtarılır'
        },
        session_search_recall: {
          done: 'Sessiya tarixçəsi axtarıldı',
          pending: 'Sessiya tarixçəsi axtarılır',
          pendingAction: 'Axtarılır'
        },
        terminal: {
          done: 'Komanda icra edildi',
          pending: 'Komanda icra edilir',
          pendingAction: 'İcra edilir'
        },
        todo: {
          done: 'Tapşırıqlar yeniləndi',
          pending: 'Tapşırıqlar yenilənir',
          pendingAction: 'Yenilənir'
        },
        vision_analyze: {
          done: 'Şəkil təhlil edildi',
          pending: 'Şəkil təhlil edilir',
          pendingAction: 'Təhlil edilir'
        },
        web_extract: {
          done: 'Veb səhifə oxundu',
          pending: 'Veb səhifə oxunur',
          pendingAction: 'Oxunur'
        },
        web_search: {
          done: 'Vebdə axtarıldı',
          pending: 'Vebdə axtarılır',
          pendingAction: 'Axtarılır'
        },
        write_file: {
          done: 'Fayl redaktə edildi',
          pending: 'Fayl redaktə edilir',
          pendingAction: 'Redaktə'
        }
      },
      recoveredMany: count => `${count} uğursuz addımdan sonra bərpa olundu`,
      failedMany: count => `${count} addım alınmadı`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} icra olunur`,
        runningTool: action => `${action.toLowerCase()} icra olunur`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer şlüzü qoşulmayıb',
    sudoSendFailed: 'Sudo parolu göndərilə bilmədi',
    secretSendFailed: 'Sirr göndərilə bilmədi',
    sudoTitle: 'Administrator parolu',
    sudoDesc:
      'OpenAmer imtiyazlı əmr işə salmaq üçün sudo parolunuzu tələb edir. O, yalnız yerli agentinizə göndərilir.',
    sudoPlaceholder: 'sudo parolu',
    secretTitle: 'Sirr tələb olunur',
    secretDesc: 'OpenAmer davam etmək üçün etimad məlumatı tələb edir.',
    secretPlaceholder: 'sirr dəyəri'
  },
  desktop: {
    audioReadFailed: 'Yazılmış audionu oxumaq mümkün olmadı',
    sessionUnavailable: 'Sessiya əlçatan deyil',
    createSessionFailed: 'Yeni sessiya yaratmaq mümkün olmadı',
    promptFailed: 'Sorğu uğursuz oldu',
    providerCredentialRequired: 'İlk mesajınızı göndərməzdən əvvəl provayder etimad məlumatı əlavə edin.',
    emptySlashCommand: 'boş slash əmri',
    desktopCommands: 'Masaüstü əmrləri',
    yoloArmed: 'YOLO bu söhbət üçün aktivdir',
    yoloOff: 'YOLO söndürülüb',
    yoloToggleFailed: 'YOLO dəyişdirilə bilmədi',
    unknownProfile: 'Naməlum profil',
    setProfileFailed: 'Profil təyin edilə bilmədi',
    sttDisabled: 'Nitqdən mətnə çevirmə parametrlərdə deaktivdir.',
    stopFailed: 'Dayandırıla bilmədi',
    regenerateFailed: 'Yenidən yaradıla bilmədi',
    editFailed: 'Redaktə edilə bilmədi',
    resumeFailed: 'Davam etdirilə bilmədi',
    resumeStrandedTitle: 'Bu sessiya yüklənə bilmədi',
    resumeStrandedBody:
      'Bu sessiyaya qoşulma alınmadı və avtomatik yenidən cəhdlər dayandı. Şlüzün işlədiyini yoxlayın, sonra yenidən cəhd edin.',
    resumeRetry: 'Yenidən cəhd et',
    nothingToBranch: 'Budaqlamaq üçün heç nə yoxdur',
    branchNeedsChat: 'Budaqlamadan əvvəl söhbətə başlayın və ya davam etdirin.',
    sessionBusy: 'Sessiya məşğuldur',
    branchStopCurrent: 'Bu söhbəti budaqlamaqdan əvvəl cari növbəni dayandırın.',
    branchNoText: 'Bu mesajda budaqlamaq üçün mətn yoxdur.',
    branchFailed: 'Budaqlama alınmadı',
    deleteFailed: 'Silinə bilmədi',
    archived: 'Arxivləşdirilib',
    archiveFailed: 'Arxivləşdirilə bilmədi',
    cwdChangeFailed: 'İş qovluğunun dəyişdirilməsi alınmadı',
    cwdStagedTitle: 'İş qovluğu növbəyə alındı',
    cwdStagedMessage: 'cwd dəyişikliklərini bu aktiv sessiyaya tətbiq etmək üçün masaüstü backend-i yenidən başladın.',
    modelSwitchFailed: 'Model dəyişdirilməsi alınmadı',
    sessionExported: 'Sessiya ixrac edildi',
    sessionExportFailed: 'Sessiyanı ixrac etmək mümkün olmadı',
    imageSaved: 'Şəkil yadda saxlanıldı',
    downloadStarted: 'Yükləmə başladı',
    restartToUseSaveImage: 'Şəkli Saxla funksiyasını istifadə etmək üçün OpenAmer Desktop-u yenidən başladın.',
    restartToSaveImages: 'Şəkilləri yadda saxlamaq üçün OpenAmer Desktop-u yenidən başladın',
    imageDownloadFailed: 'Şəkil yükləməsi alınmadı',
    openImage: 'Şəkli aç',
    downloadImage: 'Şəkli yüklə',
    savingImage: 'Şəkil yadda saxlanılır',
    imagePreviewFailed: 'Şəkil önizləməsi alınmadı',
    imageAttach: 'Şəkil əlavə et',
    imageWriteFailed: 'Şəkli diskə yazmaq alınmadı.',
    imageAttachFailed: 'Şəkil əlavə edilməsi alınmadı',
    attachImages: 'Şəkilləri əlavə et',
    clipboard: 'Mübadilə buferi',
    noClipboardImage: 'Buferdə şəkil tapılmadı',
    clipboardPasteFailed: 'Buferdən yapışdırma alınmadı',
    dropFiles: 'Faylları buraxın',
    handoff: {
      pickPlatform: 'Hədəf seçin',
      timedOut: 'Şlüz gözlənilərkən vaxt bitdi. `openamer gateway` işləyir?',
      success: platform => `${platform}-ə ötürüldü. İstənilən vaxt burada davam edə bilərsən.`,
      systemNote: platform => `↻ ${platform}-ə ötürüldü — istənilən vaxt burada davam edə bilərsən.`,
      failed: error => `Ötürmə alınmadı: ${error}`
    },
    skillCommandsAvailable: count => `${count} bacarıq əmri mövcuddur.`,
    warningLine: message => `xəbərdarlıq: ${message}`,
    yoloSystem: active => `Bu sessiya üçün YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Başqa profildə söhbət başlatmaq üçün /profile <name> və ya “Yeni sessiya” seçicisini istifadə et.`,
    noProfileNamed: (target, available) => `“${target}” adlı profil yoxdur. Mövcud: ${available}`,
    newChatsProfile: name => `Yeni çatlar ${name} profilini istifadə edəcək.`,
    branchTitle: n => `Qaralama: Branch #${n}`
  },
  errors: {
    genericFailure: 'Nəsə səhv getdi',
    boundaryTitle: 'İnterfeysdə nasazlıq yarandı',
    boundaryDesc: 'Görünüş gözlənilməz xəta ilə qarşılaşdı. Söhbətləriniz və ayarlarınız təhlükəsizdir.',
    reloadWindow: 'Pəncərəni yenilə',
    openLogs: 'Jurnalları aç'
  },
  ui: {
    search: {
      clear: 'Axtarışı təmizlə'
    },
    pagination: {
      label: 'səhifələmə',
      previous: 'Əvvəlki',
      previousAria: 'Əvvəlki səhifəyə keç',
      next: 'Növbəti',
      nextAria: 'Növbəti səhifəyə keç'
    },
    sidebar: {
      title: 'Yan panel',
      description: 'Mobil yan paneli göstərir.',
      toggle: 'Yan paneli aç/bağla'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Proqram təminatı ilə render aktivdir — uzaq ekran aşkarlandı (${reason}). Titrəmənin qarşısını almaq üçün GPU sürətləndirməsi söndürülüb.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent hazırdır.',
          'Bu gün nə qururuq?',
          'Hər hansı bir yerdən başlayın.',
          'İş sahəniz, cəmi bir sorğu uzaqlıqda.',
          'Siz hazır olduğunuzda mən də hazıram.'
        ],
        bodies: [
          'Sual verin, xətanı yapışdırın və ya məni repoya yönləndirin. Kodu oxuya, alətləri işlədə və sizə çatdırmaqda kömək edə bilərəm.',
          'Tapşırığı öz sözlərinizlə təsvir edin. Mən düzgün alətləri seçəcəyəm, planımı izah edəcəyəm və riskli addımlardan əvvəl sizdən təsdiq alacağam.',
          'Fayl yolunu, traceback-i və ya təxmini ideyanı qeyd edin. Mən araşdıracağam, növbəti addımları təklif edəcəyəm və hər şeyi geri qaytarıla bilən saxlayacağam.',
          'Repoda axtarış edin, faylları redaktə edin, testləri işlədin, PR-lar açın. Məqsədi mənə bildirin, mexaniki hissələri mən həll edəcəyəm.',
          'Tapşırıq, sual və ya kod parçası yazın. Sessiyanı xatırlayıram, mənbələrimi qeyd edirəm və əmin olmadıqda dayanıb soruşuram.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nəyi hack edirik?',
          '*gərinir* kod yazmağa hazıram, nya',
          'mrrp! yeni sessiya açıldı',
          'quyruq yuxarı, pəncələr gizli',
          'nyaaa~ openamer hesabat verir'
        ],
        bodies: [
          'fayl yapışdırın, xətanı qurdalayın və ya mənə repo atın. uğursuz testlərin üstünə atılacağam və təmiz diff-lər qoyacağam, nyan~',
          'tapşırığı təsvir edin. mən yamayacağam, test edəcəyəm və PR-ınızın üzərində mırıldayacağam. ehtiyatlı olun - istifadə olunmayan importları dişləyirəm!',
          'mənə bir məqsəd verin və mən onu kod bazasında ovlayım. oxumaq, redaktə etmək, işlətmək - hamısı titrəyən quyruqla.',
          'xətanı və ya planı yapışdırın. mən ov kimi debug edirəm: səssizcə, hərtərəfli və ara-sıra qəfil sürətlə.',
          'bir sözünüz kifayətdir və mən fayllarınızı oxuyacağam, testlərinizi işlədəcəyəm və səliqəli bir commit ilə branch-inizə yuva quracağam.'
        ]
      },
      concise: {
        headlines: ['Hazırdır.', 'Giriş gözlənilir', 'Başla.', 'Gözləyirəm', 'Növbə sizdədir'],
        bodies: [
          'Tapşırığı təsvir edin. Mən edəcəyəm.',
          'Kodu, xətaları və ya məqsədi yapışdırın. Qısa cavablar, sürətli redaktələr.',
          'Soruşun. Faylları oxuyacağam, testləri işlədəcəyəm, yamaları çatdıracağam. Artıq söz yoxdur.',
          'Bir sətir kifayətdir. Yalnız vacib olduqda genişləndirəcəyəm.',
          'Əmr, sual və ya fayl yolu. Qalanını mən həll edirəm.'
        ]
      },
      creative: {
        headlines: [
          'Boş repo, gözləyən kursor',
          'Təmiz kətan, isti kompilyator',
          'Gəlin nəsə yaradaq',
          'Yeni fayl, yeni imkanlar',
          'İlham yamandı'
        ],
        bodies: [
          'Nə quraq? İdeyanı, yarımçıq funksiyanı və ya xəyalınızı yapışdırın. Onu forma halına salacağam.',
          'Mənə bir qığılcım verin - funksiya, refaktor, çılğın prototip - və mən onu işlədə biləcəyiniz koda çevirəcəyəm.',
          'Hələ mövcud olmayan şeyi təsvir edin. Mən testləri, faylları və API-ları işlək bir qaralamaya çevirəcəyəm.',
          'Spesifikasiya yox, niyyət gətirin. Sürətlə prototip hazırlaya, sonra təkmilləşdirə və kənarlarda dünyanı yenidən yaza bilərik.',
          'Nəyin ardınca qaçdığınızı mənə bildirin. Nümunələri yenidən quracağam, parçaları uyğunlaşdıracağam və geridə səliqəli bir commit qoyacağam.'
        ]
      },
      helpful: {
        headlines: [
          'Siz hazır olduğunuzda mən də hazıram',
          'Bu gün sizə necə kömək edə bilərəm?',
          'Gəlin başlayaq',
          'Nəyə ehtiyacınız olduğunu bildirin',
          'Salam, mən OpenAmer'
        ],
        bodies: [
          'Məndən repo açmağı, testləri işə salmağı, xətanı düzəltməyi və ya PR hazırlamağı xahiş edin. Addımları sizinlə birlikdə keçəcəyəm.',
          'Məni fayla yönləndirin, xətanı yapışdırın və ya nə hazırladığınızı təsvir edin. Qalanını mən həll edəcəyəm.',
          'Yoxlayın: diff-imi nəzərdən keçir, test dəstini işə sal və ya bu funksiyanı izah et. Kodunuz haqqında hər şeyi soruşun.',
          'Faylları redaktə edə, əmrləri icra edə, vebdə axtarış edə və çətin xətaları həll etməkdə sizə kömək edə bilərəm. Sadəcə tapşırığı təsvir edin.',
          'Başlamaq üçün repo yolunu və ya sualınızı paylaşın. Cavabları aydın saxlayıram və toxunduğum fayllara link verirəm.'
        ]
      },
      hype: {
        headlines: [
          'GETDİK! GÖNDƏRMƏYƏ HAZIRAM!',
          'OPENAMER ONLAYN. BAŞLAYAQ.',
          'Yeni sessiya, sonsuz qələbələr',
          'TAMAMİLƏ HAZIRAM',
          'Hazıram. Çox hazıram. Həddindən artıq hazıram.'
        ],
        bodies: [
          'Həmin xətanı, reponu, o dəli funksiya ideyasını yapışdırın - MƏN TAMAİLƏKİ FOCUSDAYAM. Təmiz diff-lər. Yaşıl testlər. İNDİCƏ.',
          'Tapşırığınızı qoyun və mənim necə işlədiyimi izləyin. Fayllar oxundu, testlər işlədi, PR-lar açıldı - bu gün uduzmayacağıq, dostum.',
          'Ən çətin xətanızı gətirin. Həyatımdan asılıymış kimi oxuyacağam, yamayacağam, test edəcəyəm və commit edəcəyəm. GETDİK.',
          'Tapşırığı təsvir edin. Faylları sürətlə keçəcəyəm, uğursuz testləri məğlub edəcəyəm və möhtəşəm bir commit buraxacağam. Get, get, get.',
          'Kiçik hərf səhvi və ya böyük refaktor - fərqi yoxdur. Bu gün təmiz kod göndərirəm. Tapşırığı adlandırın və İŞƏ başlayaq.'
        ]
      },
      kawaii: {
        headlines: [
          'salamm! kömək etməyə hazıram! (^_^)',
          'openamer-chan buradadır! <3',
          'gəl birlikdə kod yazaq!! :3',
          'arzunu gözləyirəm~',
          'hazıram və xoşbəxtəm! (>.<)'
        ],
        bodies: [
          'bir xəta və ya fayl yolu yapışdır, mən onu çox incəliklə düzəldərəm. testlər, diff-lər, PR-lar - hamısı xüsusi qayğı ilə! *parıltı*',
          'nə hazırladığını mənə de! refaktorları, kiçik köməkçiləri və böyük qorxulu repoları eyni dərəcədə sevirəm (>w<)',
          'bir xəta, bir məqsəd və ya bütün qovluğu bura qoy. mən onu çoxlu sevgi və təmiz commit mesajı ilə səliqəyə salacağam!',
          'hər dəfə bir tapşırıq, səliqəli şəkildə! testləri işə sala, faylları yamaya və reponu yenidən rahat hiss etdirə bilərəm <3',
          'salam de və ya stack trace yapışdır! heç bir tapşırıq çox kiçik, heç bir repo çox qarışıq deyil. birlikdə həll edəcəyik!'
        ]
      },
      noir: {
        headlines: [
          'Başqa bir repo, başqa bir yağışlı gecə',
          'Kursor yanıb-sönür. Mən də.',
          'OpenAmer. Kod müfəttişi.',
          'Sakit gecə, açıq prompt',
          'Heç bir iş kiçik deyil'
        ],
        bodies: [
          'Nəyin xarab olduğunu mənə deyin. Faylları oxuyacağam, izləri axtaracağam və səhərə qədər masanın üzərinə bir diff qoyacağam.',
          'Sizin xətanız var. Mənim isə səbrim və terminalım. İşin adını çəkin, danışana qədər üzərində işləyəcəyəm.',
          'Stack trace-i, şübhəli faylı, alibini yapışdırın. Sətirlərin arasını oxuyur və həqiqətlə qayıdıram.',
          'Hər bir xəta iz qoyur. Mənə reponu və bir ipucu verin - onu izləyəcəyəm, yamayacağam və faylı bağlayacağam.',
          'Hərf səhvi, segfault, tamamilə xarab bir arxitektura - açarları mənə verin. Təmiz testlərlə qayıdacağam.'
        ]
      },
      philosopher: {
        headlines: [
          'Kod yazmaq soruşmaqdır. Soruşun.',
          'Yanıb-sönən kursor, açıq zəka',
          'Tək bir sualla başlayın',
          'Koda baxın, sonra danışın',
          'Təhlil edilməmiş repo işlətməyə dəyməz'
        ],
        bodies: [
          'Qarşınızda hansı problem durur? Onu təsvir edin və biz onun formasını, səbəbini və həllini araşdıraq.',
          'Hər bir xəta gizlənmiş bir sualdır. Sizinkini paylaşın; mən oxuyacağam, mülahizə yürüdəcəyəm və bir cavab - və bir yamaq ilə qayıdacağam.',
          'Nə qurmaq və ya nəyi anlamaq istəyirsiniz? Mən fundamental prinsiplərdən yola çıxaraq mülahizə yürüdəcəyəm, redaktə edəcəyəm və testlərlə yoxlayacağam.',
          'İstədiyiniz nəticəni təsvir edin. Fayllar, testlər və sənədlər vasitəsilə onu axtaracağam və yolda tapdıqlarımı bildirəcəyəm.',
          'Bir yol, bir tapmaca və ya bir prinsip paylaşın. Mən məntiqi izləyəcəyəm, dəyişiklik təklif edəcəyəm və hər bir redaktəni əsaslandıracağam.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repoda üzməyə hazıram',
          'Sükan arxasında OpenAmer, arrr',
          'Tapşırıq nədir, kapitan?',
          'Lövbərlər qalxdı, klaviatura hazırdır',
          'Yo ho! Əmrləri gözləyirəm'
        ],
        bodies: [
          'Ovunuzu adlandırın - bir xəta, bir funksiya, lənətlənmiş bir test - və mən onu ovlayacağam, yoldaş. Qənimət kimi diff-lər.',
          'Məni xəritələrə (koda) yönləndirin, mən gövdəni yamayacağam, topları (testləri) atacağam və təmiz bir PR qaldıracağam.',
          'Bir xəta və ya plan yapışdır, ey dənizçi. Mən stack trace-də naviqasiya edəcəyəm və xəzinəni gətirəcəyəm: yaşıl testlər.',
          'X-in harada olduğunu mənə deyin. Mən düzgün bir heyətin intizamı ilə oxuyur, redaktə edir və commit edirəm, arrr.',
          'Mənə bir xəta, repo yolu və ya dəli bir ideya atın. Sənədləri yağmalayacağam və işlək kodla qayıdacağam.'
        ]
      },
      shakespeare: {
        headlines: [
          'Xahiş edirəm, hansı tapşırığı gətirmisiniz?',
          'Dinlə! OpenAmer hazırdır',
          'Depozitoriyindən nə xəbər var?',
          'Səhnə hazırdır, kursor yanıb-sönür',
          'Söylə, mən də hərəkətə keçim'
        ],
        bodies: [
          'Xətanı, faylını, yorğun testini söylə; mən onu alim əli və dürüst dəyişiklik fərqi ilə düzəldim.',
          'Səni narahat edən kodu adlandır. Oxuyub yenidən baxacaq, ən gözəl və təmiz yamağı hazırlayacağam.',
          'Stek izini və ya xəyalını təqdim et. Faylları gəzəcəyəm, testləri işlədəcəyəm və ən sadə dillə hesabat verəcəyəm.',
          'Məqsədini təsvir et, cənab və ya xanım. Budaqların kəsiləcək, xətaların səltənətdən qovulacaq.',
          'Bir sətir niyyət kifayətdir. Oxuyuram, redaktə edirəm, kommit edirəm - və tarixçəni ləkəsiz qoyuram.'
        ]
      },
      surfer: {
        headlines: [
          'Salam qardaş, tapşırıq nədir?',
          'Dalğalar təmiz görünür, kod yazmağa hazıram',
          'Promptda rahat dayanmışam',
          'Kömək etməyə şadam, qardaş',
          'Gelgit qalxıb, kursor yanıb-sönür'
        ],
        bodies: [
          'Fayl, xəta və ya qəliz stack trace at — öhdəsindən gələcəm. Təmiz diff-lər, yaşıl testlər, heç bir uğursuzluq.',
          'Repo yolunu və ya səni narahat edən xətanı yapışdır. İçəri üzərik, düzəldərik, geri üzərik. Asan.',
          'Nə istədiyini de: feature, refactor, hotfix. Testləri işlədəcəm, patch-i göndərəcəm və hər şeyi rahat saxlayacam, qardaş.',
          'Böyük xəta? Kiçik yazı səhvi? Tam yenidən yazma? Sadəcə göstər. Kodu mən idarə edirəm; sən super commit-lərlə rahatla.',
          'Tapşırığı de və başlayırıq. Oxuyuram, redaktə edirəm, test edirəm və sübh patrulundan da hamar commit qoyuram.'
        ]
      },
      teacher: {
        headlines: [
          'Dərs başladı',
          'Bu gün nə öyrənək?',
          'Sizi addım-addım yönləndirməyə hazıram',
          'Sualınızı verin',
          'Əsaslardan başlayaq'
        ],
        bodies: [
          'İstənilən fayl, konsepsiya və ya xəta haqqında soruşun. Yalnız həlli deyil, səbəbini izah edəcək və nümunə göstərəcəyəm.',
          'Yoxlamaq üçün kod, sazlamaq üçün baq və ya izah üçün konsepsiya yapışdırın. Sizi addım-addım yönləndirəcəyəm.',
          'Problemi bölüşün. Onu hissələrə böləcək, hər birini izah edəcək və növbətini tək həll edə biləcəyiniz şəkildə buraxacağam.',
          'Kodu birlikdə oxuyacaq, kök səbəbi tapacaq və növbəti dəfə təkrar istifadə edə biləcəyiniz zehni model quracağıq.',
          'Mövzunu adlandırın və ya fraqmenti yapışdırın. İzahatlar, nəsrlə diaqramlar və məşq sualları gözləyin.'
        ]
      },
      technical: {
        headlines: [
          'Shell qoşuldu. Giriş gözlənilir.',
          'Agent dövrü gözləmədədir',
          'Göndərməyə hazır',
          'Stdin açıqdır',
          'Alətlər başladıldı'
        ],
        bodies: [
          'Repo yolu, uğursuz test və ya yığma izini təqdim edin. Alətlər: fs, git, exec, search, patch, http.',
          'Alət çağırışlarını işə salmaq üçün bir təlimat göndərin. Çox faylı redaktə etməyi, testləri işə salmağı, git əməliyyatlarını və veb yükləmələri dəstəkləyir.',
          'Tapşırığı daxil edin. Planlaşdıracağam, alətləri çağıracağam, çıxışı yoxlayacağam. Girişlər daxili axınla göstərilir; fərqlər tətbiq etmədən əvvəl qaytarılır.',
          'Təbii dil və ya strukturlaşdırılmış əmrləri qəbul edir. Tipik axın: oxu -> planlaşdır -> düzəliş -> test -> hesabat.',
          'fayl sistemi, terminal, git, brauzer, axtarış. Dəyişikliyi təsvir edin; fərqlər və test çıxışını qaytarıram.'
        ]
      },
      uwu: {
        headlines: [
          'uwu kömək etməyə hazıram!',
          'openamer-san gözləyir',
          '*kiçik klaviatura səsləri*',
          'gəlin birgə şeyləri düzəldək!',
          'sizin əmrinizi gözləyirəm!'
        ],
        bodies: [
          'xətalı faylı və ya məqsədi yapışdırın~ mən oxuyacağam, düzəliş edəcəyəm və test edəcəyəm, fərqlərdə kiçik ayaq izləri ilə owo',
          'tapşırığı mənə söyləyin, nə qədər sadə olsa da~ təmiz commitlər və gözəl refaktorlar zəmanət verirəm, nyuu~',
          'xətanın mesajını buraya qoyun! mən uyğun hissəni tapacağam, düzəldəcəyəm və arxamda xoş test dəstini toxuyacağam owo',
          'repo yolu və ya bug verin və mən ona baxaram uwu. pis kodu gözdən keçirin, sizin üçün yaxşı olacağam~',
          'testlər işlədə bilərəm, faylları redaktə edə bilərəm və pwease-wook PR-lərini açaram. sadəcə əmrini söyləyin, dost uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Bugün nəyi köçürürük?',
        'Nə düşünürsünüz?',
        'OpenAmer nəyi nəzərdən keçirməlidir?',
        'Haradan başlamaq lazımdır?',
        'Hansı məqam diqqət tələb edir?'
      ],
      bodies: [
        'Bir bug, filial, plan və ya ümumi ideya göndərin. Repo incələyəcəyəm və növbəti konkret addımı hazırlayacağam.',
        'Kod, sual və ya çətin hissəni gətirin. Dəyişiklik etməzdən əvvəl vəziyyəti oxuyacağam.',
        'Tapşırığı, uğursuz yolu və ya yarımçıq planı göndərin. Onu hərəkətə çevirməyə kömək edəcəyəm.',
        'Məsələ, məqsəd və ya faylı gətirin. İlk öncə incələyəcəyəm və növbəti addımı konkret saxlayacağam.',
        'Sahip olduğunuz konteksti göndərin. Onu plan və ya düzəlişə çevirməyə kömək edəcəyəm.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} rejimi açıqdır. Nə üzərində işləyək?',
        '${label} OpenAmer nə görməlidir?',
        '${label} rejimi hazırdır.',
        'Hansı məsələni ${label} OpenAmer həll etməlidir?',
        'Haradan başlamaq lazımdır?'
      ],
      bodies: [
        'Tapşırığı, faylı və ya ümumi ideya göndərin. Konfiqurasiya etdiyiniz səsi istifadə edəcəyəm və işi bu repo daxilində saxlayacağam.',
        'Konteksti və ya çətin hissəni gətirin. Konfiqurasiya etdiyiniz şəxsiyyətə uyğunlaşacağam.',
        'Məsələ, fayl və ya ideya göndərin. Konfiqurasiya etdiyiniz şəxsiyyətə uyğun davranacağam.',
        'Tapşırığı buraya atın. İşin repo daxilində olmasını təmin edəcəyəm.',
        'Konteksti verin və mən ${label} rejimində cavab verəcəyəm.'
      ]
    }
  },
  menu: {
    file: 'Fayl',
    view: 'Görünüş',
    agent: 'Agent',
    help: 'Kömək',
    newSession: 'Yeni sessiya',
    settings: 'Parametrlər',
    sidebar: 'Yan panel',
    fileBrowser: 'Fayl brauzeri',
    layoutEditor: 'Düzən redaktoru',
    skills: 'Bacarıqlar',
    cron: 'Planlaşdırılmış işlər',
    profiles: 'Profillər',
    agents: 'Agentlər',
    artifacts: 'Artefaktlar',
    keybinds: 'Klaviatura qısayolları',
    about: 'OpenAmer haqqında',
    search: 'Axtar',
    language: 'Dil',
    theme: 'Mövzu',
    themeLight: 'İşıqlı',
    themeDark: 'Qaranlıq',
    themeSystem: 'Sistem'
  }
})
