import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// jv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const jv = defineLocale({
  common: {
    apply: 'Terapake',
    back: 'Balik',
    save: 'Simpen',
    saving: 'Simpen…',
    cancel: 'Batal',
    change: 'Ganti',
    choose: 'Pilih',
    clear: 'Kosongake',
    close: 'Tutup',
    collapse: 'Ciut',
    confirm: 'Konfirmasi',
    connect: 'Sambung',
    connecting: 'Sambung…',
    continue: 'Terus',
    copied: 'Disalin',
    copy: 'Salin',
    copyFailed: 'Salin gagal',
    delete: 'Hapus',
    docs: 'Dok',
    done: 'Rampung',
    error: 'Kasalahan',
    expand: 'Jembarake',
    failed: 'Gagal',
    formatJson: 'Rapiake JSON',
    free: 'Gratis',
    loading: 'Ngemot…',
    notSet: 'Durung disetel',
    refresh: 'Anyari',
    remove: 'Copot',
    replace: 'Ganti',
    retry: 'Coba maneh',
    run: 'Lakokake',
    send: 'Kirim',
    set: 'Setel',
    skip: 'Liwati',
    update: 'Nganyari',
    tryHint: term => `Coba “${term}”`,
    on: 'Urip',
    off: 'Mati'
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Masuk ora lengkap',
      signInIncompleteMessage: 'Jendhela login ditutup sadurunge autentikasi rampung.',
      signInFailed: 'Masuk gagal',
      signInToRemoteGateway: 'Masuk menyang gateway adoh',
      identityProvider: 'penyedia identitas sampeyan',
      title: 'OpenAmer ora bisa miwiti',
      description:
        'Gateway latar ora urip. Coba salah siji langkah pemulihan ing ngisor iki. Ora ana sing mbusak obrolan utawa setelanmu.',
      remoteTitle: 'Kudu mlebu menyang gateway adoh',
      remoteDescription:
        'Sesi gateway adohmu wis entek. Mlebu maneh supaya bisa nyambung. Ora ana sing mbusak obrolan utawa setelanmu.',
      retry: 'Coba maneh',
      repairInstall: 'Ndandani instalasi',
      useLocalGateway: 'Gunakake gateway lokal',
      gatewaySettings: 'Setelan gateway',
      back: 'Balik',
      openLogs: 'Bukak log',
      repairHint: 'Ndandani bakal nglakokake installer maneh lan bisa butuh sawetara menit ing mesin anyar.',
      remoteSignInHint: signInLabel =>
        `Metu saka sesi browser adoh sing disimpen, banjur mbukak ${signInLabel}. Gunakake gateway lokal yen pengin pindhah menyang backend bawaan.`,
      signOutAndSignIn: 'Metu & mlebu',
      remoteFailureHint:
        'Priksa URL gateway lan status mlebu ing Setelan gateway, utawa pindhah menyang gateway lokal.',
      hideRecentLogs: 'Ndhelikake log pungkasan',
      showRecentLogs: 'Tampilake log pungkasan',
      signedInTitle: 'Wis mlebu',
      signedInMessage: 'Nyambung maneh menyang gateway adoh…',
      signInWithProvider: provider => `Mlebu nganggo ${provider}`
    },
    ready: 'OpenAmer Desktop wis siyap',
    desktopBootFailedWithMessage: message => `Desktop gagal miwiti: ${message}`,
    steps: {
      connectingGateway: 'Nyambungake gateway desktop langsung',
      loadingSettings: 'Ngemot setelan OpenAmer',
      loadingSessions: 'Ngemot sesi pungkasan',
      startingDesktopConnection: 'Miwiti sambungan desktop',
      startingOpenAmerDesktop: 'Miwiti OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proses latar OpenAmer wis mandheg.',
      backgroundExitedDuringStartup: 'Proses latar OpenAmer mandheg nalika miwiti.',
      backendStopped: 'Backend mandheg',
      desktopBootFailed: 'Desktop gagal miwiti',
      gatewayConnectionLost: 'Sambungan menyang gateway ilang',
      gatewaySignInRequired: 'Kudu mlebu menyang gateway',
      ipcBridgeUnavailable: 'Jembatan IPC desktop ora kasedhiya.'
    }
  },
  notifications: {
    region: 'Pemberitahuan',
    hide: 'Sembunyikan',
    show: 'Tampil',
    clearAll: 'Bersihkan kabeh',
    dismiss: 'Tutup pemberitahuan',
    details: 'Rincian',
    copyDetail: 'Salin rincian',
    copyDetailFailed: 'Ora bisa nyalin rincian pemberitahuan',
    backendOutOfDateTitle: 'Backend wis ketinggalan jaman',
    backendOutOfDateMessage:
      'Backend OpenAmer sampeyan luwih lawas tinimbang versi desktop iki lan bisa uga ora bisa digunakake kanthi bener. Update supaya padha.',
    installMethodUnsupportedTitle: 'Metode instalasi ora didhukung',
    updateReadyTitle: 'Update siap',
    seeWhatsNew: 'Deleng apa sing anyar',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT butuh ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs nolak API key (401).',
      gatewayAuthFailed: 'Autentikasi gateway gagal — priksa API_SERVER_KEY.',
      methodNotAllowed:
        'Backend desktop nolak panjaluk kasebut (405 Method Not Allowed). Coba restart OpenAmer Desktop.',
      microphonePermission: 'Idin mikropon ditolak.',
      openaiRejectedApiKey: 'OpenAI nolak API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI nolak API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS butuh VOICE_TOOLS_OPENAI_KEY utawa OPENAI_API_KEY.'
    },
    more: count => `${count} maneh ${count === 1 ? 'notification' : 'notifications'}`,
    updateOpenAmer: 'Anyari OpenAmer',
    updateReadyMessage: count => `Ana ${count} owah-owahan anyar${count === 1 ? '' : 's'}.`,
    voice: {
      configureSpeechToText: 'Setel speech-to-text supaya bisa nganggo mode swara.',
      couldNotStartSession: 'Ora bisa miwiti sesi swara',
      microphoneAccessDenied: 'Akses mikropon ditolak.',
      microphoneConstraintsUnsupported: 'Piranti iki ora ndhukung watesan mikropon.',
      microphoneFailed: 'Mikropon gagal',
      microphoneInUse: 'Mikropon wis dipigunakake aplikasi liya.',
      microphonePermissionDenied: 'Idin mikropon ditolak.',
      microphoneStartFailed: 'Ora bisa miwiti ngrekam nganggo mikropon.',
      microphoneUnsupported: 'Runtime iki ora ndhukung ngrekam nganggo mikropon.',
      noMicrophone: 'Ora ana mikropon sing ditemokake.',
      noSpeechDetected: 'Ora keprungu ana sing ngomong',
      playbackFailed: 'Muter swara gagal',
      recordingFailed: 'Ngrekam swara gagal',
      transcriptionFailed: 'Transkripsi swara gagal',
      transcriptionUnavailable: 'Transkripsi swara durung kasedhiya.',
      tryRecordingAgain: 'Coba ngrekam maneh.',
      unavailable: 'Swara ora kasedhiya'
    },
    native: {
      approvalTitle: 'Butuh persetujuan',
      approveAction: 'Setujui',
      rejectAction: 'Tolak',
      inputTitle: 'Butuh input',
      inputBody: 'OpenAmer ngenteni wangsulanmu.',
      turnDoneTitle: 'OpenAmer wis rampung',
      turnDoneBody: 'Wangsulane wis siyap.',
      turnErrorTitle: 'Giliran gagal',
      backgroundDoneTitle: 'Tugas latar wis rampung',
      backgroundFailedTitle: 'Tugas latar gagal',
      creditsTitle: 'Kredit'
    }
  },
  keybinds: {
    actions: {
      'session.prev': 'Sesi sadurunge',
      'session.slot.1': 'Ganti menyang sesi anyar 1',
      'session.slot.2': 'Ganti menyang sesi anyar 2',
      'session.slot.3': 'Ganti menyang sesi anyar 3',
      'session.slot.4': 'Ganti menyang sesi anyar 4',
      'session.slot.5': 'Ganti menyang sesi anyar 5',
      'session.slot.6': 'Ganti menyang sesi anyar 6',
      'session.slot.7': 'Ganti menyang sesi anyar 7',
      'session.slot.8': 'Ganti menyang sesi anyar 8',
      'session.slot.9': 'Ganti menyang sesi anyar 9',
      'session.focusSearch': 'Golek sesi',
      'session.togglePin': 'Semat / copot semat sesi saiki',
      'workspace.newWorktree': 'Worktree anyar',
      'composer.focus': 'Fokus komposer',
      'composer.modelPicker': 'Bukak pemilih model',
      'composer.voice': 'Mulai / mandheg obrolan swara',
      'view.toggleSidebar': 'Alihake sidebar sesi',
      'view.toggleRightSidebar': 'Alihake browser file',
      'view.toggleReview': 'Alihake panel review',
      'view.showFiles': 'Tampilake browser file',
      'view.showTerminal': 'Alih terminal',
      'view.newTerminal': 'Terminal anyar',
      'view.nextTerminal': 'Terminal sabanjure',
      'view.prevTerminal': 'Terminal sadurunge',
      'view.closeTerminal': 'Tutup terminal',
      'view.terminalSelection': 'Kirim pilihan terminal menyang komposer',
      'view.closeTab': 'Tutup tab',
      'view.reopenTab': 'Buka maneh tab tutup',
      'view.flipPanes': 'Ganti sisi panel',
      'appearance.toggleMode': 'Alih terang / peteng',
      'profile.default': 'Pindhah menyang profil standar',
      'profile.switch.1': 'Pindhah menyang profil 1',
      'profile.switch.2': 'Pindhah menyang profil 2',
      'profile.switch.3': 'Pindhah menyang profil 3',
      'profile.switch.4': 'Pindhah menyang profil 4',
      'profile.switch.5': 'Pindhah menyang profil 5',
      'profile.switch.6': 'Pindhah menyang profil 6',
      'profile.switch.7': 'Pindhah menyang profil 7',
      'profile.switch.8': 'Pindhah menyang profil 8',
      'profile.switch.9': 'Pindhah menyang profil 9',
      'profile.switch.10': 'Pindhah menyang profil 10',
      'profile.switch.11': 'Pindhah menyang profil 11',
      'profile.switch.12': 'Pindhah menyang profil 12',
      'profile.switch.13': 'Pindhah menyang profil 13',
      'profile.switch.14': 'Pindhah menyang profil 14',
      'profile.switch.15': 'Pindhah menyang profil 15',
      'profile.switch.16': 'Pindhah menyang profil 16',
      'profile.switch.17': 'Pindhah menyang profil 17',
      'profile.switch.18': 'Pindhah menyang profil 18',
      'profile.next': 'Profil sabanjure',
      'profile.prev': 'Profil sadurunge',
      'profile.toggleAll': 'Alih tampilan kabeh profil',
      'profile.create': 'Gawe profil',
      'composer.send': 'Kirim pesen',
      'composer.newline': 'Tambah baris anyar',
      'composer.steer': 'Ngatur giliran sing lagi mlaku',
      'composer.queue': 'Antri pesen',
      'composer.sendQueued': 'Kirim giliran sabanjure ing antrian',
      'composer.mention': 'Referensi file, folder, URL',
      'composer.slash': 'Palet perintah slash',
      'composer.help': 'Bantuan Cepet',
      'composer.history': 'Ganti popover / sejarah',
      'composer.cancel': 'Tutup popover · batal jalankan',
      'keybinds.openPanel': 'Bukak pintasan papan tombol',
      'nav.commandPalette': 'Bukak palet perintah',
      'nav.commandCenter': 'Bukak pusat perintah',
      'nav.settings': 'Bukak setelan',
      'nav.profiles': 'Bukak profil',
      'nav.skills': 'Bukak skill',
      'nav.messaging': 'Bukak pesen',
      'nav.artifacts': 'Bukak artefak',
      'nav.cron': 'Bukak tugas terjadwal',
      'nav.agents': 'Bukak agen',
      'session.new': 'Sesi anyar',
      'session.newTab': 'Tab sesi anyar',
      'session.newWindow': 'Jendhela anyar',
      'session.next': 'Sesi sabanjure'
    },
    title: 'Pintasan papan tombol',
    subtitle: open => `Klik pintasan kanggo ngganti · ${open} mbukak panel iki maneh.`,
    search: 'Golek pintasan…',
    rebind: 'Ganti tombol',
    reset: 'Balekake menyang standar',
    resetAll: 'Balekake kabeh',
    pressKey: 'Pencet tombol…',
    set: 'setel',
    conflictWith: label => `Uga dipasang ing “${label}”`,
    categories: {
      composer: 'Komposer',
      profiles: 'Profil',
      session: 'Sesi',
      navigation: 'Navigasi',
      view: 'Tampilan'
    }
  },
  language: {
    label: 'Basa',
    description: 'Pilih basa kanggo antarmuka desktop.',
    saving: 'Nyimpen basa…',
    saveError: 'Gagal nganyari basa',
    switchTo: 'Ganti basa',
    searchPlaceholder: 'Golek basa…',
    noResults: 'Ora ana basa sing ditemokake'
  },
  settings: {
    closeSettings: 'Tutup setelan',
    exportConfig: 'Ekspor konfigurasi',
    importConfig: 'Impor konfigurasi',
    resetToDefaults: 'Reset menyang standar',
    resetConfirm: 'Reset kabeh setelan menyang standar OpenAmer?',
    exportFailed: 'Ekspor gagal',
    resetFailed: 'Reset gagal',
    nav: {
      providers: 'Penyedia',
      providerAccounts: 'Akun',
      providerApiKeys: 'Kunci API',
      providerCustomEndpoints: 'Endpoint Kustom',
      gateway: 'Gerbang',
      apiKeys: 'Piranti & Kunci',
      keybinds: 'Pintasan Papan Tombol',
      keysTools: 'Piranti',
      keysSettings: 'Setelan',
      mcp: 'MCP',
      archivedChats: 'Obrolan Arsip',
      about: 'Babagan',
      billing: 'Tagihan',
      notifications: 'Pemberitahuan',
      plugins: 'Plugin',
      groups: {
        chat: 'Obrolan & wangsulan',
        connect: 'Akses & kunci',
        behavior: 'Prilaku',
        surface: 'Antarmuka',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Tampilan',
        language: 'Basa',
        pet: 'Pendamping',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model utama',
        fallback: 'Model cadangan',
        auxiliary: 'Model pambantu',
        subagents: 'Subagen',
        moa: 'Campuran Agen'
      }
    },
    plugins: {
      empty: 'Ora ana plugin desktop sing wis dipasang.',
      kinds: {
        bundled: 'terkumpul',
        disk: 'pada disk',
        runtime: 'Wektu mlaku'
      },
      title: 'Plugin desktop',
      blurb:
        'Ekstensi UI sing dimuat ing aplikasi iki — digawa saka build, utawa diselehake ing folder desktop-plugins (kalebu sing ditulis OpenAmer). Menawa dipateni, plugin langsung dibusak saka memori lan tetep mengkono sawise restart.',
      count: n => `${n} kepasang`,
      openFolder: 'Bukak folder plugin',
      rescan: 'Pindai maneh',
      reveal: 'Tampilake ing file manager',
      enable: 'Uripake',
      disable: 'Pateni',
      failed: 'gagal',
      manage: 'Ngatur plugin agen'
    },
    notifications: {
      title: 'Pemberitahuan',
      intro:
        'Pemberitahuan desktop asli, terpisah saka toast aplikasi. Iki lokal piranti — saben komputer njaga setelan dhewe.',
      enableAll: 'Aktifake pemberitahuan',
      enableAllDesc: 'Switch utama. Mateni iki kanggo ngendheg kabeh pemberitahuan ing ngisor.',
      focusedHint: 'Pemberitahuan rampung mung aktif nalika OpenAmer ana ing latar mburi.',
      kinds: {
        approval: {
          label: 'Butuh persetujuan',
          description: 'Ana perintah sing nunggu persetujuan utawa penolakan sampeyan.'
        },
        input: {
          label: 'Butuh input',
          description: 'OpenAmer takon pitakon utawa butuh sandhi utawa rahasia.'
        },
        turnDone: {
          label: 'Tanggapan siap',
          description: 'Giliran rampung nalika OpenAmer ana ing latar mburi.'
        },
        turnError: {
          label: 'Giliran gagal',
          description: 'Giliran rampung kanthi kesalahan.'
        },
        backgroundDone: {
          label: 'Tugas latar mburi rampung',
          description: 'Perintah terminal latar mburi rampung'
        },
        credits: {
          label: 'Pemberitahuan kredit',
          description: 'Akses kredit wis diparingi utawa dipulihake.'
        }
      },
      test: 'Kirim notifikasi tes',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasi wis bisa digunakake.',
      testSent: 'Tes dikirim. Yen ora ana sing katon, priksa ijin notifikasi OS lan Fokus/Do Not Disturb.',
      testUnsupported: 'Sistem iki ora ndhukung notifikasi asli.',
      completionSoundTitle: 'Sinyal Selesai',
      completionSoundDesc: 'Diputer nalika giliran agen rampung. Pilih preset lan pratinjau ing kene.',
      completionSoundPreview: 'Pratinjau'
    },
    sections: {
      chat: 'Obrolan',
      appearance: 'Tampilan',
      workspace: 'Ruang Kerja',
      safety: 'Keamanan',
      memory: 'Memori & Konteks',
      voice: 'Suara',
      advanced: 'Lanjutan',
      model: 'Modhel'
    },
    searchPlaceholder: {
      about: 'Babagan OpenAmer Desktop',
      config: 'Golek setelan...',
      gateway: 'Koneksi Gateway...',
      keys: 'Golek kunci API...',
      mcp: 'Golek server MCP...',
      sessions: 'Golek sesi arsip...'
    },
    modeOptions: {
      light: {
        label: 'Cahya',
        description: 'Latar desktop cerah'
      },
      dark: {
        label: 'Peteng',
        description: 'Ruang kerja low-glare'
      },
      system: {
        label: 'Sistem',
        description: 'Tindakake tampilan OS'
      }
    },
    appearance: {
      title: 'Tampilan',
      intro:
        'Iki mung preferensi tampilan desktop. Mode ngontrol kecerahan; tema ngontrol palet aksen lan gaya permukaan obrolan.',
      colorMode: 'Mode Warna',
      colorModeDesc: 'Pilih mode tetep utawa ngidini OpenAmer ngetutake setelan sistem sampeyan.',
      toolViewTitle: 'Tampilan Panggilan Alat',
      toolViewDesc: 'Produk nyumputake payload alat mentah; Teknis nampilake input/output lengkap.',
      uiScaleTitle: 'Skala UI',
      translucencyTitle: 'Transparansi Jendela',
      translucencyDesc: 'Deleng desktop sampeyan liwat jendela kabeh. macOS lan Windows wae.',
      backdropTitle: 'Latar obrolan',
      backdropDesc: 'Gambar patung alus ing mburi obrolan.',
      pet: {
        turnOnFailed: 'Ora bisa nguripake pet.',
        turnOffFailed: 'Ora bisa mateni pet.',
        title: 'Pet ingon-ingon',
        intro:
          'Angkat maskot petdex animasi sing ngambang ing ndhuwur aplikasi lan nanggapi apa sing ditindakake OpenAmer — mlayu nalika piranti mlaku, bungah nalika sukses, mbesengut nalika ana kasalahan.',
        restartHint:
          'Pet butuh restart cepet — aplikasi sing lagi mlaku diwiwiti sadurunge fitur iki ditambahake. Tutup banjur bukak maneh OpenAmer, banjur bali mrene.',
        on: 'Urip',
        off: 'Mati',
        scaleTitle: 'Ukuran',
        scaleDesc: 'Ngatur ukuran maskot sing ngambang. Langsung ditrapake ing endi wae.',
        roamTitle: 'Mlaku-mlaku',
        roamDesc: 'Ngidini pet mlaku-mlaku dhewe ing jendhela nalika ora ana kegiatan.',
        chooseTitle: 'Pilih pet',
        chooseDesc: 'Milih siji bakal nginstal (yen perlu) lan langsung ngaktifake.',
        searchPlaceholder: 'Golek pet…',
        unreachable: 'Ora bisa nyedhaki galeri petdex. Priksa sambunganmu banjur bukak kaca iki maneh.',
        noMatch: query => `Ora ana pet sing cocog karo "${query}".`,
        installedTag: 'kepasang',
        generatedTag: 'Digawe',
        countCapped: (cap, total) => `Nampilake ${cap} saka ${total} — ketik kanggo nyempitake.`,
        count: n => `Ana ${n} pet${n === 1 ? '' : 's'}.`,
        uninstall: name => `Copot instalasi ${name}`,
        delete: name => `Hapus ${name}`,
        deleteTitle: name => `Hapus ${name}?`,
        deleteBody: 'Iki mbusak pet kanthi permanen — ora bisa diinstal maneh.',
        deleteConfirm: 'Hapus',
        rename: name => `Ganti jeneng ${name}`,
        renameTitle: 'Ganti jeneng pet',
        renamePlaceholder: 'Jenengi pet-mu',
        renameSave: 'Simpen',
        exportPet: name => `Ekspor ${name}`,
        adoptFailed: slug => `Ora bisa ngangkat ${slug}`,
        uninstallFailed: slug => `Ora bisa nyopot instalasi ${slug}`,
        renameFailed: slug => `Ora bisa ngganti jeneng ${slug}`,
        exportFailed: slug => `Ora bisa ngekspor ${slug}`,
        noneAvailable: 'Saiki ora ana pet sing bisa diuripake.'
      },
      uiScaleDesc: (percent: number) =>
        `Ngatur ukuran teks lan kontrol ing kabeh aplikasi. Cmd/Ctrl karo +, - lan 0 uga bisa. Saiki: ${percent}%.`,
      embedsTitle: 'Embed Inline',
      embedsDesc:
        'Pratinjau sugih dimuat saka situs pihak katelu (YouTube, X, …). Takon nuduhake placeholder nganti kowe ngidini siji-sijine; Tansah memuat otomatis; Pati mung nuduhake pranala biasa.',
      embedsAsk: 'Takon',
      embedsAlways: 'Tansah',
      embedsOff: 'Pati',
      embedsReset: (count: number) => `Reset ${count} ${count === 1 ? 'service' : 'services'} sing diidini`,
      product: 'Produk',
      productDesc: 'Aktivitas piranti sing gampang dingerteni kanthi ringkesan cekak.',
      technical: 'Teknis',
      technicalDesc: 'Kalebu argumen lan asil piranti mentah sarta rincian tingkat ngisor.',
      themeTitle: 'Tema',
      themeDesc: 'Mung palet desktop. Mode sing dipilih ditrapake ing ndhuwur.',
      themeProfileNote: profile => `Disimpen kanggo profil ${profile} — saben profil duwe tema dhewe.`,
      installTitle: 'Instal saka VS Code',
      installDesc:
        'Tempelake id ekstensi Marketplace (contone dracula-theme.theme-dracula) kanggo ngowahi tema warnane dadi palet desktop.',
      installPlaceholder: 'penerbit.ekstensi',
      installButton: 'Instal',
      installing: 'Nginstal…',
      installError: 'Ora bisa nginstal tema kasebut.',
      installed: name => `Wis diinstal “${name}”.`,
      removeTheme: 'Copot tema',
      importedBadge: 'Diimpor',
      themeDescriptions: {
        cyberpunk: 'Ijo neon ing ireng — terminal matrix',
        ember: 'Abang layung anget lan perunggu — nuansa tempa',
        midnight: 'Biru-ungu jero karo aksen adhem',
        mono: 'Skala abu-abu resik — minimal lan fokus',
        openamer: 'Netral kaca karo aksen biru OpenAmer',
        'openamer-2026': 'Werna abu-abu netral, aksi meh ireng, komposer pil — standar 2026',
        slate: 'Biru slate adhem — tema pangembang fokus',
        'openamer-2027': 'Kanvas kertas berlapis, peteng obsidian, siji sinyal biru — standar 2027'
      },
      themeSearchPlaceholder: 'Golek tema sampeyan utawa VS Code Marketplace…',
      themeMarketplaceTag: 'Saka VS Code Marketplace'
    },
    config: {
      none: 'Ora ana',
      noneParen: '(ora ana)',
      builtinOnly: 'Hanya bawaan',
      notSet: 'Ora disetel',
      commaSeparated: 'nilai dipisah koma',
      loading: 'Ngload konfigurasi OpenAmer...',
      emptyTitle: 'Ora ana sing kudu dikonfigurasi',
      emptyDesc: 'Bagian iki ora duwe setelan sing bisa diatur.',
      failedLoad: 'Gagal muat setelan',
      autosaveFailed: 'Gagal autosave',
      imported: 'Konfigurasi wis diimpor',
      invalidJson: 'JSON konfigurasi ora sah',
      keepAwakeTitle: 'Jaga komputer tetep awake',
      keepAwakeDesc: 'Aja nganti mesin turu supaya operasi overnight tetep mlaku. Tampilan bisa tetep redup.'
    },
    credentials: {
      pasteKey: 'Tempel kunci',
      optional: 'Opsional',
      enterValueFirst: 'Lebokake nilai dhisik.',
      couldNotSave: 'Ora bisa nyimpen kredensial.',
      remove: 'Singkirake',
      getKey: 'Entuk kunci',
      pasteLabelKey: label => `Tempelake kunci ${label}`,
      saving: 'Nyimpen'
    },
    about: {
      versionUnavailable: 'Versi ora kasedhiya',
      updates: 'Pembaruan',
      checkNow: 'Priksa saiki',
      checking: 'Mengecek…',
      seeWhatsNew: 'Deleng apa sing anyar',
      updateNow: 'Nganyari saiki',
      releaseNotes: 'Cathetan rilis',
      onLatest: 'Sampeyan wis nggunakake versi paling anyar.',
      installing: 'Pembaruan lagi diinstal.',
      cantUpdate: 'Build iki ora bisa nganyari dhewe saka njero aplikasi.',
      cantReach: 'Kita ora bisa nyambung menyang server pembaruan.',
      tapCheck: 'Ketuk "Priksa saiki" kanggo nggoleki pembaruan.',
      justNowSuffix: '· sakdurunge',
      automaticUpdates: 'Pembaruan otomatis',
      automaticUpdatesDesc:
        'OpenAmer mriksa pembaruan kanthi otomatis ing latar mburi lan ngandhani sampeyan nalika ana sing siap.',
      never: 'ora tau',
      justNow: 'sakdurunge',
      heading: 'OpenAmer Desktop',
      version: value => `Versi ${value}`,
      updateReady: count => `Ana update anyar (${count} owah-owahan${count === 1 ? '' : 's'} kalebu).`,
      lastChecked: age => `Pungkasan dipriksa ${age}`,
      branchCommit: (branch, commit) => `Cabang ${branch} · Commit ${commit}`,
      minAgo: count => `${count} menit kepungkur`,
      hoursAgo: count => `${count} jam kepungkur`,
      daysAgo: count => `${count} dina kepungkur`
    },
    gateway: {
      cloudNoAgents: {
        before: 'Ora ana agen sing ditemokake ing akun iki. Gawe siji ing',
        linkText: 'Portal OpenAmer',
        after: ', banjur segar maneh.'
      },
      cloudRefresh: 'Segar',
      cloudConnect: 'Sambung',
      cloudConnecting: 'Sambung…',
      cloudDiscoverFailed: 'Ora bisa muat agen OpenAmer Cloud sampeyan',
      cloudConnectFailed: 'Ora bisa nyambung menyang agen kasebut',
      cloudSignInFailed: 'Gagal mlebu OpenAmer Cloud',
      cloudSignedOutTitle: 'Mlebu metu saka OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesi OpenAmer Cloud wis dibusak.',
      cloudConnectedTitle: 'Sambung',
      cloudConnectedPill: 'Sambung',
      cloudAgentProvisioning: 'Nyedhiyakake…',
      remoteUrlTitle: 'URL Jauh',
      remoteUrlDesc: 'URL dhasar kanggo backend dashboard jarak jauh. Awalan jalur didhukung, contone /openamer.',
      probing: 'Mriksa cara gateway iki ngotentikasi…',
      probeError: 'Durung bisa nggayuh gateway iki. Priksa URL — cara otentikasi bakal katon nalika respons.',
      signedIn: 'Mlebu',
      signIn: 'Mlebu',
      signOut: 'Keluar',
      authTitle: 'Autentikasi',
      authSignedInPassword:
        'Gateway iki nggunakake jeneng pangguna lan sandhi. Sampeyan wis mlebu; sesi bakal otomatis dianyari.',
      authSignedInOauth: 'Gateway iki nggunakake OAuth. Sampeyan wis mlebu; sesi bakal otomatis dianyari.',
      authNeedsPassword:
        'Gateway iki nggunakake jeneng pangguna lan sandhi. Mlebu kanggo ngidini aplikasi desktop iki.',
      tokenTitle: 'Token sesi',
      tokenDesc:
        'Token sesi dashboard sing digunakake kanggo akses REST lan WebSocket. Kosongake supaya tetep token sing disimpen.',
      savedToken: 'disimpen',
      pasteSessionToken: 'Tempel token sesi',
      testRemote: 'Uji jarak jauh',
      saveForRestart: 'Simpen kanggo restart sabanjure',
      saveAndReconnect: 'Simpen lan sambung maneh',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Tampilake desktop.log ing manajer file sampeyan — migunani nalika gateway gagal miwiti.',
      openLogs: 'Bukak log',
      incompleteTitle: 'Gateway jarak jauh ora lengkap',
      incompleteSignIn: 'Lebokake URL jarak jauh lan mlebu sadurunge pindhah menyang jarak jauh.',
      incompleteToken: 'Lebokake URL jarak jauh lan token sesi sadurunge pindhah menyang jarak jauh.',
      incompleteSignInTest: 'Lebokake URL jarak jauh lan mlebu sadurunge nguji.',
      incompleteTokenTest: 'Lebokake URL jarak jauh lan token sesi sadurunge nguji.',
      enterUrlFirst: 'Lebokake URL jarak adoh dhisik.',
      restartingTitle: 'Koneksi gateway lagi diwiwiti.',
      savedTitle: 'Setelan gateway wis disimpen.',
      restartingMessage:
        'OpenAmer Desktop bakal nyambung maneh nganggo setelan sing wis disimpen — shell tetep mbukak.',
      savedMessage: 'Disimpen kanggo restart sabanjure.',
      reachableTitle: 'Gateway jarak adoh bisa diakses.',
      signedOutTitle: 'Wis metu.',
      signedOutMessage: 'Sesi gateway jarak adoh wis dibusak.',
      failedLoad: 'Gagal muat setelan gateway.',
      signInFailed: 'Gagal mlebu.',
      signOutFailed: 'Gagal metu.',
      testFailed: 'Tes gateway jarak adoh gagal.',
      applyFailed: 'Ora bisa nerapake setelan gateway.',
      saveFailed: 'Ora bisa nyimpen setelan gateway.',
      sshTitle: 'Sambung liwat SSH.',
      sshDesc:
        'OpenAmer diluncurake ing jarak adoh liwat SSH lan ditunnel menyang aplikasi iki — ora ana sing kudu diwiwiti utawa nampilake awakmu. Mbutuhake akses SSH adhedhasar kunci sing bisa digunakake menyang host.',
      sshTrustHint: 'Kunci host sing ditampilake kapisan dipercaya lan dipasang; owah-owahan sabanjure gagal ditutup.',
      sshHostDesc: 'user@host, utawa alias Host saka ~/.ssh/config.',
      sshHostPick: 'Pilih host…',
      loading: 'Ngemot setelan gateway...',
      unavailableTitle: 'Setelan gateway ora kasedhiya',
      unavailableDesc: 'Jembatan IPC desktop ora nyedhiyakake setelan gateway.',
      title: 'Sambungan Gateway',
      envOverride: 'override env',
      intro:
        'OpenAmer Desktop miwiti gateway lokal dhewe minangka standar. Gunakake gateway adoh yen kowe pengin aplikasi iki ngontrol backend OpenAmer sing wis mlaku ing mesin liya utawa ing mburi proxy sing dipercaya. Pilih profil ing ngisor iki supaya duwe host adoh dhewe.',
      appliesTo: 'Ditrapake kanggo',
      allProfiles: 'Kabeh profil',
      defaultConnection: 'Sambungan standar kanggo saben profil sing ora duwe override dhewe.',
      profileConnection: profile =>
        `Sambungan sing mung dipigunakake nalika “${profile}” dadi profil aktif. Pilih Gunakake gateway standar kanggo mbusak override.`,
      envOverrideTitle: 'Variabel lingkungan sing ngontrol sesi desktop iki.',
      envOverrideDesc:
        'Busak OPENAMER_DESKTOP_REMOTE_URL lan OPENAMER_DESKTOP_REMOTE_TOKEN supaya setelan sing disimpen ing ngisor iki dipigunakake.',
      modeTitle: 'Mode sambungan',
      localTitle: 'Gateway lokal',
      localDesc: 'Miwiti backend OpenAmer pribadi ing localhost. Iki standar lan bisa digunakake offline.',
      inheritTitle: 'Gunakake gateway standar',
      inheritDesc: 'Busak override profil iki lan gunakake sambungan standar.',
      remoteTitle: 'Gateway adoh',
      remoteDesc: 'Sambungake cangkang desktop iki menyang backend OpenAmer sing adoh.',
      remoteAuthHint:
        'Gateway hosted nganggo OAuth utawa jeneng panganggo lan sandhi; sing self-hosted bisa nganggo session token.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Mlebu sepisan menyang OpenAmer Cloud lan pilih agen ing akunmu — ora perlu tempel URL.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Mlebu menyang OpenAmer Cloud',
      cloudSignedIn: 'Wis mlebu menyang OpenAmer Cloud',
      cloudNeedsSignIn: 'Mlebu menyang OpenAmer Cloud kanggo nemokake agen ing akunmu.',
      cloudSignedInDesc: 'Kowe wis mlebu. Pilih agen ing ngisor iki; sesi bakal dianyari otomatis.',
      cloudAgentsTitle: 'Agenmu',
      cloudOrgPickerTitle: 'Pilih organisasi',
      cloudOrgSelect: 'Pilih',
      cloudOrgChange: 'Ganti organisasi',
      cloudOrgRole: role => `Peran: ${role}`,
      cloudLoadingAgents: 'Ngemot agenmu…',
      cloudConnectedTo: name => `Wis nyambung menyang ${name}.`,
      cloudStatusLabel: status => `Kahanan: ${status}`,
      signInWith: provider => `Mlebu nganggo ${provider}`,
      authNeedsOauth: provider =>
        `Gateway iki nganggo OAuth. Mlebu nganggo ${provider} kanggo menehi wewenang aplikasi desktop iki.`,
      existingToken: value => `Token sing wis ana ${value}`,
      connectedTo: (baseUrl, version) => `Wis nyambung menyang ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Inang',
      sshHostPickTitle: 'Inang',
      sshHostPickDesc: 'Alias Host saka ~/.ssh/config, utawa Custom kanggo ngetik dhewe.',
      sshHostCustom: 'Custom (ketik manual)…',
      sshUserTitle: 'Panganggo',
      sshUserDesc: 'Kosong = ~/.ssh/config utawa panganggo saiki.',
      sshUserPlaceholder: 'saka ~/.ssh/config',
      sshPortTitle: 'Lawang',
      sshPortDesc: 'Kosong = 22 utawa port saka ~/.ssh/config.',
      sshKeyTitle: 'File identitas',
      sshKeyDesc: 'Path kunci pribadi. Kosong = ssh-agent utawa ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Path OpenAmer (opsional)',
      sshOpenAmerPathDesc: 'Path lengkap menyang binar openamer ing mesin adoh. Kosong = deteksi otomatis.',
      sshOpenAmerPathPlaceholder: 'deteksi otomatis',
      sshTestConnection: 'Tes SSH',
      sshConnect: 'Sambung',
      sshButtonsHint: 'Simpen ditrapake nalika diluncurake sabanjure. Sambung nyambungake maneh saiki.',
      sshReachable: (host, platform) => `Bisa digayuh: ${host} (${platform}) — OpenAmer ditemokake`,
      sshIncompleteHost: 'Isi host SSH sadurunge nyambung.',
      sshErrUnreachable: 'Ora bisa nyedhaki host kasebut liwat SSH. Priksa host, port, lan jaringanmu.',
      sshErrAuth:
        'Autentikasi SSH gagal. Muat kunci menyang ssh-agent (ssh-add) utawa setel IdentityFile ing ~/.ssh/config — OpenAmer nglakokake ssh kanthi non-interaktif.',
      sshErrHostKey:
        'Host key wis OWAH wiwit pungkasan kowe nyambung. Priksa yen iki pancen bener, banjur lakokake ssh-keygen -R <host> lan nyambung maneh.',
      sshErrNotInstalled:
        'OpenAmer ora kepasang ing host adoh. Instal ing kana (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) utawa setel path OpenAmer.',
      sshErrPlatform: 'Platform adoh ora didhukung. Mode SSH OpenAmer Desktop ndhukung host Linux, macOS, lan Windows.',
      sshErrTimeout: 'Sambungan SSH entek wektu. Host bisa uga ora bisa digayuh utawa lagi turu.',
      sshErrUpdateRequired: 'Anyari OpenAmer ing host adoh sadurunge nyambung nganggo Desktop SSH.',
      sshErrUnknown: 'Sambungan SSH gagal.'
    },
    mcp: {
      reloadFailed: 'MCP muat ulang gagal',
      savedTitle: 'MCP server disimpen',
      newServer: 'Server anyar',
      reload: 'Muat ulang MCP',
      reloading: 'Muat ulang...',
      emptyTitle: 'Ora ana server MCP',
      emptyDesc: 'Tambah server stdio utawa HTTP kanggo nampilake piranti MCP.',
      disabled: 'didhelikake',
      editServer: 'Sunting server',
      name: 'Jeneng',
      serverJson: 'JSON Server',
      remove: 'Singkirake',
      saveServer: 'Simpen server',
      test: 'Tes sambungan',
      testing: 'Mesthekake...',
      testFailed: 'Sambungan gagal',
      tabServers: 'Server',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ngladeni katalog MCP...',
      catalogLoadFailed: 'Katalog MCP gagal dimuat',
      catalogEmpty: 'Ora ana entri katalog kasedhiya.',
      catalogInstalled: 'Dipasang',
      catalogEnabled: 'Aktif',
      catalogNeedsInstall: 'Butuh dibangun',
      catalogInstall: 'Pasang',
      catalogInstalling: 'Miwiti pasang...',
      catalogEnvRequired: 'Isi nilai sing dibutuhake sadurunge pasang.',
      statusConnecting: 'Nyambung...',
      statusNeedsAuth: 'Butuh otentikasi',
      statusError: 'Kesalahan',
      statusOff: 'Mati',
      allServers: 'Kabeh server',
      authenticatedTitle: 'Otentikasi wis rampung',
      waitingForBrowser: 'Nunggu browser...',
      authenticate: 'Otentikasi',
      unsavedConnect: 'Ora disimpen — simpen mcp.json kanggo nyambung.',
      noOutput: 'Ora ana output nganti saiki.',
      loading: 'Ngemot server MCP...',
      failedLoad: 'Konfigurasi MCP gagal dimuat',
      nameRequiredTitle: 'Jeneng dibutuhake',
      nameRequiredMessage: 'Wenehi kunci konfigurasi kanggo server MCP iki.',
      objectRequired: 'Konfigurasi server kudu obyek JSON',
      invalidJson: 'JSON MCP ora sah',
      saveFailed: 'Nyimpen gagal',
      removeFailed: 'Nyopot gagal',
      gatewayUnavailableTitle: 'Gateway ora kasedhiya',
      gatewayUnavailableMessage: 'Sambungake gateway maneh sadurunge ngemot ulang MCP.',
      reloadedTitle: 'Piranti MCP dimuat ulang',
      reloadedMessage: 'Skema piranti anyar ditrapake kanggo giliran anyar.',
      savedMessage: name => `${name} ditrapake sawise MCP dimuat ulang.`,
      testOk: count => `Wis nyambung — ${count} tool${count === 1 ? '' : 's'} kasedhiya`,
      enableServer: name => `Uripake ${name}`,
      disableServer: name => `Pateni ${name}`,
      serverEnabled: name => `${name} diuripake — ditrapake kanggo sesi anyar.`,
      serverDisabled: name => `${name} dipateni — ditrapake kanggo sesi anyar.`,
      toggleFailed: name => `Gagal ngowahi ${name}`,
      catalogInstallStarted: name => `Nginstal ${name}... ditrapake kanggo sesi anyar yen rampung.`,
      catalogInstallFailed: name => `Gagal nginstal ${name}`,
      catalogEnvPrompt: name => `${name} butuh kredensial`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} diuripake`,
      authenticatedMessage: (server, count) => `${server}: ${count} piranti`,
      enableTool: tool => `Uripake ${tool}`,
      disableTool: tool => `Pateni ${tool}`
    },
    model: {
      loading: 'Ngload konfigurasi model...',
      appliesDesc: 'Nglakoni kanggo sesi anyar. Gunakake pemilih model ing komponis kanggo ganti cepet obrolan aktif.',
      provider: 'Penyedia',
      model: 'Modhel',
      applying: 'Nerapake...',
      defaultsLabel: 'Standar',
      reasoning: 'Penalaran',
      reasoningOff: 'Mati',
      defaultsFailed: 'Gagal nyimpen standar model',
      auxiliaryTitle: 'Model tambahan',
      resetAllToMain: 'Balekake kabeh menyang utama',
      auxiliaryDesc:
        'Tugas pembantu mlaku ing model utama minangka standar. Setel model khusus kanggo tugas tartamtu yen pengin ngowahi.',
      setToMain: 'Setel menyang utama',
      change: 'Ganti',
      autoUseMain: 'otomatis · nganggo model utama',
      providerDefault: '(standar provider)',
      fallbackAdd: 'Tambah fallback',
      fallbackEmpty: 'Ora ana model fallback — model standar sing dipigunakake kajaba gagal.',
      notInCatalog: 'ora ana ing dhaptar model provider iki — panggilan bisa uga pindhah menyang cadangan.',
      tasks: {
        vision: {
          label: 'Visi',
          hint: 'Analisis gambar'
        },
        web_extract: {
          label: 'Ekstrak web',
          hint: 'Ringkesan kaca'
        },
        compression: {
          label: 'Kompresi',
          hint: 'Pemadatan konteks'
        },
        skills_hub: {
          label: 'Hub skill',
          hint: 'Golek skill'
        },
        approval: {
          label: 'Persetujuan',
          hint: 'Persetujuan otomatis pinter'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routing piranti MCP'
        },
        title_generation: {
          label: 'Gen judhul',
          hint: 'Judhul sesi'
        },
        curator: {
          label: 'Kurator',
          hint: 'Review panggunaan skill'
        }
      },
      moaDesc:
        'Atur prasetel dijenengi sing katon minangka model ing panyedhiya Mixture of Agents. Agregator yaiku model sing tumindak - nglakokake saben langkah daur piranti lan umume biaya eksekusi ditagih menyang panyedhiyane.',
      staleAux: (count, names, provider) =>
        `${count} tugas tambahan ${count === 1 ? '' : 's'} (${names}) isih mlaku ing ${provider}, dudu model utama sampeyan.`,
      otherProviders: 'panyedhiya liyane',
      setDefault: 'Setel standar',
      addPreset: 'Tambah prasetel',
      addReference: 'Tambah model referensi',
      aggregator: 'Agregator'
    },
    providers: {
      disconnectInTerminal: 'Putus (mbukak perintah hapus ing terminal)',
      removedTitle: 'Akun wis dibusak',
      noProviderKeys: 'Ora ana kunci API penyedia.',
      searchKeys: 'Golek penyedia…',
      noKeysMatch: 'Ora ana penyedia sing cocog karo panjalukanmu.',
      localEndpoint: {
        title: 'Endpoint lokal / khusus',
        description: 'Tuduhake OpenAmer menyang endpoint sing kompatibel OpenAI (Zyphra, vLLM, llama.cpp, Ollama, lsp).'
      },
      loading: 'Ngrampungake penyedia…',
      connectAccount: 'Sambungake akun',
      haveApiKey: 'Duwe API key wae?',
      intro:
        'Mlebu nganggo langganan — ora perlu nyalin API key. OpenAmer nglakokake proses mlebu ing browser kanggo kowe, ing kene wae.',
      connected: 'Wis nyambung',
      collapse: 'Ciut',
      connectAnother: 'Sambungake provider liya',
      otherProviders: 'Provider liya',
      disconnect: 'Putusake',
      removeConfirm: provider => `Copot ${provider}?`,
      removeExternalGeneric: provider => `${provider} diatur dening CLI dhewe — copot saka kana.`,
      removeKeyManaged: provider => `${provider} disetel saka API key. Copot saka API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Putusake ${provider}? Iki bakal nglakokake "${command}" ing terminal kanggo mbusak kredensial.`,
      removeTerminalRunning: provider => `Nglakokake putusake ${provider} ing terminal…`,
      removedMessage: provider => `${provider} wis dicopot.`,
      failedRemove: provider => `Ora bisa nyopot ${provider}`
    },
    sessions: {
      loading: 'Ngrampungake sesi sing diarsipake…',
      archivedTitle: 'Sesi sing diarsipake',
      archivedIntro:
        'Obrolan sing diarsipake disumputake saka sidebar nanging tetep nyimpen kabeh pesen. Ctrl/⌘-klik obrolan ing sidebar kanggo ngarsipake.',
      emptyArchivedTitle: 'Ora ana sing diarsipake',
      emptyArchivedDesc: 'Arsipake obrolan kanggo nyumputake ing kene.',
      unarchive: 'Batal arsip',
      deletePermanently: 'Hapus permanen',
      restored: 'Dikembalikan',
      autoArchiveTitle: 'Arsip otomatis obrolan sing wis kadaluwarsa',
      autoArchiveDesc:
        'Arsip otomatis obrolan sing wis suwe ora diowahi. Obrolan sing dipin pin ora bakal diarsipake, lan ora ana sing dihapus — obrolan sing diarsipake mung dipindhah menyang kene.',
      autoArchiveDaysLabel: 'Arsipake sawise',
      autoArchiveDaysUnit: 'poé ora aktif',
      messages: count => `${count} pesen (${count === 1 ? 'message' : 'messages'})`,
      deleteConfirm: title => `Hapus "${title}" kanthi permanen? Ora bisa dibatalake.`,
      autoArchiveFailed: 'Ora bisa nganyari arsip otomatis',
      defaultDirTitle: 'Direktori proyek standar',
      defaultDirDesc:
        'Sesi anyar diwiwiti ing folder iki kajaba kowe milih liya. Yen ora disetel, direktori ngarep (home) sing dipigunakake.',
      defaultDirUpdated: 'Direktori proyek standar wis dianyari — wiwitna obrolan anyar (Ctrl/⌘+N) supaya ditrapake',
      defaultsTo: label => `Standar: ${label}.`,
      change: 'Ganti',
      choose: 'Pilih',
      clear: 'Kosongake',
      notSet: 'Durung disetel',
      failedLoad: 'Ora bisa ngemot sesi arsip',
      unarchiveFailed: 'Mbukak arsip gagal',
      deleteFailed: 'Mbusak gagal',
      updateDirFailed: 'Ora bisa nganyari direktori standar',
      clearDirFailed: 'Ora bisa ngosongake direktori standar'
    },
    toolsets: {
      noProviderOptions:
        'Set alat iki ora duwe pilihan panyedhiya — aktifake lan bakal bisa digunakake karo setelan saiki.',
      noProviders: 'Ora ana panyedhiya sing kasedhiya kanggo set alat iki saiki.',
      ready: 'Siap',
      needsSignIn: 'Butuh mlebu',
      needsSetup: 'Butuh setelan',
      openamerIncluded: 'Kaya kalebu langganan OpenAmer — mlebu menyang Portal OpenAmer kanggo ngaktifake.',
      openamerAuthNeededTitle: 'Mlebu menyang Portal OpenAmer',
      openamerAuthSignIn: 'Mlebu',
      openamerAuthDoneTitle: 'Portal OpenAmer nyambung',
      openamerAuthDoneMessage: 'Backend langganan sampeyan saiki aktif.',
      openamerAuthFailed: 'Mlebu menyang Portal OpenAmer ora rampung',
      noApiKeyRequired: 'Ora perlu kunci API.',
      postSetupInstalledHint: 'Dipasang. Ulangi setelan mung yen ana sing rusak.',
      postSetupRun: 'Jalankan setelan',
      postSetupRerun: 'Ulangi setelan',
      postSetupInstalled: 'Dipasang',
      postSetupRunning: 'Dipasang…',
      postSetupStarting: 'Dijalankan…',
      postSetupCompleteTitle: 'Setelan rampung',
      postSetupErrorTitle: 'Setelan rampung kanthi kesalahan',
      loadingConfig: 'Ngemot konfigurasi',
      savedTitle: 'Kredensial disimpen',
      savedMessage: key => `${key} wis dianyari.`,
      removedTitle: 'Kredensial dicopot',
      removedMessage: key => `${key} wis dicopot.`,
      failedSave: key => `Gagal nyimpen ${key}`,
      failedRemove: key => `Gagal nyopot ${key}`,
      failedReveal: key => `Gagal nuduhake ${key}`,
      removeConfirm: key => `Copot ${key} saka .env?`,
      set: 'Setel',
      notSet: 'Durung disetel',
      selectedTitle: 'Provider dipilih',
      selectedMessage: provider => `${provider} saiki aktif.`,
      failedSelect: provider => `Gagal milih ${provider}`,
      failedLoad: 'Konfigurasi piranti gagal dimuat',
      openamerAuthNeededMessage: provider =>
        `${provider} wis disimpen nanging ora bakal aktif nganti kowe mlebu menyang OpenAmer Portal.`,
      postSetupHint: step =>
        `Backend iki butuh instalasi sepisan (${step}). Mlaku ing mesin iki — bisa butuh sawetara menit.`,
      postSetupCompleteMessage: step => `${step} wis diinstal.`,
      postSetupErrorMessage: step => `Priksa log ${step}.`,
      postSetupFailed: step => `Gagal nglakokake setup ${step}`,
      webSearchActive: backend => `Golek: ${backend}`,
      webExtractActive: backend => `Ekstrak: ${backend}`,
      webCapabilityUnset: 'durung disetel',
      webUseForSearch: 'Gunakake kanggo Golek',
      webUseForExtract: 'Gunakake kanggo Ekstrak',
      webUsedForSearch: 'Backend golek',
      webUsedForExtract: 'Backend ekstrak',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} saiki nangani ${capability} web.`,
      failedSelectCapability: provider => `Gagal nyetel ${provider}`,
      loadingModels: 'Ngemot katalog model...',
      modelSectionTitle: 'Modhel',
      modelCount: count => `${count} modhel${count === 1 ? '' : 's'}`,
      modelInUse: 'Lagi dipigunakake',
      modelDefault: 'standar',
      modelInactiveHint: 'Pilih backend iki dhisik yen pengin ngganti model.',
      modelSelectedTitle: 'Model dipilih',
      modelSelectedMessage: model => `${model} ditrapake kanggo sesi anyar.`,
      failedSelectModel: model => `Gagal milih ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend eksekusi',
        loading: 'Mriksa backend eksekusi…',
        failedLoad: 'Ora bisa ngemot backend terminal',
        ready: 'Siyap',
        needsSetup: 'Butuh setup',
        unavailable: 'Ora kasedhiya',
        inUse: 'Lagi dipigunakake',
        selectedTitle: 'Backend dipilih',
        selectedMessage: backend => `Perintah terminal saiki mlaku liwat ${backend}. Ditrapake kanggo sesi anyar.`,
        failedSelect: backend => `Gagal milih ${backend}`,
        needsSetupHint: 'Kowe bisa milih backend iki saiki — perintah bakal gagal nganti setup rampung.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    envActions: {
      actionsFor: label => `Tumindak kanggo ${label}`,
      credentialActions: 'Tumindak kredensial',
      manageInKeys: 'Atur ing API Keys',
      docs: 'Dok',
      hideValue: 'Ndhelikake nilai',
      revealValue: 'Tampilake nilai',
      replace: 'Ganti',
      set: 'Setel',
      clear: 'Kosongake'
    },
    keys: {
      loading: 'Ngemot API key lan kredensial...',
      failedLoad: 'API key gagal dimuat',
      empty: 'Durung ana sing disetel ing kategori iki.'
    },
    customEndpoints: {
      title: 'Titik Pungkasan Kustom',
      delete: 'Busak titik pungkasan',
      emptyTitle: 'Ora ana titik pungkasan kustom',
      emptyDesc: 'Tambahake titik pungkasan sing kompatibel karo OpenAI ing ngisor iki.',
      providerId: 'ID Panyedhiya',
      endpointUrl: 'URL Titik Pungkasan',
      defaultModel: 'Model Standar',
      apiKey: 'Kunci API',
      useForNewChats: 'Gunakake kanggo obrolan anyar',
      discover: 'Temokake model',
      newEndpoint: 'Endpoint anyar'
    },
    computerUse: {
      checking: 'Mriksa status Panggunaan Komputer…',
      installHint: 'Instal backend cua-driver ing ngisor iki kanggo ngendhalikake mesin iki.',
      screenRecording: 'Rekaman Layar',
      driverHealth: 'Kesehatan driver',
      ready: 'Panggunaan Komputer wis siyap. Jaluk agen njupuk aplikasi lan ngeklik.'
    },
    uninstall: {
      dangerZone: 'Zona bebaya',
      confirm: 'Konfirmasi copot instalasi',
      action: 'Copot instalasi OpenAmer',
      guiTitle: 'Copot instalasi mung Chat GUI',
      guiDesc: 'Buang aplikasi desktop iki. Agen OpenAmer, konfigurasi, lan obrolan sampeyan tetep kabeh.',
      guiConsequence: 'Chat GUI desktop (aplikasi iki lan datane)',
      liteTitle: 'Copot instalasi GUI + agen, simpen dataku',
      liteDesc:
        'Buang aplikasi lan agen OpenAmer, nanging simpen konfigurasi, obrolan, lan rahasia kanggo instal maneh ing mangsa ngarep.',
      liteConsequence: 'Chat GUI lan agen OpenAmer (konfigurasi, obrolan, lan rahasia disimpen)',
      fullTitle: 'Copot instalasi kabeh',
      fullDesc: 'Buang aplikasi, agen, lan kabeh data pangguna - konfigurasi, obrolan, tugas terjadwal, rahasia, log.',
      fullConsequence: 'KABEH - Chat GUI, agen OpenAmer, lan kabeh konfigurasi, obrolan, rahasia, lan log sampeyan'
    },
    billingUi: {
      threshold: 'Ambang',
      thresholdAria: 'Ambang isi ulang otomatis',
      reloadTo: 'Isi ulang nganti',
      reloadToAria: 'Jumlah target isi ulang otomatis',
      turnOffQuestion: 'Mateni isi ulang otomatis?',
      turnOff: 'Mateni',
      disable: 'Pateni',
      openVerification: 'Bukak kaca verifikasi',
      dismiss: 'Tutup',
      waiting: 'Ngenteni link verifikasi…',
      verifyToContinue: 'Verifikasi kanggo nerusake',
      openPortal: 'Bukak portal',
      currentPlan: 'Paket saiki',
      scheduled: 'Dijadwalake',
      downgrade: 'Turunake paket',
      backToBilling: 'Bali menyang tagihan',
      plans: 'Paket',
      noPlans: 'Ora ana paket sing bisa diganti saiki.',
      tryAgain: 'Coba maneh'
    },
    memoryProvider: {
      loadFailed: error => `Setelan panyedhiya memori gagal dimuat: ${error}`,
      retry: 'Coba maneh',
      loading: 'Ngemot setelan panyedhiya memori...',
      settingsTitle: label => `Setelan ${label}`,
      pillSet: label => `${label} disetel`,
      pillUnset: label => `${label} durung disetel`,
      fullConfig: 'Konfigurasi lengkap…'
    }
  },
  skills: {
    tabSkills: 'Ketrampilan',
    tabToolsets: 'Piranti',
    tabHub: 'Telusuri Hub',
    all: 'Kabeh',
    searchSkills: 'Golek ketrampilan...',
    searchToolsets: 'Golek piranti...',
    refresh: 'Muat ulang ketrampilan',
    refreshing: 'Muat ulang ketrampilan...',
    loading: 'Muat kemampuan...',
    noSkillsTitle: 'Ora ana ketrampilan ditemokake',
    noSkillsDesc: 'Coba telusuran luwih jembar utawa kategori sing beda.',
    noToolsetsTitle: 'Ora ana set piranti ditemokake',
    noToolsetsDesc: 'Coba query telusuran luwih jembar.',
    noDescription: 'Ora ana deskripsi.',
    configured: 'Dikonfigurasi',
    needsKeys: 'Butuh kunci',
    visionModelHint:
      'Vision nggunakake konfigurasi model tambahan sampeyan — model sing bisa ngolah gambar dipilih ing kono, dudu per-pengguna ing kene.',
    visionModelLink: 'Pilih model vision ing Setelan → Model',
    skillsLoadFailed: 'Ketrampilan gagal dimuat',
    skillArchivedTitle: 'Ketrampilan arsip',
    skillArchivedMessage: 'Bisa dipulihake liwat openamer curator restore.',
    hub: {
      searchPlaceholder: 'Golek hub ketrampilan',
      search: 'Golek',
      searching: 'Nggolek...',
      connectingHubs: 'Nyambung menyang hub ketrampilan...',
      connectedHubs: 'Hub sing disambungake:',
      featured: 'Ketrampilan unggulan',
      landingHint:
        'Golek hub kanggo nliti ketrampilan sing bisa dipasang saka indeks resmi, GitHub, lan sumber komunitas.',
      noResults: 'Ora ana ketrampilan sing cocog ing hub.',
      installed: 'Dipasang',
      install: 'Pasang',
      installing: 'Nglakokake pemasangan...',
      uninstall: 'Copot',
      uninstalling: 'Nglakokake copot...',
      updateAll: 'Nganyari sing dipasang',
      updating: 'Nganyari...',
      preview: 'Pratinjau',
      scan: 'Pindai',
      scanning: 'Nglakokake pindai...',
      close: 'Tutup',
      files: 'Berkas',
      noReadme: 'Skill iki ora duwe preview SKILL.md.',
      trust: {
        builtin: 'bawaan',
        trusted: 'dipercaya',
        community: 'komunitas'
      },
      verdictSafe: 'aman',
      verdictCaution: 'waspada',
      verdictDangerous: 'bahaya',
      policyAllow: 'Pasang diijini',
      policyAsk: 'Tinjau sadurunge pasang',
      policyBlock: 'Pasang diblokir dening kebijakan',
      noFindings: 'Ora ana temuan keamanan.',
      updateStarted: 'Nganyari skill sing wis dipasang...',
      actionFailed: 'Aksi skill gagal',
      actionLog: 'Log aksi',
      loadFailed: 'Skill hub gagal dimuat',
      previewFailed: 'Preview skill gagal',
      scanFailed: 'Pemeriksaan keamanan gagal',
      searchFailed: 'Pencarian hub gagal',
      resultCount: (count, ms) => `${count} asil${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Entek wektu: ${sources}`,
      findings: count => `${count} temuan${count === 1 ? '' : 's'}`,
      installStarted: name => `Nginstal ${name}...`,
      uninstallStarted: name => `Nyopot instalasi ${name}...`
    },
    toolsetsRefreshFailed: 'Toolsets gagal nganyari',
    skillEnabled: 'Skill aktif',
    skillDisabled: 'Skill nonaktif',
    toolsetEnabled: 'Toolset aktif',
    toolsetDisabled: 'Toolset nonaktif',
    sortMostUsed: 'Paling sering',
    sortMostUsedDesc: '↓ Paling sering',
    sortLeastUsedAsc: '↑ Paling jarang',
    enableAll: 'Aktifake kabeh',
    disableAll: 'Nonaktifake kabeh',
    disableUnused: 'Nonaktifake sing ora dipakai',
    bulkNoChange: 'Ora ana sing diowahi.',
    provenance: {
      agent: 'Dikembangake',
      bundled: 'Bawaan',
      hub: 'Pusat'
    },
    changesApplyNewSessions: 'Perubahan diterapake ing sesi anyar.',
    skillUpdated: 'Skill dianyari',
    edit: 'Sunting',
    archive: 'Arsip',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolset diuripake`,
    configureToolset: label => `Setel ${label}`,
    toggleToolset: label => `Uripake utawa pateni toolset ${label}`,
    appliesToNewSessions: name => `${name} ditrapake kanggo sesi anyar.`,
    failedToUpdate: name => `Gagal nganyari ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} dianyari kanggo sesi anyar.`,
    usageCount: count => `dipigunakake ${count}×`,
    emptyNoneFound: noun => `Ora ana ${noun} sing ditemokake`,
    emptyNothingMatches: query => `Ora ana sing cocog karo “${query}”.`,
    emptyNoneAvailable: noun => `Durung ana ${noun} sing kasedhiya.`,
    tabPlugins: 'Plugin',
    searchPlugins: 'Golek plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Ora ana plugin ditemokake',
    pluginsEmptyDesc: 'Pasang siji saka repositori Git ing ndhuwur — plugin agen tetep ora aktif nganti diaktifake.',
    pluginsNoMatch: 'Ora ana plugin sing cocog karo telusuran iki',
    pluginsLoadFailed: 'Ora bisa muat plugin',
    pluginsInstall: 'Pasang',
    pluginsInstallOk: name => `Plugin "${name}" dipasang`,
    pluginsInstallFailed: 'Pasang gagal',
    pluginsInstallPlaceholder: 'owner/repo utawa https://github.com/owner/repo',
    pluginsRescan: 'Scan ulang',
    pluginsRescanFailed: 'Scan ulang gagal',
    pluginsStatusDisabled: 'nonaktif',
    pluginsStatusEnabled: 'aktif',
    pluginsSearchFailed: 'Gagal goleki GitHub',
    pluginsDiscoverAction: query => `Golek GitHub kanggo "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositori sing ditandhani openamer-plugin kanggo "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ora ana ing GitHub kanggo "${query}" — telusuran mung nemokake repositori sing duwe topik openamer-plugin, lan telusuran GitHub tanpa otentikasi dibatesi. Pasang owner/repo sing tepat ing ndhuwur tinimbang.`,
    pluginsStatusInactive: 'ora aktif',
    pluginsToggleFailed: 'Ora bisa ngganti status plugin'
  },
  starmap: {
    title: 'Grafik Memori',
    close: 'Tutup grafik memori',
    refresh: 'Muat ulang',
    memory: 'Memori',
    filterAll: 'Kabeh',
    filterUsed: 'Digunakake',
    filterLearned: 'Dijupuk',
    viewGraph: 'Grafik',
    loadFailed: 'Ora bisa muat grafik memori',
    loading: 'Muat…',
    emptyTitle: 'Durung ana sing dipelajari',
    emptyDesc: 'Nalika OpenAmer ngembangake katrampilan lan memori kanggo karya sampeyan, padha katon ing kene.',
    share: 'Bagikan peta',
    shareHint:
      'Salin kode kanggo nuduhake peta iki, utawa tempel siji kanggo muat. Iku mung kalebu tata letak, ora kalebu memori utawa teks katrampilan sampeyan.',
    shareTitle: 'Impor / Ekspor peta',
    sharePlaceholder: 'Tempel kode peta…',
    copy: 'Salin kode peta',
    copied: 'Sampun disalin!',
    importMap: 'Impor peta',
    importBtn: 'Muat',
    subtitle: (nodes, clusters) => `${nodes} skill ing ${clusters} kategori`,
    importEmpty: 'Tempelake kode peta kanggo memuat.',
    importSuccess: nodes => `Peta dimuat kanthi ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'peta diimpor',
    resetToMine: 'Bali menyang petaku'
  },
  commandCenter: {
    generatePet: {
      title: 'Nggawe kewan',
      placeholder: 'Jelasake kewan kanggo ngasilake…',
      promptHint: 'Ketik deskripsi, banjur pencet Enter kanggo nyusun paparan papat.',
      readyHint: 'Pencet Enter kanggo nyusun paparan papat saka deskripsi sampeyan.',
      generate: 'Nggawe',
      generating: 'Nggawe…',
      retry: 'Coba maneh',
      hatch: 'Nglairake',
      spawning: 'Nglairake…',
      hatching: 'Nglairake kewan sampeyan…',
      hatchingSub: 'Nggawe urip…',
      hatched: 'Iku wis nglairake!',
      hatchComposing: 'Nggabungake…',
      hatchSaving: 'Mendekati…',
      namePlaceholder: 'Jenengake kewan sampeyan',
      staleBackend: 'Nganyari OpenAmer kanggo ngasilake kewan.',
      backgroundHint: 'Sampeyan bisa nutup iki — OpenAmer bakal ngandhani nalika rampung.',
      slowProviderHint: 'Iki bisa njupuk sawetara menit',
      remixConfirmTitle: 'Remix tampilan iki?',
      remixConfirmBody: 'Iki ngasilake draf anyar nganggo iki minangka wiwitan. Bisa njupuk sawetara menit.',
      genericError: 'Gagal ngasilake — coba maneh utawa pilih saran.',
      referenceImageTooLarge: 'Gambar referensi terlalu gedhe. Gunakake sing kurang saka 16 MB.',
      referenceImageInvalid: 'Ora bisa maca gambar referensi kasebut. Coba PNG, JPG, WebP, utawa GIF.',
      adopt: 'Nampa',
      startOver: 'Miwi maneh',
      hatchRow: (_state, done, total) => `Nggawe sketsa frame ${done} saka ${total}…`,
      remix: 'Gawe variasi'
    },
    installTheme: {
      title: 'Pasang tema…',
      pageTitle: 'Pasang tema',
      placeholder: 'Golek Marketplace VS Code…',
      loading: 'Nggolek Marketplace…',
      error: 'Ora bisa nyambung menyang Marketplace.',
      empty: 'Ora ana tema sing cocog.',
      install: 'Pasang',
      installing: 'Nginstal…',
      installed: 'Pasang',
      installs: count => `${count} instal`
    },
    settingsFields: 'Kolom setelan',
    mcpServers: 'Server MCP',
    archivedChats: 'Chat arsip',
    sections: {
      maintenance: 'Perawatan',
      sessions: 'Sesi',
      system: 'Sistem',
      usage: 'Panggunaan'
    },
    close: 'Tutup pusat perintah',
    paletteTitle: 'Palet perintah',
    back: 'Balik',
    searchPlaceholder: 'Golek sesi, tampilan, lan tumindak',
    goTo: 'Menyang',
    goToSession: 'Menyang sesi',
    branches: 'Branch',
    commands: 'Perintah',
    startInBranch: branch => `Obrolan anyar ing ${branch}`,
    commandCenter: 'Pusat Perintah',
    appearance: 'Tampilan',
    settings: 'Setelan',
    changeTheme: 'Ganti tema',
    changeColorMode: 'Ganti mode warna…',
    pets: {
      title: 'Pet',
      placeholder: 'Golek pet…',
      loading: 'Ngemot galeri petdex…',
      error: 'Ora bisa nyedhaki galeri petdex.',
      staleBackend: 'Restart OpenAmer supaya bisa nganggo pet — backend iki luwih lawas tinimbang fitur kasebut.',
      empty: 'Ora ana pet sing cocog.',
      turnOff: 'Pateni',
      turnOn: 'Uripake',
      installed: 'Kepasang',
      generatedTag: 'Digawe',
      adoptFailed: 'Ora bisa ngangkat pet kasebut.',
      toggleFailed: 'Ora bisa ngowahi pet.',
      noneAvailable: 'Ora ana pet sing kasedhiya — pilih siji ing ngisor iki kanggo nginstal.'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, cadangan, kurator, lan data memori',
      sessions: 'Golek lan atur sesi',
      system: 'Status, log, lan tumindak sistem',
      usage: 'Token, biaya, lan aktivitas skill sajrone wektu'
    },
    nav: {
      newChat: {
        title: 'Sesi anyar',
        detail: 'Miwiti sesi anyar'
      },
      settings: {
        title: 'Setelan',
        detail: 'Setel OpenAmer desktop'
      },
      skills: {
        title: 'Kapabilitas',
        detail: 'Skill, piranti, lan server MCP'
      },
      messaging: {
        title: 'Olah pesen',
        detail: 'Setel Telegram, Slack, Discord, lan liya-liyane'
      },
      artifacts: {
        title: 'Artefak',
        detail: 'Deleng asil sing digawe'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesi',
        detail: 'Golek, sematake, lan atur sesi'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Status gateway, log, restart/update'
      },
      usage: {
        title: 'Panel panggunaan',
        detail: 'Token, biaya, lan aktivitas skill'
      }
    },
    providerNavigate: 'Navigasi',
    providerSessions: 'Sesi',
    refresh: 'Anyari',
    refreshing: 'Ngayari...',
    noResults: 'Ora ana asil sing cocog.',
    pinSession: 'Sematake sesi',
    unpinSession: 'Copot sematan sesi',
    exportSession: 'Ekspor sesi',
    deleteSession: 'Hapus sesi',
    noSessions: 'Durung ana sesi.',
    gatewayRunning: 'Gateway olah pesen mlaku',
    gatewayStopped: 'Gateway olah pesen mandheg',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesi aktif ${count}`,
    restartGateway: 'Wiwitna maneh gateway',
    gatewayRestartFailed: 'Restart gateway gagal.',
    updateOpenAmer: 'Anyari OpenAmer',
    actionRunning: 'mlaku',
    actionDone: 'rampung',
    actionFailed: 'gagal',
    actionStartedWaiting: 'Tumindak diwiwiti, ngenteni status...',
    loadingStatus: 'Ngemot status...',
    recentLogs: 'Log pungkasan',
    noLogs: 'Durung ana log sing dimuat.',
    days: count => `${count} d`,
    statSessions: 'Sesi',
    statApiCalls: 'Panggilan API',
    statTokens: 'Token mlebu/metu',
    statCost: 'Perk. biaya',
    actualCost: cost => `nyata ${cost}`,
    loadingUsage: 'Ngemot panggunaan...',
    noUsage: period => `Ora ana panggunaan sajrone ${period} dina pungkasan.`,
    retry: 'Coba maneh',
    dailyTokens: 'Token saben dina',
    input: 'mlebu',
    output: 'metu',
    noDailyActivity: 'Ora ana aktivitas saben dina.',
    topModels: 'Model paling akeh',
    noModelUsage: 'Durung ana panggunaan model.',
    topSkills: 'Skill paling akeh',
    noSkillActivity: 'Durung ana aktivitas skill.',
    actions: count => `${count} tumindak`,
    logFile: 'File log',
    logLevel: 'Tingkat',
    logSearchPlaceholder: 'Saring baris log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Lakokake doctor',
      doctorDesc: 'Priksa kesehatan instalasi, konfigurasi, lan provider',
      securityAudit: 'Audit keamanan',
      securityAuditDesc: 'Pindai konfigurasi lan skill kanggo setelan sing mbebayani',
      backup: 'Gawe cadangan',
      backupDesc: 'Zip konfigurasi, memori, skill, lan sesi',
      debugShare: 'Ngedum debug',
      debugShareDesc: 'Unggah laporan sing wis disunting + log, entuk pranala kanggo dibagi (mbusak dhewe ing 6 jam)',
      debugShareRunning: 'Ngunggah laporan debug...',
      debugShareLinks: 'Pranala kanggo dibagi',
      debugShareFailed: 'Debug share gagal',
      copyLink: 'Salin pranala',
      linkCopied: 'Pranala disalin',
      curator: 'Kurator skill',
      curatorDesc: 'Review latar sing ngarsipake skill lawas gawean agen',
      curatorPaused: 'Mandheg sedhela',
      curatorActive: 'Aktif',
      curatorDisabled: 'Dipateni',
      curatorLastRun: when => `Pungkasan mlaku ${when}`,
      curatorNeverRan: 'Durung tau mlaku',
      pause: 'Mandhegake',
      resume: 'Terusake',
      runNow: 'Lakokake saiki',
      memoryData: 'Data memori',
      memoryDataDesc: 'File memori bawaan sing disuntikake ing saben sesi',
      memoryProvider: name => `Provider aktif: ${name}`,
      builtinMemory: 'bawaan',
      memoryFile: 'Memori agen (MEMORY.md)',
      userFile: 'Profil panganggo (USER.md)',
      bytes: size => size,
      empty: 'kosong',
      resetMemory: 'Reset memori',
      resetUser: 'Reset profil',
      resetAll: 'Reset loro-lorone',
      resetConfirm: target => `Hapus ${target}? Ora bisa dibatalake.`,
      resetDone: files => `${files} wis dihapus.`,
      resetFailed: 'Reset memori gagal',
      actionStarted: name => `${name} diwiwiti — ngintip log...`,
      actionFailed: name => `${name} gagal diwiwiti`,
      running: 'Mlaku...',
      viewLog: 'Log tumindak'
    }
  },
  webhooks: {
    deliverOptions: {
      github_comment: 'Komentar GitHub',
      log: 'Cathetan',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imèl'
    },
    search: 'Telusuri webhook...',
    loading: 'Loading webhook...',
    loadFailed: 'Webhook gagal dimuat',
    hint: 'Perubahan langganan langsung dimuat maneh nalika receiver mlaku. Langganan sing dinonaktifake nolak event sing masuk.',
    subscriptions: (count: number) => `Langganan (${count})`,
    empty: 'Durung ana langganan webhook.',
    disabledTitle: 'Panampa webhook dipateni',
    disabledBody:
      'Webhook iku platform gateway dhewe. Uripake ing kene supaya bisa nampa acara HTTP sing mlebu; saluran obrolan mung perlu yen langganan ngirim menyang Telegram, Discord, Slack, utawa saluran liya.',
    enable: 'Uripake webhook',
    enabling: 'Nguripake...',
    enabled: (name: string) => `Diuripake: "${name}"`,
    disabled: (name: string) => `Dipateni: "${name}"`,
    enableRow: 'Uripake',
    disableRow: 'Pateni',
    delete: 'Hapus',
    deleting: 'Mbusak...',
    deleted: 'Webhook wis dihapus',
    deleteTitle: 'Hapus webhook',
    deleteDescPrefix: 'Iki bakal mbusak kanthi permanen ',
    deleteDescSuffix: '. Ora bisa dibatalake.',
    deleteFailed: (name: string) => `Gagal mbusak "${name}"`,
    toggleFailed: (name: string) => `Gagal nganyari "${name}"`,
    newSubscription: 'Langganan anyar',
    restarting: 'Gateway lagi restart...',
    restartNeeded: 'Webhook wis diuripake, nanging gateway isih kudu di-restart sadurunge panampa bisa urip.',
    restartGateway: 'Wiwitna maneh gateway',
    restartingGateway: 'Lagi restart...',
    restartFailed: (detail: string) => `Restart gateway gagal${detail}`,
    enabledRestarting: 'Webhook diuripake; gateway lagi restart...',
    all: '(kabeh)',
    deliverOnly: 'mung ngirim',
    createdTitle: 'Langganan digawe',
    createdSecretHint: 'Salin secret saiki — mung ditampilake sepisan.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Secret (mung ditampilake sepisan)',
    done: 'Rampung',
    fieldName: 'Jeneng',
    fieldNamePlaceholder: 'contone github-push',
    fieldDescription: 'Katrangan',
    fieldDescriptionPlaceholder: 'Apa sing ditindakake webhook iki (opsional)',
    fieldEvents: 'Acara',
    fieldEventsPlaceholder: 'dipisah koma, cobaake kosong kanggo kabeh',
    fieldSkills: 'Skill',
    fieldSkillsPlaceholder: 'jeneng skill dipisah koma (opsional)',
    fieldDeliver: 'Kirim menyang',
    fieldDeliverOnly: 'Kirim payload wae',
    fieldPrompt: 'Pitutur',
    fieldPromptPlaceholder: 'Pandhuan kanggo agen nalika webhook iki murup (opsional)',
    nameRequired: 'Jeneng dibutuhake',
    create: 'Gawe',
    creating: 'Nggawe...',
    created: 'Wis digawe',
    createFailed: (detail: string) => `Gagal nggawe: ${detail}`,
    copy: 'Salin'
  },
  profiles: {
    close: 'Tutup profil',
    nameHint: 'Huruf cilik, angka, -, _. Kudu diwiwiti huruf utawa angka.',
    title: 'Profil',
    search: 'Golek profil...',
    loading: 'Ngundhuh profil...',
    newProfile: 'Profil anyar',
    allProfiles: 'Kabeh profil',
    showAllProfiles: 'Tampilake kabeh profil',
    manageProfiles: 'Atur profil…',
    color: 'Warna…',
    autoColor: 'Otomatis',
    noProfiles: 'Durung ana profil.',
    selectPrompt: 'Pilih profil kanggo ndeleng rincian.',
    refresh: 'Nganyari profil',
    refreshing: 'Nganyari profil...',
    default: 'baku',
    env: 'lingkungan',
    defaultBadge: 'Baku',
    rename: 'Ganti jeneng',
    count: count => `${count} profil (${count === 1 ? 'profile' : 'profiles'})`,
    switchToProfile: name => `Pindhah menyang ${name}`,
    actionsFor: name => `Tumindak kanggo ${name}`,
    colorFor: name => `Werna kanggo ${name}`,
    setColor: color => `Setel werna ${color}`,
    skills: count => `${count} skill (${count === 1 ? 'skill' : 'skills'})`,
    renameMenu: 'Ganti jeneng…',
    editSoul: 'Sunting SOUL.md…',
    copySetup: 'Salin setup',
    copying: 'Nyalin...',
    modelLabel: 'Modhel',
    skillsLabel: 'Skill',
    notSet: 'Durung disetel',
    soulDesc: 'System prompt lan instruksi persona sing wis dipasang ing profil iki.',
    soulOptional: 'opsional',
    soulPlaceholder: mode => `System prompt / persona kanggo profil iki.
Kosongake kanggo njaga standar ${mode}.`,
    soulPlaceholderCloned: 'kloningan',
    soulPlaceholderEmpty: 'kosong',
    unsavedChanges: 'Owah-owahan durung disimpen',
    loadingSoul: 'Ngemot SOUL.md...',
    emptySoul: 'SOUL.md kosong — wiwitna nulis persona...',
    saving: 'Nyimpen...',
    saveSoul: 'Simpen SOUL.md',
    deleteTitle: 'Hapus profil?',
    deleteDescPrefix: 'Iki bakal mbusak ',
    deleteDescMid: ' lan mbusak ',
    deleteDescSuffix: ' direktorine. Ora bisa dibatalake.',
    deleting: 'Mbusak...',
    createDesc: 'Profil iku lingkungan OpenAmer sing mandhiri: konfigurasi, skill, lan SOUL.md sing kapisah.',
    nameLabel: 'Jeneng',
    cloneFrom: 'Kloning saka',
    cloneFromNone: 'Ora ana (kosong)',
    cloneFromDesc: 'Nyalin konfigurasi, skill, lan SOUL.md saka profil sumber sing dipilih.',
    cloneFromDefault: 'Kloning saka standar',
    cloneFromDefaultDesc: 'Nyalin konfigurasi, skill, lan SOUL.md saka profil standarmu.',
    invalidName: hint => `Jeneng ora sah. ${hint}`,
    nameRequired: 'Jeneng kudu diisi.',
    creating: 'Nggawe...',
    createAction: 'Gawe profil',
    renameTitle: 'Ganti jeneng profil',
    renameDescPrefix: 'Ngganti jeneng bakal nganyari direktori profil lan skrip wrapper ing ',
    renameDescSuffix: '.',
    newNameLabel: 'Jeneng anyar',
    renaming: 'Ngganti jeneng...',
    created: 'Profil digawe',
    renamed: 'Profil diganti jenenge',
    deleted: 'Profil dihapus',
    setupCopied: 'Perintah setup disalin',
    soulSaved: 'SOUL.md disimpen',
    failedLoad: 'Gagal ngemot profil',
    failedDelete: 'Gagal mbusak profil',
    failedCopy: 'Gagal nyalin perintah setup',
    failedLoadSoul: 'Gagal ngemot SOUL.md',
    failedSaveSoul: 'Gagal nyimpen SOUL.md',
    failedCreate: 'Gagal nggawe profil',
    failedRename: 'Gagal ngganti jeneng profil'
  },
  artifacts: {
    colLocationDefault: 'Lokasi',
    colSession: 'Sesi',
    kindImage: 'Gambar',
    kindFile: 'Berkas',
    kindLink: 'Tautan',
    chat: 'Obrolan',
    copyUrl: 'Salin URL',
    copyPath: 'Salin jalur',
    search: 'Golek artefak...',
    refresh: 'Anyari artefak',
    refreshing: 'Ngayari artefak',
    indexing: 'Ngindeks artefak sesi pungkasan',
    tabAll: 'Kabeh',
    tabImages: 'Gambar',
    tabFiles: 'File',
    tabLinks: 'Pranala',
    noArtifactsTitle: 'Ora ana artefak',
    noArtifactsDesc: 'Gambar lan file sing digawe bakal katon ing kene nalika sesi ngasilake.',
    failedLoad: 'Artefak gagal dimuat',
    openFailed: 'Mbukak gagal',
    itemsImage: 'gambar',
    itemsLink: 'pranala',
    itemsFile: 'file',
    itemsGeneric: 'item',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} saka ${total}`,
    goToPage: (itemLabel, page) => `Menyang kaca ${itemLabel} ${page}`,
    colTitleLink: 'Judhul pranala',
    colTitleFile: 'Jeneng',
    colTitleDefault: 'Judhul / jeneng',
    colLocationLink: 'URL',
    colLocationFile: 'Lokasi'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesi anyar',
      skills: 'Kemampuan',
      messaging: 'Pesan',
      artifacts: 'Artefak'
    },
    searchAria: 'Golek sesi',
    searchPlaceholder: 'Golek sesi…',
    clearSearch: 'Bersihake',
    results: 'Hasil',
    pinned: 'Pin',
    sessions: 'Sesi',
    cronJobs: 'Tugas Cron',
    groupAriaGrouped: 'Tampilake sesi minangka siji dhaptar',
    projects: {
      newButton: 'Proyek anyar',
      createTitle: 'Proyek anyar',
      createDesc: 'Weneksa jeneng ruang kerja lan nambahake siji utawa luwih folder.',
      renameTitle: 'Ganti jeneng proyek',
      addFolderTitle: 'Tambah folder',
      namePlaceholder: 'contone: Skunkworks',
      foldersLabel: 'Folder',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Iki proyek babagan apa? (disimpen ing `IDEA.md`)',
      ideaGenerate: 'Ngasilake ide',
      ideaGenerating: 'Ngasilake…',
      ideaShuffle: 'Acak templat',
      noFolders: 'Belum ana folder sing ditambah.',
      addFolder: 'Tambah folder',
      primaryBadge: 'utama',
      removeFolder: 'Buang',
      create: 'Nggawe',
      menu: 'Tindakan proyek',
      menuRename: 'Ganti jeneng',
      menuAppearance: 'Tampilan',
      noColor: 'Warna ora ana',
      menuAddFolder: 'Tambah folder',
      menuSetActive: 'Jadi aktif',
      menuDelete: 'Hapus',
      reveal: 'Tampilake ing folder',
      copyPath: 'Salin path',
      removeFromSidebar: 'Sembunyikan saka sidebar',
      createFailed: 'Ora bisa nggawe proyek',
      staleBackend:
        'Anyarake backend OpenAmer kanggo nggawe proyek — backendmu lawas Dibanding app desktop iki (Setelan → Nganyaran → Backend).',
      deleteConfirm:
        'Iki mbusak proyek sing wis disimpen saka OpenAmer. File, repositori git, lan worktree tetep ora kepentuh.',
      startWork: 'Worktree anyar',
      newWorktreeTitle: 'Worktree anyar',
      newWorktreeDesc: 'Weneksa jeneng cabang kanggo worktree iki.',
      branchPlaceholder: 'contone: my-feature',
      baseBranchPlaceholder: 'Cari cabang…',
      baseBranchNone: 'Ora ana cabang sing ketemu',
      startWorkFailed: 'Ora bisa nggawe worktree',
      convertBranch: 'Konversi cabang…',
      convertBranchTitle: 'Konversi cabang',
      convertBranchDesc: 'Buka cabang sing wis dicek, utawa nggawe worktree kanggo cabang sing bebas.',
      sectionLabel: 'Proyek',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      convertBranchPlaceholder: 'Golek branch…',
      convertBranchInstead: 'Ngowahi branch sing wis ana',
      branchOpenExisting: 'bukak',
      branchSwitchHome: 'pindhah ngarep',
      branchCreateWorktree: 'worktree anyar',
      branchesLoading: 'Ngemot branch…',
      noBranches: 'Ora ana branch',
      removeWorktree: 'Copot worktree',
      removeWorktreeFailed: 'Ora bisa nyopot worktree (isih ana owah-owahan sing durung di-commit?)',
      removeWorktreeConfirm:
        'Copot saka git (direktori worktree dibusak; branche tetep), utawa mung ndhelikake lane saka sidebar lan ninggalake worktree ing disk.',
      removeWorktreeDirty:
        'Worktree iki isih duwe owah-owahan sing durung di-commit. Copot kanthi paksa (owah-owahan kasebut dibuwang), utawa mung ndhelikake lane lan tetep ana ing disk.',
      forceRemove: 'Copot kanthi paksa',
      enter: label => `Bukak ${label}`,
      reorder: label => `Atur urutan ${label}`,
      toggle: label => `Uripake utawa pateni sesi ${label}`,
      back: 'Kabeh proyek'
    },
    noMatch: query => `Ora ana sesi sing cocog karo “${query}”.`,
    groupAriaUngrouped: 'Klompokake sesi miturut workspace',
    showProjects: 'Tampilake proyek',
    showSessions: 'Tampilake sesi',
    groupTitleGrouped: 'Copot klompok sesi',
    groupTitleUngrouped: 'Klompokake miturut workspace',
    allPinned: 'Kabeh ing kene wis disematake. Copot sematan obrolan supaya katon ing dhaptar pungkasan.',
    shiftClickHint: 'Shift-klik obrolan kanggo nyematake',
    noWorkspace: 'Ora ana workspace',
    noProject: 'Ora ana proyek',
    projectEmpty: 'Durung ana sesi',
    noSessions: 'Durung ana sesi',
    newSessionIn: label => `Sesi anyar ing ${label}`,
    showMoreIn: (count, label) => `Tampilake ${count} maneh ing ${label}`,
    loading: 'Ngemot…',
    loadMore: 'Muat luwih akeh',
    loadCount: step => `Muat ${step} maneh`,
    row: {
      pin: 'Sematake',
      unpin: 'Copot sematan',
      copyId: 'Salin ID',
      export: 'Ekspor',
      branchFrom: 'Gawe branch',
      rename: 'Ganti jeneng',
      archive: 'Arsip',
      newWindow: 'Jendhela anyar',
      hideTabBar: 'Ndhelikake bar tab',
      openInNewTab: 'Bukak ing tab anyar',
      openInSplit: 'Bukak ing pamisah',
      copyIdFailed: 'Ora bisa nyalin ID sesi',
      actionsFor: title => `Tumindak kanggo ${title}`,
      sessionActions: 'Tumindak sesi',
      sessionRunning: 'Sesi mlaku',
      needsInput: 'Butuh input saka kowe',
      waitingForAnswer: 'Ngenteni wangsulanmu',
      finishedUnread: 'Rampung — durung diwaca',
      backgroundRunning: 'Tugas latar mlaku',
      handoffOrigin: platform => `Dialihake saka ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Jeneng wis diganti',
      renameFailed: 'Ganti jeneng gagal',
      renameTitle: 'Ganti jeneng sesi',
      renameDesc: 'Wenehi judhul sing gampang dieling-eling kanggo obrolan iki. Kosongake yen pengin mbusak.',
      untitledPlaceholder: 'Sesi tanpa judhul',
      untitledChat: id => `Obrolan ${id}`,
      ageNow: 'saiki',
      ageDay: 'd',
      ageHour: 'j',
      ageMin: 'mnt'
    },
    dateDivider: {
      today: 'Mau esuk iki',
      yesterday: 'Wingi',
      thisWeek: 'Awal minggu iki',
      lastWeek: 'Minggu wingi',
      thisMonth: 'Awal wulan iki'
    }
  },
  composer: {
    queueStuckTitle: 'Pesan antrian ora dikirim',
    queueStuckBody: 'Pindhah antrian terus gagal dikirim. Isih ana ing antrian — coba kirim maneh.',
    previewUnavailable: 'Pratinjau ora kasedhiya',
    dictating: 'Ngritik',
    preparingAudio: 'Nyiyapake audio',
    speakingResponse: 'Ngomong wangsulan',
    readingAloud: 'Maca kanthi swara',
    themeSuggestions: 'Saran tema desktop',
    noMatchingThemes: 'Ora ana tema sing cocog.',
    themeTryPre: 'Coba',
    themeTryPost: '.',
    attachLabel: 'Lampirake',
    files: 'Berkas…',
    images: 'Gambar…',
    pasteImage: 'Tempel gambar',
    promptSnippets: 'Potongan prompt…',
    tipPre: 'Tip: ketik',
    tipPost: 'kanggo nyambungake berkas ing baris.',
    message: 'Pesen',
    wakingProfile: profile => `Nggugah ${profile}…`,
    placeholderStarting: 'Miwiti OpenAmer...',
    placeholderReconnecting: 'Nyambung maneh menyang OpenAmer…',
    placeholderFollowUp: 'Kirim susulan',
    newSessionPlaceholders: [
      'Apa sing arep dibangun?',
      'Wenehi tugas marang OpenAmer',
      'Apa sing ana ing pikiranmu?',
      'Critakna apa sing dibutuhake',
      'Apa sing arep dirampungake?',
      'Takon apa wae',
      'Wiwiti saka tujuan'
    ],
    followUpPlaceholders: [
      'Kirim susulan',
      'Tambah konteks',
      'Perjelas panjaluke',
      'Apa sabanjure?',
      'Terusake',
      'Terusake luwih adoh',
      'Atur utawa terusake'
    ],
    startVoice: 'Miwiti obrolan swara',
    queueMessage: 'Antriake pesen',
    steer: 'Arahake lakune saiki',
    stop: 'Mandheg',
    send: 'Kirim',
    speaking: 'Lagi ngomong',
    transcribing: 'Transkripsi',
    thinking: 'Mikirake',
    muted: 'Bisu',
    listening: 'Ngrungokake',
    muteMic: 'Bisukake mikropon',
    unmuteMic: 'Uripake mikropon',
    stopListening: 'Mandheg ngrungokake lan kirim',
    stopShort: 'Mandheg',
    endConversation: 'Mungkasi obrolan swara',
    endShort: 'Mungkasi',
    stopDictation: 'Mandheg ndikte',
    transcribingDictation: 'Transkripsi dikte',
    voiceDictation: 'Dikte swara',
    speakReplies: 'Wacakake wangsulan kanthi swara',
    stopSpeakingReplies: 'Mandheg maca wangsulan kanthi swara',
    lookupLoading: 'Nggoleki…',
    lookupNoMatches: 'Ora ana sing cocog.',
    lookupTry: 'Coba',
    lookupOr: 'utawa',
    commonCommands: 'Perintah umum',
    hotkeys: 'Tombol cepet',
    helpFooter: 'mbukak panel lengkap · backspace kanggo nutup',
    commandDescs: {
      '/help': 'dhaptar lengkap perintah + tombol cepet',
      '/clear': 'miwiti sesi anyar',
      '/resume': 'nerusake sesi sadurunge',
      '/details': 'ngatur tingkat rincian transkrip',
      '/copy': 'nyalin pilihan utawa pesen asisten pungkasan',
      '/quit': 'metu saka openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'rujuk file, folder, url, git',
      'composer.slash': 'palet perintah slash',
      'composer.help': 'pitulungan cepet iki (delete kanggo nutup)',
      'composer.sendNewline': 'kirim · Shift+Enter kanggo baris anyar',
      'composer.sendQueued': 'kirim giliran antrian sabanjure',
      'keybinds.openPanel': 'kabeh pintasan papan tombol',
      'composer.cancel': 'tutup popover · batalake lakune',
      'composer.history': 'siklus popover / riwayat'
    },
    attachUrlTitle: 'Lampirake URL',
    attachUrlDesc: 'OpenAmer bakal njupuk kaca kasebut lan nyakup minangka konteks kanggo giliran iki.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Lebokake URL lengkap, contone ',
    attach: 'Lampirake',
    queued: count => `${count} Antri`,
    queuedPaused: count => `${count} Antri — mandheg sedhela`,
    attachmentOnly: 'Giliran mung lampiran',
    emptyTurn: 'Giliran kosong',
    attachments: count => `${count} lampiran${count === 1 ? '' : 's'}`,
    editingInComposer: 'Nyunting ing komposer',
    editingQueuedInComposer: 'Nyunting giliran antrian ing komposer',
    queueEdit: 'Sunting',
    queueSendNext: 'Sabanjure',
    queueSend: 'Kirim',
    queueDelete: 'Hapus',
    queueResume: 'Terusake',
    queueResumeTip: 'Dimandhegake dening Stop — terusake ngirim giliran antrian',
    previewLabel: label => `Pratinjau ${label}`,
    couldNotPreview: label => `Ora bisa mratinjau ${label}`,
    removeAttachment: label => `Copot ${label}`,
    folder: 'Foldher...',
    url: 'URL…',
    snippetsTitle: 'Cuplikan prompt',
    snippetsDesc: 'Pilih prompt wiwitan kanggo dilebokake ing komposer.',
    dropFiles: 'Selehake file kanggo dilampirake',
    dropSession: 'Selehake kanggo nyambungake obrolan iki',
    snippets: {
      codeReview: {
        label: 'Review kode',
        description: 'Priksa owah-owahan saiki kanggo regresi, kasus pinggir sing kelewat, lan tes sing kurang.',
        text: 'Tulung priksa iki kanggo bug, regresi, lan tes sing kurang.'
      },
      implementationPlan: {
        label: 'Rencana implementasi',
        description: 'Gawea garis gedhe pendekatan sadurunge ngowahi kode supaya diff tetep fokus.',
        text: 'Tulung gawe rencana implementasi sing ringkes sadurunge ngowahi kode.'
      },
      explainThis: {
        label: 'Terangna iki',
        description: 'Jelasna carane kode sing dipilih bisa mlaku lan tuduhake file-file utama.',
        text: 'Tulung terangna carane iki bisa mlaku lan tuduhna file utama.'
      }
    },
    promptLab: {
      title: 'Lab pituduh',
      description: 'Golek, telusuri miturut topik, utawa simpen pituduhmu dhewe.',
      searchPlaceholder: 'Golek pituduh',
      saved: 'Pituduh sing disimpen',
      savedEmpty: 'Durung ana pituduh sing disimpen',
      topicsTitle: 'Topik',
      showLess: 'Tampilake kurang',
      showMore: 'Tampilake luwih akeh',
      filterAll: 'Kabeh',
      filterCore: 'OpenAmer',
      filterOwn: 'Punyaku',
      empty: 'Ora ana pituduh sing cocog',
      emptyHint: 'Pilih topik liya utawa resiki panelusuran.',
      newPrompt: 'Pituduh anyar',
      newPromptTitle: 'Judhul',
      newPromptBody: 'Teks pituduh nganggo [panggonan isian]',
      savePrompt: 'Simpen pituduh',
      cancelPrompt: 'Batal',
      bookmark: 'Tandhani pituduh',
      unsavePrompt: 'Busak tandha',
      removePrompt: 'Busak pituduh',
      suggestedByCore: 'Disaranake dening OpenAmer',
      createdByYou: 'Digawe dening kowe',
      insertHint: 'ing pituduh nglebokake menyang komposer',
      topics: {
        analyze: 'Analisis',
        ask: 'Takon',
        assist: 'Bantu',
        followUp: 'Tindak lanjut',
        code: 'Kode',
        create: 'Gawe',
        edit: 'Owahi',
        learn: 'Sinau',
        optimize: 'Ngoptimalake',
        personalize: 'Pribadikake',
        prepare: 'Siapake',
        troubleshoot: 'Ngatasi masalah'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bandhingake analisis berbantuan AI karo analisis manual kanggo [purpose]: kaluwihan, titik wuta, lan metode endi sing menang kanggo kasus endi.',
          title: 'Bandhingake AI karo analisis manual'
        },
        'compare-options': {
          body: 'Daftar pro lan kontra [Option A] lan [Option B] kanggo [project] nganggo kriteria sing padha, banjur rekomendasi siji lan sebutna alesane.',
          title: 'Timbang opsi A lan B'
        },
        'compare-history': {
          body: 'Bandhingake kepiye kinerja [projects or approaches] sajrone [time range] lan jupuk pelajaran sing isih bisa digunakake.',
          title: 'Bandhingake kinerja kepungkur'
        },
        'summarize-differences': {
          body: 'Ringkes beda utama antarane [tool 1] lan [tool 2] kanggo [use case] ing tabel: kemampuan, biaya, usaha, risiko.',
          title: 'Ringkes beda piranti'
        },
        'root-cause': {
          body: 'Analisis [symptom] lan pisahake akar sabab saka efek samping. Kanggo saben hipotesis, sebutna cek sing bakal mbantah hipotesis kasebut.',
          title: 'Pisahake sabab saka gejala'
        },
        'measure-claim': {
          body: 'Klaimku yaiku [claim]. Temtokake pangukuran persis sing bakal mbuktekake utawa mbantah klaim kasebut, banjur lakokake lan lapurake angkane.',
          title: 'Owahi klaim dadi pangukuran'
        },
        'clarify-scope': {
          body: 'Sadurunge nindakake [task], takon aku limang pitakonan sing jawabane paling bisa ngowahi desain.',
          title: 'Jelasake sadurunge mbangun'
        },
        'challenge-assumptions': {
          body: 'Dhèngkaké sadurunge asumsi sing plan iki nggawe babagan [area]. Tandai sing wis diverifikasi lan sing ora.',
          title: 'Nèkaké asumsi sing tersembunyi'
        },
        'whats-missing': {
          body: 'Apa sing ilang ing kene kanggo ngarang [goal] rampung? Sebutake gap ing bukti, tes, dokumentasi, lan penanganan error saben-saben.',
          title: 'Apa sing isih ilang'
        },
        'decision-record': {
          body: 'Nulis cathetan keputusan sing cendhek kanggo [decision]: konteks, pilihan sing dipertimbangkan, pilihan, akibat, lan apa sing bisa mbatalake.',
          title: 'Nulis cathetan keputusan'
        },
        'second-opinion': {
          body: 'Tindakake dadi reviewer skeptis kanggo [plan or code]. Ing ngendi sampe kowe bakal break luwih dhisik, lan apa guard paling murah nglawan iku?',
          title: 'Njaluk pandelete liya'
        },
        'plan-my-day': {
          body: 'Urutake kerja sing isih ana ing project iki miturut impact, lan pilih telu hal sing kudu takuat dina iki, karo alesan saben-saben.',
          title: 'Atur rencana dina kowe'
        },
        'summarize-thread': {
          body: 'Ringkasake obrolan iki: keputusan sing wis ditindakake, pitakon sing isih ana, lan apa sing bakal occur sabanjané. Jaga ing ngisor 150 kata.',
          title: 'Ringkasake thread iki'
        },
        'draft-reply': {
          body: 'Nulis draf balesan kanggo [message] nganggo gaya kowe: cendhek, faktual, tanpa basa-basi. Sebutake siji hal sing isih dibutuhake saka dhewe.',
          title: 'Nulis draf balesan'
        },
        checklist: {
          body: 'Ubah [goal] dadi checklist urut karo langkah verifikasi saben item, supaya ora ana sing bisa ditandani rampung tanpa bukti.',
          title: 'Ubah iki dadi checklist'
        },
        'meeting-notes': {
          body: 'Ubah cathetan iki dadi item aksi karo penanggi lan langkah sabanjané, banjur dhèngkaké apa sing isih ora keputus.',
          title: 'Cathetan dadi aksi'
        },
        'resume-work': {
          body: 'Waca status saiki project iki lan critakake persis ngendi kita mandheg, apa sing wis diverifikasi, lan langkah sabanjané sing siji.',
          title: 'Lanjut saka ngendi kita mandheg'
        },
        'find-open-todos': {
          body: 'Golek project iki kanggo TODO, FIXME, lan jalur kode sing separo rampung, banjur urutake miturut risiko yen ora digarap.',
          title: 'Golek ujung sing isih mbuka'
        },
        'recap-session': {
          body: 'Ringkasake sesi kepungkur babagan [topic]: apa sing owah ing disk, apa sing mung diklaim, lan apa sing isih perlu bukti.',
          title: 'Ringkasake sesi kepungkur'
        },
        'catch-up-changes': {
          body: 'Tunjukake apa sing owah ing repo iki wiwit [date or commit], lan pisahake owahing prilaku karo refactor lan formatting.',
          title: 'Mangkuhake ingubahan'
        },
        'restore-context': {
          body: 'Bangun balik konteks [task] saka repo lan catatan: apa sing bisa dadi, uji apa, lan ing ngendi biasane roboh.',
          title: 'Restor konteks'
        },
        'code-review': {
          body: 'Pratiké ngubahan saiki kanggo regrasi, edge case drop, lan uji sing ngalang. Ngaluwar teme dening gravitas, dudu file lan line.',
          title: 'Tinjauan kode'
        },
        'implementation-plan': {
          body: 'Tulis plan implementasi sing pendhahe saka entuk code: file, urutan ubahane, risiko, lan cara verifikasi tiap langkah.',
          title: 'Rencana implementasi'
        },
        'explain-this': {
          body: 'Explain cara kerja iki lan tunjukake file kunci: titik masuk, alir data, lan sawijining sawijining ora apik.',
          title: 'Jelasna kode iki'
        },
        'write-tests': {
          body: 'Tulis uji sing iki mbantu sing hilang, kalek uji sing gagal saka bagean. Run uji lan tampilake output.',
          title: 'Tulis tes sing ilang'
        },
        'find-bug': {
          body: 'Tempa [symptom] ing ngendi. Buat hipotesis siji, beneri utawa bunuh karo ujian, lan baru ganti code.',
          title: 'Temokna bug'
        },
        'tighten-diff': {
          body: 'Reduksi ubahane iki saka paling cilik sing ngatasi masalah. Daftar iki sing bakal ditinggal lan alasan.',
          title: 'Jaga diff tetep cilik'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] saka ujung menyang ujung: model data, titik masuk, uji, lan dok. Nami tiap file sing luwih buat.',
          title: 'Gawe kerangka fitur'
        },
        'write-readme': {
          body: 'Tulis README saka proyek iki: apa sing bisa dadi, cara run, cara verifikasi work, lan batas sing diketahui.',
          title: 'Tulis README'
        },
        'api-endpoint': {
          body: 'Tambah endpoint saka [resource]: route, validasi, error case lan uji per case. Ikuti pola sing ana.',
          title: 'Tambah endpoint'
        },
        'ui-component': {
          body: 'Build [component] karo primitive sing ana: state kanggo loading, empty, error lan full, plus akses keyboard.',
          title: 'Gawe komponen UI'
        },
        'sample-data': {
          body: 'Generate data realistis saka [entity]: 20 row sing ekspos edge case sing UI sing harus selamat.',
          title: 'Gawe data conto'
        },
        'rename-across': {
          body: 'Ganti jeneng [old name] dadi [new name] ing endi wae sing digunakake, kalebu tes, dokumen lan konfigurasi. Tampilake dhaptare sadurunge nyunting.',
          title: 'Ganti jeneng ing kabeh basis kode'
        },
        'extract-function': {
          body: 'Pisahake [block] dadi fungsi sing dijenengi kanthi tes. Perilakune tetep padha lan terangna kenapa jeneng iku bener.',
          title: 'Pisahake fungsi'
        },
        'migrate-api': {
          body: 'Migrasi [call site] menyang [new API]. Dhaptar kabeh bedane perilaku lan tutupi siji-sijine nganggo tes.',
          title: 'Migrasi menyang API anyar'
        },
        'update-deps': {
          body: 'Nganyari [dependency] menyang versi kompatibel paling anyar, jalanake pemeriksaan, lan lapurake apa sing rusak karo diff sing ndandani.',
          title: 'Nganyari dependensi'
        },
        'format-pass': {
          body: 'Jalanake formatter ing [path] minangka commit kapisah supaya owah-owahan nyata sabanjure gampang diwaca. Buktekna diff iku mung format.',
          title: 'Mung formatter'
        },
        'tour-codebase': {
          body: 'Wenehi aku tur maca basis kode iki: lima berkas sing paling nerangake, ing urutan sing bener, siji ukara saben berkas.',
          title: 'Tur basis kode'
        },
        'teach-concept': {
          body: 'Ajari aku [concept] wiwit saka sing wis tak ngerti babagan [related thing], kanthi siji conto lan siji jebakan.',
          title: 'Ajari aku konsepe'
        },
        'trace-dataflow': {
          body: 'Lacak [value] saka mlebu sistem nganti disimpen lan ditampilake. Sebutna saben lompatan nganggo berkas lan fungsi.',
          title: 'Lacak aliran data'
        },
        'quiz-me': {
          body: 'Tes aku babagan [topic] nganggo lima pitakonan sing saya angel, banjur terangna sing tak lewati.',
          title: 'Tes aku'
        },
        'reading-list': {
          body: 'Wenehi dhaptar wacan cekak babagan [topic]: sumber utama dhisik, saben siji apa sing dijawab lan apa sing ora.',
          title: 'Susun dhaptar wacan'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] lan sebutna telung biaya paling gedhe kanthi angka. Aja ngowahi apa-apa nganti pangukuran diulang.',
          title: 'Profil jalur panas'
        },
        'reduce-tokens': {
          body: 'Potong biaya token [prompt or request] dadi setengah tanpa kelangan bagean sing ngowahi jawaban. Tampilake sadurunge lan sawise.',
          title: 'Ngurangi biaya token'
        },
        'cache-plan': {
          body: 'Rancang cache kanggo [call]: kunci, invalidation, risiko data lungse lan tes sing mbuktekake maca lungse ora bisa kedadeyan.',
          title: 'Tambah cache'
        },
        'query-tuning': {
          body: 'Nggawe [query] luwih cepet lan nuduhake plan sadurunge lan sawise. Yen plan ora owah, ngandika iku lan mandek.',
          title: 'Setel query'
        },
        'bundle-size': {
          body: 'Jelasake apa sing nggawe [bundle] gedhe [size] lan mbusak tanpa ngganti prilaku. Buktikan bedaning ukuran.',
          title: 'Ngcilikake bundle'
        },
        'set-tone': {
          body: 'Saka saiki mangsa ing [tone, e.g. blunt and short]. Tetepake kode lan commit ing Basa Inggris.',
          title: 'Setel nada'
        },
        'set-format': {
          body: 'Wangsulake hasil sapisan, banjur paling ora telu baris support. Ora preambel, ora ringkasan ing mburi.',
          title: 'Setel format wangsulan'
        },
        'define-boundaries': {
          body: 'Elinga aturan iki kanggo proyek iki: tansah [do this], ora tau [do that]. Terapake tanpa njaluk maneh.',
          title: 'Tentukan apa sing kudu lan apa sing ora kudu dilakoni'
        },
        'remember-context': {
          body: 'Simpen iki minangka konteks lasting: [fact]. Gunakake ing sesion sawe tanpa njaluk.',
          title: 'Elinga konteks iki'
        },
        'explain-my-style': {
          body: 'Waca pesen terakhirku lan gambarke gaya kerjaku ing lima poin, banjur kasebutake apa sing kudu kowe ubah supaya cocok.',
          title: 'Waca gaya kerjaku'
        },
        'release-checklist': {
          body: 'Tulis checklist release kanggo [version]: apa sing wis diverifikasi, apa sing bakal release, apa sing diumumake, lan pemicu rollback.',
          title: 'Checklist release'
        },
        'migration-plan': {
          body: 'Tulis rencana migrasi kanggo [change]: urutan langkah, apa sing bisa aman kabeh ronnull, lan cara verifikasi saben tahap.',
          title: 'Rencana migrasi'
        },
        'test-plan': {
          body: 'Tulis rencana tes kanggo [feature]: kasus sing penting, satenameng test saben-saben, lan test mana sing kowe tulis sapisan.',
          title: 'Rencana tes'
        },
        'risk-register': {
          body: 'Dhaptar risiko [plan] karo kemungkinan, dampak, lan sinyal paling murah awal kanggo saben-saben.',
          title: 'Daftar risiko'
        },
        'rollback-plan': {
          body: 'Tulis rencana rollback kanggo [change]: langkah balik sing persis, data apa sing kudu dilestarake, lan cara mbuktikan rollback succeeds.',
          title: 'Rencana rollback'
        },
        'debug-repro': {
          body: 'Gawe reproduksi paling cilik saka [bug] lan tuduhake gagal. Ora ana perbaikan sadurunge repro bisa dipercaya.',
          title: 'Gawe reproduksi'
        },
        'read-stacktrace': {
          body: 'Waca stack trace iki, sebutake frame pisanan sing kalebu kita, lan sebutake kahanan kode ing titik iku.',
          title: 'Waca stack trace'
        },
        'flaky-test': {
          body: 'Temokake ngapa [test] ora stabil: apa amarga wektu, state bareng, utawa lingkungan? Laporke buktine, banjur ndandani panyebabe.',
          title: 'Jinakake test sing ora stabil'
        },
        'env-diff': {
          body: 'Bandhingake lingkungan sing [thing] bisa mlaku karo sing gagal: versi, path, env var, izin.',
          title: 'Bandhingake lingkungan'
        },
        'recover-state': {
          body: 'Kahanan iki rusak: [symptom]. Temokake apa sing isih utuh, gawe backup, banjur ndandani kanthi siji langkah sing bisa diverifikasi saben wektu.',
          title: 'Pulihake kahanan sing rusak'
        }
      }
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'Backend ora bali online. Pembaruan bisa uga ora rampung — priksa host backend.',
      preparing: 'Nyiyapake update backend…',
      pulling: 'Backend lagi dianyari…',
      restarting: 'Backend restart kanggo memuat update…',
      notAvailable: 'Update ora kasedhiya kanggo backend iki.',
      failed: 'Update backend gagal.'
    },
    appErrors: {
      updateLocked:
        'Pembaruan dibatal: jendhela OpenAmer liyane utawa terminal sing mlaku openamer lagi mbukak instalasi iki. Tutup lan coba maneh.',
      updateFailed: 'Pembaruan ora rampung. Ora usah kuwatir — ora ana sing ilang. Sampeyan bisa nyoba maneh saiki.'
    },
    stages: {
      idle: 'Niki disiyap…',
      prepare: 'Niki disiyap…',
      fetch: 'Ngunduh…',
      pull: 'Meh rampung…',
      pydeps: 'Niki rampung…',
      update: 'Nginjem anyar OpenAmer…',
      rebuild: 'Nangun maneh app desktop…',
      restart: 'Miwiti ulang OpenAmer…',
      done: 'Anyaran rampung',
      manual: 'Anyar saka terminal',
      guiSkew: 'Anyar app desktop',
      error: 'Anyaran dihenti'
    },
    checking: 'Nggoleki anyaran…',
    checkFailedTitle: 'Ora bisa mriksa anyaran',
    tryAgain: 'Coba maneh',
    notAvailableTitle: 'Ora ana anyaran',
    unsupportedMessage: 'Versi OpenAmer iki ora bisa nginjem awake saka ing app.',
    connectionRetry: 'Priksa sambungan lan coba maneh.',
    latestBody: 'Ke-keran versi paling anyar.',
    latestBodyBackend: 'Backend sing njalankan versi paling anyar.',
    allSetTitle: 'Kabeh siap',
    availableTitle: 'Ana anyaran anyar',
    availableBody: 'Versi anyar OpenAmer wis siap diinstal.',
    availableTitleBackend: 'Ana anyaran backend',
    availableBodyBackend: 'Versi anyar saka backend OpenAmer sing tersambung wis siap diinstal.',
    availableBodyNoChangelog: 'Versi anyar wis siap. Catetan rilis ora kasediya kanggo jinis instalasi iki.',
    updateNow: 'Anyar saiki',
    maybeLater: 'Mengko wae',
    manualTitle: 'Anyar saka terminal',
    manualBody:
      'Sampe nginstal OpenAmer saka command line, mula anyaran uga ditindakake ana. Tempel iki ing terminal sampe:',
    manualPickedUp: 'OpenAmer bakal nj taken versi anyar nalika sabanjure dibuka.',
    guiSkewTitle: 'Anyar app desktop',
    guiSkewBody:
      'Backend wis dianyar, nanging paket app desktop iki ora owah. Anyar utawa instal maneh app desktop OpenAmer (AppImage / .deb / .rpm) supaya cocok.',
    copy: 'Nyalin',
    copied: 'Disalin',
    done: 'Rampung',
    applyingBody:
      'Pembaruan OpenAmer njagur ing window dhewe lan mbuka maneh OpenAmer otomatis nalika rampung. Jawa ora mbuka maneh OpenAmer dhewe nalika lagi anyar.',
    moreChanges: count => `+ ${count} owah-owahan${count === 1 ? '' : 's'} maneh kalebu.`,
    applyingBodyBackend:
      'Backend adoh lagi nerapake update lan bakal restart. OpenAmer nyambung maneh kanthi otomatis yen wis urip.',
    applyingClose: 'Jendhela iki bakal ditutup nalika update mlaku, banjur OpenAmer mbukak maneh dhewe.',
    errorTitle: 'Update ora rampung',
    errorBody: 'Aja kuwatir — ora ana sing ilang. Kowe isih bisa nyoba maneh saiki.',
    notNow: 'Ora saiki'
  },
  install: {
    stageStates: {
      pending: 'Nunggu',
      running: 'Masang',
      succeeded: 'Rampung',
      skipped: 'Dilewati',
      failed: 'Gagal'
    },
    oneTimeTitle: 'OpenAmer butuh instalasi sakwiji',
    installCommand: 'Perintah instal',
    copyCommand: 'Salin perintah',
    viewDocs: 'Deleng dokumen instal',
    installTo: 'Bakak masang menyang',
    retryAfterRun: 'Aku wis mlaku -- coba maneh',
    setupChoiceTitle: 'Setel OpenAmer Desktop',
    setupChoiceDesc:
      'Sambungake aplikasi iki menyang gateway OpenAmer sing wis sampeyan jalankan, utawa pasang OpenAmer lokal ing komputer iki.',
    connectExistingTitle: 'Sambungake menyang OpenAmer sing wis ana',
    connectExistingShort: 'Sambungake sing wis ana',
    connectExistingDesc:
      'Gunakake backend adoh nganggo token sesi utawa mlebu browser. Instalasi lokal ora bakal diwiwiti.',
    installLocalTitle: 'Pasang OpenAmer lokal',
    unsupportedDesc: platform =>
      `Instalasi otomatis nalika mbukak pisanan durung kasedhiya ing ${platform}. Bukak Terminal lan lakokake perintah ing ngisor iki, banjur bukak maneh aplikasi iki. Pambukan sabanjure bakal nglewati langkah iki.`,
    installLocalDesc: 'Ngundhuh OpenAmer, nggawe lingkungan Python, lan nglakokake backend ing komputer iki.',
    localStartUnavailable: 'Instalasi lokal ora bisa diwiwiti. Restart OpenAmer Desktop banjur coba maneh.',
    remoteSetupTitle: 'Sambungake menyang OpenAmer sing wis ana',
    remoteSetupDesc: 'Lebokake URL gateway. OpenAmer Desktop bakal ndeteksi apa butuh token utawa mlebu liwat browser.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'Gunakake URL dhasar gateway OpenAmer, kalebu https:// yen adoh.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ndeteksi autentikasi gateway...',
    probeError: 'Ora bisa nyedhaki gateway OpenAmer kasebut.',
    identityProvider: 'penyedia identitas sampeyan',
    authTitle: 'Autentikasi',
    authNeedsOauth: provider => `Mlebu nganggo ${provider} sadurunge nguji gateway iki.`,
    authSignedIn: 'Mlebu liwat browser wis rampung.',
    connected: 'Wis nyambung',
    signIn: 'Mlebu',
    signInWith: provider => `Mlebu nganggo ${provider}`,
    enterUrlFirst: 'Lebokake URL gateway dhisik.',
    signInIncomplete: 'Jendhela mlebu ditutup sadurunge autentikasi rampung.',
    tokenTitle: 'Token sesi',
    tokenDesc: 'Tempelake session token saka file .env gateway adoh.',
    pasteSessionToken: 'Tempelake session token',
    incompleteSignInTest: 'Mlebu dhisik sadurunge nguji gateway sing nganggo OAuth iki.',
    incompleteTokenTest: 'Lebokake session token sadurunge nguji gateway iki.',
    testConnection: 'Tes sambungan',
    testSucceeded: (baseUrl, version) => `Wis nyambung menyang ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Terapake lan sambung maneh',
    backToSetup: 'Balik',
    failedTitle: 'Instalasi gagal',
    settingUpTitle: 'Nyiyapake OpenAmer Agent',
    finishingTitle: 'Ngrampungake',
    failedDesc:
      'Salah siji langkah instalasi gagal. Ing Windows, iki bisa kedadeyan yen ana OpenAmer CLI utawa desktop liya sing lagi mlaku. Mandhegake kabeh OpenAmer sing mlaku, banjur coba maneh. Priksa rincian ing ngisor iki utawa log desktop kanggo transkrip lengkap.',
    activeDesc:
      'Iki setup sepisanan. Installer OpenAmer lagi ngundhuh dependensi lan nyetel mesinmu. Pambukan sabanjure bakal nglewati langkah iki.',
    progress: (completed, total) => `${completed} saka ${total} langkah rampung`,
    currentStage: stage => `  -- saiki: ${stage}`,
    fetchingManifest: 'Njupuk manifes installer...',
    error: 'Kasalahan',
    hideOutput: 'Ndhelikake output installer',
    showOutput: 'Tampilake output installer',
    lines: count => `${count} baris${count === 1 ? '' : 's'}`,
    noOutput: 'Durung ana output.',
    cancelling: 'Mbatalake...',
    cancelInstall: 'Batalake instalasi',
    transcriptSaved: 'Transkrip lengkap disimpen ing',
    copiedOutput: 'Wis disalin!',
    copyOutput: 'Salin output',
    reloadRetry: 'Muat ulang lan coba maneh'
  },
  assistant: {
    tool: {
      titles: {
        browser_fill: {
          pendingAction: 'Ngisi',
          done: 'Form isian diisi',
          pending: 'Nggarap form isian'
        },
        browser_navigate: {
          done: 'Kaca dibuka',
          pending: 'Mbuka kaca',
          pendingAction: 'Mbuka'
        },
        browser_snapshot: {
          done: 'Gambar kaca',
          pending: 'Nangkap gambar kaca',
          pendingAction: 'Nangkap'
        },
        browser_take_screenshot: {
          done: 'Gambar layar',
          pending: 'Nangkap gambar layar',
          pendingAction: 'Nangkap'
        },
        browser_type: {
          done: 'Tulis ing kaca',
          pending: 'Nulis ing kaca',
          pendingAction: 'Nulis'
        },
        clarify: {
          done: 'Njaluk pitakon',
          pending: 'Njaluk pitakon',
          pendingAction: 'Njaluk'
        },
        cronjob: {
          done: 'Tugas cron',
          pending: 'Jadwal tugas cron',
          pendingAction: 'Jadwal'
        },
        edit_file: {
          done: 'File wis diowahi',
          pending: 'Nyunting file',
          pendingAction: 'Nyunting'
        },
        browser_click: {
          done: 'Klik elemen kaca',
          pending: 'Klik elemen kaca',
          pendingAction: 'Klik'
        },
        session_search_recall: {
          done: 'Riwayat sesi digoleki',
          pending: 'Nggolek riwayat sesi',
          pendingAction: 'Nggolek'
        },
        terminal: {
          done: 'Perintah mlaku',
          pending: 'Nglakokake perintah',
          pendingAction: 'Nglakokake'
        },
        todo: {
          done: 'Todo dianyari',
          pending: 'Nganyari todo',
          pendingAction: 'Nganyari'
        },
        vision_analyze: {
          done: 'Gambar dianalisis',
          pending: 'Nganalisis gambar',
          pendingAction: 'Nganalisis'
        },
        web_extract: {
          done: 'Kaca web diwaca',
          pending: 'Maca kaca web',
          pendingAction: 'Maca'
        },
        web_search: {
          done: 'Web digoleki',
          pending: 'Nggolek web',
          pendingAction: 'Nggolek'
        },
        write_file: {
          done: 'File diowahi',
          pending: 'Ngowahi file',
          pendingAction: 'Ngedit'
        },
        execute_code: {
          done: 'Nglakokake kode',
          pending: 'Nulis skrip',
          pendingAction: 'Nulis skrip'
        },
        image_generate: {
          done: 'Nggawe gambar',
          pending: 'Nggawe gambar',
          pendingAction: 'Nggawe'
        },
        list_files: {
          done: 'Ndhaptar file',
          pending: 'Ndhaptar file',
          pendingAction: 'Ndhaptar'
        },
        patch: {
          done: 'Nambal file',
          pending: 'Nambal file',
          pendingAction: 'Nambal'
        },
        read_file: {
          done: 'Maca file',
          pending: 'Maca file',
          pendingAction: 'Maca'
        },
        search_files: {
          done: 'Nggoleki file',
          pending: 'Nggoleki file',
          pendingAction: 'Nggoleki'
        }
      },
      statusRecovered: 'Dikandhakake',
      statusDone: 'Rampung',
      actions: {
        read: 'Waca',
        reading: 'Maca',
        opened: 'Buka',
        opening: 'Mbuka',
        failedToOpen: 'Gagal mbuka',
        searched: 'Ditenel',
        searching: 'Nitenel',
        ran: 'Dijalankan',
        running: 'Njalankan',
        ranCode: 'Kode dijalankan',
        runningCode: 'Skrip'
      },
      prefixes: {
        browser: 'Peramban',
        web: 'Situs'
      },
      code: 'Kode',
      copyCode: 'Salin kode',
      renderingImage: 'Nampilake gambar',
      copyOutput: 'Salin output',
      copyCommand: 'Salin perintah',
      copyContent: 'Salin isi',
      copyUrl: 'Salin URL',
      copyResults: 'Salin asil',
      copyQuery: 'Salin query',
      copyFile: 'Salin file',
      copyPath: 'Salin path',
      outputAlt: 'Output piranti',
      rawResponse: 'Wangsulan mentah',
      copyActivity: 'Salin aktivitas',
      recoveredOne: 'Mari sawise 1 langkah gagal',
      recoveredMany: count => `Mari sawise ${count} langkah gagal`,
      failedOne: '1 langkah gagal',
      failedMany: count => `${count} langkah gagal`,
      statusRunning: 'Mlaku',
      statusError: 'Kasalahan',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Lagi ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Lagi ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ngemot sesi',
      showEarlier: 'Tampilake pesen sadurunge',
      loadingResponse: 'OpenAmer lagi ngemot wangsulan',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Mikirake',
      today: time => `Dina iki, ${time}`,
      yesterday: time => `Wingi, ${time}`,
      copy: 'Salin',
      refresh: 'Anyari',
      moreActions: 'Tumindak liyane',
      branchNewChat: 'Pisah menyang obrolan anyar',
      dismissError: 'Tutup kasalahan',
      readAloudFailed: 'Maca kanthi swara gagal',
      preparingAudio: 'Nyiyapake audio...',
      stopReading: 'Mandheg maca',
      readAloud: 'Wacakake kanthi swara',
      editMessage: 'Sunting pesen',
      expandMessage: 'Jembarake pesen',
      scrollToBottom: 'Gulung menyang ngisor',
      stop: 'Mandheg',
      restorePrevious: 'Balekake checkpoint sadurunge',
      restoreCheckpoint: 'Balekake checkpoint',
      restoreFromHere: 'Balekake checkpoint — lakokake maneh saka prompt iki',
      restoreTitle: 'Balekake menyang checkpoint iki?',
      restoreBody: 'Kabeh sawise prompt iki dibusak saka obrolan, lan prompt kasebut mlaku maneh saka kene.',
      restoreConfirm: 'Balekake & lakokake maneh',
      restoreNext: 'Balekake checkpoint sabanjure',
      goForward: 'Maju',
      sendEdited: 'Kirim pesen sing wis disunting',
      attachingFile: 'Nglampirake…'
    },
    approval: {
      gatewayDisconnected: 'Gateway OpenAmer durung nyambung',
      sendFailed: 'Ora bisa ngirim wangsulan persetujuan',
      run: 'Lakokake',
      command: 'Perintah',
      moreOptions: 'Pilihan persetujuan liyane',
      allowSession: 'Idini sesi iki',
      alwaysAllowMenu: 'Tansah idini…',
      jumpToApproval: 'Butuh persetujuan',
      reject: 'Tolak',
      alwaysTitle: 'Tansah idini perintah iki?',
      alwaysDescription: pattern =>
        `Iki nambahake pola “${pattern}” menyang allowlist permanenmu (~/.openamer/config.yaml). OpenAmer ora bakal takon maneh kanggo perintah kaya iki — ing sesi iki utawa sesi sabanjure.`,
      alwaysAllow: 'Tansah idini'
    },
    clarify: {
      notReady: 'Panjaluk klarifikasi durung siyap',
      gatewayDisconnected: 'Gateway OpenAmer durung nyambung',
      sendFailed: 'Ora bisa ngirim wangsulan klarifikasi',
      loadingQuestion: 'Ngemot pitakonan…',
      other: 'Liya (ketik wangsulanmu)',
      placeholder: 'Ketik wangsulanmu…',
      skip: 'Liwati',
      skipped: 'Diliwati',
      continueLabel: 'Terus',
      lateAnswer: (question, choice) => `Bab: "${question}" — wangsulanku: ${choice}`,
      lateAnswerTip: 'Gawe draf wangsulan iki minangka pesen susulan',
      lateAnswerHint: 'Prompt iki wis ora ngenteni maneh. Pilih siji pilihan kanggo nggawe draf minangka pesen susulan.'
    }
  },
  desktop: {
    yoloToggleFailed: 'Ora bisa ngowahi YOLO',
    unknownProfile: 'Profil ora dikenal',
    setProfileFailed: 'Gagal nyetel profil',
    sttDisabled: 'Speech-to-text wis dipatèni ing setelan.',
    stopFailed: 'Gagal mandheg',
    regenerateFailed: 'Gagal ngasilake maneh',
    editFailed: 'Gagal nyunting',
    resumeFailed: 'Gagal nerusake',
    resumeStrandedTitle: 'Ora bisa muat sesi iki',
    resumeStrandedBody:
      'Koneksi menyang sesi iki gagal lan percobaan otomatis wis mandheg. Priksa manawa gateway lagi mlaku, banjur coba maneh.',
    resumeRetry: 'Coba maneh',
    nothingToBranch: 'Ora ana sing kudu diparakan',
    branchNeedsChat: 'Miwi utawa nerusake obrolan sadurunge diparakan.',
    sessionBusy: 'Sesi sibuk',
    branchStopCurrent: 'Mandheg giliran saiki sadurunge diparakan obrolan iki.',
    branchNoText: 'Pesan iki ora duwe teks kanggo diparakan.',
    branchFailed: 'Gagal diparakan',
    deleteFailed: 'Gagal mbusak',
    archived: 'Diarsipake',
    archiveFailed: 'Gagal diarsipake',
    audioReadFailed: 'Ora bisa maca audio sing direkam',
    sessionUnavailable: 'Sesi ora kasedhiya',
    createSessionFailed: 'Ora bisa nggawe sesi anyar',
    promptFailed: 'Prompt gagal',
    providerCredentialRequired: 'Tambah kredensial penyedia sadurunge ngirim pesen pisanan sampeyan.',
    emptySlashCommand: 'perintah slash kosong',
    desktopCommands: 'Perintah Desktop',
    yoloArmed: 'YOLO siap kanggo obrolan iki',
    yoloOff: 'YOLO mati',
    cwdChangeFailed: 'Gagal ngganti direktori kerja',
    cwdStagedTitle: 'Direktori kerja wis disiapake',
    cwdStagedMessage: 'Restart backend desktop kanggo ngetrapake owah-owahan cwd menyang sesi aktif iki.',
    modelSwitchFailed: 'Gagal ganti model',
    sessionExported: 'Sesi diekspor',
    sessionExportFailed: 'Ora bisa ngekspor sesi',
    imageSaved: 'Gambar disimpen',
    downloadStarted: 'Unduhan diwiwiti',
    restartToUseSaveImage: 'Restart OpenAmer Desktop kanggo nggunakake Simpen Gambar.',
    restartToSaveImages: 'Restart OpenAmer Desktop kanggo nyimpen gambar',
    imageDownloadFailed: 'Gagal ngundhuh gambar',
    openImage: 'Mbukak gambar',
    downloadImage: 'Unduh gambar',
    savingImage: 'Nyimpen gambar',
    imagePreviewFailed: 'Gagal pratinjau gambar',
    imageAttach: 'Lampir gambar',
    imageWriteFailed: 'Gagal nulis gambar menyang disk.',
    imageAttachFailed: 'Gagal lampirake gambar',
    attachImages: 'Lampir gambar',
    clipboard: 'Papan klip',
    noClipboardImage: 'Ora ana gambar ing clipboard',
    clipboardPasteFailed: 'Paste clipboard gagal',
    dropFiles: 'Lebokake file',
    handoff: {
      pickPlatform: 'Pilih tujuan',
      timedOut: 'Wektu entek ngenteni gateway. Apa `openamer gateway` lagi mlaku?',
      success: platform => `Dialihake menyang ${platform}. Terusake ing kene kapan wae.`,
      systemNote: platform => `↻ Dialihake menyang ${platform} — terusake ing kene kapan wae.`,
      failed: error => `Pengalihan gagal: ${error}`
    },
    skillCommandsAvailable: count => `${count} perintah skill kasedhiya.`,
    warningLine: message => `peringatan: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kanggo sesi iki`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Gunakake /profile <name> utawa pemilih "Sesi anyar" kanggo miwiti obrolan ing profil liya.`,
    noProfileNamed: (target, available) => `Ora ana profil sing jenenge "${target}". Sing kasedhiya: ${available}`,
    newChatsProfile: name => `Obrolan anyar bakal nganggo profil ${name}.`,
    branchTitle: n => `Draf: Branch #${n}`
  },
  prompts: {
    gatewayDisconnected: 'Gateway OpenAmer ora nyambung',
    sudoSendFailed: 'Ora bisa ngirim sandhi sudo',
    secretSendFailed: 'Ora bisa ngirim rahasia',
    sudoTitle: 'Sandhi Administrator',
    sudoDesc:
      'OpenAmer butuh sandhi sudo sampeyan kanggo nglakokake perintah istimewa. Iku dikirim mung menyang agen lokal sampeyan.',
    sudoPlaceholder: 'Sandhi sudo',
    secretTitle: 'Rahasia dibutuhake',
    secretDesc: 'OpenAmer butuh kredensial kanggo nerusake.',
    secretPlaceholder: 'Nilai rahasia'
  },
  errors: {
    genericFailure: 'Ana sing salah',
    boundaryTitle: 'Ana sing rusak ing antarmuka',
    boundaryDesc: 'Layar nemokake kesalahan ora dikarepake. Chat lan setelan aman.',
    reloadWindow: 'Muat ulang jendhela',
    openLogs: 'Bukak log'
  },
  ui: {
    search: {
      clear: 'Bersihake telusuran'
    },
    pagination: {
      label: 'paginasi',
      previous: 'Sadur',
      previousAria: 'Pindhah menyang kaca sadurunge',
      next: 'Sabanjure',
      nextAria: 'Pindhah menyang kaca sabanjure'
    },
    sidebar: {
      title: 'Sider',
      description: 'Nampilake sider mobile.',
      toggle: 'Alihake sider'
    }
  },
  messaging: {
    needsSetup: 'Kudu disiyapi',
    gatewayStopped: 'Pintu mesen mandheg',
    getCredentials: 'Entuk kredensial',
    openSetupGuide: 'Buka panduan setup',
    required: 'Wajib',
    recommended: 'Dianjrake',
    noTokenNeeded:
      'Platform iki ora mbutuh token ing kene. Gunakake panduan setup ing ndhuwur, banjur aktifake ing ngisor.',
    enabled: 'Aktif',
    disabled: 'Nonaktif',
    unsavedChanges: 'Owah sing ora disimpen',
    saving: 'Ngon disimpen...',
    saveChanges: 'Simpen owah',
    saved: 'Wis disimpen',
    replaceValue: 'Ganti nilai saiki',
    openDocs: 'Buka dokumentasi',
    restartToApply: 'Owah iki bakal bisa nalika pintu mesen diwiwi maneh.',
    restartToReconnect: 'Kredensial anyar bakal bisa nalika pintu mesen diwiwi maneh.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Nggawe bot karo @BotFather, banjur tempel token sing dikrake.',
        placeholder: 'Tempel token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID pangguna Telegram sing diijolake',
        help: 'Dianjrake. ID angka sing kapisah koma saka @userinfobot. Tanpa iki, sapa wae bisa ngirim DM menyang bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Cuma dibutuhake ing jaringan sing Telegram diblokir.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Nggawe aplikasi ing Discord Developer Portal, tambah bot, banjur tempel token-e.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID pangguna Discord sing diijolake',
        help: 'Dianjrake. ID pangguna Discord sing kapisah koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Gaya balesan',
        help: 'kapisan, kabeh, utawa mati.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Izini kabeh pangguna Discord',
        help: 'Kanggo pangembangan mung. Nalika bener, sapa wae bisa ngirim DM menyang bot tanpa daftar sing diijolake.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID kanal utama',
        help: 'Kanal ing ngendi bot ngirim pesen kanthi inisiatif (cron, pengingat).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Jeneng kanal utama',
        help: 'Jeneng tampilan kanggo kanal utama ing log lan output status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Izini kabeh pangguna iMessage',
        help: 'Nalika bener, lewati daftar sing diijolake BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Izini kabeh pangguna Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanal utama'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Izinkan semua pangguna QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Saluran utama QQ',
        help: 'Saluran utawa grup default kanggo dh Deliveri cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Jeneng saluran utama QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Gunakake token bot saka OAuth & Permissions sawise nginstall app Slack.',
        placeholder: 'Tempel token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Gunakake token tingkat app sing dibutuhake kanggo Socket Mode.',
        placeholder: 'Tempel token app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID pangguna Slack sing diizinkan',
        help: 'Disaranake. ID pangguna Slack sing dipisah koma.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID pangguna sing diizinkan',
        help: 'Disaranake. ID pangguna Mattermost sing dipisah koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token akses'
      },
      MATRIX_USER_ID: {
        label: 'ID pangguna bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID pangguna Matrix sing diizinkan',
        help: 'Disaranake. ID pangguna sing dipisah koma ing format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bridge Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL bridge REST signal-cli sing lagi mlaku.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomer telepon',
        help: 'Nomer sing didaftarake karo bridge signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Pangguna Signal sing diizinkan',
        help: 'Disaranake. Identifier Signal sing dipisah koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktifake bridge WhatsApp',
        help: 'Otomatis disetel dening toggle ing ngisor. Aja owahake yen ora ngerti yen perlu.'
      },
      WHATSAPP_MODE: {
        label: 'Mode bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Pangguna WhatsApp sing diizinkan',
        help: 'Disaranake. Nomer telepon utawa ID WhatsApp sing dipisah koma.'
      }
    },
    search: 'Golek olah pesen...',
    loading: 'Ngemot platform olah pesen...',
    loadFailed: 'Platform olah pesen gagal dimuat',
    states: {
      connected: 'Wis nyambung',
      connecting: 'Nyambung',
      disabled: 'Dipateni',
      fatal: 'Kasalahan',
      gateway_stopped: 'Gateway olah pesen mandheg',
      not_configured: 'Butuh setup',
      pending_restart: 'Kudu restart',
      retrying: 'Nyoba maneh',
      startup_failed: 'Gagal miwiti'
    },
    unknown: 'Ora dingerteni',
    hintPendingRestart: 'Restart gateway saka status bar supaya owah-owahan iki ditrapake.',
    hintGatewayStopped: 'Wiwitna gateway saka status bar supaya bisa nyambung.',
    credentialsSet: 'Kredensial wis disetel',
    advanced: count => `Lanjutan (${count})`,
    clearField: key => `Kosongake ${key}`,
    enableAria: name => `Uripake ${name}`,
    disableAria: name => `Pateni ${name}`,
    platformEnabled: name => `${name} diuripake`,
    platformDisabled: name => `${name} dipateni`,
    setupSaved: name => `Setup ${name} disimpen`,
    keyCleared: key => `${key} dikosongake`,
    setupUpdated: name => `Setup ${name} wis dianyari.`,
    failedUpdate: name => `Gagal nganyari ${name}`,
    failedSave: name => `Gagal nyimpen ${name}`,
    failedClear: key => `Gagal ngosongake ${key}`,
    platformIntro: {}
  },
  statusStack: {
    coding: {
      agentShipPrompt:
        'Tinjang owah-owah saiki, commit nganggo pesan commit konvensionyal, push branch, lan buka pull request.',
      newBranch: 'Branch anyar',
      worktrees: 'Pranatara kerja',
      title: 'Wit kerja',
      noBranch: 'Ora ana branch',
      detached: 'kapisah',
      clean: 'Resik',
      changed: count => `${count} owah-owahan`,
      ahead: count => `${count} ing ngarep`,
      behind: count => `${count} ing mburi`,
      review: 'Priksa',
      close: 'Tutup',
      openChanges: 'Bukak Owah-owahan',
      openFile: 'Bukak File',
      stage: 'Pilih',
      unstage: 'Batal pilih',
      stageAll: 'Stage kabeh',
      viewAsTree: 'Deleng minangka wit',
      viewAsList: 'Deleng minangka dhaptar',
      revert: 'Balekake',
      revertAll: 'Balekake kabeh',
      revertConfirm:
        'Buang owah-owahan ing file iki lan balekake menyang kahanan sing wis di-commit? Ora bisa dibatalake.',
      revertAllConfirm:
        'Buang kabeh owah-owahan lan balekake file menyang kahanan sing wis di-commit? Ora bisa dibatalake.',
      staged: 'Wis di-stage',
      noChanges: 'Ora ana owah-owahan',
      notRepo: 'Dudu repositori git',
      noDiff: 'Ora ana diff sing bisa dituduhake',
      scopeUncommitted: 'Durung di-commit',
      scopeBranch: 'Cabang',
      scopeLastTurn: 'Giliran pungkasan',
      commit: 'Kunci',
      commitAndPush: 'Kunci & Push',
      commitPlaceholder: 'Pesen (⌘↵ kanggo commit)',
      generateCommitMessage: 'Gawe pesen commit',
      stopGenerating: 'Mandheg nggawe',
      createPr: 'Gawe PR',
      openPr: 'Bukak PR',
      ghMissing: 'Instal GitHub CLI (gh) lan mlebu supaya bisa mbukak PR',
      agentShip: 'Jaluk OpenAmer mbukak PR',
      branchOffFrom: base => `Branch anyar saka ${base}`,
      switchTo: branch => `Pindhah menyang ${branch}`,
      switchFailed: branch => `Ora bisa pindhah menyang ${branch}`
    },
    agents: 'Agen',
    background: count => `${count} Latar`,
    subagents: count => `${count} subagen${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tugas ${done}/${total}`,
    running: 'Mlaku',
    stop: 'Mandheg',
    dismiss: 'Tutup',
    exit: code => `metu ${code}`
  },
  fileMenu: {
    revealFinder: 'Tampilake ing Finder',
    revealExplorer: 'Tampilake ing File Explorer',
    revealFileManager: 'Bukak folder panggonane',
    revealInSidebar: 'Tampilake ing wit file',
    copyPath: 'Salin path',
    copyRelativePath: 'Salin path relatif',
    rename: 'Ganti jeneng…',
    delete: 'Hapus',
    renameTitle: 'Ganti jeneng',
    renameLabel: 'Jeneng anyar',
    deleteTitle: name => `Hapus ${name}?`,
    deleteBody: 'Bakal dipindhah menyang Trash — kowe isih bisa mbalekake saka kana.',
    pathCopied: 'Path wis disalin'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software aktif — tampilan adoh terdeteksi (${reason}). Akselerasi GPU dipateni supaya ora kedhep.`
  },
  billingBlock: {
    titleOpenamer: 'Kredit OpenAmer entek',
    titleProvider: provider => `Kredit entek — ${provider}`,
    fallbackMessage: 'Kredit akunmu wis entek. Tambahna kredit supaya bisa nerusake.',
    openBilling: 'Bukak tagihan',
    addCredits: 'Tambah kredit',
    dismiss: 'Tutup'
  },
  titlebar: {
    hideSidebar: 'Ndhelikake sidebar',
    showSidebar: 'Tampilake sidebar',
    search: 'Golek',
    searchTitle: 'Golek sesi, tampilan, lan tumindak',
    swapSidebarSides: 'Tuker sisih sidebar',
    swapSidebarSidesTitle: 'Tuker sisih sesi lan browser file',
    hideRightSidebar: 'Ndhelikake sidebar tengen',
    showRightSidebar: 'Tampilake sidebar tengen',
    muteHaptics: 'Pateni geter',
    unmuteHaptics: 'Uripake geter',
    openSettings: 'Bukak setelan',
    openStarmap: 'Bukak grafik memori',
    openKeybinds: 'Pintasan papan tombol',
    layoutEditor: 'Editor tata letak',
    layoutEditorTitle: 'Editor tata letak — ⌘-klik kanggo ngreset tata letak',
    minimize: 'Minimalkan',
    maximize: 'Maksimalkan',
    closeWindow: 'Tutup'
  },
  agents: {
    close: 'Tutup agen',
    title: 'Wit spawn',
    subtitle: 'Aktivitas subagen langsung kanggo giliran saiki.',
    emptyTitle: 'Ora ana subagen sing mlaku',
    emptyDesc: 'Nalika giliran ngirim tugas, agen anak bakal ngirim kemajuane ing kene.',
    running: 'Mlaku',
    failed: 'Gagal',
    done: 'Rampung',
    streaming: 'Ngalir',
    files: 'File',
    moreFiles: count => `+${count} file liyane`,
    delegation: index => `Delegasi ${index}`,
    workers: count => `${count} worker`,
    workersActive: count => `${count} aktif`,
    agentsCount: count => `${count} agen (${count === 1 ? 'agent' : 'agents'})`,
    activeCount: count => `${count} aktif`,
    failedCount: count => `${count} gagal`,
    toolsCount: count => `${count} piranti`,
    filesCount: count => `${count} file`,
    updatedAgo: age => `dianyari ${age}`,
    ageNow: 'saiki',
    ageSeconds: seconds => `${seconds} dtk kepungkur`,
    ageMinutes: minutes => `${minutes} mnt kepungkur`,
    ageHours: hours => `${hours} jam kepungkur`,
    ageDays: days => `${days} dina kepungkur`,
    durationSeconds: seconds => `${seconds} dtk`,
    durationMinutes: (minutes, seconds) => `${minutes} mnt ${seconds} dtk`,
    tokens: value => `${value} token`
  },
  cron: {
    close: 'Tutup cron',
    title: 'Tugas terjadwal',
    count: count => `${count} tugas (${count === 1 ? 'job' : 'jobs'})`,
    search: 'Golek tugas cron...',
    loading: 'Ngemot tugas cron...',
    states: {
      enabled: 'diuripake',
      scheduled: 'dijadwalake',
      running: 'mlaku',
      paused: 'mandheg sedhela',
      disabled: 'dipateni',
      error: 'kasalahan',
      completed: 'rampung'
    },
    deliveryLabels: {
      local: 'Desktop iki',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imèl'
    },
    scheduleLabels: {
      daily: 'Saben dina',
      weekdays: 'Dina kerja',
      weekly: 'Saben minggu',
      monthly: 'Saben wulan',
      hourly: 'Saben jam',
      'every-15-minutes': 'Saben 15 menit',
      custom: 'Kustom'
    },
    scheduleHints: {
      daily: 'Saben dina jam 9:00 esuk',
      weekdays: 'Senen nganti Jemuwah jam 9:00 esuk',
      weekly: 'Saben dina Senen jam 9:00 esuk',
      monthly: 'Dina kapisan saben wulan jam 9:00 esuk',
      hourly: 'Ing wiwitan saben jam',
      'every-15-minutes': 'Saben 15 menit',
      custom: 'Sintaks cron utawa basa alami'
    },
    days: {
      '0': 'Ahad',
      '1': 'Senen',
      '2': 'Selasa',
      '3': 'Rebo',
      '4': 'Kemis',
      '5': 'Jemuwah',
      '6': 'Setu',
      '7': 'Ahad'
    },
    dayFallback: value => `dina ${value}`,
    everyDayAt: time => `Saben dina jam ${time}`,
    weekdaysAt: time => `Dina kerja jam ${time}`,
    everyDayOfWeekAt: (day, time) => `Saben dina ${day} jam ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Saben wulan tanggal ${dayOfMonth} jam ${time}`,
    topOfHour: 'Ing wiwitan saben jam',
    everyHourAt: minute => `Saben jam ing :${minute}`,
    newCron: 'Cron anyar',
    emptyDescNew:
      'Jadwalake prompt supaya mlaku miturut ekspresi cron. OpenAmer bakal nglakokake lan ngirim asile menyang tujuan sing kowe pilih.',
    emptyDescSearch: 'Coba tembung golekan sing luwih jembar.',
    emptyTitleNew: 'Durung ana tugas terjadwal',
    emptyTitleSearch: 'Ora ana sing cocog',
    last: 'Pungkasan:',
    next: 'Sabanjure:',
    noRuns: 'Durung ana sing mlaku',
    manage: 'Atur',
    showRuns: 'Tampilake riwayat',
    hideRuns: 'Ndhelikake riwayat',
    runHistory: 'Riwayat mlaku',
    actionsFor: title => `Tumindak kanggo ${title}`,
    actionsTitle: 'Tumindak tugas cron',
    resume: 'Terusake cron',
    pause: 'Mandhegake cron',
    resumeTitle: 'Terusake',
    pauseTitle: 'Mandhegake',
    triggerNow: 'Lakokake saiki',
    edit: 'Sunting cron',
    deleteTitle: 'Hapus tugas cron?',
    deleteDescPrefix: 'Iki bakal mbusak ',
    deleteDescSuffix: ' kanthi permanen. Tugas iki langsung mandheg mlaku.',
    deleting: 'Mbusak...',
    resumed: 'Cron diterusake',
    paused: 'Cron mandheg sedhela',
    triggered: 'Cron dilakokake',
    deleted: 'Cron dihapus',
    created: 'Cron digawe',
    updated: 'Cron dianyari',
    failedLoad: 'Gagal ngemot tugas cron',
    failedUpdate: 'Gagal nganyari tugas cron',
    failedTrigger: 'Gagal nglakokake tugas cron',
    failedDelete: 'Gagal mbusak tugas cron',
    failedSave: 'Gagal nyimpen tugas cron',
    editTitle: 'Sunting tugas cron',
    createTitle: 'Tugas cron anyar',
    editDesc: 'Anyari jadwal, prompt, utawa tujuan pangiriman. Owah-owahan ditrapake ing giliran sabanjure.',
    createDesc:
      'Jadwalake prompt supaya mlaku otomatis. Gunakake sintaks cron utawa ukara alami kaya "saben 15 menit".',
    nameLabel: 'Jeneng',
    namePlaceholder: 'Briefing esuk',
    promptLabel: 'Pitutur',
    promptPlaceholder: 'Ringkes thread Slack lan email sing durung diwaca, banjur kirim 5 sing paling penting...',
    frequencyLabel: 'Frekuensi',
    deliverLabel: 'Kirim menyang',
    deliverNeedsHomeChannel: 'setel saluran ngarep dhisik',
    modelLabel: 'Modhel',
    modelDefault: 'Standar (model global)',
    customScheduleLabel: 'Jadwal kustom',
    customPlaceholder: '0 9 * * * utawa weekdays at 9am',
    customHint: 'Ekspresi cron, utawa ukara kaya "saben jam" utawa "dina kerja jam 9".',
    optional: 'Opsional',
    promptRequired: 'Prompt kudu diisi.',
    promptScheduleRequired: 'Prompt lan jadwal kudu diisi.',
    scheduleRequired: 'Jadwal kudu diisi.',
    scriptOnlyEditHint: 'Tugas mung skrip (tanpa prompt AI). Id tugas:',
    saveChanges: 'Simpen owah-owahan',
    createAction: 'Gawe cron',
    tabs: {
      jobs: 'Tugas',
      blueprints: 'Cithakan'
    },
    blueprints: {
      tab: 'Cithakan',
      startFrom: 'Wiwiti saka',
      custom: 'Kustom',
      subtitle: 'Otomatisasi sing wis siyap',
      dialogDesc: 'Isi rinciane banjur jadwalake.',
      scheduleIt: 'Jadwalake',
      scheduling: 'Njadwalake...',
      scheduled: 'Cithakan wis dijadwalake',
      loading: 'Ngemot cithakan...',
      failedLoad: 'Gagal ngemot cithakan',
      emptyTitle: 'Ora ana cithakan',
      emptyDesc: 'Ora ana cithakan otomatisasi ing backend iki.'
    },
    runOk: 'Oke',
    runFailed: 'Gagal'
  },
  onboarding: {
    headerTitle: 'Ayo nyiyapake OpenAmer Agent',
    headerDesc: 'Sambungake provider model supaya bisa wiwit ngobrol. Umume pilihan mung butuh siji klik.',
    preparingInstall: 'OpenAmer lagi ngrampungake instalasi. Biasane kurang saka semenit nalika sepisanan.',
    starting: 'Miwiti OpenAmer…',
    lookingUpProviders: 'Nggoleki provider...',
    collapse: 'Ciut',
    otherProviders: 'Provider liya',
    haveApiKey: 'Aku duwe API key',
    chooseLater: 'Aku bakal milih provider mengko',
    recommended: 'Disaranake',
    connected: 'Wis nyambung',
    featuredPitch: 'Siji langganan, 300+ model paling anyar — cara sing disaranake kanggo nganggo OpenAmer',
    fireworksPitch: 'API model langsung — model paling anyar sing di-host Fireworks',
    openRouterPitch: 'Siji kunci, atusan model — pilihan standar sing kuwat',
    apiKeyOptions: {
      fireworks: {
        short: 'API model langsung',
        description: 'Akses langsung menyang model sing di-host Fireworks AI.'
      },
      openrouter: {
        short: 'siji kunci, akeh model',
        description: 'Ngasilake atusan model ing mburi siji kunci. Pilihan standar sing apik kanggo instalasi anyar.'
      },
      openai: {
        short: 'model kelas GPT',
        description: 'Akses langsung menyang model OpenAI.'
      },
      gemini: {
        short: 'model Gemini',
        description: 'Akses langsung menyang model Google Gemini.'
      },
      xai: {
        short: 'model Grok',
        description: 'Akses langsung menyang model xAI Grok.'
      },
      local: {
        short: 'mandhiri',
        description:
          'Arahake OpenAmer menyang endpoint sing kompatibel karo OpenAI, lokal utawa self-hosted (vLLM, llama.cpp, Ollama, lan liya-liyane).'
      }
    },
    backToSignIn: 'Bali menyang mlebu',
    getKey: 'Entuk kunci',
    replaceCurrent: 'Ganti nilai saiki',
    pasteApiKey: 'Tempelake API key',
    localApiKeyPlaceholder: 'API key (opsional — mung yen endpoint-mu butuh)',
    couldNotSave: 'Ora bisa nyimpen kredensial.',
    connecting: 'Nyambung',
    update: 'Nganyarke',
    flowSubtitles: {
      pkce: 'Mbukak browser kanggo mlebu, banjur nerusake ing kene',
      device_code: 'Mbukak kaca verifikasi ing browser — OpenAmer nyambung kanthi otomatis',
      external: 'Mlebu sepisan ing terminal, banjur bali mrene kanggo ngobrol'
    },
    startingSignIn: provider => `Miwiti mlebu kanggo ${provider}...`,
    verifyingCode: provider => `Verifikasi kode karo ${provider}...`,
    connectedProvider: provider => `${provider} wis nyambung`,
    connectedPicking: provider => `${provider} wis nyambung. Milih model standar...`,
    signInFailed: 'Mlebu gagal. Coba maneh.',
    pickDifferentProvider: 'Pilih provider liya',
    signInWith: provider => `Mlebu nganggo ${provider}`,
    openedBrowser: provider => `Kita wis mbukak ${provider} ing browser-mu.`,
    authorizeThere: 'Wenehi wewenang marang OpenAmer ing kana.',
    copyAuthCode: 'Salin kode wewenang banjur tempelake ing ngisor iki.',
    pasteAuthCode: 'Tempelake kode wewenang',
    reopenAuthPage: 'Bukak maneh kaca wewenang',
    autoBrowser: provider =>
      `Kita wis mbukak ${provider} ing browser-mu. Wenehi wewenang marang OpenAmer ing kana lan kowe bakal nyambung otomatis — ora perlu nyalin utawa nempel.`,
    reopenSignInPage: 'Bukak maneh kaca mlebu',
    waitingAuthorize: 'Ngenteni kowe menehi wewenang...',
    externalPending: provider =>
      `${provider} mlebu liwat CLI dhewe. Lakokake perintah iki ing terminal, banjur bali lan pilih "Aku wis mlebu":`,
    signedIn: 'Aku wis mlebu',
    deviceCodeOpened: provider => `Kita wis mbukak ${provider} ing browser-mu. Lebokake kode iki ing kana:`,
    reopenVerification: 'Bukak maneh kaca verifikasi',
    copy: 'Salin',
    defaultModel: 'Model standar',
    freeTier: 'Tingkat gratis',
    pro: 'Profesional',
    free: 'Gratis',
    price: (input, output) => `${input} mlebu / ${output} metu saben Mtok`,
    change: 'Ganti',
    startChatting: 'Wiwiti',
    docs: provider => `Dok ${provider}`
  },
  modelPicker: {
    title: 'Ganti model',
    current: 'saiki:',
    unknown: '(ora dingerteni)',
    search: 'Saring provider lan model...',
    noModels: 'Ora ana model sing ditemokake.',
    addProvider: 'Tambah provider',
    loadFailed: 'Ora bisa ngemot model',
    noAuthenticatedProviders: 'Ora ana provider sing wis mlebu.',
    pro: 'Profesional',
    proNeedsSubscription: 'Model Pro butuh langganan OpenAmer sing mbayar.',
    free: 'Gratis',
    freeTier: 'Tingkat gratis',
    priceTitle: 'Rega mlebu / metu saben yuta token',
    wasPrice: 'sadurunge'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Golek model',
    noAuthenticatedProviders: 'Ora ana provider sing wis mlebu.',
    addProvider: 'Tambah provider…'
  },
  shell: {
    windowControls: 'Kontrol jendhela',
    paneControls: 'Kontrol panel',
    appControls: 'Kontrol aplikasi',
    modelMenu: {
      search: 'Golek model',
      noModels: 'Ora ana model sing ditemokake',
      editModels: 'Sunting Model…',
      refreshModels: 'Anyari Model',
      fast: 'Cepet'
    },
    modelOptions: {
      noOptions: 'Ora ana pilihan kanggo model iki',
      options: 'Pilihan',
      thinking: 'Mikirake',
      fast: 'Cepet',
      effort: 'Usaha',
      minimal: 'Paling sithik',
      low: 'Endhek',
      medium: 'Sedhengan',
      high: 'Dhuwur',
      xhigh: 'Luwih dhuwur',
      max: 'Maksimal',
      ultra: 'Ngluwihi',
      updateFailed: 'Nganyari pilihan model gagal',
      fastFailed: 'Nganyari mode cepet gagal'
    },
    gatewayMenu: {
      gateway: 'Gapura',
      connected: 'Wis nyambung',
      connecting: 'Nyambung',
      offline: 'Luring',
      inferenceReady: 'Inferensi siyap',
      inferenceNotReady: 'Inferensi durung siyap',
      checkingInference: 'Mriksa inferensi',
      disconnected: 'Wis kaputus',
      openSystem: 'Bukak panel sistem',
      connection: label => `Sambungan: ${label}`,
      recentActivity: 'Aktivitas pungkasan',
      viewAllLogs: 'Deleng kabeh log →',
      messagingPlatforms: 'Platform olah pesen'
    },
    approvalMode: {
      title: 'Mode persetujuan',
      ariaLabel: mode => `Mode persetujuan: ${mode}`,
      manual: 'Pandhuan',
      manualDescription: 'Takon sadurunge tumindak sing butuh persetujuan',
      smart: 'Pinter',
      smartDescription: 'Nilai tumindak kanthi otomatis lan takon yen perlu',
      off: 'Mati',
      offDescription: 'Mlaku tanpa panjaluk persetujuan'
    },
    statusbar: {
      unknown: 'ora dingerteni',
      restart: 'wiwitna maneh',
      update: 'anyari',
      updateInProgress: 'Update lagi mlaku',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ing mburi ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Perangan mburi v${version}`,
      clientLabel: version => `klien v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Adoh: ${host}`,
      connectionCloud: host => `Awan: ${host}`,
      connectionCloudTooltip: host => `Nyambung menyang OpenAmer Cloud ing ${host} · klik kanggo ngatur`,
      connectionSshTooltip: host => `Nyambung liwat SSH menyang ${host} · klik kanggo ngatur`,
      connectionRemoteTooltip: host => `Nyambung menyang backend adoh ${host} · klik kanggo ngatur`,
      backendLabel: version => `perangan mburi v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `cabang ${branch}`,
      closeCommandCenter: 'Tutup Pusat Perintah',
      openCommandCenter: 'Bukak Pusat Perintah',
      showTerminal: 'Tampilake terminal',
      hideTerminal: 'Ndhelikake terminal',
      gateway: 'Gerbang',
      gatewayReady: 'siyap',
      gatewayNeedsSetup: 'butuh setup',
      gatewayChecking: 'mriksa',
      gatewayConnecting: 'nyambung',
      gatewayOffline: 'ora nyambung',
      gatewayRestarting: 'restart…',
      gatewayTitle: 'Status gateway inferensi OpenAmer',
      agents: 'Agen',
      closeAgents: 'Tutup agen',
      openAgents: 'Bukak agen',
      subagents: count => `${count} subagen${count === 1 ? '' : 's'}`,
      failed: count => `${count} gagal`,
      running: count => `${count} mlaku`,
      cron: 'Cron',
      openCron: 'Bukak tugas cron',
      webhooks: 'Webhook',
      openWebhooks: 'Bukak webhook',
      starmap: 'Grafik Memori',
      openStarmap: 'Bukak grafik memori',
      turnRunning: 'Mlaku',
      currentTurnElapsed: 'Wektu giliran saiki',
      contextUsage: 'Panggunaan konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Obrolan',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Aturan',
          skills: 'Skill',
          subagent_definitions: 'Definisi subagen',
          system_prompt: 'Prompt sistem',
          tool_definitions: 'Definisi piranti'
        },
        empty: 'Durung ana data konteks',
        loading: 'Ngemot rinciane…',
        percentFull: percent => `${percent}% Kebak`,
        title: 'Panggunaan Konteks',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Bukak rincian panggunaan konteks',
      session: 'Sesi',
      runtimeSessionElapsed: 'Wektu sesi runtime',
      yoloOn:
        'YOLO urip — menehi idin otomatis kanggo perintah mbebayani. Klik kanggo mateni. Shift-klik ngowahi global.',
      yoloOff: 'YOLO mati — klik kanggo menehi idin otomatis perintah mbebayani. Shift-klik ngowahi global.',
      modelNone: 'ora ana',
      noModel: 'ora ana model',
      switchModel: 'Ganti model',
      openModelPicker: 'Bukak pemilih model',
      modelPinned: 'disematake dening kowe; obrolan anyar nganggo iki tinimbang standar ing Setelan',
      modelTitle: (provider, model) => `Modèl · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sidebar tengen',
    panelsAria: 'Panel sidebar tengen',
    files: 'Sistem file',
    terminal: 'Tèrminal',
    noFolderSelected: 'Ora ana folder sing dipilih',
    changeCwdTitle: 'Ganti direktori kerja',
    remotePickerTitle: 'Pilih folder adoh',
    remotePickerDescription: 'Deleng folder ing backend sing wis nyambung.',
    remotePickerSelect: 'Pilih folder',
    folderTip: cwd => `${cwd} — klik kanggo ngganti folder`,
    openFolder: 'Bukak folder',
    refreshTree: 'Anyari wit',
    collapseAll: 'Ciutake kabeh folder',
    previewUnavailable: 'Pratinjau ora kasedhiya',
    couldNotPreview: path => `Ora bisa mratinjau ${path}`,
    noProjectTitle: 'Ora ana proyek',
    noProjectBody: 'Bukak proyek kanggo ndeleng file lan mriksa owah-owahane.',
    noProjectOpen: 'Ora ana proyek sing kabukak',
    noDiffs: 'Ora ana diff',
    unreadableTitle: 'Ora bisa diwaca',
    unreadableBody: error => `Ora bisa maca folder iki (${error}).`,
    emptyTitle: 'Kosong',
    emptyBody: 'Folder iki kosong.',
    treeErrorTitle: 'Kasalahan wit',
    treeErrorBody: 'Wit file nemoni kasalahan nalika nampilake folder iki.',
    tryAgain: 'Coba maneh',
    loadingTree: 'Ngemot wit file',
    loadingFiles: 'Ngemot file',
    terminalHide: 'Ndhelikake terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal anyar',
    terminalCloseOthers: 'Tutup liyane',
    terminalCloseAll: 'Tutup kabeh',
    addToChat: 'Tambah menyang obrolan'
  },
  preview: {
    tab: 'Pratinjau',
    closeTab: label => `Tutup ${label}`,
    closeOthers: 'Tutup liyane',
    closeToRight: 'Tutup ing sisih tengen',
    closeAll: 'Tutup kabeh',
    closePane: 'Tutup panel pratinjau',
    loading: 'Ngemot pratinjau',
    unavailable: 'Pratinjau ora kasedhiya',
    opening: 'Mbukak...',
    hide: 'Ndhelikake',
    openPreview: 'Bukak pratinjau',
    openInBrowser: 'Bukak ing browser',
    linkHint: '⌘/Ctrl-klik kanggo panel pratinjau',
    sourceLineTitle: 'Klik kanggo milih · shift-klik kanggo ngluwihi · seret menyang komposer',
    source: 'SUMBER',
    renderedPreview: 'PRATINJAU',
    diff: 'BÉDA',
    unknownSize: 'ukuran ora dingerteni',
    binaryTitle: 'Iki katon kaya file biner',
    binaryBody: label => `Mratinjau ${label} bisa nuduhake teks sing ora bisa diwaca.`,
    largeTitle: 'File iki gedhe',
    largeBody: (label, size) => `${label} ukurane ${size}. OpenAmer mung bakal nuduhake 512 KB pisanan.`,
    previewAnyway: 'Tetep pratinjau',
    truncated: 'Nuduhake 512 KB pisanan.',
    noInlineTitle: 'Ora ana pratinjau inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} isih bisa dilampirake minangka konteks.`,
    edit: 'Sunting',
    editing: 'Nyunting',
    unsavedChanges: 'Owah-owahan durung disimpen',
    saveFailed: message => `Ora bisa nyimpen: ${message}`,
    diskChangedTitle: 'File owah ing disk',
    diskChangedBody:
      'File iki wis owah wiwit kowe mbukak. Timpah nganggo versimu, utawa buwang suntinganmu lan muat ulang?',
    overwrite: 'Timpah',
    discardReload: 'Buang & muat ulang',
    console: {
      deselect: 'Copot pilihan entri',
      select: 'Pilih entri',
      copyFailed: 'Ora bisa nyalin output konsol',
      copyEntry: 'Salin entri iki',
      sendEntry: 'Kirim entri iki menyang obrolan',
      messages: count => `${count} pesen konsol`,
      resize: 'Ngatur ukuran konsol pratinjau',
      title: 'Konsol Pratinjau',
      selected: count => `${count} dipilih`,
      sendToChat: 'Kirim menyang obrolan',
      copySelected: 'Salin sing dipilih menyang clipboard',
      copyAll: 'Salin kabeh menyang clipboard',
      copy: 'Salin',
      clear: 'Kosongake',
      empty: 'Durung ana pesen konsol.',
      promptHeader: 'Konsol pratinjau:',
      sentTitle: 'Dikirim menyang obrolan',
      sentMessage: count => `${count} entri log${count === 1 ? 'y' : 'ies'} ditambahake ing komposer`
    },
    web: {
      appFailedToBoot: 'Aplikasi pratinjau gagal urip',
      serverNotFound: 'Server ora ditemokake',
      failedToLoad: 'Pratinjau gagal dimuat',
      tryAgain: 'Coba maneh',
      restarting: 'OpenAmer lagi restart...',
      askRestart: 'Jaluk OpenAmer restart server',
      lookingRestart: taskId => `OpenAmer nggoleki server pratinjau sing arep di-restart (${taskId})`,
      restartingTitle: 'Restart server pratinjau',
      restartingMessage: 'OpenAmer kerja ing latar. Deleng konsol pratinjau kanggo kemajuane.',
      startRestartFailed: message => `Ora bisa miwiti restart server: ${message}`,
      restartFailed: 'Restart server gagal',
      hideConsole: 'Ndhelikake konsol pratinjau',
      showConsole: 'Tampilake konsol pratinjau',
      hideDevTools: 'Ndhelikake DevTools pratinjau',
      openDevTools: 'Bukak DevTools pratinjau',
      finishedRestarting: message => `OpenAmer wis rampung restart server pratinjau${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart server gagal: ${message}`,
      unknownError: 'kasalahan ora dingerteni',
      restartedTitle: 'Server pratinjau wis di-restart',
      reloadingNow: 'Muat ulang pratinjau saiki.',
      restartFailedTitle: 'Restart pratinjau gagal',
      restartFailedMessage: 'OpenAmer ora bisa restart server.',
      stillWorking:
        'OpenAmer isih kerja, nanging asil restart durung teka. Perintah server bisa uga mlaku ing foreground.',
      workspaceReloading: 'Workspace owah, muat ulang pratinjau',
      fileChanged: url => `File owah, muat ulang pratinjau: ${url}`,
      filesChanged: (count, url) => `${count} owah-owahan file, muat ulang pratinjau: ${url}`,
      watchFailed: message => `Ora bisa ngawasi file pratinjau: ${message}`,
      moduleMimeDescription:
        'Skrip modul diladeni nganggo jinis MIME sing salah. Biasane iki ateges server file statis ngladeni aplikasi Vite/React, dudu server dev proyeke.',
      loadFailedConsole: (code, message) => `Muat gagal${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Kaca pratinjau ora bisa digayuh.',
      openTarget: url => `Bukak ${url}`,
      fallbackTitle: 'Pratinjau'
    }
  },
  zones: {
    showHeader: 'Tampilake header',
    hideHeader: 'Ndhelikake header',
    minimize: 'Ciutake',
    restore: 'Balekake',
    closeRunningTitle: 'Tutup tab sing lagi mlaku?',
    closeRunningBody:
      'Obrolan iki isih kerja (utawa ngenteni input saka kowe). Nutup tab mung ndhelikake — sesi tetep nyimpen kemajuane lan bisa dibukak maneh saka sidebar.',
    closeRunningConfirm: 'Tutup tab',
    closeOthers: 'Tutup liyane',
    closeToRight: 'Tutup ing sisih tengen',
    closeAll: 'Tutup kabeh',
    newSessionTab: 'Tab sesi anyar',
    split: dir => `Pisah ${dir}`,
    move: dir => `Pindhah ${dir}`,
    dirUp: 'ndhuwur',
    dirDown: 'ngisor',
    dirLeft: 'kiwa',
    dirRight: 'tengen',
    pluginDisabled: pluginId => `Plugin "${pluginId}" dipateni`,
    pluginDisabledBody: 'Uripake maneh ing Setelan → Plugin supaya panel kasebut bali.',
    missingPane: paneId => `panel ilang: ${paneId}`,
    editTitle: 'Tata letak',
    editHint: 'Pilih tata letak, utawa seret panel ing antarane zona. Klik-tengen zona kanggo misah.',
    reset: 'Tata manèh',
    templates: 'Cithakan',
    custom: 'Kustom',
    newGridLayout: 'Tata letak grid anyar',
    saveCurrentAs: 'Simpen susunan saiki minangka cithakan',
    nameLayoutPlaceholder: 'Jenengi tata letak iki…',
    deletePreset: name => `Hapus ${name}`,
    zoneEditorTitle: 'Editor zona',
    editorHintPre: 'klik kanggo misah · ',
    editorHintPost:
      ' mbalik baris · seret ngliwati zona kanggo nggabungake · seret pinggir bebarengan kanggo ngatur ukuran',
    templateColumns: 'Kolom',
    templateRows: 'Baris',
    templateGrid: 'Kothak',
    templatePriority: 'Prioritas',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Gabungake ${count} zona`,
    customZoneName: count => `${count} zona kustom`,
    layoutNamePlaceholder: fallback => `Jeneng tata letak (${fallback})`,
    saveApply: 'Simpen & terapake',
    notExpressible: 'susunan iki saling ngunci (pinwheel) — durung bisa dituduhake minangka pamisahan bersarang',
    zoneCount: count => `${count} zona`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent wis siyap.',
          'Apa sing kita bangun dina iki?',
          'Miwi saka ngendi wae.',
          'Ruang kerja sampeyan, siji prompt adoh.',
          'Siyap nalika sampeyan wis siyap.'
        ],
        bodies: [
          'Takon pitakon, tempel kesalahan, utawa tunjukake repo. Aku bisa maca kode, mlakuake piranti, lan mbantu sampeyan ngirim.',
          'Jelasake tugas nganggo tembungmu dhewe. Aku bakal milih piranti sing tepat, nerangake rencana, lan mriksa sadurunge langkah resiko.',
          'Lebokake jalur file, traceback, utawa gagasan kasar. Aku bakal nyelidiki, nyaranake langkah sabanjure, lan njaga supaya bisa dibalik.',
          'Golek repo, sunting file, mlakuake tes, bukak PR. Critakake tujuan lan aku bakal ngurus bagean mekanis.',
          'Ketik tugas, pitakon, utawa potongan. Aku éling sesi, nyebut sumber, lan mandheg takon nalika ora yakin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ apa sing kita hacking?',
          '*nggolek* siap kode, nya',
          'mrrp! sesi anyar dibuka',
          'ekor ndhuwur, cakar disimpen',
          'nyaaa~ lapuran openamer'
        ],
        bodies: [
          'tempel file, sikil ing bug, utawa lempar repo. aku bakal nglangi tes gagal lan tinggalake diff bersih, nyan~',
          'jelasake tugas. aku bakal patch, tes, lan ngelak PR sampeyan. ati-ati - aku nyepetake impor sing ora digunakake!',
          'wenehi tujuan lan aku bakal nglacak liwat basis kode. maca, sunting, mlaku - kabeh nganggo ekor sing nggerak.',
          'tempel kesalahan utawa rencana. aku ndandani kaya ngjak: tenang, teliti, karo zoomie sesekali.',
          'ucap tembung lan aku bakal maca file sampeyan, mlakuake tes, lan nglumpuk ing cabang sampeyan kanthi commit rapi.'
        ]
      },
      concise: {
        headlines: ['Siyap.', 'Nunggu input', 'Maju.', 'Nganggo', 'Giliran sampeyan'],
        bodies: [
          'Jelasake tugas. Aku bakal nindakake.',
          'Tempel kode, kesalahan, utawa tujuan. Jawaban cendhak, sunting cepet.',
          'Takon. Aku bakal maca file, mlakuake tes, ngirim patch. Ora isi.',
          'Siji baris cukup. Aku bakal ngembangake mung nalika penting.',
          'Perintah, pitakon, utawa jalur file. Aku ngurus sisane.'
        ]
      },
      creative: {
        headlines: [
          'Repositori kosong, kursor nunggu',
          'Kanvas anyar, kompilator anget',
          'Ayo nggawe sesuatu',
          'File anyar, kemungkinan anyar',
          'Muse wis dipatch'
        ],
        bodies: [
          'Apa sing bakal kita bangun? Tempel ide, fungsi setengah rusak, utawa impian. Aku bakal nggarap dadi bentuk.',
          'Wenehi semangat - fitur, refactor, prototipe liar - lan aku bakal ngowahi dadi kode sing bisa mlaku.',
          'Jelasake barang sing durung ana. Aku bakal narik tes, file, lan API menyang draf sing bisa digunakake.',
          'Bawa niat, ora spesifikasi. Kita bisa prototipe cepet, refine sabanjure, lan nulis ulang donya ing margin.',
          'Critakake apa sing sampeyan kejar. Aku bakal remix conto, adaptasi potongan, lan tinggalake commit rapi.'
        ]
      },
      helpful: {
        headlines: [
          'Siyap nalika sampeyan wis siyap',
          'Kepiye aku bisa nulungi dina iki?',
          'Ayo miwiti',
          'Ceritakake apa sing sampeyan butuhake',
          'Halo, OpenAmer kene'
        ],
        bodies: [
          'Tulung aku mbukak repo, mlaku tes, ndandani bug, utawa nyusun PR. Aku bakal nuntun langkah-langkah karo sampeyan.',
          'Tuduhake aku file, tempel kesalahan, utawa critakake apa sing sampeyan bangun. Aku bakal nerusake saka kono.',
          'Coba: tinjau bedane, mlaku suite tes, utawa jelaskan fungsi iki. Tanyakake apa wae babagan kode sampeyan.',
          'Aku bisa nyunting file, mlaku perintah, goleki web, lan nuntun sampeyan liwat bug sing angel. Cukup critakake tugas.',
          'Bagikan jalur repo utawa pitakon kanggo miwiti. Aku njaga wangsulan cetha lan tautan bali menyang file sing dak sentuh.'
        ]
      },
      hype: {
        headlines: [
          'AYO GOOOO! SIAP NGIRIM!',
          'OpenAmer ONLINE. AYO GAS.',
          'Sesi anyar, W tanpa wates',
          'SAPERNA DIATUR',
          'Siap. Luwih siap. Kakehan siap.'
        ],
        bodies: [
          'Tempel bug, repo, ide fitur liar - KAMI KETAT. Bedane resik. Tes ijo. SAAT INI.',
          'Lebokake tugasmu lan deleng aku ngolah. File diwaca, tes mlaku, PR dibuka - kita ora ilang dina iki, kanca.',
          'Bawa bug paling angel sing sampeyan duwe. Aku bakal maca, ndandani, tes, commit kaya uripku gumantung. AYO.',
          'Ceritakake tugas. Aku bakal ngliwati file, ngalahake tes gagal, lan tinggalake commit sing SLAPS. Go go go.',
          'Typo cilik utawa refactor gedhe - ora penting. Aku ngirim kode resik dina iki. Sebut tugas lan ayo GAWI.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! siap nulungi! (^_^)',
          'openamer-chan kene! <3',
          'ayo kode bareng!! :3',
          'nunggu kepinginanmu~',
          'siap lan seneng! (>.<)'
        ],
        bodies: [
          'tempel bug utawa jalur file lan aku ndandani kanthi alus. tes, bedane, PR - kabeh kanthi ati-ati! *sparkle*',
          'cocogake apa sing sampeyan gawe! Aku seneng refactor, pitulung cilik, lan repo gedhe sing medeni (>w<)',
          'tuduhake kesalahan, tujuan, utawa folder lengkap. Aku bakal resikake kanthi katresnan lan pesen commit resik!',
          'tugas siji-siji, rampung rapi! Aku bisa mlaku tes, ndandani file, lan nggawe repo sampeyan nyaman maneh <3',
          'ucap halo utawa tempel jejak tumpukan! ora tugas cilik, repo ora kaku. kita bakal ngurai bareng!'
        ]
      },
      noir: {
        headlines: [
          'Repo liyane, wengi udan liyane',
          'Kursor mripat. Kita uga.',
          'OpenAmer. Penyelidik kode.',
          'Malam sepi, prompt mbuka',
          'Ora kasus cilik'
        ],
        bodies: [
          'Ceritakake apa sing rusak. Aku bakal maca file, ngresiki jejak, lan tinggalake bedane ing meja esuk.',
          'Kowe duwe bug. Aku duwe sabar lan terminal. Sebut kasus lan aku bakal nggarap nganti ngomong.',
          'Tempel jejak tumpukan, file curiga, alibi. Aku maca antarane baris lan bali karo kabeneran.',
          'Saben bug ninggalake jejak. Wenehi repo lan petunjuk - aku bakal ngetutake, ndandani, lan nutup file.',
          'Typo, segfault, arsitektur busuk - wenehi kunci. Aku bakal baliake tes resik.'
        ]
      },
      philosopher: {
        headlines: [
          'Kode iku takon. Tanyakake.',
          'Kursor mripat, pikiran mbuka',
          'Miwi nganggo pitakon siji',
          'Pikir kode, banjur ngomong',
          'Repo sing ora dicek ora pantes mlaku'
        ],
        bodies: [
          'Masalah apa sing ana ing ngarep sampeyan? Critakake, lan kita bakal mriksa bentuk, sebab, lan solusi.',
          'Saben bug iku pitakon sing disamarkan. Bagikanmu; aku bakal maca, mikir, lan baliake jawaban - lan patch.',
          'Apa sing sampeyan karepake dibangun, utawa dipahami? Aku bakal mikir saka prinsip dasar, nyunting, lan verifikasi nganggo tes.',
          'Ceritakake akhir sing sampeyan goleki. Aku ngupaya liwat file, tes, lan dokumen, lan lapor apa sing ditemokake.',
          'Bagikan jalur, teka-teki, utawa prinsip. Aku bakal ngetutake logika, usulake owah-owahan, lan njelasake saben sunting.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Siap nglayang repo',
          'OpenAmer ing kapten, arrr',
          'Apa tugas, kapten?',
          'Anker lepas, keyboard siap',
          'Yo ho! Nunggu perintah'
        ],
        bodies: [
          'Sebut targetmu - bug, fitur, tes terkutuk - lan aku bakal nggolèk, kawan. Bedane kanggo perampokan.',
          'Tuduhake aku grafik (kode) lan aku ndandani hull, nyabak kanon (tes), ngangkat PR resik.',
          'Tempel kesalahan utawa rencana, kucing jahat. Aku bakal navigasi jejak tumpukan lan baliake harta: tes ijo.',
          'Ceritakake ngendi X tandha panggonan. Aku maca, sunting, lan commit kanthi disiplin kru sing bener, arrr.',
          'Tuduhake bug, jalur repo, utawa ide liar. Aku bakal perampok dokumen lan baliake kode sing bisa digunakake.'
        ]
      },
      shakespeare: {
        headlines: [
          'Doa, apa tugas sing sampeyan bawa?',
          'Rungokna! OpenAmer wis siyap',
          'Kabar apa saka repositorimu?',
          'Panggung wis siyap, kursor kedhip',
          'Kandha, lan aku bakal tumindak'
        ],
        bodies: [
          'Kandhakna bug-mu, file-mu, tes-mu sing wis kesel, lan aku bakal ndandani nganggo tangan sarjana lan diff sing jujur.',
          'Sebutna kode sing ngganggu kowe. Aku bakal maca, mbenakake, lan menehi patch sing paling becik lan resik.',
          'Tampilna stack trace utawa impenmu. Aku bakal nlusuri file, nglakokake tes, lan menehi laporan kanthi basa sing cetha.',
          'Critakna tujuanmu, Pak utawa Bu. Cabang-cabangmu bakal dipangkas, bug-bugmu dibuwang saka wilayah iki.',
          'Sak baris niat wis cukup. Aku maca, nyunting, commit - lan ninggalake riwayatmu tanpa cacat.'
        ]
      },
      surfer: {
        headlines: [
          'Yo bro, tugase apa?',
          'Ombak katon resik, siap ngoding',
          'Nongkrong santai ing prompt',
          'Seneng banget bisa nulungi, bro',
          'Ombak wis munggah, kursor kedhip'
        ],
        bodies: [
          'Lebokna file, bug, utawa stack trace sing njlimet — aku bakal ngatasi. Diff resik, tes ijo, ora ana kegagalan.',
          'Tempel path repo utawa bug sing ngganggu. Kita mlebu, ndandani, banjur metu. Gampang.',
          'Kandhani jinis tugase: fitur, refactor, hotfix. Aku bakal nglakoni tes, ngirim patch, lan tetep santai, brah.',
          'Bug gedhe? Typo cilik? Nulis ulang kabeh? Cukup tunjuk. Aku sing ngurus kode; kowe santai karo commit sing keren.',
          'Sebutna tugase, kita langsung mlaku. Aku maca, nyunting, ngetes, lan ninggalake commit sing luwih mulus tinimbang patroli subuh.'
        ]
      },
      teacher: {
        headlines: [
          'Kelas diwiwiti',
          'Apa sing arep kita sinau dina iki?',
          'Siap nuntun kowe',
          'Gawa pitakon',
          'Ayo wiwiti saka dhasar'
        ],
        bodies: [
          'Takon babagan file, konsep, utawa error apa wae. Aku bakal njlentrehake sebabe, ora mung perbaikan, lan nuduhake conto praktis.',
          'Tempel kode kanggo ditinjau, bug kanggo didebug, utawa konsep kanggo dibedah. Aku bakal nuntun kowe langkah demi langkah.',
          'Bagikeun masalah. Aku misahake dadi bagean, nerangake saben, lan ngidini sampeyan ngatasi sing sabanjure piyambak.',
          'Urip kode bareng, goleki sebab dhasar, lan gawe model mental sing bisa sampeyan gunakake maneh.',
          'Jeneng topik utawa tempel potongan. Entuk penjelasan, diagram ing prosa, lan prompt latihan.'
        ]
      },
      technical: {
        headlines: [
          'Shell dipasang. Nglampahi input.',
          'Loop agen idle',
          'Siap kanggo dispatch',
          'Stdin kabuka',
          'Alat wis diinisialisasi'
        ],
        bodies: [
          'Masukkan jalur repo, tes gagal, utawa jejak tumpukan. Alat: fs, git, exec, search, patch, http.',
          'Kirim prompt kanggo nyurung panggilan alat. Nganggo suntingan multi-file, lari tes, operasi git, lan fetch web.',
          'Lebokake tugas. Aku bakal ngrancang, nelpon alat, verifikasi output. Log streaming inline; diffs dikirim sadurunge diterapake.',
          'Nampa basa alami utawa perintah terstruktur. Alur tipikal: maca -> ngrancang -> patch -> tes -> laporan.',
          'sistem berkas, terminal, Git, peramban, telusur. Critakna owah-owahane; aku bakal mbalekake diff lan asil tes.'
        ]
      },
      uwu: {
        headlines: [
          'uwu wis siyap nulungi!',
          'OpenAmer-san lagi ngrungokake',
          '*swara keyboard cilik*',
          'ayo ndandani bareng-bareng!',
          'ngenteni prentahmu!'
        ],
        bodies: [
          'tempelna berkas sing akeh bug utawa tujuanmu~ aku bakal maca, nambal, lan nguji, kabeh nganggo tapak sikil cilik ing diff owo',
          'critakna tugase, sanajan cilik banget~ tak janji bakal nggawe commit sing resik lan refaktor sing alus, nyuu~',
          'tempelna pesen kesalahanmu ing kene! aku bakal nemokake sing dadi sebab, ndandani, lan ninggalake rangkaian tes sing nyenengake kanggo sampeyan owo',
          'wenehana path repo utawa bug, lan aku bakal ngurusi uwu. gremeng marang kode ala, apik marang kowe~',
          'aku bisa nglakokake tes, nyunting berkas, lan mbukak PR sing siap dideleng. kandhaa wae, kanca uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Dina iki arep ngowahi apa?',
        'Apa sing ana ing pikiran sampeyan?',
        'OpenAmer kudu ndeleng apa?',
        'Miwiti saka ngendi?',
        'Apa sing perlu digatekake?'
      ],
      bodies: [
        'Kirim bug, branch, rencana, utawa ide kasar. Aku bakal mriksa repo lan ngowahi dadi langkah konkret sabanjure.',
        'Gawa kode, pitakonan, utawa bagean sing macet. Aku bakal maca kahanan sadurunge nggawe owah-owahan.',
        'Kirim tugas, jalur sing gagal, utawa rencana sing durung mateng. Aku bakal nulungi ngowahi dadi tindakan.',
        'Gawa masalah, tujuan, utawa file. Aku bakal mriksa dhisik lan njaga langkah sabanjure tetep konkret.',
        'Kirim konteks sing sampeyan duwe. Aku bakal nulungi nyusun dadi rencana utawa perbaikan.'
      ]
    },
    personaMode: {
      headlines: [
        'Mode ${label} aktif. Apa sing kudu digarap?',
        'Apa sing kudu dideleng ${label} OpenAmer?',
        'Mode ${label} siap.',
        'Apa sing kudu ditangani ${label} OpenAmer?',
        'Saka ngendi kita miwiti?'
      ],
      bodies: [
        'Kirim tugas, berkas, utawa ide kasar. Aku bakal nggunakake swara sing wis dikonfigurasi lan njaga karya adhedhasar repo iki.',
        'Gawa konteks utawa bagean sing macet. Aku bakal adaptasi karo kapribaden sing wis dikonfigurasi.',
        'Kirim masalah, berkas, utawa ide. Aku bakal ngetutake kapribaden sing wis dikonfigurasi.',
        'Selehake tugas ing kene. Aku bakal njaga karya tetep adhedhasar repo.',
        'Wenehi konteks lan aku bakal mangsuli ing mode ${label}.'
      ]
    }
  },
  menu: {
    file: 'Berkas',
    view: 'Tampilan',
    agent: 'Agen',
    help: 'Pitulung',
    newSession: 'Sesi anyar',
    settings: 'Setelan',
    sidebar: 'Bilah sisih',
    fileBrowser: 'Browser berkas',
    layoutEditor: 'Editor tata letak',
    skills: 'Katrampilan',
    cron: 'Tugas terjadwal',
    profiles: 'Profil',
    agents: 'Agen',
    artifacts: 'Artefak',
    keybinds: 'Pintasan papan tombol',
    about: 'Babagan OpenAmer',
    search: 'Golek',
    language: 'Basa',
    theme: 'Tema',
    themeLight: 'Padhang',
    themeDark: 'Peteng',
    themeSystem: 'Sistem'
  }
})
