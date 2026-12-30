import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// hz — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const hz = defineLocale({
  settings: {
    toolsets: {
      noProviderOptions:
        'Esta herramienta no tiene opciones de proveedor — activa y funciona con tu configuración actual.',
      noProviders: 'Actualmente no hay proveedores disponibles para esta herramienta.',
      ready: 'Listo',
      needsSignIn: 'Necesita iniciar sesión',
      needsSetup: 'Necesita configuración',
      openamerIncluded:
        'Incluido con una suscripción a OpenAmer — inicia sesión en el Portal de OpenAmer para activar.',
      openamerAuthNeededTitle: 'Inicia sesión en el Portal de OpenAmer',
      openamerAuthSignIn: 'Inicia sesión',
      openamerAuthDoneTitle: 'Portal de OpenAmer conectado',
      openamerAuthDoneMessage: 'Los backends de suscripción están ahora activos.',
      openamerAuthFailed: 'El inicio de sesión en el Portal de OpenAmer no se completó',
      noApiKeyRequired: 'No se requiere clave de API.',
      postSetupInstalledHint: 'Instalado. Re-ejecuta la configuración solo si algo está roto.',
      postSetupRun: 'Ejecutar configuración',
      postSetupRerun: 'Re-ejecutar configuración',
      postSetupInstalled: 'Instalado',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Iniciando…',
      postSetupCompleteTitle: 'Configuración completada',
      postSetupErrorTitle: 'Configuración completada con errores',
      webCapabilityUnset: 'no definido',
      webUseForSearch: 'Para búsqueda',
      webUseForExtract: 'Para extracción',
      webUsedForSearch: 'Backend de búsqueda',
      webUsedForExtract: 'Backend de extracción',
      loadingModels: 'Cargando catálogo de modelos…',
      modelSectionTitle: 'Modelo',
      modelInUse: 'En uso',
      modelDefault: 'predeterminado',
      modelInactiveHint: 'Selecciona este backend primero para cambiar su modelo.',
      modelSelectedTitle: 'Modelo seleccionado',
      terminalBackend: {
        sectionTitle: 'Backend de ejecución',
        loading: 'Verificando backends de ejecución…',
        failedLoad: 'No se pudieron cargar los backends de terminal',
        ready: 'Listo',
        needsSetup: 'Necesita configuración',
        unavailable: 'No disponible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionado',
        needsSetupHint:
          'Puedes seleccionar este backend ahora — los comandos fallarán hasta que la configuración esté completa.',
        selectedMessage: backend =>
          `Omarawiro wotjikondo nai ma ya ungura okupitira mu ${backend}. Ma vi ungura momautano omape.`,
        failedSelect: backend => `Ka pa pondwa okutoorora ${backend}`
      },
      loadingConfig: 'Kukwata konfigurasheni',
      savedTitle: 'Okutengesa hisebati dhi tondi',
      savedMessage: key => `${key} ya rundururwa.`,
      removedTitle: 'Kukata hisebati',
      removedMessage: key => `${key} ya toorwa mo.`,
      failedSave: key => `Ka tja sora okutuvika ${key}`,
      failedRemove: key => `Ka tja sora okutoora ${key} mo`,
      failedReveal: key => `Katji yenene okuraisa ${key}`,
      removeConfirm: key => `Susa ${key} mu .env?`,
      set: 'Tendi',
      notSet: 'Ondi tondi',
      selectedTitle: 'Omuwerero ochona',
      selectedMessage: provider => `${provider} nai ungura.`,
      failedSelect: provider => `Katji yenene okutoorora ${provider}`,
      failedLoad: 'Sere dhi kukonfigurasheni kuli load',
      openamerAuthNeededMessage: provider =>
        `${provider} ya pungurwa, nungwari kai ungura nga to riraisa mu Omuvero wa OpenAmer.`,
      postSetupHint: step =>
        `Ombazu ndji i hepa okutulwa mo rumwe (${step}). I ungura mokompiuta ndji — mape ya yakura ozominute ozongahu.`,
      postSetupCompleteMessage: step => `${step} ya tulwa mo.`,
      postSetupErrorMessage: step => `Tara orutjangwa rwa ${step}.`,
      postSetupFailed: step => `Katji yenene okuungurisa otutwamo twa ${step}`,
      webSearchActive: backend => `Paha: ${backend}`,
      webExtractActive: backend => `Pitisa: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nai ungurire ${capability} yonḓurungu.`,
      failedSelectCapability: provider => `Ka pa pondwa okutula ${provider}`,
      modelCount: count => `Omuhingo ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ma i ungura momautano omape.`,
      failedSelectModel: model => `Ka pa pondwa okutoorora ${model}`
    },
    providers: {
      disconnectInTerminal: 'Katamuka',
      removedTitle: 'Akounta oisereko',
      noProviderKeys: 'Hami zimuna moupandisi API keys.',
      searchKeys: 'Eta moupandisi…',
      noKeysMatch: 'Hami moupandisi uushike etanguloko.',
      localEndpoint: {
        title: 'Lokali / ekisango ekyengu',
        description: 'Kokonya `OpenAmer` ku ekisango ekye OpenAI-ekompatibile (Zyphra, vLLM, llama.cpp, Ollama, nj.k.).'
      },
      loading: 'Iikarererwa moupandisi...',
      connectAccount: 'Kwata akuneti',
      haveApiKey: 'Na API key ovahere?',
      intro:
        'Kwata ku subscription - ha API key okuteka kucopya. OpenAmer okutenga sign-in ye browser ovahere kwenye app ovahere',
      connected: 'Kwata',
      collapse: 'Kukwata',
      connectAnother: 'Kwata otya provider',
      otherProviders: 'Otya provider',
      disconnect: 'Kukupa',
      removeConfirm: provider => `Susa ${provider}?`,
      removeExternalGeneric: provider => `${provider} mai honaparwa i CLI yayo — i susa mbo.`,
      removeKeyManaged: provider => `${provider} ya pangwa okuza kokoki ya API. I toora mo Ozoki za API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kuturura ${provider}? Otji matji tjitisa "${command}" motjihuuriro okutjinda ondjivisiro yokuyaruka.`,
      removeTerminalRunning: provider => `Mapu tjitwa okukuturura ${provider} motjihuuriro…`,
      removedMessage: provider => `${provider} ya toorwa mo.`,
      failedRemove: provider => `Ka tja sora okutoora ${provider} mo`
    },
    sessions: {
      loading: 'Iikarererwa intango zotangurwa…',
      archivedTitle: 'Intango zotangurwa',
      archivedIntro:
        'Dimbambo dzotangurwa dzahilapo, kanye dzaenderereke kuzimwe meseho. Ctrl/⌘-click chat mu sidebar uutangure.',
      emptyArchivedTitle: 'Hami chat yotangurwa',
      emptyArchivedDesc: 'Tangura chat uuhide fanapo hano.',
      unarchive: 'Tanganuna',
      deletePermanently: 'Sera kokuthi',
      restored: 'Iitanganuneko',
      autoArchiveTitle: 'Tangura automatiki dimbambo dzo',
      autoArchiveDesc:
        'Tangura automatiki dimbambo usike uatoye. Dimbambo dyoikereke haitangurwi, uye hakuna chat yesiserwa — dimbambo dzotangurwa dzaenderereka fukuha hano.',
      autoArchiveDaysLabel: 'Tangura ova',
      autoArchiveDaysUnit: 'erusiku rwo kusinga',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Tjinda "${title}" nga aruhe? Ihi katji yenene okukotorwa.`,
      autoArchiveFailed: 'Ona kukwata okutenda okutshona',
      defaultDirTitle: 'Opujji ye project omuharare',
      defaultDirDesc:
        'Oseeshen ye session ku kerefu kwenye mfumu hawezi kerefu otya. Tende hawezi kurekebisha kwenye mfumu wahome.',
      defaultDirUpdated: 'Okutima gwa oprojecti dhiilile - kula chat (Ctrl/⌘+N) kwenye kudhila',
      defaultsTo: label => `Matji ungura na ${label} tji pe hi na ombangu.`,
      change: 'Kwedi',
      choose: 'Kwata',
      clear: 'Kukata',
      notSet: 'Ondi tondi',
      failedLoad: 'Sere dhi tondi seshen',
      unarchiveFailed: 'Kudhila seshen dhi tondi',
      deleteFailed: 'Kukata dhi tondi',
      updateDirFailed: 'Sere dhi okutima',
      clearDirFailed: 'Sere dhi kukata okutima'
    },
    closeSettings: 'Kupa pengolo',
    exportConfig: 'Kukupa konfigurasyon',
    importConfig: 'Kukupa impor konfigurasyon',
    resetToDefaults: 'Kukupa kwepapo',
    resetConfirm: 'Kukupa kwepofu kwe pengolo kwe OpenAmer?',
    exportFailed: 'Kukupa konfigurasyon kuhambelela',
    resetFailed: 'Kukupa kwepofu kuhambelela',
    nav: {
      providers: 'Okuhamba',
      providerAccounts: 'Okuhamba kwebi',
      providerApiKeys: 'Oviti vya API',
      providerCustomEndpoints: 'Omahunguriro nga to ritongere',
      gateway: 'Otjivero',
      apiKeys: 'Oviungurisiwa novivirikiro',
      keybinds: 'Ondjira ozombupi zotjipaturure',
      keysTools: 'Oviunguriro',
      keysSettings: '设置',
      mcp: 'MCP',
      archivedChats: 'Omahungiriro nga pungurwa',
      about: '关于',
      billing: '账单',
      notifications: 'Omazivisiro',
      plugins: '插件',
      groups: {
        chat: 'Pambere & mauzu',
        connect: 'Kupambura & makiyi',
        behavior: 'Iseko',
        surface: 'Kwandu',
        system: 'Sisitemu'
      },
      appearanceViews: {
        display: 'Kubonohana',
        language: 'Limi',
        pet: 'Mukwate',
        theme: 'Mbumba'
      },
      modelViews: {
        main: 'Mumbato omwene',
        fallback: 'Ombato diondura',
        auxiliary: 'Ombato diondunge',
        subagents: 'Owage diondunge',
        moa: 'Mbundu yowage'
      }
    },
    plugins: {
      title: 'Ovipulagini vyorutafura',
      blurb:
        'Oviwedewa vyomuhingo womurumendu momburo ndji — mbya kongorerwa pomuhingo, poo mbya teterwa mokatjato desktop-plugins (mwa kwaterwa na imbi OpenAmer mbi tjanga). Okuzimisa ku pitisa otjipulagini tjimanga, nu ku kara nao nangarire porumwe mbwa patururwa.',
      count: n => `${n} mbya twaerwa`,
      openFolder: 'Paturura okatjato kovipulagini',
      rescan: 'Tara rukwao',
      reveal: 'Raisa momurongerke womafayira',
      enable: '启用',
      disable: '禁用',
      failed: '失败',
      empty: 'Kape na ovipulagini vyorutafura mbya tulwa ngunambano.',
      kinds: {
        bundled: 'Kukwata',
        disk: 'Kwa diski',
        runtime: 'Oruveze rwokurungura'
      },
      manage: 'Rugana oplugini zaaagent'
    },
    notifications: {
      title: 'Amalwazi',
      intro:
        'Amalwazi ye desktop okuhamba, separa in-app toasts. Omuhona wa kushandisa: muntu kende kugandira settings yake.',
      enableAll: 'Tose amalwazi',
      enableAllDesc: 'Switchi ye kudhila. Tose kugandira omulwazi ye below.',
      focusedHint: 'Amalwazi ye completion iende osi OpenAmer i background.',
      kinds: {
        approval: {
          label: 'Tose kudhila',
          description: 'Komandi i li tona kudhila au kugandira.'
        },
        input: {
          label: 'Tose gandiro',
          description: 'OpenAmer a li tona kushema au kugandira password au secret.'
        },
        turnDone: {
          label: 'Jibu lya kuready',
          description: 'Kukwata iende osi OpenAmer i background.'
        },
        turnError: {
          label: 'Kukwata luswe',
          description: 'Kukwata iende siku ye kusweka.'
        },
        backgroundDone: {
          label: 'Kusebi ye background iende.',
          description: 'Komandi ye terminal ye background iende.'
        },
        credits: {
          label: 'Mibonera ye credit',
          description: 'Kugandira credit iende au iende.'
        }
      },
      test: 'Tose amalwazi ye test.',
      testTitle: 'OpenAmer',
      testBody: 'Omazuvakisiro ye ungura.',
      testSent:
        'Ondjezero ya hitisiwa. Tji pe hina otji raisiwa, tara omayandjerero womazuvakisiro wa OS yoye na Okujaterera / O Kandu Ndungisa.',
      testUnsupported: 'Omuhingo mbwi kau yandja omuhunga komazuvakisiro womuhingo omuini.',
      completionSoundTitle: 'Ondaka yokumana',
      completionSoundDesc:
        'I rira indu oruveze rwomukarere aruhe mana. Toorora ondaka ndja tunganekwa rukuru, nu u i puratene mba.',
      completionSoundPreview: 'Tara komurungu'
    },
    sections: {
      model: 'Otjihorera',
      chat: '聊天',
      appearance: '外观',
      workspace: 'Oruveze rwoviungura',
      safety: '安全',
      memory: "Ondjiviro n'ombatero",
      voice: '语音',
      advanced: '高级'
    },
    searchPlaceholder: {
      about: 'Kutoma OpenAmer Desktop',
      config: 'Paha omatunganeno...',
      gateway: 'Okukwatakana nomuvero...',
      keys: 'Paha ozongoro za API...',
      mcp: 'Paha ozoseva za MCP...',
      sessions: 'Paha omaraka nga pungurwa...'
    },
    modeOptions: {
      light: {
        label: 'Omuhaturu',
        description: 'Ombanda ye desktop omuhaturu'
      },
      dark: {
        label: 'Omuhonga',
        description: 'Opuhaka lwahari ye omuharara'
      },
      system: {
        label: 'Osistema',
        description: 'Tose osistema'
      }
    },
    appearance: {
      title: 'Omugarara',
      intro:
        'Onyuune ye desktop-only vikwamwe vaha hahari; mode controls brightness; theme controls accent palette and chat surface styling.',
      colorMode: 'Omuharara wa Culori',
      colorModeDesc: 'Tose mode ye futi osistema; let OpenAmer follow your system setting.',
      toolViewTitle: 'Omuhimba ye Okutima Call Display',
      toolViewDesc: 'Omuhimba tose payload ye okutima; Teknikal tose input/output yohali.',
      uiScaleTitle: 'Uhahari wa UI',
      uiScaleDesc: (percent: number) =>
        `I rundurura ounene womatjangwa nozombatero mouprograma auhe. Cmd/Ctrl puna +, - na 0 navyo vi ungura. Nambano: ${percent}%.`,
      translucencyTitle: "Okutima lw'okupa",
      translucencyDesc: 'Tose desktop ye kuna whole window. macOS and Windows only.',
      backdropTitle: 'Okuru ye Chat',
      backdropDesc: 'Omutu wa statue omuhari pa conversation.',
      embedsTitle: 'Okutima lwahona',
      embedsDesc:
        'Okuvike vaha hahari load from third-party sites (YouTube, X, …). Tose shows a placeholder until you allow each one; Always loads them automatically; Off keeps plain links.',
      embedsAsk: 'Tose',
      embedsAlways: 'Kuru',
      embedsOff: 'Kaha',
      embedsReset: (count: number) => `Rukurura ${count} ya pitikwa ${count === 1 ? 'service' : 'services'}`,
      product: 'Okashona',
      productDesc: 'Veta vandu vereketa',
      technical: 'Teknikal',
      technicalDesc: 'Kukupa argumente veta vilo',
      themeTitle: 'Thema',
      themeDesc: 'Pallete ya desktop vya kale. Mode yeleli ye kuli.',
      themeProfileNote: profile => `Ya pungurirwa omuhingo wa ${profile} — omuhingo auhe u kara noruvara rwawo.`,
      installTitle: 'Ondjindje kutoka VS Code',
      installDesc:
        'Paste id ya extension ya Marketplace e.g. `dracula-theme.theme-dracula` to convert theme yako ye palette ya desktop',
      installPlaceholder: 'omuzemburukisi.otjiyandjura',
      installButton: 'Ondjindje',
      installing: 'Ondjindje...',
      installError: 'Ona kuveteka theme ye kale',
      installed: name => `“${name}” ya twarewa mo.`,
      removeTheme: 'Kukupa theme',
      importedBadge: 'Ongofulwa',
      pet: {
        title: 'Mbunga',
        intro: 'Adopt mbunga ye OpenAmer',
        restartHint: 'Mbunga neede restart ye quick. Quit reopen OpenAmer, come back here',
        on: 'Ye',
        off: 'Kahona',
        scaleTitle: 'Ongota',
        scaleDesc: 'Pura omwana wokuteka kudhi kudhi.',
        roamTitle: 'Kupenga',
        roamDesc: 'Tiyapo omwana ye veta kupenga.',
        chooseTitle: 'Pilwa omwana.',
        chooseDesc: 'Kupata omwana ye kudhila.',
        searchPlaceholder: 'Tafuta omwana…',
        unreachable: 'Siku na na omuhanga. Kurekea koneksheni.',
        noMatch: query => `Kape na ozonama zomonganda nḓa hitasana na "${query}".`,
        installedTag: 'Kupasheni.',
        generatedTag: 'Kupashile.',
        countCapped: (cap, total) => `Mapatururwa ${cap} womwa ${total} — tjanga okukendeparisa.`,
        count: n => `${n} onyama yonganda${n === 1 ? '' : 's'}.`,
        uninstall: name => `Fumitha ${name}`,
        delete: name => `Fumitha ${name}`,
        deleteTitle: name => `Fumitha ${name}?`,
        deleteBody: 'Kupusha omwana kudhi kudhi.',
        deleteConfirm: 'Kupusha.',
        rename: name => `Rundurura ena ra ${name}`,
        renameTitle: 'Kupata emenyu omwana.',
        renamePlaceholder: 'Tina emenyu omwana.',
        renameSave: 'Kusave.',
        exportPet: name => `Pitisa ${name}`,
        adoptFailed: slug => `Ka pe ya sora okuyakura ${slug}`,
        uninstallFailed: slug => `Ka pe ya sora okukutha ${slug}`,
        renameFailed: slug => `Ka pe ya sora okurundurura ena ra ${slug}`,
        exportFailed: slug => `Ka pe ya sora okuhitisa ${slug} pendje`,
        noneAvailable: 'Aya omwana okupa kudhi.',
        turnOnFailed: 'Siku na na kupa omwana kudhi.',
        turnOffFailed: 'Siku na na kupa omwana kushona.'
      },
      themeDescriptions: {
        cyberpunk: 'Ounene onene okutereka — matrix terminal',
        ember: 'Ounene onene okutereka — forge vibes',
        midnight: 'Ounene onene okutereka',
        mono: 'Ounene onene okutereka — minimal',
        openamer: 'Ounene onene okutereka OpenAmer',
        'openamer-2026': 'Oputi hokutanga, amisebenzi atiihile, omusungi wamaphilisi — ingekho ye 2026',
        slate: 'Oputi okutanga hokulenga — mfungu yomunhu lowulikilidhi',
        'openamer-2027':
          'Okandanda kombapira ndjozondondo, omururu wemanya romuriro, otjisignale otjimbururura imwe — otjipungu tja 2027'
      },
      themeSearchPlaceholder: 'Eka emafini akho kana i-VS Code Marketplace…',
      themeMarketplaceTag: 'Kusuka i-VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer yokomesa',
      version: value => `Orupe ${value}`,
      versionUnavailable: 'Version ye kutowana.',
      updates: 'Okukwata',
      checkNow: 'Kuta hwendo',
      checking: 'Kuta hwendo...',
      seeWhatsNew: 'Tona okukwata',
      updateNow: 'Okukwata hwendo',
      releaseNotes: 'Okuvanda talo',
      onLatest: 'Ondipo kudhi okukwata kwebi',
      installing: 'Okukwata iwe iinda kuinda',
      cantUpdate: 'Build yiine okuvanda kudhi iinda app.',
      cantReach: 'Sikuwe okuvanda kudhi server.',
      tapCheck: 'Tuta okukwata kudhi kuta okukwata.',
      updateReady: count => `Omatururiro omape ye ri popezu (ye na omarundururiro ${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Ya konḓononwa korusenina ${age}`,
      justNowSuffix: '· hwendo',
      automaticUpdates: 'Okukwata kwebi',
      automaticUpdatesDesc: 'OpenAmer kuta okukwata kwebi kwendje kuli ku tona okukwata.',
      branchCommit: (branch, commit) => `Otjipanda ${branch} · Etjangero ${commit}`,
      never: 'Otjomu',
      justNow: 'hwendo',
      minAgo: count => `Ozominute ${count} mbya kapita`,
      hoursAgo: count => `Ozowiri ${count} nd za kapita`,
      daysAgo: count => `Omayuva ${count} nga kapita`
    },
    config: {
      none: 'Osamwenyo',
      noneParen: '(Osamwenyo)',
      builtinOnly: 'Kwebi kwebi',
      notSet: 'Osati',
      commaSeparated: 'values ye komati ye patikire',
      loading: 'Oku etuulile configuration ye OpenAmer...',
      emptyTitle: 'Oku osise kudera',
      emptyDesc: 'Section ine osise kudera setings ye patikire',
      failedLoad: 'Setings ye etuulile',
      autosaveFailed: 'Autosave ye etuulile',
      imported: 'Config ye patikishe',
      invalidJson: 'Config JSON ye ine',
      keepAwakeTitle: 'Tukore komputa ye waku',
      keepAwakeDesc: 'Tose komputa ye waku ye tunda; display ye patikise'
    },
    credentials: {
      pasteKey: 'Key ye patikisa',
      pasteLabelKey: label => `Namata ehongoro ${label}`,
      optional: 'Ye patikise',
      enterValueFirst: 'Kwerte value ye patikise first',
      couldNotSave: 'Oku tose ku save credential',
      remove: 'Tosele',
      getKey: 'Geta key',
      saving: 'Kusave'
    },
    envActions: {
      actionsFor: label => `Oviungura vya ${label}`,
      credentialActions: 'Actions ye credential',
      manageInKeys: 'Manage ye API Keys',
      docs: 'Omatjangwa',
      hideValue: 'Holeka ondando',
      revealValue: 'Raisa ondando',
      replace: 'Pingenisa',
      set: 'Tura',
      clear: 'Pukuta'
    },
    gateway: {
      loading: 'Omatunino womuvero maye retwa...',
      unavailableTitle: 'Omatunino womuvero kaye po',
      unavailableDesc: 'Oruambukiro rwa IPC rwokompiuta karu raisa omatunino womuvero.',
      title: 'Okukwatathana nomuvero',
      envOverride: 'Omatunino womaundjiro maye pingenisa',
      intro:
        'OpenAmer yokompiuta i kutu omuvero wayo woponepa tjinene. Ungurisa omuvero wokokure tji mo vanga kutja ongurameno ndji i yandise ombinga yomerikotameneno ya OpenAmer ndji mai ungura rukuru pokompiuta ingwi poo kombunda yomupitithise omuhepundjo. Toorora omuhingo pu pehi kutja u pewe omukarere wayo wokokure.',
      appliesTo: 'I ungura ku',
      allProfiles: 'Ozoprofayele azehe',
      defaultConnection: 'Ekwatakaneno ryokutameka koprofayele aihe ndji hi na eyarukiro rayo oveni.',
      profileConnection: profile =>
        `Ekwatakaneno ndi ungurisiwa nungwari “${profile}” i ri oprofayele ndji ungura. Toorora Ungurisa omuvero wokutameka okukondorora eyarukiro rayo.`,
      envOverrideTitle: 'Oviṋa vyomaturiro mbi runduruka vi hongorera oruveze ndwi rwokotafura.',
      envOverrideDesc:
        'Paha OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN okukahungurisa ondungameno ndji pungurwa pehi.',
      modeTitle: 'Omuhingo wekwatakaneno',
      localTitle: 'Omuvero woponḓa',
      localDesc:
        'Ombwela OpenAmer backend ye okuwala kwenye okuvimbisa. Hini ino kugundira nawo na kugundwa kwenye okuvimbisa.',
      inheritTitle: 'Kubonga gateway ye kugundira.',
      inheritDesc: 'Runga override ye profile ye kugundira na kubonga connection ye kugundira.',
      remoteTitle: 'Gaderi ye okuwanda.',
      remoteDesc: 'Kubonga desktop ye shell kwenye okuwanda OpenAmer backend.',
      remoteAuthHint:
        'Gaderi ye kugundwa kwenye OAuth ye kubonga username ye password; gaderi ye self-hosted ye kubonga session token.',
      cloudTitle: 'Otjikamba tja OpenAmer',
      cloudDesc: 'Kugundwa once kwenye OpenAmer Cloud na kubonga abakulu ye account — no URL ye paste.',
      cloudSignInTitle: 'Otjikamba tja OpenAmer',
      cloudSignIn: 'Kugundwa kwenye OpenAmer Cloud',
      cloudSignedIn: 'Kugundwa kwenye OpenAmer Cloud',
      cloudNeedsSignIn: 'Kugundwa kwenye OpenAmer Cloud kuzvimbisa abakulu ye account.',
      cloudSignedInDesc:
        'Umuvumbuko wako kugundwa. Kubonga abakulu mu bitafuta; session ye kugundwa kugundwa kwenye okuvimbisa automatically.',
      cloudAgentsTitle: 'Abakulu gwako',
      cloudOrgPickerTitle: 'Chonga musawo',
      cloudOrgSelect: 'Kubonga',
      cloudOrgChange: 'Kubonga musawo',
      cloudOrgRole: role => `Otjiungura: ${role}`,
      cloudLoadingAgents: 'Kwindwa abakulu gwako…',
      cloudNoAgents: {
        before: 'Siku abakulu kwenye akunini. Kubona kwanini kwenye',
        linkText: 'OpenAmer Omuvumbuko',
        after: ', then kuvuna.'
      },
      cloudRefresh: 'kuvuna',
      cloudConnect: 'kukura',
      cloudConnecting: 'kukura…',
      cloudDiscoverFailed: 'Ona okuhura agents yu OpenAmer Cloud',
      cloudConnectFailed: 'Ona kukura na agent yi',
      cloudSignInFailed: 'OpenAmer Cloud okuganisa okuyange',
      cloudSignedOutTitle: 'Okuyange okuganisa yu OpenAmer Cloud',
      cloudSignedOutMessage: 'Okuvuna session yu OpenAmer Cloud.',
      cloudConnectedTitle: 'Kukura',
      cloudConnectedPill: 'Kukura',
      cloudConnectedTo: name => `Ya kwatakanena ku ${name}.`,
      cloudAgentProvisioning: 'Okutengesa…',
      cloudStatusLabel: status => `Ongaro: ${status}`,
      remoteUrlTitle: 'URL ya Remote',
      remoteUrlDesc: "URL ya Base y'remote dashboard backend. Path prefixes i-support, for example /openamer.",
      probing: 'Okuhura kutheni gateway i-authenticate…',
      probeError: 'Ona okuhura gateway yi tatu. Kucha URL — omuthengi wa auth i-napeuta once i-respond.',
      signedIn: 'Okuyange okuganisa',
      signIn: 'Kuganisa',
      signOut: 'Okuganisa',
      signInWith: provider => `Hita mo na ${provider}`,
      authTitle: 'Okutengesa',
      authSignedInPassword: 'Gateway o funcana username na password. O sign in; session o refresh automatic.',
      authSignedInOauth: 'Gateway o funcana OAuth. O sign in; session o refresh automatic.',
      authNeedsPassword: 'Gateway o funcana username na password. Sign in o authorize desktop app.',
      authNeedsOauth: provider =>
        `Omuvero mbwi u ungurisa OAuth. Hita mo na ${provider} okuṱunina otjiungurisiwa hi tjo kombiyuta.`,
      tokenTitle: 'Token session',
      tokenDesc: 'Token dashboard o funcana REST/WebSocket. Leave blank o keep saved token.',
      existingToken: value => `Otjiratwako tji tji ri po ${value}`,
      savedToken: 'Osimu',
      pasteSessionToken: 'Paste token session',
      testRemote: 'Rora omuvero wokokure',
      saveForRestart: 'Save o next restart',
      saveAndReconnect: 'Save na reconnect',
      diagnostics: 'Omahongononeno',
      diagnosticsDesc: 'Reveal desktop.log o file manager — useful o gateway fails start.',
      openLogs: 'Patura omatjangwa',
      incompleteTitle: 'Omuvero wokokure ka u yapurwa',
      incompleteSignIn: 'Enter remote URL na sign in ote before switch remote.',
      incompleteToken: 'Enter remote URL na session token ote before switch remote.',
      incompleteSignInTest: 'Enter remote URL na sign in ote before test.',
      incompleteTokenTest: 'Enter remote URL na session token ote before test.',
      enterUrlFirst: 'Enter remote URL first.',
      restartingTitle: 'Okukwatakana nomuvero ku matameke rukwao',
      savedTitle: 'Omarongerero womuvero ya yakwaterwa',
      restartingMessage:
        'OpenAmer yo kombiyuta mai kwatakana rukwao nomarongerero nga yakwaterwa — otjipaka matji kara tja paturuka.',
      savedMessage: 'Ya yakwaterwa okutameka rukwao kokurama.',
      connectedTo: (baseUrl, version) => `Ya kwatakanwa na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Omuvero wokokure mau yenene okukwatakanwa',
      signedOutTitle: 'Wa pita mo',
      signedOutMessage: 'Ekwatakaneno nomuvero wokokure ra susiwa.',
      failedLoad: 'Omarongerisiro womuvero ka ye yenene okutwarwa',
      signInFailed: 'Okuhita mo kwa panduka',
      signOutFailed: 'Okupita mo kwa panduka',
      testFailed: 'Omatereko womuvero wokokure ya panduka',
      applyFailed: 'Omarongerisiro womuvero ka ye yenene okutjita',
      saveFailed: 'Omarongerisiro womuvero ka ye yenene okuungurwa',
      sshTitle: 'Kwatakana okupitira mu SSH',
      sshDesc:
        'OpenAmer mai tangisiwa kokombiyuta yokokure okupitira mu SSH nokukwatakanisiwa ku indji otjiungurisiwa — ko na otjindu tjo kutangisa poo okuhongorera ove omuini. Ohepa okukwatakana nokombiyuta okupitira mu SSH nomakiyi nga ye ungura.',
      sshTrustHint:
        'Orukiyi rwokombiyuta ndwi maru raisiwa rutenga maru zeminwa nokupamisiwa; indu arwe tjinduka kombunda, okukwatakana maku patiwa.',
      sshHostTitle: 'Okompiuta omuhaka',
      sshHostDesc: 'omuruungurise@okompiuta-omuhaka, poo ena rokombanda rokompiuta omuhaka okuza mu ~/.ssh/config.',
      sshHostPick: 'Toorora okompiuta omuhaka…',
      sshHostPickTitle: 'Okompiuta omuhaka',
      sshHostPickDesc:
        'Ena rokombanda rokompiuta omuhaka okuza mu ~/.ssh/config, poo Toorora ove omuini okutjanga ena.',
      sshHostCustom: 'Okuhwa (ondjohamena)…',
      sshUserTitle: 'Omuuseri',
      sshUserDesc: 'Ombadiri = ~/.ssh/config ne kuseri wako gwa hone.',
      sshUserPlaceholder: 'ne ~/.ssh/config',
      sshPortTitle: 'Opuorti',
      sshPortDesc: 'Ombadiri = 22 ne Opuorti wa ~/.ssh/config.',
      sshKeyTitle: 'File ya kuseri',
      sshKeyDesc: 'Opu path ya key ya kuseri. Ombadiri = ssh-agent ne ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Opu path ya OpenAmer (ondjohamena).',
      sshOpenAmerPathDesc: 'Opu path yepo kudhi OpenAmer. Ombadiri = ondjohamena kuwapa.',
      sshOpenAmerPathPlaceholder: 'ondjohamena kuwapa.',
      sshTestConnection: 'Okuhona SSH',
      sshConnect: 'Kuweta',
      sshButtonsHint: 'Kusave gwa hone gwa launch yene. Kuweta gwa hone.',
      sshReachable: (host, platform) => `Mai yenene okuṱunwa: ${host} (${platform}) — OpenAmer ya munikwa`,
      sshIncompleteHost: 'Ondjohame host SSH kudhila kuweta.',
      sshErrUnreachable: 'Ona kudhi hone host SSH. Kwata host, port, ne network yako.',
      sshErrAuth:
        'Kusave ya SSH gwa hone. Kupa key yako kudhila ssh-agent (ssh-add) ne kuseteka IdentityFile ne ~/.ssh/config — OpenAmer kupa SSH kudhila interaktif.',
      sshErrHostKey:
        'Key ya host gwa hone kudhila kuweta yako. Kwata ini gwa hone gwe, ne kupa ssh-keygen -R <host> ne kuweta.',
      sshErrNotInstalled:
        'OpenAmer na lwili kudhi host yepo. Kupa yepo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ne kuseteka Opu path ya OpenAmer.',
      sshErrPlatform:
        'Platform yepo lwili kuwapa. OpenAmer mode SSH Desktop kuwapa Linux, macOS, ne Windows host yepo.',
      sshErrTimeout: 'SSH otele yotjirira. Host oti unreachable ka tji tuka.',
      sshErrUpdateRequired: 'Panga OpenAmer kuhost remote ka konekta me Desktop SSH.',
      sshErrUnknown: 'SSH otele oti tji tuka.'
    },
    keys: {
      loading: 'Kulunga API keys ka credentials...',
      failedLoad: 'API keys oti tji tuka kulunga.',
      empty: 'Sivulu configetwa kati ye category.'
    },
    mcp: {
      loading: 'Kulunga MCP servers...',
      failedLoad: 'MCP config oti tji tuka kulunga.',
      nameRequiredTitle: 'Oname tji tuka.',
      nameRequiredMessage: 'Tja kodhi MCP server a config key.',
      objectRequired: 'Server config oti tji tuka JSON object.',
      invalidJson: 'MCP JSON oti tji tuka.',
      saveFailed: 'Save oti tji tuka.',
      removeFailed: 'Remove oti tji tuka.',
      gatewayUnavailableTitle: 'Gateway oti unreachable.',
      gatewayUnavailableMessage: 'Konekta gateway ka kulunga MCP.',
      reloadedTitle: 'MCP tools otele yekulunga.',
      reloadedMessage: 'New tool schemas kodhina oti tji tuka kati ye turns.',
      reloadFailed: 'MCP reload oti tji tuka.',
      savedTitle: 'MCP server otele yepanga.',
      savedMessage: name => `${name} mai ungura kombunda yokutwarurura MCP.`,
      newServer: 'Server ohe',
      reload: 'Kukwata MCP',
      reloading: 'Kukwata...',
      emptyTitle: 'Hakuna server MCP',
      emptyDesc: 'Kudhisimba server stdio au HTTP kugura MCP tools',
      disabled: 'Kudambapo',
      editServer: 'Kondjera server',
      name: 'Ename',
      serverJson: 'JSON yokompiuta omuyandje',
      remove: 'Kudala',
      saveServer: 'Kudhisimba server',
      test: 'Kujenga koneksheni',
      testing: 'Kujenga...',
      testOk: count => `Ya hakaena — oviungurisiwa ${count}${count === 1 ? '' : 's'} vi ri po`,
      testFailed: 'Koneksheni iiyange',
      enableServer: name => `Ungurisa ${name}`,
      disableServer: name => `Isa ${name}`,
      serverEnabled: name => `${name} ya ungurisiwa — mai ungura momautiro omape.`,
      serverDisabled: name => `${name} kai ungura — otji ungura komautiro omape.`,
      toggleFailed: name => `Okutjinda ${name} kwa punduka`,
      tabServers: 'Ama-server',
      tabCatalog: 'Katalog',
      catalogLoading: 'Kuhura katalog MCP...',
      catalogLoadFailed: 'MCP katalog iiyange kudhila',
      catalogEmpty: 'Hakuna entries katalog',
      catalogInstalled: 'Ekwamile',
      catalogEnabled: 'Okutjipemba',
      catalogNeedsInstall: 'Tjikekwa ebuildu',
      catalogInstall: 'Ku install',
      catalogInstalling: 'Ku install etu',
      catalogInstallStarted: name => `Okutwapo ${name}... otji ungura komautiro omape tji kwa pu.`,
      catalogInstallFailed: name => `Okutwapo ${name} kwa punduka`,
      catalogEnvPrompt: name => `${name} mai vanga ouyevere wokuizivisa`,
      catalogEnvRequired: 'Tjikejire valo tose ebuildu',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} mai ungura`,
      statusConnecting: 'Ku linkana etu...',
      statusNeedsAuth: 'Tjikekwa okutjikeketa',
      statusError: 'Okuhona',
      statusOff: 'Opuhona',
      allServers: 'Omandume osoma',
      authenticatedTitle: 'Okutjikeketwa',
      authenticatedMessage: (server, count) => `${server}: ozongaruvyo ${count}`,
      waitingForBrowser: 'Kupanga kwa browser...',
      authenticate: 'Ku jeketa',
      unsavedConnect: 'Okutjikeketa otjikejire — hone mcp.json ku jeketa ku connect.',
      enableTool: tool => `Tjita kutja ${tool} i ungure`,
      disableTool: tool => `Tjita kutja ${tool} ai ungura`,
      noOutput: 'Haina output etu.'
    },
    model: {
      loading: 'Kupanga konfigerensi ya modeli...',
      appliesDesc: 'Oshipanga sesiões osoma. Use the model picker in the composer to hot-swap the active chat.',
      provider: 'Okujipika',
      model: 'Modeli',
      applying: 'Kupanga etu',
      defaultsLabel: 'Okuruvaro',
      reasoning: 'Kuzivutika',
      reasoningOff: 'Osheka',
      defaultsFailed: 'Ona okuvuta okuruvaro okutima',
      auxiliaryTitle: 'Mahanga ya kuvanda',
      resetAllToMain: 'Kuwanda kugana kwe main',
      auxiliaryDesc: 'Amathuba ya helper yakuva kwe main by okutima. Kuva model ya kuvanda kugana kugwara.',
      setToMain: 'Kupa kwe main',
      change: 'Kubwera',
      autoUseMain: 'Okuvanga · Kupa kwe main',
      providerDefault: '(Okuhamba okutima)',
      fallbackAdd: 'Kuva kuvanda',
      fallbackEmpty: 'Haina kuvanda — modeli okutima yakuva kuthi.',
      notInCatalog: 'Ona iwe kwebi listi ya modeli kwebi okuruvaro — ovikwata yakuva kwebakwamakamodelyi.',
      tasks: {
        vision: {
          label: 'Okutuntu',
          hint: "Kuzivutika gw'omuhanga"
        },
        web_extract: {
          label: 'Kuweta web',
          hint: "Kuzivutika gw'ori"
        },
        compression: {
          label: 'Kukompressa',
          hint: "Kukompressa gw'omuhanga"
        },
        skills_hub: {
          label: 'Okasamu kukwata',
          hint: 'Okasamu kushandja'
        },
        approval: {
          label: 'Okutenda',
          hint: 'Omuharare okutenda okutshona'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP okutenga okasamu'
        },
        title_generation: {
          label: 'Okutengesa otjize',
          hint: 'Otjize ovaseeshen'
        },
        curator: {
          label: 'Omukuru wokutshikira',
          hint: 'Okuhona okutendeka okusamu'
        }
      },
      moaDesc:
        'Lungisa amafungu aneembivi ava ngaka aoneka semimodeli pamusima pe-Mixture of Agents. Omufungisi ndiye modeli oshili — uutha sitende ngesitupa nokulamba hokutuma, uye iningi lemali yoku hokutuma iyaburiswa kumudangi wake.',
      staleAux: (count, names, provider) =>
        `${count} ombereka yokuvatera ${count === 1 ? '' : 's'} (${names}) mai kara rukwao ko ${provider}, kape model yoye omukuru.`,
      otherProviders: 'amadangi enge',
      setDefault: 'Beka omulungu',
      addPreset: 'Ongeza ofungu',
      addReference: 'Ongeza modeli yoku tala',
      aggregator: 'Omufungisi'
    },
    customEndpoints: {
      title: 'Otundu ekakwanyime',
      delete: 'Fura omutundu',
      emptyTitle: 'Hapana otundu ekakwanyime',
      emptyDesc: 'Ongeza omutundu omuenderana na OpenAI hokonye.',
      providerId: 'ID yohana',
      endpointUrl: 'URL yotundu',
      defaultModel: 'Mumbato omujikijime',
      apiKey: 'Kiyi yeAPI',
      useForNewChats: 'Shikena opambere omwene',
      discover: 'Tuna modha',
      newEndpoint: 'Endpoint mpya'
    },
    computerUse: {
      checking: 'Uchecking Computer Use status…',
      installHint: 'Installa cua-driver backend oku drive mashini iyi.',
      screenRecording: 'Kutora screen',
      driverHealth: 'Ubumwe bwa driver',
      ready: 'Computer Use iri ku ready. Bweba agent kutora app uo click ha mbati.'
    },
    uninstall: {
      dangerZone: 'Ikombo lyokuhana',
      confirm: 'Kwahamba uninstall',
      action: 'Kupa po OpenAmer',
      guiTitle: 'Uninstall Chat GUI kanye',
      guiDesc: 'Rambura desktop app iyi. OpenAmer agent, config yako, na chats zote zotama.',
      guiConsequence: 'desktop Chat GUI (app iyi na data yayo)',
      liteTitle: 'Uninstall GUI + agent, data yanga itama',
      liteDesc: 'Rambura app na OpenAmer agent, kana ko keep config, chats, na secrets ku reinstall epotulo.',
      liteConsequence: 'Chat GUI na OpenAmer agent (config, chats, na secrets zotama)',
      fullTitle: 'Uninstall yonke',
      fullDesc: 'Rambura app, agent, na data yonke yomundu - config, chats, mabindi arimo, secrets, logs.',
      fullConsequence: 'YONKE - Chat GUI, OpenAmer agent, na config yako yonke, chats, secrets, na logs'
    },
    billingUi: {
      threshold: 'Kizingo',
      thresholdAria: 'Kizingo kwa auto-refill',
      reloadTo: 'Reload kwa',
      reloadToAria: 'Inomero ye-auto-refill reload-to',
      turnOffQuestion: 'Kutumbeka auto-refill?',
      turnOff: 'Kutumbeka',
      disable: 'Kutitira',
      openVerification: 'Kutura okutereka okupatira',
      dismiss: 'Kutitira',
      waiting: 'Kutereka okupatira...',
      verifyToContinue: 'Patira opu kureke',
      openPortal: 'Kutura okupatira',
      currentPlan: 'Omutunda onene',
      scheduled: 'Omapatira',
      downgrade: 'Okuhitira onzala',
      backToBilling: 'Okupatira okupatira',
      plans: 'Omutunda',
      noPlans: 'Kaari omutunda onene opu kureke',
      tryAgain: 'Yandja okutereka'
    },
    memoryProvider: {
      loadFailed: error => `Omutunda okupatira okutereka okupatira: ${error}`,
      retry: 'Yandja',
      loading: 'Okutereka omutunda okupatira...',
      settingsTitle: label => `${label} okupatira`,
      pillSet: label => `${label} okupatira`,
      pillUnset: label => `${label} kaari okupatira`,
      fullConfig: 'Okupatira onene...'
    }
  },
  skills: {
    skillArchivedTitle: 'Skil arhiba',
    hub: {
      searchPlaceholder: 'Skil hubi bure',
      search: 'Bure',
      searching: 'Burekela...',
      connectingHubs: 'Kuxa skill hubs...',
      connectedHubs: "Kuxan' hubs:",
      featured: 'Skil huzaritse',
      landingHint: 'Bure hubi uku bure skil huzaritse kukuxa uronga rarafa, GitHub, neCommunity sources.',
      noResults: 'Hakuna skil huzaritse akatara hubi.',
      installed: 'Kukuxa',
      install: 'Kukuxa',
      installing: 'Kukuxa kudzinga...',
      uninstall: 'Kukuxa kufuna',
      uninstalling: 'Kukuxa kufuna kudzinga...',
      updateAll: 'Kukuxa kudzimba',
      updating: 'Kukuxa kudzinga...',
      preview: 'Huzaritso',
      scan: "Kuxan'ana",
      scanning: "Kuxan'ana kudzinga...",
      close: 'Kuunda',
      files: 'Rarafa',
      noReadme: 'Skil hauku `SKILL.md` huzaritso.',
      trust: {
        builtin: 'Rarafa rafa',
        trusted: "Kuxan'ana",
        community: 'Community'
      },
      verdictSafe: 'Kuhlu',
      verdictCaution: 'Kuhlu kudzinga',
      verdictDangerous: 'Kuhlu kafundhi',
      policyAllow: "Kukuxa kuxan'ana",
      policyAsk: "Kuxan'ana uku kukuxa",
      policyBlock: 'Kukuxa kufuna kufuna uronga rarafa',
      noFindings: 'Hakuna uronga rarafa rarafa.',
      updateStarted: 'Kukuxa kudzimba skil huzaritse...',
      actionFailed: 'Skil akatara akatara',
      actionLog: 'Log akatara',
      loadFailed: "Skil hubi hauku kuxan'ana",
      previewFailed: "Skil huzaritso hauku kuxan'ana",
      scanFailed: "Kuxan'ana uronga rarafa hauku kuxan'ana",
      searchFailed: "Hubi bure hauku kuxan'ana",
      resultCount: (count, ms) => `${count} omboneno${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Oruveze rwapwa: ${sources}`,
      findings: count => `${count} otjimonikwa${count === 1 ? '' : 's'}`,
      installStarted: name => `Okutwako ${name}...`,
      uninstallStarted: name => `Okukuthako ${name}...`
    },
    toolsetsRefreshFailed: 'Mbumba dzipundu hairu ku hakatumburwa',
    skillEnabled: 'Iyambo yesebwilisise',
    skillDisabled: 'Iyambo yilundisise',
    toolsetEnabled: 'Mbumba dzipundu dzesebwilisise',
    toolsetDisabled: 'Mbumba dzipundu dzilundisise',
    sortMostUsed: 'Inga ekwabaro',
    sortMostUsedDesc: '↓ Inga ekwabaro',
    sortLeastUsedAsc: '↑ Inga ngana',
    enableAll: 'Yisebwilisa hapo',
    disableAll: 'Yilundisa hapo',
    disableUnused: 'Yilundisa avo',
    bulkNoChange: 'Kambezu inavandjike.',
    provenance: {
      agent: 'Ihambelili',
      bundled: 'Iipangwa',
      hub: 'Omutima'
    },
    changesApplyNewSessions: "Ikotjura inahandeleka k'okiama oonena.",
    skillUpdated: 'Iyambo yatungulwa',
    edit: 'Tjindikila',
    archive: 'Akware',
    tabSkills: 'Omahango',
    tabToolsets: 'Opuvuliti',
    tabMcp: 'MCP',
    tabHub: 'Kwata Hub',
    all: 'Ombili',
    searchSkills: 'Kutatulula ovikel...',
    searchToolsets: 'Kutatulula okutu...',
    refresh: 'Kukura ovikel',
    refreshing: 'Okukura ovikel',
    loading: 'Kukula ukuvikele...',
    noSkillsTitle: 'Ovikel osi tjipepo',
    noSkillsDesc: 'Tusa kutatulula ovikuva kudhi kategori.',
    noToolsetsTitle: 'Okutu osi tjipepo',
    noToolsetsDesc: 'Tusa kutatulula query ovikuva.',
    noDescription: 'Okuvikele osi',
    configured: 'Okuvikelela',
    needsKeys: 'Tjipeleka keys',
    visionModelHint: 'Vision uses auxiliary model config — model ya kuvikele kuzoshwa kudhere, kuma-provider here.',
    visionModelLink: 'Chagua modeli vikuze in Settings → Models',
    toolsetsEnabled: (enabled, total) => `Oviunguriro ${enabled}/${total} vya tjangururwa`,
    configureToolset: label => `Ronga ${label}`,
    toggleToolset: label => `Tjangurura poo pata oviunguriro ${label}`,
    skillsLoadFailed: 'Ovikel vati tjipepo',
    appliesToNewSessions: name => `${name} ma i ungura momautano omape.`,
    failedToUpdate: name => `Ka pa pondwa okuhuhumisa ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} vyahwekururwa komahameneno omape.`,
    usageCount: count => `yaungurisiwa ${count}×`,
    emptyNoneFound: noun => `Kape na ${noun} ya monika`,
    emptyNothingMatches: query => `Kape na tji matji sasanene na “${query}”.`,
    emptyNoneAvailable: noun => `Kape na ${noun} ndji ri po nai.`,
    skillArchivedMessage: 'Tijatika via openamer curator restore.',
    tabPlugins: 'Oplugini',
    searchPlugins: 'Tura oplugini...',
    pluginsCount: n => `${n} ovipulugina`,
    pluginsEmptyTitle: 'Kauve oplugini kutjwa',
    pluginsEmptyDesc:
      'Kopelesa momwe mo repository ya Git kuhina — oplugini zaaagent zi kara zi tame ko kuza kwenyolwa.',
    pluginsNoMatch: 'Kauve oplugini ino kuya noku tura',
    pluginsLoadFailed: 'Ka na uwezo ko ku loda oplugini',
    pluginsInstall: 'Isa',
    pluginsInstallOk: name => `Oplugini "${name}" oku kopeliswa`,
    pluginsInstallFailed: 'Okopelesa oku hunga',
    pluginsInstallPlaceholder: 'omunini/repo okwa https://github.com/omunini/repo',
    pluginsRescan: 'Tura tjee',
    pluginsRescanFailed: 'Okutura tjee oku hunga',
    pluginsStatusDisabled: 'okutjimwa',
    pluginsStatusEnabled: 'okwenyolwa',
    pluginsSearchFailed: 'Okutura GitHub oku hunga',
    pluginsDiscoverAction: query => `Tura GitHub bakere "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} OpenAmer-plugin mu ${query} wa ṱona`,
    pluginsDiscoverEmpty: query =>
      `Kauve kutja GitHub bakere "${query}" — okutura ke na ku mona repository zi na topic ya openamer-plugin, noku tura GitHub ko na authentication ku na omikando. Kopelesa omunini/repo wetu kuhina momwe.`,
    pluginsStatusInactive: 'okutjimeka',
    pluginsToggleFailed: 'Ka na uwezo ko ku gunda omuriro woplugini'
  },
  messaging: {
    states: {
      connecting: 'Ku-hambanana',
      disabled: 'Hambangana',
      fatal: 'Erora',
      gateway_stopped: 'Hambanana go gohura',
      not_configured: 'Ku-gona gosa',
      pending_restart: 'Ku-hambaraba',
      retrying: 'Ku-hambaraba',
      startup_failed: 'Ku-goza go gohura',
      connected: 'Verbunden'
    },
    unknown: 'Ku-kohoro',
    hintPendingRestart: 'Ku-hambaraba hambanana eka status bar eka ku-hambaraba haka.',
    hintGatewayStopped: 'Ku-hambanana hambanana eka status bar eka ku-hambanana.',
    credentialsSet: 'Gosa gohura',
    needsSetup: 'Ku-gona gosa',
    gatewayStopped: 'Hambanana go gohura',
    getCredentials: 'Gosa ha eka hambanana',
    openSetupGuide: 'Ku-gona gosa go hambarana',
    required: 'Ku-gosa',
    recommended: 'Ku-hambaraba',
    noTokenNeeded:
      'Ku-hambanana ha hambakureti ha ga gohura token hena. Ku-hambarana hambarana haka, ha ku-hambanana eka hambarana haka.',
    enabled: 'Hambanana',
    disabled: 'Hambangana',
    unsavedChanges: 'Hambarana ha gohura',
    saving: 'Goza gohura...',
    saveChanges: 'Gohura hambarana',
    saved: 'Gohura',
    replaceValue: 'Hambaretsa gosa haka',
    openDocs: 'Ku-hambarana go hambarana',
    restartToApply: 'Ku-hambaraba haka go gohura hambanana go gohura.',
    restartToReconnect: 'Gosa ha gohura go gohura hambanana go gohura.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token hambanana',
        help: 'Ku-hambanana bot ne @BotFather, ha ku-hambaretsa token haka.',
        placeholder: 'Hambaretsa token hambanana hambakureti'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID hambakureti hambanana ha hambanana',
        help: 'Ku-hambaraba. ID numeric ha hambakureti hambanana ne @userinfobot. Haha eka hambanana haka, hambakureti ha hambanana gohura.'
      },
      TELEGRAM_PROXY: {
        label: 'URL hambakureti',
        help: 'Ku-gosa ha hambakureti ha hambanana gohura.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token hambanana',
        help: 'Ku-hambanana application eka portal go gohura hambakureti hambanana, ha ku-hambanana bot, ha ku-hambaretsa token haka.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID hambakureti hambanana hambakureti',
        help: 'Ku-hambaraba. ID hambanana hambakureti hambakureti.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Ngu yekwarero',
        help: 'kwanza, yote, kana kufumwa'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Yana abantu beDiscord bonke',
        help: 'Ngu kutanga peene. Kokuba kwakene, umuntu woose akafume botu message ngeko ya runyumbo isina.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID yekamboro yomudura',
        help: 'Kamboro unokatuma botu messages doro (cron output, ireminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Zina lekamboro yomudura',
        help: 'Zina lekamboro yomudura kumbanduko na output yestatus.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Yana abantu beiMessage bonke',
        help: 'Kokuba kwakene, ronga runyumbo lya BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Yana abantu beMattermost bonke'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kamboro yomudura'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Yana abantu beQQ bonke'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kamboro yomudura yeQQ',
        help: 'Kamboro kana grupu default ya kutumira cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Zina lekamboro yomudura yeQQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token yemubotu weSlack',
        help: 'Shisha token yemubotu oya eOAuth & Permissions hokwa kutura app yaSlack.',
        placeholder: 'Namatera otjipaturure tjomutjitji woviungura wa Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Otjipaturure tjotjirongwa tja Slack',
        help: 'Ungurisa otjipaturure tjotjirongwa tji tji hepa mokati kokuwondja kwehunganiro.',
        placeholder: 'Namatera otjipaturure tjotjirongwa tja Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ozondovisi zovahungirise va Slack mba pitikirwa',
        help: 'Tji raerwa. Handjununa ozondovisi zovahungirise va Slack nozokoma.'
      },
      MATTERMOST_URL: {
        label: 'URL yomuyandji',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Otjiraisiro tjoroboto'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ozondanda za ID zovarumatise mba yandjerwa',
        help: 'Ya rekomendwa. Ozondanda za ID zovarumatise va Mattermost, za pangurwa i ozokoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL yoserver yomeumbo',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Otjiraisiro tjokuyingira'
      },
      MATRIX_USER_ID: {
        label: 'ID yomurumatise woroboto',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ozondanda za ID zovarumatise va Matrix mba yandjerwa',
        help: 'Ya rekomendwa. Ozondanda za ID zovarumatise, za pangurwa i ozokoma, momuhingo wa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL yotjiyambukiro tja Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL yotjirambukiro tja signal-cli REST tji tji ungura.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Onomora yoterefona',
        help: 'Onomora ndji ya tjangerwe kotjirambukiro tjoye tja signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ovakarere va Signal mbe ve yandjerwa',
        help: 'Tji tjiviywa. Omatarero wa Signal nga pangurwa nozokoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Yandja otjirambukiro tja WhatsApp',
        help: 'Tji twaerwa otjikeṋa notjitjindiro tjokohi. Oto tji esa nao indu u hi na ondjiviro yokutja u tji hepa.'
      },
      WHATSAPP_MODE: {
        label: 'Omuhingo wotjirambukiro'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ovakarere va WhatsApp mbe ve yandjerwa',
        help: 'Tji tjiviywa. Ozononomora zoterefona poo omatarero wa WhatsApp nga pangurwa nozokoma.'
      }
    },
    search: 'Nachrichten suchen...',
    loading: 'Lädt Nachrichtenplattformen...',
    loadFailed: 'Nachrichtenplattformen konnten nicht geladen werden',
    advanced: count => `Ovyokombanda (${count})`,
    clearField: key => `Kohorora ${key}`,
    enableAria: name => `Pitisa ${name}`,
    disableAria: name => `Pirika ${name}`,
    platformEnabled: name => `${name} ya pitisirwa`,
    platformDisabled: name => `${name} ya pirikwa`,
    setupSaved: name => `Omatarero wa ${name} ya pungurwa`,
    keyCleared: key => `${key} ya kohororwa`,
    setupUpdated: name => `Omatungiro wa ${name} ya herururwa.`,
    failedUpdate: name => `Ka pa yenene okuherurura ${name}`,
    failedSave: name => `Ka pa yenene okuhupisa ${name}`,
    failedClear: key => `Ka pa yenene okukomba ${key}`,
    platformIntro: {}
  },
  commandCenter: {
    logSearchPlaceholder: 'Protokollzeilen filtern...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Arzt ausführen',
      doctorDesc: 'Installation, Konfiguration und Provider prüfen',
      securityAudit: 'Sicherheitsaudit',
      securityAuditDesc: 'Konfiguration und Skills auf riskante Einstellungen scannen',
      backup: 'Backup erstellen',
      backupDesc: 'Konfiguration, Erinnerungen, Skills und Sitzungen komprimieren',
      debugShare: 'Debug teilen',
      debugShareDesc:
        'Einen redigierten Bericht + Protokolle hochladen, sharebare Links erhalten (nach 6h automatisch löschen)',
      debugShareRunning: 'Debugbericht wird hochgeladen...',
      debugShareLinks: 'Teil-Links',
      debugShareFailed: 'Debug teilen fehlgeschlagen',
      copyLink: 'Link kopieren',
      linkCopied: 'Link kopiert',
      curator: 'Skillsammler',
      curatorDesc: 'Hintergrundüberprüfung veralteter Agent-Skills archivieren',
      curatorPaused: 'Pausiert',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktiviert',
      curatorNeverRan: 'Niemals gelaufen',
      resume: 'Fortsetzen',
      runNow: 'Jetzt ausführen',
      memoryData: 'Speicherdaten',
      memoryDataDesc: 'Vorinstallierte Speicherdateien in jeder Sitzung injiziert',
      builtinMemory: 'vorinstalliert',
      memoryFile: 'Agent-Speicher (MEMORY.md)',
      userFile: 'Benutzerprofil (USER.md)',
      empty: 'leer',
      resetMemory: 'Speicher zurücksetzen',
      resetUser: 'Profil zurücksetzen',
      resetAll: 'Beide zurücksetzen',
      resetFailed: 'Speicher zurücksetzen fehlgeschlagen',
      running: 'Läuft...',
      viewLog: 'Aktion-Protokoll',
      pause: 'Karu',
      curatorLastRun: when => `Okutjinda kokasenina ${when}`,
      memoryProvider: name => `Omuyandje ngu ma ungura: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Komba ${target}? Katji yenene okuundurwa.`,
      resetDone: files => `${files} ya kombwa.`,
      actionStarted: name => `${name} ya tameka — maku kongorerwa ombapira yovihokohoko...`,
      actionFailed: name => `${name} ya punduka okutameka`
    },
    logLevel: 'Ngu purifiera',
    close: 'Kupa Omulondo wokupangira',
    paletteTitle: "Paleti y'okupangira",
    back: 'Kwata',
    searchPlaceholder: 'Kusoma omutima na omulondo',
    goTo: 'Kuenda',
    goToSession: 'Kuenda omutima',
    branches: 'Ombango',
    commands: 'Okutekana',
    startInBranch: branch => `Omuhungiro omupe mu ${branch}`,
    commandCenter: 'Omulondo wokupangira',
    appearance: 'Ombadja',
    settings: 'Okutengesa',
    changeTheme: 'Kupanda ombadja',
    changeColorMode: "Kupanda mode y'okutjitjisa…",
    pets: {
      title: 'Okuru',
      placeholder: 'Kwetsa okuru…',
      loading: 'Kupanga petdex ombadja…',
      error: 'Ashipa kupa petdex ombadja.',
      staleBackend: "Kwata OpenAmer kudura okuru — bakendi y'okutengesa ovakulongelwa.",
      empty: 'Okuru akashike.',
      turnOff: 'Kukupa.',
      turnOn: 'Kupanda.',
      installed: 'Okutengesa.',
      generatedTag: 'Okukwata.',
      adoptFailed: 'Ashipa kudura okuru.',
      toggleFailed: 'Ashipa kugandjera okuru.',
      noneAvailable: 'Aka okuru ashike — kupanga one below kudura.'
    },
    generatePet: {
      title: 'Kukwata okuru.',
      placeholder: 'Kujulisha okuru kukwata…',
      promptHint: 'Tupa okujulisha, then press Enter kukwata four ombadja.',
      readyHint: 'Tjindika Okuyingira okutjita omihingo vine okuza komahandjauriro woye.',
      generate: 'Tjita',
      generating: 'Matjita…',
      retry: 'Tjita rukwao',
      hatch: 'Tutuka',
      spawning: 'Matji raisiwa…',
      hatching: 'Otjinamuinyo tjoye matji tutuka…',
      hatchingSub: 'Matji pewa omuinyo…',
      hatched: 'Tja tutuka!',
      hatchRow: (_state, done, total) => `Okutjanga otjiperendero ${done} tjo mu ${total}…`,
      hatchComposing: 'Okuvitwako kumwe…',
      hatchSaving: 'Pehi nokumana…',
      namePlaceholder: 'Yandja ena kotjinyama tjoye',
      staleBackend: 'Yeneneša OpenAmer kutja i ungure ozonyama.',
      backgroundHint: 'Mo yenene okupata otji — OpenAmer mai ku raerere tji ya mana.',
      slowProviderHint: 'Otji mape kambura ozominute omengi',
      remix: 'Hakanyisa rukwao',
      remixConfirmTitle: 'Hakanyisa omuhingo mbwi rukwao?',
      remixConfirmBody:
        'Otji matji ungura ombunga ombe yoviperendero vyokutenga, nokutjita otjiperendero hi otjotjikauriro. Otji mape kambura ozominute omengi.',
      genericError: 'Okuungura kwa punduka — kondja rukwao poo to toorora otjiyandjewa.',
      referenceImageTooLarge: 'Otjiperendero tjokutara otjinene unene. Ungurisa tjimwe tji tji ri kehi ya 16 MB.',
      referenceImageInvalid: 'Otjiperendero tjondjivisiro katji lesewa. Hakaena PNG, JPG, WebP poo GIF.',
      adopt: 'Tambura',
      startOver: 'Tameka ishewe'
    },
    installTheme: {
      title: 'Tura omuhingo…',
      pageTitle: 'Tura omuhingo',
      placeholder: 'Paha mondanda ya VS Code...',
      loading: 'Mapahwa mondanda...',
      error: 'Ondanda kai sora okuhungirirwa.',
      empty: 'Kape na omihingo mbi mavi hitasana.',
      install: 'Tura',
      installing: 'Matjiturwa...',
      installed: 'Tjiturwa',
      installs: count => `${count} omatungiro`
    },
    settingsFields: 'Oviwanja vyomatungiro',
    mcpServers: 'Ovakarere va MCP',
    archivedChats: 'Omakuyozunino nga pungurwa',
    sections: {
      maintenance: 'Omatjezero',
      sessions: 'Ovihako',
      system: 'Ondungiro',
      usage: 'Omaungurisiro'
    },
    sectionDescriptions: {
      maintenance: 'Omakezerero, omakopi wokupopera, omurangere, nozombuze zomuhupuro',
      sessions: 'Paha nokuhongorera ovihako',
      system: 'Oukaro, omatarero, noviungura vyondungiro',
      usage: 'Omaungurisiro wozotokeni, ondando, noviungura vyounongo motuveze'
    },
    nav: {
      newChat: {
        title: 'Omutumba omupe',
        detail: 'Tameka omutumba omupe'
      },
      settings: {
        title: 'Omatungiro',
        detail: 'Tunga OpenAmer yokompiuta'
      },
      skills: {
        title: 'Oviṋa mbi i yenena',
        detail: 'Ondjiviro, oviungurisiwa nozoseva za MCP'
      },
      messaging: {
        title: 'Okutumanga ombuze',
        detail: 'Tunga Telegram, Slack, Discord na vyarwe'
      },
      artifacts: {
        title: 'Oviungurwa',
        detail: 'Tara oviungurwa mbi ungurwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Otupa twomitumba',
        detail: 'Paha, kwatisa nu rera omitumba'
      },
      system: {
        title: 'Otjipaka tjongongorasaneno',
        detail: "Omuhunga womuvero, omatjangwa, okuhovarurura n'okutwapo oupe"
      },
      usage: {
        title: 'Otjipaka tjomahandisiro',
        detail: "Oviraisiro, ongushu, n'omirimo vyounongo"
      }
    },
    providerNavigate: 'Katuka',
    providerSessions: 'Ouveze womirimo',
    refresh: 'Twapo oupe',
    refreshing: 'Mapu twapo oupe...',
    noResults: 'Kape na ovihimwa mbi mavi hitasana.',
    pinSession: 'Kwatisa oruveze rwomurimo',
    unpinSession: 'Zikura oruveze rwomurimo',
    exportSession: 'Pitisa oruveze rwomurimo',
    deleteSession: 'Komba otjikaro',
    noSessions: 'Kape na ovikaro nguno.',
    gatewayRunning: 'Omuhitira womatjangero mau ungura',
    gatewayStopped: 'Omuhitira womatjangero wa isi okuungura',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ovikaro mbi mavi ungura ${count}`,
    restartGateway: 'Tameka omuhitira rukwao',
    gatewayRestartFailed: 'Okutameka omuhitira rukwao kwa paka.',
    updateOpenAmer: 'Tjinda OpenAmer',
    actionRunning: 'matji ungura',
    actionDone: 'tja mana',
    actionFailed: 'tja paka',
    actionStartedWaiting: 'Otjiungura tja tamekwa, matu undju okutjiwa kutja matji ende vi...',
    loadingStatus: 'Mape twikwa ondjamo...',
    recentLogs: 'Ozongwatjivisiro ozombunda',
    noLogs: 'Kape na ozongwatjivisiro peke za twikwa.',
    days: count => `${count}y`,
    statSessions: 'Ozombongarero',
    statApiCalls: 'Omayakero wa API',
    statTokens: 'Ovitjiraisiro vyokukotamo/okupita',
    statCost: 'Ondando ndja tetekerezewa',
    actualCost: cost => `yotjiri ${cost}`,
    loadingUsage: 'Mape twikwa omatjitisiro...',
    noUsage: period => `Kape na omatjitisiro momayuva ${period} nga kapita.`,
    retry: 'Kondja rukwao',
    dailyTokens: 'Otokena zeyuva arihe',
    input: 'Okuṱwamo',
    output: 'Okuṱundamo',
    noDailyActivity: 'Kape na ovikungura veyuva.',
    topModels: 'Ozomodela ozonene',
    noModelUsage: 'Kape na ozomodela nḓa ungurisiwa tjinene.',
    topSkills: 'Ounongo ounene',
    noSkillActivity: 'Kape na ounongo mbwa ungurisiwa tjinene.',
    actions: count => `Ovikungura ${count}`,
    logFile: 'Efayile romatjangwa'
  },
  webhooks: {
    disableRow: 'Kutanga',
    delete: 'Eruna',
    deleting: 'Ku eruna...',
    deleted: 'Webhook yoerengwa',
    deleteTitle: 'Eruna webhook',
    deleteDescPrefix: 'Uyu kutanga kutimana eri',
    deleteDescSuffix: '. Uyu hakuna ekutangwa.',
    newSubscription: 'Subscription mpya',
    restarting: 'Gateway uulikolela...',
    restartNeeded:
      'Webhooks ati hana ku shangwa, mbutu gateway ohangenekwa ku restart ka receiver nga tange ku online.',
    restartGateway: 'Ulika gateway',
    restartingGateway: 'Ku ulika...',
    enabledRestarting: 'Webhooks zikutanga; gateway uulikolela...',
    all: '(zose)',
    deliverOnly: 'ndi tumba',
    createdTitle: 'Subscription yaitumbwa',
    createdSecretHint: 'Kopeya sekreti ngoye — emba inoonekwa kamwe.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Sekreti (inkambekwa kamwe)',
    done: 'Basere',
    deliverOptions: {
      email: 'Emeili',
      github_comment: 'GitHub komente',
      log: 'Omukanda womahungi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Kondja ozohuka zourutuu...',
    loading: 'Ozohuka zourutuu maze pangwa...',
    loadFailed: 'Omahakerero wozombuze ka ye twaikwa',
    subscriptions: (count: number) => `Omaiyandjerero (${count})`,
    hint: 'Oviṋenge mbi vya rundururwa momaiyandjerero vi twaikwa ngahongwe indu omuyakure pe ungura. Omaiyandjerero ngu ya pindikwa ye yanda oviṋenge mbi mavi vanga.',
    empty: 'Kape na omaiyandjerero womahakerero wozombuze nai.',
    disabledTitle: 'Omuyakure womahakerero wozombuze wa pindikwa',
    disabledBody:
      'Omahakerero wozombuze ye na onḓila yao yokuyandja omapu. Ye pitikiza mba okuyakura oviṋenge vya HTTP mbi mavi vanga; ozonḓila zomapopasaneno ze hepa uriri indu eiyandjerero ndi mari tumu ku Telegram, Discord, Slack, poo konḓila imwe.',
    enable: 'Pitikiza omahakerero wozombuze',
    enabling: 'Mape pitikizwa...',
    enabled: (name: string) => `Ya pitikizwa: "${name}"`,
    disabled: (name: string) => `Ya pindikwa: "${name}"`,
    enableRow: 'Pitikiza',
    deleteFailed: (name: string) => `Ka pa sora okuṱuna "${name}"`,
    toggleFailed: (name: string) => `Okuyandja oupe ku "${name}" akukwa yenene`,
    restartFailed: (detail: string) => `Okutameka rukwao omuvero akukwa yenene${detail}`,
    fieldName: 'Ena',
    fieldNamePlaceholder: 'otjihorera, github-push',
    fieldDescription: 'Ombwaraka',
    fieldDescriptionPlaceholder: 'Otjiungura tjomuhunga woruveze ndwi (kaparukaze)',
    fieldEvents: 'Oviungurwa',
    fieldEventsPlaceholder: 'Handjununa nozokoma; esa pe pu ṱena kutja pe kare avihe',
    fieldSkills: 'Ounongo',
    fieldSkillsPlaceholder: 'Omena wounongo nga handjununwa nozokoma (kaparukaze)',
    fieldDeliver: 'Tuma ku',
    fieldDeliverOnly: 'Tuma omapu erike',
    fieldPrompt: 'Omurari',
    fieldPromptPlaceholder: 'Omirari komukarere indu ekwatathano rwewebu ndi ri tjita (tji mo vanga)',
    nameRequired: 'Otjina tji hepa',
    create: 'Tunga',
    creating: 'Mapatungwa...',
    created: 'Tjatungwa',
    createFailed: (detail: string) => `Ya pandjara okutunga: ${detail}`,
    copy: 'Kopa'
  },
  profiles: {
    close: 'Viga ziprofela',
    nameHint: "Munyoro omut wa madimba, tiaha, hyphens na underscores. Omut wa ku-heta n'omunyoro kana tiaha.",
    title: 'Ziprofela',
    search: 'Rara ziprofela...',
    loading: 'Tjivanda ziprofela...',
    newProfile: 'Omuprofela omushiti',
    allProfiles: 'Zose ziprofela',
    showAllProfiles: 'Tshowa zose ziprofela',
    manageProfiles: 'Tendera ziprofela…',
    color: 'Ruvara…',
    autoColor: 'Otomati',
    noProfiles: 'Akwali ziprofela.',
    selectPrompt: 'Chose omuprofela uku-ona omudure wayo.',
    refresh: 'Tjongora ziprofela',
    refreshing: 'Tjongora ziprofela',
    deleted: 'Mbumba yarabolwa',
    setupCopied: 'Tjiushanekero yakuvara',
    soulSaved: 'SOUL.md yakuvarwa',
    failedLoad: 'Hepo yatupika mbumba',
    failedDelete: 'Hepo yarabolwa mbumba',
    failedCopy: 'Hepo yakuvara tjiushanekero',
    failedLoadSoul: 'Hepo yatupika SOUL.md',
    failedSaveSoul: 'Hepo yakuvarwa SOUL.md',
    failedCreate: 'Hepo yakuvara mbumba',
    failedRename: 'Hepo yatamena mbumba',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Gunda ku ${name}`,
    actionsFor: name => `Omitiro ya ${name}`,
    colorFor: name => `Omuhuka ya ${name}`,
    setColor: color => `Kwakalesa omuhuka ${color}`,
    default: 'yomurongo',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'omuhoko',
    defaultBadge: 'Otjisemba',
    rename: 'Gunda omambo',
    renameMenu: 'Gunda omambo…',
    editSoul: 'Gunda SOUL.md…',
    copySetup: 'Kopira oku kwakalwa',
    copying: 'Okukopira...',
    modelLabel: 'Omuhingo',
    skillsLabel: 'Omapukenga',
    notSet: 'Kauve kwakalwa',
    soulDesc: 'Orupangelo rwesistemu nomafaratho ya persona oku kwakalwa momupurufa uno.',
    soulOptional: 'okutjiwa',
    soulPlaceholder: mode => `Orupangelo rwesistemu / persona ya momupurufa uno.
Sala ovahe ku landa ${mode} yomurongo.`,
    soulPlaceholderCloned: 'okuklonwa',
    soulPlaceholderEmpty: 'omuhoko',
    unsavedChanges: 'Ondjandje kauve kurirwa',
    loadingSoul: 'Okuloda SOUL.md...',
    emptySoul: 'SOUL.md omuhoko — thoma okurira persona...',
    saving: 'Okurirwa...',
    saveSoul: 'Rira SOUL.md',
    deleteTitle: 'Siba mupurufa?',
    deleteDescPrefix: 'Oku na ku siba ',
    deleteDescMid: ' nu ma isa ',
    deleteDescSuffix: ' folda. Indi kavi sokuyaruka.',
    deleting: 'Okuhanauna...',
    createDesc: 'Omaprofaili omahandjo omaheero wOpenAmer: okonfigura, ounanjanga na SOUL.md kwa taura.',
    nameLabel: 'Ena',
    cloneFrom: 'Kopa okuza ku',
    cloneFromNone: 'Kape na (kayenda)',
    cloneFromDesc: 'Oku kopa omazikamisiro, omakuhonga na SOUL.md okuza mo porofile omukuna eyakurwa.',
    cloneFromDefault: 'Kopa okuza ku porofile omukwawo',
    cloneFromDefaultDesc: 'Kopa omazikamisiro, omakuhonga na SOUL.md okuza mo porofile oyoye omukwawo.',
    invalidName: hint => `Ena kari nawa. ${hint}`,
    nameRequired: 'Ena ra pumbwa.',
    creating: 'Okuyeta...',
    createAction: 'Yeta porofile',
    renameTitle: 'Hindura ena porofile',
    renameDescPrefix: 'Okuhindura ena ku hindura ondirektori yoporofile na ovaskripti avihe vyokupakisa mu ',
    renameDescSuffix: '.',
    newNameLabel: 'Ena riyapayapa',
    renaming: 'Kutura edina...',
    created: 'Profile oya tondwa',
    renamed: 'Profile oya turwa edina'
  },
  cron: {
    states: {
      completed: 'Oiti',
      enabled: 'yakashaka',
      scheduled: 'yakarumbuka',
      running: 'yakangura',
      paused: 'yakafudikwa',
      disabled: 'yakashona',
      error: 'pungo'
    },
    deliveryLabels: {
      local: 'Desktop obonene',
      email: 'Emaile',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Manenhe',
      weekdays: 'Maenhe',
      weekly: 'Manenhe',
      monthly: 'Omonth',
      hourly: 'Awure',
      'every-15-minutes': 'Umbwike 15 minutu',
      custom: 'Eyendjike'
    },
    scheduleHints: {
      daily: 'Manenhe, 9:00 ngae',
      weekdays: 'Moare–Ngatunge, 9:00 ngae',
      weekly: 'Moare, 9:00 ngae',
      monthly: 'Omuturiro wa posiku omonene, 9:00 ngae',
      hourly: 'Pa ngulu yure',
      'every-15-minutes': 'Umbwike 15 minutu',
      custom: 'Ulimba lwa Cron kana ngoye ina'
    },
    close: 'Funga cron',
    title: 'Mimepa yakarumbuka',
    search: 'Tanga mimepa ya cron...',
    loading: 'Pika mimepa ya cron...',
    failedTrigger: 'Ha ku triggera cron job',
    failedDelete: 'Ha ku delete cron job',
    failedSave: 'Ha ku save cron job',
    editTitle: 'Edita cron job',
    createTitle: 'Cron job yehungu',
    editDesc: 'Update skoro, prompt, kana delivery target. Shambo zitja zitjila kok runs.',
    createDesc: 'Schedula prompt ye ku runa otitshingekwa. Use cron syntax kana phrase ngakwaroo.',
    nameLabel: 'Zita',
    namePlaceholder: 'Briefing ya mishe',
    promptPlaceholder: 'Gondora matundu ko Slack tzi kosombo e-email ndikurovere gantzi 5...',
    frequencyLabel: 'Mavala',
    deliverLabel: 'Isa ku',
    deliverNeedsHomeChannel: 'Isa channel yeho imwe u ko',
    modelLabel: 'Mudundo',
    modelDefault: 'Mudundo otshikwene (global model)',
    customScheduleLabel: 'Skoro yehumbapwike',
    customPlaceholder: '0 9 * * * kana mise ye work 9AM',
    customHint: 'Cron expression, kana majempa ngakwaroo.',
    optional: 'Nga...',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    days: {
      '0': 'Sunda',
      '1': 'Monda',
      '2': 'Tuesda',
      '3': 'Wenesda',
      '4': 'Thursda',
      '5': 'Fraida',
      '6': 'Saturda',
      '7': 'Sunda'
    },
    dayFallback: value => `ozuva ${value}`,
    everyDayAt: time => `Ozuva auhe pou ${time}`,
    weekdaysAt: time => `Ozuva ozouva ozovazuva pou ${time}`,
    everyDayOfWeekAt: (day, time) => `Ozuva auhe ${day} pou ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Omutu omutu ozuva ${dayOfMonth} pou ${time}`,
    topOfHour: 'Pou tjinona tjinawa tjo ora auhe',
    everyHourAt: minute => `Ora auhe pou :${minute}`,
    newCron: 'Cron yape',
    emptyDescNew:
      'Scedule prompt kutja oya randa pou cron expression. OpenAmer oyo ya randa oyo ya pe omutitira pou ondjila ndje wa tondwa.',
    emptyDescSearch: 'Tjinda omutitira gwa tondwa.',
    emptyTitleNew: 'Kape na job oya scedule-wa',
    emptyTitleSearch: 'Kape na match',
    last: 'Ondjila ya tondwa:',
    next: 'Ondjila ya tondwa:',
    noRuns: 'Kape na run',
    manage: 'Longa',
    showRuns: 'Ondjila ya run',
    hideRuns: 'Kutura run',
    runHistory: 'Ombuawo wokutjira',
    actionsFor: title => `Omitjira yo ${title}`,
    actionsTitle: 'Omitjira yo misho ya cron',
    resume: 'Vandja cron',
    pause: 'Kara cron',
    resumeTitle: 'Vandja',
    pauseTitle: 'Kawisa',
    triggerNow: 'Tangira ngunda',
    edit: 'Handja cron',
    deleteTitle: 'Sina omusho wa cron?',
    deleteDescPrefix: 'Tjino tja kutura ',
    deleteDescSuffix: ' ngazuko. Otavi kara ngunda.',
    deleting: 'Kutura...',
    resumed: 'Cron yavandjwa',
    paused: 'Cron yakare',
    triggered: 'Cron yatangirwa',
    deleted: 'Cron yasiniwa',
    created: 'Cron yakarekeriwa',
    updated: 'Cron yahandjiwa',
    failedLoad: 'Kape ya load cron jobs',
    failedUpdate: 'Kape ya update cron job',
    promptLabel: 'Ompuriro',
    promptRequired: 'Prompt oya pambwa.',
    promptScheduleRequired: 'Prompt na schedule oya pambwa.',
    scheduleRequired: 'Schedule oya pambwa.',
    scriptOnlyEditHint: 'Omusho wokurona kupena (kauve ombuawo wa AI). ID yo musho:',
    saveChanges: 'Kondja ombazu',
    createAction: 'Reka cron',
    tabs: {
      jobs: 'Omabasa',
      blueprints: 'Omapeke'
    },
    blueprints: {
      tab: 'Omapeke',
      startFrom: 'Tangira mo',
      custom: 'Oyo yoye',
      subtitle: 'Omitjira yarakarekeriwa',
      dialogDesc: 'Yandja details na scedule-a.',
      scheduleIt: 'Okuva okuhamba.',
      scheduling: 'Okuva okuhamba...',
      scheduled: 'Blueprint eko va.',
      loading: 'Okuva Blueprint...',
      failedLoad: 'Ehohwe okuva Blueprint.',
      emptyTitle: 'Ehohwe Blueprint ehohwe.',
      emptyDesc: 'Ehohwe Automation Blueprint ehohwe ehohwe ehohwe backend.'
    },
    runOk: 'Okey',
    runFailed: 'Kwa hina'
  },
  artifacts: {
    search: 'Tinda zokumbo...',
    refresh: 'Tungula zokumbo',
    refreshing: 'Okutungula zokumbo',
    indexing: 'Kandika zokumbo dzesheshioni',
    tabAll: 'Zonke',
    tabImages: 'Eitja',
    tabFiles: 'Mumambo',
    tabLinks: 'Tjhika',
    noArtifactsTitle: 'Zau zokumbo zomwato',
    noArtifactsDesc: 'Eitja nemumambo uzatjambura kotjupa haka seshioni zitjambure.',
    failedLoad: 'Zokumbo zomwato kuti zitunge',
    openFailed: 'Zokwepa zomwato',
    itemsImage: 'eitja',
    itemsLink: 'tjhika',
    itemsFile: 'mumambo',
    itemsGeneric: 'zokumbo',
    zero: '0',
    colTitleLink: 'Zitura yotjhika',
    colTitleFile: 'Rure',
    colTitleDefault: 'Zitura / rure',
    colLocationLink: 'URL',
    colLocationFile: 'Okhambiso',
    colLocationDefault: 'Inda',
    colSession: 'Ikoro',
    kindImage: 'mifoto',
    kindFile: 'faida',
    kindLink: 'mihanduko',
    chat: 'Ijoro',
    copyUrl: 'Kopora URL',
    copyPath: 'Kopora okhambiso',
    rangeOf: (start, end, total) => `${start}-${end} wa ${total}`,
    goToPage: (itemLabel, page) => `Ova ${itemLabel} ova ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Ikoro likhya',
      skills: 'Mbundu',
      messaging: 'Umenyerezho',
      artifacts: 'Mikwanto'
    },
    searchAria: 'Tseka makoro',
    searchPlaceholder: 'Tseka makoro…',
    clearSearch: 'Cika tseko',
    results: 'Mitshingwana',
    pinned: 'Vatengene',
    sessions: 'Makoro',
    projects: {
      foldersLabel: 'Makarupa',
      ideaLabel: 'Ehungu',
      ideaPlaceholder: 'Uze nini iiseh? (oyendwa kI IDEA.md)',
      ideaGenerate: 'Hunga ehungu',
      ideaGenerating: 'Hunga…',
      ideaShuffle: 'Tindura matemplate',
      noFolders: 'Ino makarupa asikatalulwa.',
      addFolder: 'Yeka karupa',
      primaryBadge: 'Kuru',
      removeFolder: 'Risiya',
      create: 'Hunga',
      menu: 'Maitetai aiseh',
      menuRename: 'Shikisha zina',
      menuAppearance: 'Bonu',
      noColor: 'Ino ruvi',
      menuAddFolder: 'Yeka karupa',
      menuSetActive: 'Tuma kuushili',
      menuDelete: 'Fisa',
      reveal: 'Eka mukarupa',
      copyPath: 'Kopya nzela',
      sectionLabel: 'Omapurojeke',
      newButton: 'Purojeke ipe',
      createTitle: 'Purojeke ipe',
      createDesc: 'Pa koondjila ondjila, u vange po omakanda omawa.',
      renameTitle: 'Pa po ombuli ya purojeke',
      addFolderTitle: 'Eta po ondjila',
      namePlaceholder: 'm.e. Skunkworks',
      removeFromSidebar: 'Finda mo sidebar',
      createFailed: 'Kape na okuumba purojeke',
      staleBackend:
        'Pangura OpenAmer backend okukwata omapurojeke — backend yoye ya kala ombura komesho yodesktop app (Omapanguro → Omapya → Backend).',
      deleteConfirm:
        'Oku ri kovisa oprojeke yopashikeko kutja OpenAmer. Omafaile, git repos, nomaworktree kara ova popi.',
      startWork: 'Omaworktree ompe',
      newWorktreeTitle: 'Omaworktree ompe',
      newWorktreeDesc: 'Mupa omukunda omukunda gwa omaworktree ino.',
      branchPlaceholder: 'tj. ondjira-yange',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Tura omikunda…',
      baseBranchNone: 'Kauhika omikunda',
      startWorkFailed: 'Kauhike ko vulika omaworktree',
      convertBranch: 'Guva omukunda…',
      convertBranchTitle: 'Guva omukunda',
      convertBranchDesc: 'Vula omikunda dje vavulikwa, kana vulika omaworktree yomukunda womuhokololo.',
      convertBranchPlaceholder: 'Tura omikunda…',
      convertBranchInstead: 'Guva omukunda wopashikeko',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'guva omukunda',
      branchCreateWorktree: 'omaworktree ompe',
      branchesLoading: 'Okuteka omikunda…',
      noBranches: 'Kauhika omikunda',
      removeWorktree: 'Kovisa omaworktree',
      removeWorktreeFailed: 'Kauhike ko kovisa omaworktree (ovahendero vye pevi komitwa?)',
      removeWorktreeConfirm:
        'Kovisa mo git (kuyirura omakete gwa worktree; omukunda kara), kana veke ovanane kutja sidebar nye uleke worktree mo disk.',
      removeWorktreeDirty:
        'Omaworktree ino na ovahendero vye pevi komitwa. Kovisa ngazuko (kuyirura ovo vahendero), kana veke ovanane nye uleke mo disk.',
      forceRemove: 'Kovisa ngazuko',
      enter: label => `Vula ${label}`,
      reorder: label => `Karapo ${label}`,
      toggle: label => `Guva ${label} sessions`,
      back: 'Oprojeke otjihe'
    },
    noMatch: query => `Kape na omasesioni nga ma kara pamwe na “${query}”.`,
    cronJobs: 'Oviungura vya Cron',
    groupAriaGrouped: 'Rakiza omasesioni mondjandja imwe',
    groupAriaUngrouped: 'Panga omasesioni korupa rwomirimo',
    showProjects: 'Rakiza oviprojekta',
    showSessions: 'Rakiza omasesioni',
    groupTitleGrouped: 'Kutja omasesioni movipanga',
    groupTitleUngrouped: 'Panga korupa rwomirimo',
    allPinned: 'Avihe mba avi pinwa. Kutja okupopya kumwe mopini okurakiza movipopia vyape.',
    shiftClickHint: 'Kanda Shift u pin okupopya kumwe',
    noWorkspace: 'Kape na orupa rwomirimo',
    noProject: 'Kape na oprojekta',
    projectEmpty: 'Ongwaye ovikurya vyoyina',
    noSessions: 'Ongwaye ovikurya vyoyina',
    newSessionIn: label => `Session ompe mo ${label}`,
    showMoreIn: (count, label) => `Onakalisa ${count} ngunda mo ${label}`,
    loading: 'Okuteka…',
    loadMore: 'Teka ngunda',
    loadCount: step => `Teka ${step} ngunda`,
    row: {
      pin: 'Kandja',
      unpin: 'Tura okandja',
      copyId: 'Kopira ID',
      export: 'Eksporta',
      branchFrom: 'Omukunda',
      rename: 'Guva omukunda',
      archive: 'Pashikeka',
      newWindow: 'Ombombo ompe',
      hideTabBar: 'Veke ovanane ve tab',
      openInNewTab: 'Vula mo tab ompe',
      openInSplit: 'Vula mo split',
      copyIdFailed: 'Kauhike ko kopira session ID',
      actionsFor: title => `Omactiona kwa ${title}`,
      sessionActions: 'Omactiona djesession',
      sessionRunning: 'Session ina rwa',
      needsInput: 'Kuna uendire wako',
      waitingForAnswer: 'Kulinda omupangero wako',
      finishedUnread: 'Okuhepa — pevi fundwa',
      backgroundRunning: 'Orupangelo rwovahere rwa rwa',
      handoffOrigin: platform => `Okupewa kutja ${platform}`,
      ownedByProfile: profile => `Ombukiro: ${profile}`,
      renamed: 'Okuva omukunda',
      renameFailed: 'Okuva omukunda kauhike',
      renameTitle: 'Guva session omukunda',
      renameDesc: 'Mupa ondjokonona ino omukunda wokukumbwa. Uleke mupya ko rupa.',
      untitledPlaceholder: 'Session ye pevi na mukunda',
      untitledChat: id => `Ondjokonona ${id}`,
      ageNow: 'ngunda',
      ageDay: 'e',
      ageHour: 'o',
      ageMin: 'omunute'
    },
    dateDivider: {
      today: 'Hangana etanga',
      yesterday: 'Ondu tunda ondjila',
      thisWeek: 'Ondu tunda ovinyanda',
      lastWeek: 'Ovinyanda ondjila',
      thisMonth: 'Ondu tunda omvanda'
    }
  },
  composer: {
    queueResume: 'Paragbe',
    queueResumeTip: 'Iimbanga ne Stop — parage ku senda mbumba dza queue',
    queueStuckTitle: 'Mbumba yo queue hai sendwa',
    queueStuckBody: 'Mbumba yo queue yongorora ku sendwa. Iha mumboka — kura ku senda yena.',
    previewUnavailable: 'Ondundo haana',
    dictating: 'O kujana',
    preparingAudio: 'O kutoma audio',
    speakingResponse: 'O kuvota',
    readingAloud: 'O kuverba',
    themeSuggestions: 'Maitetiseo alya desktop',
    noMatchingThemes: 'Ainike maitetiseo.',
    themeTryPre: 'Kura',
    themeTryPost: '.',
    attachLabel: 'Rambana',
    files: 'Mbumba…',
    folder: 'Nondangwa…',
    images: 'Mifoto…',
    pasteImage: 'Namaste mifoto',
    promptSnippets: 'Mitsara dza prompt…',
    message: 'Omambo',
    wakingProfile: profile => `Ondu tunda ${profile}…`,
    placeholderStarting: 'Ondu tunda OpenAmer...',
    placeholderReconnecting: 'Ondu tunda OpenAmer…',
    placeholderFollowUp: 'Tuma ombuze yarwe',
    newSessionPlaceholders: [
      'Tjike matu tunga?',
      'Pa OpenAmer otjiungura',
      'U ripurira ko tjike?',
      'Hanganisa tji u hepa',
      'Tjike matu ungura?',
      'Pura atjihe',
      'Tanga nomuhaka'
    ],
    followUpPlaceholders: [
      'Tuma ombuze yarwe',
      'Tjivisa tjimwe',
      'Pendukisa ondjivisiro',
      'Tjike tji za ko?',
      'Enda ko',
      'Kandjisa ko',
      'Tjindja ngwiira eyende'
    ],
    startVoice: 'Tjanga ombapira yovipopya',
    queueMessage: 'Tjita ombapira mombimburiro',
    steer: 'Rundurura ombapira ngwiira',
    stop: 'Kandja',
    send: 'Tumina',
    speaking: 'Okutjanga',
    transcribing: 'Okutjanga ovipopya',
    thinking: 'Okutjipura',
    muted: 'Ongere',
    listening: 'Kutereka',
    muteMic: 'Kututa mikrofoni',
    unmuteMic: 'Kupanduka mikrofoni',
    stopListening: 'Kututa kutereka oku randa',
    stopShort: 'Zira',
    endConversation: 'Kupanduka okutariwa komuandjo',
    endShort: 'Kupanduka',
    stopDictation: 'Kututa okutjora',
    transcribingDictation: 'Kutjora okutjora',
    voiceDictation: 'Okutjora komuandjo',
    speakReplies: 'Kulesa omambo omambo',
    stopSpeakingReplies: 'Kututa okulesa omambo',
    lookupLoading: 'Kutereka…',
    lookupNoMatches: 'Kaari na omambo.',
    lookupTry: 'Kutya',
    lookupOr: 'tau',
    commonCommands: 'Omandapo omakutjora',
    hotkeys: 'Omakutjora omakutjora',
    helpFooter: 'okupanduka ondjamba · backspace okutututa',
    commandDescs: {
      '/help': 'omutjora owa tjinine + omakutjora',
      '/clear': 'kutja osession ondjenge',
      '/resume': 'kupanduka osession ondjenge',
      '/details': 'okutjora ondjamba yomutjora',
      '/copy': 'okukopa okutjora tau omambo omuandjo',
      '/quit': 'kuhura OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'okutjora omifailu, omifoloda, url, git',
      'composer.slash': 'omutjora woslash',
      'composer.help': 'okutjora okutjora (delete okutututa)',
      'composer.sendNewline': 'randa · Shift+Enter okutjora ondjenge',
      'composer.sendQueued': 'randa okutjora okutjora',
      'keybinds.openPanel': 'omakutjora ohemu',
      'composer.cancel': 'okupanduka popover · okutututa',
      'composer.history': 'okutjora popover / history'
    },
    attachUrlTitle: 'Kutjora URL',
    attachUrlDesc: 'OpenAmer na kuta opage na kutjora ondjamba',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kutjora URL owa tjinine, e.g. ',
    attach: 'Kutjora',
    queued: count => `${count} Mbi yandjike`,
    queuedPaused: count => `${count} Mbi yandjike — mbi yandjike`,
    attachmentOnly: 'Okutjora owa tjinine',
    emptyTurn: 'Okutjora okutututa',
    attachments: count => `${count} ongenda${count === 1 ? '' : 's'}`,
    editingInComposer: 'Okutjora mcomposer',
    editingQueuedInComposer: 'Okutjora okutjora mcomposer',
    queueEdit: 'Okutjora',
    queueSendNext: 'Ondjenge',
    queueSend: 'Randa',
    queueDelete: 'Kutututa',
    previewLabel: label => `Tarera ${label}`,
    couldNotPreview: label => `Kaari na okutjora ${label}`,
    removeAttachment: label => `Kutututa ${label}`,
    url: 'URL…',
    tipPre: 'Tip: tjora ',
    tipPost: 'okutjora omifailu.',
    snippetsTitle: 'Omambo omutjora',
    snippetsDesc: 'Kutja omutjora okutjora mcomposer.',
    dropFiles: 'Kutjora omifailu',
    dropSession: 'Kutjora okutjora okutjora',
    snippets: {
      codeReview: {
        label: 'Okutjora okode',
        description: 'Okutjora okode okutjora, omambo omutjora, na omutjora okutututa.',
        text: 'Kutjora okode okutjora, omambo omutjora, na omutjora okutututa.'
      },
      implementationPlan: {
        label: 'Ondjamba yokutjora',
        description: 'Okutjora ondjamba okode okutjora ondjamba.',
        text: 'Kutja ondjamba yokutjora okode okutjora.'
      },
      explainThis: {
        label: 'Kutjora ondjamba',
        description: 'Tja oku okode nda soro okutjita na tja koma faila omanene.',
        text: 'Arikana honga oku ku tjita na tja koma faila omanene.'
      }
    },
    promptLab: {
      title: 'Ovitumbeko vokuprompt',
      description: 'Tindjara, ongoye orutjevo, kana uikambe emaprompt enawe.',
      searchPlaceholder: 'Tindjara emaprompt',
      saved: 'Emaprompt ekamberekwa',
      savedEmpty: 'Hana emaprompt ekamberekwa ko',
      topicsTitle: 'Amahito',
      showLess: 'Tumbuka ombise',
      showMore: 'Tumbuka ombire',
      filterAll: 'Hike',
      filterCore: 'OpenAmer',
      filterOwn: 'Enda',
      empty: 'Hana omuprompt ufanekela',
      emptyHint: 'Kana omhito omu dje, kana uyise indjara.',
      newPrompt: 'Omuprompt omutjeva',
      newPromptTitle: 'Ororo',
      newPromptBody: 'Ororo voprompt omukwa [placeholders]',
      savePrompt: 'Ikambe omuprompt',
      cancelPrompt: 'Hana',
      bookmark: 'Tanga omuprompt',
      unsavePrompt: 'Rema omuprompt',
      removePrompt: 'Turo omuprompt',
      suggestedByCore: 'Opendjisilwe nOpenAmer',
      createdByYou: 'Okavarawe nenawe',
      insertHint: 'kuprompt kutjengere omuprompt mokupanga',
      topics: {
        analyze: 'Ondura',
        ask: 'Pura',
        assist: 'Kwatatira',
        followUp: 'Opuatira',
        code: 'Koda',
        create: 'Yenda',
        edit: 'Longisa',
        learn: 'Ilonga',
        optimize: 'Ondjengeka',
        personalize: 'Ondjengere',
        prepare: 'Yandja',
        troubleshoot: 'Ondjengere omauviko'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Randisa omakongorero womayakuriro w'AI nomakongorero womake omurwa [purpose]: omasa, omahandja, nomukuma nguri mau vanga mo mukurandu kehe.",
          title: 'Randisa AI nomakongorero womake'
        },
        'compare-options': {
          body: 'Tjangurura ouwa nouvi w [Option A] na [Option B] omurwa [project] komazikamisiro kumwe, nu zikamisa imwe nomuano.',
          title: 'Pima omukuma A na B'
        },
        'compare-history': {
          body: 'Randisa oku [projects or approaches] za yenda mo [time range], nu kupa omakongorero mbu ma kara ko.',
          title: 'Randisa omayendero wa kapita'
        },
        'summarize-differences': {
          body: 'Honga omapukisiro omakuma pokati [tool 1] na [tool 2] omurwa [use case] motavela: omasa, ondjo, omakongorero, ondjara.',
          title: 'Honga omapukisiro womatoola'
        },
        'root-cause': {
          body: 'Pingurura [symptom] nu uparura omukuma womuhaka ku omukuma womurandu. Kombukurisiro kehe, ronga omakona mbu ma yanisa.',
          title: 'Panga omukuma ku omurandu'
        },
        'measure-claim': {
          body: 'Ondandaandiro yandje i [claim]. Ronga omupimo uwa mbu mau ungurisa poo mau yanisa, nu u ungurise nu u heve omunomora.',
          title: 'Zikamisa ondandaandiro ku omupimo'
        },
        'clarify-scope': {
          body: 'Kombunda ove karaisa [task], pura aami omapuriro hatano mbu maa pitisa omakoro womazikamisiro.',
          title: 'Ronga omandja kombunda yokutunga'
        },
        'challenge-assumptions': {
          body: 'Londeha konke ukatambula uyu mpande unabwela [area]. Lemu ukatambula twa ku bwepwa ukwemene, ukatambula twa kuti ba bwepwa.',
          title: 'Bulya ukatambula twa kufumbwa'
        },
        'whats-missing': {
          body: "Chintu chani chitachipula here kuti [goal] yatumbuka? Landa utundu mu zilondola, mu zing'undu, mu mbuyatata na mu kulunganya makosa.",
          title: 'Chintu chani chitachipula'
        },
        'decision-record': {
          body: 'Andika ubalilisho fupi wa kuamua [decision]: mazinga, njila zikatambula, kuamua, mbuyato, nchintu chingachitulula.',
          title: 'Andika ubalilisho wa kuamua'
        },
        'second-opinion': {
          body: "Soma onyene [plan or code] wena wa mucilazulo. Uchimwe ukachibuka kwa ubupi, nchintu nshi chitung'ulukira?",
          title: 'Kumbana oyo mwine'
        },
        'plan-my-day': {
          body: "Panga mulung'u mu mulung'u uyu mulambo mutinkula, usele zintu zitatu nzi nzimbe ukulaba lero, ndi mulandulo wa kila yimwe.",
          title: 'Panga munsiku wangu'
        },
        'summarize-thread': {
          body: 'Finya ulozi luno: kuamua kwakachitwa, mituotu ishikulu, nchintu chinguachitika. Ule munsiku wa 150 amwi.',
          title: 'Finya ulozi luno'
        },
        'draft-reply': {
          body: 'Yanda mwayana wa [message] mu lulimi lwangu: fupi, ya bwantu, ndi mwayana wamuyanda. Landa chinangwa chinatambula nchi nchimfwa.',
          title: 'Yanda mwayana'
        },
        checklist: {
          body: 'Sika [goal] mu ndandanda ya kulonganika, ukongola kwa kila kintu, kuti chintu chitachipuka kuti chitumbukwe bila zilondola.',
          title: 'Sika ici mu ndandanda'
        },
        'meeting-notes': {
          body: "Sika izi zilondola mu zintu zing'ondo, ukongola umwine n'zintu zinguza wa kila kintu, hanyima landa zintu zisakala.",
          title: "Zilondola mu zing'ondo"
        },
        'resume-work': {
          body: "Sima mulambo uyu mu hali yake ya zuba, unampe nchintu twatwampela, twa ku bwepwa, n'zintu zinguza zimo.",
          title: 'Kula uko twatwampela'
        },
        'find-open-todos': {
          body: "Tshama mulambo uyu kwa TODO, FIXME n' njila za code zisala, hanyima ranka zilongo n'chobadi.",
          title: 'Tanda zintu zisala'
        },
        'recap-session': {
          body: 'Finya uluseso lwa [topic]: chintu chichangele ku disk, chintu chingachidwa kwa amai, nchintu chichikusanyika.',
          title: 'Finya uluseso lwa [topic]'
        },
        'catch-up-changes': {
          body: 'Nshowa chintu chichangele mu repo iyi tangu [date or commit], ndi kutandika njila za kusebenza na zintu zingachangele.',
          title: 'Kutya omaukuva'
        },
        'restore-context': {
          body: 'Tonga omuhoko wange wa [task] okuza mokurepo neetoto: kutya otyi li, kutya otatestirwa, nokutya otya punda',
          title: 'Tonga omuhoko wange'
        },
        'code-review': {
          body: 'Tala omaukuva omauu omuu kutya omambo otya punda, omize otya punda nokutya oteetesto otayi punda. Paa omaukuva omauu, omutumbu nomutari',
          title: 'Kutala okode'
        },
        'implementation-plan': {
          body: 'Nyonga ondjanda ondjanda yokuimplementira ondjanda ondjanda: omatumbu, omutari womaukuva, omize nokutya ondjanda ondjanda otayi verifyirwa',
          title: 'Ondjanda yokuimplementira'
        },
        'explain-this': {
          body: 'Kutya otyi li nokutya omatumbu omatumbu: entry point, data flow, nokutya otyi li',
          title: 'Kutya okode otyi li'
        },
        'write-tests': {
          body: 'Nyonga oetesto omauu omaukuva omauu, okutya omutumbu otya punda. Run oetesto nokutya otyi li',
          title: 'Nyonga oetesto omauu'
        },
        'find-bug': {
          body: 'Tala kutya [symptom] otyi li. Tonga ondjanda ondjanda, prove ondjanda ondjanda, nokutya otyi li',
          title: 'Tala obug'
        },
        'tighten-diff': {
          body: 'Tonga omaukuva omauu omauu kutya otyi li. Paa omatumbu omauu nokutya otyi li',
          title: 'Tonga odiff ondjanda'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, oetesto neetoto. Paa omatumbu omauu',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Nyonga README ondjanda: kutya otyi li, kutya otayi runirwa, kutya otayi verifyirwa, nokutya omize otyi li',
          title: 'Nyonga README'
        },
        'api-endpoint': {
          body: 'Add endpoint ondjanda [resource]: route, validation, error cases nokutya oetesto otayi li. Longa omutari',
          title: 'Add endpoint'
        },
        'ui-component': {
          body: 'Build [component] nokutya otyi li: states for loading, empty, error nokutya otyi li, plus keyboard access',
          title: 'Build UI component'
        },
        'sample-data': {
          body: 'Generate sample data ondjanda [entity]: 20 rows omauu omaukuva',
          title: 'Hanga omadata womahorera'
        },
        'rename-across': {
          body: 'Hindura [old name] ku [new name] kumwe na kumwe mbu ma ungurwa, ndo omayekero, omadokumente nomazikamisiro. Ronga omukuma kombunda yokuhindura.',
          title: 'Hindura mo codebase ayohe'
        },
        'extract-function': {
          body: 'Kupa [block] ku orufunkisiro rwomazina nokuyekera. Karaisa omayendero kumwe nu heve kuna nguri ezina rawa.',
          title: 'Kupa orufunkisiro'
        },
        'migrate-api': {
          body: 'Yenda [call site] ku [new API]. Tjangurura omapukisiro womayendero ayehe nu u vare kehe omwe nokuyekera.',
          title: 'Yenda ku API omupe'
        },
        'update-deps': {
          body: 'Hindura [dependency] ku omukuma omupe mbu mau kara kumwe, ungurisa omakona, nu heve omukuma mwa handja na diff mbu wa yarura.',
          title: 'Hindura omadependency'
        },
        'format-pass': {
          body: 'Ungurisa formatter mo [path] ku commit yomurandu kokukara omahindura omanene a lese. Heve kutja diff i yomahindura wokuronga ayuhe.',
          title: 'Okupita kwomorongisi peke'
        },
        'tour-codebase': {
          body: 'Ndji yandja okurondora okulesa kwomukuma wokode: oifaila ndano mbi ma tjivisa otjinene tjawo, momuano mbu uzamo, nomuhandjo umwe ku imwe.',
          title: 'Rondora omukuma wokode'
        },
        'teach-concept': {
          body: 'Ndji honga [concept] okuzamba kwozondjivisiro ndji hiya kwaazo kwo[related thing], nombereko imwe yokuronga nomapukiro umwe.',
          title: 'Ndji honga omuhimise'
        },
        'trace-dataflow': {
          body: 'Ronda [value] okuza ku ma iya mo mokukuma nga ku ma horekwa noku yerekwa. Tja okuhinga arihe kwoifaila nokomurimo.',
          title: 'Ronda omukuma womadata'
        },
        'quiz-me': {
          body: 'Pura ndje ko[topic] nomapuro ndano nga ma karee omatoto, nu tjivisa nga hi kwaatja.',
          title: 'Pura ndje'
        },
        'reading-list': {
          body: 'Paa ondunge onandje ondjipa kombinga ya [topic]: omambo omambo ondjipa, omambo omambo ondjipa omambo omambo ondjipa.',
          title: 'Ongura ondunge onandje'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] na pa omambo omambo ondjipa ondjipa. Kureka tjinene tjinene tjinene.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Kutha omambo omambo ondjipa [prompt or request] ondjipa ondjipa. Pa ondjipa ondjipa.',
          title: 'Kutha omambo omambo'
        },
        'cache-plan': {
          body: 'Design cache kombinga ya [call]: key, invalidation, staleness risk na test ondjipa.',
          title: 'Ongura cache'
        },
        'query-tuning': {
          body: 'Make [query] ondjipa na pa plan ondjipa ondjipa. Tjinene tjinene tjinene.',
          title: 'Longisa omutanya'
        },
        'bundle-size': {
          body: 'Kutja omutya [bundle] oukuva okutja [size] u kure na u kure u na okutya omutya oukuva. Longisa omutya u na okutya omutya oukuva.',
          title: 'Kureka omutya'
        },
        'set-tone': {
          body: 'Kutja mbe, hara mbe [tone, e.g. blunt and short]. Kode na commits tja mbe mEenglish.',
          title: 'Tura omutuara'
        },
        'set-format': {
          body: 'Hara omupandulo mbe, opo tja mbe omutuara uatatu. Kaari omutuara omutitari, kaari omupandulo mbe.',
          title: 'Tura omutuara womupandulo'
        },
        'define-boundaries': {
          body: 'Riririre omirambo mbe moprojeku mbe: hara [do this], kaari [do that]. Tura mbe kaari okuutura.',
          title: 'Tura omirambo'
        },
        'remember-context': {
          body: 'Tura mbe omutuara omutitari: [fact]. Tura mbe mokuutura mbe.',
          title: 'Riririre omutuara mbe'
        },
        'explain-my-style': {
          body: 'Lesa omutuara mbe opo uuture omutuara wange momepo matano, opo uuture omutuara uatara.',
          title: 'Lesa omutuara wange'
        },
        'release-checklist': {
          body: 'Nyola omutuara womupandulo wa [version]: tja mbe omutuara, tja mbe omutuara, tja mbe omutuara, na omutuara womupandulo.',
          title: 'Omutuara womupandulo'
        },
        'migration-plan': {
          body: 'Nyola ondjapa yokuatjire [change]: omutya womatjire, omutya u na okutya omutya oukuva, na okutya omutya oukuva.',
          title: 'Ondjapa yokuatjire'
        },
        'test-plan': {
          body: 'Nyola ondjapa yokuatjire [feature]: omutya u na okutya omutya oukuva, omutya u na okutya omutya oukuva, na okutya omutya oukuva.',
          title: 'Ondjapa yokuatjire'
        },
        'risk-register': {
          body: 'Longisa omutya womatjire [plan] na okutya omutya oukuva, omutya u na okutya omutya oukuva na okutya omutya oukuva.',
          title: 'Ondjapa yomutya'
        },
        'rollback-plan': {
          body: 'Nyola ondjapa yokuatjire [change]: omutya womatjire, omutya u na okutya omutya oukuva, na okutya omutya oukuva.',
          title: 'Ondjapa yokuatjire'
        },
        'debug-repro': {
          body: 'Longisa omutya womatjire [bug] na okutya omutya oukuva. Ka ri na okutya omutya oukuva.',
          title: 'Tunga okurorera vali'
        },
        'read-stacktrace': {
          body: 'Resa orupapara rwomakuma ndwi, tanga orupa rwotjitenga ndu ri rwetuye, nu hee ngunda okode i ri mu ndjira ndji.',
          title: 'Resa orupapara rwomakuma'
        },
        'flaky-test': {
          body: 'Tjivisa kutja otest [test] i na otjipuka tjike: oondando, ombango ndji ya yarisiwa poo ombango? Hinda ouatjiri, nu panga orsuka.',
          title: 'Hunisa otest ndji ha kara ko'
        },
        'env-diff': {
          body: 'Yeranisa ombango ndji [thing] i wapa mu yo na ndji i ha wapa mu yo: oongwava, oondjira, oovariabli vyombango, oompeko.',
          title: 'Yeranisa oombango'
        },
        'recover-state': {
          body: 'Ombango ndji ya puka: [symptom]. Tjivisa kutja tjike tji tji ri tjo ndoto, tji vandeka, nu panga nomukambo umwe au haka kunwa.',
          title: 'Garurisa omurungu omutjandjuke'
        }
      }
    }
  },
  statusStack: {
    coding: {
      noBranch: 'Hakutware',
      detached: 'Ekavatandukwa',
      clean: 'Pukutya',
      review: 'Tungula',
      close: 'Sikana',
      openChanges: 'Sikana Ovitandukani',
      openFile: 'Sikana Omu File',
      stage: 'Yika',
      unstage: 'Yikisa',
      stageAll: 'Yika Oz-Ze',
      viewAsTree: 'Tala Omutree',
      viewAsList: 'Tala Omu List',
      revert: 'Döka',
      revertAll: 'Döka Oz-Ze',
      revertConfirm: 'Riha ovitandukani vye omufile uu ke dökera okweli komu Git repository. Oku hakukutumwa.',
      revertAllConfirm: 'Riha ovitandukani zoz-Ze uu zimfile zidöke okweli komu Git repository. Oku hakukutumwa.',
      staged: 'Omiyikwa',
      noChanges: 'Hakuvitandukani',
      notRepo: 'Hau Git Repository',
      noDiff: 'Hakudiff kuruta',
      scopeUncommitted: 'Ongatumi',
      scopeBranch: 'Mokukwa',
      scopeLastTurn: 'Iikoro lyokurundunge',
      commit: 'Tuma',
      commitAndPush: 'Tuma & Pusha',
      commitPlaceholder: 'Uhumbo (⌘↵ nokutuma)',
      generateCommitMessage: 'Hunga uhumbo wokutuma',
      stopGenerating: 'Misa kuhunga',
      createPr: 'Tanga PR',
      openPr: 'Fungula PR',
      ghMissing: 'Installa GitHub CLI (gh) utumbele uku fungula PR',
      agentShip: 'Requesta OpenAmer afungule PR',
      agentShipPrompt:
        'Talusa otjhise ngonye, uzitume nomunyeto wokurongo uhumbo wokutuma ngokwa conventional, uupushe mokukwa, ufungule PR.',
      newBranch: 'Mokukwa omunthana',
      worktrees: 'Mokukwa doro',
      title: 'Omuti womurimo',
      changed: count => `${count} ya hindurwa`,
      ahead: count => `${count} komurungu`,
      behind: count => `${count} konima`,
      branchOffFrom: base => `Orutavi orupe okuza ku ${base}`,
      switchTo: branch => `Hindurira ku ${branch}`,
      switchFailed: branch => `Kwa hiya vanga oku hindurira ku ${branch}`
    },
    agents: 'Ovaungure',
    background: count => `${count} Kombunda`,
    subagents: count => `${count} Omukwate${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Oviungura ${done}/${total}`,
    running: 'Mai randa',
    stop: 'Hita',
    dismiss: 'Isapo',
    exit: code => `pita ${code}`
  },
  updates: {
    stages: {
      idle: 'Kulungunisa…',
      prepare: 'Kulungunisa…',
      fetch: 'Kudownloada…',
      pull: 'Iikore pokati…',
      pydeps: 'Kupera…',
      update: 'Okuyekula OpenAmer…',
      rebuild: 'Okupanga omungoro wa desktop…',
      restart: 'Omupulisa OpenAmer…',
      done: 'Omuyekulo uhopa',
      manual: 'Eyekula ngokuti erim-Terminal',
      guiSkew: 'Eyekula omungoro wa desktop',
      error: 'Omuyekulo wemisheka'
    },
    checking: 'Tindi omuyekulo…',
    checkFailedTitle: 'Haina nonkumeho omuyekulo',
    tryAgain: 'Kambela',
    notAvailableTitle: 'Ndi moni omuyekulo',
    unsupportedMessage: 'Hambelili eno ya OpenAmer hafanu ekuyekula hendaba ngokwendi mungoro.',
    connectionRetry: 'Kambela ohamba ndijike.',
    latestBody: 'Oni uhambelili nguwo.',
    latestBodyBackend: 'Backend iri ku hambelili nguwo.',
    allSetTitle: 'Oni wu kuyene',
    availableTitle: 'Omuyekulo omutunga uyu',
    availableBody: 'Hambelili intanga ya OpenAmer iri ku fakela.',
    availableTitleBackend: 'Omuyekulo wa backend uyu',
    availableBodyBackend: 'Hambelili intanga ya backend ya OpenAmer eyi fungulweni iri ku fakela.',
    availableBodyNoChangelog: 'Orupitiro rweya rukwa. Omatumbu wokutja kauhina po mbuze yoyi.',
    updateNow: 'Yandisa ovo',
    maybeLater: 'Ngeve po',
    moreChanges: count => `+ ${count} ombazu ${count === 1 ? '' : 's'} tjiwa.`,
    manualTitle: 'Yandisa kutja omukanda yoye',
    manualBody: 'Wakutja OpenAmer kutja omuriro, ndjina yandiso zi za kara po. Tjita mo omukanda yoye:',
    manualPickedUp: 'OpenAmer yi za kura orupitiro rweya rikwa u tji na kuyandisa.',
    guiSkewTitle: 'Yandisa app yepambiro',
    guiSkewBody:
      'Omuriro yi yandisiwa, konima app yepambiro yoyi kauhina yandisiwa. Yandisa kana u tji na kutja OpenAmer app yepambiro (AppImage / .deb / .rpm) okuza ko.',
    copy: 'Kopira',
    copied: 'Kopiriwa',
    done: 'Okuhepa',
    applyingBody:
      'Omupanduriro wOpenAmer ouna owindo wouyeu ndu ukaokopa OpenAmer uuze nawa. Ovanda tje OpenAmer mokuupandurira.',
    applyingBodyBackend: 'Onduundu yokuatira oupandura ondjila ndu ukaokopa. OpenAmer ukaokopa uuze nawa.',
    applyingClose: 'Owindo ndu ukaatira mokuupandurira, opo OpenAmer ukaokopa uuze nawa.',
    errorTitle: 'Oupanduriro uatira kure',
    errorBody: 'Kutya kure — kape na tjo tja tura. Oungwa ukaatira uuze nawa.',
    notNow: 'Kapeu',
    applyStatus: {
      preparing: 'Oupanduriro wokuatira...',
      pulling: 'Okuatira oupandura...',
      restarting: 'Okuatira oupandura opo ukaokopa...',
      notAvailable: 'Oupanduriro kapeu mokuatira ndu.',
      failed: 'Oupanduriro wokuatira uatira kure.',
      noReturn: 'Okuatira kapeu ukaokopa. Oupanduriro uatira kure — tje onduundu yokuatira.'
    },
    appErrors: {
      updateLocked:
        'Onduanduko oya tsimikwa: omutundu ongo OpenAmer ouu tjele nenge otuanduko twa openamer otwa tja tjele. Tura tjele ndjo u tye u rye.',
      updateFailed: 'Onduanduko kaye ya tsimikwa. Kure tjele — kape na tjele tja tsimikwa. Oungwa u rye u tye u rye.'
    }
  },
  install: {
    copyOutput: 'Kopya okuput',
    reloadRetry: 'Shikandeka uute mbo',
    stageStates: {
      pending: 'Onduanduko',
      running: 'Onduanduko',
      succeeded: 'Ova tsimikwa',
      skipped: 'Ova tsimikwa',
      failed: 'Ova tsimikwa'
    },
    oneTimeTitle: 'OpenAmer oya punda onduanduko omutundu omutundu',
    unsupportedDesc: platform =>
      `Onduanduko yombu tjele kaye ya tsimikwa mo ${platform}. Tura Terminal u tye u rye onduanduko ndjo, u tye u rye app ndjo. Omutundu omutundu u tye u rye u tsimikwa onduanduko ndjo.`,
    installCommand: 'Onduanduko',
    copyCommand: 'Kopi onduanduko',
    viewDocs: 'Tura onduanduko',
    installTo: 'Ma yenwa ku',
    retryAfterRun: 'Mbi za okuungura -- tjipura rukwao',
    setupChoiceTitle: 'Panga OpenAmer Desktop',
    setupChoiceDesc:
      'Hanganisa app ei ku gateway ya OpenAmer ndji wa za okuungura, poo yenwa OpenAmer mouzero wokompyuta ei.',
    connectExistingTitle: 'Hanganisa ku OpenAmer ndja ri po',
    connectExistingShort: 'Hanganisa ndja ri po',
    connectExistingDesc:
      'Varura backend okure na token yotjikando poo okusaina mubrowser. Kapa na omayeneno womouzero nguma maa tameke.',
    installLocalTitle: 'Yenwa OpenAmer mouzero',
    installLocalDesc: 'Kokota OpenAmer, panga omukuma wayo wa Python, nu ungura backend kokompyuta ei.',
    localStartUnavailable:
      'Omayeneno womouzero kaa ya sora okutameka. Tameka rukwao OpenAmer Desktop nu tjipura rukwao.',
    remoteSetupTitle: 'Hanganisa ku OpenAmer ndja ri po',
    remoteSetupDesc:
      'Nyora URL yogateway yoye. OpenAmer Desktop ma tara nangarire kutja ma hepa token poo okusaina mubrowser.',
    remoteUrlTitle: 'URL ya Gateway',
    remoteUrlDesc: 'Longisa URL ya OpenAmer gateway, okuru yoye https:// ngele oye u li kure.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Tuna okutambira gateway...',
    probeError: 'Hatu punda OpenAmer gateway oyo.',
    identityProvider: 'omupaviki woye wozina',
    authTitle: 'Okutambira',
    authNeedsOauth: provider => `Longisa ${provider} okutambira ongauri u tura gateway oyo.`,
    authSignedIn: 'Okutambira mumbrowser okwa purira.',
    connected: 'Okwa tondoka',
    signIn: 'Tamba',
    signInWith: provider => `Tamba ku ${provider}`,
    enterUrlFirst: 'Tura URL ya gateway tjinene.',
    signInIncomplete: 'Ondjanda yokutamba okwa punda ongauri okutambira okwa purira.',
    tokenTitle: 'Token yosession',
    tokenDesc: 'Tura token yosession okuza mofailu .env ya gateway ya kure.',
    pasteSessionToken: 'Tura token yosession',
    incompleteSignInTest: 'Tamba ongauri u tura OAuth-gated gateway oyo.',
    incompleteTokenTest: 'Tura token yosession ongauri u tura gateway oyo.',
    testConnection: 'Tuna okutondoka',
    testSucceeded: (baseUrl, version) => `Okwa tondoka ku ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Longisa nokutondoka utari',
    backToSetup: 'Ondjenda',
    failedTitle: 'Okutura okwa punda',
    settingUpTitle: 'Okutura OpenAmer Agent',
    finishingTitle: 'Okupurira',
    failedDesc:
      'Omambo okutura omue okwa punda. Mo Windows, otu pu ndu ngele OpenAmer CLI ya punda tjinene tjo desktop otu li okulongisa. Tura OpenAmer tjinene, utari u tura utari. Tuna omambo ondjenda ongauri log ya desktop.',
    activeDesc: 'Ondu okutura tjinene. OpenAmer installer otu downloada omambo nokulongisa omashini owe.',
    progress: (completed, total) => `${completed} mo ${total} omikambo vya kona`,
    currentStage: stage => ` -- ngunda: ${stage}`,
    fetchingManifest: 'Tuna omambo okutura...',
    error: 'Ombunikiro',
    hideOutput: 'Hima omambo okutura',
    showOutput: 'Nyonga omambo okutura',
    lines: count => `${count} omurongo${count === 1 ? '' : 's'}`,
    noOutput: 'Kae omambo tjinene.',
    cancelling: 'Okutura...',
    cancelInstall: 'Kanza okutura',
    transcriptSaved: 'Omambo otu tura mo',
    copiedOutput: 'Okwa kopierirwa!'
  },
  onboarding: {
    headerTitle: 'Hatimize OpenAmer Agent',
    headerDesc: 'Hongeka mhombhe wa model womisi uyimize. Mhando dinny dintu zitwika kamwe.',
    preparingInstall: 'OpenAmer opariko kuita. Oku tava kutanga kuita ngonyima.',
    starting: 'OpenAmer otandika…',
    lookingUpProviders: 'Ttetereka mhombhe…',
    collapse: 'Fumbeka',
    otherProviders: 'Mhombhe vokunyima',
    haveApiKey: 'Ndino API key',
    chooseLater: 'Ndizokarere mhombhe',
    recommended: 'Ezuvyimeko',
    connected: 'Iyehongene',
    featuredPitch: 'Subscription imwe, mamodel 300+ — nkwayo eyuvyimekwa kuRunning OpenAmer',
    fireworksPitch: 'API yemodolo ependulela — mamodel abere aFireworks',
    openRouterPitch: 'Key imwe, mamodel mazana — nkwayo evuyi',
    apiKeyOptions: {
      fireworks: {
        short: 'API yemodolo ependulela',
        description: 'Kufikilwa ngatutu kuumodolo ohostiwe na Fireworks AI.'
      },
      openrouter: {
        short: 'Key imwe, mamodel omanii',
        description: 'Wohosti mamodel mazana no key imwe. Nkwayo evuyi ku installs.'
      },
      openai: {
        short: 'Omamodelo oGPT',
        description: 'Okutondoka tjinene ku omamodelo oOpenAI.'
      },
      gemini: {
        short: 'Omamodelo oGemini',
        description: 'Okutondoka tjinene ku omamodelo oGoogle Gemini.'
      },
      xai: {
        short: 'Omamodelo oGrok',
        description: 'Okutondoka tjinene ku omamodelo o xAI Grok.'
      },
      local: {
        short: 'okuzikwa',
        description:
          'Longisa OpenAmer ku endpoint ya local ongauri self-hosted OpenAI-compatible (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Zoka okutamba',
    getKey: 'Kuna key',
    replaceCurrent: 'Tura tjinene',
    pasteApiKey: 'Tura API key',
    localApiKeyPlaceholder: 'API key (okutura — ngele endpoint owe otu punda)',
    couldNotSave: 'Hatu punda okutura credential.',
    connecting: 'Okutondoka',
    update: 'Rundurura',
    flowSubtitles: {
      pkce: 'Okupura browser okutamba, utari u zoka muno',
      device_code: 'Okupura omambo okutuna mumbrowser — OpenAmer otu tondoka yozina',
      external: 'Tamba tjinene mterminal owe, utari u zoka okutambura'
    },
    startingSignIn: provider => `Okutamba okutura ${provider}...`,
    verifyingCode: provider => `Okutuna code owe ku ${provider}...`,
    connectedProvider: provider => `${provider} ya kwatwa`,
    connectedPicking: provider => `${provider} ya kwatwa. Okusora model yokutanga...`,
    signInFailed: 'Okutamba okwa punda. Tura utari.',
    pickDifferentProvider: 'Kuna omupaviki omue',
    signInWith: provider => `Tamba ku ${provider}`,
    openedBrowser: provider => `Twa pura ${provider} mumbrowser owe.`,
    authorizeThere: 'Yandja omburo kwa OpenAmer oko.',
    copyAuthCode: 'Kopa code yomburo nu u i nameke pehi.',
    pasteAuthCode: 'Nameka code yomburo',
    reopenAuthPage: 'Töa ombwa authorization page',
    autoBrowser: provider =>
      `Twa puka ${provider} moku-browser moye. Pa OpenAmer okuva moku-browser oyo, na u ka konektiva ozize — ka na utji u kopa tje u paste.`,
    reopenSignInPage: 'Töa ombwa sign-in page',
    waitingAuthorize: 'Tua riri tu lere okuva koye...',
    externalPending: provider =>
      `${provider} saina mo pu CLI yayo. Ryaisa otjirayiro tji moterminal, tji wa za ko rukwao nu u kope "Mba saina mo":`,
    signedIn: 'Nda puka',
    deviceCodeOpened: provider => `Twa puka ${provider} moku-browser moye. Nyonga kodu oyo okuva:`,
    reopenVerification: 'Töa ombwa verification page',
    copy: 'Kopa',
    defaultModel: 'Modelu yozize',
    freeTier: 'Onduundu yoku-free',
    pro: 'Omuhingi',
    free: 'Ohorere',
    price: (input, output) => `${input} mu / ${output} kati pa Mtok`,
    change: 'Hindura',
    startChatting: 'Tanga',
    docs: provider => `${provider} Omatjangwa`
  },
  shell: {
    modelMenu: {
      refreshModels: 'Gengisa Model',
      fast: 'Nepo',
      search: 'Paha ozomodeli',
      noModels: 'Kape na ozomodeli ze kutiwa',
      editModels: 'Hindura ozomodeli…'
    },
    modelOptions: {
      noOptions: 'Hamwe enangolo yemodel',
      options: 'Enangolo',
      thinking: 'Uehuha',
      fast: 'Nepo',
      effort: 'Enovo',
      minimal: 'Tobona',
      low: 'Kakuru',
      medium: 'Pare',
      high: 'Kombona',
      xhigh: 'Kombona hei',
      max: 'Tobona',
      ultra: 'Kambuna hei',
      updateFailed: 'Gengisa enangolo yemodel koikupa',
      fastFailed: 'Gengisa nemba nepoko koikupa'
    },
    gatewayMenu: {
      gateway: 'Ekandero',
      connected: 'Ouhulile',
      connecting: 'Okatengura',
      offline: 'Ho shuna',
      inferenceReady: 'Inferensia ya kara po',
      inferenceNotReady: 'Inferensia kai na po',
      checkingInference: 'Okuvanga inferensia',
      disconnected: 'Kwa tandeka',
      openSystem: 'Zemburura orupangu rwosisteme',
      connection: label => `Okuungana: ${label}`,
      recentActivity: 'Omazenguruko ya nambano',
      viewAllLogs: 'Tara omahata ohe dhimbuluke →',
      messagingPlatforms: 'Ovimbo vyokutuma omaundjina'
    },
    windowControls: 'Ondjandja yovindira',
    paneControls: 'Ondjeverero yomapane',
    appControls: 'Ondjeverero yoaplikesa',
    approvalMode: {
      title: 'Omutjindo wokupitisa',
      ariaLabel: mode => `Omutjindo wokupitisa: ${mode}`,
      manual: 'Omanu',
      manualDescription: 'Pula kombo ongura omaundjina yehe yandjikwa',
      smart: 'Omuve',
      smartDescription: 'Yandja omahepero momahakero, u pule pevi',
      off: 'Tjita',
      offDescription: 'Panda pevi omapulo wokupitisa'
    },
    statusbar: {
      unknown: 'otjina muatji',
      restart: 'andura',
      update: 'okarhama',
      updateInProgress: 'Okara hama eho',
      commitsBehind: (count, branch) => `${count} okarhama${count === 1 ? '' : 's'} eho ${branch}`,
      desktopVersion: version => `OpenAmer Odesktopp v${version}`,
      backendVersion: version => `Kombunda v${version}`,
      clientLabel: version => `Omuranda v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kure: ${host}`,
      connectionCloud: host => `Orunde: ${host}`,
      connectionCloudTooltip: host => `Twa konektiva OpenAmer Cloud ku ${host} · kanda oku-manage`,
      connectionSshTooltip: host => `Twa konektiva over SSH ku ${host} · kanda oku-manage`,
      connectionRemoteTooltip: host => `Twa konektiva remote backend ${host} · kanda oku-manage`,
      backendLabel: version => `omukuma womurongo v${version}`,
      commit: sha => `otjindiko ${sha}`,
      branch: branch => `otjitai ${branch}`,
      closeCommandCenter: 'Hindira Omukati wOmazikamisiro',
      openCommandCenter: 'Patura Omukati wOmazikamisiro',
      showTerminal: 'Hongorera oteminali',
      hideTerminal: 'Horeka oteminali',
      gateway: 'Omuvero',
      gatewayReady: 'rya hungama',
      gatewayNeedsSetup: 'ma hepa okuhungamisiwa',
      gatewayChecking: 'okukona',
      gatewayConnecting: 'okuhanga',
      gatewayOffline: 'kape mo',
      gatewayRestarting: 'ma uturwa rukwao…',
      gatewayTitle: 'OpenAmer omukuma womuryango womasanekero',
      agents: 'Ovahindiri',
      closeAgents: 'Tjira ovahindiri',
      openAgents: 'Patura ovahindiri',
      subagents: count => `${count} omuhindiri omutiti${count === 1 ? '' : 's'}`,
      failed: count => `${count} kwa kapuka`,
      running: count => `${count} ma tji`,
      cron: 'Ondando',
      openCron: 'Patura omirimo vyondando',
      webhooks: 'Ovikoro vyomouyara',
      openWebhooks: 'Kutura webhooks',
      starmap: 'Graph yomutumba',
      openStarmap: 'Kutura graph yomutumba',
      turnRunning: 'Ondu tura',
      currentTurnElapsed: 'Ondu yomutura oya punda',
      contextUsage: 'Okukavira kontekisutere',
      contextUsagePanel: {
        categories: {
          conversation: 'Okupandana',
          mcp: 'MCP',
          memory: 'Omutumba',
          rules: 'Omirambo',
          skills: 'Ounonono',
          subagent_definitions: 'Omavandeka omutura',
          system_prompt: 'Prompt yosisteme',
          tool_definitions: 'Omayele omatool'
        },
        empty: 'Ka na data yokontekste',
        loading: 'Tua riri tu load breakdown…',
        percentFull: percent => `${percent}% ombura`,
        title: 'Okukalizira Kontekste',
        tokenSummary: (used, max) => `${used} / ${max} oma token`
      },
      openContextUsage: 'Puka okukalizira kontekste breakdown',
      session: 'Omutumba',
      runtimeSessionElapsed: 'Onduundu yosession ya puka',
      yoloOn: 'YOLO eyi — okukwatira ozize omakutura omayele omayenga. Kanda oku-off. Shift+click oku-toggle globally.',
      yoloOff: 'YOLO eyi-off — kanda okukwatira ozize omakutura omayele omayenga. Shift+click oku-toggle globally.',
      modelNone: 'ka na',
      noModel: 'ka na modelu',
      switchModel: 'Veta modelu',
      openModelPicker: 'Puka okuveta modelu',
      modelPinned: 'u va puka; omatsatua omaupe u ka longira oyo, si default yoku-Settings',
      modelTitle: (provider, model) => `Omuhingo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  common: {
    apply: 'Kupata',
    back: 'Kulo mwe',
    save: 'Kucula',
    saving: 'Kucula...',
    cancel: 'Kudhinga',
    change: 'Kukwata',
    choose: 'Kukuta',
    clear: 'Kukupa',
    close: 'Kukupa',
    collapse: 'Kukwata',
    confirm: 'Kukwata',
    connect: 'Kukuta',
    connecting: 'Kukuta...',
    continue: 'Kukuta',
    copied: 'Kukopa',
    copy: 'Kukopa',
    copyFailed: 'Kukopa kudhinga',
    delete: 'Kukwata',
    docs: 'Dokumenti',
    done: 'Kukupa',
    error: 'Okutemba',
    expand: 'Tshuna',
    failed: 'Omboto',
    formatJson: 'Kukurura JSON',
    free: 'Kome',
    loading: 'Ongoana',
    notSet: 'Ondipoze',
    refresh: 'Okutshuna',
    remove: 'Okutsha',
    replace: 'Kukupa',
    retry: 'Kukwata hwendo',
    run: 'Kukwata',
    send: 'Okuluta',
    set: 'Okuteka',
    skip: 'Kukwata kuli',
    update: 'Kukwata ulendo',
    tryHint: term => `Kutha “${term}”`,
    on: 'Ye',
    off: 'Hau'
  },
  fileMenu: {
    revealFinder: 'Kukupa mu Finder',
    revealExplorer: 'Kukupa mu File Explorer',
    revealFileManager: 'Kwata Ombanga',
    revealInSidebar: 'Kwata mu Filetree',
    copyPath: 'Kwata Ombanga',
    copyRelativePath: 'Kwata Ombanga Okuvota',
    rename: 'Kwata Nguvoto',
    delete: 'Tona',
    renameTitle: 'Kwata Nguvoto',
    renameLabel: 'Ombango Tose',
    deleteTitle: name => `Fumitha ${name}?`,
    deleteBody: 'Ona O Kuta Trash — Oputa Okuhuta',
    pathCopied: 'Ombanga Ona Kwata'
  },
  boot: {
    ready: 'OpenAmer Desktop Iwe Riri',
    desktopBootFailedWithMessage: message => `Okutameka oruveze rwokutjitira kwa punduka: ${message}`,
    steps: {
      connectingGateway: 'Kwata Desktop Ye Live Gateway',
      loadingSettings: 'Kwata Seteni ya OpenAmer',
      loadingSessions: 'Kwata Sessiyen Tose',
      startingDesktopConnection: 'Kwata Konektimu ya Desktop',
      startingOpenAmerDesktop: 'Kwata OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer Processi ya Background Iwe Iende',
      backgroundExitedDuringStartup: 'OpenAmer Processi ya Background Iwe Iende mu Startup',
      backendStopped: 'Kwata Backend',
      desktopBootFailed: 'Desktop Boot Iwe Tona',
      gatewayConnectionLost: 'Kwata kweb gateway',
      gatewaySignInRequired: 'Kuganisa yek gateway',
      ipcBridgeUnavailable: 'Bridge IPC ye desktop iwe unakuwe'
    },
    failure: {
      title: 'OpenAmer ti kuganisa',
      description:
        'Gateway ye omuhona wee ti ku kupa. Ganisa omulondo we okukundwa below. Sivula here iwe ti ku dhinga chats ye settings.',
      remoteTitle: 'Sign-in yek remote gateway iwe kuganisa',
      remoteDescription:
        'Session ye remote gateway iwe kuganisa. Sign in again ku reconnect. Sivula here iwe ti ku dhinga chats ye settings.',
      retry: 'Kuganisa',
      repairInstall: 'Ye repair ye installer',
      useLocalGateway: 'Ku use gateway ye local',
      gatewaySettings: 'Settings ye gateway',
      back: 'Ombili',
      openLogs: 'Ku open logs',
      repairHint: 'Ye repair re-runs installer, takes few minutes fresh machine.',
      remoteSignInHint: signInLabel =>
        `Mapita moruveze rwokurihonga rweṋa oruyendise rwokokure ndwa pungurwa, nu maruhura ${signInLabel}. Ungurisa omuvero gwopena okuhingurira komutjina womehi ngwa kongorerwa.`,
      signOutAndSignIn: 'Ku sign out & ku sign in',
      remoteFailureHint: 'Ku check gateway URL and sign-in under Gateway settings, or switch to local gateway.',
      hideRecentLogs: 'Ku hide recent logs',
      showRecentLogs: 'Ku show recent logs',
      signedInTitle: 'Ku sign in iwe',
      signedInMessage: 'Ku reconnecting to the remote gateway…',
      signInIncompleteTitle: 'Ku hura kandi',
      signInIncompleteMessage: "Ombanda lw'okuhura ovakulwa kumatendo.",
      signInFailed: 'Ku hura kome',
      signInToRemoteGateway: "Ku hura kumatengo rw'omuhoro.",
      signInWithProvider: provider => `Ryanga na ${provider}`,
      identityProvider: "Omuhanda w'oye okuhura."
    }
  },
  notifications: {
    region: 'Okuvumbura.',
    hide: 'Kupanda.',
    show: 'Kudhila.',
    more: count => `${count} tjiva ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Kukupa kondo.',
    dismiss: 'Kukupa kuvumbura.',
    details: 'Okuvanda.',
    copyDetail: 'Kupanga kuvanda.',
    copyDetailFailed: 'Ona kuvanga kuvanda kuvumbura.',
    backendOutOfDateTitle: 'Okubakura kandi.',
    backendOutOfDateMessage:
      "Omuhaka w'OpenAmer ovakulwa kumatendo rw'omu desktop rw'ini na ovakulwa kumatendo kome. Kukupa kumatendo kome.",
    installMethodUnsupportedTitle: 'Okutengesa kome kandi.',
    updateOpenAmer: 'Kukupa OpenAmer.',
    updateReadyTitle: 'Kukupa kome.',
    updateReadyMessage: count => `${count} omatjinduriro omape ${count === 1 ? '' : 's'} ye ri po.`,
    seeWhatsNew: 'Kona kome kandi.',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT tendeka ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs iye kuli key API (401).',
      gatewayAuthFailed: 'Authentication ya Gateway iye kuli — check your API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend iye kuli that request (405 Method Not Allowed). Try restarting OpenAmer Desktop.',
      microphonePermission: 'Microphone permission iye kala.',
      openaiRejectedApiKey: 'OpenAI iye kuli key API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ya patere otjivirikiro tja API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS needs key VOICE_TOOLS_OPENAI_KEY or OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configure speech-to-text ku use voice mode.',
      couldNotStartSession: 'Aya ku start voice session',
      microphoneAccessDenied: 'Microphone access iye kala.',
      microphoneConstraintsUnsupported: 'Microphone constraints iye ha tiishe bya this device.',
      microphoneFailed: 'Microphone iye kala.',
      microphoneInUse: 'Microphone iye in use by another app.',
      microphonePermissionDenied: 'Microphone permission iye kala.',
      microphoneStartFailed: 'Aya ku start microphone recording.',
      microphoneUnsupported: 'This runtime iye ha support microphone recording.',
      noMicrophone: 'No microphone iye tiifindile.',
      noSpeechDetected: 'No speech iye tiitwala.',
      playbackFailed: 'Voice playback iye kala.',
      recordingFailed: 'Voice recording iye kala.',
      transcriptionFailed: 'Voice transcription iye kala.',
      transcriptionUnavailable: "Voikala lw'ombili lwa kandi ipe nawa.",
      tryRecordingAgain: 'Tose okovoikala kuli.',
      unavailable: 'Voikala lwa kandi.'
    },
    native: {
      approvalTitle: 'Kupendula ipe nawa.',
      approveAction: 'Kupenda.',
      rejectAction: 'Kukwata kandi.',
      inputTitle: 'Okutengesa ipe nawa.',
      inputBody: 'OpenAmer tose kuli okujikika yako.',
      turnDoneTitle: 'OpenAmer kati.',
      turnDoneBody: 'Okujikika ile.',
      turnErrorTitle: 'Kupanda ipe nawa.',
      backgroundDoneTitle: 'Okashike lwa mbambi ile.',
      backgroundFailedTitle: 'Okashike lwa mbambi lwa kandi.',
      creditsTitle: 'Ovikwata.'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Okuraisa nosoftware makuungura — otjiraisiro tjokokure tja munikwa (${reason}). Okuharakisa na GPU kwa pandekwa okuvanga okukandeka okuraira-rarira.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer la kandi ovikwata.',
    titleProvider: provider => `Ovikrediti vya pwa — ${provider}`,
    fallbackMessage: 'Ovikelasi yako la kandi ovikwata. Tose okutenga ovikwata kuli tose.',
    openBilling: 'Kupenga okutenga ovikwata.',
    addCredits: 'Okutenga ovikwata.',
    dismiss: 'Kukosa.'
  },
  titlebar: {
    hideSidebar: 'Okupa sidebare.',
    showSidebar: 'Punga omuhanga',
    search: 'Kala',
    searchTitle: 'Kala omuhongo, omulimi na omuhambo',
    swapSidebarSides: 'Tamba omuhanga',
    swapSidebarSidesTitle: 'Tamba omuhongo na omuhanga wa file browser',
    hideRightSidebar: 'Kupa omuhanga rwa kanan',
    showRightSidebar: 'Punga omuhanga rwa kanan',
    muteHaptics: 'Kukupa okuteka',
    unmuteHaptics: 'Tunda okuteka',
    openSettings: 'Tunda omuhendero',
    openStarmap: 'Tunda omuhongo wa grafi',
    openKeybinds: 'Kushorotshikwa kweboketi',
    layoutEditor: 'Omuhonge wa layout',
    layoutEditorTitle: 'Omuhonge wa layout — ⌘-click kupata okutshilongo',
    minimize: 'Kutjinisa',
    maximize: 'Kwandisa',
    closeWindow: 'Vala'
  },
  keybinds: {
    title: 'Kushorotshikwa kweboketi',
    subtitle: open => `Ṋanda ondjira ombupi okuyihingurira · ${open} mai yarura orupanda ndu.`,
    search: 'Kala kushorotshikwa…',
    rebind: 'Kupanga kushorotshikwa',
    reset: 'Kupata okutshilongo',
    resetAll: 'Kupata kumaano',
    pressKey: 'Kupa omuhongo…',
    set: 'Kupata',
    conflictWith: label => `Ya mangwa wo ku “${label}”`,
    categories: {
      composer: 'Kompozera',
      profiles: 'Okuhona',
      session: 'Sesheni',
      navigation: 'Okutya',
      view: 'Ongapo'
    },
    actions: {
      'keybinds.openPanel': 'Kwata shortcuts yekitabo',
      'nav.commandPalette': 'Kwata palette yekwata',
      'nav.commandCenter': 'Kwata center yekwata',
      'nav.settings': 'Kwata seti',
      'nav.profiles': 'Kwata okuhona',
      'nav.skills': 'Kwata skills',
      'nav.messaging': 'Kwata okuhona okutwala',
      'nav.artifacts': 'Kwata artifacts',
      'nav.cron': 'Kwata okuhona kwejobi',
      'nav.agents': 'Kwata agents',
      'session.new': 'Sesheni yepepe',
      'session.newTab': 'Tab ye sesheni yepepe',
      'session.newWindow': 'Window yepepe',
      'session.next': 'Sesheni yepepo',
      'session.prev': 'Sesi lumbe',
      'session.slot.1': 'Kuta sesi ye kandumbu 1',
      'session.slot.2': 'Kuta sesi ye kandumbu 2',
      'session.slot.3': 'Kuta sesi ye kandumbu 3',
      'session.slot.4': 'Kuta sesi ye kandumbu 4',
      'session.slot.5': 'Kuta sesi ye kandumbu 5',
      'session.slot.6': 'Kuta sesi ye kandumbu 6',
      'session.slot.7': 'Kuta sesi ye kandumbu 7',
      'session.slot.8': 'Kuta sesi ye kandumbu 8',
      'session.slot.9': 'Kuta sesi ye kandumbu 9',
      'session.focusSearch': 'Kusoma sesi',
      'session.togglePin': 'Kudala / kuteka sesi ye kudade',
      'workspace.newWorktree': 'Worktree ye yape',
      'composer.focus': 'Tanda komposer',
      'composer.modelPicker': 'Kula model picker',
      'composer.voice': 'Kula / kuzuza voic',
      'view.toggleSidebar': 'Kukata sesi sidebar',
      'view.toggleRightSidebar': 'Kukata file browser',
      'view.toggleReview': 'Kukata review pane',
      'view.showFiles': 'Kula file browser',
      'view.showTerminal': 'Kugandjela okahambo',
      'view.newTerminal': 'Tjipang okahambo',
      'view.nextTerminal': 'Kaunga okahambo',
      'view.prevTerminal': 'Kali okahambo',
      'view.closeTerminal': 'Kundisa okahambo',
      'view.terminalSelection': 'Denda okahambo Omwembwe',
      'view.closeTab': 'Kundisa kapepo',
      'view.reopenTab': 'Kundisa etu kapepo',
      'view.flipPanes': 'Tjipange okakulongana',
      'appearance.toggleMode': 'Kugandjela oorunge ne kuvanda',
      'profile.default': 'Kwata Omuharapo ye kuli',
      'profile.switch.1': 'Kwata Omuharapo 1',
      'profile.switch.2': 'Kwata Omuharapo 2',
      'profile.switch.3': 'Kwata Omuharapo 3',
      'profile.switch.4': 'Kwata Omuharapo 4',
      'profile.switch.5': 'Kwata Omuharapo 5',
      'profile.switch.6': 'Kwata Omuharapo 6',
      'profile.switch.7': 'Kwata Omuharapo 7',
      'profile.switch.8': 'Kwata Omuharapo 8',
      'profile.switch.9': 'Kwata Omuharapo 9',
      'profile.switch.10': 'Tusa profile 10',
      'profile.switch.11': 'Tusa profile 11',
      'profile.switch.12': 'Tusa profile 12',
      'profile.switch.13': 'Tusa profile 13',
      'profile.switch.14': 'Tusa profile 14',
      'profile.switch.15': 'Tusa profile 15',
      'profile.switch.16': 'Tusa profile 16',
      'profile.switch.17': 'Tusa profile 17',
      'profile.switch.18': 'Tusa profile 18',
      'profile.next': 'Profile osoma',
      'profile.prev': 'Profile opo',
      'profile.toggleAll': 'Togelela profile',
      'profile.create': 'Kona profile',
      'composer.send': "Tuna m'kwaya",
      'composer.newline': 'Kweta line ya tji',
      'composer.steer': 'Tuna omutima',
      'composer.queue': "Tjala m'kwaya",
      'composer.sendQueued': 'Tuna osoma tjala',
      'composer.mention': "Kweta file, m'banda, URLs",
      'composer.slash': 'Palette ya command /',
      'composer.help': 'Ombanda lwamakuru',
      'composer.history': 'Kukupa popover / omuhisa',
      'composer.cancel': 'Kupa popover · kukupa run'
    }
  },
  language: {
    label: 'Okuvanda',
    description: 'Kukupa ovanda kwe desktop',
    saving: 'Kukupa ovanda…',
    saveError: 'Kukupa ovanda lwamakuru kuhambelela',
    switchTo: 'Kukupa ovanda',
    searchPlaceholder: 'Kusonga ovanda…',
    noResults: 'Ovanda ovakwamakuru hakusheka'
  },
  starmap: {
    title: 'Graphi ya memori',
    subtitle: (nodes, clusters) => `${nodes} ounongo movikoro ${clusters}`,
    close: 'Kupa graphi ya memori',
    refresh: 'Kukura',
    memory: 'Omazemburukiro',
    filterAll: 'Avihe',
    filterUsed: 'Ovyarukwa',
    filterLearned: 'Ovyarihongwa',
    viewGraph: 'Otjiperendero',
    loadFailed: 'Otjiperendero tjomazemburukiro katji tji yenene okuungurwa',
    loading: 'Mape ungurwa…',
    emptyTitle: 'Katji na tji tja rihongwa',
    emptyDesc: 'OpenAmer tji mai rihongo ovihako nokuzemburuka oviṋa vyoviungura vyoye, mavi munika mba.',
    share: 'Yandja otjikarata',
    shareHint:
      'Kopa okode okuyandja otjikarata hi, poo namatitha imwe okutji ungura. I na omutaro uriri, kai na omatjangwa womazemburukiro poo ovihako vyoye.',
    shareTitle: 'Eta / pititha otjikarata',
    sharePlaceholder: 'Namatitha okode yokarata…',
    copy: 'Kopa okode yokarata',
    copied: 'Ya kopiwa!',
    importMap: 'Eta okarata mo',
    importBtn: 'Eta mo',
    importEmpty: 'Namatitha okode yokarata okuketa mo.',
    importSuccess: nodes => `Paetwa mo okarata tjiri na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'okarata tjakaetwa mo',
    resetToMine: 'Kotoka kokarata kandje'
  },
  agents: {
    close: 'Kupa omutima',
    title: 'Okupanga omutima',
    subtitle: "Tongo y'omutima",
    emptyTitle: 'Hakuna omutima',
    emptyDesc: 'Turn ku panga, omutima here',
    running: 'Kupanga',
    failed: 'Uuiva',
    done: 'Kure',
    streaming: 'Kupangira',
    files: 'Okuvanda',
    moreFiles: count => `+${count} omafaila warwe`,
    delegation: index => `Ovatumwa ${index}`,
    workers: count => `ovatjiungura ${count}`,
    workersActive: count => `${count} mavi ungura`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} mavi ungura`,
    failedCount: count => `${count} vya punduka`,
    toolsCount: count => `oviungurisiwa ${count}`,
    filesCount: count => `omafayere ${count}`,
    updatedAgo: age => `vyahuururwa ${age}`,
    ageNow: 'Hariin',
    ageSeconds: seconds => `ozosekonde ${seconds} kombunda`,
    ageMinutes: minutes => `ozominute ${minutes} kombunda`,
    ageHours: hours => `ozowiri ${hours} kombunda`,
    ageDays: days => `omayuva ${days} kombunda`,
    durationSeconds: seconds => `ozosekonde ${seconds}`,
    durationMinutes: (minutes, seconds) => `${minutes} ozominute ${seconds} ozosekonde`,
    tokens: value => `${value} ozotokeni`
  },
  modelPicker: {
    title: 'Hindura omuhindurwa',
    current: 'nambano:',
    unknown: '(kakwaamuna)',
    search: 'Peta ovahandjiki nomahindurwa...',
    noModels: 'Kapa na omahindurwa nga monika.',
    addProvider: 'Rwisa omuhandjiki',
    loadFailed: 'Kapa wa sora okupaka omahindurwa',
    noAuthenticatedProviders: 'Kaari ovatjireke ve na omutjireko.',
    pro: 'Omuhandjiki',
    proNeedsSubscription: 'Omamodero oPro oye na okurihitira OpenAmer.',
    free: 'Ounona',
    freeTier: 'Ounona ounona',
    priceTitle: 'Ondjandja yokuingira / okutjura perimilyoni yotoken',
    wasPrice: 'okari'
  },
  modelVisibility: {
    title: 'Omamodero',
    search: 'Zuva omamodero',
    noAuthenticatedProviders: 'Kaari ovatjireke ve na omutjireko.',
    addProvider: 'Hanga omutjireko…'
  },
  rightSidebar: {
    aria: 'Sidebar yoku-right',
    panelsAria: 'Panels yosidebar yoku-right',
    files: 'Sisteme yomafailu',
    terminal: 'Otjiteremina',
    noFolderSelected: 'Ka na folder ya veta',
    changeCwdTitle: 'Veta directory yoku-longira',
    remotePickerTitle: 'Veta folder yoremote',
    remotePickerDescription: 'Tala omafolder moku-backend ya konektiva.',
    remotePickerSelect: 'Veta folder',
    folderTip: cwd => `${cwd} — tendesa ku henda ifolda`,
    openFolder: 'Puka folder',
    refreshTree: 'Tendesa tree',
    collapseAll: 'Kutura omafolder ovehe',
    previewUnavailable: 'Preview ka na',
    couldNotPreview: path => `Twa keva oku-preview ${path}`,
    noProjectTitle: 'Ka na projeku',
    noProjectBody: 'Puka projeku okutala omafailu na okutala omaveta.',
    noProjectOpen: 'Ka na projeku ya puka',
    noDiffs: 'Ka na diffs',
    unreadableTitle: 'Ka na okuleswa',
    unreadableBody: error => `Twa keva okulesa folder oyo (${error}).`,
    emptyTitle: 'Onduundu',
    emptyBody: 'Folder oyo eyi onduundu.',
    treeErrorTitle: 'Error yotree',
    treeErrorBody: 'Tree yomafailu ya puka error mufolder oyo.',
    tryAgain: 'Yandeka utji',
    loadingTree: 'Tua riri tu load file tree',
    loadingFiles: 'Tua riri tu load omafailu',
    terminalHide: 'Hida terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal yopeke',
    terminalCloseOthers: 'Puka omaupe',
    terminalCloseAll: 'Puka ovehe',
    addToChat: 'Yandeka moku-chat'
  },
  preview: {
    tab: 'Okutara',
    closeTab: label => `Patisa ${label}`,
    closeOthers: 'Patisa ovikwao',
    closeToRight: 'Patisa kokuryo',
    closeAll: 'Patisa avihe',
    closePane: 'Patisa ombunda yokutara',
    loading: 'Okutara kuri okututa',
    unavailable: 'Okutara kaku ri po',
    opening: 'Kuyandja...',
    hide: 'Pehisa',
    openPreview: 'Yandja ombapekero',
    openInBrowser: 'Yandja me browser',
    linkHint: '⌘/Ctrl-click okutjanga ombapekero',
    sourceLineTitle: 'Click okutjanga · shift-click okuungura · koka komeho komutjangi',
    source: 'OZOMBA',
    renderedPreview: 'OMBAPEKERO',
    diff: 'OMATJANDJERO',
    unknownSize: 'omutjindo ngauzikamwa',
    binaryTitle: 'Omuano u na tjanga tjimwe tjomakurumuna',
    binaryBody: label => `Okuveta ${label} oshowo kutjanga okutjanga kutjipameke.`,
    largeTitle: 'Ona fayi oho',
    largeBody: (label, size) => `${label} i ${size}. OpenAmer oho 512 KB.`,
    previewAnyway: 'Tendeka kho',
    truncated: 'Oho 512 KB.',
    noInlineTitle: 'Oho tendeka teyo.',
    noInlineBody: mimeType => `${mimeType || 'This file type'} oho okuhenda okuhenda.`,
    edit: 'Tendeka',
    editing: 'Tendeka',
    unsavedChanges: 'Oho okuhenda okuhenda.',
    saveFailed: message => `Oho okuhenda: ${message}`,
    diskChangedTitle: 'Fayi oho okuhenda.',
    diskChangedBody: 'Ona fayi oho okuhenda. Oho okuhenda okuhenda, oho okuhenda okuhenda?',
    overwrite: 'Ongurura',
    discardReload: 'Sita na ongununa',
    console: {
      deselect: 'Kara omurongo',
      select: 'Kweteka omurongo',
      copyFailed: 'Ka na u kopira omurongo wokonzoulu',
      copyEntry: 'Kopira omurongo uno',
      sendEntry: 'Romela omurongo uno ku chat',
      messages: count => `${count} omambo yokonzoulu`,
      resize: 'Tjandja konzoulu yokurangwa',
      title: 'Konzoulu Yokurangwa',
      selected: count => `${count} okwetekwa`,
      sendToChat: 'Romela ku chat',
      copySelected: 'Kopa oviyamekwa ku klipibodo',
      copyAll: 'Kopa avihe ku klipibodo',
      copy: 'Kopa',
      clear: 'Hipura',
      empty: 'Kape na ombuze yokonsolo natjo.',
      promptHeader: 'Okutara konsolo:',
      sentTitle: 'Wa tumwa kochat',
      sentMessage: count => `${count} ozongandjero zelog ${count === 1 ? 'y' : 'ies'} za wedjwa ku komposer`
    },
    web: {
      appFailedToBoot: 'Okutara koapp kwa handja okuvaza',
      serverNotFound: 'Server kai hangwa',
      failedToLoad: 'Okutara kwa handja okupakwa',
      tryAgain: 'Zuna rukwao',
      restarting: 'OpenAmer ma tangisa rukwao...',
      askRestart: 'Pura OpenAmer okutangisa rukwao omuservera',
      lookingRestart: taskId => `OpenAmer ma kongo omuservera womatarisiro wokutangisa rukwao (${taskId})`,
      restartingTitle: 'Oku tangisa rukwao omuservera womatarisiro',
      restartingMessage: 'OpenAmer ma vara mo kombunda. Tarisa okonsola yomatarisiro okutara okurwisa komurungu.',
      startRestartFailed: message => `Kapa ha vanga okutangisa rukwao omuservera: ${message}`,
      restartFailed: 'Okutangisa rukwao omuservera kwa hihamisa',
      hideConsole: 'Horeka okonsola yomatarisiro',
      showConsole: 'Raisa okonsola yomatarisiro',
      hideDevTools: 'Horeka Ovivatero vyOkuhanga vyOmatarisiro',
      openDevTools: 'Patura Ovivatero vyOkuhanga vyOmatarisiro',
      finishedRestarting: message =>
        `OpenAmer wa mana okutangisa rukwao omuservera womatarisiro${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ongwaye okuhita ombango yokuhita: ${message}`,
      unknownError: 'omayereko ongahe',
      restartedTitle: 'Ombango yokuhinga yaahita ombango',
      reloadingNow: 'Ombango yokuhinga otjiṋe otjaṋa.',
      restartFailedTitle: 'Ongwaye okuhita ombango yokuhinga',
      restartFailedMessage: 'OpenAmer kaiṋa okuhita ombango.',
      stillWorking:
        'OpenAmer otjiṋa otjiṋa, mo ombango yokuhita otjiṋa kaiṋa. Otjiṋa otjiṋa otjiṋa okuhita ombango momuṱe.',
      workspaceReloading: 'Omutjitiro wotjipaturure wa tjindukire, okuhita ombango yokuhinga',
      fileChanged: url => `Otjipaturure otjiṋa otjiṋa, okuhita ombango yokuhinga: ${url}`,
      filesChanged: (count, url) => `Otjipaturure ${count} otjiṋa otjiṋa, okuhita ombango yokuhinga: ${url}`,
      watchFailed: message => `Kapu toora okuhonga otjipaturure otjiṋa: ${message}`,
      moduleMimeDescription:
        'Omayereko oma-module otjiṋa okutjirwa nomutjindo wa MIME otjiṋa. Omuṋeṋe otjiṋa otjiṋa kutja omuhonga wotjipaturure otjiṋa okuhonga Vite/React, mo omuhonga wotjiporo otjiṋa.',
      loadFailedConsole: (code, message) => `Okuloada kwa kapwa${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Orupa rwokutara pu mberi karu na okuhikwa.',
      openTarget: url => `Patura ${url}`,
      fallbackTitle: 'Tara pu mberi'
    }
  },
  zones: {
    showHeader: 'Raisa omutwe',
    hideHeader: 'Horeka omutwe',
    minimize: 'Nyanyisa',
    restore: 'Yarura',
    closeRunningTitle: 'Tjipa otabu kwa ungura?',
    closeRunningBody:
      'Ombuzo ndji aje ungura (poo kwa tara ko omazunukisiro woye). Okutjipa otabu kwe i horeka — osesheni ndji ya kara nomurandu wayo nu i na okupaturwa rukwao ku ze orutavi rwomukuma.',
    closeRunningConfirm: 'Tjipa otabu',
    closeOthers: 'Tjipa oviarwe',
    closeToRight: 'Kututira kurekure',
    closeAll: 'Kututira avehe',
    newSessionTab: 'Onduandu yosessone yopeke',
    split: dir => `Kututira ${dir}`,
    move: dir => `Kututira ${dir}`,
    dirUp: 'komombe',
    dirDown: 'komutse',
    dirLeft: 'kombere',
    dirRight: 'kurekure',
    pluginDisabled: pluginId => `Plugin "${pluginId}" okututirwa`,
    pluginDisabledBody: 'Kututira upeke mOsetinga → Plugins opo uututire upeke.',
    missingPane: paneId => `uupane uupatike: ${paneId}`,
    editTitle: 'Omapangiro',
    editHint: 'Hora omapangiro, poo koka omawindo mokati komihandja. Kanda komuhandja kokunene okuparura.',
    reset: 'Panduna',
    templates: 'Omatembara',
    custom: 'Womundu',
    newGridLayout: 'Orupangiro orupe rwomatanda',
    saveCurrentAs: 'Seva orupangiro rwaina nga orutembara',
    nameLayoutPlaceholder: 'Pa orupangiro oru ena…',
    deletePreset: name => `Zimisa ${name}`,
    zoneEditorTitle: 'Omupangi womihandja',
    editorHintPre: 'kanda okuparura · ',
    editorHintPost: ' pindura orukurunga · koka komihandja okuhangana · koka omihanda mbya pangwa okukura',
    templateColumns: 'Omatemba',
    templateRows: 'Oruveze',
    templateGrid: 'Oruveze rwomatare',
    templatePriority: 'Omurongo',
    zoneTag: index => `Eha ${index}`,
    mergeZones: count => `Kunganisa omaha ${count}`,
    customZoneName: count => `Eha ${count} lyokutunga`,
    layoutNamePlaceholder: fallback => `Edina lyomutaro (${fallback})`,
    saveApply: 'Tjita nu uyandjise',
    notExpressible: 'Omutungire ou wa kunga pamwe (pinwheel) — inatjita okuhamena mozonganda zokuparuka okukwata',
    zoneCount: count => `Omaha ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Okuhina ombungu yokuṱanekwa',
      showEarlier: 'Kutja omambo omambo',
      loadingResponse: 'OpenAmer otayi tura omhozo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Otayi tumba',
      today: time => `Ovaike, ${time}`,
      yesterday: time => `Ovaike omambo, ${time}`,
      copy: 'Kopa',
      refresh: 'Kutura omutende',
      moreActions: 'Omatumbululo omambo',
      branchNewChat: 'Tura omutende omutu',
      dismissError: 'Kutura omupatira',
      readAloudFailed: 'Okutura omambo okwa kuta',
      preparingAudio: 'Otayi tura omutende...',
      stopReading: 'Tjima okutjinga',
      readAloud: 'Tjinga mbaka',
      editMessage: 'Tjandja omambo',
      expandMessage: 'Kurura omambo',
      scrollToBottom: 'Tjinga okutjina',
      stop: 'Hera',
      restorePrevious: 'Kutjara omakutiro oparwe',
      restoreCheckpoint: 'Kutjara omakutiro',
      restoreFromHere: 'Kutjara omakutiro — ongura momutima wa',
      restoreTitle: 'Kutjara kuna omakutiro?',
      restoreBody: 'Yoviwa posia momutima wa kutjariwa momutima, nomutima ongura kuna.',
      restoreConfirm: 'Kutjara & ongura',
      restoreNext: 'Kutjara omakutiro ngazako',
      goForward: 'Tjira mauru',
      sendEdited: 'Tumira omambo otjandjwa',
      attachingFile: 'Kuranganisa…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer omuriro haikavikwa',
      sendFailed: 'Ka uhuka kotumira ombuyisiro wokutjingisa',
      run: 'Tjanga',
      command: 'Omurari',
      moreOptions: 'Ombara yokutjingisa',
      allowSession: 'Tjingisa omutima wa',
      alwaysAllowMenu: 'Nauri tjingisa…',
      jumpToApproval: 'Okutjingisa kuna kowene',
      reject: 'Kana',
      alwaysTitle: 'Nauri tjingisa omutima wa?',
      alwaysDescription: pattern =>
        `Eyi kurongera “${pattern}” momorwa wouwo wokutjingisa (~/.openamer/config.yaml). OpenAmer ha kapi kumbira momutima ngwatjina — momutima wa kana nouve.`,
      alwaysAllow: 'Nauri tjingisa'
    },
    clarify: {
      notReady: 'Kutjingisa ombango haikare po',
      gatewayDisconnected: 'OpenAmer omuriro haikavikwa',
      sendFailed: 'Ka uhuka kotumira ombuyisiro wokutjingisa',
      loadingQuestion: 'Kuteka ombango…',
      other: 'Onganda (tjinga ombuyisiro wawo)',
      placeholder: 'Tjinga ombuyisiro wawo…',
      skip: 'Tjiya',
      skipped: 'Otjiywa',
      continueLabel: 'Kuruganena',
      lateAnswer: (question, choice) => `Re: "${question}" — ombuyisiro yange: ${choice}`,
      lateAnswerTip: 'Tjandja ombuyisiro eyi njena momambo wokutjira',
      lateAnswerHint: 'Mutima wa ha kapi kulinena. Tjara ombara kutjandja eyi njena momambo wokutjira.'
    },
    tool: {
      code: 'Okode',
      copyCode: 'Kopira omukuta',
      renderingImage: 'Kutja ombinga',
      copyOutput: 'Kopira ombuyisiro',
      copyCommand: 'Kopira omutima',
      copyContent: 'Kopira okuhupira',
      copyUrl: 'Kopira URL',
      copyResults: 'Kopira ombazu',
      copyQuery: 'Kopira ombango',
      copyFile: 'Kopira omapapero',
      copyPath: 'Kopira omuriro',
      outputAlt: 'Ombuyisiro womuyendisi',
      rawResponse: 'Ombuyisiro wouhupira',
      copyActivity: 'Kopira omukithi',
      recoveredOne: 'Kutjariwa posia 1 nkenye yepungu',
      recoveredMany: count => `Kutjariwa posia ${count} ma nkenye yepungu`,
      failedOne: '1 nkenye yepungu',
      failedMany: count => `${count} omitima dza-feyila`,
      statusRunning: 'Kuruganena',
      statusError: 'Ondu-ndu',
      statusRecovered: 'Kutjariwa',
      statusDone: 'Okuhepa',
      actions: {
        read: 'Tjinga',
        reading: 'Okutjinga',
        opened: 'Kavikwa',
        opening: 'Okavikwa',
        failedToOpen: 'Okupatura kwa handu',
        searched: 'Wa pahwa',
        searching: 'Oku paha',
        ran: 'Wa tjinda',
        running: 'Oku tjinda',
        ranCode: 'Wa tjinda okode',
        runningCode: 'Okutjanga osikiripiti'
      },
      prefixes: {
        browser: 'Omupaturi',
        web: 'Oweb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Okuungura ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Okuungura ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Wa kanda otjiṋa tjomukanda',
          pending: 'Okukanda otjiṋa tjomukanda',
          pendingAction: 'Okukanda'
        },
        browser_fill: {
          done: 'Wa zura omunda wofomo',
          pending: 'Okuzura omunda wofomo',
          pendingAction: 'Okuzura'
        },
        browser_navigate: {
          done: 'Wa patura omukanda',
          pending: 'Okupatura orupa',
          pendingAction: 'Okupatura'
        },
        browser_snapshot: {
          done: 'Okafano korupa ka kamburwa',
          pending: 'Okukambura okafano korupa',
          pendingAction: 'Okukambura'
        },
        browser_take_screenshot: {
          done: 'Okafano ka kamburwa',
          pending: 'Okukambura okafano',
          pendingAction: 'Okukambura'
        },
        browser_type: {
          done: 'Tjangwa korupa',
          pending: 'Okutjanga korupa',
          pendingAction: 'Okutjanga'
        },
        clarify: {
          done: 'A pura epuriro',
          pending: 'Okupura ombuzo',
          pendingAction: 'Okupura'
        },
        cronjob: {
          done: 'Omurimo wa Cron',
          pending: 'Okuronga omurimo wa Cron',
          pendingAction: 'Okuronga'
        },
        edit_file: {
          done: 'Orutjangwa rwa pimburwa',
          pending: 'Okupimbura orutjangwa',
          pendingAction: 'Okupimbura'
        },
        execute_code: {
          done: 'Okode ya tjindwa',
          pending: 'Okutjanga okode',
          pendingAction: 'Okutjanga okode'
        },
        image_generate: {
          done: 'Omuvandjera wa tjitwa',
          pending: 'Okurunga osananeno',
          pendingAction: 'Okurunga'
        },
        list_files: {
          done: 'Omafaira a rongororwa',
          pending: 'Okurongorora omafaira',
          pendingAction: 'Okurongorora'
        },
        patch: {
          done: 'Efaira ra pandekwa',
          pending: 'Okupandeka efaira',
          pendingAction: 'Okupandeka'
        },
        read_file: {
          done: 'Resa efaira',
          pending: 'Okuresa efaira',
          pendingAction: 'Okuresa'
        },
        search_files: {
          done: 'Omafaira a pahwa',
          pending: 'Okutjanga omazina womafo',
          pendingAction: 'Okutjanga'
        },
        session_search_recall: {
          done: 'Otjanga ombango yomatjangero',
          pending: 'Okutjanga ombango yomatjangero',
          pendingAction: 'Okutjanga'
        },
        terminal: {
          done: 'Omuano ombapira',
          pending: 'Omuano ombapira',
          pendingAction: 'Okumuana'
        },
        todo: {
          done: 'Ovihona vyokutjanga',
          pending: 'Okutjanga ovihona',
          pendingAction: 'Okutjanga'
        },
        vision_analyze: {
          done: 'Okutjanga ombanda',
          pending: 'Okutalatala otjifanan',
          pendingAction: 'Okutalatala'
        },
        web_extract: {
          done: 'Raka orupa rwoweb',
          pending: 'Okuraka orupa rwoweb',
          pendingAction: 'Okuraka'
        },
        web_search: {
          done: 'Web ya ronderwa',
          pending: 'Okuronda mouweb',
          pendingAction: 'Okuronda'
        },
        write_file: {
          done: 'Ofaili ya hindurwa',
          pending: 'Okuhindura ofaili',
          pendingAction: 'Okuhindura'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Osango yOpenAmer kai tauriswa',
    sudoSendFailed: 'Kua hiya okutuma omambo wotjihuna woSudo',
    secretSendFailed: 'Kua hiya okutuma otjihuna',
    sudoTitle: 'Omambo wotjihuna womunane',
    sudoDesc:
      'OpenAmer u hepa omambo wotjihuna woSudo woye okuranda komando yomasa. I tumwa ku agent woye wopope uriri.',
    sudoPlaceholder: 'omambo wotjihuna woSudo',
    secretTitle: 'Otjihuna tja hepwa',
    secretDesc: 'OpenAmer u hepa credential okupitira ko.',
    secretPlaceholder: 'omukoro wotjihuna'
  },
  desktop: {
    audioReadFailed: 'Kua hiya okulesa oradio ndja kamburwa',
    sessionUnavailable: 'Session kai mo',
    createSessionFailed: 'Kua hiya okutunga session ompe',
    promptFailed: 'Prompt kwa hiya',
    providerCredentialRequired: 'Tiiha ombongo wa omukongo okhombwa okhombwa.',
    emptySlashCommand: 'Okhombwa slash okhombwa.',
    desktopCommands: 'Desktop okhombwa.',
    skillCommandsAvailable: count => `${count} okhombwa okhombwa okhombwa.`,
    warningLine: message => `Okhombwa: ${message}`,
    yoloArmed: 'YOLO okhombwa okhombwa okhombwa.',
    yoloOff: 'YOLO okhombwa.',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} okhombwa okhombwa.`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Okhombwa okhombwa YOLO',
    profileStatus: current =>
      `Profile: ${current}. Okhombwa /profile <name> okhombwa okhombwa "New session" picker okhombwa okhombwa okhombwa okhombwa profile.`,
    unknownProfile: 'Okhombwa profile',
    noProfileNamed: (target, available) => `Kape na profile ya tjitwa "${target}". Omavanda: ${available}`,
    newChatsProfile: name => `Omambo omipya ma tameke na profile ${name}.`,
    setProfileFailed: 'Kutura profile kwasitara',
    sttDisabled: 'Okutura omambo komatumba okutitwa kape na',
    stopFailed: 'Okutitira kwasitara',
    regenerateFailed: 'Okutura omambo omipya kwasitara',
    editFailed: 'Okutura kwasitara',
    resumeFailed: 'Okutura omambo kwasitara',
    resumeStrandedTitle: 'Kutura osession ndji kwasitara',
    resumeStrandedBody:
      'Okukwatwa nosession ndji kwasitara. Tjitira kutja gateway oi na okukara i tura, opo u tameke utere',
    resumeRetry: 'Tameke utere',
    nothingToBranch: 'Kape na tjinene tjinayi tura',
    branchNeedsChat: 'Hanga poo uuyunga po kaye uuyunge po okukeeha.',
    sessionBusy: 'Omutungatima wepuka',
    branchStopCurrent: 'Kandura eteto okukeeha uuyunga oo.',
    branchNoText: 'Ombapira ndji kayina ondjungu yokukeeha.',
    branchTitle: n => `Omutjango: Okukeeha #${n}`,
    branchFailed: 'Okukeeha kaku yandje',
    deleteFailed: 'Okukondjisa kaku yandje',
    archived: 'Okukondjisiwa',
    archiveFailed: 'Okukondjisa kaku yandje',
    cwdChangeFailed: 'Okukondja ondjila yomepango kaku yandje',
    cwdStagedTitle: 'Okukondja ondjila yomepango kwa tungwa',
    cwdStagedMessage: 'Tjindja ko backend yomepango okukondjisa omatjindjo owa cwd k’esi sesi yoka.',
    modelSwitchFailed: 'Okurumata komodeli kwa hihama',
    sessionExported: 'Osesini ya pitisiwa',
    sessionExportFailed: 'Okupitisa osesini kwa hihama',
    imageSaved: 'Omufano wa zikamiwa',
    downloadStarted: 'Okukoka kwa uta',
    restartToUseSaveImage: 'Tjinda OpenAmer Desktop rukwao okutjita Zikamisa Omufano.',
    restartToSaveImages: 'Tjinda OpenAmer Desktop rukwao okuzikamisa omifano',
    imageDownloadFailed: 'Okukoka omufano kwa hihama',
    openImage: 'Paturura omufano',
    downloadImage: 'Koka omufano',
    savingImage: 'Okuzikamisa omufano',
    imagePreviewFailed: 'Okutara omufano kwa hihama',
    imageAttach: 'Kwatela otjifano',
    imageWriteFailed: 'Onganda okuhandika ombango komukanda.',
    imageAttachFailed: 'Okukwata ombango kwa faana.',
    attachImages: 'Kwata omambango.',
    clipboard: 'Ombapira yokuunda.',
    noClipboardImage: 'Kape na ombango mombapira yokuunda.',
    clipboardPasteFailed: 'Okupaste okuunda kwa faana.',
    dropFiles: 'Tjika omambo.',
    handoff: {
      pickPlatform: 'Hoolola ondjuwo yokuya.',
      success: platform => `Ohandisa kO ${platform}. Yandja po ngaa.`,
      systemNote: platform => `↻ Ohandisa kO ${platform} — yandja po ngaa.`,
      failed: error => `Ohandisa kwa faana: ${error}`,
      timedOut: 'Omuteto gwa gweya gwa ka mana. `openamer gateway` otji ri momukunda?'
    }
  },
  errors: {
    genericFailure: 'Otjimwe tja puka',
    boundaryTitle: 'Otjimwe tja panduka motjikwate',
    boundaryDesc: 'Okutara kwa kamburwa komapukiro ngaa ha kara po. Omazungumisiro nomazikamisiro woye wa ri nawa.',
    reloadWindow: 'Tura po otjivanda rukwao',
    openLogs: 'Patura omarekoro'
  },
  ui: {
    search: {
      clear: 'Hohola okusanka'
    },
    pagination: {
      label: 'Okuronga omapandja',
      previous: 'Kwa pita',
      previousAria: 'Yenda korutuu ndwa pita',
      next: 'Tji tji ura',
      nextAria: 'Inda korupapira orukwao'
    },
    sidebar: {
      title: 'Ombwiko yokomukuma',
      description: 'Ma raisa ombwiko yokomukuma yomobile.',
      toggle: 'Pindura ombwiko yokomukuma'
    }
  },
  menu: {
    file: 'Ombara',
    view: 'Tjona',
    agent: 'Omukwathi',
    help: 'Thusano',
    newSession: 'Ondondo mpya',
    settings: 'Omafaratho',
    sidebar: 'Orupende rwosoronona',
    fileBrowser: 'Omurangi wombara',
    layoutEditor: 'Omurangi womurongo',
    skills: 'Ounongo',
    cron: 'Omitiro ya kwakalelwa',
    profiles: 'Omaprofaili',
    agents: 'Ovaungurisi',
    artifacts: 'Ovikorwa',
    keybinds: 'Ozondjira zotjitara yomukati',
    about: 'Okutja OpenAmer',
    search: 'Konda',
    language: 'Olimi',
    theme: 'Omutwe',
    themeLight: 'Omuhuka',
    themeDark: 'Omunyama',
    themeSystem: 'Omukuma'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Omukwate wa rire po.',
          'Oviṋa mbi tu tunga ndinondi?',
          'Tjinda apa apa.',
          'Ondjerekero yoye, ombapira imwe tji tji ri pu.',
          'Twa rire po apa wa rire po.'
        ],
        bodies: [
          'Pura ombunzo, kopa omapukiro, noo tjangamena ku repo. Me resa okoode, me tjita omitjikwatisa, naye me ku kwate okutuma.',
          'Honga otjiṋa tjokutjita nomazwi woye mwene. Me hitamisa omitjikwatisa vyomurongo, me heja omuhaka wandje, naye me pura rukwao komeho yomapendukiro omatjona.',
          'Tura omutizi wofailu, traceback,u nenge omutongoro upeke. Me na okuveta, me pa mbe tura omambo omambo, me na okuveta omambo omambo.',
          'Saka murepo, edita ofailu, runa otets, opena PRs. Tura omutongoro upeke me na okukara omutongoro upeke.',
          'Tura omutongoro upeke, omutongoro upeke, u nenge snippet. Me na okutura omutongoro upeke, me na okutura omutongoro upeke, me na okutura omutongoro upeke.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tu na okuhaka omutongoro upeke?',
          '*stretches* me na okukoda, nya',
          'mrrp! session nawa ya purirwa',
          'omurungu kombanda, oukwiyu mou',
          'nyaaa~ OpenAmer me na okupurira'
        ],
        bodies: [
          'paste-a ofailu, paw-a bug, u nenge toss-a repo. me na okupounce-a otets omambo omambo nyan~',
          'describe-a omutongoro upeke. me na okupatch, test, nenge purr over PR. careful - me na okunip-a imports omambo omambo!',
          'tura omutongoro upeke me na okuchase-a codebase. reads, edits, runs - all with a twitchy tail.',
          'paste-a error u nenge plan. me na okudebug like me hunt: quietly, thoroughly, with the occasional zoomie.',
          'Tiiwa ombwa, ndjepu ifa yenu, ndjepu vyo yenu, na ndjepu kuenda branch yenu na commit eyo.'
        ]
      },
      concise: {
        headlines: ['Ok!', 'Nde ndjepu okuva', 'Tiiwa!', 'Nde ndjepu okuva', 'Ona ndjepu'],
        bodies: [
          'Tiiwa ombwa. Ndjepu eyo.',
          'Tiiwa code, errors, kana goal. Ndjepu okuva, ndjepu okuva.',
          'Tiiwa. Ndjepu ifa yenu, ndjepu vyo yenu, ndjepu patch. Oya filler.',
          'Ona line eyo. Ndjepu expandi kana eyo.',
          'Command, question, kana file path. Ndjepu handle eyo.'
        ]
      },
      creative: {
        headlines: [
          'Repo eyo, cursor eyo.',
          'Oma kape, omu kompilera',
          'Tii tiri kantu',
          'Oma ifa, oma ǃkũhama',
          'Omukwenda oho okhupenda'
        ],
        bodies: [
          'Ona tiri? Tii tiri idea, ǃkũhama ǃkũhama, or ǃkũhama. Nde tiri okuhamba.',
          'Nde tiri ǃkũhama - ǃkũhama, ǃkũhama, ǃkũhama - na nde tiri okuhamba.',
          'Tii tiri ǃkũhama oho. Nde tiri okuhamba.',
          'Tii tiri ǃkũhama, oho. Nde tiri okuhamba.',
          'Tii tiri ǃkũhama. Nde tiri okuhamba.'
        ]
      },
      helpful: {
        headlines: ['Ona tiri', 'Ona tiri?', 'Tii tiri', 'Ndji raere eyi u hepa', 'Koree, OpenAmer ngwi'],
        bodies: [
          'Ndji pura ndji yaze repo, ndji tjinde omayesero, ndji semba okuremba, poo ndji hanga PR. Ami me ku songoza komihingo.',
          'Ndji zikamisa kofaili, ndji mane omapukiro, poo ndji raere eyi u tunga. Ami me katuka ku zo.',
          'Zeko: tara diff yandje, tjinda omayesero aehe, poo raere ofungsi ndji. Pura ayihe otja kookoodi yoye.',
          'Ami me hindura omafaili, me tjinda omayandjero, me kora keweb, nu me ku songoza komiremba omikwa. Heeza otjihepero.',
          'Hinza ondjira yorepo poo opuwo kutanga. Ami me zemburura nawa nu me senge omifaili mbi ndji kora.'
        ]
      },
      hype: {
        headlines: [
          'ARI TU KATU! TWA RIRA OKUTUMISA!',
          'OpenAmer U RI KOMBA. LFG.',
          "Ondjeverero ombe, W's ndjene",
          'WA RIRA KATJITWA ONDJO',
          'Twa rira. Twa rira tjinene. Twa rira tjinene oku rire.'
        ],
        bodies: [
          'Hambura okakambura, onda yeredho, onda ngamburiro yomakamburiro omipunda — AMI ONDJI YERERERA! Omakamburiro omaukamwe. Omakurero omayapuka. PAKEPAKE.',
          'Tjanga ombango yoye nde ku tange. Oviungura vyomafayili, omatjangero omahungi, oviuyura vyomawork — katu teya omazuva ngo, omuyenda.',
          'Eta okakambura oko kehi. Ami ngaye ku lesha, ku yandja, ku yandja omayapuka, ku tjangura — nga ohandi pangwa. TWAENDE!',
          'Yandja ondjandja yomubango. Ohandi hitye omafayili, hinga omatjangero omahungi, ndi yehe omayapuka okuhonga ombango omupe. Twaende twaende.',
          'Okakambura kayeheke po ohinga yomafayili, kapisi. Ohandi yandja okanene kokuza ombango. Tjanga omubango twende tu KORA.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndjiye ku ku kwafa! (^_^)',
          'OpenAmer-chan oko hano! <3',
          'tu kode hamwe!! :3',
          'onda yandje orutendo rwoye~',
          'ndjiye nokuhara! (>.<)'
        ],
        bodies: [
          'tjangera okakambura nenge ondjila yefayili, ndi ka yandje momambo omayapuka. Omatjangero, omakamburiro, oviuyura vyomawork — vyose nomambo omahungi! *sparkle*',
          'ndji tjangere ovi na ku yandja! ohandi hara okufeta omafayili, ovikwatako omipunda, pamwe nomafayili omakulu omahina (>w<)',
          'tura ongao, omitanda,u nenge oupanda uhe. me na ku tura nawa neyambidiro nokuva tura omambo omize!',
          'omutenda omunye, u nawa! me na okuveta omitanda, okuveta omifuta, nokupandeka repo yoye <3',
          "tura 'hi' nenge tura stack trace! kape na omutenda u tunda, kape na repo ya tunda. otu na ku tura nawa pamwe!"
        ]
      },
      noir: {
        headlines: [
          'Repo ongoye, ounye u na omvura',
          'Cursor ota tura. Na me ota tura.',
          'OpenAmer. Omupandeki womikode.',
          'Ounye u na omutura, prompt oya tura',
          'Kape na omutenda u tunda'
        ],
        bodies: [
          'Tura me omutenda u tunda. Me na okulesa omifuta, okuveta omizongora, nokutura diff meza okuva omutura.',
          'Ove u na bug. Me na omutura nokuva terminal. Tura edina lyomutenda me na ku tura okuva ota tura.',
          'Tura stack trace, omifuta ya tunda, nokuva alibi. Me na okulesa omambo nokutura ouzapo.',
          'Bug yoye ota tura omizongora. Tura me repo nokuva omutenda - me na okuveta, okuveta omifuta, nokutura omifuta.',
          'Ondjandja, segfault, architecture ya punda - peka ndje iyandjo. Me na okureza tese tje tja tja.'
        ]
      },
      philosopher: {
        headlines: [
          'Okukoda okuza okuriza. Riza.',
          'Cursor u na okupitira, omwenyo u tura',
          'Riza omutseke omunwe',
          'Kanga okukoda, opo u tje',
          'Repo ya tura ka na okuturwa'
        ],
        bodies: [
          'Ondjandja ondi na okutura? Tura, opo tu tura omutseke, omutseke, na omutseke.',
          'Bug ondjandja ondjandja. Tura; me na okulesa, okukanga, na okureza omutseke - na patch.',
          'Ondjandja u na okutura, tje tja tja? Me na okukanga, okukoda, na okureza tese tje tja tja.',
          'Tura omutseke u na okutura. Me na okutura tje tja tja, tese tje tja tja, na docs, opo me tura omutseke.',
          'Tura omutseke, omutseke, tje tja tja. Me na okutura logic, okutura omutseke, na okureza omutseke.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Okutura repo',
          'OpenAmer oye ondjamba, arrr',
          'Ondjenge oye iye, kaputena?',
          'Ondjamba oye tura, kibeotu okutura',
          'Yo ho! Otandi leta omandjenge'
        ],
        bodies: [
          'Tjinga eyambidiro - omuvanda, oitavira, ouvanda uatjire - otandi u tura, mategu. Diffs okutura.',
          'Tjinga omutjise (okode) otandi tura omuvanda, otandi tura oitavira (tests), otandi tura PR oye tura.',
          'Tjinga omutjise omuvanda, omuvanda uatjire. Otandi tura stack trace otandi tura oitavira oye tura.',
          'Tjinga omutjise X. Otandi lese, otandi tura, otandi commit oye tura, arrr.',
          'Tjinga omuvanda, repo path, oda tura. Otandi lese docs otandi tura okode oye tura.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ondjenge oye iye, oye tura?',
          'Hark! OpenAmer oye tura',
          'Ondjenge oye iye okuza murepo oye?',
          'Oma ku u ri, omu cursor we ya popoka',
          'Popya, naame ndi ka tunga'
        ],
        bodies: [
          'Popya kuuyama koye, efail koye, omayesero oge ya kapuka, naame ndi ye ka tungura nomake otjindjamwe, nu ndi ye ka kotorora nawa.',
          'Tjanga okode i kuuyama. Ndi ye ka i ṟurura, i ungura nawa, nu ndi ye ka tunga omupatch muwa nawa.',
          'Pita otjipuriro tjomapaka woye poo orutjindo rwoye. Ndi ye ka yenda momafail, ndi ṟe omayesero, nu ndi ka ku pa ombimbirikiro momatjangero omarorero.',
          'Tsanangura ombango yoye, omurumendu poo omukazendu. Omabranch oye ma ṟerwe, nu omayuyama oye ma ṟandwerwe momuhoko.',
          'Omutjindo umwe wokutjanga ombango ya tjiwa. Ndi ṟanga, ndi ungura, ndi tunga — nu ndi siyapo ombimbirikiro yoye i ri nawa.'
        ]
      },
      surfer: {
        headlines: [
          'Ee mbandu, ombango ye ri pi?',
          'Omawave ye ri nawa, ndi kara po ndi tjiye okukoda',
          'Ndi kara ko momu prompt, ndi tjanga omu',
          'Ndji nyanda okukukwama, mbandu',
          'Etide ri kokutjika, omu cursor we ya popoka'
        ],
        bodies: [
          'Tura omutitiri, omupitiri, ondjamba yomutitiri - me na okuupitira. Omatitiri omize, omatitiri omize, kape na ondjamba.',
          'Tura ondjila yomutitiri ou ou omupitiri ou ku pumba. Otutu koka, tu tura, tu koka. Okuandjere.',
          'Tura omutitiri: omutitiri omutu, okutura omutitiri, okutura omupitiri. Me na okutura omatitiri, me tura omutitiri, me tura omutitiri.',
          'Omupitiri omunene? Omupitiri omutitiri? Okutura omutitiri omutu? Tura tura. Me na okutura omutitiri; ove tura omutitiri.',
          'Tura omutitiri na otutu koka. Me lesa, me tura, me tura omatitiri, na me tura omutitiri.'
        ]
      },
      teacher: {
        headlines: [
          'Ondjamba ya tura',
          'Otutu ronga tjinini ondju?',
          'Me na okuku tura',
          'Tura omutitiri',
          'Otutu ronga omutitiri omutu'
        ],
        bodies: [
          'Riza omutitiri, omutitiri, tjinini omupitiri. Me na okuku tura kutya omutitiri, ha tura tjinini, na me tura omutitiri.',
          'Tura omutitiri okutura, omupitiri okutura, tjinini omutitiri okutura. Me na okuku tura tjinini tjinini.',
          'Kutja oupitwa. Me na ku punda mokuatire, me u tjeleke omutire nguka, opo u tameke ku punda omutire ondjatje uu mokuatire.',
          'Tu tange okutala okode omwe, tu tjeleke oupitwa, opo u tameke ku tjeleka omutire nguka ondjatje.',
          'Pa oititwa tja u tjeleka u tjeleke, u tange okutala oititwa, na okutura oititwa.'
        ]
      },
      technical: {
        headlines: [
          'Shell oitura. Me tange okutala oititwa.',
          'Agent loop oitura',
          'Ondjatje okutura',
          'Stdin oitura',
          'Oititwa oitura'
        ],
        bodies: [
          'Pa omutire wokuatire, oupitwa, tjo oititwa. Oititwa: fs, git, exec, search, patch, http.',
          'Tura oititwa opo u tange okutala oititwa. Oititwa: okutura oititwa, okutala oititwa, git ops, na web fetches.',
          'Tura oititwa. Me na ku tange okutala, me tange okutala oititwa, me tjeleke oititwa. Logs oitura; diffs oitura.',
          'Oititwa tja u tange okutala. Omutire: okutala -> okutura -> okutura -> okutala -> okutura.',
          'filesystem, terminal, git, browser, search. Pencela po oshorwa yomapwifero; otjiwa petuara po tjanguo toyende mbyo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, tjiwa oku ka kara!',
          'OpenAmer-san otjiwa oku puratena',
          '*tjiṱitwa tjitjatji tjo keyboard*',
          'tu yandje po omatjivisi pamwe!',
          'otji puratena omuhingo woye!'
        ],
        bodies: [
          'tja tjiwe otjiwa tjomapeka poo otjiwa~ ami otjiwa oku tjanga, oku patcha, nokutesta, vyomose tjitjato tjindji owo',
          'tjiwa kutja otjiwa tjomapeka, aruhe tjitjatji~ otjiwa oku yandja commits ozonene pamwe no refactors ozonene, nyuu~',
          'yandja ombapira yotjiwa hepa apa! ami otjiwa oku vanga omuungura, oku yi tjanga, nokuyandja test suite yotjiwa owo',
          'yandja eviro re repo poo buggo, ami otjiwa oku ri tja uwu. gwr kotjiwa tjotjinga, tjitjitwa koye yu~',
          'ami otjiwa oku runa tests, oku edit-a oviwe, nokutjanga PRs ozokuririkana. yandja ombwiu, omuyandje wange uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ovihepe tji tu yandje po vi tjike ngwi?',
        'Omutima ouu tje?',
        'OpenAmer oye na okutala tje?',
        'Otuu tye na okutumbira tje?',
        'Tje oye na okutala?'
      ],
      bodies: [
        'Tuma ombugu, okutumbira, opanda, oda omutima. Me na okutala repo nokutura omutumbiro omutu.',
        'Tuma okutumbira, omutima, oda omutumbiro. Me na okutala omutumbiro onga tje oye na okutura.',
        'Tuma omutumbiro, omutumbiro omutu, oda opanda. Me na okutura omutumbiro omutu.',
        'Tuma omutumbiro, omutima, oda omutumbiro. Me na okutala nokutura omutumbiro omutu.',
        'Tuma omutumbiro ouu na. Me na okutura opanda oda omutumbiro.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} omutumbiro oye na. Otuu tye na okutumbira tje?',
        '${label} OpenAmer oye na okutala tje?',
        '${label} omutumbiro oye na.',
        'Ongiṋa ${label} OpenAmer ndji sokuungura?',
        'Matu sokuutja peni?'
      ],
      bodies: [
        'Tuma ombereka, orutuu poo omazemburukiro. Ami me ungura nomurya woye ndwa zikamisirwa nu me kara ombereka mondjira ya tumbira mo orepo.',
        "Eta omuhandjo poo orupangu ndwa kakatira. Ami me rihaka k'omukuma woye ndwa zikamisirwa.",
        'Tuma ombatero, orutuu poo omazemburukiro. Ami me landa omukuma woye ndwa zikamisirwa.',
        'Isa ombereka apa. Ami me kara ombereka mondjira ya tumbira mo orepo.',
        'Ndja omuhandjo nu me zira mondjira ${label}.'
      ]
    }
  }
})
