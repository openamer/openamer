import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// xh — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const xh = defineLocale({
  settings: {
    gateway: {
      modeTitle: 'Imowudi yoqhagamshelo',
      localTitle: 'Isango lendawo',
      localDesc:
        'Qalisa umva we-OpenAmer wabucala kwi-localhost. Le yeyokungagqibekanga kwaye isebenza ngaphandle kwenethiwekhi.',
      inheritTitle: 'Sebenzisa isango elingagqibekanga',
      inheritDesc: 'Susa ugqithiso lwale profayile kwaye usebenzise uqhagamshelo olungagqibekanga.',
      remoteTitle: 'Isango elikude',
      remoteDesc: 'Qhagamshela eli qokobhe ledesktop kumva we-OpenAmer okude.',
      remoteAuthHint:
        'Amasango abanjweyo asebenzisa i-OAuth okanye igama lomsebenzisi negama lokugqitha; awabanjwe ngokwawo anokusebenzisa itokheni yeseshini.',
      cloudDesc:
        'Ngena kanye kwi-OpenAmer Cloud kwaye ukhethe kwii-arhente ezikwiakhawunti yakho — akukho URL yokunamathisela.',
      cloudSignIn: 'Ngena kwi-OpenAmer Cloud',
      cloudSignedIn: 'Ungene kwi-OpenAmer Cloud',
      cloudNeedsSignIn: 'Ngena kwi-OpenAmer Cloud ukuze ufumane ii-arhente ezikwiakhawunti yakho.',
      cloudSignedInDesc: 'Ungenile. Khetha i-arhente ngezantsi; iseshini iyahlaziyeka ngokuzenzekelayo.',
      cloudAgentsTitle: 'Ii-arhente zakho',
      cloudOrgPickerTitle: 'Khetha umbutho',
      cloudOrgSelect: 'Khetha',
      cloudOrgChange: 'Tshintsha umbutho',
      cloudLoadingAgents: 'Iyalayisha ii-arhente zakho…',
      cloudNoAgents: {
        before: 'Akukho arhente ifunyenweyo kule akhawunti. Yenza enye kwi ',
        linkText: 'iportal ye-OpenAmer',
        after: ', emva koko uhlaziya.'
      },
      cloudRefresh: 'Hlaziya',
      cloudConnect: 'Qhagamshela',
      cloudConnecting: 'Iyaqhagamshela…',
      cloudDiscoverFailed: 'Ayikwazanga ukulayisha ii-arhente zakho ze-OpenAmer Cloud',
      cloudConnectFailed: 'Ayikwazanga ukuqhagamshela kule arhente',
      cloudSignInFailed: 'Ukungena kwi-OpenAmer Cloud kusilele',
      cloudSignedOutTitle: 'Uphumile kwi-OpenAmer Cloud',
      cloudSignedOutMessage: 'Iseshini ye-OpenAmer Cloud icinyiwe.',
      cloudConnectedTitle: 'Kuqhagamshelwe',
      cloudConnectedPill: 'Kuqhagamshelwe',
      cloudAgentProvisioning: 'Iyalungiselela…',
      remoteUrlTitle: 'URL ekude',
      remoteUrlDesc: 'I-URL esisiseko yomva wedashboard ekude. Iziqalo zomendo ziyaxhaswa, umzekelo /openamer.',
      probing: 'Ijonga indlela eli sango eliqinisekisa ngayo…',
      probeError: 'Ayikakwazi ukufikelela kweli sango. Jonga i-URL — indlela yoqinisekiso iya kuvela xa liphendula.',
      signedIn: 'Ungenile',
      signIn: 'Ngena',
      loading: 'Iyalayisha iisetingi zesango...',
      unavailableTitle: 'Iisetingi zesango azifumaneki',
      unavailableDesc: 'Ibhulorho ye-IPC yedesktop ayivezi iisetingi zesango.',
      title: 'Uqhagamshelo lwesango',
      envOverride: 'ukugqitha kwe-env',
      intro:
        'I-OpenAmer Desktop iqalisa isango layo lendawo ngokungagqibekanga. Sebenzisa isango elikude xa ufuna le app ilawule umva we-OpenAmer osele usebenza komnye umatshini okanye emva kweproksi ethenjwayo. Khetha iprofayile ngezantsi ukuyinika umphathi wayo wakude.',
      appliesTo: 'Kusebenza ku',
      allProfiles: 'Zonke iiprofayile',
      defaultConnection: 'Uqhagamshelo olungagqibekanga kuyo yonke iprofayile engenalo ugqithiso lwayo.',
      profileConnection: profile =>
        `Uqhagamshelo olusetyenziswa kuphela xa “${profile}” iyiprofayile esebenzayo. Khetha Sebenzisa isango elingagqibekanga ukususa ugqithiso lwayo.`,
      envOverrideTitle: 'Izinto eziguqukayo zendalo zilawula le seshini yedesktop.',
      envOverrideDesc:
        'Susa i-OPENAMER_DESKTOP_REMOTE_URL ne-OPENAMER_DESKTOP_REMOTE_TOKEN ukuze usebenzise isetingi egciniweyo ngezantsi.',
      cloudTitle: 'OpenAmer I-CLOUD',
      cloudSignInTitle: 'OpenAmer I-CLOUD',
      cloudOrgRole: role => `Indima: ${role}`,
      cloudConnectedTo: name => `Kuqhagamshelwe ku-${name}.`,
      cloudStatusLabel: status => `Isimo: ${status}`,
      signOut: 'Phuma',
      signInWith: provider => `Ngena nge-${provider}`,
      authTitle: 'Uqinisekiso',
      authSignedInPassword:
        'Eli sango lisebenzisa igama lomsebenzisi negama lokugqitha. Ungenile; iseshini iyahlaziyeka ngokuzenzekelayo.',
      authSignedInOauth: 'Eli sango lisebenzisa i-OAuth. Ungenile; iseshini iyahlaziyeka ngokuzenzekelayo.',
      authNeedsPassword:
        'Eli sango lisebenzisa igama lomsebenzisi negama lokugqitha. Ngena ukuze ugunyazise le app yedesktop.',
      authNeedsOauth: provider =>
        `Eli sango lisebenzisa i-OAuth. Ngena nge-${provider} ukuze ugunyazise le app yedesktop.`,
      tokenTitle: 'Itokheni yeseshini',
      tokenDesc:
        'Itokheni yeseshini yedashboard esetyenziswa kufikelelo lwe-REST ne-WebSocket. Yiyeke ingenanto ukuze ugcine itokheni egciniweyo.',
      existingToken: value => `Itokheni ekhoyo ${value}`,
      savedToken: 'igciniwe',
      pasteSessionToken: 'Namathisela itokheni yeseshini',
      testRemote: 'Vavanya okude',
      saveForRestart: 'Gcina ukuze uqalise kwakhona',
      saveAndReconnect: 'Gcina kwaye uqhagamshele kwakhona',
      diagnostics: 'Uxilongo',
      diagnosticsDesc: 'Bonisa i-desktop.log kumphathi weefayile wakho — kuluncedo xa isango lisilela ukuqalisa.',
      openLogs: 'Vula iilog',
      incompleteTitle: 'Isango elikude aliphelelanga',
      incompleteSignIn: 'Faka i-URL ekude kwaye ungene phambi kokutshintshela kokude.',
      incompleteToken: 'Faka i-URL ekude netokheni yeseshini phambi kokutshintshela kokude.',
      incompleteSignInTest: 'Faka i-URL ekude kwaye ungene phambi kokuvavanya.',
      incompleteTokenTest: 'Faka i-URL ekude netokheni yeseshini phambi kokuvavanya.',
      enterUrlFirst: 'Faka i-URL ekude kuqala.',
      restartingTitle: 'Uqhagamshelo lwesango luyaqalisa kwakhona',
      savedTitle: 'Iisetingi zesango zigciniwe',
      restartingMessage:
        'I-OpenAmer Desktop iya kuphinda iqhagamshele isebenzisa iisetingi ezigciniweyo — iqokobhe lihlala livulekile.',
      savedMessage: 'Kugcinelwe ukuqalisa kwakhona okulandelayo.',
      connectedTo: (baseUrl, version) => `Kuqhagamshelwe ku-${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Isango elikude liyafikeleleka',
      signedOutTitle: 'Uphumile',
      signedOutMessage: 'Iseshini yesango elikude icinyiwe.',
      failedLoad: 'Iisetingi zesango zasilela ukulayisha',
      signInFailed: 'Ukungena kusilele',
      signOutFailed: 'Ukuphuma kusilele',
      testFailed: 'Uvavanyo lwesango elikude lusilele',
      applyFailed: 'Ayikwazanga ukusebenzisa iisetingi zesango',
      saveFailed: 'Ayikwazanga ukugcina iisetingi zesango',
      sshTitle: 'Qhagamshela nge-SSH',
      sshDesc:
        'I-OpenAmer iqaliswa kude nge-SSH ize ifakwe kwithumbu ukuya kule app — akukho nto ukuyiqalisa okanye ukuyiveza ngokwakho. Idinga ukufikelela kwe-SSH okusebenzayo okusekelwe kwisitshixo kumphathi.',
      sshTrustHint:
        'Isitshixo somphathi sokuqala esibonisiweyo siyathenjwa kwaye siphiniwe; utshintsho lwamva lusilela luvaliwe.',
      sshHostTitle: 'Umphathi',
      sshHostDesc: 'user@host, okanye i-alias yomPhathi evela ku ~/.ssh/config.',
      sshHostPick: 'Khetha umphathi…',
      sshHostPickTitle: 'Umphathi',
      sshHostPickDesc: 'I-alias yomPhathi evela ku ~/.ssh/config, okanye i-Custom ukuyibhala.',
      sshHostCustom: 'Custom (faka ngesandla)…',
      sshUserTitle: 'Umsebenzisi',
      sshUserDesc: 'Into engenanto = ~/.ssh/config okanye umsebenzisi wakho wangoku.',
      sshUserPlaceholder: 'evela ku ~/.ssh/config',
      sshPortTitle: 'Iphothi',
      sshPortDesc: 'Into engenanto = 22 okanye iphothi ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayile yesazisi',
      sshKeyDesc: 'Umendo wesitshixo sangasese. Into engenanto = ssh-agent okanye ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Umendo we-OpenAmer (ngokuzithandela)',
      sshOpenAmerPathDesc: 'Umendo opheleleyo kwi-binary ye-openamer ekude. Into engenanto = ukufumana okuzenzekelayo.',
      sshOpenAmerPathPlaceholder: 'ukufumana okuzenzekelayo',
      sshTestConnection: 'Vavanya i-SSH',
      sshConnect: 'Qhagamshela',
      sshButtonsHint: 'Ugcino lusebenza ekuqaliseni okulandelayo. Uqhagamshelo luphinda luqhagamshele ngoku.',
      sshReachable: (host, platform) => `Kuyafikeleleka: ${host} (${platform}) — i-OpenAmer ifunyenwe`,
      sshIncompleteHost: 'Faka umphathi we-SSH phambi kokuqhagamshela.',
      sshErrUnreachable:
        'Ayikwazanga ukufikelela kulo mphathi nge-SSH. Jonga umphathi, iphothi, kunye nenethiwekhi yakho.',
      sshErrAuth:
        'Uqinisekiso lwe-SSH lusilele. Layisha isitshixo sakho kwi-ssh-agent (ssh-add) okanye misela i-IdentityFile ku ~/.ssh/config — i-OpenAmer iqhuba i-ssh ngaphandle konxibelelwano.',
      sshErrHostKey:
        'Isitshixo somphathi SITSHA TSHINTSHA ukusukela okokugqibela uqhagamshele. Qinisekisa ukuba oku kulindelekile, emva koko qhuba ssh-keygen -R <host> kwaye uqhagamshele kwakhona.',
      sshErrNotInstalled:
        'I-OpenAmer ayifakwanga kumphathi okude. Yifake apho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) okanye misela umendo we-OpenAmer.',
      sshErrPlatform:
        'Iqonga elikude alixhaswanga. Imowudi ye-SSH ye-OpenAmer Desktop ixhasa iimphathi ezikude ze-Linux, macOS ne-Windows.',
      sshErrTimeout: 'Uqhagamshelo lwe-SSH luphelelwe lixesha. Umphathi usenokungafikeleleki okanye ulele.',
      sshErrUpdateRequired: 'Hlaziya i-OpenAmer kumphathi okude phambi kokuqhagamshela nge-SSH yedesktop.',
      sshErrUnknown: 'Uqhagamshelo lwe-SSH lusilele.'
    },
    closeSettings: 'Vala iisetingi',
    exportConfig: 'Khupha i-config',
    importConfig: 'Ngenisa i-config',
    resetToDefaults: 'Seta koqingqeleli',
    resetConfirm: 'Seta zonke iisetingi koqingqeleli lwe-OpenAmer?',
    exportFailed: 'Ukukhupha kusilele',
    resetFailed: 'Ukuseta kwakhona kusilele',
    nav: {
      providers: 'Abanikezeli',
      providerAccounts: 'Iiakhawunti',
      providerApiKeys: 'Izitshixo ze-API',
      providerCustomEndpoints: 'Iindawo zokugqibela eziqhelekileyo',
      gateway: 'Isango',
      apiKeys: 'Izixhobo nezitshixo',
      keybinds: 'Iindlela ezimfutshane zebhodi yezitshixo',
      keysTools: 'Izixhobo',
      keysSettings: 'Iisetingi',
      mcp: 'MCP',
      archivedChats: 'Iincoko ezigciniweyo',
      about: 'Malunga',
      billing: 'Intlawulo',
      notifications: 'Izaziso',
      plugins: 'Iiplagini',
      groups: {
        chat: 'Ukuncokola neempendulo',
        connect: 'Ukufikelela nezitshixo',
        behavior: 'Ukuziphatha',
        surface: 'Ujongano',
        system: 'Inkqubo'
      },
      appearanceViews: {
        display: 'Umboniso',
        language: 'Ulwimi',
        pet: 'Umlingani',
        theme: 'Umxholo'
      },
      modelViews: {
        main: 'Imodeli engundoqo',
        fallback: 'Iimodeli zokubuyela',
        auxiliary: 'Iimodeli ezincedisayo',
        subagents: 'Iiarhente ezingaphantsi',
        moa: 'Umxube wee-arhente'
      }
    },
    plugins: {
      title: 'Iiplagini zedesktop',
      blurb:
        'Izandiso ze-UI ezilayishwe kule app — ezidityaniswe nolwakhiwo, okanye ezifakwe kwifolda yeeplagini zedesktop (kuquka ezo zibhalwa yi-OpenAmer). Ukuzicima kuyayikhulula iplagiini ngoko nangoko kwaye kuhlala kusebenza nangemva kokuqalisa kwakhona.',
      count: n => `${n} ifakiwe`,
      openFolder: 'Vula ifolda yeeplagini',
      rescan: 'Khangela kwakhona',
      reveal: 'Bonisa kumphathi weefayile',
      enable: 'Vula',
      disable: 'Cima',
      failed: 'kusilele',
      empty: 'Akukho plagiini zedesktop ezifakiweyo okwangoku.',
      kinds: {
        bundled: 'edityanisiweyo',
        disk: 'kwiDisk',
        runtime: 'ixesha lokusebenza'
      },
      manage: 'Lawula i-plugins ze-agent'
    },
    notifications: {
      title: 'Izaziso',
      intro:
        'Izaziso zedesktop zomthonyama, ezahlukileyo kwiitoast zangaphakathi kwapp. Ezi zezendawo yesixhobo — ikhompyutha nganye igcina iisetingi zayo.',
      enableAll: 'Vula izaziso',
      enableAllDesc: 'Isitshixo esiyintloko. Cima oku ukuze uthule zonke izaziso ezingezantsi.',
      focusedHint: 'Izilumkiso zokugqiba zivakala kuphela xa i-OpenAmer ikwangasemva.',
      kinds: {
        approval: {
          label: 'Kufuneka mvume',
          description: 'Umyalelo ulindele ukuba uwuvume okanye uwale.'
        },
        input: {
          label: 'Kufuneka igalelo',
          description: 'I-OpenAmer ibuza umbuzo okanye idinga igama lokugqitha okanye imfihlo.'
        },
        turnDone: {
          label: 'Impendulo ilungile',
          description: 'Ijiko lagqiba ngelixa i-OpenAmer yayingasemva.'
        },
        turnError: {
          label: 'Ijiko lisilele',
          description: 'Ijiko laphela ngempazamo.'
        },
        backgroundDone: {
          label: 'Umsebenzi wangasemva ugqibile',
          description: 'Umyalelo wetheminali wangasemva ugqibile.'
        },
        credits: {
          label: 'Izilumkiso zeekhredithi',
          description: 'Ukufikelela kwiikhredithi kumisiwe okanye kubuyiselwe.'
        }
      },
      test: 'Thumela isaziso sovavanyo',
      testTitle: 'OpenAmer',
      testBody: 'Izaziso ziyasebenza.',
      testSent:
        'Uvavanyo luthunyelwe. Ukuba akukho nto ivela, jonga iimvume zezaziso ze-OS yakho kunye neFocus/Do Not Disturb.',
      testUnsupported: 'Le nkqubo ayixhasi izaziso zomthonyama.',
      completionSoundTitle: 'Isandi sokugqiba',
      completionSoundDesc: 'Sidlalwa xa ijiko le-arhente ligqiba. Khetha ipreset kwaye uyibone apha.',
      completionSoundPreview: 'Umboniso'
    },
    sections: {
      model: 'Imodeli',
      chat: 'Incoko',
      appearance: 'Inkangeleko',
      workspace: 'Indawo yokusebenza',
      safety: 'Ukhuseleko',
      memory: 'Imemori nomxholo',
      voice: 'Ilizwi',
      advanced: 'Okuphezulu'
    },
    searchPlaceholder: {
      about: 'Malunga ne-OpenAmer Desktop',
      config: 'Khangela iisetingi...',
      gateway: 'Uqhagamshelo lwesango...',
      keys: 'Khangela izitshixo ze-API...',
      mcp: 'Khangela iiseva ze-MCP...',
      sessions: 'Khangela iiseshini ezigciniweyo...'
    },
    modeOptions: {
      light: {
        label: 'Ukukhanya',
        description: 'Imiphezulu yedesktop eqaqambileyo'
      },
      dark: {
        label: 'Ubumnyama',
        description: 'Indawo yokusebenza engakhanyisi kakhulu'
      },
      system: {
        label: 'Inkqubo',
        description: 'Landela inkangeleko ye-OS'
      }
    },
    appearance: {
      title: 'Inkangeleko',
      intro:
        'Ezi ziintandokazi zokubonisa zedesktop kuphela. Imowudi ilawula ukuqaqamba; itimu ilawula iphalethi ye-accent kunye nesimbo somphezulu wencoko.',
      colorMode: 'Imowudi yemibala',
      colorModeDesc: 'Khetha imowudi esisigxina okanye vumela i-OpenAmer ilandele isetingi senkqubo yakho.',
      toolViewTitle: 'Umboniso wokufowuna kwezixhobo',
      toolViewDesc: 'I-Product ifihla imithwalo yezixhobo ekrwada; i-Technical ibonisa igalelo/imvelaphi epheleleyo.',
      uiScaleTitle: 'Isikali se-UI',
      uiScaleDesc: (percent: number) =>
        `Ikala umbhalo nezilawuli kuyo yonke iapp. I-Cmd/Ctrl kunye no +, - no 0 nayo iyasebenza. Okwangoku: ${percent}%.`,
      translucencyTitle: 'Ukukhanya kwefestile',
      translucencyDesc: 'Jonga idesktop yakho kwifestile yonke. I-macOS ne-Windows kuphela.',
      backdropTitle: 'Umva wencoko',
      backdropDesc: 'Umfanekiso omfiliba wesithombe emva kwencoko.',
      embedsTitle: 'Izifakelo ezingaphakathi',
      embedsDesc:
        'Umboniso otyebileyo ulayishwa kwiiwebhusayithi zomntu wesithathu (YouTube, X, …). I-Ask ibonisa indawo ebambeleyo de uvume nganye; i-Always izilayisha ngokuzenzekelayo; i-Off igcina amakhonkco alula.',
      embedsAsk: 'Buza',
      embedsAlways: 'Soloko',
      embedsOff: 'Icimile',
      embedsReset: (count: number) => `Seta kwakhona ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'Iphrothi',
      productDesc: 'Umsebenzi wezixhobo onobuntu kunye neenkcenye ezimfutshane.',
      technical: 'Ezobuchwepheshe',
      technicalDesc: 'Fakela ii-arg/iziphumo zezixhobo ezikrwada neenkcukacha ezisezantsi.',
      themeTitle: 'Itimu',
      themeDesc: 'Iiphalethi zedesktop kuphela. Imowudi ekhethiweyo isetyenziswa ngaphezulu.',
      themeProfileNote: profile => `Igcinelwe iprofayile ${profile} — iprofayile nganye igcina itimu yayo.`,
      installTitle: 'Faka ku-VS Code',
      installDesc:
        'Namathisela i-id yesandiso se-Marketplace (umz. dracula-theme.theme-dracula) ukuguqula itimu yayo yemibala ibe yiphalethi yedesktop.',
      installPlaceholder: 'umshicileli.isalathiso',
      installButton: 'Faka',
      installing: 'Iyafaka…',
      installError: 'Ayikwazanga ukufaka loo timu.',
      installed: name => `Kufakiwe “${name}”.`,
      removeTheme: 'Susa itimu',
      importedBadge: 'Ingenisiwe',
      pet: {
        title: 'Isilwanyana',
        intro:
          'Yamkela umascot we-petdex ophilayo ondanda phezu kweapp kwaye usabela koko i-OpenAmer ikwenzayo — ubaleka xa izixhobo zisebenza, uvuyisana xa kuphumelele, ukhathazeka xa kukho iimpazamo.',
        restartHint:
          'Izilwanyana zidinga ukuqalisa kwakhona ngokukhawuleza — iapp esebenzayo yaqala phambi kokuba lo msebenzi wongezwe. Phuma kwaye uvule kwakhona i-OpenAmer, emva koko ubuyele apha.',
        on: 'Ivuliwe',
        off: 'Icimile',
        scaleTitle: 'Ubungakanani',
        scaleDesc: 'Tshintsha ubungakanani bomascot ondandayo. Kusebenza kuyo yonke indawo ngoko nangoko.',
        roamTitle: 'Zula',
        roamDesc: 'Vumela isilwanyana sizule ifestile ngokwaso xa singenzi nto.',
        chooseTitle: 'Khetha isilwanyana',
        chooseDesc: 'Ukukhetha esinye kuyasifaka (ukuba kuyimfuneko) kwaye kusenze sisebenze.',
        searchPlaceholder: 'Khangela izilwanyana…',
        unreachable:
          'Ayikwazanga ukufikelela kwigalari ye-petdex. Jonga uqhagamshelo lwakho kwaye uvule kwakhona eli phepha.',
        noMatch: query => `Akukho zilwanyana ezihambelana no "${query}".`,
        installedTag: 'ifakiwe',
        generatedTag: 'Yenziwe',
        countCapped: (cap, total) => `Kuboniswa ${cap} kokungu-${total} — bhala ukuze unciphise.`,
        count: n => `${n} ipet ${n === 1 ? '' : 's'}.`,
        uninstall: name => `Susa ${name}`,
        delete: name => `Cima ${name}`,
        deleteTitle: name => `Cima ${name}?`,
        deleteBody: 'Oku kucima isilwanyana ngonaphakade — asinakufakwa kwakhona.',
        deleteConfirm: 'Cima',
        rename: name => `Thiya igama ${name}`,
        renameTitle: 'Thiya igama lesilwanyana',
        renamePlaceholder: 'Tha igama lesilwanyana sakho',
        renameSave: 'Gcina',
        exportPet: name => `Khupha ${name}`,
        adoptFailed: slug => `Ayikwazanga ukwamkela ${slug}`,
        uninstallFailed: slug => `Ayikwazanga ukususa ${slug}`,
        renameFailed: slug => `Ayikwazanga ukuthiya igama ${slug}`,
        exportFailed: slug => `Ayikwazanga ukukhupha ${slug}`,
        noneAvailable: 'Akukho zilwanyana zikhoyo ukuze zivulwe ngoku.',
        turnOnFailed: 'Ayikwazanga ukuvula isilwanyana.',
        turnOffFailed: 'Ayikwazanga ukucima isilwanyana.'
      },
      themeDescriptions: {
        cyberpunk: 'Uhlaza lwe-neon phezu komnyama — itheminali ye-matrix',
        ember: 'Icrimson efudumeleyo kunye nobhedu — i-vibe yefoji',
        midnight: 'I-blue-violet enzulu ene-accents ezipholileyo',
        mono: 'Igrey-scale ecocekileyo — ilula kwaye igxile',
        openamer: 'Iiglasi ezingenambala ezine-accents eziluhlaza ze-OpenAmer',
        'openamer-2026':
          'Iingwevu ezingathathi hlangothi, izenzo ezikufutshane nomnyama, i-composer yepilisi — umgangatho ka-2026',
        slate: 'I-slate eluhlaza epholileyo — itheme yomphuhlisi egxileyo',
        'openamer-2027':
          'Ikhanvasi yephepha elingqamekileyo, ubumnyama be-obsidian, umqondiso omnye oluhlaza okwesibhulu — umgangatho ka-2027'
      },
      themeSearchPlaceholder: 'Khangela iithemes zakho okanye i-VS Code Marketplace…',
      themeMarketplaceTag: 'Evela kwi-VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Idesikhithophu',
      version: value => `Inguqulo ${value}`,
      versionUnavailable: 'Inguqulo ayifumaneki',
      updates: 'Uhlaziyo',
      checkNow: 'Jonga ngoku',
      checking: 'Iyajonga…',
      seeWhatsNew: 'Jonga okutsha',
      updateNow: 'Hlaziya ngoku',
      releaseNotes: 'Amanqaku okukhutshwa',
      onLatest: 'Usebenzisa eyona nguqulo intsha.',
      installing: 'Uhlaziyo luyafakwa ngoku.',
      cantUpdate: 'Olu lwakhiwo alunakuzihlaziya ngokwalo ngaphakathi kweapp.',
      cantReach: 'Asikwazanga ukufikelela kwiseva yohlaziyo.',
      tapCheck: 'Cofa "Jonga ngoku" ukuze ukhangele uhlaziyo.',
      updateReady: count => `Uhlaziyo olutsha lulungile (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Kwajongwa okokugqibela ${age}`,
      justNowSuffix: ' · ngoku kanye',
      automaticUpdates: 'Uhlaziyo oluzenzekelayo',
      automaticUpdatesDesc: 'I-OpenAmer ijonga uhlaziyo ngokuzenzekelayo ngasemva kwaye ikwazisa xa olunye lulungile.',
      branchCommit: (branch, commit) => `Isebe ${branch} · Ikhoriso ${commit}`,
      never: 'akuzange',
      justNow: 'ngoku kanye',
      minAgo: count => `${count} min ezidlulileyo`,
      hoursAgo: count => `${count} iiyure ezidlulileyo`,
      daysAgo: count => `${count} iintsuku ezidlulileyo`
    },
    config: {
      none: 'Akukho',
      noneParen: '(akukho)',
      builtinOnly: 'Okwakhelweyo kuphela',
      notSet: 'Akumiselwanga',
      commaSeparated: 'amaxabiso ahlulwe ngekoma',
      loading: 'Iyalayisha i-config ye-OpenAmer...',
      emptyTitle: 'Akukho nto ilungiselelwayo',
      emptyDesc: 'Eli candelo alinazisetingi zilungiselelwayo.',
      failedLoad: 'Iisetingi zasilela ukulayisha',
      autosaveFailed: 'Ukugcina okuzenzekelayo kusilele',
      imported: 'I-config ingenisiwe',
      invalidJson: 'I-JSON ye-config ayisebenzi',
      keepAwakeTitle: 'Gcina ikhompyutha iphaphile',
      keepAwakeDesc:
        'Yeka lo matshini ukulala ukuze imisebenzi emide okanye yasebusuku iqhubeke. Isiboniso sisengafipala.'
    },
    credentials: {
      pasteKey: 'Namathisela isitshixo',
      pasteLabelKey: label => `Namathisela isitshixo se-${label}`,
      optional: 'Ngokuzithandela',
      enterValueFirst: 'Faka ixabiso kuqala.',
      couldNotSave: 'Ayikwazanga ukugcina isiqinisekiso.',
      remove: 'Susa',
      getKey: 'Fumana isitshixo',
      saving: 'Iyagcina'
    },
    envActions: {
      actionsFor: label => `Izenzo ze-${label}`,
      credentialActions: 'Izenzo zesiqinisekiso',
      manageInKeys: 'Lawula kwiZitshixo ze-API',
      docs: 'Amaxwebhu',
      hideValue: 'Fihla ixabiso',
      revealValue: 'Bonisa ixabiso',
      replace: 'Faka endaweni',
      set: 'Misela',
      clear: 'Cima'
    },
    keys: {
      loading: 'Iyalayisha izitshixo ze-API neziqinisekiso...',
      failedLoad: 'Izitshixo ze-API zasilela ukulayisha',
      empty: 'Akukho nto ilungiselelweyo kolu candelo okwangoku.'
    },
    mcp: {
      loading: 'Iyalayisha iiseva ze-MCP...',
      failedLoad: 'I-config ye-MCP yasilela ukulayisha',
      nameRequiredTitle: 'Igama liyafuneka',
      nameRequiredMessage: 'Nika le seva ye-MCP isitshixo se-config.',
      objectRequired: 'I-config yeseva kufuneka ibe yinto ye-JSON',
      invalidJson: 'I-JSON ye-MCP ayisebenzi',
      saveFailed: 'Ukugcina kusilele',
      removeFailed: 'Ukususa kusilele',
      gatewayUnavailableTitle: 'Isango alifumaneki',
      gatewayUnavailableMessage: 'Qhagamshela isango kwakhona phambi kokulayisha kwakhona i-MCP.',
      reloadedTitle: 'Izixhobo ze-MCP zilayishwe kwakhona',
      reloadedMessage: 'Iischema ezintsha zezixhobo zisebenza kumajiko amatsha.',
      reloadFailed: 'Ukulayisha kwakhona i-MCP kusilele',
      savedTitle: 'Iseva ye-MCP igciniwe',
      savedMessage: name => `${name} isebenza emva kokulayisha kwakhona i-MCP.`,
      newServer: 'Iseva entsha',
      reload: 'Layisha kwakhona i-MCP',
      reloading: 'Iyalayisha kwakhona...',
      emptyTitle: 'Akukho seva ze-MCP',
      emptyDesc: 'Yongeza iseva ye-stdio okanye ye-HTTP ukuveza izixhobo ze-MCP.',
      disabled: 'icinyiwe',
      editServer: 'Hlela iseva',
      name: 'Igama',
      serverJson: 'I-JSON yeseva',
      remove: 'Susa',
      saveServer: 'Gcina iseva',
      test: 'Vavanya uqhagamshelo',
      testing: 'Iyavavanya...',
      testOk: count => `Kuqhagamshelwe — ${count} tool${count === 1 ? '' : 's'} iyafumaneka`,
      testFailed: 'Uqhagamshelo lusilele',
      enableServer: name => `Vula ${name}`,
      disableServer: name => `Cima ${name}`,
      serverEnabled: name => `${name} ivuliwe — isebenza kwiiseshini ezintsha.`,
      serverDisabled: name => `${name} icinyiwe — isebenza kwiiseshini ezintsha.`,
      toggleFailed: name => `Kwehlulekile ukuguqula ${name}`,
      tabServers: 'Iiseva',
      tabCatalog: 'Ikhathalogu',
      catalogLoading: 'Iyalayisha ikhathalogu ye-MCP...',
      catalogLoadFailed: 'Ikhathalogu ye-MCP yasilela ukulayisha',
      catalogEmpty: 'Akukho zinto zekhathalogu zikhoyo.',
      catalogInstalled: 'Ifakiwe',
      catalogEnabled: 'Ivuliwe',
      catalogNeedsInstall: 'Idinga ukwakhiwa',
      catalogInstall: 'Faka',
      catalogInstalling: 'Iyafaka...',
      catalogInstallStarted: name => `Iyafaka ${name}... isebenza kwiiseshini ezintsha xa igqibile.`,
      catalogInstallFailed: name => `Kwehlulekile ukufaka ${name}`,
      catalogEnvPrompt: name => `${name} idinga iziqinisekiso`,
      catalogEnvRequired: 'Gcwalisa amaxabiso afunekayo phambi kokufaka.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ivuliwe`,
      statusConnecting: 'Iyaqhagamshela…',
      statusNeedsAuth: 'Idinga uqinisekiso',
      statusError: 'Impazamo',
      statusOff: 'Icimile',
      allServers: 'Zonke iiseva',
      authenticatedTitle: 'Iqinisekisiwe',
      authenticatedMessage: (server, count) => `${server}: ${count} izixhobo`,
      waitingForBrowser: 'Ilindele ibhrawuza…',
      authenticate: 'Qinisekisa',
      unsavedConnect: 'Akugcinwanga — gcina i-mcp.json ukuze uqhagamshele.',
      enableTool: tool => `Vula ${tool}`,
      disableTool: tool => `Cima ${tool}`,
      noOutput: 'Akukho mvelaphi okwangoku.'
    },
    model: {
      loading: 'Iyalayisha i-config yemodeli...',
      appliesDesc:
        'Isebenza kwiiseshini ezintsha. Sebenzisa umkhethi wemodeli kumbhali ukutshintsha incoko esebenzayo ngokukhawuleza.',
      provider: 'Umnikezeli',
      model: 'Imodeli',
      applying: 'Iyasebenzisa...',
      defaultsLabel: 'Okuqhelekileyo',
      reasoning: 'Ukuqiqa',
      reasoningOff: 'Icimile',
      defaultsFailed: 'Kwehlulekile ukugcina okuqhelekileyo kwemodeli',
      auxiliaryTitle: 'Iimodeli ezincedisayo',
      resetAllToMain: 'Seta konke kwimodeli eyintloko',
      auxiliaryDesc:
        'Imisebenzi encedisayo isebenza kwimodeli eyintloko ngokungagqibekanga. Yabela imodeli ezineleyo kuwuphi na umsebenzi ukuze ugqithe.',
      setToMain: 'Misela kwimodeli eyintloko',
      change: 'Tshintsha',
      autoUseMain: 'okuzenzekelayo · sebenzisa imodeli eyintloko',
      providerDefault: '(okungagqibekanga kommikezeli)',
      fallbackAdd: 'Yongeza indlela yokubuyela',
      fallbackEmpty: 'Akukho modeli zokubuyela — kusetyenziswa imodeli engagqibekanga ngaphandle kokuba isilele.',
      notInCatalog: 'ayikho kuluhlu lweemodeli zalo mnikezeli — iifowuni zisenokubuyela kugcino.',
      tasks: {
        vision: {
          label: 'Umbono',
          hint: 'Uhlalutyo lomfanekiso'
        },
        web_extract: {
          label: 'Ukukhupha iwebhu',
          hint: 'Ukushwankathela iphepha'
        },
        compression: {
          label: 'Uxinzelelo',
          hint: 'Ukudibanisa umxholo'
        },
        skills_hub: {
          label: 'Iziko lezakhono',
          hint: 'Ukukhangela izakhono'
        },
        approval: {
          label: 'Imvume',
          hint: 'Ukuvuma okuzenzekelayo okukrelekrele'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ukuhambisa izixhobo ze-MCP'
        },
        title_generation: {
          label: 'Ukuvelisa isihloko',
          hint: 'Izihloko zeeseshini'
        },
        curator: {
          label: 'Umlondolozi',
          hint: 'Ukuphonononga ukusetyenziswa kwezakhono'
        }
      },
      moaDesc:
        'Lungisa iipresets ezinamagama ezibonakala njengemodeli phantsi komnikezeli we-Mixture of Agents. I-aggregator yimodeli esebenzayo - iqhuba inyathelo ngalinye lomjikelo wezixhobo kwaye uninzi lweendleko zokusebenza zihlawuliswa kumnikezeli wayo.',
      staleAux: (count, names, provider) =>
        `${count} umsebenzi oncedisayo${count === 1 ? '' : 's'} (${names}) usaqhutyelwa ku-${provider}, hayi kwimodeli yakho ephambili.`,
      otherProviders: 'abanye abanikezeli',
      setDefault: 'Yenza okungagqibekanga',
      addPreset: 'Yongeza ipreset',
      addReference: 'Yongeza imodeli yereferensi',
      aggregator: 'Umhlanganisi'
    },
    providers: {
      connectAccount: 'Qhagamshela iakhawunti',
      haveApiKey: 'Unesitshixo se-API endaweni yoko?',
      intro:
        'Ngena ngomrhumo — akukho sitshixo se-API sokukhuphela. I-OpenAmer iqhuba ukungena kwebhrawuza yakho, apha kule app.',
      connected: 'Kuqhagamshelwe',
      collapse: 'Songa',
      connectAnother: 'Qhagamshela omnye umnikezeli',
      otherProviders: 'Abanye abanikezeli',
      disconnect: 'Qhawula',
      disconnectInTerminal: 'Qhawula (iqhuba umyalelo wokususa kwitheminali)',
      removeConfirm: provider => `Susa ${provider}?`,
      removeExternalGeneric: provider => `${provider} ilawulwa yi-CLI yayo — yisuse apho.`,
      removeKeyManaged: provider => `${provider} ilungiselelwe kwisitshixo se-API. Yisuse kwiZitshixo ze-API.`,
      removeTerminalConfirm: (provider, command) =>
        `Qhawula ${provider}? Oku kuqhuba "${command}" kwitheminali ukucima isiqinisekiso.`,
      removeTerminalRunning: provider => `Iqhuba ukuqhawula kwe-${provider} kwitheminali…`,
      removedTitle: 'Iakhawunti isusiwe',
      removedMessage: provider => `${provider} isusiwe.`,
      failedRemove: provider => `Ayikwazanga ukususa ${provider}`,
      noProviderKeys: 'Akukho zitshixo ze-API zomnikezeli zikhoyo.',
      searchKeys: 'Khangela abanikezeli…',
      noKeysMatch: 'Akukho mnikezeli uhambelana nokukhangela kwakho.',
      localEndpoint: {
        title: 'Indawo yokugqibela yendawo / eyeqhelekileyo',
        description:
          'Jonga i-OpenAmer kuyo nayiphi na indawo yokugqibela ehambelana ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, njl).'
      },
      loading: 'Iyalayisha abanikezeli...'
    },
    sessions: {
      loading: 'Iyalayisha iiseshini ezigciniweyo…',
      archivedTitle: 'Iiseshini ezigciniweyo',
      archivedIntro:
        'Iincoko ezigciniweyo zifihliwe kwibha esecaleni kodwa zigcina yonke imiyalezo yazo. Ctrl/⌘-cofa incoko kwibha esecaleni ukuyigcina.',
      emptyArchivedTitle: 'Akukho nto igciniweyo',
      emptyArchivedDesc: 'Gcina incoko ukuyifihla apha.',
      unarchive: 'Susa ukugcinwa',
      deletePermanently: 'Cima ngonaphakade',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kubuyiselwe',
      deleteConfirm: title => `Cima ngonaphakade "${title}"? Oku akunakubuyiselwa.`,
      autoArchiveTitle: 'Gcina ngokuzenzekelayo iincoko ezindala',
      autoArchiveDesc:
        'Gcina ngokuzenzekelayo iincoko ongazange uzichukumise ixesha. Iincoko eziphiniweyo azikaze zigcinwe, kwaye akukho nto icinywayo — iincoko ezigciniweyo zifudukela apha.',
      autoArchiveDaysLabel: 'Gcina emva kwe',
      autoArchiveDaysUnit: 'iintsuku zokungasebenzi',
      autoArchiveFailed: 'Ayikwazanga ukuhlaziya ukugcina okuzenzekelayo',
      defaultDirTitle: 'Ifolda yeprojekthi engagqibekanga',
      defaultDirDesc:
        'Iiseshini ezintsha ziqala kule folda ngaphandle kokuba ukhetha enye. Yiyeke ingamiselwanga ukuze usebenzise ifolda yasekhaya.',
      defaultDirUpdated:
        'Ifolda yeprojekthi engagqibekanga ihlaziyiwe — qalisa incoko entsha (Ctrl/⌘+N) ukuze isebenze',
      defaultsTo: label => `Kukungagqibekanga ${label}.`,
      change: 'Tshintsha',
      choose: 'Khetha',
      clear: 'Cima',
      notSet: 'Akumiselwanga',
      failedLoad: 'Ayikwazanga ukulayisha iiseshini ezigciniweyo',
      unarchiveFailed: 'Ukususa ukugcinwa kusilele',
      deleteFailed: 'Ukucima kusilele',
      updateDirFailed: 'Ayikwazanga ukuhlaziya ifolda engagqibekanga',
      clearDirFailed: 'Ayikwazanga ukucima ifolda engagqibekanga'
    },
    toolsets: {
      loadingConfig: 'Iyalayisha i-config',
      savedTitle: 'Isiqinisekiso sigciniwe',
      savedMessage: key => `${key} ihlaziyiwe.`,
      removedTitle: 'Isiqinisekiso sisusiwe',
      removedMessage: key => `${key} isusiwe.`,
      failedSave: key => `Kwehlulekile ukugcina ${key}`,
      failedRemove: key => `Kwehlulekile ukususa ${key}`,
      failedReveal: key => `Kwehlulekile ukubonisa ${key}`,
      removeConfirm: key => `Susa ${key} ku-.env?`,
      set: 'Misela',
      notSet: 'Akumiselwanga',
      selectedTitle: 'Umnikezeli ukhethiwe',
      selectedMessage: provider => `${provider} iyasebenza ngoku.`,
      failedSelect: provider => `Kwehlulekile ukukhetha ${provider}`,
      failedLoad: 'I-config yezixhobo yasilela ukulayisha',
      noProviderOptions:
        'Eli seti lezixhobo alinazo iinketho zomnikezeli — livule kwaye lisebenza noluseto lwakho lwangoku.',
      noProviders: 'Akukho banikezeli bakhoyo kule seti yezixhobo ngoku.',
      ready: 'Ilungile',
      needsSignIn: 'Idinga ukungena',
      needsSetup: 'Idinga useto',
      openamerIncluded: 'Kubandakanyiwe nomrhumo we-OpenAmer — ngena kwiPortal ye-OpenAmer ukuyisebenzisa.',
      openamerAuthNeededTitle: 'Ngena kwiPortal ye-OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} igciniwe kodwa ayiyi kusebenza de ungene kwiPortal ye-OpenAmer.`,
      openamerAuthSignIn: 'Ngena',
      openamerAuthDoneTitle: 'IPortal ye-OpenAmer iqhagamshelwe',
      openamerAuthDoneMessage: 'Imva yakho yomrhumo iyasebenza ngoku.',
      openamerAuthFailed: 'Ukungena kwiPortal ye-OpenAmer akuphelelanga',
      noApiKeyRequired: 'Akukho sitshixo se-API sifunekayo.',
      postSetupHint: step =>
        `Lo mva udinga ufakelo kanye (${step}). Usebenza kulo matshini — kungathatha imizuzu embalwa.`,
      postSetupInstalledHint: 'Ifakiwe. Phinda uqhube useto kuphela ukuba kukho into eyaphukileyo.',
      postSetupRun: 'Qhuba useto',
      postSetupRerun: 'Phinda uqhube useto',
      postSetupInstalled: 'Ifakiwe',
      postSetupRunning: 'Iyafaka…',
      postSetupStarting: 'Iyaqalisa…',
      postSetupCompleteTitle: 'Useto luphelile',
      postSetupCompleteMessage: step => `${step} ifakiwe.`,
      postSetupErrorTitle: 'Useto luphele ngeempazamo',
      postSetupErrorMessage: step => `Jonga ilog ye-${step}.`,
      postSetupFailed: step => `Kwehlulekile ukuqhuba useto lwe-${step}`,
      webSearchActive: backend => `Ukhangela: ${backend}`,
      webExtractActive: backend => `Ukukhupha: ${backend}`,
      webCapabilityUnset: 'akumiselwanga',
      webUseForSearch: 'Sebenzisa kukhangela',
      webUseForExtract: 'Sebenzisa kukukhupha',
      webUsedForSearch: 'Umva wokukhangela',
      webUsedForExtract: 'Umva wokukhupha',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ilawula ngoku i-${capability} yewebhu.`,
      failedSelectCapability: provider => `Kwehlulekile ukumisela ${provider}`,
      loadingModels: 'Iyalayisha ikhathalogu yeemodeli...',
      modelSectionTitle: 'Imodeli',
      modelCount: count => `${count} imodeli ${count === 1 ? '' : 's'}`,
      modelInUse: 'Iyasebenza',
      modelDefault: 'okungagqibekanga',
      modelInactiveHint: 'Khetha lo mva kuqala ukutshintsha imodeli yawo.',
      modelSelectedTitle: 'Imodeli ikhethiwe',
      modelSelectedMessage: model => `${model} isebenza kwiiseshini ezintsha.`,
      failedSelectModel: model => `Kwehlulekile ukukhetha ${model}`,
      terminalBackend: {
        sectionTitle: 'Umva wokuphumeza',
        loading: 'Ijonga imva yokuphumeza…',
        failedLoad: 'Ayikwazanga ukulayisha imva yetheminali',
        ready: 'Ilungile',
        needsSetup: 'Idinga useto',
        unavailable: 'Ayifumaneki',
        inUse: 'Iyasebenza',
        selectedTitle: 'Umva ukhethiwe',
        selectedMessage: backend =>
          `Imiyalelo yetheminali isebenza ngoku nge-${backend}. Isebenza kwiiseshini ezintsha.`,
        failedSelect: backend => `Kwehlulekile ukukhetha ${backend}`,
        needsSetupHint: 'Ungakhetha lo mva ngoku — imiyalelo iya kusilela de useto luphele.'
      }
    },
    customEndpoints: {
      title: 'Ii-endpoint ezilungiselelweyo',
      delete: 'Cima i-endpoint',
      emptyTitle: 'Akukho ii-endpoint zesiko',
      emptyDesc: 'Yongeza i-endpoint ehambelana ne-OpenAI ngezantsi.',
      providerId: 'ID yomnikeli',
      endpointUrl: 'URL ye-endpoint',
      defaultModel: 'Imodeli emiselweyo',
      apiKey: 'Isitshixo se-API',
      useForNewChats: 'Sebenzisa kwiincoko ezintsha',
      discover: 'Fumanisa iimodeli',
      newEndpoint: 'I-endpoint entsha'
    },
    computerUse: {
      checking: 'Kuhlola imeko ye-Computer Use…',
      installHint: 'Faka i-backend ye-cua-driver ukwenzisa le khompyutha.',
      screenRecording: 'Ukurekhoda iscreen',
      driverHealth: 'Impilo ye-Driver',
      ready: 'I-Computer Use ilungile. Cela i-agent ukuthathe isicaka kwaye ucofe kuyo.'
    },
    uninstall: {
      dangerZone: 'Indawo yobungozi',
      confirm: 'Qinisekisa ukukhipa',
      action: 'Khipa i-OpenAmer',
      guiTitle: 'Khipa i-Chat GUI kuphela',
      guiDesc: 'Susa le app ye-desktop. I-OpenAmer agent, i-config yakho, neencoko zihlala zikhona.',
      guiConsequence: 'i-Chat GUI ye-desktop (le app kunye nedatha yayo)',
      liteTitle: 'Khipa i-GUI kunye ne-agent, gcina idatha yam',
      liteDesc:
        'Susa le app kunye ne-OpenAmer agent, kodwa gcina i-config, iincoko, neemfihlo ukuze uphinde ufake kwakhona.',
      liteConsequence: 'i-Chat GUI kunye ne-OpenAmer agent (i-config, iincoko, neemfihlo zihlala zikhona)',
      fullTitle: 'Khipa yonke into',
      fullDesc:
        'Susa le app, i-agent, kunye na yonke idatha yomsebenzisi - i-config, iincoko, imisebenzi ebekelwe ixeshe, iimfihlo, iilogs.',
      fullConsequence:
        'YONKE INTO - i-Chat GUI, i-OpenAmer agent, kunye na yonke i-config yakho, iincoko, iimfihlo, nee-logs'
    },
    billingUi: {
      threshold: 'Umphawulo',
      thresholdAria: 'Umphawulo wokuziphuzela ngokuzenzekelayo',
      reloadTo: 'Phinda ufake ukuya kwi-',
      reloadToAria: 'Inani lokuziphuzela ngokuzenzekelayo',
      turnOffQuestion: 'Cisha ukuziphuzela ngokuzenzekelayo?',
      turnOff: 'Cisha',
      disable: 'Khubaza',
      openVerification: 'Vula iphepha lokuqinisekisa',
      dismiss: 'Cima',
      waiting: 'Kulindelwe ikhonkco lokuqinisekisa…',
      verifyToContinue: 'Qinisekisa ukuze uqhubeke',
      openPortal: 'Vula ipotala',
      currentPlan: 'Isicwangciso sangoku',
      scheduled: 'Kucwangcisiwe',
      downgrade: 'Yehlisa izinga',
      backToBilling: 'Buyela kwintlawulo',
      plans: 'Izicwangciso',
      noPlans: 'Akukho zicwangciso zikhoyo onokutshintsha kuzo ngoku.',
      tryAgain: 'Zama kwakhona'
    },
    memoryProvider: {
      loadFailed: error => `Ukulayisha iisetingi zomnikezeli wememori kusilele: ${error}`,
      retry: 'Phinda uzame',
      loading: 'Kulayishwa iisetingi zomnikezeli wememori...',
      settingsTitle: label => `Iisetingi ze-${label}`,
      pillSet: label => `${label} isetiwe`,
      pillUnset: label => `${label} ayikasetwanga`,
      fullConfig: 'Uqwalaselo olupheleleyo…'
    }
  },
  commandCenter: {
    branches: 'Amasebe',
    commands: 'Imiyalelo',
    commandCenter: 'Iziko leMiyalelo',
    appearance: 'Inkangeleko',
    settings: 'Iisetingi',
    changeTheme: 'Tshintsha itimu',
    changeColorMode: 'Tshintsha imowudi yemibala…',
    pets: {
      title: 'Izilwanyana',
      placeholder: 'Khangela izilwanyana…',
      loading: 'Iyalayisha igalari ye-petdex…',
      error: 'Ayikwazanga ukufikelela kwigalari ye-petdex.',
      staleBackend: 'Qalisa kwakhona i-OpenAmer ukusebenzisa izilwanyana — umva wangaphambi kulo msebenzi.',
      empty: 'Akukho zilwanyana zihambelanayo.',
      turnOff: 'Cima',
      turnOn: 'Vula',
      installed: 'Ifakiwe',
      generatedTag: 'Yenziwe',
      adoptFailed: 'Ayikwazanga ukwamkela eso silwanyana.',
      toggleFailed: 'Ayikwazanga ukuguqula isilwanyana.',
      noneAvailable: 'Akukho zilwanyana zikhoyo — khetha esinye ngezantsi ukuze ufake.'
    },
    generatePet: {
      title: 'Yenza isilwanyana',
      placeholder: 'Chaza isilwanyana ukuze senziwe…',
      promptHint: 'Bhala inkcazo, emva koko cofa Enter ukuyila iinkangeleko ezine.',
      readyHint: 'Cofa Enter ukuyila iinkangeleko ezine kwinkcazo yakho.',
      generate: 'Yenza',
      generating: 'Iyenza…',
      retry: 'Phinda uzame',
      hatch: 'Qandusela',
      spawning: 'Iyazala…',
      hatching: 'Iqandusela isilwanyana sakho…',
      hatchingSub: 'Isiphilisa…',
      hatched: 'Liqandusile!',
      hatchComposing: 'Kudityaniswa iinxalenye…',
      hatchSaving: 'Sekuza kugqitywa…',
      namePlaceholder: 'Nika isilwanyana sakho igama',
      staleBackend: 'Hlaziya i-OpenAmer ukuze wenze izilwanyana.',
      backgroundHint: 'Ungayivala le festile — i-OpenAmer iza kukwazisa xa igqibile.',
      slowProviderHint: 'Oku kungathatha imizuzu eliqela',
      remix: 'Yenza inguqulelo entsha',
      remixConfirmTitle: 'Yenza inguqulelo entsha yale nkangeleko?',
      hatchRow: (_state, done, total) => `Kuzotywa isakhelo ${done} kwezingu-${total}…`,
      remixConfirmBody: 'Oku kwenza imizobo emitsha kusetyenziswa lo mzobo njengesiqalo. Kungathatha imizuzu eliqela.',
      genericError: 'Ukwenza kusilele — phinda uzame okanye ukhethe icebiso.',
      referenceImageTooLarge: 'Umfanekiso wesalathiso mkhulu kakhulu. Sebenzisa ongaphantsi kwe-16 MB.',
      referenceImageInvalid:
        'Akukwazekanga ukufunda loo mfanekiso wesalathiso. Zama i-PNG, i-JPG, i-WebP okanye i-GIF.',
      adopt: 'Yamkela',
      startOver: 'Qala kwakhona'
    },
    close: 'Vala iziko lemiyalelo',
    paletteTitle: 'Iphalethi yemiyalelo',
    back: 'Emva',
    searchPlaceholder: 'Khangela iiseshini, iimbono nezenzo',
    goTo: 'Yiya ku',
    goToSession: 'Yiya kwiseshini',
    startInBranch: branch => `Incoko entsha ku ${branch}`,
    installTheme: {
      title: 'Faka umxholo…',
      pageTitle: 'Faka umxholo',
      placeholder: 'Khangela kwi-VS Code Marketplace...',
      loading: 'Kukhangelwa kwi-Marketplace...',
      error: 'Akukwazekanga ukufikelela kwi-Marketplace.',
      empty: 'Akukho mixholo ihambelanayo.',
      install: 'Faka',
      installing: 'Kuyafakwa...',
      installed: 'Ifakiwe',
      installs: count => `Kufakwe izihlandlo ezi-${count}`
    },
    settingsFields: 'Iindawo zeesetingi',
    mcpServers: 'Iiseva ze-MCP',
    archivedChats: 'Iincoko ezigcinwe kuvimba',
    sections: {
      maintenance: 'Ulondolozo',
      sessions: 'Iiseshoni',
      system: 'Inkqubo',
      usage: 'Ukusetyenziswa'
    },
    sectionDescriptions: {
      maintenance: 'Uxilongo, iikopi zogcino, umlondolozi kunye nedatha yememori',
      sessions: 'Khangela uze ulawule iiseshoni',
      system: 'Isimo, iilog kunye nezenzo zenkqubo',
      usage: 'Ukusetyenziswa kweethokheni, iindleko kunye nomsebenzi wezakhono ekuhambeni kwexesha'
    },
    nav: {
      newChat: {
        title: 'Iseshoni entsha',
        detail: 'Qala iseshoni entsha'
      },
      settings: {
        title: 'Iisetingi',
        detail: 'Lungiselela i-OpenAmer Desktop'
      },
      skills: {
        title: 'Izakhono',
        detail: 'Izakhono, izixhobo kunye neeseva ze-MCP'
      },
      messaging: {
        title: 'Imiyalezo',
        detail: 'Lungiselela i-Telegram, i-Slack, i-Discord nezinye'
      },
      artifacts: {
        title: 'Iziphumo ezenziweyo',
        detail: 'Khangela kwiziphumo ezenziweyo'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Iphaneli yeeseshoni',
        detail: 'Khangela, phina uze ulawule iiseshoni'
      },
      system: {
        title: 'Iphaneli yenkqubo',
        detail: 'Isimo sesango, iilog, ukuqala kwakhona nokuhlaziya'
      },
      usage: {
        title: 'Iphaneli yokusetyenziswa',
        detail: 'Ukusetyenziswa kweethokheni, iindleko kunye nomsebenzi wezakhono'
      }
    },
    providerNavigate: 'Yiya',
    providerSessions: 'Iiseshoni',
    refresh: 'Hlaziya',
    refreshing: 'Kuyahlaziywa...',
    noResults: 'Akukho ziphumo zihambelanayo zifunyenweyo.',
    pinSession: 'Phina iseshoni',
    unpinSession: 'Susa ukuphina iseshoni',
    exportSession: 'Khuphela ngaphandle iseshoni',
    deleteSession: 'Cima iseshoni',
    noSessions: 'Akukho ziseshoni okwangoku.',
    gatewayRunning: 'Isango lemiyalezo liyasebenza',
    gatewayStopped: 'Isango lemiyalezo limisiwe',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Iiseshoni ezisebenzayo ${count}`,
    restartGateway: 'Qalisa kwakhona isango',
    gatewayRestartFailed: 'Ukuqalisa kwakhona isango kusilele.',
    updateOpenAmer: 'Hlaziya i-OpenAmer',
    actionRunning: 'kuyasebenza',
    actionDone: 'kugqityiwe',
    actionFailed: 'kusilele',
    actionStartedWaiting: 'Isenzo siqalisiwe, kulindelwe isimo...',
    loadingStatus: 'Kulayishwa isimo...',
    recentLogs: 'Iilog zamva nje',
    noLogs: 'Akukho zilog zilayishiweyo okwangoku.',
    days: count => `${count} iintsuku`,
    statSessions: 'Iiseshoni',
    statApiCalls: 'Iifowuni ze-API',
    statTokens: 'Iithokheni ezingenayo/neziphumayo',
    statCost: 'Uqikelelo lweendleko',
    actualCost: cost => `ezona ndleko ${cost}`,
    loadingUsage: 'Kulayishwa idatha yokusetyenziswa...',
    noUsage: period => `Akukho kusetyenziswa kwiintsuku ezi-${period} ezidlulileyo.`,
    retry: 'Phinda uzame',
    dailyTokens: 'Iithokheni zosuku ngalunye',
    input: 'igalelo',
    output: 'isiphumo',
    noDailyActivity: 'Akukho msebenzi wemihla ngemihla.',
    topModels: 'Iimodeli ezisetyenziswa kakhulu',
    noModelUsage: 'Akukho kusetyenziswa kweemodeli okwangoku.',
    topSkills: 'Izakhono ezisetyenziswa kakhulu',
    noSkillActivity: 'Akukho msebenzi wezakhono okwangoku.',
    actions: count => `Izenzo ezi-${count}`,
    logFile: 'Ifayile yelog',
    logLevel: 'Inqanaba',
    logSearchPlaceholder: 'Hluza imigca yelog...',
    maintenance: {
      runOps: 'Uxilongo',
      doctor: 'Qhuba uxilongo',
      doctorDesc: 'Jonga imeko yofakelo, ulungiselelo kunye nabanikezeli',
      securityAudit: 'Uphicotho lokhuseleko',
      securityAuditDesc: 'Jonga ulungiselelo nezakhono ukuze ufumane iisetingi ezinobungozi',
      backup: 'Yenza ikopi yogcino',
      backupDesc: 'Pakisha ulungiselelo, iinkumbulo, izakhono kunye neeseshoni kwifayile ye-ZIP',
      debugShare: 'Yabelana ngedatha yokulungisa iimpazamo',
      debugShareDesc:
        'Layisha ingxelo esuswe ulwazi olubuthathaka kunye neelog, ufumane amakhonkco okwabelana (icinywa ngokuzenzekelayo emva kweeyure ezi-6)',
      debugShareRunning: 'Kulayishwa ingxelo yokulungisa iimpazamo...',
      debugShareLinks: 'Amakhonkco okwabelana',
      debugShareFailed: 'Ukwabelana ngedatha yokulungisa iimpazamo kusilele',
      copyLink: 'Khuphela ikhonkco',
      linkCopied: 'Ikhonkco likhutshelwe',
      curator: 'Umlondolozi wezakhono',
      curatorDesc: 'Uphononongo lwangasemva olugcina kuvimba izakhono ezindala ezenziwe yi-arhente',
      curatorPaused: 'Kunqunyanyisiwe',
      curatorActive: 'Kuyasebenza',
      curatorDisabled: 'Kucinyiwe',
      curatorLastRun: when => `Kugqityelwe ukuqhutywa ${when}`,
      curatorNeverRan: 'Akukaze kuqhutywe',
      pause: 'Nqumamisa',
      resume: 'Qhubeka',
      runNow: 'Qhuba ngoku',
      memoryData: 'Idatha yememori',
      memoryDataDesc: 'Iifayile zememori ezakhelwe ngaphakathi ezifakwa kwiseshoni nganye',
      memoryProvider: name => `Umnikezeli osebenzayo: ${name}`,
      builtinMemory: 'eyakhelwe ngaphakathi',
      memoryFile: 'Imemori ye-arhente (MEMORY.md)',
      userFile: 'Iprofayile yomsebenzisi (USER.md)',
      bytes: size => size,
      empty: 'ayinanto',
      resetMemory: 'Seta kwakhona imemori',
      resetUser: 'Seta kwakhona iprofayile',
      resetAll: 'Seta kwakhona zombini',
      resetConfirm: target => `Cima ${target}? Oku akunakubuyiselwa.`,
      resetDone: files => `Kucinyiwe ${files}.`,
      resetFailed: 'Ukuseta kwakhona imemori kusilele',
      actionStarted: name => `${name} iqalisiwe — kulandelwa ilog...`,
      actionFailed: name => `${name} ayikwazanga ukuqalisa`,
      running: 'Kuyasebenza...',
      viewLog: 'Ilog yesenzo'
    }
  },
  profiles: {
    renameMenu: 'Qhaqa…',
    editSoul: 'Hlela i-SOUL.md…',
    copySetup: 'Kopisha ukusetho',
    copying: 'Kukopisha...',
    modelLabel: 'Umzeko',
    skillsLabel: 'Izakhono',
    notSet: 'Akusetelwe',
    soulDesc: 'Umbuzelo wenkqubo kunye nemiyaliso yophawu ohlanganiswe kule profayili.',
    soulOptional: 'ekhethiweyo',
    soulPlaceholderCloned: 'ikloniwe',
    soulPlaceholderEmpty: 'kungeni',
    unsavedChanges: 'Izinguquko ezingagqityiwe',
    loadingSoul: 'I-SOUL.md ilayishwa...',
    emptySoul: 'I-SOUL.md kungeni — qala ukubhala uphawu...',
    saving: 'Kugcina...',
    saveSoul: 'Gcina i-SOUL.md',
    deleteTitle: 'Susa iprofayili?',
    deleteDescPrefix: 'Okuza kuya kukhulula',
    deleteDescMid: 'kwaye kususe i-',
    deleteDescSuffix: 'udawaka. Oku akukwazi ukubuyiswa.',
    deleting: 'Kususa...',
    createDesc: 'Iiprofayili zizinda ezizodwa ze-OpenAmer: izithamo, izakhono, kunye ne-SOUL.md ezahlukeneyo.',
    nameLabel: 'Igama',
    cloneFrom: 'Kloni ukusuka kwi-',
    cloneFromNone: 'Akukho (kungeni)',
    cloneFromDesc: 'Ikopisha izithamo, izakhono, kunye ne-SOUL.md kwiprofayili ekhethiweyo yomthombo.',
    cloneFromDefault: 'Kloni ukusuka kwiprofayili yedefault',
    cloneFromDefaultDesc: 'Kopisha izithamo, izakhono, kunye ne-SOUL.md kwiprofayili yakho yedefault.',
    nameRequired: 'Igama liyadinga.',
    creating: 'Iyenzwa...',
    createAction: 'Yenza iprofayili',
    renameTitle: 'Qhaqa iprofayili',
    renameDescPrefix: 'Ukutshintsha igama kufumanza i-lawuba yeprofayili kunye nezakhona zokusinga e-',
    renameDescSuffix: '.',
    newNameLabel: 'Igama elitsha',
    renaming: 'Kutshintsha igama...',
    created: 'Iprofayili yenzwe',
    renamed: 'Iprofayili itshintshiwe igama',
    deleted: 'Iprofayili isuswe',
    setupCopied: 'Umyalelo wokusetho ukukopishelwe',
    close: 'Vala iiprofayile',
    nameHint:
      'Oonobumba abancinane, amanani, amaqhagamshela kunye nemigca esezantsi. Kufuneka iqale ngonobumba okanye inani.',
    title: 'Iiprofayile',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Khangela iiprofayile...',
    loading: 'Kulayishwa iiprofayile...',
    newProfile: 'Iprofayile entsha',
    allProfiles: 'Zonke iiprofayile',
    showAllProfiles: 'Bonisa zonke iiprofayile',
    switchToProfile: name => `Tshintshela ku-${name}`,
    manageProfiles: 'Lawula iiprofayile…',
    actionsFor: name => `Izenzo ze-${name}`,
    color: 'Umbala…',
    colorFor: name => `Umbala we-${name}`,
    setColor: color => `Misela umbala ${color}`,
    autoColor: 'Ngokuzenzekelayo',
    noProfiles: 'Akukho ziprofayile okwangoku.',
    selectPrompt: 'Khetha iprofayile ukuze ubone iinkcukacha zayo.',
    refresh: 'Hlaziya iiprofayile',
    refreshing: 'Kuhlaziywa iiprofayile',
    default: 'eyokungagqibekanga',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'indalo',
    defaultBadge: 'Eyokungagqibekanga',
    rename: 'Thiya ngokutsha',
    soulPlaceholder: mode => `Imiyalelo yenkqubo / ubuntu bale profayile.
Shiya kungenanto ukuze ugcine okungagqibekanga kwe-${mode}.`,
    invalidName: hint => `Igama alisebenzi. ${hint}`,
    soulSaved: 'I-SOUL.md igciniwe',
    failedLoad: 'Ukulayisha iiprofayile kusilele',
    failedDelete: 'Ukucima iprofayile kusilele',
    failedCopy: 'Ukukhuphela umyalelo wolungiselelo kusilele',
    failedLoadSoul: 'Ukulayisha i-SOUL.md kusilele',
    failedSaveSoul: 'Ukugcina i-SOUL.md kusilele',
    failedCreate: 'Ukwenza iprofayile kusilele',
    failedRename: 'Ukuthiya iprofayile ngokutsha kusilele'
  },
  statusStack: {
    coding: {
      clean: 'Hlanzile',
      review: 'Phokuphe',
      openChanges: 'Vutela utshintsho',
      openFile: 'Vutela ifayile',
      stage: 'Beka',
      unstage: 'Unyeke umhlaba',
      stageAll: 'Beka konke',
      viewAsTree: 'Bona njengomthi',
      viewAsList: 'Bona njengoluhlu',
      revert: 'Bujikisa',
      revertAll: 'Bujikisa konke',
      revertConfirm: 'Lahla utshintsho kwesi fayile kwaye uyibuyisele kwisikhathini esikwasele? Oku akunakubuyiswa.',
      revertAllConfirm: 'Lahla utshintsho lonke kwaye ubuyisele iifayile kwisikhathini esikwasele? Oku akunakubuyiswa.',
      staged: 'Isekwe',
      noChanges: 'Akukho utshintsho',
      notRepo: 'Akuyona indawo yokusebenza ye-git',
      noDiff: 'Akukho utahluko kuboniseko',
      scopeUncommitted: 'Okungakwamkeliwe',
      scopeBranch: 'Brashi',
      scopeLastTurn: 'Ukugqibela kwakhona',
      commit: 'Wamkela',
      commitAndPush: 'Wamkela kwaye uyiphushele',
      commitPlaceholder: 'Umlayezo (⌘↵ ukuze wamkele)',
      generateCommitMessage: 'Yenza umlayezo wokwamkela',
      stopGenerating: 'Yima ukuyenza',
      createPr: 'Yenza i-PR',
      openPr: 'Vutela i-PR',
      ghMissing: 'Faka i-GitHub CLI (gh) kwaye ungene ngaphakathi ukuze uvule i-PRs',
      agentShip: 'Cela i-OpenAmer ivule i-PR',
      agentShipPrompt:
        'Phokupha utshintsho lwangoku, uwamkele ngomlayezo olucacileyo wokwamkela, uphushele i-brashi, uze uvule i-pull request.',
      newBranch: 'Brashi entsha',
      worktrees: 'Itahegi zomsebenzi',
      title: 'Umthi wokusebenza',
      noBranch: 'Akukho sebe',
      detached: 'ayiqhagamshelwanga kwisebe',
      changed: count => `${count} zitshintshiwe`,
      ahead: count => `${count} phambili`,
      behind: count => `${count} ngasemva`,
      close: 'Vala',
      branchOffFrom: base => `Isebe elitsha elisuka ku-${base}`,
      switchTo: branch => `Tshintshela ku-${branch}`,
      switchFailed: branch => `Akukwazekanga ukutshintshela ku-${branch}`
    },
    agents: 'Ii-arhente',
    background: count => `${count} ngasemva`,
    subagents: count => `${count} I-agente ephantsi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imisebenzi ${done}/${total}`,
    running: 'Kuyasebenza',
    stop: 'Misa',
    dismiss: 'Vala',
    exit: code => `ikhowudi yokuphuma ${code}`
  },
  updates: {
    stages: {
      idle: 'Lungiselela…',
      prepare: 'Lungiselela…',
      fetch: 'Iyakhdown…',
      pull: 'Kufanelephant phi…',
      pydeps: 'Ukuqhubela…',
      update: 'Ukubuyekezela i-OpenAmer…',
      rebuild: 'Ukubuilda kwakhona i-app ye-desktop…',
      restart: 'I-OpenAmer iyaqalisa kwakhona…',
      done: 'Uhlaziyo lugqityiwe',
      manual: 'Hlaziya kwitheminali yakho',
      guiSkew: 'Hlaziya usetyenziso lwedesktop',
      error: 'Uhlaziyo lunqunyanyisiwe'
    },
    checking: 'Kukhangelwa uhlaziyo…',
    checkFailedTitle: 'Akukwazekanga ukukhangela uhlaziyo',
    tryAgain: 'Phinda uzame',
    notAvailableTitle: 'Uhlaziyo alufumaneki',
    unsupportedMessage: 'Le nguqulelo ye-OpenAmer ayikwazi ukuzihlaziya ngaphakathi kusetyenziso.',
    connectionRetry: 'Jonga uqhagamshelo lwakho uze uzame kwakhona.',
    latestBody: 'Usebenzisa inguqulelo yamva nje.',
    latestBodyBackend: 'Inkonzo yangasemva isebenzisa inguqulelo yamva nje.',
    allSetTitle: 'Konke kulungile',
    availableTitle: 'Kukho uhlaziyo olutsha',
    availableBody: 'Inguqulelo entsha ye-OpenAmer ilungele ukufakwa.',
    availableTitleBackend: 'Kukho uhlaziyo lwenkonzo yangasemva',
    availableBodyBackend: 'Inguqulelo entsha yenkonzo yangasemva ye-OpenAmer eqhagamshelweyo ilungele ukufakwa.',
    availableBodyNoChangelog: 'Inguqulelo entsha ilungile. Amanqaku okukhutshwa awafumaneki kolu hlobo lofakelo.',
    updateNow: 'Hlaziya ngoku',
    maybeLater: 'Mhlawumbi kamva',
    moreChanges: count => `+ ${count} ezinye iziguquko${count === 1 ? '' : 's'} zihlanganisiwe.`,
    manualTitle: 'Hlaziya kwitheminali yakho',
    manualBody:
      'Ufake i-OpenAmer ngomgca wemiyalelo, ngoko nohlaziyo luqhutywa apho. Ncamathisela oku kwitheminali yakho:',
    manualPickedUp: 'I-OpenAmer iya kusebenzisa inguqulelo entsha xa uyivula kwakhona.',
    guiSkewTitle: 'Hlaziya usetyenziso lwedesktop',
    guiSkewBody:
      'Inkonzo yangasemva ihlaziyiwe, kodwa le phakheji yosetyenziso lwedesktop ayitshintshanga. Hlaziya okanye ufake kwakhona usetyenziso lwedesktop lwe-OpenAmer (i-AppImage / .deb / .rpm yakho) ukuze zihambelane.',
    copy: 'Khuphela',
    copied: 'Kukhutshelwe',
    done: 'Kugqityiwe',
    applyingBody:
      'Isihlaziyi se-OpenAmer siya kuqhubeka kwifestile yaso size sivule i-OpenAmer kwakhona ngokuzenzekelayo xa sigqibile. Nceda ungayivuli ngokwakho i-OpenAmer ngoxa ihlaziywa.',
    applyingBodyBackend:
      'Inkonzo yangasemva ekude ifaka uhlaziyo yaye iza kuqalisa kwakhona. I-OpenAmer iqhagamshela kwakhona ngokuzenzekelayo xa ibuyile.',
    applyingClose: 'Le festile iza kuvala ngoxa uhlaziyo luqhuba, emva koko i-OpenAmer iya kuzivula kwakhona.',
    errorTitle: 'Uhlaziyo alugqitywanga',
    errorBody: 'Ungakhathazeki — akukho nto ilahlekileyo. Ungaphinda uzame ngoku.',
    notNow: 'Hayi ngoku',
    applyStatus: {
      preparing: 'Kuhlaziywa inkonzo yangasemva…',
      pulling: 'Inkonzo yangasemva iyahlaziywa…',
      restarting: 'Inkonzo yangasemva iyaqalisa kwakhona ukuze ilayishe uhlaziyo…',
      notAvailable: 'Uhlaziyo alufumaneki kule nkonzo yangasemva.',
      failed: 'Uhlaziyo lwenkonzo yangasemva lusilele.',
      noReturn:
        'Inkonzo yangasemva ayibuyelanga ekusebenzeni. Uhlaziyo lusenokuba alugqitywanga — jonga umatshini wenkonzo yangasemva.'
    },
    appErrors: {
      updateLocked:
        'Uhlaziyo luyekiwe: enye ifestile ye-OpenAmer okanye itheminali eqhuba i-openamer igcine olu fakelo luvulekile. Yivale uze uzame kwakhona.',
      updateFailed: 'Uhlaziyo alugqitywanga. Ungakhathazeki — akukho nto ilahlekileyo. Ungaphinda uzame ngoku.'
    }
  },
  zones: {
    showHeader: 'Bonisa iheader',
    hideHeader: 'Fihla iheader',
    minimize: 'Yenza mncincizo',
    restore: 'Phumisa kwakhona',
    closeRunningTitle: 'Uvala ithebhu elisebenzayo?',
    closeRunningBody:
      'Ichat esisebenzayo, okanye ilinde igxinputo yakho. Ukuvala ithebhu kuyifihla—iseshini sisalela intuthuko yalo futhi singavulwa kwakhona kwisidebar.',
    closeRunningConfirm: 'Vala ithebhu',
    closeOthers: 'Vala ezinye',
    closeToRight: 'Vala ngakunene',
    closeAll: 'Vala zonke',
    newSessionTab: 'Ithebhu leseshini entsha',
    dirUp: 'phezulu',
    dirDown: 'phantsi',
    dirLeft: 'ngasekhohli',
    dirRight: 'ngakunene',
    pluginDisabledBody: 'Yivumele kwakhona kwiZicwangiso → IiPlugini ukuze iphaneli iphinde.',
    editTitle: 'Ukuhleleka',
    editHint: 'Khetha ukuhleleko, okanye uhambise iiphaneli phakathi kwezinda. Cofa ngokunye inda ukuze uyahlule.',
    reset: 'Seta kwakhona',
    templates: 'Iitemplate',
    custom: 'Ngokwezifiso',
    newGridLayout: 'Ukuhleleko lwegridi entsha',
    saveCurrentAs: 'Gcina ukuhleleko lwangoku njengetemplate',
    nameLayoutPlaceholder: 'Biza esi ukuhleleko…',
    zoneEditorTitle: 'Umhleli wezinda',
    editorHintPre: 'Cofa ukuze uyahlule ·',
    editorHintPost:
      'uguqula umgqibelo · uhambise kuzinda ukuze udibanise · uhambise imiphetho efanayo ukuze ulungise usayizi',
    templateColumns: 'Amatshintshi',
    templateRows: 'Imigqa',
    templateGrid: 'Igridi',
    templatePriority: 'Uphambili',
    saveApply: 'Gcina & sebenzisa',
    notExpressible: 'Lo ukuhleleko uquka (i-pinwheel) — alukwazeki ukuba ngokwahlulwa okufumanekayo okwangoku',
    split: dir => `Yahlula ${dir}`,
    move: dir => `Hambisa ${dir}`,
    pluginDisabled: pluginId => `Iplagi "${pluginId}" icinyiwe`,
    missingPane: paneId => `iphaneli engekhoyo: ${paneId}`,
    deletePreset: name => `Cima ${name}`,
    zoneTag: index => `ummandla ${index}`,
    mergeZones: count => `Dibanisa imimandla eyi-${count}`,
    customZoneName: count => `Imimandla eyi-${count} elungiselelweyo`,
    layoutNamePlaceholder: fallback => `Igama lesakhiwo (${fallback})`,
    zoneCount: count => `${count} imimandla`
  },
  assistant: {
    thread: {
      loadingSession: 'Ukulayisha iseshini',
      showEarlier: 'Bonisa imibandeko yangaphambili',
      loadingResponse: 'OpenAmer ilayisha impendulo',
      thinking: 'Cingcinga',
      copy: 'Kopisha',
      refresh: 'Hlaziya',
      moreActions: 'Ezinye izenzo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Namhlanje, ${time}`,
      yesterday: time => `Izolo, ${time}`,
      branchNewChat: 'Yenza isebe kwincoko entsha',
      dismissError: 'Vala impazamo',
      readAloudFailed: 'Ukufunda ngokuvakalayo kusilele',
      preparingAudio: 'Kulungiswa isandi...',
      stopReading: 'Yeka ukufunda',
      readAloud: 'Funda ngokuvakalayo',
      editMessage: 'Hlela umyalezo',
      expandMessage: 'Yandisa umyalezo',
      scrollToBottom: 'Skrolela ezantsi',
      stop: 'Misa',
      restorePrevious: 'Buyisela indawo yogcino yangaphambili',
      restoreCheckpoint: 'Buyisela indawo yogcino',
      restoreFromHere: 'Buyisela indawo yogcino — qhuba kwakhona kule miyalelo',
      restoreTitle: 'Buyisela kule ndawo yogcino?',
      restoreBody: 'Yonke into esemva kwale miyalelo iyasuswa encokweni, ize imiyalelo iqhutywe kwakhona apha.',
      restoreConfirm: 'Buyisela uze uqhube kwakhona',
      restoreNext: 'Buyisela indawo yogcino elandelayo',
      goForward: 'Yiya phambili',
      sendEdited: 'Thumela umyalezo ohleliweyo',
      attachingFile: 'Kuyancamathiselwa…'
    },
    approval: {
      gatewayDisconnected: 'Isango le-OpenAmer aliqhagamshelwanga',
      sendFailed: 'Akukwazekanga ukuthumela impendulo yemvume',
      run: 'Qhuba',
      command: 'Umyalelo',
      moreOptions: 'Ezinye iinketho zemvume',
      allowSession: 'Vumela le seshoni',
      alwaysAllowMenu: 'Vumela rhoqo…',
      jumpToApproval: 'Kufuneka imvume',
      reject: 'Yala',
      alwaysTitle: 'Vumela lo myalelo rhoqo?',
      alwaysDescription: pattern =>
        `Oku kongeza ipateni ethi “${pattern}” kuluhlu lwakho olusisigxina lwabavumelekileyo (~/.openamer/config.yaml). I-OpenAmer ayisayi kuphinda ibuze ngemiyalelo efana nale — kule seshoni okanye nakweyiphi elandelayo.`,
      alwaysAllow: 'Vumela rhoqo'
    },
    clarify: {
      notReady: 'Isicelo sokucacisa asikakulungeli',
      gatewayDisconnected: 'Isango le-OpenAmer aliqhagamshelwanga',
      sendFailed: 'Akukwazekanga ukuthumela impendulo yokucacisa',
      loadingQuestion: 'Kulayishwa umbuzo…',
      other: 'Enye (bhala impendulo yakho)',
      placeholder: 'Bhala impendulo yakho…',
      skip: 'Tsiba',
      skipped: 'Kutsityiwe',
      continueLabel: 'Qhubeka',
      lateAnswer: (question, choice) => `Malunga no-"${question}" — impendulo yam: ${choice}`,
      lateAnswerTip: 'Lungiselela le mpendulo njengomyalezo wokulandelela',
      lateAnswerHint:
        'Esi sicelo asisalindanga mpendulo. Khetha inketho ukuze uyilungiselele njengomyalezo wokulandelela.'
    },
    tool: {
      code: 'Ikhowudi',
      copyCode: 'Khuphela ikhowudi',
      renderingImage: 'Kuzotywa umfanekiso',
      copyOutput: 'Khuphela iziphumo',
      copyCommand: 'Khuphela umyalelo',
      copyContent: 'Khuphela umxholo',
      copyUrl: 'Khuphela i-URL',
      copyResults: 'Khuphela iziphumo',
      copyQuery: 'Khuphela umbuzo wokukhangela',
      copyFile: 'Khuphela ifayile',
      copyPath: 'Khuphela umendo',
      outputAlt: 'Iziphumo zesixhobo',
      rawResponse: 'Impendulo engalungiswanga',
      copyActivity: 'Khuphela umsebenzi',
      recoveredOne: 'Ibuyile emva kwenyathelo eli-1 elisileleyo',
      recoveredMany: count => `Ibuyile emva kwamanyathelo ayi-${count} asileleyo`,
      failedOne: 'Inyathelo eli-1 lisilele',
      failedMany: count => `Amanyathelo ayi-${count} asilele`,
      statusRunning: 'Kuyasebenza',
      statusError: 'Impazamo',
      statusRecovered: 'Ibuyile',
      statusDone: 'Kugqityiwe',
      actions: {
        read: 'Ifundile',
        reading: 'Iyafunda',
        opened: 'Ivule',
        opening: 'Iyavula',
        failedToOpen: 'Ayikwazanga ukuvula',
        searched: 'Ikhangele',
        searching: 'Iyakhangela',
        ran: 'Iqhube',
        running: 'Iyaqhuba',
        ranCode: 'Iqhube ikhowudi',
        runningCode: 'Iqhuba isikripthi'
      },
      prefixes: {
        browser: 'Ibhrawuza',
        web: 'Iwebhu'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kuyasebenza: ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kuyasebenza: ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Icofe into yephepha',
          pending: 'Icofa into yephepha',
          pendingAction: 'Iyacofa'
        },
        browser_fill: {
          done: 'Igcwalise indawo yefomu',
          pending: 'Igcwalisa indawo yefomu',
          pendingAction: 'Iyagcwalisa'
        },
        browser_navigate: {
          done: 'Ivule iphepha',
          pending: 'Ivula iphepha',
          pendingAction: 'Iyavula'
        },
        browser_snapshot: {
          done: 'Ithathe umfanekiso wemeko yephepha',
          pending: 'Ithatha umfanekiso wemeko yephepha',
          pendingAction: 'Iyathatha'
        },
        browser_take_screenshot: {
          done: 'Ithathe umfanekiso wesikrini',
          pending: 'Ithatha umfanekiso wesikrini',
          pendingAction: 'Iyathatha'
        },
        browser_type: {
          done: 'Ichwetheze ephepheni',
          pending: 'Ichwetheza ephepheni',
          pendingAction: 'Iyachwetheza'
        },
        clarify: {
          done: 'Ibuze umbuzo',
          pending: 'Ibuza umbuzo',
          pendingAction: 'Iyabuza'
        },
        cronjob: {
          done: 'Umsebenzi we-cron',
          pending: 'Icwangcisa umsebenzi we-cron',
          pendingAction: 'Iyacwangcisa'
        },
        edit_file: {
          done: 'Ihlele ifayile',
          pending: 'Ihlela ifayile',
          pendingAction: 'Iyahlela'
        },
        execute_code: {
          done: 'Iqhube ikhowudi',
          pending: 'Iqhuba isikripthi',
          pendingAction: 'Iqhuba isikripthi'
        },
        image_generate: {
          done: 'Yenze umfanekiso',
          pending: 'Yenza umfanekiso',
          pendingAction: 'Iyenza'
        },
        list_files: {
          done: 'Idwelise iifayile',
          pending: 'Idwelisa iifayile',
          pendingAction: 'Iyadwelisa'
        },
        patch: {
          done: 'Ilungise ifayile',
          pending: 'Ilungisa ifayile',
          pendingAction: 'Iyalungisa'
        },
        read_file: {
          done: 'Ifunde ifayile',
          pending: 'Ifunda ifayile',
          pendingAction: 'Iyafunda'
        },
        search_files: {
          done: 'Ikhangele kwiifayile',
          pending: 'Ikhangela kwiifayile',
          pendingAction: 'Iyakhangela'
        },
        session_search_recall: {
          done: 'Ikhangele kwimbali yeeseshoni',
          pending: 'Ikhangela kwimbali yeeseshoni',
          pendingAction: 'Iyakhangela'
        },
        terminal: {
          done: 'Iqhube umyalelo',
          pending: 'Iqhuba umyalelo',
          pendingAction: 'Iyaqhuba'
        },
        todo: {
          done: 'Ihlaziye uluhlu lwemisebenzi',
          pending: 'Ihlaziya uluhlu lwemisebenzi',
          pendingAction: 'Iyahlaziya'
        },
        vision_analyze: {
          done: 'Ihlalutye umfanekiso',
          pending: 'Ihlalutya umfanekiso',
          pendingAction: 'Iyahlalutya'
        },
        web_extract: {
          done: 'Ifunde iphepha lewebhu',
          pending: 'Ifunda iphepha lewebhu',
          pendingAction: 'Iyafunda'
        },
        web_search: {
          done: 'Ikhangele kwiwebhu',
          pending: 'Ikhangela kwiwebhu',
          pendingAction: 'Iyakhangela'
        },
        write_file: {
          done: 'Ihlele ifayile',
          pending: 'Ihlela ifayile',
          pendingAction: 'Iyahlela'
        }
      }
    }
  },
  common: {
    apply: 'Sebenzisa',
    back: 'Emva',
    save: 'Gcina',
    saving: 'Iyagcina…',
    cancel: 'Rhoxisa',
    change: 'Tshintsha',
    choose: 'Khetha',
    clear: 'Cima',
    close: 'Vala',
    collapse: 'Songa',
    confirm: 'Qinisekisa',
    connect: 'Qhagamshela',
    connecting: 'Iyaqhagamshela',
    continue: 'Qhubeka',
    copied: 'Ikhutshelwe',
    copy: 'Khuphela',
    copyFailed: 'Ukukhuphela kusilele',
    delete: 'Cima',
    docs: 'Amaxwebhu',
    done: 'Kwenziwe',
    error: 'Impazamo',
    expand: 'Yandisa',
    failed: 'Kusilele',
    formatJson: 'Hlela i-JSON',
    free: 'Simahla',
    loading: 'Iyalayisha…',
    notSet: 'Akumiselwanga',
    refresh: 'Hlaziya',
    remove: 'Susa',
    replace: 'Faka endaweni',
    retry: 'Phinda uzame',
    run: 'Qhuba',
    send: 'Thumela',
    set: 'Misela',
    skip: 'Tsiba',
    update: 'Hlaziya',
    tryHint: term => `Zama “${term}”`,
    on: 'Ivuliwe',
    off: 'Icimile'
  },
  fileMenu: {
    revealFinder: 'Bonisa kwi-Finder',
    revealExplorer: 'Bonisa kwi-File Explorer',
    revealFileManager: 'Vula ifolda enomxholo',
    revealInSidebar: 'Bonisa kumthi weefayile',
    copyPath: 'Khuphela umendo',
    copyRelativePath: 'Khuphela umendo ohambelanayo',
    rename: 'Thiya igama…',
    delete: 'Cima',
    renameTitle: 'Thiya igama',
    renameLabel: 'Igama elitsha',
    deleteTitle: name => `Cima ${name}?`,
    deleteBody: 'Iya kusiwa kuMgodlo — unokuyibuyisela ukusuka apho.',
    pathCopied: 'Umendo ukhutshelwe'
  },
  boot: {
    ready: 'I-OpenAmer Desktop ilungile',
    desktopBootFailedWithMessage: message => `Ukuqalisa iDesktop kusilele: ${message}`,
    steps: {
      connectingGateway: 'Iqhagamshela isango ledesktop eliphilayo',
      loadingSettings: 'Iyalayisha iisetingi ze-OpenAmer',
      loadingSessions: 'Iyalayisha iiseshini zamva nje',
      startingDesktopConnection: 'Iqalisa uqhagamshelo lwedesktop',
      startingOpenAmerDesktop: 'Iqalisa i-OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Inkqubo yangasemva ye-OpenAmer iphumile.',
      backgroundExitedDuringStartup: 'Inkqubo yangasemva ye-OpenAmer iphumile ngexesha lokuqalisa.',
      backendStopped: 'Umva wamiswa',
      desktopBootFailed: 'Ukuqalisa iDesktop kusilele',
      gatewayConnectionLost: 'Uqhagamshelo kwisango lulahlekile',
      gatewaySignInRequired: 'Kufuneka ungene kwisango',
      ipcBridgeUnavailable: 'Ibhulorho ye-IPC yedesktop ayifumaneki.'
    },
    failure: {
      title: 'I-OpenAmer ayikwazanga ukuqalisa',
      description:
        'Isango langasemva alizange livuke. Zama elinye lamanyathelo okubuyisela ngezantsi. Akukho nto apha ecima iincoko okanye iisetingi zakho.',
      remoteTitle: 'Kufuneka ungene kwisango elikude',
      remoteDescription:
        'Iseshini yakho yesango elikude iphelile. Ngena kwakhona ukuze uqhagamshele. Akukho nto apha ecima iincoko okanye iisetingi zakho.',
      retry: 'Phinda uzame',
      repairInstall: 'Lungisa ufakelo',
      useLocalGateway: 'Sebenzisa isango lendawo',
      gatewaySettings: 'Iisetingi zesango',
      back: 'Emva',
      openLogs: 'Vula iilog',
      repairHint: 'Ukulungisa kuphinda kuqalise isifakeli kwaye kungathatha imizuzu embalwa kumatshini omtsha.',
      remoteSignInHint: signInLabel =>
        `Iphuma kwiseshini yebhrawuza ekude egciniweyo, ize ivule ${signInLabel}. Sebenzisa isango lendawo ukutshintshela kumva odityanisiweyo endaweni yoko.`,
      signOutAndSignIn: 'Phuma & ngena',
      remoteFailureHint:
        'Jonga i-URL yesango nokungena phantsi kweeSethingi zesango, okanye tshintshela kwisango lendawo.',
      hideRecentLogs: 'Fihla iilog zamva nje',
      showRecentLogs: 'Bonisa iilog zamva nje',
      signedInTitle: 'Ungenile',
      signedInMessage: 'Iphinda iqhagamshele kwisango elikude…',
      signInIncompleteTitle: 'Ukungena akuphelelanga',
      signInIncompleteMessage: 'Ifestile yokungena yavala phambi kokuba uqinisekiso luphele.',
      signInFailed: 'Ukungena kusilele',
      signInToRemoteGateway: 'Ngena kwisango elikude',
      signInWithProvider: provider => `Ngena nge-${provider}`,
      identityProvider: 'umnikezeli wesazisi sakho'
    }
  },
  notifications: {
    region: 'Izaziso',
    hide: 'Fihla',
    show: 'Bonisa',
    more: count => `${count} ezinye ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Cima zonke',
    dismiss: 'Susa isaziso',
    details: 'Iinkcukacha',
    copyDetail: 'Khuphela inkcukacha',
    copyDetailFailed: 'Ayikwazanga ukukhuphela iinkcukacha zesaziso',
    backendOutOfDateTitle: 'Umva uphelelwe lixesha',
    backendOutOfDateMessage:
      'Umva wakho we-OpenAmer mdala kunolu lwakhiwo lwedesktop kwaye usenokungasebenzi ngokuchanekileyo. Hlaziya ukuze uhambelane.',
    installMethodUnsupportedTitle: 'Indlela yofakelo engaxhaswanga',
    updateOpenAmer: 'Hlaziya i-OpenAmer',
    updateReadyTitle: 'Uhlaziyo lulungile',
    updateReadyMessage: count => `${count} ushintsho olutsha olunikezelayo ${count === 1 ? '' : 's'}.`,
    seeWhatsNew: 'Jonga okutsha',
    errors: {
      elevenLabsNeedsKey: 'I-ElevenLabs STT idinga i-ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'I-ElevenLabs yalile isitshixo se-API (401).',
      gatewayAuthFailed: 'Uqinisekiso lwesango lusilele — jonga i-API_SERVER_KEY yakho.',
      methodNotAllowed:
        'Umva wedesktop wasikhaba eso sicelo (405 Method Not Allowed). Zama ukuqalisa kwakhona i-OpenAmer Desktop.',
      microphonePermission: 'Imvume yemakrofoni yaliwe.',
      openaiRejectedApiKey: 'I-OpenAI yalile isitshixo se-API.',
      openaiRejectedApiKeyWithStatus: status => `I-OpenAI yalile isitshixo se-API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'I-OpenAI TTS idinga i-VOICE_TOOLS_OPENAI_KEY okanye i-OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Lungiselela intetho-kuya-kumbhalo ukuze usebenzise imowudi yelizwi.',
      couldNotStartSession: 'Ayikwazanga ukuqalisa iseshini yelizwi',
      microphoneAccessDenied: 'Ukufikelela kwimakrofoni kwaliwe.',
      microphoneConstraintsUnsupported: 'Imiqathango yemakrofoni ayixhaswanga sesi sixhobo.',
      microphoneFailed: 'Imakrofoni isilele',
      microphoneInUse: 'Imakrofoni isetyenziswa sesinye isicelo.',
      microphonePermissionDenied: 'Imvume yemakrofoni yaliwe.',
      microphoneStartFailed: 'Ayikwazanga ukuqalisa ukurekhoda ngemakrofoni.',
      microphoneUnsupported: 'Le runtime ayixhasi ukurekhoda ngemakrofoni.',
      noMicrophone: 'Akukho makrofoni ifunyenweyo.',
      noSpeechDetected: 'Akukho ntetho ifunyenweyo',
      playbackFailed: 'Ukudlala ilizwi kusilele',
      recordingFailed: 'Ukurekhoda ilizwi kusilele',
      transcriptionFailed: 'Ukubhala ilizwi kusilele',
      transcriptionUnavailable: 'Ukubhala ilizwi akukafumaneki.',
      tryRecordingAgain: 'Zama ukurekhoda kwakhona.',
      unavailable: 'Ilizwi alifumaneki'
    },
    native: {
      approvalTitle: 'Kufuneka mvume',
      approveAction: 'Vuma',
      rejectAction: 'Ala',
      inputTitle: 'Kufuneka igalelo',
      inputBody: 'I-OpenAmer ilindele impendulo yakho.',
      turnDoneTitle: 'I-OpenAmer igqibile',
      turnDoneBody: 'Impendulo ilungile.',
      turnErrorTitle: 'Ijiko lisilele',
      backgroundDoneTitle: 'Umsebenzi wangasemva ugqibile',
      backgroundFailedTitle: 'Umsebenzi wangasemva usilele',
      creditsTitle: 'Iikhredithi'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ukuzoba ngesoftware kuyasebenza — isiboniso esikude sifunyenwe (${reason}). Ukukhawulezisa kwe-GPU kucinyiwe ukuthintela ukudanyaza.`
  },
  billingBlock: {
    titleOpenamer: 'Iikhredithi ze-OpenAmer ziphelile',
    titleProvider: provider => `Iikhredithi ziphelile — ${provider}`,
    fallbackMessage: 'Iakhawunti yakho iphelelwe ziikhredithi. Yongeza iikhredithi ukuze uqhubeke.',
    openBilling: 'Vula intlawulo',
    addCredits: 'Yongeza iikhredithi',
    dismiss: 'Susa'
  },
  titlebar: {
    hideSidebar: 'Fihla ibha esecaleni',
    showSidebar: 'Bonisa ibha esecaleni',
    search: 'Khangela',
    searchTitle: 'Khangela iiseshini, iimbono nezenzo',
    swapSidebarSides: 'Tshintsha amacala ebha esecaleni',
    swapSidebarSidesTitle: 'Tshintsha amacala ezeshini nebhrawuza yeefayile',
    hideRightSidebar: 'Fihla ibha esecaleni yasekunene',
    showRightSidebar: 'Bonisa ibha esecaleni yasekunene',
    muteHaptics: 'Cima isandi sokuchukumisa',
    unmuteHaptics: 'Buyisela isandi sokuchukumisa',
    openSettings: 'Vula iisetingi',
    openStarmap: 'Vula igrafu yememori',
    openKeybinds: 'Iindlela ezimfutshane zebhodi yezitshixo',
    layoutEditor: 'Umhleli wokuhlelwa',
    layoutEditorTitle: 'Umhleli wokuhlelwa — ⌘-cofa kuseta ngokutsha ukuhlelwa',
    minimize: 'Nciphisa',
    maximize: 'Andisa',
    closeWindow: 'Vala'
  },
  keybinds: {
    title: 'Iindlela ezimfutshane zebhodi yezitshixo',
    subtitle: open => `Cofa indlela emfutshane ukuyibopha kwakhona · ${open} iphinda ivule eli paneli.`,
    search: 'Khangela iindlela ezimfutshane…',
    rebind: 'Bopha kwakhona',
    reset: 'Seta kwakhona kokungagqibekanga',
    resetAll: 'Seta konke kwakhona',
    pressKey: 'Cofa isitshixo…',
    set: 'kusetiwe',
    conflictWith: label => `Ikwebotshelelwe no “${label}”`,
    categories: {
      composer: 'Umbhali',
      profiles: 'Iiprofayile',
      session: 'Iseshini',
      navigation: 'Ukuhamba',
      view: 'Umbono'
    },
    actions: {
      'keybinds.openPanel': 'Vula iindlela ezimfutshane zebhodi yezitshixo',
      'nav.commandPalette': 'Vula iphalethi yemiyalelo',
      'nav.commandCenter': 'Vula iziko lemiyalelo',
      'nav.settings': 'Vula iisetingi',
      'nav.profiles': 'Vula iiprofayile',
      'nav.skills': 'Vula izakhono',
      'nav.messaging': 'Vula umyalezo',
      'nav.artifacts': 'Vula izinto ezenziweyo',
      'nav.cron': 'Vula imisebenzi ecwangcisiweyo',
      'nav.agents': 'Vula ii-arhente',
      'session.new': 'Iseshini entsha',
      'session.newTab': 'Ithebhu yeseshini entsha',
      'session.newWindow': 'Ifestile entsha',
      'session.next': 'Iseshini elandelayo',
      'session.prev': 'Iseshini edlulileyo',
      'session.slot.1': 'Tshintshela kwiseshini yamva nje 1',
      'session.slot.2': 'Tshintshela kwiseshini yamva nje 2',
      'session.slot.3': 'Tshintshela kwiseshini yamva nje 3',
      'session.slot.4': 'Tshintshela kwiseshini yamva nje 4',
      'session.slot.5': 'Tshintshela kwiseshini yamva nje 5',
      'session.slot.6': 'Tshintshela kwiseshini yamva nje 6',
      'session.slot.7': 'Tshintshela kwiseshini yamva nje 7',
      'session.slot.8': 'Tshintshela kwiseshini yamva nje 8',
      'session.slot.9': 'Tshintshela kwiseshini yamva nje 9',
      'session.focusSearch': 'Khangela iiseshini',
      'session.togglePin': 'Phina / suka ukuphina iseshini yangoku',
      'workspace.newWorktree': 'Umthi womsebenzi omtsha',
      'composer.focus': 'Gxininisa umbhali',
      'composer.modelPicker': 'Vula umkhethi wemodeli',
      'composer.voice': 'Qalisa / misa incoko yelizwi',
      'view.toggleSidebar': 'Guqula ibha esecaleni yeesseshini',
      'view.toggleRightSidebar': 'Guqula ibhrawuza yeefayile',
      'view.toggleReview': 'Guqula ipaneli yokuphonononga',
      'view.showFiles': 'Bonisa ibhrawuza yeefayile',
      'view.showTerminal': 'Guqula itheminali',
      'view.newTerminal': 'Itheminali entsha',
      'view.nextTerminal': 'Itheminali elandelayo',
      'view.prevTerminal': 'Itheminali edlulileyo',
      'view.closeTerminal': 'Vala itheminali',
      'view.terminalSelection': 'Thumela ukukhethwa kwetheminali kumbhali',
      'view.closeTab': 'Vala ithebhu',
      'view.reopenTab': 'Phinda uvule ithebhu evaliweyo',
      'view.flipPanes': 'Tshintsha amacala ebha esecaleni',
      'appearance.toggleMode': 'Guqula ukukhanya / ubumnyama',
      'profile.default': 'Tshintshela kwiprofayile engagqibekanga',
      'profile.switch.1': 'Tshintshela kwiprofayile 1',
      'profile.switch.2': 'Tshintshela kwiprofayile 2',
      'profile.switch.3': 'Tshintshela kwiprofayile 3',
      'profile.switch.4': 'Tshintshela kwiprofayile 4',
      'profile.switch.5': 'Tshintshela kwiprofayile 5',
      'profile.switch.6': 'Tshintshela kwiprofayile 6',
      'profile.switch.7': 'Tshintshela kwiprofayile 7',
      'profile.switch.8': 'Tshintshela kwiprofayile 8',
      'profile.switch.9': 'Tshintshela kwiprofayile 9',
      'profile.switch.10': 'Tshintshela kwiprofayile 10',
      'profile.switch.11': 'Tshintshela kwiprofayile 11',
      'profile.switch.12': 'Tshintshela kwiprofayile 12',
      'profile.switch.13': 'Tshintshela kwiprofayile 13',
      'profile.switch.14': 'Tshintshela kwiprofayile 14',
      'profile.switch.15': 'Tshintshela kwiprofayile 15',
      'profile.switch.16': 'Tshintshela kwiprofayile 16',
      'profile.switch.17': 'Tshintshela kwiprofayile 17',
      'profile.switch.18': 'Tshintshela kwiprofayile 18',
      'profile.next': 'Iprofayile elandelayo',
      'profile.prev': 'Iprofayile edlulileyo',
      'profile.toggleAll': 'Guqula umbono wazo zonke iiprofayile',
      'profile.create': 'Yenza iprofayile',
      'composer.send': 'Thumela umyalezo',
      'composer.newline': 'Fakela umgca omtsha',
      'composer.steer': 'Lawula ijiko elisebenzayo',
      'composer.queue': 'Beka umyalezo emgceni',
      'composer.sendQueued': 'Thumela ijiko elilandelayo elisemgceni',
      'composer.mention': 'Khankanya iifayile, iifolda, ii-URL',
      'composer.slash': 'Iphalethi yemiyalelo yeslash',
      'composer.help': 'Uncedo olukhawulezayo',
      'composer.history': 'Jikeleza ipopover / imbali',
      'composer.cancel': 'Vala ipopover · rhoxisa ukuqhuba'
    }
  },
  language: {
    label: 'Ulwimi',
    description: 'Khetha ulwimi lwe-interface yedesktop.',
    saving: 'Igcina ulwimi…',
    saveError: 'Uhlaziyo lolwimi lusilele',
    switchTo: 'Tshintsha ulwimi',
    searchPlaceholder: 'Khangela iilwimi…',
    noResults: 'Akukho lwimi lufunyenweyo'
  },
  skills: {
    tabSkills: 'Izakhono',
    tabToolsets: 'Izixhobo',
    tabMcp: 'MCP',
    tabHub: 'Khangela iziko',
    all: 'Konke',
    searchSkills: 'Khangela izakhono...',
    searchToolsets: 'Khangela izixhobo...',
    refresh: 'Hlaziya izakhono',
    refreshing: 'Iyahlaziya izakhono',
    loading: 'Iyalayisha izakhono...',
    noSkillsTitle: 'Akukho zakhono zifunyenweyo',
    noSkillsDesc: 'Zama ukukhangela okubanzi okanye icandelo elahlukileyo.',
    noToolsetsTitle: 'Akukho seti zezixhobo zifunyenweyo',
    noToolsetsDesc: 'Zama umbuzo wokukhangela obanzi.',
    noDescription: 'Akukho nkcazo.',
    configured: 'Ilungiselelwe',
    needsKeys: 'Idinga izitshixo',
    visionModelHint:
      'Umbono usebenzisa i-config yakho yemodeli encedisayo — imodeli ekwaziyo imifanekiso ikhethwa apho, hayi kumnikezeli ngamnye apha.',
    visionModelLink: 'Khetha imodeli yombono kwiSethingi → Iimodeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} seti zezixhobo zivuliwe`,
    configureToolset: label => `Lungiselela ${label}`,
    toggleToolset: label => `Guqula iseti yezixhobo ${label}`,
    skillsLoadFailed: 'Izakhono zasilela ukulayisha',
    toolsetsRefreshFailed: 'Iiseti zezixhobo zasilela ukuhlaziya',
    skillEnabled: 'Isakhono sivuliwe',
    skillDisabled: 'Isakhono sicinyiwe',
    toolsetEnabled: 'Iseti sezixhobo sivuliwe',
    toolsetDisabled: 'Iseti sezixhobo sicinyiwe',
    appliesToNewSessions: name => `${name} isebenza kwiiseshini ezintsha.`,
    failedToUpdate: name => `Kwehlulekile ukuhlaziya ${name}`,
    sortMostUsed: 'Isetyenziswa kakhulu',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Isetyenziswa kakhulu',
    sortLeastUsedAsc: '↑ Isetyenziswa kancinci',
    enableAll: 'Vula konke',
    disableAll: 'Cima konke',
    disableUnused: 'Cima okungasetyenziswanga',
    bulkUpdated: count => `Kuhlaziyiwe ${count} ${count === 1 ? 'item' : 'items'} kwiiseshini ezintsha.`,
    bulkNoChange: 'Akukho nto itshintshwayo.',
    usageCount: count => `isetyenziswe ${count}×`,
    provenance: {
      agent: 'Kufundiwe',
      bundled: 'Kwakhelwe ngaphakathi',
      hub: 'Iziko'
    },
    emptyNoneFound: noun => `Akukho ${noun} ifunyenweyo`,
    emptyNothingMatches: query => `Akukho nto ihambelana no “${query}”.`,
    emptyNoneAvailable: noun => `Akukho ${noun} ikhoyo okwangoku.`,
    changesApplyNewSessions: 'Utshintsho lusebenza kwiiseshini ezintsha.',
    skillUpdated: 'Isakhono sihlaziyiwe',
    edit: 'Hlela',
    archive: 'Gcina',
    skillArchivedTitle: 'Isakhono sigciniwe',
    skillArchivedMessage: 'Sinokubuyiselwa nge-openamer curator restore.',
    hub: {
      searchPlaceholder: 'Khangela kwiziko lezakhono',
      search: 'Khangela',
      searching: 'Iyakhangela...',
      connectingHubs: 'Iqhagamshela kwiziko lezakhono...',
      connectedHubs: 'Iziko eziqhagamshelweyo:',
      featured: 'Izakhono ezikhethiweyo',
      landingHint:
        'Khangela kwiziko ukukhangela izakhono ezinokufakwa kwisalathiso esisemthethweni, GitHub nemithombo yoluntu.',
      noResults: 'Akukho zakhono zihambelanayo zifunyenwe kwiziko.',
      resultCount: (count, ms) => `${count} impendulo ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kuphelelwe lixesha: ${sources}`,
      installed: 'Ifakiwe',
      install: 'Faka',
      installing: 'Iyafaka...',
      uninstall: 'Susa',
      uninstalling: 'Iyasusa...',
      updateAll: 'Hlaziya okufakiweyo',
      updating: 'Iyahlaziya...',
      preview: 'Umboniso',
      scan: 'Skena',
      scanning: 'Iyaskena...',
      close: 'Vala',
      files: 'Iifayile',
      noReadme: 'Eli sakhono alinamboniso ye-SKILL.md.',
      trust: {
        builtin: 'eyakhelweyo',
        trusted: 'ithenjwayo',
        community: 'uluntu'
      },
      verdictSafe: 'Kukhuselekile',
      verdictCaution: 'Qaphela',
      verdictDangerous: 'Kuyingozi',
      policyAllow: 'Ukufaka kuvunyelwe',
      policyAsk: 'Phonononga phambi kokufaka',
      policyBlock: 'Ukufaka kuvaliwe ngumgaqo',
      findings: count => `${count} okufunyanwayo ${count === 1 ? '' : 's'}`,
      noFindings: 'Akukho zinto zokhuseleko zifunyenweyo.',
      installStarted: name => `Iyafaka ${name}...`,
      uninstallStarted: name => `Iyasusa ${name}...`,
      updateStarted: 'Iyahlaziya izakhono ezifakiweyo...',
      actionFailed: 'Isenzo sesakhono sisilele',
      actionLog: 'Ilog yezenzo',
      loadFailed: 'Iziko lezakhono lasilela ukulayisha',
      previewFailed: 'Umboniso wesakhono usilele',
      scanFailed: 'Ukuskena ukhuseleko kusilele',
      searchFailed: 'Ukukhangela kwiziko kusilele'
    },
    tabPlugins: 'I-Plugins',
    searchPlugins: 'Khangela i-plugins...',
    pluginsCount: n => `${n} iiplagin`,
    pluginsEmptyTitle: 'Akukho plugin ifumanekile',
    pluginsEmptyDesc: 'Faka enye kwisikhungo se-Git ngaphezulu — i-plugins ze-agent azisebenzi kude kube zivunyelwe.',
    pluginsNoMatch: 'Akukho plugin ihambelana nolu phando',
    pluginsLoadFailed: 'Andikwazanga ukulayita i-plugins',
    pluginsInstall: 'Faka',
    pluginsInstallOk: name => `I-Plugin "${name}" ifakiwe`,
    pluginsInstallFailed: 'Uku-faka kwahluleka',
    pluginsInstallPlaceholder: 'umnini/repo okanye https://github.com/umnini/repo',
    pluginsRescan: 'Phinda ukhangele',
    pluginsRescanFailed: 'Ukuphinda ukhangela kwahluleka',
    pluginsStatusDisabled: 'yinyanziselwe',
    pluginsStatusEnabled: 'ivunyelwe',
    pluginsSearchFailed: 'Uphando lwe-GitHub lwahluleka',
    pluginsDiscoverAction: query => `Khangela ku-GitHub i-"${query}"`,
    pluginsDiscoverResults: (n, query) => `iirepo ezi-${n} eziphawulwe nge-openamer-plugin ze-"${query}"`,
    pluginsDiscoverEmpty: query =>
      `Akukho nto ku-GitHub nge-"${query}" — uphando lufumana kuphela i-repositories ezine-topic ethi openamer-plugin, kwaye uphando lwe-GitHub olungengeniswanga lunemida. Faka umnini/repo ocacileyo ngaphezulu.`,
    pluginsStatusInactive: 'ayisebenzi',
    pluginsToggleFailed: 'Andikwazanga ukutshintsha imeko ye-plugin'
  },
  starmap: {
    title: 'Igrafu yememori',
    subtitle: (nodes, clusters) => `${nodes} izakhono kwi ${clusters} iindidi`,
    close: 'Vala igrafu yememori',
    refresh: 'Hlaziya',
    memory: 'Imemori',
    filterAll: 'Konke',
    filterUsed: 'Esetyenzisiweyo',
    filterLearned: 'Kufundiwe',
    viewGraph: 'Igrafu',
    loadFailed: 'Ayikwazanga ukulayisha igrafu yememori',
    loading: 'Iyalayisha…',
    emptyTitle: 'Akukho nto ifundiweyo okwangoku',
    emptyDesc: 'Njengoko i-OpenAmer yakha izakhono neememori zomsebenzi wakho, ziyavela apha.',
    share: 'Yabelana ngemephu',
    shareHint:
      'Khuphela ikhowudi ukuze wabelane ngale mephu, okanye namathisela enye ukuyilayisha. Iquka kuphela ukuhlelwa, hayi imemori yakho okanye umbhalo wesakhono.',
    shareTitle: 'Ngenisa / khupha imephu',
    sharePlaceholder: 'Namathisela ikhowudi yemephu…',
    copy: 'Khuphela ikhowudi yemephu',
    copied: 'Ikhutshelwe!',
    importMap: 'Ngenisa imephu',
    importBtn: 'Layisha',
    importEmpty: 'Namathisela ikhowudi yemephu ukuyilayisha.',
    importSuccess: nodes => `Kulayishwe imephu ene-${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'imephu engenisiweyo',
    resetToMine: 'Buyela kwimephu yam'
  },
  agents: {
    close: 'Vala ii-arhente',
    title: 'Umthi wokuzala',
    subtitle: 'Umsebenzi we-subagent ophilayo wejiko langoku.',
    emptyTitle: 'Akukho subagent ziphilayo',
    emptyDesc: 'Xa ijiko lithuba umsebenzi, ii-arhente ezingaphantsi zisasaza inkqubela yazo apha.',
    running: 'Iyasebenza',
    failed: 'Kusilele',
    done: 'Kwenziwe',
    streaming: 'Iyasasaza',
    files: 'Iifayile',
    moreFiles: count => `+${count} iifayile ezingakumbi`,
    delegation: index => `Uthumo ${index}`,
    workers: count => `${count} abasebenzi`,
    workersActive: count => `${count} abasebenzayo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} abasebenzayo`,
    failedCount: count => `${count} basilele`,
    toolsCount: count => `${count} izixhobo`,
    filesCount: count => `${count} iifayile`,
    updatedAgo: age => `kuhlaziyiwe ${age}`,
    ageNow: 'ngoku',
    ageSeconds: seconds => `${seconds}s ezidlulileyo`,
    ageMinutes: minutes => `${minutes}m ezidlulileyo`,
    ageHours: hours => `${hours}h ezidlulileyo`,
    ageDays: days => `${days}d ezidlulileyo`,
    durationSeconds: seconds => `${seconds} imizuzwana`,
    durationMinutes: (minutes, seconds) => `${minutes} imizuzu ${seconds} imizuzwana`,
    tokens: value => `${value} ithokhini`
  },
  messaging: {
    search: 'Khangela kumaqonga emiyalezo...',
    loading: 'Kulayishwa amaqonga emiyalezo...',
    loadFailed: 'Amaqonga emiyalezo awakwazanga ukulayishwa',
    states: {
      connected: 'Kuqhagamshelwe',
      connecting: 'Kuyaqhagamshelwa',
      disabled: 'Kucinyiwe',
      fatal: 'Impazamo',
      gateway_stopped: 'Isango lemiyalezo limisiwe',
      not_configured: 'Kufuneka kulungiselelwe',
      pending_restart: 'Kufuneka kuqalwe kwakhona',
      retrying: 'Kuyazanywa kwakhona',
      startup_failed: 'Ukuqalisa kusilele'
    },
    unknown: 'Akwaziwa',
    hintPendingRestart: 'Qalisa kwakhona isango kwibha yesimo ukuze usebenzise olu tshintsho.',
    hintGatewayStopped: 'Qalisa isango kwibha yesimo ukuze uqhagamshele.',
    credentialsSet: 'Iinkcukacha zokuqinisekisa zimiselwe',
    needsSetup: 'Kufuneka kulungiselelwe',
    gatewayStopped: 'Isango lemiyalezo limisiwe',
    getCredentials: 'Fumana iinkcukacha zakho zokuqinisekisa',
    openSetupGuide: 'Vula isikhokelo solungiselelo',
    required: 'Kuyafuneka',
    recommended: 'Kuyacetyiswa',
    advanced: count => `Ezongezelelekileyo (${count})`,
    noTokenNeeded:
      'Eli qonga alifuni thokheni apha. Sebenzisa isikhokelo solungiselelo esingentla, uze ulivule ngezantsi.',
    enabled: 'Kuvuliwe',
    disabled: 'Kucinyiwe',
    unsavedChanges: 'Utshintsho olungagcinwanga',
    saving: 'Kuyagcinwa...',
    saveChanges: 'Gcina utshintsho',
    saved: 'Kugciniwe',
    replaceValue: 'Faka elinye ixabiso endaweni yelangoku',
    openDocs: 'Vula amaxwebhu',
    clearField: key => `Cima ${key}`,
    enableAria: name => `Vula ${name}`,
    disableAria: name => `Cima ${name}`,
    platformEnabled: name => `${name} ivuliwe`,
    platformDisabled: name => `${name} icinyiwe`,
    restartToApply: 'Olu tshintsho lusebenza emva kokuqalisa kwakhona isango.',
    setupSaved: name => `Ulungelelwaniso lwe-${name} lugciniwe`,
    restartToReconnect: 'Iinkcukacha ezintsha zokuqinisekisa zisebenza emva kokuqalisa kwakhona isango.',
    keyCleared: key => `${key} icinyiwe`,
    setupUpdated: name => `Ulungelelwaniso lwe-${name} luhlaziyiwe.`,
    failedUpdate: name => `Ukuhlaziya ${name} kusilele`,
    failedSave: name => `Ukugcina ${name} kusilele`,
    failedClear: key => `Ukucima ${key} kusilele`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Ithokheni ye-bot',
        help: 'Yenza i-bot nge-@BotFather, uze uncamathisele ithokheni ekunika yona.',
        placeholder: 'Ncamathisela ithokheni ye-bot ye-Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ii-ID zabasebenzisi be-Telegram abavumelekileyo',
        help: 'Kuyacetyiswa. Ii-ID zamanani ezivela ku-@userinfobot, zahlulwe ngeekoma. Ngaphandle koku, nabani na angathumela umyalezo wabucala kwi-bot yakho.'
      },
      TELEGRAM_PROXY: {
        label: 'I-URL ye-proxy',
        help: 'Ifuneka kuphela kuthungelwano apho i-Telegram ivaliweyo.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Ithokheni ye-bot',
        help: 'Yenza usetyenziso kwi-Discord Developer Portal, yongeza i-bot, uze uncamathisele ithokheni yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ii-ID zabasebenzisi be-Discord abavumelekileyo',
        help: 'Kuyacetyiswa. Ii-ID zabasebenzisi be-Discord, zahlulwe ngeekoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Indlela yokuphendula',
        help: 'first, all okanye off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Discord',
        help: 'Yeyophuhliso kuphela. Xa kuyi-true, nabani na angathumela umyalezo wabucala kwi-bot ngaphandle koluhlu lwabavumelekileyo.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'I-ID yetshaneli yasekhaya',
        help: 'Itshaneli apho i-bot ithumela khona imiyalezo ngokwayo (iziphumo ze-cron, izikhumbuzo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Igama letshaneli yasekhaya',
        help: 'Igama eliboniswayo letshaneli yasekhaya kwiilog nakwiziphumo zesimo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-iMessage',
        help: 'Xa kuyi-true, sukusebenzisa uluhlu lwabavumelekileyo lwe-BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Itshaneli yasekhaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Itshaneli yasekhaya ye-QQ',
        help: 'Itshaneli okanye iqela elisetyenziswa ngokungagqibekanga ukuthumela iziphumo ze-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Igama letshaneli yasekhaya ye-QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Ithokheni ye-bot ye-Slack',
        help: 'Sebenzisa ithokheni ye-bot evela ku-OAuth & Permissions emva kokufaka usetyenziso lwakho lwe-Slack.',
        placeholder: 'Ncamathisela ithokheni ye-bot ye-Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Ithokheni yosetyenziso lwe-Slack',
        help: 'Sebenzisa ithokheni yenqanaba losetyenziso efunekayo kwi-Socket Mode.',
        placeholder: 'Ncamathisela ithokheni yosetyenziso lwe-Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ii-ID zabasebenzisi be-Slack abavumelekileyo',
        help: 'Kuyacetyiswa. Ii-ID zabasebenzisi be-Slack, zahlulwe ngeekoma.'
      },
      MATTERMOST_URL: {
        label: 'I-URL yeseva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Ithokheni ye-bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ii-ID zabasebenzisi abavumelekileyo',
        help: 'Kuyacetyiswa. Ii-ID zabasebenzisi be-Mattermost, zahlulwe ngeekoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'I-URL yeseva yasekhaya',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Ithokheni yokufikelela'
      },
      MATRIX_USER_ID: {
        label: 'I-ID yomsebenzisi we-bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ii-ID zabasebenzisi be-Matrix abavumelekileyo',
        help: 'Kuyacetyiswa. Ii-ID zabasebenzisi ezikwimo ethi @user:server, zahlulwe ngeekoma.'
      },
      SIGNAL_HTTP_URL: {
        label: 'I-URL yebhulorho ye-Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'I-URL yebhulorho ye-REST ye-signal-cli esebenzayo.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Inombolo yefowuni',
        help: 'Inombolo ebhaliswe kwibhulorho yakho ye-signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abasebenzisi be-Signal abavumelekileyo',
        help: 'Kuyacetyiswa. Izazisi ze-Signal, zahlulwe ngeekoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vula ibhulorho ye-WhatsApp',
        help: 'Imiselwa ngokuzenzekelayo ngeswitshi engezantsi. Musa ukuyitshintsha ngaphandle kokuba uyazi ukuba uyayidinga.'
      },
      WHATSAPP_MODE: {
        label: 'Imowudi yebhulorho'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abasebenzisi be-WhatsApp abavumelekileyo',
        help: 'Kuyacetyiswa. Iinombolo zefowuni okanye ii-ID ze-WhatsApp, zahlulwe ngeekoma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Khangela ii-webhook...',
    loading: 'Kulayishwa ii-webhook...',
    loadFailed: 'Ii-webhook azikwazanga ukulayishwa',
    subscriptions: (count: number) => `Imirhumo (${count})`,
    hint: 'Utshintsho lwemirhumo lulayishwa ngokuzenzekelayo xa umamkeli esebenza. Imirhumo ecinyiweyo iyazikhaba iziganeko ezingenayo.',
    empty: 'Akukho mirhumo yee-webhook okwangoku.',
    disabledTitle: 'Umamkeli wee-webhook ucinyiwe',
    disabledBody:
      'Ii-webhook ziliqonga lazo lesango. Zivule apha ukuze wamkele iziganeko ze-HTTP ezingenayo; iitshaneli zencoko zifuneka kuphela xa umrhumo uthumela kwi-Telegram, kwi-Discord, kwi-Slack okanye kwenye itshaneli.',
    enable: 'Vula ii-webhook',
    enabling: 'Kuyavulwa...',
    enabled: (name: string) => `Ivuliwe: "${name}"`,
    disabled: (name: string) => `Icinyiwe: "${name}"`,
    enableRow: 'Vula',
    disableRow: 'Cima',
    delete: 'Cima',
    deleting: 'Kuyacinywa...',
    deleted: 'I-webhook icinyiwe',
    deleteTitle: 'Cima i-webhook',
    deleteDescPrefix: 'Oku kuya kuyisusa ngokusisigxina ',
    deleteDescSuffix: '. Oku akunakubuyiselwa.',
    deleteFailed: (name: string) => `Ukucima "${name}" kusilele`,
    toggleFailed: (name: string) => `Ukuhlaziya "${name}" kusilele`,
    newSubscription: 'Umrhumo omtsha',
    restarting: 'Isango liyaqalisa kwakhona...',
    restartNeeded: 'Ii-webhook zivuliwe, kodwa isango kusafuneka liqaliswe kwakhona ukuze umamkeli asebenze.',
    restartGateway: 'Qalisa kwakhona isango',
    restartingGateway: 'Kuyaqaliswa kwakhona...',
    restartFailed: (detail: string) => `Ukuqalisa kwakhona isango kusilele${detail}`,
    enabledRestarting: 'Ii-webhook zivuliwe; isango liyaqalisa kwakhona...',
    all: '(zonke)',
    deliverOnly: 'thumela kuphela',
    createdTitle: 'Umrhumo wenziwe',
    createdSecretHint: 'Khuphela imfihlo ngoku — iboniswa kube kanye kuphela.',
    webhookUrl: 'I-URL ye-webhook',
    secretOnce: 'Imfihlo (iboniswa kube kanye)',
    done: 'Kugqityiwe',
    fieldName: 'Igama',
    fieldNamePlaceholder: 'umz. github-push',
    fieldDescription: 'Inkcazelo',
    fieldDescriptionPlaceholder: 'Into eyenziwa yile webhook (akunyanzelwanga)',
    fieldEvents: 'Iziganeko',
    fieldEventsPlaceholder: 'zahlule ngeekoma, shiya kungenanto ukuze ukhethe zonke',
    fieldSkills: 'Izakhono',
    fieldSkillsPlaceholder: 'amagama ezakhono ahlulwe ngeekoma (akunyanzelwanga)',
    fieldDeliver: 'Thumela ku',
    fieldDeliverOnly: 'Thumela idatha yesicelo kuphela',
    fieldPrompt: 'Imiyalelo',
    fieldPromptPlaceholder: 'Imiyalelo ye-arhente xa le webhook ivuswa (akunyanzelwanga)',
    nameRequired: 'Igama liyafuneka',
    create: 'Yenza',
    creating: 'Kuyenziwa...',
    created: 'Yenziwe',
    createFailed: (detail: string) => `Ukwenza kusilele: ${detail}`,
    copy: 'Khuphela',
    deliverOptions: {
      log: 'Ilog',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyile',
      github_comment: 'Izimvo kwi-GitHub'
    }
  },
  cron: {
    close: 'Vala imisebenzi ecwangcisiweyo',
    title: 'Imisebenzi ecwangcisiweyo',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Khangela imisebenzi ye-cron...',
    loading: 'Kulayishwa imisebenzi ye-cron...',
    states: {
      enabled: 'ivuliwe',
      scheduled: 'icwangcisiwe',
      running: 'iyasebenza',
      paused: 'inqunyanyisiwe',
      disabled: 'icinyiwe',
      error: 'impazamo',
      completed: 'igqityiwe'
    },
    deliveryLabels: {
      local: 'Le desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyile'
    },
    scheduleLabels: {
      daily: 'Yonke imihla',
      weekdays: 'Ngeentsuku zokusebenza',
      weekly: 'Veki nganye',
      monthly: 'Nyanga nganye',
      hourly: 'Yure nganye',
      'every-15-minutes': 'Rhoqo ngemizuzu eli-15',
      custom: 'Ngokwezifiso'
    },
    scheduleHints: {
      daily: 'Yonke imihla ngo-09:00',
      weekdays: 'NgoMvulo ukuya ngoLwesihlanu ngo-09:00',
      weekly: 'Rhoqo ngoMvulo ngo-09:00',
      monthly: 'Ngosuku lokuqala lwenyanga nganye ngo-09:00',
      hourly: 'Ekuqaleni kweyure nganye',
      'every-15-minutes': 'Rhoqo ngemizuzu eli-15',
      custom: 'Ubhalo lwe-cron okanye ulwimi oluqhelekileyo'
    },
    days: {
      '0': 'NgeCawa',
      '1': 'NgoMvulo',
      '2': 'NgoLwesibini',
      '3': 'NgoLwesithathu',
      '4': 'NgoLwesine',
      '5': 'NgoLwesihlanu',
      '6': 'NgoMgqibelo',
      '7': 'NgeCawa'
    },
    dayFallback: value => `usuku ${value}`,
    everyDayAt: time => `Yonke imihla ngo-${time}`,
    weekdaysAt: time => `Ngeentsuku zokusebenza ngo-${time}`,
    everyDayOfWeekAt: (day, time) => `Rhoqo ${day} ngo-${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Nyanga nganye ngosuku ${dayOfMonth} ngo-${time}`,
    topOfHour: 'Ekuqaleni kweyure nganye',
    everyHourAt: minute => `Yure nganye ngo-:${minute}`,
    newCron: 'Umsebenzi omtsha we-cron',
    emptyDescNew:
      'Cwangcisa imiyalelo ukuba iqhutywe ngokubhaliweyo kwe-cron. I-OpenAmer iya kuyiqhuba ize ithumele iziphumo kwindawo oyikhethayo.',
    emptyDescSearch: 'Zama umbuzo wokukhangela obanzi ngakumbi.',
    emptyTitleNew: 'Akukho misebenzi icwangcisiweyo okwangoku',
    emptyTitleSearch: 'Akukho zihambelanayo',
    last: 'Egqithileyo:',
    next: 'Elandelayo:',
    noRuns: 'Akukaze kuqhutywe',
    manage: 'Lawula',
    showRuns: 'Bonisa ukuqhutywa',
    hideRuns: 'Fihla ukuqhutywa',
    runHistory: 'Imbali yokuqhutywa',
    actionsFor: title => `Izenzo ze-${title}`,
    actionsTitle: 'Izenzo zomsebenzi we-cron',
    resume: 'Qhubeka nomsebenzi we-cron',
    pause: 'Nqumamisa umsebenzi we-cron',
    resumeTitle: 'Qhubeka',
    pauseTitle: 'Nqumamisa',
    triggerNow: 'Qalisa ngoku',
    edit: 'Hlela umsebenzi we-cron',
    deleteTitle: 'Cima umsebenzi we-cron?',
    deleteDescPrefix: 'Oku kuya kususa ',
    deleteDescSuffix: ' ngokusisigxina. Uya kuyeka ukuqalisa ngoko nangoko.',
    deleting: 'Kuyacinywa...',
    resumed: 'Umsebenzi we-cron uqhubekile',
    paused: 'Umsebenzi we-cron unqunyanyisiwe',
    triggered: 'Umsebenzi we-cron uqalisiwe',
    deleted: 'Umsebenzi we-cron ucinyiwe',
    created: 'Umsebenzi we-cron wenziwe',
    updated: 'Umsebenzi we-cron uhlaziyiwe',
    failedLoad: 'Ukulayisha imisebenzi ye-cron kusilele',
    failedUpdate: 'Ukuhlaziya umsebenzi we-cron kusilele',
    failedTrigger: 'Ukuqalisa umsebenzi we-cron kusilele',
    failedDelete: 'Ukucima umsebenzi we-cron kusilele',
    failedSave: 'Ukugcina umsebenzi we-cron kusilele',
    editTitle: 'Hlela umsebenzi we-cron',
    createTitle: 'Umsebenzi omtsha we-cron',
    editDesc: 'Hlaziya ishedyuli, imiyalelo okanye indawo yokuthumela. Utshintsho lusebenza ekuqhutyweni okulandelayo.',
    createDesc:
      'Cwangcisa imiyalelo ukuba iqhutywe ngokuzenzekelayo. Sebenzisa ubhalo lwe-cron okanye ibinzana eliqhelekileyo elifana no-"every 15 minutes".',
    nameLabel: 'Igama',
    namePlaceholder: 'Ingxelo yakusasa',
    promptLabel: 'Imiyalelo',
    promptPlaceholder:
      'Shwankathela imisonto yam engafundwanga ye-Slack uze undithumelele emi-5 ephambili nge-imeyile...',
    frequencyLabel: 'Ukuphindaphinda',
    deliverLabel: 'Thumela ku',
    deliverNeedsHomeChannel: 'misela itshaneli yasekhaya kuqala',
    modelLabel: 'Imodeli',
    modelDefault: 'Eyokungagqibekanga (imodeli yehlabathi lonke)',
    customScheduleLabel: 'Ishedyuli elungiselelweyo',
    customPlaceholder: '0 9 * * * okanye weekdays at 9am',
    customHint: 'Ubhalo lwe-cron, okanye amabinzana afana no-"every hour" okanye "weekdays at 9am".',
    optional: 'Akunyanzelwanga',
    promptRequired: 'Imiyalelo iyafuneka.',
    promptScheduleRequired: 'Imiyalelo neshedyuli ziyafuneka.',
    scheduleRequired: 'Ishedyuli iyafuneka.',
    scriptOnlyEditHint: 'Umsebenzi wesikripthi kuphela (akukho miyalelo ye-AI). I-ID yomsebenzi:',
    saveChanges: 'Gcina utshintsho',
    createAction: 'Yenza umsebenzi we-cron',
    tabs: {
      jobs: 'Imisebenzi',
      blueprints: 'Izicwangciso ezilungiselelweyo'
    },
    blueprints: {
      tab: 'Izicwangciso ezilungiselelweyo',
      startFrom: 'Qala ku',
      custom: 'Ngokwezifiso',
      subtitle: 'Imisebenzi ezenzekelayo esele ilungiselelwe',
      dialogDesc: 'Gcwalisa iinkcukacha uze uyicwangcise.',
      scheduleIt: 'Yicwangcise',
      scheduling: 'Kuyacwangciswa...',
      scheduled: 'Isicwangciso sicwangcisiwe',
      loading: 'Kulayishwa izicwangciso...',
      failedLoad: 'Ukulayisha izicwangciso kusilele',
      emptyTitle: 'Akukho zicwangciso zikhoyo',
      emptyDesc: 'Akukho zicwangciso zemisebenzi ezenzekelayo zikhoyo kule nkonzo yangasemva.'
    },
    runOk: 'Kulungile',
    runFailed: 'Kwehlulekile'
  },
  artifacts: {
    search: 'Khangela iziphumo ezenziweyo...',
    refresh: 'Hlaziya iziphumo ezenziweyo',
    refreshing: 'Kuhlaziywa iziphumo ezenziweyo',
    indexing: 'Kufakwa kwisalathiso iziphumo zeeseshoni zamva nje',
    tabAll: 'Zonke',
    tabImages: 'Imifanekiso',
    tabFiles: 'Iifayile',
    tabLinks: 'Amakhonkco',
    noArtifactsTitle: 'Akukho ziphumo zenziweyo zifunyenweyo',
    noArtifactsDesc: 'Imifanekiso eyenziweyo kunye neefayile zeziphumo ziya kuvela apha njengoko iiseshoni zizivelisa.',
    failedLoad: 'Iziphumo ezenziweyo azikwazanga ukulayishwa',
    openFailed: 'Ukuvula kusilele',
    itemsImage: 'imifanekiso',
    itemsLink: 'amakhonkco',
    itemsFile: 'iifayile',
    itemsGeneric: 'izinto',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} kwezingu-${total}`,
    goToPage: (itemLabel, page) => `Yiya kwiphepha le-${itemLabel} elingu-${page}`,
    colTitleLink: 'Isihloko sekhonkco',
    colTitleFile: 'Igama',
    colTitleDefault: 'Isihloko / igama',
    colLocationLink: 'URL',
    colLocationFile: 'Umendo',
    colLocationDefault: 'Indawo',
    colSession: 'Iseshoni',
    kindImage: 'umfanekiso',
    kindFile: 'ifayile',
    kindLink: 'ikhonkco',
    chat: 'Incoko',
    copyUrl: 'Khuphela i-URL',
    copyPath: 'Khuphela umendo'
  },
  sidebar: {
    nav: {
      'new-session': 'Iseshoni entsha',
      skills: 'Izakhono',
      messaging: 'Imiyalezo',
      artifacts: 'Iziphumo ezenziweyo'
    },
    searchAria: 'Khangela iiseshoni',
    searchPlaceholder: 'Khangela iiseshoni…',
    clearSearch: 'Cima ukhangelo',
    noMatch: query => `Akukho ziseshoni zihambelana no-“${query}”.`,
    results: 'Iziphumo',
    pinned: 'Eziphiniweyo',
    sessions: 'Iiseshoni',
    cronJobs: 'Imisebenzi ye-cron',
    groupAriaGrouped: 'Bonisa iiseshoni kuluhlu olunye',
    groupAriaUngrouped: 'Yahlula iiseshoni ngokweendawo zokusebenza',
    showProjects: 'Bonisa iiprojekthi',
    showSessions: 'Bonisa iiseshoni',
    groupTitleGrouped: 'Susa amaqela eeseshoni',
    groupTitleUngrouped: 'Yahlula ngokwendawo yokusebenza',
    allPinned: 'Yonke into elapha iphiniwe. Susa ukuphina incoko ukuze ibonakale kwezamva nje.',
    shiftClickHint: 'Cofa incoko ngoxa ubambe u-Shift ukuze uyiphine',
    noWorkspace: 'Akukho ndawo yokusebenza',
    noProject: 'Akukho projekthi',
    projectEmpty: 'Akukho ziseshoni okwangoku',
    noSessions: 'Akukho ziseshoni okwangoku',
    projects: {
      sectionLabel: 'Iiprojekthi',
      newButton: 'Iprojekthi entsha',
      createTitle: 'Iprojekthi entsha',
      createDesc: 'Nika indawo yokusebenza igama uze wongeze ifolda enye okanye ezingaphezulu.',
      renameTitle: 'Thiya iprojekthi ngokutsha',
      addFolderTitle: 'Yongeza ifolda',
      namePlaceholder: 'umz. Skunkworks',
      foldersLabel: 'Iifolda',
      ideaLabel: 'Ingcamango',
      ideaPlaceholder: 'Imalunga nantoni le projekthi? (igcinwa kwi-IDEA.md)',
      ideaGenerate: 'Yenza ingcamango',
      ideaGenerating: 'Kuyenziwa…',
      ideaShuffle: 'Xuba iitempleyithi',
      noFolders: 'Akukho zifolda zongeziweyo okwangoku.',
      addFolder: 'Yongeza ifolda',
      primaryBadge: 'eyintloko',
      removeFolder: 'Susa',
      create: 'Yenza',
      menu: 'Izenzo zeprojekthi',
      menuRename: 'Thiya ngokutsha',
      menuAppearance: 'Inkangeleko',
      noColor: 'Akukho mbala',
      menuAddFolder: 'Yongeza ifolda',
      menuSetActive: 'Yenze isebenze',
      menuDelete: 'Cima',
      reveal: 'Bonisa kwifolda',
      copyPath: 'Khuphela umendo',
      removeFromSidebar: 'Fihla kwibha esecaleni',
      createFailed: 'Akukwazekanga ukwenza iprojekthi',
      staleBackend:
        'Hlaziya inkonzo yangasemva ye-OpenAmer ukuze wenze iiprojekthi — inkonzo yakho indala kunolu setyenziso lwedesktop (Iisetingi → Uhlaziyo → Inkonzo yangasemva).',
      deleteConfirm:
        'Oku kususa iprojekthi egciniweyo kwi-OpenAmer. Iifayile, oovimba be-git kunye nemithi yokusebenza azichukunyiswa.',
      startWork: 'Umthi wokusebenza omtsha',
      newWorktreeTitle: 'Umthi wokusebenza omtsha',
      newWorktreeDesc: 'Nika isebe lalo mthi wokusebenza igama.',
      branchPlaceholder: 'umz. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Khangela amasebe…',
      baseBranchNone: 'Akukho masebe afunyenweyo',
      startWorkFailed: 'Akukwazekanga ukwenza umthi wokusebenza',
      convertBranch: 'Guqula isebe…',
      convertBranchTitle: 'Guqula isebe',
      convertBranchDesc:
        'Vula amasebe asele ekhutshelwe ukusebenza, okanye wenze umthi wokusebenza wesebe elingasetyenziswayo.',
      convertBranchPlaceholder: 'Khangela amasebe…',
      convertBranchInstead: 'Guqula isebe esele likho',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'tshintshela ekhaya',
      branchCreateWorktree: 'umthi wokusebenza omtsha',
      branchesLoading: 'Kulayishwa amasebe…',
      noBranches: 'Akukho masebe afunyenweyo',
      removeWorktree: 'Susa umthi wokusebenza',
      removeWorktreeFailed: 'Akukwazekanga ukususa umthi wokusebenza (kukho utshintsho olungagcinwanga kwi-git?)',
      removeWorktreeConfirm:
        'Wususe kwi-git (oku kucima ifolda yomthi wokusebenza; isebe lihlala likhona), okanye ufihle indlela yawo kwibha esecaleni uze uwushiye kwidiski.',
      removeWorktreeDirty:
        'Lo mthi wokusebenza unotshintsho olungagcinwanga kwi-git. Wususe ngenkani (ulahle olo tshintsho), okanye ufihle indlela yawo uze uwugcine kwidiski.',
      forceRemove: 'Susa ngenkani',
      enter: label => `Vula ${label}`,
      reorder: label => `Tshintsha indawo ye-${label}`,
      toggle: label => `Bonisa okanye ufihle iiseshoni ze-${label}`,
      back: 'Zonke iiprojekthi'
    },
    newSessionIn: label => `Iseshoni entsha kwi-${label}`,
    showMoreIn: (count, label) => `Bonisa ezinye ezi-${count} kwi-${label}`,
    loading: 'Kulayishwa…',
    loadMore: 'Layisha ezinye',
    loadCount: step => `Layisha ezinye ezi-${step}`,
    row: {
      pin: 'Phina',
      unpin: 'Susa ukuphina',
      copyId: 'Khuphela i-ID',
      export: 'Khuphela ngaphandle',
      branchFrom: 'Yenza isebe',
      rename: 'Thiya ngokutsha',
      archive: 'Gcina kuvimba',
      newWindow: 'Ifestile entsha',
      hideTabBar: 'Fihla ibha yeethebhu',
      openInNewTab: 'Vula kwithebhu entsha',
      openInSplit: 'Vula kumbono owahluliweyo',
      copyIdFailed: 'Akukwazekanga ukukhuphela i-ID yeseshoni',
      actionsFor: title => `Izenzo ze-${title}`,
      sessionActions: 'Izenzo zeseshoni',
      sessionRunning: 'Iseshoni iyasebenza',
      needsInput: 'Kufuneka igalelo lakho',
      waitingForAnswer: 'Kulindwe impendulo yakho',
      finishedUnread: 'Igqityiwe — ayifundwanga',
      backgroundRunning: 'Umsebenzi wangasemva uyasebenza',
      handoffOrigin: platform => `Idluliselwe isuka kwi-${platform}`,
      ownedByProfile: profile => `Iprofayile: ${profile}`,
      renamed: 'Ithiywe ngokutsha',
      renameFailed: 'Ukuthiya ngokutsha kusilele',
      renameTitle: 'Thiya iseshoni ngokutsha',
      renameDesc: 'Nika le ncoko isihloko esikhumbulekayo. Shiya kungenanto ukuze usicime.',
      untitledPlaceholder: 'Iseshoni engenasihloko',
      untitledChat: id => `Incoko ${id}`,
      ageNow: 'ngoku',
      ageDay: 'u',
      ageHour: 'iyure',
      ageMin: 'umzuzu'
    },
    dateDivider: {
      today: 'Ngaphambili namhlanje',
      yesterday: 'Izolo',
      thisWeek: 'Ngaphambili kule veki',
      lastWeek: 'Kwiveki ephelileyo',
      thisMonth: 'Ngaphambili kule nyanga'
    }
  },
  composer: {
    message: 'Umyalezo',
    wakingProfile: profile => `Kuvuswa i-${profile}…`,
    placeholderStarting: 'I-OpenAmer iyaqalisa...',
    placeholderReconnecting: 'Kuqhagamshelwa kwakhona kwi-OpenAmer…',
    placeholderFollowUp: 'Thumela umyalezo wokulandelela',
    newSessionPlaceholders: [
      'Sakha ntoni?',
      'Nika i-OpenAmer umsebenzi',
      'Ucinga ngantoni?',
      'Chaza into oyidingayo',
      'Yintoni esimele sisebenze kuyo?',
      'Buza nantoni na',
      'Qala ngenjongo'
    ],
    followUpPlaceholders: [
      'Thumela umyalezo wokulandelela',
      'Yongeza umxholo',
      'Cacisa isicelo',
      'Yintoni elandelayo?',
      'Qhubeka',
      'Yisa phambili ngakumbi',
      'Lungisa okanye uqhubeke'
    ],
    startVoice: 'Qalisa incoko yelizwi',
    queueMessage: 'Beka umyalezo emgceni',
    steer: 'Khokela umsebenzi oqhubekayo',
    stop: 'Misa',
    send: 'Thumela',
    speaking: 'Kuyathethwa',
    transcribing: 'Kuguqulelwa ilizwi ekubhaleni',
    thinking: 'Kuyacingwa',
    muted: 'Isandi sicinyiwe',
    listening: 'Kumanyelwe',
    muteMic: 'Cima imakrofoni',
    unmuteMic: 'Vula imakrofoni',
    stopListening: 'Yeka ukumamela uze uthumele',
    stopShort: 'Misa',
    endConversation: 'Phelisa incoko yelizwi',
    endShort: 'Phelisa',
    stopDictation: 'Yeka ukubiza okubhalwayo',
    transcribingDictation: 'Kubhalwa oko kubiziweyo',
    voiceDictation: 'Ukubiza okubhalwayo',
    speakReplies: 'Funda iimpendulo ngokuvakalayo',
    stopSpeakingReplies: 'Yeka ukufunda iimpendulo ngokuvakalayo',
    lookupLoading: 'Kuyakhangelwa…',
    lookupNoMatches: 'Akukho zihambelanayo.',
    lookupTry: 'Zama',
    lookupOr: 'okanye',
    commonCommands: 'Imiyalelo eqhelekileyo',
    hotkeys: 'Iindlela ezimfutshane zebhodi yezitshixo',
    helpFooter: 'ivula iphaneli epheleleyo · u-Backspace uyayivala',
    commandDescs: {
      '/help': 'uluhlu olupheleleyo lwemiyalelo neendlela ezimfutshane',
      '/clear': 'qalisa iseshoni entsha',
      '/resume': 'qhubeka neseshoni yangaphambili',
      '/details': 'lawula inqanaba leenkcukacha zengxelo yencoko',
      '/copy': 'khuphela okukhethiweyo okanye umyalezo wokugqibela womncedisi',
      '/quit': 'phuma kwi-openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'bhekisa kwiifayile, iifolda, ii-URL kunye ne-git',
      'composer.slash': 'iphalethi yemiyalelo eqala ngeslash',
      'composer.help': 'olu ncedo lufutshane (cofa Delete ukuze uluvale)',
      'composer.sendNewline': 'thumela · Shift+Enter ukufaka umgca omtsha',
      'composer.sendQueued': 'thumela ithuba elilandelayo elisemgceni',
      'keybinds.openPanel': 'zonke iindlela ezimfutshane zebhodi yezitshixo',
      'composer.cancel': 'vala ifestile ephumayo · rhoxisa umsebenzi',
      'composer.history': 'jikeleza ifestile ephumayo / imbali'
    },
    attachUrlTitle: 'Ncamathisela i-URL',
    attachUrlDesc: 'I-OpenAmer iya kulanda iphepha ize iliquke njengomxholo weli thuba.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Quka i-URL epheleleyo, umz. ',
    attach: 'Ncamathisela',
    queued: count => `${count} emgceni`,
    queuedPaused: count => `${count} emgceni — kunqunyanyisiwe`,
    attachmentOnly: 'Ithuba elinezincamatheliso kuphela',
    emptyTurn: 'Ithuba elingenanto',
    attachments: count => `${count} isalathiso${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kuhlelwa kwindawo yokubhala',
    editingQueuedInComposer: 'Kuhlelwa ithuba elisemgceni kwindawo yokubhala',
    queueEdit: 'Hlela',
    queueSendNext: 'Elandelayo',
    queueSend: 'Thumela',
    queueDelete: 'Cima',
    queueResume: 'Qhubeka',
    queueResumeTip: 'Kunqunyanyiswe ngokuthi Misa — qhubeka nokuthumela amathuba asemgceni',
    queueStuckTitle: 'Umyalezo osemgceni awuthunyelwanga',
    queueStuckBody:
      'Ithuba elisemgceni liqhubeke lisilela ukuthunyelwa. Lisahleli emgceni — zama ukulithumela kwakhona.',
    previewUnavailable: 'Umboniso wangaphambili awufumaneki',
    previewLabel: label => `Bonisa ${label}`,
    couldNotPreview: label => `Akukwazekanga ukubonisa ${label}`,
    removeAttachment: label => `Susa ${label}`,
    dictating: 'Kuyabizwa okubhalwayo',
    preparingAudio: 'Kulungiswa isandi',
    speakingResponse: 'Kuthethwa impendulo',
    readingAloud: 'Kufundwa ngokuvakalayo',
    themeSuggestions: 'Iingcebiso zemixholo yedesktop',
    noMatchingThemes: 'Akukho mixholo ihambelanayo.',
    themeTryPre: 'Zama ',
    themeTryPost: '.',
    attachLabel: 'Ncamathisela',
    files: 'Iifayile…',
    folder: 'Ifolda…',
    images: 'Imifanekiso…',
    pasteImage: 'Ncamathisela umfanekiso',
    url: 'URL…',
    promptSnippets: 'Iziqwengana zemiyalelo…',
    tipPre: 'Icebiso: chwetheza ',
    tipPost: ' ukuze ubhekise kwiifayile ngaphakathi kombhalo.',
    snippetsTitle: 'Iziqwengana zemiyalelo',
    snippetsDesc: 'Khetha imiyalelo yokuqalisa oza kuyifaka kwindawo yokubhala.',
    dropFiles: 'Lahla iifayile apha ukuze uzincamathisele',
    dropSession: 'Lahla apha ukuze udibanise le ncoko',
    snippets: {
      codeReview: {
        label: 'Uphononongo lwekhowudi',
        description:
          'Phicotha utshintsho lwangoku ukuze ufumane ukubuyela kweempazamo, iimeko ezikhethekileyo ezilityelweyo kunye novavanyo olungekhoyo.',
        text: 'Nceda uphonononge oku ukuze ufumane iimpazamo, ukubuyela kweempazamo kunye novavanyo olungekhoyo.'
      },
      implementationPlan: {
        label: 'Isicwangciso sokuphumeza',
        description:
          'Cacisa indlela yokusebenza ngaphambi kokuchukumisa ikhowudi ukuze utshintsho luhlale lugxile kwinjongo.',
        text: 'Nceda wenze isicwangciso esifutshane sokuphumeza ngaphambi kokutshintsha ikhowudi.'
      },
      explainThis: {
        label: 'Cacisa oku',
        description: 'Chaza indlela esebenza ngayo ikhowudi ekhethiweyo uze udibanise kwiifayile eziphambili.',
        text: 'Nceda uchaze indlela esebenza ngayo le nto uze undibonise iifayile eziphambili.'
      }
    },
    promptLab: {
      title: 'ILab yemiyalelo',
      description: 'Khangela, jonga ngokwesihloko, okanye gcina imiyalelo yakho.',
      searchPlaceholder: 'Fumana imiyalelo',
      saved: 'Imiyalelo egciniweyo',
      savedEmpty: 'Akukho miyalelo igciniweyo okwangoku',
      topicsTitle: 'Imixholo',
      showLess: 'Bonisa okuncinci',
      showMore: 'Bonisa okungakumbi',
      filterAll: 'Zonke',
      filterCore: 'OpenAmer',
      filterOwn: 'Ezam',
      empty: 'Akukho myalezo uhambelanayo',
      emptyHint: 'Khetha omnye umxholo okanye cima ukukhangela.',
      newPrompt: 'Umyalezo omtsha',
      newPromptTitle: 'Isihloko',
      newPromptBody: 'Umbhalo womyalezo oneendawo zokufaka',
      savePrompt: 'Gcina umyalezo',
      cancelPrompt: 'Rhoxisa',
      bookmark: 'Phawula umyalezo',
      unsavePrompt: 'Susa uphawu',
      removePrompt: 'Cima umyalezo',
      suggestedByCore: 'Kucetyiswe ngu-OpenAmer',
      createdByYou: 'Yenziwe nguwe',
      insertHint: 'kumyalezo kuwufaka kwindawo yokubhala',
      topics: {
        analyze: 'Hlalutya',
        ask: 'Buza',
        assist: 'Nceda',
        followUp: 'Ukulandela',
        code: 'Khowuda',
        create: 'Yenza',
        edit: 'Hlela',
        learn: 'Funda',
        optimize: 'Qondisa',
        personalize: 'Yenza ngokukhethekileyo',
        prepare: 'Yilungiselile',
        troubleshoot: 'Sombulula iingxaki'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Thelekisa uhlal oluqhekekiswe ngu-AI nohlal lomuntu nge-[purpose]: amandla, amathuba angeziqondayo, kwaye ukuba yeyona indlela ilawulo ngokwetyekileyo.',
          title: 'Thelekisa i-AI nohlal lomuntu'
        },
        'compare-options': {
          body: 'Bhala ezintandekileyo nezingenzileyo ze-[Option A] ne-[Option B] ze-[project] ngokusebenzisa iikhriteria ezifanayo, kwaye ucebe enye kunye nesizathu sayo.',
          title: 'Thelekisa iindidi A no B'
        },
        'compare-history': {
          body: 'Thelekisa ukusebenza kwe-[projects or approaches] ngexesha [time range] kwaye ukhiphe izifundo ezisasekhona.',
          title: 'Thelekisa ukusebenza kwangaphambili'
        },
        'summarize-differences': {
          body: 'Fakisha izinto eziphambili ezahlukenayo phakathi kwe-[tool 1] ne-[tool 2] ze-[use case] kwitafile: ukukwazi, ixabiso, umzame, ingozi.',
          title: 'Fakisha izinto ezahlukenayo zezixhobo'
        },
        'root-cause': {
          body: 'Hhlaliza [symptom] kwaye ahlukanise isikhonazelo esisisiseko neziphumo ezisecela. Kwezinye izibakelethe, chaza ukuhlola okungangafakisa isiphakamiso.',
          title: 'Ahlukanise isikhonazelo nomphuzeleko'
        },
        'measure-claim': {
          body: 'Isithandiso sam [claim]. Chaza umlinganiso ochanekileyo ongokufakisa okanye ongokuphika isithandiso, kwaye uyisebenzise kwaye ubike inombolo.',
          title: 'Guqula isithandiso sibe nomlinganiso'
        },
        'clarify-scope': {
          body: 'Phambi kokuba uyisebenzise [task], buziza imibuzo emihlanu ezimpendulo zazo ezinguqula kakhulu uyilo.',
          title: 'Cacisa phambi kokwakha'
        },
        'challenge-assumptions': {
          body: 'Bhala yonke imbono eyenza le phulo malunga ne-[area]. Yenza uphawu lwemibono eqinisekisiweyo kunye neengxelo.',
          title: 'Bonisa imbono ezifihlakeleyo'
        },
        'whats-missing': {
          body: 'Yintoni eyongezelelweyo ukuthetha ukuba [goal] igqityiwe? Gama iimpahla ezingenayo kwiqinisekiso, iiptest, imibhalo kunye nokuqhathwa kwempazamo ngazinye.',
          title: 'Yintoni isele ingenayo'
        },
        'decision-record': {
          body: 'Bhala irekhodi yokhetho emfutshane ye-[decision]: umxholo, iinketho ezicwangcisiweyo, ukhetho, imiphumo, kunye nento ezoyivuyisa.',
          title: 'Bhala irekhodi yokhetho'
        },
        'second-opinion': {
          body: 'Sebenzisa njengomhloli ongakholeki we-[plan or code]. Uya kuphi ukuthemba ukuba iphelelwa yithuba lokugqibela, kwaye yintoni engcono yokuvikela?',
          title: 'Fumana umbono wesibini'
        },
        'plan-my-day': {
          body: 'Hlela umsebenzi ovulekile kwiprojekthi ngokufaka umphumo kwaye khetha izinto ezintathu ezizoyenza namhlanje, ngethuba ngalinye.',
          title: 'Hlela usuku lwam'
        },
        'summarize-thread': {
          body: 'Qwalasela lo xoxolo: izigqibo ezenziwe, imibuzo evulekile, kunye nento ezayo. Gcina ngaphantsi kwamagama ayi-150.',
          title: 'Qwalasela lo mgca'
        },
        'draft-reply': {
          body: 'Bhala impendulo kwii-[message] ngolwimi lwam: mfutshane, iqiniso, ingenanto. Gama into eyodwa eya kucelwa kubo.',
          title: 'Bhala impendulo'
        },
        checklist: {
          body: 'Guqula i-[goal] ibe uhlu oluhlelwe ngokulandelanayo kunye neenkcukacha zokuqinisekisa ngamnye, ukuze akukho nto ingabhalwa igqityiwe ngaphandle kwenkcukacha.',
          title: 'Guqula le nto ibe uhlu'
        },
        'meeting-notes': {
          body: 'Guqula ezi ngcaciso zibe imisebenzi enomnini kunye neenyathelo ezilandelayo, emva koko uluhlu lwento esele ingenayo.',
          title: 'Ngcaciso zibe imisebenzi'
        },
        'resume-work': {
          body: 'Funda isimo sangoku seprojekthi kwaye nditshele ngokuqinisekileyo apho simele khona, yintoni eqinisekisiweyo, kunye nenyathelo elilandelayo elilodwa.',
          title: 'Qhubeka apho simele khona'
        },
        'find-open-todos': {
          body: 'Khangela le projekthi i-TODO, i-FIXME kunye neendlela zokusebenza ezingaphelelanga, emva koko uhlele ngoluncedo uma zishiya zikhona.',
          title: 'Fumana iimpahla ezivulekile'
        },
        'recap-session': {
          body: 'Qwalasela iseshoni yokugqibela kwi-[topic]: yintoni eguqukile kwidiski, yintoni eyayimelwe kuphela, kwaye yintoni esele ingenayo.',
          title: 'Qwalasela iseshoni yokugqibela'
        },
        'catch-up-changes': {
          body: 'Ndibonise yintoni eguqukile kwirepo kusukela kwi-[date or commit] kwaye uhlukanise utshintsho lwemisebenzi oluvela kwii-refactors kunye neformatting.',
          title: 'Qokelela utshintsho'
        },
        'restore-context': {
          body: 'Yakha kwakhona umxholo wam we-[task] kwirepo kunye neememo: yenzani, sisatshenziselwa njani, kuphi okujwayelekile ukugqiba.',
          title: 'Buyisela umxholo wam'
        },
        'code-review': {
          body: 'Bheka utshintsho lwangoku kwi-regressions, i-edges ezilahlekileyo kunye neingxelo ezilahlekileyo. Bonisa iimpembelelo ngokubanzi, nefayile kunye neline.',
          title: 'Uhlolo lwekhowudi'
        },
        'implementation-plan': {
          body: 'Bhala uhlelo olufutshane lokusebenza phambi kokufaka ikhowudi: ifayile, uhlelo lwutshintsho, iingozi, kunye nendlela yokuhlola isinyathelo ngasinye.',
          title: 'Uhlelo lokusebenza'
        },
        'explain-this': {
          body: 'Chaza indlela esebenza ngayo kwaye ndinike iifayile ezisemqoka: indawo yokungena, ukuhamba kwedatha, kunye nengxenye engacacanga.',
          title: 'Chaza le khowudi'
        },
        'write-tests': {
          body: 'Bhala iingxelo ezilahlekileyo zovavanyo, kuquka eyodwa ehlulekile ngaphambi koxolo. Yenza kwaye ubonise umphumo.',
          title: 'Bhala iingxelo ezilahlekileyo'
        },
        'find-bug': {
          body: 'Fumana kutheni [symptom] kwenzeka. Yenza umbono owodwa ngexesha, uqinisekise okanye uyeke ngokuqikelela, kwaye emva koko utshintsha ikhowudi.',
          title: 'Fumana iphutha'
        },
        'tighten-diff': {
          body: 'Nciphisa utshintsho lwakhe kube diff encinci ekulungisa ingxaki. Bhala into ongayishiya kunye nenkcazelo.',
          title: 'Gcina i-diff encinci'
        },
        'scaffold-feature': {
          body: 'Yakha i-[feature] ukusuka ekupheleni ukuya ekupheleni: imodeli yedatha, indawo yokungena, iingxelo kunye neencwadi. Gama yonke ifayile oyenzayo.',
          title: 'Yakha isici'
        },
        'write-readme': {
          body: 'Bhala i-README yalo msebenzi: yenzani, sisatshenziselwa njani, sisatshenziselwa njani ukuhlola ukusebenza, kunye nemida eyongeziwe.',
          title: 'Bhala i-README'
        },
        'api-endpoint': {
          body: 'Yongeza i-endpoint ye-[resource]: indlela, uqinisekiso, iimeko zophazamiseko kunye nophando nganye. Landela iindlela ezikhoyo.',
          title: 'Yongeza i-endpoint'
        },
        'ui-component': {
          body: 'Yakha i-[component] usebenzisa i-primitives ezikhoyo: iimeko zokulayisha, ukungabi nakho, iphutha kunye neyonke, kunye nokufikelela kwikhompyutha.',
          title: 'Yakha i-UI component'
        },
        'sample-data': {
          body: 'Dala idatha yokuqinisekisa ye-[entity]: imigca 20 ebonisa i-edges ezisemqoka i-UI kufuneka iphile.',
          title: 'Dala idatha yokuqinisekisa'
        },
        'rename-across': {
          body: 'Yithana igama [old name] ibe [new name] kuyo yonke indawo isetyenziswa, kuquka iitest, amadokumentsi kunye ne-config. Bonisa uluhlu phambi kokuhlola.',
          title: 'Yithana igama kuso sonke ikhowulo'
        },
        'extract-function': {
          body: 'Khipha [block] njengefumula enegama kunye netest. Gcina ukusebenza ngokufanayo kwaye xa ukutheni igama lelifanayo.',
          title: 'Khipha ifumula'
        },
        'migrate-api': {
          body: 'Yithana [call site] ukuya kwi [new API]. Bhala uluhlu lwezinye ezahlukeneyo kuzo zonke ukusebenza kwaye uzigcine ngetest ngokwahlukeneyo.',
          title: 'Yithana kwi-API entsha'
        },
        'update-deps': {
          body: 'Hlaziya [dependency] kwinguqulo echanekileyo enezibuko, runa iitshekisi, kwaye ubikeze okwaphukile kunye ne-diff eyilusile.',
          title: 'Hlaziya izixhomekiso'
        },
        'format-pass': {
          body: 'Runa i-formatter kwi [path] njenge-commit eyodwa ukuze utshintsho olulandelayo lwemvelo lufundekayo. Proof ukuba i-diff yiyo formatting kuphela.',
          title: 'Iphasi ye-formatter kuphela'
        },
        'tour-codebase': {
          body: 'Ndinike indlela yokufunda yale khowulo: iifayili ezininzi ezichazayo, ngokulandelana ngokufanayo, ngamazwi amahambenye ngokufanayo.',
          title: 'Ndinike indlela yokufunda yale khowulo'
        },
        'teach-concept': {
          body: 'Fundisa [concept] ukusuka kwesi sithandaziyo [related thing], ngomzekelo omnye osebenze ngokwenene kunye nombindi omnye.',
          title: 'Fundisa lo mqondo'
        },
        'trace-dataflow': {
          body: 'Landela [value] ukusuka apho ingena kwindi system ukuya apho igcinwa kwaye iphrezentwa. Chaza isinyathelo ngasinye ngokwamafayili kunye nomsebenzi.',
          title: 'Landela ukuhamba kwedatha'
        },
        'quiz-me': {
          body: 'Ndibize nge [topic] ngemibuzo emihlanu eyanda nzima, kwaye emva koko chaza ezi ngokungasizondi.',
          title: 'Ndibize'
        },
        'reading-list': {
          body: 'Ndinike uluhlu olfutshane lokufunda nge [topic]: imithombo ephambili kuqala, kwaye ngalunye into eziyiphendayo kunye nezingaphendayo.',
          title: 'Yenza uluhlu lokufunda'
        },
        'profile-hotpath': {
          body: 'Yenza i-profile ye [path or function] kwaye ubize izindleko ezintathu eziphezulu ngamanani. Akutshintshi nanto de kube uphinde umlinganiso.',
          title: 'Yenza i-profile yendlela eshushu'
        },
        'reduce-tokens': {
          body: 'Yeqaphela i-token cost ye [prompt or request] ngokuhambisana, kodwa ungilahli izinto eziguqula impendulo. Bonisa phambi nangemva.',
          title: 'Yeqaphela i-token cost'
        },
        'cache-plan': {
          body: 'Yakha i-cache ye [call]: isitshixo, ukusebenzisa ngokungasebenzi, ingozi yokuba idala kwaye netest eproof ukuba ukufunda okudala akwenzeki.',
          title: 'Yongeza i-cache'
        },
        'query-tuning': {
          body: 'Yenza i-[query] isheshuke kwaye ubonise iqhinga phambi nasemva. Ukuba iqhinga alitshintshile, kutheni kwaye ukhumy.',
          title: 'Hlunga i-[query]'
        },
        'bundle-size': {
          body: 'Chaza into eyenza i-[bundle] ikhule ngokwesixa sika-[size] kwaye uyisuse ngaphambi kokutshintsha indlela yokusebenza. Proof ukwahlukile kwesixa.',
          title: 'Nciphise i-[bundle]'
        },
        'set-tone': {
          body: 'Ukususela ngoku, phendula ngokwemfuzekelo ye-[tone, e.g. blunt and short]. Gcina ikhowudi kunye nezibhaliso zokuzalwa ngesiNgesi.',
          title: 'Seta imfuzekelo'
        },
        'set-format': {
          body: 'Phendula ngokuba isiphumo sikuqala, kwaye emva koko unemitandilayo emithathu yokuxhasa. Akukho mangaliso, akukho isifinyezo ekupheleni.',
          title: 'Seta uhlobo lwempendulo'
        },
        'define-boundaries': {
          body: 'Khumbula le mithetho yale projekthi: ngokwesinye [do this], ngaphambili [do that]. Zisebenzise ngaphambi kokubuza.',
          title: 'Chaza okwenzayo nokungenzayo'
        },
        'remember-context': {
          body: 'Gcina oku njengongqophelo oluzinzile: [fact]. Yisebenzise kwizifutho eziphambili ngaphambi kokubuza.',
          title: 'Khumbula lo mfuneko'
        },
        'explain-my-style': {
          body: 'Funda imilayezo yam yangokugqibela kwaye uchaze indlela yokusebenza kwam ngamaphoints amafive, kwaye undixelele ukuba yint ongokufanayo ukutshintsha ukuze ilungele.',
          title: 'Funda indlela yam yokusebenza'
        },
        'release-checklist': {
          body: 'Bhala uluhlu lokuphumelwa lokukhululwa lwe-[version]: okuhlolwe, okushiphayo, okubiyelwayo, kunye nesikhuthi sokubuyela emva.',
          title: 'Uluhlu lokuphumelwa lokukhululwa'
        },
        'migration-plan': {
          body: 'Bhala iqhinga lokufudukela lwe-[change]: ulwelo lwamanyathelo, okusebenza kabili ngokuphephe, kwaye indlela yokuhlola inqanq ngayinye.',
          title: 'Iqhinga lokufudukela'
        },
        'test-plan': {
          body: 'Bhala iqhinga lovavyo lwe-[feature]: iimeko ezibalulekile, uvavyo olunye ngalinye, kunye lowo ongokubhala kuqala.',
          title: 'Iqhinga lovavyo'
        },
        'risk-register': {
          body: 'Dandanda iingozi ze-[plan] kunye neprobability, iimpembeko kunye nophhawlo oluqala olulula ngalinye.',
          title: 'Uluhlu lwezinto eziphathiwayo'
        },
        'rollback-plan': {
          body: 'Bhala iqhinga lokubuyela emva lwe-[change]: amanyathelo asemva ngqo, idata ekufuneka igcine, kunye indlela yokwenza ukusekele ukuba ukubuyela emva kwasebenza.',
          title: 'Iqhinga lokubuyela emva'
        },
        'debug-repro': {
          body: 'Yakha owona mzekelo mncinci wokuphinda [bug] kwaye ubonise ukuba uyasilela. Akukho kulungisa ngaphambi kokuba umzekelo wokuphinda uthembeke.',
          title: 'Yakha umzekelo wokuphinda'
        },
        'read-stacktrace': {
          body: 'Funda lo mkhondo wesitaki, chaza isakhelo sokuqala esesethu, kwaye uthethe ukuba ikhowudi yayikuyiphi imeko ngelo xesha.',
          title: 'Funda umkhondo wesitaki'
        },
        'flaky-test': {
          body: 'Fumanisa ukuba kutheni [test] ingazinzanga: ngaba lixesha, imeko ekwabelwana ngayo, okanye okusingqongileyo? Nika ubungqina, emva koko lungisa unobangela.',
          title: 'Lawula uvavanyo olungazinzanga'
        },
        'env-diff': {
          body: 'Thelekisa okusingqongileyo apho [thing] isebenza khona noko kusilela khona: iinguqulelo, iindlela, iinguqu zokusingqongileyo, iimvume.',
          title: 'Thelekisa iindawo zokusingqongileyo'
        },
        'recover-state': {
          body: 'Le meko yaphukile: [symptom]. Chonga into esesele ilungile, yigcine, emva koko lungisa ngenyathelo elinye eliqinisekisekayo ngexesha.',
          title: 'Buyisela imeko eyaphukileyo'
        }
      }
    }
  },
  install: {
    stageStates: {
      pending: 'Kulindelwe',
      running: 'Kuyafakwa',
      succeeded: 'Kugqityiwe',
      skipped: 'Kutsityiwe',
      failed: 'Kusilele'
    },
    oneTimeTitle: 'I-OpenAmer ifuna ukufakwa kube kanye',
    unsupportedDesc: platform =>
      `Ufakelo oluzenzekelayo ekuvuleni kokuqala alukafumaneki kwi-${platform}. Vula iTheminali uze uqhube umyalelo ongezantsi, emva koko uvule kwakhona olu setyenziso. Xa uvula kwixesha elizayo, eli nyathelo liza kutsitywa.`,
    installCommand: 'Umyalelo wokufaka',
    copyCommand: 'Khuphela umyalelo',
    viewDocs: 'Jonga amaxwebhu okufaka',
    installTo: 'Kuza kufakwa ku',
    retryAfterRun: 'Sowuwuqhubile — phinda uzame',
    setupChoiceTitle: 'Lungiselela i-OpenAmer Desktop',
    setupChoiceDesc:
      'Qhagamshela olu setyenziso kwisango le-OpenAmer osele uliqhuba, okanye ufake i-OpenAmer kule khompyutha.',
    connectExistingTitle: 'Qhagamshela kwi-OpenAmer esele ikhona',
    connectExistingShort: 'Qhagamshela esele ikhona',
    connectExistingDesc:
      'Sebenzisa inkonzo yangasemva ekude ngethokheni yeseshoni okanye ngokungena ngebhrawuza. Akukho fakelo lwasekuhlaleni oluza kuqalisa.',
    installLocalTitle: 'Faka i-OpenAmer kule khompyutha',
    installLocalDesc: 'Khuphela i-OpenAmer, wenze indawo yayo ye-Python uze uqhube inkonzo yangasemva kule khompyutha.',
    localStartUnavailable:
      'Ufakelo lwasekuhlaleni alukwazanga ukuqalisa. Qalisa kwakhona i-OpenAmer Desktop uze uphinde uzame.',
    remoteSetupTitle: 'Qhagamshela kwi-OpenAmer esele ikhona',
    remoteSetupDesc:
      'Faka i-URL yesango lakho. I-OpenAmer Desktop iya kufumanisa ukuba lifuna ithokheni okanye ukungena ngebhrawuza.',
    remoteUrlTitle: 'I-URL yesango',
    remoteUrlDesc: 'Sebenzisa i-URL esisiseko yesango le-OpenAmer, uquke u-https:// xa likude.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kufunyaniswa indlela yokuqinisekisa yesango...',
    probeError: 'Akukwazekanga ukufikelela kwelo sango le-OpenAmer.',
    identityProvider: 'umnikezeli wakho wesazisi',
    authTitle: 'Ukuqinisekisa',
    authNeedsOauth: provider => `Ngena nge-${provider} ngaphambi kokuvavanya eli sango.`,
    authSignedIn: 'Ukungena ngebhrawuza kugqityiwe.',
    connected: 'Kuqhagamshelwe',
    signIn: 'Ngena',
    signInWith: provider => `Ngena nge-${provider}`,
    enterUrlFirst: 'Faka i-URL yesango kuqala.',
    signInIncomplete: 'Ifestile yokungena ivalwe ngaphambi kokuba ukuqinisekisa kugqitywe.',
    tokenTitle: 'Ithokheni yeseshoni',
    tokenDesc: 'Ncamathisela ithokheni yeseshoni evela kwifayile ye-.env yesango elikude.',
    pasteSessionToken: 'Ncamathisela ithokheni yeseshoni',
    incompleteSignInTest: 'Ngena ngaphambi kokuvavanya eli sango likhuselwe nge-OAuth.',
    incompleteTokenTest: 'Faka ithokheni yeseshoni ngaphambi kokuvavanya eli sango.',
    testConnection: 'Vavanya uqhagamshelo',
    testSucceeded: (baseUrl, version) => `Kuqhagamshelwe ku-${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Sebenzisa uze uqhagamshele kwakhona',
    backToSetup: 'Emva',
    failedTitle: 'Ufakelo lusilele',
    settingUpTitle: 'Kulungiselelwa i-OpenAmer Agent',
    finishingTitle: 'Kuyagqityezelwa',
    failedDesc:
      'Elinye lamanyathelo okufaka lisilele. Kwi-Windows, oku kunokwenzeka ukuba enye i-OpenAmer CLI okanye idesktop iyasebenza. Misa zonke iimeko ze-OpenAmer ezisebenzayo, uze uphinde uzame. Jonga iinkcukacha ezingezantsi okanye ilog yedesktop ukuze ufumane ingxelo epheleleyo.',
    activeDesc:
      'Olu lulungiselelo olwenziwa kube kanye. Isifakeli se-OpenAmer sikhuphela izinto ezixhomekeke kuzo size silungiselele umatshini wakho. Xa uvula kwixesha elizayo, eli nyathelo liza kutsitywa.',
    progress: (completed, total) => `Amanyathelo agqityiweyo: ${completed} kwayi-${total}`,
    currentStage: stage => ` -- ngoku: ${stage}`,
    fetchingManifest: 'Kulandwa uluhlu lwesifakeli...',
    error: 'Impazamo',
    hideOutput: 'Fihla iziphumo zesifakeli',
    showOutput: 'Bonisa iziphumo zesifakeli',
    lines: count => `${count} umgca${count === 1 ? '' : 's'}`,
    noOutput: 'Akukho ziphumo okwangoku.',
    cancelling: 'Kuyarhoxiswa...',
    cancelInstall: 'Rhoxisa ufakelo',
    transcriptSaved: 'Ingxelo epheleleyo igcinwe ku',
    copiedOutput: 'Kukhutshelwe!',
    copyOutput: 'Khuphela iziphumo',
    reloadRetry: 'Layisha kwakhona uze uphinde uzame'
  },
  onboarding: {
    headerTitle: 'Masikulungiselele i-OpenAmer Agent',
    headerDesc: 'Qhagamshela umnikezeli wemodeli ukuze uqalise incoko. Uninzi lweenketho lufuna ukucofa kube kanye.',
    preparingInstall: 'I-OpenAmer igqibezela ufakelo. Oku kudla ngokuthatha ngaphantsi komzuzu ekuqaleni.',
    starting: 'I-OpenAmer iyaqalisa…',
    lookingUpProviders: 'Kukhangelwa abanikezeli...',
    collapse: 'Songa',
    otherProviders: 'Abanye abanikezeli',
    haveApiKey: 'Ndinesitshixo se-API',
    chooseLater: 'Ndiza kukhetha umnikezeli kamva',
    recommended: 'Kuyacetyiswa',
    connected: 'Kuqhagamshelwe',
    featuredPitch: 'Umrhumo omnye, iimodeli eziphambili ezingama-300+ — indlela ecetyiswayo yokusebenzisa i-OpenAmer',
    fireworksPitch: 'I-API yemodeli ethe ngqo — iimodeli eziphambili ezisingathwa yi-Fireworks',
    openRouterPitch: 'Isitshixo esinye, amakhulu eemodeli — ukhetho oluthembekileyo lokungagqibekanga',
    apiKeyOptions: {
      fireworks: {
        short: 'i-API yemodeli ethe ngqo',
        description: 'Ukufikelela ngqo kwiimodeli ezisingathwa yi-Fireworks AI.'
      },
      openrouter: {
        short: 'isitshixo esinye, iimodeli ezininzi',
        description:
          'Isingatha amakhulu eemodeli ngesitshixo esinye. Lukhetho olulungileyo lokungagqibekanga kufakelo olutsha.'
      },
      openai: {
        short: 'iimodeli zodidi lwe-GPT',
        description: 'Ukufikelela ngqo kwiimodeli ze-OpenAI.'
      },
      gemini: {
        short: 'iimodeli ze-Gemini',
        description: 'Ukufikelela ngqo kwiimodeli ze-Google Gemini.'
      },
      xai: {
        short: 'iimodeli ze-Grok',
        description: 'Ukufikelela ngqo kwiimodeli ze-xAI Grok.'
      },
      local: {
        short: 'ezisingathwa nguwe',
        description:
          'Qhagamshela i-OpenAmer kwidilesi ye-API yasekuhlaleni okanye ozisingathela yona ehambelana ne-OpenAI (vLLM, llama.cpp, Ollama, njl.).'
      }
    },
    backToSignIn: 'Buyela ekungeneni',
    getKey: 'Fumana isitshixo',
    replaceCurrent: 'Faka elinye ixabiso endaweni yelangoku',
    pasteApiKey: 'Ncamathisela isitshixo se-API',
    localApiKeyPlaceholder: 'Isitshixo se-API (akunyanzelwanga — kuphela ukuba idilesi yakho ye-API iyasifuna)',
    couldNotSave: 'Akukwazekanga ukugcina iinkcukacha zokuqinisekisa.',
    connecting: 'Kuyaqhagamshelwa',
    update: 'Hlaziya',
    flowSubtitles: {
      pkce: 'Ivula ibhrawuza yakho ukuze ungene, ize iqhubeke apha',
      device_code: 'Ivula iphepha lokuqinisekisa kwibhrawuza yakho — i-OpenAmer iqhagamshela ngokuzenzekelayo',
      external: 'Ngena kube kanye kwitheminali yakho, uze ubuyele encokweni'
    },
    startingSignIn: provider => `Kuqaliswa ukungena kwi-${provider}...`,
    verifyingCode: provider => `Kuqinisekiswa ikhowudi yakho nge-${provider}...`,
    connectedProvider: provider => `${provider} iqhagamshelwe`,
    connectedPicking: provider => `${provider} iqhagamshelwe. Kukhethwa imodeli yokungagqibekanga...`,
    signInFailed: 'Ukungena kusilele. Phinda uzame.',
    pickDifferentProvider: 'Khetha omnye umnikezeli',
    signInWith: provider => `Ngena nge-${provider}`,
    openedBrowser: provider => `Sivule i-${provider} kwibhrawuza yakho.`,
    authorizeThere: 'Nika i-OpenAmer imvume apho.',
    copyAuthCode: 'Khuphela ikhowudi yokugunyazisa uze uyincamathisele ngezantsi.',
    pasteAuthCode: 'Ncamathisela ikhowudi yokugunyazisa',
    reopenAuthPage: 'Vula kwakhona iphepha lokugunyazisa',
    autoBrowser: provider =>
      `Sivule i-${provider} kwibhrawuza yakho. Nika i-OpenAmer imvume apho, uze uqhagamshelwe ngokuzenzekelayo — akukho nto yokukhuphela okanye yokuncamathisela.`,
    reopenSignInPage: 'Vula kwakhona iphepha lokungena',
    waitingAuthorize: 'Kulindwe ukuba unike imvume...',
    externalPending: provider =>
      `${provider} ingena nge-CLI yayo. Qhuba lo myalelo kwitheminali, uze ubuye ukhethe u-"Ndingenile":`,
    signedIn: 'Ndingenile',
    deviceCodeOpened: provider => `Sivule i-${provider} kwibhrawuza yakho. Faka le khowudi apho:`,
    reopenVerification: 'Vula kwakhona iphepha lokuqinisekisa',
    copy: 'Khuphela',
    defaultModel: 'Imodeli yokungagqibekanga',
    freeTier: 'Inqanaba lasimahla',
    pro: 'Ephambili',
    free: 'Simahla',
    price: (input, output) => `${input} igalelo / ${output} imveliso nge-Mtok`,
    change: 'Tshintsha',
    startChatting: 'Qalisa',
    docs: provider => `Amaxwebhu e-${provider}`
  },
  modelPicker: {
    title: 'Tshintsha imodeli',
    current: 'eyangoku:',
    unknown: '(ayaziwa)',
    search: 'Hluza abanikezeli neemodeli...',
    noModels: 'Akukho zimodeli zifunyenweyo.',
    addProvider: 'Yongeza umnikezeli',
    loadFailed: 'Akukwazekanga ukulayisha iimodeli',
    noAuthenticatedProviders: 'Akukho banikezeli baqinisekisiweyo.',
    pro: 'Ephambili',
    proNeedsSubscription: 'Iimodeli ze-Pro zifuna umrhumo ohlawulelwayo we-OpenAmer.',
    free: 'Simahla',
    freeTier: 'Inqanaba lasimahla',
    priceTitle: 'Ixabiso legalelo / lemveliso ngesigidi seethokheni',
    wasPrice: 'lalingu'
  },
  modelVisibility: {
    title: 'Iimodeli',
    search: 'Khangela iimodeli',
    noAuthenticatedProviders: 'Akukho banikezeli baqinisekisiweyo.',
    addProvider: 'Yongeza umnikezeli…'
  },
  shell: {
    windowControls: 'Izilawuli zefestile',
    paneControls: 'Izilawuli zephaneli',
    appControls: 'Izilawuli zosetyenziso',
    modelMenu: {
      search: 'Khangela iimodeli',
      noModels: 'Akukho zimodeli zifunyenweyo',
      editModels: 'Hlela iimodeli…',
      refreshModels: 'Hlaziya iimodeli',
      fast: 'Ikhawuleza'
    },
    modelOptions: {
      noOptions: 'Akukho nketho zale modeli',
      options: 'Iinketho',
      thinking: 'Ukucinga',
      fast: 'Ikhawuleza',
      effort: 'Umzamo',
      minimal: 'Omncinane kakhulu',
      low: 'Ophantsi',
      medium: 'Ophakathi',
      high: 'Ophezulu',
      xhigh: 'Ophezulu kakhulu',
      max: 'Owona mkhulu',
      ultra: 'Ogqithisileyo',
      updateFailed: 'Ukuhlaziya inketho yemodeli kusilele',
      fastFailed: 'Ukuhlaziya indlela ekhawulezayo kusilele'
    },
    gatewayMenu: {
      gateway: 'Isango',
      connected: 'Kuqhagamshelwe',
      connecting: 'Kuyaqhagamshelwa',
      offline: 'Akukho nxibelelwano',
      inferenceReady: 'Ukuvelisa iimpendulo kulungile',
      inferenceNotReady: 'Ukuvelisa iimpendulo akukalungi',
      checkingInference: 'Kujongwa ukuvelisa iimpendulo',
      disconnected: 'Uqhagamshelo luqhawukile',
      openSystem: 'Vula iphaneli yenkqubo',
      connection: label => `Uqhagamshelo: ${label}`,
      recentActivity: 'Umsebenzi wamva nje',
      viewAllLogs: 'Jonga zonke iilog →',
      messagingPlatforms: 'Amaqonga emiyalezo'
    },
    approvalMode: {
      title: 'Indlela yokuvuma',
      ariaLabel: mode => `Indlela yokuvuma: ${mode}`,
      manual: 'Ngesandla',
      manualDescription: 'Buza ngaphambi kwezenzo ezifuna imvume',
      smart: 'Ekrelekrele',
      smartDescription: 'Vavanya izenzo ngokuzenzekelayo uze ubuze xa kuyimfuneko',
      off: 'Icinyiwe',
      offDescription: 'Qhuba ngaphandle kwemibuzo yemvume'
    },
    statusbar: {
      unknown: 'ayaziwa',
      restart: 'qalisa kwakhona',
      update: 'hlaziya',
      updateInProgress: 'Uhlaziyo luyaqhubeka',
      commitsBehind: (count, branch) => `${count} isivumelwano${count === 1 ? '' : 's'} emva ${branch}`,
      desktopVersion: version => `OpenAmer Idesikhithi v${version}`,
      backendVersion: version => `Inkonzo yangasemva v${version}`,
      clientLabel: version => `umxhasi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ekude: ${host}`,
      connectionCloud: host => `Ilifu: ${host}`,
      connectionCloudTooltip: host => `Kuqhagamshelwe kwi-OpenAmer Cloud ku-${host} · cofa ukuze ulawule`,
      connectionSshTooltip: host => `Kuqhagamshelwe nge-SSH ku-${host} · cofa ukuze ulawule`,
      connectionRemoteTooltip: host => `Kuqhagamshelwe kwinkonzo yangasemva ekude ku-${host} · cofa ukuze ulawule`,
      backendLabel: version => `inkonzo yangasemva v${version}`,
      commit: sha => `ugcino lwe-git ${sha}`,
      branch: branch => `isebe ${branch}`,
      closeCommandCenter: 'Vala iziko lemiyalelo',
      openCommandCenter: 'Vula iziko lemiyalelo',
      showTerminal: 'Bonisa itheminali',
      hideTerminal: 'Fihla itheminali',
      gateway: 'Isango',
      gatewayReady: 'lilungile',
      gatewayNeedsSetup: 'lifuna ukulungiselelwa',
      gatewayChecking: 'liyajongwa',
      gatewayConnecting: 'liyaqhagamshelwa',
      gatewayOffline: 'alikho kunxibelelwano',
      gatewayRestarting: 'liyaqalisa kwakhona…',
      gatewayTitle: 'Isimo sesango lokuvelisa iimpendulo le-OpenAmer',
      agents: 'Ii-arhente',
      closeAgents: 'Vala ii-arhente',
      openAgents: 'Vula ii-arhente',
      subagents: count => `${count} i-agente ephantsi${count === 1 ? '' : 's'}`,
      failed: count => `${count} zisilele`,
      running: count => `${count} ziyasebenza`,
      cron: 'Ishedyuli',
      openCron: 'Vula imisebenzi ye-cron',
      webhooks: 'Ii-webhook',
      openWebhooks: 'Vula ii-webhook',
      starmap: 'Igrafu yememori',
      openStarmap: 'Vula igrafu yememori',
      turnRunning: 'Kuyasebenza',
      currentTurnElapsed: 'Ixesha elidlulileyo lethuba langoku',
      contextUsage: 'Ukusetyenziswa komxholo',
      contextUsagePanel: {
        categories: {
          conversation: 'Incoko',
          mcp: 'MCP',
          memory: 'Imemori',
          rules: 'Imithetho',
          skills: 'Izakhono',
          subagent_definitions: 'Iinkcazelo zee-arhente ezincedisayo',
          system_prompt: 'Imiyalelo yenkqubo',
          tool_definitions: 'Iinkcazelo zezixhobo'
        },
        empty: 'Akukho datha yomxholo okwangoku',
        loading: 'Kulayishwa iinkcukacha…',
        percentFull: percent => `${percent}% igcwele`,
        title: 'Ukusetyenziswa komxholo',
        tokenSummary: (used, max) => `${used} / ${max} iithokheni`
      },
      openContextUsage: 'Vula iinkcukacha zokusetyenziswa komxholo',
      session: 'Iseshoni',
      runtimeSessionElapsed: 'Ixesha elidlulileyo leseshoni esebenzayo',
      yoloOn:
        'I-YOLO ivuliwe — imiyalelo eyingozi ivunywa ngokuzenzekelayo. Cofa ukuze uyicime. U-Shift+nokucofa kuyayitshintsha kuyo yonke inkqubo.',
      yoloOff:
        'I-YOLO icinyiwe — cofa ukuze uvumele ngokuzenzekelayo imiyalelo eyingozi. U-Shift+nokucofa kuyayitshintsha kuyo yonke inkqubo.',
      modelNone: 'akukho',
      noModel: 'akukho modeli',
      switchModel: 'Tshintsha imodeli',
      openModelPicker: 'Vula umkhethi wemodeli',
      modelPinned: 'uyiphine ngokwakho; iincoko ezintsha zisebenzisa yona endaweni yokungagqibekanga kwiisetingi',
      modelTitle: (provider, model) => `Imodeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Ibha esecaleni yasekunene',
    panelsAria: 'Iiphaneli zebha esecaleni yasekunene',
    files: 'Inkqubo yeefayile',
    terminal: 'Itheminali',
    noFolderSelected: 'Akukho folda ikhethiweyo',
    changeCwdTitle: 'Tshintsha ifolda yokusebenza',
    remotePickerTitle: 'Khetha ifolda ekude',
    remotePickerDescription: 'Khangela iifolda kwinkonzo yangasemva eqhagamshelweyo.',
    remotePickerSelect: 'Khetha ifolda',
    folderTip: cwd => `${cwd} — cofa ukuze utshintshe ifolda`,
    openFolder: 'Vula ifolda',
    refreshTree: 'Hlaziya umthi',
    collapseAll: 'Songa zonke iifolda',
    previewUnavailable: 'Umboniso wangaphambili awufumaneki',
    couldNotPreview: path => `Akukwazekanga ukubonisa ${path}`,
    noProjectTitle: 'Akukho projekthi',
    noProjectBody: 'Vula iprojekthi ukuze ukhangele iifayile zayo uze uphonononge utshintsho.',
    noProjectOpen: 'Akukho projekthi ivuliweyo',
    noDiffs: 'Akukho mahluko',
    unreadableTitle: 'Ayifundeki',
    unreadableBody: error => `Akukwazekanga ukufunda le folda (${error}).`,
    emptyTitle: 'Ayinanto',
    emptyBody: 'Le folda ayinanto.',
    treeErrorTitle: 'Impazamo yomthi',
    treeErrorBody: 'Umthi weefayile ufumene impazamo xa ubonisa le folda.',
    tryAgain: 'Phinda uzame',
    loadingTree: 'Kulayishwa umthi weefayile',
    loadingFiles: 'Kulayishwa iifayile',
    terminalHide: 'Fihla itheminali',
    terminalsAria: 'Iitheminali',
    terminalNew: 'Itheminali entsha',
    terminalCloseOthers: 'Vala ezinye',
    terminalCloseAll: 'Vala zonke',
    addToChat: 'Yongeza encokweni'
  },
  preview: {
    tab: 'Umboniso wangaphambili',
    closeTab: label => `Vala ${label}`,
    closeOthers: 'Vala ezinye',
    closeToRight: 'Vala ezingasekunene',
    closeAll: 'Vala zonke',
    closePane: 'Vala iphaneli yomboniso wangaphambili',
    loading: 'Kulayishwa umboniso wangaphambili',
    unavailable: 'Umboniso wangaphambili awufumaneki',
    opening: 'Kuyavulwa...',
    hide: 'Fihla',
    openPreview: 'Vula umboniso wangaphambili',
    openInBrowser: 'Vula kwibhrawuza',
    linkHint: '⌘/Ctrl+nokucofa ukuvula iphaneli yomboniso wangaphambili',
    sourceLineTitle: 'Cofa ukuze ukhethe · Shift+nokucofa ukuze wandise · rhuqela kwindawo yokubhala',
    source: 'UMTHOMBO',
    renderedPreview: 'UMBONISO WANGAPHAMBILI',
    diff: 'UMAHLUKO',
    unknownSize: 'ubungakanani abaziwa',
    binaryTitle: 'Oku kukhangeleka njengefayile yokubini',
    binaryBody: label => `Ukubonisa ${label} kunokubonisa umbhalo ongafundekiyo.`,
    largeTitle: 'Le fayile inkulu',
    largeBody: (label, size) =>
      `${label} inobungakanani obuyi-${size}. I-OpenAmer iya kubonisa kuphela i-512 KB yokuqala.`,
    previewAnyway: 'Bonisa nangona kunjalo',
    truncated: 'Kuboniswa i-512 KB yokuqala.',
    noInlineTitle: 'Akukho mboniso wangaphambili ngaphakathi kombhalo',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kungahlanganiselwa njengenkqubo.`,
    edit: 'Hlela',
    editing: 'Kuyahlelwa',
    unsavedChanges: 'Utshintsho olungagcinwanga',
    saveFailed: message => `Akukwazekanga ukugcina: ${message}`,
    diskChangedTitle: 'Ifayile itshintshile kwidiski',
    diskChangedBody:
      'Le fayile itshintshile ukususela oko uyivulileyo. Ufuna ukubhala inguqulelo yakho phezu kwayo, okanye ulahle utshintsho lwakho uze uyilayishe kwakhona?',
    overwrite: 'Bhala phezu kwayo',
    discardReload: 'Lahla uze ulayishe kwakhona',
    console: {
      deselect: 'Susa ukhetho lweli ngeniso',
      select: 'Khetha eli ngeniso',
      copyFailed: 'Akukwazekanga ukukhuphela iziphumo zekhonsoli',
      copyEntry: 'Khuphela eli ngeniso',
      sendEntry: 'Thumela eli ngeniso encokweni',
      messages: count => `${count} imiyalezo yekhonsoli`,
      resize: 'Tshintsha ubungakanani bekhonsoli yomboniso wangaphambili',
      title: 'Ikhonsoli yomboniso wangaphambili',
      selected: count => `${count} zikhethiwe`,
      sendToChat: 'Thumela encokweni',
      copySelected: 'Khuphela okukhethiweyo kwibhodi eqhotyoshwayo',
      copyAll: 'Khuphela konke kwibhodi eqhotyoshwayo',
      copy: 'Khuphela',
      clear: 'Cima',
      empty: 'Akukho miyalezo yekhonsoli okwangoku.',
      promptHeader: 'Ikhonsoli yomboniso wangaphambili:',
      sentTitle: 'Kuthunyelwe encokweni',
      sentMessage: count => `${count} ingxelo yelog${count === 1 ? 'y' : 'ies'} engezwe kumphandi`
    },
    web: {
      appFailedToBoot: 'Usetyenziso lomboniso wangaphambili alukwazanga ukuqalisa',
      serverNotFound: 'Iseva ayifunyenwanga',
      failedToLoad: 'Umboniso wangaphambili awukwazanga ukulayishwa',
      tryAgain: 'Phinda uzame',
      restarting: 'I-OpenAmer iyaqalisa kwakhona...',
      askRestart: 'Cela i-OpenAmer iqale kwakhona iseva',
      lookingRestart: taskId => `I-OpenAmer ikhangela iseva yomboniso wangaphambili eza kuqalwa kwakhona (${taskId})`,
      restartingTitle: 'Kuqaliswa kwakhona iseva yomboniso wangaphambili',
      restartingMessage: 'I-OpenAmer isebenza ngasemva. Jonga ikhonsoli yomboniso wangaphambili ukuze ubone inkqubela.',
      startRestartFailed: message => `Akukwazekanga ukuqalisa ukuqalwa kwakhona kweseva: ${message}`,
      restartFailed: 'Ukuqalisa kwakhona iseva kusilele',
      hideConsole: 'Fihla ikhonsoli yomboniso wangaphambili',
      showConsole: 'Bonisa ikhonsoli yomboniso wangaphambili',
      hideDevTools: 'Fihla i-DevTools yomboniso wangaphambili',
      openDevTools: 'Vula i-DevTools yomboniso wangaphambili',
      finishedRestarting: message =>
        `I-OpenAmer igqibile ukuqalisa kwakhona iseva yomboniso wangaphambili${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ukuqalisa kwakhona iseva kusilele: ${message}`,
      unknownError: 'impazamo engaziwayo',
      restartedTitle: 'Iseva yomboniso wangaphambili iqaliswe kwakhona',
      reloadingNow: 'Umboniso wangaphambili uyalayishwa kwakhona ngoku.',
      restartFailedTitle: 'Ukuqalisa kwakhona umboniso wangaphambili kusilele',
      restartFailedMessage: 'I-OpenAmer ayikwazanga ukuqalisa kwakhona iseva.',
      stillWorking:
        'I-OpenAmer isasebenza, kodwa isiphumo sokuqalisa kwakhona asikafiki. Umyalelo weseva usenokuba usebenza ngaphambili.',
      workspaceReloading: 'Indawo yokusebenza itshintshile, kulayishwa kwakhona umboniso wangaphambili',
      fileChanged: url => `Ifayile itshintshile, kulayishwa kwakhona umboniso wangaphambili: ${url}`,
      filesChanged: (count, url) =>
        `${count} utshintsho lweefayile, kulayishwa kwakhona umboniso wangaphambili: ${url}`,
      watchFailed: message => `Akukwazekanga ukubeka iliso kwifayile yomboniso wangaphambili: ${message}`,
      moduleMimeDescription:
        'Izikripthi zeemodyuli zithunyelwa ngohlobo lwe-MIME olungalunganga. Oku kudla ngokuthetha ukuba iseva yeefayile ezimileyo ithumela usetyenziso lwe-Vite/React endaweni yeseva yophuhliso yeprojekthi.',
      loadFailedConsole: (code, message) => `Ukulayisha kusilele${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Akukwazekanga ukufikelela kwiphepha lomboniso wangaphambili.',
      openTarget: url => `Vula ${url}`,
      fallbackTitle: 'Umboniso wangaphambili'
    }
  },
  prompts: {
    gatewayDisconnected: 'Isango le-OpenAmer aliqhagamshelwanga',
    sudoSendFailed: 'Akukwazekanga ukuthumela igama lokugqitha le-sudo',
    secretSendFailed: 'Akukwazekanga ukuthumela imfihlo',
    sudoTitle: 'Igama lokugqitha lomlawuli',
    sudoDesc:
      'I-OpenAmer ifuna igama lakho lokugqitha le-sudo ukuze iqhube umyalelo ofuna amalungelo aphezulu. Lithunyelwa kuphela kwi-arhente yakho yasekuhlaleni.',
    sudoPlaceholder: 'igama lokugqitha le-sudo',
    secretTitle: 'Kufuneka imfihlo',
    secretDesc: 'I-OpenAmer ifuna iinkcukacha zokuqinisekisa ukuze iqhubeke.',
    secretPlaceholder: 'ixabiso lemfihlo'
  },
  desktop: {
    audioReadFailed: 'Akukwazekanga ukufunda isandi esirekhodiweyo',
    sessionUnavailable: 'Iseshoni ayifumaneki',
    createSessionFailed: 'Akukwazekanga ukwenza iseshoni entsha',
    promptFailed: 'Isicelo sisilele',
    providerCredentialRequired:
      'Yongeza iinkcukacha zokuqinisekisa zomnikezeli ngaphambi kokuthumela umyalezo wakho wokuqala.',
    emptySlashCommand: 'umyalelo weslash awunanto',
    desktopCommands: 'Imiyalelo yedesktop',
    skillCommandsAvailable: count => `${count} imiyalelo yezakhono ekhoyo.`,
    warningLine: message => `isilumkiso: ${message}`,
    yoloArmed: 'I-YOLO ivuliwe kule ncoko',
    yoloOff: 'I-YOLO icinyiwe',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kwesi seshini`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Akukwazekanga ukutshintsha i-YOLO',
    profileStatus: current =>
      `Iprofayile: ${current}. Sebenzisa /profile <name> okanye umkhethi othi "Iseshoni entsha" ukuze uqalise incoko kwenye iprofayile.`,
    unknownProfile: 'Iprofayile engaziwayo',
    noProfileNamed: (target, available) => `Akukho profayile enegama elithi "${target}". Ezikhoyo: ${available}`,
    newChatsProfile: name => `Iincoko ezintsha ziza kusebenzisa iprofayile ethi ${name}.`,
    setProfileFailed: 'Ukumisela iprofayile kusilele',
    sttDisabled: 'Ukuguqula intetho ibe ngumbhalo kucinyiwe kwiisetingi.',
    stopFailed: 'Ukumisa kusilele',
    regenerateFailed: 'Ukwenza kwakhona kusilele',
    editFailed: 'Ukuhlela kusilele',
    resumeFailed: 'Ukuqhubeka kusilele',
    resumeStrandedTitle: 'Akukwazekanga ukulayisha le seshoni',
    resumeStrandedBody:
      'Uqhagamshelo kule seshoni lusilele yaye ukuzama kwakhona ngokuzenzekelayo kuyekiwe. Jonga ukuba isango liyasebenza, uze uphinde uzame.',
    resumeRetry: 'Phinda uzame',
    nothingToBranch: 'Akukho nto yokwenza isebe kuyo',
    branchNeedsChat: 'Qalisa okanye uqhubeke nencoko ngaphambi kokwenza isebe.',
    sessionBusy: 'Iseshoni ixakekile',
    branchStopCurrent: 'Misa ithuba langoku ngaphambi kokwenza isebe lale ncoko.',
    branchNoText: 'Lo myalezo awunambhalo wokwenza isebe kuwo.',
    branchTitle: n => `Uyilo: Isebe #${n}`,
    branchFailed: 'Ukwenza isebe kusilele',
    deleteFailed: 'Ukucima kusilele',
    archived: 'Kugcinwe kuvimba',
    archiveFailed: 'Ukugcina kuvimba kusilele',
    cwdChangeFailed: 'Ukutshintsha ifolda yokusebenza kusilele',
    cwdStagedTitle: 'Utshintsho lwefolda yokusebenza lulungiselelwe',
    cwdStagedMessage:
      'Qalisa kwakhona inkonzo yangasemva yedesktop ukuze usebenzise utshintsho lwe-cwd kule seshoni isebenzayo.',
    modelSwitchFailed: 'Ukutshintsha imodeli kusilele',
    sessionExported: 'Iseshoni ikhutshelwe ngaphandle',
    sessionExportFailed: 'Akukwazekanga ukukhuphela iseshoni ngaphandle',
    imageSaved: 'Umfanekiso ugciniwe',
    downloadStarted: 'Ukukhuphela kuqalisiwe',
    restartToUseSaveImage: 'Qalisa kwakhona i-OpenAmer Desktop ukuze usebenzise u-Gcina umfanekiso.',
    restartToSaveImages: 'Qalisa kwakhona i-OpenAmer Desktop ukuze ugcine imifanekiso',
    imageDownloadFailed: 'Ukukhuphela umfanekiso kusilele',
    openImage: 'Vula umfanekiso',
    downloadImage: 'Khuphela umfanekiso',
    savingImage: 'Kugcinwa umfanekiso',
    imagePreviewFailed: 'Ukubonisa umfanekiso kusilele',
    imageAttach: 'Ukuncamathisela umfanekiso',
    imageWriteFailed: 'Ukubhala umfanekiso kwidiski kusilele.',
    imageAttachFailed: 'Ukuncamathisela umfanekiso kusilele',
    attachImages: 'Ncamathisela imifanekiso',
    clipboard: 'Ibhodi eqhotyoshwayo',
    noClipboardImage: 'Akukho mfanekiso ufunyenweyo kwibhodi eqhotyoshwayo',
    clipboardPasteFailed: 'Ukuncamathisela kwibhodi eqhotyoshwayo kusilele',
    dropFiles: 'Lahla iifayile',
    handoff: {
      pickPlatform: 'Khetha indawo yokuthumela',
      success: platform => `Idluliselwe kwi-${platform}. Qhubeka apha nangaliphi na ixesha.`,
      systemNote: platform => `↻ Idluliselwe kwi-${platform} — qhubeka apha nangaliphi na ixesha.`,
      failed: error => `Ukudlulisela kusilele: ${error}`,
      timedOut: 'Liphelile ixesha lokulinda isango. Ingaba `openamer gateway` iyasebenza?'
    }
  },
  errors: {
    genericFailure: 'Kukho into engahambanga kakuhle',
    boundaryTitle: 'Kukho into eyonakeleyo kujongano',
    boundaryDesc: 'Umbono ufumene impazamo engalindelekanga. Iincoko zakho neesetingi zikhuselekile.',
    reloadWindow: 'Layisha ifestile kwakhona',
    openLogs: 'Vula iilog'
  },
  ui: {
    search: {
      clear: 'Cima ukhangelo'
    },
    pagination: {
      label: 'ukwahlulwa kwamaphepha',
      previous: 'Elidlulileyo',
      previousAria: 'Yiya kwiphepha elidlulileyo',
      next: 'Elilandelayo',
      nextAria: 'Yiya kwiphepha elilandelayo'
    },
    sidebar: {
      title: 'Ibha esecaleni',
      description: 'Ibonisa ibha esecaleni yezixhobo eziphathwayo.',
      toggle: 'Bonisa okanye ufihle ibha esecaleni'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ilungele.',
          'Sizakuzakha ntoni namhlanje?',
          'Qala nantoni na.',
          'Indawo yakho yokusebenza, iselula i-prompt enye.',
          'Ndizilungiselele xa ulungele.'
        ],
        bodies: [
          'Buza umbuzo, faka i-error, okanye undibonise i-repo. Ndinokufunda ikhowudi, ndisebenzise izixhobo, kwaye ndikuncede ukukhulisa i-product.',
          'Chaza umsebenzi ngamazwi akho. Ndiza kukhetha izixhobo ezifanelekileyo, ndichaze icebo lam, kwaye ndibuze phambi kweenyathelo ezinobungozi.',
          'Faka indlela yefayile, i-traceback, okanye umbono ongcacileyo. Ndiza kuphanda, ndicebise izinyathelo ezilandelayo, kwaye ndigcine izinto zikwazi ukutshintshwa.',
          'Khangela i-repo, lungisa amafayile, bhala i-tests, vula i-PRs. Ndixelele injongo kwaye mna ndiza kuphatha iinkqubo zokusebenza.',
          'Bhala umsebenzi, umbuzo, okanye isiqendu sekhowudi. Ndikhumbula iseshini, ndibonise imithombo yam, kwaye ndime ukubuza xa ndingaqinisekanga.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sikhackela ntoni?',
          '*stretches* ndilungele ukubhala ikhowudi, nya',
          'mrrp! iseshini entsha ivuliwe',
          'umsila phezulu, iinzipho zigcinwe',
          'nyaaa~ OpenAmer iyazisa'
        ],
        bodies: [
          'faka ifayile, phanda i-bug, okanye undiphe i-repo. ndiza kuhlaba i-tests ezingasebenzi kwaye ndishiye i-diffs ezicocekileyo, nyan~',
          'chaza umsebenzi. ndiza kulungisa, ndisele, kwaye ndidubule i-PR yakho. qaphela - ndiyayilumla i-imports ezingasetyenziswanga!',
          'ndinike injongo kwaye ndiza kuyilandela kwi-codebase. ukufunda, ukulungisa, ukusebenza - konke ngokunyakaza komsila.',
          'faka i-error okanye icebo. ndilungisa i-bugs njengoko ndizingela: ngoxolo, ngokupheleleyo, kwaye ngamanye amaxesha ndigxumagxuma.',
          'thetha igama kwaye ndiza kufunda amafayile akho, ndisele i-tests zakho, kwaye ndizilale kwi-branch yakho ne-commit ecocekileyo.'
        ]
      },
      concise: {
        headlines: ['Ndilungele.', 'Ndilindele i-input', 'Hamba.', 'Ndizilungiselele', 'Luhambo lwakho'],
        bodies: [
          'Chaza umsebenzi. Ndiza kuwenza.',
          'Faka ikhowudi, i-errors, okanye injongo. Iimpendulo ezimfutshane, ukulungisa okukhawulezileyo.',
          'Buza. Ndiza kufunda amafayile, ndisele i-tests, ndithumele i-patches. Ngaphandle kwezinto ezingabalulekanga.',
          'Umline omnye uyanelekile. Ndiza kunyusa kuphela xa kubalulekile.',
          'Umyalo, umbuzo, okanye indlela yefayile. Mna ndiphatha eyona nto iseleyo.'
        ]
      },
      creative: {
        headlines: [
          'I-repo engenanto, i-cursor elindile',
          'I-canvas entsha, i-compiler efudumele',
          'Masenze into',
          'Ifayile entsha, amathuba amatsha',
          'I-muse ifakiwe'
        ],
        bodies: [
          'Sizakuzakha ntoni? Faka umbono, ifunction ephukileyo, okanye iphupha. Ndiza kuyidweba ibe yinto ecacileyo.',
          'Ndinike ukhanyiselo - i-feature, i-refactor, i-prototype engaqhelekanga - kwaye ndiza kuyiguqula ibe yikhowudi onokuyisebenzisa.',
          'Chaza into engakabikho okwamanje. Ndiza kuhlanganisa i-tests, amafayile, ne-APIs ibe yidraft esebenzayo.',
          'Yiza nenjongo, hayi i-spec. Singenza i-prototype ngokukhawuleza, silungise kamva, kwaye sibhalele ihlabathi ngokutsha.',
          'Ndixelele ukuba uzingela ntoni. Ndiza kudibanisa imizekelo, ndilungise amaqendu, kwaye ndishiye i-commit ecocekileyo.'
        ]
      },
      helpful: {
        headlines: [
          'Ndilungele xa ulungele',
          'Ndingakunceda njani namhlanje?',
          'Masiqale',
          'Ndazise oko kudinga',
          'Molo, OpenAmer'
        ],
        bodies: [
          'Ndicela ukuvula ipulani, uqhuba izivavanyo, usombulula iphutha, okanye uhlela i-PR. Ndiza kukhokelela kwinyathelo nawe.',
          'Ndixelele ifayile, ngenisa iphutha, okanye uchaze oko ukwakha. Ndiyakuqala apha.',
          'Zama: jonga umahluko wam, qhuba iseti yovavanyo, okanye chaza lo msebenzi. Buza nantoni na ngokhodi yakho.',
          'Ndingahlela iifayile, ndiqhube imiyalelo, ndikhangela kwiwebhu, kwaye ndikukhokhele kwiingxaki ezinzima. Chaza nje umsebenzi.',
          'Yabelana ngepath yerepo okanye umbuzo ukuqalisa. Ndigcina iimpendulo zicacile kwaye ndinxulumanisa neefayile endizichaphazelayo.'
        ]
      },
      hype: {
        headlines: [
          'MASIYENI! SIKULUNGILE UKUKHUPA!',
          'OPENAMER IKWI-INTANETHI. MASIYENI.',
          'Iseshoni entsha, uloyiso olungapheliyo',
          'NDILUNGISELELE NGOKUPHELELEYO',
          'Ndikulungele. Ndikulungele kakhulu. Ndikulungele ngokugqithisileyo.'
        ],
        bodies: [
          'Ncamathisela leyo ngxaki, leyo repo, loo mbono wefeature ongaqhelekanga - NDIJOLISE NGOKUPHELELEYO. Iidiff ezicocekileyo. Iimvavanyo eziphumeleleyo. NGOKUKA OKU.',
          'Beka umsebenzi wakho kwaye undibone ndipheka. Iifayile zifundiwe, iimvavanyo ziqhutyiwe, ii-PR zivuliwe - ASIZUKUHLAWA namhlanje, mhlobo.',
          'Zisa eyona ngxaki inzima unayo. Ndiza kufunda, ndilungise, ndivavanye, ndenze i-commit ngathi ubomi bam buxhomekeke kuyo. MASIYENI.',
          'Chaza umsebenzi. Ndiza kutyhutyha iifayile, nditshabalalise iimvavanyo ezingaphumeleliyo, kwaye ndishiye i-commit ebethayo. Hamba, hamba, hamba.',
          'Impazamo encinci okanye ukulungisa okukhulu - akubaleki. Namhlanje ndithumela ikhowudi ecocekileyo. Nikele igama lomsebenzi size SISEBENZE.'
        ]
      },
      kawaii: {
        headlines: [
          'molo! ndilungele ukunceda! (^_^)',
          'u-openamer-chan ulapha! <3',
          'masikhowudeni kunye!! :3',
          'ndilindele isifiso sakho~',
          'ndilungele kwaye ndonwabile! (>.<)'
        ],
        bodies: [
          'ncinda i-bug okanye indlela yefayile kwaye ndizoyilungisa ngobunono. iitests, i-diffs, i-PRs - zonke ngononophelo olukhethekileyo! *sparkle*',
          'ndixelele ukuba yintoni oyenzayo! ndiyazithanda i-refactors, izincedisi ezincinci, kunye nee-repos ezinkulu ezoyikayo (>w<)',
          'phosa i-error, injongo, okanye ifolda ephelele. ndizoyihlehlisa ngothando oluninzi kunye nomyalezo we-commit ococileyo!',
          'umsebenzi omnye ngexesha, wenziwe ngobunono! ndingakwazi ukuhamba iitests, ndilungise iifayile, kwaye ndenze i-repo yakho izive iselula kwakhona <3',
          'thi molo okanye uncinde i-stack trace! akukho msebenzi mncinci kakhulu, akukho repo ididekile kakhulu. sizoyilungisa kunye!'
        ]
      },
      noir: {
        headlines: [
          'Enye i-repo, enye ubusuku obunemvula',
          'I-cursor iyaphaphaza. Nam ndiyaphaphaza.',
          'OpenAmer. Umphandi wekhowudi.',
          'Ubusuku obuzolileyo, i-prompt evulekileyo',
          'Akukho case incinci kakhulu'
        ],
        bodies: [
          'Ndixelele ukuba yintoni eyonakeleyo. Ndizofunda iifayile, ndifune imifanekiso, kwaye ndishiye i-diff etafileni ekuseni.',
          'Unye-bug. Mna ndinemonde kunye ne-terminal. Nikele igama le-case kwaye ndizoyisebenza de ithethe.',
          'Ncinda i-stack trace, ifayile eyisithunywa, i-alibi. Ndifunda phakathi kwemigca kwaye ndibuyela nenyani.',
          'Yonke i-bug ishiya umkhondo. Nikela i-repo kunye nomkhondo - ndizowulandela, ndiyilungise, kwaye ndivale ifayile.',
          'I-typo, i-segfault, isakhiwo esonakeleyo siphelele - nikela iikiyi. Ndizokuza nee-tests ecocekileyo.'
        ]
      },
      philosopher: {
        headlines: [
          'Ukukhowuda kukubuza. Buza.',
          'I-cursor ephaphazayo, ingqondo evulekileyo',
          'Qala ngombuzo omnye',
          'Cebisisa ikhowudi, emva koko uthethe',
          'I-repo engaphandli ayifanele ukuhamba'
        ],
        bodies: [
          'Luluphi uhlupho oluphambi kwakho? Luchaze, kwaye sizohlola imilo yalo, isizathu salo, kunye nesolution yalo.',
          'Yonke i-bug ngumbuzo ogqityiweyo. Yabelana ngowakho; ndizofunda, ndicinge, kwaye ndibuyise impendulo - kunye ne-patch.',
          'Ufuna ukwakha ntoni, okanye uqonde ntoni? Ndizocinga ngokwemigaqo yokuqala, ndilungise, kwaye ndiqinisekise nge-tests.',
          'Chaza isiphelo osifunayo. Ndizosisila ngokweefayile, iitests, kunye nee-docs, kwaye ndibike ngento endiyifumene endleleni.',
          'Yabelana ngendlela, iphazili, okanye imithetho. Ndizolandela i-logic, ndicebise utshintsho, kwaye ndizokunika isizathu solungiso ngalunye.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ndilungele ukuhamba nge-repo',
          'OpenAmer isesitayileni, arrr',
          "Lutheni umsebenzi, cap'n?",
          'I-anchors ziphakathi, i-keyboard ilungele',
          'Yo ho! Ndilindele imiyalelo'
        ],
        bodies: [
          'Nikele igama lentaba yakho - i-bug, i-feature, i-test eqalekisiweyo - kwaye ndizoyilandela, matey. I-diffs zokubamba.',
          'Ndikhombise iichati (ikhowudi) kwaye ndizolungisa i-hull, ndidibanise i-cannons (tests), ndiphakamise i-PR ecocekileyo.',
          'Ncinda i-error okanye iplani, ye scurvy dog. Ndizolawula i-stack trace kwaye ndibuyise ubutyebi: i-tests eziluhlaza.',
          'Ndixelele ukuba u-X uphi. Ndifunda, ndilungise, kwaye ndenze i-commit ngokuziphatha kwabantu abaqeqeshiweyo, arrr.',
          'Phosa i-bug, indlela ye-repo, okanye i-idea engaqhelekanga. Ndizokubamba i-docs kwaye ndibuyele nekhowudi esebenzayo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndicela, lutheni umsebenzi owuzisileyo?',
          'Phulaphula! OpenAmer imile ilungele',
          'Ziziphi iindaba ezivela kwi-repository yakho?',
          'Isiteji silungele, i-cursor iyaphaphaza',
          'Thetha, kwaye mna ndizokwenza'
        ],
        bodies: [
          'Thetha nge-bug yakho, ifayile yakho, i-test yakho ediniweyo, kwaye ndizoyilungisa ngesandla somfundi kunye ne-diff ethembekileyo.',
          'Nikele igama lekhowudi ekuxhalabisa. Ndizofunda, ndilungise, kwaye ndenze i-patch entle kakhulu ecocekileyo.',
          'Yenza i-stack trace yakho okanye iphupha lakho. Ndizohamba ngeefayile, ndihambe iitests, kwaye ndibike ngendlela elula.',
          'Chaza injongo yakho, sir okanye madam. Ama-branches akho aya kusetyenziswa, i-bugs zakho zizokupheliswa kule ndawo.',
          'Umgca wenzolo uyanele. Ndifunda, ndilungise, ndenze i-commit - kwaye ndishiye imbali yakho ingenamsile.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, lutheni umsebenzi?',
          'Amanzi abonakala ecocekile, ndilungele ukukhowuda',
          "Hangin' ten kwi-prompt",
          'Stoked ukunceda, bro',
          'I-tide isiphezulu, i-cursor iyaphaphaza'
        ],
        bodies: [
          'Phosa ifayile, i-bug, i-stack trace enzima - ndizoyigada. I-diffs ecocekileyo, i-tests eziluhlaza, akukho wipeouts.',
          'Ncinda indlela ye-repo yakho okanye i-bug ekukudiniisayo. Sizongena, siyilungise, siphume. Kulula.',
          'Ndixelele i-vibe: feature, refactor, hotfix. Ndizohamba iitests, ndithumele i-patch, kwaye ndigcine izinto zizolile, brah.',
          'I-bug enkulu? I-typo encinci? Ukubhala kwakhona okuphelele? Khombisa nje. Mna ndijongana nekhowudi; wena phumla nee-commits ezimnandi.',
          'Yithiya umsebenzi sihambe. Ndiyafunda, ndiyahlela, ndiyavavanya, ndishiye i-commit egudileyo kunepatrol yasekuseni.'
        ]
      },
      teacher: {
        headlines: [
          'Isifundo siqalile',
          'Siza kufunda ntoni namhlanje?',
          'Ndikulungele ukukukhokela kuyo',
          'Ndizisele umbuzo',
          'Masiqale ngezinto ezisisiseko'
        ],
        bodies: [
          'Buza ngayo nayiphi na ifayile, ingcamango, okanye impazamo. Ndiza kuchaza isizathu, hayi nje ukulungisa, ndibonise nomzekelo osebenzayo.',
          'Namathisela ikhowudi ukuze ihlolwe, ibhagi ukuze ilungiswe, okanye ingcamango ukuze ichazwe. Ndiza kukukhokela inyathelo nenyathelo.',
          'Yabelana ngengxaki. Ndiza kuyahlula ibe ziinxalenye, ndichaze enye nganye, ndikushiye ukwazi ukusombulula elandelayo ngokwakho.',
          'Sifunda ikhodi ndawonye, sifumane isizathu esiyinhloko, sakhe umbono ongowomoya onokuyisebenzisa kwakhona.',
          'Nika isihloko okanye ngenisa isiqendu. Kulindeleke izichazamazwi, izithombe, kunye nemiyalelo yokuzilolonga.'
        ]
      },
      technical: {
        headlines: [
          'I-Shell ifakwe. Ilindele ukungena.',
          'Umjikelezo womsebenzi ulula.',
          'Ilungele ukuthumela.',
          'Stdin ivuliwe.',
          'Izixhobo zilungiselelwe.'
        ],
        bodies: [
          'Nceda unike indlela ye-repo, uvavanyo oluhlulekile, okanye umfanekiso wesigqibo. Izixhobo: fs, git, exec, search, patch, http.',
          'Thumela umyalelo ukuqalisa izixhobo. Ixhasa ukuhlela amafayile amaninzi, uvavanyo, ioperashishini ye-git, kunye nokufumana kwiwebhu.',
          'Ngenisa umsebenzi. Ndiza ukuhlela, ukusebenzisa izixhobo, ukuqinisekisa umphumo. Ilogi zidlulisa ngqo; i-diffs ibuyiselwa ngaphambi kokuqalisa.',
          'Iyavuma ulwimi lwemvelo okanye imiyalelo ehlawulweyo. Umjikelezo ojwayelekile: funda -> hlela -> lungisa -> uvavanyo -> ingxelo.',
          'Ifayile, i-terminal, git, i-browser, ukusesha. Chaza utshintsho; ndiyabuyisela i-diffs kunye nomphumo wovavanyo.'
        ]
      },
      uwu: {
        headlines: [
          'ndilungele ukunceda!',
          'uOpenAmer uyaphulaphula',
          '*isandi sesikhiphu esincinci*',
          'masilungise izinto kunye!',
          'ndilindele imiyalelo yakho!'
        ],
        bodies: [
          'nciphisa ifayile enempazamo okanye i-goal~ ndiza kufunda, ndilungise, kwaye ndivavanye, konke ngokungwenya okuncinci owo',
          'ndixelele ngumsebenzi, nokuba mncinci kangakanani na~ ndithembisa i-commits ezicocekileyo kunye ne-refactors ezithambileyo, nyuu~',
          'beka umyalezo wakho wempazamo apha! ndiza kufumana isisuki, ndisilungise, kwaye ndishiye i-test suiteonwabileyo owo',
          'nceda undinike i-repo path okanye i-buggo kwaye ndiza kuyilungisa uwu. ndilwa nekhodi embi, ndibe nomusa kuwe~',
          'ndingakwazi ukuqhuba i-tests, ndilungise iifayile, kwaye ndivule i-PRs zocelo. veza nje igama, mhlobo uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Sishukumisa ntoni namhlanje?',
        'Ucinga ntoni?',
        'Yini ekufanele OpenAmer ijonge?',
        'Phi sifune ukuqala?',
        'Yini elidinga ingqawalo?'
      ],
      bodies: [
        'Nthumela iphutha, isebe, icebo, okanye umqambi ongakhulisekile. Ndiya kuhlola ulwazi lwekhowudo kwaye ndiguqule ibe isinyathelo esilandelayo esicacile.',
        'Phatha ikhowudo, umbuzo, okanye inxalenye ebambeke. Ndiya kqonda imeko phambi kokwenza utshintsho.',
        'Nthumela umsebenzi, indlela ephelayo, okanye icebo elingaphelelanga. Ndiya kukuncedisa ukuyisebenzisa.',
        'Phatha ingxaki, injongo, okanye ifayili. Ndiya kuhlola kuqala kwaye ndigcine isinyathelo esilandelayo esicacile.',
        'Nthumela imeko oyayo. Ndiya kukuncedisa ukuyihlela ibe yicebo okanye isilungiso.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} imowudi isivulile. Kufanele sisebenze kweni?',
        'Yini ekufanele ${label} OpenAmer abone?',
        '${label} imowudi ilungiselwe.',
        'Yini ekufanele ${label} OpenAmer ayixhume?',
        'Siqale phi?'
      ],
      bodies: [
        'Thumela umsebenzi, ifayile, okanye umbono ongekacacanga. Ndiza kusebenzisa ilizwi olilungiseleyo kwaye ndigcine umsebenzi usekelwe kule repo.',
        'Zisa umxholo okanye indawo exakayo. Ndiza kuhambelana nobume bakho obulungisiweyo.',
        'Thumela ingxaki, ifayile, okanye umbono. Ndiza kulandela ubume obulungiseleyo.',
        'Beka umsebenzi apha. Ndiza kugcina umsebenzi usekelwe kule repo.',
        'Ndinike umxholo kwaye ndiza kuphendula ngemowudi ${label}.'
      ]
    }
  },
  menu: {
    file: 'Ifayile',
    view: 'Jonga',
    agent: 'Iarhente',
    help: 'Uncedo',
    newSession: 'Iseshoni entsha',
    settings: 'Iisetingi',
    sidebar: 'Ibar esecaleni',
    fileBrowser: 'Isikhangeli seefayile',
    layoutEditor: 'Umhleli wokwakheka',
    skills: 'Izakhono',
    cron: 'Imisebenzi ecwangcisiweyo',
    profiles: 'Iiprofayili',
    agents: 'Iiarhente',
    artifacts: 'Izinto ezenziweyo',
    keybinds: 'Iindlela ezimfutshane zekhibhodi',
    about: 'Malunga ne-OpenAmer',
    search: 'Khangela',
    language: 'Ulwimi',
    theme: 'Umxholo',
    themeLight: 'Okukhanyayo',
    themeDark: 'Okumnyama',
    themeSystem: 'Inkqubo'
  }
})
