import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// so — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const so = defineLocale({
  settings: {
    plugins: {
      empty: 'Plugins deegaan-socod ah wali ma aysan ku rakibin.',
      kinds: {
        bundled: 'la qaybiyey',
        disk: 'disk ahaan',
        runtime: 'wakhtiga'
      },
      title: 'Farsamooyinka Desktop',
      blurb:
        'Farsamooyinka UI ee lagu shubay app-kan — la xidho laabta dhismaha, ama la tuuro folder-ka desktop-plugins (oo ay ku jiraan kuwa OpenAmer qoray). Markaad joojiso, farsamadu waxay si toos ah u soo baxdaa, waana ku sii socotaa dib u boodhitaanka.',
      openFolder: 'Fur farsamooyinka',
      rescan: 'Eeg mar kale',
      reveal: 'Muuj faylka maamulka',
      enable: 'U ogolow',
      disable: 'Jooji',
      failed: 'Guuldarro',
      count: n => `${n} la rakibay`,
      manage: 'Maamul pluginnada agentka'
    },
    notifications: {
      title: 'Ogeysiis',
      intro:
        "Ogeysiisyada asaasiga ah ee deegaanka, kala go'a in-app toasts. Kuwani waa kuwa qalabka gaarka ah — mid kastaa wuxuu haystaa isbeddelo kii.",
      enableAll: 'Rori ogeysiis',
      enableAllDesc: 'Badbaadiye. Jooji tan si aad uga xayuusato ogeysiis kasta ee hoose.',
      focusedHint: 'Ogeysiisaha dhammaystirka waxay u dhacaan oo kaliya marka OpenAmer background ah tahay.',
      kinds: {
        approval: {
          label: 'Waa la raadinayaa oggolaansho',
          description: 'Amar waa sugaya inaad oggolaato ama diidato.'
        },
        input: {
          label: 'Waa la baahan yahay gelin',
          description: "OpenAmer wuxuu weydiiyay su'aal ama wuxuu u baahan yahay erejjaan ama sir."
        },
        turnDone: {
          label: 'Jawaabta diyaar',
          description: 'Wakhtigii dhamaaday marka OpenAmer background ahaa.'
        },
        turnError: {
          label: 'Turn-ku wuu khaladay.',
          description: 'Wakhtigii wuu ku dhamaaday qalad.'
        },
        backgroundDone: {
          label: 'Hawlgalka background-ku wuu dhammaystay.',
          description: 'Amar badhtarka background ah wuxuu dhammaystay.'
        },
        credits: {
          label: 'Ogeysiisaha deymaha',
          description: 'Gelitaanka deymaha waa joojiyey ama la soo celiyey.'
        }
      },
      test: 'Dir ogeysiis tijaabiye',
      testTitle: 'OpenAmer',
      testBody: 'Ogeysiisyadu waa shaqaynaysaa.',
      testSent:
        'Test waa diray. Haddii wax uusan soo muuqin, hubi permissions-ka ogeysiiska ee OS-ka iyo Focus/Do Not Disturb.',
      testUnsupported: 'Nidaamkani ma taageero ogeysiisaha asaasiga ah.',
      completionSoundTitle: 'Codka Dhammaystirka',
      completionSoundDesc: 'Wuxuu ciyaaraa marka turn-ka agent dhammaystirto. Dooro preset iyo preview halkan.',
      completionSoundPreview: 'Tixgeli'
    },
    sections: {
      model: 'Nooc',
      chat: 'Isgaashi',
      appearance: 'Muuqaal',
      workspace: 'Deegaan',
      safety: 'Badbaado',
      memory: 'Xusuus & Macnaha',
      voice: 'Cod',
      advanced: 'Horumar Dheeri ah'
    },
    searchPlaceholder: {
      about: 'Ku Saabsan OpenAmer Desktop',
      config: 'Raadi isbeddelo...',
      gateway: 'Xiriirka Gateway...',
      keys: 'API furaal raadso...',
      mcp: 'MCP servers raadso...',
      sessions: 'Session-ka la kaydiyay raadso...'
    },
    appearance: {
      pet: {
        intro:
          'Qaado mascot animated ah oo uu daba tago app-ka oo uu falceliyaa waxa OpenAmer qabanaya — is socdo marka tools-ku shaqeeyaan, is farxad geliyo marka guul dhacdo, is dembaabay marka khalad dhacdo.',
        restartHint:
          'Pets waxay u baahan yihiin dib u bilaab cusub — app-ka running-ka wuxuu bilaabmay ka hor intaas feature-kan la addeyn. Joog oo fur OpenAmer, markaas ka noqo halkan.',
        on: 'Wax qab',
        off: 'Wax aan qab',
        scaleTitle: 'Cabbir',
        scaleDesc: 'Cabbir mascot-ka oo daba tagaya. Waxay ku dhawaaqtaa meel kasta si dhakhso ah.',
        roamTitle: 'Socod',
        roamDesc: 'U ogolow pet-ka inuu u socdo daaqadda keligii marka uu nastay.',
        chooseTitle: 'Dooro pet',
        chooseDesc: 'Doonid wuxuu ku rakibayaa (haddii loo baahdo) wuxuuna ka dhigayaa mid firfircoon.',
        searchPlaceholder: 'Raadi pets…',
        unreachable: 'Ma awoodin inaan gaadho petdex gallery. Hubi xiriirkaaga oo fur boggan.',
        installedTag: 'La rakibay',
        generatedTag: 'La sameeyay',
        deleteBody: 'Kani wuxuu si joogto ah u tuuraa pet-ka — lama soo celin karo.',
        deleteConfirm: 'Tuur',
        renameTitle: 'Magaca cusub',
        renamePlaceholder: 'Magaca pet-kaaga',
        renameSave: 'Keyd',
        noneAvailable: 'Pets ma jiraan si firfircoon hadda loo rogo.',
        turnOnFailed: 'Ma awoodin in pet-ka la firfiriyo.',
        turnOffFailed: 'Ma awoodin in pet-ka la joojiyo.',
        title: 'Xayawaan',
        noMatch: query => `Ma jiro xayawaan u dhigma "${query}".`,
        countCapped: (cap, total) => `Waxaa la muujinayaa ${cap} ee ${total} — qor si aad u soo koobto.`,
        count: n => `${n} xayawaan${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ka saar ${name}`,
        delete: name => `Tirtir ${name}`,
        deleteTitle: name => `Tirtir ${name}?`,
        rename: name => `Magac u beddel ${name}`,
        exportPet: name => `Dhoofi ${name}`,
        adoptFailed: slug => `Lama korsan karin ${slug}`,
        uninstallFailed: slug => `Lama ka saari karin ${slug}`,
        renameFailed: slug => `Lama magac beddeli karin ${slug}`,
        exportFailed: slug => `Lama dhoofin karin ${slug}`
      },
      title: 'Muuqaalka',
      intro:
        'Kuwani waa doorashada muuqaalka ee desktop-ka. Qaabka wuxuu xakameeyaa iftiinka; mawduuca wuxuu xakameeyaa midabada accent-ka iyo qaabka dhinaca hadalka.',
      colorMode: 'Qaabka midabka',
      colorModeDesc: "Dooro qaab go'an ama u ogolow OpenAmer inuu raaco dabaaldeggaaga nidaamka.",
      toolViewTitle: 'Qaabka qalabka ee la soo bandhigo',
      toolViewDesc:
        'Badeecada wuxuu qariyaa qalabka qarsoon; Farsamada wuxuu muujiyaa dhammaan gelinta iyo berrithaada.',
      uiScaleTitle: 'Qaabka UI',
      translucencyTitle: 'Qaabka faylka ee qarsoon',
      translucencyDesc: 'Arag desktop-ka adigoo dhan faylka ku arkaya. Kaliya macOS iyo Windows.',
      backdropTitle: 'Meesha hadalka',
      backdropDesc: 'Sawirka dhuuban ee dhinaca wicitaanka.',
      embedsTitle: 'Qurxinta gudaha',
      embedsDesc:
        'Qurxinta faanta waxay ka soo qayb qaataan boosaska saddexaad (YouTube, X, …). Weydii wuxuu muujiyaa meel dhufasho ilaa aad u oggolaato mid kasta; Had iyo jeer wuxuu iyaga ku qasbaa si otomaatig ah; La wuxuu ilaaliyaa link-ka fudud.',
      embedsAsk: 'Weydii',
      embedsAlways: 'Had iyo jeer',
      embedsOff: 'La',
      product: 'Badeecada',
      productDesc: 'Dhaqdhaqaaq qalab oo caqli gal ah oo soo koobid gaaban.',
      technical: 'Farsamo',
      technicalDesc: 'Waxaa ka mid ah args/results qarsoon iyo faahfaahin hoose.',
      themeTitle: 'Mawduuc',
      themeDesc: 'Palateyda desktop-ka oo kaliya. Qaabka la doortay waa lagu dhawaaqaa.',
      installTitle: 'Soo daj from VS Code',
      installDesc:
        'Ku dur duragga extension-ka Marketplace (tusaale. dracula-theme.theme-dracula) si aad u beddesho mawduuca midabka desktop-ka.',
      installButton: 'Soo daj',
      installing: 'Soo dajaya…',
      installError: 'Ma awoodin in la soo dajiyo mawduucaas.',
      removeTheme: 'Tirtir mawduuca',
      importedBadge: 'La soo dajiyay',
      uiScaleDesc: (percent: number) =>
        `Waxay cabbirka qoraalka iyo kontaroolada u beddelaa appka oo dhan. Cmd/Ctrl +, - iyo 0 sidoo kale wuu shaqeeyaa. Hadda: ${percent}%.`,
      embedsReset: (count: number) => `Dib u deji ${count} la oggol yahay ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile =>
        `Waxaa loo kaydiyay profile-ka ${profile} — profile kastaa wuxuu hayaa mawduuqiisa u gaar ah.`,
      installPlaceholder: 'daabacaha.kordhinta',
      installed: name => `La rakibay “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Cagaar neon ah oo madow dul yaal — terminaalka Matrix',
        ember: 'Guduud diiran iyo naxaas — jawiga forge',
        midnight: 'Buluug-violet qoto dheer oo leh qurxino qabow',
        mono: 'Madow-caddaan nadiif ah — fudud oo diiradda leh',
        openamer: 'Dhalo dhexdhexaad ah oo leh qurxino buluug ah OpenAmer',
        'openamer-2026': 'Caddooyin aan mid ahayn, tallaabooyin oo aad u dhow, qoray qaab leh — heerka 2026',
        slate: 'Buleen slate oo qabow — qaabka horumarka ee diiran',
        'openamer-2027': 'Kawaanka warqad lakabaysan, madow obsidian, hal calaamad buluug ah — halbeegga 2027'
      },
      themeSearchPlaceholder: 'Raadi qaababadaada ama VS Code Marketplace…',
      themeMarketplaceTag: 'Ka soo VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Nooca ma heli karo',
      updates: 'Cusboonaysiin',
      checkNow: 'Hubi hadda',
      checking: 'Hubin…',
      seeWhatsNew: 'Arag waxa cusub',
      updateNow: 'Cusboonaysi cusub hadda',
      releaseNotes: 'Qoraalka sida cusub',
      onLatest: 'Waxaad ku jirtaa nooca ugu dambaysa.',
      installing: 'Cusboonaysi waa la rakibayay hadda.',
      cantUpdate: "Bini'adan waxay ku dari kartaa cusboonaysi ka soo horay u dhexdeeda app-ka.",
      cantReach: 'Waxaan ku guuldarreystay inaan gaadho server-ka cusboonaysiga.',
      tapCheck: 'Taab "Hubi hadda" si aad u raadiso cusboonaysiin.',
      justNowSuffix: '· hadda dhaw',
      automaticUpdates: 'Cusboonaysiin automatic ah',
      automaticUpdatesDesc:
        'OpenAmer waxay hubisaa cusboonaysiin si automatic ah background-ka oo waxay kuu sheegtaa marka mid diyaar ay tahay.',
      never: 'Iyo midna',
      justNow: 'hadda dhaw',
      heading: 'OpenAmer Desktop',
      version: value => `Nooca ${value}`,
      updateReady: count =>
        `Cusboonaysiin cusub ayaa diyaar ah (wax-ka-beddelka ${count} ee ${count === 1 ? '' : 's'} ayaa ku jira).`,
      lastChecked: age => `Markii ugu dambaysay ee la hubiyay ${age}`,
      branchCommit: (branch, commit) => `Laanta ${branch} · Commit-ka ${commit}`,
      minAgo: count => `${count} daqiiqo ka hor`,
      hoursAgo: count => `${count} saacadood ka hor`,
      daysAgo: count => `${count} maalmood ka hor`
    },
    modeOptions: {
      light: {
        label: 'Ifiin',
        description: 'Ifiin dhisaasaha'
      },
      dark: {
        label: 'Madow',
        description: 'Qaabka shaqo ee aan qorraxdu iftiin'
      },
      system: {
        label: 'Nidaam',
        description: 'Raac muuqaalka nidaamka'
      }
    },
    closeSettings: 'Xir beddelka',
    exportConfig: 'Soo saar dhexdhexaadka',
    importConfig: 'Soo gel dhexdhexaadka',
    resetToDefaults: 'Soo celi daciifnimo',
    resetConfirm: 'Soo celi dhammaan beddelka OpenAmer?',
    exportFailed: 'Guuldarro soo saaridda',
    resetFailed: 'Guuldarro soo celinta',
    nav: {
      providers: 'Dadaalayaasha',
      providerAccounts: 'Xisaabaha',
      providerApiKeys: 'Furaha API',
      providerCustomEndpoints: 'Endpoint-ka Gaarka ah',
      gateway: 'Gacmeed',
      apiKeys: 'Aaladaha & Furayaasha',
      keybinds: 'Kiiboodh Joojiyo',
      keysTools: 'Aaladaha',
      keysSettings: 'Beddelka',
      archivedChats: 'Wada hadal la kaydiyay',
      about: 'Ku saabsan',
      billing: 'Xisaabinta',
      notifications: 'Ogeysiisyo',
      plugins: 'Farsamooyinka',
      mcp: 'MCP',
      groups: {
        chat: 'Wada hadal & jawaabo',
        connect: 'Galitaan & furayaal',
        behavior: 'Habdhaqan',
        surface: 'Isdhexgal',
        system: 'Nidaam'
      },
      appearanceViews: {
        display: 'Bandhig',
        language: 'Luqad',
        pet: 'Wehel',
        theme: 'Mawduuc'
      },
      modelViews: {
        main: 'Moodelka ugu weyn',
        fallback: 'Moodellada beddelka',
        auxiliary: 'Moodellada caawinta',
        subagents: 'Wakiillo hoosaad',
        moa: 'Isku darka Wakiillada'
      }
    },
    config: {
      none: 'Xumaan',
      noneParen: '(Xumaan)',
      builtinOnly: 'Gudaha keliya',
      notSet: "Ma go'aansan",
      commaSeparated: 'Qiyaasaha kala qaybsan',
      loading: 'Wada qalay config-ka OpenAmer...',
      emptyTitle: 'Ma waxba qaban',
      emptyDesc: 'Qaybtan ma laha tallaabooyin la qaban karo.',
      failedLoad: 'Wada qalay settings-ka way iska dhacay',
      autosaveFailed: 'Autosave way iska dhacay',
      imported: 'Config soo gudbay',
      invalidJson: 'JSON config aan ahayn mid sax ah',
      keepAwakeTitle: 'Hagaaji kombiyuutarka',
      keepAwakeDesc: 'Jooji mashquulkan si uu muddo dheer ama habeenkii u sii socdo. Display-ku wali wuu dhimi karaa.'
    },
    credentials: {
      pasteKey: 'Dib u dhiib key',
      optional: 'Ikhtiyaar ah',
      enterValueFirst: 'Gelri qiimo marka hore.',
      couldNotSave: 'Ma badbaadin karin xaqiijinta.',
      remove: 'Tirtir',
      getKey: 'Soo qaad key',
      saving: 'Waa kaydinaya',
      pasteLabelKey: label => `Ku dheji furaha ${label}`
    },
    envActions: {
      credentialActions: 'Falcelinta xogta',
      manageInKeys: 'Maaree API Keys',
      docs: 'Dokumenti',
      hideValue: 'Qari qiimaha',
      revealValue: 'Muuj qiimaha',
      replace: 'Badal',
      set: 'Deji',
      clear: 'Nadiif',
      actionsFor: label => `Falalka ${label}`
    },
    gateway: {
      loading: 'Wada qalay settings-ka gateway...',
      unavailableTitle: 'Settings-ka gateway ma helin.',
      unavailableDesc: 'Bridge-ka desktop IPC gateway settings-ka ma muuqan.',
      title: 'Gateway Xiriir',
      envOverride: 'Ku celcelinta env',
      intro:
        'OpenAmer Desktop waxay bilaabataa gateway-ka deegaanka ee caadiga ah. Isticmaal gateway dheer marka aad rabto in app-ku xakameeyo backend-ka OpenAmer ee hadda running ah ee machine kale ama u dhexeeya trusted proxy. Dooro profile hoos si uu u helo host-ka dheer ee u gaar ah.',
      appliesTo: 'Waxaa la xidhiidha',
      allProfiles: 'Dhamaan profiles',
      defaultConnection: 'Xiriir caadi ah oo loogu talagalay dhammaan profiles-ka aan override u lahayn.',
      envOverrideTitle: 'Variable-ka deegaanka waxay xakameeyaan session-kan desktop.',
      envOverrideDesc:
        'Aan dejin OPENAMER_DESKTOP_REMOTE_URL iyo OPENAMER_DESKTOP_REMOTE_TOKEN si aad u isticmaasho setting-ka kaydka ah ee hoos.',
      signOut: 'Baxo',
      authTitle: 'Xaqiijin',
      authSignedInPassword:
        'Gateway-ku wuxuu isticmaalaa isticmaal-xeeb iyo erej-siriye. Waxaad isku xidhan tahay; isku xirka wuu cusboonaysiiyaa isla markiiba.',
      authSignedInOauth:
        'Gateway-ku wuxuu isticmaalaa OAuth. Waxaad isku xidhan tahay; isku xirka wuu cusboonaysiiyaa isla markiiba.',
      authNeedsPassword:
        'Gateway-ku wuxuu isticmaalaa isticmaal-xeeb iyo erej-siriye. Geli magaca isticmaal-xeeb iyo erej-siriye si app-kan desktop loo oggolaado.',
      tokenTitle: 'Token-ka isku xirka',
      tokenDesc:
        'Token-ka isku xirka ee dashboard-ka loo isticmaalayay REST iyo WebSocket. Hidde bannaan si aad token-ka keydi keydiso.',
      savedToken: 'keydi',
      pasteSessionToken: 'Colle token-ka isku xirka',
      testRemote: 'Test dhow',
      saveForRestart: 'Keydi keydka xigta',
      saveAndReconnect: 'Keydi oo isku xiri',
      diagnostics: 'Baaritaan',
      diagnosticsDesc: 'Muuji desktop.log fiile-kaaga — waxtar leh marka gateway-ku fashilmo inuu bilaabo.',
      openLogs: 'Fur logs',
      incompleteTitle: 'Remote gateway aan dhamaystirnayn',
      incompleteSignIn: 'Geli remote URL oo isku xirka ka hor isku beddelka remote.',
      incompleteToken: 'Geli remote URL iyo session token ka hor isku beddelka remote.',
      incompleteSignInTest: 'Geli remote URL oo isku xirka ka hor testing.',
      incompleteTokenTest: 'Geli remote URL iyo session token ka hor testing.',
      enterUrlFirst: 'Geli remote URL marka hore.',
      restartingTitle: 'Gateway-ku isku xirka dib u bilaabmayaa',
      savedTitle: 'Gateway settings keydi',
      restartingMessage: 'OpenAmer Desktop wuxuu isku xiri doonaa isticmaalka settings keydi — shell-ku wuu hadhaa.',
      savedMessage: 'Keydi keydka xigta.',
      reachableTitle: 'Remote gateway la gaari karo',
      signedOutTitle: 'Joogay',
      signedOutMessage: 'Laga nadiifiyay session-ka remote.',
      failedLoad: 'Gateway settings fashilmay in la daawo',
      signInFailed: 'Sign-in fashilmay',
      signOutFailed: 'Sign-out fashilmay',
      testFailed: 'Remote gateway test fashilmay',
      applyFailed: 'Ma awoodin in gateway settings la apply.',
      saveFailed: 'Ma awoodin in gateway settings keydi.',
      sshTitle: 'Ku xir SSH',
      sshDesc:
        'OpenAmer waxaa la bilaabay remote SSH oo tunneled ah ilaa app-kan — waxba aynaan bilaabin ama aynaan u furfurnin. Wajib in SSH key-based shaqeyso host-ka.',
      sshTrustHint: 'Host key-ka ugu horreeya waa la aaminayaa oo la xafiday; isbeddelada dambe waa la diidi doonaa.',
      sshHostTitle: 'Saldhig',
      sshHostDesc: 'user@host, ama Host alias from ~/.ssh/config.',
      sshHostPick: 'Dooro saldhig…',
      modeTitle: 'Mode isgaarsiin',
      localTitle: 'Gateway local',
      localDesc: 'Bilaab private OpenAmer backend on localhost. Tani waa default-ka waa shaqeeya offline.',
      inheritTitle: 'Isticmaal gateway default',
      inheritDesc: 'Waxtar dhimpeyda profile-kan oo tirtir, isticmaal xiriirka default.',
      remoteTitle: 'Gateway dhowaan',
      remoteDesc: 'Xir desktop shell-kan si remote OpenAmer backend.',
      remoteAuthHint:
        'Hosted gateways waxay isticmaalaan OAuth ama username iyo password; self-hosted qaar waxay isticmaalaan session token.',
      cloudDesc: 'Gal hal mar si OpenAmer Cloud oo dooro agents account-kaaga — ma jiro URL lagu qasbi karo.',
      cloudSignIn: 'Gal si OpenAmer Cloud',
      cloudSignedIn: 'Waxaad galay si OpenAmer Cloud',
      cloudNeedsSignIn: 'Gal si OpenAmer Cloud si aad u helsato agents account-kaaga.',
      cloudSignedInDesc: 'Waxaad galay tahay. Dooro agent hoose; session-ku wuu cusboonaysi ah u dhaxeeya yahay.',
      cloudAgentsTitle: 'Agents-kaaga',
      cloudOrgPickerTitle: 'Dooro urur',
      cloudOrgSelect: 'Dooro',
      cloudOrgChange: 'Beddel urur',
      cloudLoadingAgents: 'Gaarayo agents-kaaga…',
      cloudNoAgents: {
        before: 'Ma helin agabbarada account-kan. Samee mid in the \nOpenAmer portal\n, markaas cusboonaysi.',
        linkText: 'OpenAmer bogga',
        after: ', markaas cusboonaysi.'
      },
      cloudRefresh: 'Cusboonaysi',
      cloudConnect: 'Xir',
      cloudConnecting: 'Xiriin…',
      cloudDiscoverFailed: 'Ma awoodin in la soo geliyo agents-ka OpenAmer Cloud',
      cloudConnectFailed: 'Ma awoodin in la xiriiko agent-kaas',
      cloudSignInFailed: 'OpenAmer Cloud sign-in wuu ku guuldarreystay',
      cloudSignedOutTitle: 'Waxaad ka baxday OpenAmer Cloud',
      cloudSignedOutMessage: 'Lagtay session-ka OpenAmer Cloud.',
      cloudConnectedTitle: 'Xidhan',
      cloudConnectedPill: 'Xidhan',
      remoteUrlTitle: 'URL dhowaan',
      remoteUrlDesc:
        'Base URL for the remote dashboard backend. Path prefixes waa la taageeraa, for example /openamer.',
      probing: 'Hubin sida gateway-kan u hubinayo…',
      probeError:
        'Ma awoodin in la gaaro gateway-kan yet. Hubi URL — habka hubinta wuxuu soo bixi doonaa marka uu jawaabo.',
      signedIn: 'Waxaad galay tahay',
      signIn: 'Gal',
      sshHostPickTitle: 'Jiro',
      sshHostPickDesc: 'Alias jiro ah oo ka iman ~/.ssh/config, ama Custom si aad u qorto.',
      sshHostCustom: 'Badal (si degdeg ah qor)â¦',
      sshUserTitle: 'Isticmaal',
      sshUserDesc: 'Bannaan = ~/.ssh/config ama isticmaalkaaga hadda jira.',
      sshUserPlaceholder: 'ah ~/.ssh/config',
      sshPortDesc: 'Bannaan = 22 ama portka ~/.ssh/config.',
      sshKeyTitle: 'Faylka aqoonsiga',
      sshKeyDesc: 'Waddada furaha. Bannaan = ssh-agent ama ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Waddada OpenAmer (ikhtiyaar)',
      sshOpenAmerPathDesc: 'Wadarta buuxda ee openamer binary-ka ee gadaasha. Bannaan = ogaanshaha is-xog.',
      sshOpenAmerPathPlaceholder: 'Ogaansho is-xog',
      sshTestConnection: 'Tijaabi SSH',
      sshConnect: 'Isku xir',
      sshButtonsHint: 'Kaydku waxay ku shaqeysaa markii ugu xiga la fureeyo. Isku xirku wuxuu isku xiraa hadda.',
      sshIncompleteHost: 'Geli SSH jiro ka hor intaadan isku xirin.',
      sshErrUnreachable: 'Ma awoodin inaad ku gaadho SSH. Hubi jiro, port, iyo shabakadaada.',
      sshErrAuth:
        'SSH isku xirna ayaa ka fashilantay. Fur faylkaaga ssh-agent (ssh-add) ama set IdentityFile in ~/.ssh/config — OpenAmer wuxuu ssh ku shaqeeyaa aan is-dhafanayn.',
      sshErrHostKey:
        'Furaha ssh-key wuu isbeddelay sitten markaad ugu dambeysay isku xir. Xaqiiji in tan la filayo, markaas ssh-keygen -R <host> oo isku xir.',
      sshErrNotInstalled:
        'OpenAmer lama aamininayo gadaasha. Install there (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ama set waddada OpenAmer.',
      sshErrPlatform:
        'Platform gadaashii lama taageeray. OpenAmer Desktop SSH mode wuxuu taageeraa Linux, macOS, iyo Windows.',
      sshErrTimeout: 'Waqtiga SSH wuu dhamaaday. Jiro wuxuu noqon karaa aan la gaadhi karin ama hurdada.',
      sshErrUpdateRequired: 'Cusboonaysi OpenAmer ee gadaasha ka hor isku xirka Desktop SSH.',
      sshErrUnknown: 'Isku xirka SSH waa iska dhacay.',
      profileConnection: profile =>
        `Xidhiidhka waxa la isticmaalaa oo keliya marka “${profile}” yahay astaanta firfircoon. Dooro Isticmaal albaabka hore ee caadiga ah si aad uga saarto beddelkiisa.`,
      cloudTitle: 'OpenAmer Daruur',
      cloudSignInTitle: 'OpenAmer Daruur',
      cloudOrgRole: role => `Doorka: ${role}`,
      cloudConnectedTo: name => `Ku xiran ${name}.`,
      cloudAgentProvisioning: 'Diyaarinta…',
      cloudStatusLabel: status => `Xaaladda: ${status}`,
      signInWith: provider => `Ku gal ${provider}`,
      authNeedsOauth: provider =>
        `Albaabkani wuxuu isticmaalaa OAuth. Ku gal ${provider} si aad u oggolaato barnaamijkan desktop-ka.`,
      existingToken: value => `Token-ka jira ${value}`,
      connectedTo: (baseUrl, version) => `Ku xiran ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Dekedda',
      sshReachable: (host, platform) => `La gaari karo: ${host} (${platform}) — OpenAmer la helay`
    },
    mcp: {
      reloadFailed: 'MCP reload-ku wuu guuldareystay',
      savedTitle: 'MCP server-ka waa la keydiyay',
      newServer: 'Server cusub',
      reload: 'Reload-ka MCP',
      reloading: 'Reload-ku waa la sameeyaa...',
      emptyTitle: 'Ma jiraan MCP servers',
      emptyDesc: 'Caddee server stdio ama HTTP si aad MCP tools u soo bandhigto.',
      disabled: 'Awoodi waayay',
      editServer: 'Beddel server',
      name: 'Magac',
      serverJson: 'JSON server',
      remove: 'Ka saar',
      saveServer: 'Keydi server',
      test: 'Tijaabi isku xirka',
      testing: 'Tijaabinayo...',
      testFailed: 'Isku xirka wuu guuldareystay',
      tabCatalog: 'Katalog',
      catalogLoading: 'Qaaday MCP catalog...',
      catalogLoadFailed: 'MCP catalog-ku wuu guuldareystay in la qaadaa',
      catalogEmpty: 'Ma jiraan entries-ka katalog.',
      catalogInstalled: 'Soo saaray',
      catalogEnabled: 'Waa la ogol yimid',
      catalogNeedsInstall: 'Waa u baahan build',
      catalogInstall: 'Soo saar',
      catalogInstalling: 'Soo saarayaa...',
      catalogEnvRequired: 'Buuxi values-ka lagama maarmaanka ah ee hor soo saarista.',
      statusConnecting: 'Isku xiraya…',
      statusNeedsAuth: 'Waa u baahan authentication',
      statusError: 'Qalad',
      statusOff: 'Aan',
      allServers: 'Dhamaan servers',
      authenticatedTitle: 'Isku xiray',
      waitingForBrowser: 'Sugaya browser…',
      authenticate: 'Aqbala',
      unsavedConnect: 'Unsaved — keydi mcp.json si aad isku xirto.',
      noOutput: 'Waxba ma jiro.',
      loading: 'Waxaa la soo dhaweynayaa MCP servers...',
      failedLoad: 'MCP config way soo dejin waayay.',
      nameRequiredTitle: 'Magac loo baahan yahay.',
      nameRequiredMessage: 'Bixi config key tan MCP server.',
      objectRequired: 'Server config waa inuu JSON object yahay.',
      invalidJson: 'MCP JSON aan ahayn.',
      saveFailed: 'Kaydku waa iska dhacay.',
      removeFailed: 'Ka saar way fashilantay.',
      gatewayUnavailableTitle: 'Gateway lama helin.',
      gatewayUnavailableMessage: 'Isku xir gateway ka hor intaadan cusboonaysiin MCP.',
      reloadedTitle: 'MCP tools cusboonaysiyey.',
      reloadedMessage: 'Schema-ka cusub ee tools wuxuu ku shaqeynayaa dabaqada cusub.',
      savedMessage: name => `${name} wuxuu khuseeyaa ka dib marka MCP dib loo raro.`,
      testOk: count => `Waa la xidhiidhay — ${count} qalab${count === 1 ? '' : 's'} diyaar.`,
      enableServer: name => `Daar ${name}`,
      disableServer: name => `Dami ${name}`,
      serverEnabled: name => `${name} waa la daarey — wuxuu khuseeyaa fadhiyada cusub.`,
      serverDisabled: name => `${name} waa la damiyey — wuxuu khuseeyaa fadhiyada cusub.`,
      toggleFailed: name => `Beddelidda ${name} waa fashilantay.`,
      tabServers: 'Serverro',
      catalogInstallStarted: name => `${name} waa la rakibayaa... marka dhammaado wuxuu khuseeyaa fadhiyada cusub.`,
      catalogInstallFailed: name => `Rakibidda ${name} waa fashilantay.`,
      catalogEnvPrompt: name => `${name} waxaa loo baahan yahay aqoonsi.`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} waa la daarey`,
      authenticatedMessage: (server, count) => `${server}: ${count} qalab`,
      enableTool: tool => `Daar ${tool}`,
      disableTool: tool => `Dami ${tool}`
    },
    model: {
      loading: 'Qaaday model configuration...',
      appliesDesc:
        'Waxay ku xidhan tahay sessions-ka cusub. Isticmaal model picker-ka ee composer-ka si aad chat-ka firfircoon u beddesho.',
      provider: 'Siiya',
      model: 'Nooc',
      applying: 'Wax la xaqiijinayo...',
      defaultsLabel: 'Astaamo',
      reasoning: 'Fikir',
      reasoningOff: 'Bax',
      defaultsFailed: "Wax kaydinta astaamaha noocdu way baabi'iyay",
      auxiliaryTitle: 'Noocyada dheeraadka ah',
      resetAllToMain: 'Dib u dhig dhammaan nooca',
      auxiliaryDesc:
        'Hawlahooda caawinaya waxay ku shaqeeyaan nooca ugu weyn marka hore. U qoondee haw gaar ah si aad u beddesho.',
      setToMain: 'Nooca ugu weyn',
      change: 'Beddel',
      autoUseMain: 'auto · isticmaal nooca ugu weyn',
      providerDefault: '(astaanta provider-ka)',
      fallbackAdd: 'Ku dar kaalmo dheeri ah',
      fallbackEmpty: 'Ma jiro noocyo kaalmo ah — waxaa la isticmaalaa nooca astaanta ah ilaa ay fashilanto.',
      notInCatalog: 'Ma aha liiska noocyada provider-kan — wicitaallada waxay ku dhici karaan kaalmo dheeri ah.',
      tasks: {
        vision: {
          label: 'Arag',
          hint: 'Falanqaynta sawirka'
        },
        web_extract: {
          label: 'Web soo saar',
          hint: 'Soo koobid bog'
        },
        compression: {
          label: 'Kule',
          hint: 'Ururinta goobta'
        },
        skills_hub: {
          label: 'Xarunta xirfadaha',
          hint: 'Raadinta xirfadaha'
        },
        approval: {
          label: 'Oggolaansho',
          hint: 'Oggolaansho caqli-gal ah'
        },
        mcp: {
          hint: 'MCP waddada agabka',
          label: 'MCP'
        },
        title_generation: {
          label: 'Cinwaan abuur',
          hint: 'Cinwaannada dhexda'
        },
        curator: {
          label: 'Doorasho',
          hint: 'Dib-u-eegis isticmaalka xirfadaha'
        }
      },
      moaDesc:
        'Deji preset-yada magaca leh ee qaab ahaan loo arko oo ka hoos qaabka Mixture of Agents. Waa aggregator-ka model-ka shaqaynaya - wuxuu yeelaa tallaabo kasta oo wareegga qalabka iyo qaybta ugu badan ee kharashadka rundiilka lagu bixiyaa bixiyaha sa.',
      staleAux: (count, names, provider) =>
        `${count} hawl caawinaad${count === 1 ? '' : 's'} (${names}) weli waxay ku shaqaysaa ${provider}, ma aha moodelkaaga ugu weyn.`,
      otherProviders: 'bixiyayaasha kale',
      setDefault: 'Sii caadi ah',
      addPreset: 'Ku dar preset',
      addReference: 'Ku dar model tixraac',
      aggregator: 'Wadeeg'
    },
    providers: {
      disconnectInTerminal: 'Kala xiriir (amarka saaraya terminal-ka)',
      removedTitle: 'Account waa la saaray',
      noProviderKeys: 'Provider API keys ma haysto.',
      searchKeys: 'Raadi providerada…',
      noKeysMatch: 'Ma jiro provider ku habboon raadintaada.',
      localEndpoint: {
        title: 'Deegaan / custom endpoint',
        description: 'OpenAmer ku eeg endpoint OpenAI-compatible kasta (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Gaarayo providerada...',
      connectAccount: 'Isku xir account',
      haveApiKey: 'Haye API furaha halkii?',
      intro:
        'Gasho diiwaangelinta — API furaha aan koobi karin. OpenAmer wuxuu ku dhisay sign-in-ka browser-ka adiga, halkan meesha ay ku taallo app-ka.',
      connected: 'Isku xirantay',
      collapse: 'Kulle',
      connectAnother: 'Isku xir provider kale',
      otherProviders: 'Providers kale',
      disconnect: 'Go',
      removeConfirm: provider => `Ka saar ${provider}?`,
      removeExternalGeneric: provider => `${provider} waxaa maamula CLI u gaar ah — halkaas ka saar.`,
      removeKeyManaged: provider => `${provider} waxaa lagu habeeyaa fure API. Ka saar Furayaasha API.`,
      removeTerminalConfirm: (provider, command) =>
        `Ma goynaa ${provider}? Tani waxay terminal-ka ku fulinaysaa "${command}" si loo tirtiro aqoonsiga.`,
      removeTerminalRunning: provider => `Waxaa terminal-ka lagu fulinayaa goynta ${provider}…`,
      removedMessage: provider => `${provider} waa la saaray.`,
      failedRemove: provider => `Lama saari karin ${provider}`
    },
    sessions: {
      loading: 'Gaarayo sessionshii la keydiyay…',
      archivedTitle: 'Sessionshii la keydiyay',
      archivedIntro:
        'Chatshii la keydiyay waa qarin doona sidebar-ka, laakiin waxay keydisaa dhammaan fariimaha. Ctrl/⌘-click chat sidebar-ka si ay u archive.',
      emptyArchivedTitle: 'Ma waxba la keydiyay',
      emptyArchivedDesc: 'Archive chat si aad u qariso halkan.',
      unarchive: 'Soo celi archive',
      deletePermanently: 'Tirtir si joogta ah',
      restored: 'La soo celiyay',
      autoArchiveTitle: 'Auto-archive chats stale ah',
      autoArchiveDesc:
        'Si otomaatig ah archive chats aadan taabanin waqti. Pinned chats lama archive, waxba lama tirtiro — chats archived kaliya waxay halkan u guuriyaan.',
      autoArchiveDaysLabel: 'Archive dabadeed',
      autoArchiveDaysUnit: 'Maalmood daciifnimo ah',
      autoArchiveFailed: 'Ma awoodin in la cusboonaysiiyo auto-archive',
      defaultDirTitle: 'Sida caadiga ah folder-ka mashruuca',
      defaultDirDesc:
        'New sessions bilaabmaan folder-kan ilaa aad doorto mid kale. Hathi jarso inay adiga home directory adeegsan.',
      defaultDirUpdated:
        'Sida caadiga ah folder-ka mashruuca waa la cusboonaysiiyay — start new chat (Ctrl/⌘+N) si ay u dhacdo.',
      change: 'Beddel',
      choose: 'Dooro',
      clear: 'Nadiif',
      notSet: 'Ma aysan dhigin',
      failedLoad: 'Ma awoodin in la gaaro sessionshii la keydiyay',
      unarchiveFailed: 'Unarchive waa la dhacay',
      deleteFailed: 'Tirtirka waa la dhacay',
      updateDirFailed: 'Ma awoodin in la cusboonaysiiyo default directory',
      clearDirFailed: 'Ma awoodin in la nadiifiyo default directory',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Ma si joogto ah u tirtiraa "${title}"? Tan dib looma noqon karo.`,
      defaultsTo: label => `Caadi ahaan waa ${label}.`
    },
    toolsets: {
      loadingConfig: 'Gaarayo configuration',
      savedTitle: 'Credential waa la kaydiyay',
      removedTitle: 'Credential waa la saaray',
      set: 'Deji',
      notSet: 'Ma aysan dhigin',
      selectedTitle: 'Provider la doortay',
      failedLoad: 'Tool configuration waa la dhacay',
      noProviderOptions:
        'Qalabkan ma laha options-ka provider — waxaad ku shideyso oo wuxuu shaqeeyaa isla sida aad hore u qortay.',
      noProviders: 'Ma jiraan providers aan la helin qalabkan hadda.',
      ready: 'Diyaar',
      needsSignIn: 'Waa in la xiriiro',
      needsSetup: 'Waa in la qalay',
      openamerIncluded: 'Waxaa ku jira OpenAmer subscription — Soo gal OpenAmer Portal si aad u furo.',
      openamerAuthNeededTitle: 'Soo gal OpenAmer Portal',
      openamerAuthSignIn: 'Soo gal',
      openamerAuthDoneTitle: 'OpenAmer Portal isku xidhay',
      openamerAuthDoneMessage: 'Backends-ka subscription-kaaga waa hadda firfircoon.',
      openamerAuthFailed: 'OpenAmer Portal sign-in ma dhammaaday',
      noApiKeyRequired: 'API key ma loo baahnayn.',
      postSetupInstalledHint: 'Waxaa la rakaystay. Kaliya ku celi setup haddii wax jab ah.',
      postSetupRun: 'Bilaab setup',
      postSetupRerun: 'Ku celi setup',
      postSetupInstalled: 'Waxaa la rakaystay',
      postSetupRunning: 'Waxaa la rakaystay…',
      postSetupStarting: 'Bilawaya…',
      postSetupCompleteTitle: 'Setup dhammaystiray',
      postSetupErrorTitle: 'Setup wuu dhacay qalad',
      webCapabilityUnset: 'ma aysan dhigin',
      webUseForSearch: 'Loogu isticmaalayabo Search',
      webUseForExtract: 'Loogu isticmaalayabo Extract',
      webUsedForSearch: 'Backend-ka raadinta',
      webUsedForExtract: 'Backend-ka Extract',
      loadingModels: 'Waxaa la soo dajiyay model catalog...',
      modelSectionTitle: 'Mido',
      modelInUse: 'Waa isticmaal',
      modelDefault: 'Habayn',
      modelInactiveHint: 'Dooro backend-kan hore si aad u beddesho mido-kiisa.',
      modelSelectedTitle: 'Mido la doortay',
      terminalBackend: {
        sectionTitle: 'Backend-ka fulinta',
        loading: 'Waxaa la hubinaya backend-ka fulinta…',
        failedLoad: 'Ma awoodin in la soo dajiyo backend-ka terminal-ka',
        ready: 'Diyaar',
        needsSetup: 'Waa in la qalay',
        unavailable: 'Ma heli karin',
        inUse: 'Waa isticmaal',
        selectedTitle: 'Backend la doortay',
        needsSetupHint:
          'Waxaad dooran kartaa backend-kan hadda — commands-ka waa ku fili doona ilaa setup dhammaystiray.',
        selectedMessage: backend =>
          `Amarrada tarminalka hadda waxaa lagu socodsiiyaa ${backend}. Waxay khusaysaa fadhiyada cusub.`,
        failedSelect: backend => `Waa lagu guuldareystay doorashada ${backend}`
      },
      savedMessage: key => `${key} waa la cusboonaysiiyay.`,
      removedMessage: key => `${key} waa la saaray.`,
      failedSave: key => `Kaydinta ${key} waa fashilantay.`,
      failedRemove: key => `Saarista ${key} waa fashilantay.`,
      failedReveal: key => `Muujinta ${key} waa fashilantay.`,
      removeConfirm: key => `Ma ka saaraa ${key} .env?`,
      selectedMessage: provider => `${provider} hadda waa firfircoon.`,
      failedSelect: provider => `Doorashada ${provider} waa fashilantay.`,
      openamerAuthNeededMessage: provider =>
        `${provider} waa la kaydiyay, laakiin ma noqon doono mid firfircoon ilaa aad gasho OpenAmer Portal.`,
      postSetupHint: step =>
        `Nidaamkan dambe wuxuu u baahan yahay rakid hal mar ah (${step}). Wuxuu ku shaqeeyaa mishiinkan — waxaa laga yaabaa inuu qaato dhowr daqiiqo.`,
      postSetupCompleteMessage: step => `${step} waa la rakibay.`,
      postSetupErrorMessage: step => `Hubi diiwaanka ${step}.`,
      postSetupFailed: step => `Waa lagu guuldareystay socodsiinta dejinta ${step}`,
      webSearchActive: backend => `Raadin: ${backend}`,
      webExtractActive: backend => `Soo saar: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} hadda waxay maamushaa webka ${capability}.`,
      failedSelectCapability: provider => `Waa lagu guuldareystay dejinta ${provider}`,
      modelCount: count => `${count} moodel${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} waxay khusaysaa fadhiyada cusub.`,
      failedSelectModel: model => `Waa lagu guuldareystay doorashada ${model}`
    },
    keys: {
      loading: 'Furayaasha API iyo xaqiiqooyinka...',
      failedLoad: 'Furayaasha API way soo dejin waayay.',
      empty: 'Wali waxba darafkan looma qeexin.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Goobo gaar ah',
      delete: 'Tirtir goobta',
      emptyTitle: 'Ma jiraan goobo gaar ah',
      emptyDesc: 'Ku dar goob waafaqsan OpenAI hoos.',
      providerId: 'Aqoonsiga bixiyaha',
      endpointUrl: 'URL-ka goobta',
      defaultModel: 'Moodelka caadiga ah',
      apiKey: 'Furaha API',
      useForNewChats: 'U isticmaal wada hadallo cusub',
      discover: 'Helmo moodelle',
      newEndpoint: 'Endpoint cusub'
    },
    computerUse: {
      checking: 'Waa la hubiyaa xaaladda Computer Use…',
      installHint: 'Ku rakib backend-ka cua-driver hoos u si aad u maamusho mashiinkan.',
      screenRecording: 'Dufuudaan shaashade',
      driverHealth: 'Caafimaadka darawalka',
      ready: 'Computer Use waa diyaar. Weydii agent-ga inuu app qabto oo uu wax ka click-eeyo.'
    },
    uninstall: {
      dangerZone: 'Goobta khatarta',
      confirm: 'Xaqiiji uninstall',
      action: 'Ka uninstall OpenAmer',
      guiTitle: 'Uninstall Chat GUI oo keliya',
      guiDesc:
        'Ka saar app-ka desktop-kan. Agent-ga OpenAmer, config-kaaga, iyo wada hadalkaaga hadhii ayaan u dheeliyaa.',
      guiConsequence: 'Chat GUI-ga desktop-ka (app-kan iyo xogtiisa)',
      liteTitle: 'Uninstall GUI + agent, xogtayda iyo hay',
      liteDesc:
        'Ka saar app-ka iyo agent-ga OpenAmer, laakiin config, wada hadal, iyo qarsoodaha si aad mustaqbalka dib u u reinstall garato.',
      liteConsequence: 'Chat GUI-ga iyo agent-ga OpenAmer (config, wada hadal, iyo qarsoodaha waa la hay)',
      fullTitle: 'Uninstall wax walba',
      fullDesc:
        'Ka saar app-ka, agent-ga, iyo xogta dhammaan ee isticmaalaya - config, wada hadal, shaqooyinka la qorsheeyay, qarsoodaha, logs.',
      fullConsequence:
        'WAX WALBA - Chat GUI-ga, agent-ga OpenAmer, iyo config-kaaga, wada hadalkaaga, qarsoodaha, iyo logs-ka'
    },
    billingUi: {
      threshold: 'Xarun',
      thresholdAria: 'Xarunta dib-u-buuxinta',
      reloadTo: 'Dib u buuxi ilaa',
      reloadToAria: 'Tirada dib-u-buuxinta ee auto-refill-ka',
      turnOffQuestion: 'Ma daman auto-refill-ka?',
      turnOff: 'Daman',
      disable: 'Dami',
      openVerification: 'Fur bogga xaqiijinta',
      dismiss: 'Xidh',
      waiting: 'Waxaa la sugayaa xiriirka xaqiijinta…',
      verifyToContinue: 'Xaqiiji si aad u sii socoto',
      openPortal: 'Fur boortaalka',
      currentPlan: 'Qorshaha hadda',
      scheduled: 'La qorsheeyay',
      downgrade: 'Hoos u dhig',
      backToBilling: 'Dib ugu noqo biilka',
      plans: 'Qorshayaal',
      noPlans: 'Hadda ma jiraan qorshayaal kale oo loo beddeli karo.',
      tryAgain: 'Isku day mar kale'
    },
    memoryProvider: {
      loadFailed: error => `Dejinta bixiyaha xusuusta lama rarin: ${error}`,
      retry: 'Dib u day',
      loading: 'Dejinta bixiyaha xusuusta ayaa la rarayo...',
      settingsTitle: label => `${label} dejinta`,
      pillSet: label => `${label} la dhigay`,
      pillUnset: label => `${label} lama dhigin`,
      fullConfig: 'Dejinta buuxda…'
    }
  },
  keybinds: {
    actions: {
      'composer.help': 'Caawimaad degdeg ah',
      'composer.history': 'Kala waree popover / taariikh',
      'composer.cancel': 'Xir popover · jooji dhaqdhaqaaqa',
      'keybinds.openPanel': 'Fura gaagaabinta keyboard-ka',
      'nav.commandPalette': 'Fura palette-ka amarrada',
      'nav.commandCenter': 'Fura xarunta amarrada',
      'nav.settings': 'Fura habaynta',
      'nav.profiles': 'Fura profile-lada',
      'nav.skills': 'Fura xirfadaha',
      'nav.messaging': 'Fura farriimaha',
      'nav.artifacts': 'Fura artifacts-ka',
      'nav.cron': 'Fura shaqooyinka qorshaysan',
      'nav.agents': 'Fura agents-ka',
      'session.new': 'Kalfadhi cusub',
      'session.newTab': 'Tab kalfadhi cusub',
      'session.newWindow': 'Window cusub',
      'session.next': 'Kalfadhiga xiga',
      'session.prev': 'Kalfadhigii hore',
      'session.slot.1': 'U gudub kalfadhigii ugu dambeeyay 1',
      'session.slot.2': 'U beddel fadhi dhowaan 2',
      'session.slot.3': 'U beddel fadhi dhowaan 3',
      'session.slot.4': 'U beddel fadhi dhowaan 4',
      'session.slot.5': 'U beddel fadhi dhowaan 5',
      'session.slot.6': 'U beddel fadhi dhowaan 6',
      'session.slot.7': 'U beddel fadhi dhowaan 7',
      'session.slot.8': 'U beddel fadhi dhowaan 8',
      'session.slot.9': 'U beddel fadhiga dhowaan 9',
      'session.focusSearch': 'Raadi fadhiyada',
      'session.togglePin': 'Ku dheji / ka qaad fadhiga hadda',
      'workspace.newWorktree': 'Geed-shaqo cusub',
      'composer.focus': 'Diirad saar qoraalka',
      'composer.modelPicker': 'Fur xulaha moodelka',
      'composer.voice': 'Bilow / jooji wada-hadalka codka',
      'view.toggleSidebar': 'Fur/xidh dhinaca fadhiyada',
      'view.toggleRightSidebar': 'Fur/xidh baaraha faylalka',
      'view.toggleReview': 'Fur/xidh qaybta dib-u-eegista',
      'view.showFiles': 'Muuji baaraha faylalka',
      'view.showTerminal': 'Fur/xidh shaashadda amarra',
      'view.newTerminal': 'Terminal cusub',
      'view.nextTerminal': 'Terminalka xiga',
      'view.prevTerminal': 'Terminalka hore',
      'view.closeTerminal': 'Xir terminalka',
      'view.terminalSelection': 'U dir xulashada terminalka sanduuqa qoraalka',
      'view.closeTab': 'Xir tab-ka',
      'view.reopenTab': 'Dib u fur tab-kii la xiray',
      'view.flipPanes': 'Beddel dhinacyada sidebar-ka',
      'appearance.toggleMode': 'Beddel iftiin / mugdi',
      'profile.default': 'U beddel borofaylka caadiga ah',
      'profile.switch.1': 'U beddel borofaylka 1',
      'profile.switch.2': 'U beddel borofaylka 2',
      'profile.switch.3': 'U beddel borofaylka 3',
      'profile.switch.4': 'U beddel borofaylka 4',
      'profile.switch.5': 'U beddel borofaylka 5',
      'profile.switch.6': 'U beddel borofaylka 6',
      'profile.switch.7': 'U beddel borofaylka 7',
      'profile.switch.8': 'U beddel borofaylka 8',
      'profile.switch.9': 'U beddel borofaylka 9',
      'profile.switch.10': 'U beddel borofaylka 10',
      'profile.switch.11': 'U beddel borofaylka 11',
      'profile.switch.12': 'U beddel borofaylka 12',
      'profile.switch.13': 'U beddel borofaylka 13',
      'profile.switch.14': 'U beddel borofaylka 14',
      'profile.switch.15': 'U beddel borofaylka 15',
      'profile.switch.16': 'U beddel borofaylka 16',
      'profile.switch.17': 'U beddel borofaylka 17',
      'profile.switch.18': 'U beddel borofaylka 18',
      'profile.next': 'Borofaylka xiga',
      'profile.prev': 'Borofaylka hore',
      'profile.toggleAll': 'Beddel aragtida borofaylada oo dhan',
      'profile.create': 'Samee borofayl',
      'composer.send': 'Dir fariin',
      'composer.newline': 'Geli khad cusub',
      'composer.steer': 'Haggaaji wareegga socda',
      'composer.queue': 'Geli fariinta safka',
      'composer.sendQueued': 'Dir wareegga xiga ee safka',
      'composer.mention': 'Tixraac faylal, khaanado, URL-yo',
      'composer.slash': 'Paletka amarraha slash'
    },
    title: 'Gaagaabinta keyboard-ka',
    subtitle: open => `Guji gaabiye si aad dib ugu xirto · ${open} waxay dib u furaysaa panel-kan.`,
    search: 'Raadi gaabiye...',
    rebind: 'Dib u xir',
    reset: 'Ku celi caadada',
    resetAll: 'Dib u celi dhammaan',
    pressKey: 'Riix badhan...',
    set: 'la dejiyay',
    conflictWith: label => `Sidoo kale waxaa lagu xiray “${label}”`,
    categories: {
      composer: 'Qoraha',
      profiles: 'Profaylal',
      session: 'Kulan',
      navigation: 'Socdaal',
      view: 'Aragti'
    }
  },
  language: {
    label: 'Luqad',
    description: 'Dooro luqadda loo isticmaalo interfayga desktop.',
    saving: 'Waxaad ku kaydinaysaa luqadda…',
    saveError: 'Guuldarro ayaa ka dhacday luqadda',
    switchTo: 'Beddel luqadda',
    searchPlaceholder: 'Raadi luqadaha…',
    noResults: 'Luqado lama helin'
  },
  skills: {
    skillArchivedTitle: 'Xirfad la kayday',
    skillArchivedMessage: 'La soo nooleyn karo iyadoo la adeegsanayo OpenAmer curator restore.',
    hub: {
      searchPlaceholder: 'Raadi xirfadda hubka',
      search: 'Raadi',
      searching: 'Raadinayo...',
      connectingHubs: 'Isku xiraya xirfadda hubada...',
      connectedHubs: 'Hubada isku xiran:',
      featured: 'Xirfadaha muhiimka ah',
      landingHint:
        'Ka raadi hubka si aad u eegto xirfadaha la qaban karo oo laga helo index-ka rasmiga ah, GitHub, iyo ilo bulsho.',
      noResults: 'Ma helin xirfad ku habboon hubka.',
      installed: 'La qalay',
      install: 'Rakib',
      installing: 'Rakiibinayaa...',
      uninstall: 'Tuujin',
      uninstalling: 'Tuujinayaa...',
      updateAll: 'Cusboonaysi la qalay',
      updating: 'Cusboonaysi...',
      preview: 'Tus',
      scan: 'Baar',
      scanning: 'Baaraya...',
      close: 'Xidh',
      files: 'Faylada',
      noReadme: 'Xirfaddu ma lahayn tuska SKILL.md.',
      trust: {
        builtin: 'Asal',
        trusted: 'Aamusan',
        community: 'Bulsho'
      },
      verdictSafe: 'Ammaan',
      verdictCaution: 'Dheeraad',
      verdictDangerous: 'Khatar',
      policyAllow: 'Qal la oggol yahay',
      policyAsk: 'Dib u eegis ka hor rakiibidda',
      policyBlock: 'Qal waa la hakiyay si sharci darro ah',
      noFindings: 'Ma jiro helitaanno ammaan ah.',
      updateStarted: 'Cusboonaysi xirfadaha la qalay...',
      actionFailed: 'Fal xirfad ayaa ku guuldarreysa',
      actionLog: 'Logga ficilka',
      loadFailed: 'Hubka xirfadda wuu ku guuldarreysay in la soo qabto',
      previewFailed: 'Tuska xirfadda wuu ku guuldarreysay',
      scanFailed: 'Baaritaanka ammaanaha wuu ku guuldarreysay',
      searchFailed: 'Raadinta hubka wuu ku guuldarreysay',
      resultCount: (count, ms) => `${count} natiijo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Waqti xadidan: ${sources}`,
      findings: count => `${count} helitaan${count === 1 ? '' : 's'}`,
      installStarted: name => `Ku rakibaya ${name}…`,
      uninstallStarted: name => `Ka saaraya ${name}…`
    },
    tabSkills: 'Xirfadaha',
    tabToolsets: 'Aalado',
    tabHub: 'Dib u eegis Xarunta',
    all: 'Dhammaan',
    searchSkills: 'Raadi xirfadaha...',
    searchToolsets: 'Raadi aalado...',
    refresh: 'Cusboonaysiin xirfadaha',
    refreshing: 'Cusboonaysiin xirfadaha',
    loading: 'Wax qabasho awoodaha...',
    noSkillsTitle: 'Xirfad lama helin',
    noSkillsDesc: 'Isku day raad raac oo ballaadhan.',
    noToolsetsTitle: 'Aalad lama helin',
    noToolsetsDesc: 'Isku day raad raac oo ballaadhan.',
    noDescription: 'Sharaxaad lama helin',
    configured: 'Safi',
    needsKeys: 'Furayaal loo baahan yahay',
    visionModelHint:
      'Maqaaca waxay isticmaashaa isbeddelka mashaariicdaada ee dhexe — mashaariicda sawirka waa la doortaa halkaas, ma aha siiya adeegyada kasta halkan.',
    visionModelLink: 'Dooro mashaariicda sawirka ee Mashaariyada → Mashaariicda',
    skillsLoadFailed: 'Xirfadaha ayaa ka guulaystay in la wadaago',
    toolsetsRefreshFailed: 'Aaladaha ayaa ka guulaystay in la cusboonaysiiyo',
    skillEnabled: 'Xirfad ayaa la awooday',
    skillDisabled: 'Xirfad ayaa la joojiyey',
    toolsetEnabled: 'Aalad ayaa la awooday',
    toolsetDisabled: 'Aalad ayaa la joojiyey',
    sortMostUsed: 'Badanaa la isticmaalay',
    sortMostUsedDesc: '↓ Badanaa la isticmaalay',
    sortLeastUsedAsc: '↑ Aan badan',
    enableAll: 'Awoodi dhammaan',
    disableAll: 'Jooji dhammaan',
    disableUnused: 'Jooji kuwa aan isticmaalin',
    bulkNoChange: 'Ma jiro wax aan beddelin',
    provenance: {
      agent: 'La bartay',
      bundled: 'Dabadeed',
      hub: 'Xarun'
    },
    changesApplyNewSessions: 'Isbeddellada waxay ku shaqeeyaan sessionyada cusub',
    skillUpdated: 'Xirfad cusboonaysiiyey',
    edit: 'Tafatir',
    archive: 'Dhig',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} qalab oo la shiday`,
    configureToolset: label => `Ku habboon ${label}`,
    toggleToolset: label => `Beddel ${label} qalabka`,
    appliesToNewSessions: name => `${name} waxay khusaysaa fadhiyada cusub.`,
    failedToUpdate: name => `Kama cusbooneysiiyay ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count =>
      `La cusboonaysiiyay ${count} ${count === 1 ? 'item' : 'items'} loogu talagalay fadhiyada cusub.`,
    usageCount: count => `Isticmaalay ${count}×`,
    emptyNoneFound: noun => `${noun} lama helin`,
    emptyNothingMatches: query => `Waxba ma aha “${query}”.`,
    emptyNoneAvailable: noun => `${noun} weli lama heli karo.`,
    tabPlugins: 'Pluginooyin',
    searchPlugins: 'Raadi plugins…',
    pluginsCount: n => `${n} kordhinta`,
    pluginsEmptyTitle: 'Plugin-yo lama helin',
    pluginsEmptyDesc:
      'Ku rakib mid ka mid ah kaydka Git ee kore — plugins-ka wakiilka waxay ahaadaan mid aan firfircoonayn ilaa la hawlgeliyo.',
    pluginsNoMatch: 'Plugin-yo ma jiraan oo la jaanqaadaya raadinta',
    pluginsLoadFailed: 'Kama soo dejin plugins',
    pluginsInstall: 'Rakib',
    pluginsInstallOk: name => `Plugin "${name}" waa la rakibay`,
    pluginsInstallFailed: 'Rakibista waa fashil',
    pluginsInstallPlaceholder: 'owner/repo ama https://github.com/owner/repo',
    pluginsRescan: 'Soo celi',
    pluginsRescanFailed: 'Soo celi waa fashil',
    pluginsStatusDisabled: 'ma shaqayn',
    pluginsStatusEnabled: 'shaqayn',
    pluginsSearchFailed: 'Raadinta GitHub waa fashil',
    pluginsDiscoverAction: query => `Raadi GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) =>
      `${n} repo oo lagu calaamadeeyay openamer-plugin oo loogu talagalay "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Waxba ma jiro GitHub "${query}" — raadinta kaliya waxay ka helaysaa kaydka leh mowduuca openamer-plugin, raadinta aan la xaqiijin GitHub waa xadidan. Ku rakib owner/repo sax ah kore halkii.`,
    pluginsStatusInactive: 'mid aan firfircoonayn',
    pluginsToggleFailed: 'Kama beddeli karo xaaladda plugin'
  },
  starmap: {
    title: 'Xusuuska Sawirka',
    close: 'Xir Xusuuska Sawirka',
    refresh: 'Cusboonee',
    memory: 'Xusuus',
    filterAll: 'Dhammaan',
    filterUsed: 'Isticmaal',
    filterLearned: 'Waxbaran',
    viewGraph: 'Sawir',
    loadFailed: 'Xogista xusuuska sawirka ma awoodi karo',
    loading: 'Gaarayo…',
    emptyTitle: 'Wali waxba lama baran',
    emptyDesc: 'Marka OpenAmer dhisa xirfadaha iyo xusuuska shaqadaada, waxay ku soo muuqdaan halkan.',
    share: 'Wadaag sawirka',
    shareHint:
      'Kopiyeer lambar si aad u wadaagto, ama ku duub si aad u soo daabto. Waxay ka kooban tahay qaabka, ma aha xusuuska ama qoraalka xirfadaha.',
    shareTitle: 'Soo dars / soo saar sawirka',
    sharePlaceholder: 'Ku duub lambar sawirka…',
    copy: 'Kopiyeer lambar sawirka',
    copied: 'Waxaa la kopiyeeray!',
    importMap: 'Soo dars sawir',
    importBtn: 'Soo daab',
    importEmpty: 'Ku duub lambar sawir si aad u soo daabto.',
    importedBadge: 'Sawir soo darsan',
    resetToMine: 'Ku noqo sawirkayga',
    subtitle: (nodes, clusters) => `${nodes} xirfadood oo ku jira ${clusters} qaybood`,
    importSuccess: nodes => `Kartaa la soo dejiyey ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Xir wakhtiyayaasha',
    title: 'Samee geed',
    subtitle: 'Wax soo socda shaqada hoos ee ugu hadda jadwalka.',
    emptyTitle: 'Ma jiro wakhtiyayaal waafaqsan',
    emptyDesc: 'Marka jadwalu wakiilayo shaqada, wakhtiyayaasha kale waxay ku sii daayaan horumarkooda halkan.',
    running: 'Waa qab',
    failed: 'Guul darro',
    done: 'Dhammaystir',
    streaming: 'Sii daay',
    files: 'Faylada',
    ageNow: 'hadda',
    moreFiles: count => `+${count} faylal dheeraad ah`,
    delegation: index => `Wada-xaajinta ${index}`,
    workers: count => `${count} shaqaale`,
    workersActive: count => `${count} firfircoon`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} firfircoon`,
    failedCount: count => `${count} guuldaray`,
    toolsCount: count => `${count} qalab`,
    filesCount: count => `${count} faylal`,
    updatedAgo: age => `la cusbooneysiiyay ${age}`,
    ageSeconds: seconds => `${seconds} ilbiriqsi ka hor`,
    ageMinutes: minutes => `${minutes} daqiiqo ka hor`,
    ageHours: hours => `${hours} saacadood ka hor`,
    ageDays: days => `${days} maalmood ka hor`,
    durationSeconds: seconds => `${seconds} ilbiriqsi`,
    durationMinutes: (minutes, seconds) => `${minutes} daqiiqo ${seconds} ilbiriqsi`,
    tokens: value => `${value} calaamado`
  },
  commandCenter: {
    close: 'Xir xarunta amar',
    paletteTitle: 'Qaabka Amar',
    back: 'Dhinaca',
    searchPlaceholder: 'Raadi wakhtiyayaasha, aragga, iyo ficillada',
    goTo: 'Tag',
    goToSession: 'Tag wakhtiyada',
    sectionEntries: {
      usage: {
        title: 'Qaybta faaiido',
        detail: 'Token, qiimo, iyo xirfad dhaqdhaqaaq'
      },
      sessions: {
        title: 'Qaabka Jawaalada',
        detail: 'Ka raadi, xidh, oo maamul Jawaalada'
      },
      system: {
        title: 'Panel-ka nidaamka',
        detail: 'Xaaladda geyateynta, tirakoobka, dib u bilaabid/cusboonaysiin'
      }
    },
    providerNavigate: 'Geesi',
    providerSessions: 'Dukumeentiyad',
    refresh: 'Cusboonaysi',
    refreshing: 'Cusboonaysi...',
    noResults: 'Natiijooyin kuwaan dhaafsan ma helin.',
    pinSession: 'Xooji dukumeentiya',
    unpinSession: 'Xoq dukumeentiya',
    exportSession: 'Soo saar dukumeentiya',
    deleteSession: 'Tirtir dukumeentiya',
    noSessions: 'Dukumeentiyad ma wali jirin.',
    gatewayRunning: 'Gidhka fariimaha waa orin yahay',
    gatewayStopped: 'Gidhka fariimaha waa joogsaday',
    restartGateway: 'Ka bilow gidhka',
    gatewayRestartFailed: 'Ka bilow gidhka waa ku guuldarreystay.',
    updateOpenAmer: 'Cusboonaysi OpenAmer',
    actionRunning: 'waa orin',
    actionDone: 'dhammaystiray',
    actionFailed: 'waa ku guuldarreystay',
    actionStartedWaiting: 'Waa la bilaabay ficil, sugaya xaaladda...',
    loadingStatus: 'Waa la soo dhaweynayaa...',
    recentLogs: 'Dokarada dhow',
    noLogs: 'Dokar ma wali la soo dhaweyn.',
    statSessions: 'Dukumeentiyad',
    statApiCalls: 'API wicitaanno',
    statTokens: 'Token gudaha/bax',
    statCost: 'Qiimaha la qiyaasiyey',
    loadingUsage: 'Faaiidada waa la soo dhaweynayaa...',
    retry: 'Dib u bilow',
    dailyTokens: 'Tokenada maalmeed',
    input: 'Gudaha',
    output: 'Bannaan',
    noDailyActivity: 'Ma jiro dhaqdhaqaaq maalmeed.',
    topModels: 'Modeledhii ugu sarreeya',
    noModelUsage: 'Wali ma jiro faaiidada modeled.',
    topSkills: 'Xirfadaha ugu sarreeya',
    noSkillActivity: 'Wali ma jiro dhaqdhaqaaq xirfad.',
    logFile: 'Faylka dokarada',
    logLevel: 'Heer',
    branches: 'Kursyo',
    commands: 'Amarrada',
    commandCenter: 'Xarunta Amarrada',
    appearance: 'Muuqaalka',
    settings: 'Istaahin',
    changeTheme: 'Beddel mawqafka',
    changeColorMode: 'Beddel habka midabka…',
    pets: {
      title: 'Xoolo',
      placeholder: 'Raadi xoolo…',
      loading: 'Gore gelinaya sawirrada petdex…',
      error: 'Ma gaadhi karin sawirrada petdex.',
      staleBackend: 'Fur fur OpenAmer si aad u isticmaasho xoolo — dhabaystaha wuxuu horay u jiray sifo kan.',
      empty: 'Ma jiro xoolo ku habboon.',
      turnOff: 'Jooji',
      turnOn: 'Fur',
      installed: 'La rakibay',
      generatedTag: 'La abuuray',
      adoptFailed: 'Ma awoodin inaad qaaddo xoolo kan.',
      toggleFailed: 'Ma awoodin inaad beddesho xoolo kan.',
      noneAvailable: 'Ma jiro xoolo la heli karo — dooro mid hoos kuugu qoran inaad ku rakibto.'
    },
    generatePet: {
      title: 'Abuuri xoolo',
      placeholder: 'Sharax xoolo si aad u abuuri lahayd…',
      promptHint: 'Qor sharaxaad, markaas riix Enter si aad u qorto afar qaab.',
      readyHint: 'Riix Enter si aad u qorto afar qaab ka soo jeeda sharaxaadahaaga.',
      generate: 'Abuuri',
      generating: 'Waxaa la abuurayaa…',
      retry: 'Isku day',
      hatch: 'Bilaab',
      spawning: 'Waxaa la abuurayaa…',
      hatching: 'Xooloaga waa la bilaabayaa…',
      hatchingSub: 'Waa la noolaysanayaa…',
      hatched: 'Waxay ku bilaabatay!',
      hatchComposing: 'Waa la isku darayaa…',
      hatchSaving: 'Wali waa ka dambeeya…',
      namePlaceholder: 'Magaca xooloaga',
      staleBackend: 'Cusboonaysi OpenAmer si aad u abuuri xoolo.',
      backgroundHint: 'Waxaad i silsilan kartaa tan — OpenAmer wuxuu idiin warramayaa marka uu dhammaystiro.',
      slowProviderHint: 'Tani waxay dardargeli kartaa dhowr daqiiqo',
      remix: 'Qaab kale',
      remixConfirmTitle: 'Ma qaab kale sameyneysaa tan?',
      remixConfirmBody:
        'Tani waxay abuurtaa qayb cusub oo qoraallo ah oo isticmahsata sidan bilow ah. Waxay qaadan kartaa dhowr daqiiqo.',
      genericError: 'Guul-dhismeed waa ka failtay — isku day oo mar kale ama dooro talo.',
      referenceImageTooLarge: 'Sawirka tixraaca waa mid weyn. Isticmaal mid ka yar 16 MB.',
      referenceImageInvalid: 'Ma awoodin inaan tixraaca sawirka akhriyo. Isku day sawir PNG, JPG, WebP, ama GIF.',
      adopt: 'Qaado',
      startOver: 'Bilaab',
      hatchRow: (_state, done, total) => `Sawir qaadista qaabka ${done} ee ${total}…`
    },
    installTheme: {
      title: 'Mowduuc soo saar…',
      pageTitle: 'Mowduuc soo saar',
      placeholder: 'Ka raadi VS Code Marketplace...',
      loading: 'Waxaan ka raadinaynaa Marketplace...',
      error: 'Ma awoodin inaan Marketplace gaadho.',
      empty: 'Mowduucyada ma la mid aha.',
      install: 'Sax',
      installing: 'Saxsanayaa...',
      installed: 'La soo roqay',
      installs: count => `${count} rakibaad`
    },
    settingsFields: 'Istaellada xubnaha',
    mcpServers: 'MCP-ka',
    archivedChats: 'Caaryada la kaydiyay',
    sections: {
      maintenance: 'Maareyn',
      sessions: 'Jawaal',
      system: 'Nidaam',
      usage: 'Isticmaalka'
    },
    sectionDescriptions: {
      maintenance: 'Baaritaan, dabar-goysyada, xirfadlayaasha, iyo xogta xusuusta',
      sessions: 'Ka raadi iyo maamul Jawaalada',
      system: 'Xaalad, tirakoobka, iyo ficilada nidaamka',
      usage: 'Token, qiimaha, iyo waxqabadka xirfaddu ayay ku taagnaatay waqtiga'
    },
    nav: {
      newChat: {
        title: 'Jawal cusub',
        detail: 'Bilaab jawal cusub'
      },
      settings: {
        title: 'Istaellada',
        detail: 'Habayn OpenAmer desktop'
      },
      skills: {
        title: 'Awoodda',
        detail: 'Xirfadaha, qalabka, iyo MCP-ka'
      },
      messaging: {
        title: 'Olole',
        detail: 'Samee Telegram, Slack, Discord, iyo waxyaabo kale'
      },
      artifacts: {
        title: 'Alaabooyin',
        detail: 'Ka eego wax soo saaray'
      }
    },
    logSearchPlaceholder: 'Bogsi tixraacyada log...',
    maintenance: {
      runOps: 'Diagnoosi',
      doctor: 'Fic dhakhtar',
      doctorDesc: 'Caafimaad baarista install, config, iyo providers',
      securityAudit: 'Amnibaar',
      securityAuditDesc: 'Baar config iyo skills settings khatar ah',
      backup: 'Samee backup',
      backupDesc: 'Zip config, memories, skills, iyo sessions',
      debugShare: 'Debug wadaag',
      debugShareDesc: 'Kor redacted war + logs, heso wadaag links (is-daleef in 6h)',
      debugShareRunning: 'Kor debug war...',
      debugShareLinks: 'Wadaag links',
      debugShareFailed: 'Debug wadaag ma guulay',
      copyLink: 'Nuqul link',
      linkCopied: 'Link waa la nuqulay',
      curator: 'Curator xirfad',
      curatorDesc: 'Dib u eegis xirfadaha agent-oo stalecreated',
      curatorPaused: 'Joog',
      curatorActive: 'Fic',
      curatorDisabled: 'Diid',
      curatorNeverRan: 'Mar marnaan',
      pause: 'Joog',
      resume: 'Kobci',
      runNow: 'Fic hadda',
      memoryData: 'Xogta xusuusta',
      memoryDataDesc: 'Dhisme xusuus fayl soo geliyey session kasta',
      builtinMemory: 'Dhisme',
      memoryFile: 'Xusuusta agent (MEMORY.md)',
      userFile: 'Profile isticmaal (USER.md)',
      empty: 'Biy',
      resetMemory: 'Reset xusuusta',
      resetUser: 'Laga celi profile',
      resetAll: 'Reset labadaba',
      resetFailed: 'Memory reset guul darro',
      curatorLastRun: when => `Markii ugu dambaysay ${when}`,
      memoryProvider: name => `Bixiyaha firfircoon: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Tirtir ${target}? Tani ma la soo celin karo.`,
      resetDone: files => `${files} waa la tirtiray.`,
      actionStarted: name => `${name} waa bilaabay — raadraacaya diiwaanka...`,
      actionFailed: name => `${name} ku guuldareystay bilaabista`,
      running: 'Socda…',
      viewLog: 'Diiwaanka ficilka'
    },
    startInBranch: branch => `Wadahadal cusub ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Fadhiyada firfircoon ${count}`,
    days: count => `${count} maalmood`,
    actualCost: cost => `dhabta ${cost}`,
    noUsage: period => `Ma jiraan isticmaalo ${period} maalmohadii ugu dambeeyay.`,
    actions: count => `${count} falal`
  },
  messaging: {
    states: {
      connecting: 'La xiriirayo',
      disabled: 'Mamnuuc',
      fatal: 'Khalad',
      gateway_stopped: 'Fariimuhu waa joogsaday',
      not_configured: 'Loo baahan yahay',
      pending_restart: 'Waa loo baahan yahay in la bilaabo',
      retrying: 'Isku dayo',
      startup_failed: 'Bilowga wuu ku guuldaraystay',
      connected: 'Ku xidhay'
    },
    unknown: 'Ma oga',
    hintPendingRestart: 'Bili ilaali gateway-ka baraha xaaladda si tanu u dhacdo.',
    hintGatewayStopped: 'Bili bilow gateway-ka baraha xaaladda si aad u xiriirto.',
    credentialsSet: 'Halbowleeyeyaal la qoray',
    needsSetup: 'Loo baahan yahay',
    gatewayStopped: 'Fariimuhu waa joogsaday',
    getCredentials: 'Halbowleeyeyaalada',
    openSetupGuide: 'Fur tilmaamaha qorista',
    required: 'Waa lagama maarmaan',
    recommended: 'Waa lagu talinayaa',
    noTokenNeeded:
      'Platform-kan ma u baahna token meeshaan. Isticmaal tilmaamaha qorista ee kore, markaas ku shidee hoose.',
    enabled: 'Waa la shideeyay',
    disabled: 'Mamnuuc',
    unsavedChanges: 'Isbeddelyo aan kaydin',
    saving: 'Wax kaydinayaa...',
    saveChanges: 'Kaydi isbeddellada',
    saved: 'Waa la kaydinayaa',
    replaceValue: 'Bedel valiinka hadda jirta',
    openDocs: 'Fur dukumeentiyada',
    restartToApply: 'Isbeddelkan wuxuu saameyn doonaa dabadeed dib u bilaabashada gateway-ka.',
    restartToReconnect: 'Halbowleeyaal cusub wuxuu saameyn doonaa dabadeed dib u bilaabashada gateway-ka.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token-ka bot-ka',
        help: 'Abuur bot @BotFather, markaas ku dur dur token-ka uu kuu siinayo.',
        placeholder: 'Ku dur dur token-ka Telegram bot-ka'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs-ka Telegram ee loo ogolaaday',
        help: 'Waa lagu talinayaa. IDs-ka tirooyinka ee kala soocan ee @userinfobot. Haddii kale, qof kasta wuu kula xiri karaa bot-kaaga.'
      },
      TELEGRAM_PROXY: {
        label: 'URL-ka proxy-ka',
        help: 'Waa lagama maarmaan kaliya shabakadaha Telegram loo xiray.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token-ka bot-ka',
        help: 'Abuur application-ka Discord Developer Portal, ku dar bot, markaas ku dur dur token-kiisa.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs-ka Discord ee loo ogolaaday',
        help: 'Waa lagu talinayaa. IDs-ka Discord ee kala soocan.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Qaabka jawaabta',
        help: 'Kowaad, dhammaan, ama baaf.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ogolow dhammaan isticmaalka Discord',
        help: 'Wax lagu hor tago. Marka run, qof kasta wuu bot-ka u diri karaa fariin toos ah iyada oo aan liiska ogolaanshaha lahayn.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID-ka kanalka guriga',
        help: 'Kanal kan bot-ku diroogayo fariimo hore (cron output, xusuus)'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Magaca kanalka guriga',
        help: 'Magaca kanalka guriga ee logs iyo status'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ogolow dhammaan isticmaalka iMessage',
        help: 'Marka run, kaalay liiska BlueBubbles ee ogolaanshaha'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ogolow dhammaan isticmaalka Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanal guri'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ogolow dhammaan isticmaalka QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanal guri ee QQ',
        help: 'Kanal ama kooxdii default ee soo dirta cron-ka'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Magaca kanalka guriga ee QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token-ka Slack ee bot-ka',
        help: 'Isticmaal token-ka bot-ka ee OAuth & Permissions ka dib markay ku rakibto app-ka Slack.',
        placeholder: 'Ku dheji token-ka Slack ee bot-ka'
      },
      SLACK_APP_TOKEN: {
        label: 'Token-ka Slack ee app-ka',
        help: 'Isticmaal token-ka app-level ee lagama maarmaanka u ah Socket Mode.',
        placeholder: 'Ku dheji token-ka Slack ee app-ka'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs-ka ogolaya',
        help: 'La taliyay. Slack user IDs-ka ay ku xiran tahay comma.'
      },
      MATTERMOST_URL: {
        label: 'URL-ka server-ka',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token-ka bot-ka'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User IDs-ka ogolaya',
        help: 'La taliyay. Mattermost user IDs-ka ay ku xiran tahay comma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL-ka homeserver-ka',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token-ka gelitaanka'
      },
      MATRIX_USER_ID: {
        label: 'ID-ka bot-ka',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user IDs-ka ogolaya',
        help: 'La taliyay. User IDs-ka @user:server format-ka.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL-ka Signal bridge-ka',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL-ka signal-cli REST bridge-ka ee firfircoon'
      },
      SIGNAL_ACCOUNT: {
        label: 'Lambarka taleefanka',
        help: 'Lambarka la diiwaangeliyay ee silsiladaada signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Isticmaalayaasha Signal ee ogolaaday',
        help: "La taliyay. Signal identifiers kala go'a leh."
      },
      WHATSAPP_ENABLED: {
        label: 'Kor WhatsApp bridge',
        help: 'Si otomaatig ah ayay u dhaxaysaa toggle-ka hoose. U dul qaadan ilaa aad taqaanid inaad u baahan tahay.'
      },
      WHATSAPP_MODE: {
        label: 'Habka bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Isticmaalayaasha WhatsApp ee ogolaaday',
        help: "La taliyay. Lambarka taleefanka ama WhatsApp IDs ee kala go'a leh."
      }
    },
    search: 'Raadi farriimaha…',
    loading: 'Ku soo dejinaya barnaamijyada farriimaha…',
    loadFailed: 'Ku soo dejinta barnaamijyada farriimaha waa fashil',
    advanced: count => `Sare (Advanced) (${count})`,
    clearField: key => `Nadiifi ${key}`,
    enableAria: name => `Sii ${name}`,
    disableAria: name => `Ka jooji ${name}`,
    platformEnabled: name => `${name} la daarey`,
    platformDisabled: name => `${name} la damiyey`,
    setupSaved: name => `${name} dejinta waa la kaydiyey`,
    keyCleared: key => `${key} la nadiifiyey`,
    setupUpdated: name => `${name} dejinta waa la cusboonaysiiyay.`,
    failedUpdate: name => `Kama cusbooneysiiyay ${name}`,
    failedSave: name => `Kama keydiyay ${name}`,
    failedClear: key => `Kama nadiifin ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Baar webhooks...',
    loading: 'Webhooks ayaa la gaarayaa...',
    loadFailed: 'Webhooks way soo dhaweyn.',
    hint: 'Isbeddelada subscription-ka hot-reload marka receiver-ku uu shaqeeyo. Subscription-ka aan firfircoonayn wuu diidi doonaa dhacdooyinka soo gasha.',
    empty: 'Wali ma jiro subscription-ka webhook.',
    disabledTitle: 'Webhook receiver-ka waa la joojiyay',
    disabledBody:
      'Webhooks waa platform-oodhigood u gaar ah. Awoodi halkan si aad u aqbalato HTTP events soo gasha; chat channels waa kaliya loo baahan yahay marka subscription uu u gudbo Telegram, Discord, Slack, ama channel kale.',
    enable: 'Kor webhooks',
    enabling: 'Koraysaa...',
    enableRow: 'Kor',
    disableRow: 'Jooji',
    delete: 'Tirtir',
    deleting: 'Tirtiraysaa...',
    deleted: 'Webhook waa la tirtiray',
    deleteTitle: 'Tirtir webhook',
    deleteDescPrefix: 'Kani wuxuu si joogto ah u tirtir doonaa',
    deleteDescSuffix: '. Tani lama soo celin karin.',
    newSubscription: 'Subscription cusub',
    restarting: 'Gateway-ka waa la dib u bilaabay...',
    restartNeeded:
      'Webhooks waa la awooday, laakiin gateway-ku wali wuxuu u baahan yahay dib u bilaabasho ka hor receiver-ku uu soo galo.',
    restartGateway: 'Dib u bilaab gateway',
    restartingGateway: 'Dib u bilaabayaa...',
    enabledRestarting: 'Webhooks waa la awooday; gateway-ka waa la dib u bilaabayaa...',
    all: '(dhamaan)',
    deliverOnly: 'Kaliya u qaybi',
    createdTitle: 'Subscription waa la sameeyay',
    createdSecretHint: 'Xogta sirta hadda — waa kaliya lagu muuqan doonaa hal mar.',
    webhookUrl: 'URL-ka webhook',
    secretOnce: 'Sirta (hal mar lagu muuqan)',
    done: 'Dhammaystir',
    fieldName: 'Magac',
    fieldNamePlaceholder: 'tusaale. github-push',
    fieldDescription: 'Sharaxaad',
    fieldDescriptionPlaceholder: 'Waxa webhook-ku sameeyo (ikhtiyaar ah)',
    fieldEvents: 'Dhacdooyin',
    fieldEventsPlaceholder: 'Kala-saar comma ah, ka dhimo dhammaan',
    fieldSkills: 'Xirfadlada',
    fieldSkillsPlaceholder: 'Magacyada xirfadlada (comma kala-saar ah, ikhtiyaar ah)',
    fieldDeliver: 'Gudbi',
    fieldDeliverOnly: 'Kaliya qaybta gudbinta',
    fieldPrompt: 'Barnaamij',
    fieldPromptPlaceholder: 'Talooyin loogu talagalay agent marka webhook-ku shaqeeyo (ikhtiyaar ah)',
    nameRequired: 'Magac lagama maarmaan',
    create: 'Abuur',
    creating: 'Aburayaa...',
    created: 'La abuuray',
    copy: 'Nuqul',
    deliverOptions: {
      log: 'Diiwaangeli',
      email: 'Iimayl',
      github_comment: 'Falada GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Isdiiwaangelinta (${count})`,
    enabled: (name: string) => `La hawlgeliyay: "${name}"`,
    disabled: (name: string) => `La joojiyay: "${name}"`,
    deleteFailed: (name: string) => `Kama tirtiray "${name}"`,
    toggleFailed: (name: string) => `Kama cusbooneysiiyay "${name}"`,
    restartFailed: (detail: string) => `Dib u bilaabista Gateway-ga way fashilantay${detail}`,
    createFailed: (detail: string) => `Kama abuuri ${detail}`
  },
  profiles: {
    renameMenu: 'Magaca beddel…',
    editSoul: 'SOUL.md wax ka beddel…',
    copySetup: 'Nuqul rasmiga ah',
    copying: 'Nuqulayaa...',
    modelLabel: 'Modeel',
    skillsLabel: 'Xirfad',
    notSet: 'Ma beegnay',
    soulDesc: 'Nidaha nidaamka iyo tilmaamaha shakhsiyadda ee lagu buuxiyay profeeshanka.',
    soulOptional: 'Ikhtiyaar',
    soulPlaceholderCloned: 'Duuban',
    soulPlaceholderEmpty: 'Madhan',
    unsavedChanges: 'Isbeddel aan kaydin',
    loadingSoul: 'SOUL.md waa la duulayaa...',
    emptySoul: 'SOUL.md madhan — bilow qoraalka shakhsiyadda...',
    saving: 'Kaydinayaa...',
    saveSoul: 'Kaydi SOUL.md',
    deleteTitle: 'Lagu xiriiro?',
    deleteDescPrefix: 'Tani waxay xir doontaa',
    deleteDescMid: 'oo ka saaraysa',
    deleteDescSuffix: 'qol. Tani lama soo celin karin.',
    deleting: 'Xirayaa...',
    createDesc: 'Profiilada waa deegaan OpenAmer kala duwan: config, xirfado, iyo SOUL.md kala garaban.',
    nameLabel: 'Magac',
    cloneFrom: 'Duub ka',
    cloneFromNone: 'Midna (madhan)',
    cloneFromDesc: 'Config, xirfado, iyo SOUL.md ka profile asalka ah la doortay waxay nuugtaa.',
    cloneFromDefault: 'Duub ka caadiga ah',
    cloneFromDefaultDesc: 'Nuqul config, xirfado, iyo SOUL.md ka profile caadiga ah ee adiga.',
    nameRequired: 'Magaca waa lagama maarmaan.',
    creating: 'Abaya...',
    createAction: 'Samee profile',
    renameTitle: 'Bedel profile',
    renameDescPrefix: 'Renaming wuxuu cusboonaysiinayaa profile directory iyo scripts wrapper kasta oo in',
    renameDescSuffix: '.',
    newNameLabel: 'Magac cusub',
    renaming: 'Bedelista...',
    created: 'Profiil la sameeyay',
    renamed: 'Profiil la beddelay',
    deleted: 'Profiil la xiray',
    setupCopied: 'Command-ka setup waa la nuqulayay',
    soulSaved: 'SOUL.md waa la kaydiyey',
    failedLoad: 'Guuldarro ayay ka timi daawo profiles',
    failedDelete: 'Guuldarro ayay ka timi tirtirka profile',
    failedCopy: 'Guuldarro ayay ka timi koobida qorshaha',
    failedLoadSoul: 'Guuldarro ayay ka timi daawo SOUL.md',
    failedSaveSoul: 'Guuldarro ayay ka timi kaydinta SOUL.md',
    failedCreate: 'Guuldarro ayay ka timi abuurista profile',
    failedRename: 'Guuldarro ayay ka timi magaca beddelka profile',
    close: 'Xidh bakooyin',
    nameHint: 'Xarfaha hoose, tirooyinka, xariiqyada nuska ah, iyo xarfo dhexda. Waa inay bilaabataa xaraf ama tiro.',
    title: 'Bakooyin',
    search: 'Raadi bakooyin...',
    loading: 'La soo dheegayaa bakooyin...',
    newProfile: 'Bako cusub',
    allProfiles: 'Dhammaan bakooyin',
    showAllProfiles: 'Muuji dhammaan bakooyin',
    manageProfiles: 'Maaree bakooyin…',
    color: 'Midab…',
    autoColor: 'Si otomaatig ah',
    noProfiles: 'Wali ma jiro bako.',
    selectPrompt: 'Dooro bako si aad u aragto faahfaahintiisa.',
    refresh: 'Cusbooneeji bakooyin',
    refreshing: 'Cusbooneejiya bakooyin',
    default: 'bilaash',
    env: 'deegaan',
    defaultBadge: 'Bilaash',
    rename: 'Magaca beddel',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `U beddel ${name}`,
    actionsFor: name => `Ficilada ${name}`,
    colorFor: name => `Midabka ${name}`,
    setColor: color => `Deji midabka ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Tilmaanta nidaamka / shakhsiyadda profile-kan.
Ka tag madhan si aad u sii haysato ${mode} caadiga ah.`,
    invalidName: hint => `Magac khaldan. ${hint}`
  },
  cron: {
    close: 'Xir cron',
    title: 'Shaqooyin la qorsheeyay',
    search: 'Ka raadi shaqooyinka cron...',
    loading: 'Waa la daawiyaa shaqooyinka cron...',
    states: {
      enabled: 'la ogol yimid',
      scheduled: 'la qorsheeyay',
      running: 'ku socda',
      paused: 'joogteeyay',
      disabled: 'la joojiyay',
      error: 'khalad',
      completed: 'waxaa la dhammeeyay'
    },
    deliveryLabels: {
      local: 'Kan desktop',
      email: 'Iimayl',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Maalin kasta',
      weekdays: 'Maalmaha todobaadka',
      weekly: 'Todobaad kasta',
      monthly: 'Bisha kasta',
      hourly: 'Saacad kasta',
      'every-15-minutes': 'Dib ugu 15 daqiiqo',
      custom: 'Heshiis'
    },
    scheduleHints: {
      daily: 'Maalin kasta ee 9:00 AM',
      weekdays: 'Isniin ilaa Jimcaha ee 9:00 AM',
      weekly: 'Isniin kasta ee 9:00 AM',
      monthly: 'Maalinta koowaad ee bisha kasta ee 9:00 AM',
      hourly: 'Dhinaca sare ee saacad kasta',
      'every-15-minutes': 'Dib ugu 15 daqiiqo',
      custom: 'Cron syntax ama luqol dabiici ah'
    },
    days: {
      '0': 'Itu',
      '1': 'Isniin',
      '2': 'Talaado',
      '3': 'Arbaco',
      '4': 'Khamiis',
      '5': 'Jimco',
      '6': 'Sabti',
      '7': 'Axad'
    },
    failedSave: 'Guul darroon in la kaydiyo cron job',
    editTitle: 'Tafatir cron job',
    createTitle: 'Cron job cusub',
    editDesc: 'Cusbooneeji jadwalka, prompt-ka, ama gaadhsiinta. Isbeddelada waxay ku dhacdaa wakhtiga xiga.',
    createDesc:
      "Jadwal prompt si otomaatig ah u dhaqaaq. Isticmaal cron syntax ama weedh dabiici ah sida 'saacad kasta' ama 'mar kasta 15 daqiiqo'.",
    nameLabel: 'Magac',
    namePlaceholder: 'Warbixinta subax',
    promptLabel: 'Dhiirigelinta',
    promptPlaceholder: 'Soo koobow dara wadaha Slack-ka aan akhriyin oo ii email 5-ka ugu sarreeya...',
    frequencyLabel: 'Marxalad',
    deliverLabel: 'Gaadhsi',
    deliverNeedsHomeChannel: 'Hore samee channel-ka guriga',
    modelLabel: 'Nooc',
    modelDefault: 'Habayn (modelka guud)',
    customScheduleLabel: 'Jadwal gaar ah',
    customPlaceholder: '0 9 * * * ama maalmaha xoreyo 9am',
    customHint: "Cron expression, ama weedho sida 'saacad kasta' ama 'maalmaha xoreyo 9am'.",
    optional: 'Ikhtiyaar ah',
    promptRequired: 'Dhiirigelinta waa lagama maarmaan.',
    promptScheduleRequired: 'Dhiirigelinta iyo jadwalka waa lagama maarmaan.',
    scheduleRequired: 'Jadwalka waa lagama maarmaan.',
    scriptOnlyEditHint: 'Shaqo script-ka kaliya (ma jiro AI prompt). Job id:',
    saveChanges: 'Kaydi isbeddelada',
    createAction: 'Samee cron',
    tabs: {
      jobs: 'Shaqooyin',
      blueprints: 'Qorsheyo'
    },
    blueprints: {
      tab: 'Qorsheyo',
      startFrom: 'Ka bilaab',
      custom: 'Gaar ah',
      subtitle: 'Automations oo diyaar qaadasho',
      dialogDesc: 'Buuxi faahfaahinta oo jadwal.',
      scheduleIt: 'Jadwal.',
      scheduling: 'Jadwaleyn...',
      scheduled: 'Qorshe waa la jadwaday',
      loading: 'Wada qaad qorsheyo...',
      failedLoad: 'La guul darroon wada qaadista qorsheyo',
      emptyTitle: 'Qorsheyo ma haysto',
      emptyDesc: 'Qorsheyo automation ma haysto backend-kan.'
    },
    topOfHour: 'Dhawaqa ugu sarreeya saacad kasta',
    newCron: 'Cron cusub',
    emptyDescNew:
      'Heshi la qorsheeyo in la dhageysto cron. OpenAmer wuxuu ku dhamaystir doonaa natiijada meesha aad doortay.',
    emptyDescSearch: 'Isku day weysoogel oo raad raadin.',
    emptyTitleNew: 'Wali ma jiro shaqooyin la qorsheeyay',
    emptyTitleSearch: 'Maar gelin',
    last: 'Ugu dambeeyey:',
    next: 'Xiga:',
    noRuns: 'Wali ma dhacin',
    manage: 'Maaree',
    showRuns: 'Muuji dhacdooyinka',
    hideRuns: 'Qari dhacdooyinka',
    runHistory: 'Taariikhda dhacdooyinka',
    actionsTitle: 'Falcelinta cron',
    resume: 'Kobci cron',
    pause: 'Joji cron',
    resumeTitle: 'Sii wad',
    pauseTitle: 'Joji',
    triggerNow: 'Fic abid',
    edit: 'Tafatir cron',
    deleteTitle: 'Cron job la tirtir?',
    deleteDescPrefix: 'Tani waxay meesha ka saari doontaa',
    deleteDescSuffix: 'si joogto ah. Waxay joojin doontaa markiiba.',
    deleting: 'La tirtirayo...',
    resumed: 'Cron siiday',
    paused: 'Cron jojiyay',
    triggered: 'Cron la ficiyey',
    deleted: 'Cron la tirtiray',
    created: 'Cron la sameeyay',
    updated: 'Cron la cusboonaysiiyay',
    failedLoad: 'Waxay ka falceliyeen in la soo qoro cron jobs',
    failedUpdate: 'Waxay ka falceliyeen in la cusboonaysiiyo cron job',
    failedTrigger: 'Waxay ka falceliyeen in la ficiyo cron job',
    failedDelete: 'Waxay ka falceliyeen in la tirtiro cron job',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `maalin ${value}`,
    everyDayAt: time => `Maalin kasta ${time}`,
    weekdaysAt: time => `Maalmaha shaqada ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} kasta ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bil kasta maalinta ${dayOfMonth} ${time}`,
    everyHourAt: minute => `Saacad kasta :${minute}`,
    actionsFor: title => `Ficilada ${title}`,
    runOk: 'Hagaag',
    runFailed: 'Guuldarraystay'
  },
  artifacts: {
    refreshing: 'Cusboonaysiinta',
    indexing: 'Xifdinta wax soo saarka seshooyinka dhow',
    tabAll: 'Dhamaan',
    tabImages: 'Sawirada',
    tabFiles: 'Fayilada',
    tabLinks: 'Xiriirada',
    noArtifactsTitle: 'Ma wax soo saarayn',
    noArtifactsDesc:
      'Sawirada iyo faayilada la soo saaray ayaa halkan ku soo bixi doonaan marka seshooyinka soo saaraan.',
    failedLoad: 'Wax soo saarku wuu ku guuldareysay wada qaladin',
    openFailed: 'Furashada waa ku guuldareysay',
    itemsImage: 'sawirada',
    itemsLink: 'xiriirada',
    itemsFile: 'fayilada',
    itemsGeneric: 'Alaab',
    zero: '0',
    colTitleLink: 'Cinwaanka xiriirka',
    colTitleFile: 'Magac',
    colTitleDefault: 'Cinwaan / Magac',
    colLocationLink: 'URL',
    colLocationFile: 'Jid',
    colLocationDefault: 'Goob',
    colSession: 'Sesho',
    kindImage: 'sawir',
    kindFile: 'fayil',
    kindLink: 'xiriir',
    chat: 'Dood',
    copyUrl: 'Nuqul URL',
    copyPath: 'Nuqul jidka',
    search: 'Raadi alaab...',
    refresh: 'Cusbooneeji alaabta',
    rangeOf: (start, end, total) => `${start}-${end} ee ${total}`,
    goToPage: (itemLabel, page) => `Tag bogga ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesho cusub',
      skills: 'Awoodo',
      messaging: 'Olole',
      artifacts: 'Wax soo saar'
    },
    searchAria: 'Raadi seshooyinka',
    searchPlaceholder: 'Raadi seshooyinka…',
    clearSearch: 'Nadiif',
    results: 'Natiijooyin',
    pinned: 'Xiray',
    sessions: 'Seshooyin',
    cronJobs: 'Hawlaha Cron',
    groupAriaGrouped: 'Session-ku u muuji hal qayb',
    groupAriaUngrouped: 'Kooxo xogta oo goobta shaqada ku kala saar',
    showProjects: 'Muuji mashaariijada',
    showSessions: 'Muuji xogta',
    groupTitleGrouped: 'Kala saar xogta',
    groupTitleUngrouped: 'Kooxo xogta oo goobta shaqada ku kala saar',
    allPinned: 'Wixii halkan waa xiran. Xid wicitaanka si ay dib u dhac muujiso.',
    shiftClickHint: 'Shift-click wicitaan si aad u xirto',
    noWorkspace: 'Ma goob shaqo',
    noProject: 'Ma mashaarijo',
    projectEmpty: 'Wali xogta ma jirto',
    noSessions: 'Wali xogta ma jirto',
    projects: {
      sectionLabel: 'Mashaariijada',
      newButton: 'Mashaarijo cusub',
      createTitle: 'Mashaarijo cusub',
      createDesc: 'Magac goob shaqo iyo inaad ku daro mid ama in ka badan laabato.',
      renameTitle: 'Magaca cusub mashaarijada',
      addFolderTitle: 'Laab ku dar',
      namePlaceholder: 'Tusaale. Skunkworks',
      foldersLabel: 'Laab',
      ideaLabel: 'Fikrad',
      ideaPlaceholder: 'Maxay mashaarihan ku saabsan? (IDEA.md lagaa kaydiyaa)',
      ideaGenerate: 'Abuur fikrad',
      ideaGenerating: 'Gawaarida…',
      ideaShuffle: 'Qaabooji qaabab',
      noFolders: 'Wali laab lama darin',
      addFolder: 'Laab ku dar',
      primaryBadge: 'Asal',
      removeFolder: 'Tirtir',
      create: 'Abuur',
      menu: 'Ficilada mashaarijada',
      menuRename: 'Magaca cusub',
      menuAppearance: 'Muuqaalka',
      noColor: 'Midab ma jiro',
      menuAddFolder: 'Laab ku dar',
      menuSetActive: 'Deji firfircoon',
      menuDelete: 'Tirtir',
      reveal: 'Muuj laab',
      copyPath: 'Nuqul meesha',
      removeFromSidebar: 'Pari bidix',
      createFailed: 'Ma awoodin in mashaarijada la abuuro',
      staleBackend:
        "Cusboonaysiin backend OpenAmer si uu u abuuro mashaarijo — backendkeeda waa da' weyn in ka badan app-kan desktop (Settings → Updates → Backend).",
      deleteConfirm:
        'Tani waxay tuurtaa mashaarijka la keydiyay OpenAmer. Filaadyada, git repos, iyo worktrees ma badalaan.',
      startWork: 'Worktree cusub',
      newWorktreeTitle: 'Worktree cusub',
      newWorktreeDesc: 'Magaca u qor branch-ka ee shaygan.',
      branchPlaceholder: 'Tusaale. my-feature',
      baseBranchPlaceholder: 'Raadi shabakadaha…',
      baseBranchNone: 'Lama helin shabakado',
      startWorkFailed: 'Ma awoodin in la abuuro worktree',
      convertBranch: 'Badal branch…',
      convertBranchTitle: 'Badal branch',
      convertBranchDesc: 'Fur shabakadaha la dejiyay, ama abuuri worktree branch xore.',
      convertBranchPlaceholder: 'Raadi shabakadaha…',
      convertBranchInstead: 'Badal branch jira',
      branchOpenExisting: 'fur',
      branchSwitchHome: 'Beddel guriga',
      branchCreateWorktree: 'worktree cusub',
      branchesLoading: 'Waa la soo gelinayaa shabakadaha…',
      noBranches: 'Lama helin shabakado',
      removeWorktree: 'Tuur worktree',
      removeWorktreeFailed: 'Ma awoodin in la tuuro worktree (isbeddel yaray?).',
      removeWorktreeConfirm:
        'Tuur oo ka saar git (waxay tuuraysaa folder-ka worktree; branch-ku wuu joogaa), ama u dhowi sidebar oo u dhaqaaq worktree disk-ka.',
      removeWorktreeDirty:
        'Shaygan worktree wuxuu leeyahay isbeddel yaray. Tuur si adag (tuur iyadoo waxay tuuraysaa?), ama u dhowi lane oo u dhaqaaq disk-ka.',
      forceRemove: 'Tuur si adag',
      back: 'Mashaarijada oo dhan',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Fur ${label}`,
      reorder: label => `Dib u habee ${label}`,
      toggle: label => `Daar/dami ${label} fadhiyada`
    },
    row: {
      sessionRunning: 'Saxiq socota',
      needsInput: 'Waxaad u baahan tahay',
      waitingForAnswer: 'Sugaya jawaabtaada',
      finishedUnread: 'Dhamaaday — aan akhriyin',
      backgroundRunning: 'Hawlgallo hoose socota',
      renamed: 'La magacaabay',
      renameFailed: 'Magacaabinimadu waa khalad',
      renameTitle: 'Magacaab saxiq',
      renameDesc: 'Sii naqshadeyn cinwaanka hadalka. Buru dheeraad u fur.',
      untitledPlaceholder: 'Saxiq aan cinwaan lahayn',
      ageNow: 'hadda',
      pin: 'Xir',
      unpin: 'Xiro',
      copyId: 'Koobi ID',
      export: 'Soo deji',
      branchFrom: 'Shabakad',
      rename: 'Magaca cusub',
      archive: 'Kaydi',
      newWindow: 'Fayad cusub',
      hideTabBar: 'Qari tabbar',
      openInNewTab: 'Fur tab cusub',
      openInSplit: 'Fur qayb',
      copyIdFailed: 'Ma awoodin in la koobi ID session-ka',
      sessionActions: 'Falalka session',
      actionsFor: title => `Ficillo loogu talagalay ${title}`,
      handoffOrigin: platform => `Laga soo wareejiyay ${platform}`,
      ownedByProfile: profile => `Muuqaal: ${profile}`,
      untitledChat: id => `Wadahadal ${id}`,
      ageDay: 'maalin',
      ageHour: 'saacad',
      ageMin: 'daqiiqad'
    },
    dateDivider: {
      today: 'Maalinta hore',
      yesterday: 'Beryahan',
      thisWeek: 'Wax yar oo usbuuca',
      lastWeek: 'Usbuuc hore',
      thisMonth: 'Bisha hore'
    },
    loading: 'Waa la soo gelinayaa…',
    loadMore: 'Shub in ka badan',
    noMatch: query => `Fadhiyo lama helin oo u dhigma “${query}”.`,
    newSessionIn: label => `Fadhi cusub gudaha ${label}`,
    showMoreIn: (count, label) => `Muuji ${count} dheeraad ah gudaha ${label}`,
    loadCount: step => `Soo rar ${step} dheeraad ah`
  },
  composer: {
    message: 'Fariin',
    placeholderStarting: 'Bilaab OpenAmer...',
    placeholderReconnecting: 'La xiriirayo OpenAmer…',
    placeholderFollowUp: 'Dir follada',
    startVoice: 'Bilaab wicitaan cod',
    queueMessage: 'Nidaami fariin',
    steer: 'Hogaami currunka hadda',
    stop: 'Joog',
    send: 'Dir',
    speaking: 'Hadlayaa',
    transcribing: 'Qoraalaysa',
    thinking: 'Fikiraya',
    muted: 'Aamusan',
    listening: 'Dhageysa',
    muteMic: 'Aamusa mikriska',
    unmuteMic: 'Bilaayso micriska',
    stopListening: 'Joog dhageysi iyo dir',
    stopShort: 'Joog',
    endConversation: 'Jooji wicitaan cod',
    endShort: 'Jooji',
    stopDictation: 'Joog wax-qorista',
    transcribingDictation: 'Qorista codsiga',
    voiceDictation: 'Hadalka codsiga',
    speakReplies: 'Akhri jawaabaha',
    stopSpeakingReplies: 'Jooji akhrinta jawaabaha',
    lookupLoading: 'Gadana…',
    lookupNoMatches: 'Lamana helin.',
    lookupTry: 'Isku day',
    lookupOr: 'ama',
    commonCommands: 'Amarrada caadiga ah',
    hotkeys: 'Fadhigaadaha',
    helpFooter: 'Furaya panelka oo dhan · backspace wuu diidi karaa',
    commandDescs: {
      '/help': 'Liiska oo dhan ee amarrada + fadhigaadaha',
      '/clear': 'Bilow wada hadal cusub',
      '/resume': 'Sii wad wada hadal hore',
      '/details': 'Xakamee heerka faahfaahinta',
      '/copy': 'Nuqul xulasho ama dhiibta ugu dambeysay',
      '/quit': 'Ka bax OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'Tixraac fayl, kalaad, urls, git',
      'composer.slash': 'Liiska amarrada /',
      'composer.help': 'Kani caawinaad degdeg ah (Delete si aad u dismiss)',
      'composer.sendNewline': 'Dirso · Shift+Enter for newline',
      'composer.sendQueued': 'Dirso qaybta xiga ee hoggansan',
      'keybinds.openPanel': 'Dhammaan fadhigaadaha jadwalka',
      'composer.cancel': 'Xir popover · jooji run',
      'composer.history': 'Waree popover / taariikh'
    },
    attachUrlTitle: 'Ku lifaaq URL',
    attachUrlDesc: 'OpenAmer waxay soo qaadan doontaa bogga oo ku daraysa macnaha turn-kan.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ku jiri URL-ka oo dhan, tusaale ahaan',
    attach: 'Ku lifaaq',
    attachmentOnly: 'Turn ku lifaaq ah',
    emptyTurn: 'Turn madhan',
    editingInComposer: 'Qaabin in composer',
    editingQueuedInComposer: 'Qaabin turn hoggansan in composer',
    queueEdit: 'Tafatir',
    queueSendNext: 'Xiga',
    queueSend: 'Dirso',
    queueDelete: 'Tirtir',
    queueResume: 'Sii wad',
    queueResumeTip: 'Joogteeyay Stop — sii wad dirinta turn-ka hoggansan',
    queueStuckTitle: 'Fariin la hogaaminayay ma soo dirin',
    queueStuckBody:
      'Wakhtigii la hogaaminayay wuxuu mar kale diiday inuu soo diro. Wali waa kala saarinta — isku day inaad mar soo dirto.',
    previewUnavailable: 'Muuqal ma heli karo',
    dictating: 'Qaacid',
    preparingAudio: 'Diyaarinta codka',
    speakingResponse: 'Jawaabta hadla',
    readingAloud: 'Akhris qira',
    themeSuggestions: 'Talooyin mawduucyo',
    noMatchingThemes: 'Mawduuc aan la ogaan karin.',
    themeTryPre: 'Isku day',
    themeTryPost: '.',
    attachLabel: 'Xir',
    files: 'Faylada…',
    folder: 'Kursi…',
    images: 'Sawirada…',
    pasteImage: 'Ku duub sawir',
    promptSnippets: 'Tusaalooyin qaab…',
    tipPre: 'Talo: qor',
    tipPost: 'si aad faylada ku xusho.',
    snippetsTitle: 'Tusaalooyin qaab',
    snippetsDesc: 'Dooro qaab hore si aad u shubto qoraalka.',
    dropFiles: 'Riix fayl si aad u xidho',
    dropSession: 'Riix si aad u xirto hadalkan',
    snippets: {
      codeReview: {
        label: 'Dib-u-eegis',
        description: 'Hubi isbeddelka hadda jirta si loo helo dhicis, xataa aan la hadlin, iyo imtixaan maqan.',
        text: 'Fadlan dib u eegis iskani si loo helo burooyin, dhicis, iyo imtixaan maqan.'
      },
      implementationPlan: {
        label: 'Qorshe hirgelin',
        description: 'Qor habka ka hor intaadan code taabanin si diffagu u hadho.',
        text: 'Fadlan samee qorshe hirgelin kooban ka hor intaadan code beddelin.'
      },
      explainThis: {
        label: 'Sharax tan',
        description: 'Maraaruj code xulashan sida ay u shaqaynayso oo ku xir faylaha muhiimka ah.',
        text: 'Fadlan sharax sida tan u shaqaynayso oo ii caddee faylaha muhiimka ah.'
      }
    },
    wakingProfile: profile => `Soo toosasho ${profile}…`,
    newSessionPlaceholders: [
      'Maxaan dhisaynaa?',
      'OpenAmer sii hawl',
      'Maxaa maskaxdaada ku jira?',
      'Qeex waxa aad u baahan tahay',
      'Maxaan wax ka qabannaa?',
      'Wax kasta weydii',
      'Ku bilow yool'
    ],
    followUpPlaceholders: [
      'Dir fariin dabagal',
      'Ku dar xog dheeraad ah',
      'Sifee codsiga',
      'Maxaa xiga?',
      'Sii wad',
      'Sii fogee',
      'Hagaaji ama sii wad'
    ],
    queued: count => `${count} Safka ku jira`,
    queuedPaused: count => `${count} Safka ku jira — la hakiyay`,
    attachments: count => `${count} lifaaq${count === 1 ? '' : 's'}`,
    previewLabel: label => `Horudhac ${label}`,
    couldNotPreview: label => `Lama horudhaci karin ${label}`,
    removeAttachment: label => `Ka saar ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Shaybaarka tilmaamaha',
      description: 'Raadi, baadh mawduuca, ama keydi tilmaamahaaga.',
      searchPlaceholder: 'Raadi tilmaamo',
      saved: 'Tilmaamo la keydiyay',
      savedEmpty: 'Weli ma jiraan tilmaamo la keydiyay',
      topicsTitle: 'Mawduucyo',
      showLess: 'Muuji wax yar',
      showMore: 'Muuji wax badan',
      filterAll: 'Dhammaan',
      filterCore: 'OpenAmer',
      filterOwn: 'Kayga',
      empty: 'Ma jiro tilmaam u dhigma',
      emptyHint: 'Dooro mawduuc kale ama nadiifi raadinta.',
      newPrompt: 'Tilmaam cusub',
      newPromptTitle: 'Cinwaan',
      newPromptBody: 'Qoraalka tilmaamka oo leh [meelo bannaan]',
      savePrompt: 'Keydi tilmaamka',
      cancelPrompt: 'Jooji',
      bookmark: 'Calaamadee tilmaamka',
      unsavePrompt: 'Ka saar calaamadda',
      removePrompt: 'Tirtir tilmaamka',
      suggestedByCore: 'Waxaa soo jeediyay OpenAmer',
      createdByYou: 'Adigaa abuuray',
      insertHint: 'tilmaam la doorto wuxuu geliyaa sanduuqa qoraalka',
      topics: {
        analyze: 'Falanqee',
        ask: 'Weydii',
        assist: 'Caawi',
        followUp: 'Raaco',
        code: 'Kood',
        create: 'Samee',
        edit: 'Hagaaji',
        learn: 'Baro',
        optimize: 'Wanaaji',
        personalize: 'U shaqee',
        prepare: 'Diyaar',
        troubleshoot: 'Xal dhibi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Isbarbardhig falanqaynta AI-ka iyo falanqaynta gacanta ee [purpose]: xoogagga, dhibco aan la arki karin, iyo habka guu wanaagsan ee xaalad kasta.',
          title: 'Isbarbardhig AI-ka iyo falanqaynta gacanta'
        },
        'compare-options': {
          body: 'Liis faafo iyo faafo dhexe ee [Option A] iyo [Option B] ee [project] isku xigaan criteria, kadibna kula talin mid mid oo sababta la sheegay.',
          title: 'Miisaan doorashooyinka A iyo B'
        },
        'compare-history': {
          body: 'Isbarbardhig sida [projects or approaches] u uu yimid muddada [time range] oo soo saar casharka hadda ee weli khuseeya.',
          title: 'Isbarbardhig waxqabadkii hore'
        },
        'summarize-differences': {
          body: 'Soo koobid farqiga muhiim ee [tool 1] iyo [tool 2] ee [use case] miis ah: awood, kharasho, shaqo, khatar.',
          title: 'Soo koobid farqiga qalabka'
        },
        'root-cause': {
          body: 'Falanqey [symptom] oo ka sooco sababta asaalka ah iyo cawaaqibka. Hypothesis kasta, magacaab hubinta joojinta uu ka burin lahaa.',
          title: 'Ka sooco sababta iyo astaanta'
        },
        'measure-claim': {
          body: 'Waxaan sheegay [claim]. Qeex cabbirka saxda ah ee doodi la xaqiijin ama loo been-deeyo, kadibna samee oo sheeg tiro.',
          title: 'Cabbir ka dhig claim'
        },
        'clarify-scope': {
          body: "Ka horree dhammaan [task], i weydii shan su'aalood oo jawaabtoodu ugu dhaqso badan uu beddeliyo qaab dhismeedka.",
          title: 'Caddayn ka hor dhismeedka'
        },
        'challenge-assumptions': {
          body: 'Liis suurtiigin dhammaan eel-sheegimista qorshahaan wuxuu ka qaado [area]. Calaamadi kuwa la xaqiijiyay iyo kuwa aan la malayn.',
          title: 'Muuji eel-sheegimista qarsoon'
        },
        'whats-missing': {
          body: 'Maxaa ma uusan qaadan si loo yidhaado [goal] waa dhammaatay? Magacaab nuqullooyinka cad, imtixaannada, dukumiintiga iyo fududaynta khaladka si gooni gooni ah.',
          title: 'Maxaa hadda weli ma uusan qaadan'
        },
        'decision-record': {
          body: "Qor diiwaan gaaban oo go'aanka [decision]: xaaladda, doorashooyinka la tixraacay, doorashada, cawaaqibaha, iyo waxa ka beddeli doona.",
          title: "Qor diiwaan go'aan"
        },
        'second-opinion': {
          body: 'U ekaal dib u eegis qarsoon oo [plan or code]. Halkee aad malayn laagaa inuu markii hore u jabi doono, oo waa tay ah ilaalinada ugu jaban?',
          title: 'Hel fikrad labaad'
        },
        'plan-my-day': {
          body: 'Kala sooji shaqada oo weli qoran mashruccan saar muuqda, oo ka dooro saddexda shay ee aan maanta wataanno, sabab kasta.',
          title: 'Qorsheey maalintay'
        },
        'summarize-thread': {
          body: "Soo koob wada hadalkan: go'aammada la sameeyay, su'aalooyinka weli qoran, iyo waxa xiga. Ka kooban 150 eray.",
          title: 'Soo koob wada silsayda'
        },
        'draft-reply': {
          body: 'Qor jawaab [message] oo ku qoran codkay: gaaban, xaqiiqo ku salaysan, oo aan wax la sheegin. Magacaab shayga aan weli ka baahan yahay.',
          title: 'Qor jawaab'
        },
        checklist: {
          body: "U beddel [goal] liis hubo oo kala horreysan, oo kasta ha lagu xaqiijiyay, si aan waxba loo sheegi karin dhammaan iyadoo cad la'aan.",
          title: 'U beddel tani liis hubo'
        },
        'meeting-notes': {
          body: "U beddel qoraalladani shaqooyin leh mas'uul iyo talla-tad, kadibna liis garee waxa weli aan go'aan la gaarin.",
          title: 'Qoraallada u beddel shaqooyin'
        },
        'resume-work': {
          body: 'Akhriso xaaladda hadda ee mashruccan, oo si sax ah u sheeg halka aan ku joojey, waxa la xaqiijiyay, iyo talla-tadka xiga ee keliya.',
          title: 'Sii wad halka aan ku joojey'
        },
        'find-open-todos': {
          body: 'Raadi mashruccan TODO, FIXME iyo koodh dhalf-dhammaan, kadibna kala sooji x riskhadda haddaan la xageeyo.',
          title: 'Hel dhammaan oo qabteen'
        },
        'recap-session': {
          body: 'Soo koob kii halkii uu dabacay [topic]: waxa ku beddelmay diskhiga, waxa kaliya lagu sheegay, iyo waxa weli u baahan yahay cad.',
          title: 'Soo koob kii halkii uu dabacay'
        },
        'catch-up-changes': {
          body: 'I tusi waxa ku beddelmay repo-kan tan iyo [date or commit], oo kala sooji isbeddelka dabeecadda iyo dib-u-habaynta iyo qaabaynta.',
          title: 'Ku soo dhawaada isbeddellada'
        },
        'restore-context': {
          body: 'Dib u dhis macnaha aan u leeyahay [task] ka kaydka iyo qoraalada: waxa ay qabataa, sida loo tijaabiyo, iyo meesha caadi ahaan jabto',
          title: 'Soo celi macnaha aan u leeyahay'
        },
        'code-review': {
          body: 'Dib u eeg isbeddelka hadda ee ku saabsan dib u dhac, kiisaska geeska ee la dhigay iyo tijaabooyinka la waayay. Warbixi natiijooyinka iyadoo la kala saarayo heerka halista, oo leh faylka iyo khadka',
          title: 'Dib u eeg koodhka'
        },
        'implementation-plan': {
          body: 'Qor qorshe gaaban oo hirgelin ah ka hor inta aan la taaban koodhka: faylasha, nidaamka isbeddellada, khataraha, iyo sida loo xaqiijiyo tallaabo kasta',
          title: 'Qorshaha hirgelinta'
        },
        'explain-this': {
          body: 'Sharax sida ay u shaqeyso oo ii tus faylasha muhiimka ah: dhibcaha galka, socodka xogta, iyo qaybta aan muuqan',
          title: 'Sharax koodhkan'
        },
        'write-tests': {
          body: 'Qor tijaabooyinka isbeddelkan ka maqan, oo ay ku jiraan mid ka fashilma ka hor hagaajinta. Ku socodsii oo muuji natiijada',
          title: 'Qor tijaabooyinka maqan'
        },
        'find-bug': {
          body: 'Ogow sababta [symptom] ay dhacdo. Samee hal fikrad hal mar, caddee ama jooji iyada oo la cabbirayo, oo kaliya markaas beddel koodhka',
          title: 'Ogow ciladda'
        },
        'tighten-diff': {
          body: 'Yaree isbeddelkan ilaa farqiga ugu yar ee xalliya dhibaatada. Liiska waxa aad ka tagi lahayd iyo sababta',
          title: 'Ka dhig farqiga yar'
        },
        'scaffold-feature': {
          body: 'Samee qaab dhismeedka [feature] dhammaad ilaa dhammaad: qaabka xogta, dhibcaha galka, tijaabooyinka iyo dukumiintiyada. Magacaabi dhammaan faylasha aad abuurto',
          title: 'Samee qaab dhismeedka astaanta'
        },
        'write-readme': {
          body: 'Qor README mashruucan: waxa uu qabtaa, sida loo socodsiiyo, sida loo xaqiijiyo inuu shaqeynayo, iyo xadidaadaha la yaqaan',
          title: 'Qor README'
        },
        'api-endpoint': {
          body: 'Ku dar dhammaan [resource]: waddada, xaqiijinta, kiisaska qaladka iyo tijaabo hal kiis kasta. Raac qaababka jira',
          title: 'Ku dar dhammaan'
        },
        'ui-component': {
          body: 'Dhiso [component] adigoo adeegsanaya aasaasiga jira: xaaladaha soo dejinta, madhan, qalad iyo buuxa, iyo sidoo kale gelitaanka keyboard',
          title: 'Dhiso qayb UI'
        },
        'sample-data': {
          body: 'Abuur xog muunad dhab ah oo loogu talagalay [entity]: 20 saf oo muujinaya kiisaska geeska UI-ga ay tahay inay ka gudubto',
          title: 'Abuur xog muunad'
        },
        'rename-across': {
          body: 'Magacaw [old name] ugu beddesho [new name] meel kasta oo la isticmaalo, oo ay ku jiraan tijaabooyinka, dukumiintiga iyo qaabaynta. Tus liiska ka hor waxa hagaajinta.',
          title: 'Magacaw codebase-ka guud'
        },
        'extract-function': {
          body: 'Soo qaado [block] oo ka samee hal shay oo magac leh oo leh tijaabo. Dhaqan ka mid ah ka horreynto, oo sheeg sababta magacu sax yahay.',
          title: 'Soo qaado shay'
        },
        'migrate-api': {
          body: 'U beddesho [call site] [new API]. Liis garee farq kasta oo dhaqan ku jira oo tijaabo kasta oo si dabacan ugu qaado.',
          title: 'U beddesho API-ga cusub'
        },
        'update-deps': {
          body: 'Cusubeyso [dependency] nooca ugu dambeeyay ee la barbardhigo, samee hubinta, oo sheeg waxa jabay oo ku dar diff-ka wax ka hagaajiyay.',
          title: 'Cusubeyso xiriirrada'
        },
        'format-pass': {
          body: 'Samee qaabaynta [path] oo ka samee commit gaar ah si waxa xiga ee dhab ahaan la fikri karo. In ka dhiganayn in diff-ku qaabayn kaliya yahay.',
          title: 'Mar qaabayn oo kaliya'
        },
        'tour-codebase': {
          body: 'I sii daawooyin akhrinta codebase-kan: shan fayl oo muhiimadda u sharxaya, si sax ah u kala hor mar, mid walbaaba hal weedh.',
          title: 'Daawo codebase-ka'
        },
        'teach-concept': {
          body: 'I baro [concept] adigoo ka bilaabmaya waxa aad hore u taqaan [related thing], oo leh hal tusaale oo la shaqeeyay iyo hal khiyaano.',
          title: 'I baro fikradda'
        },
        'trace-dataflow': {
          body: 'Raadi [value] halka uu nasha system-ka ka galiyo ilaa halka loo keydiyo oo la render-gareeyo. Magacaw talla kasta oo fayl iyo shay.',
          title: 'Raadi socodka xogta'
        },
        'quiz-me': {
          body: "I su'aalo [topic] oo leh shan su'aal oo sii adag u eg, kadibna sharax su'aalaha aan ka qaadan.",
          title: "I su'aalo"
        },
        'reading-list': {
          body: 'I sii liis akhrin oo gaaban oo [topic] ku saabsan: marka hore ilo hore, mid walbaaba waxa uu jawaabo iyo waxa uusan jawaabin.',
          title: 'Samee liis akhrin'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] oo magacaw saddexda kharashka ugu sarreeya oo tirooyin la socodsiyo. Waxba ha beddelin ilaa cabbirku la celiyo.',
          title: 'Profile waddada xiga'
        },
        'reduce-tokens': {
          body: 'Hoosee kharashka token-ka ee [prompt or request] boqolkiiba halkii uu yahay iyada oo aan qaybaha jawaabta beddelayaa la lumin. Tus hore iyo dib.',
          title: 'Hoosee kharashka token-ka'
        },
        'cache-plan': {
          body: 'Qaabayn cache-ka [call]: furaha, invalid-ka, khatarta xogta duugoobaysa iyo tijaabada oo muujinaysa in akhrin duugoobaysi uusan dhici karin.',
          title: 'Ku dar kayd'
        },
        'query-tuning': {
          body: 'Ka dhig [query] mid degdeg ah oo tus qorshaha ka hor iyo ka dib. Haddii qorshuhu aanu isbeddelin, sheeg sidaas oo jooji.',
          title: 'Hagaaji query-ga'
        },
        'bundle-size': {
          body: 'Sharax waxa [bundle] u kordhiyay [size] oo ka saar iyada oo aan hab-dhaqanku isbeddelin. Caddee farqiga cabbirka.',
          title: 'Yaree bundle-ka'
        },
        'set-tone': {
          body: 'Laga bilaabo hadda u jawaab [tone, tusaale: qallafsan oo gaaban]. Koodhka iyo commit-yada ku hay Ingiriisi.',
          title: 'Deji tonka'
        },
        'set-format': {
          body: 'Jawaab natiijada marka hore, kadibna ugu badnaan saddex sadar oo taageero ah. Hordhac ma jiro, dhammaadkana soo koobid ma jiro.',
          title: 'Deji qaabka jawaabta'
        },
        'define-boundaries': {
          body: 'Xusuuso sharciyadan mashruucan: had iyo jeer [do this], marnaba [do that]. Ku dhaqan iyaga adigoon mar kale weydiin.',
          title: 'Qeex waxa la sameeyo iyo waxa aan la samayn'
        },
        'remember-context': {
          body: 'Kaydi tan sida xog taagan oo waara: [fact]. Isticmaal fadhiyada mustaqbalka adigoon weydiin.',
          title: 'Xusuuso xogtan'
        },
        'explain-my-style': {
          body: 'Akhri fariimahaygii ugu dambeeyay oo ku sharax qaabkayga shaqo shan qodob, kadibna ii sheeg waxa aad beddelan lahayd si aad ula jaanqaaddo.',
          title: 'Akhri qaabkayga'
        },
        'release-checklist': {
          body: 'Qor liiska hubinta sii-deynta [version]: waxa la hubiyay, waxa la dirayo, waxa la shaacinayo, iyo waxa kiciya dib-u-celinta.',
          title: 'Liiska hubinta sii-deynta'
        },
        'migration-plan': {
          body: 'Qor qorshaha guuritaanka [change]: nidaamka tallaabooyinka, waxa laba jeer si ammaan ah u socda, iyo sida loo hubiyo marxalad kasta.',
          title: 'Qorshaha guuritaanka'
        },
        'test-plan': {
          body: 'Qor qorshaha imtixaanka [feature]: kiisaska muhiimka ah, hal imtixaan mid kasta, iyo kaas aad marka hore qori lahayd.',
          title: 'Qorshaha imtixaanka'
        },
        'risk-register': {
          body: 'Tax khataraha [plan] iyada oo la muujinayo suurtagalnimada, saameynta iyo calaamadda hore ee ugu jaban mid kasta.',
          title: 'Diiwaanka khatarta'
        },
        'rollback-plan': {
          body: 'Qor qorshaha dib-u-celinta [change]: tallaabooyinka saxda ah ee dib loogu noqdo, xogta ay tahay in la ilaaliyo, iyo sida loo caddeeyo in dib-u-celintu shaqeysay.',
          title: 'Qorshaha dib-u-celinta'
        },
        'debug-repro': {
          body: 'Dhis dib-u-soo-saarka ugu yar ee [bug] oo muuji inuu fashilmayo. Wax hagaajin ah ha sameeyin ilaa dib-u-soo-saarku kalsoonaan leh yahay.',
          title: 'Dhis dib-u-soo-saar'
        },
        'read-stacktrace': {
          body: 'Akhri raad-raaca stack-kan, magacow fareemka ugu horreeya ee naga mid ah, oo sheeg xaaladda koodku ku jiray bartaas.',
          title: 'Akhri raad-raaca stack-ka'
        },
        'flaky-test': {
          body: 'Baadh sababta [test] u tahay mid aan degganayn: ma wakhti baa, xaalad la wadaagaa, mise deegaan? Soo bandhig caddaynta, ka dib hagaaji sababta.',
          title: 'Xakamee tijaabin aan degganayn'
        },
        'env-diff': {
          body: 'Isbarbardhig deegaanka [thing] ku shaqeeyo iyo kan uu ku fashilmo: noocyada, waddooyinka, doorsoomayaasha deegaanka, ogolaanshaha.',
          title: 'Isbarbardhig deegaannada'
        },
        'recover-state': {
          body: "Xaaladdan waa jaban: [symptom]. Go'aanso waxa weli sugan, kaydi, ka dibna ku hagaaji hal tallaabo oo la xaqiijin karo markiiba.",
          title: 'Soo kabaac xaalad jaban'
        }
      }
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'Backend ma soo laaban. Update ma dhammaan karin — backend host ee hubi.',
      preparing: 'Backend-ku waa la cusboonaysiinayaa…',
      pulling: 'Backend waa la cusboonaysiinayaa…',
      restarting: 'Backend-ku waa la dib u baxayaa in uu cusboonaysiinka uu soo darto…',
      notAvailable: 'Cusboonaysi ma dhawaaqin midkan backend-ka.',
      failed: 'Cusboonaysi backend-ka wuu khaladay.'
    },
    appErrors: {
      updateLocked:
        'Update waa la joojiyay: OpenAmer window kale ama terminal running openamer ayaa hayin install-kan furan. Close oo celi.',
      updateFailed: 'Update ma dhammaan. Aan walwal ahayn — waxba lama lumin. Adi ma soo celi kartaa hadda.'
    },
    stages: {
      restart: 'OpenAmer waa la soo baxayaa…',
      done: 'Waa la habaystay',
      manual: 'Cusboonaysi ka timi terminal-kaaga',
      guiSkew: 'Cusboonaysi app-ka desktop-ka',
      error: 'Cusboonaysi joogsiyay',
      idle: 'Diyaariyey…',
      prepare: 'Diyaariyey…',
      fetch: 'Dib-u-dajinaya…',
      pull: 'Si dhow…',
      pydeps: 'Dhammaystiray…',
      update: 'La cusboonaysiiyey OpenAmer…',
      rebuild: 'La dhisayaa desktop app…'
    },
    checking: 'Waxaan raadinayaa cusboonaysiin…',
    checkFailedTitle: 'Ma awoodin in aan cusboonaysiin hubin',
    tryAgain: 'Isku day mar kale',
    notAvailableTitle: 'Cusboonaysi ma dhaw',
    unsupportedMessage: 'OpenAmer version-kan ma cusboonaysi karo app-ka gudaha',
    connectionRetry: 'Hubi isku xirkaaga oo isku day mar kale',
    latestBody: 'Waa version-ka ugu dambeeyay',
    latestBodyBackend: 'Backend-ku wuxuu ku shaqeeyaa version-ka ugu dambeeyay',
    allSetTitle: 'Waa diyaar',
    availableTitle: 'Cusboonaysi cusub ayaa jirta',
    availableBody: 'OpenAmer version-ka cusub waa diyaar in la dhigo',
    availableTitleBackend: 'Cusboonaysi backend ah ayaa jirta',
    availableBodyBackend: 'OpenAmer backend-ka isku xiran waa cusub oo diyaar ah in la dhigo',
    availableBodyNoChangelog: 'Waa cusub oo diyaar ah. Qoraalada sii daayay ma jiraan noocan install ah.',
    updateNow: 'Cusboonaysi hadda',
    maybeLater: 'Mar kale',
    manualTitle: 'Cusboonaysi ka timi terminal-kaaga',
    manualBody:
      'Waxaad OpenAmer ka installaysay command line-ka, sidaas darteed cusboonaysiintu waxay ku shaqeeyaan halkaas. Ku darto tani terminal-kaaga:',
    manualPickedUp: 'OpenAmer wuxuu qaadi doonaa version-ka cusub marka aad ku bilaabato',
    guiSkewTitle: 'Cusboonaysi app-ka desktop-ka',
    guiSkewBody:
      'Backend-ku waa la cusboonaysiiyay, laakiin pakan kan desktop app-ka lama beddelay. Cusboonaysi ama cusboonaysi cusub samee OpenAmer desktop app-ka (your AppImage / .deb / .rpm) si ay u wada sax.',
    copy: 'Nuqul',
    copied: 'Waa la nuqulay',
    done: 'Dhammaystir',
    applyingBody:
      'OpenAmer updater-ku wuxuu qabsadaa daaqadiisa oo u qaadaysa OpenAmer marka uu dhammaysto. Fadlan ha cusboonaysiin OpenAmer adiga oo kale inta uu cusboonaysiinayay.',
    applyingBodyBackend:
      'Backend-ka fog wuxuu ku shaqeeyaa cusboonaysiinka oo wuxuu dib u bixin doonaa. OpenAmer wuxuu isku xiri doonaa markuu soo laabto.',
    applyingClose: 'Daaqadan waxay isku xirtaa inta cusboonaysiinku socdo, markaas OpenAmer wuxuu isaga u furayaa.',
    errorTitle: 'Cusboonaysi ma dhammaystay',
    errorBody: 'Walaac ma jiro — waxba lama lumiyay. Waa adiga oo isku day karaa hadda.',
    notNow: 'Ma hadda',
    moreChanges: count => `+ ${count} isbeddelo dheeraad ah${count === 1 ? '' : 's'} ayaa lagu daray.`
  },
  install: {
    stageStates: {
      pending: 'Sugaya',
      running: 'Gudagnaa',
      succeeded: 'Dhammaystir',
      skipped: 'Digtoonaaday',
      failed: 'Fashil'
    },
    oneTimeTitle: 'OpenAmer waxay u baahan tahay hal mar oo lagu rakibay',
    installCommand: 'Amarka Install',
    copyCommand: 'Amarka Copy',
    viewDocs: 'Fiiri install docs',
    installTo: 'Ayay ku dhisan doonaa',
    retryAfterRun: 'Waan fuliyay -- celi',
    setupChoiceTitle: 'Qaado OpenAmer Desktop',
    setupChoiceDesc: 'Xir app-kan OpenAmer gateway aad hore u running tahay, ama OpenAmer u locally hadda computer-ka.',
    connectExistingTitle: 'Xir OpenAmer hore',
    connectExistingShort: 'Xir hore',
    connectExistingDesc:
      'Isticmaal backend remote ah oo session token ama browser sign-in leh. Local install ma bilaaban doono.',
    installLocalTitle: 'OpenAmer u locally hadda install',
    installLocalDesc: 'Download OpenAmer, samee Python environment-kiisa, oo backend u running hadda computer-ka.',
    localStartUnavailable: 'Local installation ma bilaaban karin. Restart OpenAmer Desktop oo celi.',
    remoteSetupTitle: 'Xir OpenAmer hore',
    remoteSetupDesc:
      'Gali gateway URL-kaaga. OpenAmer Desktop waxay ogaan doontaa in uu u baahan yahay token ama browser sign-in.',
    remoteUrlTitle: 'URL-ga Gateway',
    remoteUrlDesc: 'Isticmaal base URL-ga OpenAmer gateway, oo ay ku jirto https:// marka remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ogaanaynta gateway authentication...',
    probeError: 'Ma awoodin in aan gaadho OpenAmer gateway-kaas.',
    identityProvider: 'aad uun provider-ka',
    authTitle: 'Amin',
    authSignedIn: 'Browser sign-in waa la dhammeeyey.',
    connected: 'Xiriir',
    signIn: 'Soo gal',
    enterUrlFirst: 'Gali gateway URL-ka ugu horreeya.',
    signInIncomplete: 'Sign-in window waa xiriirey ka hor inta authentication dhammayn.',
    tokenTitle: 'Token-ka session',
    tokenDesc: 'Paste session token-ka ee remote gateway .env file.',
    pasteSessionToken: 'Qur session token',
    incompleteSignInTest: 'Soo gal ka hor OAuth-gated gateway-kan testin.',
    incompleteTokenTest: 'Waxaa lama huraan inaad gelin token session ka hor intaadan tijaabin gateway-kan.',
    testConnection: 'Tijaabi xiriirka',
    applyRemote: 'Shubo oo isku xir',
    backToSetup: 'Dib',
    failedTitle: 'Furitaanku wuu kala qaatay',
    settingUpTitle: 'OpenAmer Agent waa la dhisayaa',
    finishingTitle: 'Waa dhammaystirayaa',
    failedDesc:
      'Mid ka mid ah tallaabooyinka furitaanka wuu kala qaatay. Windows-ka, tani waxay dhici kartaa haddii OpenAmer CLI ama instance-ka desktop-ka kale ay isla socdaan. Joji tallaabooyinka OpenAmer ee isla socda, markaas dib u tijaabi. Tixgeli faahfaahinaha hoose ama desktop log-ka si aad u hesho dhammaystirka oo dhan.',
    activeDesc:
      'Tani waa hagitaan kaliya. OpenAmer installer-ku wuxuu soo dajinayaa dependencies iyo wuxuu qeexayaa machine-kaaga. Hagitaannada soo socda wuxuu ka gudbi doonaa tani.',
    fetchingManifest: 'Soo qaade manifest-ka installer...',
    error: 'Khalad',
    hideOutput: 'Pridi soo bandhigga installer-ka',
    showOutput: 'Muujso soo bandhigga installer-ka',
    noOutput: 'Waxba soo bandhig ma jiro.',
    cancelling: 'Joogsiyaa...',
    cancelInstall: 'Joji furitaanka',
    transcriptSaved: 'Dhammaystirka oo dhan waa la kaydiyey',
    copiedOutput: 'Waa la koobay!',
    copyOutput: 'Koob soo bandhig',
    reloadRetry: 'Xirso oo dib u tijaabi',
    unsupportedDesc: platform =>
      `Rakibinta otomaatiga ah ee furitaanka koowaad weli kama jirto ${platform}. Fur Terminaalka oo socodsii amarka hoose, ka dibna dib u bilow barnaamijkan. Furitaannada xiga ayaa tallaabadan ka boodi doona.`,
    authNeedsOauth: provider => `Ku gal ${provider} ka hor intaadan tijaabin albaabkan.`,
    signInWith: provider => `Ku gal ${provider}`,
    testSucceeded: (baseUrl, version) => `Ku xiran ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ka mid ah ${total} tallaabooyin waa dhammaaday`,
    currentStage: stage => ` -- hadda: ${stage}`,
    lines: count => `${count} sadar${count === 1 ? '' : 's'}`
  },
  statusStack: {
    coding: {
      clean: 'Nadiif',
      review: 'Dib-u-eeg',
      close: 'Xidh',
      openChanges: 'Fur Isbeddel',
      openFile: 'Fur Fail',
      stage: 'Sokow',
      unstage: 'Saar',
      stageAll: 'Dhamaan Sokow',
      viewAsTree: 'Geed u eeg',
      viewAsList: 'Liis u eeg',
      revert: 'Noqo',
      revertAll: 'Dhamaan Noqo',
      revertConfirm:
        'Iska dhaaf isbeddelka failkan oo dib u soo celi xaaladda la gacanta? Tani ma noqon karo in la yiraahdo.',
      revertAllConfirm:
        'Iska dhaaf dhammaan isbeddelada oo dib u soo celi failaadhka xaaladda la gacanta? Tani ma noqon karo in la yiraahdo.',
      staged: 'Sokow',
      noChanges: 'Ma jiro isbeddel',
      notRepo: 'Ma aha kayd Git',
      noDiff: 'Ma jiro farqi in la muujiyo',
      scopeUncommitted: 'Di gacanta',
      scopeBranch: 'Laan',
      scopeLastTurn: 'Joogteyn dambe',
      commit: 'Xaqiiji',
      commitAndPush: 'Xaqiiji & Gudbi',
      commitPlaceholder: 'Farriin (⌘↵ to gacmo)',
      generateCommitMessage: 'Abuur farriin xaqiiji',
      stopGenerating: 'Joji abuurista',
      createPr: 'Abuur PR',
      openPr: 'Fur PR',
      ghMissing: 'Rii soo dhig GitHub CLI (gh) oo gasho inaad PR kasta furto',
      agentShip: 'Weydii OpenAmer inuu furto PR',
      agentShipPrompt:
        'Dib-u-eeg isbeddelka hadda jira, xaqiiji iyaga oo farriin conventional-commit cad, gudbi laanta, oo fur pull request.',
      newBranch: 'Laan cusub',
      title: 'La shaqeeyay',
      noBranch: 'Laamo ma jiro',
      detached: "Go'doomiyay",
      changed: count => `${count} la beddelay`,
      ahead: count => `${count} ka hor`,
      behind: count => `${count} ka dambe`,
      branchOffFrom: base => `Laan cusub oo ka soo jeedda ${base}`,
      switchTo: branch => `Ku beddel ${branch}`,
      switchFailed: branch => `Lama beddeli karin ${branch}`,
      worktrees: 'Geedaha shaqada'
    },
    agents: 'Wakilayaal',
    running: 'Wax qabanaya',
    stop: 'Joog',
    dismiss: 'Ka bood',
    background: count => `${count} Asalka`,
    subagents: count => `${count} Wakiil-hoosaad${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Hawlo ${done}/${total}`,
    exit: code => `ka bax ${code}`
  },
  onboarding: {
    headerTitle: 'Aynu ku hagayo OpenAmer Agent',
    headerDesc: 'Xir provider-ka model si aad u billowdo. Badan oo xeelado hal click ayaa qaadan kara.',
    preparingInstall:
      'OpenAmer wuu dhammaystirayaa furitaanka. Tani badanaa waxay qaadataa ilbiriqsi yar oo kaliya marka ugu horreysa la rurayo.',
    starting: 'OpenAmer waa la bilaabayaa...',
    lookingUpProviders: 'Baaraya providers...',
    collapse: 'Kule',
    otherProviders: 'Providers kale',
    haveApiKey: 'Waxaan haysanayaa furaha API',
    chooseLater: 'Waxaan doorbidi doonaa provider berri',
    recommended: 'La taliyay',
    connected: 'Xiriir la yeeshay',
    featuredPitch: 'Mid subscription ah, 300+ frontier models — habka la taliyay in OpenAmer la rudo.',
    fireworksPitch: 'Model API toos ah — Fireworks-hosted frontier models',
    openRouterPitch: 'Mid key ah, sadex boqol oo models ah — default aad u wanaagsan',
    apiKeyOptions: {
      fireworks: {
        short: 'Model API toos ah',
        description: 'Access toos ah oo models ee Fireworks AI lagu dhisay.'
      },
      openrouter: {
        short: 'Mid key ah, models badan',
        description: 'Wuxuu dhisay sadex boqol oo models oo hal key ah. Default wanaagsan oo cusub.'
      },
      openai: {
        short: 'Models GPT-class ah',
        description: 'Access toos ah oo OpenAI models.'
      },
      gemini: {
        short: 'Moodooyinka Gemini',
        description: 'Helitaan toos ah oo laga helo moodooyinka Google Gemini.'
      },
      xai: {
        short: 'Moodooyinka Grok',
        description: 'Helitaan toos ah oo laga helo moodooyinka xAI Grok.'
      },
      local: {
        short: 'isku-martigeliyay',
        description:
          'U jeedi OpenAmer barta dhamaadka ee maxalli ah ama isku-martigeliyay ee la jaanqaadka OpenAI (vLLM, llama.cpp, Ollama, iwm).'
      }
    },
    backToSignIn: 'Ku noqo galitaanka',
    getKey: 'Hel fure',
    replaceCurrent: 'Beddel qiimaha hadda',
    pasteApiKey: 'Dheji furaha API',
    localApiKeyPlaceholder: 'Furaha API (ikhtiyaari — kaliya haddii bartaada dhamaadka ay u baahan tahay fure)',
    couldNotSave: 'Aqoonsiga lama keydin karin.',
    connecting: 'Isku xidhmaya',
    update: 'Cusboonaysii',
    flowSubtitles: {
      pkce: 'Wuxuu furayaa browserkaaga si aad u gasho, ka dibna halkan ayuu sii socdaa.',
      device_code: 'Wuxuu browserkaaga ka furayaa bog xaqiijin — OpenAmer si otomaatig ah ayuu isku xidhaa.',
      external: 'Hal mar ka gal terminalkaaga, ka dibna ku soo noqo sheekaysiga.'
    },
    startingSignIn: provider => `Galitaanka ${provider} waa bilaabmaya...`,
    verifyingCode: provider => `Koodkaaga ${provider} waa la xaqiijinayaa...`,
    connectedProvider: provider => `${provider} waa xidhan`,
    connectedPicking: provider => `${provider} waa xidhan. Moodelka caadiga ah waa la dooranayaa...`,
    signInFailed: 'Galitaanku wuu guuldarraystay. Mar kale isku day.',
    pickDifferentProvider: 'Dooro bixiye kale',
    signInWith: provider => `Ku gal ${provider}`,
    openedBrowser: provider => `Waxaan ${provider} kaga furnay browser-kaaga.`,
    authorizeThere: 'Halkaas ku ogolow OpenAmer.',
    copyAuthCode: 'Koobi koodhka oggolaanshaha oo hoos ku dheji.',
    pasteAuthCode: 'Dheji koodhka oggolaanshaha',
    reopenAuthPage: 'Dib u fur bogga oggolaanshaha',
    autoBrowser: provider =>
      `Waxaan ${provider} kaga furnay browser-kaaga. Halkaas ku ogolow OpenAmer oo si toos ah ayaa lagugu xiri doonaa — waxba ma koobiyeysid ama ma dhejinaysid.`,
    reopenSignInPage: 'Dib u fur bogga gelitaanka',
    waitingAuthorize: 'Waxaan sugaynaa oggolaanshahaaga...',
    externalPending: provider =>
      `${provider} waxay ku gashaa CLI u gaar ah. Amarradan ku socodsii terminal, ka dibna soo noqo oo dooro "Waan galay":`,
    signedIn: 'Waan galay',
    deviceCodeOpened: provider => `Waxaan ${provider} kaga furnay browser-kaaga. Koodhkan halkaas ku geli:`,
    reopenVerification: 'Dib u fur bogga xaqiijinta',
    copy: 'Koobi',
    defaultModel: 'Moodalka caadiga ah',
    freeTier: 'Heerka bilaashka ah',
    pro: 'Xirfadle',
    free: 'Bilaash',
    price: (input, output) => `${input} gudaha / ${output} baxa Mtok kasta`,
    change: 'Beddel',
    startChatting: 'Bilow',
    docs: provider => `${provider} dukumeenti`
  },
  modelPicker: {
    loadFailed: 'Modelada lama soo xiri karin',
    noAuthenticatedProviders: 'Ma jiro isku xiriyeyaal',
    proNeedsSubscription: 'Modelada Pro waxay u baahan tahay subscription badeed OpenAmer.',
    free: 'Bilaash',
    freeTier: 'Heerka Bilaash',
    priceTitle: 'Qiimaha gel / soo saar per million tokens',
    wasPrice: 'ahaa',
    title: 'Beddel moodalka',
    current: 'hadda:',
    unknown: '(aan la aqoon)',
    search: 'Sifee bixiyeyaasha iyo moodallada...',
    noModels: 'Ma jiraan moodallo la helay.',
    addProvider: 'Ku dar bixiye',
    pro: 'Xirfadle'
  },
  modelVisibility: {
    title: 'Modelada',
    search: 'Baar modelada',
    noAuthenticatedProviders: 'Ma jiro isku xiriyeyaal',
    addProvider: 'Ku dar isku xiriyeyaal…'
  },
  shell: {
    windowControls: 'Xakamada daaftada',
    paneControls: 'Xakamada qaybta',
    appControls: 'Xakamada barnaamijka',
    modelMenu: {
      search: 'Baar modelada',
      noModels: 'Modelada lama helin',
      editModels: 'Tafatir Modelada…',
      refreshModels: 'Cusboonaysiin Modelada',
      fast: 'Dhaqso'
    },
    modelOptions: {
      noOptions: 'Ma jiro doorashooyin tan model',
      options: 'Doorashooyin',
      thinking: 'Fikir',
      fast: 'Dhaqso',
      effort: 'Isku day',
      minimal: 'U yar',
      low: 'Hoose',
      medium: 'Dhexe',
      high: 'Sare',
      xhigh: 'Sare oo dheeraad ah',
      max: 'Ugu sarreeya',
      updateFailed: 'Cusboonaysiin doorashada model waa la fashilmay',
      fastFailed: 'Dhaqso cusboonaysiin waa la fashilmay',
      ultra: 'Aad u sarreeya'
    },
    gatewayMenu: {
      gateway: 'Gacmeed',
      connected: 'Isku xirnay',
      connecting: 'Isku xiraya',
      offline: 'Aan isku xirnayn',
      inferenceReady: 'Diyaar',
      inferenceNotReady: 'Inference ma diyaar',
      checkingInference: 'Xaqiijinta fal',
      disconnected: 'Qaxay',
      openSystem: 'Fur nidaamka',
      recentActivity: 'Dhaqdhaqaaqa ugu dambeeyay',
      viewAllLogs: 'Arag dhammaan logada →',
      messagingPlatforms: 'Platformyada isgaarsiinta',
      connection: label => `Xiriirka: ${label}`
    },
    approvalMode: {
      title: 'Heerka oggolaanshaha',
      manual: 'Hand',
      manualDescription: 'Weydii ka hor ficilada',
      smart: 'Xawaare',
      smartDescription: 'Otomaatig u qiimee ficilada',
      off: 'Iska jir',
      offDescription: 'Fic iyada oo aan oggolaansho lahayn',
      ariaLabel: mode => `Habka ansixinta: ${mode}`
    },
    statusbar: {
      unknown: 'Aan la ogyahay',
      restart: 'La soo nooleyn',
      update: 'Cusboonaysi',
      updateInProgress: 'Cusboonaysi socota',
      closeCommandCenter: 'Xir xarunta',
      openCommandCenter: 'Fur xarunta',
      showTerminal: 'Muuj terminal',
      hideTerminal: 'Qari terminal',
      gateway: 'Gadoon',
      gatewayReady: 'Diyaar',
      gatewayNeedsSetup: 'Waa in la sameeyo',
      gatewayChecking: 'Xaqiijin',
      gatewayConnecting: 'La xiriirayaa',
      gatewayOffline: 'Aan isku xirnayn',
      gatewayRestarting: 'La soo nooleyn…',
      gatewayTitle: 'OpenAmer gateway xaalad',
      agents: 'Wakilayaal',
      closeAgents: 'Xir wakilayaasha',
      openAgents: 'Fur wakilayaasha',
      openCron: 'Fur shaqooyinka Cron',
      openWebhooks: 'Fur webhooks',
      starmap: 'Xiriirka xogta',
      openStarmap: 'Fur xiriirka xogta',
      turnRunning: 'Ficaya',
      currentTurnElapsed: 'Wakhtiga hadda la guday',
      contextUsage: 'Isticmaalka Macnaha',
      contextUsagePanel: {
        categories: {
          conversation: 'Wada hadal',
          memory: 'Xusuus',
          rules: 'Xeerar',
          skills: 'Xirfad',
          subagent_definitions: 'Qeexitaanka Hoose-qaade',
          system_prompt: 'Prompt-ka Nidaamka',
          tool_definitions: 'Qeexitaanka Aaladaha',
          mcp: 'MCP'
        },
        empty: 'Xog macne ah ma jirto',
        loading: 'Qaybinta Gaaray…',
        title: 'Isticmaalka Macnaha',
        percentFull: percent => `${percent}% Buuxa`,
        tokenSummary: (used, max) => `${used} / ${max} Tokenyo`
      },
      openContextUsage: 'Fur Qaybinta Isticmaalka Macnaha',
      session: 'Wakhtiga',
      runtimeSessionElapsed: 'Wakhtiga Runta Dhacay',
      yoloOn:
        'YOLO on — isla markiiba waxaad ansixinaysaa amarrada khatar. Dabar si aad u joojiso. Shift+click beddela guud ahaan.',
      yoloOff: 'YOLO off — dabar si isla markiiba loo ansixin lahaa amarrada khatar. Shift+click beddela guud ahaan.',
      modelNone: 'midna',
      noModel: 'Model ma jirto',
      switchModel: 'Beddel Model',
      openModelPicker: 'Fur Doorta Model',
      modelPinned: 'waxaad ku xardhay; wada hadallada cusub waxay tani isticmaalaan halkii asalka Settings',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ayuu ka dambeeyaa ${branch}`,
      desktopVersion: version => `OpenAmer Mijo v${version}`,
      backendVersion: version => `Qaybta dambe v${version}`,
      clientLabel: version => `macmiil v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Dibadda: ${host}`,
      connectionCloud: host => `Daruur: ${host}`,
      connectionCloudTooltip: host => `Waxaa lagu xiray OpenAmer Cloud ${host} · guji si aad u maamusho`,
      connectionSshTooltip: host => `Waxaa lagu xiray SSH ${host} · guji si aad u maamusho`,
      connectionRemoteTooltip: host => `Waxaa lagu xiray backend remote ${host} · guji si aad u maamusho`,
      backendLabel: version => `qaybta dambe v${version}`,
      commit: sha => `gudbin ${sha}`,
      branch: branch => `shax ${branch}`,
      subagents: count => `${count} wakil-hoosaad${count === 1 ? '' : 's'}`,
      failed: count => `${count} fashilmay`,
      running: count => `${count} socda`,
      cron: 'Jadwal',
      webhooks: 'Xiriiriyayaal Web',
      modelTitle: (provider, model) => `Moodel · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Laabta Midig',
    panelsAria: 'Panel-ka Laabta Midig',
    files: 'Nidaamka Faylaha',
    terminal: 'Gudiga',
    noFolderSelected: 'Fasol lama doortin',
    changeCwdTitle: 'Beddel Hoos-u Rog',
    remotePickerTitle: 'Dooro Fasolka Dhexe',
    remotePickerDescription: 'Daawo fasolado oo ku taal backend-ka isku xidhan.',
    remotePickerSelect: 'Dooro Fasol',
    openFolder: 'Fur Fasol',
    refreshTree: 'Cusboonaysi Geedka',
    collapseAll: 'Jooji Dhammaan Fasolada',
    previewUnavailable: 'Hadii aan la arkin',
    noProjectTitle: 'Mashaariic ma jirto',
    noProjectBody: 'Fur mashaariic si aad u daawato fayladeeda oo dib u eegto isbeddadyada.',
    noProjectOpen: 'Mashaariic furan ma jirto',
    noDiffs: 'Isbeddadyada ma jirto',
    unreadableTitle: 'Aan akhri karin',
    emptyTitle: 'Kokon',
    emptyBody: 'Boqolaalkan waa kokon.',
    treeErrorTitle: 'Khalad goob',
    treeErrorBody: 'Laxanka faylka wuxuu la kulmay khalad markii lagu sawiray boqolaalkan.',
    tryAgain: 'Isku day mar kale',
    loadingTree: 'Waxaa la soo gelinayo laxanka faylka',
    loadingFiles: 'Waxaa la soo gelinayo faylada',
    terminalHide: 'Qari terminalka',
    terminalsAria: 'Terminalada',
    terminalNew: 'Terminal cusub',
    terminalCloseOthers: 'Xir kuwa kale',
    terminalCloseAll: 'Xir dhamaan',
    addToChat: 'Ku dar chatiga',
    folderTip: cwd => `${cwd} — guji si aad u beddesho galka`,
    couldNotPreview: path => `Lama hordhigi karo ${path}`,
    unreadableBody: error => `Lama akhrin karo galka kan (${error}).`
  },
  preview: {
    tab: 'Hordhac',
    closeOthers: 'Xir kuwa kale',
    closeToRight: 'Xir kan midig',
    closeAll: 'Xir dhamaan',
    closePane: 'Xir qaybta hordhaca',
    loading: 'Waxaa la soo gelinayo hordhaca',
    unavailable: 'Hordhac ma heli karo',
    opening: 'Waxaa la furinayaa...',
    hide: 'Qari',
    openPreview: 'Furo hordhac',
    openInBrowser: 'Furo browserka',
    linkHint: '⌘/Ctrl-click si loo furo qaybta hordhaca',
    sourceLineTitle: 'Dabar u doorto · shift-click u kordhi · drag si aad u qaaddo composer',
    source: 'IL',
    renderedPreview: 'HORDHAC',
    diff: 'KALA SOOC',
    unknownSize: 'Cabbir aan la ogyahay',
    binaryTitle: 'Kani waxay u egtahay fayl binary ah',
    largeTitle: 'Kani fayl waa weyn',
    previewAnyway: 'Hordhac haddana',
    truncated: 'Waxaa la tusaalaya kowaad 512 KB.',
    noInlineTitle: 'Ma jiro hordhac toos ah',
    edit: 'Tafatir',
    editing: 'Tafatir',
    unsavedChanges: 'Isbeddel aan la badbaadin',
    diskChangedTitle: 'Faylka wuu isku beddelay',
    diskChangedBody:
      'Kani fayl wuu isku beddelay markii aad furtay. Beddel isaga version-kaaga, ama diid tafatirkaaga oo soo celi?',
    overwrite: 'Ku celin',
    discardReload: 'Tuuro & soo celi',
    console: {
      deselect: 'Ka saaro',
      select: 'Dooro',
      copyFailed: 'Ma qori karin console-ka',
      copyEntry: 'Qor qaybtan',
      sendEntry: 'Dir qaybtan chat-ka',
      resize: 'Cabbir preview-ka',
      title: 'Console-ka Hordhac',
      sendToChat: 'Dir chat-ka',
      copySelected: 'Qor dooratay',
      copyAll: 'Qor dhamaan',
      copy: 'Qor',
      clear: 'Nadiif',
      empty: 'Wali ma jiro fariimo console ah.',
      promptHeader: 'Console-ka Hordhac:',
      sentTitle: 'La diray chat-ka',
      messages: count => `${count} fariimaha konsolka`,
      selected: count => `${count} la doortay`,
      sentMessage: count => `${count} gelitaan log ah ${count === 1 ? 'y' : 'ies'} lagu daray sanduuqa qoraalka`
    },
    web: {
      appFailedToBoot: 'Preview app-ka wuu kamaillay inuu boot-ku qaato',
      serverNotFound: 'Server lama helin',
      failedToLoad: 'Preview wuu kamaallay in la soo geliyo',
      tryAgain: 'Isku day',
      restarting: 'OpenAmer wuu dib u bilaabay...',
      askRestart: 'Weydii OpenAmer inuu server-ka dib u bilaabo',
      restartingTitle: 'Preview server-ka waa dib u bilaabayaa',
      restartingMessage: 'OpenAmer waa shaqeeya dami. Fiiri console-ka preview-ka horumarka.',
      restartFailed: 'Dib u bilaabinta server-ka waa ku guuldarreysay',
      hideConsole: 'Qari console-ka preview-ka',
      showConsole: 'Muuj console-ka preview-ka',
      hideDevTools: 'Qari DevTools-ka preview-ka',
      openDevTools: 'Fur DevTools-ka preview-ka',
      unknownError: 'Error aan la aqoon',
      restartedTitle: 'Preview server-ka waa dib u bilaabay',
      reloadingNow: 'Waxaan dib u bilaabayaa preview-ka hadda.',
      restartFailedTitle: 'Preview dib u bilaabinta waa ku guuldarreysay',
      restartFailedMessage: 'OpenAmer ma awoodin inuu server-ka dib u bilaabo.',
      stillWorking:
        'OpenAmer wali waa shaqeeya, laakiin weli ma arag natiijada dib u bilaabinta. Server-ka command-ka wuxuu laga yaabaa inuu foreground-ka shaqeeyo.',
      workspaceReloading: 'Workspace-ka waa isbeddelay, dib u bilaanaya preview-ka',
      moduleMimeDescription:
        'Module scripts waxaa la soo dejinayaa MIME type khalad ah. Tani badanaa waxay la macno tahay in server-ka file-ka static ah uu soo dejiyo Vite/React app halkii server-ka dev ee project-ka ah.',
      unreachableDescription: 'Page-ka preview-ka lama gaari karin.',
      fallbackTitle: 'Hordhac',
      lookingRestart: taskId => `OpenAmer waxay raadinaysaa server hordhig ah si ay dib u bilowdo (${taskId})`,
      startRestartFailed: message => `Lama bilaabin dib u bilowga server-ka: ${message}`,
      finishedRestarting: message =>
        `OpenAmer waxay dhammaystirtay dib u bilowga server-ka hordhigga${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Dib u bilowga server-ku waa fashilmay: ${message}`,
      fileChanged: url => `Faylka waa la beddelay, dib ayaa loo soo raryayaa hordhigga: ${url}`,
      filesChanged: (count, url) => `${count} isbeddelo fayl ah, horfiirinta dib ayaa loo rarayaa: ${url}`,
      watchFailed: message => `Lama daawasho karo faylka hordhigga: ${message}`,
      loadFailedConsole: (code, message) => `Raryiddu waa fashilantay${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fur ${url}`
    },
    closeTab: label => `Xir ${label}`,
    binaryBody: label => `Hordhigga ${label} waxaa laga yaabaa inay muujiso qoraal aan la akhrin karin.`,
    largeBody: (label, size) => `${label} waa ${size}. OpenAmer wuxuu kaliya muujin doonaa 512 KB ee ugu horreeya.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} wali waxaa lagu lifaaqi karaa xaalad ahaan.`,
    saveFailed: message => `Lama kaydin karo: ${message}`
  },
  assistant: {
    thread: {
      branchNewChat: 'Balaastir cusub',
      dismissError: 'Ka noqo qalad',
      readAloudFailed: 'Akhrin cod ah fashilantay',
      preparingAudio: 'Diyaarinaya codka...',
      stopReading: 'Jooji akhrinta',
      readAloud: 'Akhrin cod ah',
      editMessage: 'Wax ka badal fariinta',
      expandMessage: 'Fariinta ballaar',
      scrollToBottom: 'Tag dhabarka',
      stop: 'Jooji',
      restorePrevious: 'Soo celi xusuusta hore',
      restoreCheckpoint: 'Soo celi checkpoint-ka',
      restoreFromHere: 'Soo celi checkpoint-ka — dib u bilaab laga sheegay',
      restoreTitle: 'Soo celi meeshaan kan?',
      restoreBody: 'Wixii ka dambeeya lana sheegay waa la tirtiraa wada hadalka, waana dib loo bilaabi doonaa halkan.',
      restoreConfirm: 'Soo celi & dib u bilaab',
      restoreNext: 'Soo celi checkpoint-ka xiga',
      goForward: 'Joogso hore',
      sendEdited: 'Dir fariinta la wax badalay',
      attachingFile: 'Xiraya…',
      loadingSession: 'Waxaa la soo rogaa session',
      showEarlier: 'Meeshaan hore',
      loadingResponse: 'OpenAmer wuxuu jawaab ku soo rogaa',
      thinking: 'Fikiraya',
      copy: 'Nuqul',
      refresh: 'Cusboonaysi',
      moreActions: 'Wax badan oo ficil ah',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Maanta, ${time}`,
      yesterday: time => `Shalay, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Gateway-ka OpenAmer ma xiri karin',
      sendFailed: 'Ma awoodin in jawaabta la soo diray la idmo',
      run: 'Fir',
      command: 'Amo',
      moreOptions: 'Waxyaabo dheeri ah oo la idmo',
      allowSession: 'U ogol xir tan tartibkan',
      alwaysAllowMenu: 'Mar walba u ogol…',
      jumpToApproval: 'Waa la baahan yahay idmada',
      reject: 'Diid',
      alwaysTitle: 'Mar walba ogol amarka?',
      alwaysAllow: 'Mar walba u ogol',
      alwaysDescription: pattern =>
        `Tani waxay ku daraysaa qaabka “${pattern}” liiskaaga oggolaanshaha joogtada ah (~/.openamer/config.yaml). OpenAmer dib uguma weydiin doonto awaamiirta noocan oo kale ah — kalfadhkan ama kuwa mustaqbalka.`
    },
    clarify: {
      notReady: 'Codsashada wali ma diyaar ahayn',
      gatewayDisconnected: 'Gateway-ka OpenAmer ma xiri karin',
      sendFailed: 'Ma awoodin in jawaabta codsashada la diray',
      loadingQuestion: "Waa la soo dejayaa su'aasha…",
      other: 'Kale (qor jawaabtaada)',
      placeholder: 'Qor jawaabtaada…',
      skip: 'Loo gudbo',
      skipped: 'Waa la gudbay',
      continueLabel: 'Sii wad',
      lateAnswerTip: 'Draft jawaabtan sidii farriin dheeraad ah',
      lateAnswerHint: 'Prompt-kan ma sugoonin. Dooro qaab si uu drafto sidii farriin dheeraad ah.',
      lateAnswer: (question, choice) => `Re: "${question}" — jawaabtaydu: ${choice}`
    },
    tool: {
      code: 'Koodi',
      copyCode: 'Kopi Koodi',
      renderingImage: 'Sawirka la sameeyo',
      copyOutput: 'Kopi Natiijada',
      copyCommand: 'Kopi Amr',
      copyContent: 'Kopi Macnaha',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi Natiijooyinka',
      copyQuery: "Kopi Su'aasha",
      copyFile: 'Kopi Fail',
      copyPath: 'Kopi Jidka',
      outputAlt: 'Natiijada Qalabka',
      rawResponse: 'Jawaabta Axdi',
      copyActivity: 'Kopi Ficilka',
      recoveredOne: 'Soo noqday ka dib tallaabo 1 oo kala qaldamay',
      failedOne: 'Tallaabo 1 wuu kala qaldamay',
      statusRunning: 'Wax fulinaya',
      statusError: 'Khalad',
      statusRecovered: 'Soo noqday',
      statusDone: 'Dhammaystiray',
      actions: {
        read: 'Akhri',
        reading: 'Akhriya',
        opened: 'La furay',
        opening: 'Furaya',
        failedToOpen: 'Wuu kala qaldamay inuu furay',
        searched: 'La raadiyey',
        searching: 'La raadinayo',
        ran: 'Waxaa la oranayay',
        running: 'Wax fulinaya',
        ranCode: 'Waxaa la dhammeysay koodi',
        runningCode: 'Fulinta Koodhka'
      },
      prefixes: {
        web: 'Internet',
        browser: 'Biraawsar'
      },
      titles: {
        browser_click: {
          done: 'Element-ka bogga la click-ay',
          pending: 'Element-ka bogga la click-inayo',
          pendingAction: 'Click-ka'
        },
        browser_fill: {
          done: 'Field-ka foomka la buuxiyay',
          pending: 'Field-ka foomka la buuxinayo',
          pendingAction: 'Buxinayaa'
        },
        browser_navigate: {
          done: 'Bog baa la furay',
          pending: 'Furaya bog',
          pendingAction: 'Furaya'
        },
        browser_snapshot: {
          done: 'Bogta la qaatay',
          pending: 'Qaadayaa bogta',
          pendingAction: 'Qaadayaa'
        },
        browser_take_screenshot: {
          done: 'Sawirka la qaatay',
          pending: 'Qaadayaa sawirka',
          pendingAction: 'Qaadayaa'
        },
        browser_type: {
          done: 'Qoray bogga',
          pending: 'Qorayaa bogga',
          pendingAction: 'Qorayaa'
        },
        clarify: {
          done: "Weydiiyay su'aal",
          pending: "Weydiinaya su'aal",
          pendingAction: 'Weydiinaya'
        },
        cronjob: {
          done: 'Shaqada Cron',
          pending: 'Qorsheynaya shaqada Cron',
          pendingAction: 'Qorsheynaya'
        },
        edit_file: {
          done: 'Faylka la tafatiray',
          pending: 'Tafatiraya faylka',
          pendingAction: 'Tafatiraya'
        },
        execute_code: {
          done: 'Kooda la oran',
          pending: 'Qorista',
          pendingAction: 'Qorista'
        },
        image_generate: {
          done: 'Sawirka la abuuray',
          pending: 'Abuuraya sawirka',
          pendingAction: 'Abuuraya'
        },
        list_files: {
          done: 'Faylada la liisay',
          pending: 'Liisaynta faylada',
          pendingAction: 'Liisaynta'
        },
        patch: {
          done: 'Faylka la hagaajiyay',
          pending: 'Hagaajinaya faylka',
          pendingAction: 'Hagaajinaya'
        },
        read_file: {
          done: 'Faylka akhriyay',
          pending: 'Akhriyaya faylka',
          pendingAction: 'Akhriyaya'
        },
        search_files: {
          done: 'Faylada la raadiyay',
          pending: 'Raadiyaya faylada',
          pendingAction: 'Raadiyaya'
        },
        session_search_recall: {
          done: 'Taariikhda wejiga baadshey',
          pending: 'Baarista taariikhda wejiga',
          pendingAction: 'Baarid'
        },
        terminal: {
          done: 'Amar bixiyay',
          pending: 'Amar socda',
          pendingAction: 'Rama'
        },
        todo: {
          done: 'Todooy cusboonaysiiyay',
          pending: 'Cusboonaysiinta todooyinka',
          pendingAction: 'Cusboonaysiin'
        },
        vision_analyze: {
          done: 'Sawirka falanqeeyay',
          pending: 'Sawirka falanqeeya',
          pendingAction: 'Falanqeeya'
        },
        web_extract: {
          done: 'Bogga akhriyay',
          pending: 'Bogga akhriya',
          pendingAction: 'Akhriya'
        },
        web_search: {
          done: 'Web baadshey',
          pending: 'Web baaraya',
          pendingAction: 'Baarid'
        },
        write_file: {
          done: 'Fayl tafatiray',
          pending: 'Fayl tafatiraya',
          pendingAction: 'Tafatiray'
        }
      },
      recoveredMany: count => `Waa la soo kabsaday ka dib ${count} tallaabo oo fashilmay`,
      failedMany: count => `${count} tallaabo ayaa guuldarraysatay`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Waxaa socda ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Waxaa socda ${action.toLowerCase()}`
      }
    }
  },
  zones: {
    showHeader: 'Header soo bandh',
    hideHeader: 'Header qari',
    minimize: 'Yaree',
    restore: 'Soo celi',
    closeRunningTitle: 'Bandh tab-ka shaqeeya?',
    closeRunningBody:
      'Wada hadalka wali waa shaqaynaya (ama sugaysa gelintaaga). Bandhinta tab-ka waxay u qariysaa — laabta waa ilaalinaysaa horumarkiisa waxaana lagu celin karaa sidebar-ka.',
    closeRunningConfirm: 'Bandh tab-ka',
    closeOthers: 'Bandh kuwa kale',
    closeToRight: 'Bandh kan midig',
    closeAll: 'Bandh dhamaan',
    newSessionTab: 'Tab-ya cusub',
    dirUp: 'Kor',
    dirDown: 'Sarree',
    dirLeft: 'Bid',
    dirRight: 'Midig',
    pluginDisabledBody: 'Dib u sii firfircooni Settings → Plugins si pane-ka loo soo celiyo.',
    editTitle: 'Qaabab',
    editHint: 'Dooro qaabab, ama jiigan panes u dhexee. Largaanso zone si aad u kala qaybiso.',
    reset: 'Soo celi',
    templates: 'Qaabab',
    custom: 'Gaar ah',
    newGridLayout: 'Qaab grid cusub',
    saveCurrentAs: 'Key soo saar qaababkan hadda jirta',
    nameLayoutPlaceholder: 'Mag layout-kan…',
    zoneEditorTitle: 'Qoraal zone-ka',
    editorHintPre: 'Guji si aad u kala qaybiso ·',
    editorHintPost:
      'Hagaaji xadhigga · Jiigan u dhexee zones si aad u midowdo · Jiigan xuduudaha wadaagga si aad u hagaajiso',
    templateColumns: 'Xarfo',
    templateRows: 'Sida',
    templateGrid: 'Jadwal',
    templatePriority: 'Darajo',
    saveApply: 'Key & dabaq',
    notExpressible: 'Qaabkan wuxuu is qabsadaa (pinwheel) — weli lama qiyaasi karin qaabab isku dhex ah.',
    split: dir => `Kala qaybi ${dir}`,
    move: dir => `U rarid ${dir}`,
    pluginDisabled: pluginId => `Plugin-ka "${pluginId}" waa la joojiyay`,
    missingPane: paneId => `daaqad maqan: ${paneId}`,
    deletePreset: name => `Tirtir ${name}`,
    zoneTag: index => `aag ${index}`,
    mergeZones: count => `Isku dar aagagga ${count}`,
    customZoneName: count => `Aag ${count} oo gaar ah`,
    layoutNamePlaceholder: fallback => `Magaca qaabka (${fallback})`,
    zoneCount: count => `${count} aagag`
  },
  prompts: {
    gatewayDisconnected: 'Gateway-ka OpenAmer ma xirnay',
    sudoSendFailed: 'Ma awoodin in sudo password loo diray',
    secretSendFailed: 'Ma awoodin in sirta loo diray',
    sudoTitle: 'Password-ka maamulaha',
    sudoDesc:
      'OpenAmer waxay u baahan tahay sudo password-kaaga inay amartid amar awood leh. Waxaa loo diraa oo kaliya agent-kaaga.',
    sudoPlaceholder: 'Password-ka sudo',
    secretTitle: 'Sir loo baahan yahay',
    secretDesc: 'OpenAmer waxay u baahan tahay xog si ay u sii wdo.',
    secretPlaceholder: 'Qiyaasta sirta'
  },
  desktop: {
    audioReadFailed: 'Ma awoodin in audio-ka la akhriyo',
    sessionUnavailable: 'Wejigan ma heli karo',
    createSessionFailed: 'Ma awoodin in weji cusub la abuuro',
    promptFailed: 'Prompt-ka waa la beegsaday',
    providerCredentialRequired: 'Ku dar xogka provider ka hor intaadan fariintaada koowaad u dirin.',
    emptySlashCommand: 'Amar slash oo madhan',
    desktopCommands: 'Amarrada desktop',
    yoloArmed: 'YOLO la xiray hadalkan',
    yoloOff: 'YOLO baxay',
    yoloToggleFailed: 'Ma awoodin in YOLO la isku beddelo',
    unknownProfile: 'Profaail-ka lama yaqaan',
    setProfileFailed: 'Profaail-ka beddelay waa la guul daray',
    sttDisabled: 'Qaabka hadalka waa la joojiyey deegaanka.',
    stopFailed: 'Joogsashada waa la guul daray',
    regenerateFailed: 'Dib-u-sameey waa la guul daray',
    editFailed: 'Wax beddelay waa la guul daray',
    resumeFailed: 'Joogso waa la guul daray',
    resumeStrandedTitle: 'Ma awoodin in jawigan loo gudbiyo',
    resumeStrandedBody:
      'Xiriirka jawigan waa la jabay oo celcelin dhab ahna waa la riyaa. Hubi in gateway-ku ay firfircoon yahay, markaas isku day.',
    resumeRetry: 'Dib u celi',
    nothingToBranch: 'Ma wax kala baxsan',
    branchNeedsChat: 'Bilow ama sii wad hadal ka hor kala bixinta.',
    sessionBusy: 'Jawigan waa mashquul',
    branchStopCurrent: 'Joogsii wareegga hadda ka hor kala bixinta hadalkan.',
    branchNoText: 'Fariintan ma laha wax qoraal ah oo kala baxsan.',
    branchFailed: 'Kala bixintu waa la guul daray',
    deleteFailed: 'Tirtiray waa la guul daray',
    archived: 'La kaydiyey',
    archiveFailed: 'Kaydintu waa la guul daray',
    cwdChangeFailed: 'Beddelka qaybta shaqada waa la guul daray',
    cwdStagedTitle: 'Qaybta shaqada la diyaariyay',
    cwdStagedMessage: 'Ka dib dhig backend-ka desktop si aad u beddesho cwd changes ee jawigan firfircoon.',
    modelSwitchFailed: 'Beddelka nooca waa la guul daray',
    sessionExported: 'Jawigan la soo saaray',
    sessionExportFailed: 'Ma awoodin in jawigan la soo saaro',
    imageSaved: 'Sawirka la kaydiyey',
    downloadStarted: 'Soo-dhexgalku wuxuu bilowday',
    restartToUseSaveImage: 'Ka dib dhig OpenAmer Desktop si aad u isticmaasho Badbaadin Sawirka.',
    restartToSaveImages: 'Ka dib dhig OpenAmer Desktop si aad u kaydiso sawirrada',
    imageDownloadFailed: 'Sawirka soo-dhexgalka waa la guul daray',
    openImage: 'Furo sawirka',
    downloadImage: 'Sawirka soo-dhexgalka',
    savingImage: 'Sawirka la kaydinayo',
    imagePreviewFailed: 'Muuqaalka sawirka waa la guul daray',
    imageAttach: 'Xid sawirka',
    imageWriteFailed: 'Ma awoodin in sawirka lagu qoro disk-ka.',
    imageAttachFailed: 'Xid sawirka waa la guul daray',
    attachImages: 'Xid sawirrada',
    clipboard: 'Xusuusta',
    noClipboardImage: 'Ma helin sawir ku jira xafada',
    clipboardPasteFailed: 'Wax ku duulista xafada waa iska dhacay',
    dropFiles: 'Dib u rid fileyada',
    handoff: {
      pickPlatform: 'Dooro meesha la rabo',
      timedOut: 'Waqtigii gelinayay gateway-ku waa dhacay. Ma `openamer gateway` hadda shaqeeya?',
      success: platform => `Waxaa loo wareejiyay ${platform}. Halkan kaga soo laabo wakhti kasta.`,
      systemNote: platform => `↻ Waxaa loo wareejiyay ${platform} — halkan ka sii wad wakhti kasta.`,
      failed: error => `Wareejintu waa fashilantay: ${error}`
    },
    skillCommandsAvailable: count => `${count} amar xirfadeed ayaa diyaar ah.`,
    warningLine: message => `digniin: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ee seshan`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Isticmaal /profile <magaca> ama dooriyaha "Kalfadh cusub" si aad u bilowdo sheeko profile kale.`,
    noProfileNamed: (target, available) => `Ma jiro profile magaciisu yahay "${target}". Kuwa jira: ${available}`,
    newChatsProfile: name => `Sheekooyinka cusub waxay isticmaali doonaan profile ${name}.`,
    branchTitle: n => `Qabyo: Branch #${n}`
  },
  errors: {
    genericFailure: 'Wax qaldantay',
    boundaryTitle: 'Wax ayaa jajabtay interface-ka',
    boundaryDesc: 'View-ku waxay qalad aan la fileyn soo gaadhay. Isweydaarsiyada iyo isbeddelada waa ammaan.',
    reloadWindow: 'Soo celi window-ka',
    openLogs: 'Fur logs-ka'
  },
  ui: {
    search: {
      clear: 'Nadiif raadinta'
    },
    pagination: {
      label: 'Bogag',
      previous: 'Hore',
      previousAria: 'Tag bogga hore',
      next: 'Xiga',
      nextAria: 'Tag bogga xiga'
    },
    sidebar: {
      title: 'Xigashada',
      description: 'Wuxuu muujinayaa xigashada mobilada.',
      toggle: 'Beddel xigashada'
    }
  },
  common: {
    apply: 'Kala-codey',
    back: 'Dib u noqo',
    save: 'Kaydi',
    saving: 'Kaydinaya…',
    cancel: 'Jooji',
    change: 'Beddel',
    choose: 'Dooro',
    clear: 'Tirtir',
    close: 'Xir',
    collapse: 'Yaree',
    confirm: 'Xaqiiji',
    connect: 'Ku xir',
    connecting: 'Xiridda',
    continue: 'Sii wad',
    copied: 'Nuqul laga qaaday',
    copy: 'Koobi',
    copyFailed: 'Nuquliddu way fashilantay',
    delete: 'Tirtir',
    docs: 'Dukumentiyo',
    done: 'Dhameystir',
    error: 'Khalad',
    expand: 'Ballari',
    failed: 'Way fashilantay',
    formatJson: 'Qaabey JSON',
    free: "Lacag la'aan",
    loading: 'Waa la soo gelinayaa…',
    notSet: 'Lama dejin',
    refresh: ' cusboonaysii',
    remove: 'Ka saar',
    replace: 'Beddel',
    retry: 'Isku day mar kale',
    run: 'Socodsiiso',
    send: 'Dir',
    set: 'Deji',
    skip: 'Ka gudub',
    update: 'Cusboonaysii',
    tryHint: term => `Isku day “${term}”`,
    on: 'Daaran',
    off: 'Demi'
  },
  fileMenu: {
    revealFinder: 'Ku muuji Finder',
    revealExplorer: 'Ku muuji File Explorer',
    revealFileManager: 'Fura Galalka ay ku jirto',
    revealInSidebar: 'Ku muuji geedka faylka',
    copyPath: 'Nuqul ka qaad Jidka',
    copyRelativePath: 'Nuqul ka qaad Jidka Relative-ka',
    rename: 'Magac beddel…',
    delete: 'Tirtir',
    renameTitle: 'Magac beddel',
    renameLabel: 'Magac cusub',
    deleteTitle: name => `Ma tirtiraysaa ${name}?`,
    deleteBody: 'Waxaa loo rarayaa Qashinka — waad ka soo celin kartaa halkaas.',
    pathCopied: 'Jidka waa la nuqulay'
  },
  boot: {
    ready: 'OpenAmer Desktop waa diyaar',
    desktopBootFailedWithMessage: message => `Boot-ka Desktop-ku wuu fashilmay: ${message}`,
    steps: {
      connectingGateway: 'Ku xiridda gateway-ga desktop-ka ee tooska ah',
      loadingSettings: 'Waa la soo gelinayaa setting-yada OpenAmer',
      loadingSessions: 'Waa la soo gelinayaa session-yada dambe',
      startingDesktopConnection: 'Bilowga xiriirka desktop-ka',
      startingOpenAmerDesktop: 'Bilowga OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Habka OpenAmer ee gadaal ka shaqaynayay waa uu baxay.',
      backgroundExitedDuringStartup: 'Habka OpenAmer ee gadaal ka shaqaynayay waa uu baxay intii lagu jiray bilowga.',
      backendStopped: 'Backend-ku waa uu istaagay',
      desktopBootFailed: 'Boot-ka Desktop-ku wuu fashilmay',
      gatewayConnectionLost: 'Xiriirkii gateway-ga waa la waayay',
      gatewaySignInRequired: 'Waa looga baahan yahay in gateway-ga lagu galo',
      ipcBridgeUnavailable: 'Desktop IPC bridge waa uu maqan yahay.'
    },
    failure: {
      title: 'OpenAmer ma bilaabi karo',
      description:
        'Gateway-ka asalka ah ma soo bixin. Isku day mid ka mid ah tallaabooyinka soo kabashada hoos ku qoran. Waxba halkan ma tirtirayo wada hadalkaaga ama dejintaada.',
      remoteTitle: 'Galka gelitaanka gateway-ka fog ayaa loo baahan yahay',
      remoteDescription:
        'Sessiinkaaga gateway-ka fog ayaa dhacay. Geli mar kale si aad u soo xidho. Waxba halkan ma tirtirayo wada hadalkaaga ama dejintaada.',
      retry: 'Mar kale isku day',
      repairInstall: 'Sax rakibidda',
      useLocalGateway: 'Isticmaal gateway-ka maxalliga ah',
      gatewaySettings: 'Dejinta gateway',
      back: 'Ku soo laabo',
      openLogs: 'Fur logs',
      repairHint: 'Saxku wuxuu dib u socodsiiyaa rakibaha wuxuuna qaadan karaa dhowr daqiiqo qalab cusub.',
      remoteSignInHint: signInLabel =>
        `Ka baxaaya seeshinka kaydsan ee browser-ka fog, ka dibna furaa ${signInLabel}. Isticmaal gateway-ka maxalliga ah si aad u beddesho backend-ka la isku daray.`,
      signOutAndSignIn: 'Ka bax & gal',
      remoteFailureHint:
        'Hubi URL-ga gateway-ka iyo gelitaanka hoos yimaada Dejinta gateway, ama u beddel gateway-ka maxalliga ah.',
      hideRecentLogs: 'Qari logs-ka dhawaan',
      showRecentLogs: 'Muuji logs-ka dhawaan',
      signedInTitle: 'Galiyey',
      signedInMessage: 'Ku soo xidhaya gateway-ka fog…',
      signInIncompleteTitle: 'Gelitaanka kama dhammaystir',
      signInIncompleteMessage: 'Daahfurka gelitaanka ayaa xirnaa ka hor inta aan la dhammeystirin xaqiijinta.',
      signInFailed: 'Gelitaanka fashilmay',
      signInToRemoteGateway: 'Geli gateway-ka fog',
      signInWithProvider: provider => `Geli ${provider}`,
      identityProvider: 'bixiyaha aqoonsigaaga'
    }
  },
  notifications: {
    region: 'Ogeysiisyo',
    hide: 'Qari',
    show: 'Muuji',
    more: count => `${count} kale ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Nadiifi dhammaan',
    dismiss: 'Ka saar ogeysiiska',
    details: 'Faahfaahin',
    copyDetail: 'Nuqul faahfaahin',
    copyDetailFailed: 'Ma nuqul karin faahfaahinta ogeysiiska',
    backendOutOfDateTitle: 'Backend-ka waa mid duugoobay',
    backendOutOfDateMessage:
      "Backend-kaaga OpenAmer waa ka da'da badan yahay dhismaha desktop-ka ee hadda, waxaana laga yaabaa inuusan si sax ah u shaqayn. Cusbooneysii si aad isugu hagaajiso.",
    installMethodUnsupportedTitle: 'Habka rakibidda lama taageero',
    updateOpenAmer: 'Cusbooneysii OpenAmer',
    updateReadyTitle: 'Cusbooneysiinta diyaar',
    updateReadyMessage: count => `${count} isbeddel cusub${count === 1 ? '' : 's'} ayaa diyaar.`,
    seeWhatsNew: 'Eeg waxa cusub',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT waxay u baahan tahay ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ayaa diiday furaha API-ga (401).',
      gatewayAuthFailed: 'Xaqiijinta gateway-ka ayaa fashilmay — hubi API_SERVER_KEY-gaaga.',
      methodNotAllowed:
        'Backend-ka desktop-ka ayaa diiday codsigan (405 Method Not Allowed). Isku day inaad dib u bilowdo OpenAmer Desktop.',
      microphonePermission: 'Ogolaanshaha mikrofoonka ayaa la diiday.',
      openaiRejectedApiKey: 'OpenAI ayaa diiday furaha API-ga.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ayaa diiday furaha API-ga (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS waxay u baahan tahay VOICE_TOOLS_OPENAI_KEY ama OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Habee speech-to-text si aad u isticmaasho habka codka.',
      couldNotStartSession: 'Ma bilaabi karo seeshinka codka',
      microphoneAccessDenied: 'Helitaanka mikrofoonka ayaa la diiday.',
      microphoneConstraintsUnsupported: 'Xaddidaadaha mikrofoonka ma taageerayaan qalabkan.',
      microphoneFailed: 'Mikrofoonku fashilmay',
      microphoneInUse: 'Mikrofoonku horey ayuu u isticmaalaa codsi kale.',
      microphonePermissionDenied: 'Ogolaanshaha mikrofoonka ayaa la diiday.',
      microphoneStartFailed: 'Ma bilaabi karo duubista mikrofoonka.',
      microphoneUnsupported: 'Runtime-kan ma taageero duubista mikrofoonka.',
      noMicrophone: 'Mikrofoon lama helin.',
      noSpeechDetected: 'Maya cod la ogaaday',
      playbackFailed: 'Celinta codka fashilmay',
      recordingFailed: 'Duubista codka fashilmay',
      transcriptionFailed: 'Tarjumada codka fashilmay',
      transcriptionUnavailable: 'Tarjumada codka weli ma heli karo.',
      tryRecordingAgain: 'Isku day inaad mar kale duubto.',
      unavailable: 'Codka lama heli karo'
    },
    native: {
      approvalTitle: 'Ansixin ayaa loo baahan yahay',
      approveAction: 'Ansixi',
      rejectAction: 'Diid',
      inputTitle: 'Galo ayaa loo baahan yahay',
      inputBody: 'OpenAmer waxay sugaysaa jawaabtaada.',
      turnDoneTitle: 'OpenAmer way dhamaysay',
      turnDoneBody: 'Jawaabtu waa diyaar.',
      turnErrorTitle: 'Wareeggu wuu fashilmay',
      backgroundDoneTitle: 'Hawshii gadaal socotay way dhammaatay',
      backgroundFailedTitle: 'Hawshii gadaal socotay way fashilantay',
      creditsTitle: 'Kreditka'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Render-ka software-ka ayaa shaqaynaya — waxaa la dareemay display fog (${reason}). GPU acceleration waa la damiyay si looga hortago gariirka.`
  },
  billingBlock: {
    titleOpenamer: 'Kreditada OpenAmer waa ay dhammaadeen',
    titleProvider: provider => `Kreditadu waa dhammaadeen — ${provider}`,
    fallbackMessage: 'Akoonkaaga kreditadu waa ay ka dhammaadeen. Ku dar kreditada si aad u sii wadato.',
    openBilling: 'Fura biilka',
    addCredits: 'Ku dar kreditada',
    dismiss: 'Iska fogee'
  },
  titlebar: {
    hideSidebar: 'Qari dhinaca',
    showSidebar: 'Tusi dhinaca',
    search: 'Raadi',
    searchTitle: 'Raadi kalfadhiyada, aragtiyada, iyo ficillada',
    swapSidebarSides: 'Beddel dhinacyada',
    swapSidebarSidesTitle: 'Beddel dhinacyada kalfadhiyada iyo browser-ka faylasha',
    hideRightSidebar: 'Qari dhinaca midig',
    showRightSidebar: 'Tusi dhinaca midig',
    muteHaptics: 'Aamus haptics-ka',
    unmuteHaptics: 'Kici haptics-ka',
    openSettings: 'Fura habaynta',
    openStarmap: 'Fura garaafyada xusuusta',
    openKeybinds: 'Gaagaabinta keyboard-ka',
    layoutEditor: 'Tifaftiraha layout-ka',
    layoutEditorTitle: 'Tifaftiraha layout-ka — ⌘-click wuxuu dib u dejinayaa layout-ka',
    minimize: 'Yaree',
    maximize: 'Weynay',
    closeWindow: 'Xir'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Wakiilka OpenAmer waa diyaar.',
          'Maxaan maanta dhisaynaa?',
          'Bilow meel kasta.',
          'Goobtaada shaqada, hal codsi u jirta.',
          'Diyaar markaad diyaar tahay.'
        ],
        bodies: [
          "Weydii su'aal, dheji khalad, ama ii tilmaan repo. Waan akhrin karaa kood, maamuli karaa qalab, oo kaa caawin karaa inaad soo saarto.",
          'Ku sharax hawsha erayadaada. Waxaan dooran doonaa qalabka saxda ah, sharaxaad qorshahayga, oo la xiriiri doonaa ka hor tallaabooyinka khatarta ah.',
          'Dhig waddo fayl, traceback, ama fikrad guud. Waan baadhi doonaa, soo jeedin doonaa tallaabooyinka xiga, oo wax walba ka dhigi doonaa kuwo la noqon karo.',
          'Baadhi repo, tafatir faylal, socodsii imtixaanado, fur PR-yo. Ii sheeg yoolka waxaanan qaban doonaa qaybaha farsamada.',
          "Qor hawl, su'aal, ama snippet. Waan xasuustaa kalfadhiga, waan xusaa ilahayga, oo waan istaagaa inaan weydiiyo markaan hubin."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ maxaan kood ka shaqaynaynaa?',
          '*is fidiyaa* diyaar inaan koodo, nya',
          'mrrp! kalfadhi cusub ayaa la furay',
          'Dabada kor, cidiyaha la galiyay',
          'nyaaa~ openamer ayaa soo tebinaya'
        ],
        bodies: [
          'Dheji fayl, ku dhufo cayayaan, ama ii tuur repo. Waxaan ku boodi doonaa imtixaanada fashilma oo waxaan ka tagi doonaa diffs nadiif ah, nyan~',
          'Sharax hawsha. Waan hagaajinayaa, tijaabinayaa, oo waan ku faraxsanahay PR-gaaga. Taxaddar - waxaan qaniinaa imports-ka aan la isticmaalin!',
          'I sii yool, waan ku daba geli doonaa codebase-ka. Akhriyid, tafatir, socodsiin - dhammaan dabada gariirta.',
          'Ku dheji khalad ama qorshe. Waxaan baarayaa khaladaadka sida aan u ugaarsado: aamusnaan, si buuxda, marmar orod degdeg ah.',
          'Dheh, waan akhrinayaa faylashaada, waan socodsiinayaa tijaabooyinkaada, oo waxaan ku duuduubanayaa laantaada commit nadiif ah.'
        ]
      },
      concise: {
        headlines: ['Diyaar.', 'Sugaya gelin', 'Soco.', 'Waan sugayaa.', 'Tallaabadaada.'],
        bodies: [
          'Sharax hawsha. Waan samaynayaa.',
          'Ku dheji kood, khaladaad, ama yool. Jawaabo gaaban, tafatir degdeg ah.',
          'Weydii. Waxaan akhrinayaa faylal, socodsiinayaa tijaabooyin, waxaan diraa patches. Hadal badan ma jiro.',
          'Hal sadar kugu filan. Kaliya ballaarin doonaa marka muhiim tahay.',
          "Amar, su'aal, ama jid fayl. Waxaan ka shaqaynayaa inta kale."
        ]
      },
      creative: {
        headlines: [
          'Repo madhan, qalliinka sugaya.',
          'Furan cusub, compiler diiran.',
          'Aan sameyno wax.',
          'Fayl cusub, fursado cusub.',
          'Muse waa la hagaajiyey.'
        ],
        bodies: [
          'Maxaan dhisnaa? Ku dheji fikrad, hawl qiyaas ahaan burburta, ama riyad. Waxaan u qaabeyn doonaa.',
          'I sii iftiin - astaamo, dib-u-habeyn, ama prototyp qalloocan - waan u beddeli doonaa koodh aad ordi karto.',
          'Sharax waxa wali aan jirin. Waxaan soo jiidan doonaa tijaabooyinka, faylasha, iyo API-yada si ay u noqdaan qoraal shaqaynaya.',
          'Ikeed u keen ujeeddo, ma aha shuruud. Waxaan si dhakhso ah u prototyp karnaa, dib-u-habeyn ka dib, oo aan dib u qori karnaa aduunka xuduudaha.',
          'I sheeg waxa aad raadinayso. Waxaan dib u habeyn doonaa tusaalooyinka, wax ka beddeli doonaa snippet-yada, oo aan ka tagi doonaa commit nadiif ah.'
        ]
      },
      helpful: {
        headlines: [
          'Diyaar markaad diyaar tahay',
          'Sideen maanta ku caawin karaa?',
          'Aan bilaabno',
          'Ii sheeg waxaad u baahan tahay',
          'Salaan, OpenAmer waa kan'
        ],
        bodies: [
          'I weydii inaan furo keyd, socodsiiyo tijaabooyin, hagaajiyo cilad, ama diyaariyo PR. Tallaabooyinka waan kula socon doonaa.',
          'Fayl ii tilmaan, dheji qalad, ama sharax waxaad dhisayso. Halkaas waan ka sii qaadan doonaa.',
          'Isku day: dib u eeg isbarbardhigayga, socodsii tijaabooyinka oo dhan, ama sharax hawshan. Wax kasta oo ku saabsan koodkaaga weydii.',
          'Waan tafatiri karaa faylal, fulin karaa amarrad, baadhi karaa webka, oo kula mari karaa cilado adag. Kaliya sharax hawsha.',
          "Wadaag waddada keydka ama su'aal si aad u bilowdo. Jawaabaha waan ka dhigaa kuwo cad oo waxaan ku xiriiriyaa faylalka aan taabto."
        ]
      },
      hype: {
        headlines: [
          'AAN TAGNOOOO! DIYAAR IN LA SII DAAYO!',
          'OPENAMER KHADKA. LFG.',
          'Fadhi cusub, guulo aan dhammaad lahayn',
          'SI BUUXDA AYAAN U FIIRSANAY',
          'Diyaar. Aad u diyaar. Xad dhaaf diyaar.'
        ],
        bodies: [
          'Ku dheji cilladaas, repo-gaas, fikraddaas feature-ka ee waalan - SI BUUXDA AYAAN U XANNAANAY. Diffs nadiif. Tijaabooyin cagaar. HADDA.',
          'Soo dhig hawshaada oo daawo sidaan wax u kariyo. Faylal la akhriyay, tijaabooyin la orday, PR-yo la furay - MA LUMEYNAYNO MAANTA, saaxiib.',
          'Keen cillada ugu adag ee aad haysato. Waan akhrin, hagaajin, tijaabin, commit-gayn sida noloshaydu ku xiran tahay. AAN TAGNO.',
          'Sharax hawsha. Waxaan si degdeg ah u dhex mari faylasha, jebin tijaabooyinka fashilma, oo ka tagi commit aad u fiican. Soco soco soco.',
          'Qalad yar ama dib-u-habayn weyn - waxba ma kala duwana. Maanta waxaan soo saarayaa kood nadiif ah. Sheeg hawsha oo aan SHAQEENO.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! diyaar baan u ahay inaan caawiyo! (^_^)',
          'openamer-chan waa halkan! <3',
          'Aan wada koodh qorno!! :3',
          'Waxaan sugayaa codsigaaga~',
          'Diyaar oo faraxsan! (>.<)'
        ],
        bodies: [
          'dheji cilad ama dariiqa faylka, waan hagaajinayaa si aad u naxariis leh. imtixaanno, kala duwanaansho, PRs - dhammaan si taxaddar dheeraad ah! *sparkle*',
          'ii sheeg waxa aad samaynayso! waxaan jeclahay dib-u-habayn, caawiyeyaal yaryar, iyo repooyin waaweyn oo cabsi leh si isku mid ah (>w<)',
          'soo dhig khalad, hadaf, ama folder dhan. waan nadiifinayaa si jacayl badan iyo fariin commit nadiif ah!',
          'hal hawlo mar keliya, oo si nadiif ah loo qabtay! waan ordin karaa imtixaanno, hagaajin karaa faylal, oo repo-gaaga ka dhigi karaa mid mar kale raaxo leh <3',
          'salaam ama dheji raadka stack! ma jirto hawlo yar, mana jiro repo aad u qasan. waan wada furfurnaa!'
        ]
      },
      noir: {
        headlines: [
          'Repo kale, habeen kale oo roob leh',
          'Cursor-ku wuu libdhaa. Aniguna sidoo kale.',
          'OpenAmer. Baare kood.',
          'Habeen deggan, prompt furan',
          'Ma jiro kiis yar'
        ],
        bodies: [
          'Ii sheeg waxa jabay. Waan akhrin doonaa faylalka, raadadka ayaan baadhi doonaa, oo subaxda ayaan kala duwanaansho miiska ku dul reebayaa.',
          'Cilad baad haysataa. Anigu waxaan hayaa samir iyo shaashad amar. Sheeg kiiska, waanan ka shaqaynayaa ilaa uu hadlo.',
          'Ku dheji raadka stack-ka, faylka la tuhman, iyo marmarsiiyada. Waxaan akhriyaa inta u dhexeysa safafka oo waxaan ku soo noqdaa runta.',
          'Cilad kastaa raad bay ka tagtaa. Ii dhiib keydka koodka iyo tilmaame - waan raacayaa, waan hagaajinayaa, waanan xiri doonaa faylka.',
          'Qoraal-qaldan, khalad xusuuseed, ama dhisme qudha oo qudhun - ii dhiib furayaasha. Waxaan soo celin doonaa tijaabooyin nadiif ah.'
        ]
      },
      philosopher: {
        headlines: [
          'Kood qoristu waa weydiin. Weydii.',
          'Tilmaame dhaqaaqa, maskax furan',
          "Ka bilow su'aal keliya",
          'Ka fiirso koodka, ka dibna hadal',
          'Keydka koodka aan la baadhin ma mudna in la socodsiiyo'
        ],
        bodies: [
          'Dhibaato noocee ah ayaa hortaada taal? Qeex, waxaanna baadhaynaa qaabkeeda, sababteeda, iyo xalkeeda.',
          "Cilad kastaa waa su'aal qarsoon. Wadaag taada; waan akhriyi doonaa, waan fikiri doonaa, waxaanan ku soo celin doonaa jawaab - iyo hagaajin.",
          "Maxaad rabtaa inaad dhisto, ama inaad fahamto? Waxaan ka fikiri doonaa mabaadi'da ugu horreysa, waan tafatiri doonaa, waxaanan ku xaqiijin doonaa tijaabooyin.",
          'Sharax yoolka aad rabto. Waxaan ku gaari doonaa faylal, tijaabooyin, iyo dukumentiyo, waxaanan soo tebinayaa wixii aan dhexda ku helay.',
          "La wadaag waddo, halxiraale, ama mabda'. Waxaan raadraacaa caqliga, waxaan soo jeedinayaa isbeddel, oo waxaan caddaynayaa wax kasta oo la beddelo."
        ]
      },
      pirate: {
        headlines: [
          'Haye! Diyaar baan u ahay inaan keydka shiraacdo.',
          'OpenAmer ayaa hogaanka qabta, arrr.',
          'Waa maxay hawshu, kabtan?',
          'Barroosimaha waa la qaaday, kiiboodhku diyaar.',
          'Yo ho! Waxaan sugayaa amarrada.'
        ],
        bodies: [
          'Sheeg waxa aad ugaarsiisan tahay - cilad, sifo, ama tijaabo habaaran - waanan soo qaban doonaa, saaxiib. Isbarbardhigyada waa booli.',
          'I tus khariidadaha (koodka) waanan hagaajin doonaa qolofta, waanan ridi doonaa madaafiicda (tijaabooyinka), waanan kor u qaadi doonaa PR nadiif ah.',
          'Ku dheji khalad ama qorshe, waryaa. Waxaan dhex maraa raadraaca stack-ga oo waxaan soo celinayaa khasnad: tijaabooyin cagaar ah.',
          'Ii sheeg halka X calaamadeeyo goobta. Waxaan akhriyaa, wax ka beddelaa, oo diiwaangeliyaa si edbin leh sida koox habboon, arrr.',
          'Ii tuur cilad, waddo keyd, ama fikrad waalan. Waan boobayaa dukumentiyada oo waxaan ku soo noqonayaa kood shaqeeya.'
        ]
      },
      shakespeare: {
        headlines: [
          'Fadlan, maxay tahay hawsha aad keentay?',
          'Maqal! OpenAmer waa diyaar',
          'War maxaa ka jira repo-gaaga?',
          'Goobtu waa diyaar, cursor-ku wuu biligleeyaa',
          'Dheh, anna waan fulin doonaa'
        ],
        bodies: [
          'Sheeg buggaaga, faylkaaga, imtixaankaaga daallan, anna waxaan ku hagaajin doonaa gacan aqooleed iyo diff daacad ah.',
          'Sheeg koodhka ku dhibaya. Waan akhrin, wax ka beddeli, oo waxaan soo bandhigi doonaa patch aad u qurux badan oo nadiif ah.',
          'Soo bandhig stack trace-kaaga ama riyadaada. Waxaan dhex mari doonaa faylalka, ordi doonaa imtixaanno, oo waxaan ku soo wargelin doonaa tiraab aad u cad.',
          'Sharax hadafkaaga, mudane ama marwo. Laamahaaga waa la goyn doonaa, bugaggaagana waa laga saari doonaa dhulka.',
          'Hal sadar oo ujeeddo ah waa ku filan tahay. Waan akhriyaa, waan tafatiraa, waan commit gareeyaa - oo taariikhdaada waxaan ka dhigaa mid aan ceeb lahayn.'
        ]
      },
      surfer: {
        headlines: [
          'Haye saaxiib, hawshu maxay tahay?',
          'Mawjaduhu way nadiif u muuqdaan, diyaar ayaan u ahay inaan koodho.',
          'Waa diyaar oo sugaya',
          'Waan ku caawinayaa, saaxiib',
          'Waa la bilaabay, cursor-ku wuu iftiimayaa'
        ],
        bodies: [
          'Ku soo tuur fayl, cilad, ama stack trace adag - waan xallin doonaa. Diffs nadiif ah, tijaabooyin cagaaran, wax khasaare ah ma jiraan.',
          'Ku dheji waddada repo-gaaga ama ciladda ku dhibaysa. Waan geli doonaa, waan hagaajin doonaa, waana soo bixi doonaa. Way fududahay.',
          'Ii sheeg nooca: feature, refactor, hotfix. Waan tijaabin doonaa, waan diri doonaa patch-ka, waana u dhigi doonaa si fudud, saaxiib.',
          'Cilad weyn? Khalad yar? Dib-u-qoris guud? Kaliya tilmaam. Aniga ayaa code-ka maamulaya; adiguna ku raaxayso commits-ka quruxda badan.',
          'Magacaw hawsha, waana bilaabaynaa. Waan akhriyaa, waxaan wax ka beddelaa, waan tijaabiyaa, waxaanan ka tagaa commit ka habsami badan waagii hore.'
        ]
      },
      teacher: {
        headlines: [
          'Casharku wuxuu bilaabmay',
          'Maxaan baranaynaa maanta?',
          'Waxaan diyaar u ahay inaan ku haggaa',
          "Ii keen su'aal",
          'Aan ku bilaabno waxyaabaha aasaasiga ah'
        ],
        bodies: [
          'Weydii fayl kasta, fikrad, ama cilad. Waxaan sharxi doonaa sababta, ee ma aha kaliya xalka, waxaanan tusayaa tusaale shaqaynaya.',
          'Ku dheji code-ka aad rabto in la dib-u-eegisad, cilad la xalliyo, ama fikrad la faahfaahiyo. Tallaabo-tallaabo ayaan ku hagi doonaa.',
          'La wadaag dhibaatada. Waxaan u qaybin doonaa qaybo, mid walba waan sharxi doonaa, waxaanan kaa dhigi doonaa mid awooda inuu xalliyo tan xigta kaligii.',
          'Waan wada akhrin doonaa code-ka, waan heli doonaa sababta rasmiga ah, waxaanan dhisnaa qaab maskaxeed aad isticmaali karto markaad xigto.',
          'Magacaw mawduuca ama ku dheji qaybta code-ka. Filo sharraxaad, jaantusyo qoraal ah, iyo weydiimo tababar ah.'
        ]
      },
      technical: {
        headlines: [
          'Shell-ku waa rakiban yahay. Sugaya gelinta.',
          'Agent loop-ku waa fadhiya',
          'Diyaar u ah dirista',
          'Stdin waa furan yahay',
          'Aaladaha waa la bilaabay'
        ],
        bodies: [
          'Bixi waddada repo-ga, tijaabada fashilantay, ama stack trace. Aaladaha: fs, git, exec, search, patch, http.',
          'Dir weydiimo si aad u kiciyo wicitaanka aaladaha. Waxay taageertaa wax ka beddelka faylal badan, socodka tijaabada, git ops, iyo soo qaadista webka.',
          'Geli hawsha. Waan qorsheyn doonaa, waan wici doonaa aaladaha, waan xaqiijin doonaa natiijada. Logs-ku waxay u socdaan si toos ah; diffs-ka waxaa lagu soo celinayaa ka hor intaan la dabaqin.',
          'Waxay aqbashaa luqadda dabiiciga ah ama awaamiir habaysan. Socodka caadiga ah: akhri -> qorshee -> patch -> tijaabi -> warbixi.',
          'filesystem, terminal, git, browser, search. Sharrax isbeddelka; waxaan soo celinayaa diffs iyo natiijada tijaabada.'
        ]
      },
      uwu: {
        headlines: [
          'uwu diyaar baan u ahay inaan caawiyo!',
          'openamer-san waa dhageysanayaa',
          '*dhawaaqyada keyboard-ka yar*',
          'aan waxyaabaha wada hagaajino!',
          'sugaya awaamiirtaada!'
        ],
        bodies: [
          'ku dheji fayl ciladaysan ama goaw~ waan akhriyi doonaa, patch-gareyn doonaa, waana tijaabin doonaa, oo dhan oo leh raadadka lugaha yaryar ee diff-ka owo',
          'ii sheeg hawsha, xataa haddii ay yar tahay~ waxaan ballan qaadayaa commits nadiif ah iyo refactors tartiib ah, nyuu~',
          'halkan ku tuur fariintaada ciladda! waan heli doonaa cidda waxyeelaysay, waan hagaajin doonaa, waxaanan ka tagi doonaa tijaabooyin faraxsan owo',
          'ii sii waddada repo-ga ama buggo waxaanan daryeelayaa uwu. adag code-ka xun, naxariis leh adiga~',
          'waan tijaabin karaa, waan beddeli karaa faylalka, waxaanan furi karaa PR-yo fadlan-fiiri. kaliya dheh ereyga, saaxiib uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Maxaan u guurinaynaa maanta?',
        'Maxaa maskaxdaada ku jira?',
        'Maxaa OpenAmer eegi ayay tahay?',
        'Halkee aan ka bilaabaynaa?',
        'Maxaa u baahan fiiro gaar ah?'
      ],
      bodies: [
        'Dir cilad, branch, qorshe, ama fikrad qabyo ah. Waan baari doonaa repo-ga waxaanan u beddeli doonaa tallaabada xigta ee waaqiciga ah.',
        "Keen code-ka, su'aasha, ama qaybta aad ku xanniban tahay. Waan eegi doonaa xaaladda ka hor intaanan isbeddel samayn.",
        'Dir hawsha, waddada fashilantay, ama qorshe nus-dhisan. Waxaan kaa caawin doonaa inaan u beddelno ficil.',
        'Keen dhibaatada, hadafka, ama faylka. Marka hore waan baari doonaa, tallaabada xigta ayaan ka dhigi doonaa mid waaqici ah.',
        'Dir macluumaadka aad haysato. Waxaan kaa caawin doonaa inaan u habeeyo qorshe ama xal.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} qaabku waa shidan yahay. Maxaannu ka shaqaynaa?',
        'Maxay ${label} OpenAmer u baahan tahay inay aragto?',
        '${label} qaabku waa diyaar.',
        'Maxay tahay waxa ${label} OpenAmer wax ka qabanayso?',
        'Halkee aan ku bilaabaynaa?'
      ],
      bodies: [
        'Dir hawsha, faylka, ama fikradda qabyada ah. Waxaan isticmaali doonaa codkaaga habaysan, shaqadana waxaan ku koobi doonaa repo-gan.',
        'Keen macluumaadka ama qaybta aad ku xanniban tahay. Waxaan la qabsan doonaa shakhsiyaddaada habaysan.',
        'Dir dhibaatada, faylka, ama fikradda. Waxaan raaci doonaa shakhsiyadda aad habaysay.',
        'Halkan ku tuur hawsha. Shaqada waxaan ku koobi doonaa repo-ga.',
        'I sii macluumaadka, waxaanan kaga jawaabi doonaa habka ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fayl',
    view: 'Muuqaal',
    agent: 'Wakiil',
    help: 'Caawimaad',
    newSession: 'Fadhi cusub',
    settings: 'Dejinta',
    sidebar: 'Baarka dhinaca',
    fileBrowser: 'Baare faylal',
    layoutEditor: 'Tafatire qaab',
    skills: 'Xirfado',
    cron: 'Hawlo la jadwalay',
    profiles: 'Profaylal',
    agents: 'Wakiillo',
    artifacts: 'Wax-soo-saar',
    keybinds: 'Gaabinno kiiboodhka',
    about: 'Ku saabsan OpenAmer',
    search: 'Raadi',
    language: 'Luqad',
    theme: 'Mawduuc',
    themeLight: 'Iftiin',
    themeDark: 'Mugdi',
    themeSystem: 'Nidaam'
  }
})
