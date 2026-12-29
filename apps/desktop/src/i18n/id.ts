import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/id'

// id — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const id = defineLocale({
  common: {
    apply: 'Terapkan',
    back: 'Kembali',
    save: 'Simpan',
    saving: 'Menyimpan…',
    cancel: 'Batal',
    change: 'Ubah',
    choose: 'Pilih',
    clear: 'Bersihkan',
    close: 'Tutup',
    collapse: 'Ciutkan',
    confirm: 'Konfirmasi',
    connect: 'Sambungkan',
    connecting: 'Menyambung',
    continue: 'Lanjut',
    copied: 'Tersalin',
    copy: 'Salin',
    copyFailed: 'Gagal menyalin',
    delete: 'Hapus',
    docs: 'Dokumentasi',
    done: 'Selesai',
    error: 'Galat',
    expand: 'Perluas',
    failed: 'Gagal',
    formatJson: 'Format JSON',
    free: 'Gratis',
    loading: 'Memuat…',
    notSet: 'Belum diatur',
    refresh: 'Segarkan',
    remove: 'Hapus',
    replace: 'Ganti',
    retry: 'Coba lagi',
    run: 'Jalankan',
    send: 'Kirim',
    set: 'Atur',
    skip: 'Lewati',
    update: 'Perbarui',
    tryHint: term => `Coba “${term}”`,
    on: 'Nyala',
    off: 'Mati'
  },
  fileMenu: {
    revealFinder: 'Tampilkan di Finder',
    revealExplorer: 'Tampilkan di File Explorer',
    revealFileManager: 'Buka Folder Penampung',
    revealInSidebar: 'Tampilkan di pohon file',
    copyPath: 'Salin Jalur',
    copyRelativePath: 'Salin Jalur Relatif',
    rename: 'Ganti Nama…',
    delete: 'Hapus',
    renameTitle: 'Ganti Nama',
    renameLabel: 'Nama baru',
    deleteTitle: name => `Hapus ${name}?`,
    deleteBody: 'Akan dipindah ke Tempat Sampah — bisa dipulihkan dari sana.',
    pathCopied: 'Jalur tersalin'
  },
  boot: {
    ready: 'OpenAmer Desktop siap',
    desktopBootFailedWithMessage: message => `Gagal memulai desktop: ${message}`,
    steps: {
      connectingGateway: 'Menyambung ke gateway desktop',
      loadingSettings: 'Memuat pengaturan OpenAmer',
      loadingSessions: 'Memuat sesi terbaru',
      startingDesktopConnection: 'Memulai koneksi desktop',
      startingOpenAmerDesktop: 'Memulai OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proses latar belakang OpenAmer berakhir.',
      backgroundExitedDuringStartup: 'Proses latar belakang OpenAmer berakhir saat startup.',
      backendStopped: 'Backend berhenti',
      desktopBootFailed: 'Gagal memulai desktop',
      gatewayConnectionLost: 'Koneksi ke gateway terputus',
      gatewaySignInRequired: 'Perlu masuk ke gateway',
      ipcBridgeUnavailable: 'Jembatan IPC desktop tidak tersedia.'
    },
    failure: {
      title: 'OpenAmer gagal dimulai',
      description:
        'Gateway latar belakang tidak jalan. Coba salah satu langkah pemulihan di bawah. Tidak ada yang menghapus chat atau pengaturan Anda di sini.',
      remoteTitle: 'Perlu masuk ke gateway jarak jauh',
      remoteDescription:
        'Sesi gateway jarak jauh Anda kedaluwarsa. Masuk kembali untuk menyambung ulang. Tidak ada yang menghapus chat atau pengaturan Anda di sini.',
      retry: 'Coba lagi',
      repairInstall: 'Perbaiki instalasi',
      useLocalGateway: 'Gunakan gateway lokal',
      gatewaySettings: 'Pengaturan gateway',
      back: 'Kembali',
      openLogs: 'Buka log',
      repairHint: 'Perbaikan menjalankan ulang penginstal dan bisa memakan beberapa menit di mesin baru.',
      remoteSignInHint: signInLabel =>
        `Keluar dari sesi browser jarak jauh yang tersimpan, lalu buka ${signInLabel}. Gunakan "Gunakan gateway lokal" untuk beralih ke backend bawaan.`,
      signOutAndSignIn: 'Keluar & masuk',
      remoteFailureHint: 'Periksa URL dan masuk di pengaturan gateway, atau beralih ke gateway lokal.',
      hideRecentLogs: 'Sembunyikan log terbaru',
      showRecentLogs: 'Tampilkan log terbaru',
      signedInTitle: 'Sudah masuk',
      signedInMessage: 'Menyambung ulang ke gateway jarak jauh…',
      signInIncompleteTitle: 'Masuk belum lengkap',
      signInIncompleteMessage: 'Jendela masuk tertutup sebelum autentikasi selesai.',
      signInFailed: 'Gagal masuk',
      signInToRemoteGateway: 'Masuk ke gateway jarak jauh',
      signInWithProvider: provider => `Masuk dengan ${provider}`,
      identityProvider: 'penyedia identitas Anda'
    }
  },
  notifications: {
    region: 'Notifikasi',
    hide: 'Sembunyikan',
    show: 'Tampilkan',
    more: count => `${count} lebih banyak ${count === 1 ? 'notifikasi' : 'notifikasi'}`,
    clearAll: 'Bersihkan semua',
    dismiss: 'Tutup notifikasi',
    details: 'Detail',
    copyDetail: 'Salin detail',
    copyDetailFailed: 'Tidak bisa menyalin detail notifikasi',
    backendOutOfDateTitle: 'Backend kedaluwarsa',
    backendOutOfDateMessage:
      'Backend OpenAmer Anda lebih lama dari build desktop ini dan mungkin tidak bekerja dengan baik. Perbarui agar selaras.',
    installMethodUnsupportedTitle: 'Metode instalasi tidak didukung',
    updateOpenAmer: 'Perbarui OpenAmer',
    updateReadyTitle: 'Pembaruan siap',
    updateReadyMessage: count => `${count} perubahan baru${count === 1 ? 'perubahan' : 'perubahan'} tersedia.`,
    seeWhatsNew: 'Lihat yang baru',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT membutuhkan ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs menolak kunci API (401).',
      gatewayAuthFailed: 'Autentikasi gateway gagal — periksa API_SERVER_KEY Anda.',
      methodNotAllowed:
        'Backend desktop menolak permintaan itu (405 Method Not Allowed). Coba mulai ulang OpenAmer Desktop.',
      microphonePermission: 'Izin mikrofon ditolak.',
      openaiRejectedApiKey: 'OpenAI menolak kunci API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI menolak kunci API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS membutuhkan VOICE_TOOLS_OPENAI_KEY atau OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurasikan suara-ke-teks untuk memakai mode suara.',
      couldNotStartSession: 'Tidak bisa memulai sesi suara',
      microphoneAccessDenied: 'Akses mikrofon ditolak.',
      microphoneConstraintsUnsupported: 'Kendala mikrofon tidak didukung perangkat ini.',
      microphoneFailed: 'Mikrofon gagal',
      microphoneInUse: 'Mikrofon sedang dipakai aplikasi lain.',
      microphonePermissionDenied: 'Izin mikrofon ditolak.',
      microphoneStartFailed: 'Tidak bisa memulai perekaman mikrofon.',
      microphoneUnsupported: 'Runtime ini tidak mendukung perekaman mikrofon.',
      noMicrophone: 'Tidak ada mikrofon yang ditemukan.',
      noSpeechDetected: 'Tidak ada suara terdeteksi',
      playbackFailed: 'Pemutaran suara gagal',
      recordingFailed: 'Perekaman suara gagal',
      transcriptionFailed: 'Transkripsi suara gagal',
      transcriptionUnavailable: 'Transkripsi suara belum tersedia.',
      tryRecordingAgain: 'Coba rekam lagi.',
      unavailable: 'Suara tidak tersedia'
    },
    native: {
      approvalTitle: 'Perlu persetujuan',
      approveAction: 'Setujui',
      rejectAction: 'Tolak',
      inputTitle: 'Perlu masukan',
      inputBody: 'OpenAmer menunggu jawaban Anda.',
      turnDoneTitle: 'OpenAmer selesai',
      turnDoneBody: 'Respons siap.',
      turnErrorTitle: 'Giliran gagal',
      backgroundDoneTitle: 'Tugas latar belakang selesai',
      backgroundFailedTitle: 'Tugas latar belakang gagal',
      creditsTitle: 'Kredit'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering perangkat lunak aktif — tampilan jarak jauh terdeteksi (${reason}). Akselerasi GPU dinonaktifkan untuk mencegah kedipan.`
  },
  billingBlock: {
    titleOpenamer: 'Kredit OpenAmer habis',
    titleProvider: provider => `Kredit habis — ${provider}`,
    fallbackMessage: 'Kredit akun Anda habis. Tambahkan kredit untuk melanjutkan.',
    openBilling: 'Buka penagihan',
    addCredits: 'Tambah kredit',
    dismiss: 'Tutup'
  },
  titlebar: {
    hideSidebar: 'Sembunyikan bilah samping',
    showSidebar: 'Tampilkan bilah samping',
    search: 'Cari',
    searchTitle: 'Cari sesi, tampilan, dan aksi',
    swapSidebarSides: 'Ganti sisi bilah samping',
    swapSidebarSidesTitle: 'Tukar sisi sesi dan peramban file',
    hideRightSidebar: 'Sembunyikan bilah samping kanan',
    showRightSidebar: 'Tampilkan bilah samping kanan',
    muteHaptics: 'Bisukan haptik',
    unmuteHaptics: 'Aktifkan haptik',
    openSettings: 'Buka pengaturan',
    openStarmap: 'Buka graf memori',
    openKeybinds: 'Pintasan papan tulis',
    layoutEditor: 'Editor tata letak',
    layoutEditorTitle: 'Editor tata letak — Cmd/Ctrl+klik mengatur ulang tata letak',
    minimize: 'Minimalkan',
    maximize: 'Maksimalkan',
    closeWindow: 'Tutup'
  },
  keybinds: {
    title: 'Pintasan papan ketik',
    subtitle: open => `Klik pintasan untuk menetapkan ulang · ${open} membuka kembali panel ini.`,
    search: 'Cari pintasan…',
    rebind: 'Tetapkan ulang',
    reset: 'Atur ulang ke default',
    resetAll: 'Atur ulang semua',
    pressKey: 'Tekan tombol…',
    set: 'ditetapkan',
    conflictWith: label => `Juga ditetapkan ke “${label}”`,
    categories: {
      composer: 'Komposer',
      profiles: 'Profil',
      session: 'Sesi',
      navigation: 'Navigasi',
      view: 'Tampilan'
    },
    actions: {
      'keybinds.openPanel': 'Buka pintasan papan ketik',
      'nav.commandPalette': 'Buka palet perintah',
      'nav.commandCenter': 'Buka pusat perintah',
      'nav.settings': 'Buka pengaturan',
      'nav.profiles': 'Buka profil',
      'nav.skills': 'Buka keterampilan',
      'nav.messaging': 'Buka perpesanan',
      'nav.artifacts': 'Buka artefak',
      'nav.cron': 'Buka tugas terjadwal',
      'nav.agents': 'Buka agen',
      'session.new': 'Sesi baru',
      'session.newTab': 'Tab sesi baru',
      'session.newWindow': 'Jendela baru',
      'session.next': 'Sesi berikutnya',
      'session.prev': 'Sesi sebelumnya',
      'session.slot.1': 'Beralih ke sesi terbaru 1',
      'session.slot.2': 'Beralih ke sesi terbaru 2',
      'session.slot.3': 'Beralih ke sesi terbaru 3',
      'session.slot.4': 'Beralih ke sesi terbaru 4',
      'session.slot.5': 'Beralih ke sesi terbaru 5',
      'session.slot.6': 'Beralih ke sesi terbaru 6',
      'session.slot.7': 'Beralih ke sesi terbaru 7',
      'session.slot.8': 'Beralih ke sesi terbaru 8',
      'session.slot.9': 'Beralih ke sesi terbaru 9',
      'session.focusSearch': 'Cari sesi',
      'session.togglePin': 'Sematkan / lepas sematan sesi saat ini',
      'workspace.newWorktree': 'Worktree baru',
      'composer.focus': 'Fokus ke komposer',
      'composer.modelPicker': 'Buka pemilih model',
      'composer.voice': 'Mulai / hentikan percakapan suara',
      'view.toggleSidebar': 'Alihkan bilah sisi sesi',
      'view.toggleRightSidebar': 'Alihkan penjelajah berkas',
      'view.toggleReview': 'Alihkan panel tinjauan',
      'view.showFiles': 'Tampilkan penjelajah berkas',
      'view.showTerminal': 'Alihkan terminal',
      'view.newTerminal': 'Terminal baru',
      'view.nextTerminal': 'Terminal berikutnya',
      'view.prevTerminal': 'Terminal sebelumnya',
      'view.closeTerminal': 'Tutup terminal',
      'view.terminalSelection': 'Kirim pilihan terminal ke komposer',
      'view.closeTab': 'Tutup tab',
      'view.reopenTab': 'Buka kembali tab yang ditutup',
      'view.flipPanes': 'Tukar sisi bilah samping',
      'appearance.toggleMode': 'Alihkan terang / gelap',
      'profile.default': 'Ganti ke profil bawaan',
      'profile.switch.1': 'Ganti ke profil 1',
      'profile.switch.2': 'Ganti ke profil 2',
      'profile.switch.3': 'Ganti ke profil 3',
      'profile.switch.4': 'Ganti ke profil 4',
      'profile.switch.5': 'Ganti ke profil 5',
      'profile.switch.6': 'Ganti ke profil 6',
      'profile.switch.7': 'Ganti ke profil 7',
      'profile.switch.8': 'Ganti ke profil 8',
      'profile.switch.9': 'Ganti ke profil 9',
      'profile.switch.10': 'Ganti ke profil 10',
      'profile.switch.11': 'Ganti ke profil 11',
      'profile.switch.12': 'Ganti ke profil 12',
      'profile.switch.13': 'Beralih ke profil 13',
      'profile.switch.14': 'Beralih ke profil 14',
      'profile.switch.15': 'Beralih ke profil 15',
      'profile.switch.16': 'Beralih ke profil 16',
      'profile.switch.17': 'Beralih ke profil 17',
      'profile.switch.18': 'Beralih ke profil 18',
      'profile.next': 'Profil berikutnya',
      'profile.prev': 'Profil sebelumnya',
      'profile.toggleAll': 'Alihkan tampilan semua profil',
      'profile.create': 'Buat profil',
      'composer.send': 'Kirim pesan',
      'composer.newline': 'Sisipkan baris baru',
      'composer.steer': 'Arahkan giliran yang berjalan',
      'composer.queue': 'Antrekan pesan',
      'composer.sendQueued': 'Kirim giliran antrean berikutnya',
      'composer.mention': 'Rujuk file, folder, URL',
      'composer.slash': 'Palet perintah slash',
      'composer.help': 'Bantuan cepat',
      'composer.history': 'Putar popover / riwayat',
      'composer.cancel': 'Tutup popover · batalkan eksekusi'
    }
  },
  language: {
    label: 'Bahasa',
    description: 'Pilih bahasa antarmuka desktop.',
    saving: 'Menyimpan bahasa…',
    saveError: 'Gagal memperbarui bahasa',
    switchTo: 'Ganti bahasa',
    searchPlaceholder: 'Cari bahasa…',
    noResults: 'Bahasa tidak ditemukan'
  },
  settings: {
    closeSettings: 'Tutup pengaturan',
    exportConfig: 'Ekspor konfigurasi',
    importConfig: 'Impor konfigurasi',
    resetToDefaults: 'Kembalikan ke bawaan',
    resetConfirm: 'Kembalikan semua pengaturan ke bawaan OpenAmer?',
    exportFailed: 'Ekspor gagal',
    resetFailed: 'Pengembalian gagal',
    nav: {
      providers: 'Penyedia',
      providerAccounts: 'Akun',
      providerApiKeys: 'Kunci API',
      providerCustomEndpoints: 'Endpoint Kustom',
      gateway: 'Gerbang',
      apiKeys: 'Alat & Kunci',
      keybinds: 'Pintasan Papan Tulis',
      keysTools: 'Alat',
      keysSettings: 'Pengaturan',
      mcp: 'MCP',
      archivedChats: 'Chat Terarsip',
      about: 'Tentang',
      billing: 'Penagihan',
      notifications: 'Notifikasi',
      plugins: 'Pengaya',
      groups: {
        chat: 'Obrolan & jawaban',
        connect: 'Akses & kunci',
        behavior: 'Perilaku',
        surface: 'Antarmuka',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Tampilan',
        language: 'Bahasa',
        pet: 'Pendamping',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model utama',
        fallback: 'Model cadangan',
        auxiliary: 'Model bantu',
        subagents: 'Subagen',
        moa: 'Campuran Agen'
      }
    },
    plugins: {
      title: 'Plugin desktop',
      blurb:
        'Ekstensi UI yang dimuat ke aplikasi ini — disertakan dalam build, atau dimasukkan ke folder desktop-plugins (termasuk yang ditulis OpenAmer). Menonaktifkan akan melepas plugin secara langsung dan bertahan setelah mulai ulang.',
      count: n => `${n} terpasang`,
      openFolder: 'Buka folder plugin',
      rescan: 'Pindai ulang',
      reveal: 'Tampilkan di pengelola file',
      enable: 'Aktifkan',
      disable: 'Nonaktifkan',
      failed: 'gagal',
      empty: 'Belum ada plugin desktop yang terpasang.',
      kinds: {
        bundled: 'bawaan',
        disk: 'di disk',
        runtime: 'saat berjalan'
      },
      manage: 'Kelola plugin agen'
    },
    notifications: {
      title: 'Notifikasi',
      intro:
        'Notifikasi desktop native, terpisah dari toast dalam aplikasi. Ini bersifat lokal per perangkat — setiap komputer menyimpan pengaturannya sendiri.',
      enableAll: 'Aktifkan notifikasi',
      enableAllDesc: 'Sakelar utama. Matikan untuk membisukan semua notifikasi di bawah.',
      focusedHint: 'Peringatan penyelesaian hanya muncul saat OpenAmer berjalan di latar belakang.',
      kinds: {
        approval: {
          label: 'Perlu persetujuan',
          description: 'Sebuah perintah menunggu persetujuan atau penolakan Anda.'
        },
        input: {
          label: 'Perlu masukan',
          description: 'OpenAmer mengajukan pertanyaan atau memerlukan kata sandi atau rahasia.'
        },
        turnDone: {
          label: 'Respons siap',
          description: 'Satu giliran selesai saat OpenAmer berjalan di latar belakang.'
        },
        turnError: {
          label: 'Giliran gagal',
          description: 'Satu giliran berakhir dengan kesalahan.'
        },
        backgroundDone: {
          label: 'Tugas latar belakang selesai',
          description: 'Perintah terminal di latar belakang selesai.'
        },
        credits: {
          label: 'Peringatan kredit',
          description: 'Akses kredit dijeda atau dipulihkan.'
        }
      },
      test: 'Kirim notifikasi uji',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasi berfungsi.',
      testSent: 'Uji terkirim. Jika tidak muncul, periksa izin notifikasi OS dan Fokus/Jangan Ganggu.',
      testUnsupported: 'Sistem ini tidak mendukung notifikasi native.',
      completionSoundTitle: 'Suara Selesai',
      completionSoundDesc: 'Diputar saat giliran agen selesai. Pilih preset dan pratinjau di sini.',
      completionSoundPreview: 'Pratinjau'
    },
    sections: {
      model: 'Model',
      chat: 'Obrolan',
      appearance: 'Tampilan',
      workspace: 'Ruang kerja',
      safety: 'Keamanan',
      memory: 'Memori & Konteks',
      voice: 'Suara',
      advanced: 'Lanjutan'
    },
    searchPlaceholder: {
      about: 'Tentang OpenAmer Desktop',
      config: 'Cari pengaturan...',
      gateway: 'Koneksi gateway...',
      keys: 'Cari kunci API...',
      mcp: 'Cari server MCP...',
      sessions: 'Cari sesi terarsip...'
    },
    modeOptions: {
      light: {
        label: 'Terang',
        description: 'Permukaan cerah'
      },
      dark: {
        label: 'Gelap',
        description: 'Ruang dengan silau rendah'
      },
      system: {
        label: 'Sistem',
        description: 'Ikuti tampilan OS'
      }
    },
    appearance: {
      title: 'Tampilan',
      intro:
        'Ini preferensi tampilan khusus desktop. Mode mengatur kecerahan; tema mengatur palet aksen dan gaya permukaan obrolan.',
      colorMode: 'Mode Warna',
      colorModeDesc: 'Pilih mode tetap atau biarkan OpenAmer mengikuti pengaturan sistem.',
      toolViewTitle: 'Tampilan Panggilan Alat',
      toolViewDesc: 'Produk menyembunyikan data mentah alat; Teknis menampilkan input/output penuh.',
      uiScaleTitle: 'Skala UI',
      uiScaleDesc: (percent: number) =>
        `Menskalakan teks dan kontrol di seluruh aplikasi. Cmd/Ctrl dengan +, - dan 0 juga berfungsi. Saat ini: ${percent}%.`,
      translucencyTitle: 'Transparansi Jendela',
      translucencyDesc: 'Lihat desktop Anda melalui seluruh jendela. Hanya macOS dan Windows.',
      backdropTitle: 'Latar Obrolan',
      backdropDesc: 'Gambar patung samar di belakang percakapan.',
      embedsTitle: 'Sematan Inline',
      embedsDesc:
        'Pratinjau kaya dimuat dari situs pihak ketiga (YouTube, X, …). Tanya menampilkan penanda sampai Anda izinkan masing-masing; Selalu memuat otomatis; Mati tetap sebagai tautan biasa.',
      embedsAsk: 'Tanya',
      embedsAlways: 'Selalu',
      embedsOff: 'Mati',
      embedsReset: (count: number) => `Atur ulang ${count} diizinkan ${count === 1 ? 'layanan' : 'layanan'}`,
      product: 'Produk',
      productDesc: 'Aktivitas alat yang ramah dengan ringkasan ringkas.',
      technical: 'Teknis',
      technicalDesc: 'Menyertakan argumen/hasil mentah dan detail tingkat rendah.',
      themeTitle: 'Tema',
      themeDesc: 'Hanya palet desktop. Mode terpilih diterapkan di atasnya.',
      themeProfileNote: profile => `Disimpan untuk profil ${profile} — setiap profil menyimpan temanya sendiri.`,
      installTitle: 'Pasang dari VS Code',
      installDesc:
        'Tempel ID ekstensi Marketplace (mis. dracula-theme.theme-dracula) untuk mengubah tema warnanya menjadi palet desktop.',
      installPlaceholder: 'penerbit.ekstensi',
      installButton: 'Pasang',
      installing: 'Memasang…',
      installError: 'Tema itu tidak bisa dipasang.',
      installed: name => `“${name}” terpasang.`,
      removeTheme: 'Hapus tema',
      importedBadge: 'Diimpor',
      pet: {
        title: 'Hewan Peliharaan',
        intro:
          'Adopsi maskot petdex beranimasi yang melayang di atas aplikasi dan bereaksi terhadap yang dilakukan OpenAmer — berlari saat alat dieksekusi, merayakan keberhasilan, merajuk saat error.',
        restartHint:
          'Hewan peliharaan perlu mulai ulang cepat — aplikasi yang berjalan dimulai sebelum fitur ini ditambahkan. Keluar dan buka lagi OpenAmer, lalu kembali ke sini.',
        on: 'Aktif',
        off: 'Nonaktif',
        scaleTitle: 'Ukuran',
        scaleDesc: 'Ubah ukuran maskot melayang. Berlaku di mana saja secara instan.',
        roamTitle: 'Berkeliaran',
        roamDesc: 'Biarkan peliharaan berkeliling jendela sendiri saat diam.',
        chooseTitle: 'Pilih peliharaan',
        chooseDesc: 'Memilih satu akan memasangnya (jika perlu) dan mengaktifkannya.',
        searchPlaceholder: 'Cari peliharaan…',
        unreachable: 'Tidak dapat menjangkau galeri petdex. Periksa koneksi Anda dan buka kembali halaman ini.',
        noMatch: query => `Tidak ada peliharaan yang cocok dengan "${query}".`,
        installedTag: 'terpasang',
        generatedTag: 'Dibuat',
        countCapped: (cap, total) => `Menampilkan ${cap} dari ${total} — ketik untuk mempersempit.`,
        count: n => `${n} hewan peliharaan${n === 1 ? 'piaraan' : 'piaraan'}.`,
        uninstall: name => `Copot ${name}`,
        delete: name => `Hapus ${name}`,
        deleteTitle: name => `Hapus ${name}?`,
        deleteBody: 'Ini menghapus peliharaan secara permanen — tidak dapat dipasang ulang.',
        deleteConfirm: 'Hapus',
        rename: name => `Ganti nama ${name}`,
        renameTitle: 'Ganti nama peliharaan',
        renamePlaceholder: 'Beri nama peliharaan Anda',
        renameSave: 'Simpan',
        exportPet: name => `Ekspor ${name}`,
        adoptFailed: slug => `Tidak dapat mengadopsi ${slug}`,
        uninstallFailed: slug => `Tidak dapat mencopot ${slug}`,
        renameFailed: slug => `Tidak dapat mengganti nama ${slug}`,
        exportFailed: slug => `Tidak dapat mengekspor ${slug}`,
        noneAvailable: 'Tidak ada pet yang tersedia untuk diaktifkan saat ini.',
        turnOnFailed: 'Tidak dapat mengaktifkan pet.',
        turnOffFailed: 'Tidak dapat menonaktifkan pet.'
      },
      themeDescriptions: {
        cyberpunk: 'Hijau neon di atas hitam — terminal matriks',
        ember: 'Merah tua hangat dan perunggu — nuansa tempa',
        midnight: 'Biru-violet pekat dengan aksen dingin',
        mono: 'Skala abu-abu bersih — minimal dan fokus',
        openamer: 'Netral kaca dengan aksen biru OpenAmer',
        'openamer-2026': 'Abu-abu netral, aksi nyaris hitam, komposer pil — standar 2026',
        slate: 'Biru sabak sejuk — tema pengembang fokus',
        'openamer-2027': 'Kanvas kertas berlapis, gelap obsidian, satu sinyal biru — standar 2027'
      },
      themeSearchPlaceholder: 'Cari tema Anda atau VS Code Marketplace…',
      themeMarketplaceTag: 'Dari VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Versi ${value}`,
      versionUnavailable: 'Versi tidak tersedia',
      updates: 'Pembaruan',
      checkNow: 'Periksa sekarang',
      checking: 'Memeriksa…',
      seeWhatsNew: 'Lihat yang baru',
      updateNow: 'Perbarui sekarang',
      releaseNotes: 'Catatan rilis',
      onLatest: 'Anda di versi terbaru.',
      installing: 'Satu pembaruan sedang dipasang.',
      cantUpdate: 'Build ini tidak bisa memperbarui dirinya dari dalam aplikasi.',
      cantReach: 'Kami tidak bisa menjangkau server pembaruan.',
      tapCheck: 'Ketuk "Periksa sekarang" untuk mencari pembaruan.',
      updateReady: count =>
        `Pembaruan baru siap (${count} ${count === 1 ? 'perubahan' : 'perubahan'} disertakan).`,
      lastChecked: age => `Terakhir diperiksa ${age}`,
      justNowSuffix: ' · baru saja',
      automaticUpdates: 'Pembaruan otomatis',
      automaticUpdatesDesc: 'OpenAmer memeriksa pembaruan otomatis di latar belakang dan memberi tahu saat satu siap.',
      branchCommit: (branch, commit) => `Cabang ${branch} · Komit ${commit}`,
      never: 'tidak pernah',
      justNow: 'baru saja',
      minAgo: count => `${count} menit lalu`,
      hoursAgo: count => `${count} jam lalu`,
      daysAgo: count => `${count} hari lalu`
    },
    config: {
      none: 'Tidak ada',
      noneParen: '(tidak ada)',
      builtinOnly: 'Hanya bawaan',
      notSet: 'Belum diatur',
      commaSeparated: 'nilai dipisahkan koma',
      loading: 'Memuat konfigurasi OpenAmer...',
      emptyTitle: 'Tidak ada yang perlu dikonfigurasi',
      emptyDesc: 'Bagian ini tidak memiliki pengaturan yang dapat disesuaikan.',
      failedLoad: 'Pengaturan gagal dimuat',
      autosaveFailed: 'Simpan otomatis gagal',
      imported: 'Konfigurasi diimpor',
      invalidJson: 'JSON konfigurasi tidak valid',
      keepAwakeTitle: 'Cegah komputer tidur',
      keepAwakeDesc:
        'Cegah komputer ini tidur agar proses yang lama atau sepanjang malam tetap berjalan. Layar tetap dapat meredup.'
    },
    credentials: {
      pasteKey: 'Tempel kunci',
      pasteLabelKey: label => `Tempel kunci ${label}`,
      optional: 'Opsional',
      enterValueFirst: 'Masukkan nilai terlebih dahulu.',
      couldNotSave: 'Tidak dapat menyimpan kredensial.',
      remove: 'Hapus',
      getKey: 'Dapatkan kunci',
      saving: 'Menyimpan'
    },
    envActions: {
      actionsFor: label => `Tindakan untuk ${label}`,
      credentialActions: 'Tindakan kredensial',
      manageInKeys: 'Kelola di Kunci API',
      docs: 'Dokumentasi',
      hideValue: 'Sembunyikan nilai',
      revealValue: 'Tampilkan nilai',
      replace: 'Ganti',
      set: 'Atur',
      clear: 'Hapus'
    },
    gateway: {
      loading: 'Memuat pengaturan gateway...',
      unavailableTitle: 'Pengaturan gateway tidak tersedia',
      unavailableDesc: 'Jembatan IPC desktop tidak menyediakan pengaturan gateway.',
      title: 'Koneksi Gateway',
      envOverride: 'timpa env',
      intro:
        'OpenAmer Desktop memulai gateway lokalnya sendiri secara default. Gunakan gateway remote saat Anda ingin aplikasi ini mengendalikan backend OpenAmer yang sudah berjalan di mesin lain atau di balik proxy tepercaya. Pilih profil di bawah untuk memberinya host remote sendiri.',
      appliesTo: 'Berlaku untuk',
      allProfiles: 'Semua profil',
      defaultConnection: 'Koneksi default untuk setiap profil yang tidak memiliki timpaan sendiri.',
      profileConnection: profile =>
        `Koneksi yang digunakan hanya saat “${profile}” adalah profil aktif. Pilih Gunakan gateway default untuk menghapus timpaannya.`,
      envOverrideTitle: 'Variabel lingkungan mengendalikan sesi desktop ini.',
      envOverrideDesc:
        'Hapus setelan OPENAMER_DESKTOP_REMOTE_URL dan OPENAMER_DESKTOP_REMOTE_TOKEN untuk menggunakan pengaturan tersimpan di bawah.',
      modeTitle: 'Mode koneksi',
      localTitle: 'Gateway lokal',
      localDesc: 'Mulai backend OpenAmer privat di localhost. Ini default dan berfungsi offline.',
      inheritTitle: 'Gunakan gateway default',
      inheritDesc: 'Hapus timpaan profil ini dan gunakan koneksi default.',
      remoteTitle: 'Gateway remote',
      remoteDesc: 'Hubungkan shell desktop ini ke backend OpenAmer remote.',
      remoteAuthHint:
        'Gateway yang dihosting memakai OAuth atau nama pengguna dan kata sandi; yang dihosting sendiri dapat memakai token sesi.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Masuk sekali ke OpenAmer Cloud dan pilih agen di akun Anda — tidak perlu menempel URL.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Masuk ke OpenAmer Cloud',
      cloudSignedIn: 'Sudah masuk ke OpenAmer Cloud',
      cloudNeedsSignIn: 'Masuk ke OpenAmer Cloud untuk menemukan agen di akun Anda.',
      cloudSignedInDesc: 'Anda sudah masuk. Pilih agen di bawah; sesi diperbarui otomatis.',
      cloudAgentsTitle: 'Agen Anda',
      cloudOrgPickerTitle: 'Pilih organisasi',
      cloudOrgSelect: 'Pilih',
      cloudOrgChange: 'Ganti organisasi',
      cloudOrgRole: role => `Peran: ${role}`,
      cloudLoadingAgents: 'Memuat agen Anda…',
      cloudNoAgents: {
        before: 'Tidak ada agen di akun ini. Buat satu di ',
        linkText: 'Portal OpenAmer',
        after: ', lalu segarkan.'
      },
      cloudRefresh: 'Segarkan',
      cloudConnect: 'Hubungkan',
      cloudConnecting: 'Menghubungkan…',
      cloudDiscoverFailed: 'Tidak dapat memuat agen OpenAmer Cloud Anda',
      cloudConnectFailed: 'Tidak dapat terhubung ke agen itu',
      cloudSignInFailed: 'Gagal masuk ke OpenAmer Cloud',
      cloudSignedOutTitle: 'Telah keluar dari OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesi OpenAmer Cloud telah dihapus.',
      cloudConnectedTitle: 'Terhubung',
      cloudConnectedPill: 'Terhubung',
      cloudConnectedTo: name => `Terhubung ke ${name}.`,
      cloudAgentProvisioning: 'Menyiapkan…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'URL Jarak Jauh',
      remoteUrlDesc: 'URL dasar untuk backend dasbor jarak jauh. Prefiks jalur didukung, misalnya /openamer.',
      probing: 'Memeriksa cara gateway ini mengautentikasi…',
      probeError:
        'Belum dapat menjangkau gateway ini. Periksa URL — metode autentikasi akan muncul setelah gateway merespons.',
      signedIn: 'Telah masuk',
      signIn: 'Masuk',
      signOut: 'Keluar',
      signInWith: provider => `Masuk dengan ${provider}`,
      authTitle: 'Autentikasi',
      authSignedInPassword:
        'Gateway ini menggunakan nama pengguna dan kata sandi. Anda telah masuk; sesi diperbarui otomatis.',
      authSignedInOauth: 'Gateway ini menggunakan OAuth. Anda sudah masuk; sesi disegarkan otomatis.',
      authNeedsPassword:
        'Gateway ini menggunakan nama pengguna dan kata sandi. Masuk untuk mengotorisasi aplikasi desktop ini.',
      authNeedsOauth: provider =>
        `Gateway ini menggunakan OAuth. Masuk dengan ${provider} untuk mengotorisasi aplikasi desktop ini.`,
      tokenTitle: 'Token sesi',
      tokenDesc:
        'Token sesi dasbor untuk akses REST dan WebSocket. Biarkan kosong untuk mempertahankan token tersimpan.',
      existingToken: value => `Token yang ada ${value}`,
      savedToken: 'tersimpan',
      pasteSessionToken: 'Tempel token sesi',
      testRemote: 'Uji remote',
      saveForRestart: 'Simpan untuk restart berikutnya',
      saveAndReconnect: 'Simpan dan sambungkan ulang',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Tampilkan desktop.log di pengelola file — berguna saat gateway gagal dimulai.',
      openLogs: 'Buka log',
      incompleteTitle: 'Gateway remote tidak lengkap',
      incompleteSignIn: 'Masukkan URL remote dan masuk sebelum beralih ke remote.',
      incompleteToken: 'Masukkan URL remote dan token sesi sebelum beralih ke remote.',
      incompleteSignInTest: 'Masukkan URL remote dan masuk sebelum menguji.',
      incompleteTokenTest: 'Masukkan URL remote dan token sesi sebelum menguji.',
      enterUrlFirst: 'Masukkan URL remote terlebih dahulu.',
      restartingTitle: 'Koneksi gateway sedang dimulai ulang',
      savedTitle: 'Pengaturan gateway tersimpan',
      restartingMessage:
        'OpenAmer Desktop akan menyambung ulang menggunakan pengaturan tersimpan — shell tetap terbuka.',
      savedMessage: 'Tersimpan untuk restart berikutnya.',
      connectedTo: (baseUrl, version) => `Terhubung ke ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remote dapat dijangkau',
      signedOutTitle: 'Telah keluar',
      signedOutMessage: 'Sesi gateway remote telah dibersihkan.',
      failedLoad: 'Pengaturan gateway gagal dimuat',
      signInFailed: 'Gagal masuk',
      signOutFailed: 'Gagal keluar',
      testFailed: 'Pengujian gateway jarak jauh gagal',
      applyFailed: 'Tidak dapat menerapkan pengaturan gateway',
      saveFailed: 'Tidak dapat menyimpan pengaturan gateway',
      sshTitle: 'Hubungkan melalui SSH',
      sshDesc:
        'OpenAmer dijalankan di mesin jarak jauh melalui SSH dan diterowongkan ke aplikasi ini — tidak ada yang perlu Anda jalankan atau buka sendiri. Memerlukan akses SSH berbasis kunci yang berfungsi ke host.',
      sshTrustHint: 'Kunci host yang pertama disajikan dipercaya dan disematkan; perubahan berikutnya akan ditolak.',
      sshHostTitle: 'Inang',
      sshHostDesc: 'user@host, atau alias Host dari ~/.ssh/config.',
      sshHostPick: 'Pilih host…',
      sshHostPickTitle: 'Inang',
      sshHostPickDesc: 'Alias Host dari ~/.ssh/config, atau Kustom untuk mengetiknya.',
      sshHostCustom: 'Kustom (masukkan manual)…',
      sshUserTitle: 'Pengguna',
      sshUserDesc: 'Kosong = ~/.ssh/config atau pengguna Anda saat ini.',
      sshUserPlaceholder: 'dari ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Kosong = 22 atau port ~/.ssh/config.',
      sshKeyTitle: 'Berkas identitas',
      sshKeyDesc: 'Jalur kunci privat. Kosong = ssh-agent atau ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Jalur OpenAmer (opsional)',
      sshOpenAmerPathDesc: 'Jalur lengkap ke biner openamer jarak jauh. Kosong = deteksi otomatis.',
      sshOpenAmerPathPlaceholder: 'deteksi otomatis',
      sshTestConnection: 'Uji SSH',
      sshConnect: 'Hubungkan',
      sshButtonsHint: 'Simpan berlaku saat peluncuran berikutnya. Hubungkan menyambung ulang sekarang.',
      sshReachable: (host, platform) => `Dapat dijangkau: ${host} (${platform}) — OpenAmer ditemukan`,
      sshIncompleteHost: 'Masukkan host SSH sebelum menghubungkan.',
      sshErrUnreachable: 'Tidak dapat menjangkau host tersebut melalui SSH. Periksa host, port, dan jaringan Anda.',
      sshErrAuth:
        'Autentikasi SSH gagal. Muat kunci Anda ke ssh-agent (ssh-add) atau atur IdentityFile di ~/.ssh/config — OpenAmer menjalankan ssh secara non-interaktif.',
      sshErrHostKey:
        'Kunci host telah BERUBAH sejak terakhir Anda terhubung. Pastikan ini memang diharapkan, lalu jalankan ssh-keygen -R <host> dan hubungkan kembali.',
      sshErrNotInstalled:
        'OpenAmer tidak terpasang di host jarak jauh. Pasang di sana (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) atau atur jalur OpenAmer.',
      sshErrPlatform:
        'Platform jarak jauh tidak didukung. Mode SSH OpenAmer Desktop mendukung host jarak jauh Linux, macOS, dan Windows.',
      sshErrTimeout: 'Koneksi SSH habis waktu. Host mungkin tidak dapat dijangkau atau sedang tidur.',
      sshErrUpdateRequired: 'Perbarui OpenAmer di host jarak jauh sebelum menghubungkan dengan SSH Desktop.',
      sshErrUnknown: 'Koneksi SSH gagal.'
    },
    keys: {
      loading: 'Memuat kunci API dan kredensial...',
      failedLoad: 'Kunci API gagal dimuat',
      empty: 'Belum ada yang dikonfigurasi di kategori ini.'
    },
    mcp: {
      loading: 'Memuat server MCP...',
      failedLoad: 'Konfigurasi MCP gagal dimuat',
      nameRequiredTitle: 'Nama wajib diisi',
      nameRequiredMessage: 'Beri server MCP ini kunci konfigurasi.',
      objectRequired: 'Konfigurasi server harus berupa objek JSON',
      invalidJson: 'JSON MCP tidak valid',
      saveFailed: 'Gagal menyimpan',
      removeFailed: 'Gagal menghapus',
      gatewayUnavailableTitle: 'Gateway tidak tersedia',
      gatewayUnavailableMessage: 'Hubungkan ulang gateway sebelum memuat ulang MCP.',
      reloadedTitle: 'Alat MCP dimuat ulang',
      reloadedMessage: 'Skema alat baru berlaku untuk giliran baru.',
      reloadFailed: 'Gagal memuat ulang MCP',
      savedTitle: 'Server MCP disimpan',
      savedMessage: name => `${name} berlaku setelah MCP dimuat ulang.`,
      newServer: 'Server baru',
      reload: 'Muat Ulang MCP',
      reloading: 'Memuat ulang...',
      emptyTitle: 'Tidak ada server MCP',
      emptyDesc: 'Tambahkan server stdio atau HTTP untuk mengekspos alat MCP.',
      disabled: 'nonaktif',
      editServer: 'Ubah server',
      name: 'Nama',
      serverJson: 'Peladen JSON',
      remove: 'Hapus',
      saveServer: 'Simpan server',
      test: 'Uji koneksi',
      testing: 'Menguji...',
      testOk: count => `Terhubung — ${count} ${count === 1 ? 'alat' : 'alat'} tersedia`,
      testFailed: 'Koneksi gagal',
      enableServer: name => `Aktifkan ${name}`,
      disableServer: name => `Nonaktifkan ${name}`,
      serverEnabled: name => `${name} diaktifkan — berlaku untuk sesi baru.`,
      serverDisabled: name => `${name} dinonaktifkan — berlaku untuk sesi baru.`,
      toggleFailed: name => `Gagal mengubah ${name}`,
      tabServers: 'Peladen',
      tabCatalog: 'Katalog',
      catalogLoading: 'Memuat katalog MCP...',
      catalogLoadFailed: 'Katalog MCP gagal dimuat',
      catalogEmpty: 'Tidak ada entri katalog.',
      catalogInstalled: 'Terpasang',
      catalogEnabled: 'Aktif',
      catalogNeedsInstall: 'Perlu dibangun',
      catalogInstall: 'Pasang',
      catalogInstalling: 'Memasang...',
      catalogInstallStarted: name => `Memasang ${name}... berlaku untuk sesi baru setelah selesai.`,
      catalogInstallFailed: name => `Gagal memasang ${name}`,
      catalogEnvPrompt: name => `${name} memerlukan kredensial`,
      catalogEnvRequired: 'Isi nilai yang diperlukan sebelum memasang.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} diaktifkan`,
      statusConnecting: 'Menghubungkan…',
      statusNeedsAuth: 'Perlu autentikasi',
      statusError: 'Kesalahan',
      statusOff: 'Nonaktif',
      allServers: 'Semua server',
      authenticatedTitle: 'Terautentikasi',
      authenticatedMessage: (server, count) => `${server}: ${count} alat`,
      waitingForBrowser: 'Menunggu browser…',
      authenticate: 'Autentikasi',
      unsavedConnect: 'Belum disimpan — simpan mcp.json untuk terhubung.',
      enableTool: tool => `Aktifkan ${tool}`,
      disableTool: tool => `Nonaktifkan ${tool}`,
      noOutput: 'Belum ada output.'
    },
    model: {
      loading: 'Memuat konfigurasi model...',
      appliesDesc:
        'Berlaku untuk sesi baru. Gunakan pemilih model di composer untuk mengganti chat aktif secara instan.',
      provider: 'Penyedia',
      model: 'Model',
      applying: 'Menerapkan...',
      defaultsLabel: 'Bawaan',
      reasoning: 'Penalaran',
      reasoningOff: 'Nonaktif',
      defaultsFailed: 'Gagal menyimpan model bawaan',
      auxiliaryTitle: 'Model pendukung',
      resetAllToMain: 'Atur ulang semua ke utama',
      auxiliaryDesc:
        'Tugas pembantu dijalankan pada model utama secara bawaan. Tetapkan model khusus untuk tugas apa pun untuk menggantinya.',
      setToMain: 'Atur ke utama',
      change: 'Ubah',
      autoUseMain: 'auto · gunakan model utama',
      providerDefault: '(bawaan penyedia)',
      fallbackAdd: 'Tambah cadangan',
      fallbackEmpty: 'Tidak ada model cadangan — model bawaan digunakan kecuali gagal.',
      notInCatalog: 'tidak ada dalam daftar model penyedia ini — panggilan dapat dialihkan ke cadangan.',
      tasks: {
        vision: {
          label: 'Visi',
          hint: 'Analisis gambar'
        },
        web_extract: {
          label: 'Ekstrak web',
          hint: 'Ringkasan halaman'
        },
        compression: {
          label: 'Kompresi',
          hint: 'Pemadatan konteks'
        },
        skills_hub: {
          label: 'Pusat keterampilan',
          hint: 'Pencarian keterampilan'
        },
        approval: {
          label: 'Persetujuan',
          hint: 'Persetujuan otomatis pintar'
        },
        mcp: {
          label: 'MCP',
          hint: 'Perutean alat MCP'
        },
        title_generation: {
          label: 'Pembuatan judul',
          hint: 'Judul sesi'
        },
        curator: {
          label: 'Kurator',
          hint: 'Tinjauan penggunaan keterampilan'
        }
      },
      moaDesc:
        'Atur preset bernama yang tampil sebagai model di penyedia Mixture of Agents. Agregator adalah model yang berperan - ia menjalankan setiap langkah loop alat dan sebagian besar biaya eksekusi ditagihkan ke penyedianya.',
      staleAux: (count, names, provider) =>
        `${count} tugas tambahan${count === 1 ? '' : 's'} (${names}) tetap berjalan di ${provider}, bukan model utama Anda.`,
      otherProviders: 'penyedia lain',
      setDefault: 'Jadikan default',
      addPreset: 'Tambah preset',
      addReference: 'Tambah model referensi',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Hubungkan akun',
      haveApiKey: 'Punya kunci API sebagai gantinya?',
      intro:
        'Masuk dengan langganan — tidak perlu menyalin kunci API. OpenAmer menjalankan proses masuk browser untuk Anda, langsung di aplikasi ini.',
      connected: 'Terhubung',
      collapse: 'Ciutkan',
      connectAnother: 'Hubungkan penyedia lain',
      otherProviders: 'Penyedia lain',
      disconnect: 'Putuskan',
      disconnectInTerminal: 'Putuskan (menjalankan perintah penghapusan di terminal)',
      removeConfirm: provider => `Hapus ${provider}?`,
      removeExternalGeneric: provider => `${provider} dikelola oleh CLI-nya sendiri — hapus di sana.`,
      removeKeyManaged: provider => `${provider} dikonfigurasi dari kunci API. Hapus dari Kunci API.`,
      removeTerminalConfirm: (provider, command) =>
        `Putuskan koneksi ${provider}? Ini akan menjalankan "${command}" di terminal untuk menghapus kredensial.`,
      removeTerminalRunning: provider => `Menjalankan putus koneksi ${provider} di terminal…`,
      removedTitle: 'Akun dihapus',
      removedMessage: provider => `${provider} telah dihapus.`,
      failedRemove: provider => `Tidak dapat menghapus ${provider}`,
      noProviderKeys: 'Tidak ada kunci API penyedia yang tersedia.',
      searchKeys: 'Cari penyedia…',
      noKeysMatch: 'Tidak ada penyedia yang cocok dengan pencarian Anda.',
      localEndpoint: {
        title: 'Titik akhir lokal / kustom',
        description:
          'Arahkan OpenAmer ke titik akhir apa pun yang kompatibel dengan OpenAI (Zyphra, vLLM, llama.cpp, Ollama, dll).'
      },
      loading: 'Memuat penyedia...'
    },
    sessions: {
      loading: 'Memuat sesi arsip…',
      archivedTitle: 'Sesi arsip',
      archivedIntro:
        'Obrolan yang diarsip disembunyikan dari bilah sisi tetapi tetap menyimpan semua pesannya. Ctrl/⌘-klik obrolan di bilah sisi untuk mengarsipkannya.',
      emptyArchivedTitle: 'Tidak ada arsip',
      emptyArchivedDesc: 'Arsipkan obrolan untuk menyembunyikannya di sini.',
      unarchive: 'Batal arsipkan',
      deletePermanently: 'Hapus permanen',
      messages: count => `${count} ${count === 1 ? 'pesan' : 'pesan'}`,
      restored: 'Dipulihkan',
      deleteConfirm: title => `Hapus "${title}" secara permanen? Tindakan ini tidak dapat dibatalkan.`,
      autoArchiveTitle: 'Arsip otomatis obrolan lama',
      autoArchiveDesc:
        'Arsipkan obrolan yang sudah lama tidak Anda gunakan secara otomatis. Obrolan yang disematkan tidak akan pernah diarsip, dan tidak ada yang dihapus — obrolan yang diarsip hanya dipindahkan ke sini.',
      autoArchiveDaysLabel: 'Arsip setelah',
      autoArchiveDaysUnit: 'hari tidak aktif',
      autoArchiveFailed: 'Tidak dapat memperbarui arsip otomatis',
      defaultDirTitle: 'Direktori proyek bawaan',
      defaultDirDesc:
        'Sesi baru dimulai di folder ini kecuali Anda memilih folder lain. Biarkan kosong untuk menggunakan direktori beranda Anda.',
      defaultDirUpdated: 'Direktori proyek bawaan diperbarui — mulai obrolan baru (Ctrl/⌘+N) agar diterapkan',
      defaultsTo: label => `Bawaannya ${label}.`,
      change: 'Ubah',
      choose: 'Pilih',
      clear: 'Bersihkan',
      notSet: 'Belum diatur',
      failedLoad: 'Gagal memuat sesi terarsip',
      unarchiveFailed: 'Gagal mengeluarkan dari arsip',
      deleteFailed: 'Gagal menghapus',
      updateDirFailed: 'Gagal memperbarui direktori default',
      clearDirFailed: 'Gagal membersihkan direktori default'
    },
    toolsets: {
      loadingConfig: 'Memuat konfigurasi',
      savedTitle: 'Kredensial disimpan',
      savedMessage: key => `${key} diperbarui.`,
      removedTitle: 'Kredensial dihapus',
      removedMessage: key => `${key} dihapus.`,
      failedSave: key => `Gagal menyimpan ${key}`,
      failedRemove: key => `Gagal menghapus ${key}`,
      failedReveal: key => `Gagal menampilkan ${key}`,
      removeConfirm: key => `Hapus ${key} dari .env?`,
      set: 'Atur',
      notSet: 'Belum diatur',
      selectedTitle: 'Penyedia dipilih',
      selectedMessage: provider => `${provider} kini aktif.`,
      failedSelect: provider => `Gagal memilih ${provider}`,
      failedLoad: 'Konfigurasi alat gagal dimuat',
      noProviderOptions:
        'Toolset ini tidak punya opsi penyedia — aktifkan dan langsung berjalan dengan pengaturan Anda saat ini.',
      noProviders: 'Tidak ada penyedia yang tersedia untuk toolset ini saat ini.',
      ready: 'Siap',
      needsSignIn: 'Perlu masuk',
      needsSetup: 'Perlu penyiapan',
      openamerIncluded: 'Termasuk dalam langganan OpenAmer — masuk ke OpenAmer Portal untuk mengaktifkan.',
      openamerAuthNeededTitle: 'Masuk ke OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} tersimpan tetapi tidak akan aktif sampai Anda masuk ke OpenAmer Portal.`,
      openamerAuthSignIn: 'Masuk',
      openamerAuthDoneTitle: 'OpenAmer Portal terhubung',
      openamerAuthDoneMessage: 'Backend langganan Anda kini aktif.',
      openamerAuthFailed: 'Proses masuk OpenAmer Portal tidak selesai',
      noApiKeyRequired: 'Tidak perlu kunci API.',
      postSetupHint: step =>
        `Backend ini perlu instalasi sekali (${step}). Berjalan di mesin ini — mungkin butuh beberapa menit.`,
      postSetupInstalledHint: 'Terinstal. Jalankan ulang penyiapan hanya jika ada masalah.',
      postSetupRun: 'Jalankan penyiapan',
      postSetupRerun: 'Jalankan ulang penyiapan',
      postSetupInstalled: 'Terpasang',
      postSetupRunning: 'Memasang…',
      postSetupStarting: 'Memulai…',
      postSetupCompleteTitle: 'Penyiapan selesai',
      postSetupCompleteMessage: step => `${step} terpasang.`,
      postSetupErrorTitle: 'Penyiapan selesai dengan error',
      postSetupErrorMessage: step => `Periksa log ${step}.`,
      postSetupFailed: step => `Gagal menjalankan penyiapan ${step}`,
      webSearchActive: backend => `Pencarian: ${backend}`,
      webExtractActive: backend => `Ekstraksi: ${backend}`,
      webCapabilityUnset: 'belum diatur',
      webUseForSearch: 'Gunakan untuk Pencarian',
      webUseForExtract: 'Gunakan untuk Ekstraksi',
      webUsedForSearch: 'Backend pencarian',
      webUsedForExtract: 'Backend ekstraksi',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sekarang menangani web ${capability}.`,
      failedSelectCapability: provider => `Gagal mengatur ${provider}`,
      loadingModels: 'Memuat katalog model...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'model'}`,
      modelInUse: 'Sedang digunakan',
      modelDefault: 'bawaan',
      modelInactiveHint: 'Pilih backend ini terlebih dahulu untuk mengubah modelnya.',
      modelSelectedTitle: 'Model dipilih',
      modelSelectedMessage: model => `${model} berlaku untuk sesi baru.`,
      failedSelectModel: model => `Gagal memilih ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend eksekusi',
        loading: 'Memeriksa backend eksekusi…',
        failedLoad: 'Tidak dapat memuat backend terminal',
        ready: 'Siap',
        needsSetup: 'Perlu penyiapan',
        unavailable: 'Tidak tersedia',
        inUse: 'Sedang digunakan',
        selectedTitle: 'Backend dipilih',
        selectedMessage: backend => `Perintah terminal kini dijalankan melalui ${backend}. Berlaku untuk sesi baru.`,
        failedSelect: backend => `Gagal memilih ${backend}`,
        needsSetupHint: 'Anda dapat memilih backend ini sekarang — perintah akan gagal hingga penyiapan selesai.'
      }
    },
    customEndpoints: {
      title: 'Endpoint Kustom',
      delete: 'Hapus endpoint',
      emptyTitle: 'Tidak ada endpoint kustom',
      emptyDesc: 'Tambahkan endpoint yang kompatibel dengan OpenAI di bawah.',
      providerId: 'ID Penyedia',
      endpointUrl: 'URL Endpoint',
      defaultModel: 'Model Bawaan',
      apiKey: 'Kunci API',
      useForNewChats: 'Gunakan untuk obrolan baru',
      discover: 'Temukan model',
      newEndpoint: 'Endpoint baru'
    },
    computerUse: {
      checking: 'Memeriksa status Penggunaan Komputer…',
      installHint: 'Pasang backend cua-driver di bawah untuk mengendalikan mesin ini.',
      screenRecording: 'Perekaman Layar',
      driverHealth: 'Kesehatan driver',
      ready: 'Penggunaan Komputer siap. Minta agen untuk menangkap aplikasi dan mengklik di sekitarnya.'
    },
    uninstall: {
      dangerZone: 'Zona bahaya',
      confirm: 'Konfirmasi penghapusan',
      action: 'Hapus OpenAmer',
      guiTitle: 'Hapus hanya Chat GUI',
      guiDesc: 'Hapus aplikasi desktop ini. Agen OpenAmer, konfigurasi, dan obrolan Anda tetap ada.',
      guiConsequence: 'Chat GUI desktop (aplikasi ini dan datanya)',
      liteTitle: 'Hapus GUI + agen, simpan data saya',
      liteDesc:
        'Hapus aplikasi dan agen OpenAmer, tetapi simpan konfigurasi, obrolan, dan rahasia untuk pemasangan ulang nanti.',
      liteConsequence: 'Chat GUI dan agen OpenAmer (konfigurasi, obrolan, dan rahasia tetap disimpan)',
      fullTitle: 'Hapus semuanya',
      fullDesc: 'Hapus aplikasi, agen, dan semua data pengguna - konfigurasi, obrolan, tugas terjadwal, rahasia, log.',
      fullConsequence: 'SEMUANYA - Chat GUI, agen OpenAmer, dan semua konfigurasi, obrolan, rahasia, serta log Anda'
    },
    billingUi: {
      threshold: 'Ambang batas',
      thresholdAria: 'Ambang batas isi ulang otomatis',
      reloadTo: 'Muat ulang ke',
      reloadToAria: 'Jumlah isi ulang otomatis',
      turnOffQuestion: 'Matikan isi ulang otomatis?',
      turnOff: 'Matikan',
      disable: 'Nonaktifkan',
      openVerification: 'Buka halaman verifikasi',
      dismiss: 'Tutup',
      waiting: 'Menunggu tautan verifikasi…',
      verifyToContinue: 'Verifikasi untuk melanjutkan',
      openPortal: 'Buka portal',
      currentPlan: 'Paket saat ini',
      scheduled: 'Dijadwalkan',
      downgrade: 'Turunkan paket',
      backToBilling: 'Kembali ke tagihan',
      plans: 'Paket',
      noPlans: 'Tidak ada paket yang tersedia untuk diganti saat ini.',
      tryAgain: 'Coba lagi'
    },
    memoryProvider: {
      loadFailed: error => `Pengaturan penyedia memori gagal dimuat: ${error}`,
      retry: 'Coba lagi',
      loading: 'Memuat pengaturan penyedia memori...',
      settingsTitle: label => `Pengaturan ${label}`,
      pillSet: label => `${label} diatur`,
      pillUnset: label => `${label} belum diatur`,
      fullConfig: 'Konfigurasi lengkap…'
    }
  },
  skills: {
    tabSkills: 'Keterampilan',
    tabToolsets: 'Alat',
    tabMcp: 'MCP',
    tabHub: 'Jelajahi Hub',
    all: 'Semua',
    searchSkills: 'Cari keterampilan...',
    searchToolsets: 'Cari alat...',
    refresh: 'Muat ulang keterampilan',
    refreshing: 'Memuat ulang keterampilan',
    loading: 'Memuat kemampuan...',
    noSkillsTitle: 'Tidak ada keterampilan ditemukan',
    noSkillsDesc: 'Coba pencarian yang lebih luas atau kategori lain.',
    noToolsetsTitle: 'Tidak ada toolset ditemukan',
    noToolsetsDesc: 'Coba kata kunci pencarian yang lebih luas.',
    noDescription: 'Tidak ada deskripsi.',
    configured: 'Terkonfigurasi',
    needsKeys: 'Perlu kunci',
    visionModelHint:
      'Visi menggunakan konfigurasi model tambahan Anda — model yang mendukung gambar dipilih di sana, bukan per penyedia di sini.',
    visionModelLink: 'Pilih model visi di Pengaturan → Model',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolset diaktifkan`,
    configureToolset: label => `Konfigurasikan ${label}`,
    toggleToolset: label => `Alihkan toolset ${label}`,
    skillsLoadFailed: 'Skill gagal dimuat',
    toolsetsRefreshFailed: 'Toolset gagal dimuat ulang',
    skillEnabled: 'Skill diaktifkan',
    skillDisabled: 'Skill dinonaktifkan',
    toolsetEnabled: 'Toolset diaktifkan',
    toolsetDisabled: 'Toolset dinonaktifkan',
    appliesToNewSessions: name => `${name} berlaku untuk sesi baru.`,
    failedToUpdate: name => `Gagal memperbarui ${name}`,
    sortMostUsed: 'Paling sering',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Paling sering',
    sortLeastUsedAsc: '↑ Paling jarang',
    enableAll: 'Aktifkan semua',
    disableAll: 'Nonaktifkan semua',
    disableUnused: 'Nonaktifkan yang tidak dipakai',
    bulkUpdated: count => `Diperbarui ${count} ${count === 1 ? 'item' : 'item'} untuk sesi baru.`,
    bulkNoChange: 'Tidak ada yang perlu diubah.',
    usageCount: count => `dipakai ${count}×`,
    provenance: {
      agent: 'Dipelajari',
      bundled: 'Bawaan',
      hub: 'Pusat'
    },
    emptyNoneFound: noun => `Tidak ada ${noun} yang ditemukan`,
    emptyNothingMatches: query => `Tidak ada yang cocok dengan “${query}”.`,
    emptyNoneAvailable: noun => `Belum ada ${noun} yang tersedia.`,
    changesApplyNewSessions: 'Perubahan berlaku untuk sesi baru.',
    skillUpdated: 'Keterampilan diperbarui',
    edit: 'Sunting',
    archive: 'Arsipkan',
    skillArchivedTitle: 'Keterampilan diarsipkan',
    skillArchivedMessage: 'Dapat dipulihkan melalui openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cari di pusat keterampilan',
      search: 'Cari',
      searching: 'Mencari...',
      connectingHubs: 'Menghubungkan ke pusat keterampilan...',
      connectedHubs: 'Pusat terhubung:',
      featured: 'Keterampilan unggulan',
      landingHint:
        'Cari di pusat untuk menjelajahi keterampilan yang dapat dipasang dari indeks resmi, GitHub, dan sumber komunitas.',
      noResults: 'Tidak ditemukan keterampilan yang cocok di pusat.',
      resultCount: (count, ms) => `${count} ${count === 1 ? 'hasil' : 'hasil'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Waktu habis: ${sources}`,
      installed: 'Terpasang',
      install: 'Pasang',
      installing: 'Memasang...',
      uninstall: 'Copot',
      uninstalling: 'Mencopot...',
      updateAll: 'Perbarui yang terpasang',
      updating: 'Memperbarui...',
      preview: 'Pratinjau',
      scan: 'Pindai',
      scanning: 'Memindai...',
      close: 'Tutup',
      files: 'File',
      noReadme: 'Keterampilan ini tidak memiliki pratinjau SKILL.md.',
      trust: {
        builtin: 'bawaan',
        trusted: 'tepercaya',
        community: 'komunitas'
      },
      verdictSafe: 'Aman',
      verdictCaution: 'Perhatian',
      verdictDangerous: 'Berbahaya',
      policyAllow: 'Pemasangan diizinkan',
      policyAsk: 'Tinjau sebelum memasang',
      policyBlock: 'Pemasangan diblokir oleh kebijakan',
      findings: count => `${count} ${count === 1 ? 'temuan' : 'temuan'}`,
      noFindings: 'Tidak ada temuan keamanan.',
      installStarted: name => `Memasang ${name}...`,
      uninstallStarted: name => `Menghapus pemasangan ${name}...`,
      updateStarted: 'Memperbarui keterampilan terpasang...',
      actionFailed: 'Tindakan keterampilan gagal',
      actionLog: 'Log tindakan',
      loadFailed: 'Hub keterampilan gagal dimuat',
      previewFailed: 'Pratinjau keterampilan gagal',
      scanFailed: 'Pemindaian keamanan gagal',
      searchFailed: 'Pencarian hub gagal'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Cari plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Tidak ada plugin ditemukan',
    pluginsEmptyDesc: 'Pasang satu dari repositori Git di atas — plugin agen tetap tidak aktif sampai diaktifkan.',
    pluginsNoMatch: 'Tidak ada plugin yang cocok dengan pencarian ini',
    pluginsLoadFailed: 'Tidak dapat memuat plugin',
    pluginsInstall: 'Instal',
    pluginsInstallOk: name => `Plugin "${name}" terpasang`,
    pluginsInstallFailed: 'Pemasangan gagal',
    pluginsInstallPlaceholder: 'owner/repo atau https://github.com/owner/repo',
    pluginsRescan: 'Pindai ulang',
    pluginsRescanFailed: 'Pindai ulang gagal',
    pluginsStatusDisabled: 'nonaktif',
    pluginsStatusEnabled: 'aktif',
    pluginsSearchFailed: 'Pencarian GitHub gagal',
    pluginsDiscoverAction: query => `Cari GitHub untuk "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositori bertag openamer-plugin untuk "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Tidak ada di GitHub untuk "${query}" — pencarian hanya menemukan repositori yang memiliki topik openamer-plugin, dan pencarian GitHub tanpa otentikasi dibatasi. Pasang owner/repo yang tepat di atas sebagai gantinya.`,
    pluginsStatusInactive: 'tidak aktif',
    pluginsToggleFailed: 'Tidak dapat mengubah status plugin'
  },
  starmap: {
    title: 'Grafik Memori',
    subtitle: (nodes, clusters) => `${nodes} keterampilan di ${clusters} kategori`,
    close: 'Tutup grafik memori',
    refresh: 'Segarkan',
    memory: 'Memori',
    filterAll: 'Semua',
    filterUsed: 'Digunakan',
    filterLearned: 'Dipelajari',
    viewGraph: 'Grafik',
    loadFailed: 'Tidak dapat memuat grafik memori',
    loading: 'Memuat…',
    emptyTitle: 'Belum ada yang dipelajari',
    emptyDesc: 'Saat OpenAmer membangun keterampilan dan memori untuk pekerjaan Anda, semuanya muncul di sini.',
    share: 'Bagikan peta',
    shareHint:
      'Salin kode untuk membagikan peta ini, atau tempel kode untuk memuatnya. Hanya berisi tata letak, bukan teks memori atau keterampilan Anda.',
    shareTitle: 'Impor / ekspor peta',
    sharePlaceholder: 'Tempel kode peta…',
    copy: 'Salin kode peta',
    copied: 'Disalin!',
    importMap: 'Impor peta',
    importBtn: 'Muat',
    importEmpty: 'Tempel kode peta untuk memuatnya.',
    importSuccess: nodes => `Memuat peta dengan ${nodes} ${nodes === 1 ? 'simpul' : 'simpul'}.`,
    importedBadge: 'peta impor',
    resetToMine: 'Kembali ke peta saya'
  },
  agents: {
    close: 'Tutup agen',
    title: 'Pohon turunan',
    subtitle: 'Aktivitas subagen langsung untuk giliran ini.',
    emptyTitle: 'Tidak ada subagen aktif',
    emptyDesc: 'Saat giliran mendelegasikan pekerjaan, agen anak mengalirkan progresnya di sini.',
    running: 'Berjalan',
    failed: 'Gagal',
    done: 'Selesai',
    streaming: 'Penstrimingan',
    files: 'Berkas',
    moreFiles: count => `+${count} file lagi`,
    delegation: index => `Delegasi ${index}`,
    workers: count => `${count} pekerja`,
    workersActive: count => `${count} aktif`,
    agentsCount: count => `${count} ${count === 1 ? 'agen' : 'agen'}`,
    activeCount: count => `${count} aktif`,
    failedCount: count => `${count} gagal`,
    toolsCount: count => `${count} alat`,
    filesCount: count => `${count} file`,
    updatedAgo: age => `diperbarui ${age}`,
    ageNow: 'sekarang',
    ageSeconds: seconds => `${seconds} dtk lalu`,
    ageMinutes: minutes => `${minutes} mnt lalu`,
    ageHours: hours => `${hours} jam lalu`,
    ageDays: days => `${days} hr lalu`,
    durationSeconds: seconds => `${seconds} dtk`,
    durationMinutes: (minutes, seconds) => `${minutes} mnt ${seconds} dtk`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Tutup pusat perintah',
    paletteTitle: 'Palet perintah',
    back: 'Kembali',
    searchPlaceholder: 'Cari sesi, tampilan, dan tindakan',
    goTo: 'Pergi ke',
    goToSession: 'Pergi ke sesi',
    branches: 'Cabang',
    commands: 'Perintah',
    startInBranch: branch => `Percakapan baru dalam ${branch}`,
    commandCenter: 'Pusat Perintah',
    appearance: 'Tampilan',
    settings: 'Pengaturan',
    changeTheme: 'Ubah tema',
    changeColorMode: 'Ubah mode warna…',
    pets: {
      title: 'Peliharaan',
      placeholder: 'Cari peliharaan…',
      loading: 'Memuat galeri petdex…',
      error: 'Tidak dapat menjangkau galeri petdex.',
      staleBackend: 'Mulai ulang OpenAmer untuk menggunakan peliharaan — backend lebih lama dari fitur ini.',
      empty: 'Tidak ada peliharaan yang cocok.',
      turnOff: 'Matikan',
      turnOn: 'Nyalakan',
      installed: 'Terpasang',
      generatedTag: 'Dihasilkan',
      adoptFailed: 'Tidak dapat mengadopsi hewan peliharaan itu.',
      toggleFailed: 'Tidak dapat mengubah status hewan peliharaan.',
      noneAvailable: 'Tidak ada hewan peliharaan tersedia — pilih satu di bawah untuk memasang.'
    },
    generatePet: {
      title: 'Buat hewan peliharaan',
      placeholder: 'Deskripsikan hewan peliharaan untuk dibuat…',
      promptHint: 'Ketik deskripsi, lalu tekan Enter untuk menyusun empat tampilan.',
      readyHint: 'Tekan Enter untuk menyusun empat tampilan dari deskripsi Anda.',
      generate: 'Buat',
      generating: 'Membuat…',
      retry: 'Coba lagi',
      hatch: 'Tetaskan',
      spawning: 'Memunculkan…',
      hatching: 'Menetaskan hewan peliharaan Anda…',
      hatchingSub: 'Menghidupkannya…',
      hatched: 'Sudah menetas!',
      hatchRow: (_state, done, total) => `Membuat sketsa bingkai ${done} dari ${total}…`,
      hatchComposing: 'Menyusunnya…',
      hatchSaving: 'Hampir selesai…',
      namePlaceholder: 'Beri nama hewan peliharaan Anda',
      staleBackend: 'Perbarui OpenAmer untuk membuat hewan peliharaan.',
      backgroundHint: 'Anda dapat menutup ini — OpenAmer akan memberi tahu Anda saat selesai.',
      slowProviderHint: 'Ini bisa memakan beberapa menit',
      remix: 'Campur Ulang',
      remixConfirmTitle: 'Racik ulang tampilan ini?',
      remixConfirmBody:
        'Ini membuat kumpulan draf baru dengan yang ini sebagai titik awal. Bisa memakan beberapa menit.',
      genericError: 'Pembuatan gagal — coba lagi atau pilih saran.',
      referenceImageTooLarge: 'Gambar referensi terlalu besar. Gunakan yang di bawah 16 MB.',
      referenceImageInvalid: 'Tidak dapat membaca gambar referensi itu. Coba PNG, JPG, WebP, atau GIF.',
      adopt: 'Adopsi',
      startOver: 'Mulai ulang'
    },
    installTheme: {
      title: 'Pasang tema…',
      pageTitle: 'Pasang tema',
      placeholder: 'Cari di VS Code Marketplace...',
      loading: 'Mencari di Marketplace...',
      error: 'Tidak dapat menjangkau Marketplace.',
      empty: 'Tidak ada tema yang cocok.',
      install: 'Pasang',
      installing: 'Memasang...',
      installed: 'Terpasang',
      installs: count => `${count} pemasangan`
    },
    settingsFields: 'Bidang pengaturan',
    mcpServers: 'Server MCP',
    archivedChats: 'Obrolan diarsipkan',
    sections: {
      maintenance: 'Pemeliharaan',
      sessions: 'Sesi',
      system: 'Sistem',
      usage: 'Penggunaan'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, cadangan, kurator, dan data memori',
      sessions: 'Cari dan kelola sesi',
      system: 'Status, log, dan tindakan sistem',
      usage: 'Aktivitas token, biaya, dan keterampilan dari waktu ke waktu'
    },
    nav: {
      newChat: {
        title: 'Sesi baru',
        detail: 'Mulai sesi baru'
      },
      settings: {
        title: 'Pengaturan',
        detail: 'Konfigurasikan OpenAmer desktop'
      },
      skills: {
        title: 'Kemampuan',
        detail: 'Keterampilan, alat, dan server MCP'
      },
      messaging: {
        title: 'Perpesanan',
        detail: 'Siapkan Telegram, Slack, Discord, dan lainnya'
      },
      artifacts: {
        title: 'Artefak',
        detail: 'Telusuri keluaran yang dihasilkan'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesi',
        detail: 'Cari, sematkan, dan kelola sesi'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Status gerbang, log, mulai ulang/perbarui'
      },
      usage: {
        title: 'Panel penggunaan',
        detail: 'Aktivitas token, biaya, dan keterampilan'
      }
    },
    providerNavigate: 'Navigasi',
    providerSessions: 'Sesi',
    refresh: 'Muat ulang',
    refreshing: 'Memuat ulang...',
    noResults: 'Tidak ada hasil yang cocok.',
    pinSession: 'Sematkan sesi',
    unpinSession: 'Lepas sematan sesi',
    exportSession: 'Ekspor sesi',
    deleteSession: 'Hapus sesi',
    noSessions: 'Belum ada sesi.',
    gatewayRunning: 'Gerbang pesan aktif',
    gatewayStopped: 'Gerbang pesan berhenti',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesi aktif ${count}`,
    restartGateway: 'Mulai ulang gateway',
    gatewayRestartFailed: 'Gagal memulai ulang gateway.',
    updateOpenAmer: 'Perbarui OpenAmer',
    actionRunning: 'berjalan',
    actionDone: 'selesai',
    actionFailed: 'gagal',
    actionStartedWaiting: 'Aksi dimulai, menunggu status...',
    loadingStatus: 'Memuat status...',
    recentLogs: 'Log terbaru',
    noLogs: 'Belum ada log dimuat.',
    days: count => `${count}h`,
    statSessions: 'Sesi',
    statApiCalls: 'Panggilan API',
    statTokens: 'Token masuk/keluar',
    statCost: 'Perkiraan biaya',
    actualCost: cost => `aktual ${cost}`,
    loadingUsage: 'Memuat penggunaan...',
    noUsage: period => `Tidak ada penggunaan selama ${period} hari terakhir.`,
    retry: 'Coba lagi',
    dailyTokens: 'Token harian',
    input: 'Masukan',
    output: 'Keluaran',
    noDailyActivity: 'Tidak ada aktivitas harian.',
    topModels: 'Model teratas',
    noModelUsage: 'Belum ada penggunaan model.',
    topSkills: 'Keterampilan teratas',
    noSkillActivity: 'Belum ada aktivitas keterampilan.',
    actions: count => `${count} aksi`,
    logFile: 'File log',
    logLevel: 'Tingkat',
    logSearchPlaceholder: 'Filter baris log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Jalankan doctor',
      doctorDesc: 'Periksa kesehatan instalasi, konfigurasi, dan penyedia',
      securityAudit: 'Audit keamanan',
      securityAuditDesc: 'Pindai konfigurasi dan keterampilan untuk pengaturan berisiko',
      backup: 'Buat cadangan',
      backupDesc: 'Zip konfigurasi, memori, keterampilan, dan sesi',
      debugShare: 'Berbagi debug',
      debugShareDesc:
        'Unggah laporan + log yang disunting, dapatkan tautan yang bisa dibagikan (hapus otomatis dalam 6 jam)',
      debugShareRunning: 'Mengunggah laporan debug...',
      debugShareLinks: 'Bagikan tautan',
      debugShareFailed: 'Debug berbagi gagal',
      copyLink: 'Salin tautan',
      linkCopied: 'Tautan disalin',
      curator: 'Kurator skill',
      curatorDesc: 'Tinjauan latar belakang yang mengarsipkan skill usang buatan agen',
      curatorPaused: 'Dijeda',
      curatorActive: 'Aktif',
      curatorDisabled: 'Dinonaktifkan',
      curatorLastRun: when => `Terakhir dijalankan ${when}`,
      curatorNeverRan: 'Belum pernah dijalankan',
      pause: 'Jeda',
      resume: 'Lanjutkan',
      runNow: 'Jalankan sekarang',
      memoryData: 'Data memori',
      memoryDataDesc: 'File memori bawaan yang disuntikkan ke setiap sesi',
      memoryProvider: name => `Penyedia aktif: ${name}`,
      builtinMemory: 'bawaan',
      memoryFile: 'Memori agen (MEMORY.md)',
      userFile: 'Profil pengguna (USER.md)',
      bytes: size => size,
      empty: 'kosong',
      resetMemory: 'Atur ulang memori',
      resetUser: 'Atur ulang profil',
      resetAll: 'Atur ulang keduanya',
      resetConfirm: target => `Hapus ${target}? Tindakan ini tidak dapat dibatalkan.`,
      resetDone: files => `${files} telah dihapus.`,
      resetFailed: 'Atur ulang memori gagal',
      actionStarted: name => `${name} dimulai — memantau log...`,
      actionFailed: name => `${name} gagal dimulai`,
      running: 'Berjalan...',
      viewLog: 'Log tindakan'
    }
  },
  messaging: {
    search: 'Cari pesan...',
    loading: 'Memuat platform pesan...',
    loadFailed: 'Platform pesan gagal dimuat',
    states: {
      connected: 'Terhubung',
      connecting: 'Menghubungkan',
      disabled: 'Dinonaktifkan',
      fatal: 'Kesalahan',
      gateway_stopped: 'Gateway pesan terhenti',
      not_configured: 'Perlu pengaturan',
      pending_restart: 'Perlu mulai ulang',
      retrying: 'Mencoba lagi',
      startup_failed: 'Gagal memulai'
    },
    unknown: 'Tidak diketahui',
    hintPendingRestart: 'Mulai ulang gateway dari bilah status untuk menerapkan perubahan ini.',
    hintGatewayStopped: 'Jalankan gateway dari bilah status untuk terhubung.',
    credentialsSet: 'Kredensial diatur',
    needsSetup: 'Perlu penyiapan',
    gatewayStopped: 'Gateway perpesanan berhenti',
    getCredentials: 'Dapatkan kredensial Anda',
    openSetupGuide: 'Buka panduan penyiapan',
    required: 'Wajib',
    recommended: 'Disarankan',
    advanced: count => `Lanjutan (${count})`,
    noTokenNeeded:
      'Platform ini tidak memerlukan token di sini. Gunakan panduan penyiapan di atas, lalu aktifkan di bawah ini.',
    enabled: 'Aktif',
    disabled: 'Nonaktif',
    unsavedChanges: 'Perubahan belum disimpan',
    saving: 'Menyimpan...',
    saveChanges: 'Simpan perubahan',
    saved: 'Tersimpan',
    replaceValue: 'Ganti nilai saat ini',
    openDocs: 'Buka dokumentasi',
    clearField: key => `Hapus ${key}`,
    enableAria: name => `Aktifkan ${name}`,
    disableAria: name => `Nonaktifkan ${name}`,
    platformEnabled: name => `${name} aktif`,
    platformDisabled: name => `${name} nonaktif`,
    restartToApply: 'Perubahan ini berlaku setelah gateway dimulai ulang.',
    setupSaved: name => `Penyiapan ${name} tersimpan`,
    restartToReconnect: 'Kredensial baru berlaku setelah gateway dimulai ulang.',
    keyCleared: key => `${key} dihapus`,
    setupUpdated: name => `Penyiapan ${name} diperbarui.`,
    failedUpdate: name => `Gagal memperbarui ${name}`,
    failedSave: name => `Gagal menyimpan ${name}`,
    failedClear: key => `Gagal menghapus ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Buat bot dengan @BotFather, lalu tempel token yang diberikan.',
        placeholder: 'Tempel token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID pengguna Telegram yang diizinkan',
        help: 'Direkomendasikan. ID numerik dipisahkan koma dari @userinfobot. Tanpa ini, siapa pun dapat mengirim DM ke bot Anda.'
      },
      TELEGRAM_PROXY: {
        label: 'URL Proksi',
        help: 'Hanya diperlukan di jaringan tempat Telegram diblokir.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Buat aplikasi di Discord Developer Portal, tambahkan bot, lalu tempel tokennya.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID pengguna Discord yang diizinkan',
        help: 'Direkomendasikan. ID pengguna Discord dipisahkan koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Gaya balasan',
        help: 'pertama, semua, atau nonaktif.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Izinkan semua pengguna Discord',
        help: 'Hanya untuk pengembangan. Jika aktif, siapa pun dapat DM bot tanpa daftar izin.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID saluran utama',
        help: 'Saluran tempat bot mengirim pesan proaktif (output cron, pengingat).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nama saluran utama',
        help: 'Nama tampilan saluran utama di log dan output status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Izinkan semua pengguna iMessage',
        help: 'Jika aktif, lewati daftar izin BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Izinkan semua pengguna Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Saluran utama'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Izinkan semua pengguna QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Saluran utama QQ',
        help: 'Saluran atau grup default untuk pengiriman cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nama saluran utama QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Gunakan token bot dari OAuth & Permissions setelah memasang aplikasi Slack Anda.',
        placeholder: 'Tempel token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikasi Slack',
        help: 'Gunakan token tingkat aplikasi yang diperlukan untuk Socket Mode.',
        placeholder: 'Tempel token aplikasi Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID pengguna Slack yang diizinkan',
        help: 'Direkomendasikan. ID pengguna Slack dipisahkan koma.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID pengguna yang diizinkan',
        help: 'Direkomendasikan. ID pengguna Mattermost dipisahkan koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token akses'
      },
      MATRIX_USER_ID: {
        label: 'ID pengguna bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID pengguna Matrix yang diizinkan',
        help: 'Direkomendasikan. ID pengguna dipisahkan koma dalam format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL jembatan Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL dari bridge REST signal-cli yang berjalan.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomor telepon',
        help: 'Nomor yang terdaftar dengan bridge signal-cli Anda.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Pengguna Signal yang diizinkan',
        help: 'Disarankan. Identifier Signal yang dipisahkan dengan koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktifkan bridge WhatsApp',
        help: 'Diatur otomatis oleh toggle di bawah. Jangan diubah kecuali Anda yakin membutuhkannya.'
      },
      WHATSAPP_MODE: {
        label: 'Mode bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Pengguna WhatsApp yang diizinkan',
        help: 'Disarankan. Nomor telepon atau ID WhatsApp yang dipisahkan dengan koma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cari webhook...',
    loading: 'Memuat webhook...',
    loadFailed: 'Gagal memuat webhook',
    subscriptions: (count: number) => `Langganan (${count})`,
    hint: 'Perubahan langganan dimuat ulang secara langsung setelah penerima berjalan. Langganan yang dinonaktifkan menolak event yang masuk.',
    empty: 'Belum ada langganan webhook.',
    disabledTitle: 'Penerima webhook dinonaktifkan',
    disabledBody:
      'Webhook adalah platform gateway tersendiri. Aktifkan di sini untuk menerima event HTTP yang masuk; kanal chat hanya diperlukan ketika sebuah langganan mengirim ke Telegram, Discord, Slack, atau kanal lainnya.',
    enable: 'Aktifkan webhook',
    enabling: 'Mengaktifkan...',
    enabled: (name: string) => `Diaktifkan: "${name}"`,
    disabled: (name: string) => `Dinonaktifkan: "${name}"`,
    enableRow: 'Aktifkan',
    disableRow: 'Nonaktifkan',
    delete: 'Hapus',
    deleting: 'Menghapus...',
    deleted: 'Webhook dihapus',
    deleteTitle: 'Hapus webhook',
    deleteDescPrefix: 'Ini akan menghapus permanen ',
    deleteDescSuffix: '. Tindakan ini tidak dapat dibatalkan.',
    deleteFailed: (name: string) => `Gagal menghapus "${name}"`,
    toggleFailed: (name: string) => `Gagal memperbarui "${name}"`,
    newSubscription: 'Langganan baru',
    restarting: 'Gateway sedang dimulai ulang...',
    restartNeeded: 'Webhook sudah diaktifkan, tetapi gateway masih perlu dimulai ulang sebelum penerima dapat aktif.',
    restartGateway: 'Mulai ulang gateway',
    restartingGateway: 'Memulai ulang...',
    restartFailed: (detail: string) => `Gagal memulai ulang gateway${detail}`,
    enabledRestarting: 'Webhook diaktifkan; gateway memulai ulang...',
    all: '(semua)',
    deliverOnly: 'kirim saja',
    createdTitle: 'Langganan dibuat',
    createdSecretHint: 'Salin rahasia sekarang — hanya ditampilkan sekali.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Rahasia (ditampilkan sekali)',
    done: 'Selesai',
    fieldName: 'Nama',
    fieldNamePlaceholder: 'mis. github-push',
    fieldDescription: 'Deskripsi',
    fieldDescriptionPlaceholder: 'Apa yang dilakukan webhook ini (opsional)',
    fieldEvents: 'Peristiwa',
    fieldEventsPlaceholder: 'pisahkan dengan koma, kosongkan untuk semua',
    fieldSkills: 'Keahlian',
    fieldSkillsPlaceholder: 'nama keahlian dipisahkan koma (opsional)',
    fieldDeliver: 'Kirim ke',
    fieldDeliverOnly: 'Kirim payload saja',
    fieldPrompt: 'Perintah',
    fieldPromptPlaceholder: 'Instruksi untuk agen saat webhook ini aktif (opsional)',
    nameRequired: 'Nama wajib diisi',
    create: 'Buat',
    creating: 'Membuat...',
    created: 'Berhasil dibuat',
    createFailed: (detail: string) => `Gagal membuat: ${detail}`,
    copy: 'Salin',
    deliverOptions: {
      log: 'Catatan',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Surel',
      github_comment: 'Komentar GitHub'
    }
  },
  profiles: {
    close: 'Tutup profil',
    nameHint: 'Huruf kecil, angka, tanda hubung, dan garis bawah. Harus dimulai dengan huruf atau angka.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profil' : 'profil'}`,
    search: 'Cari profil...',
    loading: 'Memuat profil...',
    newProfile: 'Profil baru',
    allProfiles: 'Semua profil',
    showAllProfiles: 'Tampilkan semua profil',
    switchToProfile: name => `Beralih ke ${name}`,
    manageProfiles: 'Kelola profil…',
    actionsFor: name => `Tindakan untuk ${name}`,
    color: 'Warna…',
    colorFor: name => `Warna untuk ${name}`,
    setColor: color => `Atur warna ${color}`,
    autoColor: 'Otomatis',
    noProfiles: 'Belum ada profil.',
    selectPrompt: 'Pilih profil untuk melihat detailnya.',
    refresh: 'Muat ulang profil',
    refreshing: 'Memuat ulang profil',
    default: 'bawaan',
    skills: count => `${count} ${count === 1 ? 'keterampilan' : 'keterampilan'}`,
    env: 'lingkungan',
    defaultBadge: 'Bawaan',
    rename: 'Ganti nama',
    renameMenu: 'Ganti nama…',
    editSoul: 'Sunting SOUL.md…',
    copySetup: 'Salin pengaturan',
    copying: 'Menyalin...',
    modelLabel: 'Model',
    skillsLabel: 'Keterampilan',
    notSet: 'Belum diatur',
    soulDesc: 'Prompt sistem dan instruksi persona yang tertanam dalam profil ini.',
    soulOptional: 'opsional',
    soulPlaceholder: mode => `Prompt sistem / persona untuk profil ini.
Biarkan kosong untuk mempertahankan default ${mode}.`,
    soulPlaceholderCloned: 'dikloning',
    soulPlaceholderEmpty: 'kosong',
    unsavedChanges: 'Perubahan belum disimpan',
    loadingSoul: 'Memuat SOUL.md...',
    emptySoul: 'SOUL.md kosong — mulai tulis persona...',
    saving: 'Menyimpan...',
    saveSoul: 'Simpan SOUL.md',
    deleteTitle: 'Hapus profil?',
    deleteDescPrefix: 'Ini akan menghapus ',
    deleteDescMid: ' dan menghapus ',
    deleteDescSuffix: ' direktori. Tindakan ini tidak dapat dibatalkan.',
    deleting: 'Menghapus...',
    createDesc: 'Profil adalah lingkungan OpenAmer yang independen: konfigurasi, keterampilan, dan SOUL.md terpisah.',
    nameLabel: 'Nama',
    cloneFrom: 'Kloning dari',
    cloneFromNone: 'Tidak ada (kosong)',
    cloneFromDesc: 'Menyalin config, skills, dan SOUL.md dari profil sumber yang dipilih.',
    cloneFromDefault: 'Kloning dari default',
    cloneFromDefaultDesc: 'Salin config, skills, dan SOUL.md dari profil default Anda.',
    invalidName: hint => `Nama tidak valid. ${hint}`,
    nameRequired: 'Nama wajib diisi.',
    creating: 'Membuat...',
    createAction: 'Buat profil',
    renameTitle: 'Ganti nama profil',
    renameDescPrefix: 'Penggantian nama memperbarui direktori profil dan semua skrip pembungkus di ',
    renameDescSuffix: '.',
    newNameLabel: 'Nama baru',
    renaming: 'Mengganti nama...',
    created: 'Profil dibuat',
    renamed: 'Profil diganti namanya',
    deleted: 'Profil dihapus',
    setupCopied: 'Perintah setup disalin',
    soulSaved: 'SOUL.md disimpan',
    failedLoad: 'Gagal memuat profil',
    failedDelete: 'Gagal menghapus profil',
    failedCopy: 'Gagal menyalin perintah penyiapan',
    failedLoadSoul: 'Gagal memuat SOUL.md',
    failedSaveSoul: 'Gagal menyimpan SOUL.md',
    failedCreate: 'Gagal membuat profil',
    failedRename: 'Gagal mengganti nama profil'
  },
  cron: {
    close: 'Tutup cron',
    title: 'Tugas terjadwal',
    count: count => `${count} ${count === 1 ? 'pekerjaan' : 'pekerjaan'}`,
    search: 'Cari tugas cron...',
    loading: 'Memuat tugas cron...',
    states: {
      enabled: 'aktif',
      scheduled: 'terjadwal',
      running: 'berjalan',
      paused: 'dijeda',
      disabled: 'nonaktif',
      error: 'kesalahan',
      completed: 'selesai'
    },
    deliveryLabels: {
      local: 'Desktop ini',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Surel'
    },
    scheduleLabels: {
      daily: 'Harian',
      weekdays: 'Hari kerja',
      weekly: 'Mingguan',
      monthly: 'Bulanan',
      hourly: 'Per jam',
      'every-15-minutes': 'Setiap 15 menit',
      custom: 'Kustom'
    },
    scheduleHints: {
      daily: 'Setiap hari pukul 09.00',
      weekdays: 'Senin sampai Jumat pukul 09.00',
      weekly: 'Setiap Senin pukul 09.00',
      monthly: 'Hari pertama setiap bulan pukul 09.00',
      hourly: 'Setiap awal jam',
      'every-15-minutes': 'Setiap 15 menit',
      custom: 'Sintaks Cron atau bahasa alami'
    },
    days: {
      '0': 'Minggu',
      '1': 'Senin',
      '2': 'Selasa',
      '3': 'Rabu',
      '4': 'Kamis',
      '5': 'Jumat',
      '6': 'Sabtu',
      '7': 'Minggu'
    },
    dayFallback: value => `hari ${value}`,
    everyDayAt: time => `Setiap hari pukul ${time}`,
    weekdaysAt: time => `Hari kerja pukul ${time}`,
    everyDayOfWeekAt: (day, time) => `Setiap ${day} pukul ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bulanan pada hari ${dayOfMonth} pukul ${time}`,
    topOfHour: 'Setiap awal jam',
    everyHourAt: minute => `Setiap jam pada :${minute}`,
    newCron: 'Cron baru',
    emptyDescNew:
      'Jadwalkan prompt untuk berjalan dengan ekspresi cron. OpenAmer akan menjalankannya dan mengirimkan hasil ke tujuan pilihan Anda.',
    emptyDescSearch: 'Coba kueri pencarian yang lebih luas.',
    emptyTitleNew: 'Belum ada jadwal tugas',
    emptyTitleSearch: 'Tidak ada kecocokan',
    last: 'Terakhir:',
    next: 'Berikutnya:',
    noRuns: 'Belum ada eksekusi',
    manage: 'Kelola',
    showRuns: 'Tampilkan eksekusi',
    hideRuns: 'Sembunyikan eksekusi',
    runHistory: 'Riwayat eksekusi',
    actionsFor: title => `Tindakan untuk ${title}`,
    actionsTitle: 'Tindakan tugas cron',
    resume: 'Lanjutkan cron',
    pause: 'Jeda cron',
    resumeTitle: 'Lanjutkan',
    pauseTitle: 'Jeda',
    triggerNow: 'Picu sekarang',
    edit: 'Ubah cron',
    deleteTitle: 'Hapus tugas cron?',
    deleteDescPrefix: 'Ini akan menghapus ',
    deleteDescSuffix: ' secara permanen. Tugas akan langsung berhenti berjalan.',
    deleting: 'Menghapus...',
    resumed: 'Cron dilanjutkan',
    paused: 'Cron dijeda',
    triggered: 'Cron dipicu',
    deleted: 'Cron dihapus',
    created: 'Cron dibuat',
    updated: 'Cron diperbarui',
    failedLoad: 'Gagal memuat tugas cron',
    failedUpdate: 'Gagal memperbarui tugas cron',
    failedTrigger: 'Gagal memicu tugas cron',
    failedDelete: 'Gagal menghapus tugas cron',
    failedSave: 'Gagal menyimpan tugas cron',
    editTitle: 'Ubah tugas cron',
    createTitle: 'Tugas cron baru',
    editDesc: 'Perbarui jadwal, prompt, atau target pengiriman. Perubahan berlaku pada eksekusi berikutnya.',
    createDesc:
      'Jadwalkan perintah agar berjalan otomatis. Gunakan sintaks cron atau frasa alami seperti "setiap 15 menit".',
    nameLabel: 'Nama',
    namePlaceholder: 'Ringkasan pagi',
    promptLabel: 'Perintah',
    promptPlaceholder: 'Ringkas thread Slack saya yang belum dibaca dan kirim 5 teratas lewat email...',
    frequencyLabel: 'Frekuensi',
    deliverLabel: 'Kirim ke',
    deliverNeedsHomeChannel: 'atur channel utama terlebih dahulu',
    modelLabel: 'Model',
    modelDefault: 'Bawaan (model global)',
    customScheduleLabel: 'Jadwal kustom',
    customPlaceholder: '0 9 * * * atau hari kerja pukul 9 pagi',
    customHint: 'Ekspresi cron, atau frasa seperti "setiap jam" atau "hari kerja pukul 9 pagi".',
    optional: 'Opsional',
    promptRequired: 'Perintah wajib diisi.',
    promptScheduleRequired: 'Perintah dan jadwal wajib diisi.',
    scheduleRequired: 'Jadwal wajib diisi.',
    scriptOnlyEditHint: 'Tugas khusus skrip (tanpa perintah AI). ID tugas:',
    saveChanges: 'Simpan perubahan',
    createAction: 'Buat cron',
    tabs: {
      jobs: 'Pekerjaan',
      blueprints: 'Cetak biru'
    },
    blueprints: {
      tab: 'Cetak biru',
      startFrom: 'Mulai dari',
      custom: 'Kustom',
      subtitle: 'Otomasi siap pakai',
      dialogDesc: 'Isi detailnya dan jadwalkan.',
      scheduleIt: 'Jadwalkan',
      scheduling: 'Menjadwalkan...',
      scheduled: 'Cetak biru dijadwalkan',
      loading: 'Memuat cetak biru...',
      failedLoad: 'Gagal memuat cetak biru',
      emptyTitle: 'Tidak ada cetak biru tersedia',
      emptyDesc: 'Tidak ada cetak biru otomasi yang tersedia di backend ini.'
    },
    runOk: 'Oke',
    runFailed: 'Gagal'
  },
  artifacts: {
    search: 'Cari artefak...',
    refresh: 'Segarkan artefak',
    refreshing: 'Menyegarkan artefak',
    indexing: 'Mengindeks artefak sesi terbaru',
    tabAll: 'Semua',
    tabImages: 'Gambar',
    tabFiles: 'Berkas',
    tabLinks: 'Tautan',
    noArtifactsTitle: 'Tidak ada artefak ditemukan',
    noArtifactsDesc: 'Gambar dan keluaran berkas yang dihasilkan akan muncul di sini saat sesi menghasilkannya.',
    failedLoad: 'Artefak gagal dimuat',
    openFailed: 'Gagal membuka',
    itemsImage: 'gambar',
    itemsLink: 'tautan',
    itemsFile: 'berkas',
    itemsGeneric: 'item',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} dari ${total}`,
    goToPage: (itemLabel, page) => `Buka ${itemLabel} halaman ${page}`,
    colTitleLink: 'Judul tautan',
    colTitleFile: 'Nama',
    colTitleDefault: 'Judul / nama',
    colLocationLink: 'URL',
    colLocationFile: 'Jalur',
    colLocationDefault: 'Lokasi',
    colSession: 'Sesi',
    kindImage: 'gambar',
    kindFile: 'berkas',
    kindLink: 'tautan',
    chat: 'Obrolan',
    copyUrl: 'Salin URL',
    copyPath: 'Salin jalur'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesi baru',
      skills: 'Kemampuan',
      messaging: 'Perpesanan',
      artifacts: 'Artefak'
    },
    searchAria: 'Cari sesi',
    searchPlaceholder: 'Cari sesi…',
    clearSearch: 'Hapus pencarian',
    noMatch: query => `Tidak ada sesi yang cocok dengan “${query}”.`,
    results: 'Hasil',
    pinned: 'Disematkan',
    sessions: 'Sesi',
    cronJobs: 'Tugas cron',
    groupAriaGrouped: 'Tampilkan sesi sebagai satu daftar',
    groupAriaUngrouped: 'Kelompokkan sesi berdasarkan ruang kerja',
    showProjects: 'Tampilkan proyek',
    showSessions: 'Tampilkan sesi',
    groupTitleGrouped: 'Pisahkan sesi',
    groupTitleUngrouped: 'Kelompokkan menurut ruang kerja',
    allPinned: 'Semua di sini disematkan. Lepas sematan obrolan untuk menampilkannya di terbaru.',
    shiftClickHint: 'Shift-klik obrolan untuk menyematkan',
    noWorkspace: 'Tidak ada ruang kerja',
    noProject: 'Tidak ada proyek',
    projectEmpty: 'Belum ada sesi',
    noSessions: 'Belum ada sesi',
    projects: {
      sectionLabel: 'Proyek',
      newButton: 'Proyek baru',
      createTitle: 'Proyek baru',
      createDesc: 'Beri nama ruang kerja dan tambahkan satu atau beberapa folder.',
      renameTitle: 'Ganti nama proyek',
      addFolderTitle: 'Tambah folder',
      namePlaceholder: 'mis. Skunkworks',
      foldersLabel: 'Folder',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Tentang apa proyek ini? (disimpan ke IDEA.md)',
      ideaGenerate: 'Buat ide',
      ideaGenerating: 'Membuat…',
      ideaShuffle: 'Acak templat',
      noFolders: 'Belum ada folder ditambahkan.',
      addFolder: 'Tambah folder',
      primaryBadge: 'utama',
      removeFolder: 'Hapus',
      create: 'Buat',
      menu: 'Tindakan proyek',
      menuRename: 'Ubah nama',
      menuAppearance: 'Tampilan',
      noColor: 'Tanpa warna',
      menuAddFolder: 'Tambah folder',
      menuSetActive: 'Jadikan aktif',
      menuDelete: 'Hapus',
      reveal: 'Tampilkan di folder',
      copyPath: 'Salin jalur',
      removeFromSidebar: 'Sembunyikan dari bilah sisi',
      createFailed: 'Tidak dapat membuat proyek',
      staleBackend:
        'Perbarui backend OpenAmer untuk membuat proyek — backend Anda lebih lama daripada aplikasi desktop ini (Pengaturan → Pembaruan → Backend).',
      deleteConfirm: 'Ini menghapus proyek tersimpan dari OpenAmer. File, repo git, dan worktree tetap tidak diubah.',
      startWork: 'Worktree baru',
      newWorktreeTitle: 'Worktree baru',
      newWorktreeDesc: 'Beri nama cabang untuk worktree ini.',
      branchPlaceholder: 'mis. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cari cabang…',
      baseBranchNone: 'Tidak ada cabang ditemukan',
      startWorkFailed: 'Tidak dapat membuat worktree',
      convertBranch: 'Konversi cabang…',
      convertBranchTitle: 'Konversi cabang',
      convertBranchDesc: 'Buka cabang yang sudah di-checkout, atau buat worktree untuk cabang yang belum dipakai.',
      convertBranchPlaceholder: 'Cari cabang…',
      convertBranchInstead: 'Konversi cabang yang ada',
      branchOpenExisting: 'buka',
      branchSwitchHome: 'ganti ke beranda',
      branchCreateWorktree: 'worktree baru',
      branchesLoading: 'Memuat cabang…',
      noBranches: 'Tidak ada cabang ditemukan',
      removeWorktree: 'Hapus worktree',
      removeWorktreeFailed: 'Tidak dapat menghapus worktree (perubahan belum di-commit?)',
      removeWorktreeConfirm:
        'Hapus dari git (menghapus direktori worktree; cabang tetap ada), atau cukup sembunyikan jalur dari bilah sisi dan biarkan worktree di disk.',
      removeWorktreeDirty:
        'Worktree ini memiliki perubahan yang belum di-commit. Hapus paksa (perubahan tersebut dibuang), atau cukup sembunyikan jalur dan biarkan tetap di disk.',
      forceRemove: 'Hapus paksa',
      enter: label => `Buka ${label}`,
      reorder: label => `Susun ulang ${label}`,
      toggle: label => `Alihkan sesi ${label}`,
      back: 'Semua proyek'
    },
    newSessionIn: label => `Sesi baru di ${label}`,
    showMoreIn: (count, label) => `Tampilkan ${count} lainnya di ${label}`,
    loading: 'Memuat…',
    loadMore: 'Muat lebih banyak',
    loadCount: step => `Muat ${step} lagi`,
    row: {
      pin: 'Sematkan',
      unpin: 'Lepas sematan',
      copyId: 'Salin ID',
      export: 'Ekspor',
      branchFrom: 'Cabang',
      rename: 'Ganti nama',
      archive: 'Arsipkan',
      newWindow: 'Jendela baru',
      hideTabBar: 'Sembunyikan bilah tab',
      openInNewTab: 'Buka di tab baru',
      openInSplit: 'Buka di tampilan terpisah',
      copyIdFailed: 'Tidak dapat menyalin ID sesi',
      actionsFor: title => `Tindakan untuk ${title}`,
      sessionActions: 'Tindakan sesi',
      sessionRunning: 'Sesi berjalan',
      needsInput: 'Butuh masukan Anda',
      waitingForAnswer: 'Menunggu jawaban Anda',
      finishedUnread: 'Selesai — belum dibaca',
      backgroundRunning: 'Tugas latar belakang berjalan',
      handoffOrigin: platform => `Diserahkan dari ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Nama diubah',
      renameFailed: 'Gagal mengganti nama',
      renameTitle: 'Ganti nama sesi',
      renameDesc: 'Beri judul yang mudah diingat untuk chat ini. Kosongkan untuk menghapus.',
      untitledPlaceholder: 'Sesi tanpa judul',
      untitledChat: id => `Obrolan ${id}`,
      ageNow: 'sekarang',
      ageDay: 'h',
      ageHour: 'j',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Lebih awal hari ini',
      yesterday: 'Kemarin',
      thisWeek: 'Awal minggu ini',
      lastWeek: 'Minggu lalu',
      thisMonth: 'Awal bulan ini'
    }
  },
  composer: {
    message: 'Pesan',
    wakingProfile: profile => `Bangun ${profile}…`,
    placeholderStarting: 'Memulai OpenAmer...',
    placeholderReconnecting: 'Menghubungkan ulang ke OpenAmer…',
    placeholderFollowUp: 'Kirim tindak lanjut',
    newSessionPlaceholders: [
      'Apa yang kita bangun?',
      'Beri OpenAmer tugas',
      'Apa yang Anda pikirkan?',
      'Jelaskan kebutuhan Anda',
      'Apa yang harus kita kerjakan?',
      'Tanyakan apa saja',
      'Mulai dengan tujuan'
    ],
    followUpPlaceholders: [
      'Kirim tindak lanjut',
      'Tambah konteks',
      'Perjelas permintaan',
      'Apa selanjutnya?',
      'Lanjutkan',
      'Dorong lebih jauh',
      'Sesuaikan atau lanjutkan'
    ],
    startVoice: 'Mulai percakapan suara',
    queueMessage: 'Antrekan pesan',
    steer: 'Arahkan proses yang berjalan',
    stop: 'Hentikan',
    send: 'Kirim',
    speaking: 'Berbicara',
    transcribing: 'Mentranskripsikan',
    thinking: 'Berpikir',
    muted: 'Dibisukan',
    listening: 'Mendengarkan',
    muteMic: 'Bisukan mikrofon',
    unmuteMic: 'Aktifkan mikrofon',
    stopListening: 'Berhenti mendengarkan dan kirim',
    stopShort: 'Hentikan',
    endConversation: 'Akhiri percakapan suara',
    endShort: 'Akhiri',
    stopDictation: 'Hentikan dikte',
    transcribingDictation: 'Mentranskripsikan dikte',
    voiceDictation: 'Dikte suara',
    speakReplies: 'Bacakan balasan dengan lantang',
    stopSpeakingReplies: 'Hentikan pembacaan balasan',
    lookupLoading: 'Mencari…',
    lookupNoMatches: 'Tidak ada yang cocok.',
    lookupTry: 'Coba',
    lookupOr: 'atau',
    commonCommands: 'Perintah umum',
    hotkeys: 'Tombol pintas',
    helpFooter: 'membuka panel penuh · backspace menutup',
    commandDescs: {
      '/help': 'daftar lengkap perintah + tombol pintas',
      '/clear': 'mulai sesi baru',
      '/resume': 'lanjutkan sesi sebelumnya',
      '/details': 'atur tingkat detail transkrip',
      '/copy': 'salin pilihan atau pesan asisten terakhir',
      '/quit': 'keluar dari openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'rujuk file, folder, url, git',
      'composer.slash': 'palet perintah slash',
      'composer.help': 'bantuan cepat ini (delete untuk menutup)',
      'composer.sendNewline': 'kirim · Shift+Enter untuk baris baru',
      'composer.sendQueued': 'kirim giliran antrean berikutnya',
      'keybinds.openPanel': 'semua pintasan keyboard',
      'composer.cancel': 'tutup popover · batalkan proses',
      'composer.history': 'siklus popover / riwayat'
    },
    attachUrlTitle: 'Lampirkan URL',
    attachUrlDesc: 'OpenAmer akan mengambil halaman dan menyertakannya sebagai konteks untuk giliran ini.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Sertakan URL lengkap, contoh: ',
    attach: 'Lampirkan',
    queued: count => `${count} Antre`,
    queuedPaused: count => `${count} Antre — dijeda`,
    attachmentOnly: 'Giliran hanya lampiran',
    emptyTurn: 'Giliran kosong',
    attachments: count => `${count} ${count === 1 ? 'lampiran' : 'lampiran'}`,
    editingInComposer: 'Mengedit di composer',
    editingQueuedInComposer: 'Mengedit giliran antrean di composer',
    queueEdit: 'Sunting',
    queueSendNext: 'Berikutnya',
    queueSend: 'Kirim',
    queueDelete: 'Hapus',
    queueResume: 'Lanjutkan',
    queueResumeTip: 'Dijeda oleh Stop — lanjutkan pengiriman giliran yang antre',
    queueStuckTitle: 'Pesan antrean tidak terkirim',
    queueStuckBody: 'Giliran antrean terus gagal dikirim. Masih ada dalam antrean — coba kirim kembali.',
    previewUnavailable: 'Pratinjau tidak tersedia',
    previewLabel: label => `Pratinjau ${label}`,
    couldNotPreview: label => `Tidak dapat mempratinjau ${label}`,
    removeAttachment: label => `Hapus ${label}`,
    dictating: 'Mendikte',
    preparingAudio: 'Menyiapkan audio',
    speakingResponse: 'Mengucapkan respons',
    readingAloud: 'Membaca dengan keras',
    themeSuggestions: 'Saran tema desktop',
    noMatchingThemes: 'Tidak ada tema yang cocok.',
    themeTryPre: 'Coba ',
    themeTryPost: '.',
    attachLabel: 'Lampirkan',
    files: 'File…',
    folder: 'Direktori…',
    images: 'Gambar…',
    pasteImage: 'Tempel gambar',
    url: 'URL…',
    promptSnippets: 'Potongan prompt…',
    tipPre: 'Tips: ketik ',
    tipPost: ' untuk merujuk file secara inline.',
    snippetsTitle: 'Potongan prompt',
    snippetsDesc: 'Pilih prompt awal untuk dimasukkan ke kolom penyusun.',
    dropFiles: 'Lepaskan file untuk dilampirkan',
    dropSession: 'Lepaskan untuk menautkan obrolan ini',
    snippets: {
      codeReview: {
        label: 'Ulasan kode',
        description: 'Audit perubahan saat ini untuk regresi, kasus tepi yang terlewat, dan pengujian yang hilang.',
        text: 'Harap tinjau ini untuk bug, regresi, dan pengujian yang hilang.'
      },
      implementationPlan: {
        label: 'Rencana implementasi',
        description: 'Buat garis besar pendekatan sebelum menyentuh kode agar diff tetap fokus.',
        text: 'Harap buat rencana implementasi ringkas sebelum mengubah kode.'
      },
      explainThis: {
        label: 'Jelaskan ini',
        description: 'Uraikan cara kerja kode yang dipilih dan tautkan ke file kunci.',
        text: 'Harap jelaskan cara kerjanya dan tunjukkan file kunci.'
      }
    },
    promptLab: {
      title: 'Lab prompt',
      description: 'Cari, jelajahi berdasarkan topik, atau simpan prompt Anda sendiri.',
      searchPlaceholder: 'Cari prompt',
      saved: 'Prompt tersimpan',
      savedEmpty: 'Belum ada prompt tersimpan',
      topicsTitle: 'Topik',
      showLess: 'Tampilkan lebih sedikit',
      showMore: 'Tampilkan lebih banyak',
      filterAll: 'Semua',
      filterCore: 'OpenAmer',
      filterOwn: 'Milik saya',
      empty: 'Tidak ada prompt yang cocok',
      emptyHint: 'Pilih topik lain atau hapus pencarian.',
      newPrompt: 'Prompt baru',
      newPromptTitle: 'Judul',
      newPromptBody: 'Teks prompt dengan [placeholder]',
      savePrompt: 'Simpan prompt',
      cancelPrompt: 'Batal',
      bookmark: 'Tandai prompt',
      unsavePrompt: 'Hapus tanda',
      removePrompt: 'Hapus prompt',
      suggestedByCore: 'Disarankan oleh OpenAmer',
      createdByYou: 'Dibuat oleh Anda',
      insertHint: 'pada prompt menyisipkannya ke komposer',
      topics: {
        analyze: 'Analisis',
        ask: 'Tanya',
        assist: 'Bantu',
        followUp: 'Tindak lanjut',
        code: 'Kode',
        create: 'Buat',
        edit: 'Sunting',
        learn: 'Pelajari',
        optimize: 'Optimalkan',
        personalize: 'Personalisasi',
        prepare: 'Siapkan',
        troubleshoot: 'Pemecahan masalah'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bandingkan analisis berbantuan AI dengan analisis manual untuk [purpose]: kekuatan, titik buta, dan metode mana yang unggul untuk kasus apa.',
          title: 'Bandingkan AI dengan analisis manual'
        },
        'compare-options': {
          body: 'Daftar pro dan kontra [Option A] dan [Option B] untuk [project] berdasarkan kriteria yang sama, lalu rekomendasikan satu beserta alasannya.',
          title: 'Timbang opsi A dan B'
        },
        'compare-history': {
          body: 'Bandingkan kinerja [projects or approaches] selama [time range] dan ambil pelajaran yang masih berlaku.',
          title: 'Bandingkan kinerja masa lalu'
        },
        'summarize-differences': {
          body: 'Ringkas perbedaan utama antara [tool 1] dan [tool 2] untuk [use case] dalam tabel: kapabilitas, biaya, usaha, risiko.',
          title: 'Ringkas perbedaan alat'
        },
        'root-cause': {
          body: 'Analisis [symptom] dan pisahkan akar masalah dari efek samping. Untuk setiap hipotesis, sebutkan pemeriksaan yang akan mematahkannya.',
          title: 'Pisahkan sebab dari gejala'
        },
        'measure-claim': {
          body: 'Klaim saya adalah [claim]. Tentukan pengukuran tepat yang akan membuktikan atau menyangkalnya, lalu jalankan dan laporkan angkanya.',
          title: 'Ubah klaim menjadi pengukuran'
        },
        'clarify-scope': {
          body: 'Sebelum menerapkan [task], ajukan lima pertanyaan yang jawabannya paling mengubah desain.',
          title: 'Klarifikasi sebelum membangun'
        },
        'challenge-assumptions': {
          body: 'Daftar setiap asumsi yang dibuat rencana ini tentang [area]. Tandai mana yang terverifikasi dan mana yang masih dugaan.',
          title: 'Ungkap asumsi tersembunyi'
        },
        'whats-missing': {
          body: 'Apa yang kurang di sini agar [goal] dianggap selesai? Sebutkan celah dalam bukti, pengujian, dokumen, dan penanganan error secara terpisah.',
          title: 'Apa yang masih kurang'
        },
        'decision-record': {
          body: 'Tulis catatan keputusan singkat untuk [decision]: konteks, opsi yang dipertimbangkan, pilihan, konsekuensi, dan apa yang akan membalikkannya.',
          title: 'Tulis catatan keputusan'
        },
        'second-opinion': {
          body: 'Bertindaklah sebagai peninjau skeptis terhadap [plan or code]. Di mana Anda akan bertaruh itu rusak lebih dulu, dan apa pengaman termurah untuk mencegahnya?',
          title: 'Minta pendapat kedua'
        },
        'plan-my-day': {
          body: 'Urutkan pekerjaan terbuka di proyek ini berdasarkan dampak dan pilih tiga hal yang harus saya lakukan hari ini, beserta alasan masing-masing.',
          title: 'Rencanakan hari saya'
        },
        'summarize-thread': {
          body: 'Ringkas percakapan ini: keputusan yang dibuat, pertanyaan terbuka, dan apa yang terjadi selanjutnya. Jaga agar kurang dari 150 kata.',
          title: 'Ringkas utas ini'
        },
        'draft-reply': {
          body: 'Buat draf balasan untuk [message] dengan gaya saya: singkat, faktual, tanpa basa-basi. Sebutkan satu hal yang masih saya butuhkan dari mereka.',
          title: 'Buat draf balasan'
        },
        checklist: {
          body: 'Ubah [goal] menjadi daftar periksa berurutan dengan langkah verifikasi per item, sehingga tidak ada yang bisa ditandai selesai tanpa bukti.',
          title: 'Ubah ini menjadi daftar periksa'
        },
        'meeting-notes': {
          body: 'Ubah catatan ini menjadi item tindakan dengan pemilik dan langkah berikutnya, lalu daftar apa yang masih belum diputuskan.',
          title: 'Catatan menjadi tindakan'
        },
        'resume-work': {
          body: 'Baca keadaan proyek ini saat ini dan beri tahu saya tepat di mana kami berhenti, apa yang terverifikasi, dan satu langkah berikutnya.',
          title: 'Lanjutkan dari tempat kami berhenti'
        },
        'find-open-todos': {
          body: 'Cari di proyek ini TODO, FIXME, dan jalur kode setengah jadi, lalu beri peringkat berdasarkan risiko jika dibiarkan.',
          title: 'Temukan hal yang belum tuntas'
        },
        'recap-session': {
          body: 'Rekap sesi terakhir tentang [topic]: apa yang berubah di disk, apa yang hanya diklaim, dan apa yang masih perlu bukti.',
          title: 'Rekap sesi terakhir'
        },
        'catch-up-changes': {
          body: 'Tunjukkan apa yang berubah di repo ini sejak [date or commit] dan pisahkan perubahan perilaku dari refactor dan pemformatan.',
          title: 'Ikuti perubahan terbaru'
        },
        'restore-context': {
          body: 'Bangun ulang konteks saya untuk [task] dari repo dan catatan: apa fungsinya, bagaimana diuji, dan di mana biasanya rusak.',
          title: 'Pulihkan konteks saya'
        },
        'code-review': {
          body: 'Tinjau perubahan saat ini untuk regresi, kasus tepi yang terlewat, dan tes yang hilang. Laporkan temuan berdasarkan tingkat keparahan, beserta file dan barisnya.',
          title: 'Tinjauan kode'
        },
        'implementation-plan': {
          body: 'Tulis rencana implementasi singkat sebelum menyentuh kode: file, urutan perubahan, risiko, dan cara memverifikasi tiap langkah.',
          title: 'Rencana implementasi'
        },
        'explain-this': {
          body: 'Jelaskan cara kerjanya dan tunjukkan file kuncinya: titik masuk, alur data, dan bagian yang tidak jelas.',
          title: 'Jelaskan kode ini'
        },
        'write-tests': {
          body: 'Tulis tes yang hilang dari perubahan ini, termasuk satu tes yang gagal sebelum perbaikan. Jalankan dan tunjukkan outputnya.',
          title: 'Tulis tes yang hilang'
        },
        'find-bug': {
          body: 'Cari penyebab [symptom] terjadi. Buat satu hipotesis setiap kali, buktikan atau bantah dengan pengukuran, baru ubah kode.',
          title: 'Temukan bug'
        },
        'tighten-diff': {
          body: 'Kecilkan perubahan ini ke diff terkecil yang menyelesaikan masalah. Sebutkan apa yang akan dihilangkan dan alasannya.',
          title: 'Jaga diff tetap kecil'
        },
        'scaffold-feature': {
          body: 'Rancang [feature] dari awal sampai akhir: model data, titik masuk, tes, dan dokumentasi. Sebutkan setiap file yang kamu buat.',
          title: 'Rancang sebuah fitur'
        },
        'write-readme': {
          body: 'Tulis README untuk proyek ini: apa fungsinya, cara menjalankannya, cara memverifikasi bahwa itu berfungsi, dan batasan yang diketahui.',
          title: 'Tulis README'
        },
        'api-endpoint': {
          body: 'Tambahkan endpoint untuk [resource]: rute, validasi, kasus error, dan satu tes per kasus. Ikuti pola yang sudah ada.',
          title: 'Tambahkan endpoint'
        },
        'ui-component': {
          body: 'Bangun [component] dengan primitif yang ada: status memuat, kosong, error, dan penuh, plus akses keyboard.',
          title: 'Bangun komponen UI'
        },
        'sample-data': {
          body: 'Hasilkan data contoh yang realistis untuk [entity]: 20 baris yang menampilkan kasus tepi yang harus ditangani UI.',
          title: 'Hasilkan data contoh'
        },
        'rename-across': {
          body: 'Ganti nama [old name] menjadi [new name] di semua tempat pemakaiannya, termasuk tes, dokumentasi, dan konfigurasi. Tampilkan daftarnya sebelum mengedit.',
          title: 'Ganti nama di seluruh basis kode'
        },
        'extract-function': {
          body: 'Ekstrak [block] menjadi fungsi bernama beserta tes. Jaga perilaku tetap identik dan jelaskan alasan namanya tepat.',
          title: 'Ekstrak fungsi'
        },
        'migrate-api': {
          body: 'Migrasikan [call site] ke [new API]. Daftar setiap perbedaan perilaku dan cakup semuanya dengan tes.',
          title: 'Migrasikan ke API baru'
        },
        'update-deps': {
          body: 'Perbarui [dependency] ke versi kompatibel terbaru, jalankan pemeriksaan, dan laporkan apa yang rusak beserta diff yang memperbaikinya.',
          title: 'Perbarui dependensi'
        },
        'format-pass': {
          body: 'Jalankan formatter pada [path] sebagai commit terpisah agar perubahan nyata berikutnya mudah dibaca. Buktikan diff-nya hanya format.',
          title: 'Sesi khusus formatter'
        },
        'tour-codebase': {
          body: 'Beri saya tur bacaan basis kode ini: lima file yang paling menjelaskannya, dalam urutan yang tepat, satu kalimat untuk masing-masing.',
          title: 'Tur basis kode'
        },
        'teach-concept': {
          body: 'Ajari saya [concept] mulai dari yang sudah saya tahu tentang [related thing], dengan satu contoh kerja dan satu jebakan.',
          title: 'Ajari saya konsepnya'
        },
        'trace-dataflow': {
          body: 'Lacak [value] dari tempat masuknya ke sistem hingga tempat penyimpanan dan perenderannya. Sebutkan setiap lompatan dengan file dan fungsi.',
          title: 'Lacak alur data'
        },
        'quiz-me': {
          body: 'Uji saya tentang [topic] dengan lima pertanyaan yang makin sulit, lalu jelaskan yang saya salah.',
          title: 'Uji saya'
        },
        'reading-list': {
          body: 'Beri saya daftar bacaan singkat tentang [topic]: sumber primer dulu, untuk masing-masing apa yang dijawab dan apa yang tidak.',
          title: 'Susun daftar bacaan'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] dan sebutkan tiga biaya teratas dengan angka. Jangan ubah apa pun sampai pengukuran diulang.',
          title: 'Profil jalur panas'
        },
        'reduce-tokens': {
          body: 'Pangkas biaya token [prompt or request] hingga setengah tanpa kehilangan bagian yang mengubah jawaban. Tampilkan sebelum dan sesudahnya.',
          title: 'Kurangi biaya token'
        },
        'cache-plan': {
          body: 'Rancang cache untuk [call]: key, invalidasi, risiko data basi, dan tes yang membuktikan pembacaan basi tidak mungkin terjadi.',
          title: 'Tambahkan cache'
        },
        'query-tuning': {
          body: 'Buat [query] lebih cepat dan tampilkan rencana sebelum dan sesudah. Jika rencana tidak berubah, katakan begitu dan berhenti.',
          title: 'Optimalkan query'
        },
        'bundle-size': {
          body: 'Jelaskan apa yang membuat [bundle] membesar sebesar [size] dan hapus tanpa mengubah perilaku. Buktikan perbedaan ukuran.',
          title: 'Perkecil bundle'
        },
        'set-tone': {
          body: 'Mulai sekarang jawab dengan [tone, e.g. blunt and short]. Pertahankan kode dan commit dalam bahasa Inggris.',
          title: 'Atur nada'
        },
        'set-format': {
          body: 'Jawab dengan hasil terlebih dahulu, lalu maksimal tiga baris pendukung. Tanpa pembuka, tanpa ringkasan di akhir.',
          title: 'Atur format jawaban'
        },
        'define-boundaries': {
          body: 'Ingat aturan ini untuk proyek ini: selalu [do this], jangan pernah [do that]. Terapkan tanpa bertanya lagi.',
          title: 'Tentukan boleh dan dilarang'
        },
        'remember-context': {
          body: 'Simpan ini sebagai konteks permanen: [fact]. Gunakan di sesi berikutnya tanpa bertanya.',
          title: 'Ingat konteks ini'
        },
        'explain-my-style': {
          body: 'Baca pesan terakhir saya dan jelaskan gaya kerja saya dalam lima poin, lalu beri tahu apa yang perlu Anda ubah untuk menyesuaikan.',
          title: 'Baca gaya saya'
        },
        'release-checklist': {
          body: 'Tulis daftar periksa rilis untuk [version]: apa yang diverifikasi, apa yang dirilis, apa yang diumumkan, dan pemicu rollback.',
          title: 'Daftar periksa rilis'
        },
        'migration-plan': {
          body: 'Tulis rencana migrasi untuk [change]: urutan langkah, apa yang bisa dijalankan dua kali dengan aman, dan cara memverifikasi tiap tahap.',
          title: 'Rencana migrasi'
        },
        'test-plan': {
          body: 'Tulis rencana pengujian untuk [feature]: kasus yang penting, satu pengujian untuk masing-masing, dan mana yang akan Anda tulis lebih dulu.',
          title: 'Rencana pengujian'
        },
        'risk-register': {
          body: 'Daftarkan risiko [plan] dengan kemungkinan, dampak, dan sinyal awal termurah untuk masing-masing.',
          title: 'Daftar risiko'
        },
        'rollback-plan': {
          body: 'Tulis rencana rollback untuk [change]: langkah tepat untuk kembali, data yang harus dipertahankan, dan cara membuktikan rollback berhasil.',
          title: 'Rencana rollback'
        },
        'debug-repro': {
          body: 'Buat reproduksi terkecil dari [bug] dan tunjukkan kegagalannya. Jangan perbaiki sebelum reproduksinya andal.',
          title: 'Buat reproduksi'
        },
        'read-stacktrace': {
          body: 'Baca stack trace ini, sebutkan frame pertama milik kita, dan jelaskan kondisi kode pada titik itu.',
          title: 'Baca stack trace'
        },
        'flaky-test': {
          body: 'Cari tahu mengapa [test] tidak stabil: apakah karena waktu, state bersama, atau lingkungan? Laporkan buktinya, lalu perbaiki penyebabnya.',
          title: 'Atasi tes yang tidak stabil'
        },
        'env-diff': {
          body: 'Bandingkan lingkungan tempat [thing] berfungsi dengan lingkungan tempat ia gagal: versi, jalur, variabel lingkungan, izin.',
          title: 'Bandingkan lingkungan'
        },
        'recover-state': {
          body: 'Keadaan ini rusak: [symptom]. Tentukan apa yang masih utuh, cadangkan, lalu perbaiki dengan satu langkah yang dapat diverifikasi pada satu waktu.',
          title: 'Pulihkan keadaan yang rusak'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agen',
    background: count => `${count} Latar belakang`,
    subagents: count => `${count} ${count === 1 ? 'Subagen' : 'Subagen'}`,
    todos: (done, total) => `Tugas ${done}/${total}`,
    running: 'Berjalan',
    stop: 'Hentikan',
    dismiss: 'Tutup',
    exit: code => `keluar ${code}`,
    coding: {
      title: 'Pohon kerja',
      noBranch: 'Tidak ada cabang',
      detached: 'terlepas',
      clean: 'Bersih',
      changed: count => `${count} berubah`,
      ahead: count => `${count} di depan`,
      behind: count => `${count} di belakang`,
      review: 'Tinjau',
      close: 'Tutup',
      openChanges: 'Buka Perubahan',
      openFile: 'Buka Berkas',
      stage: 'Siapkan',
      unstage: 'Batal siapkan',
      stageAll: 'Siapkan semua',
      viewAsTree: 'Lihat sebagai pohon',
      viewAsList: 'Lihat sebagai daftar',
      revert: 'Kembalikan',
      revertAll: 'Kembalikan semua',
      revertConfirm:
        'Buang perubahan pada berkas ini dan kembalikan ke keadaan terkomit? Tindakan ini tidak dapat dibatalkan.',
      revertAllConfirm:
        'Buang semua perubahan dan kembalikan berkas ke keadaan terkomit? Tindakan ini tidak dapat dibatalkan.',
      staged: 'Disiapkan',
      noChanges: 'Tidak ada perubahan',
      notRepo: 'Bukan repositori git',
      noDiff: 'Tidak ada diff untuk ditampilkan',
      scopeUncommitted: 'Belum dikomit',
      scopeBranch: 'Cabang',
      scopeLastTurn: 'Giliran terakhir',
      commit: 'Komit',
      commitAndPush: 'Komit & Push',
      commitPlaceholder: 'Pesan (⌘↵ untuk komit)',
      generateCommitMessage: 'Buat pesan komit',
      stopGenerating: 'Hentikan pembuatan',
      createPr: 'Buat PR',
      openPr: 'Buka PR',
      ghMissing: 'Instal GitHub CLI (gh) dan masuk untuk membuka PR',
      agentShip: 'Minta OpenAmer membuka PR',
      agentShipPrompt:
        'Tinjau perubahan saat ini, komit dengan pesan komit konvensional yang jelas, push cabang, dan buka pull request.',
      newBranch: 'Cabang baru',
      branchOffFrom: base => `Cabang baru dari ${base}`,
      switchTo: branch => `Beralih ke ${branch}`,
      switchFailed: branch => `Tidak dapat beralih ke ${branch}`,
      worktrees: 'Pohon kerja'
    }
  },
  updates: {
    stages: {
      idle: 'Menyiapkan…',
      prepare: 'Menyiapkan…',
      fetch: 'Mengunduh…',
      pull: 'Hampir selesai…',
      pydeps: 'Menyelesaikan…',
      update: 'Memperbarui OpenAmer…',
      rebuild: 'Membangun ulang aplikasi desktop…',
      restart: 'Memulai ulang OpenAmer…',
      done: 'Pembaruan selesai',
      manual: 'Perbarui dari terminal Anda',
      guiSkew: 'Perbarui aplikasi desktop',
      error: 'Pembaruan dijeda'
    },
    checking: 'Mencari pembaruan…',
    checkFailedTitle: 'Tidak dapat memeriksa pembaruan',
    tryAgain: 'Coba lagi',
    notAvailableTitle: 'Pembaruan tidak tersedia',
    unsupportedMessage: 'Versi OpenAmer ini tidak dapat memperbarui sendiri dari dalam aplikasi.',
    connectionRetry: 'Periksa koneksi Anda dan coba lagi.',
    latestBody: 'Anda menjalankan versi terbaru.',
    latestBodyBackend: 'Backend sudah menjalankan versi terbaru.',
    allSetTitle: 'Semua sudah siap',
    availableTitle: 'Pembaruan baru tersedia',
    availableBody: 'Versi baru OpenAmer siap dipasang.',
    availableTitleBackend: 'Pembaruan backend tersedia',
    availableBodyBackend: 'Versi baru backend OpenAmer yang terhubung siap dipasang.',
    availableBodyNoChangelog: 'Versi baru sudah siap. Catatan rilis tidak tersedia untuk jenis pemasangan ini.',
    updateNow: 'Perbarui sekarang',
    maybeLater: 'Mungkin nanti',
    moreChanges: count => `+ ${count} perubahan lagi${count === 1 ? 'perubahan' : 'perubahan'} disertakan.`,
    manualTitle: 'Perbarui dari terminal Anda',
    manualBody:
      'Anda memasang OpenAmer dari baris perintah, jadi pembaruan juga berjalan di sana. Tempelkan ini ke terminal Anda:',
    manualPickedUp: 'OpenAmer akan memakai versi baru saat Anda menjalankannya berikutnya.',
    guiSkewTitle: 'Perbarui aplikasi desktop',
    guiSkewBody:
      'Backend telah diperbarui, tetapi paket aplikasi desktop ini tidak berubah. Perbarui atau pasang ulang aplikasi desktop OpenAmer (AppImage / .deb / .rpm Anda) agar sesuai.',
    copy: 'Salin',
    copied: 'Disalin',
    done: 'Selesai',
    applyingBody:
      'Program pembaruan OpenAmer mengambil alih di jendelanya sendiri dan membuka kembali OpenAmer secara otomatis setelah selesai. Jangan membuka kembali OpenAmer sendiri saat pembaruan berlangsung.',
    applyingBodyBackend:
      'Backend jarak jauh sedang menerapkan pembaruan dan akan memulai ulang. OpenAmer akan terhubung kembali secara otomatis saat sudah kembali.',
    applyingClose:
      'Jendela ini akan tertutup saat pembaruan berjalan, lalu OpenAmer terbuka kembali dengan sendirinya.',
    errorTitle: 'Pembaruan tidak selesai',
    errorBody: 'Tidak masalah — tidak ada yang hilang. Anda dapat mencoba lagi sekarang.',
    notNow: 'Nanti saja',
    applyStatus: {
      preparing: 'Memperbarui backend…',
      pulling: 'Backend sedang diperbarui…',
      restarting: 'Backend dimulai ulang untuk memuat pembaruan…',
      notAvailable: 'Pembaruan tidak tersedia untuk backend ini.',
      failed: 'Pembaruan backend gagal.',
      noReturn: 'Backend tidak kembali daring. Pembaruan mungkin belum selesai — periksa host backend.'
    },
    appErrors: {
      updateLocked:
        'Pembaruan dibatalkan: jendela OpenAmer lain atau terminal yang menjalankan openamer sedang menahan instalasi ini tetap terbuka. Tutup dan coba lagi.',
      updateFailed: 'Pembaruan belum selesai. Tidak masalah — tidak ada yang hilang. Anda dapat mencoba lagi sekarang.'
    }
  },
  install: {
    stageStates: {
      pending: 'Menunggu',
      running: 'Menginstal',
      succeeded: 'Selesai',
      skipped: 'Dilewati',
      failed: 'Gagal'
    },
    oneTimeTitle: 'OpenAmer memerlukan instalasi sekali jalan',
    unsupportedDesc: platform =>
      `Instalasi otomatis pada peluncuran pertama belum tersedia di ${platform}. Buka Terminal dan jalankan perintah di bawah ini, lalu mulai ulang aplikasi ini. Peluncuran berikutnya akan melewati langkah ini.`,
    installCommand: 'Perintah instalasi',
    copyCommand: 'Salin perintah',
    viewDocs: 'Lihat dokumentasi instalasi',
    installTo: 'Akan diinstal ke',
    retryAfterRun: 'Saya sudah menjalankannya -- coba lagi',
    setupChoiceTitle: 'Siapkan OpenAmer Desktop',
    setupChoiceDesc:
      'Hubungkan aplikasi ini ke gateway OpenAmer yang sudah Anda jalankan, atau instal OpenAmer secara lokal di komputer ini.',
    connectExistingTitle: 'Hubungkan ke OpenAmer yang ada',
    connectExistingShort: 'Hubungkan yang ada',
    connectExistingDesc:
      'Gunakan backend jarak jauh dengan token sesi atau masuk lewat browser. Tidak ada instalasi lokal yang akan dimulai.',
    installLocalTitle: 'Instal OpenAmer secara lokal',
    installLocalDesc: 'Unduh OpenAmer, buat lingkungan Python-nya, dan jalankan backend di komputer ini.',
    localStartUnavailable: 'Instalasi lokal tidak dapat dimulai. Mulai ulang OpenAmer Desktop lalu coba lagi.',
    remoteSetupTitle: 'Hubungkan ke OpenAmer yang ada',
    remoteSetupDesc:
      'Masukkan URL gateway Anda. OpenAmer Desktop akan mendeteksi apakah perlu token atau masuk lewat browser.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'Gunakan URL dasar gateway OpenAmer, termasuk https:// jika remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Mendeteksi autentikasi gateway...',
    probeError: 'Tidak dapat menjangkau gateway OpenAmer tersebut.',
    identityProvider: 'penyedia identitas Anda',
    authTitle: 'Autentikasi',
    authNeedsOauth: provider => `Masuk dengan ${provider} sebelum menguji gateway ini.`,
    authSignedIn: 'Masuk lewat browser selesai.',
    connected: 'Terhubung',
    signIn: 'Masuk',
    signInWith: provider => `Masuk dengan ${provider}`,
    enterUrlFirst: 'Masukkan URL gateway terlebih dahulu.',
    signInIncomplete: 'Jendela masuk ditutup sebelum autentikasi selesai.',
    tokenTitle: 'Token sesi',
    tokenDesc: 'Tempel token sesi dari file .env gateway jarak jauh.',
    pasteSessionToken: 'Tempel token sesi',
    incompleteSignInTest: 'Masuk sebelum menguji gateway yang dilindungi OAuth ini.',
    incompleteTokenTest: 'Masukkan token sesi sebelum menguji gateway ini.',
    testConnection: 'Uji koneksi',
    testSucceeded: (baseUrl, version) => `Terhubung ke ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Terapkan dan sambungkan ulang',
    backToSetup: 'Kembali',
    failedTitle: 'Instalasi gagal',
    settingUpTitle: 'Menyiapkan OpenAmer Agent',
    finishingTitle: 'Menyelesaikan',
    failedDesc:
      'Salah satu langkah instalasi gagal. Di Windows, ini dapat terjadi jika instans CLI OpenAmer atau desktop lain sedang berjalan. Hentikan semua instans OpenAmer yang berjalan, lalu coba lagi. Periksa detail di bawah atau log desktop untuk transkrip lengkap.',
    activeDesc:
      'Ini adalah penyiapan sekali jalan. Penginstal OpenAmer sedang mengunduh dependensi dan mengonfigurasi mesin Anda. Peluncuran berikutnya akan melewati langkah ini.',
    progress: (completed, total) => `${completed} dari ${total} langkah selesai`,
    currentStage: stage => ` -- sekarang: ${stage}`,
    fetchingManifest: 'Mengambil manifes penginstal...',
    error: 'Kesalahan',
    hideOutput: 'Sembunyikan keluaran installer',
    showOutput: 'Tampilkan keluaran installer',
    lines: count => `${count} ${count === 1 ? 'baris' : 'baris'}`,
    noOutput: 'Belum ada keluaran.',
    cancelling: 'Membatalkan...',
    cancelInstall: 'Batalkan instalasi',
    transcriptSaved: 'Transkrip lengkap disimpan ke',
    copiedOutput: 'Disalin!',
    copyOutput: 'Salin keluaran',
    reloadRetry: 'Muat ulang dan coba lagi'
  },
  onboarding: {
    headerTitle: 'Mari siapkan OpenAmer Agent untuk Anda',
    headerDesc: 'Hubungkan penyedia model untuk mulai mengobrol. Sebagian besar opsi hanya perlu satu klik.',
    preparingInstall:
      'OpenAmer sedang menyelesaikan instalasi. Biasanya kurang dari satu menit saat pertama kali dijalankan.',
    starting: 'Memulai OpenAmer…',
    lookingUpProviders: 'Mencari penyedia...',
    collapse: 'Ciutkan',
    otherProviders: 'Penyedia lain',
    haveApiKey: 'Saya punya kunci API',
    chooseLater: 'Saya akan memilih penyedia nanti',
    recommended: 'Direkomendasikan',
    connected: 'Terhubung',
    featuredPitch: 'Satu langganan, 300+ model terdepan — cara yang direkomendasikan untuk menjalankan OpenAmer',
    fireworksPitch: 'API model langsung — model terdepan yang dihosting Fireworks',
    openRouterPitch: 'Satu kunci, ratusan model — default yang andal',
    apiKeyOptions: {
      fireworks: {
        short: 'API model langsung',
        description: 'Akses langsung ke model yang dihosting oleh Fireworks AI.'
      },
      openrouter: {
        short: 'satu kunci, banyak model',
        description: 'Menyediakan ratusan model di balik satu kunci. Default yang baik untuk instalasi baru.'
      },
      openai: {
        short: 'Model kelas GPT',
        description: 'Akses langsung ke model OpenAI.'
      },
      gemini: {
        short: 'Model Gemini',
        description: 'Akses langsung ke model Google Gemini.'
      },
      xai: {
        short: 'Model Grok',
        description: 'Akses langsung ke model Grok xAI.'
      },
      local: {
        short: 'dihosting sendiri',
        description:
          'Arahkan OpenAmer ke endpoint yang kompatibel dengan OpenAI lokal atau yang dihosting sendiri (vLLM, llama.cpp, Ollama, dll).'
      }
    },
    backToSignIn: 'Kembali untuk masuk',
    getKey: 'Dapatkan kunci',
    replaceCurrent: 'Ganti nilai saat ini',
    pasteApiKey: 'Tempel kunci API',
    localApiKeyPlaceholder: 'Kunci API (opsional — hanya jika endpoint Anda memerlukannya)',
    couldNotSave: 'Tidak dapat menyimpan kredensial.',
    connecting: 'Menghubungkan',
    update: 'Perbarui',
    flowSubtitles: {
      pkce: 'Membuka browser Anda untuk masuk, lalu melanjutkan di sini',
      device_code: 'Membuka halaman verifikasi di browser Anda — OpenAmer terhubung otomatis',
      external: 'Masuk sekali di terminal Anda, lalu kembali ke obrolan'
    },
    startingSignIn: provider => `Memulai proses masuk untuk ${provider}...`,
    verifyingCode: provider => `Memverifikasi kode Anda dengan ${provider}...`,
    connectedProvider: provider => `${provider} terhubung`,
    connectedPicking: provider => `${provider} terhubung. Memilih model default...`,
    signInFailed: 'Proses masuk gagal. Coba lagi.',
    pickDifferentProvider: 'Pilih penyedia lain',
    signInWith: provider => `Masuk dengan ${provider}`,
    openedBrowser: provider => `Kami membuka ${provider} di browser Anda.`,
    authorizeThere: 'Otorisasi OpenAmer di sana.',
    copyAuthCode: 'Salin kode otorisasi dan tempelkan di bawah.',
    pasteAuthCode: 'Tempelkan kode otorisasi',
    reopenAuthPage: 'Buka lagi halaman otorisasi',
    autoBrowser: provider =>
      `Kami membuka ${provider} di browser Anda. Otorisasi OpenAmer di sana dan Anda akan terhubung otomatis — tidak perlu menyalin atau menempel.`,
    reopenSignInPage: 'Buka lagi halaman masuk',
    waitingAuthorize: 'Menunggu otorisasi Anda...',
    externalPending: provider =>
      `${provider} masuk melalui CLI-nya sendiri. Jalankan perintah ini di terminal, lalu kembali dan pilih "Saya sudah masuk":`,
    signedIn: 'Saya sudah masuk',
    deviceCodeOpened: provider => `Kami membuka ${provider} di browser Anda. Masukkan kode ini di sana:`,
    reopenVerification: 'Buka lagi halaman verifikasi',
    copy: 'Salin',
    defaultModel: 'Model bawaan',
    freeTier: 'Paket gratis',
    pro: 'Profesional',
    free: 'Gratis',
    price: (input, output) => `${input} masuk / ${output} keluar per Mtok`,
    change: 'Ubah',
    startChatting: 'Mulai',
    docs: provider => `Dokumentasi ${provider}`
  },
  modelPicker: {
    title: 'Ganti model',
    current: 'saat ini:',
    unknown: '(tidak diketahui)',
    search: 'Filter penyedia dan model...',
    noModels: 'Tidak ada model yang ditemukan.',
    addProvider: 'Tambah penyedia',
    loadFailed: 'Tidak dapat memuat model',
    noAuthenticatedProviders: 'Tidak ada penyedia terautentikasi.',
    pro: 'Profesional',
    proNeedsSubscription: 'Model Pro memerlukan langganan OpenAmer berbayar.',
    free: 'Gratis',
    freeTier: 'Paket gratis',
    priceTitle: 'Harga input / output per juta token',
    wasPrice: 'dulu'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Cari model',
    noAuthenticatedProviders: 'Tidak ada penyedia terautentikasi.',
    addProvider: 'Tambah penyedia…'
  },
  shell: {
    windowControls: 'Kontrol jendela',
    paneControls: 'Kontrol panel',
    appControls: 'Kontrol aplikasi',
    modelMenu: {
      search: 'Cari model',
      noModels: 'Model tidak ditemukan',
      editModels: 'Ubah Model…',
      refreshModels: 'Segarkan Model',
      fast: 'Cepat'
    },
    modelOptions: {
      noOptions: 'Tidak ada opsi untuk model ini',
      options: 'Opsi',
      thinking: 'Berpikir',
      fast: 'Cepat',
      effort: 'Upaya',
      minimal: 'Minimum',
      low: 'Rendah',
      medium: 'Sedang',
      high: 'Tinggi',
      xhigh: 'Ekstra Tinggi',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Pembaruan opsi model gagal',
      fastFailed: 'Pembaruan mode cepat gagal'
    },
    gatewayMenu: {
      gateway: 'Gerbang',
      connected: 'Terhubung',
      connecting: 'Menghubungkan',
      offline: 'Luring',
      inferenceReady: 'Inferensi siap',
      inferenceNotReady: 'Inferensi belum siap',
      checkingInference: 'Memeriksa inferensi',
      disconnected: 'Terputus',
      openSystem: 'Buka panel sistem',
      connection: label => `Koneksi: ${label}`,
      recentActivity: 'Aktivitas terbaru',
      viewAllLogs: 'Lihat semua log →',
      messagingPlatforms: 'Platform perpesanan'
    },
    approvalMode: {
      title: 'Mode persetujuan',
      ariaLabel: mode => `Mode persetujuan: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Tanyakan sebelum tindakan yang memerlukan persetujuan',
      smart: 'Pintar',
      smartDescription: 'Nilai tindakan secara otomatis dan tanyakan saat diperlukan',
      off: 'Mati',
      offDescription: 'Jalankan tanpa permintaan persetujuan'
    },
    statusbar: {
      unknown: 'Tidak diketahui',
      restart: 'mulai ulang',
      update: 'perbarui',
      updateInProgress: 'Pembaruan sedang berlangsung',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'komit' : 'komit'} tertinggal dari ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `klien v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Jarak jauh: ${host}`,
      connectionCloud: host => `Awan: ${host}`,
      connectionCloudTooltip: host => `Terhubung ke OpenAmer Cloud di ${host} · klik untuk mengelola`,
      connectionSshTooltip: host => `Terhubung melalui SSH ke ${host} · klik untuk mengelola`,
      connectionRemoteTooltip: host => `Terhubung ke backend jarak jauh ${host} · klik untuk mengelola`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `cabang ${branch}`,
      closeCommandCenter: 'Tutup Pusat Komando',
      openCommandCenter: 'Buka Pusat Komando',
      showTerminal: 'Tampilkan terminal',
      hideTerminal: 'Sembunyikan terminal',
      gateway: 'Gerbang',
      gatewayReady: 'siap',
      gatewayNeedsSetup: 'perlu disiapkan',
      gatewayChecking: 'memeriksa',
      gatewayConnecting: 'menghubungkan',
      gatewayOffline: 'luring',
      gatewayRestarting: 'memulai ulang…',
      gatewayTitle: 'Status gerbang inferensi OpenAmer',
      agents: 'Agen',
      closeAgents: 'Tutup agen',
      openAgents: 'Buka agen',
      subagents: count => `${count} ${count === 1 ? 'subagen' : 'subagen'}`,
      failed: count => `${count} gagal`,
      running: count => `${count} berjalan`,
      cron: 'Cron',
      openCron: 'Buka tugas cron',
      webhooks: 'Webhook',
      openWebhooks: 'Buka webhook',
      starmap: 'Grafik Memori',
      openStarmap: 'Buka grafik memori',
      turnRunning: 'Berjalan',
      currentTurnElapsed: 'Durasi giliran saat ini',
      contextUsage: 'Penggunaan konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Percakapan',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Aturan',
          skills: 'Keterampilan',
          subagent_definitions: 'Definisi subagen',
          system_prompt: 'Prompt sistem',
          tool_definitions: 'Definisi alat'
        },
        empty: 'Belum ada data konteks',
        loading: 'Memuat rincian…',
        percentFull: percent => `${percent}% Penuh`,
        title: 'Penggunaan Konteks',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Buka rincian penggunaan konteks',
      session: 'Sesi',
      runtimeSessionElapsed: 'Durasi sesi runtime',
      yoloOn:
        'YOLO aktif — otomatis menyetujui perintah berbahaya. Klik untuk mematikan. Shift+klik mengalihkannya secara global.',
      yoloOff:
        'YOLO nonaktif — klik untuk otomatis menyetujui perintah berbahaya. Shift+klik mengalihkannya secara global.',
      modelNone: 'tidak ada',
      noModel: 'tanpa model',
      switchModel: 'Ganti model',
      openModelPicker: 'Buka pemilih model',
      modelPinned: 'disematkan oleh Anda; chat baru memakai ini alih-alih default Pengaturan',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sidebar kanan',
    panelsAria: 'Panel sidebar kanan',
    files: 'Sistem file',
    terminal: 'Terminal',
    noFolderSelected: 'Belum ada folder dipilih',
    changeCwdTitle: 'Ubah direktori kerja',
    remotePickerTitle: 'Pilih folder jarak jauh',
    remotePickerDescription: 'Jelajahi folder di backend yang terhubung.',
    remotePickerSelect: 'Pilih folder',
    folderTip: cwd => `${cwd} — klik untuk mengganti folder`,
    openFolder: 'Buka folder',
    refreshTree: 'Segarkan pohon',
    collapseAll: 'Ciutkan semua folder',
    previewUnavailable: 'Pratinjau tidak tersedia',
    couldNotPreview: path => `Tidak dapat mempratinjau ${path}`,
    noProjectTitle: 'Tidak ada proyek',
    noProjectBody: 'Buka proyek untuk menjelajahi file dan meninjau perubahan.',
    noProjectOpen: 'Tidak ada proyek terbuka',
    noDiffs: 'Tidak ada perbedaan',
    unreadableTitle: 'Tidak dapat dibaca',
    unreadableBody: error => `Tidak dapat membaca folder ini (${error}).`,
    emptyTitle: 'Kosong',
    emptyBody: 'Folder ini kosong.',
    treeErrorTitle: 'Kesalahan pohon',
    treeErrorBody: 'Pohon file mengalami kesalahan saat menampilkan folder ini.',
    tryAgain: 'Coba lagi',
    loadingTree: 'Memuat pohon file',
    loadingFiles: 'Memuat file',
    terminalHide: 'Sembunyikan terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal baru',
    terminalCloseOthers: 'Tutup lainnya',
    terminalCloseAll: 'Tutup semua',
    addToChat: 'Tambah ke chat'
  },
  preview: {
    tab: 'Pratinjau',
    closeTab: label => `Tutup ${label}`,
    closeOthers: 'Tutup lainnya',
    closeToRight: 'Tutup ke kanan',
    closeAll: 'Tutup semua',
    closePane: 'Tutup panel pratinjau',
    loading: 'Memuat pratinjau',
    unavailable: 'Pratinjau tidak tersedia',
    opening: 'Membuka...',
    hide: 'Sembunyikan',
    openPreview: 'Buka pratinjau',
    openInBrowser: 'Buka di browser',
    linkHint: '⌘/Ctrl-klik untuk panel pratinjau',
    sourceLineTitle: 'Klik untuk memilih · shift-klik untuk memperluas · seret ke komposer',
    source: 'SUMBER',
    renderedPreview: 'PRATINJAU',
    diff: 'PERBEDAAN',
    unknownSize: 'ukuran tidak diketahui',
    binaryTitle: 'Ini tampaknya file biner',
    binaryBody: label => `Pratinjau ${label} mungkin menampilkan teks yang tidak terbaca.`,
    largeTitle: 'File ini besar',
    largeBody: (label, size) => `${label} berukuran ${size}. OpenAmer hanya akan menampilkan 512 KB pertama.`,
    previewAnyway: 'Tetap pratinjau',
    truncated: 'Menampilkan 512 KB pertama.',
    noInlineTitle: 'Tidak ada pratinjau inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} masih dapat dilampirkan sebagai konteks.`,
    edit: 'Ubah',
    editing: 'Mengedit',
    unsavedChanges: 'Perubahan belum disimpan',
    saveFailed: message => `Tidak dapat menyimpan: ${message}`,
    diskChangedTitle: 'Berkas berubah di disk',
    diskChangedBody:
      'Berkas ini berubah sejak Anda membukanya. Timpa dengan versi Anda, atau abaikan pengeditan dan muat ulang?',
    overwrite: 'Timpa',
    discardReload: 'Abaikan & muat ulang',
    console: {
      deselect: 'Batal pilih entri',
      select: 'Pilih entri',
      copyFailed: 'Tidak dapat menyalin output konsol',
      copyEntry: 'Salin entri ini',
      sendEntry: 'Kirim entri ini ke chat',
      messages: count => `${count} pesan konsol`,
      resize: 'Ubah ukuran konsol pratinjau',
      title: 'Konsol Pratinjau',
      selected: count => `${count} terpilih`,
      sendToChat: 'Kirim ke chat',
      copySelected: 'Salin pilihan ke papan klip',
      copyAll: 'Salin semua ke papan klip',
      copy: 'Salin',
      clear: 'Hapus',
      empty: 'Belum ada pesan konsol.',
      promptHeader: 'Konsol pratinjau:',
      sentTitle: 'Dikirim ke chat',
      sentMessage: count => `${count} entri log${count === 1 ? 'y' : 'ies'} ditambahkan ke composer`
    },
    web: {
      appFailedToBoot: 'Aplikasi pratinjau gagal dimulai',
      serverNotFound: 'Server tidak ditemukan',
      failedToLoad: 'Pratinjau gagal dimuat',
      tryAgain: 'Coba lagi',
      restarting: 'OpenAmer sedang memulai ulang...',
      askRestart: 'Minta OpenAmer memulai ulang server',
      lookingRestart: taskId => `OpenAmer sedang mencari server pratinjau untuk dimulai ulang (${taskId})`,
      restartingTitle: 'Memulai ulang server pratinjau',
      restartingMessage: 'OpenAmer sedang bekerja di latar belakang. Pantau konsol pratinjau untuk melihat progres.',
      startRestartFailed: message => `Tidak dapat memulai ulang server: ${message}`,
      restartFailed: 'Server gagal dimulai ulang',
      hideConsole: 'Sembunyikan konsol pratinjau',
      showConsole: 'Tampilkan konsol pratinjau',
      hideDevTools: 'Sembunyikan DevTools pratinjau',
      openDevTools: 'Buka DevTools pratinjau',
      finishedRestarting: message => `OpenAmer selesai memulai ulang server pratinjau${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Gagal memulai ulang server: ${message}`,
      unknownError: 'kesalahan tidak diketahui',
      restartedTitle: 'Server pratinjau dimulai ulang',
      reloadingNow: 'Memuat ulang pratinjau sekarang.',
      restartFailedTitle: 'Gagal memulai ulang pratinjau',
      restartFailedMessage: 'OpenAmer tidak dapat memulai ulang server.',
      stillWorking:
        'OpenAmer masih bekerja, tetapi hasil mulai ulang belum tiba. Perintah server mungkin berjalan di latar depan.',
      workspaceReloading: 'Ruang kerja berubah, memuat ulang pratinjau',
      fileChanged: url => `File berubah, memuat ulang pratinjau: ${url}`,
      filesChanged: (count, url) => `${count} perubahan file, memuat ulang pratinjau: ${url}`,
      watchFailed: message => `Tidak dapat memantau file pratinjau: ${message}`,
      moduleMimeDescription:
        'Skrip modul dilayani dengan tipe MIME yang salah. Biasanya ini berarti server file statis melayani aplikasi Vite/React, bukan server dev proyek.',
      loadFailedConsole: (code, message) => `Gagal memuat${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Halaman pratinjau tidak dapat dijangkau.',
      openTarget: url => `Buka ${url}`,
      fallbackTitle: 'Pratinjau'
    }
  },
  zones: {
    showHeader: 'Tampilkan tajuk',
    hideHeader: 'Sembunyikan tajuk',
    minimize: 'Minimalkan',
    restore: 'Pulihkan',
    closeRunningTitle: 'Tutup tab yang berjalan?',
    closeRunningBody:
      'Chat ini masih berjalan (atau menunggu masukan Anda). Menutup tab akan menyembunyikannya — sesi tetap menyimpan kemajuannya dan dapat dibuka kembali dari bilah sisi.',
    closeRunningConfirm: 'Tutup tab',
    closeOthers: 'Tutup lainnya',
    closeToRight: 'Tutup ke kanan',
    closeAll: 'Tutup semua',
    newSessionTab: 'Tab sesi baru',
    split: dir => `Bagi ${dir}`,
    move: dir => `Pindahkan ${dir}`,
    dirUp: 'naik',
    dirDown: 'turun',
    dirLeft: 'kiri',
    dirRight: 'kanan',
    pluginDisabled: pluginId => `Plugin "${pluginId}" dinonaktifkan`,
    pluginDisabledBody: 'Aktifkan kembali di Pengaturan → Plugin untuk memunculkan panel lagi.',
    missingPane: paneId => `panel tidak ada: ${paneId}`,
    editTitle: 'Tata Letak',
    editHint: 'Pilih tata letak, atau seret panel antar zona. Klik kanan zona untuk membelah.',
    reset: 'Atur ulang',
    templates: 'Templat',
    custom: 'Kustom',
    newGridLayout: 'Tata letak kisi baru',
    saveCurrentAs: 'Simpan susunan saat ini sebagai templat',
    nameLayoutPlaceholder: 'Beri nama tata letak ini…',
    deletePreset: name => `Hapus ${name}`,
    zoneEditorTitle: 'Editor zona',
    editorHintPre: 'klik untuk membelah · ',
    editorHintPost: ' membalik garis · seret antar zona untuk menggabungkan · seret tepi bersama untuk mengubah ukuran',
    templateColumns: 'Kolom',
    templateRows: 'Baris',
    templateGrid: 'Kisi',
    templatePriority: 'Prioritas',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Gabungkan ${count} zona`,
    customZoneName: count => `Zona kustom ${count}`,
    layoutNamePlaceholder: fallback => `Nama tata letak (${fallback})`,
    saveApply: 'Simpan & terapkan',
    notExpressible: 'Susunan ini saling mengunci (pinwheel) — belum dapat dinyatakan sebagai split bersarang',
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Memuat sesi',
      showEarlier: 'Tampilkan pesan sebelumnya',
      loadingResponse: 'OpenAmer sedang memuat respons',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Berpikir',
      today: time => `Hari ini, ${time}`,
      yesterday: time => `Kemarin, ${time}`,
      copy: 'Salin',
      refresh: 'Muat ulang',
      moreActions: 'Tindakan lainnya',
      branchNewChat: 'Cabang di chat baru',
      dismissError: 'Tutup galat',
      readAloudFailed: 'Gagal membaca nyaring',
      preparingAudio: 'Menyiapkan audio...',
      stopReading: 'Hentikan pembacaan',
      readAloud: 'Baca nyaring',
      editMessage: 'Edit pesan',
      expandMessage: 'Perluas pesan',
      scrollToBottom: 'Gulir ke bawah',
      stop: 'Hentikan',
      restorePrevious: 'Pulihkan checkpoint sebelumnya',
      restoreCheckpoint: 'Pulihkan checkpoint',
      restoreFromHere: 'Pulihkan titik pemeriksaan — jalankan ulang dari prompt ini',
      restoreTitle: 'Pulihkan ke titik pemeriksaan ini?',
      restoreBody: 'Semua setelah prompt ini dihapus dari percakapan, dan prompt dijalankan ulang dari sini.',
      restoreConfirm: 'Pulihkan & jalankan ulang',
      restoreNext: 'Pulihkan titik pemeriksaan berikutnya',
      goForward: 'Lanjut',
      sendEdited: 'Kirim pesan yang telah diedit',
      attachingFile: 'Menyertakan…'
    },
    approval: {
      gatewayDisconnected: 'Gateway OpenAmer tidak terhubung',
      sendFailed: 'Tidak dapat mengirim respons persetujuan',
      run: 'Jalankan',
      command: 'Perintah',
      moreOptions: 'Opsi persetujuan lainnya',
      allowSession: 'Izinkan sesi ini',
      alwaysAllowMenu: 'Selalu izinkan…',
      jumpToApproval: 'Persetujuan diperlukan',
      reject: 'Tolak',
      alwaysTitle: 'Selalu izinkan perintah ini?',
      alwaysDescription: pattern =>
        `Ini menambahkan pola “${pattern}” ke daftar izin permanen Anda (~/.openamer/config.yaml). OpenAmer tidak akan bertanya lagi untuk perintah seperti ini — di sesi ini atau sesi mendatang.`,
      alwaysAllow: 'Selalu izinkan'
    },
    clarify: {
      notReady: 'Permintaan klarifikasi belum siap',
      gatewayDisconnected: 'Gateway OpenAmer tidak terhubung',
      sendFailed: 'Tidak dapat mengirim respons klarifikasi',
      loadingQuestion: 'Memuat pertanyaan…',
      other: 'Lainnya (ketik jawaban Anda)',
      placeholder: 'Ketik jawaban Anda…',
      skip: 'Lewati',
      skipped: 'Dilewati',
      continueLabel: 'Lanjutkan',
      lateAnswer: (question, choice) => `Re: "${question}" — jawaban saya: ${choice}`,
      lateAnswerTip: 'Buat draf jawaban ini sebagai pesan lanjutan',
      lateAnswerHint: 'Prompt ini tidak lagi menunggu. Pilih opsi untuk membuat draf sebagai pesan lanjutan.'
    },
    tool: {
      code: 'Kode',
      copyCode: 'Salin kode',
      renderingImage: 'Merender gambar',
      copyOutput: 'Salin keluaran',
      copyCommand: 'Salin perintah',
      copyContent: 'Salin konten',
      copyUrl: 'Salin URL',
      copyResults: 'Salin hasil',
      copyQuery: 'Salin kueri',
      copyFile: 'Salin file',
      copyPath: 'Salin jalur',
      outputAlt: 'Keluaran alat',
      rawResponse: 'Respons mentah',
      copyActivity: 'Salin aktivitas',
      recoveredOne: 'Dipulihkan setelah 1 langkah gagal',
      recoveredMany: count => `Dipulihkan setelah ${count} langkah gagal`,
      failedOne: '1 langkah gagal',
      failedMany: count => `${count} langkah gagal`,
      statusRunning: 'Berjalan',
      statusError: 'Kesalahan',
      statusRecovered: 'Dipulihkan',
      statusDone: 'Selesai',
      actions: {
        read: 'Dibaca',
        reading: 'Membaca',
        opened: 'Dibuka',
        opening: 'Membuka',
        failedToOpen: 'Gagal membuka',
        searched: 'Dicari',
        searching: 'Mencari',
        ran: 'Dijalankan',
        running: 'Berjalan',
        ranCode: 'Kode dijalankan',
        runningCode: 'Menjalankan skrip'
      },
      prefixes: {
        browser: 'Peramban',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Berjalan ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Berjalan ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Mengklik elemen halaman',
          pending: 'Mengklik elemen halaman',
          pendingAction: 'Mengklik'
        },
        browser_fill: {
          done: 'Mengisi kolom formulir',
          pending: 'Mengisi kolom formulir',
          pendingAction: 'Mengisi'
        },
        browser_navigate: {
          done: 'Membuka halaman',
          pending: 'Membuka halaman',
          pendingAction: 'Membuka'
        },
        browser_snapshot: {
          done: 'Mengambil cuplikan halaman',
          pending: 'Mengambil cuplikan halaman',
          pendingAction: 'Mengambil'
        },
        browser_take_screenshot: {
          done: 'Tangkapan layar diambil',
          pending: 'Mengambil tangkapan layar',
          pendingAction: 'Mengambil'
        },
        browser_type: {
          done: 'Mengetik pada halaman',
          pending: 'Mengetik di halaman',
          pendingAction: 'Mengetik'
        },
        clarify: {
          done: 'Mengajukan pertanyaan',
          pending: 'Sedang bertanya',
          pendingAction: 'Bertanya'
        },
        cronjob: {
          done: 'Tugas cron',
          pending: 'Menjadwalkan tugas cron',
          pendingAction: 'Menjadwalkan'
        },
        edit_file: {
          done: 'Mengedit file',
          pending: 'Menyunting file',
          pendingAction: 'Mengedit'
        },
        execute_code: {
          done: 'Menjalankan kode',
          pending: 'Menulis skrip',
          pendingAction: 'Menulis skrip'
        },
        image_generate: {
          done: 'Gambar dihasilkan',
          pending: 'Membuat gambar',
          pendingAction: 'Menghasilkan'
        },
        list_files: {
          done: 'File terdaftar',
          pending: 'Mendaftar file',
          pendingAction: 'Mendaftar'
        },
        patch: {
          done: 'File ditambal',
          pending: 'Menambal file',
          pendingAction: 'Menambal'
        },
        read_file: {
          done: 'File dibaca',
          pending: 'Membaca file',
          pendingAction: 'Membaca'
        },
        search_files: {
          done: 'File dicari',
          pending: 'Mencari file',
          pendingAction: 'Mencari'
        },
        session_search_recall: {
          done: 'Riwayat sesi dicari',
          pending: 'Mencari riwayat sesi',
          pendingAction: 'Mencari'
        },
        terminal: {
          done: 'Perintah dijalankan',
          pending: 'Menjalankan perintah',
          pendingAction: 'Menjalankan'
        },
        todo: {
          done: 'Tugas diperbarui',
          pending: 'Memperbarui todo',
          pendingAction: 'Memperbarui'
        },
        vision_analyze: {
          done: 'Gambar dianalisis',
          pending: 'Menganalisis gambar',
          pendingAction: 'Menganalisis'
        },
        web_extract: {
          done: 'Halaman web dibaca',
          pending: 'Membaca halaman web',
          pendingAction: 'Membaca'
        },
        web_search: {
          done: 'Web ditelusuri',
          pending: 'Menelusuri web',
          pendingAction: 'Menelusuri'
        },
        write_file: {
          done: 'File diedit',
          pending: 'Mengedit file',
          pendingAction: 'Mengedit'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway OpenAmer tidak terhubung',
    sudoSendFailed: 'Tidak dapat mengirim kata sandi sudo',
    secretSendFailed: 'Tidak dapat mengirim rahasia',
    sudoTitle: 'Kata sandi administrator',
    sudoDesc:
      'OpenAmer memerlukan kata sandi sudo Anda untuk menjalankan perintah istimewa. Kata sandi ini hanya dikirim ke agen lokal Anda.',
    sudoPlaceholder: 'kata sandi sudo',
    secretTitle: 'Rahasia diperlukan',
    secretDesc: 'OpenAmer memerlukan kredensial untuk melanjutkan.',
    secretPlaceholder: 'nilai rahasia'
  },
  desktop: {
    audioReadFailed: 'Tidak dapat membaca audio yang direkam',
    sessionUnavailable: 'Sesi tidak tersedia',
    createSessionFailed: 'Tidak dapat membuat sesi baru',
    promptFailed: 'Prompt gagal',
    providerCredentialRequired: 'Tambahkan kredensial penyedia sebelum mengirim pesan pertama Anda.',
    emptySlashCommand: 'perintah slash kosong',
    desktopCommands: 'Perintah desktop',
    skillCommandsAvailable: count => `${count} perintah skill tersedia.`,
    warningLine: message => `peringatan: ${message}`,
    yoloArmed: 'YOLO diaktifkan untuk chat ini',
    yoloOff: 'YOLO nonaktif',
    yoloSystem: active => `YOLO ${active ? 'aktif' : 'nonaktif'} untuk sesi ini`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Tidak dapat mengubah YOLO',
    profileStatus: current =>
      `Profil: ${current}. Gunakan /profile <name> atau pemilih "Sesi baru" untuk memulai chat di profil lain.`,
    unknownProfile: 'Profil tidak dikenal',
    noProfileNamed: (target, available) => `Tidak ada profil bernama "${target}". Tersedia: ${available}`,
    newChatsProfile: name => `Chat baru akan menggunakan profil ${name}.`,
    setProfileFailed: 'Gagal mengatur profil',
    sttDisabled: 'Ubah suara ke teks dinonaktifkan di pengaturan.',
    stopFailed: 'Gagal menghentikan',
    regenerateFailed: 'Gagal membuat ulang',
    editFailed: 'Gagal mengedit',
    resumeFailed: 'Gagal melanjutkan',
    resumeStrandedTitle: 'Tidak dapat memuat sesi ini',
    resumeStrandedBody:
      'Koneksi ke sesi ini gagal dan percobaan ulang otomatis berhenti. Pastikan gateway berjalan, lalu coba lagi.',
    resumeRetry: 'Coba lagi',
    nothingToBranch: 'Tidak ada yang bisa dicabangkan',
    branchNeedsChat: 'Mulai atau lanjutkan chat sebelum mencabangkan.',
    sessionBusy: 'Sesi sibuk',
    branchStopCurrent: 'Hentikan giliran saat ini sebelum mencabangkan chat ini.',
    branchNoText: 'Pesan ini tidak memiliki teks untuk dicabangkan.',
    branchTitle: n => `Draf: Cabang #${n}`,
    branchFailed: 'Gagal mencabangkan',
    deleteFailed: 'Gagal menghapus',
    archived: 'Diarsipkan',
    archiveFailed: 'Gagal mengarsipkan',
    cwdChangeFailed: 'Gagal mengubah direktori kerja',
    cwdStagedTitle: 'Direktori kerja disiapkan',
    cwdStagedMessage: 'Mulai ulang backend desktop untuk menerapkan perubahan cwd pada sesi aktif ini.',
    modelSwitchFailed: 'Gagal mengganti model',
    sessionExported: 'Sesi diekspor',
    sessionExportFailed: 'Tidak dapat mengekspor sesi',
    imageSaved: 'Gambar disimpan',
    downloadStarted: 'Unduhan dimulai',
    restartToUseSaveImage: 'Mulai ulang OpenAmer Desktop untuk menggunakan Simpan Gambar.',
    restartToSaveImages: 'Mulai ulang OpenAmer Desktop untuk menyimpan gambar',
    imageDownloadFailed: 'Gagal mengunduh gambar',
    openImage: 'Buka gambar',
    downloadImage: 'Unduh gambar',
    savingImage: 'Menyimpan gambar',
    imagePreviewFailed: 'Gagal mempratinjau gambar',
    imageAttach: 'Lampirkan gambar',
    imageWriteFailed: 'Gagal menulis gambar ke disk.',
    imageAttachFailed: 'Gagal melampirkan gambar',
    attachImages: 'Lampirkan gambar',
    clipboard: 'Papan klip',
    noClipboardImage: 'Tidak ada gambar di papan klip',
    clipboardPasteFailed: 'Gagal menempel dari papan klip',
    dropFiles: 'Jatuhkan file',
    handoff: {
      pickPlatform: 'Pilih tujuan',
      success: platform => `Diserahkan ke ${platform}. Lanjutkan di sini kapan saja.`,
      systemNote: platform => `↻ Diserahkan ke ${platform} — lanjutkan di sini kapan saja.`,
      failed: error => `Pengalihan gagal: ${error}`,
      timedOut: 'Waktu tunggu gateway habis. Apakah `openamer gateway` berjalan?'
    }
  },
  errors: {
    genericFailure: 'Terjadi kesalahan',
    boundaryTitle: 'Ada yang rusak di antarmuka',
    boundaryDesc: 'Tampilan mengalami kesalahan tak terduga. Chat dan pengaturan Anda aman.',
    reloadWindow: 'Muat ulang jendela',
    openLogs: 'Buka log'
  },
  ui: {
    search: {
      clear: 'Hapus pencarian'
    },
    pagination: {
      label: 'paginasi',
      previous: 'Sebelumnya',
      previousAria: 'Ke halaman sebelumnya',
      next: 'Berikutnya',
      nextAria: 'Ke halaman berikutnya'
    },
    sidebar: {
      title: 'Bilah samping',
      description: 'Menampilkan sidebar seluler.',
      toggle: 'Alihkan Sidebar'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent sudah siap.',
          'Apa yang kita bangun hari ini?',
          'Mulai dari mana saja.',
          'Ruang kerja Anda, satu prompt saja.',
          'Siap ketika Anda siap.'
        ],
        bodies: [
          'Ajukan pertanyaan, tempelkan kesalahan, atau tunjukkan repositori. Saya dapat membaca kode, menjalankan alat, dan membantu Anda mengirim.',
          'Jelaskan tugas dengan kata-kata Anda sendiri. Saya akan memilih alat yang tepat, menjelaskan rencana saya, dan memeriksa sebelum langkah berisiko.',
          'Masukkan jalur file, jejak kesalahan, atau ide kasar. Saya akan menyelidiki, menyarankan langkah berikutnya, dan menjaga semuanya dapat dibalik.',
          'Cari repositori, edit file, jalankan tes, buka PR. Beri tahu saya tujuan dan saya akan menangani bagian mekanis.',
          'Ketik tugas, pertanyaan, atau potongan. Saya mengingat sesi, menyebutkan sumber, dan berhenti bertanya ketika tidak yakin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ apa yang kita hack?',
          '*meregang* siap kode, nya',
          'mrrp! sesi baru dibuka',
          'ekor naik, cakar disimpan',
          'nyaaa~ pelaporan openamer'
        ],
        bodies: [
          'tempel file, cakup bug, atau kirim repositori. saya akan melompat pada tes gagal dan meninggalkan diff bersih, nyan~',
          'deskripsikan tugas. saya akan patch, tes, dan melengking di PR Anda. hati-hati - saya memotong impor tidak terpakai!',
          'berikan tujuan dan saya akan mengejarnya melalui basis kode. membaca, mengedit, menjalankan - semua dengan ekor yang bergerak.',
          'tempelkan kesalahan atau rencana. saya debug seperti berburu: diam, teliti, dengan sesekali zoomie.',
          'katakan kata dan saya akan membaca file Anda, menjalankan tes, dan melipat di cabang Anda dengan commit bersih.'
        ]
      },
      concise: {
        headlines: ['Siap.', 'Menunggu input', 'Lanjut.', 'Menunggu', 'Giliran Anda'],
        bodies: [
          'Jelaskan tugas. Saya akan melakukannya.',
          'Tempel kode, kesalahan, atau tujuan. Jawaban singkat, edit cepat.',
          'Tanya. Saya akan membaca file, menjalankan tes, mengirim patch. Tanpa isi.',
          'Satu baris cukup. Saya akan memperluas hanya bila perlu.',
          'Perintah, pertanyaan, atau jalur file. Saya tangani sisanya.'
        ]
      },
      creative: {
        headlines: [
          'Repositori kosong, kursor menunggu',
          'Kanvas segar, kompilator hangat',
          'Mari buat sesuatu',
          'File baru, kemungkinan baru',
          'Muse telah dipatch'
        ],
        bodies: [
          'Apa yang akan kita bangun? Tempel ide, fungsi setengah rusak, atau mimpi. Saya akan menggambar menjadi bentuk.',
          'Berikan saya percikan - fitur, refactor, prototipe liar - dan saya akan mengubahnya menjadi kode yang dapat Anda jalankan.',
          'Deskripsikan hal yang belum ada. Saya akan menarik tes, file, dan API ke draf kerja.',
          'Bawa niat, bukan spesifikasi. Kita dapat prototipe cepat, perbaiki nanti, dan tulis ulang dunia di margin.',
          'Beritahu saya apa yang Anda kejar. Saya akan remix contoh, menyesuaikan potongan, dan meninggalkan commit bersih.'
        ]
      },
      helpful: {
        headlines: [
          'Siap ketika Anda siap',
          'Bagaimana saya bisa membantu hari ini?',
          'Mari mulai',
          'Beritahu saya apa yang Anda butuhkan',
          'Hai, OpenAmer di sini'
        ],
        bodies: [
          'Tanya saya untuk membuka repo, menjalankan tes, memperbaiki bug, atau menyusun PR. Saya akan memandu langkah-langkahnya bersama Anda.',
          'Tunjuk saya ke file, tempelkan kesalahan, atau jelaskan apa yang Anda bangun. Saya akan melanjutkannya.',
          'Coba: tinjau perbedaan saya, jalankan rangkaian tes, atau jelaskan fungsi ini. Tanyakan apa saja tentang kode Anda.',
          'Saya dapat mengedit file, menjalankan perintah, mencari di web, dan memandu Anda melalui bug rumit. Cukup jelaskan tugasnya.',
          'Bagikan jalur repo atau pertanyaan untuk memulai. Saya menjaga balasan jelas dan menghubungkan kembali ke file yang saya sentuh.'
        ]
      },
      hype: {
        headlines: [
          'AYO! SIAP UNTUK DIKIRIM!',
          'OPENAMER ONLINE. AYO GAS.',
          'Sesi baru, W tak terbatas',
          'TETAP DISET',
          'Siap. Sangat siap. Terlalu siap.'
        ],
        bodies: [
          'Tempelkan bug itu, repo itu, ide fitur liar itu - SAYA TERFOKUS. Perbedaan bersih. Tes hijau. SEKARANG JUGA.',
          'Serahkan tugas Anda dan saksikan saya bekerja. File dibaca, tes dijalankan, PR dibuka - kita TIDAK kalah hari ini, teman.',
          'Bawa bug paling rumit yang Anda punya. Saya akan membaca, memperbaiki, menguji, meng-commit seolah hidup saya tergantung padanya. AYO.',
          'Jelaskan tugasnya. Saya akan menelusuri file, menghancurkan tes yang gagal, dan meninggalkan commit yang KERAS. Lanjutkan.',
          'Typo kecil atau refactor besar - tidak penting. Saya mengirimkan kode bersih hari ini. Sebutkan tugasnya dan mari Bekerja.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! siap membantu! (^_^)',
          'openamer-chan di sini! <3',
          'mari kode bersama!! :3',
          'menunggu keinginan Anda~',
          'siap dan bahagia! (>.<)'
        ],
        bodies: [
          'tempelkan bug atau jalur file dan saya akan memperbaikinya dengan sangat lembut. tes, perbedaan, PR - semuanya dengan perhatian ekstra! *sparkle*',
          'beritahu saya apa yang Anda buat! Saya suka refactor, bantuan kecil, dan repo besar menakutkan sekaligus (>w<)',
          'tangkap kesalahan, tujuan, atau folder lengkap. Saya akan merapikannya dengan banyak cinta dan pesan commit bersih!',
          'satu tugas sekaligus, selesai rapi! saya dapat menjalankan tes, memperbaiki file, dan membuat repo Anda terasa nyaman lagi <3',
          'sapa atau tempelkan jejak tumpukan! tidak ada tugas terlalu kecil, tidak ada repo terlalu berantakan. kita akan merapikannya bersama!'
        ]
      },
      noir: {
        headlines: [
          'Repo lain, malam hujan lain',
          'Kursor berkedip. Begitu juga kami.',
          'OpenAmer. Penyelidik kode.',
          'Malam tenang, prompt terbuka',
          'Tidak ada kasus terlalu kecil'
        ],
        bodies: [
          'Beritahu saya apa yang rusak. Saya akan membaca file, mengelap jejak, dan meninggalkan perbedaan di meja pada pagi hari.',
          'Anda memiliki bug. Saya memiliki kesabaran dan terminal. Sebutkan kasusnya dan saya akan mengerjakannya sampai berbicara.',
          'Tempelkan jejak tumpukan, file tersangka, alibi. Saya membaca di antara baris dan kembali dengan kebenaran.',
          'Setiap bug meninggalkan jejak. Berikan saya repo dan petunjuk - saya akan mengikutinya, memperbaikinya, dan menutup file.',
          'Sebuah typo, segfault, seluruh arsitektur busuk - berikan saya kunci. Saya akan membawa kembali tes bersih.'
        ]
      },
      philosopher: {
        headlines: [
          'Menulis kode adalah bertanya. Tanyakan.',
          'Kursor berkedip, pikiran terbuka',
          'Mulai dengan satu pertanyaan',
          'Pertimbangkan kode, lalu bicara',
          'Repo yang tidak diperiksa tidak layak dijalankan'
        ],
        bodies: [
          'Masalah apa yang menantimu? Jelaskan, dan kita akan memeriksa bentuk, penyebab, dan solusinya.',
          'Setiap bug adalah pertanyaan dalam topeng. Bagikan milikmu; saya akan membaca, berpikir, dan mengembalikan jawaban - dan patch.',
          'Apa yang ingin Anda bangun, atau pahami? Saya akan berpikir dari prinsip pertama, mengedit, dan memverifikasi dengan tes.',
          'Jelaskan akhir yang Anda cari. Saya mengejarnya melalui file, tes, dan dokumen, dan melaporkan apa yang saya temukan di jalan.',
          'Bagikan jalur, teka-teki, atau prinsip. Saya akan melacak logika, mengusulkan perubahan, dan membenarkan setiap edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Siap menavigasi repo',
          'OpenAmer di kapten, arrr',
          'Apa tugasnya, kapten?',
          'Jangkar terangkat, keyboard siap',
          'Yo ho! Menunggu perintah'
        ],
        bodies: [
          'Sebutkan target Anda - bug, fitur, tes terkutuk - dan saya akan mengejarnya, teman. Perbedaan untuk perampokan.',
          'Tunjuk saya ke grafik (kode) dan saya akan memperbaiki pelaut, menembakkan kanon (tes), mengangkat PR bersih.',
          'Tempelkan kesalahan atau rencana, bajak laut. Saya akan menavigasi jejak tumpukan dan membawa kembali harta: tes hijau.',
          'Beritahu saya di mana X menandai tempat. Saya membaca, mengedit, dan meng-commit dengan disiplin kru yang tepat, arrr.',
          'Berikan saya bug, jalur repo, atau ide liar. Saya akan merampok dokumen dan kembali dengan kode yang bekerja.'
        ]
      },
      shakespeare: {
        headlines: [
          'Berdoa, tugas apa yang Anda bawa?',
          'Dengar! OpenAmer telah siap',
          'Kabar apa dari repositorimu?',
          'Panggung siap, kursor berkedip',
          'Bicara, dan aku akan bertindak'
        ],
        bodies: [
          'Sampaikan bug, file, dan tes lelahmu; akan kuperbaiki dengan tangan cendekia dan diff yang jujur.',
          'Sebutkan kode yang mengganggumu. Akan kubaca, kurevisi, dan kusajikan patch yang adil dan bersih.',
          'Sajikan stack trace atau mimpimu. Akan kujelajahi file, jalankan tes, dan laporkan dengan kata paling lugas.',
          'Jelaskan tujuanmu, Tuan atau Nyonya. Cabangmu akan dirapikan, bug-mu diusir dari wilayah.',
          'Satu baris maksud sudah cukup. Kubaca, kuedit, kukomit - dan sejarahmu tetap mulus.'
        ]
      },
      surfer: {
        headlines: [
          'Yo bro, apa tugasnya?',
          'Ombak kelihatan bersih, siap ngoding',
          'Santai di prompt',
          'Siap bantu, bro',
          'Pasang naik, kursor berkedip'
        ],
        bodies: [
          'Lempar file, bug, atau stack trace berat - akan kuhadapi. Diff bersih, tes hijau, tanpa jatuh.',
          'Tempel path repo atau bug yang bikin frustrasi. Kita masuk, perbaiki, lalu keluar. Gampang.',
          'Kasih tahu suasananya: fitur, refactor, hotfix. Aku jalankan tes, kirim patch, dan tetap santai, bro.',
          'Bug besar? Typo kecil? Tulis ulang total? Tinggal tunjuk. Aku urus kodenya; kamu santai dengan commit keren.',
          'Sebut tugasnya dan kita mulai. Aku baca, edit, tes, dan tinggalkan commit lebih mulus dari patroli fajar.'
        ]
      },
      teacher: {
        headlines: [
          'Kelas dimulai',
          'Mau belajar apa hari ini?',
          'Siap memandu langkahnya',
          'Bawa pertanyaanmu',
          'Mulai dari dasar'
        ],
        bodies: [
          'Tanya soal file, konsep, atau error apa pun. Aku jelaskan alasannya, bukan cuma perbaikannya, dan beri contoh penerapannya.',
          'Tempel kode untuk ditinjau, bug untuk di-debug, atau konsep untuk dibedah. Aku pandu langkah demi langkah.',
          'Ceritakan masalahnya. Aku pecah jadi bagian-bagian, jelaskan tiap bagian, dan buat kamu mampu menyelesaikan berikutnya sendiri.',
          'Kita baca kodenya bersama, temukan akar masalahnya, dan bangun model mental yang bisa kamu pakai lagi nanti.',
          'Sebut topiknya atau tempel cuplikan. Dapatkan penjelasan, diagram dalam prosa, dan soal latihan.'
        ]
      },
      technical: {
        headlines: [
          'Shell terpasang. Menunggu input.',
          'Loop agen menganggur',
          'Siap ditugaskan',
          'Stdin terbuka',
          'Alat diinisialisasi'
        ],
        bodies: [
          'Berikan path repo, pengujian yang gagal, atau stack trace. Alat: fs, git, exec, search, patch, http.',
          'Kirim prompt untuk memicu pemanggilan alat. Mendukung editan multi-file, menjalankan pengujian, operasi git, dan pengambilan web.',
          'Masukkan tugas. Saya akan merencanakan, memanggil alat, dan memverifikasi output. Log ditampilkan langsung; diff dikembalikan sebelum diterapkan.',
          'Menerima bahasa alami atau perintah terstruktur. Alur umum: baca -> rencana -> patch -> uji -> laporan.',
          'filesystem, terminal, git, browser, search. Jelaskan perubahannya; saya mengembalikan diff dan output pengujian.'
        ]
      },
      uwu: {
        headlines: [
          'uwu siap membantu!',
          'openamer-san sedang mendengarkan',
          '*suara keyboard kecil*',
          'mari kita perbaiki segala sesuatu bersama!',
          'menunggu perintahmu!'
        ],
        bodies: [
          'tempel file bermasalah atau tujuan~ saya akan membaca, membuat patch, dan mengujinya, dengan jejak kaki kecil pada diff owo',
          'beri tahu saya tugasnya, sesulit apa pun~ saya janji membuat commit yang bersih dan refactor yang lembut, nyuu~',
          'lempar pesan error-mu di sini! saya akan menemukan penyebabnya, memperbaikinya, dan menyiapkan rangkaian pengujian yang berhasil di belakang saya owo',
          'berikan path repo atau bug dan saya akan menanganinya uwu. saya akan menggeram pada kode buruk, tetapi baik padamu~',
          'saya bisa menjalankan pengujian, mengedit file, dan membuka PR yang berhasil. cukup bilang saja, teman uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Apa yang akan kita kerjakan hari ini?',
        'Apa yang ada di pikiranmu?',
        'Apa yang perlu dilihat OpenAmer?',
        'Dari mana kita harus mulai?',
        'Apa yang perlu diperhatikan?'
      ],
      bodies: [
        'Kirim bug, branch, rencana, atau ide kasar. Saya akan memeriksa repo dan mengubahnya menjadi langkah konkret berikutnya.',
        'Bawa kode, pertanyaan, atau bagian yang membingungkan. Saya akan memahami situasinya sebelum membuat perubahan.',
        'Kirim tugas, path yang gagal, atau rencana yang belum matang. Saya bantu menjadikannya tindakan.',
        'Bawa masalah, tujuan, atau file. Saya akan memeriksa 먼저 dan menjaga langkah berikutnya tetap konkret.',
        'Kirim konteks yang kamu punya. Saya bantu menyusunnya menjadi rencana atau perbaikan.'
      ]
    },
    personaMode: {
      headlines: [
        'Mode ${label} aktif. Apa yang harus kita kerjakan?',
        'Apa yang perlu dilihat ${label} OpenAmer?',
        'Mode ${label} siap.',
        'Apa yang harus ditangani ${label} OpenAmer?',
        'Di mana kita harus mulai?'
      ],
      bodies: [
        'Kirim tugas, file, atau ide kasar. Saya akan menggunakan nada yang telah dikonfigurasi dan menjaga pekerjaan tetap berpijak pada repo ini.',
        'Bawa konteks atau bagian yang tersendat. Saya akan menyesuaikan dengan kepribadian yang telah dikonfigurasi.',
        'Kirim masalah, file, atau ide. Saya akan mengikuti kepribadian yang telah dikonfigurasi.',
        'Taruh tugas di sini. Saya akan menjaga pekerjaan tetap berpijak pada repo.',
        'Berikan konteksnya dan saya akan menjawab dalam mode ${label}.'
      ]
    }
  },
  menu: {
    file: 'Berkas',
    view: 'Tampilan',
    agent: 'Agen',
    help: 'Bantuan',
    newSession: 'Sesi baru',
    settings: 'Pengaturan',
    sidebar: 'Bilah samping',
    fileBrowser: 'Penjelajah berkas',
    layoutEditor: 'Editor tata letak',
    skills: 'Keterampilan',
    cron: 'Tugas terjadwal',
    profiles: 'Profil',
    agents: 'Agen',
    artifacts: 'Artefak',
    keybinds: 'Pintasan keyboard',
    about: 'Tentang OpenAmer',
    search: 'Cari',
    language: 'Bahasa',
    theme: 'Tema',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    themeSystem: 'Sistem'
  }
})
