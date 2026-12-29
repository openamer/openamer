import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// qu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const qu = defineLocale({
  settings: {
    plugins: {
      empty: 'Manaraqmi escritorio pluginkuna churaykusqachu.',
      kinds: {
        bundled: 'kuska kachisqa',
        disk: 'diskipi',
        runtime: 'puriypi'
      },
      title: 'Computadora yapaykuna',
      blurb:
        "Kay aplicaciónman chayachisqa UI mast'ariykuna — ruwasqawan kuska, utaq desktop-plugins carpeta-man churaypi (OpenAmer qillqasqankunapas). Harkaspaqa yapayta kawsaqlla hurqun, musuqmanta qallariypipas qhipan.",
      openFolder: 'Yapaykuna carpeta-ta kichay',
      rescan: 'Musuqmanta maskay',
      reveal: 'Archivo kamachiqpi rikuchiy',
      enable: 'Atichiy',
      disable: 'Harkay',
      failed: 'Mana atikunchu',
      count: n => `${n} churakusqa`,
      manage: 'Agent plugin-kunakuna allichay'
    },
    notifications: {
      title: 'Willakuykuna',
      intro:
        "Escritorioq kikin willakuykuna, app ukupi toasts nisqamanta t'aqasqa. Kaykunaqa llamk'anallapi kanku — sapa computadora kikinpa churaykunata waqaychan.",
      enableAll: 'Willakuykunata atichiy',
      enableAllDesc: "Llapan atichiy. Kayta wañuchiy qatiq willakuykunata ch'inyachinapaq.",
      focusedHint: 'Tukusqa willakuykunaqa OpenAmer backgroundpi kachkaptillan lluqsin.',
      kinds: {
        approval: {
          label: 'Aprobay necesitakun',
          description: 'Huk kamachiyqa suyashanmi aprobayta utaq rechazayta.'
        },
        input: {
          label: 'Yaykuchiy necesitakun',
          description: 'OpenAmerqa tapukurqanmi utaq contraseñata icha pakasqa willayta necesitanmi.'
        },
        turnDone: {
          label: 'Kutichiy wakichisqa',
          description: 'Huk turno tukukurqan OpenAmer backgroundpi kachkaptin.'
        },
        turnError: {
          label: 'Turnoqa pantarqan',
          description: 'Huk turno pantaywan tukukurqan.'
        },
        backgroundDone: {
          label: 'Background ruwana tukusqa',
          description: 'Backgroundpi terminal kamachiy tukurqan.'
        },
        credits: {
          label: 'Crédito willakuykuna',
          description: 'Crédito haykuy sayachisqa utaq kutichisqa.'
        }
      },
      test: 'Prueba willakuyta apachiy',
      testTitle: 'OpenAmer',
      testBody: "Willakuykuna llamk'achkan.",
      testSent:
        'Prueba apachisqa. Mana imapas rikhuriptinqa, OS willakuy permisokunata Focus/Do Not Disturb nisqatapas qhaway.',
      testUnsupported: 'Kay sistemaqa manam kikin willakuykunata soportanchu.',
      completionSoundTitle: 'Tukusqa sonido',
      completionSoundDesc: 'Agenteq turnon tukuptin sonidota lluqsichin. Huk preset akllaspa kaypi ñawpaqta uyariy.',
      completionSoundPreview: 'Ñawpaqta uyariy'
    },
    sections: {
      model: 'Modelo',
      chat: 'Rimanakuy',
      appearance: "Rikch'ay",
      workspace: "Llamk'anapampa",
      safety: 'Allin kay',
      memory: 'Yuyay & Contexto',
      voice: 'Rimay',
      advanced: 'Avanzaq'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop nisqamanta',
      config: 'Churaykunata maskay...',
      gateway: "Gateway t'inkiy...",
      keys: "Kayku API wak'asqa...",
      mcp: 'Kayku MCP misiyuq...',
      sessions: 'Kayku archivay qawasqa...'
    },
    closeSettings: 'Allichaykunata wichqay',
    exportConfig: 'Allichayta lluqsichiy',
    importConfig: 'Allichayta apamuy',
    resetToDefaults: 'Kikin allichayman kutichiy',
    resetConfirm: 'Llapan allichaykunata OpenAmer kikin allichayman kutichiy?',
    exportFailed: 'Lluqsichiy mana atikunchu',
    resetFailed: 'Kutichiy mana atikunchu',
    nav: {
      providers: 'Quqkuna',
      providerAccounts: 'Cuentakuna',
      providerApiKeys: 'API llavekuna',
      providerCustomEndpoints: 'Sapaq endpointkuna',
      gateway: 'Punku',
      apiKeys: 'Ruwanakuna & llavekuna',
      keybinds: 'Teclado usqhay ñankuna',
      keysTools: 'Ruwanakuna',
      keysSettings: 'Allichaykuna',
      archivedChats: 'Waqaychasqa rimanakuykuna',
      about: 'Imamanta',
      billing: 'Qullqi yupay',
      notifications: 'Willaykuna',
      plugins: 'Yapaykuna',
      mcp: 'MCP',
      groups: {
        chat: 'Rimanakuy & kutichiykuna',
        connect: 'Yaykuy & llawikuna',
        behavior: 'Ruway',
        surface: 'Rikuy',
        system: "Llik'a"
      },
      appearanceViews: {
        display: 'Rikuchiy',
        language: 'Simi',
        pet: 'Yanapaq',
        theme: "Rikch'ay"
      },
      modelViews: {
        main: 'Hatun modelo',
        fallback: 'Qhipa modelokuna',
        auxiliary: 'Yanapaq modelokuna',
        subagents: 'Ura agentekuna',
        moa: "Agentekunap ch'aqrun"
      }
    },
    appearance: {
      pet: {
        intro:
          'Huk kuyuq petdex mascotata chaskiy, app patapi tuytuspa OpenAmer ruwasqanman kutichimuq — yanapakuykuna ruwakuspa kallpan, allin ruwaypi kusikun, pantaypi llakikun.',
        restartHint:
          'Uywakunaqa utqaylla hukmanta qallariyta munan — kunan kawsachkan app kay ruway yapakunman ñawpaq qallarisqa. OpenAmermanta lluqsiy, hukmanta kichariy, chaymanta kayman kutimuy.',
        on: 'Kawsachkan',
        off: 'Sayasqa',
        scaleTitle: 'Chhika',
        scaleDesc: 'Tuytukuq mascotap chhikanta hukmanta churay. Maypipas utqaylla ruwakun.',
        roamTitle: 'Muyuy',
        roamDesc: 'Uywata mana ruwaspa kachariy, ventanapi kikinmanta purinanpaq.',
        chooseTitle: 'Huk uywata akllay',
        chooseDesc: "Hukta akllaspa instalakun (necesitasqaqa) hinaspa llamk'achin.",
        searchPlaceholder: 'Uywakunata maskay…',
        unreachable: "petdex galeríaman mana chayanichu. T'inkiykita qhaway hinaspa kay p'anqata hukmanta kichariy.",
        installedTag: 'instalasqa',
        generatedTag: 'Rurasqa',
        deleteBody: 'Kay uywata wiñaypaq pichan — manam hukmanta instalakuyta atikmanchu.',
        deleteConfirm: 'Pichay',
        renameTitle: 'Uywata sutichay',
        renamePlaceholder: 'Uywaykita sutichay',
        renameSave: 'Waqaychay',
        noneAvailable: 'Kunanqa manam kawsachiyta atina uywakuna kanchu.',
        turnOnFailed: 'Uywata mana kawsachiyta atirqanichu.',
        turnOffFailed: 'Uywata mana sayachiyta atirqanichu.',
        title: 'Paillu',
        noMatch: query => `Mana pets-kunachu "${query}"-wan tinqan.`,
        countCapped: (cap, total) => `Rikuchikun ${cap} ${total}-manta — qillqay narrow-naypaq.`,
        count: n => `${n} uywa${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} kaqta hurquy`,
        delete: name => `Sutiyachay ${name}`,
        deleteTitle: name => `Sutiyachun ${name}?`,
        rename: name => `${name} nisqapa sutinta tikray`,
        exportPet: name => `${name} nisqata hawaman apachiy`,
        adoptFailed: slug => `Mana adopt-yaykunchu ${slug}`,
        uninstallFailed: slug => `Mana uninstall-yaykunchu ${slug}`,
        renameFailed: slug => `Mana rename-yaykunchu ${slug}`,
        exportFailed: slug => `Mana export-yaykunchu ${slug}`
      },
      title: 'Qilla',
      intro:
        'Kuku escritorio display manan. Modo brillo kontrolpay; theme acento palette y chat surface estilo kontrolpay.',
      colorMode: 'Modo color',
      colorModeDesc: 'Willa modu fijo o OpenAmer nuna sistema setting napa.',
      toolViewTitle: 'Herramienta yuyay display',
      toolViewDesc: 'Producto raw tool payloads ukukuy; Technical full input/output muquy.',
      uiScaleTitle: 'UI escala',
      translucencyTitle: 'Ventana translúcida',
      translucencyDesc: 'Muñay desktop quya ventana. macOS y Windows kun.',
      backdropTitle: 'Chat fondo',
      backdropDesc: 'Ima apu imaga rimay rikunapi',
      embedsTitle: 'Chaychi chupanaku',
      embedsDesc:
        'Rich previas chawpinta third-party sites (YouTube, X, …). Yuyay waranqa placeholder kunayma chaway; Siempre waranqa chaykama; Patiq waranqa plain links.',
      embedsAsk: 'Yuyay',
      embedsAlways: 'Siempre',
      embedsOff: 'Patiq',
      product: 'Producto',
      productDesc: 'Hananakunata tool activity sachakunata',
      technical: 'Tecniko',
      technicalDesc: 'Yapa raw tool args/results y low-level details.',
      themeTitle: 'Tema',
      themeDesc: 'Solo desktop palettes. The selected mode is applied on top.',
      installTitle: 'Installar from VS Code',
      installButton: 'Installar',
      installing: 'Installando…',
      uiScaleDesc: (percent: number) =>
        `Text-kunata controls-kunata app-pi llapan scale-yaykun. Cmd/Ctrl +, - hinaspa 0-wanpas llamkan. Kunan: ${percent}%.`,
      embedsReset: (count: number) => `${count} saqisqa ${count === 1 ? 'service' : 'services'} kutichiy`,
      themeProfileNote: profile => `Guardaykun ${profile} profile-paq — sapa profile-qa manaq theme-ninta kan.`,
      installDesc:
        "Marketplace extension id-ta k'askachiy (ahinataq dracula-theme.theme-dracula) color theme-ninta desktop palette-man tikranapaq.",
      installPlaceholder: 'lluqichiq.mastariq',
      installError: 'Chay tema-ta mana instalayta atirqanichu.',
      installed: name => `Installed "${name}".`,
      removeTheme: 'Tema-ta qichuy',
      importedBadge: 'Apamusqa',
      themeDescriptions: {
        cyberpunk: "Neon q'omer yuraqpi — matrix terminal",
        ember: "Q'umir crimson nisqan broncen — forge nisqan chuqanchi",
        midnight: 'Sumaq yuraq-violet, chiri achkaqniyuq',
        mono: "Llump'iq q'illqa — pisi, ch'iqchasqa",
        openamer: "Q'illqa neutrals, OpenAmer yuraq achkaqniyuq",
        'openamer-2026': "Q'illu q'umuy, ch'imi q'ara akllay, pilla q'illaynin — 2026 llaqt'a standard",
        slate: "Q'illu slate q'illu — developerpa focusqaq themes",
        'openamer-2027': 'Papel capas canvas, obsidiana yana, huk anqas señal — 2027 estándar'
      },
      themeSearchPlaceholder: 'Themes nispaqta utaq VS Code Marketplacepi maskay…',
      themeMarketplaceTag: 'VS Code Marketplacepi'
    },
    about: {
      versionUnavailable: 'Versión mana tarikunchu',
      updates: 'Musuqyachiykuna',
      checkNow: 'Kunan qhaway',
      checking: 'Qhawachkan…',
      seeWhatsNew: 'Musuq kaqta qhaway',
      updateNow: 'Kunan musuqyachiy',
      releaseNotes: 'Lluqsiy willakuykuna',
      onLatest: 'Qhipa versiónpipim kachkanki.',
      installing: 'Kunan huk musuqyachiy instalakuchkan.',
      cantUpdate: 'Kay ruwasqaqa manam app ukumanta kikinta musuqyachiyta atinchu.',
      cantReach: 'Musuqyachiy sirvidorman mana chayanichu.',
      tapCheck: '"Kunan qhaway" nisqata ñit\'iy musuqyachiykunata maskanaykipaq.',
      justNowSuffix: '· kunanlla',
      automaticUpdates: 'Kikinmanta musuqyachiykuna',
      automaticUpdatesDesc:
        'OpenAmerqa kikinmanta musuqyachiykunata qhawan qhipa kaqpi hinaspa willasunki huk listo kaptin.',
      never: "manam hayk'aqpas",
      justNow: 'kunanlla',
      heading: 'OpenAmer Escritorio',
      version: value => `Lluqsisqan ${value}`,
      updateReady: count => `Musuq update listun (${count} change${count === 1 ? '' : 's'} inkluyakun).`,
      lastChecked: age => `Tukupaq check-yaykun ${age}`,
      branchCommit: (branch, commit) => `Rikra ${branch} · Takyachiy ${commit}`,
      minAgo: count => `${count} chinini ñawpaqta`,
      hoursAgo: count => `${count} ura ñawpaqta`,
      daysAgo: count => `${count} p'unchaw ñawpaqta`
    },
    modeOptions: {
      light: {
        label: 'Luz',
        description: 'Muy luz surfaces'
      },
      dark: {
        label: 'Kachi',
        description: 'Baxo akuya trabajo'
      },
      system: {
        label: 'Sistema',
        description: 'Ñiqpalla OS qilla'
      }
    },
    credentials: {
      remove: 'Qhipay',
      getKey: 'Llapyakunata ruway',
      saving: 'Kayllisqa',
      pasteKey: 'Pik llave',
      optional: "Ak'ala",
      enterValueFirst: 'Enter willay chay.',
      couldNotSave: "Ak'achu fallakunata.",
      pasteLabelKey: label => `${label} kichanata k'askachiy`
    },
    envActions: {
      credentialActions: 'Akullikuak',
      manageInKeys: 'Kamay API Wasi',
      docs: 'Willaykak',
      hideValue: 'Willka khushtay',
      revealValue: 'Willka rikhuy',
      replace: 'Kaypacha',
      set: 'Hukiy',
      clear: 'Limpiy',
      actionsFor: label => `Actions ${label}-paq`
    },
    gateway: {
      loading: 'Cargando ajayu...',
      unavailableTitle: "Ajayu mank'ari",
      unavailableDesc: 'El desktop IPC pukllay duma ajayu config chinta tucuy.',
      title: 'Conexiun Ajayu',
      envOverride: 'env manukuy',
      intro:
        "OpenAmer Desktop kamaykunata mank'arikunata jilqanakunata ruway. Remote ajayu ruwaykama kay app chayna OpenAmer backend poromiyata chawpiykota control niykarka. Yuyaykota el panelqa akulliykta ruwaykama remote host own niykarka.",
      appliesTo: "Hap'iy",
      allProfiles: 'Suyakuna perfiles',
      defaultConnection: 'Default conexiun kachiykapa, own override tucun.',
      envOverrideTitle: 'Haywasqa suti kichkan kay escritorioqa sesión.',
      envOverrideDesc:
        'Paya OPENAMER_DESKTOP_REMOTE_URL and OPENAMER_DESKTOP_REMOTE_TOKEN willkha para willkunapi kay chawpi willka.',
      modeTitle: 'Qallayniyki',
      localTitle: 'Local willka',
      localDesc: 'Manayokunata OpenAmer backend nukayki localhost. Kayqa dewanaka willka kayqa offline kawsaykunata.',
      inheritTitle: 'Willkunata willqa',
      inheritDesc: 'Kay profile nuna willqa willqa willkunata willqa.',
      remoteTitle: 'Remote willka',
      remoteDesc: 'Kay escritorio shellta remote OpenAmer backend willqa.',
      remoteAuthHint:
        'Hosted gateways OAuth willqa utaq username and password; self-hosted minkuy session token willqa.',
      cloudDesc: 'Sujñayki OpenAmer Cloud kachkan agentes willkunapi kawsay - URL chawpi chayawanpi.',
      cloudSignIn: 'Sujñayki OpenAmer Cloud kachkan',
      cloudSignedIn: 'Sujñayki OpenAmer Cloud kachkan',
      cloudNeedsSignIn: 'Sujñayki OpenAmer Cloud kachkan willkunapi agentes willqa.',
      cloudSignedInDesc: 'Sujñayki kachkan. Kachkan agent nukayki kay chawpi; sesión automáticañiq.',
      cloudAgentsTitle: 'Willkunapi agentes',
      cloudOrgPickerTitle: 'Willkunapi organization nukayki',
      cloudOrgSelect: 'Urikuy',
      cloudOrgChange: 'Organización chayna',
      cloudLoadingAgents: 'Tusqa agentes rishikalla…',
      cloudNoAgents: {
        before: 'Arakuykunata asa kayman. Yaqillaykikunata OpenAmer portalpi.',
        linkText: 'OpenAmer wasi',
        after: ', luego refreska.'
      },
      cloudRefresh: 'Refreska',
      cloudConnect: 'Yuriy',
      cloudConnecting: 'Yuriykachan…',
      cloudDiscoverFailed: 'Tusqa OpenAmer Cloud agentes rishikunata atuqcha',
      cloudConnectFailed: 'Kachun agentmanta yuyyachichu',
      cloudSignInFailed: 'OpenAmer Cloud qiruykunata atuqcha',
      cloudSignedOutTitle: 'OpenAmer Cloud kawkin chusqun',
      cloudSignedOutMessage: 'OpenAmer Cloud sesión chinkachan',
      cloudConnectedTitle: 'Yurirqanchi',
      cloudConnectedPill: 'Yurirqanchi',
      cloudAgentProvisioning: 'Provishon…',
      remoteUrlTitle: 'URL lejate',
      remoteUrlDesc: 'URL pukio lejate backend. Ruta prefixes rukukunku, e.g. /openamer.',
      probing: 'Kay gateway authchekan…',
      probeError: 'Kay gatewayta achupunmi atuqcha. URL rikchay, auth method aswan willku willku chayqa appears?',
      incompleteSignInTest: 'Rukma URL pichay y rimay taykuypi.',
      incompleteTokenTest: 'Rukma URL pichay y sesiyón token taykuypi.',
      enterUrlFirst: 'Rukma URL pichay.',
      restartingTitle: 'Gateway konikyon wasiy.',
      savedTitle: 'Gateway ajustes wasipanqa.',
      restartingMessage: 'OpenAmer Desktop williqwan akiskunap willikuy — shell kawsayman.',
      savedMessage: 'Willakunap karqa kachunapi.',
      reachableTitle: 'Rukma Gateway puchkama.',
      signedOutTitle: 'Rimaykita pampit.',
      signedOutMessage: 'Rukma Gateway sesión chinkachiy.',
      failedLoad: 'Gateway ajustes willakunata akunay.',
      signInFailed: 'Rimay akunay.',
      signOutFailed: 'Rimaykita pampit akunay.',
      testFailed: 'Rukma Gateway taky akunay.',
      applyFailed: 'Gateway ajustes haytay.',
      saveFailed: 'Gateway ajustes willay.',
      sshTitle: 'SSH kawsaykunata.',
      sshDesc: 'OpenAmer rukma host kawsaykunata SSH willay — yuyaykunata willaykukuy. Host rukma SSH ruraq akaqa.',
      sshTrustHint: 'Yuyay host ruraq willakuy; qayni willaykuna akunay.',
      sshHostTitle: 'Jir',
      sshHostDesc: 'user@host, o ronqa aka ~/.ssh/config.',
      sshHostPick: 'Akllay ronqa…',
      sshHostPickTitle: 'Ronqa',
      sshHostPickDesc: 'Ronqa aka ~/.ssh/config, o Kastom intinman.',
      sshHostCustom: 'Kastom (intinman)…',
      sshUserTitle: 'Usuari',
      sshUserDesc: 'Llay = ~/.ssh/config o kunman usuari.',
      sshUserPlaceholder: 'kay ~/.ssh/config',
      sshPortTitle: 'Pukio',
      sshPortDesc: 'Llay = 22 o ~/.ssh/config pukio.',
      sshKeyTitle: 'Identidad archivo',
      sshKeyDesc: 'Rumiyata llave privada. Llay = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer rumiy (muy).',
      sshOpenAmerPathDesc: 'Rumiy completo remoto openamer binario. Llay = Chaskay.',
      sshOpenAmerPathPlaceholder: 'Chaskay',
      sshTestConnection: 'Yuyay SSH',
      sshConnect: 'Yunku',
      sshButtonsHint: 'Mishanqa mankayta runkakunata yacharqa. Yunkuy mankayqa willakuy.',
      sshIncompleteHost: 'Intinman SSH ronqa willakuy.',
      sshErrUnreachable: 'Milla ronqa SSH nukalla. Chawpichay ronqa, pukio, andi kunman kunan.',
      sshErrAuth:
        'SSH autentikasyon wawqiskutay. Ruraq akullaykunata ssh-agent (ssh-add) ka wargachay o ~/.ssh/config manchetamun IdentityFile kunay — OpenAmer ssh mankallamuy.',
      sshErrHostKey:
        'Rukakayki llave qhawkuypi hayskakta qa hiyasqa kawsayman. Kunay qasqa, ssh-keygen -R <host> ruwanakullay, kukukuy.',
      sshErrNotInstalled:
        'OpenAmer rukakayku tawrantikunata napa. Chayman tawrantikunata (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ruwasho o OpenAmer rikunaykunata kunay.',
      sshErrPlatform:
        'Tawrantin platforma mamantay. OpenAmer Desktop SSH modu Linux, macOS, and Windows rukakaykunata ruwaykunata qhilan.',
      sshErrTimeout: 'SSH kawsaypi tawaytimuy. Rukakaykunata chaykaranman o kawsalla.',
      sshErrUpdateRequired: 'OpenAmer rukakayku tawrantikunata kunanay kawsaykunata kawsanay Desktop SSH rikawasqa.',
      sshErrUnknown: 'SSH kawsayniy tawaykimuy.',
      profileConnection: profile =>
        `Connection-ta qaway "${profile}" active profile kantin. Use default gateway-ta qaway override-ta sutiyachaypaq.`,
      cloudTitle: 'OpenAmer Phuyu',
      cloudSignInTitle: 'OpenAmer Phuyu',
      cloudOrgRole: role => `Ruway: ${role}`,
      cloudConnectedTo: name => `Connected ${name}-man.`,
      cloudStatusLabel: status => `Kay: ${status}`,
      signedIn: 'Yaykusqa',
      signIn: 'Yaykuy',
      signOut: 'Lluqsiy',
      signInWith: provider => `Sign in ${provider}-wan`,
      authTitle: 'Rikuchikuy',
      authSignedInPassword:
        "Kay gatewayqa usuario sutita contraseñata ima llamk'achin. Yaykusqa kanki; sesiónqa kikillanmanta musuqyachikun.",
      authSignedInOauth: "Kay gatewayqa OAuth-ta llamk'achin. Yaykusqa kanki; sesiónqa kikillanmanta musuqyachikun.",
      authNeedsPassword:
        "Kay gatewayqa usuario sutita contraseñata ima llamk'achin. Kay desktop app-ta autorizanapaq yaykuy.",
      authNeedsOauth: provider =>
        `Kay gateway-qa OAuth-ta llamkan. Sign in ${provider}-wan kay desktop app-ta authorize-yaypaq.`,
      tokenTitle: 'Sesión token',
      tokenDesc:
        "Dashboard sesión token, REST hinaspa WebSocket yaykunapaq llamk'achisqa. Waqaychasqa token-ta hap'inapaq ch'usaqta saqiy.",
      existingToken: value => `Kachkaq yaykuna unancha ${value}`,
      savedToken: 'Waqaychasqa',
      pasteSessionToken: "Sesión token-ta k'askachiy",
      testRemote: 'Remote-ta pruebay',
      saveForRestart: 'Qatiq qallariypaq waqaychay',
      saveAndReconnect: "Waqaychay hinaspa musuqmanta t'inkiy",
      diagnostics: 'Diagnostikakuna',
      diagnosticsDesc: 'desktop.log-ta archivo kamachiyniykipi rikuchiy — gateway mana qallariptin yanapan.',
      openLogs: 'Logkunata kichay',
      incompleteTitle: "Karupi gateway mana hunt'asqa",
      incompleteSignIn: 'Karupi URL-ta churay hinaspa karuman huknaykipaq ñawpaqta yaykuy.',
      incompleteToken: 'Karupi URL-ta hinaspa sesión token-ta churay, karuman huknaykipaq ñawpaqta.',
      connectedTo: (baseUrl, version) => `Connected ${baseUrl}-man${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Reachable: ${host} (${platform}) — OpenAmer halliykun`
    },
    config: {
      none: 'Manu',
      noneParen: '(Manu)',
      builtinOnly: 'Rurashan pukpuma',
      notSet: 'Manukama',
      commaSeparated: 'sami-kachka willka',
      loading: 'Cargando OpenAmer ruramanta...',
      emptyTitle: 'Nobi configurar',
      emptyDesc: 'Kay qayna sin ajustables.',
      failedLoad: 'Ajilu fallakunata',
      autosaveFailed: 'Awtokachishqa fallakunata',
      imported: 'Rura imporatarqan',
      invalidJson: 'Rura invalida JSON',
      keepAwakeTitle: 'Mantikuy computadora',
      keepAwakeDesc: 'Parir kay maquina durmiy. El display siga kachkaran.'
    },
    mcp: {
      reloadedTitle: 'MCP llawpap haykuta apaykac',
      reloadedMessage: 'Musuq llawpap qhana yapakunak kawsay turnos',
      reloadFailed: 'MCP haykuta apaykunata fallakunata',
      savedTitle: 'MCP servidor wasqanap kaws',
      newServer: 'Musuq servidor',
      reload: 'Haykuta apay MCP',
      reloading: 'Haykuta apaykachkan...',
      emptyTitle: 'MCP servidor man',
      emptyDesc: 'MCP herramientas riqsarqay kunay stdio HTTP servidor',
      disabled: 'Desaktibada',
      editServer: 'Servidor sintiy',
      name: 'Rimay',
      serverJson: 'Servidor JSON',
      remove: 'Qhipi',
      saveServer: 'Servidor willqay',
      test: 'Testij tayikunata',
      testing: 'Testij tayikachkan...',
      testFailed: 'Tayikaykunata fallakunata',
      tabServers: 'Servidores',
      tabCatalog: 'Katalogu',
      loading: 'MCP sirwakunata rukukayku...',
      failedLoad: 'MCP config rukunku tawaykimuy',
      nameRequiredTitle: 'Rimayqa qasilay',
      nameRequiredMessage: 'Kay MCP sirwaka config key qasilay.',
      objectRequired: 'Server config JSON object nupuney',
      invalidJson: 'Máisina MCP JSON',
      saveFailed: 'Qapashkanaku tawaykimuy',
      removeFailed: 'Quylliyayku tawaykimuy',
      gatewayUnavailableTitle: 'Gateway mankallamuy',
      gatewayUnavailableMessage: 'MCP recargaykunata kawsaykunata kukukuy.',
      savedMessage: name => `${name}qa MCP yapamanta qallariptinmi ruwakun.`,
      testOk: count => `Tinkisqa — ${count} llamk'ana${count === 1 ? '' : 's'} kachkan`,
      enableServer: name => `${name}ta kawsarichiy`,
      disableServer: name => `${name}ta wañuchiy`,
      serverEnabled: name => `${name} kawsarichisqa — musuq llamk'ay qallariykunapi ruwakun.`,
      serverDisabled: name => `${name} wañuchisqa — musuq llamk'ay qallariykunapi ruwakun.`,
      toggleFailed: name => `${name}ta tikrayqa manam atikurqanchu`,
      catalogLoading: 'MCP catálogota chaskichkan...',
      catalogLoadFailed: 'MCP catálogo mana chaskikurqanchu',
      catalogEmpty: 'Mana catálogo qillqakuna kanchu.',
      catalogInstalled: 'Churasqa',
      catalogEnabled: 'Atichisqa',
      catalogNeedsInstall: 'Ruwayta munan',
      catalogInstall: 'Churay',
      catalogInstalling: 'Churachkan...',
      catalogInstallStarted: name => `Installing ${name}... musuq sessions-pi llamkan tukupaq.`,
      catalogInstallFailed: name => `${name}ta churayqa manam atikurqanchu`,
      catalogEnvPrompt: name => `${name}qa yaykuna willaykunatam munan`,
      catalogEnvRequired: "Churayta ñawpaqta munasqa chanikunata hunt'achiy.",
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} kawsachisqa`,
      statusConnecting: "T'inkichkan…",
      statusNeedsAuth: 'Yaykuyta munan',
      statusError: 'Pantay',
      statusOff: 'Apasqa',
      allServers: 'Tukuy servidorkuna',
      authenticatedTitle: 'Autenticasqa',
      authenticatedMessage: (server, count) => `${server}: ${count} llamk'anakuna`,
      waitingForBrowser: 'Navegadorta suyashan…',
      authenticate: 'Autenticay',
      unsavedConnect: 'Mana waqaychasqa — tinkunapaq mcp.json waqaychay.',
      enableTool: tool => `${tool} kawsachiy`,
      disableTool: tool => `${tool} wañuchiy`,
      noOutput: 'Manaraq lluqsiy kanchu.'
    },
    keys: {
      loading: 'API llaveskunata and kanchikunata rukukayku...',
      failedLoad: 'API llaveskunata rukukunku tawaykimuy',
      empty: 'Kay takiyakunapi kunanna chaynanku.'
    },
    model: {
      appliesDesc: 'Añataqa musukuna. Llamka akullkunata kapsulawan uskay hot-swap kunata chat aktibo.',
      provider: 'Proveedor',
      model: 'Modelo',
      applying: 'Yapatakunay...',
      defaultsLabel: 'De por nu',
      reasoning: 'Yuyay',
      reasoningOff: 'Punku',
      defaultsFailed: 'Faykunamuy modelo deftas',
      auxiliaryTitle: 'Modelos auxiliar',
      resetAllToMain: 'Hananman yaynay',
      auxiliaryDesc: 'Rukunku ri modelo hanan de por nu ri. Dedicado modelo yaynay.',
      setToMain: 'Hananman yaynay',
      change: 'Yuyay',
      autoUseMain: 'auto · modelo hanan uskay',
      providerDefault: '(Proveedor de por nu)',
      fallbackAdd: 'Añay fallback',
      fallbackEmpty: 'Manakar fallback modelos — modelo de por nu uskay, hukuy fay.',
      notInCatalog: 'Manakar kay proveedor modelo listapi — llamak backup ri fay.',
      tasks: {
        vision: {
          label: 'Imaynuy',
          hint: 'Suyma analisi'
        },
        web_extract: {
          label: 'Web waqay',
          hint: 'Pajina yuyay'
        },
        compression: {
          label: "Ch'uyay",
          hint: "Contexto ch'uyay"
        },
        skills_hub: {
          label: 'Habilya muna',
          hint: 'Habilya qisqa'
        },
        approval: {
          label: 'Ayllusqa',
          hint: 'Mikuy ayllusqa'
        },
        mcp: {
          hint: 'MCP llawmi',
          label: 'MCP'
        },
        title_generation: {
          label: 'Muna qor',
          hint: 'Sesiyon muna'
        },
        curator: {
          label: 'Kurador',
          hint: 'Habilya ruway'
        }
      },
      loading: 'Modelo configuracionta cargashan...',
      moaDesc:
        "Sutin'niyuq presets nisqata allin q'illay, chaykuna Mixture of Agents providerpa chimpayninpi models hina taqun. Aggregator nisqaq ruranakhaq model — chayqa tool looppa sapaq tinkita rurallan, chaymanta run kullqaq achka q'illqaq provider nisqaman apamusqaq.",
      staleAux: (count, names, provider) =>
        `${count} yanapaq ruway${count === 1 ? '' : 's'} (${names}) kunanraq ${provider}pi purin, manam hatun modeloykipichu.`,
      otherProviders: 'hawa providers',
      setDefault: "Q'illu q'illay",
      addPreset: 'Preset yuyay',
      addReference: 'Yachayninpaq model yuyay',
      aggregator: 'Tinkiq'
    },
    providers: {
      connectAccount: 'Cuenta hanuy',
      haveApiKey: 'API llawku imas?',
      intro: "Qirini susay — API llawman q'awanay. OpenAmer browser qirini qaykunata, kay apun.",
      connected: 'Yawar',
      collapse: 'Chucuy',
      connectAnother: 'Yana llawan hanuy',
      otherProviders: 'Huk proveedorkuna',
      disconnect: "Tinkiyta p'itiy",
      disconnectInTerminal: "Tinkiyta p'itiy (terminalpi qichuy kamachita purichin)",
      removeConfirm: provider => `${provider} qulluchiychu?`,
      removeExternalGeneric: provider => `${provider} kikimpa CLI nisqanwan kamachisqa — chaypi qulluchiy.`,
      removeKeyManaged: provider => `${provider} API llawiwan wakichisqa. API llawi kuna t'aqamanta qulluchiy.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Kayqa "${command}"-ta terminal-pi llamkan credential-ta sutiyachaypaq.`,
      removeTerminalRunning: provider => `Running ${provider} disconnect terminal-pi…`,
      removedTitle: 'Cuenta qichusqa',
      removedMessage: provider => `${provider} qulluchisqaña.`,
      failedRemove: provider => `Mana remove-yaykunchu ${provider}`,
      noProviderKeys: 'Mana proveedor API llavekuna kanchu.',
      searchKeys: 'Proveedorkunata maskay…',
      noKeysMatch: 'Mana proveedorkuna maskayniykiwan tupankuchu.',
      localEndpoint: {
        title: 'Kikin / ruwasqa endpoint',
        description:
          'OpenAmer-ta ima OpenAI-compatible endpoint-manpas tinkuchiy (Zyphra, vLLM, llama.cpp, Ollama, hukkunapas).'
      },
      loading: 'Proveedorkunata cargashan...'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    sessions: {
      loading: 'Waqaychasqa sesionkunata cargashan…',
      archivedTitle: 'Waqaychasqa sesionkuna',
      archivedIntro:
        'Archivadas rimanakuykuna sidebar-manta pakasqa kanku, ichaqa llapa mensajekunata waqaychanku. Sidebar-pi huk rimanakuyta Ctrl/⌘-click ruway archivaypaq.',
      emptyArchivedTitle: 'Mana ima archivadasqa',
      emptyArchivedDesc: 'Rimanakuyta waqaychay kaypi pakaykunapaq.',
      unarchive: 'Waqaychaymanta hurquy',
      deletePermanently: 'Wiñaypaq chinkachiy',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kutichisqa',
      deleteConfirm: title => `Permanently delete "${title}"? Kayqa mana utqaykunchu.`,
      autoArchiveTitle: "Mawk'a rimanakuykunata kikillanmanta waqaychay",
      autoArchiveDesc:
        "Mana unay llamk'asqayki rimanakuykunata kikillanmanta waqaychay. Fijasqa rimanakuykuna manam waqaychasqachu kanqaku, manam imapas chinkachikunchu — waqaychasqa rimanakuykuna kaymanmi astakun.",
      autoArchiveDaysLabel: 'Waqaychay qhipaman',
      autoArchiveDaysUnit: "mana llamk'ay p'unchawkuna",
      autoArchiveFailed: 'Auto-waqaychayta manam musuqyachiyta atirqanchu',
      defaultDirTitle: 'Ñawpaq proyecto directorio',
      defaultDirDesc:
        "Musuq sesionkuna kay carpetapi qallarin, mana hukta akllaspaqa. Mana churaspa saqiy, wasiyki directoriota llamk'achinaykipaq.",
      defaultDirUpdated:
        "Ñawpaq proyecto directorio musuqyachisqa — musuq rimanakuyta qallariy (Ctrl/⌘+N) chay llamk'anapaq",
      defaultsTo: label => `Defaults ${label}-man.`,
      change: 'Tikray',
      choose: 'Akllay',
      clear: 'Pichay',
      notSet: 'Mana churasqa',
      failedLoad: 'Waqaychasqa sesionkunata manam cargayta atirqanchu',
      unarchiveFailed: 'Waqaychaymanta hurquy pantasqa',
      deleteFailed: 'Chinkachiy pantasqa',
      updateDirFailed: 'Ñawpaq directoriota manam musuqyachiyta atirqanchu',
      clearDirFailed: 'Mana kikin willañiqita pichayta atikunchu'
    },
    toolsets: {
      loadingConfig: "Allichaykunata ch'uqllachkan",
      savedTitle: 'Yaykuy willakuy waqaychasqa',
      savedMessage: key => `${key} musuqchasqa.`,
      removedTitle: 'Yaykuy willakuy qichusqa',
      removedMessage: key => `${key} qu llusqa.`,
      failedSave: key => `${key} waqaychay mana atikurqanchu`,
      failedRemove: key => `${key} qulluchiy mana atikurqanchu`,
      failedReveal: key => `${key} rikuchiy mana atikurqanchu`,
      removeConfirm: key => `Remove ${key} .env-manta?`,
      set: 'Churasqa',
      notSet: 'Mana churasqachu',
      selectedTitle: 'Yanapaq akllasqa',
      selectedMessage: provider => `${provider} kunan llamk'achisqañam.`,
      failedSelect: provider => `${provider} akllay mana atikurqanchu`,
      failedLoad: "Llamk'ana allichaykuna mana ch'uqllakunchu",
      noProviderOptions:
        "Kay llamk'ana huñuqa mana yanapaq akllanakunayuqchu — kawsarichiy, hinaspa kunan allichayniykiwan llamk'anqa.",
      noProviders: "Kunanqa kay llamk'ana huñupaq mana yanapaqkuna kanchu.",
      ready: 'Wakichisqa',
      needsSignIn: 'Yaykuyta munan',
      needsSetup: 'Allichayta munan',
      openamerIncluded: 'OpenAmer qillqakuywan kuskan churasqa — kawsarichinapaq OpenAmer Portalman yaykuy.',
      openamerAuthNeededTitle: 'OpenAmer Portalman yaykuy',
      openamerAuthNeededMessage: provider =>
        `${provider} waqaychasqam, ichaqa OpenAmer Punkuman yaykunaykikama manam llamk'anqachu.`,
      openamerAuthSignIn: 'Yaykuy',
      openamerAuthDoneTitle: "OpenAmer Portal t'inkisqa",
      openamerAuthDoneMessage: "Qillqakuyniykipa qhipa ruwanakuna kunanqa llamk'achkanña.",
      openamerAuthFailed: 'OpenAmer Portalman yaykuy mana tukukurqanchu',
      noApiKeyRequired: 'Mana API llave munakunchu.',
      postSetupHint: step =>
        `Kay backend-qa huk cuto install-yayta precisar (${step}). Kay machine-pi llamkan — huk parqaykun kan.`,
      postSetupInstalledHint: "Churasqa. Allichayta kutipay chikan imapas p'akirusqalla kaptin.",
      postSetupRun: 'Allichayta qallariy',
      postSetupRerun: 'Allichayta kutipay',
      postSetupInstalled: 'Churasqa',
      postSetupRunning: 'Churachkan…',
      postSetupStarting: 'Qallarichkan…',
      postSetupCompleteTitle: 'Allichay tukusqa',
      postSetupCompleteMessage: step => `${step} churasqaña.`,
      postSetupErrorTitle: 'Allichay pantaykunawan tukusqa',
      postSetupErrorMessage: step => `Check ${step} log-ta.`,
      postSetupFailed: step => `${step} wakichiyta manam purichiy atikurqanchu`,
      webSearchActive: backend => `Maskay: ${backend}`,
      webExtractActive: backend => `Hurquy: ${backend}`,
      webCapabilityUnset: 'mana churaykusqa',
      webUseForSearch: "Maskaypaq llamk'achiy",
      webUseForExtract: "Hurqunaypaq llamk'achiy",
      webUsedForSearch: 'Maskay backend',
      webUsedForExtract: 'Hurqunaypaq backend',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} kunan llikapi ${capability} nisqata kamachin.`,
      failedSelectCapability: provider => `${provider} nisqata manam takyachiy atikurqanchu`,
      loadingModels: "Modelo sutisuyuta ch'uyanchachkan...",
      modelSectionTitle: 'Modelo',
      modelCount: count => `${count} yachachisqa llika${count === 1 ? '' : 's'}`,
      modelInUse: "Llamk'achichkan",
      modelDefault: 'kikin',
      modelInactiveHint: 'Kay backendta ñawpaqta akllay, modelonta tikranaypaq.',
      modelSelectedTitle: 'Modelo akllasqa',
      modelSelectedMessage: model => `${model} musuq llamk'ay mitakunapi llamk'an.`,
      failedSelectModel: model => `${model} nisqata manam akllay atikurqanchu`,
      terminalBackend: {
        sectionTitle: 'Ruway backend',
        loading: 'Ruway qhipa kaqkunata qhawachkan...',
        failedLoad: 'Terminal qhipa kaqkunata mana apayta atirqanchu',
        ready: 'Allichisqa',
        needsSetup: 'Allichayta munan',
        unavailable: 'Mana kaq',
        inUse: "Hap'isqa",
        selectedTitle: 'Qhipa kaq akllasqa',
        selectedMessage: backend =>
          `Kamachiy qillqana patap kamachiyninkuna kunan ${backend} nisqawan purin. Musuq llamk'ay mitakunapi llamk'an.`,
        failedSelect: backend => `${backend} akllay mana atikurqanchu`,
        needsSetupHint: 'Kunan kay qhipa kaqta akllayta atinki — allichay tukukuykama kamachikuykuna pantanqam.'
      }
    },
    customEndpoints: {
      title: 'Munasqa tukupaykuna',
      delete: 'Tukupayta qichuy',
      emptyTitle: 'Manam munasqa tukupaykuna kanchu',
      emptyDesc: 'OpenAI-man tupaq tukupayta kay urapi yapay.',
      providerId: 'Quq ID',
      endpointUrl: 'Tukupay URL',
      defaultModel: 'Ñawpaq modelo',
      apiKey: 'API llawi',
      useForNewChats: "Musuq rimanakuykunapaq llamk'achiy",
      discover: 'Modelo-kuna maskay',
      newEndpoint: 'Musuq endpoint'
    },
    computerUse: {
      checking: 'Computer Use estado-nata qhaway…',
      installHint: "Kay machine-ta llamk'achiytaq, qullqinpi cua-driver backend-ta churay.",
      screenRecording: 'Pantalla qillqa',
      driverHealth: 'Driver kamaqiy',
      ready: "Computer Use listo. Agent-ta rikuyta, churayta, ñit'ayta."
    },
    uninstall: {
      dangerZone: 'Khatun kitiy',
      confirm: "Llamk'ayta yachay",
      action: "OpenAmer-ta llamk'ay",
      guiTitle: "Chat GUI-ta llamk'aylla",
      guiDesc: 'Kay desktop app-ta hurquy. OpenAmer agent, config-niyki, chattaykuna allin kaq.',
      guiConsequence: 'desktop Chat GUI (kay app, data-nin)',
      liteTitle: "GUI + agent-ta llamk'ay, data-niyta saqiy",
      liteDesc:
        "App-ta, OpenAmer agent-ta hurquy, ichaqa config, chattay, secrets-ta saqiy chaymanta qayta llamk'ay chayta.",
      liteConsequence: 'Chat GUI, OpenAmer agent (config, chattay, secrets saqisqa)',
      fullTitle: "Pachakama llamk'ay",
      fullDesc: 'App-ta, agent-ta, llapan user data-ta hurquy - config, chattay, scheduled jobs, secrets, logs.',
      fullConsequence: 'PACHAKAMA - Chat GUI, OpenAmer agent, llapan config, chattay, secrets, logs'
    },
    billingUi: {
      threshold: 'Umana',
      thresholdAria: 'Auto-refill umana',
      reloadTo: 'Reload-ta kayta',
      reloadToAria: 'Auto-refill reload-ta kayta',
      turnOffQuestion: 'Auto-refill-ta apaguy?',
      turnOff: 'Apaguy',
      disable: 'Hush chata',
      openVerification: 'Takya chayq rapita kanchay',
      dismiss: "Wichq'ay",
      waiting: 'Takya chinkaypi suyachkan…',
      verifyToContinue: 'Takya, chayta riy',
      openPortal: 'Portal-ta kanchay',
      currentPlan: 'Hinaq plan',
      scheduled: 'Qillqa',
      downgrade: 'Pisiyachiyq',
      backToBilling: 'Kullkiy riy-man kutiy',
      plans: 'Plankuna',
      noPlans: 'Kunan manaraq huk plan mikhuy-man tiyani.',
      tryAgain: 'Hukmanta ruray'
    },
    memoryProvider: {
      loadFailed: error => `Yuyay qoqpa allichayninkunaqa manam kargakuyta atirqanchu: ${error}`,
      retry: 'Musuqmanta ruray',
      loading: 'Yuyay provider-niy takyachiyq-niy kichachkan...',
      settingsTitle: label => `${label} allichaykuna`,
      pillSet: label => `${label} churasqa`,
      pillUnset: label => `${label} mana churasqachu`,
      fullConfig: "Hunt'a config…"
    }
  },
  keybinds: {
    actions: {
      'composer.help': 'Usqhaylla yanapay',
      'composer.history': 'Popover / ñawpaqkunata muyuchiy',
      'composer.cancel': 'Popoverta wichqay · ruwayta saqiy',
      'view.showTerminal': 'Terminalta tikray',
      'view.newTerminal': 'Musuq terminal',
      'view.nextTerminal': 'Qatiq terminal',
      'view.prevTerminal': 'Ñawpaq terminal',
      'view.closeTerminal': "Terminalta wichq'ay",
      'view.terminalSelection': 'Terminal akllasqata composerman apachiy',
      'view.closeTab': "Tabta wichq'ay",
      'view.reopenTab': "Wichq'asqa tabta kichariy",
      'view.flipPanes': 'Kinray ladota tikray',
      'appearance.toggleMode': 'Achik / laqha tikray',
      'profile.default': 'Kikin profilanman tikray',
      'profile.switch.1': 'Profil 1-man tikray',
      'profile.switch.2': 'Profil 2-man tikray',
      'profile.switch.3': 'Profil 3-man tikray',
      'profile.switch.4': 'Profil 4-man tikray',
      'profile.switch.5': 'Profil 5-man tikray',
      'profile.switch.6': 'Profil 6-man tikray',
      'profile.switch.7': 'Profil 7-man tikray',
      'profile.switch.8': 'Profil 8-man tikray',
      'profile.switch.9': 'Profil 9-man tikray',
      'profile.switch.10': 'Profil 10-man tikray',
      'profile.switch.11': 'Profil 11-man tikray',
      'profile.switch.12': 'Profil 12-man tikray',
      'profile.switch.13': 'Profil 13-man tikray',
      'profile.switch.14': 'Profil 14-man tikray',
      'profile.switch.15': 'Profil 15-man tikray',
      'profile.switch.16': 'Profil 16-man tikray',
      'profile.switch.17': 'Profil 17-man tikray',
      'profile.switch.18': 'Profil 18-man tikray',
      'profile.next': 'Qatiq profil',
      'profile.prev': 'Ñawpaq profil',
      'profile.toggleAll': 'Llapan profil qhawariyta tikray',
      'profile.create': 'Profilta ruway',
      'composer.send': 'Willakuyta apachiy',
      'composer.newline': "Musuq siq'ita churay",
      'composer.steer': 'Purichkaq turnota pusay',
      'composer.queue': 'Willakuyta suyachiy',
      'composer.sendQueued': 'Qatiq suyachisqa turnota apachiy',
      'composer.mention': 'Qillqakunata, wayruqkunata, URLs nisqakunata willay',
      'composer.slash': 'Slash kamachiy paleta',
      'keybinds.openPanel': "Kak'iy teclad apañiy",
      'nav.commandPalette': "Kak'iy ruway paleta",
      'nav.commandCenter': "Kak'iy ruway markay",
      'nav.settings': "Kak'iy ajukuy",
      'nav.profiles': "Kak'iy afilias",
      'nav.skills': "Kak'iy qulqas",
      'nav.messaging': "Kak'iy mensajey",
      'nav.artifacts': "Kak'iy yuray",
      'nav.cron': "Kak'iy qhichiy",
      'nav.agents': "Kak'iy agentes",
      'session.new': 'Runtay ñuqay',
      'session.newTab': 'Runtay ñuqay qhichwep',
      'session.newWindow': 'Ventana ñuqay',
      'session.next': 'Runtay kayman',
      'session.prev': 'Runku wasi',
      'session.slot.1': 'Pampawarqan wasi raqsamuy 1',
      'session.slot.2': 'Pampawarqan wasi raqsamuy 2',
      'session.slot.3': 'Pampawarqan wasi raqsamuy 3',
      'session.slot.4': 'Pampawarqan wasi raqsamuy 4',
      'session.slot.5': 'Pampawarqan wasi raqsamuy 5',
      'session.slot.6': 'Pampawarqan wasi raqsamuy 6',
      'session.slot.7': 'Pampawarqan wasi raqsamuy 7',
      'session.slot.8': 'Pampawarqan wasi raqsamuy 8',
      'session.slot.9': 'Pampawarqan wasi raqsamuy 9',
      'session.focusSearch': 'Yuyay wasi',
      'session.togglePin': "Ch'ask / Ch'ask q'asa wasi kakay",
      'workspace.newWorktree': 'Musuq shuklla',
      'composer.focus': 'Yayukuy qorikuna',
      'composer.modelPicker': 'Kakukuy musuq kamay',
      'composer.voice': 'Rukukuy / detyway uywa rimay',
      'view.toggleSidebar': 'Pampawarqan wasi mukurakuku',
      'view.toggleRightSidebar': 'Pampawarqan fiili mukurakuku',
      'view.toggleReview': 'Pampawarqan revísu panel',
      'view.showFiles': 'Muyay fiili mukurakuku'
    },
    set: 'Aysa',
    categories: {
      composer: 'Qorikuy',
      profiles: 'Afilias',
      session: 'Runtay',
      navigation: 'Navegación',
      view: 'Muycuy'
    },
    title: 'Teclatunaka ayku',
    search: 'Yurajta ayku…',
    rebind: 'Kayman',
    reset: 'Kayman chhulla',
    resetAll: 'Kayman kay',
    pressKey: 'Piwapuka…',
    subtitle: open => `Shortcut-ta click-yay rebind-naypaq · ${open} kay panel-ta utqaykun.`,
    conflictWith: label => `Kaywanpas bound "${label}"`
  },
  language: {
    label: 'Simi',
    description: 'Computadora qhawana pampapaq simita akllay.',
    saving: 'Simita waqaychachkay…',
    saveError: 'Simi musuqyachiy mana atikunchu',
    switchTo: 'Simita tikray',
    searchPlaceholder: 'Simikunata maskay…',
    noResults: 'Mana simikuna tarikunchu'
  },
  webhooks: {
    fieldDescription: 'Willakuy',
    fieldDescriptionPlaceholder: 'Imatam kay webhook ruwan (munaspa)',
    fieldEvents: 'Eventokuna',
    fieldEventsPlaceholder: "koma-wan rakiy, llapanpaq ch'usaqta saqiy",
    fieldSkills: 'Yachaykuna',
    fieldSkillsPlaceholder: 'koma-wan rakiy yachay sutikuna (munaspa)',
    fieldDeliver: 'Apachiy kayman',
    fieldDeliverOnly: "Apachina q'epillata apachiy",
    fieldPrompt: 'Yuyaychay',
    fieldPromptPlaceholder: 'Agentepaq kamachikuykuna kay webhook ruwakusqanpi (munaspa)',
    nameRequired: 'Suti kananmi',
    create: 'Kamay',
    creating: 'Kamachkan...',
    created: 'Kamarisqa',
    copy: 'Kikinchay',
    deliverOptions: {
      log: 'Qillqa',
      email: 'Correo',
      github_comment: 'GitHub comentario',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Webhook-nata maskay...',
    loading: 'Webhook-nata loading...',
    loadFailed: 'Webhook-nata load manaqanchu',
    hint: 'Subscription-nuyup hukmichasqa, receiver ñam铪 qhawaykuptitaj kaq. DisABLED subscriptions qay incoming event-nata reject-nan.',
    empty: 'Mana webhook subscription-naraqmi.',
    disabledTitle: 'Webhook receiver-disabled',
    disabledBody:
      'Webhook-nataru amaqay gateway platform-ninmi. Qay incoming HTTP event-nata chaskinapaq, kaypi enabled qechay; chat channel-naraqmi achka subscription Telegram, Discord, Slack utaq huk channel-man deliver qananchu.',
    enable: 'Webhook-nata enabled qechay',
    enabling: 'Enabled qechamkan...',
    deleteTitle: 'Webhook-nata delete qey',
    deleteDescPrefix: 'Kayqa permanently remove qan',
    deleteDescSuffix: '. Mana undo qayna.',
    newSubscription: 'Masiyachisqa subscription',
    restartNeeded: 'Webhook-nataru enabled, chayrayku gateway restart qan mana receiver online qonanchu.',
    restartGateway: 'Gateway-nata restart qey',
    enabledRestarting: 'Webhook-nataru enabled; gateway restarting...',
    all: '(llapan)',
    createdSecretHint: 'Secret-nata kunan copy qey — maypi rimayllamanta once rikuchin.',
    done: 'Rupay',
    fieldName: 'Sutin',
    subscriptions: (count: number) => `Suscripciones (${count})`,
    enabled: (name: string) => `Kawsachisqa: "${name}"`,
    disabled: (name: string) => `Wañuchisqa: "${name}"`,
    enableRow: 'Atichiy',
    disableRow: 'Mana atichiy',
    delete: 'Pichay',
    deleting: 'Pichachkan...',
    deleted: 'Webhook pichasqa',
    deleteFailed: (name: string) => `Manan suqayachiyta atisqa "${name}"`,
    toggleFailed: (name: string) => `Manan allichiyta atisqa "${name}"`,
    restarting: 'Gateway musuqmanta qallarichkan...',
    restartingGateway: 'Musuqmanta qallarichkan...',
    restartFailed: (detail: string) => `Gateway qallariy manan allinpas${detail}`,
    deliverOnly: 'Apachiylla',
    createdTitle: 'Suscripción kamarisqa',
    webhookUrl: 'Webhookpa URL',
    secretOnce: 'Pakasqa (huk kuti rikuchisqa)',
    fieldNamePlaceholder: 'ahinataq github-push',
    createFailed: (detail: string) => `Manan ruwayta atisqa: ${detail}`
  },
  profiles: {
    close: 'Perfilkunata wichqay',
    nameHint: "Sullk'a letrakuna, yupaykuna, guionkuna, guion baxokuna. Letrawan utaq yupaywan qallarinanmi.",
    title: 'Perfilkuna',
    search: 'Perfilkunata maskay...',
    loading: 'Perfilkunata cargachkan...',
    newProfile: 'Musuq perfil',
    allProfiles: 'Llapan perfilkuna',
    showAllProfiles: 'Llapan perfilkunata rikuchiy',
    manageProfiles: 'Perfilkunata kamachiy…',
    color: 'Llimpi…',
    autoColor: 'Kikinmanta',
    noProfiles: 'Manaraq perfilkuna kanchu.',
    selectPrompt: 'Huk perfilta akllay detallekunata rikunaypaq.',
    refresh: 'Perfilkunata musuqyachiy',
    refreshing: 'Perfilkunata musuqyachichkan',
    default: 'ñawpaq',
    env: 'muyu',
    defaultBadge: 'Ñawpaq',
    rename: 'Sutichay',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Tinkuy ${name}man`,
    actionsFor: name => `Ruwaykuna ${name}paq`,
    colorFor: name => `T'uqu ${name}paq`,
    setColor: color => `T'uquta allichay ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    renameMenu: 'Sutichay…',
    editSoul: 'SOUL.md allichay…',
    copySetup: 'Setup copiay',
    copying: 'Copiaykuchkan...',
    modelLabel: 'Modelo',
    skillsLabel: 'Yachaykuna',
    notSet: 'Mana churaykusqa',
    soulDesc: 'Kay perfilpi churasqa sistema kamachikuy hinaspa persona kamachikuykuna.',
    soulOptional: 'munasqalla',
    soulPlaceholder: mode => `Sistema prompt / persona kay perfilpaq.
Wayqllayta qiyarichay ${mode} default qhipaq.`,
    soulPlaceholderCloned: 'clonasqa',
    soulPlaceholderEmpty: "ch'usaq",
    unsavedChanges: 'Mana waqaychasqa tikraykuna',
    loadingSoul: 'SOUL.md kargaspa...',
    emptySoul: "Ch'usaq SOUL.md — persona qillqayta qallariy...",
    saving: 'Waqaychachkaspa...',
    saveSoul: 'SOUL.md waqaychay',
    deleteTitle: '¿Perfilta chinkachiy?',
    deleteDescPrefix: 'Kayqa chinkachinqa',
    deleteDescMid: 'hinaspa qichunqa',
    deleteDescSuffix: 'directorio. Kayta manam kutichiyta atikunchu.',
    deleting: 'Chinkachichkaspa...',
    createDesc: 'Perfilkunaqa sapan OpenAmer muyurikuykuna: sapan allichay, yachaykuna, SOUL.md.',
    nameLabel: 'Suti',
    cloneFrom: 'Manta clonay',
    cloneFromNone: "Mana imapas (ch'usaq)",
    cloneFromDesc: 'Akllasqa profilmanta configuración, yachaykuna, SOUL.md copiaykun.',
    cloneFromDefault: 'Kikinmanta clonay',
    cloneFromDefaultDesc: 'Kikin profilniykimanta configuración, yachaykuna, SOUL.md copiay.',
    invalidName: hint => `Suti manan allinpas. ${hint}`,
    nameRequired: 'Sutiqa kananmi.',
    creating: 'Ruraychkan...',
    createAction: 'Profilta ruray',
    renameTitle: 'Profil sutita tikray',
    renameDescPrefix: 'Sutita tikrayqa profil directoriota hinaspa ima wrapper scripts nisqakunatapas musuqyachin',
    renameDescSuffix: '.',
    newNameLabel: 'Musuq suti',
    renaming: 'Sutita tikraychkan...',
    created: 'Profil ruwasqa',
    renamed: 'Profil sutin tikrasqa',
    deleted: 'Profil pichasqa',
    setupCopied: 'Setup kamachiy copiasqa',
    soulSaved: 'SOUL.md waqaychasqa',
    failedLoad: 'Profilkunata cargay mana atirqanchu',
    failedDelete: 'Profilta pichay mana atirqanchu',
    failedCopy: 'Setup kamachiyta copiay mana atirqanchu',
    failedLoadSoul: 'SOUL.md cargay mana atirqanchu',
    failedSaveSoul: 'SOUL.md waqaychay mana atikunchu',
    failedCreate: 'Perfil ruway mana atikunchu',
    failedRename: 'Perfil sutichay mana atikunchu'
  },
  messaging: {
    states: {
      connecting: "T'inkichkan",
      disabled: 'Mana atichisqa',
      fatal: 'Pantay',
      gateway_stopped: 'Mensajekuna gateway sayasqa',
      not_configured: 'Allichayta munan',
      pending_restart: 'Musuqmanta qallarichiy munan',
      retrying: 'Musuqmanta ruwachkan',
      startup_failed: 'Qallariy pantasqa',
      connected: 'Tinkisqa'
    },
    unknown: 'Mana yachasqa',
    hintPendingRestart: 'Kay tikrayta churakunampaq, gateway-ta estado barraqmanta musuqmanta qallarichiy.',
    hintGatewayStopped: "T'inkinapaq, gateway-ta estado barraqmanta qallarichiy.",
    credentialsSet: 'Credencialkuna churaykusqa',
    needsSetup: 'Allichayta munan',
    gatewayStopped: 'Mensajekuna gateway sayasqa',
    getCredentials: "Credencialnikikunata hap'iy",
    openSetupGuide: 'Allichay guiata kichay',
    required: 'Munanchisqa',
    recommended: 'Yuyaychasqa',
    noTokenNeeded:
      "Kay platformaqa manam kaypi token-ta munanchu. Hananpi allichay guiata llamk'achiy, chaymanta kaypi atichiy.",
    enabled: 'Atichisqa',
    disabled: 'Mana atichisqa',
    unsavedChanges: 'Mana waqaychasqa tikraykuna',
    saving: 'Waqaychachkan...',
    saveChanges: 'Tikraykunata waqaychay',
    saved: 'Waqaychasqa',
    replaceValue: 'Kunan chaninta tikray',
    openDocs: 'Qillqakunata kichay',
    restartToApply: "Kay tikrayqa gateway musuqmanta qallarisqanmanta qhipa llamk'anqa.",
    restartToReconnect: "Musuq credencialkunaqa gateway musuqmanta qallarisqanmanta qhipa llamk'anqaku.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        help: "@BotFather-wan botta ruray, chaymanta qusunki token-ta k'askachiy.",
        placeholder: "Telegram bot token-ta k'askachiy",
        label: 'Botpa token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permitichisqa Telegram usuario IDkuna',
        help: 'Yuyaychasqa. @userinfobot-manta coma-wan rakiy yupay IDkuna. Kayqa mana kaptin, pipas botnikiman DM-ta apachiyta atin.'
      },
      TELEGRAM_PROXY: {
        help: "Telegram hark'asqa redespi chayllapi munanchisqa.",
        label: 'Rantipi tinkichiqpa URL'
      },
      DISCORD_BOT_TOKEN: {
        help: "Discord Developer Portalpi aplicacionta ruray, botta yapay, chaymanta tokenninta k'askachiy.",
        label: 'Botpa token'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Permitichisqa Discord usuario IDkuna',
        help: 'Yuyaychasqa. Coma-wan rakiy Discord usuario IDkuna.'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp rikuchiyuq allow',
        help: "Recomendasqa. Comakunawan t'aqasqa telefonokuna utaq WhatsApp IDkuna."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Wasi kanali sutin',
        help: 'Wasi kanali sutinta qillqa yachayninpaq'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage llapan runankunata saqiy',
        help: 'Chuqaqmi, BlueBubbles saqiy listata llapanmanta waqaychay.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost llapan runankunata saqiy'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Wasi kanali'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ llapan runankunata saqiy'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ wasi kanali',
        help: 'Cron kachayninpaq default kanali yanaq tapisqa.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ wasi kanali sutin'
      },
      SLACK_BOT_TOKEN: {
        help: "Slack appnata instalaymanta huchuq, OAuth & Permissionspi kaq bot tokeninta llamk'ichiy.",
        placeholder: 'Slack bot tokeninta qillqay',
        label: 'Slack botpa token'
      },
      SLACK_APP_TOKEN: {
        help: "Socket Modepaq munasqa app-level tokeninta llamk'ichiy.",
        placeholder: 'Slack app tokeninta qillqay',
        label: 'Slack apppa token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Saqisqa Slack runa IDninkuna',
        help: "Allinmi. Slack runa IDninkuna t'inkichqmanta separadupasqa."
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Sirwidorpa URL'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Saqisqa runa IDninkuna',
        help: "Allinmi. Mattermost runa IDninkuna t'inkichqmanta separadupasqa."
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'Homeserverpa URL'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Acceso token'
      },
      MATRIX_USER_ID: {
        label: 'Bot runa ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Saqisqa Matrix runa IDninkuna',
        help: "Allinmi. @runa:server tupuypiq runa IDninkuna t'inkichqmanta separadupasqa."
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'Ñawpaq signal-cli REST bridgemu URL.',
        label: 'Signal chakapa URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefono yupay',
        help: 'signal-cli bridgenpi registrashqa yupay.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Saqisqa Signal runankuna',
        help: "Allinmi. Signal identifikadorinkuna t'inkichqmanta separadupasqa."
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridgenta kichay',
        help: "Hich'uraq t'urakwanmanta automátikamanta sutin. Yachaykamaqmi churaychu."
      },
      WHATSAPP_MODE: {
        label: 'Bridge tupuynin'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kutichiy laya',
        help: 'ñawpaq, llapa, utaq wañuchisqa.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Llapa Discord ruraqkunata saqiy',
        help: 'Wiñachinallapaqlla. Chiqapta kaqtin, pipas botman DM apachiyta atin mana saqisqa listawan.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Wasi kanal ID',
        help: 'Kanal chaypi bot ñawpaq willakuykunata apachin (cron lluqsichiykuna, yuyachikuykuna).'
      },
      MATTERMOST_TOKEN: {
        label: 'Botpa token'
      }
    },
    search: 'Willanakuyta maskachkan...',
    loading: 'Willanakuy patapatakunata cargachkan...',
    loadFailed: 'Willanakuy patapatakuna mana cargakunchu',
    advanced: count => `Avanzado (${count})`,
    clearField: key => `Pichay ${key}`,
    enableAria: name => `Allichay ${name}`,
    disableAria: name => `Sayachiy ${name}`,
    platformEnabled: name => `${name} llamk'achisqa`,
    platformDisabled: name => `${name} wañuchisqa`,
    setupSaved: name => `${name} wakichiynin waqaychasqa`,
    keyCleared: key => `${key} pichasqa`,
    setupUpdated: name => `${name} wakichiynin musuqyachisqa.`,
    failedUpdate: name => `Manan allichiyata atisqa ${name}`,
    failedSave: name => `Manan waqaychiyata atisqa ${name}`,
    failedClear: key => `Manan pichayta atisqa ${key}`,
    platformIntro: {}
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'Inferenciata qhawachkan',
      disconnected: "Mana t'inkisqa",
      openSystem: 'Sistema panelta kichay',
      recentActivity: 'Qhipa ruwaykuna',
      viewAllLogs: 'Tukuy registrokunata qhaway →',
      messagingPlatforms: 'Mensaje platformakuna',
      gateway: 'Punku',
      connected: 'Tinkisqa',
      connecting: 'Tinkichkan',
      offline: 'Mana llika',
      inferenceReady: 'Inferencia wakichisqa',
      inferenceNotReady: 'Inferencia mana wakichisqachu',
      connection: label => `Tinkiy: ${label}`
    },
    approvalMode: {
      title: 'Aprobación modo',
      manual: 'Makiwan',
      manualDescription: 'Aprobación munasqakunata ñawpaq tapuy',
      smart: 'Yuyaysapa',
      smartDescription: 'Ruwaykunata kikillanmanta qhawaspa, munasqapi tapuy',
      off: 'Wañuchisqa',
      offDescription: 'Aprobación tapuykunata mana tapuspa puriy',
      ariaLabel: mode => `Arí niy ñan: ${mode}`
    },
    statusbar: {
      unknown: 'Mana riqsisqa',
      restart: 'Wateqmanta qallariy',
      update: 'Musuqyachiy',
      updateInProgress: 'Musuqyachiy ruwakuchkan',
      closeCommandCenter: 'Kamachiy Chawpita wichqay',
      openCommandCenter: 'Kamachiy Chawpita kichay',
      showTerminal: 'Terminalta rikuchiy',
      hideTerminal: 'Terminalta pakay',
      gateway: 'Punku',
      gatewayReady: 'Allichisqa',
      gatewayNeedsSetup: 'Wakichiyta munan',
      gatewayChecking: 'Qhawachkan',
      gatewayConnecting: "T'inkichkan",
      gatewayOffline: 'Mana llikapi',
      gatewayRestarting: 'Wateqmanta qallarichkan…',
      gatewayTitle: 'OpenAmer inferencia punku kaynin',
      agents: 'Ruwaqkuna',
      closeAgents: 'Ruwaqkunata wichqay',
      openAgents: 'Ruwaqkunata kichay',
      openCron: 'Cron ruwaykunata kichay',
      webhooks: 'Webhookkuna',
      openWebhooks: 'Webhookkunata kichay',
      starmap: 'Yuyay grafo',
      openStarmap: 'Yuyay grafota kichay',
      turnRunning: 'Purichkan',
      currentTurnElapsed: 'Kunan turno pasasqa',
      contextUsagePanel: {
        categories: {
          memory: 'Kuyay',
          rules: 'Kamachiy',
          skills: 'Yachaykuna',
          subagent_definitions: 'Yachayniyu kamachiykuna',
          system_prompt: 'Sistempa prompt',
          tool_definitions: 'Toolpa kamachiykuna',
          conversation: 'Rimanakuy',
          mcp: 'MCP'
        },
        empty: 'Mana kawsay kanchu',
        loading: 'Kawsay t’astayni qhichaychkan…',
        title: 'Kawsay pachakmanta',
        percentFull: percent => `${percent}% Hunt'a`,
        tokenSummary: (used, max) => `${used} / ${max} Rakikuna`
      },
      openContextUsage: 'Kawsay pachakmanta qhaway',
      session: 'Sesiya',
      runtimeSessionElapsed: 'Sesiya qallariymanta puchuy',
      yoloOn:
        'YOLO kanchak — hatun llaqtay kamachiykunata kikinmanta ariyachini. Wisq’aypaq apaspa mana yuraychaychay. Shift+click maypita tikray.',
      yoloOff:
        'YOLO mana — hatun llaqtay kamachiykunata kikinmanta ariyachinapaq apaspa qhaway. Shift+click maypita tikray.',
      modelNone: 'Mana kanchu',
      noModel: 'Mana modelo',
      switchModel: 'Modelo tikray',
      openModelPicker: 'Modelo akllaylla qhaway',
      modelPinned: 'Qam takyasqa; musuq rimasqakuna kayta llamk’achisqin, Kamachiyllaq qallarinmanta',
      commitsBehind: (count, branch) => `${count} waqaychasqa tikray${count === 1 ? '' : 's'} qhipapi ${branch}`,
      desktopVersion: version => `OpenAmer Hamp'ara rikchaynin ${version}`,
      backendVersion: version => `Qhipa llank'aq rikchaynin ${version}`,
      clientLabel: version => `Mañakuq rikchaynin ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Karumanta: ${host}`,
      connectionCloud: host => `Phuyu: ${host}`,
      connectionCloudTooltip: host => `${host} nisqapi OpenAmer Phuyuman tinkisqa · kamachinaykipaq ñit'iy`,
      connectionSshTooltip: host => `SSH nisqawan ${host} nisqaman tinkisqa · kamachinaykipaq ñit'iy`,
      connectionRemoteTooltip: host => `Karu qhipa llank'aq ${host} nisqaman tinkisqa · kamachinaykipaq ñit'iy`,
      backendLabel: version => `qhipa llank'aq rikchaynin ${version}`,
      commit: sha => `waqaychasqa tikray ${sha}`,
      branch: branch => `pallqa ${branch}`,
      subagents: count => `${count} yanapaq${count === 1 ? '' : 's'}`,
      failed: count => `${count} pantasqa`,
      running: count => `${count} purichkan`,
      cron: "Pachachasqa llamk'ay",
      contextUsage: "Contexto llamk'achiy",
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Ventana kontrolkuna',
    paneControls: 'Panel kontrolkuna',
    appControls: 'App kontrolkuna',
    modelMenu: {
      search: 'Modelkunata maskay',
      noModels: 'Mana modelkuna tarisqa',
      editModels: 'Modelkunata allichay…',
      refreshModels: 'Modelkunata musuqyachiy',
      fast: 'Utqay'
    },
    modelOptions: {
      noOptions: 'Kay modelpaq mana akllanakuna',
      options: 'Akllanakuna',
      thinking: 'Yuyaychakuy',
      fast: 'Utqay',
      effort: 'Kallpachakuy',
      minimal: 'Ancha pisi',
      low: 'Pisi',
      medium: 'Chawpi',
      high: 'Hanaq',
      xhigh: 'Aswan hanaq',
      max: 'Aswan kaq',
      ultra: 'Ancha hanaq',
      updateFailed: 'Modelo akllana musuqyachiy pantarqan',
      fastFailed: 'Utqay modo musuqyachiy pantarqan'
    }
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs wachkakunku API key (401).',
      gatewayAuthFailed: 'Gateway akirinchu — API_SERVER_KEY kayaykunata.',
      methodNotAllowed: 'Desktop backend wañuku atuq request (405 Method Not Allowed). OpenAmer Desktop reinintiy.',
      microphonePermission: 'Micrófono kimiykunata wasimuychu.',
      openaiRejectedApiKey: 'OpenAI wachkakunku API key.',
      openaiTtsNeedsKey: 'OpenAI TTS VOICE_TOOLS_OPENAI_KEY utaq OPENAI_API_KEY qhawarqa.',
      elevenLabsNeedsKey: 'ElevenLabs STT qatna ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API key-ta man qicharinchu (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Speech-to-text configurekunata voice mode llamkanku.',
      couldNotStartSession: 'Mananaku voice session startinmanchu.',
      microphoneAccessDenied: 'Micrófono kimiykunata wasimuychu.',
      microphoneConstraintsUnsupported: 'Micrófono akiskaykunata kay dispositivo mankuykuqanqa.',
      microphoneFailed: 'Micrófono akirqanchu.',
      microphoneInUse: 'Micrófono otap app llamkachkan.',
      microphonePermissionDenied: 'Micrófono kimiykunata wasimuychu.',
      microphoneStartFailed: 'Mananaku microphone recording startinmanchu.',
      microphoneUnsupported: 'Kay runtime microphone recording yupunkuwaychu.',
      noMicrophone: "Micrófono kayman mit'alla.",
      noSpeechDetected: "Mikukuyqa mit'alla.",
      playbackFailed: 'Voice playback akirqanchu.',
      recordingFailed: 'Voice recording akirqanchu.',
      transcriptionFailed: 'Voice transcription akirqanchu.',
      transcriptionUnavailable: 'Rimayni manutaymi.',
      tryRecordingAgain: 'Ruraykama chikuymiyay.',
      unavailable: 'Rimayni taytaymi.'
    },
    native: {
      approvalTitle: 'Yayuyiq yecan.',
      approveAction: 'Yayuyiq.',
      rejectAction: 'Rechuy.',
      inputTitle: 'Yuyay yecan.',
      inputBody: 'OpenAmer kuti munayniyki.',
      turnDoneTitle: 'OpenAmer finyashay.',
      turnDoneBody: 'Rimayni akushay.',
      turnErrorTitle: 'Turna fallashay.',
      backgroundDoneTitle: 'Task finyashay.',
      backgroundFailedTitle: 'Task fallashay.',
      creditsTitle: 'Kredito'
    },
    region: 'Avisokun',
    hide: 'Kawsay',
    show: 'Muqay',
    clearAll: 'Yuyayni kunan',
    dismiss: 'Avisokun ruray',
    details: 'Yuyayni',
    copyDetail: 'Yuyayni copiay',
    copyDetailFailed: 'Mishan avisokun yuyayni copiway',
    backendOutOfDateTitle: 'Backend manthay',
    backendOutOfDateMessage:
      'OpenAmer backend taykun amuykun llawan desktop build kaykun chawpiwaykun llukiywan. Kaykun kayman hukuywan.',
    installMethodUnsupportedTitle: 'Install metod willka',
    updateOpenAmer: 'Kaykun OpenAmer',
    updateReadyTitle: 'Kaykun llawan',
    seeWhatsNew: 'Muqay kay nuna',
    more: count => `${count} aswan ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} musuq tikray${count === 1 ? '' : 's'} kachkan.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredito akunashan.',
    fallbackMessage: 'Cuenta tuya kredito akunashan. Kredito yecan punchay.',
    openBilling: 'Billing kachay',
    addCredits: 'Kredito mushay.',
    dismiss: 'Waway',
    titleProvider: provider => `Credits tukukun — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebar wastay',
    showSidebar: 'Muymir sidat',
    search: 'Yuraj',
    searchTitle: 'Yurajqa sesikuna, muyurisqa, aktsiyonka',
    swapSidebarSides: 'Kayman sidat siday',
    swapSidebarSidesTitle: 'Kayman sesikuna y archivo siday',
    hideRightSidebar: 'Yayinakusqa sidat',
    showRightSidebar: 'Muymir sidat dura',
    muteHaptics: 'Silinti haptikuna',
    unmuteHaptics: 'Awachinti haptikuna',
    openSettings: 'Qaykama ajustos',
    openStarmap: 'Qaykama imashqa grafikuna',
    openKeybinds: 'Teclatunaka ayku',
    layoutEditor: 'Layautu edita',
    layoutEditorTitle: 'Layautu edita — ⌘-click kayman kay layautu',
    minimize: 'Uchuyachiy',
    maximize: 'Hatunyachiy',
    closeWindow: "Wichq'ay"
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Pukllay muyuq kaykunata',
      gatewaySignInRequired: 'Kaykunata willakuykuna',
      ipcBridgeUnavailable: "Escritorio IPC t'ikuy manukun.",
      backgroundExited: "OpenAmer qhipa llamk'ay lluqsirqan.",
      backgroundExitedDuringStartup: "OpenAmer qhipa llamk'ay qallariypi lluqsirqan.",
      backendStopped: 'Qhipa ruway sayarirqan.',
      desktopBootFailed: 'Desktop qallariy pantarqan'
    },
    failure: {
      title: '`OpenAmer` iskarkay',
      description: 'Kaykunata pampakun. Kaymantayni kawsaykunaqa fallawan. Ukunmanta kawsaykunata kachkar.',
      remoteTitle: 'Kay lejón willakuykuna',
      remoteDescription:
        'Kay lejón kaykunata willakuyqa saywiscpay. Ehipay willakuykunata willakuykunata. Ukunmanta kawsaykunata kachkar.',
      retry: 'Yuyay',
      repairInstall: 'Kawsaykunata',
      useLocalGateway: 'Kachikunata willakuy',
      gatewaySettings: 'Kaykunata ajukuna',
      back: 'Pata',
      openLogs: 'Logs kirkir',
      repairHint: 'Kawsaykunata installer qhawaykukuy ulemu.',
      signOutAndSignIn: 'Willakuy & willakuy',
      remoteFailureHint: 'Kaykunata `URL` willakuyyati ajukunapi, hawa kachikunata willay.',
      hideRecentLogs: "Ukhu logs k'uyiy",
      showRecentLogs: 'Ukhu logs muksiy',
      signedInTitle: 'Willakuykita',
      signedInMessage: 'Kay lejón kaykunata willaykukuta…',
      signInIncompleteTitle: 'Qallaykama manthay',
      signInIncompleteMessage: 'Willaykama akikpamay willakuy.',
      signInFailed: 'Qallaykama fallay',
      signInToRemoteGateway: 'Qallaykama remoto willayman',
      identityProvider: 'Yurqayni provay',
      remoteSignInHint: signInLabel =>
        `Guardaykun remote browser session-manta, chaymanta ${signInLabel}-ta kicharin. Local gateway-ta qaway bundled backend-man tinqaykunapaq.`,
      signInWithProvider: provider => `Sign in ${provider}-wan`
    },
    ready: 'OpenAmer Desktop wakichisqaña',
    desktopBootFailedWithMessage: message => `Desktop boot manchaykun: ${message}`,
    steps: {
      connectingGateway: "Kawsay desktop punkuwan t'inkichkan",
      loadingSettings: 'OpenAmer wakichiykunata chayachkan',
      loadingSessions: 'Qaylla tinkuykunata chayachkan',
      startingDesktopConnection: "Desktop t'inkiyta qallarichkan",
      startingOpenAmerDesktop: 'OpenAmer Desktop qallarichkan…'
    }
  },
  onboarding: {
    apiKeyOptions: {
      xai: {
        description: 'Acceso directo a modelos xAI Grok.',
        short: 'Grok modelokuna'
      },
      local: {
        short: 'Installda en servidor propio',
        description:
          'Apunta OpenAmer a un endpoint local o propio compatible con OpenAI (vLLM, llama.cpp, Ollama, etc).'
      },
      fireworks: {
        short: 'chiqan model API',
        description: 'Fireworks AI-pa qhawasqan modelokunaman chiqan yaykuy.'
      },
      openrouter: {
        short: 'huk llave, achka modelokuna',
        description: 'Huk llavewan pachak modelokunata qhawachin. Musuq instalacionkunapaq allin ñawpaq akllay.'
      },
      openai: {
        short: 'GPT hina modelokuna',
        description: 'OpenAI modelokunaman chiqan yaykuy.'
      },
      gemini: {
        short: 'Gemini modelokuna',
        description: 'Google Gemini modelokunaman chiqan yaykuy.'
      }
    },
    backToSignIn: 'Volver a iniciar sesión',
    getKey: 'Obtener una llave',
    replaceCurrent: 'Reemplazar valor actual',
    pasteApiKey: 'Pegar la llave API',
    localApiKeyPlaceholder: 'Llave API (opcional — solo si tu endpoint requiere una)',
    couldNotSave: 'No se pudo guardar la credencial.',
    connecting: 'Conectando',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Abre tu navegador para iniciar sesión y luego continúa aquí',
      device_code: 'Abre una página de verificación en tu navegador — OpenAmer se conecta automáticamente',
      external: 'Inicia sesión una vez en tu terminal y vuelve aquí para chatear'
    },
    signInFailed: 'No se pudo iniciar sesión. Inténtalo de nuevo.',
    pickDifferentProvider: 'Elegir otro proveedor',
    authorizeThere: 'Autoriza a OpenAmer allí.',
    copyAuthCode: 'Copia el código de autorización y pégalo aquí.',
    pasteAuthCode: 'Pegar código de autorización',
    reopenAuthPage: 'Reabrir página de autorización',
    reopenSignInPage: 'Reabrir página de inicio de sesión',
    waitingAuthorize: 'Esperando tu autorización...',
    signedIn: 'He iniciado sesión',
    reopenVerification: 'Reabrir página de verificación',
    copy: 'Copiar',
    defaultModel: 'Modelo predeterminado',
    freeTier: 'Plan gratuito',
    free: 'Gratis',
    change: 'Cambiar',
    startChatting: 'Comenzar',
    headerTitle: 'OpenAmer Agentwan allichakusunchik',
    headerDesc: "Model qunuqta tinkiy rimanaykipaq. Aswan akllanakuna huk ñit'iyllapi.",
    preparingInstall: 'OpenAmer instalayta tukun. Ñawpaq kutiqa huk minutumanta pisi pachallapim.',
    starting: 'OpenAmer qallarichkan…',
    lookingUpProviders: 'Qunuqkunata maskachkan...',
    collapse: "P'akiy",
    otherProviders: 'Huk qunuqkuna',
    haveApiKey: "API llaw'iyta charini",
    chooseLater: 'Qhipamanta huk qunuqta akllisaq',
    recommended: 'Yuyaychasqa',
    connected: 'Tinkisqa',
    featuredPitch: 'Huk suscripción, 300+ ñawpaq modelokuna — OpenAmer purichinapaq yuyaychasqa ñan',
    fireworksPitch: 'Chiqan model API — Fireworks-pa ñawpaq modelokuna',
    openRouterPitch: 'Huk llave, pachak modelokuna — allin ñawpaq akllay',
    startingSignIn: provider => `${provider} nisqaman yaykuyta qallarispa...`,
    verifyingCode: provider => `${provider} nisqawan k'itiykita chiqaqchaspa...`,
    connectedProvider: provider => `${provider} t'inkisqa`,
    connectedPicking: provider => `${provider} tinkisqaña. Ñawpaqmanta akllasqa modelota akllachkan...`,
    signInWith: provider => `${provider}wan yaykuy`,
    openedBrowser: provider => `${provider}ta internet maskaqniykipi kicharqayku.`,
    autoBrowser: provider =>
      `${provider}ta internet maskaqniykipi kicharqayku. Chaypi OpenAmerta saqiy, hinaptin kikillanmanta tinkikunki — mana imatapas mirachinaykichu nitaq laq'anaykichu.`,
    externalPending: provider =>
      `${provider} kikin CLI nisqanwan yaykun. Kay kamachiyta huk terminalpi purichiy, chaymanta kutimuspa "Yaykurqaniña" nisqata akllay:`,
    deviceCodeOpened: provider => `${provider}ta internet maskaqniykipi kicharqayku. Kay codigota chaypi qillqay:`,
    pro: 'Yachaysapa',
    price: (input, output) => `Sapa Mtokpaq ${input} yaykuq / ${output} lluqsiq`,
    docs: provider => `${provider}pa qillqankuna`
  },
  modelPicker: {
    title: 'Cambiar modelo',
    current: 'actual:',
    unknown: '(desconocido)',
    search: 'Filtrar proveedores y modelos...',
    noModels: 'No se encontraron modelos.',
    addProvider: 'Añadir proveedor',
    loadFailed: 'No se pudieron cargar los modelos',
    noAuthenticatedProviders: 'No hay proveedores autenticados.',
    pro: 'Yachaysapa',
    proNeedsSubscription: 'Pro modelokunaqa qullqiyuq OpenAmer suscripción nisqata munan.',
    free: 'Qullqinnaq',
    freeTier: 'Qullqinnaq nivel',
    priceTitle: 'Yaykuy / Lluqsiy chanin millón tokenpaq',
    wasPrice: 'karqan'
  },
  rightSidebar: {
    aria: 'Lluq’i uran',
    panelsAria: 'Lluq’i uran panelninkuna',
    files: 'Kallqa sistema',
    noFolderSelected: 'Mana karpuy akllasaq',
    changeCwdTitle: 'Llamk’ay k’itinta tikray',
    remotePickerTitle: 'Karu karpuyta akllay',
    remotePickerDescription: 'Tinkisqa backendpi karpuykunata maskay.',
    remotePickerSelect: 'Karpuyta akllay',
    openFolder: 'Karpuyta qhaway',
    refreshTree: 'Yachay sach’a qhichay',
    collapseAll: 'Karpuyllapuni llapani wichq’ay',
    previewUnavailable: 'Qallarin mana kanchu',
    noProjectTitle: 'Mana llamk’ay',
    noProjectBody: 'Llamk’ayta qhaway, kallqankunata maskaypas, t’inkaykunata qhawaypas.',
    noProjectOpen: 'Mana llamk’ay open',
    noDiffs: 'Mana yachay t’inkay',
    unreadableTitle: 'Mana yachak',
    emptyTitle: 'Mamaq',
    emptyBody: 'Kay karpuy mamaqmi.',
    terminal: 'Kamachiy qillqana',
    folderTip: cwd => `${cwd} — waqaychana tikranaykipaq ñit'iy`,
    couldNotPreview: path => `Manam ${path} ñawpaqta qhawayta atikurqanchu`,
    unreadableBody: error => `Manam kay waqaychana willaqata ñawiriyta atikurqanchu (${error}).`,
    treeErrorTitle: "Sach'a pantay",
    treeErrorBody: "Archivo sach'a kay carpeta rikuchispa pantarqan.",
    tryAgain: 'Hukmanta kallpachay',
    loadingTree: "Archivo sach'a kargachkan",
    loadingFiles: 'Archivokunata kargachkan',
    terminalHide: 'Terminalta pakay',
    terminalsAria: 'Terminalkuna',
    terminalNew: 'Musuq terminal',
    terminalCloseOthers: "Hukkunata wichq'ay",
    terminalCloseAll: "Llapan wichq'ay",
    addToChat: 'Rimanakuyta yapay'
  },
  desktop: {
    dropFiles: 'Archiyayta kichay',
    handoff: {
      pickPlatform: 'Llaqtanta akllay',
      timedOut: 'Gateway-man suyuchiykunamanta tiyay pasisqa. `openamer gateway` ruchisqachu?',
      success: platform => `${platform}man qusqa. May pachapas kaypi qatipay.`,
      systemNote: platform => `↻ ${platform}man qusqa — may pachapas kaypi qatipay.`,
      failed: error => `Quy mana atikurqanchu: ${error}`
    },
    audioReadFailed: 'Waqaychasqa uyarinata mana ñawinchayta atirqanchu',
    sessionUnavailable: 'Sesión mana kachkanchu',
    createSessionFailed: 'Mana musuq sesiónta ruwayta atirqanchu',
    promptFailed: 'Mañakuy mana allinchu',
    providerCredentialRequired: 'Ñawpaq willakuyta apachinaykipaq, quq yaykuy willakuyta yapay.',
    emptySlashCommand: 'chusaq slash kamachiy',
    desktopCommands: "Hamp'ara kamachiykuna",
    yoloArmed: 'YOLO kay rimanaypaq armasqa',
    yoloOff: "YOLO mana llamk'achkanchu",
    yoloToggleFailed: 'YOLO mana kutichiyta atirqanchu',
    unknownProfile: 'Mana riqsisqa perfil',
    setProfileFailed: 'Perfilta churayta mana atirqanchu',
    sttDisabled: "Rimay-qillqaman ruwayqa churaykunapi mana llamk'achkanchu.",
    stopFailed: 'Sayachiy mana allinchu',
    regenerateFailed: 'Musuqmanta ruway mana allinchu',
    editFailed: 'Allichay mana allinchu',
    resumeFailed: 'Purichiy mana allinchu',
    resumeStrandedTitle: 'Kay sesiónta mana apamuyta atirqanchu',
    resumeStrandedBody:
      "Kay sesiónman t'inkiy mana allinchu, automatiko kutipaykunaqa saqirqanku. Punku purichkanchus chayta qhaway, hinaspa musuqmanta ruway.",
    resumeRetry: 'Musuqmanta ruway',
    nothingToBranch: "Mana ima k'allmachanapaq",
    branchNeedsChat: "K'allmachanaykipaq, rimanayta qallariy utaq purichiy.",
    skillCommandsAvailable: count => `${count} yachay kamachiykuna kachkan.`,
    warningLine: message => `paqta: ${message}`,
    yoloSystem: active => `Kay llamk'ay mit'apaq YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Rikch'ay: ${current}. Huk rikch'aywan rimanakuyta qallarinaykipaq /profile <suti> kamachiyta utaq "Musuq llamk'ay mit'a" akllanata llamk'achiy.`,
    noProfileNamed: (target, available) => `"${target}" sutiyuq rikch'ay mana kanchu. Kaqkuna: ${available}`,
    newChatsProfile: name => `Musuq rimanakuykuna ${name} rikch'ayta llamk'achinqaku.`,
    sessionBusy: 'Sesión ocupasqa',
    branchStopCurrent: "Kunan turnota sayachiy, kay chatta k'allmachinaykipaq.",
    branchNoText: "Kay willakuyqa manam k'allmachinapaq qillqayuqchu.",
    branchTitle: n => `Ñawpaq qillqa: Kallma #${n}`,
    branchFailed: "K'allmachiy mana atisqachu",
    deleteFailed: 'Chinkachiy mana atisqachu',
    archived: 'Waqaychasqa',
    archiveFailed: 'Waqaychay mana atisqachu',
    cwdChangeFailed: "Llamk'ana direktoriota tikray mana atisqachu",
    cwdStagedTitle: "Llamk'ana direktorio wakichisqa",
    cwdStagedMessage: 'Kay sesión activapi cwd tikraykunata churaypaq, escritorio backendta qallariy.',
    modelSwitchFailed: 'Modelota tikray mana atisqachu',
    sessionExported: 'Sesión lluqsichisqa',
    sessionExportFailed: 'Sesiónta mana lluqsichiyta atinchu',
    imageSaved: "Rikch'a waqaychasqa",
    downloadStarted: 'Uraykuchiy qallarisqa',
    restartToUseSaveImage: "OpenAmer Desktop-ta watiqmanta qallariy, Siq'ita Waqaychay llamk'achinaykipaq.",
    restartToSaveImages: "OpenAmer Desktop-ta watiqmanta qallariy siq'ikunata waqaychanaykipaq.",
    imageDownloadFailed: "Siq'i uraykuchiy mana atikunchu",
    openImage: "Siq'ita kichay",
    downloadImage: "Siq'ita uraykuchiy",
    savingImage: "Siq'i waqaychay",
    imagePreviewFailed: "Siq'i ñawpaq qhaway mana atikunchu",
    imageAttach: "Siq'i k'askachiy",
    imageWriteFailed: "Siq'ita diskoman qillqay mana atikunchu.",
    imageAttachFailed: "Siq'i k'askachiy mana atikunchu",
    attachImages: "Siq'ikunata k'askachiy",
    clipboard: "K'aspichana",
    noClipboardImage: "K'aspichanapi siq'i mana tarikunchu",
    clipboardPasteFailed: "K'aspichanamanta k'askachiy mana atikunchu"
  },
  errors: {
    genericFailure: 'Imapas rariq',
    boundaryTitle: "Interfaz-pi k'iti q'urqarqan",
    boundaryDesc: "Rikuchiy mana yuyayninchiq pachak-nata tarisqa. Chats-yki q'ullkiyki-chayki allinmi.",
    reloadWindow: 'Wintuta qichay',
    openLogs: 'Log-kunata kichay'
  },
  ui: {
    search: {
      clear: 'Maskana pichay'
    },
    pagination: {
      label: 'Paginación',
      previous: 'Ñawpaq',
      previousAria: 'Ñawpaq página-man riy',
      next: 'Qhipaq',
      nextAria: 'Qhipaq página-man riy'
    },
    sidebar: {
      title: 'Lad panel',
      description: 'Móvil lad panel-nta rikuchin.',
      toggle: 'Lad panel-ta rikuchiy-pakray'
    }
  },
  skills: {
    hub: {
      noResults: 'Hub-pi mana tupaq atipaykuna tarikunchu.',
      installed: 'Churasqa',
      install: 'Churay',
      installing: 'Churaykuchkan...',
      uninstall: 'Hurquy',
      uninstalling: 'Hurquchkan...',
      updateAll: 'Churasqakunata musuqyachiy',
      updating: 'Musuqyachichkan...',
      preview: 'Ñawpaq qhaway',
      scan: 'Qhaway',
      scanning: 'Qhawachkan...',
      close: 'Wichqay',
      files: 'Archivokuna',
      noReadme: 'Kay atipaypaq mana SKILL.md ñawpaq qhaway kanchu.',
      trust: {
        builtin: 'Ukhu',
        trusted: 'Iñisqa',
        community: 'Ayllu'
      },
      verdictSafe: 'Allin',
      verdictCaution: 'Yuyaychay',
      verdictDangerous: 'Manchay',
      policyAllow: 'Churayta saqisqa',
      policyAsk: 'Manaraq churayta qhaway',
      policyBlock: 'Churayta harkasqa kamachikuywan',
      noFindings: 'Mana seguridad tariykuna kanchu.',
      updateStarted: 'Churasqa atipaykunata musuqyachichkan...',
      actionFailed: 'Atipay ruway pantasqa',
      actionLog: 'Ruwaykuna qillqa',
      loadFailed: 'Atipay hub mana kargakunchu',
      previewFailed: 'Atipay ñawpaq qhaway pantasqa',
      scanFailed: 'Seguridad qhaway pantasqa',
      searchFailed: 'Hub maskay pantasqa',
      searchPlaceholder: 'Atiy tinkuyta maskay',
      search: 'Maskay',
      searching: 'Maskachkan...',
      connectingHubs: 'Atiy tinkuykunaman tinkichkan...',
      connectedHubs: 'Tinkisqa tinkuykuna:',
      featured: 'Qhawachisqa atiykuna',
      landingHint: 'Tinkuyta maskay: oficial index, GitHub, ayllu pukyukunamanta churakuy atiy atiykunata qhawanaypaq.',
      resultCount: (count, ms) => `${count} lluqsisqa${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Pacha tukukun: ${sources}`,
      findings: count => `${count} tarisqa${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} churachkan...`,
      uninstallStarted: name => `${name} hurquchkan...`
    },
    tabSkills: 'Yachaykuna',
    tabToolsets: 'Yanapakuna',
    tabMcp: 'MCP',
    tabHub: 'Hubta qhaway',
    all: 'Llapan',
    searchSkills: 'Yachaykunata maskay...',
    searchToolsets: 'Yanapakunata maskay...',
    refresh: 'Yachaykunata musuqyachiy',
    refreshing: 'Yachaykunata musuqyachichkan',
    loading: 'Atiykunata apaychkan...',
    noSkillsTitle: 'Mana yachaykuna tarisqachu',
    noSkillsDesc: "Aswan hatun maskayta utaq huk rikch'aqta ruway.",
    noToolsetsTitle: 'Mana yanapakuna huñukuna tarisqachu',
    noToolsetsDesc: 'Aswan hatun maskay tapuyta ruway.',
    noDescription: 'Mana willakuy.',
    configured: 'Allichasqa',
    needsKeys: 'Llaves munan',
    visionModelHint:
      "Visión yanapaq model allichayniykita llamk'achin — rikch'aq atiyniyuq model chaypi akllakun, manam kaypi sapa qunuqpaqchu.",
    visionModelLink: 'Visión modelo akllay Allichaykuna → Modelokuna',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} llamk'ana huñukuna kawsachisqa`,
    configureToolset: label => `${label} wakichiy`,
    toggleToolset: label => `${label} llamk'ana huñuta kawsachiy utaq wañuchiy`,
    skillsLoadFailed: 'Yachaykuna mana kargasqachu',
    toolsetsRefreshFailed: "Llamk'ana wakichikuna mana musuqyachisqachu",
    skillEnabled: 'Yachay kallisqa',
    skillDisabled: "Yachay hark'asqa",
    toolsetEnabled: "Llamk'ana wakichi kallisqa",
    toolsetDisabled: "Llamk'ana wakichi hark'asqa",
    appliesToNewSessions: name => `${name} musuq llamk'ay mit'akunaqpaqmi.`,
    failedToUpdate: name => `${name} musuqchay mana atikurqanchu`,
    sortMostUsed: "Aswan llamk'achisqa",
    sortAlpha: 'A-manta Z-kama',
    sortMostUsedDesc: "↓ Aswan llamk'achisqa",
    sortLeastUsedAsc: "↑ Aswan pisi llamk'achisqa",
    enableAll: 'Llapan kallichiy',
    disableAll: "Llapan hark'ay",
    disableUnused: "Mana llamk'achisqakunata hark'ay",
    bulkUpdated: count => `Musuq llamk'ay mit'akunaqpaq ${count} ${count === 1 ? 'item' : 'items'} musuqchasqa.`,
    bulkNoChange: 'Mana imapas tikranapaq.',
    usageCount: count => `${count} kutita llamk'achisqa`,
    provenance: {
      agent: 'Yachasqa',
      bundled: 'Kikin',
      hub: 'Tinkuy'
    },
    emptyNoneFound: noun => `Mana ${noun} tarisqachu`,
    emptyNothingMatches: query => `Manam imapas “${query}” nisqawan tupanchu.`,
    emptyNoneAvailable: noun => `Mana ${noun} kanraqchu.`,
    changesApplyNewSessions: 'Hukchasqakuna musuq sesionkunaman chayan.',
    skillUpdated: 'Atiy musuqchasqa',
    edit: 'Allichay',
    archive: 'Archivay',
    skillArchivedTitle: 'Atiy archivayasqa',
    skillArchivedMessage: 'openamer curator restore nisqawan kutichiyta atikun.',
    tabPlugins: 'Plugin-kunakuna',
    searchPlugins: 'Plugin-kunata maskay...',
    pluginsCount: n => `${n} pluginkuna`,
    pluginsEmptyTitle: 'Manan plugins mastarakunchu',
    pluginsEmptyDesc:
      'Git repository-manta huktata installay — agent plugin-kunaka mana enable chaykuchu imatapas ruwaychu',
    pluginsNoMatch: 'Manan huk pluginpas kay maskayman makiyaqchu',
    pluginsLoadFailed: "Plugin-kunata huch'uyayta atiypaqchu",
    pluginsInstall: "Sak'ay",
    pluginsInstallOk: name => `Plugin "${name}" installyasqa`,
    pluginsInstallFailed: 'Installay mana allin',
    pluginsInstallPlaceholder: 'owner/repo pisipas https://github.com/owner/repo',
    pluginsRescan: 'Utqay',
    pluginsRescanFailed: 'Utqay mana allin',
    pluginsStatusDisabled: 'chhapaq',
    pluginsStatusEnabled: 'chaylla',
    pluginsSearchFailed: 'GitHub maskay mana allin',
    pluginsDiscoverAction: query => `GitHub-pi maskay "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} nisqapi openamer-plugin nisqapi "${query}" nisqapi`,
    pluginsDiscoverEmpty: query =>
      `GitHub-pi imapas mana kanchu "${query}" — kay maskayqa openamer-plugin topic yoq repo-llatataq millaykun, hinaspa mana autenticadunka GitHub maskayqa limitadun. Owner/repo-ta exactamente installay.`,
    pluginsStatusInactive: 'mana ruwaq',
    pluginsToggleFailed: 'Plugin state-ta cambiyta atiypaqchu'
  },
  starmap: {
    title: "Yuyay siq'i",
    close: "Yuyay siq'ita wichqay",
    refresh: 'Musuqyachiy',
    memory: 'Yuyay',
    filterAll: 'Llapan',
    filterUsed: 'Utilizasqa',
    filterLearned: 'Yachasqa',
    viewGraph: "Siq'i",
    loadFailed: "Yuyay siq'ita mana kargayta atikunchu.",
    subtitle: (nodes, clusters) => `${nodes} yachaykuna ${clusters} rikch'aykunapi`,
    loading: 'Chaqnachkan…',
    emptyTitle: 'Manaraq imatapas yachasqachu',
    emptyDesc: "OpenAmer llamk'ayniykipaq atiykunata yuyaykunatapas ruwaptin, kaypi rikurimunku.",
    share: 'Mapata rakiy',
    shareHint:
      "Kay mapata rakiypaq codigota copiay, utaq hukta k'askachiy churanaypaq. Kayqa allichayllatam churan, manam yuyayniykita atiy qillqaykitapaschu.",
    shareTitle: 'Mapata apayamuy / apachiy',
    sharePlaceholder: "Mapa kodigota k'askachiy…",
    copy: 'Mapa kodigota iskaychay',
    copied: 'Iskaychayasqa!',
    importMap: 'Mapata apayamuy',
    importBtn: 'Kargay',
    importEmpty: "Kargaypaq mapa kodigota k'askachiy.",
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} kaqniyuq mapa chaqnasqa.`,
    importedBadge: 'Apayamusqa mapa',
    resetToMine: 'Mapayman kutiy'
  },
  commandCenter: {
    maintenance: {
      debugShareDesc:
        'Huk pakasqa willakuyta + registrokunata apachiy, rakinapaq tinkikunata chaskiy (6h qhipaman kikillanmanta chinkachin)',
      debugShareRunning: 'Debug willakuyta apachichkani...',
      debugShareLinks: 'Tinkikunata rakiy',
      debugShareFailed: 'Debug rakiy mana atikunchu',
      copyLink: 'Tinkita copiay',
      linkCopied: 'Tinki copiasqa',
      curator: 'Yachay kamachiq',
      curatorDesc: "Mana rikuriq qhawariy, mawk'a agentepa ruwasqan yachaykunata waqaychan",
      curatorPaused: 'Sayachisqa',
      curatorActive: 'Rurachkan',
      curatorDisabled: 'Mana ruwachiq',
      curatorNeverRan: "Mana hayk'aq ruwakurqanchu",
      pause: 'Sayachiy',
      resume: 'Kutichiy',
      runNow: 'Kunan ruway',
      memoryData: 'Yuyay datukuna',
      memoryDataDesc: 'Sapa sesionman churasqa kikin yuyay willakuykuna',
      builtinMemory: 'kikin',
      memoryFile: 'Agentepa yuyaynin (MEMORY.md)',
      userFile: 'Ruraqpa perfilnin (USER.md)',
      empty: "ch'usaq",
      resetMemory: 'Yuyayta qallarichiy',
      resetUser: 'Perfilta qallarichiy',
      resetAll: 'Iskaytinta qallarichiy',
      resetFailed: 'Yuyay qallarichiy mana atikunchu',
      running: 'Rurachkan...',
      viewLog: 'Ruway registron',
      runOps: 'Diagnostikukuna',
      doctor: 'Doctor nisqata purichiy',
      doctorDesc: 'Instalación, configuración, proveedorkunap qhali kayninta qhawariy',
      securityAudit: 'Waqaychay qhawariy',
      securityAuditDesc: 'Configuración yachaykunapas peligro ajustesninkuta qhawariy',
      backup: 'Backup ruway',
      backupDesc: 'Configuración, yuyaykuna, yachaykuna, sesionkunata zip ruway',
      debugShare: 'Debug rakiy',
      curatorLastRun: when => `Tukukuq ${when}`,
      memoryProvider: name => `Activo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `¿Suqayachikuq ${target}? Manan kutichiyata atiwayku.`,
      resetDone: files => `Suqayachisqa ${files}.`,
      actionStarted: name => `${name} qallarirqan — qillqasqapa tukukuyninta qhawachkan...`,
      actionFailed: name => `${name} manam qallariyta atirqanchu`
    },
    installTheme: {
      loading: 'Qhatuta maskashan...',
      error: 'Qhatuman mana chayayta atirqanchu.',
      empty: 'Mana tupaq temakuna.',
      install: 'Instalay',
      installing: 'Instalashan...',
      installed: 'Instalasqa',
      title: 'Temata churachiy…',
      pageTitle: 'Temata churachiy',
      placeholder: 'VS Code Marketplace-pi maskay...',
      installs: count => `${count} churaykuna`
    },
    settingsFields: 'Churanakuna pampakuna',
    mcpServers: 'MCP sirwikuna',
    archivedChats: 'Waqaychasqa rimanakuykuna',
    sections: {
      maintenance: 'Allichay',
      sessions: 'Sesionkuna',
      system: 'Sistema',
      usage: 'Apachikuy'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikukuna, waqaychasqakuna, kuratur, yuyay willakuna',
      sessions: 'Sesionkunata maskay hinaspa kamachiy',
      system: 'Estado, qillqakuna, sistema ruwaykuna',
      usage: 'Token, chanin, yachay ruway pachapi'
    },
    nav: {
      newChat: {
        title: 'Musuq sesion',
        detail: 'Musuq sesionta qallariy'
      },
      settings: {
        title: 'Churanakuna',
        detail: 'OpenAmer desktopta allichay'
      },
      skills: {
        title: 'Atiykuna',
        detail: "Yachaykuna, llamk'anakuna, MCP sirwikuna"
      },
      messaging: {
        title: 'Mensajekuna',
        detail: 'Telegram, Slack, Discord, hukkunatapas allichay'
      },
      artifacts: {
        title: 'Ruwasqakuna',
        detail: 'Ruwasqa lluqsikunata qhaway'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sesionkunapa panel',
        detail: 'Sesionkunata maskay, fijay, kamachiy'
      },
      system: {
        title: 'Sistemapa panel',
        detail: 'Gateway estado, qillqakuna, musuqmanta qallariy/musuqyachiy'
      },
      usage: {
        title: 'Apachikuypa panel',
        detail: 'Token, chanin, yachay ruway'
      }
    },
    providerNavigate: 'Navegay',
    providerSessions: 'Sesionkuna',
    refresh: 'Musuqyachiy',
    refreshing: 'Musuqyachishan...',
    noResults: 'Mana tupaq tarisqakuna tarikunchu.',
    pinSession: 'Sesionta fijay',
    unpinSession: 'Sesionta fijayta qichuy',
    close: 'Kamachiy chawpita wichqay',
    paletteTitle: 'Kamachiy paleta',
    back: 'Kutiy',
    searchPlaceholder: 'Sesionkunata, qhawarinakunata, ruwaykunatapas maskay',
    goTo: 'Riy',
    goToSession: 'Sesionman riy',
    branches: 'Rakikuna',
    commands: 'Kamachiykuna',
    startInBranch: branch => `Musuqari musuqaripi ${branch}`,
    commandCenter: 'Kamachiy Chawpi',
    appearance: "Rikch'ay",
    settings: 'Churanakuna',
    changeTheme: 'Temata tikray',
    changeColorMode: "Llimp'i rikch'ayta tikray…",
    pets: {
      title: 'Uywakuna',
      placeholder: 'Uywakunata maskay…',
      loading: "petdex galeríata ch'uqllachkan…",
      error: 'petdex galeríaman mana chayayta atirqanichu.',
      staleBackend: "Uywakunata llamk'achinaykipaq OpenAmerta musuqmanta qallariy — backendqa kay ruwaymanta ñawpaqmi.",
      empty: 'Mana tupaq uywakuna.',
      turnOff: 'Wichqay',
      turnOn: 'Kichay',
      installed: 'Churasqa',
      generatedTag: 'Paqarichisqa',
      adoptFailed: 'Manam chay uywata chaskiyta atinichu.',
      toggleFailed: 'Manam uywata hukmanyachiyta atinichu.',
      noneAvailable: 'Manam uywakuna kanchu — churanapaq uraqpi hukta akllay.'
    },
    generatePet: {
      title: 'Uywata paqarichiy',
      placeholder: 'Uywata willay paqarichinapaq…',
      promptHint: "Huk willayta qillqay, chaymanta Enter ñitiy tawa rikch'aykunata ruwanapaq.",
      readyHint: "Enter ñitiy willayniykimanta tawa rikch'aykunata ruwanapaq.",
      generate: 'Paqarichiy',
      generating: 'Paqarichichkan…',
      retry: 'Yapamanta ruway',
      hatch: "T'uqyachiy",
      spawning: 'Rikurichichkan…',
      hatching: "Uywaykita t'uqyachichkan…",
      hatchingSub: 'Kawsarichichkan…',
      hatched: "T'uqyarun!",
      hatchRow: (_state, done, total) => `Dibujasqa frame ${done} ${total}manta…`,
      hatchComposing: 'Huñuchichkan…',
      hatchSaving: 'Aslla puchun…',
      namePlaceholder: 'Uywachaykiman sutita churay',
      staleBackend: 'OpenAmer-ta musuqyachiy uywachakunata ruwananpaq.',
      backgroundHint: 'Kayta wichqayta atinki — OpenAmer tukusqanmanta willasunki.',
      slowProviderHint: 'Kayqa achka minutukunata apayta atin.',
      remix: "T'ikray",
      remixConfirmTitle: "Kay rikch'ayta t'ikray?",
      remixConfirmBody:
        'Kayqa musuq qillqakunata ruwan, kayta qallariy hina apaykuspa. Achka minutukunata apayta atin.',
      genericError: 'Ruwayqa manam atirqanchu — hukmanta ruway utaq huk yuyayta akllay.',
      referenceImageTooLarge: "Qhawachiy rikch'aqa ancha hatunmi. 16 MB-manta aswan pisi kaqta apaykui.",
      referenceImageInvalid: "Chay qhawachiy rikch'ata manam ñawiriyta atirqanichu. PNG, JPG, WebP utaq GIF apaykui.",
      adopt: 'Chaskiy',
      startOver: 'Hukmanta qallariy'
    },
    exportSession: 'Sesionta lluqsichiy',
    deleteSession: 'Sesionta chinkachiy',
    noSessions: 'Manaraq sesiónkuna kanchu.',
    gatewayRunning: 'Willakuy punku purichkan',
    gatewayStopped: 'Willakuy punku sayarqun',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Activos ${count}`,
    restartGateway: 'Gateway-ta musuqmanta qallariy',
    gatewayRestartFailed: 'Gateway-ta musuqmanta qallariy mana atikunchu.',
    updateOpenAmer: 'OpenAmer-ta musuqyachiy',
    actionRunning: 'purichkan',
    actionDone: 'tukusqa',
    actionFailed: 'pantarqan',
    actionStartedWaiting: 'Ruway qallarisqa, kayninta suyachkan...',
    loadingStatus: 'Kayninta chaskichkan...',
    recentLogs: 'Qhipa registrokuna',
    noLogs: 'Manaraq registrokuna chaskisqachu.',
    days: count => `${count} punchaw`,
    statSessions: 'Sesionkuna',
    statApiCalls: 'API waqyaykuna',
    statTokens: 'Tokenkuna yaykuy/luqsiy',
    statCost: 'Chanin yupasqa',
    actualCost: cost => `chaymanta ${cost}`,
    loadingUsage: 'Apaykachay chaskichkan...',
    noUsage: period => `Manan imapash usqaykamuypaq ${period} p’unchaykunapi.`,
    retry: 'Hukmanta ruway',
    dailyTokens: "P'unchaw tokenkuna",
    input: 'yaykuy',
    output: 'lluqsiy',
    noDailyActivity: "P'unchawpi mana ruwaykuna.",
    topModels: 'Aswan allin modelkuna',
    noModelUsage: "Manaraq model llamk'achiy kanchu.",
    topSkills: 'Aswan allin yachaykuna',
    noSkillActivity: 'Manaraq yachay ruray kanchu.',
    actions: count => `${count} ruwanakuna`,
    logFile: "Log willk'a",
    logLevel: 'Pata',
    logSearchPlaceholder: "Log siq'ikunata suysuy..."
  },
  artifacts: {
    colLocationLink: 'URL',
    colLocationFile: 'Ñan',
    colLocationDefault: 'Maypi',
    colSession: 'Sesión',
    kindImage: 'Rikcha',
    kindFile: 'Willakuy',
    kindLink: "T'inki",
    chat: 'Rimanakuy',
    copyUrl: 'URL iskaychay',
    copyPath: 'Ñanta iskaychay',
    search: 'Artefactokunata maskay...',
    refresh: 'Artefactokunata musuqyachiy',
    refreshing: 'Artefactokunata musuqyachichkan',
    indexing: 'Kunallan sesion artefactokunata indexachichkan',
    tabAll: 'Tukuy',
    tabImages: "Rikch'akuna",
    tabFiles: 'Archivokuna',
    tabLinks: "T'inkikuna",
    noArtifactsTitle: 'Mana artefactokuna tarikunchu',
    noArtifactsDesc: "Rurasqa rikch'akuna hinaspa archivo lluqsiykuna kaypi rikurinqa sesionkuna ruraptinku.",
    failedLoad: 'Ruwasqakuna mana kargakurqankuchu',
    openFailed: 'Kichakuy mana atirqan',
    itemsImage: "siq'ikuna",
    itemsLink: "t'inkikuna",
    itemsFile: 'Archiwukuna',
    itemsGeneric: 'Imaykuna',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ${total}manta`,
    goToPage: (itemLabel, page) => `Riy ${itemLabel} hoja ${page}man`,
    colTitleLink: "T'inki sutin",
    colTitleFile: 'Suti',
    colTitleDefault: 'Sutichay / suti'
  },
  sidebar: {
    nav: {
      'new-session': 'Musuq sesión',
      skills: 'Atiykuna',
      messaging: 'Willanakuy',
      artifacts: 'Ruwasqakuna'
    },
    searchAria: 'Sesionkunata maskay',
    searchPlaceholder: 'Sesionkunata maskay…',
    clearSearch: 'Maskayta pichay',
    results: 'Tarisqakuna',
    pinned: 'Chutkusqa',
    sessions: 'Sesionkuna',
    cronJobs: 'Cron ruwanakuna',
    groupAriaGrouped: 'Sesionkunata huk listallapi rikuchiy',
    groupAriaUngrouped: "Sesionkunata llamk'ana pampaman hina huñuy",
    showProjects: 'Proyectokunata rikuchiy',
    showSessions: 'Sesionkunata rikuchiy',
    groupTitleGrouped: 'Sesionkunata huñuymanta paskiy',
    groupTitleUngrouped: "Llamk'ana pampaman hina huñuy",
    allPinned: 'Kaypi tukuy ima chutkusqa. Huk rimayta chutkuymanta paskiy kunallanpi rikuchinaypaq.',
    shiftClickHint: 'Rimayta chutkunaypaq Shift-click ruway',
    noWorkspace: "Mana llamk'ana pampa",
    noProject: 'Mana proyecto',
    projectEmpty: 'Manaraq sesionkuna kanchu',
    noSessions: 'Manaraq sesionkuna kanchu',
    projects: {
      sectionLabel: 'Proyectokuna',
      newButton: 'Musuq proyecto',
      createTitle: 'Musuq proyecto',
      createDesc: "Llamk'ana pampata sutichay, huk utaq aswan carpetakunata yapay.",
      renameTitle: 'Proyectota sutita tikray',
      addFolderTitle: 'Carpeta yapay',
      namePlaceholder: 'Hina: Skunkworks',
      noBranches: "Mana k'apakuna tarikunchu",
      removeWorktree: "Llamk'ana sach'ata qichuy",
      removeWorktreeFailed: "Mana llamk'ana sach'ata qichuyta atikunchu (mana commit ruwasqa hukyaykuna?)",
      removeWorktreeConfirm:
        "Gitmanta qichuy (llamk'ana sach'a directoriota pichan; k'apaqa qhipakun), utaq ladu barramanta ñanta pakaspa llamk'ana sach'ata diskipi saqiy.",
      removeWorktreeDirty:
        "Kay llamk'ana sach'api mana commit ruwasqa hukyaykuna kan. Kallpawan qichuy (chay hukyaykunata qispichin), utaq ñanta pakaspa diskipi saqiy.",
      forceRemove: 'Kallpawan qichuy',
      back: 'Tukuy proyectokuna',
      foldersLabel: 'Carpetakuna',
      ideaLabel: 'Yuyay',
      ideaPlaceholder: 'Kay ruway imamanta? (IDEA.md-man waqaychasqa)',
      ideaGenerate: 'Yuyayta paqarichiy',
      ideaGenerating: 'Paqarichichkan…',
      ideaShuffle: 'Plantillakunata chaqruy',
      noFolders: 'Manaraq carpetakuna yapasqachu.',
      addFolder: 'Carpetata yapay',
      primaryBadge: 'Ñawpaq',
      removeFolder: 'Qichuy',
      create: 'Ruway',
      menu: 'Proyecto ruwaykuna',
      menuRename: 'Sutichay',
      menuAppearance: "Rikch'ay",
      noColor: 'Mana llimpi',
      menuAddFolder: 'Carpeta yapay',
      menuSetActive: 'Activo churay',
      menuDelete: 'Pichay',
      reveal: 'Carpetapi rikuchiy',
      copyPath: 'Ñan copiay',
      removeFromSidebar: 'Lado barramanta pakay',
      createFailed: 'Proyectota ruwayta mana atirqan',
      staleBackend:
        "OpenAmer backend-ta musuqyachiy proyectokunata ruwananpaq — backend-niyki kay desktop app-manta aswan mawk'a (Churanakuna → Musuqyachiykuna → Backend).",
      deleteConfirm:
        'Kayqa OpenAmer-manta waqaychasqa proyectota qichun. Archivokuna, git repos, worktrees mana kuyuchikunchu.',
      startWork: 'Musuq worktree',
      newWorktreeTitle: 'Musuq worktree',
      newWorktreeDesc: 'Kay worktree-paq branch sutita churay.',
      branchPlaceholder: 'hina: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branchkunata maskay…',
      baseBranchNone: 'Mana branchkuna tarisqachu',
      startWorkFailed: 'Worktreeta ruwayta mana atirqan',
      convertBranch: 'Huk ramata tikray…',
      convertBranchTitle: 'Huk ramata tikray',
      convertBranchDesc: "Checkout ruwasqa ramakunata kichariy, utaq qasi ramapaq llamkana sach'ata ruway.",
      convertBranchPlaceholder: 'Ramakunata maskay…',
      convertBranchInstead: 'Kaq ramata tikray',
      branchOpenExisting: 'kichay',
      branchSwitchHome: 'wasiman kutiy',
      branchCreateWorktree: "musuq llamkana sach'a",
      branchesLoading: 'Ramakunata chaskichkan…',
      enter: label => `Kichariy ${label}`,
      reorder: label => `Tinkuy ${label}`,
      toggle: label => `Tinkuy ${label} sesiones`
    },
    loading: 'Kargachkan…',
    loadMore: 'Aswan kargay',
    row: {
      pin: "T'inkiy",
      unpin: "T'inkiyta qichuy",
      copyId: 'ID-ta iskaychay',
      export: 'Lluqsichiy',
      branchFrom: "K'apa",
      rename: 'Sutichay',
      archive: 'Archivay',
      newWindow: 'Musuq ventana',
      hideTabBar: 'Tab barra pakay',
      openInNewTab: 'Musuq tabpi kichay',
      openInSplit: 'Rakisqapi kichay',
      copyIdFailed: 'Mana sesión ID-ta iskaychayta atikunchu',
      sessionActions: 'Sesión ruwaykuna',
      sessionRunning: 'Sesión purichkan',
      needsInput: 'Yuyayniykita munan',
      waitingForAnswer: 'Kutichiyta suyachkan',
      finishedUnread: 'Tukusqa — mana ñawisqa',
      backgroundRunning: 'Fondo ruwana purichkan',
      renamed: 'Sutichasqa',
      renameFailed: 'Sutichay mana atikunchu',
      renameTitle: 'Sesión sutichay',
      renameDesc: "Kay chatman yuyarinapaq sutita churay. Pichanapaq ch'usaqta saqiy.",
      untitledPlaceholder: 'Mana sutiyuq sesión',
      ageNow: 'kunan',
      actionsFor: title => `Ruwaykuna ${title}paq`,
      handoffOrigin: platform => `Kutichisqa ${platform}manta`,
      ownedByProfile: profile => `Kayni: ${profile}`,
      untitledChat: id => `Rimanakuy ${id}`,
      ageDay: "p'",
      ageHour: 'p',
      ageMin: 'ch'
    },
    dateDivider: {
      today: 'Kunan ñawpaq',
      yesterday: "Qayna p'unchaw",
      thisWeek: 'Kay semanapi ñawpaq',
      lastWeek: 'Qayna semana',
      thisMonth: 'Kay killap ñawpaqnin'
    },
    noMatch: query => `Manan imapash “${query}”wan tinkun.`,
    newSessionIn: label => `Musuq session ${label}pi`,
    showMoreIn: (count, label) => `Rikuy ${count} mantas ${label}pi`,
    loadCount: step => `Huk ${step} chayman`
  },
  assistant: {
    tool: {
      outputAlt: "Llamk'ana lluqsichisqan",
      rawResponse: 'Mana allichasqa kutichiy',
      copyActivity: 'Kopiyay ruway',
      recoveredOne: '1 urmaq ruwaymanta qispisqa',
      failedOne: '1 ruway urmasqa',
      statusRunning: 'Purichkan',
      statusError: 'Pantay',
      statusRecovered: 'Qispisqa',
      statusDone: 'Tukusqa',
      actions: {
        read: 'Ñawirisqa',
        reading: 'Ñawirichkan',
        opened: 'Kichasqa',
        opening: 'Kichachkan',
        failedToOpen: 'Kichay urmasqa',
        searched: 'Maskasqa',
        searching: 'Maskachkan',
        ran: 'Ruwasqa',
        running: 'Purichkan',
        ranCode: 'Kamachikuy ruwasqa',
        runningCode: 'Qillqa ruway'
      },
      prefixes: {
        browser: "Llika mask'ana",
        web: 'Llika'
      },
      titles: {
        browser_click: {
          done: "P'anqa elemento ñit'isqa",
          pending: "P'anqa elemento ñit'ichkan",
          pendingAction: "Ñit'ichkan"
        },
        browser_fill: {
          done: "Formulario k'iti hunt'asqa",
          pending: "Formulario k'itita hunt'achkan",
          pendingAction: "Hunt'achkan"
        },
        browser_navigate: {
          done: "P'anqa kichasqa",
          pending: "P'anqa kichachkan",
          pendingAction: 'Kichachkan'
        },
        browser_snapshot: {
          done: "P'anqa rikch'ay hap'isqa",
          pending: "P'anqa rikch'ayta hap'ichkan",
          pendingAction: "Hap'ichkan"
        },
        browser_take_screenshot: {
          done: "Pantalla rikch'ay hap'isqa",
          pending: "Pantalla rikch'ayta hap'ichkan",
          pendingAction: "Hap'ichkan"
        },
        browser_type: {
          done: "P'anqapi qillqasqa",
          pending: "P'anqapi qillqachkan",
          pendingAction: 'Qillqachkan'
        },
        web_extract: {
          pending: "Web p'anqata ñawinchachkay",
          pendingAction: 'Ñawinchachkay',
          done: "Web p'anqata ñawiriy"
        },
        web_search: {
          done: 'Webpi maskasqa',
          pending: 'Webpi maskachkay',
          pendingAction: 'Maskachkay'
        },
        write_file: {
          done: 'Archivota allichasqa',
          pending: 'Archivota allichachkay',
          pendingAction: 'Allichachkay'
        },
        clarify: {
          done: 'Tapuyta ruwarqan',
          pending: 'Tapuyta ruwachkan',
          pendingAction: 'Tapuchkan'
        },
        cronjob: {
          done: 'Cron ruway',
          pending: 'Cron ruwayta wakichichkan',
          pendingAction: 'Wakichichkan'
        },
        edit_file: {
          done: 'Archivota allicharqan',
          pending: 'Archivota allichachkan',
          pendingAction: 'Allichachkan'
        },
        execute_code: {
          done: 'Codigota ruwarqan',
          pending: 'Script ruway',
          pendingAction: 'Script ruway'
        },
        image_generate: {
          done: 'Imagenta ruwarqan',
          pending: 'Imagenta ruwachkan',
          pendingAction: 'Rurachkan'
        },
        list_files: {
          done: "Sut'ichisqa willañiqikuna",
          pending: "Willañiqikunata sut'ichichkan",
          pendingAction: "Sut'ichichkan"
        },
        patch: {
          done: 'Allichasqa willañiqi',
          pending: 'Willañiqita allichachkan',
          pendingAction: 'Allichachkan'
        },
        read_file: {
          done: 'Willañiqi ñawiriy',
          pending: 'Willañiqita ñawirichkan',
          pendingAction: 'Ñawirichkan'
        },
        search_files: {
          done: 'Maskasqa willañiqikuna',
          pending: 'Willañiqikunata maskachkan',
          pendingAction: 'Maskachkan'
        },
        session_search_recall: {
          done: 'Maskasqa sesión willakuy',
          pending: 'Sesión willakuyta maskachkan',
          pendingAction: 'Maskachkan'
        },
        terminal: {
          done: 'Kamachiy ruwasqa',
          pending: 'Kamachiy ruwachkan',
          pendingAction: 'Ruwachkan'
        },
        todo: {
          done: 'Musuqchasqa ruwanakuna',
          pending: 'Ruwaykunata musuqyachkay',
          pendingAction: 'Musuqyachkay'
        },
        vision_analyze: {
          done: "Rikch'a qhawarisqa",
          pending: "Rikch'ata qhawachkay",
          pendingAction: 'Qhawachkay'
        }
      },
      code: 'Código',
      copyCode: 'Códigota copiay',
      renderingImage: 'Imagenta renderizachkan',
      copyOutput: 'Lluqsiyta copiay',
      copyCommand: 'Kamachiyta copiay',
      copyContent: 'Contenidota copiay',
      copyUrl: 'URL-ta copiay',
      copyResults: 'Resultadokunata copiay',
      copyQuery: 'Tapukuyta copiay',
      copyFile: 'Archivota copiay',
      copyPath: 'Ñanta copiay',
      recoveredMany: count => `${count} pantasqa tatkikunamanta kutichisqa`,
      failedMany: count => `${count} tatkikuna pantarqan`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ruwachkan`,
        runningTool: action => `${action.toLowerCase()} ruwachkan`
      }
    },
    thread: {
      loadingSession: 'Sesión chaskichkan',
      showEarlier: 'Ñawpaq willakuykunata rikuchiy',
      loadingResponse: 'OpenAmer kutichiyta chaskichkan',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Yuyaychkan',
      today: time => `Kunan p'unchaw, ${time}`,
      yesterday: time => `Qayna p'unchaw, ${time}`,
      copy: 'Kikinchay',
      refresh: 'Musuqyachiy',
      moreActions: 'Aswan ruwaykuna',
      branchNewChat: "Musuq rimanakuypi k'allma",
      dismissError: 'Pantayta qichuy',
      readAloudFailed: 'Kunkawan ñawinchay mana atirqanchu',
      preparingAudio: 'Audio wakichichkan...',
      stopReading: 'Ñawinchayta sayachiy',
      readAloud: 'Kunkawan ñawinchay',
      editMessage: 'Willakuyta allichay',
      expandMessage: "Willakuyta mast'ariy",
      scrollToBottom: 'Uraykama iskrollay',
      stop: 'Sayay',
      restorePrevious: 'Ñawpaq waqaychasqaman kutichiy',
      restoreCheckpoint: 'Waqaychasqaman kutichiy',
      restoreFromHere: 'Waqaychasqaman kutichiy — kay mañakuymanta hukmanta purichiy',
      restoreTitle: 'Kay waqaychasqaman kutichiy?',
      restoreBody:
        'Tukuy ima kay mañakuy qhipapi kaq rimanakumanta orqosqa kanqa, kay mañakuy kaymanta hukmanta purinqa.',
      restoreConfirm: 'Kutichiy & hukmanta purichiy',
      restoreNext: 'Qatiq waqaychasqaman kutichiy',
      goForward: 'Ñawpaqman riy',
      sendEdited: 'Allichasqa willakuyta apachiy',
      attachingFile: "K'askachichkan…"
    },
    approval: {
      gatewayDisconnected: "OpenAmer punku manam t'inkisqachu",
      sendFailed: 'Aprobación kutichiyta manam apachiyta atinichu',
      run: 'Purichiy',
      command: 'Kamachiy',
      moreOptions: 'Aswan aprobación akllanakuna',
      allowSession: 'Kay sesionta saqilliy',
      alwaysAllowMenu: 'Wiñaypaq saqilliy…',
      jumpToApproval: 'Aprobación necesitakun',
      reject: 'Mana chaskiy',
      alwaysTitle: '¿Kay kamachiyta wiñaypaq saqillay?',
      alwaysDescription: pattern =>
        `Kayqa “${pattern}” rikch'ayta wiñaypaq saqisqa sutisuyuykiman yapan (~/.openamer/config.yaml). OpenAmer mana yapamanta kayhina kamachiykunamanta tapusunqachu — kay llamk'aypi nitaq hamuq llamk'aykunapipas.`,
      alwaysAllow: 'Wiñaypaq saqillay'
    },
    clarify: {
      notReady: "Sut'ichiy mañakuy manaraq listo",
      gatewayDisconnected: 'OpenAmer gateway mana tinkisqachu',
      sendFailed: "Mana sut'ichiy kutichiyta apachiy atinchu",
      loadingQuestion: 'Tapukuyta cargachkan…',
      other: 'Huk (kutichiyta qillqay)',
      placeholder: 'Kutichiyta qillqay…',
      skip: 'Pasarqoy',
      skipped: 'Pasarqosqa',
      continueLabel: 'Qatiy',
      lateAnswer: (question, choice) => `“${question}” nisqamanta — kutichiyniy: ${choice}`,
      lateAnswerTip: 'Kay kutichiyta qhipa willakuy hina qillqay',
      lateAnswerHint: 'Kay tapukuy manaña suyachkanchu. Huk akllanata akllay qhipa willakuy hina qillqanaypaq.'
    }
  },
  prompts: {
    gatewayDisconnected: "OpenAmer punku mana t'inkisqachu",
    sudoSendFailed: 'Sudo contraseñata mana apachiyta atirqanchu',
    secretSendFailed: 'Pakasqa willakuyta mana apachiyta atirqanchu',
    sudoTitle: 'Kamachiq contraseña',
    sudoDesc:
      'OpenAmer nisqaqa huk atiyniyoq kamachiyta ruwananpaq sudo contraseñaykita munan. Chayqa kikin agentniykimanllam apachikun.',
    sudoPlaceholder: 'sudo contraseña',
    secretTitle: 'Pakasqa willakuy munakun',
    secretDesc: 'OpenAmer nisqaqa huk yaykuy willakuyta munan qatinanpaq.',
    secretPlaceholder: 'pakasqa chanin'
  },
  common: {
    apply: 'Churakuy',
    back: 'Kutiy',
    save: 'Waqaychay',
    saving: 'Waqaychachkan…',
    cancel: 'Sayachiy',
    change: 'Tikray',
    choose: 'Akllay',
    clear: 'Pichay',
    close: "Wichq'ay",
    collapse: 'Qatay',
    confirm: 'Takyachiy',
    connect: 'Tinkichiy',
    connecting: 'Tinkichichkan…',
    continue: 'Qatiy',
    copied: 'Kikinchasqa',
    copy: 'Kikinchay',
    copyFailed: 'Kikinchay mana atisqachu',
    delete: 'Qulluy',
    docs: 'Qillqakuna',
    done: 'Tukusqa',
    error: 'Pantay',
    expand: "Mast'ariy",
    failed: 'Mana atisqa',
    formatJson: 'JSON-ta allichay',
    free: 'Qispi',
    loading: 'Chaqnay…',
    notSet: 'Mana churasqa',
    refresh: 'Musuqyachiy',
    remove: 'Qichuy',
    replace: 'Rantiy',
    retry: 'Yapamanta ruway',
    run: 'Purichiy',
    send: 'Kachay',
    set: 'Churay',
    skip: 'Saqiy',
    update: 'Kunanchay',
    tryHint: term => `"${term}"-ta qaway`,
    on: 'Kawsachisqa',
    off: 'Mana kawsachisqa'
  },
  fileMenu: {
    revealFinder: 'Finder-pi rikuchiy',
    revealExplorer: 'File Explorer-pi rikuchiy',
    revealFileManager: "Q'ipita kichariy",
    revealInSidebar: "Q'ipi sach'api rikuchiy",
    copyPath: 'Ñanta iskaychay',
    copyRelativePath: 'Qayllan ñanta iskaychay',
    rename: 'Sutichay…',
    delete: 'Pichay',
    renameTitle: 'Sutichay',
    renameLabel: 'Musuq suti',
    deleteTitle: name => `Sutiyachun ${name}?`,
    deleteBody: "Q'upanaman apasqa kanqa — chaymanta kutichiyta atinki.",
    pathCopied: 'Ñan iskaychasqa'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering active — remote display halliykun (${reason}). GPU acceleration manchakun flickering-ta qawaypaq.`
  },
  agents: {
    close: "Agentekunata wichq'ay",
    title: "Sach'ata paqarichiy",
    subtitle: 'Kunan turnopaq subagentekunap ruwayninkuna kawsaypi.',
    emptyTitle: 'Mana kawsay subagentekuna',
    emptyDesc: 'Huk turno ruwayta hukman quspa, wawa agentekuna ruwayninkuta kaypi rikuchinku.',
    running: 'Purichkan',
    failed: 'Pantasqa',
    done: 'Tukusqa',
    streaming: "Sut'uchkan",
    files: 'Archivokuna',
    moreFiles: count => `+${count} willañiqikuna`,
    delegation: index => `Llamk'ay quykuy ${index}`,
    workers: count => `${count} llamk'aqkuna`,
    workersActive: count => `${count} llamk'achkan`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} llamk'achkan`,
    failedCount: count => `${count} pantasqa`,
    toolsCount: count => `${count} llamk'anakuna`,
    filesCount: count => `${count} willañiqikuna`,
    updatedAgo: age => `actualizado ${age}`,
    ageNow: 'Kunan',
    ageSeconds: seconds => `${seconds} sikundu ñawpaq`,
    ageMinutes: minutes => `${minutes} minutu ñawpaq`,
    ageHours: hours => `${hours} ura ñawpaq`,
    ageDays: days => `${days} punchaw ñawpaq`,
    durationSeconds: seconds => `${seconds} sikundu`,
    durationMinutes: (minutes, seconds) => `${minutes} minutu ${seconds} sikundu`,
    tokens: value => `${value} sanampa t'aqa`
  },
  cron: {
    close: 'Cron wichqay',
    title: "Programasqa llamk'aykuna",
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: "Cron llamk'aykunata maskay...",
    loading: "Cron llamk'aykunata cargachkan...",
    states: {
      enabled: 'kallpachasqa',
      scheduled: 'programasqa',
      running: 'purichkan',
      paused: 'sayachisqa',
      disabled: 'mana kallpachasqa',
      error: 'pantasqa',
      completed: 'tukusqa'
    },
    deliveryLabels: {
      local: 'Kay escritorio',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Correo'
    },
    scheduleLabels: {
      daily: "Sapa p'unchaw",
      weekdays: "Llamk'ay p'unchawkuna",
      weekly: 'Sapa simana',
      monthly: 'Sapa killa',
      hourly: 'Sapa hora',
      'every-15-minutes': 'Sapa 15 minutu',
      custom: 'Kikinchasqa'
    },
    scheduleHints: {
      daily: "Sapa p'unchaw 9:00 tutamanta",
      weekdays: "Killachawmanta Ch'askachawkama 9:00 tutamanta",
      weekly: 'Sapa Killachaw 9:00 tutamanta',
      monthly: "Sapa killap ñawpaq p'unchawnin 9:00 tutamanta",
      hourly: 'Sapa horap qallariyninpi',
      'every-15-minutes': 'Sapa 15 minutu',
      custom: 'Cron sintaxis utaq kawsay simi'
    },
    days: {
      '0': 'Intichaw',
      '1': 'Killachaw',
      '2': 'Atipachaw',
      '3': 'Quyllurchaw',
      '4': 'Illapachaw',
      '5': "Ch'askachaw",
      '6': "K'uychichaw",
      '7': 'Intichaw'
    },
    dayFallback: value => `p’unchay ${value}`,
    everyDayAt: time => `Sapa p’unchay ${time}pi`,
    weekdaysAt: time => `Lunesmanta vierneska ${time}pi`,
    everyDayOfWeekAt: (day, time) => `Sapa ${day} ${time}pi`,
    monthlyOnDayAt: (dayOfMonth, time) => `Sapa killa p’unchay ${dayOfMonth} ${time}pi`,
    topOfHour: 'Sapa horap qallariyninpi',
    everyHourAt: minute => `Sapa ora :${minute}pi`,
    newCron: 'Musuq cron',
    emptyDescNew:
      'Huk mañakuyta cron expresiónpi purichinapaq wakichiy. OpenAmerqa chayta purichispa resultadokunata akllasqayki cheqaman apachinqa.',
    emptyDescSearch: 'Aswan hatun maskay tapukuyta ruway.',
    emptyTitleNew: 'Manaraq wakichisqa ruwaykuna kanchu.',
    emptyTitleSearch: 'Mana tarisqakuna.',
    last: 'Qhipaq:',
    next: 'Qatiq:',
    noRuns: 'Manaraq purichiykuna kanchu.',
    manage: 'Kamachiy',
    showRuns: 'Purichiykunata rikuchiy',
    hideRuns: 'Purichiykunata pakay',
    runHistory: 'Purichiy willkay',
    actionsFor: title => `Ruwaykuna ${title}paq`,
    actionsTitle: 'Cron ruwaykunap ruwayninkuna',
    resume: 'Cron-ta qallariy',
    pause: 'Cron-ta sayachiy',
    resumeTitle: 'Qallariy',
    pauseTitle: 'Sayachiy',
    triggerNow: 'Kunan qallichiy',
    edit: 'Cron-ta allichay',
    deleteTitle: 'Cron ruwayta chinkachiy?',
    deleteDescPrefix: 'Kayqa chinkachinqa',
    deleteDescSuffix: 'wiñaypaq. Kunanllamanta sayachinqa.',
    deleting: 'Qulluchichkan...',
    resumed: 'Cron kutichisqa',
    paused: 'Cron sayachisqa',
    triggered: 'Cron ruruchisqa',
    deleted: 'Cron qulluchisqa',
    created: 'Cron ruwasqa',
    updated: 'Cron musuqyachisqa',
    failedLoad: 'Cron ruwaykunata apamuyta manam atirqanchu',
    failedUpdate: 'Cron ruwayta musuqyachiyta manam atirqanchu',
    failedTrigger: 'Cron ruwayta ruruchiyta manam atirqanchu',
    failedDelete: 'Cron ruwayta qulluchiyta manam atirqanchu',
    failedSave: 'Cron ruwayta waqaychayta manam atirqanchu',
    editTitle: 'Cron ruwayta allichay',
    createTitle: 'Musuq cron ruway',
    editDesc: "Pachachakuyta, mañakuyta utaq apachina cheqanta musuqyachiy. Tikraykunaqa qatiq rurasqapim llamk'anqa.",
    createDesc:
      'Mañakuyta kikillanmanta rurunapaq pachachay. Cron sintaxista utaq "sapa 15 minutopi" hina rimayta llamk\'achiy.',
    nameLabel: 'Suti',
    namePlaceholder: 'Tutamanta willakuy',
    promptLabel: 'Mañakuy',
    promptPlaceholder: 'Mana ñawirqasqa Slack hilosniykunata pisichay, hinaspa ñawpaq 5-ta email-wan apachimuway...',
    frequencyLabel: 'Sapa kuti',
    deliverLabel: 'Mayman apachiy',
    deliverNeedsHomeChannel: 'Ñawpaqta huk wasi canalta churay',
    modelLabel: 'Modelo',
    modelDefault: 'Ñawpaq (pachantin modelo)',
    customScheduleLabel: 'Kikin horario',
    customPlaceholder: "0 9 * * * utaq llank'ay p'unchawkuna 9:00",
    customHint: "Cron rimay, utaq 'sapa hora' utaq 'llank'ay p'unchawkuna 9:00' hina rimaykuna.",
    optional: 'Munasqalla',
    promptRequired: 'Prompt kananmi.',
    promptScheduleRequired: 'Prompt hinaspa horario kananmi.',
    scheduleRequired: 'Horario kananmi.',
    scriptOnlyEditHint: 'Script-lla tarea (mana AI prompt). Tarea id:',
    saveChanges: 'Hukchasqakunata waqaychay',
    createAction: 'Cron kamariy',
    tabs: {
      jobs: 'Tareakuna',
      blueprints: 'Planokuna'
    },
    blueprints: {
      tab: 'Planokuna',
      startFrom: 'Kaymanta qallariy',
      custom: 'Kikin',
      subtitle: 'Rurasqa automatizacionkuna',
      dialogDesc: "Willaykunata hunt'achiy, hinaspa p'unchawchay.",
      scheduleIt: "P'unchawchay",
      scheduling: "P'unchawchachkan...",
      scheduled: "Ruray plan p'unchawchasqa",
      loading: 'Ruray plankunata cargachkan...',
      failedLoad: 'Ruray plankunata mana cargay atikunchu',
      emptyTitle: 'Mana ruray plan kanchu',
      emptyDesc: 'Kay backendpi mana automatizacion ruray plan kanchu.'
    },
    runOk: 'Allin',
    runFailed: 'Pantay'
  },
  composer: {
    message: 'Willakuy',
    wakingProfile: profile => `Rikchakuq ${profile}…`,
    placeholderStarting: 'OpenAmer qallarichkan...',
    placeholderReconnecting: 'OpenAmerman hukmanta tupachkan…',
    placeholderFollowUp: 'Qatiq willakuyta apachiy',
    newSessionPlaceholders: [
      '¿Imatataq ruwachkanchik?',
      'OpenAmerman huk llamkay quway',
      '¿Imataq yuyaynikiypi?',
      'Sutichay imatataq munanki',
      '¿Imatataq ruwasun?',
      'Imatapas tapuy',
      'Huk metaswan qallariy'
    ],
    followUpPlaceholders: [
      'Huk tapuyta ñawpaqman',
      'Huk imatapas alliwillay',
      'Allichay tapuyta',
      '¿Imataq qhipaman?',
      'Qatichiy',
      'Aswan ñawpaqman apay',
      'Allichay utaq qatichiy'
    ],
    startVoice: 'Kunka rimanakuyta qallariy',
    queueMessage: 'Willakuyta suyachiy',
    steer: 'Kunan puriyta pusay',
    stop: 'Sayay',
    send: 'Apachiy',
    speaking: 'Rimachkan',
    transcribing: 'Qillqachkan',
    thinking: 'Yuyachkan',
    muted: "Ch'inyachisqa",
    listening: 'Uyarichkan',
    muteMic: "Micrófonota ch'inyachiy",
    unmuteMic: 'Micrófonota kawsarichiy',
    stopListening: 'Uyariyta sayachiy hinaspa apachiy',
    stopShort: 'Sayachiy',
    endConversation: 'Rimay rimanakuyta tukuchiy',
    endShort: 'Tukuchiy',
    stopDictation: 'Qillqachiyta sayachiy',
    transcribingDictation: 'Dictadota qillqachkan',
    voiceDictation: 'Rimaywan qillqachiy',
    speakReplies: 'Kutichiykunata rimaywan ñawinchay',
    stopSpeakingReplies: 'Kutichiykunata rimaywan ñawinchayta sayachiy',
    lookupLoading: 'Maskachkan…',
    lookupNoMatches: 'Mana tarisqachu.',
    lookupTry: 'Ruway',
    lookupOr: 'utaq',
    commonCommands: 'Riqsina kamachikuykuna',
    hotkeys: "Utqay ñit'ikuna",
    helpFooter: "hunt'a panelta kichan · backspace qarkun",
    commandDescs: {
      '/help': "kamachikuykunap hunt'a sutisuyun + utqay ñit'ikuna",
      '/clear': 'musuq sesión qallariy',
      '/resume': 'ñawpaq sesiónta kutichiy',
      '/details': "willakuy sut'inchayta kamachiy",
      '/copy': 'akllasqata utaq qhipa yanapakuq willakuyta kikinchay',
      '/quit': 'openamermanta lluqsiy'
    },
    hotkeyDescs: {
      'composer.mention': 'archivokuna, carpetakuna, urls, git qhawachiy',
      'composer.slash': 'slash kamachikuy paleta',
      'composer.help': 'kay utqay yanapay (delete qarkunapaq)',
      'composer.sendNewline': "apachiy · Shift+Enter musuq seq'ipaq",
      'composer.sendQueued': 'qhipa suyachisqa turnota apachiy',
      'keybinds.openPanel': "llapa teclado utqay ñit'ikuna",
      'composer.cancel': "popoverta wichq'ay · ruwayta chinkachiy",
      'composer.history': 'popoverta / ñawpaq willakuyta muyuchiy'
    },
    attachUrlTitle: "URLta k'askachiy",
    attachUrlDesc: "OpenAmerqa p'anqata apamunqa, kay kutipaq contexto hina churanqapas.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Hunt'a URL-ta churay, ahinataq",
    attach: "K'askachiy",
    queued: count => `${count} Suyaypi`,
    queuedPaused: count => `${count} Suyaypi — samachisqa`,
    attachmentOnly: "K'askachisqallawan kuti",
    emptyTurn: "Ch'usaq kuti",
    attachments: count => `${count} yapasqa${count === 1 ? '' : 's'}`,
    editingInComposer: 'Qillqanapi allichachkan',
    editingQueuedInComposer: 'Qillqanapi suyachisqa kutita allichachkan',
    queueEdit: 'Allichay',
    queueSendNext: 'Qatiq',
    queueSend: 'Kachay',
    queueDelete: 'Qichuy',
    queueResume: 'Kutiy',
    queueResumeTip: 'Sayachiywan sayachisqa — suyachisqa kutikunata kachayta kutiy',
    queueStuckTitle: 'Suyachisqa willakuy mana kachasqachu',
    queueStuckBody:
      'Suyachisqa kuti kachayta sapa kuti pantarqan. Kunanpas suyachisqapi kachkan — hukmanta kachayta kallpachay.',
    previewUnavailable: 'Ñawpaq qhawariy mana kanchu',
    previewLabel: label => `${label} ñawpaqta qhaway`,
    couldNotPreview: label => `${label} ñawpaqta qhawayta mana atikurqanchu`,
    removeAttachment: label => `${label} hurquy`,
    dictating: 'Simiwan qillqachkan',
    preparingAudio: 'Audio wakichichkan',
    speakingResponse: 'Kutichiyta rimachkan',
    readingAloud: 'Kunkawan ñawirichkan',
    themeSuggestions: 'Escritorio tema yuyaychaykuna',
    noMatchingThemes: 'Mana tupaq temakuna.',
    themeTryPre: 'Malliy',
    themeTryPost: '.',
    attachLabel: "K'askachiy",
    files: 'Archivokuna…',
    folder: 'Carpeta…',
    images: "Siq'ikuna…",
    pasteImage: "Siq'ita k'askachiy",
    url: 'URL…',
    promptSnippets: 'Tapuy pisillakuna…',
    tipPre: 'Yuyaychay: qillqay',
    tipPost: 'willakuykunata chawpipi tupachinaypaq.',
    snippetsTitle: 'Tapuy pisillakuna',
    snippetsDesc: 'Qallariy tapuyta akllay, qillqana pachaman churaypaq.',
    dropFiles: "Archivokunata churay k'askachinaypaq",
    dropSession: 'Kay rimanakuyta tinkinaypaq churay',
    snippets: {
      codeReview: {
        label: 'Código qhawariy',
        description: 'Kunan hukchasqata qhawariy: kutipaykuna, qunqasqa saywakuna, mana kaq pruebakuna.',
        text: 'Kayta qhawariy: pantaykuna, kutipaykuna, mana kaq pruebakuna.'
      },
      implementationPlan: {
        label: 'Ruway plan',
        description: "Códigota llamk'ayta qallarishaspa, ñawpaqta ruway ñanta willay, diferencia hukllachu kananpaq.",
        text: 'Ama hina kaspa, codeta tikrachinaypaq ñawpaqta utqaylla ruway plan nisqata ruway.'
      },
      explainThis: {
        label: "Kayta sut'ichay",
        description: "Akllasqa code imayna llamk'asqanta willay, chaymanta sut'i willakuykunaman t'inkiy.",
        text: "Ama hina kaspa, kay imayna llamk'asqanta willay, chaymanta sut'i willakuykunaman rikuchiy."
      }
    },
    promptLab: {
      title: 'Laboratorio de prompts',
      description: "Maskana, tema-wasinpi llamk'a, utaq owninguna prompts nisqata waqaychay.",
      searchPlaceholder: 'Prompts maskana',
      saved: 'Waqaychasqa prompts',
      savedEmpty: 'Hastaraq waqaychasqa promptkuna mana kanchu',
      topicsTitle: 'Temakuna',
      showLess: 'Pisiyta rikuy',
      showMore: 'Aswanta rikuy',
      filterAll: 'Llapan',
      filterCore: 'OpenAmer',
      filterOwn: 'Nisqakuna',
      empty: 'Mana prompt tarisqachu',
      emptyHint: 'Huk tema akllay utaq maskanata pichay.',
      newPrompt: 'Huk prompt',
      newPromptTitle: 'Suti',
      newPromptBody: 'Prompt nisqan [placeholders] nisqawan',
      savePrompt: 'Prompt waqaychay',
      cancelPrompt: 'Saqiy',
      bookmark: 'Prompt-ta bookmark nisqawan markay',
      unsavePrompt: 'Bookmark nisqata hurquy',
      removePrompt: 'Prompt nisqata pichay',
      suggestedByCore: 'OpenAmer-manta suyapisqa',
      createdByYou: 'Qam qawasqan',
      insertHint: 'prompt-pi llaqtaqchasqa kanmi composer-man',
      topics: {
        analyze: 'Qhaway',
        ask: 'Tapuy',
        assist: 'Yanay',
        followUp: 'Qatipay',
        code: 'Kodi',
        create: 'Kamaq',
        edit: 'Rikchay',
        learn: 'Yachaq',
        optimize: 'Allinay',
        personalize: 'Kullay',
        prepare: 'Qaray',
        troubleshoot: 'Hallmay'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparar [purpose] paq AI-wan yanarayninchiy willayninchiy analysis-ta mana willayninchiy analysis-ta: strengths, blind spots, imayna method imayna case-paq kanchis.',
          title: 'Comparar AI-ta mana willayninchiy analysis-ta'
        },
        'compare-options': {
          body: 'Willay [Option A] [Option B] [project] paq allinmanta mamallaymanta, chaymanta maypas, kunan criteria-sama, chayta, imayna pi mayta rikuy.',
          title: 'Tupay A B allinakuyuta'
        },
        'compare-history': {
          body: 'Comparar [projects or approaches] [time range] pi maypi rikurqan, chaymanta lessons-ta kunanpipas vales.',
          title: 'Comparar past performance-ta'
        },
        'summarize-differences': {
          body: "Pisiyachay [tool 1] [tool 2] [use case] paq tawak'ayninchiy difference-ta tabla-pi: capability, cost, effort, risk.",
          title: 'Pisiyachay tool difference-ninta'
        },
        'root-cause': {
          body: "Analizay [symptom], hunt'a cause-ta chayllamanta aside-ta separay. Cada hypothesis-paq falsificayninchiy check-ta sutin.",
          title: 'Separay cause-ta symptom-manta'
        },
        'measure-claim': {
          body: 'Huy claim-niy [claim]. Exact measurement-ta definey prove/disprove-ninpaq, chayta run-y, number-ta report-y.',
          title: 'Claim-ta measurement-ta ruray'
        },
        'clarify-scope': {
          body: 'Chayta implementay [task] manaraq, pichqa tapuyta tapuy — may answers design-ta most change-nin.',
          title: 'Rukanaqay ruwaykurqan'
        },
        'challenge-assumptions': {
          body: 'Lista chayta sapinanchik qhaway kananta [area] kanpi. Chaymanta huk iskay chinkayqa chulluchisqa, chayqa yuyasqa.',
          title: 'Pakasqa yuyaykunata qhaway'
        },
        'whats-missing': {
          body: 'Chaypi imayna manaq kananta [goal] tupaq riniqpaq? Chulluchisqata, llasaqta, qillqayta, error handlingta sapinanchik manaq llapan.',
          title: 'Imayna manaq kan'
        },
        'decision-record': {
          body: 'Qillqa pisiy decision record [decision] kanpaq: yachaynin, chulluchisqa options, akllaynin, chaymanta lluqin, chaymanta imayna kutin.',
          title: 'Qillqa decision record'
        },
        'second-opinion': {
          body: 'Chinkayqapasqa reviewer hina [plan or code] qhaway. Chaypi maypi piñakman, chaymanta imayna allin waqaychan?',
          title: "Huk mawk'a qhaway"
        },
        'plan-my-day': {
          body: "Kay proyecto kanpi manaq llamk'ayta chaymanta allin nisqawan uraray, chaymanta kunan pisiq ruranaq kanpaq.",
          title: 'Qillqa pisiy pisiy'
        },
        'summarize-thread': {
          body: 'Kay rimanata pisiy: ruraykuq decisions, manaq tapuys, chaymanta imayna kan. 150 words yuyasqaraq.',
          title: 'Kay threadta pisiy'
        },
        'draft-reply': {
          body: 'Qillqa [message] nisqanpaq kunan rimaykipa: pisiy, chiqap, mana nisqachu. Chaymanta imayna kananta nisqanpaq.',
          title: 'Qillqa kunan'
        },
        checklist: {
          body: '[goal] checklistta ruray, sapa itempi chulluchisqa rurayniyuq, chaykama manaq imayna mana riniqchu.',
          title: 'Kayta checklistta ruray'
        },
        'meeting-notes': {
          body: 'Kay qillqaykunata action items ruray, sapaqmi owner yuyayninwan, chaymanta huk ñiqi rurayniyuqwan, chaymanta mana akllasqa imakunamanta listay.',
          title: 'Qillqaykunata actions ruray'
        },
        'resume-work': {
          body: 'Kay proyecto kanpi kunan estado qhaway, maypi samusqanchikta, imayna chulluchisqa, chaymanta huk ñiqi ruray.',
          title: 'Maypi samusqanchikta chaymanta qhaway'
        },
        'find-open-todos': {
          body: 'Kay proyecto kanpi TODO, FIXME, pisiq rurayta maskay, chaymanta mana rurayqa risk nisqawan uraray.',
          title: 'Manaq tutaqta maskay'
        },
        'recap-session': {
          body: '[topic] kanpi qhipa qhaway: diskpi imayna tikrakqan, imayna manaq riniq, imayna manaq chulluchisqa.',
          title: 'Qhipa qhaway'
        },
        'catch-up-changes': {
          body: 'Chay repo kanpi [date or commit] chaymanta imayna tikrakqanta qhaway, chaymanta behavior tikrayta refactors, formattingmanta sapinanchik.',
          title: 'Chinkaykunata kullariy'
        },
        'restore-context': {
          body: '[task] chaqrayni ruki willakunamanta qhawayta kutichiy: imayna ruray, imayna testiy, maypi pisillan.',
          title: 'Chakrayni yachayta kutichiy'
        },
        'code-review': {
          body: 'Kunan chinkayta qhaway: regresiyunakuna, chinkasqa edge casekuna, yisqan testikuna. Hallqayta uchuy hina qhaway, willaywan chinkaywan.',
          title: 'Kodni qhaway'
        },
        'implementation-plan': {
          body: 'Kodni sapichiyllaqta mana qhawasqaraq, pisiyllaq planita qillay: willakuna, chinkay order, chigakuy, imayna cada paso verifikan.',
          title: 'Pisiyllaq plan'
        },
        'explain-this': {
          body: "Imayna ruranpa willay, willaykunata rikunay: entry point, data flow, mana sut'i part.",
          title: 'Kodta willay'
        },
        'write-tests': {
          body: 'Kay chinkay yisqan testikunata qillay, mana allichiyllaqta rinan testwan. Run qichiy, outputta rikunay.',
          title: 'Yisqan testikunata qillay'
        },
        'find-bug': {
          body: 'Imayna [symptom] ruranpa maskay. Sapa kuti hypothesis qillay, tupuypaq chinkayta qillay, chaymanta ruraq kodta chinkay.',
          title: 'Waqayta maskay'
        },
        'tighten-diff': {
          body: 'Kay chinkayta problema solveqan pisiñin diffman chinkay. Mana chinkayta qillay imayna chaypaq.',
          title: 'Pisiñin diffta churay'
        },
        'scaffold-feature': {
          body: "[feature]ta wata wata sut'i qillay: data model, entry point, testikuna, willakuna. Qillaykuna willay.",
          title: "Sut'i qillay"
        },
        'write-readme': {
          body: 'Kay proyectopa READMEta qillay: imayna ruray, imayna runiy, imayna allichiyllaqta ruray, yachasqa limits.',
          title: 'READMEta qillay'
        },
        'api-endpoint': {
          body: '[resource]pa endpointta yachay: ruta, validasyon, waqay casokuna, sapa casopa testi. Kunan patronkunata qatipay.',
          title: 'Endpointta yachay'
        },
        'ui-component': {
          body: "[component]ta kunan primitivokunawan qhaway: cargando, vacio, error, hunt'a statokuna, tecladoyman accesspas.",
          title: 'UI componentta qhaway'
        },
        'sample-data': {
          body: '[entity]pa realistic sample datata qillay: 20 filawan edge casekunata rikuchin, UI mana pisillanpaq.',
          title: 'Sample datata qillay'
        },
        'rename-across': {
          body: "Suti qillqay [old name] nisqata [new name] nisqay, maypi llamk'achisqa, test, doc, config willakuyta qillqarispa. Qillqay chaymanta ñawpaqta rikuy.",
          title: 'Suti qillqay codigo maypipas'
        },
        'extract-function': {
          body: '[block] nisqata sutisqa funsion nisqayman hurquy, test nisqawan. Ruray imaynauncha chinkasqa, sutin llapanamanta imayna rayku nispa.',
          title: 'Funsion nisqayman hurquy'
        },
        'migrate-api': {
          body: '[call site] nisqata [new API] nisqayman migrar. Ruray tawaqkuna llapanata qillqay, sapaqta test nisqawan qhaway.',
          title: 'Migrar musuq API nisqayman'
        },
        'update-deps': {
          body: '[dependency] nisqata musuq compatiblishimi version nisqayman qillqay, chekakuyta ruray, imayna chinkasqata diff nisqawan willay.',
          title: 'Dependensiyakunata qillqay'
        },
        'format-pass': {
          body: 'Formatador nisqata [path] nisqapi ruray, separadocommit nisqa, chaymanta chay qhaway ruray imayna. Diff nisqa formatillayllamanta nispa churay.',
          title: 'Formatillayllapa pas'
        },
        'tour-codebase': {
          body: 'Codigo maypi reading tour nisqay: maypi aswan yachachisqan pachak files, ñawpaqta, sapaqrimanta rimay.',
          title: 'Codigo maypi tour'
        },
        'teach-concept': {
          body: '[concept] nisqay yachachiyta yachay, [related thing] nisqamanta qanchapipas yachashqanta qallarin, ruray example nisqawan, trapi nisqawan.',
          title: 'Yachachiyta yachay'
        },
        'trace-dataflow': {
          body: '[value] nisqata qatipaymanta chinkasqaraq chinkasqakama qatipay, sapaq hop nisqata file, funsion nisqawan suti qillqay.',
          title: 'Data qatiy willay'
        },
        'quiz-me': {
          body: '[topic] nisqapi quiz nisqay, wakin pachak ñawpaq, chaymanta sapaq yachayta yachachiy.',
          title: 'Quiz nisqay'
        },
        'reading-list': {
          body: '[topic] nisqapi yachay willay qillqay: ñawpaqta primariyu pukyukuna, sapaqrimanta imayna chinkasqan, imayna chinkasqan mana nispa.',
          title: 'Yachay willay qillqay'
        },
        'profile-hotpath': {
          body: '[path or function] nisqata perfil nisqay, ñawpaq kimsa chinkaynin numeru nisqawan suti qillqay. Measurement nisqa kutikipas rurariqmi chinkayta ama qillqaychu.',
          title: 'Hot path nisqata perfil nisqay'
        },
        'reduce-tokens': {
          body: '[prompt or request] nisqata token chinkaynin half nisqawan pisiyachiy, chinkayta tikrayan patakunata ama chinkaychu. Ñawpaqta, chaymanta rikuy.',
          title: 'Token chinkayni pisiyachiy'
        },
        'cache-plan': {
          body: "[call] nisqapi cache nisqata disañay: key, invalidación, chhakrachiy willay, chhakrachiy llamk'a mana kanmanpa churay test nisqa.",
          title: 'Cache-ta qillay'
        },
        'query-tuning': {
          body: '[query]-ta kuyuriyachiyta rikuy, plan-ta qayna yachayta rikuy. Chay plan mana churayqachu, chayta willay, ush.',
          title: 'Query-ta allichay'
        },
        'bundle-size': {
          body: 'Imayna [bundle] [size]-wan huraqchiriq chayta yachay, mana rikuchispa ushay. Huraqta churaychayta rikuy.',
          title: "Bundle-ta huch'uyachiy"
        },
        'set-tone': {
          body: 'Kunanmanta qayna [tone, e.g. blunt and short]-pi contestay. Code-ta, commit-ta-kama Inglish-pi kachay.',
          title: 'Tone-ta qillay'
        },
        'set-format': {
          body: 'Qayna contestay, chaymanta qayna kimsa yachayta qillay. Mana qillaypaq qallariy, mana tukuy qillay.',
          title: 'Contestaypa format-ta qillay'
        },
        'define-boundaries': {
          body: "Kay project's rules-ta yachay: mana kawsay [do this], mana kawsaychu [do that]. Mana yachaykama, kunan ruray.",
          title: 'Kayta ruway, mana ruwayta qillay'
        },
        'remember-context': {
          body: "Kayta mana tukuy context-niypaq qillay: [fact]. Kunanmanta qayna session-kama mana yachaykama llamk'ay.",
          title: 'Kay context-ta yachay'
        },
        'explain-my-style': {
          body: 'Qayna willaykuna-ta yachay, llapan rurayniyta pichq points-pi qillay, chaymanta imata tikrayman chayman hinaq kayta willay.',
          title: 'Rurayniyta yachay'
        },
        'release-checklist': {
          body: '[version]-pa release checklist-ta qillay: imayna tikrayqan, imayna purichin, imayna willayqan, chaymanta rollback trigger.',
          title: 'Purichiy checklist-a'
        },
        'migration-plan': {
          body: '[change]-pa migracion plan-ta qillay: ruraykuna-pa ñiqin, imayna iskay kuti mana khirin, chaymanta imayna cada etapa tikray.',
          title: 'Migracion plan-a'
        },
        'test-plan': {
          body: '[feature]-pa test plan-ta qillay: munay case-kuna, sapa case-pa un test, chaymanta may qayna test-ta qillayman.',
          title: 'Test plan-a'
        },
        'risk-register': {
          body: '[plan]-pa riesgos-ta qillay, sapa riesgo-pa: atiynin, chimpaynin, pisi ñawpa rikuchiqnin.',
          title: 'Riesgo registr-a'
        },
        'rollback-plan': {
          body: "[change]-pa rollback plan-ta qillay: exact qayna ruraykuna, imayna data mana hichuyman, chaymanta imayna rollback llamk'isqan rikuy.",
          title: 'Rollback plan-a'
        },
        'debug-repro': {
          body: 'Ruway [bug] nisqapa chiqsayta hinaspa rikuchiy. Ama allichaychu chay chiqsay reliable kaspa',
          title: 'Ruway huk chiqsayta'
        },
        'read-stacktrace': {
          body: 'Kallpay kay stack trace-ta, sutichay ñawpaq frame-ta ñuqaykuypaq kasqanta, hinaspa nimuy imayna kasqanta',
          title: 'Ñawiy stack trace-ta'
        },
        'flaky-test': {
          body: 'Rikuy imarayku [test] flaky kan: ¿tiempoychu, shared state-chu icha environment-chu? Willay imata rikurqanki, hinaspa allichay',
          title: 'Allichay flaky test-ta'
        },
        'env-diff': {
          body: "Rikuy imayna [thing] llank'an hinaspa imayna mana llank'anchu: version-kuna, path-kuna, env vars, permission-kuna",
          title: 'Rikuy environment-kuna'
        },
        'recover-state': {
          body: "Kay state p'aki sasa: [symptom]. Rikuy imata allichasqa kashan, guarday, hinaspa allichay hukchaymanta",
          title: "Allichay p'aki state-ta"
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    background: count => `${count} Qhipapi`,
    subagents: count => `${count} Yanapaq ruraq${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ruraykuna ${done}/${total}`,
    running: "Llamk'achkan",
    stop: 'Sayachiy',
    dismiss: 'Qichuy',
    exit: code => `lluqsiy ${code}`,
    coding: {
      title: "Llamk'ana sach'a",
      noBranch: "Mana k'allma",
      detached: "T'aqasqa",
      clean: "Ch'uya",
      changed: count => `${count} tikrasqa`,
      ahead: count => `${count} ñawpaqpi`,
      behind: count => `${count} qhipapi`,
      review: 'Qhawariy',
      close: "Wisq'ay",
      openChanges: 'Tikraykunata kichay',
      openFile: 'Willakuyta kichay',
      stage: 'Churay',
      unstage: 'Churayta qichuy',
      stageAll: 'Llapan churay',
      viewAsTree: "Sach'a hina qhawariy",
      viewAsList: 'Lista hina qhaway',
      revert: 'Kutichiy',
      revertAll: 'Tukuy kutichiy',
      revertConfirm: 'Kay willñaqip hukchasqankunata qichuspa, churasqa kayman kutichiy? Manaña kutichiyta atikunchu.',
      revertAllConfirm:
        'Tukuy hukchasqakunata qichuspa, willñaqikunata churasqa kayman kutichiy? Manaña kutichiyta atikunchu.',
      staged: 'Churasqa',
      noChanges: 'Mana hukchasqakuna',
      notRepo: 'Mana git qullqachu',
      noDiff: 'Mana diff rikuchinapaq',
      scopeUncommitted: 'Mana churasqa',
      scopeBranch: "K'allma",
      scopeLastTurn: 'Qhipa kutiy',
      commit: 'Churay',
      commitAndPush: 'Churay & Tanqay',
      commitPlaceholder: 'Willakuy (⌘↵ churaypaq)',
      generateCommitMessage: 'Churay willakuyta paqarichiy',
      stopGenerating: 'Paqarichiyta sayachiy',
      createPr: 'PR ruray',
      openPr: 'PR kichay',
      ghMissing: 'GitHub CLI (gh) churachiy, PR kichanapaq yaykuy',
      agentShip: 'OpenAmer-ta PR kichayta mañay',
      agentShipPrompt:
        "Kunan hukchasqakunata qhaway, sut'i conventional-commit willakuywan commit ruway, branch-ta push ruway, hinaspa PR kichay.",
      newBranch: 'Musuq branch',
      branchOffFrom: base => `${base}manta musuq kallma`,
      switchTo: branch => `${branch}man tikray`,
      switchFailed: branch => `Mana ${branch}man tikrayta atikurqanchu`,
      worktrees: "Llamk'ana sach'akuna"
    }
  },
  updates: {
    stages: {
      idle: 'Wakichikuchkan…',
      prepare: 'Wakichikuchkan…',
      fetch: 'Uraykachichkan…',
      pull: 'Yaqa chayamun…',
      pydeps: 'Tukuchichkan…',
      update: 'OpenAmer-ta musuqyachichkan…',
      rebuild: 'Desktop app-ta hukmanta ruwachichkan…',
      restart: 'OpenAmer-ta hukmanta qallarichichkan…',
      done: 'Musuqyachiy tukusqa',
      manual: 'Terminalniykimanta musuqyachiy',
      guiSkew: 'Desktop app-ta musuqyachiy',
      error: 'Musuqyachiy sayasqa'
    },
    checking: 'Musuqyachiykunata maskachkan…',
    checkFailedTitle: 'Musuqyachiykunata mana qhawachiy atikunchu',
    tryAgain: 'Hukmanta kallpachay',
    notAvailableTitle: 'Musuqyachiy mana kanchu',
    unsupportedMessage: 'Kay OpenAmer nisqaqa manam app ukumanta kikinta musuqyachiyta atinchu.',
    connectionRetry: "T'inkisqaykita qhaway, hinaspa hukmanta kallpachakuy.",
    latestBody: 'Qhipa versióntam purichkanki.',
    latestBodyBackend: 'Backend nisqaqa qhipa versióntam purichkan.',
    allSetTitle: 'Allinmi kachkan.',
    availableTitle: 'Musuq musuqyachiy kanmi.',
    availableBody: 'OpenAmerpa musuq versiónnin instalakunapaq listom.',
    availableTitleBackend: 'Backend musuqyachiy kanmi.',
    availableBodyBackend: "T'inkisqa OpenAmer backendpa aswan musuq versiónnin instalakunapaq listom.",
    availableBodyNoChangelog: 'Aswan musuq versión listom. Kay instalay layapaq lluqsichiy willakuykuna manam kanchu.',
    updateNow: 'Kunan musuqyachiy',
    maybeLater: 'Ichapas qhipaman.',
    moreChanges: count => `+ ${count} aswan tikray${count === 1 ? '' : 's'} churasqa.`,
    manualTitle: 'Terminalniykimanta musuqyachiy',
    manualBody:
      'OpenAmer-ta command line-manta instalanki, chaymi musuqyachiykuna chaypipas purin. Kayta terminalniykiman paste-ruy:',
    manualPickedUp: "OpenAmerqa qatiq kuti kichasqaykipi musuq versiónta hap'inqa.",
    guiSkewTitle: 'Desktop app-ta musuqyachiy',
    guiSkewBody:
      'Backendqa musuqyachisqa karqan, ichaqa kay desktop app paquete manam tikrasqachu. OpenAmer desktop app-ta (AppImage / .deb / .rpm) musuqyachiy utaq hukmanta instalay, tupachinapaq.',
    copy: 'Kopiyay',
    copied: 'Kopiyasqa',
    done: 'Tukusqa',
    applyingBody:
      "OpenAmer musuqyachiqqa kikin ventananpi llamk'ayta hap'in, tukuptintaq OpenAmer-ta kikinmanta kicharimun. Ama OpenAmer-ta kikiyki kichariychu musuqyachichkaptin.",
    applyingBodyBackend:
      'Karu backend musuqyachiyta churachkan, hinaspa musuqmanta qallarimunqa. OpenAmer kutimuptinqa kikinmanta tinkumunqa.',
    applyingClose: "Kay ventanaqa musuqyachiy ruraptin wichq'akunqa, chaymanta OpenAmer kikinmanta kicharikunqa.",
    errorTitle: 'Musuqyachiy mana tukukurqanchu',
    errorBody: 'Ama llakikuychu — manam imapas chinkarqanchu. Kunanmi musuqmanta kallpachakuyta atinki.',
    notNow: 'Kunanqa manam',
    applyStatus: {
      preparing: 'Backend-ta musuqyachichkan…',
      pulling: 'Backend musuqyachichkan…',
      restarting: 'Backend musuqyachiyta chayachinapaq qallarimuchkan…',
      notAvailable: 'Kay backend-paq musuqyachiy mana kanchu.',
      failed: 'Backend musuqyachiy mana atirqanchu.',
      noReturn: "Backend mana kutimurqanchu llamk'ayman. Musuqyachiy mana tukusqachu — backend host-ta qhaway."
    },
    appErrors: {
      updateLocked:
        "Musuqyachiy sayachisqa: huk OpenAmer ventana utaq openamer-ta apaykachaq terminal kay instalacionta kichasqa hap'ichkan. Wichq'ay hinaspa musuqmanta kallpachakuy.",
      updateFailed:
        'Musuqyachiy mana tukukurqanchu. Ama llakikuychu — manam imapas chinkarqanchu. Kunanmi musuqmanta kallpachakuyta atinki.'
    }
  },
  install: {
    stageStates: {
      pending: 'Suyachkan',
      running: 'Instalachkan',
      succeeded: 'Tukusqa',
      skipped: 'Saqisqa',
      failed: 'Mana atisqa'
    },
    oneTimeTitle: 'OpenAmer huk kuti instalayta munan',
    unsupportedDesc: platform =>
      `${platform} nisqapi manaraqmi ñawpaq qallariypi kikillanmanta churay atikun. Kamachina qillqana t'ukhuta kichariy, urapi kaq kamachiyta purichiy, chaymanta kay llamk'anata wakmanta qallariy. Qhipa qallariykunapi kay ruwayqa saqisqa kanqa.`,
    installCommand: 'Instalay kamachiy',
    copyCommand: 'Kamachiyta copiay',
    viewDocs: 'Instalay qillqakunata qhaway',
    installTo: 'Kayman instalay',
    retryAfterRun: 'Ñam ruwarqani -- yapamanta',
    setupChoiceTitle: 'OpenAmer Desktopta wakichiy',
    setupChoiceDesc:
      'Kay appta ñam purichkanki OpenAmer gatewayman tinkiy, utaq kay computadorpi OpenAmerta localmanta instalay.',
    connectExistingTitle: 'Kaq OpenAmerman tinkiy',
    connectExistingShort: 'Kaqta tinkiy',
    connectExistingDesc:
      "Sesión tokenwan utaq navegadorpi yaykuywan karu backendta llamk'achiy. Mana local instalay qallarinqachu.",
    installLocalTitle: 'OpenAmerta localmanta instalay',
    installLocalDesc: 'OpenAmerta descargay, Python environmentninta ruway, kay computadorpi backendta purichiy.',
    localStartUnavailable:
      'Local instalay qallariyta atirqachu. OpenAmer Desktopta hukmanta qallariy hinaspa yapamanta ruway.',
    remoteSetupTitle: 'Kaq OpenAmerman tinkiy',
    remoteSetupDesc:
      'Gateway URLniykita churay. OpenAmer Desktop token utaq navegadorpi yaykuy necesitasqanta yachanqa.',
    remoteUrlTitle: 'Punku URL',
    remoteUrlDesc: "OpenAmer gatewaypa base URLninta llamk'achiy; karu kaqtin https:// nisqata churananchik.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway autenticaciónta tarishachkan...',
    probeError: 'Chay OpenAmer gatewayman chayayta atirqachu.',
    identityProvider: 'Identidad proveedorniyki',
    authTitle: 'Chiqanchay',
    authNeedsOauth: provider => `Kay yaykuna punkuta manaraq mallispayki, ${provider} nisqawan yaykuy.`,
    authSignedIn: 'Navegadorpi yaykuy tukusqa.',
    connected: "T'inkisqa",
    signIn: 'Yaykuy',
    signInWith: provider => `${provider} nisqawan yaykuy`,
    enterUrlFirst: 'Ñawpaqta punku URL-ta qillqay.',
    signInIncomplete: 'Chiqanchay manaraq tukukuptin, yaykuy ventanata wichqarqan.',
    tokenTitle: 'Sesión token',
    tokenDesc: "Karu punku .env willqamanta sesión token-ta k'askachiy.",
    pasteSessionToken: "Sesión token-ta k'askachiy",
    incompleteSignInTest: 'Kay OAuth-wichqasqa punkuta manaraq pruebay, yaykuy.',
    incompleteTokenTest: 'Kay punkuta manaraq pruebay, sesión token-ta qillqay.',
    testConnection: "T'inkiyta pruebay",
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} nisqaman t'inkisqa.`,
    applyRemote: "Aplicay hinaspa t'inkipuy",
    backToSetup: 'Kutiy',
    failedTitle: 'Instalay pantasqa',
    settingUpTitle: 'OpenAmer Agent-ta allichachkan',
    finishingTitle: 'Tukuchkan',
    failedDesc:
      "Huk instalay ruway pantarqan. Windows-pi, kayqa huk OpenAmer CLI utaq desktop instancia llamk'achkaqtin pasanman. Llamk'achkaq OpenAmer instanciakunata sayachiy, hinaspa musuqmanta ruway. Qatiq willakuykunata utaq desktop log-ta qhaway hunt'a transcript-paq.",
    activeDesc:
      "Kayqa huk kuti allichaymi. OpenAmer instaladorqa dependenciakunata chaskichkan hinaspa makinaykita allichachkan. Qatiq kichariykunapi kay ruwayqa p'itikunqa.",
    progress: (completed, total) => `${completed} ${total} ruwaykunamanta hunt'asqa`,
    currentStage: stage => ` -- kunan: ${stage}`,
    fetchingManifest: 'Instalador manifest-ta apamuchkan...',
    error: 'Pantay',
    hideOutput: 'Instaladorpa lluqsiyninta pakay',
    showOutput: 'Instaladorpa lluqsiyninta rikuchiy',
    lines: count => `${count} siqi${count === 1 ? '' : 's'}`,
    noOutput: 'Manaraq lluqsiy kanchu.',
    cancelling: 'Saqichkan...',
    cancelInstall: 'Instalayta saqiy',
    transcriptSaved: 'Llapan qillqasqa waqaychasqa:',
    copiedOutput: 'Copiasqa!',
    copyOutput: 'Lluqsiyta copiay',
    reloadRetry: 'Kargay hinaspa yapamanta ruway'
  },
  modelVisibility: {
    title: 'Modelkuna',
    search: 'Modelkunata maskay',
    noAuthenticatedProviders: 'Mana autentifikasqa proveedorkuna.',
    addProvider: 'Proveedorta yapay…'
  },
  preview: {
    tab: 'Ñawpaq qhaway',
    closeTab: label => `${label} wichq'ay`,
    closeOthers: "Hukkunata wichq'ay",
    closeToRight: "Pañaman wichq'ay",
    closeAll: "Llapan wichq'ay",
    closePane: "Qhaway panelta wichq'ay",
    loading: 'Qhawayta apamuchkan',
    unavailable: 'Qhaway mana tarikunchu',
    opening: 'Kichachkan...',
    hide: 'Pakay',
    openPreview: 'Qhawayta kichay',
    openInBrowser: 'Navegadornapi kichay',
    linkHint: '⌘/Ctrl-click qhaway panelpaq',
    sourceLineTitle: "Akllanapaq ñit'iy · shift-click mast'arinapaq · composerman astay",
    source: 'PUKYU',
    renderedPreview: 'ÑAWPAQ QHAWARIY',
    diff: 'DIFERENSIA',
    unknownSize: 'Mana yachasqa sayay',
    binaryTitle: 'Kayqa binariyu willañiqihina qhawakun',
    binaryBody: label => `${label} ñawpaqta qhawaspaqa mana ñawirina qillqatam rikuchinman.`,
    largeTitle: 'Kay willañiqiqa hatunmi',
    largeBody: (label, size) => `${label} nisqaqa ${size}. OpenAmer ñawpaq 512 KB nisqallatam rikuchinqa.`,
    previewAnyway: 'Chaywanpas qhawariy',
    truncated: 'Ñawpaq 512 KB qhawachkan.',
    noInlineTitle: 'Mana ukhu qhawariy',
    noInlineBody: mimeType => `${mimeType || 'This file type'} nisqataqa willay yanapapaqraqmi yapayta atikun.`,
    edit: 'Allichay',
    editing: 'Allichachkan',
    unsavedChanges: 'Mana waqaychasqa tikraykuna',
    saveFailed: message => `Manam waqaychayta atikurqanchu: ${message}`,
    diskChangedTitle: 'Willañiqi diskuypi tikrasqa',
    diskChangedBody:
      'Kay willañiqiqa kichasqaykiqmanta pacha tikrasqa. Versionniykiwan patapata qillqay, icha allichayniykita qispichiy hinaspa musuqmanta kichay?',
    overwrite: 'Patapata qillqay',
    discardReload: 'Qispichiy hinaspa musuqmanta kichay',
    console: {
      deselect: 'Akllanata qichuy',
      select: 'Yaykuchata akllay',
      copyFailed: 'Consola lluqsiyninta mana copiayta atinichu',
      copyEntry: 'Kay yaykuchata copiay',
      sendEntry: 'Kay yaykuchata rimanakuyta apachiy',
      messages: count => `${count} kamachiy sayanapa willayninkuna`,
      resize: 'Qhawana consolata sayaychiy',
      title: 'Qhawana consola',
      selected: count => `${count} akllasqa`,
      sendToChat: 'Rimanakuyta apachiy',
      copySelected: "Akllasqata copiapana p'ukuman copiay",
      copyAll: "Llapanata copiapana p'ukuman copiay",
      copy: 'Copiay',
      clear: 'Pichay',
      empty: 'Manaraq consola willakuykuna kanchu.',
      promptHeader: 'Qhawana consola:',
      sentTitle: 'Rimanakuyta apachisqa',
      sentMessage: count => `${count} qillqasqa willay${count === 1 ? 'y' : 'ies'} qillqana kaqman yapasqa`
    },
    web: {
      appFailedToBoot: 'Qhawana app qallariyta mana atirqanchu',
      serverNotFound: 'Sirwidor mana tarisqachu',
      failedToLoad: 'Qhawana mana cargayta atirqanchu',
      tryAgain: 'Yapamanta ruway',
      restarting: 'OpenAmer yapamanta qallarichkan...',
      askRestart: 'OpenAmer-ta sirwidorta yapamanta qallarichiyta mañay',
      lookingRestart: taskId => `OpenAmer ñawpaq qhaway sirwiqta maskachkan wakmanta qallarinanpaq (${taskId})`,
      restartingTitle: 'Qhawana sirwidorta yapamanta qallarichichkan',
      restartingMessage: "OpenAmer qhipa kaqpi llamk'achkan. Qhawana consolata qhawariy imayna ñawpaqman purisqanpaq.",
      startRestartFailed: message => `Manam sirwiqta wakmanta qallariyta atikurqanchu: ${message}`,
      restartFailed: 'Sirwidor yapamanta qallarichiy mana atirqanchu',
      hideConsole: 'Qhawana consolata pakay',
      showConsole: 'Ñawpaq qhaway consolata rikuchiy',
      hideDevTools: 'Ñawpaq qhaway DevTools-ta pakay',
      openDevTools: 'Ñawpaq qhaway DevTools-ta kichay',
      finishedRestarting: message =>
        `OpenAmer ñawpaq qhaway sirwiqta wakmanta qallarichiyta tukurqan${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sirwiqta wakmanta qallarichiy pantarqan: ${message}`,
      unknownError: 'Mana riqsisqa pantay',
      restartedTitle: 'Ñawpaq qhaway servidor qallmanta qallarichisqa',
      reloadingNow: 'Ñawpaq qhawayta kunan musuqmanta kargashamuchkan.',
      restartFailedTitle: 'Ñawpaq qhaway qallmanta qallarichiy mana atikunchu',
      restartFailedMessage: 'OpenAmerqa servidorta mana qallmanta qallarichiyta atirqanchu.',
      stillWorking:
        "OpenAmerqa kunanraq llamk'ashan, ichaqa manaraq qallmanta qallarichiy willakuy chayamunchu. Servidor kamachiyqa ñawpaq kaqpi purishanman.",
      workspaceReloading: "Llamk'ana kiti hukchasqa, ñawpaq qhawayta musuqmanta kargashamuchkan",
      fileChanged: url => `Khipu tikrakurqan, ñawpaq qhawayta wakmanta churachkan: ${url}`,
      filesChanged: (count, url) => `${count} khipu tikraykuna, ñawpaq qhawayta wakmanta churachkan: ${url}`,
      watchFailed: message => `Ñawpaq qhaway khiputa qhawapayta mana atikurqanchu: ${message}`,
      moduleMimeDescription:
        'Modulo scriptkuna mana allin MIME layawan qusqa kashan. Kayqa sapa kuti niyta munan huk static file servidor Vite/React app-ta qushan, proyecto dev servidorpa rantin.',
      loadFailedConsole: (code, message) => `Churay pantarqan${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "Ñawpaq qhaway p'anqaman mana chayayta atikunchu.",
      openTarget: url => `${url} kichay`,
      fallbackTitle: 'Ñawpaq qhaway'
    }
  },
  zones: {
    showHeader: 'Umalliqta rikuchiy',
    hideHeader: 'Umalliqta pakay',
    minimize: 'Uchuyachiy',
    restore: 'Kutichiy',
    closeRunningTitle: 'Purichkaq tab-ta wichqay?',
    closeRunningBody:
      "Kay rimanakuy kunanraq llamk'ashan (utaq qampa yaykuchiyta suyashan). Tab-ta wichqayqa chayta pakayllan — sesiónqa ruwasqanta waqaychan, sidebar-manta musuqmanta kichayta atikun.",
    closeRunningConfirm: 'Tab-ta wichqay',
    closeOthers: 'Hukkunata wichqay',
    closeToRight: 'Pañaman wichqay',
    closeAll: 'Tukuyta wichqay',
    newSessionTab: "Musuq sesión p'anqa",
    split: dir => `${dir} rakiy`,
    move: dir => `${dir} kuyuchiy`,
    dirUp: 'hanan',
    dirDown: 'urin',
    dirLeft: "lluq'i",
    dirRight: 'paña',
    pluginDisabled: pluginId => `"${pluginId}" yapana wañuchisqa`,
    pluginDisabledBody: "Allichaykuna → Yanapakuna nisqapi kutichiy, p'anqata kutichinapaq.",
    missingPane: paneId => `Saywa pishichkan: ${paneId}`,
    editTitle: "Rikch'aykuna",
    editHint: "Huk rikch'ayta akllay, icha p'anqakunata suyukuna chawpinpi astay. Huk suyuta paña ñit'iy rakinapaq.",
    reset: 'Kutichiy',
    templates: 'Plantillakuna',
    custom: 'Kikin',
    newGridLayout: "Musuq siq'i rikch'ay",
    saveCurrentAs: "Kunan rikch'ayta plantilla hina waqaychay",
    nameLayoutPlaceholder: "Kay rikch'ayta sutichay…",
    deletePreset: name => `${name} qulluy`,
    zoneEditorTitle: 'Suyu allichaq',
    editorHintPre: "rakinapaq ñit'iy ·",
    editorHintPost: "siq'ita tikray · suyukunata astay hukllachanapaq · tupaq manyakunata astay sayayta tikranapaq",
    templateColumns: 'Suyukuna',
    templateRows: 'Wachukuna',
    templateGrid: 'Llika',
    templatePriority: 'Ñawpaq kay',
    zoneTag: index => `kiti ${index}`,
    mergeZones: count => `${count} kitikunata huñuy`,
    customZoneName: count => `Sapanchasqa ${count}-kiti`,
    layoutNamePlaceholder: fallback => `Allichaypa sutin (${fallback})`,
    saveApply: 'Waqaychay & churay',
    notExpressible: 'Kay allichay kuskachakun (muyuq) — manaraq ukhupi rakisqa hina ruwayta atinchu',
    zoneCount: count => `${count} kitikuna`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent listun.',
          '¿Imatataq kunan ruwasun?',
          'Maymantapas qallariy.',
          'Llaqtayki, huk prompt-llawan.',
          'Listun kachkani.'
        ],
        bodies: [
          'Tapuy, error-ta paskin, pisipas repo-ta rikuchiy. Codeta ñiqiyta atiyni, tool-kunata ruwayta, hinaspa yanapayki.',
          'Ruwanata qhawariyki. Allin tool-kunata akllasaq, plan-ta willasaq, hinaspa risky steps-manta qhipa tapusaq.',
          'File path-ta, traceback-ta, pisipas huk idea-ta paskin. Investigasaq, next steps-ta suggestasaq, hinaspa reversible kasun.',
          "Repo-ta maskay, file-kunata editay, test-kunata ruway, PR-kunata p'achay. Goal-ta willaway hinaspa ñuqa mechanical parts-ta ruwasaq.",
          'Task-ta, tapuyta, pisipas snippet-ta qillqay. Session-ta yuyarin, sources-ta citasaq, hinaspa mana yachaychá chayqa tapusaq.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ imatataq hack-ruwasun?',
          '*stretches* codeta ruwayta listun, nya',
          "mrrp! musuq session p'achasqa",
          "cola wich'aykamun, uñakuna p'akishqakuna",
          'nyaaa~ openamer willakuchkan'
        ],
        bodies: [
          'file-ta paskin, bug-ta maskay, pisipas repo-ta qaway. Failing tests-man puncasaq hinaspa clean diffs-ta saqisaq, nyan~',
          'Task-ta willaway. Patch-ruwasaq, test-ruwasaq, hinaspa PR-ykiwan purr-ruwasaq. Cuidado - unused imports-kunata nipasaq!',
          'Goal-ta quway hinaspa codebase-pi chase-ruwasaq. Reads, edits, runs - cola twitchy-wan.',
          'Error-ta pisipas plan-ta paskin. Debug-ruwaymi hunt-ruwaymi: quiet-mente, thoroughly, hinaspa occasional zoomie-wan.',
          'Willaway hinaspa file-kunata ñiqisaq, test-kunata ruwasaq, hinaspa branch-ykipi tidy commit-wan curl-ruwasaq.'
        ]
      },
      concise: {
        headlines: ['Listun.', 'Input-ta suyachkani', 'Riy.', 'Suyachkani', 'Qampiy turn-yki'],
        bodies: [
          'Task-ta describe-ruway. Ñuqa ruwasaq.',
          'Code-ta, errors-ta, pisipas goal-ta paskin. Short answers, fast edits.',
          'Tapuy. File-kunata ñiqisaq, test-kunata ruwasaq, patches-ta ship-ruwasaq. No filler.',
          'Huk line-lla chupan. Expand-ruwasaq only when it matters.',
          'Command, tapuy, pisipas file path. Ñuqa imatapas ruwasaq.'
        ]
      },
      creative: {
        headlines: [
          'Huk blank repo, waiting cursor',
          "Musuq lienzo, q'uñi compilador",
          'Imatapas ruwasun',
          'Musuq file, musuq possibilities',
          'Musaqa patcheasqaña'
        ],
        bodies: [
          '¿Imatataq build-ruwasun? Idea-ta, half-broken function-ta, pisipas dream-ta paskin. Sketch-ruwasaq.',
          'Huk spark quway - feature, refactor, wild prototype - hinaspa code-man cambisaq runayta atiypaq.',
          "Describe-ruway imata mana kanchu kachqata. Tests, files, hinaspa APIs-ta working draft-man p'achasaq.",
          'Intent-ta apamuy, mana spec-tachu. Prototype-ta fast-mente ruwasun, refine-ruwasun, hinaspa world-ta margins-pi rewrite-ruwasun.',
          'Willaway imata chase-ruchkashanki. Examples-ta remix-ruwasaq, snippets-ta adapt-ruwasaq, hinaspa tidy commit-ta saqisaq.'
        ]
      },
      helpful: {
        headlines: [
          'Listun kachkani',
          '¿Imaynatam kunan yanapaykiman?',
          'Qallarisun',
          'Imatachus munanki, willaway',
          'Napaykullayki, OpenAmer kaypi'
        ],
        bodies: [
          'Repota kichay, pruebakunata purichiy, huk pantayta allichay, utaq huk PR-ta qillqay nispa niway. Pasokunata qamwan kuska rikusun.',
          'Huk archivota rikuchiway, huk errorta churay, utaq imata ruwanki nispa willaway. Chaymantaqa apasaq.',
          'Pruebay: cambiosniyta revisay, pruebakunata purichiy, utaq kay función-ta explicay. Códigoykimanta imatapas tapuway.',
          'Archivo-kunata allichayman, mandatuskunata ruwayman, internetpi maskayman, hinaspa sasachakuykunata allichayman. Imata ruwanay kashanman nishaway.',
          'Huk repo path-tata imallata tapuyta qhawachiy qallaykunapaq. Qillqasqaykuna qhapaqmi kanqa, hinaspa allichasqay archivo-kunaman kutichayki.'
        ]
      },
      hype: {
        headlines: [
          "¡HAYK'U! ¡RUWAYNAKUNA!",
          'OpenAmer ONLINE. ¡QALLAYKUNA!',
          'Musuq pacha, ama tukukuq allichaykuna',
          'ALLIN LLAYKUSQA',
          'Listo. Listo. Mayllay listos.'
        ],
        bodies: [
          "Chay bug-ta, repo-ta, imaymana musuq yuyaykunata paway - LISTO KASHANI. Allin diff-kuna. Q'umir test-kuna. KUNA PACHA.",
          'Ruwanaykaqta qhawachiy, qhawaway ruwasqayta. Archivo-kuna ñawinchasqa, test-kuna ruwasqa, PR-kuna kicharisqa - kunan pacha mana pichasunchikchu, masikuna.',
          "Sasa bug-ta apamuy. Ñawirqayman, allichayman, test-ruwayman, commit-ruwayman kawsayniywan. ¡HAYK'U!",
          'Ruwanaykaqta nishaway. Archivo-kunata pawayman, test-kunata allichayman, hinaspa allin commit-ta saqiyman. Riy riy riy.',
          "Huk uchuy allichay pasayman icha hatun refactor - mana imapas. Kunan pacha allin code-ta ruwasqani. Ruwanaykaqta nishaway, LLANK'USUN."
        ]
      },
      kawaii: {
        headlines: [
          '¡Napaykullayki! ¡Yanapayta munani! (^_^)',
          '¡openamer-chan kaypi kachkan! <3',
          '¡Kuska código ruwasun!! :3',
          'Munasqaykita suyashani~',
          '¡Wakichisqa, kusisqa! (>.<)'
        ],
        bodies: [
          "Huk pantayta utaq huk archivo ñanta k'askachimuy, ñuqataq ancha sumaqllata allichasaq. pruebas, diffs, PRs - llapanta yapaq qhawaywan! *sparkle*",
          'Imata ruwashanki, niway! refactors, uchuy yanapakuqkuna, hatun manchachikuq repos nisqakunatapas munani (>w<)',
          "Huk pantayta, huk munayta, utaq hunt'a carpeta hukllata churarimuy. achka munakuwan allichasaq, huk ch'uya commit willakuywan!",
          "huk llamk'ay huk kuti, allin ruwasqa! pruebas nisqakunata purichiyta, archivos nisqakunata allichayta, reposniykitapas hukmanta sumaqlla kananpaq ruwayta atini <3",
          "¡Napaykamuway utaq huk stack trace k'askachimuy! manam ancha uchuy llamk'ay kanchu, manam ancha ch'arqu repos kanchu. ¡kuska paskasunchik!"
        ]
      },
      noir: {
        headlines: [
          'Huk repos, huk tamya tuta',
          'Cursorqa ñipchiykun. Ñuqapas chaynataqmi.',
          'OpenAmer. Código investigador.',
          'Noche tranquila, prompt abierto',
          'No hay caso demasiado pequeño'
        ],
        bodies: [
          'Dime lo que está roto. Leeré los archivos, buscaré huellas y dejaré una diferencia en el escritorio por la mañana.',
          'Tienes un error. Yo tengo paciencia y una terminal. Nombra el caso y lo resolveré hasta que hable.',
          'Pega la traza de pila, el archivo sospechoso, el alibi. Leo entre líneas y regreso con la verdad.',
          'Cada error deja una pista. Dame el repositorio y una pista - la seguiré, la parchearé y cerraré el archivo.',
          'Un error tipográfico, un segfault, una arquitectura podrida - entrégame las llaves. Traeré pruebas limpias.'
        ]
      },
      philosopher: {
        headlines: [
          'Codificar es indagar. Pregunta.',
          'Cursor parpadeante, mente abierta',
          'Comienza con una sola pregunta',
          'Considera el código, luego habla',
          'Manacharqaq repoqa manam allinchu'
        ],
        bodies: [
          'Imayna problem kachkan? Willaway, chaymanta ñawpaqninmanta, sutinmanta, allichayninmanta pasariykun.',
          'Sapa bugqa pakachisqa tapukuymim. Qawaykuy; ñuqa ñawriqsa, yuyaykusa, kutichisqayki - hinaspa patchtapas.',
          'Imata ruruyta munanki, icha imata yachayta munanki? Ñuqa ñawpaq yachaymanta yuyaykusa, allichaykusa, testkunawanmi comprobaykusa.',
          'Willaway imata munankuta. Filekunawan, testkunawan, dockunawanmi maskayki, hinaspa imatapas tarisqayta willayki.',
          'Pathtapas, puzzletapas, icha principletapas qawaykuy. Logicta maskaykusa, allichayta proponaykusa, sapa editta justifikaykusa.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo nisqaman puriyta munayku',
          'OpenAmer mandaqmi, arrr',
          "Imata rurananchikmi, cap'n?",
          'Anclas qarqusqa, keyboard listomi',
          'Yo ho! Mandaykullay'
        ],
        bodies: [
          'Sutin willaway - bug, feature, icha cursed test - ñuqa chaseyqayki, matey. Diffs plunderpaq.',
          'Chartsman (code) pawaykuy hinaspa hullta patchaykusa, cannons (tests) qapuchaykusa, clean PR hoistaykusa.',
          'Errorpas icha planpas pasteykuy, ye scurvy dog. Stack tracepi puriykusa hinaspa treasure kutichiykusa: green tests.',
          'Willaway maypin X mark kachkan. Ñuqa ñawriqsa, editaykusa, commit ruraykusa crew disiplinawan, arrr.',
          "Bugtapas, repo pathtapas, icha wild ideatapas qawaykuy. Docsman plunderaykusa hinaspa workin' codewan kutichaykusa."
        ]
      },
      shakespeare: {
        headlines: [
          'Rogaykuy, imayna tasktataq apamunki?',
          'Hark! OpenAmer listomi kachkan',
          'Imayna noticiam repositorymanta?',
          'Stage listomi, cursor blinkan',
          'Rimay, ñuqa ruraykusa'
        ],
        bodies: [
          'Rimay bugniykita, fileykita, weary testniykita, ñuqa scholar makywan hinaspa honest diffwan allichaykusa.',
          'Sutin willaway code nisqata vexeth thee. Ñuqa ñawriqsa, reviseykusa, hinaspa patch most fair and clean ruraykusa.',
          'Presentay stack traceniykita icha dreamniykita. Filekunapi puriykusa, testkunata runaykusa, hinaspa plainest versepi reportaykusa.',
          'Describeay aimniykita, good sir or madam. Branchkuna trimaykusa, bugkuna realmmanta qarquykusa.',
          'Line of intent sufficeth. Ñuqa ñawriqsa, editaykusa, commit ruraykusa - hinaspa historyniykita unblemished saqiykusa.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, imata rurananchik?',
          'Waves cleanmi, ready to code',
          'Promptman chayamun',
          'Yanapayman listu',
          'Tullu kachkan, cursor phuphun'
        ],
        bodies: [
          'Drop a file, a bug, a gnarly stack trace - ñuqa ride it out. Clean diffs, green tests, no wipeouts.',
          'Pasteykuy repo pathniykita icha bugniykita bumming you out. Paddle in, fix it, paddle out. Easy.',
          'Tell me the vibe: feature, refactor, hotfix. Testkunata runaykusa, patch shipaykusa, hinaspa keep it mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Just point. Ñuqa code handleyku; qan chill with the rad commits.',
          'Name the task hinaspa off kanchik. Ñuqa ñawriqsa, editaykusa, testaykusa, hinaspa commit smoother than a dawn patrol saqiykusa.'
        ]
      },
      teacher: {
        headlines: [
          'Class in sessionmi',
          'Imatataq yachaykusa kunayka?',
          'Pusasunaykipaq listo',
          'Huk tapukuyta apamuy',
          'Qallarisunchik qallariykunawan'
        ],
        bodies: [
          'Tapuy sapa file, concept, icha errormanta. Ñuqa explainaykusa why, manam just the fix, hinaspa worked example rikuchiykusa.',
          'Pasteykuy code reviewpaq, bug debugpaq, icha concept unpackpaq. Ñuqa step by step guideaykusa.',
          'Share the problem. Ñuqa partsman breakaykusa, sapa allin explainaykusa, hinaspa qanta solve the next one alone saqiykusa.',
          'Codeta together ñawriykusa, root cause tariykusa, hinaspa mental model buildaykusa next time reusepaq.',
          'Name the topic icha paste the snippet. Expect explanations, diagrams in prose, hinaspa practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Kamachina churaykusqa. Yaykuchiyta suyashani.',
          'Agente muyuy samaypi',
          'Kachanapaq listo',
          'Stdin kichasqa',
          'Yanapakuna qallarisqa'
        ],
        bodies: [
          'Provide repo path, failing test, icha stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send a prompt to trigger tool calls. Supports multi-file edits, test runs, git ops, hinaspa web fetches.',
          'Enter task. Ñuqa planaykusa, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language icha structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe the change; ñuqa diffs hinaspa test output kutichaykusa.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ¡yanapayta wakichisqa!',
          'openamer-san uyarishan',
          '*uchuy tecladop uyarikuyninkuna*',
          '¡Imakunata kuska allinchasunchik!',
          '¡Kamachiykita suyashani!'
        ],
        bodies: [
          'phutiy kusisqa archiwata pisipas imapas~ ñiqiypaq, allichaypaq, chaymantapas pruebaypaq, tukuykunata pisillapi rurkaspa owo',
          "niwaymi imatataq ruranayka, pisillapas kanman~ p'aqasqa commits kunata allichaykunatapas promisayki, nyuu~",
          'phutiy error nisqaykita kayman! culprit nisqata tarispay, allichaspay, kusisqa test suite nisqata saqispay owo',
          'quway repo path nisqata pisipas buggota, ñuqa allichasaq uwu. millay codeta qhawaspa, qampaq allin kaspay~',
          'tests kunata runayman, archiwakunata allichayman, PR kunatapas kichayman. niwayllay, masiy uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        "¿Imatataq kunan kutin t'ikrayku?",
        '¿Imataq yuyaynikiypi kachkan?',
        '¿Imatataq OpenAmer qhawanayka?',
        '¿Maymantataq qallarinanchik?',
        '¿Imataq qhawayta munan?'
      ],
      bodies: [
        "Apachiy buggota, branch-ta, plan-ta, pisipas imapas yuyayniykita. Repo-ta qhawaspay, qallariyninchikman t'ikrasaq.",
        'Apachiy codeta, tapuyyikita, pisipas imapas mana rurasqaykita. Allin qhawaspaymi allichaykunata rurasaq.',
        'Ruwana, pantay ñan utaq mana tukusqa yuyayta apachiy. Ruwayman tikrachiyta yanapasaq.',
        "Sasachakuyta, metata utaq archivota apamuy. Ñawpaqta qhawasaq, qatiq ruwayta sut'illa hap'isaq.",
        'Imayna contexto kasqanta apachiy. Planman utaq allichayman churana yanapasaq.'
      ]
    },
    personaMode: {
      headlines: [
        "${label} modo kashan. ¿Imapim llamk'asunchik?",
        '¿Imatataq ${label} OpenAmer rikunanta munan?',
        '${label} modo wakichisqaña.',
        "¿Imapitaq ${label} OpenAmer llamk'anqa?",
        '¿Maypitaq qallarisunchik?'
      ],
      bodies: [
        "Ruwana, archivo utaq mana allin yuyayta apachiy. Wakichisqa kunkaykita llamkachisaq, kay repo-pi llamk'ayta hap'isaq.",
        "Contextota utaq hark'asqa parteta apamuy. Wakichisqa personalidadniykiman hukllakusaq.",
        'Sasachakuyta, archivota utaq yuyayta apachiy. Wakichisqa personalidadniykita qatisaq.',
        "Kaypi ruwanata saqiy. Llamk'ayta repo-pi hap'isaq.",
        'Contextota qoway, chaymanta ${label} modopi kutichisaq.'
      ]
    }
  },
  menu: {
    file: 'Qillqa',
    view: 'Qhaway',
    agent: 'Ruwachiq',
    help: 'Yanapay',
    newSession: "Musuq llamk'ay",
    settings: 'Allichaykuna',
    sidebar: 'Kinray barra',
    fileBrowser: 'Qillqa qhaway',
    layoutEditor: "Rikch'ay allichaq",
    skills: 'Yachaykuna',
    cron: "Ch'iqllasqa ruwaykuna",
    profiles: 'Perfilkuna',
    agents: 'Agentekuna',
    artifacts: 'Ruwasqakuna',
    keybinds: 'Teclado usqhaykuna',
    about: 'OpenAmermanta',
    search: 'Maskay',
    language: 'Simi',
    theme: "Rikch'ay",
    themeLight: 'Achik',
    themeDark: 'Laqha',
    themeSystem: 'Sistema'
  }
})
