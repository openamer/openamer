import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// uz — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const uz = defineLocale({
  fileMenu: {
    revealFileManager: 'Joylashgan papkani ochish',
    revealInSidebar: "Fayl daraxtida ko'rsatish",
    copyPath: "Yo'lni nusxalash",
    copyRelativePath: "Nisbiy yo'lni nusxalash",
    rename: "Nomini o'zgartirish…",
    delete: "O'chirish",
    renameTitle: "Nomini o'zgartirish",
    renameLabel: 'Yangi nom',
    deleteBody: "U Axlat qutisiga ko'chiriladi — u yerdan tiklab olishingiz mumkin.",
    pathCopied: "Yo'l nusxalandi",
    revealFinder: "Finderda ko'rsatish",
    revealExplorer: "File Explorerda ko'rsatish",
    deleteTitle: name => `${name} o'chirilsinmi?`
  },
  boot: {
    ready: 'OpenAmer Desktop tayyor',
    steps: {
      connectingGateway: 'Jonli ish stoli shlyuziga ulanmoqda',
      loadingSettings: 'OpenAmer sozlamalari yuklanmoqda',
      loadingSessions: "So'nggi seanslar yuklanmoqda",
      startingDesktopConnection: 'Ish stoli ulanishi boshlanmoqda',
      startingOpenAmerDesktop: 'OpenAmer Desktop ishga tushirilmoqda…'
    },
    errors: {
      backgroundExited: "OpenAmer fon jarayoni to'xtadi.",
      backgroundExitedDuringStartup: "OpenAmer fon jarayoni ishga tushish paytida to'xtadi.",
      backendStopped: "Backend to'xtadi",
      desktopBootFailed: "Ish stoli yuklanishi muvaffaqiyatsiz bo'ldi",
      gatewayConnectionLost: 'Shlyuz bilan ulanish uzildi',
      gatewaySignInRequired: 'Shlyuzga kirish talab qilinadi',
      ipcBridgeUnavailable: "Ish stoli IPC ko'prigi mavjud emas."
    },
    failure: {
      title: 'OpenAmer ishga tushmadi',
      description:
        "Fon shlyuzi ishga tushmadi. Quyidagi tiklash qadamlaridan birini sinab ko'ring. Bu yerda hech narsa suhbatlaringiz yoki sozlamalaringizni o'chirmaydi.",
      remoteTitle: 'Masofaviy shlyuzga kirish talab qilinadi',
      remoteDescription:
        "Masofaviy shlyuz seansingiz muddati tugadi. Qayta ulanish uchun yana kiring. Bu yerda hech narsa suhbatlaringiz yoki sozlamalaringizni o'chirmaydi.",
      retry: 'Qayta urinish',
      repairInstall: "O'rnatishni tuzatish",
      useLocalGateway: 'Mahalliy shlyuzdan foydalanish',
      gatewaySettings: 'Shlyuz sozlamalari',
      back: 'Orqaga',
      openLogs: 'Jurnallarni ochish',
      repairHint:
        "Tuzatish o'rnatuvchini qayta ishga tushiradi va yangi qurilmada bir necha daqiqa vaqt olishi mumkin.",
      signOutAndSignIn: 'Chiqish va qayta kirish',
      remoteFailureHint:
        "Shlyuz URL manzili va kirishni Shlyuz sozlamalarida tekshiring yoki mahalliy shlyuzga o'ting.",
      hideRecentLogs: "So'nggi jurnallarni yashirish",
      showRecentLogs: "So'nggi jurnallarni ko'rsatish",
      signedInTitle: 'Kirilgan',
      signedInMessage: 'Masofaviy shlyuzga qayta ulanmoqda…',
      signInIncompleteTitle: 'Kirish bajarilmadi',
      signInIncompleteMessage: 'Kirish oynasi autentifikatsiya tugashidan oldin yopildi.',
      signInFailed: 'Kirish amalga oshmadi',
      signInToRemoteGateway: 'Remote gatewayga kirish',
      identityProvider: 'identifikatsiya provayderingiz',
      remoteSignInHint: signInLabel =>
        `Saqlangan masofaviy brauzer sessiyasidan chiqadi, so'ng ${signInLabel}ni ochadi. Paketlangan backendga o'tish uchun mahalliy shlyuzdan foydalaning.`,
      signInWithProvider: provider => `${provider} orqali kirish`
    },
    desktopBootFailedWithMessage: message => `Ish stoliga yuklash xatosi: ${message}`
  },
  settings: {
    providers: {
      disconnectInTerminal: 'Ulanishni uzish (terminalda olib tashlash buyrug‘ini bajaradi)',
      removedTitle: 'Hisob o‘chirildi',
      noProviderKeys: 'Provayder API kalitlari mavjud emas.',
      searchKeys: 'Provayderlarni qidirish…',
      noKeysMatch: 'Qidiruvingizga mos provayder yo‘q.',
      localEndpoint: {
        title: 'Mahalliy / maxsus endpoint',
        description:
          'OpenAmer’ni istalgan OpenAI-mos endpointga yo‘naltiring (Zyphra, vLLM, llama.cpp, Ollama va boshqalar).'
      },
      loading: 'Provayderlar yuklanmoqda...',
      connectAccount: 'Hisobni ulash',
      haveApiKey: 'API kalitingiz bormi?',
      intro:
        'Obuna orqali kiring — API kalitini nusxalash shart emas. OpenAmer brauzer orqali kirishni shu ilovaning o‘zida amalga oshiradi.',
      connected: 'Ulangan',
      collapse: 'Yig‘ish',
      connectAnother: 'Boshqa provayderni ulash',
      otherProviders: 'Boshqa provayderlar',
      disconnect: 'Uzish',
      removeConfirm: provider => `${provider} olib tashlansinmi?`,
      removeExternalGeneric: provider =>
        `${provider} o‘zining CLI vositasi orqali boshqariladi — uni o‘sha yerdan olib tashlang.`,
      removeKeyManaged: provider =>
        `${provider} API kaliti orqali sozlangan. Uni API kalitlari bo‘limidan olib tashlang.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} uzilsinmi? Bu kirish ma’lumotlarini tozalash uchun terminalda "${command}" buyrug‘ini ishga tushiradi.`,
      removeTerminalRunning: provider => `Terminalda ${provider} ulanishini uzish buyrug‘i bajarilmoqda…`,
      removedMessage: provider => `${provider} olib tashlandi.`,
      failedRemove: provider => `${provider} olib tashlanmadi`
    },
    sessions: {
      loading: 'Arxivlangan seanslar yuklanmoqda…',
      archivedTitle: 'Arxivlangan seanslar',
      archivedIntro:
        'Arxivlangan chatlar yon paneldan yashiriladi, lekin barcha xabarlari saqlanadi. Arxivlash uchun yon paneldagi chatni Ctrl/⌘-click qiling.',
      emptyArchivedTitle: 'Hech narsa arxivlanmagan',
      emptyArchivedDesc: 'Chatni shu yerda yashirish uchun arxivlang.',
      unarchive: 'Arxivdan chiqarish',
      deletePermanently: 'Butunlay o‘chirish',
      restored: 'Tiklandi',
      autoArchiveTitle: 'Eskirgan chatlarni avtomatik arxivlash',
      autoArchiveDesc:
        'Bir muddat tegmagan chatlaringizni avtomatik arxivlang. Qadalgan chatlar hech qachon arxivlanmaydi va hech narsa o‘chirilmaydi — arxivlangan chatlar shu yerga ko‘chadi.',
      autoArchiveDaysLabel: 'Arxivlash:',
      autoArchiveDaysUnit: 'kun harakatsizlikdan keyin',
      autoArchiveFailed: 'Avtoarxivni yangilab bo‘lmadi',
      defaultDirTitle: 'Standart loyiha katalogi',
      defaultDirDesc:
        'Yangi seanslar boshqa joy tanlamasangiz, shu jildda boshlanadi. Uy katalogingizdan foydalanish uchun uni o‘rnatilmagan qoldiring.',
      defaultDirUpdated: 'Standart loyiha katalogi yangilandi — kuchga kirishi uchun yangi chat boshlang (Ctrl/⌘+N)',
      change: 'O‘zgartirish',
      choose: 'Tanlash',
      clear: 'Tozalash',
      notSet: 'O‘rnatilmagan',
      failedLoad: 'Arxivlangan seanslarni yuklab bo‘lmadi',
      unarchiveFailed: 'Arxivdan chiqarib bo‘lmadi',
      deleteFailed: 'O‘chirib bo‘lmadi',
      updateDirFailed: 'Standart katalogni yangilab bo‘lmadi',
      clearDirFailed: 'Standart katalogni tozalab bo‘lmadi',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" butunlay o‘chirilsinmi? Buni bekor qilib bo‘lmaydi.`,
      defaultsTo: label => `Standart qiymat: ${label}.`
    },
    toolsets: {
      loadingConfig: 'Konfiguratsiya yuklanmoqda',
      savedTitle: 'Hisob ma’lumotlari saqlandi',
      removedTitle: 'Hisob ma’lumotlari o‘chirildi',
      set: 'O‘rnatilgan',
      notSet: 'O‘rnatilmagan',
      selectedTitle: 'Provayder tanlandi',
      failedLoad: 'Asbob konfiguratsiyasini yuklab bo‘lmadi',
      savedMessage: key => `${key} yangilandi.`,
      removedMessage: key => `${key} olib tashlandi.`,
      failedSave: key => `${key} saqlashda xatolik yuz berdi`,
      failedRemove: key => `${key}ni o'chirishda xatolik yuz berdi`,
      failedReveal: key => `${key}ni ko'rsatishda xatolik yuz berdi`,
      removeConfirm: key => `${key}ni .env faylidan o'chirasizmi?`,
      selectedMessage: provider => `${provider} endi faol.`,
      failedSelect: provider => `${provider}ni tanlashda xatolik yuz berdi`,
      noProviderOptions:
        "Ushbu vositalar to'plamida provayder variantlari yo'q — uni yoqing va u joriy sozlamalaringiz bilan ishlaydi.",
      noProviders: "Hozirda ushbu vositalar to'plami uchun provayderlar mavjud emas.",
      ready: 'Tayyor',
      needsSignIn: 'Kirish talab qilinadi',
      needsSetup: 'Sozlash talab qilinadi',
      openamerIncluded: 'OpenAmer obunasiga kiritilgan — faollashtirish uchun OpenAmer Portalga kiring.',
      openamerAuthNeededTitle: 'OpenAmer Portalga kiring',
      openamerAuthNeededMessage: provider =>
        `${provider} saqlandi, lekin OpenAmer Portalga kirmaguningizcha faollashmaydi.`,
      openamerAuthSignIn: 'Kirish',
      openamerAuthDoneTitle: 'OpenAmer Portalga ulandi',
      openamerAuthDoneMessage: 'Obuna backendlaringiz endi faol.',
      openamerAuthFailed: 'OpenAmer Portalga kirish yakunlanmadi',
      noApiKeyRequired: 'API kaliti talab qilinmaydi.',
      postSetupHint: step =>
        `Ushbu backend bir marta o'rnatishni talab qiladi (${step}). Ushbu mashinada ishlaydi — bir necha daqiqa vaqt olishi mumkin.`,
      postSetupInstalledHint: "O'rnatildi. Sozlashni faqat nimadir buzilgan taqdirdagina qayta ishga tushiring.",
      postSetupRun: 'Sozlashni ishga tushirish',
      postSetupRerun: 'Sozlashni qayta ishga tushirish',
      postSetupInstalled: "O'rnatilgan",
      postSetupRunning: "O'rnatilmoqda…",
      postSetupStarting: 'Ishga tushmoqda…',
      postSetupCompleteTitle: 'Sozlash yakunlandi',
      postSetupCompleteMessage: step => `${step} o‘rnatildi.`,
      postSetupErrorTitle: 'Sozlash xatoliklar bilan yakunlandi',
      postSetupErrorMessage: step => `${step} jurnalini tekshiring.`,
      postSetupFailed: step => `${step} sozlamasini ishga tushirishda xatolik yuz berdi`,
      webSearchActive: backend => `Qidirish: ${backend}`,
      webExtractActive: backend => `Ajratib olish: ${backend}`,
      webCapabilityUnset: 'belgilanmagan',
      webUseForSearch: 'Qidiruv uchun foydalanish',
      webUseForExtract: 'Extract uchun foydalanish',
      webUsedForSearch: 'Qidiruv backendi',
      webUsedForExtract: 'Extract backendi',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} endi veb ${capability} bilan ishlaydi.`,
      failedSelectCapability: provider => `${provider}ni sozlashda xatolik yuz berdi`,
      loadingModels: 'Modellar katalogi yuklanmoqda...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelInUse: 'Foydalanilmoqda',
      modelDefault: 'standart',
      modelInactiveHint: "Modelini o'zgartirish uchun avval ushbu backendni tanlang.",
      modelSelectedTitle: 'Model tanlandi',
      modelSelectedMessage: model => `${model} yangi sessiyalar uchun amal qiladi.`,
      failedSelectModel: model => `${model} tanlashda xatolik yuz berdi`,
      terminalBackend: {
        sectionTitle: 'Bajarish backendi',
        loading: 'Bajarish backendlari tekshirilmoqda…',
        failedLoad: "Terminal backendlarini yuklab bo'lmadi",
        ready: 'Tayyor',
        needsSetup: 'Sozlash kerak',
        unavailable: 'Mavjud emas',
        inUse: 'Ishlatilmoqda',
        selectedTitle: 'Backend tanlandi',
        selectedMessage: backend =>
          `Terminal buyruqlari endi ${backend} orqali ishlaydi. Yangi sessiyalarga taalluqli.`,
        failedSelect: backend => `${backend} tanlashda xatolik yuz berdi`,
        needsSetupHint: 'Ushbu backendni hozir tanlashingiz mumkin — sozlash yakunlanmaguncha buyruqlar ishlamaydi.'
      }
    },
    gateway: {
      signOut: 'Chiqish',
      authTitle: 'Autentifikatsiya',
      authSignedInPassword:
        'Bu gateway foydalanuvchi nomi va paroldan foydalanadi. Siz tizimga kiringiz; sessiya avtomatik yangilanadi.',
      authSignedInOauth: 'Bu gateway OAuth’dan foydalanadi. Siz tizimga kiringiz; sessiya avtomatik yangilanadi.',
      authNeedsPassword:
        'Bu gateway foydalanuvchi nomi va paroldan foydalanadi. Ushbu desktop ilovasiga ruxsat berish uchun tizimga kiring.',
      tokenTitle: 'Sessiya tokeni',
      tokenDesc:
        'REST va WebSocket’ga kirish uchun ishlatiladigan dashboard sessiya tokeni. Saqlangan tokenni saqlash uchun bo‘sh qoldiring.',
      savedToken: 'saqlangan',
      pasteSessionToken: 'Sessiya tokenini joylashtiring',
      testRemote: 'Remotani tekshirish',
      saveForRestart: 'Keyingi qayta ishga tushirish uchun saqlash',
      saveAndReconnect: 'Saqlash va qayta ulanish',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'desktop.log faylini fayl boshqaruvchida ochish — gateway ishga tushmaganda foydali bo‘ladi.',
      openLogs: 'Loglarni ochish',
      incompleteTitle: 'Remote gateway to‘liq emas',
      incompleteSignIn: 'Remote rejimga o‘tishdan oldin remote URL kiriting va tizimga kiring.',
      incompleteToken: 'Remote rejimga o‘tishdan oldin remote URL va sessiya tokenini kiriting.',
      incompleteSignInTest: 'Test qilishdan oldin remote URL kiriting va tizimga kiring.',
      incompleteTokenTest: 'Test qilishdan oldin remote URL va sessiya tokenini kiriting.',
      enterUrlFirst: 'Avval remote URL kiriting.',
      restartingTitle: 'Gateway ulanishi qayta ishga tushmoqda',
      savedTitle: 'Gateway sozlamalari saqlandi',
      restartingMessage: 'OpenAmer Desktop saqlangan sozlamalar yordamida qayta ulanadi — shell ochiq qoladi.',
      savedMessage: 'Keyingi qayta ishga tushirish uchun saqlandi.',
      reachableTitle: 'Remote gateway mavjud',
      signedOutTitle: 'Tizimdan chiqildi',
      signedOutMessage: 'Remote gateway sessiyasi tozalandi.',
      failedLoad: 'Gateway sozlamalarini yuklab bo‘lmadi',
      signInFailed: 'Tizimga kiringiz',
      signOutFailed: 'Tizimdan chiqib bo‘lmadi',
      testFailed: 'Remote gateway testi muvaffaqiyatsiz bo‘ldi',
      applyFailed: 'Gateway sozlamalarini qo‘llab bo‘lmadi',
      saveFailed: 'Gateway sozlamalarini saqlab bo‘lmadi',
      sshTitle: 'SSH orqali ulanish',
      sshDesc:
        'OpenAmer remote hostda SSH orqali ishga tushiriladi va tunel orqali ushbu ilovaga ulanadi — boshqariladigan yoki ochiladigan narsa yo‘q. Hostga kalit asosidagi SSH kirish talab qilinadi.',
      sshTrustHint:
        'Birinchi ko‘rsatilgan host kaliti ishonchli deb belgilanadi va qattiqlanadi; keyingi o‘zgarishlar rad qilinadi.',
      sshHostDesc: 'user@host yoki ~/.ssh/config dagi Host taxallusi.',
      sshHostPick: 'Hostni tanlang…',
      signIn: 'Tizimga kirish',
      sshHostTitle: 'Server',
      sshHostPickTitle: 'Server',
      sshHostPickDesc: '~/.ssh/config dan server taxallusi yoki qo‘lda kiritish uchun Custom.',
      sshHostCustom: 'Custom (qo‘lda kiriting)…',
      sshUserTitle: 'Foydalanuvchi',
      sshUserDesc: 'Bo‘sh qoldirilsa = ~/.ssh/config yoki joriy foydalanuvchi.',
      sshUserPlaceholder: '~/.ssh/config dan',
      sshPortDesc: 'Bo‘sh qoldirilsa = 22 yoki ~/.ssh/config porti.',
      sshKeyTitle: 'Identifikatsiya fayli',
      sshKeyDesc: 'Shaxsiy kalit yo‘li. Bo‘sh qoldirilsa = ssh-agent yoki ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer yo‘li (ixtiyoriy)',
      sshOpenAmerPathDesc: 'Masalan openamer dasturining to‘liq yo‘li. Bo‘sh qoldirilsa = avtomatik aniqlanadi.',
      sshOpenAmerPathPlaceholder: 'avtomatik aniqlanadi',
      sshTestConnection: 'SSH ni tekshirish',
      sshConnect: 'Ulanish',
      sshButtonsHint: 'Saqlash keyingi ishga tushirishda qo‘llaniladi. Ulanish hozir qayta ulanadi.',
      sshIncompleteHost: 'Ulanishdan oldin SSH serverini kiriting.',
      sshErrUnreachable: 'SSH orqali serverga ulanib bo‘lmadi. Server, port va tarmoqni tekshiring.',
      sshErrAuth:
        'SSH autentifikatsiyasi muvaffaqiyatsiz bo‘ldi. Kalitni ssh-agent ga yuklang (ssh-add) yoki ~/.ssh/config da IdentityFile belgilang — OpenAmer ssh ni interaktiv rejimsiz ishga tushiradi.',
      sshErrHostKey:
        'Oxirgi ulanishdan beri server kaliti O‘ZGARDI. Bu kutilganini tasdiqlang, keyin ssh-keygen -R <host> ni ishga tushirib, qayta ulaning.',
      sshErrNotInstalled:
        'Masalan serverda OpenAmer o‘rnatilmagan. Uni o‘shanda o‘rnating (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) yoki OpenAmer yo‘lini belgilang.',
      sshErrPlatform:
        'Masalan platformasi qo‘llab-quvvatlanmaydi. OpenAmer Desktop SSH rejimi Linux, macOS va Windows serverlarini qo‘llab-quvvatlaydi.',
      sshErrTimeout:
        'SSH ulanish vaqti tugadi. Serverga yetib borib bo‘lmasligi yoki uni kutilgan holicha yotganligi mumkin.',
      sshErrUpdateRequired: 'Desktop SSH bilan ulanishdan oldin masalandagi OpenAmer ni yangilang.',
      sshErrUnknown: 'SSH ulanishi muvaffaqiyatsiz bo‘ldi.',
      loading: 'Shlyuz sozlamalari yuklanmoqda...',
      unavailableTitle: 'Shlyuz sozlamalari mavjud emas',
      unavailableDesc: 'Ish stoli IPC ko‘prigi shlyuz sozlamalariga kirish imkonini bermaydi.',
      title: 'Shlyuzga ulanish',
      envOverride: 'Muhit orqali almashtirish',
      intro:
        'OpenAmer ish stoli ilovasi odatda o‘z mahalliy shlyuzini ishga tushiradi. Bu ilova boshqa kompyuterda yoki ishonchli proksi ortida allaqachon ishlayotgan OpenAmer serverini boshqarishi uchun masofaviy shlyuzdan foydalaning. Profilga alohida masofaviy xost belgilash uchun uni quyidan tanlang.',
      appliesTo: 'Amal qilish doirasi',
      allProfiles: 'Barcha profillar',
      defaultConnection: 'Alohida ulanish belgilanmagan barcha profillar uchun standart ulanish.',
      profileConnection: profile =>
        `Bu ulanish faqat “${profile}” profili faol bo‘lganda ishlatiladi. Alohida sozlamani olib tashlash uchun “Standart shlyuzdan foydalanish”ni tanlang.`,
      envOverrideTitle: 'Bu ish stoli seansi muhit o‘zgaruvchilari orqali boshqarilmoqda.',
      envOverrideDesc:
        'Quyida saqlangan sozlamadan foydalanish uchun OPENAMER_DESKTOP_REMOTE_URL va OPENAMER_DESKTOP_REMOTE_TOKEN muhit o‘zgaruvchilarini olib tashlang.',
      modeTitle: 'Ulanish rejimi',
      localTitle: 'Mahalliy shlyuz',
      localDesc:
        'Lokal xostda shaxsiy OpenAmer serverini ishga tushiring. Bu standart rejim bo‘lib, internetsiz ham ishlaydi.',
      inheritTitle: 'Standart shlyuzdan foydalanish',
      inheritDesc: 'Bu profilning maxsus sozlamasini olib tashlab, standart ulanishdan foydalaning.',
      remoteTitle: 'Masofaviy shlyuz',
      remoteDesc: 'Bu ish stoli ilovasini masofaviy OpenAmer serveriga ulang.',
      remoteAuthHint:
        'Xostingdagi shlyuzlar OAuth yoki foydalanuvchi nomi va paroldan foydalanadi; o‘zingiz joylashtirgan shlyuzlar seans tokenidan foydalanishi mumkin.',
      cloudTitle: 'OpenAmer buluti',
      cloudDesc:
        'OpenAmer bulutiga bir marta kiring va hisobingizdagi agentlardan birini tanlang — URL kiritish shart emas.',
      cloudSignInTitle: 'OpenAmer buluti',
      cloudSignIn: 'OpenAmer bulutiga kirish',
      cloudSignedIn: 'OpenAmer Cloud hisobiga kirildi',
      cloudNeedsSignIn: 'Hisobingizdagi agentlarni topish uchun OpenAmer Cloud hisobiga kiring.',
      cloudSignedInDesc: 'Hisobga kirdingiz. Quyidan agent tanlang; seans avtomatik yangilanadi.',
      cloudAgentsTitle: 'Agentlaringiz',
      cloudOrgPickerTitle: 'Tashkilotni tanlang',
      cloudOrgSelect: 'Tanlash',
      cloudOrgChange: 'Tashkilotni almashtirish',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Agentlaringiz yuklanmoqda…',
      cloudNoAgents: {
        before: 'Bu hisobda agentlar topilmadi. Yangi agentni ',
        linkText: 'OpenAmer portalida',
        after: ' yarating, so‘ng yangilang.'
      },
      cloudRefresh: 'Yangilash',
      cloudConnect: 'Ulanish',
      cloudConnecting: 'Ulanmoqda…',
      cloudDiscoverFailed: 'OpenAmer bulutidagi agentlaringizni yuklab bo‘lmadi',
      cloudConnectFailed: 'Bu agentga ulanib bo‘lmadi',
      cloudSignInFailed: 'OpenAmer bulutiga kirib bo‘lmadi',
      cloudSignedOutTitle: 'OpenAmer bulutidan chiqildi',
      cloudSignedOutMessage: 'OpenAmer bulutidagi seans tozalandi.',
      cloudConnectedTitle: 'Ulangan',
      cloudConnectedPill: 'Ulangan',
      cloudConnectedTo: name => `${name} ga ulandi.`,
      cloudAgentProvisioning: 'Tayyorlanmoqda…',
      cloudStatusLabel: status => `Holat: ${status}`,
      remoteUrlTitle: 'Masofaviy URL',
      remoteUrlDesc:
        'Masofaviy boshqaruv paneli serverining asosiy URL manzili. Yo‘l prefikslari qo‘llanadi, masalan, /openamer.',
      probing: 'Bu shlyuzning autentifikatsiya usuli tekshirilmoqda…',
      probeError:
        'Bu shlyuzga hozircha ulanib bo‘lmadi. URL manzilini tekshiring — javob kelgach, autentifikatsiya usuli ko‘rinadi.',
      signedIn: 'Hisobga kirilgan',
      signInWith: provider => `${provider} orqali kirish`,
      authNeedsOauth: provider =>
        `Bu shlyuz OAuth’dan foydalanadi. Bu ish stoli ilovasiga ruxsat berish uchun ${provider} orqali kiring.`,
      existingToken: value => `Mavjud token ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ga ulangan`,
      sshPortTitle: 'Port',
      sshReachable: (host, platform) => `Ulanish mumkin: ${host} (${platform}) — OpenAmer topildi`
    },
    closeSettings: 'Sozlamalarni yopish',
    exportConfig: 'Sozlamalarni eksport qilish',
    importConfig: 'Sozlamalarni import qilish',
    resetToDefaults: 'Standart holatga qaytarish',
    resetConfirm: 'Barcha sozlamalarni OpenAmer standartlariga qaytarish?',
    exportFailed: "Eksport muvaffaqiyatsiz bo'ldi",
    resetFailed: "Qayta tiklash muvaffaqiyatsiz bo'ldi",
    nav: {
      providers: 'Provayderlar',
      providerAccounts: 'Hisoblar',
      providerApiKeys: 'API kalitlari',
      providerCustomEndpoints: 'Maxsus tugunlar',
      gateway: 'Shluz',
      apiKeys: 'Asboblar va kalitlar',
      keybinds: 'Klaviatura yorliqlari',
      keysTools: 'Asboblar',
      keysSettings: 'Sozlamalar',
      archivedChats: 'Arxivlangan suhbatlar',
      about: 'Haqqida',
      billing: "To'lov",
      notifications: 'Bildirishnomalar',
      plugins: 'Plaginlar',
      mcp: 'MCP',
      groups: {
        chat: 'Suhbat va javoblar',
        connect: 'Kirish va kalitlar',
        behavior: 'Xatti-harakat',
        surface: 'Interfeys',
        system: 'Tizim'
      },
      appearanceViews: {
        display: 'Displey',
        language: 'Til',
        pet: 'Hamroh',
        theme: 'Mavzu'
      },
      modelViews: {
        main: 'Asosiy model',
        fallback: 'Zaxira modellari',
        auxiliary: 'Yordamchi modellar',
        subagents: 'Subagentlar',
        moa: 'Agentlar aralashmasi'
      }
    },
    plugins: {
      title: 'Desktop plaginlari',
      blurb:
        "Ushbu ilovaga yuklangan UI kengaytmalar — qurilma bilan birga paketlangan yoki desktop-plugins papkasiga qo'yilgan (OpenAmer yozganlar ham). O'chirish pluginni real vaqt rejimida o'chiradi va qayta ishga tushirishdan saqlaydi.",
      openFolder: 'Plaginlar papkasini ochish',
      rescan: 'Qayta skaner qilish',
      reveal: "Fayl menejerida ko'rsatish",
      enable: 'Faollashtirish',
      disable: "O'chirish",
      failed: 'Muvaffaqiyatsiz',
      count: n => `${n} ta o‘rnatilgan`,
      empty: 'Hali ish stoli plaginlari o‘rnatilmagan.',
      kinds: {
        bundled: 'ichiga kiritilgan',
        disk: 'diskda',
        runtime: 'bajarilish muhiti'
      },
      manage: 'Agent plaginlarini boshqarish'
    },
    keys: {
      loading: 'API kalitlari va hisob ma’lumotlari yuklanmoqda...',
      failedLoad: 'API kalitlarini yuklab bo‘lmadi',
      empty: 'Bu kategoriyada hali hech narsa sozlanmagan.'
    },
    mcp: {
      loading: 'MCP serverlari yuklanmoqda...',
      failedLoad: 'MCP konfiguratsiyasini yuklab bo‘lmadi',
      nameRequiredTitle: 'Nomi talab qilinadi',
      nameRequiredMessage: 'Bu MCP serveriga konfiguratsiya kaliti bering.',
      objectRequired: 'Server konfiguratsiyasi JSON obyekti bo‘lishi kerak',
      invalidJson: 'MCP JSON noto‘g‘ri',
      saveFailed: 'Saqlash muvaffaqiyatsiz bo‘ldi',
      removeFailed: 'O‘chirish muvaffaqiyatsiz bo‘ldi',
      gatewayUnavailableTitle: 'Gateway mavjud emas',
      gatewayUnavailableMessage: 'MCP ni qayta yuklashdan oldin gateway ga qayta ulaning.',
      reloadedTitle: 'MCP vositalari qayta yuklandi',
      reloadedMessage: 'Yangi vosita sxemalari yangi so‘rovlarga qo‘llanadi.',
      reloadFailed: 'MCP qayta yuklanmadi',
      savedTitle: 'MCP serveri saqlandi',
      savedMessage: name => `${name} MCP qayta yuklangach qo‘llanadi.`,
      newServer: 'Yangi server',
      reload: 'MCP’ni qayta yuklash',
      reloading: 'Qayta yuklanmoqda...',
      emptyTitle: 'MCP serverlari yo‘q',
      emptyDesc: 'MCP vositalarini taqdim etish uchun stdio yoki HTTP serverini qo‘shing.',
      disabled: 'o‘chirilgan',
      editServer: 'Serverni tahrirlash',
      name: 'Nomi',
      serverJson: 'JSON serveri',
      remove: 'Olib tashlash',
      saveServer: 'Serverni saqlash',
      test: 'Ulanishni tekshirish',
      testing: 'Tekshirilmoqda...',
      testOk: count => `Ulandi — ${count} ta vosita${count === 1 ? '' : 's'} mavjud`,
      testFailed: 'Ulanib bo‘lmadi',
      enableServer: name => `${name}ni yoqish`,
      disableServer: name => `${name}ni o‘chirish`,
      serverEnabled: name => `${name} yoqildi — yangi seanslarga tatbiq etiladi.`,
      serverDisabled: name => `${name} o‘chirildi — yangi seanslarga tatbiq etiladi.`,
      toggleFailed: name => `${name} holatini almashtirib bo‘lmadi`,
      tabServers: 'Serverlar',
      tabCatalog: 'Katalog',
      catalogLoading: 'MCP katalogi yuklanmoqda...',
      catalogLoadFailed: 'MCP katalogini yuklab bo‘lmadi',
      catalogEmpty: 'Katalogda yozuvlar yo‘q.',
      catalogInstalled: 'O‘rnatilgan',
      catalogEnabled: 'Yoqilgan',
      catalogNeedsInstall: 'Yig‘ish kerak',
      catalogInstall: 'O‘rnatish',
      catalogInstalling: 'O‘rnatilmoqda...',
      catalogInstallStarted: name => `${name} o‘rnatilmoqda... tugagach, yangi seanslarga qo‘llanadi.`,
      catalogInstallFailed: name => `${name} o‘rnatilmadi`,
      catalogEnvPrompt: name => `${name} uchun kirish ma’lumotlari kerak`,
      catalogEnvRequired: 'O‘rnatishdan oldin zarur qiymatlarni kiriting.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} yoqildi`,
      statusConnecting: 'Ulanmoqda…',
      statusNeedsAuth: 'Autentifikatsiya kerak',
      statusError: 'Xato',
      statusOff: 'O‘chiq',
      allServers: 'Barcha serverlar',
      authenticatedTitle: 'Autentifikatsiyadan o‘tildi',
      authenticatedMessage: (server, count) => `${server}: ${count} ta vosita`,
      waitingForBrowser: 'Brauzer kutilmoqda…',
      authenticate: 'Autentifikatsiya',
      unsavedConnect: 'Saqlanmagan — ulanish uchun mcp.json faylini saqlang.',
      enableTool: tool => `${tool}ni yoqish`,
      disableTool: tool => `${tool}ni o‘chirish`,
      noOutput: 'Hozircha natija yo‘q.'
    },
    notifications: {
      title: 'Bildirishnomalar',
      intro:
        'Ilova ichidagi qalqib chiquvchi xabarlardan alohida tizim bildirishnomalari. Bular qurilmaga xos — har bir kompyuter o‘z sozlamalarini saqlaydi.',
      enableAll: 'Bildirishnomalarni yoqish',
      enableAllDesc: 'Asosiy kalit. Quyidagi barcha bildirishnomalarni o‘chirish uchun buni o‘chiring.',
      focusedHint: 'Yakunlanish bildirishnomalari faqat OpenAmer fonda ishlayotganda ko‘rsatiladi.',
      kinds: {
        approval: {
          label: 'Tasdiqlash kerak',
          description: 'Buyruq tasdiqlashingiz yoki rad etishingizni kutmoqda.'
        },
        input: {
          label: 'Maʼlumot kiritish kerak',
          description: 'OpenAmer savol berdi yoki parol yoki maxfiy maʼlumot soʻramoqda.'
        },
        turnDone: {
          label: 'Javob tayyor',
          description: 'OpenAmer fonda ishlayotganida navbat yakunlandi.'
        },
        turnError: {
          label: 'Navbat bajarilmadi',
          description: 'Navbat xato bilan yakunlandi.'
        },
        backgroundDone: {
          label: 'Fon vazifasi yakunlandi',
          description: 'Fonda ishlayotgan terminal buyrugʻi bajarildi.'
        },
        credits: {
          label: 'Kredit bildirishnomalari',
          description: 'Kreditdan foydalanish toʻxtatildi yoki tiklandi.'
        }
      },
      test: 'Sinov bildirishnomasini yuborish',
      testTitle: 'OpenAmer',
      testBody: 'Bildirishnomalar ishlayapti.',
      testSent:
        'Sinov yuborildi. Hech narsa ko‘rinmasa, operatsion tizimdagi bildirishnoma ruxsatlari va Diqqat / Bezovta qilmaslik rejimini tekshiring.',
      testUnsupported: 'Bu tizim mahalliy bildirishnomalarni qo‘llab-quvvatlamaydi.',
      completionSoundTitle: 'Yakunlash ovozi',
      completionSoundDesc: 'Agent navbati tugaganda chalinadi. Tayyor ovozni tanlang va shu yerda tinglab ko‘ring.',
      completionSoundPreview: 'Tinglab ko‘rish'
    },
    sections: {
      model: 'Model',
      chat: 'Suhbat',
      appearance: 'Tashqi ko‘rinish',
      workspace: 'Ish maydoni',
      safety: 'Xavfsizlik',
      memory: 'Xotira va kontekst',
      voice: 'Ovoz',
      advanced: 'Kengaytirilgan'
    },
    searchPlaceholder: {
      about: 'OpenAmer ish stoli ilovasi haqida',
      config: 'Sozlamalarni qidirish...',
      gateway: 'Shlyuzga ulanish...',
      keys: 'API kalitlarini qidirish...',
      mcp: 'MCP serverlarini qidirish...',
      sessions: 'Arxivlangan seanslarni qidirish...'
    },
    modeOptions: {
      light: {
        label: 'Yorug‘',
        description: 'Yorqin ish stoli yuzalari'
      },
      dark: {
        label: 'Qorong‘i',
        description: 'Ko‘zni qamashtirmaydigan ish maydoni'
      },
      system: {
        label: 'Tizim',
        description: 'Operatsion tizim ko‘rinishiga moslashish'
      }
    },
    appearance: {
      title: 'Tashqi ko‘rinish',
      intro:
        'Bu ko‘rinish sozlamalari faqat kompyuter ilovasiga tegishli. Rejim yorqinlikni, mavzu esa urg‘u ranglari va chat ko‘rinishini boshqaradi.',
      colorMode: 'Rang rejimi',
      colorModeDesc: 'Doimiy rejimni tanlang yoki OpenAmer tizim sozlamasiga moslashsin.',
      toolViewTitle: 'Vosita chaqiruvlarini ko‘rsatish',
      toolViewDesc:
        'Oddiy ko‘rinish vositaning xom ma’lumotlarini yashiradi; texnik ko‘rinish barcha kirish va chiqish ma’lumotlarini ko‘rsatadi.',
      uiScaleTitle: 'Interfeys masshtabi',
      uiScaleDesc: (percent: number) =>
        `Butun ilovadagi matn va boshqaruv elementlari o‘lchamini o‘zgartiradi. Cmd/Ctrl bilan +, - va 0 ham ishlaydi. Joriy: ${percent}%.`,
      translucencyTitle: 'Oynaning yarim shaffofligi',
      translucencyDesc: 'Butun oyna orqali ish stolingizni ko‘ring. Faqat macOS va Windows uchun.',
      backdropTitle: 'Suhbat foni',
      backdropDesc: 'Suhbat ortidagi xira haykal tasviri.',
      embedsTitle: 'Ichki joylamalar',
      embedsDesc:
        'Boyitilgan ko‘rinishlar uchinchi tomon saytlaridan (YouTube, X, …) yuklanadi. «So‘rash» har biriga ruxsat berguningizcha o‘rinbosar ko‘rsatadi; «Doim» ularni avtomatik yuklaydi; «O‘chirilgan» oddiy havolalarni saqlaydi.',
      embedsAsk: 'So‘rash',
      embedsAlways: 'Doim',
      embedsOff: 'O‘chirilgan',
      embedsReset: (count: number) => `${count} ta ruxsatni tiklash ${count === 1 ? 'service' : 'services'}`,
      product: 'Mahsulot',
      productDesc: 'Vositalar faoliyati qisqa xulosalar bilan tushunarli ko‘rsatiladi.',
      technical: 'Texnik',
      technicalDesc: 'Vositalarning xom argumentlari/natijalari va quyi darajadagi tafsilotlarni kiriting.',
      themeTitle: 'Mavzu',
      themeDesc: 'Faqat ish stoli rang palitralari. Tanlangan rejim ularning ustiga qo‘llanadi.',
      themeProfileNote: profile => `${profile} profili uchun saqlandi — har bir profil o‘z mavzusini saqlaydi.`,
      installTitle: 'VS Code’dan o‘rnatish',
      installDesc:
        'Rang mavzusini ish stoli palitrasiga aylantirish uchun Marketplace kengaytmasi identifikatorini (masalan, dracula-theme.theme-dracula) kiriting.',
      installPlaceholder: 'noshir.kengaytma',
      installButton: 'O‘rnatish',
      installing: 'O‘rnatilmoqda…',
      installError: 'Bu mavzuni o‘rnatib bo‘lmadi.',
      installed: name => `“${name}” o‘rnatildi.`,
      removeTheme: 'Mavzuni olib tashlash',
      importedBadge: 'Import qilindi',
      pet: {
        title: 'Jonivor',
        intro:
          'Ilova ustida suzib yuradigan va OpenAmer harakatlariga munosabat bildiradigan jonlantirilgan petdex jonivorini tanlang — vositalar ishlayotganda yuguradi, muvaffaqiyatda quvonadi, xatolarda xafa bo‘ladi.',
        restartHint:
          'Jonivorlardan foydalanish uchun ilovani qayta ishga tushiring — ishlayotgan ilova bu funksiya qo‘shilishidan oldin ochilgan. OpenAmer’dan chiqing va uni qayta oching, so‘ng bu yerga qayting.',
        on: 'Yoqilgan',
        off: 'O‘chirilgan',
        scaleTitle: 'O‘lcham',
        scaleDesc: 'Suzib yuruvchi jonivor o‘lchamini o‘zgartiring. Darhol hamma joyda qo‘llanadi.',
        roamTitle: 'Sayr qilish',
        roamDesc: 'Jonivor bekor turganda oyna bo‘ylab o‘zi sayr qilsin.',
        chooseTitle: 'Jonivor tanlang',
        chooseDesc: 'Tanlangan jonivor o‘rnatiladi (agar kerak bo‘lsa) va faollashadi.',
        searchPlaceholder: 'Jonivorlarni qidirish…',
        unreachable: 'Jonivorlar galereyasiga ulanib bo‘lmadi. Ulanishni tekshiring va bu sahifani qayta oching.',
        noMatch: query => `"${query}"ga mos jonivor topilmadi.`,
        installedTag: 'o‘rnatilgan',
        generatedTag: 'Yaratilgan',
        countCapped: (cap, total) => `${cap} ta ${total} tadan ko'rsatilmoqda — qidiruv uchun yozing.`,
        count: n => `${n} ta jonivor${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name}ni olib tashlash`,
        delete: name => `${name}ni o‘chirish`,
        deleteTitle: name => `${name} o‘chirilsinmi?`,
        deleteBody: 'Bu jonivorni butunlay o‘chiradi — uni qayta o‘rnatib bo‘lmaydi.',
        deleteConfirm: 'O‘chirish',
        rename: name => `${name} nomini o'zgartirish`,
        renameTitle: "Uy hayvoni nomini o'zgartirish",
        renamePlaceholder: 'Uy hayvoningizga nom bering',
        renameSave: 'Saqlash',
        exportPet: name => `${name} ni eksport qilish`,
        adoptFailed: slug => `${slug}ni asrab olishning imkoni bo'lmadi`,
        uninstallFailed: slug => `${slug}ni o'chirib tashlab bo'lmadi`,
        renameFailed: slug => `${slug} nomini o'zgartirib bo'lmadi`,
        exportFailed: slug => `${slug}ni eksport qilib bo'lmadi`,
        noneAvailable: 'Hozircha yoqish uchun hech qanday uy hayvoni mavjud emas.',
        turnOnFailed: "Uy hayvonini yoqib bo'lmadi.",
        turnOffFailed: "Uy hayvonini o'chirib bo'lmadi."
      },
      themeDescriptions: {
        cyberpunk: 'Qora fonda neon yashil — matritsa terminali',
        ember: 'Iliq qirmizi va bronza — temirchi o‘chog‘i kayfiyati',
        midnight: 'To‘q ko‘k-binafsha va sovuq ranglar',
        mono: 'Toza kulrang — sodda va fokuslangan',
        openamer: 'Shishasimon neytral ranglar, OpenAmer ko‘k aksentlari bilan',
        'openamer-2026': 'Neytral kulranglar, deyarli qora amallar, pill-kompozer — 2026 standarti',
        slate: 'Salqin shifer ko‘k — dasturchilar uchun fokuslangan mavzu',
        'openamer-2027': 'Qatlamli qog‘oz kanvas, obsidian qorong‘u, bitta ko‘k signal — 2027 standarti'
      },
      themeSearchPlaceholder: 'Mavzularingizni yoki VS Code Marketplace’dan qidiring…',
      themeMarketplaceTag: 'VS Code Marketplace’dan'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ish stoli ilovasi',
      version: value => `Versiya ${value}`,
      versionUnavailable: 'Versiya mavjud emas',
      updates: 'Yangilanishlar',
      checkNow: 'Hozir tekshirish',
      checking: 'Tekshirilmoqda…',
      seeWhatsNew: "Yangiliklarni ko'rish",
      updateNow: 'Hozir yangilash',
      releaseNotes: 'Yangi versiya qaydlari',
      onLatest: "Sizda eng so'nggi versiya o'rnatilgan.",
      installing: "Yangilanish hozirda o'rnatilmoqda.",
      cantUpdate: "Ushbu versiya ilova ichidan o'zini yangilay olmaydi.",
      cantReach: "Yangilanish serveriga ulanib bo'lmadi.",
      tapCheck: 'Yangilanishlarni qidirish uchun "Hozir tekshirish" tugmasini bosing.',
      updateReady: count => `Yangi yangilanish tayyor (${count} ta o‘zgarish${count === 1 ? '' : 's'} kiritilgan).`,
      lastChecked: age => `Oxirgi tekshirilgan vaqt: ${age}`,
      justNowSuffix: ' · hozirgina',
      automaticUpdates: 'Avtomatik yangilanishlar',
      automaticUpdatesDesc:
        "OpenAmer fonda avtomatik ravishda yangilanishlarni tekshiradi va yangilanish tayyor bo'lganda sizga xabar beradi.",
      branchCommit: (branch, commit) => `Tarmoq ${branch} · O‘zgarishlar qaydi ${commit}`,
      never: 'hech qachon',
      justNow: 'hozirgina',
      minAgo: count => `${count} daqiqa oldin`,
      hoursAgo: count => `${count} soat oldin`,
      daysAgo: count => `${count} kun oldin`
    },
    config: {
      none: "Yo'q",
      noneParen: "(yo'q)",
      builtinOnly: 'Faqat ichki',
      notSet: 'Belgilanmagan',
      commaSeparated: 'vergul bilan ajratilgan qiymatlar',
      loading: 'OpenAmer konfiguratsiyasi yuklanmoqda...',
      emptyTitle: "Sozlash uchun hech narsa yo'q",
      emptyDesc: "Ushbu bo'limda sozlanadigan parametrlar mavjud emas.",
      failedLoad: 'Sozlamalarni yuklashda xatolik yuz berdi',
      autosaveFailed: 'Avtomatik saqlash amalga oshmadi',
      imported: 'Konfiguratsiya import qilindi',
      invalidJson: "Noto'g'ri config JSON",
      keepAwakeTitle: "Kompyuterni uyg'oq holda saqlash",
      keepAwakeDesc:
        "Uzoq muddatli yoki tuni bilan ishlaydigan jarayonlar to'xtab qolmasligi uchun kompyuterning uyqu rejimiga o'tishini to'xtating. Ekran baribir xiralashishi mumkin."
    },
    credentials: {
      pasteKey: 'Kalitni joylashtirish',
      pasteLabelKey: label => `${label} kalitini joylashtirish`,
      optional: 'Ixtiyoriy',
      enterValueFirst: 'Avval qiymat kiriting.',
      couldNotSave: "Ma'lumotlarni saqlab bo'lmadi.",
      remove: "O'chirish",
      getKey: 'Kalit olish',
      saving: 'Saqlanmoqda'
    },
    envActions: {
      actionsFor: label => `${label} uchun harakatlar`,
      credentialActions: "Ma'lumotlar harakatlari",
      manageInKeys: 'API kalitlarida boshqarish',
      docs: 'Hujjatlar',
      hideValue: 'Qiymatni yashirish',
      revealValue: "Qiymatni ko'rsatish",
      replace: 'Almashtirish',
      set: 'Belgilash',
      clear: 'Tozalash'
    },
    model: {
      loading: 'Model sozlamalari yuklanmoqda...',
      appliesDesc:
        'Yangi seanslarga qo‘llanadi. Joriy suhbat modelini darhol almashtirish uchun xabar yozish maydonidagi model tanlagichdan foydalaning.',
      provider: 'Provayder',
      model: 'Model',
      applying: 'Qo‘llanmoqda...',
      defaultsLabel: 'Standart sozlamalar',
      reasoning: 'Mulohaza yuritish',
      reasoningOff: 'O‘chirilgan',
      defaultsFailed: 'Standart model sozlamalarini saqlab bo‘lmadi',
      auxiliaryTitle: 'Yordamchi modellar',
      resetAllToMain: 'Barchasini asosiy modelga qaytarish',
      auxiliaryDesc:
        'Yordamchi vazifalar odatda asosiy modelda bajariladi. Buni o‘zgartirish uchun vazifaga alohida model tayinlang.',
      setToMain: 'Asosiy modelga o‘rnatish',
      change: 'O‘zgartirish',
      autoUseMain: 'avtomatik · asosiy modeldan foydalanish',
      providerDefault: '(provayder standarti)',
      fallbackAdd: 'Zaxira model qo‘shish',
      fallbackEmpty: 'Zaxira modellar yo‘q — standart model ishlamay qolmaguncha undan foydalaniladi.',
      notInCatalog: 'bu provayderning modellar ro‘yxatida yo‘q — so‘rovlar zaxira modelga yo‘naltirilishi mumkin.',
      tasks: {
        vision: {
          label: 'Tasvirni anglash',
          hint: 'Tasvir tahlili'
        },
        web_extract: {
          label: 'Vebdan ajratib olish',
          hint: 'Sahifani qisqacha bayon qilish'
        },
        compression: {
          label: 'Siqish',
          hint: 'Kontekstni ixchamlash'
        },
        skills_hub: {
          label: 'Ko‘nikmalar markazi',
          hint: 'Ko‘nikmalarni qidirish'
        },
        approval: {
          label: 'Tasdiqlash',
          hint: 'Aqlli avtomatik tasdiqlash'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP vositalarini yo‘naltirish'
        },
        title_generation: {
          label: 'Sarlavha yaratish',
          hint: 'Seans sarlavhalari'
        },
        curator: {
          label: 'Saralovchi',
          hint: 'Ko‘nikmalardan foydalanish tahlili'
        }
      },
      moaDesc:
        'Mixture of Agents provayderi ostida model sifatida ko‘rinadigan nomlangan presetlarni sozlang. Agregator amaldagi model — u vositalar siklidagi har bir qadamni bajaradi va ishga tushirish xarajatining katta qismi uning provayderiga hisoblanadi.',
      staleAux: (count, names, provider) =>
        `${count} yordamchi vazifa${count === 1 ? '' : 's'} (${names}) hali ham ${provider}da ishlaydi, asosiy modelingizda emas.`,
      otherProviders: 'boshqa provayderlar',
      setDefault: 'Standart qilib belgilash',
      addPreset: 'Preset qo‘shish',
      addReference: 'Referens model qo‘shish',
      aggregator: 'Agregator'
    },
    customEndpoints: {
      title: 'Maxsus endpointlar',
      delete: 'Endpointni o‘chirish',
      emptyTitle: 'Maxsus endpointlar yo‘q',
      emptyDesc: 'Quyida OpenAI bilan mos endpoint qo‘shing.',
      providerId: 'Provayder ID',
      endpointUrl: 'So‘nggi nuqta URL manzili',
      defaultModel: 'Standart model',
      apiKey: 'API kaliti',
      useForNewChats: 'Yangi suhbatlar uchun ishlatish',
      discover: 'Modellarni kashf etish',
      newEndpoint: 'Yangi endpoint'
    },
    computerUse: {
      checking: 'Computer Use holati tekshirilmoqda…',
      installHint: "Ushbu mashinani boshqarish uchun quyidagi cua-driver backend'ini o'rnating.",
      screenRecording: 'Ekran yozish',
      driverHealth: 'Drayver holati',
      ready: "Computer Use tayyor. Agentdan ilovani suratga olish va atrofda bosishni so'rang."
    },
    uninstall: {
      dangerZone: 'Xavfli zona',
      confirm: "O'chirishni tasdiqlash",
      action: "OpenAmer'ni o'chirish",
      guiTitle: "Faqat Chat GUI'ni o'chirish",
      guiDesc: 'Ushbu desktop ilovani olib tashlang. OpenAmer agent, sozlamalaringiz va suhbatlaringiz saqlanadi.',
      guiConsequence: "desktop Chat GUI (ushbu ilova va uning ma'lumotlari)",
      liteTitle: "GUI + agent'ni o'chirish, ma'lumotlarimni saqlash",
      liteDesc:
        "Ilova va OpenAmer agent'ini olib tashlang, lekin qayta o'rnatish uchun sozlamalar, suhbatlar va maxfiy kalitlarni saqlang.",
      liteConsequence: 'Chat GUI va OpenAmer agent (sozlamalar, suhbatlar va maxfiy kalitlar saqlanadi)',
      fullTitle: "Hammasini o'chirish",
      fullDesc:
        "Ilova, agent va barcha foydalanuvchi ma'lumotlari — sozlamalar, suhbatlar, rejalashtirilgan vazifalar, maxfiy kalitlar, loglar — olib tashlang.",
      fullConsequence:
        'HAMMASI — Chat GUI, OpenAmer agent va barcha sozlamalaringiz, suhbatlaringiz, maxfiy kalitlaringiz hamda loglaringiz'
    },
    billingUi: {
      threshold: 'Chegara',
      thresholdAria: "Avtomatik to'ldirish chegarasi",
      reloadTo: 'Qayta yuklash miqdori',
      reloadToAria: "Avtomatik to'ldirish uchun qayta yuklash miqdori",
      turnOffQuestion: 'Avtomatik to‘ldirish o‘chirilsinmi?',
      turnOff: 'O‘chirish',
      disable: 'Faolsizlantirish',
      openVerification: 'Tasdiqlash sahifasini ochish',
      dismiss: 'Yopish',
      waiting: 'Tasdiqlash havolasi kutilmoqda…',
      verifyToContinue: 'Davom etish uchun tasdiqlang',
      openPortal: 'Portalni ochish',
      currentPlan: 'Joriy tarif',
      scheduled: 'Rejalashtirilgan',
      downgrade: 'Tarifni pasaytirish',
      backToBilling: 'To‘lovlarga qaytish',
      plans: 'Tariflar',
      noPlans: 'Hozircha almashtirish uchun tariflar mavjud emas.',
      tryAgain: 'Qayta urinib ko‘ring'
    },
    memoryProvider: {
      loadFailed: error => `Xotira provayderi sozlamalari yuklanmadi: ${error}`,
      retry: 'Qayta urinish',
      loading: 'Xotira provayderi sozlamalari yuklanmoqda...',
      settingsTitle: label => `${label} sozlamalari`,
      pillSet: label => `${label} o‘rnatilgan`,
      pillUnset: label => `${label} o‘rnatilmagan`,
      fullConfig: 'To‘liq konfiguratsiya…'
    }
  },
  notifications: {
    region: 'Bildirishnomalar',
    hide: 'Yashirish',
    show: "Ko'rsatish",
    clearAll: 'Hammasini tozalash',
    dismiss: 'Bildirishnomani rad etish',
    details: 'Tafsilotlar',
    copyDetail: 'Tafsilotni nusxalash',
    copyDetailFailed: "Bildirishnoma tafsilotini nusxalab bo'lmadi",
    backendOutOfDateTitle: 'Backend yangilanmagan',
    backendOutOfDateMessage:
      "OpenAmer backendingiz desktop versiyasidan eski va to'g'ri ishlamasligi mumkin. Moslashtirish uchun yangilang.",
    installMethodUnsupportedTitle: "Qo'llab-quvvatlanmaydigan o'rnatish usuli",
    updateOpenAmer: "OpenAmer'ni yangilash",
    updateReadyTitle: 'Yangilanish tayyor',
    seeWhatsNew: "Yangi nimalarni ko'rish",
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT uchun ELEVENLABS_API_KEY kerak.',
      elevenLabsRejectedKey: 'ElevenLabs API kalitni rad etdi (401).',
      gatewayAuthFailed: 'Gateway autentifikatsiyasi amalga oshmadi — API_SERVER_KEY ni tekshiring.',
      methodNotAllowed:
        "Desktop backend so'rovni rad etdi (405 Usul ruxsat etilmagan). OpenAmer Desktop'ni qayta ishga tushirib ko'ring.",
      microphonePermission: 'Mikrofonga ruxsat berilmadi.',
      openaiRejectedApiKey: 'OpenAI API kalitni rad etdi.',
      openaiTtsNeedsKey: 'OpenAI TTS uchun VOICE_TOOLS_OPENAI_KEY yoki OPENAI_API_KEY kerak.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API kalitini rad etdi (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Ovoz rejimidan foydalanish uchun nutqdan matnga aylantirishni sozlang.',
      couldNotStartSession: "Ovoz sessiyasini boshlab bo'lmadi",
      microphoneAccessDenied: 'Mikrofonga kirish rad etildi.',
      microphoneConstraintsUnsupported: "Bu qurilma mikrofon cheklovlarini qo'llab-quvvatlamaydi.",
      microphoneFailed: 'Mikrofon ishlamadi',
      microphoneInUse: 'Mikrofon boshqa dastur tomonidan allaqachon ishlatilmoqda.',
      microphonePermissionDenied: 'Mikrofonga ruxsat berilmadi.',
      microphoneStartFailed: "Mikrofon yozuvini boshlab bo'lmadi.",
      microphoneUnsupported: "Bu ish vaqti muhitida mikrofon yozuvi qo'llab-quvvatlanmaydi.",
      noMicrophone: 'Mikrofon topilmadi.',
      noSpeechDetected: 'Nutq aniqlanmadi',
      playbackFailed: 'Ovozni ijro etish amalga oshmadi',
      recordingFailed: 'Ovoz yozuvi amalga oshmadi',
      transcriptionFailed: 'Ovozni matnga aylantirish amalga oshmadi',
      transcriptionUnavailable: 'Ovozli transkripsiya hali mavjud emas.',
      tryRecordingAgain: 'Qayta yozib ko‘ring.',
      unavailable: 'Ovoz mavjud emas'
    },
    native: {
      approvalTitle: 'Tasdiqlash talab qilinadi',
      approveAction: 'Tasdiqlash',
      rejectAction: 'Rad etish',
      inputTitle: 'Kiritish talab qilinadi',
      inputBody: 'OpenAmer javobingizni kutmoqda.',
      turnDoneTitle: 'OpenAmer tugadi',
      turnDoneBody: 'Javob tayyor.',
      turnErrorTitle: 'Navbat muvaffaqiyatsiz bo‘ldi',
      backgroundDoneTitle: 'Orqa fonda vazifa tugadi',
      backgroundFailedTitle: 'Orqa fonda vazifa muvaffaqiyatsiz bo‘ldi',
      creditsTitle: 'Kredilar'
    },
    more: count => `Yana ${count} ta ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ta yangi o‘zgarish${count === 1 ? '' : 's'} mavjud.`
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'Foydalanish paneli',
        detail: 'Token, xarajat va ko‘nikma faoliyati'
      },
      system: {
        title: 'Tizim paneli',
        detail: 'Gateway holati, jurnallar, qayta ishga tushirish/yangilash'
      },
      sessions: {
        title: 'Sessiyalar paneli',
        detail: 'Sessiyalarni qidirish, yopishtirish va boshqarish'
      }
    },
    providerNavigate: 'Yandexirish',
    providerSessions: 'Seanslar',
    refresh: 'Yangilash',
    refreshing: 'Yangilanmoqda...',
    noResults: 'Mos natijalar topilmadi.',
    pinSession: 'Seansni belgilash',
    unpinSession: 'Seans belgini olib tashlash',
    exportSession: 'Seansni eksport qilish',
    deleteSession: 'Seansni o‘chirish',
    noSessions: 'Hali seanslar yo‘q.',
    gatewayRunning: 'Xabarlash gatewayi ishlayapti',
    gatewayStopped: 'Xabarlash gatewayi to‘xtatilgan',
    restartGateway: 'Gatewayni qayta ishga tushirish',
    gatewayRestartFailed: 'Gatewayni qayta ishga tushirish failed.',
    updateOpenAmer: "OpenAmer'ni yangilash",
    actionRunning: 'ishlayapti',
    actionDone: 'bajarildi',
    actionStartedWaiting: 'Harakat boshlandi, holat kutilmoqda...',
    loadingStatus: 'Holat yuklanmoqda...',
    recentLogs: 'So‘nggi loglar',
    noLogs: 'Hali loglar yuklanmagan.',
    statSessions: 'Seanslar',
    statApiCalls: 'API chaqiruvlari',
    statTokens: 'Kirish/chiqish tokenlari',
    statCost: 'Taxminiy xarajat',
    loadingUsage: 'Foydalanish yuklanmoqda...',
    retry: 'Qayta urinish',
    dailyTokens: 'Kunlik tokenlar',
    input: 'kirish',
    output: 'chiqish',
    noDailyActivity: 'Kunlik faoliyat yo‘q.',
    topModels: 'Eng ko‘p ishlatilgan modellar',
    noModelUsage: 'Hali model foydalanuvi yo‘q.',
    topSkills: 'Eng ko‘p ishlatilgan ko‘nikmalar',
    noSkillActivity: 'Hali ko‘nikma faoliyati yo‘q.',
    logFile: 'Log fayli',
    logLevel: 'Daraja',
    close: 'Buyruq markazini yopish',
    paletteTitle: 'Buyruq palitrasi',
    back: 'Orqaga',
    searchPlaceholder: 'Sessiyalar, ko‘rinishlar va harakatlarni qidirish',
    goTo: 'Boshqa',
    actionFailed: 'muvaffaqiyatsiz',
    logSearchPlaceholder: 'Jurnal satrlarini filtrlash...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Doctorni ishga tushirish',
      doctorDesc: "O'rnatish, konfiguratsiya va provayderlarni sog'liq tekshiruvi",
      securityAudit: 'Xavfsizlik auditi',
      securityAuditDesc: "Xavfli sozlamalar uchun konfiguratsiya va ko'nikmalarni skanerlash",
      backup: 'Zaxira nusxa yaratish',
      backupDesc: "Konfiguratsiya, xotiralar, ko'nikmalar va sessiyalarni zip qilish",
      debugShare: 'Debug ulashish',
      debugShareDesc:
        "Tahrirlangan hisobot + jurnallarni yuklang, ulashish havolalarini oling (6 soatda avtomatik o'chadi)",
      debugShareRunning: 'Debug hisoboti yuklanmoqda...',
      debugShareLinks: 'Ulashish havolalari',
      debugShareFailed: 'Debug ulashish muvaffaqiyatsiz',
      copyLink: 'Havolani nusxalash',
      linkCopied: 'Havola nusxalandi',
      curator: "Ko'nikmalar kuratori",
      curatorDesc: "Eskirgan agent yaratgan ko'nikmalarni arxivlaydigan fon tekshiruvi",
      curatorPaused: "To'xtatilgan",
      curatorActive: 'Faol',
      curatorDisabled: "O'chirilgan",
      curatorNeverRan: 'Hech qachon ishlamagan',
      pause: "To'xtatish",
      resume: 'Davom ettirish',
      runNow: 'Hozir ishga tushirish',
      memoryData: "Xotira ma'lumotlari",
      memoryDataDesc: "Har bir sessiyaga kiritilgan o'rnatilgan xotira fayllari",
      builtinMemory: "o'rnatilgan",
      memoryFile: 'Agent xotirasi (MEMORY.md)',
      userFile: 'Foydalanuvchi profili (USER.md)',
      empty: "bo'sh",
      resetMemory: 'Xotirani tiklash',
      resetUser: 'Profilni tiklash',
      resetAll: 'Ikkalasini tiklash',
      resetFailed: 'Xotirani tiklash muvaffaqiyatsiz',
      running: 'Ishlamoqda...',
      viewLog: 'Harakatlar jurnali',
      curatorLastRun: when => `Oxirgi ishga tushirish ${when}`,
      memoryProvider: name => `Faol provayder: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target}ni o'chirish? Bu amaliyotni bekor qilish mumkin emas.`,
      resetDone: files => `${files} o'chirildi.`,
      actionStarted: name => `${name} ishga tushdi — jurnal kuzatilmoqda...`,
      actionFailed: name => `${name} ishga tushmadi`
    },
    goToSession: "Sessiyaga o'tish",
    branches: 'Tarmoqlar',
    commands: 'Buyruqlar',
    startInBranch: branch => `${branch} da yangi suhbat`,
    commandCenter: 'Boshqaruv markazi',
    appearance: "Tashqi ko'rinish",
    settings: 'Sozlamalar',
    changeTheme: "Mavzuni o'zgartirish",
    changeColorMode: "Rang rejimini o'zgartirish…",
    pets: {
      title: 'Uy hayvonlari',
      placeholder: 'Uy hayvonlarini qidirish…',
      loading: 'Petdex galereyasi yuklanmoqda…',
      error: "Petdex galereyasiga ulanib bo'lmadi.",
      staleBackend:
        'Uy hayvonlaridan foydalanish uchun OpenAmer dasturini qayta ishga tushiring — backend ushbu funksiyadan oldin yaratilgan.',
      empty: "Mos keladigan uy hayvonlari yo'q.",
      turnOff: "O'chirish",
      turnOn: 'Yoqish',
      installed: "O'rnatilgan",
      generatedTag: 'Yaratilgan',
      adoptFailed: "Ushbu uy hayvonini asrab olib bo'lmadi.",
      toggleFailed: "Uy hayvonini yoqib/o'chirib bo'lmadi.",
      noneAvailable: "Uy hayvonlari mavjud emas — o'rnatish uchun quyidagilardan birini tanlang."
    },
    generatePet: {
      title: 'Uy hayvonini yaratish',
      placeholder: 'Yaratiladigan uy hayvonini tasvirlang…',
      promptHint: "Tavsifni yozing, so'ngra to'rtta ko'rinishni loyihalashtirish uchun Enter tugmasini bosing.",
      readyHint: "Tavsifingiz asosida to'rtta ko'rinishni loyihalashtirish uchun Enter tugmasini bosing.",
      generate: 'Yaratish',
      generating: 'Yaratilmoqda…',
      retry: 'Qayta urinish',
      hatch: 'Chiqarish',
      spawning: 'Yaratilmoqda…',
      hatching: 'Uy hayvoningiz tuxumdan chiqmoqda…',
      hatchingSub: 'Uni hayotga qaytarmoqda…',
      hatched: 'U tuxumdan chiqdi!',
      hatchRow: (_state, done, total) => `${done} / ${total} kadr chizilmoqda…`,
      hatchComposing: "Yig'ilmoqda…",
      hatchSaving: 'Yaqin qoldi…',
      namePlaceholder: "Uy hayvoningizga ism qo'ying",
      staleBackend: 'Uy hayvonlarini yaratish uchun OpenAmer dasturini yangilang.',
      backgroundHint: 'Buni yopishingiz mumkin — ish yakunlanganda OpenAmer sizga xabar beradi.',
      slowProviderHint: 'Bu bir necha daqiqa vaqt olishi mumkin',
      remix: 'Remiks',
      remixConfirmTitle: "Ushbu ko'rinishni remix qilish?",
      remixConfirmBody:
        "Bu, bu birini boshlang'ich nuqta sifatida ishlatib, yangi taslaklar to'plamini yaratadi. Bir necha daqiqa davom etishi mumkin.",
      genericError: "Generatsiya amalga oshmadi — qayta urinib ko'ring yoki taklifni tanlang.",
      referenceImageTooLarge: "Noma'lum rasm juda katta. 16 MB dan kichik rasmni ishlating.",
      referenceImageInvalid: "Ushbu ma'lumotni o'qib bo'lmadi. PNG, JPG, WebP yoki GIF formatini sinab ko'ring.",
      adopt: 'Qabul qilish',
      startOver: 'Yangi boshlash'
    },
    installTheme: {
      title: "Mavzuni o'rnatish…",
      pageTitle: "Mavzuni o'rnatish",
      placeholder: "VS Code Marketplace'da qidirish…",
      loading: "Marketplace'da qidirilmoqda…",
      error: "Marketplace'ga ulana olmadik.",
      empty: 'Mos keluvchi mavzular topilmadi.',
      install: 'O‘rnatish',
      installing: "O'rnatilmoqda…",
      installed: "O'rnatildi",
      installs: count => `${count} ta o‘rnatish`
    },
    settingsFields: 'Sozlamalar maydonlari',
    mcpServers: 'MCP serverlari',
    archivedChats: 'Arxivlangan suhbatlar',
    sections: {
      maintenance: 'Texnik xizmat',
      sessions: 'Sessiyalar',
      system: 'Tizim',
      usage: 'Ishlatish'
    },
    sectionDescriptions: {
      maintenance: "Diagnostika, zaxira nusxalar, kurator va xotira ma'lumotlari",
      sessions: 'Sessiyalarni qidirish va boshqarish',
      system: 'Holat, jurnal va tizim harakatlari',
      usage: "Token, xarajat va ko'nikma faolligi vaqt o'tishi bilan"
    },
    nav: {
      newChat: {
        title: 'Yangi sessiya',
        detail: 'Yangi sessiyani boshlang'
      },
      settings: {
        title: 'Sozlamalar',
        detail: 'OpenAmer ish stoli konfiguratsiyasi'
      },
      skills: {
        title: 'Qobiliyatlar',
        detail: "Ko'nikmalar, asboblar va MCP serverlari"
      },
      messaging: {
        title: 'Xabarlar',
        detail: 'Telegram, Slack, Discord va boshqalarni sozlash'
      },
      artifacts: {
        title: 'Artefaktlar',
        detail: "Yaratilgan chiqishlarni ko'rib chiqish"
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Faol sessiyalar ${count}`,
    days: count => `${count}kun`,
    actualCost: cost => `haqiqiy ${cost}`,
    noUsage: period => `Oxirgi ${period} kun ichida foydalanish yo'q.`,
    actions: count => `${count} amal`
  },
  skills: {
    skillArchivedTitle: "Ko'nikma arxivlandi",
    skillArchivedMessage: '`openamer curator restore` orqali tiklanadi.',
    hub: {
      searchPlaceholder: "Ko'nikma markazida qidiruv",
      search: 'Qidirish',
      searching: 'Qidirilmoqda...',
      connectingHubs: "Ko'nikma markazlariga ulanmoqda...",
      connectedHubs: 'Ulangan markazlar:',
      featured: "Tavsiya etilgan ko'nikmalar",
      landingHint:
        "O'rnatiladigan ko'nikmalarni rasmiy indeks, GitHub va jamoa manbalaridan ko'rish uchun markazda qidiring.",
      noResults: "Markazda mos ko'nikmalar topilmadi.",
      installed: "O'rnatilgan",
      install: "O'rnatish",
      installing: "O'rnatilmoqda...",
      uninstall: "O'chirish",
      uninstalling: "O'chirilmoqda...",
      updateAll: "O'rnatilganini yangilash",
      updating: 'Yangilanmoqda...',
      preview: "Ko'rish",
      scan: 'Tekshirish',
      scanning: 'Tekshirilmoqda...',
      close: 'Yopish',
      files: 'Fayllar',
      noReadme: "Bu ko'nikmaning `SKILL.md` ko'rinishi yo'q.",
      trust: {
        builtin: 'ichki',
        trusted: 'ishonchli',
        community: 'jamoa'
      },
      verdictSafe: 'Xavfsiz',
      verdictCaution: 'Ehtiyotlik',
      verdictDangerous: 'Xavfli',
      policyAllow: "O'rnatishga ruxsat berilgan",
      policyAsk: "O'rnatishdan oldin ko'rib chiqing",
      policyBlock: "Siyosat tufayli o'rnatishga to'sqinlik qilindi",
      noFindings: 'Xavfsizlik muammolari topilmadi.',
      updateStarted: "O'rnatilgan ko'nikmalar yangilanmoqda...",
      actionFailed: "Ko'nikma harakati bajarilmadi",
      actionLog: 'Harakatlar jurnali',
      loadFailed: "Ko'nikma markazini yuklab bo'lmadi",
      previewFailed: "Ko'nikmani ko'rib bo'lmadi",
      scanFailed: "Xavfsizlik tekshiruvini bajarib bo'lmadi",
      searchFailed: "Markazda qidiruvni bajarib bo'lmadi",
      resultCount: (count, ms) => `${count} natija${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Vaqt tugadi: ${sources}`,
      findings: count => `${count} topilma${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} o'rnatilmoqda...`,
      uninstallStarted: name => `${name} o'chirilmoqda...`
    },
    archive: 'Arxiv',
    tabSkills: 'Ko‘nikmalar',
    tabToolsets: 'Asboblar',
    tabMcp: 'MCP',
    tabHub: "Hub-ni ko'rish",
    all: 'Hammasi',
    searchSkills: "Ko'nikmalarni qidirish...",
    searchToolsets: 'Asboblarni qidirish...',
    refresh: "Ko'nikmalarni yangilash",
    refreshing: "Ko'nikmalar yangilanmoqda",
    loading: 'Imkoniyatlar yuklanmoqda...',
    noSkillsTitle: "Ko'nikmalar topilmadi",
    noSkillsDesc: "Kengroq qidiruvni yoki boshqa kategoriyani sinab ko'ring.",
    noToolsetsTitle: "Asboblar to'plami topilmadi",
    noToolsetsDesc: "Kengroq qidiruv so'rovini sinab ko'ring.",
    noDescription: "Tavsif yo'q.",
    configured: 'Sozlangan',
    needsKeys: 'Kalitlar kerak',
    visionModelHint:
      "Vision sizning yordamchi model konfiguratsiyangizdan foydalanadi — tasvir bilan ishlay oladigan model u yerda tanlanadi, bu yerda provayder bo'yicha emas.",
    visionModelLink: "Vision modelini Sozlamalar → Modellar bo'limida tanlang",
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} asboblar to‘plami yoqilgan`,
    configureToolset: label => `${label} ni sozlash`,
    toggleToolset: label => `${label} asboblar to'plamini yoqish/o'chirish`,
    skillsLoadFailed: "Ko'nikmalarni yuklashda xatolik",
    toolsetsRefreshFailed: "Asboblar to'plamini yangilashda xatolik",
    skillEnabled: "Ko'nikma yoqildi",
    skillDisabled: "Ko'nikma o'chirildi",
    toolsetEnabled: "Asboblar to'plami yoqildi",
    toolsetDisabled: "Asboblar to'plami o'chirildi",
    appliesToNewSessions: name => `${name} yangi sessiyalarga qo‘llanadi.`,
    failedToUpdate: name => `${name} ni yangilashda xatolik`,
    sortMostUsed: "Eng ko'p ishlatiladigan",
    sortAlpha: 'A–Z',
    sortMostUsedDesc: "↓ Eng ko'p ishlatiladigan",
    sortLeastUsedAsc: '↑ Eng kam ishlatiladigan',
    enableAll: 'Hammasini yoqish',
    disableAll: "Hammasini o'chirish",
    disableUnused: "Ishlatilmayanlarni o'chirish",
    bulkUpdated: count => `Yangi sessiyalar uchun ${count} ${count === 1 ? 'item' : 'items'} yangilandi.`,
    bulkNoChange: "O'zgartiradigan narsa yo'q.",
    usageCount: count => `ishlatilgan ${count}×`,
    provenance: {
      agent: "O'rganilgan",
      bundled: "O'rnatilgan",
      hub: 'Markaz'
    },
    emptyNoneFound: noun => `${noun} topilmadi`,
    emptyNothingMatches: query => `“${query}” ga mos keladigan narsa yo'q.`,
    emptyNoneAvailable: noun => `${noun} hali mavjud emas.`,
    changesApplyNewSessions: "O'zgarishlar yangi sessiyalarga ta'sir qiladi.",
    skillUpdated: "Ko'nikma yangilandi",
    edit: 'Tahrirlash',
    tabPlugins: 'Plaginlar',
    searchPlugins: 'Plaginlarni qidirish...',
    pluginsCount: n => `${n} plagin`,
    pluginsEmptyTitle: 'Plaginlar topilmadi',
    pluginsEmptyDesc:
      "Yuqoridagi Git repozitoriyasidan birini o'rnating — agent plaginlari yoqilguncha faol bo'lmaydi.",
    pluginsNoMatch: 'Qidiruvga mos plagin topilmadi',
    pluginsLoadFailed: "Plaginlarni yuklab bo'lmadi",
    pluginsInstall: 'O‘rnatish',
    pluginsInstallOk: name => `"${name}" plagini o'rnatish yakunlandi`,
    pluginsInstallFailed: "O'rnatish muvaffaqiyatsiz tugadi",
    pluginsInstallPlaceholder: 'egasi/repo yoki https://github.com/egasi/repo',
    pluginsRescan: 'Qayta skanerlash',
    pluginsRescanFailed: 'Qayta skanerlash muvaffaqiyatsiz tugadi',
    pluginsStatusDisabled: "o'chirilgan",
    pluginsStatusEnabled: 'yoqilgan',
    pluginsSearchFailed: 'GitHub qidiruvi muvaffaqiyatsiz tugadi',
    pluginsDiscoverAction: query => `GitHub-dan "${query}" ni qidirish`,
    pluginsDiscoverResults: (n, query) => `${n} ta repozitoriy "${query}" uchun openamer-plugin tegi bilan belgilangan`,
    pluginsDiscoverEmpty: query =>
      `GitHub-da "${query}" bo'yicha hech narsa topilmadi — qidiruv faqat openamer-plugin mavzusiga ega repozitoriyalarni topadi va avtorizatsiyasiz GitHub qidiruvi cheklangan. Buning o'rniga yuqoriga aniq egasi/repo manzilini kiriting.`,
    pluginsStatusInactive: 'nofaol',
    pluginsToggleFailed: "Plagin holatini o'zgartirib bo'lmadi"
  },
  cron: {
    days: {
      '0': 'Yakshanba',
      '1': 'Dushanba',
      '2': 'Seshanba',
      '3': 'Chorshanba',
      '4': 'Payshanba',
      '5': 'Juma',
      '6': 'Shanba',
      '7': 'Yakshanba'
    },
    topOfHour: 'Har soatning boshida',
    newCron: 'Yangi cron',
    emptyDescNew:
      "Cron ifodasi bo'yicha ishga tushirish uchun promptni rejalashtiring. OpenAmer uni ishga tushiradi va natijalarni tanlagan manzilingizga yuboradi.",
    emptyDescSearch: "Broader qidiruv so'rovini sinab ko'ring.",
    emptyTitleNew: "Hali rejalashtirilgan vazifalar yo'q",
    emptyTitleSearch: "Mosliklar yo'q",
    last: 'Oxirgisi:',
    next: 'Keyingisi:',
    noRuns: 'Hali ishga tushirilmagan',
    manage: 'Boshqarish',
    showRuns: "Ishga tushirishlarni ko'rsatish",
    hideRuns: 'Ishga tushirishlarni yashirish',
    runHistory: 'Ishga tushirish tarixi',
    actionsTitle: 'Cron vazifalari amallari',
    resume: 'Cronni davom ettirish',
    pause: "Cronni vaqtincha to'xtatish",
    resumeTitle: 'Davom ettirish',
    pauseTitle: "To'xtatish",
    triggerNow: 'Hozir ishga tushirish',
    edit: 'Crontni tahrirlash',
    deleteTitle: "Cron vazifasi o'chirilsinmi?",
    deleteDescPrefix: 'Bu',
    deleteDescSuffix: "doimiy olib tashlaydi. U darhol ishga tushirilishdan to'xtaydi.",
    deleting: "O'chirilmoqda...",
    resumed: 'Cron davom ettirildi',
    paused: "Cron to'xtatildi",
    triggered: 'Cron ishga tushirildi',
    deleted: "Cron o'chirildi",
    created: 'Cron yaratildi',
    updated: 'Cron yangilandi',
    failedLoad: "Cron vazifalarini yuklab bo'lmadi",
    failedUpdate: "Cron vazifasini yangilab bo'lmadi",
    failedTrigger: "Cron vazifasini ishga tushirib bo'lmadi",
    failedDelete: "Cron vazifasini o'chirib bo'lmadi",
    close: 'Cron-ni yopish',
    title: 'Rejalashtirilgan vazifalar',
    search: 'Cron vazifalarini qidirish...',
    loading: 'Cron vazifalari yuklanmoqda...',
    states: {
      enabled: 'yoqilgan',
      scheduled: 'rejalashtirilgan',
      running: 'ishlab turibdi',
      paused: 'to‘xtatilgan',
      disabled: 'o‘chirilgan',
      error: 'xato',
      completed: 'bajarildi'
    },
    deliveryLabels: {
      local: 'Ushbu kompyuter',
      email: 'Elektron pochta',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Kunlik',
      weekdays: 'Ish kunlari',
      weekly: 'Haftalik',
      monthly: 'Oylik',
      hourly: 'Soatlik',
      'every-15-minutes': 'Har 15 daqiqada',
      custom: 'Maxsus'
    },
    scheduleHints: {
      daily: 'Har kuni soat 9:00 da',
      weekdays: 'Dushanbadan juma gacha soat 9:00 da',
      weekly: 'Har dushanba soat 9:00 da',
      monthly: 'Har oyning birinchi kuni soat 9:00 da',
      hourly: 'Har soatning boshida',
      'every-15-minutes': 'Har 15 daqiqada',
      custom: 'Cron sintaksisi yoki tabiiy til'
    },
    failedSave: 'Cron ishini saqlash muvaffaqiyatsiz',
    editTitle: 'Cron ishini tahrirlash',
    createTitle: 'Yangi cron işi',
    editDesc:
      "Jadval, so'rov yoki yetkazib berish maqsadini yangilang. O'zgarishlar keyingi ishga tushirishda qo'llaniladi.",
    createDesc:
      'So\'rovni avtomatik ravishda ishga tushirishni rejalashtiring. Cron sintaksisini yoki "har 15 daqiqa" kabi tabiiy iborani ishlating.',
    nameLabel: 'Nomi',
    namePlaceholder: 'Ertalabki xulosalar',
    promptLabel: "So'rov",
    promptPlaceholder:
      "O'qilmagan Slack mavzularimni qisqacha bayon qiling va eng yaxshi 5 ni elektron pochta orqali yuboring...",
    frequencyLabel: 'Frekans',
    deliverLabel: 'Yetkazib berish',
    deliverNeedsHomeChannel: 'Avval uy kanalini belgilang',
    modelDefault: 'Standart (global model)',
    customScheduleLabel: 'Maxsus jadval',
    customPlaceholder: '0 9 * * * yoki ish kunlari 9:00 da',
    customHint: 'Cron ifodasi, yoki "har soat" yoki "ish kunlari 9:00 da" kabi iboralar.',
    optional: 'Ixtiyoriy',
    promptRequired: "So'rov talab qilinadi.",
    promptScheduleRequired: "So'rov va jadval talab qilinadi.",
    scheduleRequired: 'Jadval talab qilinadi.',
    scriptOnlyEditHint: "Faqat skriptli ish (AI so'rov yo'q). Ish ID:",
    saveChanges: "O'zgarishlarni saqlash",
    createAction: 'Cron yaratish',
    tabs: {
      jobs: 'Ishlar',
      blueprints: 'Noktalash'
    },
    blueprints: {
      tab: 'Noktalash',
      startFrom: 'Bundan boshlang',
      custom: 'Maxsus',
      subtitle: 'Tayyor avtomatlashtirishlar',
      dialogDesc: "Tafsilotlarni to'ldiring va jadvalga qo'ying.",
      scheduleIt: "Jadvalga qo'ying",
      scheduling: "Jadvalga qo'yilmoqda...",
      scheduled: "Nokta jadvalga qo'yildi",
      loading: 'Noktalash yuklanmoqda...',
      failedLoad: "Chizmalarni yuklab bo'lmadi",
      emptyTitle: 'Chizmalar mavjud emas',
      emptyDesc: 'Bu backendda avtomatlashtirish chizmalari mavjud emas.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `kun ${value}`,
    everyDayAt: time => `Har kuni ${time} da`,
    weekdaysAt: time => `Ish kunlari ${time} da`,
    everyDayOfWeekAt: (day, time) => `Har ${day} ${time} da`,
    monthlyOnDayAt: (dayOfMonth, time) => `Har oyning ${dayOfMonth}-kuni ${time} da`,
    everyHourAt: minute => `Har soat :${minute} da`,
    actionsFor: title => `${title} uchun amallar`,
    modelLabel: 'Model',
    runOk: 'Yaxshi',
    runFailed: 'Amalga oshmadi'
  },
  profiles: {
    soulSaved: 'SOUL.md saqlandi',
    failedLoad: 'Profillarni yuklab bo‘lmadi',
    failedDelete: 'Profilni o‘chirib bo‘lmadi',
    failedCopy: 'Sozlash buyrug‘ini nusxalab bo‘lmadi',
    failedLoadSoul: 'SOUL.md faylini yuklab bo‘lmadi',
    failedSaveSoul: 'SOUL.md faylini saqlab bo‘lmadi',
    failedCreate: 'Profil yaratib bo‘lmadi',
    failedRename: 'Profilni qayta nomlab bo‘lmadi',
    deleted: "Profil o'chirildi",
    setupCopied: "Sozlash buyrug'i nusxa ko'chirildi",
    close: 'Profillarni yopish',
    nameHint: 'Kichik harflar, raqamlar, chiziqchalar va pastki chiziqchalar. Harf yoki raqamdan boshlanishi kerak.',
    title: 'Profillar',
    search: 'Profillarni qidirish...',
    loading: 'Profillar yuklanmoqda...',
    newProfile: 'Yangi profil',
    allProfiles: 'Barcha profillar',
    showAllProfiles: 'Barcha profillarni ko‘rsatish',
    manageProfiles: 'Profillarni boshqarish…',
    color: 'Rang…',
    autoColor: 'Avto',
    noProfiles: 'Hali profil yo‘q.',
    selectPrompt: 'Tafsilotlarini ko‘rish uchun profilni tanlang.',
    refresh: 'Profillarni yangilash',
    refreshing: 'Profillar yangilanmoqda',
    default: 'standart',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} ga o‘tish`,
    actionsFor: name => `${name} uchun amallar`,
    colorFor: name => `${name} uchun rang`,
    setColor: color => `Rangni belgilash ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Muhit',
    defaultBadge: 'Standart',
    rename: 'Nomini o‘zgartirish',
    renameMenu: 'Nomini o‘zgartirish…',
    editSoul: 'SOUL.md ni tahrirlash…',
    copySetup: 'Sozlamani nusxalash',
    copying: 'Nusxalanmoqda...',
    modelLabel: 'Model',
    skillsLabel: 'Ko‘nikmalar',
    notSet: 'Belgilanmagan',
    soulDesc: "Ushbu profilga singdirilgan tizim so'rovi va persona ko'rsatmalari.",
    soulOptional: 'ixtiyoriy',
    soulPlaceholder: mode => `Ushbu profil uchun tizim so'rovi / persona.
${mode} standartini saqlash uchun bo'sh qoldiring.`,
    soulPlaceholderCloned: 'klonlangan',
    soulPlaceholderEmpty: "bo'sh",
    unsavedChanges: "Saqlanmagan o'zgarishlar",
    loadingSoul: 'SOUL.md yuklanmoqda...',
    emptySoul: "SOUL.md bo'sh — persona yozishni boshlang...",
    saving: 'Saqlanmoqda...',
    saveSoul: 'SOUL.md saqlash',
    deleteTitle: "Profil o'chirilsinmi?",
    deleteDescPrefix: "Bu quyidagini o'chiradi: ",
    deleteDescMid: ' va uning ',
    deleteDescSuffix: " katalogini olib tashlang. Bu amalni qaytarib bo'lmaydi.",
    deleting: "O'chirilmoqda...",
    createDesc: "Profillar mustaqil OpenAmer muhitlari: alohida konfiguratsiya, ko'nikmalar va SOUL.md.",
    nameLabel: 'Nomi',
    cloneFrom: 'Nusxa manbasi',
    cloneFromNone: "Yo'q (bo'sh)",
    cloneFromDesc: "Tanlangan manba profildan konfiguratsiya, ko'nikmalar va SOUL.md nusxalanadi.",
    cloneFromDefault: 'Standart profildan nusxalash',
    cloneFromDefaultDesc: "Standart profilingizdan konfiguratsiya, ko'nikmalar va SOUL.md nusxalanadi.",
    invalidName: hint => `Noto'g'ri nom. ${hint}`,
    nameRequired: 'Nom kiritish shart.',
    creating: 'Yaratilmoqda...',
    createAction: 'Profil yaratish',
    renameTitle: 'Profil nomini o‘zgartirish',
    renameDescPrefix: 'Nomni o‘zgartirish profil katalogini va undagi o‘rovchi skriptlarni yangilaydi ',
    renameDescSuffix: '.',
    newNameLabel: 'Yangi nom',
    renaming: 'Nom o‘zgartirilmoqda...',
    created: 'Profil yaratildi',
    renamed: 'Profil nomi o‘zgartirildi'
  },
  statusStack: {
    coding: {
      clean: 'Tozalash',
      review: "Ko'rib chiqish",
      close: 'Yopish',
      openChanges: "O'zgarishlarni ochish",
      openFile: 'Faylni ochish',
      stage: 'Sahifalash',
      unstage: 'Sahifadan chiqarish',
      stageAll: 'Hammasini sahifalash',
      viewAsTree: "Daraxt ko'rinishida",
      viewAsList: "Ro'yxat ko'rinishida",
      revert: 'Qaytarish',
      revertAll: 'Hammasini qaytarish',
      revertConfirm:
        "Bu fayldagi o'zgarishlar bekor qilinib, u qo'mitlangan holatga tiklansinmi? Bu amalni bekor qilish mumkin emas.",
      revertAllConfirm:
        "Barcha o'zgarishlar bekor qilinib, fayllar qo'mitlangan holatga tiklansinmi? Bu amalni bekor qilish mumkin emas.",
      staged: 'Sahifalangan',
      noChanges: "O'zgarishlar yo'q",
      notRepo: 'Git ombori emas',
      noDiff: "Ko'rsatish uchun farq yo'q",
      scopeUncommitted: "Qo'mitlanmagan",
      scopeBranch: 'Tarmoq',
      scopeLastTurn: 'Oxirgi qadam',
      commit: "Qo'mitlash",
      commitAndPush: "Qo'mitlash va yuborish",
      commitPlaceholder: "Xabar (⌘↵ bilan qo'mitlash)",
      generateCommitMessage: "Qo'mit xabarini yaratish",
      stopGenerating: "Yaratishni to'xtatish",
      createPr: 'PR yaratish',
      openPr: 'PR ochish',
      ghMissing: "GitHub CLI (gh)ni o'rnatib, PR ochish uchun tizimga kiring",
      agentShip: "OpenAmer'dan PR ochishni so'rang",
      agentShipPrompt:
        "Joriy o'zgarishlarni ko'rib chiqing, ularni aniq conventional-commit xabari bilan qo'mitlang, tarmoqni yuboring va pull request oching.",
      newBranch: 'Yangi tarmoq',
      worktrees: 'Ish tarmoqlari',
      title: 'Ishchi daraxt',
      noBranch: "Tarmoq yo'q",
      detached: 'Ajratilgan',
      changed: count => `${count} o'zgargan`,
      ahead: count => `${count} oldinda`,
      behind: count => `${count} orqada`,
      branchOffFrom: base => `${base}dan yangi filial`,
      switchTo: branch => `${branch}ga o'tish`,
      switchFailed: branch => `${branch}ga o'tib bo'lmadi`
    },
    agents: 'Agentlar',
    background: count => `${count} Fon`,
    subagents: count => `${count} Yordamchi agent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Vazifalar ${done}/${total}`,
    running: 'Ishlamoqda',
    stop: "To'xtatish",
    dismiss: 'Yopish',
    exit: code => `Chiqish ${code}`
  },
  updates: {
    stages: {
      idle: 'Tayyorlanmoqda…',
      prepare: 'Tayyorlanmoqda…',
      fetch: 'Yuklab olinmoqda…',
      pull: 'Deyarli tayyor…',
      pydeps: 'Yakunlanmoqda…',
      update: 'OpenAmer yangilanmoqda…',
      rebuild: 'Desktop ilova qayta qurilmoqda…',
      restart: 'OpenAmer qayta ishga tushirilmoqda…',
      done: 'Yangilanish yakunlandi',
      manual: 'Terminal orqali yangilash',
      guiSkew: 'Ish stolini ilovasini yangilash',
      error: "Yangilanish to'xtatildi"
    },
    copy: 'Nusxalash',
    copied: 'Nusxalandi',
    done: 'Tayyor',
    applyingBody:
      'OpenAmer yangilanishi alohida oynada davom etadi va tugagach OpenAmer avtomatik qayta ochiladi. Yangilanish davomida OpenAmer’ni o‘zingiz qayta ochmang.',
    applyingBodyBackend:
      'Masofaviy backend yangilanyapti va qayta ishga tushadi. Qaytganda OpenAmer avtomatik qayta ulanadi.',
    applyingClose: 'Bu oyna yangilanish davomida yopiladi, keyin OpenAmer o‘z-o‘zidan qayta ochiladi.',
    errorTitle: 'Yangilanish tugamadi',
    errorBody: 'Xavot yo‘q — hech narsa yo‘qolmadi. Endi yana urinish mumkin.',
    notNow: 'Hozir emas',
    applyStatus: {
      preparing: 'Backend yangilanmoqda…',
      pulling: 'Backend yangilanmoqda…',
      restarting: 'Yangilanishni yuklash uchun backend qayta ishga tushmoqda…',
      notAvailable: 'Bu backend uchun yangilanish mavjud emas.',
      failed: 'Backend yangilanishida xatolik yuz berdi.',
      noReturn:
        'Backend qayta onlayn holatga kirmadi. Yangilanish tugagan bo‘lishi mumkin — backend hostini tekshiring.'
    },
    appErrors: {
      updateLocked:
        'Yangilanish bekor qilindi: boshqa OpenAmer oynasi yoki openamer ishlayotgan terminal ushbu o‘rnatishni band qilib turibdi. Uni yopib, qayta urinib ko‘ring.',
      updateFailed: 'Yangilanish tugamadi. Xavot yo‘q — hech narsa yo‘qolmadi. Endi yana urinish mumkin.'
    },
    checking: 'Yangilanishlar qidirilmoqda…',
    checkFailedTitle: "Yangilanishlarni tekshirib bo'lmadi",
    tryAgain: "Yana urinib ko'ring",
    notAvailableTitle: 'Yangilanish mavjud emas',
    unsupportedMessage: "OpenAmerning ushbu versiyasini ilova ichidan yangilab bo'lmaydi.",
    connectionRetry: "Aloqani tekshiring va qayta urinib ko'ring.",
    latestBody: "Sizda eng so'nggi versiya o'rnatilgan.",
    latestBodyBackend: "Backend eng so'nggi versiyada ishlamoqda.",
    allSetTitle: 'Hammasi tayyor',
    availableTitle: 'Yangi yangilanish mavjud',
    availableBody: "OpenAmerning yangi versiyasi o'rnatishga tayyor.",
    availableTitleBackend: 'Backend yangilanishi mavjud',
    availableBodyBackend: "Ulangan OpenAmer backendining yangi versiyasi o'rnatishga tayyor.",
    availableBodyNoChangelog: "Yangi versiya tayyor. Ushbu o'rnatish turi uchun reliz eslatmalari mavjud emas.",
    updateNow: 'Hozir yangilash',
    maybeLater: 'Keyinroq',
    moreChanges: count => `+ ${count} ta qo‘shimcha o‘zgarish${count === 1 ? '' : 's'} kiritilgan.`,
    manualTitle: 'Terminal orqali yangilash',
    manualBody:
      "Siz OpenAmerni buyruqlar satri orqali o'rnatgansiz, shuning uchun yangilanishlar ham o'sha yerda amalga oshiriladi. Buni terminalga joylashtiring:",
    manualPickedUp: 'OpenAmer keyingi safar ishga tushirilganda yangi versiyani yuklab oladi.',
    guiSkewTitle: 'Ish stolini ilovasini yangilash',
    guiSkewBody:
      "Backend yangilandi, ammo ish stoli ilovasi paketi o'zgarmadi. Moslashtirish uchun OpenAmer ish stoli ilovasini (AppImage / .deb / .rpm) yangilang yoki qayta o'rnating."
  },
  install: {
    incompleteTokenTest: 'Ushbu gatewayni sinashdan oldin sessiya tokenini kiriting.',
    testConnection: 'Ulanishni sinab ko‘rish',
    applyRemote: 'Qo‘llab-quvvatlang va qayta ulaning',
    backToSetup: 'Orqaga',
    failedTitle: 'O‘rnatish amalga oshmadi',
    settingUpTitle: 'OpenAmer Agent sozlanmoqda',
    finishingTitle: 'Yakunlanmoqda',
    failedDesc:
      'O‘rnatish bosqichlaridan biri amalga oshmadi. Windows’da bu boshqa OpenAmer CLI yoki desktop ilovasi ishlayotgan bo‘lishi mumkin. Ishlayotgan OpenAmer ilovalarini to‘xtatib, qayta urinib ko‘ring. To‘liq matn uchun quyidagi tafsilotlarni yoki desktop jurnalini ko‘ring.',
    activeDesc:
      'Bu bir martalik sozlash. OpenAmer o‘rnatuvchisi bog‘lanishlarni yuklab olmoqda va mashinangizni sozlamoqda. Keyingi ishga tushirishlarda bu bosqich o‘tkaziladi.',
    fetchingManifest: 'O‘rnatuvchi manifesti olinmoqda...',
    error: 'Xatolik',
    hideOutput: 'O‘rnatuvchi natijasini yashirish',
    showOutput: 'O‘rnatuvchi natijasini ko‘rsatish',
    noOutput: 'Hali natija yo‘q.',
    cancelling: 'Bekor qilinmoqda...',
    cancelInstall: 'O‘rnatishni bekor qilish',
    transcriptSaved: 'To‘liq matn saqlandi:',
    copiedOutput: 'Nusxalandi!',
    copyOutput: 'Natijani nusxalash',
    reloadRetry: 'Qayta yuklab, urinib ko‘rish',
    stageStates: {
      pending: 'Kutilmoqda',
      running: 'O‘rnatilmoqda',
      succeeded: 'Tayyor',
      skipped: 'O‘tkazildi',
      failed: 'Muvaffaqiyatsiz'
    },
    oneTimeTitle: 'OpenAmer’ni bir marta o‘rnatish kerak',
    installCommand: 'O‘rnatish buyrug‘i',
    copyCommand: 'Buyruqni nusxalash',
    viewDocs: 'O‘rnatish hujjatlarini ko‘rish',
    installTo: 'Qayeriga o‘rnatiladi',
    retryAfterRun: 'Uni bajardim — qayta urinish',
    setupChoiceTitle: 'OpenAmer Desktop’ni sozlash',
    setupChoiceDesc:
      'Ushbu ilovani allaqachon ishlatayotgan OpenAmer gateway’iga ulang yoki OpenAmer’ni shu kompyuterda mahalliy o‘rnating.',
    connectExistingTitle: 'Mavjud OpenAmer’ga ulanish',
    connectExistingShort: 'Mavjudiga ulanish',
    connectExistingDesc:
      'Sessiya tokeni yoki brauzer orqali kirish bilan masofaviy backenddan foydalaning. Mahalliy o‘rnatish boshlanmaydi.',
    installLocalTitle: 'OpenAmer’ni mahalliy o‘rnatish',
    installLocalDesc:
      'OpenAmer’ni yuklab oling, Python muhitini yarating va backendni shu kompyuterda ishga tushiring.',
    localStartUnavailable:
      'Mahalliy o‘rnatishni boshlab bo‘lmadi. OpenAmer Desktop’ni qayta ishga tushirib, yana urinib ko‘ring.',
    remoteSetupTitle: 'Mavjud OpenAmer’ga ulanish',
    remoteSetupDesc:
      'Gateway URL manzilini kiriting. OpenAmer Desktop token yoki brauzer orqali kirish kerakligini aniqlaydi.',
    remoteUrlDesc: 'OpenAmer gateway’ining asosiy URL manzilini kiriting; masofaviy bo‘lsa https:// ni ham qo‘shing.',
    unsupportedDesc: platform =>
      `Avtomatlashtirilgan birinchi ishga tushirish o'rnatilishi ${platform}da hali mavjud emas. Terminalni oching va quyidagi buyruqni bajaring, so'ngra ilovani qayta ishga tushiring. Keyingi ishga tushirishlarda ushbu bosqich tashlab ketiladi.`,
    remoteUrlTitle: 'Gateway manzili',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway autentifikatsiyasi aniqlanmoqda...',
    probeError: "Ushbu OpenAmer gateway-ga ulanib bo'lmadi.",
    identityProvider: 'shaxsingizni tasdiqlovchi provayder',
    authTitle: 'Autentifikatsiya',
    authNeedsOauth: provider => `Ushbu gateway-ni sinab ko'rishdan oldin ${provider} orqali tizimga kiring.`,
    authSignedIn: 'Brauzer orqali tizimga kirish yakunlandi.',
    connected: 'Ulangan',
    signIn: 'Tizimga kirish',
    signInWith: provider => `${provider} orqali tizimga kirish`,
    enterUrlFirst: 'Avval gateway URL manzilini kiriting.',
    signInIncomplete: 'Autentifikatsiya yakunlanmasdan oldin tizimga kirish oynasi yopildi.',
    tokenTitle: 'Sessiya tokeni',
    tokenDesc: 'Masofaviy gateway .env faylidan sessiya tokenini joylashtiring.',
    pasteSessionToken: 'Sessiya tokenini joylashtirish',
    incompleteSignInTest: "Ushbu OAuth-cheklangan gateway-ni sinab ko'rishdan oldin tizimga kiring.",
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}ga ulandi.`,
    progress: (completed, total) => `${completed} / ${total} qadam bajarildi`,
    currentStage: stage => ` -- hozir: ${stage}`,
    lines: count => `${count} qator${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent bilan ishlashga tayyorlaymiz',
    headerDesc:
      'Chatlashishni boshlash uchun model provayderini ulang. Ko‘p variantlarni tanlash bir marta bosish bilan amalga oshadi.',
    preparingInstall:
      'OpenAmer o‘rnatishni yakunlamoqda. Birinchi ishga tushirishda bu odatda bir daqiqadan kam vaqt oladi.',
    starting: 'OpenAmer ishga tushirilmoqda…',
    lookingUpProviders: 'Provalyderlar aniqlanmoqda...',
    collapse: 'Yopish',
    otherProviders: 'Boshqa provayderlar',
    haveApiKey: 'Menda API kaliti bor',
    chooseLater: 'Provayderni keyin tanlayman',
    recommended: 'Tavsiya etiladi',
    connected: 'Ulandi',
    featuredPitch: 'Bitta obuna, 300+ ilg‘or model — OpenAmer’ni ishga tushirishning tavsiya etilgan usuli',
    fireworksPitch: 'To‘g‘ridan-to‘g‘ri model API — Fireworks tomonidan joylashgan ilg‘or modellar',
    openRouterPitch: 'Bitta kalit, yuzlab model — ishonchli standart tanlov',
    apiKeyOptions: {
      fireworks: {
        short: 'to‘g‘ridan-to‘g‘ri model API',
        description: 'Fireworks AI tomonidan joylashgan modellarga to‘g‘ridan-to‘g‘ri kirish.'
      },
      openrouter: {
        short: 'bitta kalit, ko‘plab model',
        description: 'Yuzlab modelni bitta kalit orqali joylaydi. Yangi o‘rnatishlar uchun yaxshi standart tanlov.'
      },
      openai: {
        short: 'GPT darajasidagi modellar',
        description: 'OpenAI modellariga to‘g‘ridan-to‘g‘ri kirish.'
      },
      gemini: {
        short: 'Gemini modellari',
        description: "Google Gemini modellariga to'g'ridan-to'g'ri kirish."
      },
      xai: {
        short: 'Grok modellari',
        description: "xAI Grok modellariga to'g'ridan-to'g'ri kirish."
      },
      local: {
        short: 'shaxsiy xosting',
        description:
          "OpenAmerni mahalliy yoki shaxsiy xostingdagi OpenAI-mos endpointga (vLLM, llama.cpp, Ollama va h.k.) yo'naltiring."
      }
    },
    backToSignIn: 'Tizimga kirishga qaytish',
    getKey: 'Kalitni olish',
    replaceCurrent: 'Hozirgi qiymatni almashtirish',
    pasteApiKey: 'API kalitini joylashtirish',
    localApiKeyPlaceholder: 'API kaliti (ixtiyoriy — faqat manzilingiz talab qilsa)',
    couldNotSave: 'Kirish ma’lumotini saqlab bo‘lmadi.',
    connecting: 'Ulanmoqda',
    update: 'Yangilash',
    flowSubtitles: {
      pkce: 'Kirish uchun brauzeringizni ochadi, so‘ng shu yerda davom etadi',
      device_code: 'Brauzeringizda tasdiqlash sahifasini ochadi — OpenAmer avtomatik ulanadi',
      external: 'Terminalingizda bir marta kiring, so‘ng suhbatga qayting'
    },
    startingSignIn: provider => `${provider} uchun kirish boshlanmoqda...`,
    verifyingCode: provider => `Kodingiz ${provider} bilan tekshirilmoqda...`,
    connectedProvider: provider => `${provider} ulandi`,
    connectedPicking: provider => `${provider} ulandi. Standart model tanlanmoqda...`,
    signInFailed: 'Kirish amalga oshmadi. Qayta urinib ko‘ring.',
    pickDifferentProvider: 'Boshqa provayderni tanlang',
    signInWith: provider => `${provider} bilan kiring`,
    openedBrowser: provider => `Brauzeringizda ${provider} ochdik.`,
    authorizeThere: 'U yerda OpenAmer’ga ruxsat bering.',
    copyAuthCode: 'Avtorizatsiya kodini nusxalab, quyiga joylashtiring.',
    pasteAuthCode: 'Avtorizatsiya kodini joylashtiring',
    reopenAuthPage: 'Avtorizatsiya sahifasini qayta ochish',
    autoBrowser: provider =>
      `Brauzeringizda ${provider} ochdik. U yerda OpenAmer’ga ruxsat bering — avtomatik ulanadi, nusxalash yoki joylashtirish shart emas.`,
    reopenSignInPage: 'Kirish sahifasini qayta ochish',
    waitingAuthorize: 'Avtorizatsiyangizni kutmoqdamiz...',
    externalPending: provider =>
      `${provider} o'z CLI si orqali kiradi. Bu buyruqni terminalda ishga tushiring, so'ng qaytib "Kirganman"ni tanlang:`,
    signedIn: 'Kirganman',
    deviceCodeOpened: provider => `Brauzeringizda ${provider} ni ochdik. U yerda bu kodni kiriting:`,
    reopenVerification: 'Tasdiqlash sahifasini qayta ochish',
    copy: 'Nusxalash',
    defaultModel: 'Standart model',
    freeTier: 'Bepul tarif',
    pro: 'Kasbiy',
    free: 'Bepul',
    price: (input, output) => `Mtok uchun ${input} kirish / ${output} chiqish`,
    change: 'O‘zgartirish',
    startChatting: 'Boshlash',
    docs: provider => `${provider} hujjatlar`
  },
  shell: {
    statusbar: {
      contextUsage: 'Kontekstdan foydalanish',
      contextUsagePanel: {
        categories: {
          conversation: 'Suhbat',
          memory: 'Xotira',
          rules: 'Qoidalar',
          skills: "Ko'nikmalar",
          subagent_definitions: "Subagent ta'riflari",
          system_prompt: 'Tizim prompti',
          tool_definitions: "Vosita ta'riflari",
          mcp: 'MCP'
        },
        empty: "Kontekst ma'lumotlari yo'q",
        loading: 'Kontekstdan foydalanish tarkibi yuklanmoqda…',
        title: 'Kontekstdan foydalanish',
        percentFull: percent => `${percent}% to'la`,
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Kontekstdan foydalanish tarkibini ochish',
      session: 'Sessiya',
      runtimeSessionElapsed: "Ishga tushirish sessiyasidan o'tgan vaqt",
      yoloOn:
        "YOLO yoqilgan — xavfli buyruqlar avtomatik tasdiqlanmoqda. O'chirish uchun bosing. Shift+click uni global yoqadi.",
      yoloOff:
        "YOLO o'chirilgan — xavfli buyruqlarni avtomatik tasdiqlash uchun bosing. Shift+click uni global yoqadi.",
      modelNone: "yo'q",
      noModel: "model yo'q",
      switchModel: 'Modelni almashtirish',
      openModelPicker: 'Model tanlovchini ochish',
      modelPinned: 'siz tomonidan biriktirilgan; yangi suhbatlar bunda Sozlamalar standartidan foydalanadi',
      unknown: "noma'lum",
      restart: 'qayta ishga tushurish',
      update: 'yangilash',
      updateInProgress: 'Yangilash davom etmoqda',
      closeCommandCenter: 'Buyruq markazini yopish',
      openCommandCenter: 'Buyruq markazini ochish',
      showTerminal: "Terminalni ko'rsatish",
      hideTerminal: 'Terminalni yashirish',
      gateway: 'Shluz',
      gatewayReady: 'tayyor',
      gatewayNeedsSetup: 'sozlash kerak',
      gatewayChecking: 'tekshirilmoqda',
      gatewayConnecting: 'ulanish',
      gatewayRestarting: 'Qayta ishga tushurilmoqda…',
      gatewayTitle: 'OpenAmer taqdimot shluz holati',
      agents: 'Agentlar',
      closeAgents: 'Agentlarni yopish',
      openAgents: 'Agentlarni ochish',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} orqada ${branch}`,
      desktopVersion: version => `OpenAmer ish stoli v${version}`,
      backendVersion: version => `Server qismi v${version}`,
      clientLabel: version => `mijoz v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Masofaviy: ${host}`,
      connectionCloud: host => `Bulut: ${host}`,
      connectionCloudTooltip: host => `OpenAmer bulutiga ${host} da ulandi · boshqarish uchun bosing`,
      connectionSshTooltip: host => `SSH orqali ${host} ga ulandi · boshqarish uchun bosing`,
      connectionRemoteTooltip: host => `Masofaviy backend ${host} ga ulandi · boshqarish uchun bosing`,
      backendLabel: version => `server qismi v${version}`,
      commit: sha => `kommit ${sha}`,
      branch: branch => `shoxobcha ${branch}`,
      gatewayOffline: 'oflayn',
      subagents: count => `${count} quyi agent${count === 1 ? '' : 's'}`,
      failed: count => `${count} muvaffaqiyatsiz`,
      running: count => `${count} ishlamoqda`,
      cron: 'Kron',
      openCron: 'Cron vazifalarini ochish',
      webhooks: 'Vebxuklar',
      openWebhooks: 'Vebxuklarni ochish',
      starmap: 'Xotira grafigi',
      openStarmap: 'Xotira grafigini ochish',
      turnRunning: 'Ishlamoqda',
      currentTurnElapsed: "Joriy navbat o'tdi",
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Oyna boshqaruvlari',
    paneControls: 'Panel boshqaruvlari',
    appControls: 'Ilova boshqaruvlari',
    modelMenu: {
      search: 'Modellarni qidirish',
      noModels: 'Modellar topilmadi',
      editModels: 'Modellarni tahrirlash…',
      refreshModels: 'Modellarni yangilash',
      fast: 'Tez'
    },
    modelOptions: {
      noOptions: 'Bu model uchun variantlar yo‘q',
      options: 'Variantlar',
      thinking: 'O‘ylash',
      fast: 'Tez',
      effort: 'Urinish',
      low: 'Past',
      medium: 'O‘rta',
      high: 'Yuqori',
      xhigh: 'Juda yuqori',
      max: 'Maksimal',
      updateFailed: 'Model varianti yangilanmadi',
      fastFailed: 'Tez rejim yangilanmadi',
      minimal: 'Eng kam',
      ultra: "O'ta yuqori"
    },
    gatewayMenu: {
      gateway: 'Kirish nuqtasi',
      connected: 'Uilangan',
      connecting: 'Ulanmoqda',
      offline: 'Oflayn',
      inferenceReady: 'Inferensiya tayyor',
      inferenceNotReady: 'Inferensiya tayyor emas',
      checkingInference: 'Taqdimot tekshirilmoqda',
      disconnected: 'Ulanmagan',
      openSystem: 'Tizim panelini ochish',
      recentActivity: "So'nggi faoliyat",
      viewAllLogs: "Barcha loglarni ko'rish →",
      messagingPlatforms: 'Xabar almashish platformalari',
      connection: label => `Ulanish: ${label}`
    },
    approvalMode: {
      title: 'Ruxsat rejimi',
      manual: "Qo'lda",
      manualDescription: "Ruxsat talab qiladigan harakatlardan oldin so'rang",
      smartDescription: "Harakatlarni avtomatik baholab, kerak bo'lganda so'rang",
      off: "O'chirilgan",
      offDescription: "Ruxsat so'rovlarini ko'rsatmasdan ishga tushurish",
      ariaLabel: mode => `Tasdiqlash rejimi: ${mode}`,
      smart: 'Aqlli'
    }
  },
  rightSidebar: {
    aria: "O'ng yon panel",
    panelsAria: "O'ng yon panel panellari",
    files: 'Fayl tizimi',
    noFolderSelected: 'Papka tanlanmagan',
    changeCwdTitle: "Ishlash katalogini o'zgartirish",
    remotePickerTitle: 'Masofaviy papkani tanlash',
    remotePickerDescription: "Ulangan backenddagi papkalarni ko'rib chiqing.",
    remotePickerSelect: 'Papkani tanlash',
    openFolder: 'Papkani ochish',
    refreshTree: 'Daraxtni yangilash',
    collapseAll: 'Barcha papkalarni yopish',
    previewUnavailable: "Ko'rish mumkin emas",
    noProjectTitle: "Loyiha yo'q",
    noProjectBody: "Loyihani ochib, uning fayllarini ko'ring va o'zgarishlarni tekshiring.",
    noProjectOpen: 'Loyiha ochilmagan',
    noDiffs: "Farqlar yo'q",
    unreadableTitle: "O'qib bo'lmaydi",
    terminal: 'Buyruq satri',
    folderTip: cwd => `${cwd} — jildni o‘zgartirish uchun bosing`,
    couldNotPreview: path => `${path} ni ko‘rib bo‘lmadi`,
    unreadableBody: error => `Bu jildni o‘qib bo‘lmadi (${error}).`,
    emptyTitle: 'Bo‘sh',
    emptyBody: 'Bu jild bo‘sh.',
    treeErrorTitle: 'Daraxt xatosi',
    treeErrorBody: 'Fayl daraxti bu jildni ko‘rsatishda xatoga uchradi.',
    tryAgain: 'Qayta urinib ko‘ring',
    loadingTree: 'Fayl daraxti yuklanmoqda',
    loadingFiles: 'Fayllar yuklanmoqda',
    terminalHide: 'Terminalni yashirish',
    terminalsAria: 'Terminallar',
    terminalNew: 'Yangi terminal',
    terminalCloseOthers: 'Boshqalarni yopish',
    terminalCloseAll: 'Hammasini yopish',
    addToChat: 'Chatga qo‘shish'
  },
  modelPicker: {
    loadFailed: 'Modellarni yuklab bo‘lmadi',
    noAuthenticatedProviders: 'Autentifikatsiyalangan provayderlar yo‘q.',
    proNeedsSubscription: 'Pro modellar uchun to‘langan OpenAmer obunasi kerak.',
    free: 'Bepul',
    freeTier: 'Bepul daraja',
    priceTitle: 'Million token uchun kiritish / chiqarish narxi',
    wasPrice: 'edi',
    current: 'joriy:',
    unknown: "(noma'lum)",
    search: "Provayderlar va modellarga filtr qo'ying...",
    noModels: 'Model topilmadi.',
    addProvider: "Provayder qo'shish",
    title: 'Modelni almashtirish',
    pro: 'Kasbiy'
  },
  modelVisibility: {
    title: 'Modellar',
    search: 'Modellarni qidirish',
    noAuthenticatedProviders: 'Autentifikatsiyalangan provayderlar yo‘q.',
    addProvider: 'Provayder qo‘shish…'
  },
  assistant: {
    thread: {
      branchNewChat: 'Yangi chatda tarmoq yaratish',
      dismissError: 'Xatoni yopish',
      readAloudFailed: 'Ovozlab o‘qish muvaffaqiyatsiz',
      preparingAudio: 'Audio tayyorlanmoqda...',
      stopReading: 'O‘qishni to‘xtatish',
      readAloud: 'Ovozlab o‘qish',
      editMessage: 'Xabarni tahrirlash',
      expandMessage: 'Xabarni kengaytirish',
      scrollToBottom: 'Pastga aylantish',
      stop: 'To‘xtatish',
      restorePrevious: 'Oldingi nazorat nuqtasini tiklash',
      restoreCheckpoint: 'Nazorat nuqtasini tiklash',
      restoreFromHere: 'Nazorat nuqtasini tiklash — bu so‘rovdan qayta ishga tushirish',
      restoreTitle: 'Bu nazorat nuqtasiga tiklansinmi?',
      restoreBody:
        'Bu so‘rovdan keyingi barcha ma’lumotlar suhbatdan olib tashlanadi va so‘rov shu yeridan qayta ishga tushadi.',
      restoreConfirm: 'Tiklash va qayta ishga tushirish',
      restoreNext: 'Keyingi nazorat nuqtasini tiklash',
      goForward: 'Keyingiga o‘tish',
      sendEdited: 'Tahrirlangan xabarni yuborish',
      attachingFile: 'Biriktirilmoqda…',
      loadingSession: 'Sessiyani yuklash',
      showEarlier: "Avvalgi xabarlarni ko'rsatish",
      loadingResponse: 'OpenAmer javobni yuklayapti',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: "O'ylash",
      today: time => `Bugun, ${time}`,
      yesterday: time => `Kecha, ${time}`,
      copy: 'Nusxalash',
      refresh: 'Yangilash',
      moreActions: "Ko'proq harakatlar"
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ulanmagan',
      sendFailed: 'Ruxsat javobini yuborib bo‘lmadi',
      run: 'Ishga tushirish',
      command: 'Buyruq',
      moreOptions: 'Qo‘shimcha ruxsat variantlari',
      allowSession: 'Bu sessiyaga ruxsat berish',
      alwaysAllowMenu: 'Doim ruxsat berish…',
      jumpToApproval: 'Ruxsat talab qilinadi',
      reject: 'Rad etish',
      alwaysTitle: 'Bu buyruqqa doim ruxsat berilsinmi?',
      alwaysAllow: 'Doim ruxsat berish',
      alwaysDescription: pattern =>
        `Bu "${pattern}" naqshini doimiy ruxsat ro'yxatingizga (~/.openamer/config.yaml) qo'shadi. OpenAmer bu kabi buyruqlarni yana so'ramaydi — bu sessiyada yoki kelajakdagi har qanday sessiyada.`
    },
    clarify: {
      notReady: 'Aniqlash so‘rovi hali tayyor emas',
      gatewayDisconnected: 'OpenAmer gateway ulanmagan',
      sendFailed: 'Aniqlash javobini yuborib bo‘lmadi',
      loadingQuestion: 'Savol yuklanmoqda…',
      other: 'Boshqa (javobingizni yozing)',
      placeholder: 'Javobingizni yozing…',
      skip: 'O‘tkazib yuborish',
      skipped: 'O‘tkazib yulgan',
      continueLabel: 'Davom etish',
      lateAnswer: (question, choice) => `Re: "${question}" — mening javobim: ${choice}`,
      lateAnswerTip: 'Ushbu javobni keyingi xabar sifatida tayyorlang',
      lateAnswerHint: "Ushbu so'rov kutib turmayapti. Uni keyingi xabar sifatida tayyorlash uchun variantni tanlang."
    },
    tool: {
      titles: {
        session_search_recall: {
          done: 'Sessiya tarixi qidirildi',
          pending: 'Sessiya tarixi qidirilmoqda',
          pendingAction: 'Qidirilmoqda'
        },
        terminal: {
          done: 'Buyruq bajarildi',
          pending: 'Buyruq bajarilmoqda',
          pendingAction: 'Bajarilmoqda'
        },
        todo: {
          done: 'Vazifalar yangilandi',
          pending: 'Vazifalar yangilanmoqda',
          pendingAction: 'Yangilanmoqda'
        },
        vision_analyze: {
          done: 'Rasm tahlil qilindi',
          pending: 'Rasm tahlil qilinmoqda',
          pendingAction: 'Tahlil qilinmoqda'
        },
        web_extract: {
          done: "Veb-sahifa o'qildi",
          pending: "Veb-sahifa o'qilmoqda",
          pendingAction: "O'qilmoqda"
        },
        web_search: {
          done: 'Veb qidirildi',
          pending: 'Veb qidirilmoqda',
          pendingAction: 'Qidirilmoqda'
        },
        write_file: {
          done: 'Fayl tahrirlendi',
          pending: 'Fayl tahrirlanmoqda',
          pendingAction: 'Tahrirlanmoqda'
        },
        browser_click: {
          done: 'Element bosildi',
          pending: 'Element bosish',
          pendingAction: 'Bosish'
        },
        browser_fill: {
          done: "Maydon to'ldirildi",
          pending: "Maydon to'ldirish",
          pendingAction: "To'ldirish"
        },
        browser_navigate: {
          done: 'Sahifa ochildi',
          pending: 'Sahifa ochilmoqda',
          pendingAction: 'Ochilmoqda'
        },
        browser_snapshot: {
          done: 'Sahifa surati qabul qilindi',
          pending: 'Sahifa surati qabul qilinmoqda',
          pendingAction: 'Qabul qilinmoqda'
        },
        browser_take_screenshot: {
          done: 'Ekran surati qabul qilindi',
          pending: 'Ekran surati qabul qilinmoqda',
          pendingAction: 'Qabul qilinmoqda'
        },
        browser_type: {
          done: 'Sahifada yozildi',
          pending: 'Sahifada yozish',
          pendingAction: 'Yozish'
        },
        clarify: {
          done: "Savol so'raldi",
          pending: "Savol so'rash",
          pendingAction: "So'rash"
        },
        cronjob: {
          done: 'Cron ish',
          pending: 'Cron ishni rejalashtirish',
          pendingAction: 'Rejalashtirish'
        },
        edit_file: {
          done: 'Fayl tahrirlandi',
          pending: 'Faylni tahrirlash',
          pendingAction: 'Tahrirlash'
        },
        execute_code: {
          done: 'Kod bajarildi',
          pending: 'Skript',
          pendingAction: 'Skript'
        },
        image_generate: {
          done: 'Rasm yaratildi',
          pending: 'Rasm yaratilmoqda',
          pendingAction: 'Yaratilmoqda'
        },
        list_files: {
          done: "Fayllar ro'yxatga solindi",
          pending: "Fayllarni ro'yxatga olish",
          pendingAction: "Ro'yxat"
        },
        patch: {
          done: 'Patchlangan fayl',
          pending: 'Fayl patchlanmoqda',
          pendingAction: 'Patchlanmoqda'
        },
        read_file: {
          done: "Faylni o'qish",
          pending: "Fayl o'qilyapti",
          pendingAction: "O'qilyapti"
        },
        search_files: {
          done: 'Qidirilgan fayllar',
          pending: 'Fayllar qidirilmoqda',
          pendingAction: 'Qidirilmoqda'
        }
      },
      actions: {
        running: 'Ishlayapti',
        ranCode: 'Kod bajarildi',
        runningCode: 'Skript',
        read: "O'qildi",
        reading: "O'qilmoqda",
        opened: 'Ochildi',
        opening: 'Ochilmoqda',
        failedToOpen: "Ochib bo'lmadi",
        searched: 'Qidirildi',
        searching: 'Qidirilmoqda',
        ran: 'Bajarildi'
      },
      prefixes: {
        browser: 'Brauzer',
        web: 'Veb'
      },
      code: 'Kod',
      copyCode: "Kodni nusxa ko'chirish",
      renderingImage: 'Rasmni yaratish',
      copyOutput: "Chiqarishni nusxa ko'chirish",
      copyCommand: "Buyruqni nusxa ko'chirish",
      copyContent: "Mavzuni nusxa ko'chirish",
      copyUrl: "URL ni nusxa ko'chirish",
      copyResults: "Natijalarni nusxa ko'chirish",
      copyQuery: "So'rovni nusxa ko'chirish",
      copyFile: "Faylni nusxa ko'chirish",
      copyPath: "Yo'lni nusxa ko'chirish",
      outputAlt: 'Asbob chiqishi',
      rawResponse: 'Xom javob',
      copyActivity: 'Faoliyatni nusxalash',
      recoveredOne: "1 muvaffaqiyatsiz qadamdan so'ng tiklandi",
      recoveredMany: count => `${count} muvaffaqiyatsiz qadamdan so'ng tiklandi`,
      failedOne: "1 qadam muvaffaqiyatsiz bo'ldi",
      failedMany: count => `${count} qadam muvaffaqiyatsiz`,
      statusRunning: 'Ishlayapti',
      statusError: 'Xato',
      statusRecovered: 'Tiklandi',
      statusDone: 'Bajarildi',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Bajarilmoqda ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Bajarilmoqda ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer shaffofligi ulanmagan',
    sudoSendFailed: "sudo parolini yuborib bo'lmadi",
    secretSendFailed: "Maxfiy ma'lumotni yuborib bo'lmadi",
    sudoTitle: 'Administrator paroli',
    sudoDesc:
      'OpenAmer maxsus buyruqni bajarish uchun sudo parolingizga muhtoj. U faqat mahalliy agentingizga yuboriladi.',
    sudoPlaceholder: 'sudo paroli',
    secretTitle: "Maxfiy ma'lumot talab qilinadi",
    secretDesc: "OpenAmer davom etish uchun kirish ma'lumotiga muhtoj.",
    secretPlaceholder: "maxfiy ma'lumot qiymati"
  },
  desktop: {
    audioReadFailed: "Yozib olingan audioni o'qib bo'lmadi",
    sessionUnavailable: 'Sessiya mavjud emas',
    createSessionFailed: "Yangi sessiya yaratib bo'lmadi",
    promptFailed: 'Prompt bajarilmadi',
    providerCredentialRequired: "Birinchi xabaringizni yuborishdan oldin provayder kirish ma'lumotini qo'shing.",
    emptySlashCommand: "bo'sh slash buyrug'i",
    desktopCommands: 'Ish stoli buyruqlari',
    yoloArmed: 'YOLO ushbu suhbat uchun yoqilgan',
    yoloOff: "YOLO o'chirilgan",
    noClipboardImage: 'Buferda rasm topilmadi',
    clipboardPasteFailed: 'Buferga nusxa olish amalga oshmadi',
    dropFiles: 'Fayllarni tashlang',
    handoff: {
      pickPlatform: 'Manzilni tanlang',
      timedOut: 'Gateway kutish vaqti tugadi. `openamer gateway` ishlayaptimi?',
      success: platform => `${platform} ga topshirildi. Istalgan vaqtda shu yerdan davom eting.`,
      systemNote: platform => `↻ ${platform} ga topshirildi — istalgan vaqtda shu yerdan davom eting.`,
      failed: error => `Topshirish amalga oshmadi: ${error}`
    },
    yoloToggleFailed: 'YOLO yoqilmaydi',
    unknownProfile: "Noma'lum profil",
    setProfileFailed: "Profilni o'rnatib bo'lmadi",
    sttDisabled: "So'zdan matnga o'zgartirish sozlamalarda o'chirilgan.",
    stopFailed: "To'xtatish muvaffaqiyatsiz",
    regenerateFailed: 'Qayta yaratish muvaffaqiyatsiz',
    editFailed: 'Tahrirlash muvaffaqiyatsiz',
    resumeFailed: 'Davom ettirish muvaffaqiyatsiz',
    resumeStrandedTitle: "Ushbu sessiyani yuklab bo'lmadi",
    resumeStrandedBody:
      "Ushbu sessiya bilan bog'lanish muvaffaqiyatsiz bo'ldi va avtomatik qayta urinishlar to'xtatildi. Gateway ishga tushganini tekshirib, qayta urinib ko'ring.",
    resumeRetry: "Qayta urinib ko'rish",
    nothingToBranch: "Boshqa yo'l yo'q",
    branchNeedsChat: "Boshqa yo'lga o'tishdan oldin suhbatni boshlang yoki davom ettiring.",
    sessionBusy: 'Sessiya band',
    branchStopCurrent: "Suhbatni boshqa yo'lga o'tkazishdan oldin joriy navbatni to'xtating.",
    branchNoText: "Ushbu xabarda boshqa yo'lga o'tish uchun matn yo'q.",
    branchFailed: "Boshqa yo'lga o'tish muvaffaqiyatsiz",
    deleteFailed: "O'chirish muvaffaqiyatsiz",
    archived: 'Arxivlangan',
    archiveFailed: 'Arxivlash muvaffaqiyatsiz',
    cwdChangeFailed: "Ishchi katalogni o'zgartirish muvaffaqiyatsiz",
    cwdStagedTitle: 'Ishchi katalog tayyor',
    cwdStagedMessage:
      "Ushbu faol sessiyaga cwd o'zgarishlarini qo'llash uchun ish stoli backendini qayta ishga tushiring.",
    modelSwitchFailed: 'Modelni almashtirish muvaffaqiyatsiz',
    sessionExported: 'Sessiya eksport qilindi',
    sessionExportFailed: "Sessiyani eksport qilib bo'lmadi",
    imageSaved: 'Rasm saqlandi',
    downloadStarted: 'Yuklab olish boshlanmoqda',
    restartToUseSaveImage: 'Rasmni saqlash uchun OpenAmer Desktopni qayta ishga tushiring.',
    skillCommandsAvailable: count => `${count} ta ko‘nikma buyrug‘i mavjud.`,
    warningLine: message => `ogohlantirish: ${message}`,
    yoloSystem: active => `Ushbu sessiya uchun YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Boshqa profilda suhbat boshlash uchun /profile <name> yoki "Yangi sessiya" tanlagichidan foydalaning.`,
    noProfileNamed: (target, available) => `"${target}" nomli profil yo'q. Mavjud: ${available}`,
    newChatsProfile: name => `Yangi suhbatlar ${name} profilidan foydalanadi.`,
    branchTitle: n => `Qoralama: Tarmoq #${n}`,
    restartToSaveImages: 'Rasmlarni saqlash uchun OpenAmer Desktopni qayta ishga tushiring',
    imageDownloadFailed: 'Rasm yuklab olinmadi',
    openImage: 'Rasmni ochish',
    downloadImage: 'Rasmni yuklab olish',
    savingImage: 'Rasm saqlanmoqda',
    imagePreviewFailed: "Rasmni ko'rishda xatolik",
    imageAttach: 'Rasm biriktirish',
    imageWriteFailed: "Rasmni diskka yozib bo'lmadi.",
    imageAttachFailed: 'Rasm biriktirilmadi',
    attachImages: 'Rasmlarni biriktirish',
    clipboard: 'Bufer'
  },
  errors: {
    genericFailure: 'Nimadir noto‘g‘ri ketdi',
    boundaryTitle: 'Interfeysda nosozlik yuz berdi',
    boundaryDesc: 'Ko‘rinishda kutilmagan xatolik yuz berdi. Chatlar va sozlamalaringiz xavfsiz.',
    reloadWindow: 'Oynani qayta yuklash',
    openLogs: 'Loglarni ochish'
  },
  ui: {
    search: {
      clear: 'Qidiruvni tozalash'
    },
    pagination: {
      label: 'Sahifalash',
      previous: 'Oldingi',
      previousAria: 'Oldingi sahifaga o‘tish',
      next: 'Keyingi',
      nextAria: 'Keyingi sahifaga o‘tish'
    },
    sidebar: {
      title: 'Yon panel',
      description: 'Mobil yon panelni ko‘rsatadi.',
      toggle: 'Yon panelni almashtirish'
    }
  },
  keybinds: {
    actions: {
      'composer.help': 'Tez yordam',
      'composer.history': 'Popover / tarixni aylantirish',
      'composer.cancel': 'Popoverni yopish · ishni bekor qilish',
      'keybinds.openPanel': 'Klaviatura shortcutlarini ochish',
      'nav.commandPalette': 'Buyruqlar palitrasini ochish',
      'nav.commandCenter': 'Buyruqlar markazini ochish',
      'nav.settings': 'Sozlamalarni ochish',
      'nav.profiles': 'Profilarni ochish',
      'nav.skills': "Ko'nikmalarni ochish",
      'nav.messaging': 'Xabarlarni ochish',
      'nav.artifacts': 'Artefaktlarni ochish',
      'nav.cron': 'Rejalashtirilgan vazifalarni ochish',
      'nav.agents': 'Agentlarni ochish',
      'session.new': 'Yangi sessiya',
      'session.newTab': 'Yangi sessiya vragasi',
      'session.newWindow': 'Yangi oyna',
      'session.next': 'Keyingi seans',
      'session.prev': 'Oldingi seans',
      'session.slot.1': '1-oxirgi seansga o‘tish',
      'session.slot.2': '2-oxirgi seansga o‘tish',
      'session.slot.3': '3-oxirgi seansga o‘tish',
      'session.slot.4': '4-oxirgi seansga o‘tish',
      'session.slot.5': '5-oxirgi seansga o‘tish',
      'session.slot.6': '6-oxirgi seansga o‘tish',
      'session.slot.7': '7-oxirgi seansga o‘tish',
      'session.slot.8': '8-oxirgi seansga o‘tish',
      'session.slot.9': '9-oxirgi seansga o‘tish',
      'session.focusSearch': 'Seanslarni qidirish',
      'session.togglePin': 'Joriy seansni qadash / qadoqdan chiqarish',
      'workspace.newWorktree': 'Yangi ishchi daraxt',
      'composer.focus': 'Xabar yozish maydoniga o‘tish',
      'composer.modelPicker': 'Model tanlash oynasini ochish',
      'composer.voice': 'Ovozli suhbatni boshlash / to‘xtatish',
      'view.toggleSidebar': 'Seanslar yon panelini ko‘rsatish / yashirish',
      'view.toggleRightSidebar': 'Fayl brauzerini ko‘rsatish / yashirish',
      'view.toggleReview': 'Ko‘rib chiqish panelini ko‘rsatish / yashirish',
      'view.showFiles': 'Fayl brauzerini ko‘rsatish',
      'view.showTerminal': 'Buyruq oynasini ko‘rsatish / yashirish',
      'view.newTerminal': 'Yangi buyruq oynasi',
      'view.nextTerminal': 'Keyingi buyruq oynasi',
      'view.prevTerminal': 'Oldingi buyruq oynasi',
      'view.closeTerminal': 'Terminalni yopish',
      'view.terminalSelection': 'Terminaldagi tanlovni yozish maydoniga yuborish',
      'view.closeTab': 'Varaqni yopish',
      'view.reopenTab': 'Yopilgan varaqni qayta ochish',
      'view.flipPanes': 'Yon panel tomonini almashtirish',
      'appearance.toggleMode': 'Yorug‘ / qorong‘i rejimni almashtirish',
      'profile.default': 'Standart profilga o‘tish',
      'profile.switch.1': '1-profilga o‘tish',
      'profile.switch.2': '2-profilga o‘tish',
      'profile.switch.3': '3-profilga o‘tish',
      'profile.switch.4': '4-profilga o‘tish',
      'profile.switch.5': '5-profilga o‘tish',
      'profile.switch.6': '6-profilga o‘tish',
      'profile.switch.7': '7-profilga o‘tish',
      'profile.switch.8': '8-profilga o‘tish',
      'profile.switch.9': '9-profilga o‘tish',
      'profile.switch.10': '10-profilga o‘tish',
      'profile.switch.11': '11-profilga o‘tish',
      'profile.switch.12': '12-profilga o‘tish',
      'profile.switch.13': '13-profilga o‘tish',
      'profile.switch.14': '14-profilga o‘tish',
      'profile.switch.15': '15-profilga o‘tish',
      'profile.switch.16': '16-profilga o‘tish',
      'profile.switch.17': '17-profilga o‘tish',
      'profile.switch.18': '18-profilga o‘tish',
      'profile.next': 'Keyingi profil',
      'profile.prev': 'Oldingi profil',
      'profile.toggleAll': 'Barcha profillar ko‘rinishini almashtirish',
      'profile.create': 'Profil yaratish',
      'composer.send': 'Xabar yuborish',
      'composer.newline': 'Yangi qator kiritish',
      'composer.steer': 'Joriy jarayonni yo‘naltirish',
      'composer.queue': 'Xabarni navbatga qo‘yish',
      'composer.sendQueued': 'Navbatdagi xabarni yuborish',
      'composer.mention': 'Fayllar, jildlar va URL manzillarga havola qilish',
      'composer.slash': 'Qiya chiziqli buyruqlar palitrasi'
    },
    title: 'Klaviatura tezkorligi',
    search: 'Tezkorliklarni qidiring…',
    rebind: 'Qayta biriktirish',
    reset: 'Standartga qaytarish',
    resetAll: 'Hammasini tiklash',
    pressKey: 'Tugmani bosing…',
    subtitle: open => `Qayta biriktirish uchun shortcutni bosing · ${open} ushbu panelni qayta ochadi.`,
    set: 'belgilangan',
    conflictWith: label => `Shuningdek, “${label}”ga biriktirilgan`,
    categories: {
      composer: 'Kompozitor',
      profiles: 'Profillar',
      session: 'Seans',
      navigation: 'Navigatsiya',
      view: "Ko'rish"
    }
  },
  language: {
    label: 'Til',
    description: 'Dastur interfeysi uchun tilni tanlang.',
    saving: 'Til saqlanmoqda…',
    saveError: "Til yangilash muvaffaqiyatsiz bo'ldi",
    switchTo: 'Tilni almashtirish',
    searchPlaceholder: 'Tillarga qidirish…',
    noResults: 'Hech qanday til topilmadi'
  },
  starmap: {
    title: 'Xotira Grafi',
    close: 'Xotira grafini yopish',
    refresh: 'Yangilash',
    memory: 'Xotira',
    filterAll: 'Barchasi',
    filterUsed: 'Foydalanilgan',
    filterLearned: 'O‘rgatilgan',
    viewGraph: 'Graf',
    loadFailed: 'Xotira grafini yuklab bo‘lmadi',
    loading: 'Yuklanmoqda…',
    emptyTitle: 'Hozircha hech narsa o‘rgatilmagan',
    emptyDesc: 'OpenAmer sizning ishlaringiz uchun ko‘nikma va xotiralarni yaratgan sari, ular bu yerda paydo bo‘ladi.',
    share: 'Xaritani bo‘lish',
    shareHint:
      'Ushbu xaritani bo‘lishish uchun kodni nusxa ko‘chiring, yoki yuklash uchun birini joylashtiring. Bu faqat joylashuvni o‘z ichiga oladi, sizning xotirangiz yoki ko‘nikma matningizni emas.',
    shareTitle: 'Xaritani import / eksport qilish',
    sharePlaceholder: 'Xarita kodini joylashtiring…',
    copy: 'Xarita kodini nusxa ko‘chirish',
    copied: 'Nusxa ko‘chirildi!',
    importMap: 'Xarita import qilish',
    importBtn: 'Yuklash',
    importEmpty: 'Ushbu xaritani yuklash uchun kodni joylashtiring.',
    importedBadge: 'import qilingan xarita',
    resetToMine: 'Mening xaritamga qaytish',
    subtitle: (nodes, clusters) => `${nodes} ta ko'nikma ${clusters} toifada`,
    importSuccess: nodes => `Xarita ${nodes} ${nodes === 1 ? 'node' : 'nodes'} bilan yuklandi.`
  },
  agents: {
    close: 'Agentlarni yopish',
    title: 'Daraxtni yaratish',
    subtitle: 'Joriy tur uchun jonli subagent faoliyati.',
    emptyTitle: 'Jonli subagentlar yo‘q',
    emptyDesc: 'Agar tur ishni topshirsa, bolalar agentlari bu yerda o‘z taraqqiyotni uzatadi.',
    running: 'Ishlayapti',
    failed: 'Muvaffaqiyatsiz',
    done: 'Bajarildi',
    streaming: 'Strimlanmoqda',
    files: 'Fayllar',
    ageNow: 'hozir',
    moreFiles: count => `+${count} ta qo'shimcha fayl`,
    delegation: index => `Delegatsiya ${index}`,
    workers: count => `${count} ishchi`,
    workersActive: count => `${count} faol`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} faol`,
    failedCount: count => `${count} muvaffaqiyatsiz`,
    toolsCount: count => `${count} asbob`,
    filesCount: count => `${count} fayl`,
    updatedAgo: age => `yangilandi ${age}`,
    ageSeconds: seconds => `${seconds} soniya oldin`,
    ageMinutes: minutes => `${minutes} daqiqa oldin`,
    ageHours: hours => `${hours} soat oldin`,
    ageDays: days => `${days} kun oldin`,
    durationSeconds: seconds => `${seconds} soniya`,
    durationMinutes: (minutes, seconds) => `${minutes} daq ${seconds} son`,
    tokens: value => `${value} token`
  },
  messaging: {
    search: 'Xabarlarni qidirish...',
    loading: 'Xabar platformalari yuklanmoqda…',
    loadFailed: 'Xabar platformalari yuklanmadi',
    states: {
      connected: 'Ulangan',
      connecting: 'Ulanmoqda',
      disabled: 'O‘chirilgan',
      fatal: 'Xato',
      gateway_stopped: "Xabar shlyuzi to'xtadi",
      not_configured: 'Sozlash kerak',
      pending_restart: 'Qayta ishga tushirish kerak',
      retrying: 'Qayta urinilmoqda',
      startup_failed: 'Ishga tushirish amalga oshmadi'
    },
    unknown: "Noma'lum",
    hintPendingRestart: "O'zgarishni qo'llash uchun status panelidan shlyuzni qayta ishga tushiring.",
    hintGatewayStopped: 'Ulanish uchun status panelidan shlyuzni ishga tushiring.',
    credentialsSet: "Kirish ma'lumotlari belgilandi",
    needsSetup: 'Sozlash kerak',
    gatewayStopped: "Xabar shlyuzi to'xtadi",
    getCredentials: "Kirish ma'lumotlaringizni oling",
    openSetupGuide: "Sozlash qo'llanmasini ochish",
    required: 'Kerak',
    recommended: 'Tavsiya etiladi',
    advanced: count => `Kengaytirilgan (${count})`,
    noTokenNeeded:
      "Bu platforma bu yerda token talab qilmaydi. Yuqoridagi sozlash qo'llanmasidan foydalaning, so'ng quyida yoqing.",
    enabled: 'Yoqilgan',
    disabled: "O'chirilgan",
    unsavedChanges: "Saqlanmagan o'zgarishlar",
    saving: 'Saqlanmoqda...',
    saveChanges: "O'zgarishlarni saqlash",
    saved: 'Saqlandi',
    replaceValue: 'Joriy qiymatni almashtirish',
    openDocs: 'Hujjatlarni ochish',
    clearField: key => `${key} tozalash`,
    enableAria: name => `${name} yoqish`,
    disableAria: name => `${name} o'chirish`,
    platformEnabled: name => `${name} yoqilgan`,
    platformDisabled: name => `${name} o'chirilgan`,
    restartToApply: "Bu o'zgarish shlyuz qayta ishga tushgandan keyin kuchga kiradi.",
    setupSaved: name => `${name} sozlamasi saqlandi`,
    restartToReconnect: "Yangi kirish ma'lumotlari shlyuz qayta ishga tushgandan keyin kuchga kiradi.",
    keyCleared: key => `${key} tozalandi`,
    setupUpdated: name => `${name} sozlamasi yangilandi.`,
    failedUpdate: name => `Yangilashda xatolik: ${name}`,
    failedSave: name => `Saqlashda xatolik: ${name}`,
    failedClear: key => `Tozalashda xatolik: ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot tokeni',
        help: ' @BotFather bilan bot yarating, keyin unga berilgan tokenni joylashtiring.',
        placeholder: 'Telegram bot tokenini joylashtiring'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ruxsat etilgan Telegram foydalanuvchi IDlari',
        help: 'Tavsiya etiladi. @userinfobot dan vergul bilan ajratilgan raqamli IDlar. Buni qilmasangiz, har kim botga DM yuborishi mumkin.'
      },
      TELEGRAM_PROXY: {
        label: 'Proksi URL',
        help: "Telegram bloklangan tarmoqlarda kerak bo'ladi."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot tokeni',
        help: "Discord Developer Portalda ilova yarating, bot qo'shing, keyin uning tokenini joylashtiring."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ruxsat etilgan Discord foydalanuvchi IDlari',
        help: 'Tavsiya etiladi. Discord foydalanuvchi IDlari vergul bilan ajratilgan.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Javob uslubi',
        help: 'first, all, yoki off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Barcha Discord foydalanuvchilarini ruxsat etish',
        help: "Faqat rivojlanish uchun. Ha bo'lsa, har kim botga DM yuborishi mumkin, ruxsat ro'yxati bo'lmasa."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Bosh kanal ID',
        help: 'Bot proaktiv xabarlarni (cron chiqishi, eslatmalar) yuboradigan kanal.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Bosh kanal nomi',
        help: "Log va holat chiqishida bosh kanal nomini ko'rsatish."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Barcha iMessage foydalanuvchilarini ruxsat etish',
        help: "Ha bo'lsa, BlueBubbles ruxsat ro'yxatini o'tkazib yuboradi."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Barcha Mattermost foydalanuvchilarini ruxsat etish'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Bosh kanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Barcha QQ foydalanuvchilarini ruxsat etish'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ bosh kanali',
        help: 'Cron yetkazib berish uchun standart kanal yoki guruh.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ bosh kanal nomi'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot tokeni',
        help: "Slack ilovangizni o'rnatganingizdan so'ng OAuth & Permissions dan bot tokenini foydalaning.",
        placeholder: 'Slack bot tokenini joylashtiring'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ilova tokeni',
        help: "Socket Mode uchun kerak bo'lgan ilova darajasidagi tokenni foydalaning.",
        placeholder: 'Slack ilova tokenini joylashtiring'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ruxsat etilgan Slack foydalanuvchi IDlari',
        help: 'Tavsiya etiladi. Slack foydalanuvchi IDlari vergul bilan ajratilgan.'
      },
      MATTERMOST_URL: {
        label: 'Server URL manzili',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokeni'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ruxsat etilgan foydalanuvchi IDlari',
        help: 'Tavsiya etiladi. Mattermost foydalanuvchi IDlari vergul bilan ajratilgan.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver URL manzili',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Kirish tokeni'
      },
      MATRIX_USER_ID: {
        label: 'Bot foydalanuvchi ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ruxsat etilgan Matrix foydalanuvchi IDlari',
        help: 'Tavsiya etiladi. @user:server formatidagi foydalanuvchi IDlari vergul bilan ajratilgan.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ko‘prigi URL manzili',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Signal-cli REST bridge ishga tushirilgan URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon raqami',
        help: "Signal-cli bridge bilan ro'yxatdan o'tgan raqam."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ruxsat etilgan Signal foydalanuvchilari',
        help: 'Tavsiya etiladi. Signal identifikatorlari vergul bilan ajratilgan.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge ni yoqish',
        help: "Quyidagi tog'li avtomatik ravishda o'rnatiladi. Agar kerak bo'lsa, o'zgartiring."
      },
      WHATSAPP_MODE: {
        label: 'Bridge rejimi'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ruxsat etilgan WhatsApp foydalanuvchilari',
        help: 'Tavsiya etiladi. Telefon raqamlari yoki WhatsApp IDlari vergul bilan ajratilgan.'
      }
    },
    platformIntro: {}
  },
  sidebar: {
    row: {
      export: 'Eksport',
      branchFrom: 'Tarmoq',
      rename: 'Qayta nomlash',
      archive: 'Arxivlash',
      newWindow: 'Yangi oyna',
      hideTabBar: 'Yorliqlar panelini yashirish',
      openInNewTab: 'Yangi yorliqda ochish',
      openInSplit: 'Ajratilgan ko‘rinishda ochish',
      copyIdFailed: 'Seans ID nusxalanmadi',
      sessionActions: 'Seans amallari',
      sessionRunning: 'Seans ishlayapti',
      needsInput: 'Sizning kiritishingiz kerak',
      waitingForAnswer: 'Javobingizni kutmoqda',
      finishedUnread: 'Tugadi — o‘qilmagan',
      backgroundRunning: 'Fon vazifasi ishlayapti',
      renamed: 'Qayta nomlandi',
      renameFailed: 'Qayta nomlash amalga oshmadi',
      renameTitle: 'Seansni qayta nomlash',
      renameDesc: 'Bu chatga esda qoladigan nom bering. Tozalash uchun bo‘sh qoldiring.',
      untitledPlaceholder: 'Nomsiz seans',
      ageNow: 'hozir',
      ageDay: 'kun',
      ageHour: 'soat',
      ageMin: 'daq',
      pin: 'Mahkamlash',
      unpin: 'Mahkamlashni bekor qilish',
      copyId: 'ID nusxalash',
      actionsFor: title => `${title} uchun amallar`,
      handoffOrigin: platform => `${platform} dan topshirildi`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Suhbat ${id}`
    },
    dateDivider: {
      today: 'Bugun ertaroq',
      yesterday: 'Kecha',
      thisWeek: 'Shu hafta boshida',
      lastWeek: 'O‘tgan hafta',
      thisMonth: 'Shu oy boshida'
    },
    nav: {
      'new-session': 'Yangi sessiya',
      skills: 'Imkoniyatlar',
      messaging: 'Xabarlar',
      artifacts: 'Artefaktlar'
    },
    searchAria: 'Sessiyalarni qidirish',
    searchPlaceholder: 'Sessiyalarni qidirish…',
    clearSearch: 'Qidiruvni tozalash',
    noMatch: query => `“${query}”ga mos keladigan sessiyalar topilmadi.`,
    results: 'Natijalar',
    pinned: 'Qadalgan',
    sessions: 'Sessiyalar',
    cronJobs: 'Cron vazifalari',
    groupAriaGrouped: "Sessiyalarni yagona ro'yxat ko'rinishida ko'rsatish",
    groupAriaUngrouped: "Sessiyalarni ishchi maydon bo'yicha guruhlash",
    showProjects: "Loyihalarni ko'rsatish",
    showSessions: "Sessiyalarni ko'rsatish",
    groupTitleGrouped: 'Sessiyalarni guruhdan chiqarish',
    groupTitleUngrouped: "Ishchi maydon bo'yicha guruhlash",
    allPinned:
      "Bu yerdagi hamma narsa qadalgan. Yaqinda ishlatilganlarda ko'rsatish uchun chatni qadalgandan chiqaring.",
    shiftClickHint: 'Qadash uchun Shift-click bosing',
    noWorkspace: "Ishchi maydon yo'q",
    noProject: "Loyiha yo'q",
    projectEmpty: "Hali sessiyalar yo'q",
    noSessions: "Hali sessiyalar yo'q",
    projects: {
      sectionLabel: 'Loyihalar',
      newButton: 'Yangi loyiha',
      createTitle: 'Yangi loyiha',
      createDesc: "Ishchi maydonga nom bering va bir yoki bir nechta papkalar qo'shing.",
      renameTitle: 'Loyihani qayta nomlash',
      addFolderTitle: "Papka qo'shish",
      namePlaceholder: 'masalan, Skunkworks',
      foldersLabel: 'Papkalar',
      ideaLabel: "G'oya",
      ideaPlaceholder: 'Bu loyiha nima haqida? (IDEA.md fayliga saqlanadi)',
      ideaGenerate: "G'oya yaratish",
      ideaGenerating: 'Yaratilmoqda…',
      ideaShuffle: 'Shablonlarni aralashtirish',
      noFolders: "Hali papkalar qo'shilmagan.",
      addFolder: "Papka qo'shish",
      primaryBadge: 'asosiy',
      removeFolder: "O'chirish",
      create: 'Yaratish',
      menu: 'Loyiha harakatlari',
      menuRename: 'Qayta nomlash',
      menuAppearance: "Tashqi ko'rinish",
      noColor: "Rang yo'q",
      menuAddFolder: "Papka qo'shish",
      menuSetActive: 'Faol qilish',
      menuDelete: "O'chirib tashlash",
      reveal: "Papkada ko'rsatish",
      copyPath: "Yo'lni nusxalash",
      removeFromSidebar: 'Yon panelda yashirish',
      createFailed: "Loyiha yaratib bo'lmadi",
      staleBackend:
        'Loyihalarni yaratish uchun OpenAmer backendini yangilang — sizning backendingiz ushbu ish stol ilovasidan eskiroq (Sozlamalar → Yangilanishlar → Backend).',
      deleteConfirm:
        "Bu saqlangan loyihani OpenAmerdan o'chiradi. Fayllar, git repozitoriyalari va ishchi daraxtlar o'zgarishsiz qoladi.",
      startWork: 'Yangi ishchi daraxt',
      newWorktreeTitle: 'Yangi ishchi daraxt',
      newWorktreeDesc: 'Ushbu ishchi daraxt uchun branchga nom bering.',
      branchPlaceholder: 'masalan, my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branchlarni qidirish…',
      baseBranchNone: 'Branchlar topilmadi',
      startWorkFailed: "Ishchi daraxt yaratib bo'lmadi",
      convertBranch: 'Branchni konvertatsiya qilish…',
      convertBranchTitle: 'Branchni aylantirish',
      convertBranchDesc: "Checkout qilingan branchlarni oching yoki bo'sh branch uchun worktree yarating.",
      convertBranchPlaceholder: 'Branchlarni qidirish…',
      convertBranchInstead: 'Mavjud shoxobchani aylantirish',
      branchOpenExisting: 'Ochish',
      branchSwitchHome: "Bosh sahifaga o'tish",
      branchCreateWorktree: 'Yangi ish daraxti',
      branchesLoading: 'Shoxobchalar yuklanmoqda…',
      noBranches: 'Shoxobchalar topilmadi',
      removeWorktree: 'Ish daraxtini olib tashlash',
      removeWorktreeFailed: "Ish daraxtini olib tashlab bo'lmadi (commit qilinmagan o'zgarishlar?)",
      removeWorktreeConfirm:
        "Uni gitdan olib tashlang (ish daraxti katalogini o'chiradi; shoxobcha qoladi) yoki shunchaki qatorni yon paneldan yashirib, ish daraxtini diskda qoldiring.",
      removeWorktreeDirty:
        "Bu ish daraxtida commit qilinmagan o'zgarishlar bor. Uni majburan olib tashlang (bu o'zgarishlar bekor qilinadi) yoki shunchaki qatorni yashirib, uni diskda saqlang.",
      forceRemove: 'Majburan olib tashlash',
      enter: label => `Ochish ${label}`,
      reorder: label => `Qayta tartiblash ${label}`,
      toggle: label => `${label} seanslarini almashtirish`,
      back: 'Barcha loyihalar'
    },
    newSessionIn: label => `${label} ichida yangi seans`,
    showMoreIn: (count, label) => `${count} ko‘proqni ${label} da ko‘rsatish`,
    loading: 'Yuklanmoqda…',
    loadMore: 'Ko‘proq yuklash',
    loadCount: step => `Yana ${step} yuklash`
  },
  composer: {
    message: 'Xabar',
    placeholderStarting: 'OpenAmer ishga tushmoqda...',
    placeholderReconnecting: 'OpenAmer ga qayta ulanmoqda…',
    placeholderFollowUp: 'Qo‘shimcha xabar yuborish',
    startVoice: 'Ovozli suhbatni boshlash',
    queueMessage: 'Xabarni navbatga qo‘yish',
    steer: 'Joriy ishni yo‘naltirish',
    stop: 'To‘xtatish',
    send: 'Yuborish',
    speaking: 'Gapirmoqda',
    transcribing: 'Transkripsiya qilinmoqda',
    wakingProfile: profile => `Uyg‘onmoqda ${profile}…`,
    newSessionPlaceholders: [
      'Nima quryapmiz?',
      'OpenAmerga topshiriq bering',
      'Nima o‘ylayapsiz?',
      'Nima kerakligini tavsiflang',
      'Nimani hal qilamiz?',
      'Xohlagan narsani so‘rang',
      'Maqsaddan boshlang'
    ],
    followUpPlaceholders: [
      'Qo‘shimcha xabar yuboring',
      "Ko'proq kontekst qo'shing",
      "So'rovni aniqlashtiring",
      'Keyingisi nima?',
      'Davom eting',
      'Yanada rivojlantiring',
      'Sozlang yoki davom eting'
    ],
    thinking: "O'ylanmoqda",
    muted: "Ovoz o'chirilgan",
    listening: 'Tinglanmoqda',
    muteMic: "Mikrofonni o'chirish",
    unmuteMic: 'Mikrofonni yoqish',
    stopListening: "Tinglashni to'xtatib, yuboring",
    stopShort: 'To‘xtatish',
    endConversation: 'Ovozli suhbatni tugatish',
    endShort: 'Tugatish',
    stopDictation: 'Diktovkani to‘xtatish',
    transcribingDictation: 'Diktovka matnga aylantirilmoqda',
    voiceDictation: 'Ovozli diktovka',
    speakReplies: 'Javoblarni ovoz chiqarib o‘qish',
    stopSpeakingReplies: 'Javoblarni ovoz chiqarib o‘qishni to‘xtatish',
    lookupLoading: 'Qidirilmoqda…',
    lookupNoMatches: 'Mos natija yo‘q.',
    lookupTry: 'Sinab ko‘ring',
    lookupOr: 'yoki',
    commonCommands: 'Umumiy buyruqlar',
    hotkeys: 'Tezkor tugmalar',
    helpFooter: 'to‘liq panelni ochadi · backspace yopadi',
    commandDescs: {
      '/help': 'buyruqlar va tezkor tugmalarning to‘liq ro‘yxati',
      '/clear': 'yangi sessiya boshlash',
      '/resume': 'oldingi sessiyani davom ettirish',
      '/details': 'transkript tafsilot darajasini boshqarish',
      '/copy': 'tanlanganini yoki oxirgi yordamchi xabarini nusxalash',
      '/quit': 'OpenAmer’dan chiqish'
    },
    hotkeyDescs: {
      'composer.mention': 'fayllar, jildlar, urls, gitga havola',
      'composer.slash': 'slash-buyruqlar palitrasi',
      'composer.help': 'bu tezkor yordam (yopish uchun delete)',
      'composer.sendNewline': 'yuborish · yangi qator uchun Shift+Enter',
      'composer.sendQueued': 'keyingi navbatdagi so‘rovni yuborish',
      'keybinds.openPanel': 'barcha klaviatura qisqartmalari',
      'composer.cancel': 'qalqib chiquvchi oynani yopish · bajarishni bekor qilish',
      'composer.history': 'qalqib chiquvchi oyna / tarixni almashtirish'
    },
    attachUrlTitle: 'URL biriktirish',
    attachUrlDesc: 'OpenAmer sahifani yuklab oladi va uni shu navbat uchun kontekst sifatida qo‘shadi.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'To‘liq URLni kiriting, masalan, ',
    attach: 'Biriktirish',
    queued: count => `${count} Navbatda`,
    queuedPaused: count => `${count} Navbatda — to‘xtatilgan`,
    attachmentOnly: 'Faqat biriktirmali navbat',
    emptyTurn: 'Bo‘sh navbat',
    attachments: count => `${count} biriktirma${count === 1 ? '' : 's'}`,
    editingInComposer: 'Yozuv maydonida tahrirlanmoqda',
    editingQueuedInComposer: 'Navbatdagi xabar yozuv maydonida tahrirlanmoqda',
    queueEdit: 'Tahrirlash',
    queueSendNext: 'Keyingi',
    queueSend: 'Yuborish',
    queueDelete: 'O‘chirish',
    queueResume: 'Davom ettirish',
    queueResumeTip: 'To‘xtatish bilan to‘xtatildi — navbatdagi xabarlarni yuborishni davom ettiring',
    queueStuckTitle: 'Navbatdagi xabar yuborilmadi',
    queueStuckBody:
      'Navbatga qo‘yilgan so‘rov yuborilishda muvaffaqiyatsiz bo‘ldi. U hali ham navbatda — qayta yuborib ko‘ring.',
    previewUnavailable: 'Oldindan ko‘rish mavjud emas',
    previewLabel: label => `${label} ni oldindan ko‘rish`,
    couldNotPreview: label => `${label} ni oldindan ko‘rib bo‘lmadi`,
    removeAttachment: label => `${label} ni o‘chirish`,
    dictating: 'Diktatsiya qilinmoqda',
    preparingAudio: 'Audio tayyorlanmoqda',
    speakingResponse: 'Javob ovoz bilan aytilmoqda',
    readingAloud: 'Ovoz chiqarib o‘qilmoqda',
    themeSuggestions: 'Ish stoli mavzusi takliflari',
    noMatchingThemes: 'Mos mavzular topilmadi.',
    themeTryPre: 'Sinab ko‘ring ',
    themeTryPost: '.',
    attachLabel: 'Biriktirish',
    files: 'Fayllar…',
    folder: 'Jild…',
    images: 'Rasmlar…',
    pasteImage: 'Rasmni qo‘yish',
    url: 'URL…',
    promptSnippets: 'So‘rov parchalari…',
    tipPre: 'Maslahat: fayllarga matn ichida havola qilish uchun ',
    tipPost: ' kiriting.',
    snippetsTitle: 'So‘rov parchalari',
    snippetsDesc: 'Yozuv maydoniga qo‘yish uchun boshlang‘ich so‘rovni tanlang.',
    dropFiles: 'Fayllarni biriktirish uchun tashlang',
    dropSession: "Bu chatni bog'lash uchun tashlang",
    snippets: {
      codeReview: {
        label: 'Kod tekshiruvi',
        description:
          "Joriy o'zgarishni regressiyalar, tushib qolgan chekka holatlar va yetishmayotgan testlar bo'yicha tekshir.",
        text: "Iltimos, buni xatolar, regressiyalar va yetishmayotgan testlar bo'yicha tekshir."
      },
      implementationPlan: {
        label: 'Amalga oshirish rejasi',
        description: 'Kodga tegishdan oldin yondashuvni belgilang — diff fokusda qolsin.',
        text: "Iltimos, kodni o'zgartirishdan oldin qisqa amalga oshirish rejasini tuzing."
      },
      explainThis: {
        label: 'Buni tushuntir',
        description: 'Tanlangan kod qanday ishlashini tushuntiring va asosiy fayllarga havola bering.',
        text: "Iltimos, bu qanday ishlashini tushuntiring va asosiy fayllarni ko'rsating."
      }
    },
    promptLab: {
      title: 'Prompt laboratoriyasi',
      description: 'Qidiring, mavzu bo‘yicha ko‘rib chiqing yoki o‘z promptlaringizni saqlang.',
      searchPlaceholder: 'Promptlarni topish',
      saved: 'Saqlangan promptlar',
      savedEmpty: 'Hali saqlangan promptlar yo‘q',
      topicsTitle: 'Mavzular',
      showLess: 'Kamroq ko‘rsatish',
      showMore: 'Ko‘proq ko‘rsatish',
      filterAll: 'Barchasi',
      filterCore: 'OpenAmer',
      filterOwn: 'Meniki',
      empty: 'Mos prompt topilmadi',
      emptyHint: 'Boshqa mavzuni tanlang yoki qidiruvni tozalang.',
      newPrompt: 'Yangi prompt',
      newPromptTitle: 'Sarlavha',
      newPromptBody: 'Prompt matni [o‘rinbosarlar] bilan',
      savePrompt: 'Promptni saqlash',
      cancelPrompt: 'Bekor qilish',
      bookmark: 'Promptni xatcho‘pga qo‘shish',
      unsavePrompt: 'Xatcho‘pni olib tashlash',
      removePrompt: 'Promptni o‘chirish',
      suggestedByCore: 'OpenAmer taklif qilgan',
      createdByYou: 'Siz yaratgan',
      insertHint: 'Promptga bosish uni kompozitorga kiritadi',
      topics: {
        analyze: 'Tahlil qilish',
        ask: 'Savol berish',
        assist: 'Yordam berish',
        followUp: 'Kuzatish',
        code: 'Kodlash',
        create: 'Yaratish',
        edit: 'Tahrirlash',
        learn: "O'rganish",
        optimize: 'Optimallashtirish',
        personalize: 'Shaxsiylashtirish',
        prepare: 'Tayyorlash',
        troubleshoot: 'Muammolarni hal qilish'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "AI yordamida tahlilni qo'lda tahlil bilan [maqsad] uchun solishtirish: kuchli tomonlar, ko'rib chiqilmagan nuqsonlar va qaysi usul qaysi holatda afzal.",
          title: "AI va qo'lda tahlilni solishtirish"
        },
        'compare-options': {
          body: "[Variant A] va [Variant B]ning [loyiha] uchun afzallik va kamchiliklarini bir xil mezonlar bo'yicha ro'yxatga olish, so'ng sababini ko'rsatib birini tavsiya qilish.",
          title: 'A va B variantlarini taqqoslash'
        },
        'compare-history': {
          body: "[loyihalar yoki yondashuvlar]ning [vaqt oralig'i] davomida natijalarini solishtirish va hali ham tegishli bo'lgan xulosalarni ajratib olish.",
          title: "O'tgan natijalarni solishtirish"
        },
        'summarize-differences': {
          body: "[vosita 1] va [vosita 2]ning [ish holati] uchun asosiy farqlarini jadvalda qisqacha ko'rsatish: imkoniyat, narx, mehnat, xavf.",
          title: 'Vositalar farqlarini qisqacha bayon qilish'
        },
        'root-cause': {
          body: "[alomat]ni tahlil qilish va asosiy sababni yon ta'sirdan ajratish. Har bir gipoteza uchun uni yolg'on ko'rsatadigan tekshiruvni nomlash.",
          title: 'Sababni alomatdan ajratish'
        },
        'measure-claim': {
          body: "Mening da'vom: [claim]. Uni tasdiqlaydigan yoki rad etadigan aniq o'lchovni belgilang, so'ng uni o'tkazing va raqamni hisob bering.",
          title: "Da'voni o'lchovga aylantirish"
        },
        'clarify-scope': {
          body: "[vazifa]ni bajarishdan oldin, dizayni eng ko'p o'zgartiradigan beshta savolni menga bering.",
          title: 'Qurishdan oldin aniqlashtirish'
        },
        'challenge-assumptions': {
          body: 'Ushbu reja [area] bo‘yicha qanday taxminlarga tayanadi? Qaysilari tasdiqlangan, qaysilari taxmin ekanini belgilang.',
          title: 'Yashirin taxminlarni ochib bering'
        },
        'whats-missing': {
          body: '[goal] bajarilgan deb hisoblash uchun bu yerda nima yetishmayapti? Dalillar, testlar, hujjatlar va xatolarni qayta ishlash bo‘yicha bo‘shliqlarni alohida ko‘rsating.',
          title: 'Hali nima yetishmayapti'
        },
        'decision-record': {
          body: '[decision] uchun qisqa qaror yozuvi tuzing: kontekst, ko‘rib chiqilgan variantlar, tanlov, oqibatlar va uni qaytaradigan narsa.',
          title: 'Qaror yozuvini yozing'
        },
        'second-opinion': {
          body: '[plan or code] ga shubhali muharrir sifatida qarang. Qayerda birinchi bo‘lib buzilishiga qo‘yilgan bo‘lardingiz va unga qarshi eng arzon himoya nima?',
          title: 'Ikkinchi fikr oling'
        },
        'plan-my-day': {
          body: 'Bu loyihadagi ochiq ishlarni ta’sir bo‘yicha tartiblang va bugun qilishim kerak bo‘lgan uchta narsani tanlang, har biri uchun sabab bilan.',
          title: 'Kunimni rejalashtiring'
        },
        'summarize-thread': {
          body: 'Bu suhbatni qisqacha bayon qiling: qabul qilingan qarorlar, ochiq savollar va keyingi bosqich. 150 so‘zdan oshmasin.',
          title: 'Bu mavzuni qisqacha bayon qiling'
        },
        'draft-reply': {
          body: '[message] ga mening ovozimda javob yozing: qisqa, faktli, ortiqcha narsa yo‘q. Ularidan hali kerak bo‘lgan bitta narsani ayting.',
          title: 'Javob yozing'
        },
        checklist: {
          body: '[goal] ni tartiblangan ro‘yxatga aylantiring, har bir element uchun tekshiruv bosqichi bilan, shunda hech narsa dalilsiz bajarilgan deb belgilanmasin.',
          title: 'Buni ro‘yxatga aylantiring'
        },
        'meeting-notes': {
          body: 'Bu qaydlarni mas’ul va keyingi qadam bilan vazifa elementlariga aylantiring, keyin hali qaror qilinmagan narsalarni ro‘yxatlang.',
          title: 'Qaydlarni vazifalarga aylantiring'
        },
        'resume-work': {
          body: 'Bu loyihaning joriy holatini o‘qing va qayerda to‘xtaganimizni, nima tasdiqlanganini va keyingi yagona qadamni aniq ayting.',
          title: 'To‘xtagan joyimizdan davom eting'
        },
        'find-open-todos': {
          body: 'Bu loyihada TODO, FIXME va yarim tugagan kod yo‘llarini qidiring, keyin ularni yolg‘iz qoldirilsa xavf bo‘yicha tartiblang.',
          title: 'Ochiq qolgan joylarni toping'
        },
        'recap-session': {
          body: '[topic] bo‘yicha oxirgi sessiyani qisqacha eslatib bering: diskda nima o‘zgardi, faqat da’vo qilindi, nima hali isbotlanishi kerak.',
          title: 'Oxirgi sessiyani eslatib bering'
        },
        'catch-up-changes': {
          body: 'Bu repozitoriyada [date or commit] dan beri nima o‘zgarganini ko‘rsating va xatti-harakat o‘zgarishlarini refaktor va formatlashdan ajrating.',
          title: "O'zgarishlarni aniqlash"
        },
        'restore-context': {
          body: '[task] uchun kontekstimni repo va izohlar asosida qayta qurish: u nima qiladi, qanday test qilinadi va qayerda odatda buziladi.',
          title: 'Kontekstimni tiklash'
        },
        'code-review': {
          body: "Joriy o'zgarishni regressiya, tushirilgan chekka holatlar va yetishmaydigan testlar bo'yicha ko'rib chiqish. Topshiqlarni og'irlik darajasiga ko'ra, fayl va qator bilan bildirish.",
          title: "Kod ko'rib chiqish"
        },
        'implementation-plan': {
          body: "Kodga tegishdan oldin qisqa bajarish rejasi yozish: fayllar, o'zgarishlar tartibi, xavflar va har bir qadam qanday tekshiriladi.",
          title: 'Bajarish rejasi'
        },
        'explain-this': {
          body: "Bu qanday ishlaydi va meni kalit fayllarga yo'naltirish: kirish nuqtasi, ma'lumot oqimi va tushunarsiz qism.",
          title: 'Bu kodni tushuntirish'
        },
        'write-tests': {
          body: "Bu o'zgarishda yetishmayotgan testlarni yozish, shu jumladan tuzatishdan oldin muvaffaqiyatsiz bo'ladigan test. Ularni ishga tushirib, natijani ko'rsatish.",
          title: 'Yetishmayotgan testlarni yozish'
        },
        'find-bug': {
          body: "[symptom] ning sababini topish. Har safar bitta gipoteza shakllantirish, uni o'lchov bilan tasdiqlash yoki rad etish, faqat keyin kodni o'zgartirish.",
          title: 'Xatoni topish'
        },
        'tighten-diff': {
          body: "Bu o'zgarishni muammoni hal qiladigan eng kichik diffga keltirish. Nimalarni tashlab qolishini va nima uchun ro'yxat qilish.",
          title: 'Diffni kichik saqlash'
        },
        'scaffold-feature': {
          body: "[feature] ni uchdan-uchgacha qurish: ma'lumot modeli, kirish nuqtasi, testlar va hujjatlar. Yaratgan har bir faylni nomini ko'rsatish.",
          title: 'Xususiyatni qurish'
        },
        'write-readme': {
          body: "Bu loyiha uchun README yozish: u nima qiladi, qanday ishga tushiriladi, ishlashini qanday tekshirish va ma'lum cheklovlar.",
          title: 'README yozish'
        },
        'api-endpoint': {
          body: "[resource] uchun endpoint qo'shish: marshrut, validatsiya, xato holatlari va har bir holat uchun test. Mavjud andoza bo'yicha amal qilish.",
          title: "Endpoint qo'shish"
        },
        'ui-component': {
          body: "[component] ni mavjud primitivlar bilan qurish: yuklanish, bo'sh, xato va to'liq holatlar, shu bilan klaviatura orqali kirish.",
          title: 'UI komponentini qurish'
        },
        'sample-data': {
          body: "[entity] uchun haqiqiy namuna ma'lumotlarini yaratish: UI chidab olishi kerak bo'lgan chekka holatlarni ko'rsatadigan 20 qator.",
          title: "Namuna ma'lumotlarini yaratish"
        },
        'rename-across': {
          body: '[old name] nomini u ishlatilgan hamma joyda, jumladan testlar, hujjatlar va konfiguratsiyada ham [new name] ga o‘zgartir. Tahrirlashdan oldin ro‘yxatni ko‘rsat.',
          title: 'Kod bazasi bo‘ylab nomini o‘zgartirish'
        },
        'extract-function': {
          body: '[block] ni nomlangan funksiyaga test bilan ajrat. Xatti-harakat bir xil qolsin va nom nima uchun to‘g‘ri ekanini ayt.',
          title: 'Funksiyani ajratish'
        },
        'migrate-api': {
          body: '[call site] ni [new API] ga ko‘chir. Har bir xatti-harakat farqini sanab o‘t va har birini test bilan qoplab chiq.',
          title: 'Yangi API ga ko‘chish'
        },
        'update-deps': {
          body: '[dependency] ni eng yangi mos versiyaga yangila, tekshiruvlarni ishga tushir va nima buzilganini uni tuzatgan diff bilan xabar qil.',
          title: 'Bog‘liqliklarni yangilash'
        },
        'format-pass': {
          body: 'Formatterni [path] da alohida commit sifatida ishga tushir, shunda keyingi haqiqiy o‘zgarish o‘qiladigan bo‘lsin. Diff faqat formatlash ekanini isbotla.',
          title: 'Faqat formatterdan o‘tish'
        },
        'tour-codebase': {
          body: 'Menga bu kod bazasi bo‘ylab o‘qish sayohatini bering: uning katta qismini tushuntiruvchi beshta fayl, to‘g‘ri tartibda, har biriga bitta jumla.',
          title: 'Kod bazasi bo‘ylab sayohat'
        },
        'teach-concept': {
          body: 'Menga [concept] ni [related thing] haqida allaqachon bilganlarimdan boshlab o‘rgat, bitta ishlangan misol va bitta tuzoq bilan.',
          title: 'Tushunchani o‘rgat'
        },
        'trace-dataflow': {
          body: '[value] ning tizimga kirgan joyidan saqlanadigan va ko‘rsatiladigan joyigacha izini kuzat. Har bir sakrashni fayl va funksiya bilan nomla.',
          title: 'Ma’lumot oqimini kuzat'
        },
        'quiz-me': {
          body: 'Meni [topic] bo‘yicha qiyinlashib boradigan beshta savol bilan sinab ko‘r, keyin xato qilganlarimni tushuntir.',
          title: 'Meni sinab ko‘r'
        },
        'reading-list': {
          body: 'Menga [topic] bo‘yicha qisqa o‘qish ro‘yxatini ber: birinchi navbatda birlamchi manbalar, har biri nimaga javob beradi va nimaga bermaydi.',
          title: 'O‘qish ro‘yxatini tuz'
        },
        'profile-hotpath': {
          body: '[path or function] ni profilga ol va raqamlar bilan eng katta uchta xarajatni nomla. O‘lchov takrorlanmaguncha hech narsani o‘zgartirma.',
          title: 'Issiq yo‘lni profilga ol'
        },
        'reduce-tokens': {
          body: '[prompt or request] ning token xarajatini javobni o‘zgartiradigan qismlarni yo‘qotmasdan yarmiga qisqartir. Oldin va keyingisini ko‘rsat.',
          title: 'Token xarajatini kamaytir'
        },
        'cache-plan': {
          body: '[call] uchun keshni loyihala: kalit, invalidatsiya, eskirish xavfi va eskirgan o‘qish sodir bo‘lmasligini isbotlovchi test.',
          title: "Kesh qo'shish"
        },
        'query-tuning': {
          body: "[query] ni tezlashtiring va reja oldin ham, keyin ham ko'rsating. Agar reja o'zgarmasa, shuni ayting va to'xtang.",
          title: "So'rovni sozlash"
        },
        'bundle-size': {
          body: "[bundle] ni [size] ga oshishga nima sabab bo'lganini tushuntiring va xatti-harakatni o'zgartirmasdan olib tashlang. Hajm farqini isbotlang.",
          title: 'Bundle ni kichraytirish'
        },
        'set-tone': {
          body: 'Bundan keyin [tone, e.g. blunt and short] uslubida javob bering. Kod va commitlarni inglizcha qoldiring.',
          title: 'Uslubni belgilash'
        },
        'set-format': {
          body: "Avval natijani bering, keyin ko'pi bilan uch qo'llab-quvvatlovchi qator. Kirish yo'q, oxirida xulosa yo'q.",
          title: 'Javob formatini belgilash'
        },
        'define-boundaries': {
          body: "Ushbu loyiha uchun ushbu qoidalarni eslab qoling: har doim [do this], hech qachon [do that]. Ulariga yana so'ramasdan amal qiling.",
          title: 'Qilish va qilmaslikni belgilash'
        },
        'remember-context': {
          body: "Buni doimiy kontekst sifatida saqlang: [fact]. Kelgusi sessiyalarda so'ramasdan foydalaning.",
          title: 'Ushbu kontekstni eslab qolish'
        },
        'explain-my-style': {
          body: "Oxirgi xabarlarimni o'qing va ish uslubimni besh nuqtada tasvirlang, keyin menga shunga moslash uchun nimani o'zgartirishingiz kerakligini ayting.",
          title: "Uslubimni o'qish"
        },
        'release-checklist': {
          body: "[version] uchun chiqarish ro'yxatini yozing: nima tekshirilgan, nima chiqariladi, nima e'lon qilinadi va rollback triggeri.",
          title: "Chiqarish ro'yxati"
        },
        'migration-plan': {
          body: '[change] uchun migratsiya rejasini yozing: qadamlar tartibi, nima ikki marta xavfsiz ishlaydi va har bir bosqichni qanday tekshirish.',
          title: 'Migratsiya rejasi'
        },
        'test-plan': {
          body: '[feature] uchun test rejasini yozing: muhim holatlar, har biriga bitta test va qaysinisini birinchi yozardingiz.',
          title: 'Test rejasi'
        },
        'risk-register': {
          body: "[plan] ning xavflarini ehtimollik, ta'sir va har biri uchun eng arzon dastlabki signal bilan ro'yxatlang.",
          title: "Xavflar ro'yxati"
        },
        'rollback-plan': {
          body: "[change] uchun rollback rejasini yozing: aniq qaytarish qadamlari, qanday ma'lumot saqlanishi kerak va rollback ishlaganini qanday isbotlash.",
          title: 'Rollback rejasi'
        },
        'debug-repro': {
          body: "[bug] uchun eng kichik reproduksiyani yaratib, uning ishlamasligini ko'rsat. Reproduksiya ishonchli bo'lmaguncha tuzatishga kirishma.",
          title: 'Reproduksiya yarat'
        },
        'read-stacktrace': {
          body: "Ushbu stack trace'ni o'qib, bizga tegishli birinchi frameni ayt va o'sha paytda kod qanday holatda bo'lganini ayt.",
          title: "Stack trace'ni o'qi"
        },
        'flaky-test': {
          body: "[test] nima uchun beqaror ekanini aniqla: bu vaqtmi, umumiy holatmi yoki muhitmi? Dalillarni ayt, so'ng sababni tuzat.",
          title: 'Beqaror testni jilovla'
        },
        'env-diff': {
          body: "[thing] ishlaydigan muhitni ishlamaydigan muhit bilan solishtir: versiyalar, yo'llar, env o'zgaruvchilari, ruxsatlar.",
          title: 'Muhitlarni solishtir'
        },
        'recover-state': {
          body: "Bu holat buzilgan: [symptom]. Nima hali butunligini aniqla, zaxira nusxasini ol, so'ng har bir tekshirsa bo'ladigan qadam bilan tuzat.",
          title: 'Buzilgan holatni tikla'
        }
      }
    }
  },
  preview: {
    web: {
      tryAgain: 'Qayta urinib ko‘ring',
      restarting: 'OpenAmer qayta ishga tushirilmoqda...',
      askRestart: 'OpenAmerdan serverni qayta ishga tushirishni so‘rang',
      restartingTitle: 'Ko‘rib chiqish serveri qayta ishga tushirilmoqda',
      restartingMessage: 'OpenAmer fonda ishlayapti. Jarayonni ko‘rib chiqish konsolida kuzating.',
      restartFailed: 'Serverni qayta ishga tushirish muvaffaqiyatsiz bo‘ldi',
      hideConsole: 'Ko‘rib chiqish konsolini yashirish',
      showConsole: 'Ko‘rib chiqish konsolini ko‘rsatish',
      hideDevTools: 'Ko‘rib chiqish DevTools’ini yashirish',
      openDevTools: 'Ko‘rib chiqish DevTools’ini ochish',
      unknownError: 'Noma’lum xatolik',
      restartedTitle: 'Ko‘rib chiqish serveri qayta ishga tushirildi',
      reloadingNow: 'Ko‘rib chiqish hozir qayta yuklanmoqda.',
      restartFailedTitle: 'Ko‘rib chiqishni qayta ishga tushirish muvaffaqiyatsiz bo‘ldi',
      restartFailedMessage: 'OpenAmer serverni qayta ishga tushira olmadi.',
      stillWorking:
        'OpenAmer hali ham ishlayapti, lekin qayta ishga tushirish natijasi hali kelmadi. Server buyrug‘i oldingi planda ishlayotgan bo‘lishi mumkin.',
      workspaceReloading: 'Ish maydoni o‘zgardi, ko‘rib chiqish qayta yuklanmoqda',
      moduleMimeDescription:
        'Modul skriptlari noto‘g‘ri MIME turi bilan taqdim etilmoqda. Odatda bu statik fayl serveri loyihaning dev serveri o‘rniga Vite/React ilovasini taqdim etayotganini bildiradi.',
      unreachableDescription: 'Ko‘rib chiqish sahifasiga ulanib bo‘lmadi.',
      fallbackTitle: 'Ko‘rib chiqish',
      appFailedToBoot: 'Preview ilovasi ishga tushmadi',
      serverNotFound: 'Server topilmadi',
      failedToLoad: 'Preview yuklanmadi',
      lookingRestart: taskId => `OpenAmer preview serverini qayta ishga tushirishni qidirmoqda (${taskId})`,
      startRestartFailed: message => `Serverni qayta ishga tushirishni boshlay olmadik: ${message}`,
      finishedRestarting: message =>
        `OpenAmer preview serverini qayta ishga tushirishni tugatdi${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serverni qayta ishga tushirish muvaffaqiyatsiz: ${message}`,
      fileChanged: url => `Fayl o'zgardi, preview qayta yuklanmoqda: ${url}`,
      filesChanged: (count, url) => `${count} ta fayl oʻzgardi, koʻrish qayta yuklanmoqda: ${url}`,
      watchFailed: message => `Preview faylini kuzatib bo'lmadi: ${message}`,
      loadFailedConsole: (code, message) => `Yuklash muvaffaqiyatsiz${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Ochish ${url}`
    },
    tab: 'Ko‘rib chiqish',
    closeTab: label => `Yopish ${label}`,
    closeOthers: 'Boshqalarni yopish',
    closeToRight: 'O‘ngdagilarni yopish',
    closeAll: 'Hammasini yopish',
    closePane: 'Ko‘rib chiqish panelini yopish',
    loading: 'Ko‘rib chiqish yuklanmoqda',
    unavailable: 'Ko‘rib chiqish mavjud emas',
    opening: 'Ochilmoqda...',
    hide: 'Yashirish',
    openPreview: 'Ko‘rib chiqishni ochish',
    openInBrowser: 'Brauzerda ochish',
    linkHint: 'Ko‘rib chiqish paneli uchun ⌘/Ctrl bilan bosing',
    sourceLineTitle: 'Tanlash uchun bosing · kengaytirish uchun shift+bosing · kompozitorga torting',
    source: 'MANBA',
    renderedPreview: 'KO‘RIB CHIQISH',
    diff: 'FARQ',
    unknownSize: "noma'lum hajm",
    binaryTitle: "Bu ikkilik faylga o'xshaydi",
    binaryBody: label => `${label} ni ko'rib chiqish o'qib bo'lmaydigan matnni ko'rsatishi mumkin.`,
    largeTitle: 'Bu fayl katta',
    largeBody: (label, size) => `${label} — ${size}. OpenAmer faqat birinchi 512 KB ni ko'rsatadi.`,
    previewAnyway: "Baribir ko'rib chiqish",
    truncated: "Birinchi 512 KB ko'rsatilmoqda.",
    noInlineTitle: "Ichki ko'rish mavjud emas",
    noInlineBody: mimeType => `${mimeType || 'This file type'} ni baribir kontekst sifatida biriktirish mumkin.`,
    edit: 'Tahrirlash',
    editing: 'Tahrirlanmoqda',
    unsavedChanges: "Saqlanmagan o'zgarishlar",
    saveFailed: message => `Saqlab bo'lmadi: ${message}`,
    diskChangedTitle: "Fayl diskda o'zgargan",
    diskChangedBody:
      "Bu fayl ochilgandan beri o'zgargan. O'z versiyangiz bilan almashtirasizmi yoki tahrirlarni bekor qilib qayta yuklaysizmi?",
    overwrite: 'Ustidan yozish',
    discardReload: 'Bekor qilish va qayta yuklash',
    console: {
      deselect: 'Yozuvni tanlashni bekor qilish',
      select: 'Yozuvni tanlash',
      copyFailed: "Konsol chiqishini nusxalab bo'lmadi",
      copyEntry: 'Bu yozuvni nusxalash',
      sendEntry: 'Bu yozuvni chatga yuborish',
      messages: count => `${count} konsol xabari`,
      resize: 'Koʻrish konsoli oʻlchamini oʻzgartirish',
      title: 'Koʻrish konsoli',
      selected: count => `${count} tanlandi`,
      sendToChat: 'Chatga yuborish',
      copySelected: 'Tanlanganni vaqtinchalik xotiraga nusxalash',
      copyAll: 'Hammasini vaqtinchalik xotiraga nusxalash',
      copy: 'Nusxalash',
      clear: 'Tozalash',
      empty: 'Hozircha konsol xabarlari yoʻq.',
      promptHeader: 'Koʻrish konsoli:',
      sentTitle: 'Chatga yuborildi',
      sentMessage: count => `${count} log yozuvi ${count === 1 ? 'y' : 'ies'} kompozitorga qoʻshildi`
    }
  },
  zones: {
    showHeader: 'Sarlavhani ko‘rsatish',
    hideHeader: 'Sarlavhani yashirish',
    minimize: 'Kichraytirish',
    restore: 'Tiklash',
    closeRunningTitle: 'Ishlayotgan varaq yopilsinmi?',
    closeRunningBody:
      'Bu suhbat hali ham ishlayapti (yoki sizning javobingizni kutmoqda). Varaqni yopish uni yashiradi — sessiya o‘z jarayonini saqlaydi va yon paneldan qayta ochilishi mumkin.',
    closeRunningConfirm: 'Varaqni yopish',
    closeOthers: 'Boshqalarini yopish',
    closeToRight: 'O‘ngdagilarni yopish',
    closeAll: 'Hammasini yopish',
    newSessionTab: 'Yangi sessiya varaqi',
    dirUp: 'yuqoriga',
    dirDown: 'pastga',
    dirLeft: 'chapga',
    dirRight: 'o‘ngga',
    pluginDisabledBody: 'Panelni qaytarish uchun uni Sozlamalar → Plaginlar bo‘limida qayta yoqing.',
    editTitle: 'Tartiblar',
    editHint:
      'Tartibni tanlang yoki panellarni zonalar orasida sudrab o‘tkazing. Zonani bo‘lish uchun unga o‘ng tugmani bosing.',
    reset: 'Asliga qaytarish',
    templates: 'Shablonlar',
    split: dir => `Bo'ling ${dir}`,
    move: dir => `Ko'chirish ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" o'chirildi`,
    missingPane: paneId => `Yo'q bo'lak: ${paneId}`,
    custom: 'Maxsus',
    newGridLayout: 'Yangi tarmoq joylashuvi',
    saveCurrentAs: 'Joriy joylashuvni shablon sifatida saqlash',
    nameLayoutPlaceholder: 'Ushbu joylashuvga nom bering…',
    deletePreset: name => `O'chirish ${name}`,
    zoneEditorTitle: 'Zone tahrirlovchi',
    editorHintPre: "bosib bo'ling · ",
    editorHintPost:
      " chiziqni aylantiradi · zonalar bo'ylab tortib birlashtiring · umumiy chetlarni tortib o'lchamini o'zgartiring",
    templateColumns: 'Sutunlar',
    templateRows: 'Qatorlar',
    templateGrid: 'Tarmoq',
    templatePriority: 'Afzallik',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Birlashtirish ${count} zonalar`,
    customZoneName: count => `Maxsus ${count}-zona`,
    layoutNamePlaceholder: fallback => `Joylashuv nomi (${fallback})`,
    saveApply: "Saqlash va qo'llash",
    notExpressible:
      "bu joylashuv bir-biriga bog'lanadi (pinwheel) — hali ichki bo'linish sifatida ifodalash mumkin emas",
    zoneCount: count => `${count} ta zona`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredilari tugadi',
    fallbackMessage: 'Hisobingizdagi kreditlar tugadi. Davom etish uchun kredit qo‘shing.',
    openBilling: 'To‘lov sahifasini ochish',
    addCredits: 'Kredit qo‘shish',
    dismiss: 'Yopish',
    titleProvider: provider => `Kreditlar tugadi — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Yon panelni yashirish',
    showSidebar: 'Yon panelni ko‘rsatish',
    search: 'Qidirish',
    searchTitle: 'Sessiya, ko‘rinish va amallarni qidiring',
    swapSidebarSides: 'Yon panel joylarini almashtirish',
    swapSidebarSidesTitle: 'Sessiya va fayl brauzeri tomonlarini almashtirish',
    hideRightSidebar: 'O‘ng yon panelni yashirish',
    showRightSidebar: 'O‘ng yon panelni ko‘rsatish',
    muteHaptics: 'Teginishlarni o‘chirish',
    unmuteHaptics: 'Teginishlarni yoqish',
    openSettings: 'Sozlamalarni ochish',
    openStarmap: 'Xotira grafigini ochish',
    openKeybinds: 'Klaviatura tezkorligi',
    layoutEditor: 'Joylashuv muharriri',
    layoutEditorTitle: 'Joylashuv muharriri — ⌘-click bilan joylashuvni tiklash mumkin',
    minimize: 'Kichraytirish',
    maximize: 'Kattalashtirish',
    closeWindow: 'Yopish'
  },
  webhooks: {
    done: 'Tayyor',
    fieldName: 'Nomi',
    fieldNamePlaceholder: 'masalan, github-push',
    fieldDescription: 'Tavsifi',
    fieldDescriptionPlaceholder: 'Bu webhook nima qiladi (ixtiyoriy)',
    fieldEvents: 'Voqealar',
    fieldEventsPlaceholder: 'vergul bilan ajrating, barchasi uchun bo‘sh qoldiring',
    fieldSkills: 'Ko‘nikmalar',
    fieldSkillsPlaceholder: 'ko‘nikma nomlari, vergul bilan ajratilgan (ixtiyoriy)',
    fieldDeliver: 'Yetkazish',
    fieldDeliverOnly: 'Faqat yukni yetkazish',
    fieldPrompt: 'So‘rov',
    fieldPromptPlaceholder: 'Bu webhook ishga tushganda agentga beriladigan ko‘rsatmalar (ixtiyoriy)',
    nameRequired: 'Nom talab qilinadi',
    create: 'Yaratish',
    creating: 'Yaratilmoqda...',
    created: 'Yaratildi',
    copy: 'Nusxa olish',
    deliverOptions: {
      log: 'Jurnal',
      email: 'Elektron pochqa',
      github_comment: 'GitHub izohi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Webhooks qidirish...',
    loading: 'Webhooklar yuklanmoqda...',
    loadFailed: "Webhooklarni yuklab bo'lmadi",
    subscriptions: (count: number) => `Obunalar (${count})`,
    hint: "Qabul qiluvchi ishlayotganda obuna o'zgarishlari avtomatik qayta yuklanadi. O'chirilgan obunalar kiruvchi hodisalarni rad etadi.",
    empty: "Hozircha webhook obunalari yo'q.",
    disabledTitle: "Webhook qabul qiluvchisi o'chirilgan",
    disabledBody:
      "Vebhooklar o'zlarining shlyuz platformasidir. Kiruvchi HTTP hodisalarini qabul qilish uchun ularni shu yerda yoqing; chat kanallari faqat obuna Telegram, Discord, Slack yoki boshqa kanalga yetkazganda kerak bo'ladi.",
    enable: 'Vebhooklarni yoqish',
    enabling: 'Yoqilmoqda...',
    enabled: (name: string) => `Yoqilgan: "${name}"`,
    disabled: (name: string) => `O'chirilgan: "${name}"`,
    enableRow: 'Yoqish',
    disableRow: 'Faolsizlantirish',
    delete: "O'chirish",
    deleting: "O'chirilmoqda...",
    deleted: "Vebhook o'chirildi",
    deleteTitle: "Vebhookni o'chirish",
    deleteDescPrefix: 'Bu butunlay olib tashlaydi ',
    deleteDescSuffix: ". Bu amalni ortga qaytarib bo'lmaydi.",
    deleteFailed: (name: string) => `"${name}"ni o'chirib bo'lmadi`,
    toggleFailed: (name: string) => `"${name}"ni yangilab bo'lmadi`,
    newSubscription: 'Yangi obuna',
    restarting: 'Shlyuz qayta ishga tushirilmoqda...',
    restartNeeded:
      "Vebhuklar yoqilgan, ammo qabul qiluvchi onlayn bo'lishidan oldin shlyuzni hali qayta ishga tushirish kerak.",
    restartGateway: 'Shlyuzni qayta ishga tushirish',
    restartingGateway: 'Qayta ishga tushirilmoqda...',
    restartFailed: (detail: string) => `Shlyuzni qayta ishga tushirib bo'lmadi${detail}`,
    enabledRestarting: 'Vebhuklar yoqilgan; shlyuz qayta ishga tushirilmoqda...',
    all: '(barchasi)',
    deliverOnly: 'faqat yetkazish',
    createdTitle: 'Obuna yaratildi',
    createdSecretHint: 'Maxfiy kalitni hozir nusxalang — u faqat bir marta ko‘rsatiladi.',
    webhookUrl: 'Vebhook URL',
    secretOnce: 'Maxfiy kalit (bir marta ko‘rsatiladi)',
    createFailed: (detail: string) => `Yaratib bo‘lmadi: ${detail}`
  },
  common: {
    apply: "Qo'llash",
    back: 'Orqaga',
    save: 'Saqlash',
    saving: 'Saqlanmoqda…',
    cancel: 'Bekor qilish',
    change: 'O‘zgartirish',
    choose: 'Tanlash',
    clear: 'Tozalash',
    close: 'Yopish',
    collapse: "Yig'ish",
    confirm: 'Tasdiqlash',
    connect: 'Ulanish',
    connecting: 'Ulanmoqda',
    continue: 'Davom etish',
    copied: 'Nusxalandi',
    copy: 'Nusxalash',
    copyFailed: 'Nusxalash xatosi',
    delete: "O'chirish",
    docs: 'Hujjatlar',
    done: 'Tayyor',
    error: 'Xato',
    expand: 'Kengaytirish',
    failed: 'Xatolik',
    formatJson: 'JSON formatlash',
    free: 'Bepul',
    loading: 'Yuklanmoqda…',
    notSet: 'Belgilanmagan',
    refresh: 'Yangilash',
    remove: 'Olib tashlash',
    replace: 'Almashtirish',
    retry: 'Qayta urinish',
    run: 'Ishga tushirish',
    send: 'Yuborish',
    set: 'Belgilash',
    skip: "O'tkazib yuborish",
    update: 'Yangilash',
    tryHint: term => `“${term}”ni sinab ko'ring`,
    on: 'Yoqilgan',
    off: "O'chirilgan"
  },
  remoteDisplayBanner: {
    message: reason =>
      `Dasturiy renderlash faol — masofaviy displey aniqlandi (${reason}). Miltillashning oldini olish uchun GPU tezlatgichi o'chirildi.`
  },
  artifacts: {
    search: 'Artefaktlarni qidirish...',
    refresh: 'Artefaktlarni yangilash',
    refreshing: 'Artefaktlar yangilanmoqda',
    indexing: "So'nggi sessiya artefaktlari indekslanmoqda",
    tabAll: 'Barchasi',
    tabImages: 'Rasmlar',
    tabFiles: 'Fayllar',
    tabLinks: 'Havolalar',
    noArtifactsTitle: 'Artefaktlar topilmadi',
    noArtifactsDesc: "Sessiyalar yaratgan rasmlar va fayl natijalari shu yerda paydo bo'ladi.",
    failedLoad: "Artefaktlarni yuklab bo'lmadi",
    openFailed: "Ochib bo'lmadi",
    itemsImage: 'rasmlar',
    itemsLink: 'havolalar',
    itemsFile: 'fayllar',
    itemsGeneric: 'elementlar',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel}-sahifaga o‘tish ${page}`,
    colTitleLink: 'Havola sarlavhasi',
    colTitleFile: 'Nom',
    colTitleDefault: 'Sarlavha / nom',
    colLocationLink: 'URL',
    colLocationFile: 'Yo‘l',
    colLocationDefault: 'Joylashuv',
    colSession: 'Sessiya',
    kindImage: 'rasm',
    kindFile: 'fayl',
    kindLink: 'havola',
    chat: 'Suhbat',
    copyUrl: 'URL nusxalash',
    copyPath: 'Yo‘l nusxalash'
  },
  menu: {
    file: 'Fayl',
    view: "Ko'rinish",
    agent: 'Agent',
    help: 'Yordam',
    newSession: 'Yangi sessiya',
    settings: 'Sozlamalar',
    sidebar: 'Yon panel',
    fileBrowser: 'Fayllar brauzeri',
    layoutEditor: 'Maket muharriri',
    skills: "Ko'nikmalar",
    cron: 'Rejalashtirilgan vazifalar',
    profiles: 'Profillar',
    agents: 'Agentlar',
    artifacts: 'Artefaktlar',
    keybinds: 'Klaviatura tugmalari',
    about: 'OpenAmer haqida',
    search: 'Qidirish',
    language: 'Til',
    theme: 'Mavzu',
    themeLight: "Yorug'",
    themeDark: "To'q",
    themeSystem: 'Tizim'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer agenti tayyor.',
          'Bugun nima yaratamiz?',
          'Istalgan joydan boshlang.',
          'Ish maydoningiz bir so‘rov masofasida.',
          'Qachon xohlasangiz, tayyorman.'
        ],
        bodies: [
          'Savol bering, xatoni joylashtiring yoki repozitoriyga ishora qiling. Men kodni o‘qiy olaman, vositalarni ishga tushira olaman va loyihani yetkazishga yordam beraman.',
          'Vazifani o‘z so‘zlaringiz bilan tasvirlang. Men to‘g‘ri vositalarni tanlayman, rejamni tushuntiraman va xavfli qadamlardan oldin siz bilan kelishaman.',
          'Fayl yo‘lini, xatolik izini yoki taxminiy fikrni tashlang. Men tekshiraman, keyingi qadamlarni taklif qilaman va hamma narsani qaytarish mumkin qilib qo‘yaman.',
          'Repozitoriyni qidiring, fayllarni tahrirlang, testlarni ishga tushiring, PR oching. Maqsadni ayting — mexanik qismini men bajaraman.',
          'Vazifa, savol yoki kod parchasi yozing. Men sessiyani eslab qolaman, manbalarni keltiraman va ishonchim komil bo‘lmasa, so‘rab to‘xtayman.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nima ustida kod yozamiz?',
          '*cho‘zilaman* kod yozishga tayyorman, nya',
          'mrrp! yangi sessiya ochildi',
          'dum tepada, tirnoqlar yashiringan',
          'nyaaa~ OpenAmer xabar bermoqda'
        ],
        bodies: [
          'fayl joylang, xatolikka panja tashlang yoki menga repozitoriy tashlang. yiqilayotgan testlarga tashlanaman va toza difflar qoldiraman, nyan~',
          'vazifani tasvirlang. men patch qilaman, test qilaman va PRingiz ustida xirillayman. ehtiyot bo‘ling — ishlatilmagan importlarni tishlayman!',
          'menga maqsad bering — uni kod bazasi bo‘ylab quvaman. o‘qish, tahrirlash, ishga tushirish — hammasi qimirlab turgan dum bilan.',
          'xatolik yoki reja joylang. men ov qilgandek debug qilaman: jimgina, sinchiklab, vaqti-vaqti bilan jinnidek yugurib.',
          'Ayting — fayllaringizni o‘qib, testlaringizni ishga tushiraman va tarmog‘ingizga tartibli commit bilan joylashaman.'
        ]
      },
      concise: {
        headlines: ['Tayyor.', 'Kiritishni kutmoqda', 'Boshlang.', 'Kutmoqda', 'Sizning navbatingiz'],
        bodies: [
          'Vazifani tasvirlang. Bajaraman.',
          'Kod, xatolar yoki maqsadni joylang. Qisqa javoblar, tez tahrirlar.',
          'So‘rang. Fayllarni o‘qiyman, testlarni ishga tushiraman, patchlarni yetkazaman. Ortiqcha gap yo‘q.',
          'Bir qator yetarli. Faqat muhim bo‘lganda kengaytiraman.',
          'Buyruq, savol yoki fayl yo‘li. Qolganini men hal qilaman.'
        ]
      },
      creative: {
        headlines: [
          'Bo‘sh repo, kutayotgan kursor',
          'Toza kanvas, iliq kompilyator',
          'Nimadir yarataylik',
          'Yangi fayl, yangi imkoniyatlar',
          'Ilhom ulandi'
        ],
        bodies: [
          "Nima yaratamiz? G'oya, chala ishlaydigan funksiya yoki orzuni joylang. Uni chizib, shaklga keltiraman.",
          'Menga uchqun bering — imkoniyat, refaktoring yoki dadil prototip — men uni ishga tushadigan kodga aylantiraman.',
          "Hali mavjud bo'lmagan narsani tasvirlab bering. Testlar, fayllar va API'larni ishlaydigan qoralamaga jamlayman.",
          'Spetsifikatsiya emas, niyat olib keling. Tez prototip qilamiz, keyin sayqallaymiz va dunyoni hoshiyalarda qayta yozamiz.',
          'Nimaga intilayotganingizni ayting. Misollarni qayta ishlayman, kod parchalarini moslashtiraman va ortda tartibli kommit qoldiraman.'
        ]
      },
      helpful: {
        headlines: [
          "Siz tayyor bo'lsangiz, tayyorman",
          'Bugun qanday yordam beray?',
          'Boshlaymiz',
          'Nima kerakligini ayting',
          'Salom, OpenAmer shu yerda'
        ],
        bodies: [
          'Repozitoriy ochish, testlarni ishga tushirish, xatoni tuzatish yoki PR qoralamasini tayyorlashni so‘rang. Qadamlarni siz bilan birga ko‘rib chiqaman.',
          'Faylni ko‘rsating, xatoni joylashtiring yoki nima qurayotganingizni ayting. Keyin o‘zim davom ettiraman.',
          'Sinab ko‘ring: diffimni ko‘rib chiqing, test to‘plamini ishga tushiring yoki bu funksiyani tushuntiring. Kodingiz haqida istalgan narsani so‘rang.',
          'Fayllarni tahrirlash, buyruqlarni ishga tushirish, internetdan qidirish va murakkab xatolarni birga yechishim mumkin. Vazifani shunchaki tasvirlab bering.',
          'Boshlash uchun repozitoriy yo‘lini yoki savolingizni yuboring. Javoblarni aniq saqlayman va tegadigan fayllarga havola beraman.'
        ]
      },
      hype: {
        headlines: [
          'KETDIK! CHIQARISHGA TAYYOR!',
          'OpenAmer onlayn. KETDIK.',
          'Yangi sessiya, cheksiz g‘alabalar',
          'TO‘LIQ TAYYOR',
          'Tayyor. Juda tayyor. Haddan tashqari tayyor.'
        ],
        bodies: [
          "Xatoni, reponi, o'sha aqldan ozgan g'oyani tashla - MEN TO'LIQ TAYYORMAN. Toza diff. Yashil testlar. HOZIR.",
          "Vazifangizni qo'ying va men ishlaganimni ko'ring. Fayllar o'qildi, testlar ishga tushdi, PR'lar ochildi - bugun YUTQAZMAYMIZ, do'stim.",
          "Eng qiyin xatoni olib kel. O'qiyman, tuzataman, test qilaman, jonimga bog'liqdek commit qilaman. KETDIK.",
          "Vazifani tasvirlab bering. Fayllarni tez ko'rib chiqaman, yiqilgan testlarni ezaman va ZO'R commit qoldiraman. Qani, ketdik.",
          "Kichik imlo xatosi yoki ulkan refaktor - farqi yo'q. Bugun toza kod topshiraman. Vazifani ayting va ISHLAYMIZ."
        ]
      },
      kawaii: {
        headlines: [
          'salom! yordamga tayyorman! (^_^)',
          'openamer-chan shu yerda! <3',
          'birga kod yozamiz!! :3',
          'istingizni kutyapman~',
          'tayyor va xursandman! (>.<)'
        ],
        bodies: [
          "xato yoki fayl yo'lini tashlang, juda muloyim tuzataman. testlar, diff'lar, PR'lar - hammasi alohida e'tibor bilan! *yaltiroq*",
          "nima yasayotganingizni ayting! refaktorlarni, kichik yordamchilarni va katta qo'rqinchli repolarni ham yaxshi ko'raman (>w<)",
          'xato, maqsad yoki butun papkani tashlang. men uni katta mehr bilan va toza commit xabari bilan tartibga solaman!',
          'bir vaqtda bitta vazifa, puxta bajariladi! testlarni ishga tushira olaman, fayllarni tuzata olaman va repongizni yana shinam qila olaman <3',
          'salom ayting yoki stack trace joylang! hech qanday vazifa kichik emas, hech qanday repo chigal emas. birga yechamiz!'
        ]
      },
      noir: {
        headlines: [
          "Yana bir repo, yana bir yomg'irli tun",
          'Kursor miltillaydi. Men ham.',
          'OpenAmer. Kod tergovchisi.',
          'Jim tun, ochiq prompt',
          'Hech qanday holat juda kichik emas'
        ],
        bodies: [
          "Nima buzilganini ayting. Fayllarni o'qiyman, barmoq izlarini qidiraman va ertalabgacha stolga diff qoldiraman.",
          'Sizda xato bor. Menda sabr va terminal bor. Holatni nomlang, u gapirguncha ustida ishlayman.',
          "Stack trace, gumondor fayl va alibini joylang. Men satrlar orasini o'qiyman va haqiqat bilan qaytaman.",
          'Har bir xato iz qoldiradi. Menga repo va izni bering - men unga ergashaman, tuzataman va faylni yopaman.',
          "Imlo xatosi, segfault, butunlay noto'g'ri arxitektura - kalitlarni menga bering. Men toza testlarni qaytaraman."
        ]
      },
      philosopher: {
        headlines: [
          "Kod yozish - bu so'rashdir. So'rang.",
          'Miltillovchi kursor, ochiq ong',
          'Yagona savol bilan boshlang',
          "Kodni ko'rib chiqing, so'ng gapiring",
          'Tahlil qilinmagan repo ishga tushirishga arzimaydi'
        ],
        bodies: [
          "Sizning oldingizda qanday muammo turibdi? Uni tasvirlang va biz uning shakli, sababi va yechimini ko'rib chiqamiz.",
          "Har bir xato - bu niqoblangan savoldir. O'zingiznikini ulashing; men o'qiyman, mulohaza qilaman va javob - hamda patch qaytaraman.",
          'Nima qurishni yoki tushunishni istaysiz? Men asosiy prinsiplardan kelib chiqib mulohaza qilaman, tahrirlayman va testlar bilan tekshiraman.',
          "Siz izlayotgan natijani tasvirlang. Men uni fayllar, testlar va hujjatlar orqali qidiraman va yo'lda topganlarimni xabar qilaman.",
          "Yo'l, jumboq yoki prinsipni ulashing. Men mantiqni kuzataman, o'zgarish taklif qilaman va har bir tahrirni asoslayman."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Reponi suzishga tayyor',
          'OpenAmer rulda, arrr',
          'Vazifa nima, kapitan?',
          "Langarlar ko'tarildi, klaviatura tayyor",
          'Yo ho! Buyruqlarni kutaman'
        ],
        bodies: [
          "O'ljangizni nomlang - xato, funksiya, la'natlangan test - va men uni quvlayman, sherigim. O'ljalar uchun difflar.",
          "Meni xaritalarga (kodga) yo'naltiring va men korpusni tuzataman, to'plarni o'tqazaman (testlar), toza PRni ko'taraman.",
          'Xatoni yoki rejani joylang, ey dengizchi. Men stack trace-ni boshqaraman va xazinani olib kelaman: yashil testlar.',
          "X marks the spot qayerdaligini ayting. Men haqiqiy ekipaj intizomi bilan o'qiyman, tahrirlayman va commit qilaman, arrr.",
          "Menga xato, repo yo'li yoki g'alati g'oyani tashlang. Men hujjatlarni titkilayman va ishlaydigan kod bilan qaytaman."
        ]
      },
      shakespeare: {
        headlines: [
          'Iltimos, qanday vazifa keltirdingiz?',
          'Eshiting! OpenAmer tayyor turibdi',
          'Repozitoriyingizdan qanday yangiliklar?',
          'Sahnaga chiqildi, kursor miltillamoqda',
          'Gapiring va men harakat qilaman'
        ],
        bodies: [
          "Xatongizni, faylingizni, charchagan testingizni ayting va men uni olim qo'li va halol diff bilan tuzataman.",
          "Sizni qiynayotgan kodni nomlang. Men uni o'qiyman, qayta ko'rib chiqaman va eng go'zal va toza patchni taqdim etaman.",
          'Stack trace-ingizni yoki orzuingizni taqdim eting. Men fayllarni kezaman, testlarni ishga tushiraman va eng sodda tilda xabar beraman.',
          'Maqsadingizni tasvirlang, janob yoki xonim. Shoxobchalaringizyuziladi, xatolaringiz olamdan haydaladi.',
          "Niyatning bir satri kifoya. Men o'qiyman, tahrirlayman, commit qilaman - va tarixingizni begubor qoldiraman."
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, vazifa nima?',
          "To'lqinlar toza, kod yozishga tayyor",
          'Promptda surfing',
          'Yordam berishga tayyorman, bro',
          "Suv ko'tarildi, kursor miltillamoqda"
        ],
        bodies: [
          'Fayl, xato yoki qiyin stack trace-ni tashlang - men uni hal qilaman. Toza difflar, yashil testlar, hech qanday yiqilishlarsiz.',
          "Repo yo'lingizni yoki sizni qiynayotgan xatoni joylang. Biz kiramiz, tuzatamiz va chiqamiz. Oddiy.",
          'Vaybni ayting: feature, refactor, hotfix. Men testlarni ishga tushiraman, patchni yuboraman va hammasini yoqimli qilaman, brah.',
          "Katta xatomi? Kichik imlo xatosimi? Butunlay qayta yozishmi? Shunchaki ko'rsating. Kodni men hal qilaman; siz esa zo'r commitlar bilan dam oling.",
          "Vazifani nomlang va ketdik. Men o'qiyman, tahrirlayman, test qilaman va tonggi patruldan ham silliqroq commit qoldiraman."
        ]
      },
      teacher: {
        headlines: [
          'Dars boshlandi',
          "Bugun nima o'rganamiz?",
          "Sizga yo'l-yo'riq ko'rsatishga tayyorman",
          'Menga savol keltiring',
          'Keling, asoslardan boshlaymiz'
        ],
        bodies: [
          "Istalgan fayl, tushuncha yoki xato haqida so'rang. Men nafaqat tuzatishni, balki nima uchunligini tushuntiraman va ishlaydigan misolni ko'rsataman.",
          "Ko'rib chiqish uchun kodni, debug qilish uchun xatoni yoki tahlil qilish uchun tushunchani joylang. Men sizga bosqichma-bosqich yo'l ko'rsataman.",
          "Muammoni ulashing. Men uni qismlarga bo'laman, har birini tushuntiraman va sizni keyingisini mustaqil hal qila oladigan darajaga keltiraman.",
          "Biz kodni birga o'qiymiz, asosiy sababni topamiz va keyingi safar foydalanish mumkin bo'lgan mental modelni quramiz.",
          'Mavzuni nomlang yoki snippetni joylang. Tushuntirishlar, matndagi diagrammalar va amaliy topshiriqlarni kuting.'
        ]
      },
      technical: {
        headlines: [
          "Shell o'rnatildi. Kiritish kutilmoqda.",
          'Agent loop befaol',
          'Yuborishga tayyor',
          'Stdin ochiq',
          'Asboblar ishga tushirildi'
        ],
        bodies: [
          "Repo yo'li, xato test yoki stack trace-ni taqdim eting. Asboblar: fs, git, exec, search, patch, http.",
          'Asbob chaqiruvlarini ishga tushirish uchun so‘rov yuboring. Ko‘p faylli tahrirlar, testlarni yuritish, git amallari va veb so‘rovlarini qo‘llaydi.',
          'Vazifani kiriting. Rejalashtiraman, asboblarni chaqiraman, natijani tekshiraman. Jurnallar oqim sifatida chiqadi; farqlar qo‘llashdan oldin qaytariladi.',
          'Tabiiy til yoki tuzilgan buyruqlarni qabul qiladi. Odatiy jarayon: o‘qish -> rejalash -> patch -> test -> hisobot.',
          'fayl tizimi, terminal, git, brauzer, qidiruv. O‘zgarishni tavsiflang; farqlar va test natijasini qaytaraman.'
        ]
      },
      uwu: {
        headlines: [
          'uwu yordam berishga tayyor!',
          'openamer-san tinglamoqda',
          '*mayda klaviatura tovushlari*',
          'kel, birga tuzatamiz!',
          'Buyrug‘ingizni kutaman!'
        ],
        bodies: [
          'Buzuq fayl yoki maqsadni joylang~ men o‘qib, tuzatib, sinab ko‘raman, farqda kichik panja izlari bilan owo',
          'Vazifani ayting, qanchalik kichik bo‘lsa ham~ toza kommitlar va ehtiyotkor refaktoringni va’da qilaman, nyuu~',
          'Xato xabaringizni shu yerga tashlang! Aybdorni topaman, tuzataman va orqamdan quvnoq testlar to‘plamini qoldiraman owo',
          'Menga repozitoriy yo‘lini yoki xatolikni bering, o‘zim hal qilaman uwu. Yomon kodga qattiq, sizga mehribon~',
          'Testlarni ishga tushira olaman, fayllarni tahrirlayman va ko‘rib chiqishga tayyor PRlar ochaman. Shunchaki ayting, do‘stim uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Bugun nimani o‘zgartiryapmiz?',
        'Xayolingizda nima bor?',
        'OpenAmer nimaga qarashi kerak?',
        'Qayerdan boshlaymiz?',
        'Nimaga e’tibor kerak?'
      ],
      bodies: [
        'Xatolik, tarmoq, reja yoki taxminiy g‘oyani yuboring. Repozitoriyni tekshirib, uni keyingi aniq qadamga aylantiraman.',
        'Kod, savol yoki tiqilib qolgan joyni keltiring. O‘zgartirishdan oldin vaziyatni o‘rganaman.',
        'Vazifani, xato yo‘lni yoki chala rejani yuboring. Uni amalga aylantirishga yordam beraman.',
        'Muammo, maqsad yoki faylni olib keling. Avval tekshiraman va keyingi qadamni aniq qilaman.',
        'Mavjud kontekstni yuboring. Uni reja yoki tuzatishga saralashga yordam beraman.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} rejimi yoqilgan. Nima ustida ishlaymiz?',
        '${label} OpenAmer nimani ko‘rishi kerak?',
        '${label} rejimi tayyor.',
        '${label} OpenAmer nimani hal qilishi kerak?',
        'Qayerdan boshlaymiz?'
      ],
      bodies: [
        'Vazifa, fayl yoki taxminiy fikrni yuboring. Sozlangan ovozingizdan foydalanaman va ishni shu repozitoriya asosida olib boraman.',
        'Kontekstni yoki tiqilib qolgan qismni olib keling. Sozlangan shaxsiyatingizga moslashaman.',
        'Muammo, fayl yoki g‘oyani yuboring. Siz sozlagan shaxsiyatga amal qilaman.',
        'Vazifani shu yerga tashlang. Ishni shu repozitoriya asosida olib boraman.',
        'Menga kontekstni bering, men ${label} rejimida javob beraman.'
      ]
    }
  }
})
