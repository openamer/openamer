import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// hy — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const hy = defineLocale({
  common: {
    apply: 'Համապատասխանեցնել',
    back: 'Հետը',
    save: 'Պահպանել',
    saving: 'Պահպանում է…',
    cancel: 'Չեղարկել',
    change: 'Փոխել',
    choose: 'Ընտրել',
    clear: 'Մաքրել',
    close: 'Փակել',
    collapse: 'Փակել',
    confirm: 'Հաստատել',
    connect: 'Միացնել',
    connecting: 'Միանում է',
    continue: 'Շարունակել',
    copied: 'Պատճենվեց',
    copy: 'Պատճենել',
    copyFailed: 'Պատճենելի չստացվեց',
    delete: 'Ջնջել',
    docs: 'Փաստաթղթեր',
    done: 'Պատրաստ է',
    error: 'Սխալ',
    expand: 'Բացել',
    failed: 'Ձախողվեց',
    formatJson: 'Ձևաչփոխել JSON',
    free: 'Անվճար',
    loading: 'Բեռնում է…',
    notSet: 'Սահմանված չէ',
    refresh: 'Թարմացնել',
    remove: 'Հեռացնել',
    replace: 'Փոխարինել',
    retry: 'Կրկին փորձել',
    run: 'Գործարկել',
    send: 'Ուղարկել',
    set: 'Սահմանել',
    skip: 'Բեթ բաց',
    update: 'Սահմանոարկել',
    on: 'Միացված',
    off: 'Անջատված',
    tryHint: term => `Փորձիր «${term}»`
  },
  fileMenu: {
    revealFinder: 'Ցուցադրել Finder-ում',
    revealExplorer: 'Ցուցադրել File Explorer-ում',
    revealFileManager: 'Բացել պարունակող պանակը',
    revealInSidebar: 'Ցուցադրել ֆայլերի ծառում',
    copyPath: 'Պատճենել ուղին',
    copyRelativePath: 'Պատճենել հարաբերական ուղին',
    rename: 'Վերանվանել…',
    delete: 'Ջնջել',
    renameTitle: 'Վերանվանել',
    renameLabel: 'Նոր անուն',
    deleteTitle: name => `Ջնջե՞լ ${name}-ը`,
    deleteBody: 'Այն կտեղափոխվի զամբյուղ — այնտեղից կարող ես վերականգնել։',
    pathCopied: 'Ուղին պատճենվեց'
  },
  settings: {
    gateway: {
      modeTitle: 'Կապի ռեժիմ',
      localTitle: 'Տեղային մուտքավոր',
      localDesc:
        'Գործարկել անհայտական OpenAmer հետները localhost-ում։ Սա լռելյայն տարբերակն է և աշխատում է առանց ինտերնետի։',
      inheritTitle: 'Օգնալյան մուտքավոր',
      inheritDesc: 'Հեռացնել այս պրոֆիլի �override-ը և օգտագործել լռելյայն կապը։',
      remoteTitle: 'Հեռակառ մուտքավոր',
      remoteDesc: 'Կապել այս աշխատասեղնակը հեռակառ OpenAmer հետների հետ։',
      remoteAuthHint:
        'Տեղային մուտքավորները հետտեղվում են OAuth-ով կամ օգտագործողի անունով և գաղտնաբառով, իսկ ինքնիշխան տեղադրվածները՝ սեսիայի տոկենով։',
      cloudDesc: 'Մեկ անգամ մուտք գործարկել OpenAmer Cloud-ում և ընտրել ձեր հաշվի ագենտներից՝ առանց URL պատկելու։',
      cloudSignIn: 'Մուտք գործարկել OpenAmer Cloud-ում',
      cloudSignedIn: 'Մուտք է գործարկվել OpenAmer Cloud-ում',
      cloudNeedsSignIn: 'Մուտք գործարկեք OpenAmer Cloud-ում՝ ձեր հաշվի ագենտները գտնելու համար։',
      cloudSignedInDesc: 'Դուք մուտք եք գործարկել։ Ընտրեք ագենտ ստորև՝ սեսիան ինքնաբերաբար թարմացվում է։',
      cloudAgentsTitle: 'Ձեր ագենտները',
      cloudOrgPickerTitle: 'Ընտրեք կազմակերպություն',
      cloudOrgSelect: 'Ընտրել',
      cloudOrgChange: 'Փոխել կազմակերպությունը',
      cloudLoadingAgents: 'Ձեր ագենտները բեռնվում են…',
      cloudNoAgents: {
        before: 'Այս հաշվում ագենտներ չեն գտնվել։ Ստեղծեք մեկը',
        linkText: 'OpenAmer պորտալում',
        after: ', ապա թարմացրեք։'
      },
      cloudRefresh: 'Թարմացնել',
      cloudConnect: 'Կապել',
      cloudConnecting: 'Կապվում է…',
      cloudDiscoverFailed: 'Ձեր OpenAmer Cloud ագենտները բեռնել չհաջողվեց',
      cloudConnectFailed: 'Այդ ագենտին կապվել չհաջողվեց',
      cloudSignInFailed: 'OpenAmer Cloud-ի մուտքը ձախողվեց',
      cloudSignedOutTitle: 'Ելք է կատարվել OpenAmer Cloud-ից',
      cloudSignedOutMessage: 'OpenAmer Cloud-ի սեսիան մաքրվեց։',
      cloudConnectedTitle: 'Կապված է',
      cloudConnectedPill: 'Կապված է',
      cloudAgentProvisioning: 'Տրամադրվում է…',
      remoteUrlTitle: 'Հեռակառ URL',
      remoteUrlDesc: 'Հեռակառ վահանակի հետների Base URL-ը։ Աջակցվում են ուղիների նախապատկերը, օրինակ՝ /openamer։',
      probing: 'Ստուգվում է, թե ինչպես է վերահսկում այս մուտքավորը…',
      probeError: 'Այս մուտքավորին դեռ հասանելի չէ։ Ստուգեք URL-ը՝ նույնաբակության մեթոդը կհայտնվի պատասխանից հետո։',
      signedIn: 'Մուտք է գործարկվել',
      signIn: 'Մուտք գործարկել',
      sshHostPickTitle: 'Հոստ',
      sshHostPickDesc: 'Հոստի ալիասը `~/.ssh/config`-ից կամ Սեփական՝ ձեռքով մուտքագրելու համար։',
      sshHostCustom: 'Սեփական (ձեռքով մուտքագրել)…',
      sshUserTitle: 'Օգտագործող',
      sshUserDesc: 'Դատարկ = `~/.ssh/config` կամ ձեր ընթացիկ օգտագործողը։',
      sshUserPlaceholder: '`~/.ssh/config`-ից',
      sshPortTitle: 'Պորտ',
      sshPortDesc: 'Դատարկ = 22 կամ `~/.ssh/config`-ի պորտը։',
      sshKeyTitle: 'Իդենտիության ֆայլ',
      sshKeyDesc: 'Մասնավոր բանալիի ուղին։ Դատարկ = `ssh-agent` կամ `~/.ssh/config`։',
      sshOpenAmerPathTitle: 'OpenAmer-ի ուղին (ընտրական)',
      sshOpenAmerPathDesc: 'Հեռահարուցվող `openamer` երկուակի ամբողջական ուղին։ Դատարկ = ավտոմատ հայտնաբարձրում։',
      sshOpenAmerPathPlaceholder: 'Ավտոմատ հայտնաբարձրում',
      sshTestConnection: 'Ստուգել SSH',
      sshConnect: 'Միանալ',
      sshButtonsHint: 'Պահպանումը կիրառվում է հաջորդ գործարկման ժամանակ։ Միանալը վերամիանում է հիմա։',
      sshIncompleteHost: 'Միանալուց առաջ մուտքագրեք SSH հոստ։',
      sshErrUnreachable: 'Հնարվել չհաջվեց այդ հոստը SSH-ի միջոցով։ Ստուգեք հոստը, պորտը և ցանցը։',
      sshErrAuth:
        'Սխալվել է SSH նույնականացումը։ Բեռնեք ձեր բանալին `ssh-agent`-ում (`ssh-add`) կամ սահմանեք `IdentityFile`-ը `~/.ssh/config`-ում — OpenAmer-ը գործարկում է `ssh`-ը ոչ ինտերակտիվ ռեժիմով։',
      sshErrHostKey:
        'Հոստի բանալին ՓՈԽՓՈԽՎԵԼ է վերջին միանալումից հետո։ Ստուգեք, որ դա սպասվում է, ապա գործարկեք `ssh-keygen -R <host>` և միանաք։',
      sshErrNotInstalled:
        'OpenAmer-ը հեռահարուցվող հոստում տեղադրված չէ։ Տեղադրեք այնտեղ (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) կամ սահմանեք OpenAmer-ի ուղին։',
      sshErrPlatform:
        'Հեռահարուցվող պլատֆորման աջակցությունը բացակայում է։ OpenAmer Desktop-ի SSH ռեժիմը աջակցում է Linux, macOS և Windows հեռահարուցվող հոստերին։',
      sshErrTimeout:
        'SSH կապի ժամանակը սպասելու ժամանակայինը լրավերանումի։ Հոստը կարող է անհասանելի կամ գինեմային վիճակում լինել։',
      sshErrUpdateRequired: 'Շարժեք OpenAmer-ը հեռահարուցվող հոստում՝ նախքան Desktop SSH-ով միանալը։',
      sshErrUnknown: 'SSH կապը ձախողվեց։',
      loading: 'Բեռնվում են դարպասի կարգավորումները...',
      unavailableTitle: 'Դարպասի կարգավորումները հասանելի չեն',
      unavailableDesc: 'Սեղանային IPC կամուրջը չի տրամադրում դարպասի կարգավորումները։',
      title: 'Կապ դարպասի հետ',
      envOverride: 'միջավայրի փոփոխականի վերագրում',
      intro:
        'OpenAmer Desktop-ը լռելյայն գործարկում է իր տեղային դարպասը։ Օգտագործեք հեռավոր դարպաս, երբ ցանկանում եք, որ այս հավելվածը կառավարի այլ մեքենայի վրա կամ վստահելի պրոքսիի հետևում արդեն աշխատող OpenAmer-ի բաքենդը։ Ընտրեք պրոֆիլ ստորև՝ նրան առանձին հեռավոր հոսթ տալու համար։',
      appliesTo: 'Կիրառվում է',
      allProfiles: 'Բոլոր պրոֆիլների համար',
      defaultConnection: 'Լռելյայն կապ բոլոր այն պրոֆիլների համար, որոնք սեփական վերագրում չունեն։',
      profileConnection: profile =>
        `Կապը կիրառվում է միայն այն դեպքում, երբ ակտիվ պրոֆիլը «${profile}»-ն է։ Ընտրեք «Օգտագործել լռելյայն դարպասը»՝ վերագրումը հեռացնելու համար։`,
      envOverrideTitle: 'Այս սեղանային նստաշրջանը կառավարվում է միջավայրի փոփոխականներով։',
      envOverrideDesc:
        'Ապասահմանեք OPENAMER_DESKTOP_REMOTE_URL-ը և OPENAMER_DESKTOP_REMOTE_TOKEN-ը՝ ստորև պահպանված կարգավորումն օգտագործելու համար։',
      cloudTitle: 'OpenAmer ամպամբան',
      cloudSignInTitle: 'OpenAmer ամպամբան',
      cloudOrgRole: role => `Դեր՝ ${role}`,
      cloudConnectedTo: name => `Միացված է ${name}-ին։`,
      cloudStatusLabel: status => `Կարգավիճակ՝ ${status}`,
      signOut: 'Դուրս գալ',
      signInWith: provider => `Մուտք գործել ${provider}-ով`,
      authTitle: 'Նույնականացում',
      authSignedInPassword:
        'Այս դարպասն օգտագործում է օգտանուն և գաղտնաբառ։ Դուք մուտք եք գործել․ նստաշրջանը թարմացվում է ավտոմատ։',
      authSignedInOauth: 'Այս դարպասն օգտագործում է OAuth։ Դուք մուտք եք գործել․ նստաշրջանը թարմացվում է ավտոմատ։',
      authNeedsPassword:
        'Այս դարպասն օգտագործում է օգտանուն և գաղտնաբառ։ Մուտք գործեք՝ այս սեղանային հավելվածը լիազորելու համար։',
      authNeedsOauth: provider =>
        `Այս դարպասն օգտագործում է OAuth։ Մուտք գործեք ${provider}-ով՝ այս սեղանային հավելվածը լիազորելու համար։`,
      tokenTitle: 'Նստաշրջանի նշան',
      tokenDesc:
        'Վահանակի նստաշրջանի նշանը, որն օգտագործվում է REST և WebSocket հասանելիության համար։ Թողեք դատարկ՝ պահպանված նշանը պահելու համար։',
      existingToken: value => `Գոյություն ունեցող նշան՝ ${value}`,
      savedToken: 'պահպանված',
      pasteSessionToken: 'Տեղադրել նստաշրջանի նշանը',
      testRemote: 'Ստուգել հեռավորը',
      saveForRestart: 'Պահպանել հաջորդ վերագործարկման համար',
      saveAndReconnect: 'Պահպանել և նորից միանալ',
      diagnostics: 'Ախտորոշում',
      diagnosticsDesc: 'Ցուցադրել desktop.log-ը ֆայլերի կառավարիչում․ օգտակար է, երբ դարպասը չի գործարկվում։',
      openLogs: 'Բացել մատյանները',
      incompleteTitle: 'Հեռավոր դարպասը թերի է',
      incompleteSignIn: 'Մուտքագրեք հեռավոր URL և մուտք գործեք նախքան հեռավորին անցնելը։',
      incompleteToken: 'Մուտքագրեք հեռավոր URL և նստաշրջանի նշան նախքան հեռավորին անցնելը։',
      incompleteSignInTest: 'Մուտքագրեք հեռավոր URL և մուտք գործեք նախքան ստուգելը։',
      incompleteTokenTest: 'Մուտքագրեք հեռավոր URL և նստաշրջանի նշան նախքան ստուգելը։',
      enterUrlFirst: 'Նախ մուտքագրեք հեռավոր URL։',
      restartingTitle: 'Դարպասի կապը վերագործարկվում է',
      savedTitle: 'Դարպասի կարգավորումները պահպանվեցին',
      restartingMessage: 'OpenAmer Desktop-ը նորից կմիանա պահպանված կարգավորումներով․ կեղևը մնում է բաց։',
      savedMessage: 'Պահպանված է հաջորդ վերագործարկման համար։',
      connectedTo: (baseUrl, version) => `Միացված է ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Հեռավոր դարպասը հասանելի է',
      signedOutTitle: 'Դուրս եք եկել',
      signedOutMessage: 'Հեռավոր դարպասի նստաշրջանը մաքրվեց։',
      failedLoad: 'Դարպասի կարգավորումները չբեռնվեցին',
      signInFailed: 'Մուտքը ձախողվեց',
      signOutFailed: 'Դուրս գալը ձախողվեց',
      testFailed: 'Հեռավոր դարպասի ստուգումը ձախողվեց',
      applyFailed: 'Չհաջողվեց կիրառել դարպասի կարգավորումները',
      saveFailed: 'Չհաջողվեց պահպանել դարպասի կարգավորումները',
      sshTitle: 'Միանալ SSH-ով',
      sshDesc:
        'OpenAmer-ը գործարկվում է հեռավոր սերվերի վրա SSH-ով և թունելավորվում այս հավելվածին․ ոչինչ պետք չէ ինքնուրույն գործարկել կամ բացել։ Պահանջում է աշխատող բանալիով SSH հասանելիություն հոսթին։',
      sshTrustHint: 'Առաջին ներկայացված հոսթի բանալին վստահվում և ամրացվում է․ հետագա փոփոխությունները մերժվում են։',
      sshHostTitle: 'Հոսթ',
      sshHostDesc: 'user@host, կամ Host անվանում ~/.ssh/config-ից։',
      sshHostPick: 'Ընտրեք հոսթ…',
      sshReachable: (host, platform) => `Հասանելի է՝ ${host} (${platform})․ OpenAmer-ը գտնվեց`
    },
    model: {
      model: 'Մոդել',
      applying: 'Կիրառվում է...',
      defaultsLabel: 'Լռելյայն կարգավորություններ',
      reasoning: 'Մտածողություն',
      reasoningOff: 'Անջատում',
      defaultsFailed: 'Ձախողվել է պահել մոդելի լռելյայն կարգավորությունները',
      auxiliaryTitle: 'Օգնական մոդելներ',
      resetAllToMain: 'Ստորագրել բոլորը հիմնականի',
      auxiliaryDesc:
        'Օգնական աշխատանքները լռելյայն գործում են հիմնական մոդելով: Ձերքը սահմանելու համար նշված աշխատանքին վերագրեք հատուկ մոդել։',
      setToMain: 'Սահմանել որպես հիմնական',
      change: 'Փոխել',
      autoUseMain: 'ավտոմատ · օգտագործել հիմնական մոդելը',
      providerDefault: '(տվողի լռելյայն արժեքը)',
      fallbackAdd: 'Ավելացնել պահուստային',
      fallbackEmpty: 'Պահուստային մոդելներ չկան — օգտագործվում է լռելյան մոդելը, եթե այն ձախողվում է։',
      notInCatalog: 'չի ներկա տվողի մոդելների ցանկում — կանչումները կարող են անցնել պահուստայինի։',
      tasks: {
        vision: {
          label: 'Տեսողություն',
          hint: 'Պատկերների վերլուծություն'
        },
        web_extract: {
          label: 'Վեբ հանքում',
          hint: 'Էջի ամփոփում'
        },
        compression: {
          label: 'Սեղմում',
          hint: 'Համատեքստի կրճատում'
        },
        skills_hub: {
          label: 'Հմտությունների կենտրոն',
          hint: 'Հմտությունների որոնում'
        },
        approval: {
          label: 'Հաստատում',
          hint: 'Խելամիտ ավտոմատիկ հաստատում'
        },
        mcp: {
          hint: 'MCP գործիքների ուղղումում',
          label: 'MCP'
        },
        title_generation: {
          label: 'Վերնագիրի ստեղծում',
          hint: 'Սեսիաների վերնագիրեր'
        },
        curator: {
          label: 'Կուրատոր',
          hint: 'Հմտությունների օգտագործման գրախոսություն'
        }
      },
      loading: 'Բեռնվում է մոդելի կոնֆիգուրացիան...',
      appliesDesc:
        'Կիրառվում է նոր նստաշրջանների համար։ Ակտիվ զրույցը փոխելու համար օգտագործեք մուտքագրիչի մոդելի ընտրիչը։',
      provider: 'Մատակարար',
      moaDesc:
        'Կարգավորեք անվանված նախադրություններ, որոնք հայտնվում են որպես մոդելներ Mixture of Agents մատակարարի տակ։ Ագրեգատորը գործող մոդելն է — այն կատարում է գործիքների ցիկլի ամեն քայլը, և վազմակոտության մեծ մասը վճարվում է իր մատակարարին։',
      staleAux: (count, names, provider) =>
        `${count} օգնական գործ${count === 1 ? '' : 's'} (${names}) դեռ կատարվում է ${provider}-ի վրա, ոչ թե ձեր հիմնական մոդելի։`,
      otherProviders: 'այլ մատակարարներ',
      setDefault: 'Սահմանել որպես լռելյայն',
      addPreset: 'Ավելացնել նախադրություն',
      addReference: 'Ավելացնել հղորդական մոդել',
      aggregator: 'Ագրեգատոր'
    },
    providers: {
      connectAccount: 'Միացրեք հաշիվ',
      haveApiKey: 'Փոխարեն՝ ունե՞ք API բանալի',
      intro:
        'Մուտք գործեք բաժանությամբ — API բանալի պետք չէ պատճառել: OpenAmer-ը զննարկիչի մուտքային գործընթացը կատարում է ձեզ համար, հենց այս հավելվածում։',
      connected: 'Միացված է',
      collapse: 'Փակել',
      connectAnother: 'Միացրեք այլ տվող',
      otherProviders: 'Այլ տվողներ',
      disconnect: 'Անջատել',
      disconnectInTerminal: 'Անջատել (հեռացման հրամանը գործարկվում է տերմինալում)',
      removeConfirm: provider => `Հեռացնե՞լ ${provider}-ը`,
      removeExternalGeneric: provider => `${provider}-ը կառավարվում է իր սեփական CLI-ով․ հեռացրեք այն այնտեղ։`,
      removeKeyManaged: provider => `${provider}-ը կարգավորվում է API բանալիով։ Հեռացրեք այն API բանալիներից։`,
      removeTerminalConfirm: (provider, command) =>
        `Անջատե՞լ ${provider}-ը։ Դա տերմինալում կգործարկի «${command}»-ը՝ հավատարմագրերը մաքրելու համար։`,
      removeTerminalRunning: provider => `Տերմինալում գործարկվում է ${provider}-ի անջատումը…`,
      removedTitle: 'Հաշիվը հեռացվեց',
      removedMessage: provider => `${provider}-ը հեռացվեց։`,
      failedRemove: provider => `Չհաջողվեց հեռացնել ${provider}-ը`,
      noProviderKeys: 'Մատակարարների API բանալիներ հասանելի չեն։',
      searchKeys: 'Փնտրել մատակարարներ…',
      noKeysMatch: 'Ոչ մի մատակարար չի համապատասխանում ձեր որոնմանը։',
      localEndpoint: {
        title: 'Տեղային / հատուկ վերջնակետ',
        description: 'Ուղղեք OpenAmer-ը ցանկացած OpenAI-համատեղելի վերջնակետի (Zyphra, vLLM, llama.cpp, Ollama և այլն)։'
      },
      loading: 'Բեռնվում են մատակարարները...'
    },
    keys: {
      loading: 'Բեռնվում են API բանալիները և տվյալները...',
      failedLoad: 'Չհաջվեց բեռնել API բանալիները',
      empty: 'Այս կատեգորիայում դեռ ոչինչ չի կարգավորվել։'
    },
    mcp: {
      loading: 'Բեռնվում են MCP սերվերները...',
      failedLoad: 'Չհաջվեց բեռնել MCP կարգավորումը',
      nameRequiredTitle: 'Անունը անհարժեշտ է',
      nameRequiredMessage: 'Մուտքագրեք այս MCP սերվերի համար կարգավորման բանալի։',
      objectRequired: 'MCP սերվերի կարգավորումը պետք է լինի JSON օբյեկտ',
      invalidJson: 'Սխալ MCP JSON',
      saveFailed: 'Պահպանումը ձախողվեց',
      removeFailed: 'Հեռացումը ձախողվեց',
      gatewayUnavailableTitle: 'Դարպակը հասանելի չէ',
      gatewayUnavailableMessage: 'Միացրեք դարպակը նորից MCP-ն բեռնելուց առաջ։',
      reloadedTitle: 'MCP գործիքները վերաբեռնվեցին',
      reloadedMessage: 'Նոր գործիքային սխեմաները կիրառվում են նոր շրջաններին։',
      reloadFailed: 'MCP-ի վերաբեռնումը ձախողվեց',
      savedTitle: 'MCP սերվերը պահպանվեց',
      savedMessage: name => `${name}-ը կկիրառվի MCP-ի վերաբեռնումից հետո։`,
      newServer: 'Նոր սերվեր',
      reload: 'Վերաբեռնել MCP',
      reloading: 'Վերաբեռնվում է...',
      emptyTitle: 'MCP սերվերներ չկան',
      emptyDesc: 'Ավելացրեք stdio կամ HTTP սերվեր՝ MCP գործիքները հասանելի դարձնելու համար։',
      disabled: 'անջատված',
      editServer: 'Խմբագրել սերվերը',
      name: 'Անվանում',
      serverJson: 'Սերվերի JSON',
      remove: 'Հեռացնել',
      saveServer: 'Պահպանել սերվերը',
      test: 'Ստուգել կապը',
      testing: 'Ստուգվում է...',
      testOk: count => `Միացված — ${count} գործիք${count === 1 ? '' : 's'} հասանելի`,
      testFailed: 'Կապը ձախողվեց',
      enableServer: name => `Միացնել ${name}-ը`,
      disableServer: name => `Անջատել ${name}-ը`,
      serverEnabled: name => `${name}-ը միացված է․ կիրառվում է նոր նստաշրջանների համար։`,
      serverDisabled: name => `${name}-ը անջատված է․ կիրառվում է նոր նստաշրջանների համար։`,
      toggleFailed: name => `Չհաջողվեց փոխել ${name}-ի վիճակը`,
      tabServers: 'Սերվերներ',
      tabCatalog: 'Կատալոգ',
      catalogLoading: 'Բեռնվում է MCP կատալոգը...',
      catalogLoadFailed: 'MCP կատալոգը չբեռնվեց',
      catalogEmpty: 'Կատալոգում գրառումներ չկան։',
      catalogInstalled: 'Տեղադրված',
      catalogEnabled: 'Միացված',
      catalogNeedsInstall: 'Պահանջում է կառուցում',
      catalogInstall: 'Տեղադրել',
      catalogInstalling: 'Տեղադրվում է...',
      catalogInstallStarted: name => `Տեղադրվում է ${name}-ը... ավարտից հետո կկիրառվի նոր նստաշրջաններին։`,
      catalogInstallFailed: name => `Չհաջողվեց տեղադրել ${name}-ը`,
      catalogEnvPrompt: name => `${name}-ը պահանջում է հավատարմագրեր`,
      catalogEnvRequired: 'Լրացրեք պարտադիր արժեքները նախքան տեղադրելը։',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} միացված`,
      statusConnecting: 'Միացում…',
      statusNeedsAuth: 'Պահանջում է նույնականացում',
      statusError: 'Սխալ',
      statusOff: 'Անջատված',
      allServers: 'Բոլոր սերվերները',
      authenticatedTitle: 'Նույնականացված',
      authenticatedMessage: (server, count) => `${server}․ ${count} գործիք`,
      waitingForBrowser: 'Սպասում է զննարկիչին…',
      authenticate: 'Նույնականացնել',
      unsavedConnect: 'Չպահպանված․ պահպանեք mcp.json-ը՝ միանալու համար։',
      enableTool: tool => `Միացնել ${tool}-ը`,
      disableTool: tool => `Անջատել ${tool}-ը`,
      noOutput: 'Դեռ արտածում չկա։'
    },
    closeSettings: 'Փակել կարգավորումները',
    exportConfig: 'Արտահանել կոնֆիգը',
    importConfig: 'Ներմուծել կոնֆիգը',
    resetToDefaults: 'Վերականգնել լռելյայնը',
    resetConfirm: 'Վերականգնե՞լ բոլոր կարգավորումները OpenAmer-ի լռելյայնին։',
    exportFailed: 'Արտահանումը ձախողվեց',
    resetFailed: 'Վերականգնումը ձախողվեց',
    nav: {
      providers: 'Մատակարարներ',
      providerAccounts: 'Հաշիվներ',
      providerApiKeys: 'API բանալիներ',
      providerCustomEndpoints: 'Հատուկ endpoint-ներ',
      gateway: 'Կարդապատում',
      apiKeys: 'Գործիքներ և բանալիներ',
      keybinds: 'Ստեղնաշարի կարճուղիներ',
      keysTools: 'Գործիքներ',
      keysSettings: 'Կարգավորումներ',
      mcp: 'MCP',
      archivedChats: 'Արխիվացված չաթեր',
      about: 'Մասին',
      billing: 'Վճարումներ',
      notifications: 'Ծանուցումներ',
      plugins: 'Փլագիններ',
      groups: {
        chat: 'Զրույց և պատասխաններ',
        connect: 'Մուտք և բանալիներ',
        behavior: 'Վարքագիծ',
        surface: 'Ինտերֆեյս',
        system: 'Համակարգ'
      },
      appearanceViews: {
        display: 'Ցուցադրում',
        language: 'Լեզու',
        pet: 'Ուղեկից',
        theme: 'Թեմա'
      },
      modelViews: {
        main: 'Հիմնական մոդել',
        fallback: 'Պահուստային մոդելներ',
        auxiliary: 'Օժանդակ մոդելներ',
        subagents: 'Ենթագործակալներ',
        moa: 'Գործակալների խառնուրդ'
      }
    },
    plugins: {
      title: 'Սեղանային փլագիններ',
      blurb:
        'Միջերեսի ընդլայնումներ, որոնք բեռնվում են այս հավելվածում՝ ներառված են կառուցվածքի մեջ կամ դրված են desktop-plugins պանակում (այդ թվում՝ OpenAmer-ի գրածները)։ Անջատելը փլագինը հեռացնում է անմիջապես և պահպանվում է վերագործարկումից հետո։',
      count: n => `${n} տեղադրված`,
      openFolder: 'Բացել փլագինների պանակը',
      rescan: 'Նորից սկանավորել',
      reveal: 'Ցուցադրել ֆայլերի կառավարիչում',
      enable: 'Միացնել',
      disable: 'Անջատել',
      failed: 'ձախողվեց',
      empty: 'Դեռ ոչ մի սեղանային փլագին տեղադրված չէ։',
      kinds: {
        bundled: 'ներկառուցված',
        disk: 'սկավառակի վրա',
        runtime: 'աշխատանքի ժամանակ'
      },
      manage: 'Կառավարել գործակալի պլագինները'
    },
    notifications: {
      title: 'Ծանուցումներ',
      intro:
        'Համակարգի ծանուցումներ՝ առանձին հավելվածի ներսի ծանուցումներից։ Դրանք տեղային են․ յուրաքանչյուր համակարգիչ պահում է իր կարգավորումները։',
      enableAll: 'Միացնել ծանուցումները',
      enableAllDesc: 'Գլխավոր անջատիչ։ Անջատեք սա՝ ստորև բոլոր ծանուցումները լռեցնելու համար։',
      focusedHint: 'Ավարտի ծանուցումները գործում են միայն այն ժամանակ, երբ OpenAmer-ը ֆոնում է։',
      kinds: {
        approval: {
          label: 'Պահանջվում է հաստատում',
          description: 'Հրամանը սպասում է ձեր հաստատմանը կամ մերժմանը։'
        },
        input: {
          label: 'Պահանջվում է ներածում',
          description: 'OpenAmer-ը հարց տվեց կամ պահանջում է գաղտնաբառ կամ գաղտնիք։'
        },
        turnDone: {
          label: 'Պատասխանը պատրաստ է',
          description: 'Փուլն ավարտվեց, քանի դեռ OpenAmer-ը ֆոնում էր։'
        },
        turnError: {
          label: 'Փուլը ձախողվեց',
          description: 'Փուլն ավարտվեց սխալով։'
        },
        backgroundDone: {
          label: 'Ֆոնային առաջադրանքն ավարտվեց',
          description: 'Ֆոնային տերմինալի հրամանն ավարտվեց։'
        },
        credits: {
          label: 'Միավորների ծանուցումներ',
          description: 'Միավորների հասանելիությունը դադարեցվել կամ վերականգնվել է։'
        }
      },
      test: 'Ուղարկել փորձնական ծանուցում',
      testTitle: 'OpenAmer',
      testBody: 'Ծանուցումները աշխատում են։',
      testSent:
        'Փորձնականն ուղարկվեց։ Եթե ոչինչ չհայտնվեց, ստուգեք ՕՀ-ի ծանուցումների թույլտվությունները և «Չմիացնել» ռեժիմը։',
      testUnsupported: 'Այս համակարգը չի աջակցում համակարգային ծանուցումներին։',
      completionSoundTitle: 'Ավարտի ձայն',
      completionSoundDesc: 'Հնչում է, երբ գործակալի փուլն ավարտվում է։ Ընտրեք նախադրվածք և լսեք այստեղ։',
      completionSoundPreview: 'Նախադիտում'
    },
    sections: {
      model: 'Մոդել',
      chat: 'Զրույց',
      appearance: 'Տեսք',
      workspace: 'Աշխատանքային տարածք',
      safety: 'Անվտանգություն',
      memory: 'Հիշողություն և համատեքստ',
      voice: 'Ձայն',
      advanced: 'Ընդլայնված'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop-ի մասին',
      config: 'Փնտրել կարգավորումներ...',
      gateway: 'Կապ դարպասի հետ...',
      keys: 'Փնտրել API բանալիներ...',
      mcp: 'Փնտրել MCP սերվերներ...',
      sessions: 'Փնտրել արխիվացված նստաշրջաններ...'
    },
    modeOptions: {
      light: {
        label: 'Բաց',
        description: 'Պայծառ մակերեսներ'
      },
      dark: {
        label: 'Մուգ',
        description: 'Ցածր փայլով աշխատանքային տարածք'
      },
      system: {
        label: 'Համակարգ',
        description: 'Հետևել ՕՀ-ի տեսքին'
      }
    },
    appearance: {
      title: 'Տեսք',
      intro:
        'Սրանք միայն սեղանային ցուցադրման նախասիրություններ են։ Ռեժիմը կառավարում է պայծառությունը, թեման՝ շեշտադրման գունապնակը և զրույցի մակերեսի ձևավորումը։',
      colorMode: 'Գունային ռեժիմ',
      colorModeDesc: 'Ընտրեք հաստատուն ռեժիմ կամ թույլ տվեք OpenAmer-ին հետևել համակարգի կարգավորմանը։',
      toolViewTitle: 'Գործիքների կանչերի ցուցադրում',
      toolViewDesc:
        '«Օգտագործողի» ռեժիմը թաքցնում է գործիքների հում տվյալները, «Տեխնիկական»-ը ցույց է տալիս ամբողջ մուտքը և ելքը։',
      uiScaleTitle: 'Միջերեսի մասշտաբ',
      uiScaleDesc: (percent: number) =>
        `Փոխում է տեքստի և կառավարիչների մասշտաբը ողջ հավելվածում։ Cmd/Ctrl + +, - և 0 նույնպես աշխատում են։ Ընթացիկ՝ ${percent}%։`,
      translucencyTitle: 'Պատուհանի կիսաթափանցիկություն',
      translucencyDesc: 'Տեսեք ձեր աշխատանքային սեղանը պատուհանի միջով։ Միայն macOS և Windows։',
      backdropTitle: 'Զրույցի ֆոն',
      backdropDesc: 'Զրույցի հետևում գտնվող աղոտ արձանի պատկերը։',
      embedsTitle: 'Ներկառուցված բովանդակություն',
      embedsDesc:
        'Հարուստ նախադիտումները բեռնվում են երրորդ կողմի կայքերից (YouTube, X, …)։ «Հարցնել»-ը ցույց է տալիս տեղապահ, մինչև թույլատրեք յուրաքանչյուրին, «Միշտ»-ը բեռնում է դրանք ավտոմատ, «Անջատված»-ը թողնում է սովորական հղումներ։',
      embedsAsk: 'Հարցնել',
      embedsAlways: 'Միշտ',
      embedsOff: 'Անջատված',
      embedsReset: (count: number) => `Վերագործել ${count} թույլատրված ${count === 1 ? 'service' : 'services'}`,
      product: 'Օգտագործողի',
      productDesc: 'Մարդու համար հարմար գործիքների ակտիվություն՝ հակիրճ ամփոփումներով։',
      technical: 'Տեխնիկական',
      technicalDesc: 'Ներառել գործիքների հում արգումենտները և արդյունքները, ինչպես նաև ցածր մակարդակի մանրամասները։',
      themeTitle: 'Թեմա',
      themeDesc: 'Միայն սեղանային գունապնակներ։ Ընտրված ռեժիմը կիրառվում է վերևից։',
      themeProfileNote: profile => `Պահպանված է ${profile} պրոֆիլի համար․ յուրաքանչյուր պրոֆիլ պահում է իր թեման։`,
      installTitle: 'Տեղադրել VS Code-ից',
      installDesc:
        'Տեղադրեք Marketplace-ի ընդլայնման id (օր․՝ dracula-theme.theme-dracula)՝ դրա գունային թեման սեղանային գունապնակի վերածելու համար։',
      installPlaceholder: 'հրատարակիչ.լայնացում',
      installButton: 'Տեղադրել',
      installing: 'Տեղադրվում է…',
      installError: 'Չհաջողվեց տեղադրել այդ թեման։',
      installed: name => `Տեղադրվեց «${name}»։`,
      removeTheme: 'Հեռացնել թեման',
      importedBadge: 'Ներմուծված',
      pet: {
        title: 'Կենդանյակ',
        intro:
          'Որդեգրեք անիմացված petdex-ի թալիսման, որը լողում է հավելվածի վրա և արձագանքում OpenAmer-ի գործողություններին՝ վազում է, երբ գործիքներն են աշխատում, ուրախանում հաջողության դեպքում, տխրում սխալների ժամանակ։',
        restartHint:
          'Կենդանյակները պահանջում են արագ վերագործարկում․ աշխատող հավելվածը սկսվել է մինչև այս հատկության ավելացումը։ Փակեք և նորից բացեք OpenAmer-ը, ապա վերադարձեք այստեղ։',
        on: 'Միացված',
        off: 'Անջատված',
        scaleTitle: 'Չափ',
        scaleDesc: 'Փոխեք լողացող թալիսմանի չափը։ Կիրառվում է ամենուր անմիջապես։',
        roamTitle: 'Թափառել',
        roamDesc: 'Թույլ տվեք կենդանյակին ինքնուրույն թափառել պատուհանով, երբ պարապ է։',
        chooseTitle: 'Ընտրել կենդանյակ',
        chooseDesc: 'Ընտրելը տեղադրում է այն (անհրաժեշտության դեպքում) և դարձնում ակտիվ։',
        searchPlaceholder: 'Փնտրել կենդանյակներ…',
        unreachable: 'Չհաջողվեց միանալ petdex պատկերասրահին։ Ստուգեք կապը և նորից բացեք այս էջը։',
        noMatch: query => `Ոչ մի կենդանյակ չի համապատասխանում «${query}»-ին։`,
        installedTag: 'տեղադրված',
        generatedTag: 'Գեներացված',
        countCapped: (cap, total) => `Ցուցադրվում է ${cap}-ը ${total}-ից․ մուտքագրեք՝ նեղացնելու համար։`,
        count: n => `${n} տնային կենդանի${n === 1 ? '' : 's'}։`,
        uninstall: name => `Հեռացնել ${name}-ը`,
        delete: name => `Ջնջել ${name}-ը`,
        deleteTitle: name => `Ջնջե՞լ ${name}-ը`,
        deleteBody: 'Սա ընդմիշտ ջնջում է կենդանյակին․ այն հնարավոր չէ նորից տեղադրել։',
        deleteConfirm: 'Ջնջել',
        rename: name => `Վերանվանել ${name}-ը`,
        renameTitle: 'Վերանվանել կենդանյակին',
        renamePlaceholder: 'Անվանեք ձեր կենդանյակին',
        renameSave: 'Պահպանել',
        exportPet: name => `Արտահանել ${name}-ը`,
        adoptFailed: slug => `Չհաջողվեց որդեգրել ${slug}-ը`,
        uninstallFailed: slug => `Չհաջողվեց հեռացնել ${slug}-ը`,
        renameFailed: slug => `Չհաջողվեց վերանվանել ${slug}-ը`,
        exportFailed: slug => `Չհաջողվեց արտահանել ${slug}-ը`,
        noneAvailable: 'Այժմ միացնելու համար կենդանյակներ չկան։',
        turnOnFailed: 'Չհաջողվեց միացնել կենդանյակին։',
        turnOffFailed: 'Չհաջողվեց անջատել կենդանյակին։'
      },
      themeDescriptions: {
        cyberpunk: 'Նեոնային կանաչ սևի վրա — մատրիցային տերմինալ',
        ember: 'Տաք բոսորագույն և բրոնզ — դարբնոցային տրամադրություն',
        midnight: 'Մուգ կապույտ-մանուշակագույն՝ սառը շեշտադրումներով',
        mono: 'Մաքուր մոխրագույն երանգներ — մինիմալ և կենտրոնացված',
        openamer: 'Ապակե չեզոք երանգներ՝ OpenAmer կապույտ շեշտադրումներով',
        'openamer-2026': 'Մոխր գույններ, մոտ սև գործողներ, դեղձուկաձև կոմպոզիտոր — 2026-ի ստանդարտը',
        slate: 'Առանձնական մոխր-կապույտ երկնագույն — կենտացած ծրագրավորողի թեման',
        'openamer-2027': 'Շերտավոր թղթե կտավ՝ օբսիդիան սև, մեկ կապույտ ազդանշան — 2027 թվականի ստանդարտ'
      },
      themeSearchPlaceholder: 'Որոնեք ձեր թեմաները կամ VS Code Marketplace-ը…',
      themeMarketplaceTag: 'VS Code Marketplace-ից'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer արտասահարան',
      version: value => `Տարբերակ ${value}`,
      versionUnavailable: 'Տարբերակը հասանելի չէ',
      updates: 'Թարմացումներ',
      checkNow: 'Ստուգել հիմա',
      checking: 'Ստուգվում է…',
      seeWhatsNew: 'Տեսնել, թե ինչ նոր է',
      updateNow: 'Թարմացնել հիմա',
      releaseNotes: 'Թողարկման նշումներ',
      onLatest: 'Դուք օգտագործում եք վերջին տարբերակը։',
      installing: 'Այս պահին թարմացում է տեղադրվում։',
      cantUpdate: 'Այս կառուցվածքը չի կարող ինքնաթարմացվել հավելվածի ներսից։',
      cantReach: 'Չհաջողվեց միանալ թարմացման սերվերին։',
      tapCheck: 'Սեղմեք «Ստուգել հիմա»՝ թարմացումներ փնտրելու համար։',
      updateReady: count => `Նոր թարմացում պատրաստ է (${count} փոփոխություն${count === 1 ? '' : 's'} ներառված)։`,
      lastChecked: age => `Վերջին ստուգումը՝ ${age}`,
      justNowSuffix: ' · հենց հիմա',
      automaticUpdates: 'Ավտոմատ թարմացումներ',
      automaticUpdatesDesc: 'OpenAmer-ը ֆոնում ավտոմատ ստուգում է թարմացումները և տեղեկացնում, երբ մեկը պատրաստ է։',
      branchCommit: (branch, commit) => `Ճյուղ ${branch} · Commit ${commit}`,
      never: 'երբեք',
      justNow: 'հենց հիմա',
      minAgo: count => `${count} րոպե առաջ`,
      hoursAgo: count => `${count} ժամ առաջ`,
      daysAgo: count => `${count} օր առաջ`
    },
    config: {
      none: 'Ոչինչ',
      noneParen: '(ոչինչ)',
      builtinOnly: 'Միայն ներկառուցված',
      notSet: 'Սահմանված չէ',
      commaSeparated: 'ստորակետով բաժանված արժեքներ',
      loading: 'Բեռնվում է OpenAmer-ի կոնֆիգուրացիան...',
      emptyTitle: 'Կարգավորելու ոչինչ չկա',
      emptyDesc: 'Այս բաժինը կարգավորելի պարամետրեր չունի։',
      failedLoad: 'Կարգավորումները չբեռնվեցին',
      autosaveFailed: 'Ավտոմատ պահպանումը ձախողվեց',
      imported: 'Կոնֆիգուրացիան ներմուծվեց',
      invalidJson: 'Անվավեր կոնֆիգուրացիայի JSON',
      keepAwakeTitle: 'Համակարգիչը արթուն պահել',
      keepAwakeDesc:
        'Թույլ մի տվեք, որ այս մեքենան քնի, որպեսզի երկար կամ գիշերային աշխատանքները շարունակվեն։ Էկրանը դեռ կարող է մթնել։'
    },
    credentials: {
      pasteKey: 'Տեղադրել բանալին',
      pasteLabelKey: label => `Տեղադրել ${label} բանալին`,
      optional: 'Ըստ ցանկության',
      enterValueFirst: 'Նախ մուտքագրեք արժեք։',
      couldNotSave: 'Չհաջողվեց պահպանել հավատարմագրերը։',
      remove: 'Հեռացնել',
      getKey: 'Ստանալ բանալի',
      saving: 'Պահպանվում է'
    },
    envActions: {
      actionsFor: label => `Գործողություններ ${label}-ի համար`,
      credentialActions: 'Հավատարմագրերի գործողություններ',
      manageInKeys: 'Կառավարել API բանալիներում',
      docs: 'Փաստաթղթեր',
      hideValue: 'Թաքցնել արժեքը',
      revealValue: 'Ցույց տալ արժեքը',
      replace: 'Փոխարինել',
      set: 'Սահմանել',
      clear: 'Մաքրել'
    },
    sessions: {
      loading: 'Բեռնվում են արխիվացված նստաշրջանները…',
      archivedTitle: 'Արխիվացված նստաշրջաններ',
      archivedIntro:
        'Արխիվացված զրույցները թաքնված են կողքի վահանակից, բայց պահում են բոլոր հաղորդագրությունները։ Կողքի վահանակում զրույցի վրա Ctrl/⌘-սեղմեք՝ այն արխիվացնելու համար։',
      emptyArchivedTitle: 'Արխիվացված ոչինչ չկա',
      emptyArchivedDesc: 'Արխիվացրեք զրույց՝ այն այստեղ թաքցնելու համար։',
      unarchive: 'Վերականգնել արխիվից',
      deletePermanently: 'Ջնջել ընդմիշտ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Վերականգնված',
      deleteConfirm: title => `Ընդմիշտ ջնջե՞լ «${title}»-ը։ Սա հնարավոր չէ հետարկել։`,
      autoArchiveTitle: 'Ինքնաարխիվացնել հնացած զրույցները',
      autoArchiveDesc:
        'Ավտոմատ արխիվացրեք այն զրույցները, որոնց երկար ժամանակ չեք դիպչել։ Ամրացված զրույցները երբեք չեն արխիվացվում, և ոչինչ չի ջնջվում․ արխիվացված զրույցները պարզապես տեղափոխվում են այստեղ։',
      autoArchiveDaysLabel: 'Արխիվացնել հետո՝',
      autoArchiveDaysUnit: 'օր անգործությունից',
      autoArchiveFailed: 'Չհաջողվեց թարմացնել ինքնաարխիվացումը',
      defaultDirTitle: 'Լռելյայն նախագծի պանակ',
      defaultDirDesc:
        'Նոր նստաշրջանները սկսվում են այս պանակում, եթե այլը չեք ընտրում։ Թողեք չսահմանված՝ ձեր տնային պանակն օգտագործելու համար։',
      defaultDirUpdated: 'Լռելյայն նախագծի պանակը թարմացվեց․ սկսեք նոր զրույց (Ctrl/⌘+N), որպեսզի այն ուժի մեջ մտնի',
      defaultsTo: label => `Լռելյայն՝ ${label}։`,
      change: 'Փոխել',
      choose: 'Ընտրել',
      clear: 'Մաքրել',
      notSet: 'Սահմանված չէ',
      failedLoad: 'Չհաջողվեց բեռնել արխիվացված նստաշրջանները',
      unarchiveFailed: 'Արխիվից վերականգնումը ձախողվեց',
      deleteFailed: 'Ջնջումը ձախողվեց',
      updateDirFailed: 'Չհաջողվեց թարմացնել լռելյայն պանակը',
      clearDirFailed: 'Չհաջողվեց մաքրել լռելյայն պանակը'
    },
    toolsets: {
      loadingConfig: 'Բեռնվում է կոնֆիգուրացիան',
      savedTitle: 'Հավատարմագրերը պահպանվեցին',
      savedMessage: key => `${key}-ը թարմացվեց։`,
      removedTitle: 'Հավատարմագրերը հեռացվեցին',
      removedMessage: key => `${key}-ը հեռացվեց։`,
      failedSave: key => `Չհաջողվեց պահպանել ${key}-ը`,
      failedRemove: key => `Չհաջողվեց հեռացնել ${key}-ը`,
      failedReveal: key => `Չհաջողվեց ցուցադրել ${key}-ը`,
      removeConfirm: key => `Հեռացնե՞լ ${key}-ը .env-ից`,
      set: 'Սահմանել',
      notSet: 'Սահմանված չէ',
      selectedTitle: 'Մատակարարն ընտրված է',
      selectedMessage: provider => `${provider}-ն այժմ ակտիվ է։`,
      failedSelect: provider => `Չհաջողվեց ընտրել ${provider}-ը`,
      failedLoad: 'Գործիքների կոնֆիգուրացիան չբեռնվեց',
      noProviderOptions:
        'Այս գործիքակազմը մատակարարի ընտրանքներ չունի․ միացրեք այն և այն կաշխատի ձեր ընթացիկ կարգավորումներով։',
      noProviders: 'Այս պահին այս գործիքակազմի համար մատակարարներ հասանելի չեն։',
      ready: 'Պատրաստ է',
      needsSignIn: 'Պահանջում է մուտք',
      needsSetup: 'Պահանջում է կարգավորում',
      openamerIncluded:
        'Ներառված է OpenAmer-ի բաժանորդագրության մեջ․ մուտք գործեք OpenAmer Portal՝ ակտիվացնելու համար։',
      openamerAuthNeededTitle: 'Մուտք գործեք OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider}-ը պահպանված է, բայց չի ակտիվանա, մինչև չմուտք գործեք OpenAmer Portal։`,
      openamerAuthSignIn: 'Մուտք գործել',
      openamerAuthDoneTitle: 'OpenAmer Portal-ը միացված է',
      openamerAuthDoneMessage: 'Ձեր բաժանորդագրության բաքենդներն այժմ ակտիվ են։',
      openamerAuthFailed: 'OpenAmer Portal մուտքը չավարտվեց',
      noApiKeyRequired: 'API բանալի չի պահանջվում։',
      postSetupHint: step =>
        `Այս բաքենդը պահանջում է մեկանգամյա տեղադրում (${step})։ Գործարկվում է այս մեքենայի վրա․ կարող է տևել մի քանի րոպե։`,
      postSetupInstalledHint: 'Տեղադրված է։ Կրկին գործարկեք կարգավորումը միայն եթե ինչ-որ բան խախտված է։',
      postSetupRun: 'Գործարկել կարգավորումը',
      postSetupRerun: 'Կրկին գործարկել կարգավորումը',
      postSetupInstalled: 'Տեղադրված է',
      postSetupRunning: 'Տեղադրվում է…',
      postSetupStarting: 'Սկսվում է…',
      postSetupCompleteTitle: 'Կարգավորումն ավարտված է',
      postSetupCompleteMessage: step => `${step}-ը տեղադրվեց։`,
      postSetupErrorTitle: 'Կարգավորումն ավարտվեց սխալներով',
      postSetupErrorMessage: step => `Ստուգեք ${step}-ի մատյանը։`,
      postSetupFailed: step => `Չհաջողվեց գործարկել ${step}-ի կարգավորումը`,
      webSearchActive: backend => `Որոնում՝ ${backend}`,
      webExtractActive: backend => `Արտահանում՝ ${backend}`,
      webCapabilityUnset: 'սահմանված չէ',
      webUseForSearch: 'Օգտագործել որոնման համար',
      webUseForExtract: 'Օգտագործել արտահանման համար',
      webUsedForSearch: 'Որոնման բաքենդ',
      webUsedForExtract: 'Արտահանման բաքենդ',
      webCapabilitySelectedMessage: (provider, capability) => `${provider}-ն այժմ զբաղվում է վեբ ${capability}-ով։`,
      failedSelectCapability: provider => `Չհաջողվեց սահմանել ${provider}-ը`,
      loadingModels: 'Բեռնվում է մոդելների կատալոգը...',
      modelSectionTitle: 'Մոդել',
      modelCount: count => `${count} մոդել${count === 1 ? '' : 's'}`,
      modelInUse: 'Օգտագործման մեջ',
      modelDefault: 'լռելյայն',
      modelInactiveHint: 'Նախ ընտրեք այս բաքենդը՝ դրա մոդելը փոխելու համար։',
      modelSelectedTitle: 'Մոդելն ընտրված է',
      modelSelectedMessage: model => `${model}-ը կիրառվում է նոր նստաշրջանների համար։`,
      failedSelectModel: model => `Չհաջողվեց ընտրել ${model}-ը`,
      terminalBackend: {
        sectionTitle: 'Կատարման բաքենդ',
        loading: 'Ստուգվում են կատարման բաքենդները…',
        failedLoad: 'Չհաջողվեց բեռնել տերմինալի բաքենդները',
        ready: 'Պատրաստ է',
        needsSetup: 'Պահանջում է կարգավորում',
        unavailable: 'Հասանելի չէ',
        inUse: 'Օգտագործման մեջ',
        selectedTitle: 'Բաքենդն ընտրված է',
        selectedMessage: backend =>
          `Տերմինալի հրամաններն այժմ գործարկվում են ${backend}-ով։ Կիրառվում է նոր նստաշրջանների համար։`,
        failedSelect: backend => `Չհաջողվեց ընտրել ${backend}-ը`,
        needsSetupHint: 'Կարող եք ընտրել այս բաքենդը հիմա․ հրամանները կձախողվեն, մինչև կարգավորումն ավարտված չէ։'
      }
    },
    customEndpoints: {
      title: 'Անհատական վերջնակետեր',
      delete: 'Ջնջել վերջնակետը',
      emptyTitle: 'Անհատական վերջնակետեր չկան',
      emptyDesc: 'Ստորև ավելացրեք OpenAI-համատեղելի վերջնակետ։',
      providerId: 'Մատակարարի ID',
      endpointUrl: 'Վերջնակետի URL',
      defaultModel: 'Լռելյայն մոդել',
      apiKey: 'API բանալի',
      useForNewChats: 'Օգտագործել նոր զրույցների համար',
      discover: 'Բացահայտել մոդելները',
      newEndpoint: 'Նոր վերջնակետ'
    },
    computerUse: {
      checking: 'Ստուգվում է համակարգչի օգտագործման կարգավիճակը…',
      installHint: 'Տեղադրեք ստորև CUA դրայվերի բեքենդը՝ այս մեքենան կառավարելու համար։',
      screenRecording: 'Էկրանի ձայնագրում',
      driverHealth: 'Դրայվերի վիճակը',
      ready:
        'Համակարգչի օգտագործումը պատրաստ է։ Խնդրեք գործակալին վերցնել հավելվածի պատկերը և կտտացնել տարբեր տեղերում։'
    },
    uninstall: {
      dangerZone: 'Վտանգավոր գոտի',
      confirm: 'Հաստատել հեռացումը',
      action: 'Հեռացնել OpenAmer-ը',
      guiTitle: 'Հեռացնել միայն զրույցի ինտերֆեյսը',
      guiDesc: 'Հեռացնել այս աշխատասեղանային հավելվածը։ OpenAmer գործակալը, ձեր կարգավորումները և զրույցները մնում են։',
      guiConsequence: 'աշխատասեղանային զրույցի ինտերֆեյսը (այս հավելվածը և դրա տվյալները)',
      liteTitle: 'Հեռացնել ինտերֆեյսը + գործակալը, պահել իմ տվյալները',
      liteDesc:
        'Հեռացնել հավելվածը և OpenAmer գործակալը, բայց պահել կարգավորումները, զրույցները և գաղտնիքները ապագա վերատեղադրման համար։',
      liteConsequence: 'զրույցի ինտերֆեյսը և OpenAmer գործակալը (կարգավորումները, զրույցները և գաղտնիքները պահվում են)',
      fullTitle: 'Հեռացնել ամեն ինչ',
      fullDesc:
        'Հեռացնել հավելվածը, գործակալը և բոլոր օգտատիրոջ տվյալները՝ կարգավորումները, զրույցները, պլանավորված աշխատանքները, գաղտնիքները, մատյանները։',
      fullConsequence:
        'ԱՄԵՆ ԻՆՉ՝ զրույցի ինտերֆեյսը, OpenAmer գործակալը և ձեր բոլոր կարգավորումները, զրույցները, գաղտնիքները և մատյանները'
    },
    billingUi: {
      threshold: 'Շեմ',
      thresholdAria: 'Ինքնալրացման շեմ',
      reloadTo: 'Լրացնել մինչև',
      reloadToAria: 'Ինքնալրացման լրացման չափը',
      turnOffQuestion: 'Անջատե՞լ ինքնալրացումը։',
      turnOff: 'Անջատել',
      disable: 'Անջատել',
      openVerification: 'Բացել ստուգման էջը',
      dismiss: 'Փակել',
      waiting: 'Սպասում ենք ստուգման հղմանը…',
      verifyToContinue: 'Ստուգեք՝ շարունակելու համար',
      openPortal: 'Բացել պորտալը',
      currentPlan: 'Ընթացիկ պլան',
      scheduled: 'Պլանավորված',
      downgrade: 'Իջեցնել',
      backToBilling: 'Վերադառնալ վճարումներին',
      plans: 'Պլաններ',
      noPlans: 'Այս պահին փոխելու համար հասանելի պլաններ չկան։',
      tryAgain: 'Փորձել կրկին'
    },
    memoryProvider: {
      loadFailed: error => `Հիշողության մատակարարի կարգավորումները չհաջողվեց բեռնել։ ${error}`,
      retry: 'Կրկին փորձել',
      loading: 'Բեռնվում են հիշողության մատակարարի կարգավորումները...',
      settingsTitle: label => `${label} կարգավորումներ`,
      pillSet: label => `${label} սահմանված է`,
      pillUnset: label => `${label} սահմանված չէ`,
      fullConfig: 'Ամբողջական կարգավորում…'
    }
  },
  commandCenter: {
    logSearchPlaceholder: 'Ֆիլտրել տեղեկագրերը...',
    maintenance: {
      runOps: 'Ախտորոշումներ',
      doctor: 'Կատարել ստուգում',
      doctorDesc: 'Ստուգել տեղադրումը, կարգավորումը և մատակառուցողները',
      securityAudit: 'Անվտանգության ստուգում',
      securityAuditDesc: 'Սկանել կարգավորումները և հմտությունները ռիսկավոր կարգավորումների համար',
      backup: 'Ստեղծել պահուստապանկ',
      backupDesc: 'Կրեստել կարգավորումները, հիշումները, հմտությունները և սեսիաները դիզկով',
      debugShare: 'Կիսվել վերարտաբերման համար',
      debugShareDesc:
        'Վերարտաբերումների զետեղված հաշիվը վերաբերյալ դիզկով վերաբերել հղումներ (ինքնաբերյան ջնջվում է 6 ժամուց)',
      debugShareRunning: 'Վերաբերման հաշիվը բեռնվում է...',
      debugShareLinks: 'Կիսվելու հղումներ',
      debugShareFailed: 'Վերաբերման հաշիվը կիսվելու ձերձապխոտվեց',
      copyLink: 'Պատճենել հղումը',
      linkCopied: 'Հղումը պատճենվեց',
      curator: 'Հմտությունների խմբագիր',
      curatorDesc: 'Ետքին ստուգում՝ հին և գործակալով ստեղծված հմտությունների արխիվացման համար',
      curatorPaused: 'Ընդհատված',
      curatorActive: 'Ակտիվ',
      curatorDisabled: 'Անջատված',
      curatorNeverRan: 'Երբեք չի կատարվել',
      pause: 'Ընդհատել',
      resume: 'Շարունակել',
      runNow: 'Կատարել հիմա',
      memoryData: 'Հիշումների տվյալներ',
      memoryDataDesc: 'Ներդրույց հիշումների ֆայլերը, որոնք ներդիրվում են ամեն սեսիա',
      builtinMemory: 'ներդրույց',
      memoryFile: 'Գործակալի հիշում (`MEMORY.md`)',
      userFile: 'Օգտագործողի էջ (`USER.md`)',
      empty: 'դատարկ',
      resetMemory: 'Վերաբերակացնել հիշումը',
      resetUser: 'Վերաբերակացնել էջը',
      resetAll: 'Վերաբերակացնել երկուսն էլ',
      resetFailed: 'Հիշումը վերաբերակացնելու ձերձապխոտվեց',
      running: 'Կատարվում է...',
      viewLog: 'Գործողությունների տեղեկագիր',
      curatorLastRun: when => `Վերջին գործարկումը՝ ${when}`,
      memoryProvider: name => `Ակտիվ մատակարար՝ ${name}`,
      bytes: size => size,
      resetConfirm: target => `Ջնջե՞լ ${target}-ը։ Սա հնարավոր չէ հետարկել։`,
      resetDone: files => `Ջնջվեց ${files}։`,
      actionStarted: name => `${name}-ը սկսվեց․ հետևում ենք մատյանին...`,
      actionFailed: name => `${name}-ը չհաջողվեց գործարկել`
    },
    close: 'Փակել հրամանների կենտրոնը',
    paletteTitle: 'Հրամանների պատուհան',
    back: 'Հետ',
    searchPlaceholder: 'Որոնել սեսիաներ, դիտություններ և գործողություններ',
    goTo: 'Անցնել',
    goToSession: 'Անցնել սեսիային',
    branches: 'Ճյուղեր',
    commands: 'Հրամաններ',
    startInBranch: branch => `Նոր զրույց ${branch}-ում`,
    commandCenter: 'Հրամանների կենտրոն',
    appearance: 'Տեսք',
    settings: 'Կարգավորումներ',
    changeTheme: 'Փոխել թեման',
    changeColorMode: 'Փոխել գունային ռեժիմը…',
    pets: {
      title: 'Կենդանյակներ',
      placeholder: 'Փնտրել կենդանյակներ…',
      loading: 'Բեռնվում է petdex պատկերասրահը…',
      error: 'Չհաջողվեց միանալ petdex պատկերասրահին։',
      staleBackend:
        'Վերագործարկեք OpenAmer-ը՝ կենդանյակներն օգտագործելու համար․ բաքենդը ստեղծվել է այս հատկությունից առաջ։',
      empty: 'Համապատասխան կենդանյակներ չկան։',
      turnOff: 'Անջատել',
      turnOn: 'Միացնել',
      installed: 'Տեղադրված',
      generatedTag: 'Գեներացված',
      adoptFailed: 'Չհաջողվեց որդեգրել այդ կենդանյակին։',
      toggleFailed: 'Չհաջողվեց փոխել կենդանյակի վիճակը։',
      noneAvailable: 'Կենդանյակներ հասանելի չեն․ ընտրեք մեկը ստորև՝ տեղադրելու համար։'
    },
    generatePet: {
      title: 'Գեներացնել կենդանյակ',
      placeholder: 'Նկարագրեք կենդանյակին՝ գեներացնելու համար…',
      promptHint: 'Մուտքագրեք նկարագրություն, ապա սեղմեք Enter՝ չորս տարբերակ ստանալու համար։',
      readyHint: 'Սեղմեք Enter՝ ձեր նկարագրից չորս տարբերակ ստանալու համար։',
      generate: 'Գեներացնել',
      generating: 'Գեներացվում է…',
      retry: 'Կրկին փորձել',
      hatch: 'Դուրս բերել ձվից',
      spawning: 'Ստեղծվում է…',
      hatching: 'Ձեր կենդանյակը դուրս է գալիս ձվից…',
      hatchingSub: 'Կյանքի է գալիս…',
      hatched: 'Դուրս եկավ՛',
      hatchRow: (_state, done, total) => `Նկարվում է ${done}-րդ կադրը ${total}-ից…`,
      hatchComposing: 'Հավաքվում է…',
      hatchSaving: 'Գրեթե պատրաստ է…',
      namePlaceholder: 'Անվանեք ձեր կենդանյակին',
      staleBackend: 'Թարմացրեք OpenAmer-ը՝ կենդանյակներ գեներացնելու համար։',
      backgroundHint: 'Կարող եք փակել սա․ OpenAmer-ը կտեղեկացնի, երբ ավարտվի։',
      slowProviderHint: 'Սա կարող է տևել մի քանի րոպե',
      remix: 'Վերամշակել',
      remixConfirmTitle: 'Վերամշակե՞լ այս տարբերակը',
      remixConfirmBody:
        'Սա այս մեկը որպես ելակետ օգտագործելով՝ կստեղծի նոր սևագիր տարբերակներ։ Կարող է տևել մի քանի րոպե։',
      genericError: 'Գեներացումը ձախողվեց․ փորձեք կրկին կամ ընտրեք առաջարկներից մեկը։',
      referenceImageTooLarge: 'Հղման պատկերը չափազանց մեծ է։ Օգտագործեք 16 ՄԲ-ից փոքր պատկեր։',
      referenceImageInvalid: 'Չհաջողվեց կարդալ այդ հղման պատկերը։ Փորձեք PNG, JPG, WebP կամ GIF։',
      adopt: 'Որդեգրել',
      startOver: 'Սկսել նորից'
    },
    installTheme: {
      title: 'Տեղադրել թեմա…',
      pageTitle: 'Տեղադրել թեմա',
      placeholder: 'Փնտրել VS Code Marketplace-ում...',
      loading: 'Որոնում Marketplace-ում...',
      error: 'Չհաջողվեց միանալ Marketplace-ին։',
      empty: 'Համապատասխան թեմաներ չկան։',
      install: 'Տեղադրել',
      installing: 'Տեղադրվում է...',
      installed: 'Տեղադրված',
      installs: count => `${count} տեղադրում`
    },
    settingsFields: 'Կարգավորումների դաշտեր',
    mcpServers: 'MCP սերվերներ',
    archivedChats: 'Արխիվացված զրույցներ',
    sections: {
      maintenance: 'Սպասարկում',
      sessions: 'Նստաշրջաններ',
      system: 'Համակարգ',
      usage: 'Օգտագործում'
    },
    sectionDescriptions: {
      maintenance: 'Ախտորոշում, պահուստավորում, curator և հիշողության տվյալներ',
      sessions: 'Փնտրել և կառավարել նստաշրջանները',
      system: 'Կարգավիճակ, մատյաններ և համակարգային գործողություններ',
      usage: 'Նշանների, ծախսերի և հմտությունների ակտիվությունը ժամանակի ընթացքում'
    },
    nav: {
      newChat: {
        title: 'Նոր նստաշրջան',
        detail: 'Սկսել նոր նստաշրջան'
      },
      settings: {
        title: 'Կարգավորումներ',
        detail: 'Կարգավորել OpenAmer desktop-ը'
      },
      skills: {
        title: 'Հնարավորություններ',
        detail: 'Հմտություններ, գործիքներ և MCP սերվերներ'
      },
      messaging: {
        title: 'Հաղորդագրություններ',
        detail: 'Կարգավորել Telegram, Slack, Discord և այլն'
      },
      artifacts: {
        title: 'Արտեֆակտներ',
        detail: 'Դիտել գեներացված արդյունքները'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Նստաշրջանների վահանակ',
        detail: 'Փնտրել, ամրացնել և կառավարել նստաշրջանները'
      },
      system: {
        title: 'Համակարգի վահանակ',
        detail: 'Դարպասի կարգավիճակ, մատյաններ, վերագործարկում/թարմացում'
      },
      usage: {
        title: 'Օգտագործման վահանակ',
        detail: 'Նշանների, ծախսերի և հմտությունների ակտիվություն'
      }
    },
    providerNavigate: 'Նավարկել',
    providerSessions: 'Նստաշրջաններ',
    refresh: 'Թարմացնել',
    refreshing: 'Թարմացվում է...',
    noResults: 'Համապատասխան արդյունքներ չեն գտնվել։',
    pinSession: 'Ամրացնել նստաշրջանը',
    unpinSession: 'Ապաամրացնել նստաշրջանը',
    exportSession: 'Արտահանել նստաշրջանը',
    deleteSession: 'Ջնջել նստաշրջանը',
    noSessions: 'Դեռ նստաշրջաններ չկան։',
    gatewayRunning: 'Հաղորդագրությունների դարպասն աշխատում է',
    gatewayStopped: 'Հաղորդագրությունների դարպասը կանգնած է',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ակտիվ նստաշրջաններ՝ ${count}`,
    restartGateway: 'Վերագործարկել դարպասը',
    gatewayRestartFailed: 'Դարպասի վերագործարկումը ձախողվեց։',
    updateOpenAmer: 'Թարմացնել OpenAmer-ը',
    actionRunning: 'ընթացքի մեջ',
    actionDone: 'պատրաստ է',
    actionFailed: 'ձախողվեց',
    actionStartedWaiting: 'Գործողությունը սկսվեց, սպասում ենք կարգավիճակին...',
    loadingStatus: 'Բեռնվում է կարգավիճակը...',
    recentLogs: 'Վերջին մատյանները',
    noLogs: 'Դեռ մատյաններ բեռնված չեն։',
    days: count => `${count} օր`,
    statSessions: 'Նստաշրջաններ',
    statApiCalls: 'API կանչեր',
    statTokens: 'Նշաններ ներս/դուրս',
    statCost: 'Մոտ. արժեք',
    actualCost: cost => `փաստացի ${cost}`,
    loadingUsage: 'Բեռնվում է օգտագործումը...',
    noUsage: period => `Վերջին ${period} օրվա ընթացքում օգտագործում չկա։`,
    retry: 'Կրկին փորձել',
    dailyTokens: 'Օրական նշաններ',
    input: 'մուտք',
    output: 'ելք',
    noDailyActivity: 'Օրական ակտիվություն չկա։',
    topModels: 'Ամենաօգտագործվող մոդելները',
    noModelUsage: 'Դեռ մոդելի օգտագործում չկա։',
    topSkills: 'Ամենաօգտագործվող հմտությունները',
    noSkillActivity: 'Դեռ հմտությունների ակտիվություն չկա։',
    actions: count => `${count} գործողություն`,
    logFile: 'Մատյանի ֆայլ',
    logLevel: 'Մակարդակ'
  },
  messaging: {
    search: 'Որոնել հաղորդակցական համակարգերը...',
    loading: 'Հաղորդակցական հարթակները բեռնվում են...',
    loadFailed: 'Հաղորդակցական հարթակները չեն բեռնվել',
    states: {
      connected: 'Միացված',
      connecting: 'Միանում է',
      disabled: 'Անջատված',
      fatal: 'Սխալ',
      gateway_stopped: 'Հաղորդագրությունների դարպասը կանգնած է',
      not_configured: 'Պահանջում է կարգավորում',
      pending_restart: 'Պահանջվում է վերագործարկում',
      retrying: 'Կրկին փորձում է',
      startup_failed: 'Մեկնարկը ձախողվեց'
    },
    unknown: 'Անհայտ',
    hintPendingRestart: 'Այս փոփոխությունը կիրառելու համար վերագործարկեք դարպասը կարգավիճակի տողից։',
    hintGatewayStopped: 'Միանալու համար գործարկեք դարպասը կարգավիճակի տողից։',
    credentialsSet: 'Հավատարմագրերը սահմանված են',
    needsSetup: 'Պահանջում է կարգավորում',
    gatewayStopped: 'Հաղորդագրությունների դարպասը կանգնած է',
    getCredentials: 'Ստացեք ձեր հավատարմագրերը',
    openSetupGuide: 'Բացել կարգավորման ուղեցույցը',
    required: 'Պարտադիր',
    recommended: 'Խորհուրդ է տրվում',
    advanced: count => `Ընդլայնված (${count})`,
    noTokenNeeded:
      'Այս հարթակն այստեղ նշան չի պահանջում։ Օգտագործեք վերևի կարգավորման ուղեցույցը, ապա միացրեք այն ստորև։',
    enabled: 'Միացված',
    disabled: 'Անջատված',
    unsavedChanges: 'Չպահպանված փոփոխություններ',
    saving: 'Պահպանվում է...',
    saveChanges: 'Պահպանել փոփոխությունները',
    saved: 'Պահպանված է',
    replaceValue: 'Փոխարինել ընթացիկ արժեքը',
    openDocs: 'Բացել փաստաթղթերը',
    clearField: key => `Մաքրել ${key}-ը`,
    enableAria: name => `Միացնել ${name}-ը`,
    disableAria: name => `Անջատել ${name}-ը`,
    platformEnabled: name => `${name}-ը միացված է`,
    platformDisabled: name => `${name}-ը անջատված է`,
    restartToApply: 'Այս փոփոխությունն ուժի մեջ կմտնի դարպասի վերագործարկումից հետո։',
    setupSaved: name => `${name}-ի կարգավորումը պահպանվեց`,
    restartToReconnect: 'Նոր հավատարմագրերն ուժի մեջ կմտնեն դարպասի վերագործարկումից հետո։',
    keyCleared: key => `${key}-ը մաքրվեց`,
    setupUpdated: name => `${name}-ի կարգավորումը թարմացվեց։`,
    failedUpdate: name => `Չհաջողվեց թարմացնել ${name}-ը`,
    failedSave: name => `Չհաջողվեց պահպանել ${name}-ը`,
    failedClear: key => `Չհաջողվեց մաքրել ${key}-ը`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Բոտի նշան',
        help: 'Ստեղծեք բոտ @BotFather-ի միջոցով, ապա տեղադրեք տրված նշանը։',
        placeholder: 'Տեղադրել Telegram բոտի նշանը'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Թույլատրված Telegram օգտագործողների ID-ներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված թվային ID-ներ @userinfobot-ից։ Առանց սրա ցանկացած ոք կարող է գրել ձեր բոտին։'
      },
      TELEGRAM_PROXY: {
        label: 'Պրոքսիի URL',
        help: 'Անհրաժեշտ է միայն այն ցանցերում, որտեղ Telegram-ն արգելափակված է։'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Բոտի նշան',
        help: 'Ստեղծեք հավելված Discord Developer Portal-ում, ավելացրեք բոտ, ապա տեղադրեք դրա նշանը։'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Թույլատրված Discord օգտագործողների ID-ներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված Discord օգտագործողների ID-ներ։'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Պատասխանի ոճ',
        help: 'first, all կամ off։'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Թույլատրել բոլոր Discord օգտագործողներին',
        help: 'Միայն մշակման համար։ Երբ true է, ցանկացած ոք կարող է գրել բոտին առանց թույլատրելի ցանկի։'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Հիմնական ալիքի ID',
        help: 'Ալիքը, որտեղ բոտն ուղարկում է նախաձեռնող հաղորդագրություններ (cron-ի արտածում, հիշեցումներ)։'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Հիմնական ալիքի անվանում',
        help: 'Հիմնական ալիքի ցուցադրվող անվանումը մատյաններում և կարգավիճակի արտածման մեջ։'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Թույլատրել բոլոր iMessage օգտագործողներին',
        help: 'Երբ true է, BlueBubbles-ի թույլատրելի ցանկը բաց եք թողնում։'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Թույլատրել բոլոր Mattermost օգտագործողներին'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Հիմնական ալիք'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Թույլատրել բոլոր QQ օգտագործողներին'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-ի հիմնական ալիք',
        help: 'Լռելյայն ալիք կամ խումբ cron-ի առաքման համար։'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-ի հիմնական ալիքի անվանում'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack բոտի նշան',
        help: 'Օգտագործեք բոտի նշանը OAuth & Permissions բաժնից՝ ձեր Slack հավելվածը տեղադրելուց հետո։',
        placeholder: 'Տեղադրել Slack բոտի նշանը'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack հավելվածի նշան',
        help: 'Օգտագործեք հավելվածի մակարդակի նշանը, որն անհրաժեշտ է Socket Mode-ի համար։',
        placeholder: 'Տեղադրել Slack հավելվածի նշանը'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Թույլատրված Slack օգտագործողների ID-ներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված Slack օգտագործողների ID-ներ։'
      },
      MATTERMOST_URL: {
        label: 'Սերվերի URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Բոտի նշան'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Թույլատրված օգտագործողների ID-ներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված Mattermost օգտագործողների ID-ներ։'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-ի URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Հասանելիության նշան'
      },
      MATRIX_USER_ID: {
        label: 'Բոտի օգտագործողի ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Թույլատրված Matrix օգտագործողների ID-ներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված օգտագործողների ID-ներ @user:server ձևաչափով։'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal կամրջի URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Աշխատող signal-cli REST կամրջի URL։'
      },
      SIGNAL_ACCOUNT: {
        label: 'Հեռախոսահամար',
        help: 'Ձեր signal-cli կամրջում գրանցված համարը։'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Թույլատրված Signal օգտագործողներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված Signal նույնացուցիչներ։'
      },
      WHATSAPP_ENABLED: {
        label: 'Միացնել WhatsApp կամուրջը',
        help: 'Սահմանվում է ավտոմատ ստորևի անջատիչով։ Մի՛ փոխեք, եթե վստահ չեք, որ դա ձեզ պետք է։'
      },
      WHATSAPP_MODE: {
        label: 'Կամրջի ռեժիմ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Թույլատրված WhatsApp օգտագործողներ',
        help: 'Խորհուրդ է տրվում։ Ստորակետով բաժանված հեռախոսահամարներ կամ WhatsApp ID-ներ։'
      }
    },
    platformIntro: {}
  },
  starmap: {
    title: 'Հիշողության գրաֆ',
    close: 'Փակել հիշողության գրաֆը',
    refresh: 'Սրկել',
    memory: 'Հիշողություն',
    filterAll: 'Բոլորը',
    filterUsed: 'Օգտագործված',
    filterLearned: 'Սովորված',
    viewGraph: 'Գրաֆ',
    loadFailed: 'Հիշողության գրաֆը չհաջողվեց բեռնել',
    loading: 'Բեռնվում է…',
    emptyTitle: 'Դեռ ոչինչ սովորված չէ',
    emptyDesc:
      'Հոս OpenAmer-ը ձեր աշխատանքի համար հմտություններ և հիշողություններ է ստեղծում, դրանք հայտնվում են այստեղ։',
    share: 'Կիսվել քարտեզով',
    shareHint:
      'Կրկնեք կոդը՝ այս քարտեզը կիսվելու համար, կամ պատկեք՝ բեռնելու համար։ Այն ներառում է միայն դասավորությունը՝ ոչ ձեր հիշողությունը կամ հմտության տեքստը։',
    shareTitle: 'Ներմուծել / արտահանել քարտեզը',
    sharePlaceholder: 'Պատկեք քարտեզի կոդը…',
    copy: 'Պատկեք քարտեզի կոդը',
    copied: 'Պատկերված է!',
    importMap: 'Ներմուծել քարտեզ',
    importBtn: 'Բեռնել',
    importEmpty: 'Բեռնելու համար պատկեք քարտեզի կոդը։',
    importedBadge: 'ներմուծված քարտեզ',
    resetToMine: 'Վերադառնալ իմ քարտեզին',
    subtitle: (nodes, clusters) => `${nodes} հմտություն՝ ${clusters} կատեգորիաներում`,
    importSuccess: nodes => `Բեռնված քարտեզ ${nodes} ${nodes === 1 ? 'node' : 'nodes'}-ով։`
  },
  agents: {
    close: 'Փակել գործակալները',
    title: 'Ստեղծել ծառ',
    subtitle: 'Ներկա ենթագործակալների ակտիվությունը ընթացիկ շրջանում։',
    emptyTitle: 'Ակտիվ ենթագործակալներ չկան',
    emptyDesc: 'Երբ շրջանը հանձնում է աշխատանք, ենթագործակալները իրենց առաջընթացը հոսեցնում են այստեղ։',
    running: 'Գործում է',
    failed: 'Ձախողվեց',
    done: 'Ավարտված',
    streaming: 'Հոսում է',
    files: 'Ֆայլեր',
    ageNow: 'հիմա',
    moreFiles: count => `+${count} ֆայլ ևս`,
    delegation: index => `Փոխանցում ${index}`,
    workers: count => `${count} աշխատող`,
    workersActive: count => `${count} ակտիվ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ակտիվ`,
    failedCount: count => `${count} ձախողված`,
    toolsCount: count => `${count} գործիք`,
    filesCount: count => `${count} ֆայլ`,
    updatedAgo: age => `թարմացվել է ${age}`,
    ageSeconds: seconds => `${seconds} վրկ առաջ`,
    ageMinutes: minutes => `${minutes} ր առաջ`,
    ageHours: hours => `${hours} ժ առաջ`,
    ageDays: days => `${days} օր առաջ`,
    durationSeconds: seconds => `${seconds} վրկ`,
    durationMinutes: (minutes, seconds) => `${minutes} ր ${seconds} վրկ`,
    tokens: value => `${value} նշ`
  },
  updates: {
    stages: {
      restart: 'OpenAmer-ը վերագիտվում է…',
      done: 'Թարմացումը ավարտված է',
      manual: 'Թարմացրեք տերմինալից',
      guiSkew: 'Թարմացրեք աշխատասենյակային հավելվածը',
      error: 'Թարմացումը դադացված է',
      idle: 'Պատրաստվում է…',
      prepare: 'Պատրաստվում է…',
      fetch: 'Ներբեռնվում է…',
      pull: 'Գրեթե պատրաստ է…',
      pydeps: 'Ավարտվում է…',
      update: 'OpenAmer-ը թարմացվում է…',
      rebuild: 'Սեղանային հավելվածը վերակառուցվում է…'
    },
    checking: 'Փնտրում ենք թարմացումներ…',
    checkFailedTitle: 'Չհաջողվեց ստուգել թարմացումները',
    tryAgain: 'Փորձեք կրկին',
    notAvailableTitle: 'Թարմացում հասանելի չէ',
    unsupportedMessage: 'OpenAmer-ի այս տարբերակը չի կարող ինքն ընթացքի մեջ թարմանալ։',
    connectionRetry: 'Ստուգեք ձեր կապը և փորձեք կրկին։',
    latestBody: 'Դուք օգտագործում եք վերջին տարբերակը։',
    latestBodyBackend: 'Սերվերի կողմից օգտագործվում է վերջին տարբերակը։',
    allSetTitle: 'Ամեն ինչ պատրաստ է',
    availableTitle: 'Առկա է նոր թարմացում',
    availableBody: 'OpenAmer-ի նոր տարբերակը պատրաստ է տեղադրելու։',
    availableTitleBackend: 'Սերվերի թարմացում հասանելի է',
    availableBodyBackend: 'Կապված OpenAmer սերվերի ավելի նոր տարբերակը պատրաստ է տեղադրելու։',
    availableBodyNoChangelog:
      'Ավելի նոր տարբերակը պատրաստ է։ Այս տեղադրման տեսակի համար թուլափոխության նշումները հասանելի չեն։',
    updateNow: 'Թարմացնել հիմա',
    maybeLater: 'Կարդալու հետո',
    manualTitle: 'Թարմացրեք տերմինալից',
    manualBody:
      'Դուք տեղադրել եք OpenAmer-ը հրամայան տողից, ուստի թարմացումները կատարվում են նույնպես։ Այս հրամայը տեղադրեք ձեր տերմինալում՝',
    manualPickedUp: 'OpenAmer-ը նոր տարբերակը կստանա հաջորդ անգամ, երբ կգործարկեք այն։',
    guiSkewTitle: 'Թարմացրեք աշխատասենյակային հավելվածը',
    guiSkewBody:
      'Սերվերը թարմացվեց, բայց աշխատասենյակային հավելվածի այս փաթեթը չփոխվեց։ Թարմացրեք կամ տեղակայեք նորից OpenAmer աշխատասենյակային հավելվածը (ձեր AppImage / .deb / .rpm)՝ համապատասխանելու համար։',
    copy: 'Պատճենել',
    copied: 'Պատճենված է',
    done: 'Պատրաստ է',
    applyingBody:
      'OpenAmer-ի թարմացումը կառավարում է ինքնուրույն պատուհանում և ավտոմատիկ կրկին բացում է OpenAmer-ը, երբ ավարտվի։ Խնդրում ենք ինքներդ չբացել OpenAmer-ը՝ թարմացման ընթացքում։',
    applyingBodyBackend:
      'Հեռակառ սերվերը կիրառում է թարմացումը և կվերագիտվի։ OpenAmer-ը ինքնաշխատ կընթացքի մեջ կապվի, երբ սերվերը վերադառնա։',
    applyingClose: 'Այս պատուհանը կփակվի թարմացման ընթացքում, ապա OpenAmer-ը ինքնաշխատ կբացվի։',
    errorTitle: 'Թարմացումը չավարտվեց',
    errorBody: 'Մի հակառկություն՝ ոչինչ չի կորսվել։ Այժմ կարող եք փորձել կրկին։',
    notNow: 'Ոչ հիմա',
    applyStatus: {
      preparing: 'Թարմացվում է սերվերը…',
      pulling: 'Սերվերը թարմացվում է…',
      restarting: 'Սերվերը վերագիտվում է՝ թարմացումը բեռնելու համար…',
      notAvailable: 'Այս սերվերի համար թարմացում հասանելի չէ։',
      failed: 'Սերվերի թարմացումը ձախողվեց։',
      noReturn: 'Բաքենդը նորից չմիացավ։ Թարմացումը հնարավոր է չավարտվեց․ ստուգեք բաքենդի հոսթը։'
    },
    moreChanges: count => `+ ${count} ավելին փոփոխություն${count === 1 ? '' : 's'} ներառված։`,
    appErrors: {
      updateLocked:
        'Թարմացումը դադարեցվեց․ OpenAmer-ի մեկ այլ պատուհան կամ openamer գործարկող տերմինալը բաց է պահում այս տեղադրումը։ Փակեք այն և փորձեք կրկին։',
      updateFailed: 'Թարմացումը չավարտվեց։ Մի անհանգստացեք՝ ոչինչ չկորավ։ Կարող եք նորից փորձել հիմա։'
    }
  },
  assistant: {
    thread: {
      branchNewChat: 'Բացել նոր չատում',
      dismissError: 'Փակել սխալը',
      readAloudFailed: 'Ձայն ընթերցումը ձախողվեց',
      preparingAudio: 'Ձայնը պատրաստվում է...',
      stopReading: 'Կանգնեցնել ընթերցումը',
      readAloud: 'Կարդալ բարձրաձայն',
      editMessage: 'Խմբագրել հաղորդակցությունը',
      expandMessage: 'Ընդլայել հաղորդակցությունը',
      scrollToBottom: 'Ոլորել մինչև ներքև',
      stop: 'Կանգնեցնել',
      restorePrevious: 'Վերականգնել նախորդ վերականգնման կետը',
      restoreCheckpoint: 'Վերականգնել վերականգնման կետը',
      restoreFromHere: 'Վերականգնել կետը — կրկին գործարկել այս հրահանից',
      restoreTitle: 'Վերականգնել այս վերականգնման կետի՞',
      restoreBody: 'Այս հրահանից հետո ամեն ինչ հանվում է հաղորդակցությունից, և հրահանը կրկին գործարկվում է այստեղից։',
      restoreConfirm: 'Վերականգնել և կրկինել',
      restoreNext: 'Վերականգնել հաջորդ վերականգնման կետը',
      goForward: 'Առաջ գնա',
      sendEdited: 'Ուղարկել խմբագրված հաղորդակցությունը',
      attachingFile: 'Միացվում է…',
      loadingSession: 'Բեռնվում է նստաշրջանը',
      showEarlier: 'Ցույց տալ ավելի վաղ հաղորդագրությունները',
      loadingResponse: 'OpenAmer-ը բեռնում է պատասխանը',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Մտածում է',
      today: time => `Այսօր, ${time}`,
      yesterday: time => `Երեկ, ${time}`,
      copy: 'Պատճենել',
      refresh: 'Թարմացնել',
      moreActions: 'Այլ գործողություններ'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer մուտքը միացված չէ',
      sendFailed: 'Չհաջողվեց ուղարկել պարունակության պատասխանը',
      run: 'Գործարկել',
      command: 'Հրաման',
      moreOptions: 'Ավելի շատ պարունակության տարբերակներ',
      allowSession: 'Թույլ տալ այս սեսիային',
      alwaysAllowMenu: 'Միշտ թույլ տալ…',
      jumpToApproval: 'Պարունակություն է պետք',
      reject: 'Մերժել',
      alwaysTitle: 'Միշտ թույլ տալ այս հրամանի՞',
      alwaysAllow: 'Միշտ թույլ տալ',
      alwaysDescription: pattern =>
        `Սա ավելացնում է «${pattern}» օրինաչափությունը ձեր մշտական թույլատրելի ցանկին (~/.openamer/config.yaml)։ OpenAmer-ը այլևս չի հարցնի նմանատիպ հրամանների համար՝ ոչ այս, ոչ ապագա նստաշրջաններում։`
    },
    clarify: {
      notReady: 'Հստակեցման հարցումը դեռ պատրաստ չէ',
      gatewayDisconnected: 'OpenAmer մուտքը միացված չէ',
      sendFailed: 'Չհաջողվեց ուղարկել ճշտրույթի պատասխանը',
      loadingQuestion: 'Հարցը բեռնվում է…',
      other: 'Այլ (գրեք ձեր պատասխանը)',
      placeholder: 'Մուտքագրեք ձեր պատասխանը…',
      skip: 'Բաց թողնել',
      skipped: 'Բաց թողնվել է',
      continueLabel: 'Շարունակել',
      lateAnswerTip: 'Պատրաստեք այս պատասխանը հետագրության համար',
      lateAnswerHint: 'Այս հուշումն այլևս սպասում չէ։ Ընտրեք տարբերակ՝ պատրաստելու այն հետագրության համար։',
      lateAnswer: (question, choice) => `Ինչ վերաբերում է «${question}»-ին․ իմ պատասխանը՝ ${choice}`
    },
    tool: {
      titles: {
        browser_fill: {
          pendingAction: 'Լցում',
          done: 'Լցվել է ձևի դաշտը',
          pending: 'Լցնում է ձևի դաշտը'
        },
        browser_navigate: {
          done: 'Բացված էջ',
          pending: 'Էջի բացում',
          pendingAction: 'Բացում'
        },
        browser_snapshot: {
          done: 'Ծանված էջի նկարահանում',
          pending: 'Էջի նկարահանում',
          pendingAction: 'Ծանվածում'
        },
        browser_take_screenshot: {
          done: 'Ծանված նկարահանում',
          pending: 'Նկարահանում',
          pendingAction: 'Ծանվածում'
        },
        browser_type: {
          done: 'Տեղաշարվեց էջում',
          pending: 'Տեղաշարում էջում',
          pendingAction: 'Տեղաշարում'
        },
        clarify: {
          done: 'Տարվեց հարց',
          pending: 'Հարցի տեղադրում',
          pendingAction: 'Հարցի տեղադրում'
        },
        cronjob: {
          done: 'Քրոն գործադրություն',
          pending: 'Քրոն գործադրության զգալում',
          pendingAction: 'Զգալում'
        },
        edit_file: {
          done: 'Խմբագրվեց ֆայլը',
          pending: 'Ֆայլի խմբագրում',
          pendingAction: 'Խմբագրում'
        },
        execute_code: {
          done: 'Կատարվեց կոդը',
          pending: 'Սցենարի գրում',
          pendingAction: 'Սցենարի գրում'
        },
        image_generate: {
          done: 'Ստեղծվեց պատկերը',
          pending: 'Պատկերի ստեղծում',
          pendingAction: 'Ստեղծում'
        },
        list_files: {
          done: 'Թվարկվեցին ֆայլերը',
          pending: 'Ֆայլերի թվարկում',
          pendingAction: 'Թվարկում'
        },
        patch: {
          done: 'Կատարվեց ֆայլի ուղղում',
          pending: 'Ֆայլի ուղղում',
          pendingAction: 'Ուղղում'
        },
        read_file: {
          done: 'Կարդաց ֆայլը',
          pending: 'Ֆայլի կարդում',
          pendingAction: 'Կարդում'
        },
        search_files: {
          done: 'Որոնվեցին ֆայլերը',
          pending: 'Ֆայլերի որոնում',
          pendingAction: 'Որոնում'
        },
        browser_click: {
          done: 'Կարդցվել է էջի տարրը',
          pending: 'Կարդում է էջի տարրը',
          pendingAction: 'Կլիկում է'
        },
        session_search_recall: {
          done: 'Փնտրվեց նստաշրջանների պատմությունը',
          pending: 'Փնտրվում է նստաշրջանների պատմությունը',
          pendingAction: 'Փնտրում'
        },
        terminal: {
          done: 'Գործարկվեց հրաման',
          pending: 'Գործարկվում է հրաման',
          pendingAction: 'Գործարկում'
        },
        todo: {
          done: 'Թարմացվեցին առաջադրանքները',
          pending: 'Թարմացվում են առաջադրանքները',
          pendingAction: 'Թարմացում'
        },
        vision_analyze: {
          done: 'Վերլուծվեց պատկերը',
          pending: 'Վերլուծվում է պատկերը',
          pendingAction: 'Վերլուծում'
        },
        web_extract: {
          done: 'Կարդացվեց վեբ էջը',
          pending: 'Կարդացվում է վեբ էջը',
          pendingAction: 'Ընթերցում'
        },
        web_search: {
          done: 'Փնտրվեց համացանցում',
          pending: 'Փնտրվում է համացանցում',
          pendingAction: 'Փնտրում'
        },
        write_file: {
          done: 'Խմբագրվեց ֆայլը',
          pending: 'Խմբագրվում է ֆայլը',
          pendingAction: 'Խմբագրում'
        }
      },
      code: 'Կոդ',
      copyCode: 'Կրկնել կոդը',
      renderingImage: 'Պատկերվում է',
      copyOutput: 'Կրկնել արդյունքը',
      copyCommand: 'Կրկնել հրամանը',
      copyContent: 'Կրկնել բովանդակությունը',
      copyUrl: 'Կրկնել URL-ը',
      copyResults: 'Կրկնել արդյունքները',
      copyQuery: 'Կրկնել հարցումը',
      copyFile: 'Կրկնել ֆայլը',
      copyPath: 'Կրկնել ուղին',
      outputAlt: 'Գործիքի արդյունքը',
      rawResponse: 'Մուտքային պատասխան',
      copyActivity: 'Կրկնել գործողությունը',
      recoveredOne: 'Վերականգնվել է 1 ձախողված քայլից հետո',
      failedOne: '1 քայլ ձախողվեց',
      statusRunning: 'Գործում է',
      statusError: 'Սխալ',
      statusRecovered: 'Վերականգնվել է',
      statusDone: 'Ավարտված է',
      actions: {
        read: 'Կարդացի',
        reading: 'Կարդում է',
        opened: 'Բացվել է',
        opening: 'Բացում է',
        failedToOpen: 'Ձախողվել է բացել',
        searched: 'Որոշվել է',
        searching: 'Որոշում է',
        ran: 'Գործարկվել է',
        running: 'Գործում է',
        ranCode: 'Կոդը գործարկվել է',
        runningCode: 'Սցենար գրում'
      },
      prefixes: {
        browser: 'Դիտարկիչ',
        web: 'Վեբ'
      },
      recoveredMany: count => `Վերականգնվեց ${count} ձախողված քայլից հետո`,
      failedMany: count => `${count} քայլ ձախողվեց`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Կատարվում է ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Կատարվում է ${action.toLowerCase()}`
      }
    }
  },
  boot: {
    ready: 'OpenAmer Desktop-ը պատրաստ է',
    desktopBootFailedWithMessage: message => `Սեղանի մեկնարկը ձախողվեց. ${message}`,
    steps: {
      connectingGateway: 'Միանում է ուղիղ սեղանի gateway-ին',
      loadingSettings: 'Բեռնվում են OpenAmer-ի կարգավորումները',
      loadingSessions: 'Բեռնվում են վերջին սեսիաները',
      startingDesktopConnection: 'Սկսվում է սեղանի կապը',
      startingOpenAmerDesktop: 'Սկսվում է OpenAmer Desktop-ը…'
    },
    errors: {
      backgroundExited: 'OpenAmer-ի ֆոնային գործընթացն ավարտվեց։',
      backgroundExitedDuringStartup: 'OpenAmer-ի ֆոնային գործընթացն ավարտվեց մեկնարկի ընթացքում։',
      backendStopped: 'Backend-ը կանգնեց',
      desktopBootFailed: 'Սեղանի մեկնարկը ձախողվեց',
      gatewayConnectionLost: 'Կապը gateway-ի հետ կորավ',
      gatewaySignInRequired: 'Պահանջվում է մուտք gateway',
      ipcBridgeUnavailable: 'Սեղանի IPC կամուրջը անհասանելի է։'
    },
    failure: {
      title: 'OpenAmer-ը չկարողացավ մեկնարկել',
      description:
        'Ֆոնային gateway-ը չբարձրացավ։ Փորձիր վերականգնման քայլերից մեկը ներքևում։ Այստեղ ոչինչ չի ջնջում քո չաթերը կամ կարգավորումները։',
      remoteTitle: 'Պահանջվում է մուտք հեռավոր gateway',
      remoteDescription:
        'Հեռավոր gateway-ի սեսիան սպառվել է։ Մուտք գործիր նորից՝ միանալու համար։ Այստեղ ոչինչ չի ջնջում չաթերը կամ կարգավորումները։',
      retry: 'Փորձել նորից',
      repairInstall: 'Վերանորոգել տեղադրումը',
      useLocalGateway: 'Օգտագործել լոկալ gateway',
      gatewaySettings: 'Gateway-ի կարգավորումներ',
      back: 'Հետ',
      openLogs: 'Բացել լոգերը',
      repairHint: 'Վերանորոգումը նորից գործարկում է տեղադրիչը և նոր մեքենայի վրա կարող է տևել մի քանի րոպե։',
      remoteSignInHint: signInLabel =>
        `Դուրս է գալիս պահված հեռավոր բրաուզերի սեսիայից, ապա բացում ${signInLabel}։ Փոխարենը օգտագործիր լոկալ gateway՝ ներկառուցված backend-ին անցնելու համար։`,
      signOutAndSignIn: 'Դուրս գալ և մուտք գործել',
      remoteFailureHint: 'Ստուգիր gateway-ի URL-ը և մուտքը Gateway-ի կարգավորումներում, կամ անցիր լոկալ gateway-ին։',
      hideRecentLogs: 'Թաքցնել վերջին լոգերը',
      showRecentLogs: 'Ցուցադրել վերջին լոգերը',
      signedInTitle: 'Մուտք գործած',
      signedInMessage: 'Նորից միանում է հեռավոր gateway-ին…',
      signInIncompleteTitle: 'Մուտքը ավարտված չէ',
      signInIncompleteMessage: 'Մուտքի պատուհանը փակվեց մինչև վավերացման ավարտը։',
      signInFailed: 'Մուտքը ձախողվեց',
      signInToRemoteGateway: 'Մուտք գործել հեռավոր gateway',
      signInWithProvider: provider => `Մուտք ${provider}-ով`,
      identityProvider: 'քո ինքնության մատակարարը'
    }
  },
  notifications: {
    region: 'Ծանուցումներ',
    hide: 'Թաքցնել',
    show: 'Ցուցադրել',
    more: count => `${count} ավելին ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Մաքրել բոլորը',
    dismiss: 'Փակել ծանուցումը',
    details: 'Մանրամասներ',
    copyDetail: 'Պատճենել մանրամասը',
    copyDetailFailed: 'Չհաջողվեց պատճենել ծանուցման մանրամասը',
    backendOutOfDateTitle: 'Backend-ը հնացած է',
    backendOutOfDateMessage:
      'Քո OpenAmer backend-ը ավելի հին է, քան այս սեղանի կառուցումը և կարող է սխալ աշխատել։ Թարմացրու՝ դրանք համապատասխանեցնելու համար։',
    installMethodUnsupportedTitle: 'Չաջակցվող տեղադրման եղանակ',
    updateOpenAmer: 'Թարմացնել OpenAmer-ը',
    updateReadyTitle: 'Թարմացումը պատրաստ է',
    updateReadyMessage: count => `${count} նոր փոփոխություն${count === 1 ? '' : 's'} հասանելի է։`,
    seeWhatsNew: 'Տես ինչ նոր է',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-ին պետք է ELEVENLABS_API_KEY։',
      elevenLabsRejectedKey: 'ElevenLabs-ը մերժեց API բանալին (401)։',
      gatewayAuthFailed: 'Gateway-ի վավերացումը ձախողվեց — ստուգիր API_SERVER_KEY-ը։',
      methodNotAllowed:
        'Սեղանի backend-ը մերժեց այդ հարցումը (405 Method Not Allowed)։ Փորձիր վերագործարկել OpenAmer Desktop-ը։',
      microphonePermission: 'Միկրոֆոնի թույլտվությունը մերժվեց։',
      openaiRejectedApiKey: 'OpenAI-ն մերժեց API բանալին։',
      openaiRejectedApiKeyWithStatus: status => `OpenAI-ն մերժեց API բանալին (${status} invalid_api_key)։`,
      openaiTtsNeedsKey: 'OpenAI TTS-ին պետք է VOICE_TOOLS_OPENAI_KEY կամ OPENAI_API_KEY։'
    },
    voice: {
      configureSpeechToText: 'Կարգավորիր խոսքից տեքստ՝ ձայնային ռեժիմն օգտագործելու համար։',
      couldNotStartSession: 'Չհաջողվեց սկսել ձայնային սեսիան',
      microphoneAccessDenied: 'Միկրոֆոնի հասանելիությունը մերժված է։',
      microphoneConstraintsUnsupported: 'Այս սարքը չի աջակցում միկրոֆոնի սահմանափակումները։',
      microphoneFailed: 'Միկրոֆոնը ձախողվեց',
      microphoneInUse: 'Միկրոֆոնն արդեն օգտագործվում է այլ հավելվածի կողմից։',
      microphonePermissionDenied: 'Միկրոֆոնի թույլտվությունը մերժվեց։',
      microphoneStartFailed: 'Չհաջողվեց սկսել միկրոֆոնի ձայնագրումը։',
      microphoneUnsupported: 'Այս գործարկման միջավայրը չի աջակցում միկրոֆոնով ձայնագրում։',
      noMicrophone: 'Միկրոֆոն չգտնվեց։',
      noSpeechDetected: 'Խոսք չհայտնաբերվեց',
      playbackFailed: 'Ձայնի նվագարկումը ձախողվեց',
      recordingFailed: 'Ձայնագրումը ձախողվեց',
      transcriptionFailed: 'Ձայնի տեքստավորումը ձախողվեց',
      transcriptionUnavailable: 'Ձայնի տեքստավորումը դեռ հասանելի չէ։',
      tryRecordingAgain: 'Փորձիր ձայնագրել նորից։',
      unavailable: 'Ձայնը անհասանելի է'
    },
    native: {
      approvalTitle: 'Պահանջվում է հաստատում',
      approveAction: 'Հաստատել',
      rejectAction: 'Մերժել',
      inputTitle: 'Պահանջվում է ներմուծում',
      inputBody: 'OpenAmer-ը սպասում է քո պատասխանին։',
      turnDoneTitle: 'OpenAmer-ը ավարտեց',
      turnDoneBody: 'Պատասխանը պատրաստ է։',
      turnErrorTitle: 'Քայլը ձախողվեց',
      backgroundDoneTitle: 'Ֆոնային առաջադրանքն ավարտվեց',
      backgroundFailedTitle: 'Ֆոնային առաջադրանքը ձախողվեց',
      creditsTitle: 'Կրեդիտներ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ակտիվ է ծրագրային մատուցում — հայտնաբերվել է հեռավոր էկրան (${reason})։ GPU արագացումը անջատված է թարթումը կանխելու համար։`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-ի կրեդիտները սպառվել են',
    titleProvider: provider => `Կրեդիտները սպառվել են — ${provider}`,
    fallbackMessage: 'Քո հաշվի կրեդիտները սպառվել են։ Ավելացրու կրեդիտներ՝ շարունակելու համար։',
    openBilling: 'Բացել վճարումները',
    addCredits: 'Ավելացնել կրեդիտներ',
    dismiss: 'Փակել'
  },
  titlebar: {
    hideSidebar: 'Թաքցնել կողային վահանակը',
    showSidebar: 'Ցուցադրել կողային վահանակը',
    search: 'Որոնել',
    searchTitle: 'Որոնել սեսիաներ, տեսքեր և գործողություններ',
    swapSidebarSides: 'Փոխանակել կողային վահանակի կողմերը',
    swapSidebarSidesTitle: 'Փոխանակել սեսիաների և ֆայլերի զննարկիչի կողմերը',
    hideRightSidebar: 'Թաքցնել աջ կողային վահանակը',
    showRightSidebar: 'Ցուցադրել աջ կողային վահանակը',
    muteHaptics: 'Անջատել հապտիկան',
    unmuteHaptics: 'Միացնել հապտիկան',
    openSettings: 'Բացել կարգավորումները',
    openStarmap: 'Բացել հիշողության գրաֆը',
    openKeybinds: 'Ստեղնաշարի կարճուղիներ',
    layoutEditor: 'Դասավորության խմբագրիչ',
    layoutEditorTitle: 'Դասավորության խմբագրիչ — ⌘-սեղմումը վերակայում է դասավորությունը',
    minimize: 'Նվազեցնել',
    maximize: 'Ընդարձակել',
    closeWindow: 'Փակել'
  },
  keybinds: {
    title: 'Ստեղնաշարի կարճուղիներ',
    subtitle: open => `Սեղմիր կարճուղու վրա՝ փոխելու համար · ${open} նորից բացում է այս պանելը։`,
    search: 'Որոնել կարճուղիներ…',
    rebind: 'Փոխել կապը',
    reset: 'Վերականգնել լռելյայնը',
    resetAll: 'Վերականգնել բոլորը',
    pressKey: 'Սեղմիր ստեղն…',
    set: 'սահմանված',
    conflictWith: label => `Նաև կապված է «${label}»-ին`,
    categories: {
      composer: 'Մուտքագրիչ',
      profiles: 'Պրոֆիլներ',
      session: 'Սեսիա',
      navigation: 'Նավիգացիա',
      view: 'Տեսք'
    },
    actions: {
      'keybinds.openPanel': 'Բացել ստեղնաշարի կարճուղիները',
      'nav.commandPalette': 'Բացել հրամանների պալիտրան',
      'nav.commandCenter': 'Բացել հրամանների կենտրոնը',
      'nav.settings': 'Բացել կարգավորումները',
      'nav.profiles': 'Բացել պրոֆիլները',
      'nav.skills': 'Բացել հմտությունները',
      'nav.messaging': 'Բացել հաղորդագրությունները',
      'nav.artifacts': 'Բացել արտեֆակտները',
      'nav.cron': 'Բացել պլանավորված առաջադրանքները',
      'nav.agents': 'Բացել գործակալները',
      'session.new': 'Նոր սեսիա',
      'session.newTab': 'Նոր սեսիայի ներդիր',
      'session.newWindow': 'Նոր պատուհան',
      'session.next': 'Հաջորդ սեսիա',
      'session.prev': 'Նախորդ սեսիա',
      'session.slot.1': 'Անցնել վերջին սեսիա 1',
      'session.slot.2': 'Անցնել վերջին սեսիա 2',
      'session.slot.3': 'Անցնել վերջին սեսիա 3',
      'session.slot.4': 'Անցնել վերջին սեսիա 4',
      'session.slot.5': 'Անցնել վերջին սեսիա 5',
      'session.slot.6': 'Անցնել վերջին սեսիա 6',
      'session.slot.7': 'Անցնել վերջին սեսիա 7',
      'session.slot.8': 'Անցնել վերջին սեսիա 8',
      'session.slot.9': 'Անցնել վերջին սեսիա 9',
      'session.focusSearch': 'Որոնել սեսիաներ',
      'session.togglePin': 'Ամրացնել / արձակել ընթացիկ սեսիան',
      'workspace.newWorktree': 'Նոր worktree',
      'composer.focus': 'Ֆոկուս մուտքագրիչի վրա',
      'composer.modelPicker': 'Բացել մոդելի ընտրիչը',
      'composer.voice': 'Սկսել / կանգնեցնել ձայնային զրույցը',
      'view.toggleSidebar': 'Ցուցադրել/թաքցնել սեսիաների կողային վահանակը',
      'view.toggleRightSidebar': 'Ցուցադրել/թաքցնել ֆայլերի զննարկիչը',
      'view.toggleReview': 'Ցուցադրել/թաքցնել վերանայման պանելը',
      'view.showFiles': 'Ցուցադրել ֆայլերի զննարկիչը',
      'view.showTerminal': 'Ցուցադրել/թաքցնել տերմինալը',
      'view.newTerminal': 'Նոր տերմինալ',
      'view.nextTerminal': 'Հաջորդ տերմինալ',
      'view.prevTerminal': 'Նախորդ տերմինալ',
      'view.closeTerminal': 'Փակել տերմինալը',
      'view.terminalSelection': 'Ուղարկել տերմինալի ընտրանին մուտքագրիչին',
      'view.closeTab': 'Փակել ներդիրը',
      'view.reopenTab': 'Բացել փակված ներդիրը',
      'view.flipPanes': 'Փոխանակել կողային վահանակի կողմերը',
      'appearance.toggleMode': 'Փոխել լույս / մութ',
      'profile.default': 'Անցնել լռելյայն պրոֆիլին',
      'profile.switch.1': 'Անցնել պրոֆիլ 1',
      'profile.switch.2': 'Անցնել պրոֆիլ 2',
      'profile.switch.3': 'Անցնել պրոֆիլ 3',
      'profile.switch.4': 'Անցնել պրոֆիլ 4',
      'profile.switch.5': 'Անցնել պրոֆիլ 5',
      'profile.switch.6': 'Անցնել պրոֆիլ 6',
      'profile.switch.7': 'Անցնել պրոֆիլ 7',
      'profile.switch.8': 'Անցնել պրոֆիլ 8',
      'profile.switch.9': 'Անցնել պրոֆիլ 9',
      'profile.switch.10': 'Անցնել պրոֆիլ 10',
      'profile.switch.11': 'Անցնել պրոֆիլ 11',
      'profile.switch.12': 'Անցնել պրոֆիլ 12',
      'profile.switch.13': 'Անցնել պրոֆիլ 13',
      'profile.switch.14': 'Անցնել պրոֆիլ 14',
      'profile.switch.15': 'Անցնել պրոֆիլ 15',
      'profile.switch.16': 'Անցնել պրոֆիլ 16',
      'profile.switch.17': 'Անցնել պրոֆիլ 17',
      'profile.switch.18': 'Անցնել պրոֆիլ 18',
      'profile.next': 'Հաջորդ պրոֆիլ',
      'profile.prev': 'Նախորդ պրոֆիլ',
      'profile.toggleAll': 'Ցուցադրել/թաքցնել բոլոր պրոֆիլների տեսքը',
      'profile.create': 'Ստեղծել պրոֆիլ',
      'composer.send': 'Ուղարկել հաղորդագրություն',
      'composer.newline': 'Տեղադրել նոր տող',
      'composer.steer': 'Ղեկավարել ընթացիկ քայլը',
      'composer.queue': 'Հերթագրել հաղորդագրությունը',
      'composer.sendQueued': 'Ուղարկել հերթի հաջորդ քայլը',
      'composer.mention': 'Հղում ֆայլերին, պանակներին, URL-ներին',
      'composer.slash': 'Թեքագծի հրամանների պալիտրա',
      'composer.help': 'Արագ օգնություն',
      'composer.history': 'Պտտել փոփովերը / պատմությունը',
      'composer.cancel': 'Փակել փոփովերը · չեղարկել գործարկումը'
    }
  },
  language: {
    label: 'Լեզու',
    description: 'Ընտրիր սեղանի ինտերֆեյսի լեզուն։',
    saving: 'Լեզուն պահվում է…',
    saveError: 'Լեզվի թարմացումը ձախողվեց',
    switchTo: 'Փոխել լեզուն',
    searchPlaceholder: 'Որոնել լեզուներ…',
    noResults: 'Լեզուներ չգտնվեցին'
  },
  skills: {
    tabSkills: 'Հմտություններ',
    tabToolsets: 'Գործիքներ',
    tabMcp: 'MCP',
    tabHub: 'Դիտել Hub-ը',
    all: 'Բոլորը',
    searchSkills: 'Փնտրել հմտություններ...',
    searchToolsets: 'Փնտրել գործիքներ...',
    refresh: 'Թարմացնել հմտությունները',
    refreshing: 'Հմտությունները թարմացվում են',
    loading: 'Բեռնվում են հնարավորությունները...',
    noSkillsTitle: 'Հմտություններ չեն գտնվել',
    noSkillsDesc: 'Փորձեք ավելի լայն որոնում կամ այլ կատեգորիա։',
    noToolsetsTitle: 'Գործիքակազմեր չեն գտնվել',
    noToolsetsDesc: 'Փորձեք ավելի լայն որոնման հարցում։',
    noDescription: 'Նկարագրություն չկա։',
    configured: 'Կարգավորված',
    needsKeys: 'Պահանջում է բանալիներ',
    visionModelHint:
      'Տեսողությունն օգտագործում է ձեր օժանդակ մոդելի կոնֆիգուրացիան․ պատկերներ ընդունող մոդելն ընտրվում է այնտեղ, ոչ թե յուրաքանչյուր մատակարարի համար այստեղ։',
    visionModelLink: 'Ընտրել տեսողության մոդելը Կարգավորումներ → Մոդելներում',
    toolsetsEnabled: (enabled, total) => `Միացված է ${enabled}/${total} գործիքակազմ`,
    configureToolset: label => `Կարգավորել ${label}-ը`,
    toggleToolset: label => `Փոխել ${label} գործիքակազմի վիճակը`,
    skillsLoadFailed: 'Հմտությունները չբեռնվեցին',
    toolsetsRefreshFailed: 'Գործիքակազմերը չթարմացվեցին',
    skillEnabled: 'Հմտությունը միացված է',
    skillDisabled: 'Հմտությունն անջատված է',
    toolsetEnabled: 'Գործիքակազմը միացված է',
    toolsetDisabled: 'Գործիքակազմն անջատված է',
    appliesToNewSessions: name => `${name}-ը կիրառվում է նոր նստաշրջանների համար։`,
    failedToUpdate: name => `Չհաջողվեց թարմացնել ${name}-ը`,
    sortMostUsed: 'Ամենաշատ օգտագործվող',
    sortAlpha: 'Ա–Ֆ',
    sortMostUsedDesc: '↓ Ամենաշատ օգտագործվող',
    sortLeastUsedAsc: '↑ Ամենաքիչ օգտագործվող',
    enableAll: 'Միացնել բոլորը',
    disableAll: 'Անջատել բոլորը',
    disableUnused: 'Անջատել չօգտագործվողները',
    bulkUpdated: count => `Թարմացված ${count} ${count === 1 ? 'item' : 'items'} նոր սեսիաների համար։`,
    bulkNoChange: 'Փոխելու ոչինչ չկա։',
    usageCount: count => `օգտագործվել է ${count}×`,
    provenance: {
      agent: 'Սովորած',
      bundled: 'Ներկառուցված',
      hub: 'Կենտրոն'
    },
    emptyNoneFound: noun => `${noun} չեն գտնվել`,
    emptyNothingMatches: query => `Ոչինչ չի համապատասխանում «${query}»-ին։`,
    emptyNoneAvailable: noun => `Դեռ ${noun} հասանելի չեն։`,
    changesApplyNewSessions: 'Փոփոխությունները կիրառվում են նոր նստաշրջանների համար։',
    skillUpdated: 'Հմտությունը թարմացվեց',
    edit: 'Խմբագրել',
    archive: 'Արխիվացնել',
    skillArchivedTitle: 'Հմտությունն արխիվացվեց',
    skillArchivedMessage: 'Հնարավոր է վերականգնել openamer curator restore-ով։',
    hub: {
      searchPlaceholder: 'Փնտրել հմտությունների hub-ում',
      search: 'Փնտրել',
      searching: 'Որոնում...',
      connectingHubs: 'Միացում հմտությունների hub-երին...',
      connectedHubs: 'Միացված hub-եր՝',
      featured: 'Առաջադրված հմտություններ',
      landingHint:
        'Որոնեք hub-ում՝ դիտելու տեղադրելի հմտությունները պաշտոնական ինդեքսից, GitHub-ից և համայնքային աղբյուրներից։',
      noResults: 'Hub-ում համապատասխան հմտություններ չեն գտնվել։',
      resultCount: (count, ms) => `${count} արդյունք${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ժամանակը սպառվեց՝ ${sources}`,
      installed: 'Տեղադրված',
      install: 'Տեղադրել',
      installing: 'Տեղադրվում է...',
      uninstall: 'Հեռացնել',
      uninstalling: 'Հեռացվում է...',
      updateAll: 'Թարմացնել տեղադրվածները',
      updating: 'Թարմացվում է...',
      preview: 'Նախադիտում',
      scan: 'Սկանավորել',
      scanning: 'Սկանավորվում է...',
      close: 'Փակել',
      files: 'Ֆայլեր',
      noReadme: 'Այս հմտությունը SKILL.md նախադիտում չունի։',
      trust: {
        builtin: 'ներկառուցված',
        trusted: 'վստահելի',
        community: 'համայնքային'
      },
      verdictSafe: 'Անվտանգ',
      verdictCaution: 'Զգուշություն',
      verdictDangerous: 'Վտանգավոր',
      policyAllow: 'Տեղադրումը թույլատրված է',
      policyAsk: 'Ստուգեք նախքան տեղադրելը',
      policyBlock: 'Տեղադրումն արգելափակված է քաղաքականությամբ',
      findings: count => `${count} հայտնաբերում${count === 1 ? '' : 's'}`,
      noFindings: 'Անվտանգության խնդիրներ չեն հայտնաբերվել։',
      installStarted: name => `Տեղադրվում է ${name}-ը...`,
      uninstallStarted: name => `Հեռացվում է ${name}-ը...`,
      updateStarted: 'Թարմացվում են տեղադրված հմտությունները...',
      actionFailed: 'Հմտության գործողությունը ձախողվեց',
      actionLog: 'Գործողությունների մատյան',
      loadFailed: 'Հմտությունների hub-ը չբեռնվեց',
      previewFailed: 'Հմտության նախադիտումը ձախողվեց',
      scanFailed: 'Անվտանգության սկանավորումը ձախողվեց',
      searchFailed: 'Hub-ի որոնումը ձախողվեց'
    },
    tabPlugins: 'Պլագիններ',
    searchPlugins: 'Փնտրել պլագիններ...',
    pluginsCount: n => `${n} փլագիններ`,
    pluginsEmptyTitle: 'Պլագիններ չեն գտնվել',
    pluginsEmptyDesc: 'Տեղադրեք մեկը վերևի Git ռեպոզիտորիումից. գործակալի պլագինները մնում են իներտ, մինչև ակտիվանան:',
    pluginsNoMatch: 'Ոչ մի պլագին չի համապատասխանում այս որոնման',
    pluginsLoadFailed: 'Չհաջողվեց բեռնել պլագինները',
    pluginsInstall: 'Տեղադրել',
    pluginsInstallOk: name => `Պլագին "${name}"-ը տեղադրված է`,
    pluginsInstallFailed: 'Տեղադրումը ձախողվեց',
    pluginsInstallPlaceholder: 'սեփականատեր/ռեպո կամ https://github.com/owner/repo',
    pluginsRescan: 'Վերասկանավորել',
    pluginsRescanFailed: 'Վերասկանավորումը ձախողվեց',
    pluginsStatusDisabled: 'անջատված',
    pluginsStatusEnabled: 'միացված',
    pluginsSearchFailed: 'GitHub-ի որոնումը ձախողվեց',
    pluginsDiscoverAction: query => `Փնտրել GitHub-ում "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} պահոցներ՝ openamer-plugin պիտակով, «${query}»-ի համար`,
    pluginsDiscoverEmpty: query =>
      `GitHub-ում ոչինչ չկա "${query}"-ի համար. որոնումը գտնում է միայն openamer-plugin թեգով ռեպոզիտորիումները, իսկ չավտորիզացված GitHub որոնումը սահմանափակված է: Փոխարենը տեղադրեք հստակ սեփականատեր/ռեպո վերևում:`,
    pluginsStatusInactive: 'անակտիվ',
    pluginsToggleFailed: 'Չհաջողվեց փոխել պլագինի վիճակը'
  },
  webhooks: {
    search: 'Փնտրել webhook-ներ...',
    loading: 'Բեռնվում են webhook-ները...',
    loadFailed: 'Webhook-ները չբեռնվեցին',
    subscriptions: (count: number) => `Բաժանորդագրություններ (${count})`,
    hint: 'Բաժանորդագրությունների փոփոխություններն անմիջապես կիրառվում են, երբ ընդունիչն աշխատում է։ Անջատված բաժանորդագրությունները մերժում են մուտքային իրադարձությունները։',
    empty: 'Դեռ webhook բաժանորդագրություններ չկան։',
    disabledTitle: 'Webhook ընդունիչն անջատված է',
    disabledBody:
      'Webhook-ները դարպասի առանձին հարթակ են։ Միացրեք դրանք այստեղ՝ մուտքային HTTP իրադարձություններ ընդունելու համար․ զրույցի ալիքներն անհրաժեշտ են միայն այն ժամանակ, երբ բաժանորդագրությունն առաքում է Telegram, Discord, Slack կամ այլ ալիք։',
    enable: 'Միացնել webhook-ները',
    enabling: 'Միացվում է...',
    enabled: (name: string) => `Միացված՝ «${name}»`,
    disabled: (name: string) => `Անջատված՝ «${name}»`,
    enableRow: 'Միացնել',
    disableRow: 'Անջատել',
    delete: 'Ջնջել',
    deleting: 'Ջնջվում է...',
    deleted: 'Webhook-ը ջնջվեց',
    deleteTitle: 'Ջնջել webhook-ը',
    deleteDescPrefix: 'Սա ընդմիշտ կհեռացնի ',
    deleteDescSuffix: '։ Սա հնարավոր չէ հետարկել։',
    deleteFailed: (name: string) => `Չհաջողվեց ջնջել «${name}»-ը`,
    toggleFailed: (name: string) => `Չհաջողվեց թարմացնել «${name}»-ը`,
    newSubscription: 'Նոր բաժանորդագրություն',
    restarting: 'Դարպասը վերագործարկվում է...',
    restartNeeded: 'Webhook-ները միացված են, բայց դարպասը դեռ պետք է վերագործարկվի, որպեսզի ընդունիչը միանա։',
    restartGateway: 'Վերագործարկել դարպասը',
    restartingGateway: 'Վերագործարկվում է...',
    restartFailed: (detail: string) => `Դարպասի վերագործարկումը ձախողվեց${detail}`,
    enabledRestarting: 'Webhook-ները միացված են․ դարպասը վերագործարկվում է...',
    all: '(բոլորը)',
    deliverOnly: 'միայն առաքել',
    createdTitle: 'Բաժանորդագրությունը ստեղծվեց',
    createdSecretHint: 'Պատճենեք գաղտնիքը հիմա․ այն ցուցադրվում է միայն մեկ անգամ։',
    webhookUrl: 'Webhook-ի URL',
    secretOnce: 'Գաղտնիք (ցուցադրվում է մեկ անգամ)',
    done: 'Պատրաստ է',
    fieldName: 'Անվանում',
    fieldNamePlaceholder: 'օր․՝ github-push',
    fieldDescription: 'Նկարագրություն',
    fieldDescriptionPlaceholder: 'Ինչ է անում այս webhook-ը (ըստ ցանկության)',
    fieldEvents: 'Իրադարձություններ',
    fieldEventsPlaceholder: 'ստորակետով բաժանված, դատարկ թողեք բոլորի համար',
    fieldSkills: 'Հմտություններ',
    fieldSkillsPlaceholder: 'ստորակետով բաժանված հմտությունների անվանումներ (ըստ ցանկության)',
    fieldDeliver: 'Առաքել',
    fieldDeliverOnly: 'Առաքել միայն բեռնվածքը',
    fieldPrompt: 'Հուշում',
    fieldPromptPlaceholder: 'Հրահանգներ գործակալի համար, երբ այս webhook-ը գործարկվի (ըստ ցանկության)',
    nameRequired: 'Անվանումը պարտադիր է',
    create: 'Ստեղծել',
    creating: 'Ստեղծվում է...',
    created: 'Ստեղծված է',
    createFailed: (detail: string) => `Չհաջողվեց ստեղծել՝ ${detail}`,
    copy: 'Պատճենել',
    deliverOptions: {
      log: 'Մատյան',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Էլ. փոստ',
      github_comment: 'GitHub մեկնաբանություն'
    }
  },
  profiles: {
    close: 'Փակել պրոֆիլները',
    nameHint: 'Փոքրատառ լատինատառեր, թվանշաններ, գծիկներ և ընդգծման նշաններ։ Պետք է սկսվի տառով կամ թվանշանով։',
    title: 'Պրոֆիլներ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Փնտրել պրոֆիլներ...',
    loading: 'Բեռնվում են պրոֆիլները...',
    newProfile: 'Նոր պրոֆիլ',
    allProfiles: 'Բոլոր պրոֆիլները',
    showAllProfiles: 'Ցույց տալ բոլոր պրոֆիլները',
    switchToProfile: name => `Անցնել ${name}-ին`,
    manageProfiles: 'Կառավարել պրոֆիլները…',
    actionsFor: name => `Գործողություններ ${name}-ի համար`,
    color: 'Գույն…',
    colorFor: name => `Գույն ${name}-ի համար`,
    setColor: color => `Սահմանել գույն ${color}`,
    autoColor: 'Ավտոմատ',
    noProfiles: 'Դեռ պրոֆիլներ չկան։',
    selectPrompt: 'Ընտրեք պրոֆիլ՝ դրա մանրամասները տեսնելու համար։',
    refresh: 'Թարմացնել պրոֆիլները',
    refreshing: 'Պրոֆիլները թարմացվում են',
    default: 'լռելյայն',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'միջավայր',
    defaultBadge: 'Լռելյայն',
    rename: 'Վերանվանել',
    renameMenu: 'Վերանվանել…',
    editSoul: 'Խմբագրել SOUL.md…',
    copySetup: 'Պատճենել կարգավորումը',
    copying: 'Պատճենվում է...',
    modelLabel: 'Մոդել',
    skillsLabel: 'Հմտություններ',
    notSet: 'Սահմանված չէ',
    soulDesc: 'Համակարգային հուշումը և անձի հրահանգները, որոնք ներկառուցված են այս պրոֆիլում։',
    soulOptional: 'ըստ ցանկության',
    soulPlaceholder: mode => `Այս պրոֆիլի համակարգային հուշումը / անձը։
Դատարկ թողեք՝ ${mode} լռելյայնը պահելու համար։`,
    soulPlaceholderCloned: 'կլոնավորված',
    soulPlaceholderEmpty: 'դատարկ',
    unsavedChanges: 'Չպահպանված փոփոխություններ',
    loadingSoul: 'Բեռնվում է SOUL.md-ը...',
    emptySoul: 'SOUL.md-ը դատարկ է․ սկսեք գրել անձը...',
    saving: 'Պահպանվում է...',
    saveSoul: 'Պահպանել SOUL.md-ը',
    deleteTitle: 'Ջնջե՞լ պրոֆիլը',
    deleteDescPrefix: 'Սա կջնջի ',
    deleteDescMid: ' և կհեռացնի դրա ',
    deleteDescSuffix: ' պանակը։ Սա հնարավոր չէ հետարկել։',
    deleting: 'Ջնջվում է...',
    createDesc: 'Պրոֆիլները OpenAmer-ի անկախ միջավայրեր են՝ առանձին կոնֆիգուրացիա, հմտություններ և SOUL.md։',
    nameLabel: 'Անվանում',
    cloneFrom: 'Կլոնավորել',
    cloneFromNone: 'Ոչինչ (դատարկ)',
    cloneFromDesc: 'Պատճենում է կոնֆիգուրացիան, հմտությունները և SOUL.md-ը ընտրված աղբյուր պրոֆիլից։',
    cloneFromDefault: 'Կլոնավորել լռելյայնից',
    cloneFromDefaultDesc: 'Պատճենել կոնֆիգուրացիան, հմտությունները և SOUL.md-ը ձեր լռելյայն պրոֆիլից։',
    invalidName: hint => `Անվավեր անվանում։ ${hint}`,
    nameRequired: 'Անվանումը պարտադիր է։',
    creating: 'Ստեղծվում է...',
    createAction: 'Ստեղծել պրոֆիլ',
    renameTitle: 'Վերանվանել պրոֆիլը',
    renameDescPrefix: 'Վերանվանումը թարմացնում է պրոֆիլի պանակը և բոլոր wrapper սկրիպտները՝ ',
    renameDescSuffix: '։',
    newNameLabel: 'Նոր անվանում',
    renaming: 'Վերանվանվում է...',
    created: 'Պրոֆիլը ստեղծվեց',
    renamed: 'Պրոֆիլը վերանվանվեց',
    deleted: 'Պրոֆիլը ջնջվեց',
    setupCopied: 'Կարգավորման հրամանը պատճենվեց',
    soulSaved: 'SOUL.md-ը պահպանվեց',
    failedLoad: 'Չհաջողվեց բեռնել պրոֆիլները',
    failedDelete: 'Չհաջողվեց ջնջել պրոֆիլը',
    failedCopy: 'Չհաջողվեց պատճենել կարգավորման հրամանը',
    failedLoadSoul: 'Չհաջողվեց բեռնել SOUL.md-ը',
    failedSaveSoul: 'Չհաջողվեց պահպանել SOUL.md-ը',
    failedCreate: 'Չհաջողվեց ստեղծել պրոֆիլը',
    failedRename: 'Չհաջողվեց վերանվանել պրոֆիլը'
  },
  cron: {
    close: 'Փակել cron-ը',
    title: 'Պլանավորված աշխատանքներ',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Փնտրել cron աշխատանքներ...',
    loading: 'Բեռնվում են cron աշխատանքները...',
    states: {
      enabled: 'միացված',
      scheduled: 'պլանավորված',
      running: 'ընթացքի մեջ',
      paused: 'դադարեցված',
      disabled: 'անջատված',
      error: 'սխալ',
      completed: 'ավարտված'
    },
    deliveryLabels: {
      local: 'Այս սեղանը',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Էլ. փոստ'
    },
    scheduleLabels: {
      daily: 'Ամեն օր',
      weekdays: 'Աշխատանքային օրեր',
      weekly: 'Ամեն շաբաթ',
      monthly: 'Ամեն ամիս',
      hourly: 'Ամեն ժամ',
      'every-15-minutes': 'Ամեն 15 րոպեն',
      custom: 'Հատուկ'
    },
    scheduleHints: {
      daily: 'Ամեն օր ժամը 9:00-ին',
      weekdays: 'Երկուշաբթիից ուրբաթ, ժամը 9:00-ին',
      weekly: 'Ամեն երկուշաբթի ժամը 9:00-ին',
      monthly: 'Ամեն ամսվա առաջին օրը ժամը 9:00-ին',
      hourly: 'Ամեն ժամվա սկզբին',
      'every-15-minutes': 'Ամեն 15 րոպեն',
      custom: 'Cron շարահյուսություն կամ բնական լեզու'
    },
    days: {
      '0': 'Կիրակի',
      '1': 'Երկուշաբթի',
      '2': 'Երեքշաբթի',
      '3': 'Չորեքշաբթի',
      '4': 'Հինգշաբթի',
      '5': 'Ուրբաթ',
      '6': 'Շաբաթ',
      '7': 'Կիրակի'
    },
    dayFallback: value => `օր ${value}`,
    everyDayAt: time => `Ամեն օր ժամը ${time}-ին`,
    weekdaysAt: time => `Աշխատանքային օրերին ժամը ${time}-ին`,
    everyDayOfWeekAt: (day, time) => `Ամեն ${day} ժամը ${time}-ին`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ամեն ամիս ${dayOfMonth}-ին ժամը ${time}-ին`,
    topOfHour: 'Ամեն ժամվա սկզբին',
    everyHourAt: minute => `Ամեն ժամը :${minute}-ին`,
    newCron: 'Նոր cron',
    emptyDescNew:
      'Պլանավորեք հուշում, որը կգործարկվի cron արտահայտությամբ։ OpenAmer-ը կկատարի այն և արդյունքները կառաքի ձեր ընտրած նպատակակետին։',
    emptyDescSearch: 'Փորձեք ավելի լայն որոնման հարցում։',
    emptyTitleNew: 'Դեռ պլանավորված աշխատանքներ չկան',
    emptyTitleSearch: 'Համապատասխանություններ չկան',
    last: 'Վերջին՝',
    next: 'Հաջորդ՝',
    noRuns: 'Դեռ գործարկումներ չկան',
    manage: 'Կառավարել',
    showRuns: 'Ցույց տալ գործարկումները',
    hideRuns: 'Թաքցնել գործարկումները',
    runHistory: 'Գործարկումների պատմություն',
    actionsFor: title => `Գործողություններ ${title}-ի համար`,
    actionsTitle: 'Cron աշխատանքի գործողություններ',
    resume: 'Շարունակել cron-ը',
    pause: 'Դադարեցնել cron-ը',
    resumeTitle: 'Շարունակել',
    pauseTitle: 'Դադարեցնել',
    triggerNow: 'Գործարկել հիմա',
    edit: 'Խմբագրել cron-ը',
    deleteTitle: 'Ջնջե՞լ cron աշխատանքը',
    deleteDescPrefix: 'Սա կհեռացնի ',
    deleteDescSuffix: ' ընդմիշտ։ Այն անմիջապես կդադարի գործարկվել։',
    deleting: 'Ջնջվում է...',
    resumed: 'Cron-ը շարունակվեց',
    paused: 'Cron-ը դադարեցվեց',
    triggered: 'Cron-ը գործարկվեց',
    deleted: 'Cron-ը ջնջվեց',
    created: 'Cron-ը ստեղծվեց',
    updated: 'Cron-ը թարմացվեց',
    failedLoad: 'Չհաջողվեց բեռնել cron աշխատանքները',
    failedUpdate: 'Չհաջողվեց թարմացնել cron աշխատանքը',
    failedTrigger: 'Չհաջողվեց գործարկել cron աշխատանքը',
    failedDelete: 'Չհաջողվեց ջնջել cron աշխատանքը',
    failedSave: 'Չհաջողվեց պահպանել cron աշխատանքը',
    editTitle: 'Խմբագրել cron աշխատանքը',
    createTitle: 'Նոր cron աշխատանք',
    editDesc: 'Թարմացրեք գրաֆիկը, հուշումը կամ առաքման նպատակակետը։ Փոփոխությունները կիրառվում են հաջորդ գործարկմանը։',
    createDesc:
      'Պլանավորեք հուշում, որը կգործարկվի ավտոմատ։ Օգտագործեք cron շարահյուսություն կամ բնական արտահայտություն, օրինակ՝ «every 15 minutes»։',
    nameLabel: 'Անվանում',
    namePlaceholder: 'Առավոտյան ամփոփում',
    promptLabel: 'Հուշում',
    promptPlaceholder: 'Ամփոփիր իմ չկարդացած Slack թեմաները և ուղարկիր լավագույն 5-ը էլ. փոստով...',
    frequencyLabel: 'Հաճախականություն',
    deliverLabel: 'Առաքել',
    deliverNeedsHomeChannel: 'նախ սահմանեք հիմնական ալիք',
    modelLabel: 'Մոդել',
    modelDefault: 'Լռելյայն (ընդհանուր մոդել)',
    customScheduleLabel: 'Հատուկ գրաֆիկ',
    customPlaceholder: '0 9 * * * կամ weekdays at 9am',
    customHint: 'Cron արտահայտություն կամ արտահայտություններ, օրինակ՝ «every hour» կամ «weekdays at 9am»։',
    optional: 'Ըստ ցանկության',
    promptRequired: 'Հուշումը պարտադիր է։',
    promptScheduleRequired: 'Հուշումը և գրաֆիկը պարտադիր են։',
    scheduleRequired: 'Գրաֆիկը պարտադիր է։',
    scriptOnlyEditHint: 'Միայն սկրիպտով աշխատանք (առանց AI հուշման)։ Աշխատանքի id՝',
    saveChanges: 'Պահպանել փոփոխությունները',
    createAction: 'Ստեղծել cron',
    tabs: {
      jobs: 'Աշխատանքներ',
      blueprints: 'Կաղապարներ'
    },
    blueprints: {
      tab: 'Կաղապարներ',
      startFrom: 'Սկսել',
      custom: 'Հատուկ',
      subtitle: 'Պատրաստի ավտոմատացումներ',
      dialogDesc: 'Լրացրեք մանրամասները և պլանավորեք։',
      scheduleIt: 'Պլանավորել',
      scheduling: 'Պլանավորվում է...',
      scheduled: 'Կաղապարը պլանավորվեց',
      loading: 'Բեռնվում են կաղապարները...',
      failedLoad: 'Չհաջողվեց բեռնել կաղապարները',
      emptyTitle: 'Կաղապարներ հասանելի չեն',
      emptyDesc: 'Այս բաքենդում ավտոմատացման կաղապարներ հասանելի չեն։'
    },
    runOk: 'Լավ',
    runFailed: 'Ձախողվեց'
  },
  artifacts: {
    search: 'Փնտրել արտեֆակտներ...',
    refresh: 'Թարմացնել արտեֆակտները',
    refreshing: 'Արտեֆակտները թարմացվում են',
    indexing: 'Ինդեքսավորվում են վերջին նստաշրջանների արտեֆակտները',
    tabAll: 'Բոլորը',
    tabImages: 'Պատկերներ',
    tabFiles: 'Ֆայլեր',
    tabLinks: 'Հղումներ',
    noArtifactsTitle: 'Արտեֆակտներ չեն գտնվել',
    noArtifactsDesc: 'Գեներացված պատկերները և ֆայլերի արդյունքները կհայտնվեն այստեղ, երբ նստաշրջանները դրանք ստեղծեն։',
    failedLoad: 'Արտեֆակտները չբեռնվեցին',
    openFailed: 'Բացումը ձախողվեց',
    itemsImage: 'պատկեր',
    itemsLink: 'հղում',
    itemsFile: 'ֆայլ',
    itemsGeneric: 'տարր',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Անցնել ${itemLabel}-ի ${page}-րդ էջը`,
    colTitleLink: 'Հղման վերնագիր',
    colTitleFile: 'Անվանում',
    colTitleDefault: 'Վերնագիր / անվանում',
    colLocationLink: 'URL',
    colLocationFile: 'Ուղի',
    colLocationDefault: 'Տեղադրություն',
    colSession: 'Նստաշրջան',
    kindImage: 'պատկեր',
    kindFile: 'ֆայլ',
    kindLink: 'հղում',
    chat: 'Զրույց',
    copyUrl: 'Պատճենել URL-ը',
    copyPath: 'Պատճենել ուղին'
  },
  sidebar: {
    nav: {
      'new-session': 'Նոր նստաշրջան',
      skills: 'Հնարավորություններ',
      messaging: 'Հաղորդագրություններ',
      artifacts: 'Արտեֆակտներ'
    },
    searchAria: 'Փնտրել նստաշրջաններ',
    searchPlaceholder: 'Փնտրել նստաշրջաններ…',
    clearSearch: 'Մաքրել որոնումը',
    noMatch: query => `Ոչ մի նստաշրջան չի համապատասխանում «${query}»-ին։`,
    results: 'Արդյունքներ',
    pinned: 'Ամրացված',
    sessions: 'Նստաշրջաններ',
    cronJobs: 'Cron աշխատանքներ',
    groupAriaGrouped: 'Ցուցադրել նստաշրջանները մեկ ցանկով',
    groupAriaUngrouped: 'Խմբավորել նստաշրջանները ըստ աշխատանքային տարածքի',
    showProjects: 'Ցույց տալ նախագծերը',
    showSessions: 'Ցույց տալ նստաշրջանները',
    groupTitleGrouped: 'Ապախմբավորել նստաշրջանները',
    groupTitleUngrouped: 'Խմբավորել ըստ աշխատանքային տարածքի',
    allPinned: 'Այստեղ ամեն ինչ ամրացված է։ Ապաամրացրեք զրույցը՝ այն վերջինների մեջ ցուցադրելու համար։',
    shiftClickHint: 'Shift-սեղմեք զրույցի վրա՝ ամրացնելու համար',
    noWorkspace: 'Աշխատանքային տարածք չկա',
    noProject: 'Նախագիծ չկա',
    projectEmpty: 'Դեռ նստաշրջաններ չկան',
    noSessions: 'Դեռ նստաշրջաններ չկան',
    projects: {
      sectionLabel: 'Նախագծեր',
      newButton: 'Նոր նախագիծ',
      createTitle: 'Նոր նախագիծ',
      createDesc: 'Անվանեք աշխատանքային տարածքը և ավելացրեք մեկ կամ ավելի պանակ։',
      renameTitle: 'Վերանվանել նախագիծը',
      addFolderTitle: 'Ավելացնել պանակ',
      namePlaceholder: 'օր․՝ Skunkworks',
      foldersLabel: 'Պանակներ',
      ideaLabel: 'Գաղափար',
      ideaPlaceholder: 'Ինչի՞ մասին է այս նախագիծը։ (պահվում է IDEA.md-ում)',
      ideaGenerate: 'Գեներացնել գաղափար',
      ideaGenerating: 'Գեներացվում է…',
      ideaShuffle: 'Խառնել կաղապարները',
      noFolders: 'Դեռ պանակներ ավելացված չեն։',
      addFolder: 'Ավելացնել պանակ',
      primaryBadge: 'հիմնական',
      removeFolder: 'Հեռացնել',
      create: 'Ստեղծել',
      menu: 'Նախագծի գործողություններ',
      menuRename: 'Վերանվանել',
      menuAppearance: 'Տեսք',
      noColor: 'Առանց գույնի',
      menuAddFolder: 'Ավելացնել պանակ',
      menuSetActive: 'Դարձնել ակտիվ',
      menuDelete: 'Ջնջել',
      reveal: 'Ցուցադրել պանակում',
      copyPath: 'Պատճենել ուղին',
      removeFromSidebar: 'Թաքցնել կողքի վահանակից',
      createFailed: 'Չհաջողվեց ստեղծել նախագիծը',
      staleBackend:
        'Թարմացրեք OpenAmer-ի բաքենդը՝ նախագծեր ստեղծելու համար․ ձեր բաքենդը ավելի հին է, քան այս սեղանային հավելվածը (Կարգավորումներ → Թարմացումներ → Բաքենդ)։',
      deleteConfirm:
        'Սա հեռացնում է պահպանված նախագիծը OpenAmer-ից։ Ֆայլերը, git պահոցները և worktree-ները մնում են անփոփոխ։',
      startWork: 'Նոր worktree',
      newWorktreeTitle: 'Նոր worktree',
      newWorktreeDesc: 'Անվանեք ճյուղը այս worktree-ի համար։',
      branchPlaceholder: 'օր․՝ my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Փնտրել ճյուղեր…',
      baseBranchNone: 'Ճյուղեր չեն գտնվել',
      startWorkFailed: 'Չհաջողվեց ստեղծել worktree',
      convertBranch: 'Փոխարկել ճյուղ…',
      convertBranchTitle: 'Փոխարկել ճյուղ',
      convertBranchDesc: 'Բացեք արդեն ստուգված ճյուղերը կամ ստեղծեք worktree ազատ ճյուղի համար։',
      convertBranchPlaceholder: 'Փնտրել ճյուղեր…',
      convertBranchInstead: 'Փոխարկել գոյություն ունեցող ճյուղ',
      branchOpenExisting: 'բացել',
      branchSwitchHome: 'անցնել հիմնականին',
      branchCreateWorktree: 'նոր worktree',
      branchesLoading: 'Բեռնվում են ճյուղերը…',
      noBranches: 'Ճյուղեր չեն գտնվել',
      removeWorktree: 'Հեռացնել worktree-ն',
      removeWorktreeFailed: 'Չհաջողվեց հեռացնել worktree-ն (չպահպանված փոփոխություննե՞ր)',
      removeWorktreeConfirm:
        'Հեռացնե՞լ այն git-ից (ջնջվում է worktree-ի պանակը, ճյուղը մնում է), թե՞ պարզապես թաքցնել ուղին կողքի վահանակից՝ worktree-ն թողնելով սկավառակի վրա։',
      removeWorktreeDirty:
        'Այս worktree-ն ունի չպահպանված փոփոխություններ։ Հեռացրե՛ք հարկադրաբար (այդ փոփոխությունները կկորչեն), թե՞ պարզապես թաքցրեք ուղին և թողեք այն սկավառակի վրա։',
      forceRemove: 'Հեռացնել հարկադրաբար',
      enter: label => `Բացել ${label}-ը`,
      reorder: label => `Վերադասավորել ${label}-ը`,
      toggle: label => `Փոխել ${label} նստաշրջանների ցուցադրումը`,
      back: 'Բոլոր նախագծերը'
    },
    newSessionIn: label => `Նոր նստաշրջան ${label}-ում`,
    showMoreIn: (count, label) => `Ցույց տալ ևս ${count} ${label}-ում`,
    loading: 'Բեռնվում է…',
    loadMore: 'Բեռնել ավելին',
    loadCount: step => `Բեռնել ևս ${step}`,
    row: {
      pin: 'Ամրացնել',
      unpin: 'Ապաամրացնել',
      copyId: 'Պատճենել ID-ն',
      export: 'Արտահանել',
      branchFrom: 'Ճյուղ',
      rename: 'Վերանվանել',
      archive: 'Արխիվացնել',
      newWindow: 'Նոր պատուհան',
      hideTabBar: 'Թաքցնել ներդիրների տողը',
      openInNewTab: 'Բացել նոր ներդիրում',
      openInSplit: 'Բացել բաժանված տեսքում',
      copyIdFailed: 'Չհաջողվեց պատճենել նստաշրջանի ID-ն',
      actionsFor: title => `Գործողություններ ${title}-ի համար`,
      sessionActions: 'Նստաշրջանի գործողություններ',
      sessionRunning: 'Նստաշրջանն աշխատում է',
      needsInput: 'Պահանջում է ձեր ներածումը',
      waitingForAnswer: 'Սպասում է ձեր պատասխանին',
      finishedUnread: 'Ավարտված է․ չկարդացված',
      backgroundRunning: 'Ֆոնային առաջադրանքն աշխատում է',
      handoffOrigin: platform => `Փոխանցվել է ${platform}-ից`,
      ownedByProfile: profile => `Պրոֆիլ՝ ${profile}`,
      renamed: 'Վերանվանված',
      renameFailed: 'Վերանվանումը ձախողվեց',
      renameTitle: 'Վերանվանել նստաշրջանը',
      renameDesc: 'Տվեք այս զրույցին հիշվող վերնագիր։ Դատարկ թողեք՝ մաքրելու համար։',
      untitledPlaceholder: 'Անվանում չունեցող նստաշրջան',
      untitledChat: id => `Զրույց ${id}`,
      ageNow: 'հիմա',
      ageDay: 'օր',
      ageHour: 'ժ',
      ageMin: 'ր'
    },
    dateDivider: {
      today: 'Ավելի վաղ այսօր',
      yesterday: 'Երեկ',
      thisWeek: 'Ավելի վաղ այս շաբաթ',
      lastWeek: 'Անցյալ շաբաթ',
      thisMonth: 'Ավելի վաղ այս ամիս'
    }
  },
  composer: {
    message: 'Հաղորդագրություն',
    wakingProfile: profile => `Արթնացնում ենք ${profile}-ին…`,
    placeholderStarting: 'OpenAmer-ը սկսում է...',
    placeholderReconnecting: 'Նորից միանում ենք OpenAmer-ին…',
    placeholderFollowUp: 'Ուղարկել լրացում',
    newSessionPlaceholders: [
      'Ի՞նչ ենք կառուցում։',
      'Տվեք OpenAmer-ին առաջադրանք',
      'Ի՞նչ կա ձեր մտքում։',
      'Նկարագրեք, թե ինչ է ձեզ պետք',
      'Ի՞նչ լուծենք։',
      'Հարցրեք ցանկացած բան',
      'Սկսեք նպատակից'
    ],
    followUpPlaceholders: [
      'Ուղարկել լրացում',
      'Ավելացնել համատեքստ',
      'Ճշգրտել հարցումը',
      'Ի՞նչ հաջորդիվ։',
      'Շարունակել',
      'Ավելի հեռու գնալ',
      'Կարգավորել կամ շարունակել'
    ],
    startVoice: 'Սկսել ձայնային զրույց',
    queueMessage: 'Հերթագրել հաղորդագրությունը',
    steer: 'Ուղղորդել ընթացիկ աշխատանքը',
    stop: 'Կանգնեցնել',
    send: 'Ուղարկել',
    speaking: 'Խոսում է',
    transcribing: 'Արտագրվում է',
    thinking: 'Մտածում է',
    muted: 'Լռեցված',
    listening: 'Լսում է',
    muteMic: 'Լռեցնել խոսափողը',
    unmuteMic: 'Միացնել խոսափողը',
    stopListening: 'Դադարեցնել լսելը և ուղարկել',
    stopShort: 'Կանգնեցնել',
    endConversation: 'Ավարտել ձայնային զրույցը',
    endShort: 'Ավարտել',
    stopDictation: 'Դադարեցնել թելադրումը',
    transcribingDictation: 'Թելադրումն արտագրվում է',
    voiceDictation: 'Ձայնային թելադրում',
    speakReplies: 'Կարդալ պատասխանները բարձրաձայն',
    stopSpeakingReplies: 'Դադարեցնել պատասխանների բարձրաձայն ընթերցումը',
    lookupLoading: 'Փնտրվում է…',
    lookupNoMatches: 'Համապատասխանություններ չկան։',
    lookupTry: 'Փորձեք',
    lookupOr: 'կամ',
    commonCommands: 'Սովորական հրամաններ',
    hotkeys: 'Ստեղնաշարի դյուրանցումներ',
    helpFooter: 'բացում է ամբողջ վահանակը · backspace-ը փակում է',
    commandDescs: {
      '/help': 'հրամանների և դյուրանցումների ամբողջ ցանկը',
      '/clear': 'սկսել նոր նստաշրջան',
      '/resume': 'շարունակել նախորդ նստաշրջանը',
      '/details': 'կառավարել արտագրության մանրամասների մակարդակը',
      '/copy': 'պատճենել ընտրությունը կամ գործակալի վերջին հաղորդագրությունը',
      '/quit': 'դուրս գալ openamer-ից'
    },
    hotkeyDescs: {
      'composer.mention': 'հղում ֆայլերին, պանակներին, URL-ներին, git-ին',
      'composer.slash': 'շեղ հրամանների ընտրացանկ',
      'composer.help': 'այս արագ օգնությունը (ջնջել՝ փակելու համար)',
      'composer.sendNewline': 'ուղարկել · Shift+Enter՝ նոր տող',
      'composer.sendQueued': 'ուղարկել հերթում հաջորդ փուլը',
      'keybinds.openPanel': 'ստեղնաշարի բոլոր դյուրանցումները',
      'composer.cancel': 'փակել պատուհանը · չեղարկել աշխատանքը',
      'composer.history': 'շրջել պատուհանը / պատմությունը'
    },
    attachUrlTitle: 'Կցել URL',
    attachUrlDesc: 'OpenAmer-ը կբեռնի էջը և կներառի այն որպես համատեքստ այս փուլի համար։',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ներառեք ամբողջ URL-ը, օրինակ՝ ',
    attach: 'Կցել',
    queued: count => `Հերթում՝ ${count}`,
    queuedPaused: count => `Հերթում՝ ${count} · դադարեցված`,
    attachmentOnly: 'Միայն կցորդով փուլ',
    emptyTurn: 'Դատարկ փուլ',
    attachments: count => `${count} կցորդ${count === 1 ? '' : 's'}`,
    editingInComposer: 'Խմբագրվում է մուտքագրիչում',
    editingQueuedInComposer: 'Հերթագրված փուլը խմբագրվում է մուտքագրիչում',
    queueEdit: 'Խմբագրել',
    queueSendNext: 'Հաջորդ',
    queueSend: 'Ուղարկել',
    queueDelete: 'Ջնջել',
    queueResume: 'Շարունակել',
    queueResumeTip: 'Դադարեցված է «Կանգնեցնել»-ով․ շարունակել հերթագրված փուլերի ուղարկումը',
    queueStuckTitle: 'Հերթագրված հաղորդագրությունը չուղարկվեց',
    queueStuckBody: 'Հերթագրված փուլը շարունակ ձախողվում էր ուղարկվել։ Այն դեռ հերթում է․ փորձեք ուղարկել կրկին։',
    previewUnavailable: 'Նախադիտումը հասանելի չէ',
    previewLabel: label => `Նախադիտել ${label}-ը`,
    couldNotPreview: label => `Չհաջողվեց նախադիտել ${label}-ը`,
    removeAttachment: label => `Հեռացնել ${label}-ը`,
    dictating: 'Թելադրում է',
    preparingAudio: 'Ձայնը պատրաստվում է',
    speakingResponse: 'Պատասխանը հնչում է',
    readingAloud: 'Կարդում է բարձրաձայն',
    themeSuggestions: 'Սեղանային թեմաների առաջարկներ',
    noMatchingThemes: 'Համապատասխան թեմաներ չկան։',
    themeTryPre: 'Փորձեք ',
    themeTryPost: '։',
    attachLabel: 'Կցել',
    files: 'Ֆայլեր…',
    folder: 'Պանակ…',
    images: 'Պատկերներ…',
    pasteImage: 'Տեղադրել պատկեր',
    url: 'URL…',
    promptSnippets: 'Հուշման բլոկներ…',
    tipPre: 'Հուշում՝ մուտքագրեք ',
    tipPost: '՝ ֆայլերին տեքստի մեջ հղվելու համար։',
    snippetsTitle: 'Հուշման բլոկներ',
    snippetsDesc: 'Ընտրեք մեկնարկային հուշում՝ մուտքագրիչում տեղադրելու համար։',
    dropFiles: 'Բաց թողեք ֆայլերը՝ կցելու համար',
    dropSession: 'Բաց թողեք՝ այս զրույցը կցելու համար',
    snippets: {
      codeReview: {
        label: 'Կոդի ստուգում',
        description: 'Ստուգեք ընթացիկ փոփոխությունը ռեգրեսիաների, բաց թողնված եզրային դեպքերի և պակաս թեստերի համար։',
        text: 'Խնդրում եմ ստուգել սա՝ սխալների, ռեգրեսիաների և պակաս թեստերի համար։'
      },
      implementationPlan: {
        label: 'Իրականացման պլան',
        description: 'Ուրվագծեք մոտեցումը նախքան կոդին դիպչելը, որպեսզի diff-ը մնա կենտրոնացված։',
        text: 'Խնդրում եմ կազմել հակիրճ իրականացման պլան նախքան կոդը փոխելը։'
      },
      explainThis: {
        label: 'Բացատրել սա',
        description: 'Անցեք ընտրված կոդի աշխատանքի միջով և հղումներ տվեք հիմնական ֆայլերին։',
        text: 'Խնդրում եմ բացատրել, թե ինչպես է սա աշխատում և մատնանշել հիմնական ֆայլերը։'
      }
    },
    promptLab: {
      title: 'Պրոմպտների լաբորատորիա',
      description: 'Փնտրեք, դիտարկեք ըստ թեմաների կամ պահպանեք ձեր սեփական պրոմպտները։',
      searchPlaceholder: 'Գտնել պրոմպտներ',
      saved: 'Պահպանված պրոմպտներ',
      savedEmpty: 'Դեռ պահպանված պրոմպտներ չկան',
      topicsTitle: 'Թեմաներ',
      showLess: 'Ցուցադրել ավելի քիչ',
      showMore: 'Ցուցադրել ավելին',
      filterAll: 'Բոլորը',
      filterCore: 'OpenAmer',
      filterOwn: 'Իմը',
      empty: 'Ոչ մի պրոմպտ չի համապատասխանում',
      emptyHint: 'Ընտրեք այլ թեմա կամ մաքրեք որոնումը։',
      newPrompt: 'Նոր պրոմպտ',
      newPromptTitle: 'Վերնագիր',
      newPromptBody: 'Պրոմպտի տեքստ՝ [տեղապահներով]',
      savePrompt: 'Պահպանել պրոմպտը',
      cancelPrompt: 'Չեղարկել',
      bookmark: 'Էջանշել պրոմպտը',
      unsavePrompt: 'Հեռացնել էջանիշը',
      removePrompt: 'Ջնջել պրոմպտը',
      suggestedByCore: 'Առաջարկված է OpenAmer-ի կողմից',
      createdByYou: 'Ստեղծված է ձեր կողմից',
      insertHint: 'Պրոմպտի վրա գործողությունը տեղադրում է այն մուտքագրման դաշտում',
      topics: {
        analyze: 'Վերլուծել',
        ask: 'Հարցնել',
        assist: 'Օգնել',
        followUp: 'Հետագծում',
        code: 'Կոդ',
        create: 'Ստեղծել',
        edit: 'Խմբագրել',
        learn: 'Սովորել',
        optimize: 'Օպտիմալացնել',
        personalize: 'Անհատականացնել',
        prepare: 'Պատրաստել',
        troubleshoot: 'Սխալները շտկել'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Համեմատեք AI‑ն աջակցված վերլուծությունը ձեռքով վերլուծության հետ [purpose]: ուժեղ կողմերը, խալեր, և թե որ մեթոդը հաղթում է յուրաքանչյուր դեպքում:',
          title: 'Համեմատեք AI‑ն ձեռքով վերլուծության հետ'
        },
        'compare-options': {
          body: 'Թվարկեք [Option A] և [Option B] –ի դրական և բացասական կողմերը [project] համար նույն չափանիշների հիման վրա, ապա առաջարկեք մեկը պատճառով:',
          title: 'Հաշվեք A և B ընտրանքները'
        },
        'compare-history': {
          body: 'Համեմատեք, թե ինչպես [projects or approaches] աշխատել են [time range] ընթացքում և հանեք այն դասերը, որոնք դեռ կիրառելի են:',
          title: 'Համեմատեք անցյալ կատարումը'
        },
        'summarize-differences': {
          body: 'Ամփոփեք [tool 1] և [tool 2] –ի հիմնական տարբերությունները [use case] համար աղյուսակում: կարողություն, արժեք, ջանք, ռիսկ:',
          title: 'Ամփոփեք գործիքների տարբերությունները'
        },
        'root-cause': {
          body: 'Վերլուծեք [symptom] և առանձնացեք հիմնական պատճառը կողմնորոշմանից: Յուրաքանչյուր հիպոթեզի համար նշեք ստուգումը, որը կբացասականացնի այն:',
          title: 'Առանձնացեք պատճառը և նշանը'
        },
        'measure-claim': {
          body: 'Իմ պնդումը [claim] է: Սահմանեք ճշգրիտ չափանիշը, որը կհաստատի կամ կբացասականացնի այն, ապա գործարկեք և զեկուցեք թիվը:',
          title: 'Փոխեք պնդումը չափանիշի'
        },
        'clarify-scope': {
          body: 'Նախքան [task] իրականացնելը, հարցրեք ինձ հինգ հարց, որոնց պատասխանները ամենաշատը կփոխեն դիզայնը:',
          title: 'Հստակացեք կառուցելուց առաջ'
        },
        'challenge-assumptions': {
          body: 'Թվարկեք այս պլանի բոլոր ենթադրությունները [area]‑ի համար։ Նշեք հաստատվածները և ենթադրությունները։',
          title: 'Բացահայտեք թաքնված ենթադրությունները'
        },
        'whats-missing': {
          body: 'Ի՞նչ է բացակայող, որ [goal]‑ը կանվանենք ավարտված։ Անհատապես նշեք ապացուցման, թեստերի, փաստաթղթերի և սխալների մշակման բացթողումները։',
          title: 'Ի՞նչ է դեռ բացակայող'
        },
        'decision-record': {
          body: 'Գրեք կարճ որոշման գրառում [decision]‑ի համար։ Միջավայր, դիտարկված տարբերակներ, ընտրություն, հետևանքներ և ինչ պետք է անի հակադարձելու համար։',
          title: 'Գրեք որոշման գրառում'
        },
        'second-opinion': {
          body: 'Գործեք որպես ք skeptիկ վերանայող [plan or code]‑ի։ Որտե՞ղ եք հուսով եք, որ այն կկոտրվի առաջինը, և ինչ է ամենախնայող պաշտպանությունը։',
          title: 'Ստացեք երկրորդ կարծիք'
        },
        'plan-my-day': {
          body: 'Դասավորեք այս նախագծի բաց աշխատանքը ազդեցության համաձայն և ընտրեք երեք բաներ, որոնք պետք է անեմ այսօր, յուրաքանչյուրի պատճառով։',
          title: 'Պլանեք իմ օրը'
        },
        'summarize-thread': {
          body: 'Ամփոփեք այս զրույցը։ Գործածված որոշումներ, բաց հարցեր և հաջորդ քայլերը։ Պահեք 150 բառից պակաս։',
          title: 'Ամփոփեք այս թեման'
        },
        'draft-reply': {
          body: 'Սկզբնական պատասխան [message]‑ին իմ ձայնով․ կարճ, փաստացի, առանց լրացուցիչ։ Նշեք միակ այն, ինչ դեռ պետք է նրանցից։',
          title: 'Սկզբնական պատասխան'
        },
        checklist: {
          body: 'Փոխակերպեք [goal] կարգավորված ստուգման ցուցակի, յուրաքանչյուր տարրի համար ստուգման քայլով, որպեսզի ոչինչ չմեկնվի առանց ապացուցման։',
          title: 'Փոխակերպեք սա ստուգման ցուցակի'
        },
        'meeting-notes': {
          body: 'Փոխակերպեք այս նշումները գործողությունների տարրերի, սեփականատերերի և հաջորդ քայլերի, ապա նշեք, թե ինչ դեռ անորոշ է։',
          title: 'Նշումներ գործողությունների'
        },
        'resume-work': {
          body: 'Կարդացեք այս նախագծի ընթացիկ վիճակը և ասեք, որտեղ կանգնած ենք, ինչ հաստատված է և միակ հաջորդ քայլը։',
          title: 'Վերադարձեք, որտեղ կանգնած ենք'
        },
        'find-open-todos': {
          body: 'Փնտրեք այս նախագծում TODO, FIXME և կես-ավարտված կոդի ուղիները, ապա դասավորեք ռիսկի համաձայն, եթե թողնեք անտեսված։',
          title: 'Գտեք բաց վերջեր'
        },
        'recap-session': {
          body: 'Ամփոփեք վերջին սեսիան [topic]‑ի։ Ի՞նչ փոխվեց սկավառակում, ինչ միայն պնդվեց և ինչ դեռ պետք է ապացուցվի։',
          title: 'Ամփոփեք վերջին սեսիան'
        },
        'catch-up-changes': {
          body: 'Ցուցադրեք, թե ինչ փոխվեց այս պահոցում [date or commit]‑ից հետո և բաժանեք վարքագծի փոփոխությունները, վերակառուցումները և ձևաչափումը։',
          title: 'Տեսակ փոփոխություններից'
        },
        'restore-context': {
          body: 'Նորականցի մեր կոնտեքստը վերականգնել repo և նոտեսից՝ ինչ է անում, թե ինչպես փորձվում է և որտեղ հաճախ կոտրում է',
          title: 'Կոնտեքստ վերականգնել'
        },
        'code-review': {
          body: 'Տեսակ ընթացիկ փոփոխության ռեգրեսիաներ, dropped edge cases և dropped tests։ Գտնվածը խորագրել խորագրության կարգով, ֆայլ և տողով',
          title: 'Կոդի քննություն'
        },
        'implementation-plan': {
          body: 'Կոդին դիպչելուց առաջ գրեք կարճ իրականացման պլան՝ ֆայլեր, փոփոխությունների հերթականություն, ռիսկեր և ինչպես է ստուգվում յուրաքանչյուր քայլը։',
          title: 'Իմplementation plan'
        },
        'explain-this': {
          body: 'Ակնկալեք, թե ինչպես է աշխատում և ցույց տեք clés files: entry point, data flow և non-obvious part',
          title: 'Ակնկալեք այս code‑ը'
        },
        'write-tests': {
          body: 'Գրեք թեստերը, որոնք manquantes են այս փոփոխության համար, ներառյալ մեկ, որը կկախված է առաջադրման առաջ։ Եկեք և ցույց տեք output',
          title: 'Գրեք manquantes թեստերը'
        },
        'find-bug': {
          body: 'Գտնեք rationale [simptom]‑ի rationale։ Ստեղծեք մեկ hypothesis‑ի և ապացուցեք կամ կորցրեք այն measurement‑ով, և միայն ապա փոխեք code‑ի',
          title: 'Գտնեք bug‑ը'
        },
        'tighten-diff': {
          body: 'Կրՙեք այս değişiklikը ամենափոքր diff‑ի, որը լուծում է խնդիրը. List անեք, ինչը կպահպանեք և rationale‑ի',
          title: 'Կրՙեք diff‑ը'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests and docs. Name every file you create',
          title: 'Ստեղծել ֆունկցիոնալության կմախք'
        },
        'write-readme': {
          body: 'Գրեք README այս projektu համար: ինչ է անում, թե ինչպես էjalan, թե ինչպես է proven to work, և known limits',
          title: 'Գրեք README'
        },
        'api-endpoint': {
          body: 'Add an endpoint for [resource]: route, validation, error cases and a test per case. Follow the existing patterns',
          title: 'Ավելացնել վերջնակետ'
        },
        'ui-component': {
          body: 'Build [component] with the existing primitives: states for loading, empty, error and full, plus keyboard access',
          title: 'Կառուցել միջերեսի բաղադրիչ'
        },
        'sample-data': {
          body: 'Generate realistic sample data for [entity]: 20 rows that expose the edge cases the UI must survive',
          title: 'Գեներացնել նմուշային տվյալներ'
        },
        'rename-across': {
          body: 'Վերանվանիր [old name]-ը [new name] ամենուր, որտեղ օգտագործվում է՝ ներառյալ թեստերը, փաստաթղթերը և կարգավորումները։ Ցուցադրի՛ր ցանկը խմբագրելուց առաջ։',
          title: 'Վերանվանել կոդային բազայում'
        },
        'extract-function': {
          body: 'Առանձնացրու [block]-ը որպես անվանված ֆունկցիա՝ թեստով։ Պահպանի՛ր վարքը նույնը և ասա՛, թե ինչու է անվանումը ճիշտ։',
          title: 'Առանձնացնել ֆունկցիա'
        },
        'migrate-api': {
          body: 'Տեղափոխիր [call site]-ը [new API]։ Թվարկի՛ր վարքի բոլոր տարբերությունները և յուրաքանչյուրը ծածկի՛ր թեստով։',
          title: 'Անցիր նոր API-ին'
        },
        'update-deps': {
          body: 'Թարմացրու [dependency]-ն մինչև վերջին համատեղելի տարբերակը, գործարկիր ստուգումները և զեկուցիր, թե ինչ կոտրվեց՝ նշելով ուղղող դիֆը։',
          title: 'Թարմացնել կախվածությունները'
        },
        'format-pass': {
          body: 'Գործարկիր ձևափոխիչը [path]-ի վրա որպես առանձին կոմիտ, որպեսզի հաջորդ իրական փոփոխությունը ընթեռնելի լինի։ Ապացուցիր, որ դիֆը միայն ձևաչափում է։',
          title: 'Միայն ձևաչափման փուլ'
        },
        'tour-codebase': {
          body: 'Տուր ինձ այս կոդային բազայի ընթերցողական շրջայց՝ հինգ ֆայլ, որոնք բացատրում են դրա մեծ մասը՝ ճիշտ հերթականությամբ, յուրաքանչյուրի համար մեկ նախադասությամբ։',
          title: 'Շրջայց կոդային բազայով'
        },
        'teach-concept': {
          body: 'Սովորեցրու ինձ [concept]՝ սկսելով նրանից, ինչ արդեն գիտեմ [related thing]-ի մասին, մեկ լուծված օրինակով և մեկ թակարդով։',
          title: 'Սովորեցրու ինձ հասկացությունը'
        },
        'trace-dataflow': {
          body: 'Հետևիր [value]-ին՝ սկսած համակարգ մուտք գործելուց մինչև պահվելն ու արտապատկերվելը։ Յուրաքանչյուր քայլը նշիր ֆայլով և ֆունկցիայով։',
          title: 'Հետևել տվյալների հոսքին'
        },
        'quiz-me': {
          body: 'Հարցրու ինձ [topic]-ից հինգ հարց՝ աստիճանաբար դժվարացող, ապա բացատրիր նրանք, որոնք սխալ եմ պատասխանել։',
          title: 'Հարցրու ինձ'
        },
        'reading-list': {
          body: 'Տուր ինձ կարճ ընթերցանության ցանկ [topic]-ի վերաբերյալ՝ սկզբում առաջնային աղբյուրները, յուրաքանչյուրի համար՝ ինչ է պատասխանում և ինչ՝ ոչ։',
          title: 'Կազմել ընթերցանության ցանկ'
        },
        'profile-hotpath': {
          body: 'Պրոֆիլավորիր [path or function]-ը և նշիր երեք ամենամեծ ծախսերը թվերով։ Ոչինչ մի՛ փոխիր, մինչև չափումը չկրկնվի։',
          title: 'Պրոֆիլավորել թեժ ուղին'
        },
        'reduce-tokens': {
          body: 'Կիսով կրճատիր [prompt or request]-ի թոքենների արժեքը՝ չկորցնելով պատասխանը փոխող մասերը։ Ցույց տուր առաջ և հետո։',
          title: 'Նվազեցնել թոքենների արժեքը'
        },
        'cache-plan': {
          body: 'Նախագծիր քեշը [call]-ի համար՝ բանալին, անվավերացումը, հնանալու ռիսկը և թեստը, որն ապացուցում է, որ հնացած ընթերցում չի կարող լինել։',
          title: 'Ավելացնել քեշ'
        },
        'query-tuning': {
          body: 'Դարձնել [query] ավելի արագ և ցույց տալ պլանը նախ և հետո։ Եթե պլանը չի փոխվում, ասեք և դադարեք։',
          title: 'Կարգավորել հարցումը'
        },
        'bundle-size': {
          body: 'Բացատրեք, թե ինչ է պատճառել [bundle] աճը [size] չափով և հեռացրեք այն առանց վարքագծի փոփոխության։ Հաստատեք չափի տարբերությունը։',
          title: 'Փոքրացնել փաթեթը'
        },
        'set-tone': {
          body: 'Հիմա սկսած պատասխանեք [tone, e.g. blunt and short]։ Պահեք կոդը և հանձնառությունները անգլերեն։',
          title: 'Սահմանել տոն'
        },
        'set-format': {
          body: 'Պատասխանեք արդյունքով առաջինը, ապա առավելագույնը երեք աջակցող տող։ Չկա նախադասություն, չկա ամփոփում։',
          title: 'Սահմանել պատասխանի ձևաչափը'
        },
        'define-boundaries': {
          body: 'Հիշեք այս կանոնները այս նախագծի համար: միշտ [do this], երբեք [do that] չեք։ Օգտագործեք դրանք առանց հարցնելու։',
          title: 'Սահմանեք do և do not'
        },
        'remember-context': {
          body: 'Պահեք սա մշտական համատեքստի տեսքով: [fact]։ Օգտագործեք այն ապագա սեսիաներում առանց հարցնելու։',
          title: 'Հիշեք այս համատեքստը'
        },
        'explain-my-style': {
          body: 'Կարդացեք իմ վերջին հաղորդագրությունները և նկարագրեք իմ աշխատանքային ոճը հինգ կետով, ապա ասեք, ինչ պետք է փոխել, որպեսզի համապատասխանեք։',
          title: 'Կարդացեք իմ ոճը'
        },
        'release-checklist': {
          body: 'Գրեք թողարկման ստուգման ցուցակը [version] համար: ինչ է ստուգված, ինչ է առաքվում, ինչ է հայտարարվում և ինչ է ռոլբեքի հանգույցը։',
          title: 'Թողարկման ստուգման ցուցակ'
        },
        'migration-plan': {
          body: 'Գրեք միգրացիայի պլանը [change] համար: քայլերի հերթականությունը, ինչ է կրկնվում ապահով կերպով, և ինչպես ստուգել յուրաքանչյուր փուլ։',
          title: 'Միգրացիայի պլան'
        },
        'test-plan': {
          body: 'Գրեք թեստի պլանը [feature] համար: կարևոր դեպքերը, մեկ թեստ ամեն մեկը, և որ մեկը կգրեք առաջինը։',
          title: 'Թեստի պլան'
        },
        'risk-register': {
          body: 'Թվարկեք [plan] ռիսկեր հնարավորությունը, ազդեցությունը և ամենախնայող նախնական ազդանշանը յուրաքանչյուրի համար։',
          title: 'Ռիսկերի գրանցում'
        },
        'rollback-plan': {
          body: 'Գրեք ռոլբեքի պլանը [change] համար: ճշգրիտ քայլեր հետ, ինչ տվյալներ պետք է պահպանել, և ինչպես ապացուցել, որ ռոլբեքը աշխատել է։',
          title: 'Ռոլբեքի պլան'
        },
        'debug-repro': {
          body: 'Կառուցիր [bug]-ի ամենափոքր վերարտադրությունը և ցույց տուր, որ այն ձախողվում է։ Ոչ մի ուղղում, քանի դեռ վերարտադրությունը հուսալի չէ։',
          title: 'Կառուցիր վերարտադրություն'
        },
        'read-stacktrace': {
          body: 'Կարդա այս ստեկի հետագիծը, նշիր մեզ պատկանող առաջին շրջանակը և ասա, թե ինչ վիճակում էր կոդը այդ պահին։',
          title: 'Կարդա ստեկի հետագիծը'
        },
        'flaky-test': {
          body: 'Պարզիր, թե ինչու է [test]-ը անկայուն՝ ժամանակային՞ն է, համօգտագործվա՞ղ վիճակը, թե՞ միջավայրը։ Հաղորդիր ապացույցները, ապա ուղղիր պատճառը։',
          title: 'Զսպիր անկայուն թեստը'
        },
        'env-diff': {
          body: 'Համեմատիր այն միջավայրը, որտեղ [thing]-ը աշխատում է, այն միջավայրի հետ, որտեղ այն ձախողվում է՝ տարբերակներ, ուղիներ, միջավայրի փոփոխականներ, թույլտվություններ։',
          title: 'Համեմատիր միջավայրերը'
        },
        'recover-state': {
          body: 'Այս վիճակը կոտրված է՝ [symptom]։ Որոշիր, թե ինչն է դեռ անփոփոխ, պահուստավորիր այն, ապա վերանորոգիր՝ մեկ ստուգելի քայլով անգամ։',
          title: 'Վերականգնիր կոտրված վիճակը'
        }
      }
    }
  },
  statusStack: {
    agents: 'Գործակալներ',
    background: count => `${count} ֆոնային`,
    subagents: count => `${count} ենթաագենտ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Առաջադրանքներ ${done}/${total}`,
    running: 'Ընթացքի մեջ',
    stop: 'Կանգնեցնել',
    dismiss: 'Փակել',
    exit: code => `ելք ${code}`,
    coding: {
      title: 'Աշխատանքային ծառ',
      noBranch: 'Ճյուղ չկա',
      detached: 'անջատված',
      clean: 'Մաքուր',
      changed: count => `${count} փոփոխված`,
      ahead: count => `${count} առաջ`,
      behind: count => `${count} հետ`,
      review: 'Ստուգել',
      close: 'Փակել',
      openChanges: 'Բացել փոփոխությունները',
      openFile: 'Բացել ֆայլը',
      stage: 'Ինդեքսավորել',
      unstage: 'Հանել ինդեքսից',
      stageAll: 'Ինդեքսավորել բոլորը',
      viewAsTree: 'Դիտել որպես ծառ',
      viewAsList: 'Դիտել որպես ցանկ',
      revert: 'Հետարկել',
      revertAll: 'Հետարկել բոլորը',
      revertConfirm:
        'Չեղարկե՞լ այս ֆայլի փոփոխությունները և վերականգնել այն commit-ված վիճակին։ Սա հնարավոր չէ հետարկել։',
      revertAllConfirm:
        'Չեղարկե՞լ բոլոր փոփոխությունները և վերականգնել ֆայլերը commit-ված վիճակին։ Սա հնարավոր չէ հետարկել։',
      staged: 'Ինդեքսավորված',
      noChanges: 'Փոփոխություններ չկան',
      notRepo: 'Git պահոց չէ',
      noDiff: 'Ցուցադրելու diff չկա',
      scopeUncommitted: 'Չcommit-ված',
      scopeBranch: 'Ճյուղ',
      scopeLastTurn: 'Վերջին փուլ',
      commit: 'Հաստատել',
      commitAndPush: 'Commit և push',
      commitPlaceholder: 'Հաղորդագրություն (⌘↵՝ commit անելու)',
      generateCommitMessage: 'Գեներացնել commit-ի հաղորդագրությունը',
      stopGenerating: 'Դադարեցնել գեներացումը',
      createPr: 'Ստեղծել PR',
      openPr: 'Բացել PR',
      ghMissing: 'Տեղադրեք GitHub CLI-ն (gh) և մուտք գործեք՝ PR-ներ բացելու համար',
      agentShip: 'Խնդրել OpenAmer-ին բացել PR',
      agentShipPrompt:
        'Ստուգիր ընթացիկ փոփոխությունները, commit արա դրանք հստակ conventional-commit հաղորդագրությամբ, push արա ճյուղը և բացիր pull request։',
      newBranch: 'Նոր ճյուղ',
      branchOffFrom: base => `Նոր ճյուղ ${base}-ից`,
      switchTo: branch => `Անցնել ${branch}-ին`,
      switchFailed: branch => `Չհաջողվեց անցնել ${branch}-ին`,
      worktrees: 'Worktree-ներ'
    }
  },
  install: {
    stageStates: {
      pending: 'Սպասման մեջ',
      running: 'Տեղադրվում է',
      succeeded: 'Պատրաստ է',
      skipped: 'Բաց թողնված',
      failed: 'Ձախողված'
    },
    oneTimeTitle: 'OpenAmer-ը պահանջում է մեկանգամյա տեղադրում',
    unsupportedDesc: platform =>
      `Ավտոմատ առաջին գործարկման տեղադրումը դեռ հասանելի չէ ${platform}-ում։ Բացեք տերմինալը և գործարկեք ստորևի հրամանը, ապա նորից գործարկեք այս հավելվածը։ Հետագա գործարկումները կբաց թողնեն այս քայլը։`,
    installCommand: 'Տեղադրման հրաման',
    copyCommand: 'Պատճենել հրամանը',
    viewDocs: 'Դիտել տեղադրման փաստաթղթերը',
    installTo: 'Կտեղադրվի',
    retryAfterRun: 'Ես գործարկեցի այն․ կրկին փորձել',
    setupChoiceTitle: 'Կարգավորել OpenAmer Desktop-ը',
    setupChoiceDesc:
      'Միացրեք այս հավելվածը արդեն աշխատող OpenAmer դարպասին, կամ տեղադրեք OpenAmer-ը տեղային այս համակարգչում։',
    connectExistingTitle: 'Միանալ արդեն գոյություն ունեցող OpenAmer-ին',
    connectExistingShort: 'Միանալ գոյություն ունեցողին',
    connectExistingDesc:
      'Օգտագործեք հեռավոր բաքենդ նստաշրջանի նշանով կամ զննարկիչով մուտքով։ Տեղային տեղադրում չի սկսվի։',
    installLocalTitle: 'Տեղադրել OpenAmer-ը տեղային',
    installLocalDesc: 'Ներբեռնեք OpenAmer-ը, ստեղծեք դրա Python միջավայրը և գործարկեք բաքենդը այս համակարգչում։',
    localStartUnavailable: 'Տեղային տեղադրումը չկարողացավ սկսվել։ Վերագործարկեք OpenAmer Desktop-ը և փորձեք կրկին։',
    remoteSetupTitle: 'Միանալ արդեն գոյություն ունեցող OpenAmer-ին',
    remoteSetupDesc:
      'Մուտքագրեք ձեր դարպասի URL-ը։ OpenAmer Desktop-ը կորոշի՝ արդյոք պետք է նշան, թե զննարկիչով մուտք։',
    remoteUrlTitle: 'Դարպասի URL',
    remoteUrlDesc: 'Օգտագործեք OpenAmer դարպասի հիմնական URL-ը՝ հեռավոր դեպքում ներառյալ https://-ը։',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Որոշվում է դարպասի նույնականացումը...',
    probeError: 'Չհաջողվեց միանալ այդ OpenAmer դարպասին։',
    identityProvider: 'ձեր ինքնության մատակարարը',
    authTitle: 'Նույնականացում',
    authNeedsOauth: provider => `Մուտք գործեք ${provider}-ով նախքան այս դարպասը ստուգելը։`,
    authSignedIn: 'Զննարկիչով մուտքը ավարտվեց։',
    connected: 'Միացված է',
    signIn: 'Մուտք գործել',
    signInWith: provider => `Մուտք գործել ${provider}-ով`,
    enterUrlFirst: 'Նախ մուտքագրեք դարպասի URL-ը։',
    signInIncomplete: 'Մուտքի պատուհանը փակվեց մինչև նույնականացման ավարտը։',
    tokenTitle: 'Նստաշրջանի նշան',
    tokenDesc: 'Տեղադրեք հեռավոր դարպասի .env ֆայլի նստաշրջանի նշանը։',
    pasteSessionToken: 'Տեղադրել նստաշրջանի նշանը',
    incompleteSignInTest: 'Մուտք գործեք նախքան OAuth-ով պաշտպանված այս դարպասը ստուգելը։',
    incompleteTokenTest: 'Մուտքագրեք նստաշրջանի նշան նախքան այս դարպասը ստուգելը։',
    testConnection: 'Ստուգել կապը',
    testSucceeded: (baseUrl, version) => `Միացված է ${baseUrl}${version ? ` (${version})` : ''}։`,
    applyRemote: 'Կիրառել և նորից միանալ',
    backToSetup: 'Հետ',
    failedTitle: 'Տեղադրումը ձախողվեց',
    settingUpTitle: 'OpenAmer Agent-ը կարգավորվում է',
    finishingTitle: 'Ավարտվում է',
    failedDesc:
      'Տեղադրման քայլերից մեկը ձախողվեց։ Windows-ում դա կարող է պատահել, եթե աշխատում է OpenAmer-ի մեկ այլ CLI կամ սեղանային օրինակ։ Կանգնեցրեք աշխատող OpenAmer օրինակները, ապա փորձեք կրկին։ Ամբողջ արձանագրության համար ստուգեք ստորևի մանրամասները կամ desktop մատյանը։',
    activeDesc:
      'Սա մեկանգամյա կարգավորում է։ OpenAmer-ի տեղադրիչը ներբեռնում է կախվածությունները և կարգավորում ձեր մեքենան։ Հետագա գործարկումները կբաց թողնեն այս քայլը։',
    progress: (completed, total) => `Ավարտված է ${completed}/${total} քայլ`,
    currentStage: stage => ` · հիմա՝ ${stage}`,
    fetchingManifest: 'Բեռնվում է տեղադրիչի մանիֆեստը...',
    error: 'Սխալ',
    hideOutput: 'Թաքցնել տեղադրիչի արտածումը',
    showOutput: 'Ցույց տալ տեղադրիչի արտածումը',
    lines: count => `${count} տող${count === 1 ? '' : 's'}`,
    noOutput: 'Դեռ արտածում չկա։',
    cancelling: 'Չեղարկվում է...',
    cancelInstall: 'Չեղարկել տեղադրումը',
    transcriptSaved: 'Ամբողջ արձանագրությունը պահպանված է',
    copiedOutput: 'Պատճենվեց՛',
    copyOutput: 'Պատճենել արտածումը',
    reloadRetry: 'Վերաբեռնել և կրկին փորձել'
  },
  onboarding: {
    headerTitle: 'Եկեք կարգավորենք OpenAmer Agent-ը ձեզ համար',
    headerDesc: 'Միացրեք մոդելի մատակարար՝ զրույցը սկսելու համար։ Ընտրանքների մեծ մասը մեկ սեղմում է։',
    preparingInstall:
      'OpenAmer-ը ավարտում է տեղադրումը։ Սա սովորաբար տևում է մեկ րոպեից պակաս առաջին գործարկման ժամանակ։',
    starting: 'OpenAmer-ը սկսում է…',
    lookingUpProviders: 'Փնտրվում են մատակարարներ...',
    collapse: 'Փակել',
    otherProviders: 'Այլ մատակարարներ',
    haveApiKey: 'Ես ունեմ API բանալի',
    chooseLater: 'Ես մատակարար կընտրեմ ավելի ուշ',
    recommended: 'Խորհուրդ է տրվում',
    connected: 'Միացված է',
    featuredPitch: 'Մեկ բաժանորդագրություն, 300+ առաջատար մոդել՝ OpenAmer-ը գործարկելու խորհուրդ տրվող եղանակը',
    fireworksPitch: 'Ուղղակի մոդելի API՝ Fireworks-ում հոսթավորված առաջատար մոդելներ',
    openRouterPitch: 'Մեկ բանալի, հարյուրավոր մոդելներ՝ ամուր լռելյայն ընտրություն',
    apiKeyOptions: {
      fireworks: {
        short: 'ուղղակի մոդելի API',
        description: 'Ուղղակի հասանելիություն Fireworks AI-ի հոսթավորած մոդելներին։'
      },
      openrouter: {
        short: 'մեկ բանալի, շատ մոդելներ',
        description: 'Հարյուրավոր մոդելներ մեկ բանալու հետևում։ Լավ լռելյայն նոր տեղադրումների համար։'
      },
      openai: {
        short: 'GPT դասի մոդելներ',
        description: 'Ուղղակի հասանելիություն OpenAI մոդելներին։'
      },
      gemini: {
        short: 'Gemini մոդելներ',
        description: 'Ուղղակի հասանելիություն Google Gemini մոդելներին։'
      },
      xai: {
        short: 'Grok մոդելներ',
        description: 'Ուղղակի հասանելիություն xAI Grok մոդելներին։'
      },
      local: {
        short: 'ինքնահյուրընկալված',
        description:
          'Ուղղեք OpenAmer-ը տեղային կամ ինքնահյուրընկալված OpenAI-համատեղելի վերջնակետի (vLLM, llama.cpp, Ollama և այլն)։'
      }
    },
    backToSignIn: 'Վերադառնալ մուտքին',
    getKey: 'Ստանալ բանալի',
    replaceCurrent: 'Փոխարինել ընթացիկ արժեքը',
    pasteApiKey: 'Տեղադրել API բանալին',
    localApiKeyPlaceholder: 'API բանալի (ըստ ցանկության՝ միայն եթե ձեր վերջնակետը պահանջում է)',
    couldNotSave: 'Չհաջողվեց պահպանել հավատարմագրերը։',
    connecting: 'Միացում',
    update: 'Թարմացնել',
    flowSubtitles: {
      pkce: 'Բացում է ձեր զննարկիչը մուտքի համար, ապա շարունակում այստեղ',
      device_code: 'Բացում է հաստատման էջ ձեր զննարկիչում․ OpenAmer-ը միանում է ավտոմատ',
      external: 'Մուտք գործեք մեկ անգամ ձեր տերմինալում, ապա վերադարձեք զրույցին'
    },
    startingSignIn: provider => `Սկսվում է ${provider}-ի մուտքը...`,
    verifyingCode: provider => `Ձեր կոդը ստուգվում է ${provider}-ի հետ...`,
    connectedProvider: provider => `${provider}-ը միացված է`,
    connectedPicking: provider => `${provider}-ը միացված է։ Ընտրվում է լռելյայն մոդել...`,
    signInFailed: 'Մուտքը ձախողվեց։ Փորձեք կրկին։',
    pickDifferentProvider: 'Ընտրել այլ մատակարար',
    signInWith: provider => `Մուտք գործել ${provider}-ով`,
    openedBrowser: provider => `Մենք բացեցինք ${provider}-ը ձեր զննարկիչում։`,
    authorizeThere: 'Այնտեղ լիազորեք OpenAmer-ին։',
    copyAuthCode: 'Պատճենեք լիազորման կոդը և տեղադրեք այն ստորև։',
    pasteAuthCode: 'Տեղադրել լիազորման կոդը',
    reopenAuthPage: 'Կրկին բացել լիազորման էջը',
    autoBrowser: provider =>
      `Մենք բացեցինք ${provider}-ը ձեր զննարկիչում։ Այնտեղ լիազորեք OpenAmer-ին և դուք կմիանաք ավտոմատ․ ոչինչ պետք չէ պատճենել կամ տեղադրել։`,
    reopenSignInPage: 'Կրկին բացել մուտքի էջը',
    waitingAuthorize: 'Սպասում ենք ձեր լիազորմանը...',
    externalPending: provider =>
      `${provider}-ը մուտք է գործում իր սեփական CLI-ով։ Գործարկեք այս հրամանը տերմինալում, ապա վերադարձեք և ընտրեք «Ես մուտք եմ գործել»․`,
    signedIn: 'Ես մուտք եմ գործել',
    deviceCodeOpened: provider => `Մենք բացեցինք ${provider}-ը ձեր զննարկիչում։ Այնտեղ մուտքագրեք այս կոդը՝`,
    reopenVerification: 'Կրկին բացել հաստատման էջը',
    copy: 'Պատճենել',
    defaultModel: 'Լռելյայն մոդել',
    freeTier: 'Անվճար փաթեթ',
    pro: 'Պրո',
    free: 'Անվճար',
    price: (input, output) => `${input} ներս / ${output} դուրս՝ մեկ Mtok-ի համար`,
    change: 'Փոխել',
    startChatting: 'Սկսել',
    docs: provider => `${provider} փաստաթղթեր`
  },
  modelPicker: {
    title: 'Փոխել մոդելը',
    current: 'ընթացիկ՝',
    unknown: '(անհայտ)',
    search: 'Զտել մատակարարներն ու մոդելները...',
    noModels: 'Մոդելներ չեն գտնվել։',
    addProvider: 'Ավելացնել մատակարար',
    loadFailed: 'Չհաջողվեց բեռնել մոդելները',
    noAuthenticatedProviders: 'Նույնականացված մատակարարներ չկան։',
    pro: 'Պրո',
    proNeedsSubscription: 'Pro մոդելները պահանջում են վճարովի OpenAmer բաժանորդագրություն։',
    free: 'Անվճար',
    freeTier: 'Անվճար փաթեթ',
    priceTitle: 'Մուտքի / ելքի գինը մեկ միլիոն նշանի համար',
    wasPrice: 'նախկինում'
  },
  modelVisibility: {
    title: 'Մոդելներ',
    search: 'Փնտրել մոդելներ',
    noAuthenticatedProviders: 'Նույնականացված մատակարարներ չկան։',
    addProvider: 'Ավելացնել մատակարար…'
  },
  shell: {
    windowControls: 'Պատուհանի կառավարիչներ',
    paneControls: 'Վահանակի կառավարիչներ',
    appControls: 'Հավելվածի կառավարիչներ',
    modelMenu: {
      search: 'Փնտրել մոդելներ',
      noModels: 'Մոդելներ չեն գտնվել',
      editModels: 'Խմբագրել մոդելները…',
      refreshModels: 'Թարմացնել մոդելները',
      fast: 'Արագ'
    },
    modelOptions: {
      noOptions: 'Այս մոդելի համար ընտրանքներ չկան',
      options: 'Ընտրանքներ',
      thinking: 'Մտածողություն',
      fast: 'Արագ',
      effort: 'Ջանք',
      minimal: 'Նվազագույն',
      low: 'Ցածր',
      medium: 'Միջին',
      high: 'Բարձր',
      xhigh: 'Շատ բարձր',
      max: 'Առավելագույն',
      ultra: 'Ուլտրա',
      updateFailed: 'Մոդելի ընտրանքի թարմացումը ձախողվեց',
      fastFailed: 'Արագ ռեժիմի թարմացումը ձախողվեց'
    },
    gatewayMenu: {
      gateway: 'Դարպաս',
      connected: 'Միացված է',
      connecting: 'Միացում',
      offline: 'Առցանց չէ',
      inferenceReady: 'Եզրակացությունը պատրաստ է',
      inferenceNotReady: 'Եզրակացությունը պատրաստ չէ',
      checkingInference: 'Ստուգվում է եզրակացությունը',
      disconnected: 'Անջատված է',
      openSystem: 'Բացել համակարգի վահանակը',
      connection: label => `Կապ՝ ${label}`,
      recentActivity: 'Վերջին ակտիվություն',
      viewAllLogs: 'Դիտել բոլոր մատյանները →',
      messagingPlatforms: 'Հաղորդագրությունների հարթակներ'
    },
    approvalMode: {
      title: 'Հաստատման ռեժիմ',
      ariaLabel: mode => `Հաստատման ռեժիմ՝ ${mode}`,
      manual: 'Ձեռքով',
      manualDescription: 'Հարցնել նախքան հաստատում պահանջող գործողությունները',
      smart: 'Խելացի',
      smartDescription: 'Ավտոմատ գնահատել գործողությունները և հարցնել, երբ անհրաժեշտ է',
      off: 'Անջատված',
      offDescription: 'Աշխատել առանց հաստատման հուշումների'
    },
    statusbar: {
      unknown: 'անհայտ',
      restart: 'վերագործարկել',
      update: 'թարմացնել',
      updateInProgress: 'Թարմացումն ընթացքի մեջ է',
      commitsBehind: (count, branch) => `${count} կոմիտ${count === 1 ? '' : 's'} հետ ${branch}`,
      desktopVersion: version => `OpenAmer Դեսկտոպ v${version}`,
      backendVersion: version => `Բաքենդ v${version}`,
      clientLabel: version => `հաճախորդ v${version}`,
      connectionSsh: host => `SSH՝ ${host}`,
      connectionRemote: host => `Հեռավոր՝ ${host}`,
      connectionCloud: host => `Ամպ՝ ${host}`,
      connectionCloudTooltip: host => `Միացված է OpenAmer Cloud-ին ${host}-ում · սեղմեք՝ կառավարելու`,
      connectionSshTooltip: host => `Միացված է ${host}-ին SSH-ով · սեղմեք՝ կառավարելու`,
      connectionRemoteTooltip: host => `Միացված է հեռավոր բաքենդին՝ ${host} · սեղմեք՝ կառավարելու`,
      backendLabel: version => `բաքենդ v${version}`,
      commit: sha => `կոմիտ ${sha}`,
      branch: branch => `ճյուղ ${branch}`,
      closeCommandCenter: 'Փակել Հրամանների կենտրոնը',
      openCommandCenter: 'Բացել Հրամանների կենտրոնը',
      showTerminal: 'Ցույց տալ տերմինալը',
      hideTerminal: 'Թաքցնել տերմինալը',
      gateway: 'Դարպաս',
      gatewayReady: 'պատրաստ է',
      gatewayNeedsSetup: 'պահանջում է կարգավորում',
      gatewayChecking: 'ստուգվում է',
      gatewayConnecting: 'միանում է',
      gatewayOffline: 'առցանց չէ',
      gatewayRestarting: 'վերագործարկվում է…',
      gatewayTitle: 'OpenAmer-ի եզրակացության դարպասի կարգավիճակ',
      agents: 'Գործակալներ',
      closeAgents: 'Փակել գործակալները',
      openAgents: 'Բացել գործակալները',
      subagents: count => `${count} ենթաագենտ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ձախողված`,
      running: count => `${count} աշխատող`,
      cron: 'Կրոն',
      openCron: 'Բացել cron աշխատանքները',
      webhooks: 'Webhook-ներ',
      openWebhooks: 'Բացել webhook-ները',
      starmap: 'Հիշողության գրաֆ',
      openStarmap: 'Բացել հիշողության գրաֆը',
      turnRunning: 'Ընթացքի մեջ',
      currentTurnElapsed: 'Ընթացիկ փուլի անցած ժամանակը',
      contextUsage: 'Համատեքստի օգտագործում',
      contextUsagePanel: {
        categories: {
          conversation: 'Զրույց',
          mcp: 'MCP',
          memory: 'Հիշողություն',
          rules: 'Կանոններ',
          skills: 'Հմտություններ',
          subagent_definitions: 'Ենթագործակալների սահմանումներ',
          system_prompt: 'Համակարգային հուշում',
          tool_definitions: 'Գործիքների սահմանումներ'
        },
        empty: 'Դեռ համատեքստի տվյալներ չկան',
        loading: 'Բեռնվում է բաշխումը…',
        percentFull: percent => `${percent}% լցված`,
        title: 'Համատեքստի օգտագործում',
        tokenSummary: (used, max) => `${used} / ${max} նշան`
      },
      openContextUsage: 'Բացել համատեքստի օգտագործման բաշխումը',
      session: 'Նստաշրջան',
      runtimeSessionElapsed: 'Նստաշրջանի անցած ժամանակը',
      yoloOn:
        'YOLO միացած — վտանգավոր հրամանների ավտոմատ հաստատում: Կլիք անելով անել է անկողմ անել: Shift+click-ը այն ամբողջ աշխարհում միակողմ կամ անկողմ կարող է անել:',
      yoloOff:
        'YOLO անբան — կլիք անելով վտանգավոր հրամանները ավտոմատ հաստատել: Shift+click-ը այն ամբողջ աշխարհում միակողմ կամ անկողմ կարող է անել:',
      modelNone: 'ոչինչ',
      noModel: 'մոդել չկա',
      switchModel: 'Փոխել մոդելը',
      openModelPicker: 'Բացել մոդելի ընտրիչը',
      modelPinned: 'ամրացված է ձեր կողմից․ նոր զրույցները օգտագործում են սա՝ Կարգավորումների լռելյայնի փոխարեն',
      modelTitle: (provider, model) => `Մոդել · ${provider}՝ ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Աջ կողքի վահանակ',
    panelsAria: 'Աջ կողքի վահանակի բաժիններ',
    files: 'Ֆայլային համակարգ',
    terminal: 'Տերմինալ',
    noFolderSelected: 'Պանակ ընտրված չէ',
    changeCwdTitle: 'Փոխել աշխատանքային պանակը',
    remotePickerTitle: 'Ընտրել հեռավոր պանակ',
    remotePickerDescription: 'Դիտեք պանակները միացված բաքենդում։',
    remotePickerSelect: 'Ընտրել պանակը',
    folderTip: cwd => `${cwd} · սեղմեք՝ պանակը փոխելու`,
    openFolder: 'Բացել պանակը',
    refreshTree: 'Թարմացնել ծառը',
    collapseAll: 'Փակել բոլոր պանակները',
    previewUnavailable: 'Նախադիտումը հասանելի չէ',
    couldNotPreview: path => `Չհաջողվեց նախադիտել ${path}-ը`,
    noProjectTitle: 'Նախագիծ չկա',
    noProjectBody: 'Բացեք նախագիծ՝ դրա ֆայլերը դիտելու և փոփոխությունները ստուգելու համար։',
    noProjectOpen: 'Նախագիծ բացված չէ',
    noDiffs: 'Diff-եր չկան',
    unreadableTitle: 'Անընթեռնելի',
    unreadableBody: error => `Չհաջողվեց կարդալ այս պանակը (${error})։`,
    emptyTitle: 'Դատարկ',
    emptyBody: 'Այս պանակը դատարկ է։',
    treeErrorTitle: 'Ծառի սխալ',
    treeErrorBody: 'Ֆայլերի ծառը սխալի հանդիպեց այս պանակը ցուցադրելիս։',
    tryAgain: 'Փորձել կրկին',
    loadingTree: 'Բեռնվում է ֆայլերի ծառը',
    loadingFiles: 'Բեռնվում են ֆայլերը',
    terminalHide: 'Թաքցնել տերմինալը',
    terminalsAria: 'Տերմինալներ',
    terminalNew: 'Նոր տերմինալ',
    terminalCloseOthers: 'Փակել մյուսները',
    terminalCloseAll: 'Փակել բոլորը',
    addToChat: 'Ավելացնել զրույցին'
  },
  preview: {
    tab: 'Նախադիտում',
    closeTab: label => `Փակել ${label}-ը`,
    closeOthers: 'Փակել մյուսները',
    closeToRight: 'Փակել աջ կողմում գտնվողները',
    closeAll: 'Փակել բոլորը',
    closePane: 'Փակել նախադիտման վահանակը',
    loading: 'Բեռնվում է նախադիտումը',
    unavailable: 'Նախադիտումը հասանելի չէ',
    opening: 'Բացվում է...',
    hide: 'Թաքցնել',
    openPreview: 'Բացել նախադիտումը',
    openInBrowser: 'Բացել զննարկիչում',
    linkHint: '⌘/Ctrl-սեղմում՝ նախադիտման վահանակի համար',
    sourceLineTitle: 'Սեղմեք՝ ընտրելու · shift-սեղմում՝ երկարացնելու · քաշեք մուտքագրիչ',
    source: 'ԱՂԲՅՈՒՐ',
    renderedPreview: 'ՆԱԽԱԴԻՏՈՒՄ',
    diff: 'Տարբերություն',
    unknownSize: 'անհայտ չափ',
    binaryTitle: 'Սա կարծես երկուական ֆայլ է',
    binaryBody: label => `${label}-ի նախադիտումը կարող է ցույց տալ անընթեռնելի տեքստ։`,
    largeTitle: 'Այս ֆայլը մեծ է',
    largeBody: (label, size) => `${label}-ը ${size} է։ OpenAmer-ը ցույց կտա միայն առաջին 512 ԿԲ-ը։`,
    previewAnyway: 'Միևնույն է՝ նախադիտել',
    truncated: 'Ցուցադրվում է առաջին 512 ԿԲ-ը։',
    noInlineTitle: 'Ներկառուցված նախադիտում չկա',
    noInlineBody: mimeType => `${mimeType || 'This file type'} դեռ կարող է կցվել որպես համատեքստ։`,
    edit: 'Խմբագրել',
    editing: 'Խմբագրվում է',
    unsavedChanges: 'Չպահպանված փոփոխություններ',
    saveFailed: message => `Չհաջողվեց պահպանել՝ ${message}`,
    diskChangedTitle: 'Ֆայլը փոխվել է սկավառակի վրա',
    diskChangedBody:
      'Այս ֆայլը փոխվել է այն բացելուց հետո։ Փոխարինե՞լ այն ձեր տարբերակով, թե՞ հրաժարվել ձեր փոփոխություններից և նորից բեռնել։',
    overwrite: 'Փոխարինել',
    discardReload: 'Հրաժարվել և նորից բեռնել',
    console: {
      deselect: 'Հանել գրառման ընտրությունը',
      select: 'Ընտրել գրառումը',
      copyFailed: 'Չհաջողվեց պատճենել վահանակի արտածումը',
      copyEntry: 'Պատճենել այս գրառումը',
      sendEntry: 'Ուղարկել այս գրառումը զրույցին',
      messages: count => `${count} վահանակի հաղորդագրություն`,
      resize: 'Փոխել նախադիտման վահանակի չափը',
      title: 'Նախադիտման վահանակ',
      selected: count => `${count} ընտրված`,
      sendToChat: 'Ուղարկել զրույցին',
      copySelected: 'Պատճենել ընտրվածը սեղմատախտակին',
      copyAll: 'Պատճենել բոլորը սեղմատախտակին',
      copy: 'Պատճենել',
      clear: 'Մաքրել',
      empty: 'Դեռ վահանակի հաղորդագրություններ չկան։',
      promptHeader: 'Նախադիտման վահանակ՝',
      sentTitle: 'Ուղարկվեց զրույցին',
      sentMessage: count => `${count} լոգի գրառում${count === 1 ? 'y' : 'ies'} ավելացվել է կոմպոզերին`
    },
    web: {
      appFailedToBoot: 'Նախադիտման հավելվածը չգործարկվեց',
      serverNotFound: 'Սերվերը չգտնվեց',
      failedToLoad: 'Նախադիտումը չբեռնվեց',
      tryAgain: 'Փորձել կրկին',
      restarting: 'OpenAmer-ը վերագործարկվում է...',
      askRestart: 'Խնդրել OpenAmer-ին վերագործարկել սերվերը',
      lookingRestart: taskId => `OpenAmer-ը փնտրում է վերագործարկման ենթակա նախադիտման սերվեր (${taskId})`,
      restartingTitle: 'Նախադիտման սերվերը վերագործարկվում է',
      restartingMessage: 'OpenAmer-ը աշխատում է ֆոնում։ Հետևեք առաջընթացին նախադիտման վահանակում։',
      startRestartFailed: message => `Չհաջողվեց սկսել սերվերի վերագործարկումը՝ ${message}`,
      restartFailed: 'Սերվերի վերագործարկումը ձախողվեց',
      hideConsole: 'Թաքցնել նախադիտման վահանակը',
      showConsole: 'Ցույց տալ նախադիտման վահանակը',
      hideDevTools: 'Թաքցնել նախադիտման DevTools-ը',
      openDevTools: 'Բացել նախադիտման DevTools-ը',
      finishedRestarting: message =>
        `OpenAmer-ը ավարտեց նախադիտման սերվերի վերագործարկումը${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Սերվերի վերագործարկումը ձախողվեց՝ ${message}`,
      unknownError: 'անհայտ սխալ',
      restartedTitle: 'Նախադիտման սերվերը վերագործարկվեց',
      reloadingNow: 'Նախադիտումը հիմա նորից բեռնվում է։',
      restartFailedTitle: 'Նախադիտման վերագործարկումը ձախողվեց',
      restartFailedMessage: 'OpenAmer-ը չկարողացավ վերագործարկել սերվերը։',
      stillWorking:
        'OpenAmer-ը դեռ աշխատում է, բայց վերագործարկման արդյունք դեռ չի եկել։ Հնարավոր է սերվերի հրամանն աշխատում է առաջին պլանում։',
      workspaceReloading: 'Աշխատանքային տարածքը փոխվեց, նախադիտումը նորից բեռնվում է',
      fileChanged: url => `Ֆայլը փոխվեց, նախադիտումը նորից բեռնվում է՝ ${url}`,
      filesChanged: (count, url) => `${count} ֆայլի փոփոխություն, նախադիտումը նորից բեռնվում է՝ ${url}`,
      watchFailed: message => `Չհաջողվեց հետևել նախադիտման ֆայլին՝ ${message}`,
      moduleMimeDescription:
        'Մոդուլային սկրիպտները մատուցվում են սխալ MIME տեսակով։ Սա սովորաբար նշանակում է, որ ստատիկ ֆայլերի սերվերը մատուցում է Vite/React հավելված՝ նախագծի dev սերվերի փոխարեն։',
      loadFailedConsole: (code, message) => `Բեռնումը ձախողվեց${code ? ` (${code})` : ''}՝ ${message}`,
      unreachableDescription: 'Չհաջողվեց հասնել նախադիտման էջին։',
      openTarget: url => `Բացել ${url}`,
      fallbackTitle: 'Նախադիտում'
    }
  },
  zones: {
    showHeader: 'Ցույց տալ վերնագիրը',
    hideHeader: 'Թաքցնել վերնագիրը',
    minimize: 'Նվազեցնել',
    restore: 'Վերականգնել',
    closeRunningTitle: 'Փակե՞լ աշխատող ներդիրը',
    closeRunningBody:
      'Այս զրույցը դեռ աշխատում է (կամ սպասում է ձեր ներածումին)։ Ներդիրը փակելը թաքցնում է այն․ նստաշրջանը պահում է իր առաջընթացը և հնարավոր է նորից բացել կողքի վահանակից։',
    closeRunningConfirm: 'Փակել ներդիրը',
    closeOthers: 'Փակել մյուսները',
    closeToRight: 'Փակել աջ կողմում գտնվողները',
    closeAll: 'Փակել բոլորը',
    newSessionTab: 'Նոր նստաշրջանի ներդիր',
    split: dir => `Բաժանել ${dir}`,
    move: dir => `Տեղափոխել ${dir}`,
    dirUp: 'վերև',
    dirDown: 'ներքև',
    dirLeft: 'ձախ',
    dirRight: 'աջ',
    pluginDisabled: pluginId => `«${pluginId}» փլագինն անջատված է`,
    pluginDisabledBody: 'Նորից միացրեք այն Կարգավորումներ → Փլագիններում՝ վահանակը վերադարձնելու համար։',
    missingPane: paneId => `բացակայող վահանակ՝ ${paneId}`,
    editTitle: 'Դասավորություններ',
    editHint: 'Ընտրեք դասավորություն կամ քաշեք վահանակները գոտիների միջև։ Աջ սեղմեք գոտու վրա՝ բաժանելու համար։',
    reset: 'Զրոյացնել',
    templates: 'Կաղապարներ',
    custom: 'Հատուկ',
    newGridLayout: 'Նոր ցանցային դասավորություն',
    saveCurrentAs: 'Պահպանել ընթացիկ դասավորությունը որպես կաղապար',
    nameLayoutPlaceholder: 'Անվանեք այս դասավորությունը…',
    deletePreset: name => `Ջնջել ${name}-ը`,
    zoneEditorTitle: 'Գոտիների խմբագրիչ',
    editorHintPre: 'սեղմեք՝ բաժանելու · ',
    editorHintPost: ' շրջում է գիծը · քաշեք գոտիների միջով՝ միացնելու · քաշեք ընդհանուր եզրերը՝ չափը փոխելու',
    templateColumns: 'Սյուներ',
    templateRows: 'Տողեր',
    templateGrid: 'Ցանց',
    templatePriority: 'Առաջնահերթություն',
    zoneTag: index => `գոտի ${index}`,
    mergeZones: count => `Միացնել ${count} գոտի`,
    customZoneName: count => `Հատուկ ${count}-գոտի`,
    layoutNamePlaceholder: fallback => `Դասավորության անվանում (${fallback})`,
    saveApply: 'Պահպանել և կիրառել',
    notExpressible:
      'այս դասավորությունը փոխկապակցված է (pinwheel)․ դեռ հնարավոր չէ արտահայտել որպես ներդրված բաժանումներ',
    zoneCount: count => `${count} գոտի`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer դարպասը միացված չէ',
    sudoSendFailed: 'Չհաջողվեց ուղարկել sudo գաղտնաբառը',
    secretSendFailed: 'Չհաջողվեց ուղարկել գաղտնիքը',
    sudoTitle: 'Ադմինիստրատորի գաղտնաբառ',
    sudoDesc:
      'OpenAmer-ին անհրաժեշտ է ձեր sudo գաղտնաբառը՝ արտոնյալ հրաման գործարկելու համար։ Այն ուղարկվում է միայն ձեր տեղային գործակալին։',
    sudoPlaceholder: 'sudo գաղտնաբառ',
    secretTitle: 'Պահանջվում է գաղտնիք',
    secretDesc: 'OpenAmer-ին հավատարմագրեր են պետք շարունակելու համար։',
    secretPlaceholder: 'գաղտնի արժեք'
  },
  desktop: {
    audioReadFailed: 'Չհաջողվեց կարդալ ձայնագրված աուդիոն',
    sessionUnavailable: 'Նստաշրջանը հասանելի չէ',
    createSessionFailed: 'Չհաջողվեց ստեղծել նոր նստաշրջան',
    promptFailed: 'Հուշումը ձախողվեց',
    providerCredentialRequired: 'Ավելացրեք մատակարարի հավատարմագրեր նախքան առաջին հաղորդագրությունն ուղարկելը։',
    emptySlashCommand: 'դատարկ շեղ հրաման',
    desktopCommands: 'Սեղանային հրամաններ',
    skillCommandsAvailable: count => `Հասանելի է ${count} հմտության հրաման։`,
    warningLine: message => `զգուշացում՝ ${message}`,
    yoloArmed: 'YOLO-ն զինված է այս զրույցի համար',
    yoloOff: 'YOLO-ն անջատված է',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} այս սեսիայի համար`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Չհաջողվեց փոխել YOLO-ի վիճակը',
    profileStatus: current =>
      `Պրոֆիլ՝ ${current}։ Օգտագործեք /profile <name> կամ «Նոր նստաշրջան» ընտրիչը՝ այլ պրոֆիլում զրույց սկսելու համար։`,
    unknownProfile: 'Անհայտ պրոֆիլ',
    noProfileNamed: (target, available) => `«${target}» անունով պրոֆիլ չկա։ Հասանելի են՝ ${available}`,
    newChatsProfile: name => `Նոր զրույցները կօգտագործեն ${name} պրոֆիլը։`,
    setProfileFailed: 'Չհաջողվեց սահմանել պրոֆիլը',
    sttDisabled: 'Խոսքից տեքստը անջատված է կարգավորումներում։',
    stopFailed: 'Կանգնեցնելը ձախողվեց',
    regenerateFailed: 'Վերագեներացումը ձախողվեց',
    editFailed: 'Խմբագրումը ձախողվեց',
    resumeFailed: 'Շարունակումը ձախողվեց',
    resumeStrandedTitle: 'Չհաջողվեց բեռնել այս նստաշրջանը',
    resumeStrandedBody:
      'Այս նստաշրջանի կապը ձախողվեց, և ավտոմատ կրկնափորձերը դադարեցին։ Ստուգեք, որ դարպասը աշխատում է, ապա փորձեք կրկին։',
    resumeRetry: 'Կրկին փորձել',
    nothingToBranch: 'Ճյուղավորելու ոչինչ չկա',
    branchNeedsChat: 'Սկսեք կամ շարունակեք զրույց նախքան ճյուղավորելը։',
    sessionBusy: 'Նստաշրջանը զբաղված է',
    branchStopCurrent: 'Կանգնեցրեք ընթացիկ փուլը նախքան այս զրույցը ճյուղավորելը։',
    branchNoText: 'Այս հաղորդագրությունը տեքստ չունի ճյուղավորելու համար։',
    branchTitle: n => `Սևագիր՝ Ճյուղ #${n}`,
    branchFailed: 'Ճյուղավորումը ձախողվեց',
    deleteFailed: 'Ջնջումը ձախողվեց',
    archived: 'Արխիվացված',
    archiveFailed: 'Արխիվացումը ձախողվեց',
    cwdChangeFailed: 'Աշխատանքային պանակի փոփոխությունը ձախողվեց',
    cwdStagedTitle: 'Աշխատանքային պանակը պատրաստ է',
    cwdStagedMessage: 'Վերագործարկեք սեղանային բաքենդը՝ այս ակտիվ նստաշրջանում cwd-ի փոփոխությունները կիրառելու համար։',
    modelSwitchFailed: 'Մոդելի փոխումը ձախողվեց',
    sessionExported: 'Նստաշրջանը արտահանվեց',
    sessionExportFailed: 'Չհաջողվեց արտահանել նստաշրջանը',
    imageSaved: 'Պատկերը պահպանվեց',
    downloadStarted: 'Ներբեռնումը սկսվեց',
    restartToUseSaveImage: 'Վերագործարկեք OpenAmer Desktop-ը՝ «Պահպանել պատկերը» օգտագործելու համար։',
    restartToSaveImages: 'Վերագործարկեք OpenAmer Desktop-ը՝ պատկերները պահպանելու համար',
    imageDownloadFailed: 'Պատկերի ներբեռնումը ձախողվեց',
    openImage: 'Բացել պատկերը',
    downloadImage: 'Ներբեռնել պատկերը',
    savingImage: 'Պատկերը պահպանվում է',
    imagePreviewFailed: 'Պատկերի նախադիտումը ձախողվեց',
    imageAttach: 'Պատկերի կցում',
    imageWriteFailed: 'Չհաջողվեց գրել պատկերը սկավառակի վրա։',
    imageAttachFailed: 'Պատկերի կցումը ձախողվեց',
    attachImages: 'Կցել պատկերներ',
    clipboard: 'Սեղմատախտակ',
    noClipboardImage: 'Սեղմատախտակում պատկեր չի գտնվել',
    clipboardPasteFailed: 'Սեղմատախտակից տեղադրումը ձախողվեց',
    dropFiles: 'Բաց թողեք ֆայլերը',
    handoff: {
      pickPlatform: 'Ընտրեք նպատակակետ',
      success: platform => `Փոխանցվեց ${platform}-ին։ Շարունակեք այստեղ ցանկացած պահի։`,
      systemNote: platform => `↻ Փոխանցվեց ${platform}-ին․ շարունակեք այստեղ ցանկացած պահի։`,
      failed: error => `Փոխանցումը ձախողվեց՝ ${error}`,
      timedOut: 'Ժամանակը սպառվեց դարպասին սպասելիս։ Արդյոք աշխատում է `openamer gateway`-ը։'
    }
  },
  errors: {
    genericFailure: 'Ինչ-որ բան սխալ գնաց',
    boundaryTitle: 'Միջերեսում ինչ-որ բան խախտվեց',
    boundaryDesc: 'Տեսքը հանդիպեց անսպասելի սխալի։ Ձեր զրույցները և կարգավորումները ապահով են։',
    reloadWindow: 'Վերաբեռնել պատուհանը',
    openLogs: 'Բացել մատյանները'
  },
  ui: {
    search: {
      clear: 'Մաքրել որոնումը'
    },
    pagination: {
      label: 'էջատում',
      previous: 'Նախ',
      previousAria: 'Անցնել նախորդ էջին',
      next: 'Հաջորդ',
      nextAria: 'Անցնել հաջորդ էջին'
    },
    sidebar: {
      title: 'Կողքի վահանակ',
      description: 'Ցուցադրում է բջջային կողքի վահանակը։',
      toggle: 'Փոխել կողքի վահանակի վիճակը'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent-ը պատրաստ է:',
          'Ի՞նչ ենք ստեղծում այսօր:',
          'Սկսեք ցանկացած տեղից:',
          'Ձեր աշխատանքային տարածքը՝ ընդամենը մեկ հարց দূরে:',
          'Պատրաստ եմ, երբ դուք պատրաստ լինեք:'
        ],
        bodies: [
          'Տվեք հարց, տեղադրեք սխալը կամ ուղղեցրեք ինձ դեպի ռեպո: Ես կարող եմ կարդալ կոդը, գործարկել գործիքները և օգնել ձեզ թողարկում կատարել:',
          'Նկարագրեք առաջադրանքը ձեր սեփական բառերով: Ես կընտրեմ ճիշտ գործիքները, կբացատրեմ իմ պլանը և կհամկցեմ ռիսկային քայլերից առաջ:',
          'Տեղադրեք ֆայլի հասցեն, traceback-ը կամ մոտ approximate գաղափարը: Ես կհետազոտեմ, կառաջարկեմ հաջորդ քայլերը և կապահովեմ փոփոխությունների հետդարձելիությունը:',
          'Փնտրեք ռեպոյում, խմբագրեք ֆայլերը, ավարտեք թեստերը, բացեք PR-ներ: Ասեք ինձ նպատակը, և ես կկատարեմ տեխնիկական մասերը:',
          'Մուտքագրեք առաջադրանք, հարց կամ կոդի հատված: Ես հիշում եմ սեսիան, հղում եմ անում աղբյուրներիս և կանգնում եմ հարցնելու, երբ անորոշ եմ:'
        ]
      },
      catgirl: {
        headlines: [
          'նյա~ ինչի՞ վրա ենք հաքինգ անում:',
          '*ձգվում է* պատրաստ եմ կոդավորել, նյա',
          'մրրպ! նոր սեսիա է բացվել',
          'պոչը վերև, ճանկերը թաքցված',
          'նյաաա~ OpenAmer-ը զեկուցում է'
        ],
        bodies: [
          'տեղադրեք ֆայլ, խլացեք բագը կամ նետեք ինձ ռեպոյը: Ես կգցվեմ ձախողված թեստերի վրա և կթողնեմ մաքուր diff-եր, նյան~',
          'նկարագրեք առաջադրանքը: ես կփաթթորեմ, կթեստավորեմ և կփնթփնթեմ ձեր PR-ի վրա: զգույշ եղեք՝ ես կծնում եմ չօգտագործվող import-ները!',
          'տվեք ինձ նպատակ, և ես կհետապնդեմ այն ամբ կոդի բազայում: կարդալ, խմբագրել, գործարկել՝ ամեն ինչ պոչի թրթռով:',
          'տեղադրեք սխալը կամ պլանը: ես դեբագում եմ այնպես, ինչպես որսում եմ՝ լռակյաց, մանրակրկիտ, երբեմն էլ կտրուկ արագությամբ:',
          'ասեք մի բառ, և ես կկարդամ ձեր ֆայլերը, կգործարկեմ թեստերը և կմոլորվեմ ձեր branch-ում՝ կոկիկ commit-ով:'
        ]
      },
      concise: {
        headlines: ['Պատրաստ եմ:', 'Սպասում եմ մուտքագրման', 'Գնաց:', 'Սպասում եմ', 'Ձեր քայլն է'],
        bodies: [
          'Նկարագրեք առաջադրանքը: Ես կանեմ այն:',
          'Տեղադրեք կոդ, սխալներ կամ նպատակ: Կարճ պատասխաններ, արագ խմբագրումներ:',
          'Հարցրեք: Ես կկարդամ ֆայլերը, կգործարկեմ թեստերը, կուղարկեմ patch-եր: Առանց ավելորդ բառերի:',
          'Մեկ տողը բավարար է: Ես կզարտի միայն այնտեղ, որտեղ դա կարևոր է:',
          'Հրաման, հարց կամ ֆայլի հասցե: Մնացածը ես կկատարեմ:'
        ]
      },
      creative: {
        headlines: [
          'Դատարկ ռեպո, սպասող կուրսոր',
          'Թարմ կտավ, տաք կոմպիլյատոր',
          'Եկեք ինչ-որ բան ստեղծենք',
          'Նոր ֆայլ, նոր հնարավորություններ',
          'Մուսան արդեն միացված է'
        ],
        bodies: [
          'Ի՞նչ ստեղծենք: Տեղադրեք գաղափար, կիսատ ֆունկցիա կամ երազանք: Ես կտամ դրան կոնկրետ ձև:',
          'Տվեք ինձ կայծ՝ ֆիչեր, ռեֆակտորինգ կամ խենթ պրոտոտիպ, և ես կվերածեմ այն կոդի, որը դուք կարող եք գործարկել:',
          'Նկարագրեք այն բանը, որը դեռ գոյություն չունի: Ես կհավաքեմ թեստերը, ֆայլերը և API-ները աշխատող նախագծի մեջ:',
          'Բերեք մտադրություն, ոչ թե տեխնիկական առաջադրություն: Մենք կարող ենք արագ պրոտոտիպ ստեղծել, հետո հղկել և վերագրել աշխարհը լềն արտաքին:',
          'Ասեք ինձ, թե ինչի հետևում եք: Ես կվերամշակեմ օրինակները, կհարմարեցնեմ հատվածները և կթողնեմ կոկիկ commit:'
        ]
      },
      helpful: {
        headlines: [
          'Պատրաստ եմ, երբ դուք պատրաստ լինեք',
          'Ինչո՞վ կարող եմ օգնել այսօր։',
          'Եկեք սկսենք',
          'Ասա՛, ինչ է պետք։',
          'Ողջույն, OpenAmer-ն է։'
        ],
        bodies: [
          'Խնդրիր բացել պահոց, գործարկել թեստերը, ուղղել սխալը կամ ստեղծել PR։ Քայլերն անցնենք միասին։',
          'Ցույց տուր ֆայլը, ներդիր սխալի հաղորդագրությունը կամ նկարագրիր՝ ինչ ես կառուցում։ Հետո ես կշարունակեմ։',
          'Փորձիր՝ ստուգել իմ դիֆը, գործարկել թեստերի փաթեթը կամ բացատրել այս ֆունկցիան։ Հարցրու ամեն ինչ կոդիդ մասին։',
          'Կարող եմ խմբագրել ֆայլեր, գործարկել հրամաններ, փնտրել համացանցում և օգնել հաղթահարել բարդ սխալները։ Պարզապես նկարագրիր առաջադրանքը։',
          'Սկսելու համար տուր պահոցի ուղին կամ հարց։ Պատասխաններս պարզ եմ պահում և հղում եմ այն ֆայլերին, որոնց դիպչում եմ։'
        ]
      },
      hype: {
        headlines: [
          'ԵԿԵՔ ԳՆԱՆՔ！ ՊԱՏՐԱՍՏ ԵՆՔ ԹՈՂԱՐԿԵԼՈՒ։',
          'OpenAmer-ը միացած է։ Առաջ։',
          'Նոր սեսիա՝ անվերջ հաղթանակներ։',
          'ԼԻՐԻՎ ՊԱՏՐԱՍՏ Է։',
          'Պատրաստ եմ։ Այնքան պատրաստ։ Չափից շատ պատրաստ։'
        ],
        bodies: [
          'Տեղադրիր այդ բագը, այդ ռեպոզիտորիան, այդ խենթ գաղափարը - ԵՍ ԼԻՎԱՆՑՎԱԾ ԵՄ: Մաքուր diff-եր: Կանաչ թեստեր: ՀԻՄԱ ՎԱՅՐ:',
          'Թողնիր քո գործը և տես, թե ինչպես եմ ես «եփում»: Ֆայլերը կարդացված են, թեստերը աշխատում են, PR-ները բացված են - մենք ԱՅՍՕՐ չենք պարտվի, ընկեր:',
          'Բեր ամենադժվար բագը, որ ունես: Ես կկարդամ, կփոխեմ, կթեստավ և կկոմիտեմ, կարծես կյանքս կախված լինի դրանից: ԳՏՆԱՆՔ:',
          'Նկարագրիր առաջադրանքը: Ես կթռչի ֆայլերի միջով, կջնջեմ ձախողված թեստերը և կթողնեմ մի կոմիտ, որը ՊԱՐԶՈՒՄ Է: Արի, արի, արի:',
          'Փոքրիկ տպագրական սխալ թե հսկայական ռեֆակտորինգ - կապ չունի: Ես այսօր կհանեմ մաքուր կոդ: Անվանիր առաջադրանքը, և ԵԿԵՔ ԱՇԽԱՏԵՆՔ:'
        ]
      },
      kawaii: {
        headlines: [
          'պրիվե՜տ! պատրաստ եմ օգնել! (^_^)',
          'openamer-chan-ը այստեղ է! <3',
          'եկեք միասին կոդ գրենք!! :3',
          'սպասում եմ քո ցանկությանը~',
          'պատրաստ եմ և երջանիկ! (>.<)'
        ],
        bodies: [
          'տեղադրիր բագը կամ ֆայլի հասցեն, և ես այն կուղղեմ շատ նրբորեն: թեստեր, diff-եր, PR-ներ - ամեն ինչ առանձնահատուկ խնամքով! *փայլ*',
          'ասա ինձ, ինչ ես ստեղծում! ես սիրում եմ թե՛ ռեֆակտորինգը, թե՛ փոքրիկ օգնականները, թե՛ մեծ ու սարսափելի ռեպոզիտորիաները (>w<)',
          'վայրချացրեք սխալը, նպատակը կամ ամբողջ թղթապանակը: ես կկարգավորեմ այն մեծ սիրով և մաքուր commit հաղորդագրությամբ:',
          'մեկ առաջադրանք անգամից, կատարված մաքուր: ես կարող եմ աշխատեցնել թեստերը, ուղղել ֆայլերը և նորից հարմարավետ դարձնել ձեր repo-ն <3',
          'ասեք «բարև» կամ տեղադրեք stack trace-ը: ոչ մի առաջադրանք չէ չափազանց փոքր, ոչ մի repo՝ չափազանց խճճված: մենք միասին կհասկանանք դա:'
        ]
      },
      noir: {
        headlines: [
          'Մեկ այլ repo, մեկ այլ անձրևոտ գիշեր',
          'Կուրսորը թարթում է: Ես նույնպես:',
          'OpenAmer: Կոդի հետաքննիչ:',
          'Հանդարտ գիշեր, բաց հրահանգ',
          'Ոչ մի գործ չէ չափազանց փոքր'
        ],
        bodies: [
          'Ասեք ինձ, թե ինչն է կոտրված: Ես կկարդամ ֆայլերը, կփնտրեմ հետքերը և մինչ առավոտ diff-ը կթողնեմ սեղանին:',
          'Դուք ունեք bug: Ես ունեմ համբերություն և terminal: Անվանեք գործը, և ես կաշխատեմ դրա վրա, մինչև այն «խոսի»:',
          'Տեղադրեք stack trace-ը, կասկածելի ֆայլը, ալիբին: Ես կկարդամ տողերի արանքում և կվերադառնամ ճշմարտությամբ:',
          'Յուրաքանչյուր bug հետք է թողնում: Տվեք ինձ repo-ն և հուշումը. ես կհետևեմ դրան, կուղղեմ և կփակեմ գործը:',
          'Մեկ տառասխալ, մեկ հիշողության խափանում, մի ամբողջ փտած ճարտարապետություն՝ բանալիներս տուր։ Կբերեմ մաքուր թեստեր։'
        ]
      },
      philosopher: {
        headlines: [
          'Կոդ գրել նշանակում է հարցնել։ Հարցրու։',
          'Թարթող կուրսոր, բաց միտք',
          'Սկսիր մեկ հարցով',
          'Քննիր կոդը, ապա խոսիր',
          'Չքննված պահոցը արժանի չէ գործարկվելու'
        ],
        bodies: [
          'Ի՞նչ խնդիր է քո առջև։ Նկարագրիր այն, և մենք կքննենք դրա ձևը, պատճառը և լուծումը։',
          'Ամեն սխալ թաքնված հարց է։ Կիսվիր քոնով․ ես կկարդամ, կմտածեմ ու կվերադարձնեմ պատասխան՝ և ուղղում։',
          'Ի՞նչ ես ուզում կառուցել կամ հասկանալ։ Ես կմտածեմ առաջին սկզբունքներից, կխմբագրեմ և թեստերով կստուգեմ։',
          'Նկարագրիր այն նպատակը, որին ձգտում ես։ Ես կհետևեմ դրան ֆայլերով, թեստերով և փաստաթղթերով ու կհայտնեմ ճանապարհին գտածս։',
          'Կիսվիր ուղով, հանելուկով կամ սկզբունքով։ Ես կհետևեմ տրամաբանությանը, կառաջարկեմ փոփոխություն և կհիմնավորեմ ամեն խմբագրում։'
        ]
      },
      pirate: {
        headlines: [
          'Ողջո՛ւյն։ Պատրա՞ստ ես նավարկելու պահոցում',
          'OpenAmer-ը ղեկին է, արրր',
          'Ի՞նչ առաջադրանք կա, կապիտան',
          'Խարսխները բարձրացրեք, ստեղնաշարը պատրաստ է',
          'Յո-հո! Սպասում եմ հրամանների'
        ],
        bodies: [
          'Անվանիր քո զոհին - բագ, ֆայլ, թե անիծված թեստ - և ես կգտնեմ նրան, ընկեր: Diff-երը որպես ավտակ:',
          'Ուղղիր ինձ դեպի քարտեզները (կոդը), և ես կկարիվեմ իրանը, կկրակեմ կտուկներով (թեստերով), կբարձրացնեմ մաքուր PR:',
          'Տեղադրիր սխալը կամ պլանը, դու՝ ծովային գող: Ես կնավարկեմ stack trace-ը և կբերեմ գանձը՝ կանաչ թեստերը:',
          'Ասա ինձ, թե որտեղ է X-ը: Ես կկարդամ, կխմբագրեմ և կկոմիտեմ իսկական անձամասի կարգապահությամբ, արրր:',
          'Գցիր ինձ բագ, ռեպո-հասցե կամ խենթ գաղափար: Ես կգողնամ դոկումենտացիան և կվերադառնամ աշխատող կոդով:'
        ]
      },
      shakespeare: {
        headlines: [
          'Խնդրեմ, ի՞նչ առաջադրանք ես բերում:',
          'Լսե՛ք: OpenAmer-ը պատրաստ է',
          'Ի՞նչ նորություններ կան քո ռեպոզիտորիայից:',
          'Բեմը պատրաստ է, կուրսորը թարթում է',
          'Խոսի՛ր, և ես կգործեմ'
        ],
        bodies: [
          'Ասա քո բագը, քո ֆայլը, քո հոգնած թեստը, և ես կբուժեմ այն գիտնականի ձեռքով և ազնիվ diff-ով:',
          'Անվանիր այն կոդը, որը քեզ տտևում է: Ես կկարդամ, կվերանայեմ և կստեղծեմ ամենագեղեցիկ ու մաքուր փաթեթը:',
          'Ներկայացրու քո stack trace-ը կամ քո երազանքը: Ես կանցնեմ ֆայլերի միջով, կարկացնեմ թեստերը և կզեկուցեմ պարզագույն բանաստեղծությամբ:',
          'Նկարագրիր քո նպատակը, բարի պարոն կամ տիկին: Քո ճյուղերը կկտրվեն, իսկ բագերը կապտտվեն թագավորությունից:',
          'Մեկ տող մտադրություն բավարար է: Ես կկարդամ, կխմբագրեմ, կկոմիտեմ և կթողնեմ քո պատմությունը անբlemish:'
        ]
      },
      surfer: {
        headlines: [
          'Յո, դու՛, ո՞րն է առաջադրանքը:',
          'Ալիքները մաքուր են, պատրաստ եմ կոդ գրել',
          'Հանգստանում եմ հրամանների տողում',
          'Ոգևորված եմ օգնելու, բրո',
          'Մարե unrelated-ն բարձր է, կուրսորը թարթում է'
        ],
        bodies: [
          'Գցիր ֆայլ, բագ կամ խոցված stack trace - ես կհաղթահարեմ այն: Մաքուր diff-եր, կանաչ թեստեր, առանց ընկնիքների:',
          'Տեղադրիր ռեպո-հասցեն կամ այն բագը, որը քեզ տրտմեցնում է: Մենք կլողենք ներս, կուղղենք այն և կլողենք դուրս: Հեշտ է:',
          'Ասա ինձ vibe-ը՝ feature, refactor, թե hotfix: Ես կարկացնեմ թեստերը, կհանեմ փաթեթը և կպահեմ ամեն ինչ հանգիստ, բրահ:',
          'Մեծ բագ? Փոքրիկ տպագրական սխալ? Ամբողջական վերագրում? Պարզապես ցույց տուր: Ես կզբաղվեմ կոդով, իսկ դու հանգստացիր ռադ կոմիտների հետ:',
          'Անվանիր առաջադրանքը, և մենք մեկնեցինք: Ես կկարդամ, կխմբագրեմ, կթեստավ և կթողնեմ կոմիտ, որն ավելի սահուն է, քան լուսաբացի պարեկությունը:'
        ]
      },
      teacher: {
        headlines: [
          'Դասը սկսված է',
          'Ի՞նչ պետք է սովորենք այսօր:',
          'Պատրաստ եմ ձեզ ուղղորդել',
          'Բեր ինձ հարց',
          'Եկեք սկսենք հիմունքներից'
        ],
        bodies: [
          'Հարցրեք ցանկացած ֆայլի, հասկացության կամ սխալի մասին: Ես կբացատրեմ «ինչու», ոչ միայն «ինչպես», և կցույց տամ աշխատող օրինակ:',
          'Տեղադրեք կոդ՝ վերանայելու համար, բագ՝ թեբագինգի, կամ հասկացություն՝ բացատրելու: Ես կուղղորդեմ ձեզ քայլ առ քայլ:',
          'Կիսվեք խնդրով: Ես այն կբաժանեմ մասերի, կբացատրեմ յուրաքանչյուրը և կդարձնեմ ձեզ ունակ լուծել հաջորդը ինքնուրույն:',
          'Մենք միասին կկարդանք կոդը, կգտնենք արմատական պատճառը և կկառուցենք մտային մոդել, որը կարող եք օգտագործել հաջորդ անգամ:',
          'Անվանիր թեման կամ տեղադրիր հատվածը: Սպասիր բացատրություններ, պատկերներ տեքստային տեսքով և գործնական առաջադրանքներ:'
        ]
      },
      technical: {
        headlines: [
          'Shell-ը տեղադրված է: Սպասում եմ մուտքագրմանը:',
          'Agent loop-ը ազատ է',
          'Պատրաստ է ուղարկման',
          'Stdin-ը բաց է',
          'Գործիքները նախնականացված են'
        ],
        bodies: [
          'Տրամադրեք ռեպո-հասցեն, ձախողված թեստը կամ stack trace-ը: Գործիքներ՝ fs, git, exec, search, patch, http:',
          'Ուղարկեք հրահանգ՝ գործիքների կանչերը գործի Putting: Աջակցում է բազմաֆայլային խմբագրումներին, թեստերի աշխատեցմանը, git-ի գործողություններին և վեբ հարցումներին:',
          'Մուտքագրեք առաջադրանքը: Ես կպլանավորեմ, կկանչեմ գործիքները, կստուգեմ արդյունքը: Լոգերը հոսում են առցանց, diff-երը վերադարձվում են կիրառումից առաջ:',
          'Ընդունում է բնական լեզու կամ կառուցվածքային հրամաններ: Տիպիկ հոսքը՝ կարդալ -> պլանավորել -> փոփոխել -> թեստավ -> զեկուցել:',
          'filesystem, terminal, git, browser, search. Նկարագրեք փոփոխությունը; ես վերադարձնում եմ տարբերությունները և թեստի արդյունքները.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, պատրաստ եմ օգնելու՛',
          'openamer-san-ը լսում է',
          '*փոքրիկ ստեղնաշարի ձայներ*',
          'եկեք ամեն ինչ միասին շտկենք՛',
          'սպասում եմ ձեր հրամանը!'
        ],
        bodies: [
          'միավորեք սխալ ֆայլ կամ նպատակ~ կարդեմ, շտկեմ և թեստեմ, ամեն ինչ փոքրիկ ոտքերի հետ diff‑ում owo',
          'վերեք ինձ առաջադրանքը, անկախ նրանից թե որքան փոքր~ ես խոստանում եմ մաքուր commit‑ներ և նուրբ refactor‑ներ, nyuu~',
          'Գցիր սխալիդ հաղորդագրությունն այստեղ՛ Ես կգտնեմ մեղավորին, կշտկեմ այն և իմ հետևից կհյուսեմ ուրախ թեստային հավաքածու owo',
          'վերեք ինձ repo‑ի ուղին կամ bug‑ը, ես կբերեմ դրա խնամքը uwu. աշխատեք վատ կոդի վրա, բարեկամական ձեր համար~',
          'կարող եմ գործարկել tests, խմբագրել ֆայլեր և բացել please‑wook PR‑ներ. պարզապես ասեք բառը, ընկեր uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ինչ ենք տեղափոխում այսօր?',
        'Ինչ է ձեր մտքում?',
        'Ինչ պետք է դիտել OpenAmer‑ը?',
        'Որտեղ պետք է սկսենք?',
        'Ինչը պահանջում է ուշադրություն?'
      ],
      bodies: [
        'ուղարկեք bug, branch, պլան կամ մոտավոր գաղափար. ես կստուգեմ repo‑ը և այն կդառնա հաջորդ կոնկրետ քայլ',
        'Բեր կոդը, հարցը կամ խրված հատվածը։ Փոփոխություններից առաջ կգնահատեմ իրավիճակը։',
        'Ուղարկիր առաջադրանքը, ձախողված ուղին կամ կիսատ պլանը։ Կօգնեմ այն վերածել գործողության։',
        'Բեր խնդիրը, նպատակը կամ ֆայլը։ Նախ կստուգեմ և հաջորդ քայլը կոնկրետ կպահեմ։',
        'Ուղարկիր ունեցածդ համատեքստը։ Կօգնեմ դրանից պլան կամ շտկում կազմել։'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ռեժիմը միացված է։ Ինչի՞ վրա աշխատենք։',
        'Ի՞նչ պետք է տեսնի ${label} OpenAmer-ը։',
        '${label} ռեժիմը պատրաստ է։',
        'Ի՞նչ պետք է լուծի ${label} OpenAmer-ը։',
        'Որտեղի՞ց սկսենք։'
      ],
      bodies: [
        'Ուղարկիր առաջադրանքը, ֆայլը կամ մոտավոր գաղափարը։ Կօգտագործեմ քո կարգավորած ձայնը և աշխատանքը կկապեմ այս ռեպոյին։',
        'Բեր համատեքստը կամ խրված մասը։ Կհարմարվեմ քո կարգավորած անհատականությանը։',
        'Ուղարկիր խնդիրը, ֆայլը կամ գաղափարը։ Կհետևեմ քո կարգավորած անհատականությանը։',
        'Գցեք առաջադրանքն այստեղ։ Աշխատանքը կպահեմ ռեպոյի շրջանակում։',
        'Տվեք համատեքստը, և ես կպատասխանեմ ${label} ռեժիմով։'
      ]
    }
  },
  menu: {
    file: 'Ֆայլ',
    view: 'Տեսք',
    agent: 'Գործակալ',
    help: 'Օգնություն',
    newSession: 'Նոր նստաշրջան',
    settings: 'Կարգավորումներ',
    sidebar: 'Կողային վահանակ',
    fileBrowser: 'Ֆայլերի զննարկիչ',
    layoutEditor: 'Դասավորության խմբագիր',
    skills: 'Հմտություններ',
    cron: 'Պլանավորված առաջադրանքներ',
    profiles: 'Պրոֆիլներ',
    agents: 'Գործակալներ',
    artifacts: 'Արտեֆակտներ',
    keybinds: 'Ստեղնաշարի դյուրանցումներ',
    about: 'OpenAmer-ի մասին',
    search: 'Որոնում',
    language: 'Լեզու',
    theme: 'Թեմա',
    themeLight: 'Բաց',
    themeDark: 'Մուգ',
    themeSystem: 'Համակարգ'
  }
})
