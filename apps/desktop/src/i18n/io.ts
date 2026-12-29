import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// io — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const io = defineLocale({
  settings: {
    searchPlaceholder: {
      keys: 'Serchez API-klavoj...',
      mcp: 'Serchez MCP-serveri...',
      sessions: 'Serchez arkivigita sesioni...',
      about: 'Pri OpenAmer Desktop',
      config: 'Sercha agordi...',
      gateway: 'Gatevo konektado...'
    },
    modeOptions: {
      light: {
        label: 'Klera',
        description: 'Klera surfaci di skriptorio'
      },
      dark: {
        label: 'Obscura',
        description: 'Labor-spaco kun basa brilo'
      },
      system: {
        label: 'Sistemo',
        description: 'Sequar aspekto di OS'
      }
    },
    appearance: {
      title: 'Aspekto',
      intro:
        'Ici esas preferi pri montro nur por skriptorio. Rejimo kontrolas brilo; temo kontrolas la paletro di acenti e la stilo di surfaco di babilo.',
      colorMode: 'Rejimo di kolori',
      colorModeDesc: 'Selektez fixa rejimo o lassez OpenAmer sequar vua parametro di sistemo.',
      toolViewTitle: 'Montro di voko di utensilo',
      toolViewDesc: 'Produkto celas kruda payloadi di utensilo; Teknikala montras kompleta eniro/ekiro.',
      uiScaleTitle: 'Skalo di UI',
      translucencyTitle: 'Translucideso di fenestro',
      translucencyDesc: 'Videz vua skriptorio tra la tota fenestro. Nur macOS e Windows.',
      backdropTitle: 'Fono di babilo',
      backdropDesc: 'La pala imajo di statuo dop la konverso.',
      pet: {
        intro:
          'Adoptez animita petdex-maskoto; ol flotacas super la aplikajo e reaktas a to quo OpenAmer facas — kurante dum utensili exekutas, celebrante pri suceso, morosante pri erori.',
        restartHint:
          'Maskoti bezonas rapida rikomenco — la kuranta aplikajo startis ante ke ca funciono adjuntesis. Klozez e riapertez OpenAmer, pose retrovenez hike.',
        on: 'Aktiva',
        off: 'Neaktiva',
        scaleTitle: 'Grandeso',
        scaleDesc: 'Chanjez la grandeso di la flotanta maskoto. Aplikesas omnube quik.',
        roamTitle: 'Vagar',
        roamDesc: 'Lasez la maskoto vagar en la fenestro autonome dum senaktiveso.',
        chooseTitle: 'Selektez maskoto',
        chooseDesc: 'Selektar unu instalas ol (se bezonate) e aktivigas ol.',
        searchPlaceholder: 'Serchar maskoti…',
        unreachable: 'Ne povis atingar la petdex-galerio. Kontrollez vua konekto e riapertez ca pagino.',
        installedTag: 'instalita',
        generatedTag: 'Generita',
        deleteBody: 'Co permanente efacas la maskoto — ol ne povas riinstalesar.',
        deleteConfirm: 'Efacar',
        renameTitle: 'Rinominar maskoto',
        renamePlaceholder: 'Nomez vua maskoto',
        renameSave: 'Konservar',
        noneAvailable: 'Nula maskoti disponebla por aktivigar nun.',
        title: 'Hejmazo',
        noMatch: query => `Nula hejmazi kongruas "${query}".`,
        countCapped: (cap, total) => `Montanta ${cap} di ${total} — skribez por restrikar.`,
        count: n => `${n} hejmazo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstalu ${name}`,
        delete: name => `Forigu ${name}`,
        deleteTitle: name => `Forigu ${name}?`,
        rename: name => `Redenomu ${name}`,
        exportPet: name => `Eksportu ${name}`,
        adoptFailed: slug => `Ne povis adopti ${slug}`,
        uninstallFailed: slug => `Ne povis deinstali ${slug}`,
        renameFailed: slug => `Ne povis redenomi ${slug}`,
        exportFailed: slug => `Ne povis eksporti ${slug}`,
        turnOnFailed: 'Ne povis aktivigi la besteton.',
        turnOffFailed: 'Ne povis deaktivigi la besteton.'
      },
      uiScaleDesc: (percent: number) =>
        `Skalas testo e kontroloye tra la tota apliko. Cmd/Ctrl kun +, - e 0 anke funkcias. Aktuala: ${percent}%.`,
      embedsTitle: 'Inline Enmeti',
      embedsDesc:
        'Rica previsualizi carigas de triesma partio sitii (YouTube, X, …). Peta montras un placeholder til vu permesas chak un; Semper carigas li automatiche; Of gardas simpla ligiloj.',
      embedsAsk: 'Peta',
      embedsAlways: 'Semper',
      embedsOff: 'Of',
      embedsReset: (count: number) => `Reinicialize ${count} permesita ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkto',
      productDesc: 'Homa-amika ila aktiveso kun koncizaj resumoj.',
      technical: 'Teknika',
      technicalDesc: 'Inkludez rava ila argumenti/resulti e basanivela detali.',
      themeTitle: 'Temo',
      themeDesc: 'Nur deskopa paleti. La elektita modo esas aplikata supre.',
      themeProfileNote: profile => `Konservita por la ${profile} profilo — chak profilo konservas sua propra temo.`,
      installTitle: 'Instalez de VS Kodo',
      installDesc:
        'Gluzez Merkateyo extenso ID (ek. dracula-theme.theme-dracula) por konvertar sua kolora temo en deskopa paleto.',
      installPlaceholder: 'publikisto.extenso',
      installButton: 'Instalez',
      installing: 'Instalanta…',
      installError: 'Ne povis instalar ta temo.',
      installed: name => `Instalita “${name}”.`,
      removeTheme: 'Foriguez temo',
      importedBadge: 'Importita',
      themeDescriptions: {
        cyberpunk: 'Neon-verda sur nigra — matrix-terminalo',
        ember: 'Varm-krimzona e bronza — forja etoso',
        midnight: 'Profunda blu-viola kun freska akcenti',
        mono: 'Pure graskala — minimala e fokusata',
        openamer: 'Vitra neutrali kun blu-akcenti di OpenAmer',
        'openamer-2026': 'Grises neutre, agites quasi nigre, compositor pill-forma — la standardo de 2026',
        slate: 'Blua de ardeso — temo developatori focusata',
        'openamer-2027': 'Stratizita papera kanvaso, obsidiane nigra, un blua signalo — la standardo 2027'
      },
      themeSearchPlaceholder: 'Serche vua temi o la VS Code Marketplace…',
      themeMarketplaceTag: 'De la VS Code Marketplace'
    },
    gateway: {
      modeTitle: 'Modo di konekto',
      localTitle: 'Lokala pordego',
      localDesc: 'Komenciz privata OpenAmer backend sur localhost. Ico esas la defaulto e funcionas senlinee.',
      inheritTitle: 'Uzez la defaulta pordego',
      inheritDesc: 'Forigez la substituco di ca profilo e uzez la defaulta konekto.',
      remoteTitle: 'Remota pordego',
      remoteDesc: 'Konektez ca laborotabla shelo a remota OpenAmer backend.',
      remoteAuthHint:
        'Gastigita pordegi uzas OAuth o uzanto-nomo e pasvorto; su-gastigita pordegi povas uzar sesion-tokeno.',
      cloudDesc: 'Ensignez unfoye a OpenAmer Cloud e selektez de la agenti en vua konto — nula URL por pastear.',
      cloudSignIn: 'Ensignez a OpenAmer Cloud',
      cloudSignedIn: 'Ensignita a OpenAmer Cloud',
      cloudNeedsSignIn: 'Ensignez a OpenAmer Cloud por deskovrar la agenti en vua konto.',
      cloudSignedInDesc: 'Vu esas ensignita. Selektez agento infre; la sesiono riaktualigas automatale.',
      cloudAgentsTitle: 'Vua agenti',
      cloudOrgPickerTitle: 'Selektez organizuro',
      cloudOrgSelect: 'Selektez',
      cloudOrgChange: 'Chanjez org',
      cloudLoadingAgents: 'Kargante vua agenti…',
      cloudNoAgents: {
        before: 'Nula agenti trovita en ica konto. Krear un en la',
        linkText: 'OpenAmer portalo',
        after: ', lore rifreshigez.'
      },
      cloudRefresh: 'Rifreshigar',
      cloudConnect: 'Konektar',
      cloudConnecting: 'Konektante…',
      cloudDiscoverFailed: 'Ne povis kargar vua OpenAmer Cloud agenti',
      cloudConnectFailed: 'Ne povis konektar ad ita agento',
      cloudSignInFailed: 'Eniro a OpenAmer Cloud faliis',
      cloudSignedOutTitle: 'Eksignita de OpenAmer Cloud',
      cloudSignedOutMessage: 'Nuligis la sesiono di OpenAmer Cloud.',
      cloudConnectedTitle: 'Konektita',
      cloudConnectedPill: 'Konektita',
      cloudAgentProvisioning: 'Provizionante…',
      remoteUrlTitle: 'Distanta URL',
      remoteUrlDesc:
        'Baza URL por la dopala servilo di la distanta tablo. Prefiksi di voyo suportesas, exemple /openamer.',
      probing: 'Kontrolante quale ica pordego autentikigas…',
      probeError:
        'Ne povis atingar ica pordego ankore. Kontrolez la URL — la autentikigo-metodo aparos kande ol respondos.',
      signedIn: 'Enirinta',
      signIn: 'Enirar',
      enterUrlFirst: 'Entrez un URL distanta primero.',
      restartingTitle: 'Pordego-konekto rikomencas',
      savedTitle: 'Pordego-parametri registragita',
      restartingMessage: 'OpenAmer Desktop rikonektos uzante la registragita parametri — la shell restas apertita.',
      savedMessage: 'Registragita por la sequanta rikomenco.',
      reachableTitle: 'Distanta pordego atingebla',
      signedOutTitle: 'Sesiono finita',
      signedOutMessage: 'La sesiono di distanta pordego esis vakuigita.',
      failedLoad: 'Chargo di pordego-parametri faliis',
      signInFailed: 'Eniro faliis',
      signOutFailed: 'Ekiro faliis',
      testFailed: 'Testo di distanta pordego faliis',
      applyFailed: 'Ne povis aplikar pordego-parametri',
      saveFailed: 'Ne povis registragar pordego-parametri',
      sshTitle: 'Konektar per SSH',
      sshDesc:
        'OpenAmer lansesas sur la distanta hosto per SSH e tunelesas a ca apliko — nulo startenda o expozenda da vi. Postulas funcionanta klavo-bazita SSH-aceso a la hosto.',
      sshTrustHint: 'La unesma prizentita hosto-klavo esas fidita e fixigita; pose chanji faliar klozite.',
      sshHostTitle: 'Hosto',
      sshHostDesc: 'user@host, o aliaso Host de ~/.ssh/config.',
      sshHostPick: 'Selektez hosto…',
      signOut: 'Ekirar',
      authTitle: 'Autentikigo',
      authSignedInPassword:
        'Ca pordego uzas uzantonom e pasvorton. Vu esas enirinta; la sesiono rifreshigas su automatale.',
      authSignedInOauth: 'Ca pordego uzas OAuth. Vu esas enirinta; la sesiono rifreshigas su automatale.',
      authNeedsPassword: 'Ca pordego uzas uzantonom e pasvorton. Enirez por autorizar ca surtabla aplikacionon.',
      tokenTitle: 'Sesiono-tokeno',
      tokenDesc:
        'La dashboard sesiono-tokeno uzata por REST e WebSocket accesso. Lasez vakua por konservar la savita tokeno.',
      savedToken: 'savita',
      pasteSessionToken: 'Pastez sesiono-tokenon',
      testRemote: 'Testez remota',
      saveForRestart: 'Savez por la sequanta rikomenco',
      saveAndReconnect: 'Savez e rikonektez',
      diagnostics: 'Diagnostiko',
      diagnosticsDesc: 'Montrez desktop.log en vua file-manager — utila kande la pordego ne sucesas startar.',
      openLogs: 'Apertez logi',
      incompleteTitle: 'Remota pordego nekompleta',
      incompleteSignIn: 'Enmetez remota URL e enirez ante transirar a remota.',
      incompleteToken: 'Enmetez remota URL e sesiono-tokenon ante transirar a remota.',
      incompleteSignInTest: 'Enmetez remota URL e enirez ante testar.',
      incompleteTokenTest: 'Enmetez remota URL e sesiono-tokenon ante testar.',
      sshHostPickTitle: 'Hosto',
      sshHostPickDesc: 'Alias di hosto de ~/.ssh/config, o Personala por skribar un.',
      sshHostCustom: 'Personala (enirez manuale)…',
      sshUserTitle: 'Uzanto',
      sshUserDesc: 'Vaka = ~/.ssh/config o vua nuna uzanto.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Porto',
      sshPortDesc: 'Vaka = 22 o la porto de ~/.ssh/config.',
      sshKeyTitle: 'Dosiero di identeso',
      sshKeyDesc: 'Voyo di privata klefo. Vaka = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Voyo di OpenAmer (opciona)',
      sshOpenAmerPathDesc: 'Plena voyo a la fora openamer-binario. Vaka = automala detekto.',
      sshOpenAmerPathPlaceholder: 'Automala detekto',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Konektar',
      sshButtonsHint: 'Konservar aplikas ye la sequanta lanso. Konektar rikonektas nun.',
      sshIncompleteHost: 'Enirez SSH-hosto ante konektar.',
      sshErrUnreachable: 'Ne povis atingar ta hosto per SSH. Kontrolez la hosto, porto, e vua reto.',
      sshErrAuth:
        'SSH-autentikigo faliis. Kargez vua klefo en ssh-agent (ssh-add) o agordez IdentityFile en ~/.ssh/config — OpenAmer exekutas ssh ne-interaktive.',
      sshErrHostKey:
        'La hosto-klefo CHANJIS depos vua lasta konekto. Verifikez ke to esas expektata, lore exekutez ssh-keygen -R <host> e rikonektez.',
      loading: 'Ŝargar portilo-agordoj...',
      unavailableTitle: 'Portilo-agordoj ne havebla',
      unavailableDesc: 'La deskto IPC-pont ne espoz portilo-agordoj.',
      title: 'Portilo-konekto',
      envOverride: 'Medio-ignoro',
      intro:
        'OpenAmer Desktop komencas sian propran loka portilo per defalto. Uzu distanca portilo kiam vu volas ke cisa apliko kontrole jam-funkcanta OpenAmer backend sur altra masino o detra fidinda proxy. Elektu profilo sube por doni ol sian propran distanca hospito.',
      appliesTo: 'Validas por',
      allProfiles: 'Omni profili',
      defaultConnection: 'Defaula konekto por omni profili ne havanta propran ignoro.',
      profileConnection: profile =>
        `Konekto uzata nur quan “${profile}” esas la aktiva profilo. Elektu Uzu defaula portilo por forigar ol ignoro.`,
      envOverrideTitle: 'Medio-variabli kontrolozas cisa deskto sesio.',
      envOverrideDesc:
        'Nuligu OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN por uzi la konservita agordo sube.',
      cloudTitle: 'OpenAmer Nubo',
      cloudSignInTitle: 'OpenAmer Nubo',
      cloudOrgRole: role => `Rolo: ${role}`,
      cloudConnectedTo: name => `Konektita a ${name}.`,
      cloudStatusLabel: status => `Stato: ${status}`,
      signInWith: provider => `Ensaluti per ${provider}`,
      authNeedsOauth: provider => `Ca portalo uzas OAuth. Ensaluti per ${provider} por autorizar ca deskopa apliko.`,
      existingToken: value => `Ekzistanta tokeno ${value}`,
      connectedTo: (baseUrl, version) => `Konektita a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Atingebla: ${host} (${platform}) — OpenAmer trovita`,
      sshErrNotInstalled:
        'OpenAmer ne estas instalita sur la distanca gazono. Instalu ol ta (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o difinu la OpenAmer voyo.',
      sshErrPlatform:
        'Ne-subtenata distanca platformo. OpenAmer Deskopa SSH modo subtenas Linux, macOS, e Windows distancaj gazoni.',
      sshErrTimeout: 'SSH konektado tempolimite. La gazono povas ne-atingebla esar o dormanta.',
      sshErrUpdateRequired: 'Actualizu OpenAmer sur la distanca gazono avan konektar per Deskopa SSH.',
      sshErrUnknown: 'SSH konektado misis.'
    },
    model: {
      model: 'Modelo',
      applying: 'Aplikante...',
      defaultsLabel: 'Predefiniti',
      reasoning: 'Rezonado',
      reasoningOff: 'Desaktiva',
      defaultsFailed: 'Faliis konservar predefiniti di modelo',
      auxiliaryTitle: 'Auxiliara modeli',
      resetAllToMain: 'Riestablisar omno a chefa',
      auxiliaryDesc:
        'Helpo-taski funcionas sur la chefa modelo predefinite. Asignez dedikata modelo a irga tasko por remplasar ol.',
      setToMain: 'Ajustar a chefa',
      change: 'Chanjar',
      autoUseMain: 'automatika · uzar chefa modelo',
      providerDefault: '(predefinita di provizanto)',
      fallbackAdd: 'Adjuntar rezervo',
      fallbackEmpty: 'Nula rezervo-modeli — la predefinita modelo uzesas ecepte se ol falias.',
      notInCatalog: 'ne esas en la modelo-listo di ca provizanto — la voki povas falar a rezervo.',
      tasks: {
        vision: {
          label: 'Vido',
          hint: 'Imajo-analizo'
        },
        web_extract: {
          label: 'Web-extraktado',
          hint: 'Pagino-rezumo'
        },
        compression: {
          label: 'Kompreso',
          hint: 'Kompaktigo di kontexto'
        },
        skills_hub: {
          label: 'Centro di habilesi',
          hint: 'Sercho di habilesi'
        },
        approval: {
          label: 'Aprobo',
          hint: 'Inteligenta autoaprobo'
        },
        mcp: {
          hint: 'Direktado di MCP-utensili',
          label: 'MCP'
        },
        title_generation: {
          label: 'Titul-generado',
          hint: 'Tituli di sesioni'
        },
        curator: {
          label: 'Kuratoro',
          hint: 'Revidado di habileso-uzo'
        }
      },
      loading: 'Charganta modelo konfiguraciono...',
      appliesDesc: 'Aplicesas a nova sessioni. Uzeza la modelo elektoro en la komponisto por cangebla la aktiva chato.',
      provider: 'Provizisto',
      moaDesc:
        'Configurez preseti nominata qua aparas como modeli sub la provider Mixture of Agents. La agregatoro es la modelo agante — ita executa omne pašo del tool-loop e la plu multa parto del kosto del runo es fakturigata a lua provider.',
      staleAux: (count, names, provider) =>
        `${count} auxiliara tasko${count === 1 ? '' : 's'} (${names}) ankore funcionas sur ${provider}, ne vua chefa modelo.`,
      otherProviders: 'altri provideri',
      setDefault: 'Fixa komo default',
      addPreset: 'Adjunge preset',
      addReference: 'Adjunge modelo referenca',
      aggregator: 'Agregatoro'
    },
    providers: {
      connectAccount: 'Konektar konto',
      haveApiKey: 'Ka vu havas API-klavo vice?',
      intro:
        'Enirar kun abono — nula API-klavo por kopiar. OpenAmer lansas la retumila eniro por vu, exakte hike en la aplikajo.',
      connected: 'Konektita',
      collapse: 'Faldar',
      connectAnother: 'Konektar altra provizanto',
      otherProviders: 'Altra provizanti',
      disconnect: 'Deskonektar',
      disconnectInTerminal: 'Deskonektar (exekutas la komando di forigo en la terminalo)',
      removedTitle: 'Konto forigita',
      noProviderKeys: 'Nula API-klavi di provizanto disponebla.',
      searchKeys: 'Serchar provizanti…',
      noKeysMatch: 'Nula provizanto konformas a vua sercho.',
      localEndpoint: {
        title: 'Lokala / personala finpunto',
        description: 'Direktez OpenAmer a irga OpenAI-kompatibla finpunto (Zyphra, vLLM, llama.cpp, Ollama, e.c.).'
      },
      loading: 'Kargante provizanti...',
      removeConfirm: provider => `Removizar ${provider}?`,
      removeExternalGeneric: provider => `${provider} estas administrita per sua propra CLI — removizu ol ta.`,
      removeKeyManaged: provider => `${provider} estas konfigurita ex API klevo. Removizu ol ex API Klevi.`,
      removeTerminalConfirm: (provider, command) =>
        `Deconektizar ${provider}? Ci ekzekutas "${command}" en la terminalo por nuligar la kredencialo.`,
      removeTerminalRunning: provider => `Ekzekutanta ${provider} deconexion en la terminalo…`,
      removedMessage: provider => `${provider} esis removita.`,
      failedRemove: provider => `Ne povis removizar ${provider}`
    },
    sessions: {
      loading: 'Kargante arkivigita sesioni…',
      archivedTitle: 'Arkivigita sesioni',
      archivedIntro:
        'Arkivigita chati esas celita de la laterala panelo, ma retenas omna sua mesaji. Ctrl/⌘-click chato en la laterala panelo por arkivigar ol.',
      emptyArchivedTitle: 'Nulo arkivigita',
      emptyArchivedDesc: 'Arkivigez chato por celar ol hike.',
      unarchive: 'Desarkivigar',
      deletePermanently: 'Forigar permanente',
      restored: 'Restaurita',
      autoArchiveTitle: 'Auto-arkivigar neaktiva chati',
      autoArchiveDesc:
        'Automatale arkivigar chati quin vu ne tuchesis dum tempo. Pinglita chati nultempe arkivesas, e nulo forigesas — arkivigita chati simple movas ad hike.',
      autoArchiveDaysLabel: 'Arkivigar pos',
      autoArchiveDaysUnit: 'dii di neaktiveso',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Permanente deletizar "${title}"? Ci ne povas esar anullita.`,
      autoArchiveFailed: 'Ne povis actualizar auto-arkivo',
      defaultDirTitle: 'Defaula projekto direktorio',
      defaultDirDesc:
        'Nova sessioni komencas en ci dosiero, malse vu elektas altra. Lasu ol ne-definita por uzeza vua hema direktorio.',
      defaultDirUpdated:
        'Defaula projekto direktorio actualizita — komencu nova chato (Ctrl/⌘+N) por ke ol preneze efecto',
      defaultsTo: label => `Defaulas a ${label}.`,
      change: 'Changar',
      choose: 'Elektar',
      clear: 'Nuligar',
      notSet: 'Ne difinita',
      failedLoad: 'Ne povis cargar arkivita sesioni',
      unarchiveFailed: 'Dearkivigo misigis',
      deleteFailed: 'Deleto misigis',
      updateDirFailed: 'Ne povis actualizar predefinita dosiero',
      clearDirFailed: 'Ne povis nuligar predefinita dosiero'
    },
    toolsets: {
      noProviderOptions:
        'Ca utensilaro ne havas opcioni di provizanto — aktivigez ol e ol funcionos kun vua nuna konfiguro.',
      noProviders: 'Nula provizanto disponeblas por ca utensilaro nun.',
      ready: 'Pronta',
      needsSignIn: 'Bezonas sinidentigo',
      needsSetup: 'Bezonas konfiguro',
      openamerIncluded: 'Inkluzita kun abono OpenAmer — sinidentigez en OpenAmer Portal por aktivigar.',
      openamerAuthNeededTitle: 'Sinidentigez en OpenAmer Portal',
      openamerAuthSignIn: 'Sinidentigez',
      openamerAuthDoneTitle: 'OpenAmer Portal konektita',
      openamerAuthDoneMessage: 'Vua abono-backendi nun esas aktiva.',
      openamerAuthFailed: 'Sinidentigo en OpenAmer Portal ne kompleteskis',
      noApiKeyRequired: 'Nula API-klefo bezonata.',
      postSetupInstalledHint: 'Instalita. Rifacez konfiguro nur se ulo esas ruptita.',
      postSetupRun: 'Facez konfiguro',
      postSetupRerun: 'Rifacez konfiguro',
      postSetupInstalled: 'Instalita',
      postSetupRunning: 'Instalas…',
      postSetupStarting: 'Startas…',
      postSetupCompleteTitle: 'Konfiguro kompleta',
      postSetupErrorTitle: 'Konfiguro finis kun erori',
      loadingConfig: 'Carganta konfiguracion',
      savedTitle: 'Kredencialo conservita',
      savedMessage: key => `${key} actualizita.`,
      removedTitle: 'Kredencialo forigita',
      removedMessage: key => `${key} forigita.`,
      failedSave: key => `Misigis conservar ${key}`,
      failedRemove: key => `Misigis forigar ${key}`,
      failedReveal: key => `Misigis revelar ${key}`,
      removeConfirm: key => `Forigar ${key} ex .env?`,
      set: 'Difinita',
      notSet: 'Ne difinita',
      selectedTitle: 'Provizanto elektita',
      selectedMessage: provider => `${provider} nun esas aktiva.`,
      failedSelect: provider => `Malsukcesis elekti ${provider}`,
      failedLoad: 'Ila agordo malsukcesis carigar',
      openamerAuthNeededMessage: provider =>
        `${provider} esas conservita ma ne aktivigos til vu eniras OpenAmer Portal.`,
      postSetupHint: step =>
        `Cisa postparto bezonas unun-tempa instalo (${step}). Funas sur cisa masino — povas durar kelka minuti.`,
      postSetupCompleteMessage: step => `${step} instalita.`,
      postSetupErrorMessage: step => `Chekesa la ${step} jurnal.`,
      postSetupFailed: step => `Malsukcesis exekutar ${step} instalo`,
      webSearchActive: backend => `Sercho: ${backend}`,
      webExtractActive: backend => `Extraktar: ${backend}`,
      webCapabilityUnset: 'ne agordita',
      webUseForSearch: 'Uzar por Sercho',
      webUseForExtract: 'Uzar por Extraktar',
      webUsedForSearch: 'Sercha postparto',
      webUsedForExtract: 'Extraktiva postparto',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nun gestas web ${capability}.`,
      failedSelectCapability: provider => `Malsukcesis agordar ${provider}`,
      loadingModels: 'Carganta modelo katalogo...',
      modelSectionTitle: 'Modelo',
      modelCount: count => `${count} modelo${count === 1 ? '' : 's'}`,
      modelInUse: 'En uzo',
      modelDefault: 'defaŭlta',
      modelInactiveHint: 'Elektu ĉi tiun fonrilaton unue por ŝanĝi ĝian modelon.',
      modelSelectedTitle: 'Modelo elektita',
      modelSelectedMessage: model => `${model} validas por novaj sesioj.`,
      failedSelectModel: model => `Malsukcesis elekti ${model}`,
      terminalBackend: {
        sectionTitle: 'Ekzekuta fonrilato',
        loading: 'Kontrolas ekzekutajn fonrilatojn…',
        failedLoad: 'Ne povis ŝargi terminalajn fonrilatojn',
        ready: 'Preta',
        needsSetup: 'Bezonas agordan',
        unavailable: 'Nedisponebla',
        inUse: 'Uzata',
        selectedTitle: 'Fonrilato elektita',
        selectedMessage: backend => `Terminalaj komandoj nun rulas per ${backend}. Validas por novaj sesioj.`,
        failedSelect: backend => `Malsukcesis elekti ${backend}`,
        needsSetupHint: 'Vi povas elekti ĉi tiun fonrilaton nun — komandoj malsukcesos ĝis agordo estas kompletiga.'
      }
    },
    closeSettings: 'Fermar agordos',
    exportConfig: 'Exportar konfiguracion',
    importConfig: 'Importar konfiguracion',
    resetToDefaults: 'Restarar a predefinitos',
    resetConfirm: 'Restarar omni agordos a predefinitos di OpenAmer?',
    exportFailed: 'Exporto misukcesis',
    resetFailed: 'Restarado misukcesis',
    nav: {
      providers: 'Provedori',
      providerAccounts: 'Konti',
      providerApiKeys: 'API klavi',
      providerCustomEndpoints: 'Personalizita Fino-punktoj',
      gateway: 'Gateo',
      apiKeys: 'Ilos e Klavi',
      keybinds: 'Klavara Mallongigoj',
      keysTools: 'Ilos',
      keysSettings: 'Agordos',
      mcp: 'MCP',
      archivedChats: 'Arkivita Conversacioni',
      about: 'Pri',
      billing: 'Fakturado',
      notifications: 'Notifikoj',
      plugins: 'Plugini',
      groups: {
        chat: 'Babilado e respondi',
        connect: 'Aceso e klefi',
        behavior: 'Konduto',
        surface: 'Interfacilo',
        system: 'Sistemo'
      },
      appearanceViews: {
        display: 'Montro',
        language: 'Linguo',
        pet: 'Kompanulo',
        theme: 'Temo'
      },
      modelViews: {
        main: 'Chefa modelo',
        fallback: 'Rezerva modeli',
        auxiliary: 'Auxiliara modeli',
        subagents: 'Subagenti',
        moa: 'Mixo di agenti'
      }
    },
    plugins: {
      title: 'Desktopa plugini',
      blurb:
        'UI-etendoj ŝargitaj en ĉi tiu apliko — kunpakitaj kun la konstruo, aŭ metitaj en la dosierujo desktop-plugins (inkluzive tiuj, kiujn OpenAmer skribas). Malebligo deŝargas plugine vive kaj restas post repornoj.',
      count: n => `${n} instalitaj`,
      openFolder: 'Malfermi pluginejon',
      rescan: 'Reserĉi',
      reveal: 'Montri en dosieradministrilo',
      enable: 'Ebligi',
      disable: 'Malebligi',
      failed: 'fiaskis',
      empty: 'Neniu desktopa plugino instalita ankoraŭ.',
      kinds: {
        bundled: 'kunpakita',
        disk: 'sur disko',
        runtime: 'dum funkciado'
      },
      manage: 'Manajar agent-plugini'
    },
    notifications: {
      title: 'Notifikoj',
      intro:
        'Nativaj desktopa notifikoj, apartaj de en-aplikaj mesaĝoj. Ĉiu aparato konservas siajn proprajn agordojn.',
      enableAll: 'Ebligi notifikojn',
      enableAllDesc: 'Mestra interruptero. Iru of por silencar omni notifikacioni infra.',
      focusedHint: 'Completa alerti nur fajras dum OpenAmer esas en la fono.',
      kinds: {
        approval: {
          label: 'Aprobeso besonata',
          description: 'Komando atendas por ke vu aproba o rektas olu.'
        },
        input: {
          label: 'Enigo besonata',
          description: 'OpenAmer demandis questio o besonas pasvorto o sekreto.'
        },
        turnDone: {
          label: 'Responso preta',
          description: 'Turno finis dum OpenAmer esis en la fono.'
        },
        turnError: {
          label: 'Turno misyesis',
          description: 'Turno finis kun erro.'
        },
        backgroundDone: {
          label: 'Fona tasko finita',
          description: 'Fonita terminala komando komplitis.'
        },
        credits: {
          label: 'Kredita alerti',
          description: 'Kredita aceso esas pauzita o restorita.'
        }
      },
      test: 'Sendar testa notifikacion',
      testTitle: 'OpenAmer',
      testBody: 'Notifikacioni funkcias.',
      testSent: 'Testo sendita. Se nulo aparesas, kontrolu OS notifikacion permesi e Fokuso/Ne Disterbo.',
      testUnsupported: 'Cisa sistemo ne subtenas nativa notifikacioni.',
      completionSoundTitle: 'Completa Sono',
      completionSoundDesc: 'Lu ludas quande un agento turno finesas. Elekte un preset e previsualize lu hike.',
      completionSoundPreview: 'Previsualizo'
    },
    sections: {
      model: 'Modelo',
      chat: 'Chato',
      appearance: 'Aspecto',
      workspace: 'Laboreyo',
      safety: 'Secureso',
      memory: 'Memoro & Kontext',
      voice: 'Voco',
      advanced: 'Avansita'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktopo',
      version: value => `Versio ${value}`,
      versionUnavailable: 'Versio ne havebla',
      updates: 'Aktualizoj',
      checkNow: 'Kontrolu nun',
      checking: 'Kontrolante…',
      seeWhatsNew: 'Vidu kio novas',
      updateNow: 'Aktualizu nun',
      releaseNotes: 'Eldona notoj',
      onLatest: 'Vi uzas la plej novan versionon.',
      installing: 'Un aktualizo instalezas nun.',
      cantUpdate: 'Cez konstruo ne povas aktualizar se mem ex interne del aplikacione.',
      cantReach: 'Ni ne povis atingar la aktualiza servisto.',
      tapCheck: 'Tuktu "Verificar nun" por serchar aktualizoj.',
      updateReady: count => `Nova aktualizo estas preta (${count} chango${count === 1 ? '' : 's'} inkluzita).`,
      lastChecked: age => `Lasta kontrolita ${age}`,
      justNowSuffix: ' · nun',
      automaticUpdates: 'Automatika aktualizoj',
      automaticUpdatesDesc: 'OpenAmer kontrolas aktualizoj automatike en la fono e informas vu quande una estas preta.',
      branchCommit: (branch, commit) => `Brancho ${branch} · Komito ${commit}`,
      never: 'nulatempe',
      justNow: 'nun',
      minAgo: count => `${count} min pasita`,
      hoursAgo: count => `${count} horoj pasita`,
      daysAgo: count => `${count} dij pasita`
    },
    config: {
      none: 'Nul',
      noneParen: '(nul)',
      builtinOnly: 'Nur interne',
      notSet: 'Ne definita',
      commaSeparated: 'valori separata per komato',
      loading: 'Charganta OpenAmer konfiguracion...',
      emptyTitle: 'Nulo por konfigurar',
      emptyDesc: 'Ca sekto ne havas ajustebla agordoj.',
      failedLoad: 'Agordoj ne sukcesis cargar',
      autosaveFailed: 'Autokonservo ne sukcesis',
      imported: 'Konfiguro importita',
      invalidJson: 'Nevalida konfiguro JSON',
      keepAwakeTitle: 'Mantenar komputilo vekita',
      keepAwakeDesc:
        'Haltar ca machino de dormar tam longe o nokte, por ke kursoj kontinua. La displeyo ankore povas malheliar.'
    },
    credentials: {
      pasteKey: 'Gluar klebo',
      pasteLabelKey: label => `Gluar ${label} klebo`,
      optional: 'Facultativa',
      enterValueFirst: 'Enmetar un valoro unesme.',
      couldNotSave: 'Ne povis konservar kredencialo.',
      remove: 'Remover',
      getKey: 'Akirar klebo',
      saving: 'Konservanta'
    },
    envActions: {
      actionsFor: label => `Akcioni por ${label}`,
      credentialActions: 'Kredenciala akcioni',
      manageInKeys: 'Administrar en API-klavoj',
      docs: 'Dokumenti',
      hideValue: 'Kaŝez valoro',
      revealValue: 'Montrer valoro',
      replace: 'Inlocar',
      set: 'Fikar',
      clear: 'Nuligar'
    },
    keys: {
      loading: 'Carganta API kluzi e kredenciali...',
      failedLoad: 'API kluzi misis cargar',
      empty: 'Nulo konfigurita en ca kategorio ankore.'
    },
    mcp: {
      loading: 'Carganta MCP servici...',
      failedLoad: 'MCP konfigurado misis cargar',
      nameRequiredTitle: 'Nomo necesa',
      nameRequiredMessage: 'Donu konfig-klavon al ĉi MCP-servo.',
      objectRequired: 'Servo-konfigo devas esar JSON-objeto',
      invalidJson: 'Nevalida MCP JSON',
      saveFailed: 'Konservado malsukcesis',
      removeFailed: 'Forigo malsukcesis',
      gatewayUnavailableTitle: 'Pordo nehavebla',
      gatewayUnavailableMessage: 'Reconektu la pordon antaŭ ol realŝi MCP.',
      reloadedTitle: 'MCP-iloj realŝiĝis',
      reloadedMessage: 'Novaj ilo-skemozi aplikezas a freŝaj turni.',
      reloadFailed: 'MCP realŝiĝo malsukcesis',
      savedTitle: 'MCP-servo konservita',
      savedMessage: name => `${name} aplikezas pos MCP realŝiĝo.`,
      newServer: 'Nova servo',
      reload: 'Realŝi MCP',
      reloading: 'Realŝiĝanta...',
      emptyTitle: 'Nula MCP-servi',
      emptyDesc: 'Aldonu stdio- o HTTP-servon por exponar MCP-ilojn.',
      disabled: 'neaktivigita',
      editServer: 'Redaktu servo',
      name: 'Nomo',
      serverJson: 'Servilo JSON',
      remove: 'Forigi',
      saveServer: 'Konservi servilon',
      test: 'Testar konekteson',
      testing: 'Testanta...',
      testOk: count => `Konektita — ${count} ilo${count === 1 ? '' : 's'} disponebla`,
      testFailed: 'Konekteso malsukcesis',
      enableServer: name => `Ebligi ${name}`,
      disableServer: name => `Malebligi ${name}`,
      serverEnabled: name => `${name} ebligita — aplikeblas a nova sesioni.`,
      serverDisabled: name => `${name} malebligita — aplikeblas a nova sesioni.`,
      toggleFailed: name => `Malsukcesis ŝanĝi ${name}`,
      tabServers: 'Servili',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Ŝarganta MCP katalogo...',
      catalogLoadFailed: 'MCP katalogo malsukcesis ŝargi',
      catalogEmpty: 'Nula kataloga enirejo disponebla.',
      catalogInstalled: 'Instalita',
      catalogEnabled: 'Ebligita',
      catalogNeedsInstall: 'Bezonas konstruo',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalante...',
      catalogInstallStarted: name => `Instalante ${name}... aplikesos a nova sesioni kande kompleta.`,
      catalogInstallFailed: name => `Faliis instalar ${name}`,
      catalogEnvPrompt: name => `${name} bezonas akreditivi`,
      catalogEnvRequired: 'Kompletez la bezonata valori ante instalar.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivigita`,
      statusConnecting: 'Konektante…',
      statusNeedsAuth: 'Bezonas autentikigo',
      statusError: 'Eroro',
      statusOff: 'Desaktiva',
      allServers: 'Omna serveri',
      authenticatedTitle: 'Autentikigita',
      authenticatedMessage: (server, count) => `${server}: ${count} utensili`,
      waitingForBrowser: 'Vartante la navigilo…',
      authenticate: 'Autentikigez',
      unsavedConnect: 'Nesalvita — salvez mcp.json por konektar.',
      enableTool: tool => `Aktivigez ${tool}`,
      disableTool: tool => `Desaktivigez ${tool}`,
      noOutput: 'Ankore nula ekfluo.'
    },
    customEndpoints: {
      title: 'Personala finpunti',
      delete: 'Efacar finpunto',
      emptyTitle: 'Nula personala finpunti',
      emptyDesc: 'Adjuntez OpenAI-kompatibla finpunto infre.',
      providerId: 'Provizanto-ID',
      endpointUrl: 'Finpunto-URL',
      defaultModel: 'Predefinita modelo',
      apiKey: 'API-klefo',
      useForNewChats: 'Uzar por nova babiladi',
      discover: 'Discoverar modelos',
      newEndpoint: 'Nov puncto de accesso'
    },
    computerUse: {
      checking: 'Checando la stato de Computer Use…',
      installHint: 'Instala la backend cua-driver qua por comandar esta maschina.',
      screenRecording: 'Registrado de schermo',
      driverHealth: 'Salute del driver',
      ready: 'Computer Use es pronto. Peta la agento por kapturar un app e klikar cirka.'
    },
    uninstall: {
      dangerZone: 'Zono de periculo',
      confirm: 'Confirmar la desinstalo',
      action: 'Desinstalar OpenAmer',
      guiTitle: 'Desinstalar solo la Chat GUI',
      guiDesc: 'Remove esta desktop app. La agento OpenAmer, tua config, e tute le chati restan.',
      guiConsequence: 'la Chat GUI desktop (ista app e sua data)',
      liteTitle: 'Desinstalar GUI + agento, conserva mia data',
      liteDesc:
        'Remove la app e la agento OpenAmer, ma conserva config, chati, e sekreti por una futura reinstalation.',
      liteConsequence: 'la Chat GUI e la agento OpenAmer (config, chati, e sekreti restan)',
      fullTitle: 'Desinstalar tudo',
      fullDesc:
        'Remove la app, la agento, e toda la data del usero - config, chati, travayi programati, sekreti, logi.',
      fullConsequence: 'TUTO - la Chat GUI, la agento OpenAmer, e toda tua config, chati, sekreti, e logi'
    },
    billingUi: {
      threshold: 'Limino',
      thresholdAria: 'Limino de auto-refill',
      reloadTo: 'Ricarca a',
      reloadToAria: 'Monto de ricarca del auto-refill',
      turnOffQuestion: 'Desactivar la auto-refill?',
      turnOff: 'Desactivar',
      disable: 'Desaktivar',
      openVerification: 'Openar la verifikpageo',
      dismiss: 'Dismissar',
      waiting: 'Atendas la verifikligilo…',
      verifyToContinue: 'Verifikar por continuar',
      openPortal: 'Openar la portalo',
      currentPlan: 'Nuna plano',
      scheduled: 'Planificita',
      downgrade: 'Degradi',
      backToBilling: 'Retro a la fakturado',
      plans: 'Plani',
      noPlans: 'Nun no hay disponibla plani por cambiar.',
      tryAgain: 'Probar di novo'
    },
    memoryProvider: {
      loadFailed: error => `Falis charjar la parametri di la provizanto di memoro: ${error}`,
      retry: 'Reprobar',
      loading: 'Loadanta la agordoj di la memoroprovizoro...',
      settingsTitle: label => `Agordi di ${label}`,
      pillSet: label => `${label} agordita`,
      pillUnset: label => `${label} ne agordita`,
      fullConfig: 'Plena konfiguro…'
    }
  },
  skills: {
    tabSkills: 'Habilesi',
    tabToolsets: 'Utili',
    tabHub: 'Browsar Hub',
    all: 'Omna',
    searchSkills: 'Serchar habilesi...',
    searchToolsets: 'Serchar utili...',
    refresh: 'Rifreshigar habilesi',
    refreshing: 'Rifreshiganta habilesi',
    loading: 'Karganta kapablesi...',
    noSkillsTitle: 'Nula habilesi trovita',
    noSkillsDesc: 'Probez plu larja sercho o altra kategorio.',
    noToolsetsTitle: 'Nula util-kolekti trovita',
    noToolsetsDesc: 'Probez plu larja serchodemando.',
    noDescription: 'Nula deskripto.',
    configured: 'Konfigurita',
    needsKeys: 'Bezonas klefi',
    visionModelHint:
      'Viziono uzas vua auxiliara modelo-konfiguro — la imajo-kapabla modelo elektesas ibe, ne po-provizanto hike.',
    visionModelLink: 'Selektez viziono-modelo en Parametri → Modeli',
    skillsLoadFailed: 'Kargado di habilesi faliis.',
    skillArchivedTitle: 'Habileso arkivigita',
    skillArchivedMessage: 'Restorebla per openamer curator restore.',
    hub: {
      searchPlaceholder: 'Serchez la habileso-hubo',
      search: 'Serchez',
      searching: 'Serchante...',
      connectingHubs: 'Konektante a habileso-hubi...',
      connectedHubs: 'Konektita hubi:',
      featured: 'Elstarigita habilesi',
      landingHint: 'Serchez la hubo por navigar instalebla habilesi de la oficala indexo, GitHub, e komunuma fonti.',
      noResults: 'Nula kongruanta habilesi trovesis en la hubo.',
      installed: 'Instalita',
      install: 'Instalez',
      installing: 'Instalante...',
      uninstall: 'Desinstalez',
      uninstalling: 'Desinstalante...',
      updateAll: 'Aktualigez instalita',
      updating: 'Aktualigante...',
      preview: 'Previdez',
      scan: 'Skanez',
      scanning: 'Skanante...',
      close: 'Klozar',
      files: 'Dosieri',
      noReadme: 'Ca habileso havas nula previdado di SKILL.md.',
      trust: {
        builtin: 'enkonstruita',
        trusted: 'fidinda',
        community: 'komunumo'
      },
      verdictSafe: 'Sekura',
      verdictCaution: 'Precaucion',
      verdictDangerous: 'Danjeroza',
      policyAllow: 'Instalo permisata',
      policyAsk: 'Revizar ante instalar',
      policyBlock: 'Instalo blokita da politiko',
      noFindings: 'Nula trovaji pri sekureso.',
      updateStarted: 'Aktualigas instalita habilesi...',
      actionFailed: 'Ago di habileso faliis',
      actionLog: 'Registro di agi',
      loadFailed: 'Habileso-hubo faliis kargar',
      previewFailed: 'Previdado di habileso faliis',
      scanFailed: 'Skano di sekureso faliis',
      searchFailed: 'Sercho en hubo faliis',
      resultCount: (count, ms) => `${count} rezultajo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempolimito atingita: ${sources}`,
      findings: count => `${count} deskovro${count === 1 ? '' : 's'}`,
      installStarted: name => `Instalado di ${name}...`,
      uninstallStarted: name => `Desinstalado di ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ilaroj aktivigitaj`,
    configureToolset: label => `Agordu ${label}`,
    toggleToolset: label => `Ŝaltu ${label} ilaron`,
    toolsetsRefreshFailed: "Ne sucesis riaktualigar l'utensilari",
    skillEnabled: 'Habileso aktivigita',
    skillDisabled: 'Habileso desaktivigita',
    toolsetEnabled: 'Utensilaro aktivigita',
    toolsetDisabled: 'Utensilaro desaktivigita',
    appliesToNewSessions: name => `${name} aplikesas a nova sesioni.`,
    failedToUpdate: name => `Ne sucesis aktualigar ${name}`,
    sortMostUsed: 'Maxim uzata',
    sortAlpha: '–',
    sortMostUsedDesc: '↓ Maxim uzata',
    sortLeastUsedAsc: '↑ Minim uzata',
    enableAll: 'Aktivigar omna',
    disableAll: 'Desaktivigar omna',
    disableUnused: 'Desaktivigar la neuzata',
    bulkUpdated: count => `Aktualigis ${count} ${count === 1 ? 'item' : 'items'} por nova sesioni.`,
    bulkNoChange: 'Nulo por chanjar.',
    usageCount: count => `uzita ${count}×`,
    provenance: {
      agent: 'Lernita',
      bundled: 'Enkonstruktita',
      hub: 'Centro'
    },
    emptyNoneFound: noun => `Nula ${noun} trovita`,
    emptyNothingMatches: query => `Nulo korespondas a “${query}”.`,
    emptyNoneAvailable: noun => `Ankore nula ${noun} disponebla.`,
    changesApplyNewSessions: 'Modifiki aplikesas a nova sesioni.',
    skillUpdated: 'Habileso aktualigita',
    edit: 'Redaktar',
    archive: 'Arkivigar',
    tabPlugins: 'Plugini',
    searchPlugins: 'Serchar plugini...',
    pluginsCount: n => `${n} plugini`,
    pluginsEmptyTitle: 'Nul plugini trovita',
    pluginsEmptyDesc: 'Instalar un plugin ek de Git-repositorio supra — agent-plugini restas inerta til enabled.',
    pluginsNoMatch: 'Nul plugin konkorda kun iste sercho',
    pluginsLoadFailed: 'Ne possible charger plugini',
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Plugin "${name}" instalita`,
    pluginsInstallFailed: 'Instalado fallita',
    pluginsInstallPlaceholder: 'proprietaro/repo o https://github.com/proprietaro/repo',
    pluginsRescan: 'Reskanar',
    pluginsRescanFailed: 'Reskanado fallita',
    pluginsStatusDisabled: 'dezaktivita',
    pluginsStatusEnabled: 'aktivita',
    pluginsSearchFailed: 'GitHub-sercho fallita',
    pluginsDiscoverAction: query => `Serchar en GitHub por "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} depozeyi etiketizita kun openamer-plugin por "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nul thingo en GitHub por "${query}" — la sercho trovas nur repositorii kun la topiko openamer-plugin, e ne-autentifikata GitHub-sercho esas limitita. Instalar preciza proprietaro/repo supra anstatauce.`,
    pluginsStatusInactive: 'inaktiva',
    pluginsToggleFailed: 'Ne possible changar la plugin-stato'
  },
  starmap: {
    importEmpty: 'Pastez mapokodo por charjar ol.',
    importedBadge: 'importita mapo',
    resetToMine: 'Retro a mea mapo',
    title: 'Memoro-grafo',
    subtitle: (nodes, clusters) => `${nodes} kapablesi en ${clusters} kategorii`,
    close: 'Klozar la memoro-grafo',
    refresh: 'Aktualigar',
    memory: 'Memoro',
    filterAll: 'Omna',
    filterUsed: 'Uzita',
    filterLearned: 'Lernita',
    viewGraph: 'Grafo',
    loadFailed: 'Ne povis charjar la memoro-grafo',
    loading: 'Karganta…',
    emptyTitle: 'Nulo ankore lernita',
    emptyDesc: 'Dum OpenAmer developas habilesi e memori por vua laboro, li aparas hike.',
    share: 'Partigar mapo',
    shareHint:
      'Kopiez la kodo por partigar ca mapo, o gluez un por kargar. Ol inkluzas nur la aranjo, ne la texto di vua memori o habilesi.',
    shareTitle: 'Importar / exportar mapo',
    sharePlaceholder: 'Gluez mapo-kodo…',
    copy: 'Kopiar mapo-kodo',
    copied: 'Kopiita!',
    importMap: 'Importar mapo',
    importBtn: 'Kargar',
    importSuccess: nodes => `Mapo kargita kun ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Klozez agenti',
    title: 'Genitez arboro',
    subtitle: 'Viva subagento-aktiveso por la nuna turno.',
    emptyTitle: 'Nula viva subagenti',
    emptyDesc: 'Kande turno delegas laboro, agenti-fili fluigas sua progreso hike.',
    running: 'Exekutanta',
    failed: 'Faliinta',
    done: 'Finita',
    streaming: 'Fluanta',
    files: 'Arkivi',
    ageNow: 'nun',
    moreFiles: count => `+${count} plusa arkivi`,
    delegation: index => `Delego ${index}`,
    workers: count => `${count} laboranti`,
    workersActive: count => `${count} aktiva`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiva`,
    failedCount: count => `${count} fiaskinta`,
    toolsCount: count => `${count} utensili`,
    filesCount: count => `${count} arkivi`,
    updatedAgo: age => `aktualigita ${age}`,
    ageSeconds: seconds => `ante ${seconds} sekundi`,
    ageMinutes: minutes => `ante ${minutes} minuti`,
    ageHours: hours => `ante ${hours} hori`,
    ageDays: days => `ante ${days} dii`,
    durationSeconds: seconds => `${seconds} sekundi`,
    durationMinutes: (minutes, seconds) => `${minutes} minuti ${seconds} sekundi`,
    tokens: value => `${value} jetoni`
  },
  commandCenter: {
    close: 'Klozez komando-centro',
    paletteTitle: 'Komando-paleto',
    back: 'Retro',
    searchPlaceholder: 'Serchez sesioni, vidi ed agi',
    goTo: 'Irez a',
    goToSession: 'Irez a sesiono',
    sectionEntries: {
      usage: {
        title: 'Panelo di uzo',
        detail: 'Token, kusto e aktiveso di habilesi'
      },
      sessions: {
        title: 'Panelo di sesioni',
        detail: 'Serchar, fixigar e administrar sesioni'
      },
      system: {
        title: 'Panelo di sistemo',
        detail: 'Stando di pordego, protokoli, ristartigo/aktualigo'
      }
    },
    providerNavigate: 'Navigar',
    providerSessions: 'Sesioni',
    refresh: 'Rifreshigar',
    refreshing: 'Rifreshigante...',
    noResults: 'Nula rezulti trovesis.',
    pinSession: 'Pinglagar sesiono',
    unpinSession: 'Despinglagar sesiono',
    exportSession: 'Exportar sesiono',
    deleteSession: 'Efacar sesiono',
    noSessions: 'Ankore nula sesioni.',
    gatewayRunning: 'Mesajala pordego funcionas',
    gatewayStopped: 'Mesajala pordego haltis',
    restartGateway: 'Riestartar pordego',
    gatewayRestartFailed: 'Riestarto di pordego faliis.',
    updateOpenAmer: 'Aktualigar OpenAmer',
    actionRunning: 'funcionanta',
    actionDone: 'finita',
    actionFailed: 'faliinta',
    logSearchPlaceholder: 'Filtrar linei di log...',
    maintenance: {
      runOps: 'Diagnostiko',
      doctor: 'Exekutar doktoro',
      doctorDesc: 'Kontrolar saneso di instaluro, konfiguro e provizanti',
      securityAudit: 'Audito di sekureso',
      securityAuditDesc: 'Skanar konfiguro e habilesi por riskoza parametri',
      backup: 'Krear rezervokopio',
      backupDesc: 'Zipar konfiguro, memori, habilesi e sesioni',
      debugShare: 'Debugo-partigo',
      debugShareDesc: 'Kargar raporto redaktita + logi, obtenar partigebla ligili (automate efacas pos 6h)',
      debugShareRunning: 'Kargante debugo-raporto...',
      debugShareLinks: 'Partigo-ligili',
      debugShareFailed: 'Debugo-partigo faliis',
      copyLink: 'Kopiar ligilo',
      linkCopied: 'Ligilo kopiita',
      curator: 'Kuratoro di habilesi',
      curatorDesc: 'Fona revizo qua arkivigas obsoleta habilesi kreita da agenti',
      curatorPaused: 'Pausita',
      curatorActive: 'Aktiva',
      curatorDisabled: 'Desaktivigita',
      curatorNeverRan: 'Nulatempe exekutita',
      pause: 'Pauzar',
      resume: 'Riprendar',
      runNow: 'Exekutar nun',
      memoryData: 'Datumi di memoro',
      memoryDataDesc: 'Enkonstruktita memorofaili injektita en omna sesiono',
      builtinMemory: 'enkonstruktita',
      memoryFile: 'Memoro di agento (MEMORY.md)',
      userFile: 'Profilo di uzanto (USER.md)',
      empty: 'vakua',
      resetMemory: 'Ristartigar memoro',
      resetUser: 'Ristartigar profilo',
      resetAll: 'Ristartigar amba',
      resetFailed: 'Ristartigo di memoro faliis',
      running: 'Exekutante...',
      viewLog: 'Registro di agi',
      curatorLastRun: when => `Lasta exekuto ${when}`,
      memoryProvider: name => `Aktiva provizanto: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Efacar ${target}? To ne povas desfac esar.`,
      resetDone: files => `${files} efacita.`,
      actionStarted: name => `${name} komencis — sequante la protokolo...`,
      actionFailed: name => `${name} ne povis komencar`
    },
    branches: 'Branchi',
    commands: 'Komandi',
    startInBranch: branch => `Nova konverso en ${branch}`,
    commandCenter: 'Komando-centro',
    appearance: 'Aspekto',
    settings: 'Ajusti',
    changeTheme: 'Chanjez la temo',
    changeColorMode: 'Chanjar la kolor-modo…',
    pets: {
      title: 'Domestika animali',
      placeholder: 'Serchar domestika animali…',
      loading: 'Kargante la galerio di domestika animali…',
      error: 'Ne esis posibla atingar la galerio di domestika animali.',
      staleBackend:
        'Ristartigar OpenAmer por uzar domestika animali — la servila parto esas tro anciena por ca funciono.',
      empty: 'Nula kongruanta domestika animali.',
      turnOff: 'Desaktivigar',
      turnOn: 'Aktivigar',
      installed: 'Instalita',
      generatedTag: 'Generita',
      adoptFailed: 'Ne esis posibla adoptar ta domestika animalo.',
      toggleFailed: 'Ne povis chanjar la stato di la domestika bestio.',
      noneAvailable: 'Nula domestika bestii disponebla — selektez un sube por instalar.'
    },
    generatePet: {
      title: 'Generar domestika bestio',
      placeholder: 'Deskribez domestika bestio por generar…',
      promptHint: 'Skribez deskripto, pose pulsez Enter por skisar quar aspekti.',
      readyHint: 'Pulsez Enter por skisar quar aspekti segun vua deskripto.',
      generate: 'Generar',
      generating: 'Generado…',
      retry: 'Riprobar',
      hatch: 'Naskigar',
      spawning: 'Kreado…',
      hatching: 'Naskigado di vua domestika bestio…',
      hatchingSub: 'Vivigante ol…',
      hatched: 'Ol ek-naskis!',
      hatchRow: (_state, done, total) => `Skizante kadro ${done} ek ${total}…`,
      hatchComposing: 'Kunmetante la peci…',
      hatchSaving: 'Preske finita…',
      namePlaceholder: 'Nomez vua domestika animalo',
      staleBackend: 'Aktualigez OpenAmer por generar domestika animali.',
      backgroundHint: 'Vu povas klozar ico — OpenAmer avizos vu kande ol esos finita.',
      slowProviderHint: 'To povas durar plura minuti',
      remix: 'Rimixar',
      remixConfirmTitle: 'Rimixar ca aspekto?',
      remixConfirmBody: 'To generas nova serio de skizi uzante ica kom deir-punto. To povas durar plura minuti.',
      genericError: 'La generado faliis — provez itere o selektez sugesto.',
      referenceImageTooLarge: 'La referenca imajo esas tro granda. Uzez imajo di min kam 16 MB.',
      referenceImageInvalid: 'Ne povis lektar ta referenca imajo. Provez PNG, JPG, WebP o GIF.',
      adopt: 'Adoptar',
      startOver: 'Rikomencar'
    },
    installTheme: {
      title: 'Instalar temo…',
      pageTitle: 'Instalar temo',
      placeholder: 'Serchar en la merkato di VS Code...',
      loading: 'Serchanta en la merkato...',
      error: 'Ne povis konektar a la merkato.',
      empty: 'Nula temi kongruanta.',
      install: 'Instalar',
      installing: 'Instalante...',
      installed: 'Instalita',
      installs: count => `${count} instaladi`
    },
    settingsFields: 'Ajusto-kampi',
    mcpServers: 'MCP-servili',
    archivedChats: 'Arkivigita babiladi',
    sections: {
      maintenance: 'Mantenado',
      sessions: 'Sesioni',
      system: 'Sistemo',
      usage: 'Uzado'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiko, rezerva kopii, kuratoro e memor-dati',
      sessions: 'Serchez e administrez sesioni',
      system: 'Stato, registri e sistem-agadi',
      usage: 'Jetoni, kusto e habilitat-aktiveso tra la tempo'
    },
    nav: {
      newChat: {
        title: 'Nova sesiono',
        detail: 'Startez nova sesiono'
      },
      settings: {
        title: 'Parametri',
        detail: 'Konfigurez OpenAmer por la skribotablo'
      },
      skills: {
        title: 'Kapablesi',
        detail: 'Habilitati, utensili e MCP-servili'
      },
      messaging: {
        title: 'Mesajado',
        detail: 'Konfigurez Telegram, Slack, Discord e plu'
      },
      artifacts: {
        title: 'Artefakti',
        detail: 'Foliumez la generita rezultaji'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiva sesioni ${count}`,
    actionStartedWaiting: 'Ago komencita, vartante stando...',
    loadingStatus: 'Charjante stando...',
    recentLogs: 'Recenta protokoli',
    noLogs: 'Ankore nula protokoli charjita.',
    days: count => `${count}d`,
    statSessions: 'Sesioni',
    statApiCalls: 'API-voki',
    statTokens: 'Jetoni en/ek',
    statCost: 'Estimata kusto',
    actualCost: cost => `reala ${cost}`,
    loadingUsage: 'Uzo chargesas...',
    noUsage: period => `Nula uzo dum la lasta ${period} dii.`,
    retry: 'Riprobez',
    dailyTokens: 'Singladia jetoni',
    input: 'eniro',
    output: 'ekiro',
    noDailyActivity: 'Nula singladia agado.',
    topModels: 'Maxim uzata modeli',
    noModelUsage: 'Ankore nula uzo di modeli.',
    topSkills: 'Chefa habilesi',
    noSkillActivity: 'Ankore nula aktiveso di habilesi.',
    actions: count => `${count} agi`,
    logFile: 'Dosiero di protokolo',
    logLevel: 'Nivelo'
  },
  messaging: {
    search: 'Serchar mesajado...',
    loading: 'Kargante mesajadoplatformi...',
    loadFailed: 'Mesajadoplatformi faliis kargar',
    states: {
      connected: 'Konektita',
      connecting: 'Konektante',
      disabled: 'Desaktivigita',
      fatal: 'Eroro',
      gateway_stopped: 'Mesajala pordeyo haltis',
      not_configured: 'Bezonas konfiguro',
      pending_restart: 'Rikomenco bezonata',
      retrying: 'Riprovante',
      startup_failed: 'Startigo fiaskis'
    },
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Stilo di respondo',
        help: 'unesma, omna, o desaktiva.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permisar omna uzanti di Discord',
        help: 'Nur developo. Kande vera, irgu povas sendar privata mesaji al la bot sen permislisto.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID di hema kanalo',
        help: 'Kanalo ube la bot sendas proaktiva mesaji (rezulto di cron, memorigi).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nomo di hema kanalo',
        help: 'Montrota nomo por la hema kanalo en registri e rezulto di stando.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permisar omna uzanti di iMessage',
        help: 'Kande vera, omisar la permislisto di BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permisar omna uzanti di Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hema kanalo'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permisar omna uzanti di QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Hema kanalo di QQ',
        help: 'Defalta kanalo o grupo por sendado di cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nomo di hema kanalo di QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token di bot di Slack',
        help: 'Uzar la token di bot de OAuth & Permissions pos instalar vua Slack-app.',
        placeholder: 'Pastez token di bot di Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token di Slack-app',
        help: 'Uzez la tokeno ye nivelo di aplikajo bezonata por Socket Mode.',
        placeholder: 'Pastez la tokeno di Slack-aplikajo.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Permisata ID-i di Slack-uzanti',
        help: 'Rekomendata. ID-i di Slack-uzanti separita per komi.'
      },
      MATTERMOST_URL: {
        label: 'URL di servilo',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-tokeno'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Permisata ID-i di uzanti',
        help: 'Rekomendata. ID-i di Mattermost-uzanti separita per komi.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL di hejmo-servilo',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Aceso-tokeno'
      },
      MATRIX_USER_ID: {
        label: 'ID di bot-uzanto',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Permisata ID-i di Matrix-uzanti',
        help: 'Rekomendata. ID-i di uzanti separita per komi en formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL di Signal-ponto',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL di funcionanta signal-cli REST-ponto.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon-numero',
        help: 'La numero registrita che vua signal-cli ponto.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Permisata Signal-uzanti',
        help: 'Rekomendata. Signal-identifikatori separita per komi.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktivigez WhatsApp-ponto',
        help: 'Fixesas automatale per la baskulilo sube. Ne tushez ol ecepte se vu savas ke vu bezonas ol.'
      },
      WHATSAPP_MODE: {
        label: 'Ponto-rejimo'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Permisata WhatsApp-uzanti',
        help: 'Rekomendata. Telefon-numeri o WhatsApp-ID separita per komi.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Jetono di roboto',
        help: 'Kreez roboto per @BotFather, pose gluez la jetono quan ol donas a vu.',
        placeholder: 'Gluez la jetono di la Telegram-roboto'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permisata identifikivi di Telegram-uzanti',
        help: 'Rekomendata. Numerala identifikivi de @userinfobot, separita per komi. Sen to, irgu povas sendar privata mesaji a vua roboto.'
      },
      TELEGRAM_PROXY: {
        label: 'URL di intermediario',
        help: 'Bezonata nur en reti ube Telegram esas blokita.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Jetono di roboto',
        help: 'Krear aplikaciono en la Discord Developer Portal, adar bot, e ol tide pastar sua tokeno.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Permisita Discord-uzant-ID-i',
        help: 'Rekomendita. Per virgulo separita Discord-uzant-ID-i.'
      }
    },
    unknown: 'Nekonocata',
    hintPendingRestart: 'Rikomencez la pordeyo de la stato-stango por aplikar ca chanjo.',
    hintGatewayStopped: 'Startez la pordeyo de la stato-stango por konektar.',
    credentialsSet: 'Aces-dati definita',
    needsSetup: 'Bezonas konfiguro',
    gatewayStopped: 'Enireyo di mesaji haltigita',
    getCredentials: 'Obtenez vua identigivi',
    openSetupGuide: 'Apertez la guido pri konfigurado',
    required: 'Necesa',
    recommended: 'Rekomendita',
    advanced: count => `Avancita (${count})`,
    noTokenNeeded: 'Ica platformo ne bezonas jetono hike. Uzez la supra guido pri konfigurado, pose aktivez ol infre.',
    enabled: 'Aktivigita',
    disabled: 'Desaktivigita',
    unsavedChanges: 'Ne-konservita chanji',
    saving: 'Konservado...',
    saveChanges: 'Konservez la chanji',
    saved: 'Konservita',
    replaceValue: 'Remplacez la nuna valoro',
    openDocs: 'Apertez la dokumentaro',
    clearField: key => `Vakigez ${key}`,
    enableAria: name => `Aktivigez ${name}`,
    disableAria: name => `Desaktivigez ${name}`,
    platformEnabled: name => `${name} aktivigita`,
    platformDisabled: name => `${name} desaktivigita`,
    restartToApply: 'Ica chanjo efektiveskas pos ristartigo di la retpordeyo.',
    setupSaved: name => `Konfiguro di ${name} konservita`,
    restartToReconnect: 'Nova identig-informi efektiveskas pos ristartigo di la retpordeyo.',
    keyCleared: key => `${key} vakigita`,
    setupUpdated: name => `La konfiguro di ${name} aktualigesis.`,
    failedUpdate: name => `Ne povis aktualigar ${name}`,
    failedSave: name => `Ne povis konservar ${name}`,
    failedClear: key => `Ne povis vakigar ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Serchez webhoki...',
    loading: 'Kargante webhoki...',
    loadFailed: 'Kargado di webhoki faliis.',
    hint: 'Chanji di aboni rikargas varme kande la recevilo funcionas. Aboni desaktivigita refuzas arivanta eventi.',
    empty: 'Ankore nula webhoko-aboni.',
    disabledTitle: 'Webhoko-recevilo desaktivigita.',
    disabledBody:
      'Webhoki esas sua propra pordego-platformo. Aktivigez li hike por aceptar arivanta HTTP-eventi; babilo-kanali bezonesas nur kande abono livras a Telegram, Discord, Slack o altra kanalo.',
    enable: 'Aktivigez webhoki',
    enabling: 'Aktivigante...',
    enableRow: 'Aktivigez',
    disableRow: 'Desaktivigez',
    delete: 'Efacez',
    deleting: 'Efacas...',
    deleted: 'Webhoko efacita',
    deleteTitle: 'Efacar webhoko',
    deleteDescPrefix: 'Ico permanante forigos',
    deleteDescSuffix: '. Ico ne povas esar desfacita.',
    newSubscription: 'Nova abono',
    restarting: 'Pordego ri-startas...',
    restartNeeded:
      'Webhoki esas aktivigita, ma la pordego ankore bezonas ri-startigo ante ke la recevanto povas venar enlinea.',
    restartGateway: 'Ri-startigar pordego',
    restartingGateway: 'Ri-startas...',
    enabledRestarting: 'Webhoki aktivigita; pordego ri-startas...',
    all: '(omna)',
    deliverOnly: 'nur livrar',
    createdTitle: 'Abono kreita',
    createdSecretHint: 'Kopiez la sekreto nun — ol montresas nur unfoye.',
    webhookUrl: 'URL di webhoko',
    secretOnce: 'Sekreto (montrita unfoye)',
    done: 'Facita',
    fieldName: 'Nomo',
    fieldNamePlaceholder: 'p.e. github-push',
    deliverOptions: {
      github_comment: 'Komento en GitHub',
      log: 'Ĵurnalo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-posto'
    },
    subscriptions: (count: number) => `Subskribi (${count})`,
    enabled: (name: string) => `Aktivigita: "${name}"`,
    disabled: (name: string) => `Desaktivigita: "${name}"`,
    deleteFailed: (name: string) => `Fallita deletar "${name}"`,
    toggleFailed: (name: string) => `Fallita aktualizar "${name}"`,
    restartFailed: (detail: string) => `Gateway-restarto fallita${detail}`,
    fieldDescription: 'Deskripto',
    fieldDescriptionPlaceholder: 'Quo iste webhooko faras (opcionale)',
    fieldEvents: 'Eventi',
    fieldEventsPlaceholder: 'per virgulo separita, lasar vacua por omna',
    fieldSkills: 'Habilesi',
    fieldSkillsPlaceholder: 'per virgulo separita abilito-nomi (opcionale)',
    fieldDeliver: 'Liverar ad',
    fieldDeliverOnly: 'Liverar payloada nur',
    fieldPrompt: 'Prompto',
    fieldPromptPlaceholder: 'Instrukti por la agent kande iste webhooko firo (opcionale)',
    nameRequired: 'Nomo necesata',
    create: 'Krear',
    creating: 'Kreante...',
    created: 'Kreatita',
    createFailed: (detail: string) => `Fallita kreatar: ${detail}`,
    copy: 'Kopiar'
  },
  profiles: {
    close: 'Klozar profili',
    nameHint: 'Minuskla literi, cifri, streketi e substreki. Devas komencar per litero o cifro.',
    title: 'Profili',
    search: 'Serchar profili...',
    loading: 'Kargante profili...',
    newProfile: 'Nova profilo',
    allProfiles: 'Omna profili',
    showAllProfiles: 'Montrar omna profili',
    manageProfiles: 'Administrar profili…',
    color: 'Koloro…',
    autoColor: 'Automatika',
    noProfiles: 'Nula profili ankore.',
    selectPrompt: 'Selektez profilo por vidar sua detali.',
    refresh: 'Rikargar profili',
    refreshing: 'Rikargante profili',
    default: 'predeterminita',
    defaultBadge: 'Predeterminita',
    rename: 'Rinomizar',
    deleting: 'Efacante...',
    createDesc: 'Profili esas nedependanta OpenAmer ambienti: separata konfiguro, habilesi, e SOUL.md.',
    nameLabel: 'Nomo',
    cloneFrom: 'Klonar de',
    cloneFromNone: 'Nulo (vakua)',
    cloneFromDesc: 'Kopias konfiguro, habilesi, e SOUL.md de la selektita fonto-profilo.',
    cloneFromDefault: 'Klonar de predefinita',
    cloneFromDefaultDesc: 'Kopiez konfiguro, habilesi, e SOUL.md de vua predefinita profilo.',
    nameRequired: 'Nomo esas necesa.',
    creating: 'Kreante...',
    createAction: 'Kreez profilo',
    renameTitle: 'Rinomizez profilo',
    renameDescPrefix: 'Rinomizado aktualigas la profilo-direktorio e irga envelopo-skripti en',
    renameDescSuffix: '.',
    newNameLabel: 'Nova nomo',
    renaming: 'Rinomizante...',
    created: 'Profilo kreita',
    renamed: 'Profilo rinomizita',
    deleted: 'Profilo efacita',
    setupCopied: 'Preparo-komando kopiita',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Shiftar ad ${name}`,
    actionsFor: name => `Actioni por ${name}`,
    colorFor: name => `Koloro por ${name}`,
    setColor: color => `Stabilar koloro ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'amb',
    renameMenu: 'Renomi…',
    editSoul: 'Redakti SOUL.md…',
    copySetup: 'Kopii instalon',
    copying: 'Kopiante…',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilesi',
    notSet: 'Ne stabilita',
    soulDesc: 'La sistemo-prompto kaj persona instrukcioj integrita en tiu profilo.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `La sistemo-prompto / persona por tiu profilo.
Lasar blanka por konservar la ${mode} defaŭlt.`,
    soulPlaceholderCloned: 'klonita',
    soulPlaceholderEmpty: 'vacua',
    unsavedChanges: 'Nekonservita ŝanĝoj',
    loadingSoul: 'Ŝarĝanta SOUL.md...',
    emptySoul: 'Vacua SOUL.md — komencu skribi la persona...',
    saving: 'Konservanta…',
    saveSoul: 'Konservi SOUL.md',
    deleteTitle: 'Forviŝi profilo?',
    deleteDescPrefix: 'Tio forviŝos ',
    deleteDescMid: ' kaj forviŝos lian ',
    deleteDescSuffix: ' direktorio. Tio ne povas esti revoki.',
    invalidName: hint => `Nevalida nomo. ${hint}`,
    soulSaved: 'SOUL.md konservita',
    failedLoad: 'Malsukcesis ŝarĝi profiloj',
    failedDelete: 'Malsukcesis forviŝi profilo',
    failedCopy: 'Malsukcesis kopii setup-komando',
    failedLoadSoul: 'Malsukcesis ŝarĝi SOUL.md',
    failedSaveSoul: 'Malsukcesis konservi SOUL.md',
    failedCreate: 'Malsukcesis krei profilo',
    failedRename: 'Malsukcesis renomi profilo'
  },
  cron: {
    deliveryLabels: {
      email: 'E-posto',
      local: 'Tio desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Diala',
      weekdays: 'Laborodii',
      weekly: 'Semanala',
      monthly: 'Monatala',
      hourly: 'Horala',
      'every-15-minutes': 'Omna 15 minuti',
      custom: 'Personala'
    },
    scheduleHints: {
      daily: 'Omna dio ye 9:00 AM',
      weekdays: 'De lundio til venerdio ye 9:00 AM',
      weekly: 'Omna lundio ye 9:00 AM',
      monthly: 'Unesma dio di singla monato ye 9:00 AM',
      hourly: 'Ye la komenco di omna horo',
      'every-15-minutes': 'Omna 15 minuti',
      custom: 'Sintaxo Cron o naturala linguo'
    },
    days: {
      '0': 'Sundio',
      '1': 'Lundio',
      '2': 'Mardio',
      '3': 'Merkurdio',
      '4': 'Jovdio',
      '5': 'Venerdio',
      '6': 'Saturdio',
      '7': 'Sundio'
    },
    topOfHour: 'Ye la komenco di singla horo',
    newCron: 'Nova cron',
    emptyDescNew:
      'Programigez prompto por exekutar segun cron-expression. OpenAmer exekutos ol e livros rezultati a la destino quan vu selektos.',
    emptyDescSearch: 'Probez plu larja sercho-demando.',
    emptyTitleNew: 'Ankore nula planigita taski',
    emptyTitleSearch: 'Nula korespondi',
    last: 'Lasta:',
    next: 'Sequanta:',
    noRuns: 'Ankore nula exekuti',
    manage: 'Administrar',
    showRuns: 'Montrar exekuti',
    hideRuns: 'Celar exekuti',
    runHistory: 'Exekuto-historio',
    actionsTitle: 'Agi di cron-tasko',
    blueprints: {
      scheduleIt: 'Planar lo',
      scheduling: 'Planante...',
      scheduled: 'Planita bluprinto',
      loading: 'Loadante bluprinti...',
      failedLoad: 'Ne povis loadar bluprinti',
      emptyTitle: 'Nunka disponas bluprinti',
      emptyDesc: 'Nunka disponas automatizim-bluprinti en ista dorsa servoro.',
      tab: 'Planaroj',
      startFrom: 'Komenci de',
      custom: 'Personala',
      subtitle: 'Pretfarita aŭtomatigoj',
      dialogDesc: 'Plenigi la detalojn kaj horari ĝin.'
    },
    close: 'Fermi cron',
    title: 'Planita laboroj',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Serĉi cron laboroj...',
    loading: 'Ŝarĝanta cron laboroj...',
    states: {
      enabled: 'aktivita',
      scheduled: 'planita',
      running: 'kura',
      paused: 'paŭzita',
      disabled: 'malaktivita',
      error: 'eroro',
      completed: 'kompletita'
    },
    dayFallback: value => `tago ${value}`,
    everyDayAt: time => `Ĉiuj tagoj je ${time}`,
    weekdaysAt: time => `Laboraj tagoj je ${time}`,
    everyDayOfWeekAt: (day, time) => `Ĉiuj ${day} je ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monata je tago ${dayOfMonth} je ${time}`,
    everyHourAt: minute => `Ĉiuj horoj je :${minute}`,
    actionsFor: title => `Agoj por ${title}`,
    resume: 'Rekomenci cron',
    pause: 'Paŭzigi cron',
    resumeTitle: 'Rekomenci',
    pauseTitle: 'Pauzo',
    triggerNow: 'Ekspulzi nun',
    edit: 'Redakti cron',
    deleteTitle: 'Forviŝi cron laboro?',
    deleteDescPrefix: 'Tio forviŝos ',
    deleteDescSuffix: ' permanente. Ĝi haltos ekŝaltigi tuj.',
    deleting: 'Forviŝanta…',
    resumed: 'Cron rekomencita',
    paused: 'Cron paŭzita',
    triggered: 'Cron ekspulzi',
    deleted: 'Cron forigita',
    created: 'Cron kreita',
    updated: 'Cron aktualigita',
    failedLoad: 'Malsukcesis ŝarĝi cron laborojn',
    failedUpdate: 'Malsukcesis aktualigi cron laboron',
    failedTrigger: 'Malsukcesis aktivigi cron laboron',
    failedDelete: 'Malsukcesis forigi cron laboron',
    failedSave: 'Malsukcesis konservi cron laboron',
    editTitle: 'Redakti cron laboron',
    createTitle: 'Nova cron laboro',
    editDesc: 'Aktualigi la horaron, la prompton, aŭ la liveran celon. Ŝanĝoj aplikas en la sekva ekzekuto.',
    createDesc:
      'Horari un prompton por ekzekuti aŭtomate. Uzi cron sintakson aŭ naturan frazon kiel "ĉiuj 15 minutoj".',
    nameLabel: 'Nomo',
    namePlaceholder: 'Matena briefing',
    promptLabel: 'Solicito',
    promptPlaceholder: 'Resumigi mia nelegita Slack filoj kaj retpoŝti al mi la plej altaj 5...',
    frequencyLabel: 'Frekvenco',
    deliverLabel: 'Liveri al',
    deliverNeedsHomeChannel: 'meti un ĉefkanalon unue',
    modelLabel: 'Modelo',
    modelDefault: 'Defaŭlt (globala modelo)',
    customScheduleLabel: 'Propra horaro',
    customPlaceholder: '0 9 * * * o labor-dii je 9h',
    customHint: 'Cron esprimo, aŭ frazoj kiel "ĉiuj horoj" aŭ "semajnoj je 9am".',
    optional: 'Opcio',
    promptRequired: 'Prompto es necesa.',
    promptScheduleRequired: 'Prompto kaj horaro es necesa.',
    scheduleRequired: 'Horaro es necesa.',
    scriptOnlyEditHint: 'Script-sola laboro (neniu AI prompto). Laboro id:',
    saveChanges: 'Konservi ŝanĝojn',
    createAction: 'Krei cron',
    tabs: {
      jobs: 'Taski',
      blueprints: 'Planaroj'
    },
    runOk: 'Oke',
    runFailed: 'Faliis'
  },
  shell: {
    statusbar: {
      openModelPicker: 'Apertar selektilo di modelo',
      modelPinned: 'fixigita da vu; nova babili uzas ca vice la predefinita di Agordi',
      unknown: 'nonesci',
      restart: 'restarti',
      update: 'aktualigar',
      updateInProgress: 'Aktualigo en progreso',
      commitsBehind: (count, branch) => `${count} komito${count === 1 ? '' : 's'} dop ${branch}`,
      desktopVersion: version => `OpenAmer Surtaplo v${version}`,
      backendVersion: version => `Dorsala servilo v${version}`,
      clientLabel: version => `kliento v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fora: ${host}`,
      connectionCloud: host => `Nubo: ${host}`,
      connectionCloudTooltip: host => `Konektita a OpenAmer Nubo ye ${host} · kliktez por administrar`,
      connectionSshTooltip: host => `Konektita per SSH a ${host} · kliktez por administrar`,
      connectionRemoteTooltip: host => `Konektita a fora dorsala servilo ${host} · kliktez por administrar`,
      backendLabel: version => `dorsala servilo v${version}`,
      commit: sha => `komito ${sha}`,
      branch: branch => `brancho ${branch}`,
      closeCommandCenter: 'Klozar Komando-Centro',
      openCommandCenter: 'Apertar Komando-Centro',
      showTerminal: 'Montrar terminalo',
      hideTerminal: 'Celar terminalo',
      gateway: 'Pordego',
      gatewayReady: 'pronta',
      gatewayNeedsSetup: 'bezona agordo',
      gatewayChecking: 'kontrolante',
      gatewayConnecting: 'konektante',
      gatewayOffline: 'senlinea',
      gatewayRestarting: 'ri-startante…',
      gatewayTitle: 'Stando dil infero-pordego OpenAmer',
      agents: 'Agenti',
      closeAgents: 'Klozar agenti',
      openAgents: 'Apertar agenti',
      subagents: count => `${count} subagento${count === 1 ? '' : 's'}`,
      failed: count => `${count} faliis`,
      running: count => `${count} funcionanta`,
      cron: 'Cron',
      openCron: 'Apertar cron-taski',
      webhooks: 'Ret-hokoj',
      openWebhooks: 'Apertar ret-hokoj',
      starmap: 'Memoro-grafo',
      openStarmap: 'Apertar grafo di memoro',
      turnRunning: 'Exekutanta',
      currentTurnElapsed: 'Tempo pasinta di nuna turno',
      contextUsage: 'Uso di kontexto',
      contextUsagePanel: {
        categories: {
          conversation: 'Konversado',
          mcp: 'MCP',
          memory: 'Memoro',
          rules: 'Reguli',
          skills: 'Habilesi',
          subagent_definitions: 'Defini di subagenti',
          system_prompt: 'Prompto di sistemo',
          tool_definitions: 'Defini di utensili'
        },
        empty: 'Ankore nula kontesto-datumi',
        loading: 'Kargante detalo…',
        percentFull: percent => `${percent}% Plena`,
        title: 'Uzo di kontesto',
        tokenSummary: (used, max) => `${used} / ${max} Tokeni`
      },
      openContextUsage: 'Apertar detalo di kontesto-uzo',
      session: 'Sesiono',
      runtimeSessionElapsed: 'Pasinta exekutotempo di sesiono',
      yoloOn:
        'YOLO aktivigita — auto-aprobas danjeroza komandi. Klikez por desaktivigar. Shift+kliko alternas ol globale.',
      yoloOff: 'YOLO desaktivigita — klikez por auto-aprobar danjeroza komandi. Shift+kliko alternas ol globale.',
      modelNone: 'nulo',
      noModel: 'nula modelo',
      switchModel: 'Chanjar modelo',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Kontroloj de fenestro',
    paneControls: 'Kontroloj de panelo',
    appControls: 'Kontroloj de aplikaĵo',
    modelMenu: {
      search: 'Serĉi modelojn',
      noModels: 'Neniuj modeloj trovit',
      editModels: 'Redakti modelojn…',
      refreshModels: 'Refreŝigi modelojn',
      fast: 'Rapida'
    },
    modelOptions: {
      noOptions: 'Neniuj opcioj por tiu modelo',
      options: 'Opcioni',
      thinking: 'Pensanta',
      fast: 'Rapida',
      effort: 'Esforco',
      minimal: 'Minima',
      low: 'Malalta',
      medium: 'Mezo',
      high: 'Alta',
      xhigh: 'Ekstra alta',
      max: 'Maxima',
      ultra: 'Ultra',
      updateFailed: 'Modelo opcio ĝisdatigo malsukcesis',
      fastFailed: 'Rapida modo ĝisdatigo malsukcesis'
    },
    gatewayMenu: {
      gateway: 'Pordego',
      connected: 'Konektita',
      connecting: 'Konektanta',
      offline: 'Senlinea',
      inferenceReady: 'Inferenco preta',
      inferenceNotReady: 'Inferenco ne preta',
      checkingInference: 'Kontrolanta inferenco',
      disconnected: 'Konektita malfek',
      openSystem: 'Aperi la sisteman panelon',
      connection: label => `Konekto: ${label}`,
      recentActivity: 'Lasta aktivaĵo',
      viewAllLogs: 'Vidi ĉiuj protokoloj →',
      messagingPlatforms: 'Messagaj platformoj'
    },
    approvalMode: {
      title: 'Aproba modo',
      ariaLabel: mode => `Aproba modo: ${mode}`,
      manual: 'Manuala',
      manualDescription: 'Demandi antaŭ agoj kiuj bezonas aprobon',
      smart: 'Inteligenta',
      smartDescription: 'Aŭtomate taksadi agoj kaj demandi kiam bezonata',
      off: 'Malŝaltita',
      offDescription: 'Ruli sen aproba demando'
    }
  },
  rightSidebar: {
    aria: 'Dextra flankopanelo',
    panelsAria: 'Dextra flankopaneli',
    files: 'Dosier-sistemo',
    terminal: 'Terminalo',
    noFolderSelected: 'Nula dosierujo selektita',
    changeCwdTitle: 'Chanjar laborala dosierujo',
    remotePickerTitle: 'Selektez distanta dosierujo',
    remotePickerDescription: 'Navegar dosieruji en la konektita backend.',
    remotePickerSelect: 'Selektez dosierujo',
    openFolder: 'Apertar dosierujo',
    refreshTree: 'Aktualigar arboro',
    collapseAll: 'Faldar omna dosieruji',
    previewUnavailable: 'Previdado ne disponebla',
    noProjectTitle: 'Nula projeto',
    noProjectBody: 'Apertar projeto por navegar sua dosieri e revizar chanji.',
    noProjectOpen: 'Nula projeto apertita',
    noDiffs: 'Nula diferi',
    unreadableTitle: 'Nelektebla',
    folderTip: cwd => `${cwd} — kliktar por chanjar dosierujo`,
    couldNotPreview: path => `Ne povis previdar ${path}`,
    unreadableBody: error => `Ne povis lektar ca dosierujo (${error}).`,
    emptyTitle: 'Vakua',
    emptyBody: 'Ca dosierujo esas vakua.',
    treeErrorTitle: 'Eroro di arboro',
    treeErrorBody: 'La arboro di faili renkontris eroro dum la montro di ca dosierujo.',
    tryAgain: 'Probez itere',
    loadingTree: 'Kargante arboro di faili',
    loadingFiles: 'Karganta faili',
    terminalHide: 'Celar terminalo',
    terminalsAria: 'Terminali',
    terminalNew: 'Nova terminalo',
    terminalCloseOthers: 'Klozar altri',
    terminalCloseAll: 'Klozar omni',
    addToChat: 'Adjuntar a babilo'
  },
  assistant: {
    approval: {
      gatewayDisconnected: 'OpenAmer-pordego ne esas konektita',
      sendFailed: 'Ne povis sendar aprobo-respondo',
      run: 'Exekutar',
      command: 'Komando',
      moreOptions: 'Plusa aprobo-opcioni',
      allowSession: 'Permisar ca sesiono',
      alwaysAllowMenu: 'Sempre permisar…',
      jumpToApproval: 'Aprobo necesa',
      reject: 'Rejektar',
      alwaysTitle: 'Sempre permisar ca komando?',
      alwaysAllow: 'Sempre permisar',
      alwaysDescription: pattern =>
        `Ico adjuntas la shablono “${pattern}” a vua permananta permislisto (~/.openamer/config.yaml). OpenAmer ne demandos ankore pri komandi quale ica — en ca sesiono o en irga futura.`
    },
    clarify: {
      notReady: 'Klarigo-demando ne esas ankore pronta',
      gatewayDisconnected: 'OpenAmer-pordego ne esas konektita',
      sendFailed: 'Ne povis sendar klarigo-respondo',
      loadingQuestion: 'Kargante questiono…',
      other: 'Altra (skribez vua respondo)',
      placeholder: 'Skribez vua respondo…',
      skip: 'Omisar',
      skipped: 'Omisita',
      continueLabel: 'Durigar',
      lateAnswer: (question, choice) => `Pri: "${question}" — mea respondo: ${choice}`,
      lateAnswerTip: 'Skisar ca respondo kom sequanta mesajo',
      lateAnswerHint: 'Ca prompto ne plu vartas. Selektez opciono por skisar ol kom sequanta mesajo.'
    },
    tool: {
      titles: {
        session_search_recall: {
          done: 'Serchis en historio di sesiono',
          pending: 'Serchanta en historio di sesiono',
          pendingAction: 'Serchanta'
        },
        terminal: {
          done: 'Exekutis komando',
          pending: 'Exekutanta komando',
          pendingAction: 'Exekutanta'
        },
        todo: {
          done: 'Aktualigis taski',
          pending: 'Aktualiganta taski',
          pendingAction: 'Aktualiganta'
        },
        vision_analyze: {
          done: 'Analizis imajo',
          pending: 'Analizanta imajo',
          pendingAction: 'Analizanta'
        },
        web_extract: {
          done: 'Lektis retpagino',
          pending: 'Lektanta retpagino',
          pendingAction: 'Lektanta'
        },
        web_search: {
          done: 'Serchis en la reto',
          pending: 'Serchanta en la reto',
          pendingAction: 'Serchanta'
        },
        write_file: {
          done: 'Redaktis dosiero',
          pending: 'Redaktanta dosiero',
          pendingAction: 'Redaktado'
        },
        browser_fill: {
          pendingAction: 'Plenigado',
          done: 'Plenigis formulario-kampo',
          pending: 'Plenigas formulario-kampo'
        },
        browser_navigate: {
          done: 'Pagino apertita',
          pending: 'Apertado di pagino',
          pendingAction: 'Apertado'
        },
        browser_snapshot: {
          done: 'Kaptita pagino-snapshoto',
          pending: 'Kaptado di pagino-snapshoto',
          pendingAction: 'Kaptado'
        },
        browser_take_screenshot: {
          done: 'Kaptita ekranokapturo',
          pending: 'Kaptado di ekranokapturo',
          pendingAction: 'Kaptado'
        },
        browser_type: {
          done: 'Tipita sur pagino',
          pending: 'Tipado sur pagino',
          pendingAction: 'Tipado'
        },
        clarify: {
          done: 'Demandita questiono',
          pending: 'Demandado di questiono',
          pendingAction: 'Demandado'
        },
        cronjob: {
          done: 'Cron laboro',
          pending: 'Planigado di cron laboro',
          pendingAction: 'Planigado'
        },
        edit_file: {
          done: 'Redaktita failo',
          pending: 'Redaktado di dosiero',
          pendingAction: 'Redaktado'
        },
        execute_code: {
          done: 'Exekutis kodon',
          pending: 'Skriptado',
          pendingAction: 'Skriptado'
        },
        image_generate: {
          done: 'Generis imajon',
          pending: 'Generado di imajo',
          pendingAction: 'Generado'
        },
        list_files: {
          done: 'Listis dosierin',
          pending: 'Listado di dosieri',
          pendingAction: 'Listado'
        },
        patch: {
          done: 'Patchis dosieron',
          pending: 'Patchado di dosiero',
          pendingAction: 'Patchado'
        },
        read_file: {
          done: 'Lektis dosieron',
          pending: 'Lektado di dosiero',
          pendingAction: 'Lektado'
        },
        search_files: {
          done: 'Serchis dosierin',
          pending: 'Serchado di dosieri',
          pendingAction: 'Serchado'
        },
        browser_click: {
          done: 'Klikis pagin-elemento',
          pending: 'Klikas pagin-elemento',
          pendingAction: 'Klikas'
        }
      },
      code: 'Kodo',
      copyCode: 'Kopiar kodo',
      renderingImage: 'Rendado di imajo',
      copyOutput: 'Kopiar ekiro',
      copyCommand: 'Kopiar komando',
      copyContent: 'Kopiar kontenajo',
      copyUrl: 'Kopiar URL',
      copyResults: 'Kopiar rezulti',
      copyQuery: 'Kopiar demando',
      copyFile: 'Kopiar arkivo',
      copyPath: 'Kopiar voyo',
      outputAlt: 'Ekiro di utensilo',
      rawResponse: 'Kruda respondo',
      copyActivity: 'Kopiar agado',
      recoveredOne: 'Rikoverita pos 1 faliinta paŝo',
      recoveredMany: count => `Rikoverita pos ${count} faliinta paŝi`,
      failedOne: '1 paŝo faliis',
      failedMany: count => `${count} paŝi faliis`,
      statusRunning: 'Exekutanta',
      statusError: 'Eroro',
      statusRecovered: 'Rikoverita',
      statusDone: 'Finita',
      actions: {
        read: 'Lektita',
        reading: 'Lektanta',
        opened: 'Apertita',
        opening: 'Apertante',
        failedToOpen: 'Faliis apertar',
        searched: 'Serchis',
        searching: 'Serchante',
        ran: 'Exekutis',
        running: 'Exekutante',
        ranCode: 'Exekutis kodo',
        runningCode: 'Skriptante'
      },
      prefixes: {
        browser: 'Navegilo',
        web: 'Reto'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Exekutas ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Exekutas ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Karganta sesiono',
      showEarlier: 'Montrez plu frua mesaji',
      loadingResponse: 'OpenAmer kargas responson',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensanta',
      today: time => `Hodie, ${time}`,
      yesterday: time => `Hiere, ${time}`,
      copy: 'Kopiar',
      refresh: 'Rifreshigar',
      moreActions: 'Plusa agi',
      branchNewChat: 'Krear brancho en nova konverso',
      dismissError: 'Ignorar eroro',
      readAloudFailed: 'Lektar laute faliis',
      preparingAudio: 'Preparante audio...',
      stopReading: 'Cesez lektar',
      readAloud: 'Lektar laute',
      editMessage: 'Redaktar mesajo',
      expandMessage: 'Expansar mesajo',
      scrollToBottom: 'Rular a la fondo',
      stop: 'Cesar',
      restorePrevious: 'Restaurar antea kontrol-punto',
      restoreCheckpoint: 'Restaurar kontrol-punto',
      restoreFromHere: 'Restaurar kontrol-punto — riexekutar de ca prompto',
      restoreTitle: 'Restaurar a ca punto di kontrolo?',
      restoreBody: 'Omno pos ca prompto esas removata de la konverso, e la prompto rilansesas de hike.',
      restoreConfirm: 'Restaurar e rilansar',
      restoreNext: 'Restaurar la sequanta punto di kontrolo',
      goForward: 'Irar adavane',
      sendEdited: 'Sendar redaktita mesajo',
      attachingFile: 'Atachante…'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-pordego ne esas konektita',
    sudoSendFailed: 'Ne povis sendar sudo-pasvorto',
    secretSendFailed: 'Ne povis sendar sekreto',
    sudoTitle: 'Pasvorto di administranto',
    sudoDesc:
      'OpenAmer bezonas vua sudo-pasvorto por exekutar privilejizita komando. Ol sendesas nur a vua lokala agento.',
    sudoPlaceholder: 'sudo-pasvorto',
    secretTitle: 'Sekreto bezonata',
    secretDesc: 'OpenAmer bezonas legitimilo por kontinuar.',
    secretPlaceholder: 'sekreto-valoro'
  },
  desktop: {
    audioReadFailed: 'Ne povis lektar registragita audio',
    sessionUnavailable: 'Sesiono ne disponebla',
    createSessionFailed: 'Ne povis krear nova sesiono',
    promptFailed: 'Prompto faliis',
    providerCredentialRequired: 'Adjuntez legitimilo di provizanto ante sendar vua unesma mesajo.',
    emptySlashCommand: 'vakua slash-komando',
    desktopCommands: 'Surtabla komandi',
    yoloArmed: 'YOLO armizita por ca babilo',
    yoloOff: 'YOLO desaktiva',
    yoloToggleFailed: 'Ne povis baskuligar YOLO',
    unknownProfile: 'Nekonocata profilo',
    setProfileFailed: 'Falis agordar profilo',
    sttDisabled: 'Parolado a texto esas desaktivita en agordi.',
    stopFailed: 'Falis haltar',
    regenerateFailed: 'Rigenero falis',
    editFailed: 'Redakto falis',
    resumeFailed: 'Rikontinuo falis',
    resumeStrandedTitle: 'Ne povis kargar ca sesiono',
    resumeStrandedBody:
      'La konekto a ca sesiono falis e automatika riprobi rezignis. Kontrolez ke la pordego funcionas, e pose probez itere.',
    resumeRetry: 'Riprobez',
    nothingToBranch: 'Nulo por branchar',
    branchNeedsChat: 'Komencar o rikontinuar babilo ante branchar.',
    sessionBusy: 'Sesiono okupata',
    branchStopCurrent: 'Haltar la nuna turno ante branchar ca babilo.',
    branchNoText: 'Ca mesajo ne havas texto de qua branchar.',
    branchFailed: 'Branchado falis',
    deleteFailed: 'Efacado falis',
    archived: 'Arkivigita',
    archiveFailed: 'Arkivigo falis',
    noClipboardImage: 'Nula imajo trovita en klipbordo',
    clipboardPasteFailed: 'Klipborda pasto faliis',
    dropFiles: 'Depozar dosieri',
    handoff: {
      pickPlatform: 'Selektez destino',
      timedOut: 'Tempolimito atingesis vartante la pordego. Kad `openamer gateway` funcionas?',
      success: platform => `Transdonita a ${platform}. Riprenez hike omnatempe.`,
      systemNote: platform => `↻ Transdonita a ${platform} — riprenez hike omnatempe.`,
      failed: error => `Transdono falis: ${error}`
    },
    skillCommandsAvailable: count => `${count} komandi di habileso disponebla.`,
    warningLine: message => `averto: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} por ica sesiono`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profilo: ${current}. Uzez /profile <nom> o la selektilo "Nova sesiono" por komencar babilo en altra profilo.`,
    noProfileNamed: (target, available) => `Ne existas profilo nomizita "${target}". Disponebla: ${available}`,
    newChatsProfile: name => `Nova babili uzos profilo ${name}.`,
    branchTitle: n => `Esbosajo: Brancho #${n}`,
    cwdChangeFailed: 'Chanjo di laborala dosierujo faliis.',
    cwdStagedTitle: 'Laborala dosierujo preparita.',
    cwdStagedMessage:
      'Rikomencz la dopala servado di la surtablo por aplikar chanji di laborala dosierujo a ca aktiva sesiono.',
    modelSwitchFailed: 'Chanjo di modelo faliis.',
    sessionExported: 'Sesiono exportita.',
    sessionExportFailed: 'Ne povis exportar la sesiono.',
    imageSaved: 'Imajo konservita.',
    downloadStarted: 'Deskargo komencita',
    restartToUseSaveImage: 'Rilansez OpenAmer Desktop por uzar Spensar Imajo.',
    restartToSaveImages: 'Rilansez OpenAmer Desktop por spensar imaji',
    imageDownloadFailed: 'Deskargo di imajo faliis',
    openImage: 'Apertar imajo',
    downloadImage: 'Deskargar imajo',
    savingImage: 'Spensante imajo',
    imagePreviewFailed: 'Previdado di imajo faliis',
    imageAttach: 'Atachar imajo',
    imageWriteFailed: 'Faliis skribar imajo a disko.',
    imageAttachFailed: 'Atacho di imajo faliis',
    attachImages: 'Atachar imaji',
    clipboard: 'Paper-monujo'
  },
  errors: {
    genericFailure: 'Ulto iris male',
    boundaryTitle: "Ulto ruptesis en l'interfacilo",
    boundaryDesc: 'La vido renkontris neexpektita eroro. Vua chati e parametri esas sekura.',
    reloadWindow: 'Rikargar fenestro',
    openLogs: 'Apertar registri'
  },
  ui: {
    search: {
      clear: 'Klarigar sercho'
    },
    pagination: {
      label: 'paginizado',
      previous: 'Antea',
      previousAria: 'Irez a la antea pagino',
      next: 'Sequanta',
      nextAria: 'Irez a la sequanta pagino'
    },
    sidebar: {
      title: 'Flankpanelo',
      description: 'Montras la mobila flankpanelo.',
      toggle: 'Baskuligar flankpanelo'
    }
  },
  artifacts: {
    search: 'Serchar artefakti...',
    refresh: 'Renovar artefakti',
    refreshing: 'Renovante artefakti',
    indexing: 'Indexante artefakti de recente sesioni',
    tabAll: 'Omna',
    tabImages: 'Imaji',
    tabLinks: 'Linki',
    noArtifactsTitle: 'Nunka trovi artefakti',
    noArtifactsDesc: 'Generita imaji e file-outputi aparas aqui, dum sesioni produktas li.',
    failedLoad: 'Artefakti ne povis loadar',
    openFailed: 'Ne povis aperir',
    itemsImage: 'imaji',
    itemsLink: 'linki',
    itemsGeneric: 'eri',
    zero: '0',
    colTitleLink: 'Titulo del linko',
    colTitleFile: 'Nomo',
    colTitleDefault: 'Titulo / nomo',
    colLocationLink: 'URL',
    colLocationFile: 'Kamino',
    colLocationDefault: 'Loco',
    colSession: 'Sesiono',
    kindImage: 'imajo',
    kindFile: 'filo',
    kindLink: 'linko',
    chat: 'Diskusio',
    copyUrl: 'Kopiar URL',
    copyPath: 'Kopiar kamino',
    tabFiles: 'Dosieroj',
    itemsFile: 'dosieroj',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Iri al ${itemLabel} paĝo ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesiono',
      skills: 'Kapabilitaji',
      messaging: 'Mesagaji',
      artifacts: 'Artefakti'
    },
    searchAria: 'Serĉi sesiojn',
    searchPlaceholder: 'Serĉi sesiojn…',
    clearSearch: 'Malplenigi serĉon',
    noMatch: query => `Neniun sesiojn kongruas “${query}”.`,
    results: 'Rezulti',
    pinned: 'Fiksita',
    sessions: 'Sesioni',
    cronJobs: 'Cron laboroj',
    groupAriaGrouped: 'Montri sesiojn kiel unu listo',
    groupAriaUngrouped: 'Grupigi sesiojn laŭ laborspaco',
    showProjects: 'Montri projektojn',
    showSessions: 'Montri sesiojn',
    groupTitleGrouped: 'Malgrupigi sesiojn',
    groupTitleUngrouped: 'Grupigi laŭ laborspaco',
    allPinned: 'Ĉio ĉi tie estas fiksita. Malfiksu konversacion por montri ĝin en lastaj.',
    shiftClickHint: 'Shift-klaki konversacion por fiksi',
    noWorkspace: 'Neniu laborspaco',
    noProject: 'Neniu projekto',
    projectEmpty: 'Neniu sesio ankoraŭ',
    noSessions: 'Neniu sesio ankoraŭ',
    projects: {
      sectionLabel: 'Projektoj',
      newButton: 'Nova projekto',
      createTitle: 'Nova projekto',
      createDesc: 'Nomi laborspaco kaj aldoni unu aŭ pli dosieroj.',
      renameTitle: 'Renomi projekto',
      addFolderTitle: 'Aldoni dosierujo',
      namePlaceholder: 'ekz. Skunkworks',
      foldersLabel: 'Dosierujaj',
      ideaLabel: 'Ideo',
      ideaPlaceholder: 'Kio estas tiu projekto? (konservita en IDEA.md)',
      ideaGenerate: 'Generi ideon',
      ideaGenerating: 'Generante…',
      ideaShuffle: 'Miksar ŝablonoj',
      noFolders: 'Neniun dosierujon aldonita ankoraŭ.',
      addFolder: 'Aldoni dosierujo',
      primaryBadge: 'primara',
      removeFolder: 'Forigi',
      create: 'Krei',
      menu: 'Projekto agoj',
      menuRename: 'Renomi',
      menuAppearance: 'Apareno',
      noColor: 'Neniun koloron',
      menuAddFolder: 'Aldoni dosierujo',
      menuSetActive: 'Stati aktiva',
      menuDelete: 'Forigi',
      reveal: 'Montri en dosierujo',
      copyPath: 'Kopii vojo',
      removeFromSidebar: 'Kaŝi de flankpanelo',
      createFailed: 'Ne povis krei projekto',
      staleBackend:
        'Aktualizi la OpenAmer retajn servoj por krei projekto — via retajn servoj estas pli malnova ol tiu ĉi labortabla aplikaĵo (Agordoj → Ĝisdatigoj → Retaj servoj).',
      deleteConfirm:
        'Tio forigas la konservitan projekto de OpenAmer. Dosieroj, git-repozitorioj, kaj laborarboj restas neŝanĝitaj.',
      startWork: 'Nova laborarbo',
      newWorktreeTitle: 'Nova laborarbo',
      newWorktreeDesc: 'Nomi la branĉon por tiu laborarbo.',
      branchPlaceholder: 'ekz. mia-funkcio',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Serĉi branĉojn…',
      baseBranchNone: 'Neniun branĉojn trovit',
      startWorkFailed: 'Ne povis krei laborarbo',
      convertBranch: 'Konverti branĉon…',
      convertBranchTitle: 'Konverti branĉon',
      convertBranchDesc: 'Malfermi kontrolitaj branĉoj, aŭ krei laborarbo por libera branĉo.',
      convertBranchPlaceholder: 'Serĉi branĉojn…',
      convertBranchInstead: 'Konverti ekzistanta branĉon',
      branchOpenExisting: 'malfermi',
      branchSwitchHome: 'ŝanĝi hejmo',
      branchCreateWorktree: 'nova laborarbo',
      branchesLoading: 'Ŝarĝante branĉojn…',
      noBranches: 'Neniun branĉojn trovit',
      removeWorktree: 'Forigi laborarbo',
      removeWorktreeFailed: 'Ne povis forigi laborarbo (nekommititaj ŝanĝoj?)',
      removeWorktreeConfirm:
        'Forigi ĝin de git (forigas la laborarbo dosierujo; la branĉo restas), aŭ simple kaŝi la lane de flankpanelo kaj lasi laborarbo sur disko.',
      removeWorktreeDirty:
        'Tiu laborarbo havas nekommitita ŝanĝoj. Forigi per forto (forigas tiujn ŝanĝojn), aŭ simple kaŝi la lane kaj teni ĝin sur disko.',
      forceRemove: 'Forigi per forto',
      enter: label => `Malfermi ${label}`,
      reorder: label => `Reordigi ${label}`,
      toggle: label => `Baskuligi ${label} sesioj`,
      back: 'Ĉiuj projektoj'
    },
    newSessionIn: label => `Nova sesio en ${label}`,
    showMoreIn: (count, label) => `Montri ${count} pli en ${label}`,
    loading: 'Ŝarĝante…',
    loadMore: 'Ŝarĝi pli',
    loadCount: step => `Ŝarĝi ${step} pli`,
    row: {
      pin: 'Fiksar',
      unpin: 'Malfiksar',
      copyId: 'Kopii ID',
      export: 'Exportar',
      branchFrom: 'Brancho',
      rename: 'Rinomizar',
      archive: 'Arkivar',
      newWindow: 'Nova fenestro',
      hideTabBar: 'Celar baro di tabi',
      openInNewTab: 'Apertar en nova tabo',
      openInSplit: 'Apertar en dividita vido',
      copyIdFailed: 'Ne povis kopiar ID di sesiono',
      actionsFor: title => `Akcioni por ${title}`,
      sessionActions: 'Akcioni di sesiono',
      sessionRunning: 'Sesiono funcionanta',
      needsInput: 'Bezonas vua inputo',
      waitingForAnswer: 'Attendanta vua respondo',
      finishedUnread: 'Finita — ne-legita',
      backgroundRunning: 'Fono-tasko kurantas',
      handoffOrigin: platform => `Tradonita de ${platform}`,
      ownedByProfile: profile => `Profilo: ${profile}`,
      renamed: 'Renomita',
      renameFailed: 'Renomigo fallis',
      renameTitle: 'Renomiga sessiono',
      renameDesc: 'Donu a rememorabla titulo a iste chato. Lasu vaka por purigar.',
      untitledPlaceholder: 'Sen-titula sessiono',
      untitledChat: id => `Chato ${id}`,
      ageNow: 'nunc',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Plu frue odie',
      yesterday: 'Hier',
      thisWeek: 'Plu frue iste semano',
      lastWeek: 'Pasinta semano',
      thisMonth: 'Plu frue iste mondo'
    }
  },
  common: {
    apply: 'Aplika',
    back: 'Reiru',
    save: 'Konservar',
    saving: 'Konservanta…',
    cancel: 'Nuligar',
    change: 'Changar',
    choose: 'Elektar',
    clear: 'Klarigar',
    close: 'Kludar',
    collapse: 'Kolapsar',
    confirm: 'Konfirmar',
    connect: 'Konektar',
    connecting: 'Konektanta',
    continue: 'Continuar',
    copied: 'Kopiita',
    copy: 'Kopiar',
    copyFailed: 'Kopio misigis',
    delete: 'Deletar',
    docs: 'Dokumi',
    done: 'Finit',
    error: 'Eraro',
    expand: 'Etendi',
    failed: 'Fiasko',
    formatJson: 'Formati JSON',
    free: 'Libera',
    loading: 'Ŝarĝado…',
    notSet: 'Ne difinita',
    refresh: 'Rafreŝi',
    remove: 'Forigi',
    replace: 'Inlocar',
    retry: 'Reprovi',
    run: 'Lanci',
    send: 'Sendir',
    set: 'Difinar',
    skip: 'Saltar',
    update: 'Actualizar',
    tryHint: term => `Provi “${term}”`,
    on: 'Marŝe',
    off: 'Ne marŝe'
  },
  fileMenu: {
    revealFinder: 'Montrar en Finder',
    revealExplorer: 'Montrar en dosier-esplorilo',
    revealFileManager: 'Malfermar enhavantan dosierujon',
    revealInSidebar: 'Montrar en dosier-arbo',
    copyPath: 'Kopiar voyo',
    copyRelativePath: 'Kopiar relativan voyo',
    rename: 'Renomar…',
    delete: 'Deletar',
    renameTitle: 'Renomar',
    renameLabel: 'Nova nomo',
    deleteTitle: name => `Deletar ${name}?`,
    deleteBody: 'Ol estos movita al la Korbo — vu povas restarar ol de tie.',
    pathCopied: 'Voyo kopiita'
  },
  boot: {
    ready: 'OpenAmer Desktopo estas preta',
    desktopBootFailedWithMessage: message => `Desktopo starto misigis: ${message}`,
    steps: {
      connectingGateway: 'Konektanta viva desktopo pordo',
      loadingSettings: 'Ŝarganta OpenAmer agordoj',
      loadingSessions: 'Ŝarganta lastaj sesioj',
      startingDesktopConnection: 'Komencanta desktopo konektado',
      startingOpenAmerDesktop: 'Komencanta OpenAmer Desktopo…'
    },
    errors: {
      backgroundExited: 'OpenAmer fona procezo eliris.',
      backgroundExitedDuringStartup: 'OpenAmer fonproceso foriris dum startado.',
      backendStopped: 'Posterio haltis',
      desktopBootFailed: 'Oficejo startado misigis',
      gatewayConnectionLost: 'Perdis koneko al la portalo',
      gatewaySignInRequired: 'Portalo ensaluto necesas',
      ipcBridgeUnavailable: 'Oficejo IPC ponto ne haveblas.'
    },
    failure: {
      title: 'OpenAmer ne povis komenci',
      description:
        'La fonportalo ne aperis. Provez unu el la recupera paoli ci-sube. Nulo chi forigas via babiladi o agordi.',
      remoteTitle: 'Distanca portalo ensaluto necesas',
      remoteDescription:
        'Vua distanca portalo sesio esigis. Ensalutu denove por reconectar. Nulo chi forigas via babiladi o agordi.',
      retry: 'Reprovez',
      repairInstall: 'Repara instalado',
      useLocalGateway: 'Uzu loka portalo',
      gatewaySettings: 'Portalo agordi',
      back: 'Retro',
      openLogs: 'Uvri logi',
      repairHint: 'Repara re-ezektas la instalilo e povas prendar kelka minuti sur nova machino.',
      remoteSignInHint: signInLabel =>
        `Ensigas el la konservita distanca navigilo sesio, po uvras ${signInLabel}. Uzu loka portalo por switchar al la inkludita posterio vice.`,
      signOutAndSignIn: 'Ensigu & ensalutu',
      remoteFailureHint: 'Cheku la portalo URL e ensaluto sub Portalo agordi, o switchu al la loka portalo.',
      hideRecentLogs: 'Kaŝu recenajn registrojn',
      showRecentLogs: 'Montru recenajn registrojn',
      signedInTitle: 'Ensalutita',
      signedInMessage: 'Rekonekta al la distanca pordo…',
      signInIncompleteTitle: 'Ensaluto nekompleta',
      signInIncompleteMessage: 'La ensaluta fenestro fermiĝis antaŭ ol la autentiko finiĝis.',
      signInFailed: 'Ensaluto malsukcesis',
      signInToRemoteGateway: 'Ensalutu al distanca pordo',
      signInWithProvider: provider => `Ensalutu kun ${provider}`,
      identityProvider: 'via identiga provizanto'
    }
  },
  notifications: {
    region: 'Averti',
    hide: 'Kaŝi',
    show: 'Montri',
    more: count => `${count} plu ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Nuligi ĉion',
    dismiss: 'Forigi averton',
    details: 'Detalioj',
    copyDetail: 'Kopii detalon',
    copyDetailFailed: 'Ne povis kopii averta detalon',
    backendOutOfDateTitle: 'Postservilo malaktuala',
    backendOutOfDateMessage:
      'Vua OpenAmer backendo esas plu olda kam cisa desktope konstruo e ne povas funktionesar korekte. Actualizez por alinezar oli.',
    installMethodUnsupportedTitle: 'Ne-subtenata instalo-metodo',
    updateOpenAmer: 'Actualizez OpenAmer',
    updateReadyTitle: 'Actualizo preta',
    updateReadyMessage: count => `${count} nova chango${count === 1 ? '' : 's'} disponebla.`,
    seeWhatsNew: 'Videz quo esas nova',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT bezonas ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rektezis la API clave (401).',
      gatewayAuthFailed: 'Gateveya autentifikado misyesis — kontrolez vua API_SERVER_KEY.',
      methodNotAllowed:
        'La desktope backendo rektezis ca peticiono (405 Metodo Ne Permesata). Provez rekomencar OpenAmer Desktop.',
      microphonePermission: 'Mikrofona permeso esis neakordita.',
      openaiRejectedApiKey: 'OpenAI rektezis la API clave.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rektezis la API clave (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS bezonas VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurez parol-o-teksto por usar voca modo.',
      couldNotStartSession: 'Ne povis komencar voca sesiono',
      microphoneAccessDenied: 'Mikrofona aceso neakordita.',
      microphoneConstraintsUnsupported: 'Mikrofona limigoj ne esas subtenata da cisa aparato.',
      microphoneFailed: 'Mikrofono misyesis',
      microphoneInUse: 'Mikrofono esas jam uzata da altra apliko.',
      microphonePermissionDenied: 'Mikrofona permeso esis neakordita.',
      microphoneStartFailed: 'Ne povis komencar mikrofona registrado.',
      microphoneUnsupported: 'Cisa runtime ne suportas mikrofona registrado.',
      noMicrophone: 'Neniu mikrofono esis trovita.',
      noSpeechDetected: 'Neniu parolado detektita',
      playbackFailed: 'Voca reproduktado misis',
      recordingFailed: 'Voca registrado misis',
      transcriptionFailed: 'Voca transkripto misis',
      transcriptionUnavailable: 'Voca transkripto ne esas disponibla ankor.',
      tryRecordingAgain: 'Provezu registrar denove.',
      unavailable: 'Voco nehavebla'
    },
    native: {
      approvalTitle: 'Aprobeso necesa',
      approveAction: 'Aprobar',
      rejectAction: 'Rejektar',
      inputTitle: 'Enigo necesa',
      inputBody: 'OpenAmer atendas vian respondon.',
      turnDoneTitle: 'OpenAmer finis',
      turnDoneBody: 'La respondo esas preta.',
      turnErrorTitle: 'Turo misis',
      backgroundDoneTitle: 'Fona tasko finita',
      backgroundFailedTitle: 'Fona tasko misfunkcis',
      creditsTitle: 'Krediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Program-rendado aktiva — distanca displeyo detektita (${reason}). GPU-akceleso dezaktivita por prevenir tremado.`
  },
  billingBlock: {
    titleOpenamer: 'Sen OpenAmer krediti',
    titleProvider: provider => `Sen krediti — ${provider}`,
    fallbackMessage: 'Vua konto ne havas krediti. Adicionez krediti por continuar.',
    openBilling: 'Malfermez fakturadon',
    addCredits: 'Adicionez krediti',
    dismiss: 'Forjez'
  },
  titlebar: {
    hideSidebar: 'Kaŝez laterpanelo',
    showSidebar: 'Montr ez laterpanelo',
    search: 'Serchez',
    searchTitle: 'Serchez sessioni, vidi, e agi',
    swapSidebarSides: 'Interŝanĝez laterpanel-lati',
    swapSidebarSidesTitle: 'Interŝanĝez la sessioni e dosier-esplorator lateri',
    hideRightSidebar: 'Kaŝez dextra laterpanelo',
    showRightSidebar: 'Montr ez dextra laterpanelo',
    muteHaptics: 'Silentez aptik-sentojn',
    unmuteHaptics: 'Reaktiv ez aptik-sentojn',
    openSettings: 'Malfermez agordoj',
    openStarmap: 'Malfermi memora grafeo',
    openKeybinds: 'Klaviera mallongigoj',
    layoutEditor: 'Aranja redaktisto',
    layoutEditorTitle: 'Aranja redaktisto — ⌘-klako resetas la aranjon',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Klozar'
  },
  keybinds: {
    title: 'Klaviera mallongigoj',
    subtitle: open => `Klaku mallongigon por re-ligi ĝin · ${open} re-malfermas ĉi tiun panelen.`,
    search: 'Serĉi mallongigojn…',
    rebind: 'Re-ligi',
    reset: 'Resetar al difalta',
    resetAll: 'Resetar ĉion',
    pressKey: 'Premu klavon…',
    set: 'Agordi',
    conflictWith: label => `Anke ligita al “${label}”`,
    categories: {
      composer: 'Komponisto',
      profiles: 'Profiloj',
      session: 'Sesio',
      navigation: 'Navigado',
      view: 'Vido'
    },
    actions: {
      'keybinds.openPanel': 'Malfermi klaviera mallongigoj',
      'nav.commandPalette': 'Malfermi komanda paleto',
      'nav.commandCenter': 'Malfermu komando-centro',
      'nav.settings': 'Malfermu agordoj',
      'nav.profiles': 'Malfermu profili',
      'nav.skills': 'Malfermu kapablesi',
      'nav.messaging': 'Malfermu mesajado',
      'nav.artifacts': 'Malfermu artefakti',
      'nav.cron': 'Malfermu planita taski',
      'nav.agents': 'Malfermu agenti',
      'session.new': 'Nova sesio',
      'session.newTab': 'Nova sesio-lingueto',
      'session.newWindow': 'Nova fenestro',
      'session.next': 'Proxima sesio',
      'session.prev': 'Precedenta sesio',
      'session.slot.1': 'Comutu a lasta sesio 1',
      'session.slot.2': 'Comutu a lasta sesio 2',
      'session.slot.3': 'Comutu a lasta sesio 3',
      'session.slot.4': 'Comutu a lasta sesio 4',
      'session.slot.5': 'Comutu a lasta sesio 5',
      'session.slot.6': 'Comutu a lasta sesio 6',
      'session.slot.7': 'Comutu a lasta sesio 7',
      'session.slot.8': 'Switcho a recenta sesiono 8',
      'session.slot.9': 'Switcho a recenta sesiono 9',
      'session.focusSearch': 'Sercha sesioni',
      'session.togglePin': 'Fikso / defikso nuna sesiono',
      'workspace.newWorktree': 'Nova arborkompo',
      'composer.focus': 'Fokuso komponisto',
      'composer.modelPicker': 'Malfermo modelo elektilo',
      'composer.voice': 'Komenco / ceso vocala konversacio',
      'view.toggleSidebar': 'Alternigo sesiona flankpano',
      'view.toggleRightSidebar': 'Alternigo dosiera foliumilo',
      'view.toggleReview': 'Alternigo reviziona pano',
      'view.showFiles': 'Montrado dosiera foliumilo',
      'view.showTerminal': 'Alternigo terminalo',
      'view.newTerminal': 'Nova terminalo',
      'view.nextTerminal': 'Proksima terminalo',
      'view.prevTerminal': 'Antaula terminalo',
      'view.closeTerminal': 'Fermado terminalo',
      'view.terminalSelection': 'Sendado terminalo elekto a komponisto',
      'view.closeTab': 'Fermado langeto',
      'view.reopenTab': 'Remalfermo fermita langeto',
      'view.flipPanes': 'Interŝanĝi laterala flanki',
      'appearance.toggleMode': 'Alterna lumo / malumo',
      'profile.default': 'Ŝalti al defaula profilo',
      'profile.switch.1': 'Ŝalti al profilo 1',
      'profile.switch.2': 'Ŝalti al profilo 2',
      'profile.switch.3': 'Ŝalti al profilo 3',
      'profile.switch.4': 'Ŝalti al profilo 4',
      'profile.switch.5': 'Ŝalti al profilo 5',
      'profile.switch.6': 'Ŝalti al profilo 6',
      'profile.switch.7': 'Ŝalti al profilo 7',
      'profile.switch.8': 'Ŝalti al profilo 8',
      'profile.switch.9': 'Ŝalti al profilo 9',
      'profile.switch.10': 'Ŝalti al profilo 10',
      'profile.switch.11': 'Ŝalti al profilo 11',
      'profile.switch.12': 'Ŝalti al profilo 12',
      'profile.switch.13': 'Ŝalti al profilo 13',
      'profile.switch.14': 'Ŝalti al profilo 14',
      'profile.switch.15': 'Ŝalti al profilo 15',
      'profile.switch.16': 'Ŝalti al profilo 16',
      'profile.switch.17': 'Ŝalti al profilo 17',
      'profile.switch.18': 'Cambiar a profilo 18',
      'profile.next': 'Proxima profilo',
      'profile.prev': 'Precedenta profilo',
      'profile.toggleAll': 'Alternar vido di omni profili',
      'profile.create': 'Krear profilo',
      'composer.send': 'Sendar mesajo',
      'composer.newline': 'Inserar novalinee',
      'composer.steer': 'Dirigar la aktiva turno',
      'composer.queue': 'Kozoar mesajo',
      'composer.sendQueued': 'Sendar la proxima kozoita turno',
      'composer.mention': 'Referenciar dosieri, foldere, URLs',
      'composer.slash': 'Paleto di komandoj per oblique',
      'composer.help': 'Rapida helpo',
      'composer.history': 'Ciklar popover / historio',
      'composer.cancel': 'Fermar popover · anular kurado'
    }
  },
  language: {
    label: 'Lingvo',
    description: 'Elektar la lingvo por la interfaco de skribtablo.',
    saving: 'Konservar lingvo…',
    saveError: 'Actualizo di lingvo ne sukcesis',
    switchTo: 'Cambiar lingvo',
    searchPlaceholder: 'Serchar linguos…',
    noResults: 'Nula linguos trovita'
  },
  composer: {
    message: 'Mesajo',
    wakingProfile: profile => `Vekantca ${profile}…`,
    placeholderStarting: 'Komencantas OpenAmer...',
    placeholderReconnecting: 'Rekonektantas a OpenAmer…',
    placeholderFollowUp: 'Sendi sekv-mesago',
    newSessionPlaceholders: [
      'Kio nos konstruktas?',
      'Donu tasko a OpenAmer',
      'Kio esas en vua mento?',
      'Deskribez kio vu bezonas',
      'Kio nos traktos?',
      'Demandez kio ajn',
      'Komencez kun goalo'
    ],
    followUpPlaceholders: [
      'Sendi sekv-mesago',
      'Adonez plura contexto',
      'Rafinez la requesto',
      'Kio sekvas?',
      'Kontinuez it',
      'Pushez it plura',
      'Adjustez o kontinuez'
    ],
    startVoice: 'Komencar voza konversaciono',
    queueMessage: 'Kueu-mesago',
    steer: 'Stirizez la nuna kuro',
    stop: 'Haltez',
    send: 'Sendi',
    speaking: 'Parolantas',
    transcribing: 'Transkribantas',
    thinking: 'Pensantas',
    muted: 'Mutita',
    listening: 'Auskultantas',
    muteMic: 'Mutigar mikrofono',
    unmuteMic: 'Demutigar mikrofono',
    stopListening: 'Stopar auskultado e sendi',
    stopShort: 'Haltar',
    endConversation: 'Finisar voza konversaciono',
    endShort: 'Finisar',
    stopDictation: 'Stopar diktado',
    transcribingDictation: 'Transkribantas diktado',
    voiceDictation: 'Voza diktado',
    speakReplies: 'Legar respondi aloud',
    stopSpeakingReplies: 'Stopar legar respondi aloud',
    lookupLoading: 'Serchantas…',
    lookupNoMatches: 'Nulaj matchi.',
    lookupTry: 'Provuz',
    lookupOr: 'o',
    commonCommands: 'Komuna komandi',
    hotkeys: 'Klavokombinaji',
    helpFooter: 'apertas la plena panelo · retroklavo klozas',
    commandDescs: {
      '/help': 'plena listo di komandi + klavokombinaji',
      '/clear': 'komencar nova sesiono',
      '/resume': 'riprender antea sesiono',
      '/details': 'kontrolar detalonivelo di transkripto',
      '/copy': 'kopiar la selektajo o la lasta mesajo dil asistanto',
      '/quit': 'ekirar OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referar faili, dosieri, URL-i, git',
      'composer.slash': 'paleto di slash-komandi',
      'composer.help': 'ca rapida helpo (efacar por klozar)',
      'composer.sendNewline': 'sendar · Shift+Enter por nova lineo',
      'composer.sendQueued': 'sendar la sequanta turno en la kaudo',
      'keybinds.openPanel': 'omna klavokurtigi',
      'composer.cancel': 'klozar popover · anular la exekuto',
      'composer.history': 'ciklar popover / historio'
    },
    attachUrlTitle: 'Anexar URL',
    attachUrlDesc: 'OpenAmer obtenos la pagino e inkluzos ol kom kontexto por ca turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkluzar la tota URL, ex.: ',
    attach: 'Adjuntar',
    queued: count => `${count} En vico`,
    queuedPaused: count => `${count} En vico — pauzata`,
    attachmentOnly: 'Turno nur kun adjuntajo',
    emptyTurn: 'Turno vakua',
    attachments: count => `${count} adjuntajo${count === 1 ? '' : 's'}`,
    editingInComposer: 'Redaktante en kompozilo',
    editingQueuedInComposer: 'Redaktante turno en vico en kompozilo',
    queueEdit: 'Redaktar',
    queueSendNext: 'Sequanta',
    queueSend: 'Sendez',
    queueDelete: 'Efacez',
    queueResume: 'Rikomencar',
    queueResumeTip: 'Pauzita da Stop — rikomencar sendar la turni en la vico',
    queueStuckTitle: 'Mesajo en vico ne sendita',
    queueStuckBody: 'Turno en vico duris fali sendar. Ol ankore esas en la vico — probez sendar ol itere.',
    previewUnavailable: 'Previdado ne disponebla',
    previewLabel: label => `Previdado ${label}`,
    couldNotPreview: label => `Ne povis previdar ${label}`,
    removeAttachment: label => `Forigez ${label}`,
    dictating: 'Diktante',
    preparingAudio: 'Preparante audio',
    speakingResponse: 'Respondo parolata',
    readingAloud: 'Lektar laute',
    themeSuggestions: 'Sugesti di temi por laborotablo',
    noMatchingThemes: 'Nula kongruanta temi.',
    themeTryPre: 'Probez ',
    themeTryPost: '.',
    attachLabel: 'Atachar',
    files: 'Arkivi…',
    folder: 'Dosiero…',
    images: 'Imaji…',
    pasteImage: 'Pastez imajo',
    url: 'URL…',
    promptSnippets: 'Fragmenti di instrukto…',
    tipPre: 'Konsilo: skribez ',
    tipPost: ' por referar faili enlinee.',
    snippetsTitle: 'Fragmenti di instrukto',
    snippetsDesc: 'Selektez komenca instrukto por inserchar en la kompozilo.',
    dropFiles: 'Depozez faili por adjuntar',
    dropSession: 'Depozez por ligar ca konverso',
    snippets: {
      codeReview: {
        label: 'Revizo di kodo',
        description: 'Auditez la nuna chanjo pri regresi, omisita extrem-kazi e mankanta testi.',
        text: 'Bonvolu revizar co pri erori, regresi e mankanta testi.'
      },
      implementationPlan: {
        label: 'Plano di implemento',
        description: 'Skisez metodo ante tushar kodo, por ke la difero restez fokusata.',
        text: 'Voluntez facar konciza plano di implemento ante ke vu modifikas la kodo.'
      },
      explainThis: {
        label: 'Explikez ico',
        description: 'Trairez quale la selektita kodo funcionas e liguez a la chefa arkivi.',
        text: 'Voluntez explikar quale ico funcionas e indiktez a me la chefa arkivi.'
      }
    },
    promptLab: {
      title: 'Prompt-laboratorio',
      description: 'Serchez, navigez segun temo, o salvez vua propra prompti.',
      searchPlaceholder: 'Trovez prompti',
      saved: 'Salvita prompti',
      savedEmpty: 'Ankore nula salvita prompti',
      topicsTitle: 'Temi',
      showLess: 'Montrez min',
      showMore: 'Montrez plu',
      filterAll: 'Omna',
      filterCore: 'OpenAmer',
      filterOwn: 'Mea',
      empty: 'Nula prompto korespondas',
      emptyHint: 'Selektez altra temo o vakuigez la sercho.',
      newPrompt: 'Nova prompto',
      newPromptTitle: 'Titulo',
      newPromptBody: 'Texto di prompto kun [variabli]',
      savePrompt: 'Salvez prompto',
      cancelPrompt: 'Nuligez',
      bookmark: 'Markizez prompto',
      unsavePrompt: 'Desmarkizez',
      removePrompt: 'Efacez prompto',
      suggestedByCore: 'Sugestita da OpenAmer',
      createdByYou: 'Kreita da vu',
      insertHint: 'sur prompto insertas ol en la kompozilo',
      topics: {
        analyze: 'Analizez',
        ask: 'Questionar',
        assist: 'Assistar',
        followUp: 'Sequo',
        code: 'Codar',
        create: 'Crear',
        edit: 'Editar',
        learn: 'Lernar',
        optimize: 'Optimizar',
        personalize: 'Personalizar',
        prepare: 'Preparar',
        troubleshoot: 'Diagnostikar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Komparar analizo assistata da AI kun analizo manuala por [purpose]: forci, puncti vak, e quale metodo wins per quale caso.',
          title: 'Komparar AI kun analizo manuala'
        },
        'compare-options': {
          body: 'Listar avantaji e malavantaji di [Option A] e [Option B] por [project] selon la sama kritieri, epo recomendar un con la rezon.',
          title: 'Ponderar opcioni A e B'
        },
        'compare-history': {
          body: 'Komparar como [projects or approaches] performis durante [time range] e extraher le lessoni ke ankore validas.',
          title: 'Komparar pasinta rendimento'
        },
        'summarize-differences': {
          body: 'Summarizar la diferencas clave inter [tool 1] e [tool 2] por [use case] en tabelo: kapableto, costo, eforto, risko.',
          title: 'Summarizar diferencas de instrumenti'
        },
        'root-cause': {
          body: 'Analizar [symptom] e separar la causa radika del efekto sekundara. Por cada ipoteze nomar la kontrolo che falsifikus it.',
          title: 'Separar causa de symptomo'
        },
        'measure-claim': {
          body: 'Mea asertion es [claim]. Definir la exacta mesurajo che provus o refutus it, epo execute e reportar la numero.',
          title: 'Konsertar asertion en mesurajo'
        },
        'clarify-scope': {
          body: 'Ante ke tu implementas [task], questionar me la kinque questioni di ke la responsi maxim alterus la disigno.',
          title: 'Klarifikar ante konstruo'
        },
        'challenge-assumptions': {
          body: 'Lista omne suppozoy di questo plan pri [area]. Marka qua di ke esas verifikita e qua di ke esas nur konjekturi.',
          title: 'Monstra kašita suppozoy'
        },
        'whats-missing': {
          body: 'Co mankas hike por nomar [goal] finita? Nomina separata manki in evidenso, testi, dokumenti e traktado di erori.',
          title: 'Co ankore mankas'
        },
        'decision-record': {
          body: 'Skribez curta registro di decido pri [decision]: konteksto, konsiderata opzioni, elekto, konsekvenci, e quo inversar it.',
          title: 'Skribez registro di decido'
        },
        'second-opinion': {
          body: 'Agis kom skeptika revizoro di [plan o kode]. Ube vu betas ke it rompis primeiro, e quo esas la plej mal-kosta gardo kontre it?',
          title: 'Obtenez dua opiniono'
        },
        'plan-my-day': {
          body: 'Ordina la nekompletata taski di this project la impakto e selekez la tri aferi ke vu devas far hodie, kun la raso por cada.',
          title: 'Plana mea dia'
        },
        'summarize-thread': {
          body: 'Resuma this konversacion: facita decidi, libera questioni, e quo pos sequa. Mantene it sub 150 vorti.',
          title: 'Resuma this filamento'
        },
        'draft-reply': {
          body: 'Redaktez respondo a [message] en mea voze: curta, fakta, sen plen. Nomina la unu afero ke vu ankore bezonas de lia.',
          title: 'Redaktez respondo'
        },
        checklist: {
          body: 'Konvert [goal] en ordinata kontrol-listo kun verifik-paso por cada itemo, tale ke nulo povas esar markita finita sen evidenso.',
          title: 'Konvert this en kontrol-listo'
        },
        'meeting-notes': {
          body: 'Konvert these noti en taski kun posedanto e sekvante paso, epo lista quo ankore ne decidita.',
          title: 'Noti en taski'
        },
        'resume-work': {
          body: 'Legi la aktuala stato di this project e disezme eksakte ube ni stopis, quo esas verifikita, e la unika sekvante paso.',
          title: 'Continua ube ni stopis'
        },
        'find-open-todos': {
          body: 'Serchez this project por TODO, FIXME e duon-finita kode-via, epo rankig ilu per risko se lasata.',
          title: 'Trova nekompletata aferi'
        },
        'recap-session': {
          body: 'Recapa la lasta sesio pri [topic]: quo changis en disco, quo nur esas affirmita, e quo ankore bezonas pruvo.',
          title: 'Recapa la lasta sesio'
        },
        'catch-up-changes': {
          body: 'Mostrez me quo changis en this repo depos [date o commit] e separata comportament-changi de refaktorizadi e formatadi.',
          title: 'Kaptar mutaciones'
        },
        'restore-context': {
          body: 'Rekonstruir mea konteksto por [task] ex la repo e la noto: quo ila facas, kifla ila es testita, e ube ila ordinare fallas.',
          title: 'Restaurar mea konteksto'
        },
        'code-review': {
          body: 'Revizor la nuna mutacion por regresiones, perdita limkasos e mankanta testi. Reportar trovi per severitas, kun la arquivo e lineo.',
          title: 'Kodo-revizo'
        },
        'implementation-plan': {
          body: 'Skribir korta implementacion-plano ante tukar kodo: arkivoi, ordo di mutaciones, riski, e kifla chaka etapo es verificata.',
          title: 'Implementacion-plano'
        },
        'explain-this': {
          body: 'Explikar kifla iste funktenas e indikar me a la klevora arkivoi: entry-ponto, dato-fluo, e la ne-evidenta parto.',
          title: 'Explikar iste kodo'
        },
        'write-tests': {
          body: 'Skribir la testi ke iste mutacion mankas, inkluzante un ke fallas ante la fixo. Kurisar li e mostrar la output.',
          title: 'Skribir la mankanta testi'
        },
        'find-bug': {
          body: 'Trovir quo pro [symptom] okuras. Formar un hipotezo po un foyo, provar o negar la per mensuro, e somente tunc mutar kodo.',
          title: 'Trovir la bugo'
        },
        'tighten-diff': {
          body: 'Redukir iste mutacion a la minora diff ke solvas la problemo. Listar quo vu lasaris ekster e quo pro.',
          title: 'Tenir la diff minora'
        },
        'scaffold-feature': {
          body: 'Skalfodar [feature] de começo til fino: dato-modelo, entry-ponto, testi e dokumanti. Nominar chaka arkivo ke vu kreas.',
          title: 'Skalfodar feature'
        },
        'write-readme': {
          body: 'Skribir README por iste projekto: quo ila facas, kifla kurisar la, kifla verificar ke ila funktenas, e la konukta limiti.',
          title: 'Skribir la README'
        },
        'api-endpoint': {
          body: 'Adodar endpoint por [resource]: ruto, validacion, eroro-kasos e un testo por chaka kaso. Sekvar la existanta patroni.',
          title: 'Adodar endpoint'
        },
        'ui-component': {
          body: 'Konstruir [component] kun la existanta primitivi: stati por chargado, vido, eroro e plena, plus klavbord-acesso.',
          title: 'Konstruir UI-komponento'
        },
        'sample-data': {
          body: 'Generar realista ekzempla-dato por [entity]: 20 rigoi ke exponas la limkasos ke la UI deve survivar.',
          title: 'Generar ekzempla-dato'
        },
        'rename-across': {
          body: 'Rename [old name] al [new name] ceveru, inklude test, docs e config. Monstra la lista ante edition.',
          title: 'Rename ceveru in le codebase'
        },
        'extract-function': {
          body: 'Extract [block] in a nome function con un test. Retine le behavior identic e dicte pro quo le nome es recte.',
          title: 'Extraktar funciono'
        },
        'migrate-api': {
          body: 'Migrate [call site] al [new API]. Liste ebehavior difference e cover eache un con un test.',
          title: 'Migrate al the new API'
        },
        'update-deps': {
          body: 'Update [dependency] al le newest compatible version, run le checks, e report ebreke boke con le diff e que fixate it.',
          title: 'Aktualigar dependaji'
        },
        'format-pass': {
          body: 'Run le formatter al [path] como un aparte commit pro que le prochaine real change es lectible. Preve le diff es formatting only.',
          title: 'Paso nur por formatizilo'
        },
        'tour-codebase': {
          body: 'Give me a reading tour al le codebase: le cinque files que monstra le plus de it, in le recte ordine, con un phrase cada.',
          title: 'Tour le codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] a partir de que tu ja save al [related thing], con un worked example e un trap.',
          title: 'Teach me le concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] a partir de que it entra le system e a que it es store e render. Nome cada hop al file e function.',
          title: 'Trace le data flow'
        },
        'quiz-me': {
          body: 'Quiz me al [topic] con quinque questions que se harde, e then explain le ones I miss.',
          title: 'Questionez me'
        },
        'reading-list': {
          body: 'Give me un short reading list al [topic]: primary sources ante, pro cada un que it responde e que it non.',
          title: 'Curate le reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path e function] e nome le top three costs con numbers. Change non ante que le measurement es repeated.',
          title: 'Profile le hot path'
        },
        'reduce-tokens': {
          body: 'Cut le token cost al [prompt o request] al half sin leke le parts que change le answer. Monstra le before e after.',
          title: 'Reduktar kusto di tokeni'
        },
        'cache-plan': {
          body: 'Design le cache al [call]: key, invalidation, staleness risk e le test que proove un stale read non non pote happen.',
          title: 'Adjuntez cache'
        },
        'query-tuning': {
          body: 'Rapidigez [query] e monstrar la plano ante e pos. Se la plano ne chanjas, dicez to e haltigez.',
          title: 'Agordez la inquero'
        },
        'bundle-size': {
          body: 'Explikez quo igis [bundle] kreskar per [size] e forigez ol sen chanjar la konduto. Pruvez la difero di grandeso.',
          title: 'Mikrigez la fasko'
        },
        'set-tone': {
          body: 'De nun respondez en [tono, ex. bruska e kurta]. Tenez kodo e komiti en la Angla.',
          title: 'Fiksez la tono'
        },
        'set-format': {
          body: 'Respondez kun la rezulto unesme, pose maxime tri suportanta linei. Nula preamblo, nula rezumo ye la fino.',
          title: 'Fiksez la formato di la respondo'
        },
        'define-boundaries': {
          body: 'Memorez ica reguli por ica projeto: sempre [facez to], nultempe [facez ito]. Aplikez li sen questionar itere.',
          title: "Definez 'facez' e 'ne facez'"
        },
        'remember-context': {
          body: 'Registrez ico kom durabla kontexto: [fact]. Uzez ol en futura sesioni sen questionar.',
          title: 'Memorez ica kontexto'
        },
        'explain-my-style': {
          body: 'Lektez mea lasta mesaji e deskriptez mea labor-stilo en kin punti, pose dicez a me quo tu devas chanjar por adaptar a lu.',
          title: 'Lektez mea stilo'
        },
        'release-checklist': {
          body: 'Skribez la kontrol-listo di lanso por [version]: quo verifikesas, quo livreas, quo anuncesas, e la tritiko por retroveno.',
          title: 'Kontrol-listo di lanso'
        },
        'migration-plan': {
          body: 'Skribez la plano di migro por [change]: ordino di etapi, quo povas eventar dufoye sen danjero, e quale verifikar singla fazo.',
          title: 'Plano di migro'
        },
        'test-plan': {
          body: 'Skribez la probo-plano por [feature]: la kazi qui importas, un probo singla, e qua tu skribus unesme.',
          title: 'Probo-plano'
        },
        'risk-register': {
          body: 'Listigez la riski di [plan] kun probableso, impacto e la maxim chipa frua signalo por singla.',
          title: 'Registro di riski'
        },
        'rollback-plan': {
          body: 'Skribez la plano di retroveno por [change]: exakta etapi retro, qua datumi mustas konservesar, e quale pruvar ke la retroveno funcionis.',
          title: 'Plano di retroveno'
        },
        'debug-repro': {
          body: 'Konstruktez la minim reprodukto di [bug] e monstratez olu faliante. Nula reparo ante ke la reprodukto esas fidinda.',
          title: 'Konstruktez reprodukto'
        },
        'read-stacktrace': {
          body: 'Legez ica stack trace, nomez la unesma framo qua apartenas a ni, e dicez en qua stando la kodo esis ye ta punto.',
          title: 'Legez la stack trace'
        },
        'flaky-test': {
          body: 'Esplorez pro quo [test] esas nestabila: kad la kauzo esas temporizado, partigata stando o la ambiento? Raportez la evidenteso, lore reparez la kauzo.',
          title: 'Domtez nestabila testo'
        },
        'env-diff': {
          body: 'Komparez la ambiento ube [thing] funcionas kun ta ube olu falias: versioni, voyi, varianti di ambiento, permisi.',
          title: 'Komparez ambienti'
        },
        'recover-state': {
          body: 'Ica stando esas ruptita: [symptom]. Determinez quo esas ankore intacta, facez rezervokopio di ol, lore reparez per un verifikebla pazo ye unfoye.',
          title: 'Rikuperez ruptita stando'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} Fono`,
    subagents: count => `${count} Subagento${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taski ${done}/${total}`,
    running: 'Exekutanta',
    stop: 'Haltigez',
    dismiss: 'Klozez',
    exit: code => `ekirez ${code}`,
    coding: {
      title: 'Arboro di laboro',
      noBranch: 'Nula brancho',
      detached: 'detachita',
      clean: 'Neta',
      changed: count => `${count} chanjita`,
      ahead: count => `${count} avane`,
      behind: count => `${count} dope`,
      review: 'Revizar',
      close: 'Klozar',
      openChanges: 'Apertar chanji',
      openFile: 'Apertar failo',
      stage: 'Etapar',
      unstage: 'Desindeksez',
      stageAll: 'Indeksez omno',
      viewAsTree: 'Videz kom arboro',
      viewAsList: 'Videz kom listo',
      revert: 'Retroirez',
      revertAll: 'Retroirez omno',
      revertConfirm:
        'Abandonez la chanji di ca arkivo e restaurez ol a la komisita stando? To ne povas esar desfacita.',
      revertAllConfirm: 'Abandonez omna chanji e restaurez la arkivi a la komisita stando? To ne povas esar desfacita.',
      staged: 'Indeksita',
      noChanges: 'Nula chanji',
      notRepo: 'Ne esas git-depozeyo',
      noDiff: 'Nula difero por montrar',
      scopeUncommitted: 'Neenregistrita',
      scopeBranch: 'Brancho',
      scopeLastTurn: 'Lasta turno',
      commit: 'Enregistrar',
      commitAndPush: 'Enregistrar e pulsar',
      commitPlaceholder: 'Mesajo (⌘↵ por enregistrar)',
      generateCommitMessage: 'Generar mesajo di enregistro',
      stopGenerating: 'Haltar generado',
      createPr: 'Krear PR',
      openPr: 'Apertar PR',
      ghMissing: 'Instalar GitHub CLI (gh) e signaturar por apertar PR-i',
      agentShip: 'Pregar OpenAmer apertar PR',
      agentShipPrompt:
        'Revisez la nuna chanji, komitez li kun klara mesajo di konvencionala komito, pushez la brancho, e apertez demando di integrigo.',
      newBranch: 'Nova brancho',
      branchOffFrom: base => `Nova brancho de ${base}`,
      switchTo: branch => `Chanjar a ${branch}`,
      switchFailed: branch => `Ne povis chanjar a ${branch}`,
      worktrees: 'Laborarbori'
    }
  },
  updates: {
    stages: {
      idle: 'Preparante…',
      prepare: 'Preparante…',
      fetch: 'Deskargante…',
      pull: 'Preske finita…',
      pydeps: 'Finante…',
      update: 'Aktualigante OpenAmer…',
      rebuild: 'Rikonstruktante la surtabla aplikajo…',
      restart: 'Restartante OpenAmer…',
      done: 'Aktualigo kompleta',
      manual: 'Aktualigez de vua terminalo',
      guiSkew: 'Aktualigez la surtabla aplikajo',
      error: 'Aktualigo pauzita'
    },
    checking: 'Serchas aktualigi…',
    checkFailedTitle: 'Ne povis kontrolar aktualigi',
    tryAgain: 'Probez itere',
    notAvailableTitle: 'Aktualigo ne disponebla',
    unsupportedMessage: 'Ica versiono di OpenAmer ne povas aktualigar su de interne di la aplikajo.',
    connectionRetry: 'Kontrolez vua konekto e probez itere.',
    latestBody: 'Vi rulanta la plej novan version.',
    latestBodyBackend: 'La backend rulanta la plej novan version.',
    allSetTitle: 'Vi esas preta.',
    availableTitle: 'Nova ĝisdatigo disponebla',
    availableBody: 'Nova versio de OpenAmer es pronta por instali.',
    availableTitleBackend: 'Backend ĝisdatigo disponebla',
    availableBodyBackend: 'Nova versio de la konektita OpenAmer backend es pronta por instali.',
    availableBodyNoChangelog: 'Nova versio es pronta. Versio-notoj ne disponeblas por tiu instal-tipo.',
    updateNow: 'Ĝisdatigi nun',
    maybeLater: 'Eble poste',
    moreChanges: count => `+ ${count} plu ŝanĝo${count === 1 ? '' : 's'} inkluzita.`,
    manualTitle: 'Ĝisdatigi per via terminalo',
    manualBody: 'Vi instalita OpenAmer per komando-linio, do ĝisdatigoj ruli tie ankaŭ. Enmetu tiun en via terminalo:',
    manualPickedUp: 'OpenAmer preni la novan version la sekvan foje vi lanĉas ĝin.',
    guiSkewTitle: 'Ĝisdatigi la labortablan aplikaĵon',
    guiSkewBody:
      'La backend estis ĝisdatigita, ma ke tiu labortabla aplikaĵa paketo ne ŝanĝita. Ĝisdatigu aŭ reinstalu la OpenAmer labortablan aplikaĵon (via AppImage / .deb / .rpm) por kongrui.',
    copy: 'Kopiez',
    copied: 'Kopita',
    done: 'Farita',
    applyingBody:
      'La OpenAmer ĝisdatigilo prenas kontrolon en sia propra fenestro kaj reaperas OpenAmer aŭtomate kiam ĝi finiĝas. Bonvolu ne reaperi OpenAmer mem dum ĝi ĝisdatigas.',
    applyingBodyBackend:
      'La fora backend aplikas la ĝisdatigon kaj restartos. OpenAmer rekonektas aŭtomate kiam ĝi revenas.',
    applyingClose: 'Ĉi fenestro fermiĝos dum la ĝisdatigo ruli, poste OpenAmer reaperas per si mem.',
    errorTitle: 'Ĝisdatigo ne finiĝis',
    errorBody: 'Neniu zorgo — nenio perdiĝis. Vi povas reprovi nun.',
    notNow: 'Ne nun',
    applyStatus: {
      preparing: 'Ĝisdatiganta backend…',
      pulling: 'Backend ĝisdatiganta…',
      restarting: 'Backend restartanta por ŝarĝi la ĝisdatigon…',
      notAvailable: 'Ĝisdatigo ne disponebla por tiu backend.',
      failed: 'Backend ĝisdatigo malsukcesis.',
      noReturn: 'Backend ne revenis reĝa. La ĝisdatigo eble ne finiĝis — kontroli la backend-host.'
    },
    appErrors: {
      updateLocked:
        'Ĝisdatigo ĉesita: alia OpenAmer fenestro aŭ terminalo rulanta openamer tenas tiun instalon malfermita. Fermi ĝin kaj reprovi.',
      updateFailed: 'La ĝisdatigo ne finiĝis. Neniu zorgo — nenio perdiĝis. Vi povas reprovi nun.'
    }
  },
  install: {
    stageStates: {
      pending: 'Antaŭen',
      running: 'Instalanta',
      succeeded: 'Farita',
      skipped: 'Saltita',
      failed: 'Malsukcesa'
    },
    oneTimeTitle: 'OpenAmer bezonas unufojan instalon',
    unsupportedDesc: platform =>
      `Automata unua lanĉo instalado ne disponeblas sur ${platform} ankoraŭ. Malfermu Terminalon kaj rulu la suban komandon, poste relanĉu tiun aplikaĵon. Sekvaj lanĉoj saltos ĉi tiun paŝon.`,
    installCommand: 'Instala komando',
    copyCommand: 'Kopii komandon',
    viewDocs: 'Vidi instalajn dokumentojn',
    installTo: 'Instali al',
    retryAfterRun: 'Mi ruli ĝin -- reprovi',
    setupChoiceTitle: 'Agordi OpenAmer Desktop',
    setupChoiceDesc:
      'Konekti tiun aplikaĵon al OpenAmer gateway, kiun vi jam ruli, aŭ instalita OpenAmer lokale sur tiu komputilo.',
    connectExistingTitle: 'Konekti al ekzistanta OpenAmer',
    connectExistingShort: 'Konekti ekzistanta',
    connectExistingDesc: 'Uzi foran backend kun seĝa tokeno aŭ retumilo ensaluto. Neniu loka instalado startos.',
    installLocalTitle: 'Instali OpenAmer lokale',
    installLocalDesc: 'Elŝuti OpenAmer, krei ĝian Python-ambiente, kaj ruli la backend sur tiu komputilo.',
    localStartUnavailable: 'Loka instalado ne povis starti. Restartu OpenAmer Desktop kaj reprovi.',
    remoteSetupTitle: 'Konekti al ekzistanta OpenAmer',
    remoteSetupDesc: 'Enigu vian gateway-URL. OpenAmer Desktop detektos ĉu ĝi bezonas tokenon aŭ retumilo ensaluto.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Uzi la baz-URL de la OpenAmer gateway, inkluzive https:// kiam for.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detektanta gateway aŭtentikigon...',
    probeError: 'Ne povis atingi tiun OpenAmer gateway.',
    identityProvider: 'via identa provizanto',
    authTitle: 'Autentikigo',
    authNeedsOauth: provider => `Konektez per ${provider} ante testar ca pordego.`,
    authSignedIn: 'Konekto per retnavigilo kompleteskis.',
    connected: 'Konektita',
    signIn: 'Konektez',
    signInWith: provider => `Enirar per ${provider}`,
    enterUrlFirst: 'Unesme enterigez URL di pordego.',
    signInIncomplete: 'La fenestro di eniro klozesis ante ke la autentikigo kompleteskis.',
    tokenTitle: 'Tokeno di sesiono',
    tokenDesc: 'Glutinez la tokeno di sesiono de la .env dosiero di la fora pordego.',
    pasteSessionToken: 'Glutinez tokeno di sesiono',
    incompleteSignInTest: 'Enirar ante probar ta pordego protektita per OAuth.',
    incompleteTokenTest: 'Enterigez tokeno di sesiono ante probar ta pordego.',
    testConnection: 'Probar konekto',
    testSucceeded: (baseUrl, version) => `Konektita a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplikez e rikonektez',
    backToSetup: 'Retro',
    failedTitle: 'Instalado falis',
    settingUpTitle: 'Instalante OpenAmer Agente',
    finishingTitle: 'Fini',
    failedDesc:
      'Unu de la instalaj paŝoj falis. En Windows, tio povas okazi se alia OpenAmer CLI aŭ desktop instanco estas funkcianta. Halti ĉu',
    activeDesc: 'Kontroli la detaloj sube aŭ la desktop log por la plena transskribo.',
    progress: (completed, total) => `${completed} de ${total} paŝoj kompleti`,
    currentStage: stage => ` -- nun: ${stage}`,
    fetchingManifest: 'Prenante instalilo manifest...',
    error: 'Eroro',
    hideOutput: 'Kaŝi instalilo rezulto',
    showOutput: 'Montri instalilo rezulto',
    lines: count => `${count} linio${count === 1 ? '' : 's'}`,
    noOutput: 'Nula ekiro ankore.',
    cancelling: 'Nuligante...',
    cancelInstall: 'Nuligar instalo',
    transcriptSaved: 'Kompleta transkripto salvita en',
    copiedOutput: 'Kopiita!',
    copyOutput: 'Kopiar ekiro',
    reloadRetry: 'Rikargar e riprovar'
  },
  onboarding: {
    headerTitle: 'Nun prontigez vu por OpenAmer Agent',
    headerDesc: 'Konektez provizanto di modelo por komencar babilado. La maxim multa opcioni postulas un kliko.',
    preparingInstall: 'OpenAmer finas la instalo. To ordinare prenas min kam un minuto ye la unesma lanso.',
    starting: 'Lansante OpenAmer…',
    lookingUpProviders: 'Serchante provizanti...',
    collapse: 'Faldesar',
    otherProviders: 'Altri provizanti',
    haveApiKey: 'Me havas API-klavo',
    chooseLater: 'Me selektos provizanto pose',
    recommended: 'Rekomendata',
    connected: 'Konektita',
    featuredPitch: 'Un abono, 300+ frontiera modeli — la rekomendata maniero funcionigar OpenAmer',
    fireworksPitch: 'Direta API di modeli — frontiera modeli gastigata da Fireworks',
    openRouterPitch: 'Un klavo, centi di modeli — solida predefinita',
    apiKeyOptions: {
      fireworks: {
        short: 'direta model-API',
        description: 'Direta aceso a modeli gastigata da Fireworks AI.'
      },
      openrouter: {
        short: 'un klavo, multa modeli',
        description: 'Gastigas centi de modeli sub un sola klefo. Bona predefinita por nova instalaci.'
      },
      openai: {
        short: 'Modeli di klaso GPT',
        description: 'Direta aceso a modeli OpenAI.'
      },
      gemini: {
        short: 'Modeli Gemini',
        description: 'Direta aceso a modeli Google Gemini.'
      },
      xai: {
        short: 'Modeli Grok',
        description: 'Direta aceso a modeli xAI Grok.'
      },
      local: {
        short: 'su-gastigita',
        description:
          'Direktigez OpenAmer a locala o su-gastigita OpenAI-kompatibla endpoint (vLLM, llama.cpp, Ollama, e.c.).'
      }
    },
    backToSignIn: 'Retro a eniro',
    getKey: 'Prenar klefo',
    replaceCurrent: 'Substitucar nuna valoro',
    pasteApiKey: 'Pastez API klefo',
    localApiKeyPlaceholder: 'API klefo (facultativa — nur se vua punto final postulas un)',
    couldNotSave: 'Ne povis konservar la legitimilo.',
    connecting: 'Konektante',
    update: 'Aktualigar',
    flowSubtitles: {
      pkce: 'Apertas vua retnavigilo por identifikar su, pose duras hike',
      device_code: 'Apertas pagino di verifikado en vua retnavigilo — OpenAmer konektas automatikale',
      external: 'Identifikez su unfoye en vua terminalo, pose rivenez a la babilo'
    },
    startingSignIn: provider => `Komencas identifiko por ${provider}...`,
    verifyingCode: provider => `Verifikante vua kodo kun ${provider}...`,
    connectedProvider: provider => `${provider} konektita`,
    connectedPicking: provider => `${provider} konektita. Selektante predefinita modelo...`,
    signInFailed: 'Eniro faliis. Probez itere.',
    pickDifferentProvider: 'Selektez altra provizanto',
    signInWith: provider => `Enirez per ${provider}`,
    openedBrowser: provider => `Ni apertis ${provider} en vua retnavigilo.`,
    authorizeThere: 'Autorizez OpenAmer ibe.',
    copyAuthCode: 'Kopiez la autorizokodo e pastez ol sube.',
    pasteAuthCode: 'Pastez autorizokodo',
    reopenAuthPage: 'Riapertez autorizopagino',
    autoBrowser: provider =>
      `Ni apertis ${provider} en vua retnavigilo. Autorizez OpenAmer ibe e vu esos konektata automatale — nulo por kopiar o pastar.`,
    reopenSignInPage: 'Riapertez eniropagino',
    waitingAuthorize: 'Vartante ke vu autorizez...',
    externalPending: provider =>
      `${provider} eniras per sua propra CLI. Exekutez ica komando en terminalo, pose retrovenez e selektez "Me eniris":`,
    signedIn: 'Mi signis en',
    deviceCodeOpened: provider => `Ni aperis ${provider} en via retumilo. Enirti tiun kodon tie:`,
    reopenVerification: 'Reaperi la verifikajn paĝon',
    copy: 'Kopiar',
    defaultModel: 'Modelo predefinita',
    freeTier: 'Gratis nivelo',
    pro: 'Profesionala',
    free: 'Gratis',
    price: (input, output) => `${input} eniro / ${output} ekigo po Mtok`,
    change: 'Chanjar',
    startChatting: 'Komenci',
    docs: provider => `${provider} dokumenti`
  },
  modelPicker: {
    title: 'Ŝanĝi modelo',
    current: 'aktuala:',
    unknown: '(nonesci)',
    search: 'Filtri provizorojn kaj modelojn...',
    noModels: 'Neniuj modeloj trovit.',
    addProvider: 'Agi provizor',
    loadFailed: 'Ne povis ŝarĝi modelojn',
    noAuthenticatedProviders: 'Neniuj aŭtentigitaj provizoroj.',
    pro: 'Profesionala',
    proNeedsSubscription: 'Pro-modeloj bezonas pagitan OpenAmer abonon.',
    free: 'Gratis',
    freeTier: 'Gratis nivelo',
    priceTitle: 'Enigo / eligo prezo per milion tokens',
    wasPrice: 'estis'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Serĉi modelojn',
    noAuthenticatedProviders: 'Neniuj aŭtentigitaj provizoroj.',
    addProvider: 'Agi provizor…'
  },
  preview: {
    tab: 'Previdar',
    closeTab: label => `Klozar ${label}`,
    closeOthers: 'Klozar altri',
    closeToRight: 'Klozar a la dextra',
    closeAll: 'Klozar omni',
    closePane: 'Klozar panelo di previdado',
    loading: 'Karganta previdado',
    unavailable: 'Previdado ne disponebla',
    opening: 'Apertanta...',
    hide: 'Celar',
    openPreview: 'Apertar previdado',
    openInBrowser: 'Apertar en navigilo',
    linkHint: '⌘/Ctrl-klako por panelo di previdado',
    sourceLineTitle: 'Klikez por selektar · shift-klako por extensar · tranar a kompozilo',
    source: 'FONTO',
    renderedPreview: 'PREVIDADO',
    diff: 'DIFERENCO',
    unknownSize: 'Nekonocata grandeso',
    binaryTitle: 'Ico semblas binara failo.',
    binaryBody: label => `Previdar ${label} povas montrar nelektebla texto.`,
    largeTitle: 'Ica failo esas granda',
    largeBody: (label, size) => `${label} esas ${size}. OpenAmer montros nur la unesma 512 KB.`,
    previewAnyway: 'Previdar tamen',
    truncated: 'Montrante la unesma 512 KB.',
    noInlineTitle: 'Nula enlinea prevido',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ankore povas esar adjuntata kom kontexto.`,
    edit: 'Redaktar',
    editing: 'Redaktado',
    unsavedChanges: 'Nesalvita chanji',
    saveFailed: message => `Ne povis konservar: ${message}`,
    diskChangedTitle: 'Dosiero chanjis sur la disko',
    diskChangedBody:
      'Ca dosiero chanjis depos ke vu apertis ol. Superskribar ol per vua versiono, o abandonar vua modifiki e rikargar?',
    overwrite: 'Superskribar',
    discardReload: 'Abandonar e rikargar',
    console: {
      deselect: 'Deselektar elemento',
      select: 'Selektar elemento',
      copyFailed: 'Ne povis kopiar la ekputo di la konsolelo',
      copyEntry: 'Kopiar ca elemento',
      sendEntry: 'Sendar ca elemento a la babilo',
      messages: count => `${count} mesaji di konsolelo`,
      resize: 'Chanjar grandeso di previsualigo-konsolelo',
      title: 'Konzola di prevido',
      selected: count => `${count} selektita`,
      sendToChat: 'Sendar a la babililo',
      copySelected: 'Kopiar la selektita a la paperuyo',
      copyAll: 'Kopiar omno a la paperuyo',
      copy: 'Kopiar',
      clear: 'Efacar',
      empty: 'Ankore nula mesajo en la konzolo.',
      promptHeader: 'Konzolo di prevido:',
      sentTitle: 'Sendita a la babililo',
      sentMessage: count => `${count} registro-entr${count === 1 ? 'y' : 'ies'} adjuntita a la kompozitoro`
    },
    web: {
      appFailedToBoot: 'La aplikajo di prevido ne povis iniciar',
      serverNotFound: 'Servuro ne trovita',
      failedToLoad: 'Antevido ne povis chargir',
      tryAgain: 'Tenta ri-probar',
      restarting: 'OpenAmer restartas...',
      askRestart: "Demande OpenAmer restartar l'servuro",
      lookingRestart: taskId => `OpenAmer serchas antevido-servuro por restartar (${taskId})`,
      restartingTitle: 'Restartantas antevido-servuro',
      restartingMessage: "OpenAmer laboras en l'fondo. Observu l'antevido-konsolo por progreso.",
      startRestartFailed: message => `Ne povis komencar servuro-restarto: ${message}`,
      restartFailed: 'Servuro-restarto fallis',
      hideConsole: 'Kachemu antevido-konsolo',
      showConsole: 'Montru antevido-konsolo',
      hideDevTools: 'Kachemu antevido DevTools',
      openDevTools: 'Apri antevido DevTools',
      finishedRestarting: message => `OpenAmer finis restartar l'antevido-servuro${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Servuro-restarto fallis: ${message}`,
      unknownError: 'nekonata erro',
      restartedTitle: 'Antevido-servuro restartita',
      reloadingNow: "Ri-chargantas l'antevido nun.",
      restartFailedTitle: 'Antevido-restarto fallis',
      restartFailedMessage: "OpenAmer ne povis restartar l'servuro.",
      stillWorking:
        "OpenAmer ankore laboras, ma nula restart-rezulto ankore arrivezis. L'servuro-komando povos kurrar en l'prefondo.",
      workspaceReloading: 'Labor-spaco chanjita, ri-chargantas antevido',
      fileChanged: url => `Dokumento chanjita, ri-chargantas antevido: ${url}`,
      filesChanged: (count, url) => `${count} chanji di faili, rikargante previdado: ${url}`,
      watchFailed: message => `Ne povis observar antevido-dokumento: ${message}`,
      moduleMimeDescription:
        "Modulo-skripti es servita kun malkorakta MIME-tipo. Tio ordinare signifikas ke statika dokumento-servuro servas Vite/React-aplikaciono anstatauce di l'projekto-dev-servuro.",
      loadFailedConsole: (code, message) => `Chargiro fallis${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "L'antevido-pago ne povis esir atingita.",
      openTarget: url => `Apri ${url}`,
      fallbackTitle: 'Previdado'
    }
  },
  zones: {
    showHeader: 'Montru header',
    hideHeader: 'Kachemu header',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: 'Fermi kurranta tabulo?',
    closeRunningBody:
      "Tita chato ankore laboras (ou attendas vua inputo). Fermar l'tabulo kaches it — l'sesiono konservas sua progreso e povas esir ri-aprita de l'laterala-baro.",
    closeRunningConfirm: 'Fermi tabulo',
    closeOthers: 'Fermi altra',
    closeToRight: 'Fermi dekstre',
    closeAll: 'Fermi omna',
    newSessionTab: 'Nova sesiono-tabulo',
    split: dir => `Dividir ${dir}`,
    move: dir => `Movar ${dir}`,
    dirUp: 'supre',
    dirDown: 'malsupren',
    dirLeft: 'sinistre',
    dirRight: 'dekstre',
    pluginDisabled: pluginId => `Plugin "${pluginId}" dezaktivita`,
    pluginDisabledBody: "Ri-aktivigu it en Parametri → Plugini por redonar l'panelo.",
    missingPane: paneId => `mankanta panelo: ${paneId}`,
    editTitle: 'Layouti',
    editHint: 'Selektu layouto, ou tiri paneli inter zoni. Dekstro-kliki zono por dividir.',
    reset: 'Ripozigar',
    templates: 'Templatei',
    custom: 'Personala',
    newGridLayout: 'Nova krido-layouto',
    saveCurrentAs: 'Savar nuna arrangemento komo template',
    nameLayoutPlaceholder: 'Nominar tita layouto…',
    deletePreset: name => `Deletar ${name}`,
    zoneEditorTitle: 'Zono-editor',
    editorHintPre: 'kliki por dividir · ',
    editorHintPost: "flips l'lineo · tiri tra zoni por fusionar · tiri komuna rando por redimensionar",
    templateColumns: 'Kolumni',
    templateRows: 'Rangi',
    templateGrid: 'Gratilo',
    templatePriority: 'Prioritato',
    zoneTag: index => `zono ${index}`,
    mergeZones: count => `Kunigar ${count} zoni`,
    customZoneName: count => `Personala ${count}-zono`,
    layoutNamePlaceholder: fallback => `Nomo di aranjuro (${fallback})`,
    saveApply: 'Sparar & aplikar',
    notExpressible: 'Ca aranjo interplektas (pinwheel) — ankore ne expresebla kom nestita spliti',
    zoneCount: count => `${count} zoni`
  },
  menu: {
    file: 'Fileo',
    view: 'Viduro',
    agent: 'Agento',
    help: 'Hielpo',
    newSession: 'Nova sessiono',
    settings: 'Reguli',
    sidebar: 'Lateral-baro',
    fileBrowser: 'Fileo-navigatore',
    layoutEditor: 'Layout-editore',
    skills: 'Habilesi',
    cron: 'Planita labori',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Klaviero-kurko-shifto',
    about: 'Pri OpenAmer',
    search: 'Serchar',
    language: 'Lingvo',
    theme: 'Temo',
    themeLight: 'Klara',
    themeDark: 'Obscura',
    themeSystem: 'Sistemo'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent esas preta.',
          'Quo ni konstruktos hodie?',
          'Komencez ulu-ube.',
          'Vua labor-spaco, nur un prompto for.',
          'Preta, kande tu esas.'
        ],
        bodies: [
          'Pozigez questiono, glu eroro, o montru a me repository. Me povas lektar kodexo, agar utensili, e helpar tu livrar.',
          'Deskribez la tasko per vua propra vorti. Me elektos la justa utensili, explikos mea plano, e konsultos tu ante riskoza agi.',
          'Lasez hike filepatho, traceback, o nur rudimenta idei. Me esploros, propozos sequanta agi, e gardos omno reversibla.',
          'Serchez la repozitorio, redaktar dosi, exekutar testi, apertar PR-i. Dicez a me la skopo e me sorgos la mekanikala parti.',
          'Tajpez tasko, questiono o fragmento. Me memoras la sesiono, citas mea fonti, e haltas por demandar kande me ne esas certa.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ pri quo ni hakas?',
          '*extensas su* pronta por kodar, nya',
          'mrrp! nova sesiono apertesis',
          'kaudo alta, ungli retraktita',
          'nyaaa~ OpenAmer raportas'
        ],
        bodies: [
          'Pastez dosieron, palez bugon, o jetez a me repozitorion. Me springos sur falianta testi e lasos neta difin, nyan~',
          'Deskriptez la tasko. Me patchos, testos, e ronronos pri vua PR. Atencez - me mordetos neuzata importin!',
          'Donez a me skopon e me chasos ol tra la kodbazo. Lektar, redaktar, exekutar - omna kun nervoza kaudo.',
          'Pastez eroron o planon. Me debugas quale me chasas: silence, komplete, kun ocionala sprinti.',
          'Dicez la vorto e me lektos vua dosin, exekutos vua testin, e volvos su en vua brancho kun neta komito.'
        ]
      },
      concise: {
        headlines: ['Preta.', 'Atendanta por enigo', 'Ir.', 'Pronti', 'Via turno'],
        bodies: [
          'Deskribi la tasko. Mi faros ĝin.',
          'Alglui kodo, eroroj, o celo. Kurta respondo, rapida redakto.',
          'Demandi. Mi legas dosieroj, rulas testoj, sendas retuĝoj. Neniu plenum.',
          'Unu linio sufiĉas. Mi elparolos nur kiam esenca.',
          'Komando, demando, o dosiervojo. Mi prenas la reston.'
        ]
      },
      creative: {
        headlines: [
          'Nula repo, atendanta kursor',
          'Nova kanvas, varma kompilo',
          'Kreu iun',
          'Nova dosiero, nova ebleco',
          'La musa estas retuĝita'
        ],
        bodies: [
          'Kio ni konstrui? Alglui ideon, mezo-difekta funkcio, o revo. Mi skiziras ĝin.',
          'Doni mi un sparko - funkcio, refaktoro, sova prototipo - kaj mi transformas ĝin en kodo, kiun vi povas ruli.',
          'Deskribi la afero, kiu ne ekzistas ankoraŭ. Mi trarigardas testoj, dosieroj, kaj API en laboranta skizo.',
          'Alportu intenco, ne specifo. Ni povas prototipigi rapide, plibonigi poste, kaj rekonstrui la mondon en margoj.',
          'Diri mi kion vi ĉasas. Mi remiksas ekzemploj, adapti fragmentoj, kaj lasi ordigita commit.'
        ]
      },
      helpful: {
        headlines: [
          'Preta kiam vi estas',
          'Kiel mi povas helpi hodiaŭ?',
          'Komencu',
          'Diri mi kion vi bezonas',
          'Saluton, OpenAmer ĉi tie'
        ],
        bodies: [
          'Demandu min por malfermi repo, ruli testoj, ripari eror, aŭ redakti PR. Mi gvidas per la paŝoj.',
          'Montri al mi dosiero, alglui eror, aŭ deskribi kion vi konstruas. Mi prenas de tie.',
          'Provu: revizi mia diferenco, ruli testoj, aŭ klarigi ĉi tiu funkcio. Demandu ĉion pri via kodo.',
          'Mi povas redakti dosieroj, ruli komando, serĉi interrete, kaj gvidi vin per komplikaj eroroj. Simple deskribi la tasko.',
          'Dividi repo vojo aŭ demando por komenci. Mi konservas klarajn respondojn kaj ligo al la dosieroj mi trafas.'
        ]
      },
      hype: {
        headlines: [
          'LIGU! PRETA POR SENDI!',
          'OPENAMER ENLINE. LFG.',
          'Nova seanco, infina W',
          'ABSOLUTE KONFIGURITA',
          'Preta. Tiel preta. Tro preta.'
        ],
        bodies: [
          'Alglui tiun eror, tiun repo, tiun sova funkcio ideon - MI ESTAS FERMITA. Klara diferenco. Verda testoj. TUTJON.',
          'Depone via tasko kaj rigardi min kuiri. Dosieroj legas, testoj rulas, PRs malfermiĝas - ni NE perdas hodiaŭ, amiko.',
          'Alportu la plej malfacilan eror. Mi legas, retuĝas, testas, commitas kiel mia vivo dependas. LIGU.',
          'Deskribi la tasko. Mi fulmiras dosieroj, struntas malsukcesajn testoj, kaj lasas commit kiu SLAPS. Ir, ir, ir.',
          'Malgranda tipo aŭ granda refaktoro - ne gravas. Mi sendas netan kodo hodiaŭ. Nomo la tasko kaj laboru.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! preta helpi! (^_^)',
          'openamer-chan estas tie! <3',
          'kodigu kune!! :3',
          'atendanta via volo~',
          'preta kaj feliĉa! (>.<)'
        ],
        bodies: [
          'alglui eror aŭ dosiervojo kaj mi riparas ĝin tre laca. testoj, diferencoj, PRs - ĉio kun ekstra atento! *sparkle*',
          'diri mi kion vi faras! mi amas refaktoroj, malgranda helpantoj, kaj grandaj turoj. (>w<)',
          'depone eror, celo, aŭ tuta dosierujo. Mi ordigas kun multe amo kaj neta commit mesaĝo!',
          'unu tasko je tempo, ordigita! Mi povas ruli testoj, retuĝi dosieroj, kaj fari via repo senti sin komforta denove <3',
          'salutu aŭ alglui stakspuro! neniu tasko tro malgranda, neniu repo tro enmiksita. Ni dismiksu kune!'
        ]
      },
      noir: {
        headlines: [
          'Alia repo, alia pluvanta nokto',
          'La kursor blinkas. Tiel ni.',
          'OpenAmer. Kodo investiganto.',
          'Silenta nokto, malferma prompt',
          'Neniu kazo tro malgranda'
        ],
        bodies: [
          'Diri mi kio estas rompita. Mi legas dosieroj, polas por printoj, kaj lasas diferenco sur tablo matene.',
          'Vi havas eror. Mi havas paciencon kaj terminalon. Nomo la kazo kaj mi laboras ĝis ĝi parolas.',
          'Alglui la stakspuro, la suspektita dosiero, la alibi. Mi legas inter linioj kaj revenas kun la vero.',
          'Ĉiu eror lasas spuro. Donu mi la repo kaj gvidon - mi sekvos, retuĝos, kaj fermas la dosieron.',
          'Liter-eroro, memoria-falio, tota putrinta arkitekturo - donez a me la klefi. Me retroportos neta testi.'
        ]
      },
      philosopher: {
        headlines: [
          'Skribar kode esas questionar. Questionez.',
          'Cintilanta kursoro, apertita mento',
          'Komencoz per un sola questiono',
          'Konsiderez la kode, lore parolez',
          'La neexamenita repozitorio ne valoras esar exekutata'
        ],
        bodies: [
          'Qua problemo stacas avan vu? Deskriptez ol, e ni examenos lua formo, lua kauzo, e lua solvo.',
          'Omna eroro esas questiono en disguiso. Partigez la vua; me lektos, rezonos, e retrovenos kun respondo - e patcho.',
          'Quon vu deziras konstruktar, o komprenar? Me rezonos de unesma principi, redaktos e verifikos per testi.',
          'Deskriptez la fino quan vu serchas. Me persequos ol tra faili, testi e dokumenti, e raportos quon me trovis alonge.',
          'Partigez voyo, enigmo o principo. Me tracos la logiko, propozos chanjo e justifikos singla redakto.'
        ]
      },
      pirate: {
        headlines: [
          'Ho! Presta navigar la repozitorio.',
          'OpenAmer ye la guvernilo, arrr.',
          'Quo esas la tasko, kapitano?',
          'Ankri leve, klavaro pronta.',
          'Ho ho! Vartante komandi.'
        ],
        bodies: [
          'Nominez vua predo - cimo, funcionala traito, maledikita testo - e me chasos ol, kamarado. Diferi kom spolio.',
          'Indikez a me la karti (la kodo) e me reparos la hulo, pafos la kanoni (testi), hisos neta PR.',
          'Pastez eroro o plano, vu skorbuta hundo. Me navigos la stako-traco e retroportos trezoro: verda testi.',
          'Dicez a me ube X markizas la loko. Me lektas, redaktas e komitas kun la disciplino di vera kruo, arrr.',
          'Lansez a me un bugo, voyo di repozitorio, o fola ideo. Me spolios la dokumenti e retrovenos kun funcionanta kodo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Bonvole, quan taskon vu portas?',
          'Audez! OpenAmer esas pronta.',
          'Qua novaji de tua repozitorio?',
          'La ceneyo esas preparita, la kursoro blinkas.',
          'Parolez, e me agos.'
        ],
        bodies: [
          'Parolez pri tua bugo, tua dosiero, tua fatigita testo, e me reparos ol per manuo di erudito e honesta diff.',
          'Nominez la kodo qua molestas tu. Me lektos, revizos, e produktos patcho tre bela e neta.',
          'Prezentez tua stack-trace o tua revo. Me trairos dosieri, exekutos testi, e raportos en maxim simpla verso.',
          'Deskriptez tua skopo, bona sioro o siorino. Tua branchi esos rekortita, tua bugi esos jetita de la regno.',
          'Lineo de intenco suficas. Me lektas, me editas, me komitas - e lasas tua historio senmakula.'
        ]
      },
      surfer: {
        headlines: [
          'Salut, amiko, qua esas la tasko?',
          'La ondi aparas pura, pronta por programar',
          'Rikulte sur la prompto',
          'Joyas helpi tu, amiko',
          'La tajdo montas, la kursoro palpebrumas'
        ],
        bodies: [
          'Lansas arkivo, cimo o timiga stako di traci — me supervenos. Pura difero-listi, testi verda, nula fali.',
          'Glusas la voyala repo o la cimo qua trublas tu. Ni remos aden, korektigos lo, e remos ek. Facile.',
          'Dicez la etoso: nova funcionalajo, refaktorigo, urjanta korekto. Me exekutos testi, livros la korekto, e mantenos la atmosfero trankvila, amiko.',
          'Granda cimo? Mikra eroro? Tota riskriburo? Simple indikez. Me prizorgos la kodo; tu ripozez kun la bonega commit-i.',
          'Nominize la tasko e ni startos. Me lektos, redaktos, testos e lasos commit-o plu glata kam matina ronda.'
        ]
      },
      teacher: {
        headlines: [
          'La kurso komencas',
          'Quon ni lernu hodie?',
          'Preta por konduktar tu tra ol',
          'Donone me questiono',
          'Komencem on omne per basikoyi'
        ],
        bodies: [
          "Demande pri ula fajlo, koncepto, o erro. Me explikos la 'kial', ne nur la solvo, e montros laborata exemplo.",
          'Pastu kodo por revizio, bugo por debugo, o koncepto por analizar. Me guidos vu paso per paso.',
          'Partoji la problemo. Me dividos ta en parti, explikos each, e lasos vu kapabla solvar la proximo sole.',
          'Ni legos la kodo ensemble, trovos la radikala kauzo, e konstruos mentala modelo quam vu povas riuzar proximtempe.',
          'Nomrez la topiko o pastu la fragmento. Attendi explanations, diagramoyi en prozo, e praktika promptoyi.'
        ]
      },
      technical: {
        headlines: [
          'Shell montita. Attendanti inputo.',
          'Agent-ciclo idla',
          'Preta por dispatch',
          'Stdin aperta',
          'Iloutil inicializita'
        ],
        bodies: [
          'Donar repo-chemen, fallanta testo, o stack-trace. Instrumenti: fs, git, exec, search, patch, http.',
          'Sendar prompto por stimular instrument-voki. Supportas multi-file-redakti, testo-kuradi, git-operacioni, e web-recuperadi.',
          'Entrer tasko. Me planos, vokos instrumenti, verifikos outputo. Logi fluas inline; diffi revenas pre-aplikado.',
          'Acceptas naturala lingwo o strukturita komando. Tipala fluo: legar -> planar -> patchar -> testar -> raportar.',
          'filesistemo, terminalo, git, browser, search. Deskribar la chcambo; me returnos diffi e testo-outputo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu preta helpar!',
          'openamer-san auskutas',
          '*minima klaviero-soni*',
          'ni fixar things togedda!',
          'attendanta vua komando!'
        ],
        bodies: [
          'pastar bugy fiwe o goaw~ me legos, patchos, e testos, aww kun minima pawprints sur la diff owo',
          'teww me la tasko, ne importe quam smoww~ me promisos cwean commits e gentwe refactors, nyuu~',
          'Lansez vua mesajo di eroro hike! Me trovos la kulpanton, riparos ol, e texos felica testaron dop me owo',
          'Donez a me voyo di repozitorio o cimo, e me sorgos ol uwu. Grr a mala kodo, afabla a vu~',
          "Me povas exekutar testi, redaktar faili, ed apertar PR-i 'bonvole regardez'. Simple dicez la vorto, amiko uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Quon ni movas hodie?',
        'Quo esas en vua mento?',
        'Quon OpenAmer debe regardar?',
        'Ube ni debe komencar?',
        'Quo bezonas atencion?'
      ],
      bodies: [
        'Lansez cimo, brancho, plano o kruda ideo. Me inspektos la repozitorio e transformos ol ad la sequanta konkreta pazo.',
        'Portez la kodo, questiono o blokita parto. Me lektos la situacion ante facar chanji.',
        'Lansez la tasko, falianta voyo o mi-formita plano. Me helpos transformar ol ad ago.',
        'Portez la problemo, skopo o failo. Me unesme inspektos e tenos la sequanta pazo konkreta.',
        'Sendez la kontesto quan vu havas. Me helpos aranjar ol en plano o reparo.'
      ]
    },
    personaMode: {
      headlines: [
        'La modo ${label} esas aktiva. Pri quo ni laboros?',
        'Quon ${label} OpenAmer bezonas vidar?',
        'La modo ${label} esas pronta.',
        'Quon ${label} OpenAmer devas traktar?',
        'Ube ni devas komencar?'
      ],
      bodies: [
        'Sendez la tasko, arkivo o kruda ideo. Me uzos vua konfigurita voco e tenos la laboro en ca repozitorio.',
        'Adportez la kontesto o la blokita parto. Me adaptos me a vua konfigurita personaleso.',
        'Sendez la problemo, arkivo o ideo. Me sequos la personaleso quan vu konfiguris.',
        'Poz la tasko hike. Me tenos la laboro en la repozitorio.',
        'Donez a me la kontesto e me respondos en la modo ${label}.'
      ]
    }
  }
})
