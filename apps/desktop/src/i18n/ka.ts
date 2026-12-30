import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ka — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ka = defineLocale({
  settings: {
    model: {
      model: 'მოდელი',
      applying: 'გამოიყენება...',
      defaultsLabel: 'ნაგულისხმევები',
      reasoning: 'მსჯელობა',
      reasoningOff: 'გამორთული',
      defaultsFailed: 'მოდელის ნაგულისხმევების შენახვა ვერ მოხერხდა',
      auxiliaryTitle: 'დამხმარე მოდელები',
      resetAllToMain: 'ყველას მთავარზე დაბრუნება',
      auxiliaryDesc:
        'დამხმარე ამოცანები ნაგულისხმევად მთავარ მოდელზე მუშაობს. გადასაფარად რომელიმე ამოცანას მიუთითეთ გამოყოფილი მოდელი.',
      setToMain: 'მთავარზე დაყენება',
      change: 'შეცვლა',
      autoUseMain: 'ავტო · მთავარი მოდელის გამოყენება',
      providerDefault: '(პროვაიდერის ნაგულისხმევი)',
      fallbackAdd: 'სარეზერვოს დამატება',
      fallbackEmpty: 'სარეზერვო მოდელები არ არის — გამოიყენება ნაგულისხმევი მოდელი, თუ ის არ ჩავარდა.',
      notInCatalog: 'არ არის ამ პროვაიდერის მოდელების სიაში — გამოძახებები შეიძლება გადავიდეს სარეზერვოზე.',
      tasks: {
        vision: {
          label: 'ხედვა',
          hint: 'სურათის ანალიზი'
        },
        web_extract: {
          label: 'ვებ-ამოღება',
          hint: 'გვერდის შეჯამება'
        },
        compression: {
          label: 'შეკუმშვა',
          hint: 'კონტექსტის კომპაქტიზაცია'
        },
        skills_hub: {
          label: 'უნარების ჰაბი',
          hint: 'უნარების ძებნა'
        },
        approval: {
          label: 'დამტკიცება',
          hint: 'ჭკვიანური ავტო-დამტკიცება'
        },
        mcp: {
          hint: 'MCP ხელსაწყოების მარშრუტიზაცია',
          label: 'MCP'
        },
        title_generation: {
          label: 'სათაურის გენერაცია',
          hint: 'სესიის სათაურები'
        },
        curator: {
          label: 'კურატორი',
          hint: 'უნარების გამოყენების მიმოხილვა'
        }
      },
      loading: 'იტვირთება მოდელის კონფიგურაცია...',
      appliesDesc: 'ვრცელდება ახალ სესიებზე. გამოიყენე მოდელის ამრჩევი შემდგენელში აქტიური ჩატის ადგილზე შესაცვლელად.',
      provider: 'პროვაიდერი',
      moaDesc:
        'დააკონფიგურირეთ სახელით პრესეტები, რომლებიც ჩანს მოდელებად Mixture of Agents მიმწოდებლის ქვეშ. აგრეგატორი არის მოქმედი მოდელი — ის ასრულებს ინსტრუმენტების ციკლის ყოველ ნაბიჯს და გაშვების ხარჯის უმეტესონას მიმწოდებელს ესწირება.',
      staleAux: (count, names, provider) =>
        `${count} დამხმარე ამოცადება${count === 1 ? '' : 's'} (${names}) კვლავ ესრულება ${provider}-ზე, არა თქვენს მთავარ მოდელზე.`,
      otherProviders: 'სხვა მიმწოდებლები',
      setDefault: 'ნაგულისხმევი დაყენება',
      addPreset: 'პრესეტის დამატება',
      addReference: 'მიმართვილი მოდელის დამატება',
      aggregator: 'აგრეგატორი'
    },
    providers: {
      connectAccount: 'ანგარიშის დაკავშირება',
      haveApiKey: 'გაქვთ API გასაღები ამის ნაცვლად?',
      intro:
        'გაიარეთ შესვლა გამოწერით — API გასაღების კოპირება არ გჭირდებათ. OpenAmer ბრაუზერით შესვლას თქვენთვის, პირდაპირ აქ, აპში გაუშვებს.',
      connected: 'დაკავშირებულია',
      collapse: 'ჩაკეცვა',
      connectAnother: 'სხვა პროვაიდერის დაკავშირება',
      otherProviders: 'სხვა პროვაიდერები',
      disconnect: 'გათიშვა',
      disconnectInTerminal: 'გათიშვა (ტერმინალში წაშლის ბრძანებას გაუშვებს)',
      removedTitle: 'ანგარიში წაშლილია',
      noProviderKeys: 'პროვაიდერის API გასაღებები არ არის ხელმისაწვდომი.',
      searchKeys: 'პროვაიდერების ძიება…',
      noKeysMatch: 'ძიებას პროვაიდერი არ შეესაბამება.',
      localEndpoint: {
        title: 'ლოკალური / მორგებული ენდპოინტი',
        description: 'OpenAmer მიუთითეთ ნებისმიერ OpenAI-თავსებად ენდპოინტზე (Zyphra, vLLM, llama.cpp, Ollama და სხვ.).'
      },
      loading: 'პროვაიდერები იტვირთება...',
      removeConfirm: provider => `მოვხსნა ${provider}?`,
      removeExternalGeneric: provider => `${provider} იმართება მისივე CLI-ით — მოხსენი იქ.`,
      removeKeyManaged: provider => `${provider} კონფიგურირებულია API გასაღებიდან. მოხსენი API გასაღებებში.`,
      removeTerminalConfirm: (provider, command) =>
        `გავთიშო ${provider}? ეს ტერმინალში გაუშვებს "${command}" მონაცემების გასასუფთავებლად.`,
      removeTerminalRunning: provider => `${provider}-ის გათიშვა ტერმინალში…`,
      removedMessage: provider => `${provider} მოხსნილია.`,
      failedRemove: provider => `${provider}-ის მოცილება ვერ მოხერხდა`
    },
    toolsets: {
      failedLoad: 'ხელსაწყოს კონფიგურაცია ვერ ჩაიტვირთა',
      noProviderOptions:
        'ამ ხელსაწყოების კომპლექტს პროვაიდერის პარამეტრები არ აქვს — ჩართეთ და იმუშავებს თქვენს მიმდინარე კონფიგურაციასთან.',
      noProviders: 'ამ ხელსაწყოების კომპლექტისთვის ახლა პროვაიდერები მიუწვდომელია.',
      ready: 'მზადაა',
      needsSignIn: 'საჭიროებს შესვლას',
      needsSetup: 'საჭიროებს კონფიგურაციას',
      openamerIncluded: 'შედის OpenAmer-ის გამოწერაში — გასააქტიურებლად შედით OpenAmer Portal-ში.',
      openamerAuthNeededTitle: 'შედით OpenAmer Portal-ში',
      openamerAuthSignIn: 'შესვლა',
      openamerAuthDoneTitle: 'OpenAmer Portal დაკავშირებულია',
      openamerAuthDoneMessage: 'თქვენი გამოწერის ბექენდები ახლა აქტიურია.',
      openamerAuthFailed: 'OpenAmer Portal-ში შესვლა არ დასრულდა',
      noApiKeyRequired: 'API გასაღები არ არის საჭირო.',
      postSetupInstalledHint: 'დაყენებულია. ხელახლა გაუშვით კონფიგურაცია მხოლოდ იმ შემთხვევაში, თუ რამე გაფუჭებულია.',
      postSetupRun: 'კონფიგურაციის გაშვება',
      postSetupRerun: 'კონფიგურაციის ხელახლა გაშვება',
      postSetupInstalled: 'დაყენებულია',
      postSetupRunning: 'მიმდინარეობს დაყენება…',
      postSetupStarting: 'მიმდინარეობს გაშვება…',
      postSetupCompleteTitle: 'კონფიგურაცია დასრულდა',
      postSetupErrorTitle: 'კონფიგურაცია დასრულდა შეცდომებით',
      webCapabilityUnset: 'არ არის დაყენებული',
      webUseForSearch: 'გამოიყენე ძიებისთვის',
      webUseForExtract: 'გამოიყენე ამოღებისთვის',
      webUsedForSearch: 'ძიების ბექენდი',
      webUsedForExtract: 'ამოღების ბექენდი',
      loadingModels: 'მოდელების კატალოგი იტვირთება...',
      modelSectionTitle: 'მოდელი',
      modelInUse: 'გამოიყენება',
      modelDefault: 'ნაგულისხმევი',
      modelInactiveHint: 'ჯერ აირჩიეთ ეს ბექენდი მისი მოდელის შესაცვლელად.',
      modelSelectedTitle: 'მოდელი არჩეულია',
      terminalBackend: {
        sectionTitle: 'შესრულების ბექენდი',
        loading: 'მიმდინარეობს შესრულების ბექენდების შემოწმება…',
        failedLoad: 'ტერმინალის ბექენდები ვერ ჩაიტვირთა',
        ready: 'მზადაა',
        needsSetup: 'საჭიროებს კონფიგურაციას',
        unavailable: 'მიუწვდომელია',
        inUse: 'გამოიყენება',
        selectedTitle: 'ბექენდი არჩეულია',
        selectedMessage: backend => `ტერმინალის ბრძანებები ახლა მუშაობს ${backend}-ის გავლით. ვრცელდება ახალ სესიებზე.`,
        failedSelect: backend => `${backend}-ის არჩევა ვერ მოხერხდა`,
        needsSetupHint: 'შეგიძლია ეს ბექენდი ახლა აირჩიო — ბრძანებები ვერ შესრულდება, სანამ დაყენება არ დასრულდება.'
      },
      loadingConfig: 'კონფიგურაცია იტვირთება',
      savedTitle: 'მონაცემები შენახულია',
      removedTitle: 'მონაცემები წაშლილია',
      set: 'დაყენებულია',
      notSet: 'დაუყენებელი',
      selectedTitle: 'პროვაიდერი არჩეულია',
      savedMessage: key => `${key} განახლდა.`,
      removedMessage: key => `${key} მოხსნილია.`,
      failedSave: key => `${key}-ის შენახვა ვერ მოხერხდა`,
      failedRemove: key => `${key}-ის მოცილება ვერ მოხერხდა`,
      failedReveal: key => `${key}-ის ჩვენება ვერ მოხერხდა`,
      removeConfirm: key => `მოვხსნა ${key} .env-იდან?`,
      selectedMessage: provider => `${provider} ახლა აქტიურია.`,
      failedSelect: provider => `${provider}-ის არჩევა ვერ მოხერხდა`,
      openamerAuthNeededMessage: provider =>
        `${provider} შენახულია, მაგრამ არ გააქტიურდება, სანამ OpenAmer Portal-ში არ შეხვალ.`,
      postSetupHint: step =>
        `ამ ბექენდს სჭირდება ერთჯერადი ინსტალაცია (${step}). მუშაობს ამ მანქანაზე — შეიძლება რამდენიმე წუთი დასჭირდეს.`,
      postSetupCompleteMessage: step => `${step} დაინსტალირდა.`,
      postSetupErrorMessage: step => `შეამოწმე ${step} ლოგი.`,
      postSetupFailed: step => `${step}-ის დაყენება ვერ გაეშვა`,
      webSearchActive: backend => `ძებნა: ${backend}`,
      webExtractActive: backend => `ამოღება: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ახლა ამუშავებს ვებ ${capability}-ს.`,
      failedSelectCapability: provider => `${provider}-ის დაყენება ვერ მოხერხდა`,
      modelCount: count => `${count} მოდელი${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ვრცელდება ახალ სესიებზე.`,
      failedSelectModel: model => `${model}-ის არჩევა ვერ მოხერხდა`
    },
    sessions: {
      loading: 'არქივირებული სესიები იტვირთება…',
      archivedTitle: 'არქივირებული სესიები',
      emptyArchivedTitle: 'არქივში არაფერია',
      emptyArchivedDesc: 'დაარქივეთ ჩატი, რომ აქ დამალოთ.',
      unarchive: 'არქივიდან ამოღება',
      deletePermanently: 'სამუდამოდ წაშლა',
      restored: 'აღდგენილია',
      autoArchiveTitle: 'მოძველებული ჩატების ავტოარქივირება',
      autoArchiveDesc:
        'ავტომატურად დაარქივეთ ჩატები, რომლებსაც დიდი ხანია არ შეგხებიათ. მიმაგრებული ჩატები არასდროს არქივდება და არაფერი იშლება — არქივირებული ჩატები უბრალოდ აქ გადადის.',
      autoArchiveDaysLabel: 'არქივირება შემდეგ:',
      autoArchiveDaysUnit: 'დღე უმოქმედობის შემდეგ',
      autoArchiveFailed: 'ავტოარქივირების განახლება ვერ მოხერხდა',
      defaultDirTitle: 'პროექტის ნაგულისხმევი დირექტორია',
      defaultDirDesc:
        'ახალი სესიები ამ საქაღალდეში იწყება, თუ სხვას არ აირჩევთ. დატოვეთ დაუყენებელი, რომ თქვენი სახლის დირექტორია გამოყენდეს.',
      change: 'შეცვლა',
      choose: 'არჩევა',
      clear: 'გასუფთავება',
      notSet: 'დაუყენებელი',
      failedLoad: 'არქივირებული სესიების ჩატვირთვა ვერ მოხერხდა',
      unarchiveFailed: 'არქივიდან ამოღება ვერ მოხერხდა',
      deleteFailed: 'წაშლა ვერ მოხერხდა',
      updateDirFailed: 'ნაგულისხმევი დირექტორიის განახლება ვერ მოხერხდა',
      clearDirFailed: 'ნაგულისხმევი დირექტორიის გასუფთავება ვერ მოხერხდა',
      archivedIntro:
        'დაარქივებული ჩატები დამალულია გვერდითი ზოლიდან, მაგრამ ინახავს ყველა შეტყობინებას. Ctrl/⌘-დაწკაპუნება ჩატზე გვერდით ზოლში დააარქივებს მას.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `სამუდამოდ წავშალო "${title}"? ამას უკან ვერ დააბრუნებ.`,
      defaultDirUpdated: 'პროექტის ნაგულისხმევი საქაღალდე განახლდა — დაიწყე ახალი ჩატი (Ctrl/⌘+N), რომ ძალაში შევიდეს',
      defaultsTo: label => `ნაგულისხმევი: ${label}.`
    },
    closeSettings: 'პარამეტრების დახურვა',
    exportConfig: 'კონფიგის ექსპორტი',
    importConfig: 'კონფიგის იმპორტი',
    resetToDefaults: 'ნაგულისხმევზე დაბრუნება',
    resetConfirm: 'ყველა პარამეტრი დავაბრუნო OpenAmer-ის ნაგულისხმევზე?',
    exportFailed: 'ექსპორტი ვერ მოხერხდა',
    resetFailed: 'დაბრუნება ვერ მოხერხდა',
    nav: {
      providers: 'პროვაიდერები',
      providerAccounts: 'ანგარიშები',
      providerApiKeys: 'API გასაღებები',
      providerCustomEndpoints: 'მორგებული ენდპოინტები',
      gateway: 'გეითვეი',
      apiKeys: 'ხელსაწყოები და გასაღებები',
      keybinds: 'კლავიატურის მალსახმობები',
      keysTools: 'ხელსაწყოები',
      keysSettings: 'პარამეტრები',
      mcp: 'MCP',
      archivedChats: 'დაარქივებული ჩატები',
      about: 'შესახებ',
      billing: 'ბილინგი',
      notifications: 'შეტყობინებები',
      plugins: 'დანამატები',
      groups: {
        chat: 'ჩატი და პასუხები',
        connect: 'წვდომა და გასაღებები',
        behavior: 'ქცევა',
        surface: 'ინტერფეისი',
        system: 'სისტემა'
      },
      appearanceViews: {
        display: 'ეკრანი',
        language: 'ენა',
        pet: 'კომპანიონი',
        theme: 'თემა'
      },
      modelViews: {
        main: 'მთავარი მოდელი',
        fallback: 'სარეზერვო მოდელები',
        auxiliary: 'დამხმარე მოდელები',
        subagents: 'ქვეაგენტები',
        moa: 'აგენტების ნარევი'
      }
    },
    plugins: {
      title: 'დესკტოპ დანამატები',
      blurb:
        'UI გაფართოებები, რომლებიც იტვირთება ამ აპში — ჩაშენებულია აწყობაში, ან ჩაგდებულია desktop-plugins საქაღალდეში (მათ შორის ის, რასაც OpenAmer წერს). გამორთვა ცოცხლად ხსნის დანამატს და რჩება გადატვირთვების შემდეგ.',
      count: n => `${n} დაინსტალირებული`,
      openFolder: 'დანამატების საქაღალდის გახსნა',
      rescan: 'ხელახლა სკანირება',
      reveal: 'ფაილების მენეჯერში ჩვენება',
      enable: 'ჩართვა',
      disable: 'გამორთვა',
      failed: 'ვერ მოხერხდა',
      empty: 'ჯერ არცერთი დესკტოპ დანამატი არ არის დაყენებული.',
      kinds: {
        bundled: 'ჩაშენებული',
        disk: 'დისკზე',
        runtime: 'გაშვებისას'
      },
      manage: 'აგენტის პლაგინების მართვა'
    },
    notifications: {
      title: 'შეტყობინებები',
      intro:
        'სისტემური დესკტოპ შეტყობინებები, ცალკე აპში ნაჩვენები შეტყობინებებისგან. ეს არის მოწყობილობაზე ლოკალური — ყოველ კომპიუტერს აქვს თავისი პარამეტრები.',
      enableAll: 'შეტყობინებების ჩართვა',
      enableAllDesc: 'მთავარი გადამრთველი. გამორთე, რომ გააჩუმო ყველა შეტყობინება ქვემოთ.',
      focusedHint: 'დასრულების შეტყობინებები მუშაობს მხოლოდ მაშინ, როცა OpenAmer ფონშია.',
      kinds: {
        approval: {
          label: 'საჭიროა დადასტურება',
          description: 'ბრძანება გელოდება დასადასტურებლად ან უარსაყოფად.'
        },
        input: {
          label: 'საჭიროა შეყვანა',
          description: 'OpenAmer-მა დასვა კითხვა ან სჭირდება პაროლი ან საიდუმლო.'
        },
        turnDone: {
          label: 'პასუხი მზადაა',
          description: 'ნაბიჯი დასრულდა, სანამ OpenAmer ფონში იყო.'
        },
        turnError: {
          label: 'ნაბიჯი ვერ შესრულდა',
          description: 'ნაბიჯი შეცდომით დასრულდა.'
        },
        backgroundDone: {
          label: 'ფონური დავალება დასრულდა',
          description: 'ფონური ტერმინალის ბრძანება დასრულდა.'
        },
        credits: {
          label: 'კრედიტების შეტყობინებები',
          description: 'კრედიტებზე წვდომა შეჩერებულია ან აღდგა.'
        }
      },
      test: 'სატესტო შეტყობინების გაგზავნა',
      testTitle: 'OpenAmer',
      testBody: 'შეტყობინებები მუშაობს.',
      testSent: 'ტესტი გაიგზავნა. თუ არაფერი ჩანს, შეამოწმე OS-ის შეტყობინებების ნებართვები და Focus/Do Not Disturb.',
      testUnsupported: 'ეს სისტემა არ უჭერს მხარს სისტემურ შეტყობინებებს.',
      completionSoundTitle: 'დასრულების ხმა',
      completionSoundDesc: 'იკვრება, როცა აგენტის ნაბიჯი სრულდება. აირჩიე პრესეტი და მოისმინე აქ.',
      completionSoundPreview: 'მოსმენა'
    },
    sections: {
      model: 'მოდელი',
      chat: 'ჩატი',
      appearance: 'გარეგნობა',
      workspace: 'სამუშაო სივრცე',
      safety: 'უსაფრთხოება',
      memory: 'მეხსიერება და კონტექსტი',
      voice: 'ხმა',
      advanced: 'დამატებითი'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop-ის შესახებ',
      config: 'პარამეტრების ძებნა...',
      gateway: 'გეითვეის კავშირი...',
      keys: 'API გასაღებების ძებნა...',
      mcp: 'MCP სერვერების ძებნა...',
      sessions: 'დაარქივებული სესიების ძებნა...'
    },
    modeOptions: {
      light: {
        label: 'ღია',
        description: 'ნათელი დესკტოპ ზედაპირები'
      },
      dark: {
        label: 'მუქი',
        description: 'ნაკლებად მბზინავი სამუშაო სივრცე'
      },
      system: {
        label: 'სისტემა',
        description: 'OS-ის გარეგნობის მიყოლა'
      }
    },
    appearance: {
      title: 'გარეგნობა',
      intro:
        'ეს არის მხოლოდ დესკტოპის ჩვენების პარამეტრები. რეჟიმი აკონტროლებს სიკაშკაშეს; თემა — აქცენტის პალიტრას და ჩატის ზედაპირის სტილს.',
      colorMode: 'ფერის რეჟიმი',
      colorModeDesc: 'აირჩიე ფიქსირებული რეჟიმი ან მიეცი OpenAmer-ს სისტემის პარამეტრის მიყოლის საშუალება.',
      toolViewTitle: 'ხელსაწყოს გამოძახების ჩვენება',
      toolViewDesc: 'Product მალავს ნედლ მონაცემებს; Technical აჩვენებს სრულ შეყვანას/გამოყვანას.',
      uiScaleTitle: 'ინტერფეისის მასშტაბი',
      uiScaleDesc: (percent: number) =>
        `ამასშტაბებს ტექსტს და კონტროლებს მთელ აპში. Cmd/Ctrl +, - და 0 ასევე მუშაობს. მიმდინარე: ${percent}%.`,
      translucencyTitle: 'ფანჯრის გამჭვირვალობა',
      translucencyDesc: 'დაინახე დესკტოპი მთელი ფანჯრის გავლით. მხოლოდ macOS და Windows.',
      backdropTitle: 'ჩატის ფონი',
      backdropDesc: 'საუბრის უკან არსებული მკრთალი ქანდაკების სურათი.',
      embedsTitle: 'ჩაშენებული ელემენტები',
      embedsDesc:
        'მდიდარი გადახედვები იტვირთება მესამე მხარის საიტებიდან (YouTube, X, …). „ჰკითხე“ აჩვენებს ჩანაცვლებას, სანამ თითოეულს დაუშვებ; „ყოველთვის“ ტვირთავს ავტომატურად; „გამორთული“ ტოვებს ჩვეულებრივ ბმულებს.',
      embedsAsk: 'ჰკითხე',
      embedsAlways: 'ყოველთვის',
      embedsOff: 'გამორთული',
      embedsReset: (count: number) => `${count} დაშვებული ${count === 1 ? 'service' : 'services'}-ის განულება`,
      product: 'პროდუქტი',
      productDesc: 'ადამიანისთვის მოსახერხებელი ხელსაწყოს აქტივობა მოკლე შეჯამებებით.',
      technical: 'ტექნიკური',
      technicalDesc: 'ჩართე ნედლი არგუმენტები/შედეგები და დაბალი დონის დეტალები.',
      themeTitle: 'თემა',
      themeDesc: 'მხოლოდ დესკტოპ პალიტრები. არჩეული რეჟიმი გამოიყენება ზემოდან.',
      themeProfileNote: profile => `შენახულია ${profile} პროფილისთვის — თითოეულ პროფილს თავისი თემა აქვს.`,
      installTitle: 'VS Code-დან ინსტალაცია',
      installDesc:
        'ჩასვი Marketplace გაფართოების id (მაგ. dracula-theme.theme-dracula), რომ მისი ფერის თემა დესკტოპ პალიტრად გადაკეთდეს.',
      installPlaceholder: 'გამომცემელი.გაფართოება',
      installButton: 'ინსტალაცია',
      installing: 'ინსტალდება…',
      installError: 'ამ თემის ინსტალაცია ვერ მოხერხდა.',
      installed: name => `დაყენდა “${name}”.`,
      removeTheme: 'თემის მოცილება',
      importedBadge: 'იმპორტირებული',
      pet: {
        title: 'ცხოველი',
        intro:
          'აიყვანე ანიმაციური petdex ნიღაბი, რომელიც აპზე ცურავს და რეაგირებს იმაზე, რასაც OpenAmer აკეთებს — დარბის ხელსაწყოების მუშაობისას, ზეიმობს წარმატებაზე, ბრაზდება შეცდომებზე.',
        restartHint:
          'ცხოველებს სჭირდებათ სწრაფი გადატვირთვა — მოქმედი აპი ამ ფუნქციის დამატებამდე გაეშვა. დახურე და ხელახლა გახსენი OpenAmer, შემდეგ დაბრუნდი აქ.',
        on: 'ჩართული',
        off: 'გამორთული',
        scaleTitle: 'ზომა',
        scaleDesc: 'შეცვალე მოცურავე ნიღბის ზომა. მყისიერად ვრცელდება ყველგან.',
        roamTitle: 'ხეტიალი',
        roamDesc: 'მიეცი ცხოველს საშუალება, თავად იხეტიალოს ფანჯარაში უმოქმედობისას.',
        chooseTitle: 'აირჩიე ცხოველი',
        chooseDesc: 'არჩევა დააინსტალირებს (საჭიროებისამებრ) და გახდის აქტიურს.',
        searchPlaceholder: 'ცხოველების ძებნა…',
        unreachable: 'petdex გალერეა მიუწვდომელია. შეამოწმე კავშირი და ხელახლა გახსენი ეს გვერდი.',
        noMatch: query => `არცერთი ცხოველი არ ემთხვევა "${query}".`,
        installedTag: 'დაყენებული',
        generatedTag: 'გენერირებული',
        countCapped: (cap, total) => `ნაჩვენებია ${cap} / ${total} — აკრიფე შესავიწროებლად.`,
        count: n => `${n} ცხოველი${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name}-ის დეინსტალაცია`,
        delete: name => `${name}-ის წაშლა`,
        deleteTitle: name => `წავშალო ${name}?`,
        deleteBody: 'ეს სამუდამოდ შლის ცხოველს — მისი ხელახლა დაყენება შეუძლებელია.',
        deleteConfirm: 'წაშლა',
        rename: name => `${name}-ის გადარქმევა`,
        renameTitle: 'ცხოველის გადარქმევა',
        renamePlaceholder: 'დაარქვი სახელი შენს ცხოველს',
        renameSave: 'შენახვა',
        exportPet: name => `${name}-ის ექსპორტი`,
        adoptFailed: slug => `${slug}-ის აყვანა ვერ მოხერხდა`,
        uninstallFailed: slug => `${slug}-ის დეინსტალაცია ვერ მოხერხდა`,
        renameFailed: slug => `${slug}-ის გადარქმევა ვერ მოხერხდა`,
        exportFailed: slug => `${slug}-ის ექსპორტი ვერ მოხერხდა`,
        noneAvailable: 'ახლა ჩასართავი ცხოველები არ არის.',
        turnOnFailed: 'ცხოველის ჩართვა ვერ მოხერხდა.',
        turnOffFailed: 'ცხოველის გამორთვა ვერ მოხერხდა.'
      },
      themeDescriptions: {
        cyberpunk: 'ნეონის მწვანე შავზე — მატრიცული ტერმინალი',
        ember: 'თბილი ჟოლოსფერი და ბრინჯაო — სამჭედლო განწყობა',
        midnight: 'ღრმა ლურჯი-იისფერი ცივი აქცენტებით',
        mono: 'სუფთა ნაცრისფერი — მინიმალური და ფოკუსირებული',
        openamer: 'მინისფერი ნეიტრალური ტონები OpenAmer-ის ლურჯი აქცენტებით',
        'openamer-2026': 'ნეიტრალური გრეები, თითქმის შავი ქმედებები, პილის კომპოზიტორი — 2026 წლის სტანდარტი',
        slate: 'გამორჩეული შისტისფერი — ფოკუსირებული დეველოპერის თემა',
        'openamer-2027': 'ლეჩი კანვასი, ობსidian შავი, ერთი მწვანე სიგნალი — 2027-ის სტანდარტი'
      },
      themeSearchPlaceholder: 'მოძებნეთ თქვენი თემები ან VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace-დან'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer დესკტოპი',
      version: value => `ვერსია ${value}`,
      versionUnavailable: 'ვერსია მიუწვდომელია',
      updates: 'განახლებები',
      checkNow: 'ახლა შემოწმება',
      checking: 'მოწმდება…',
      seeWhatsNew: 'ნახე რა არის ახალი',
      updateNow: 'ახლა განახლება',
      releaseNotes: 'გამოშვების შენიშვნები',
      onLatest: 'უახლეს ვერსიაზე ხარ.',
      installing: 'განახლება ახლა ინსტალდება.',
      cantUpdate: 'ეს აწყობა თავს ვერ განაახლებს აპის შიგნიდან.',
      cantReach: 'განახლების სერვერი მიუწვდომელია.',
      tapCheck: 'დააწკაპუნე „ახლა შემოწმება“ განახლებების საძებნელად.',
      updateReady: count => `ახალი განახლება მზადაა (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `ბოლო შემოწმება ${age}`,
      justNowSuffix: ' · ახლახან',
      automaticUpdates: 'ავტომატური განახლებები',
      automaticUpdatesDesc: 'OpenAmer ფონში ავტომატურად ამოწმებს განახლებებს და გაცნობებს, როცა განახლება მზადაა.',
      branchCommit: (branch, commit) => `განშტოება ${branch} · კომიტი ${commit}`,
      never: 'არასდროს',
      justNow: 'ახლახან',
      minAgo: count => `${count} წუთის წინ`,
      hoursAgo: count => `${count} საათის წინ`,
      daysAgo: count => `${count} დღის წინ`
    },
    config: {
      none: 'არცერთი',
      noneParen: '(არცერთი)',
      builtinOnly: 'მხოლოდ ჩაშენებული',
      notSet: 'არ არის დაყენებული',
      commaSeparated: 'მძიმით გამოყოფილი მნიშვნელობები',
      loading: 'იტვირთება OpenAmer-ის კონფიგურაცია...',
      emptyTitle: 'კონფიგურაცია არაფერია',
      emptyDesc: 'ამ განყოფილებაში რეგულირებადი პარამეტრები არ არის.',
      failedLoad: 'პარამეტრები ვერ ჩაიტვირთა',
      autosaveFailed: 'ავტოშენახვა ვერ მოხერხდა',
      imported: 'კონფიგი იმპორტირებულია',
      invalidJson: 'კონფიგის არასწორი JSON',
      keepAwakeTitle: 'კომპიუტერი ფხიზლად შენარჩუნება',
      keepAwakeDesc:
        'აუკრძალე ამ მანქანას ძილი, რომ ხანგრძლივი ან ღამის გაშვებები არ შეწყდეს. ეკრანს მაინც შეუძლია ჩაქრეს.'
    },
    credentials: {
      pasteKey: 'გასაღების ჩასმა',
      pasteLabelKey: label => `${label} გასაღების ჩასმა`,
      optional: 'არასავალდებულო',
      enterValueFirst: 'ჯერ შეიყვანე მნიშვნელობა.',
      couldNotSave: 'მონაცემების შენახვა ვერ მოხერხდა.',
      remove: 'მოცილება',
      getKey: 'გასაღების მიღება',
      saving: 'ინახება'
    },
    envActions: {
      actionsFor: label => `მოქმედებები ${label}-ისთვის`,
      credentialActions: 'მონაცემებთან დაკავშირებული მოქმედებები',
      manageInKeys: 'მართვა API გასაღებებში',
      docs: 'დოკუმენტაცია',
      hideValue: 'მნიშვნელობის დამალვა',
      revealValue: 'მნიშვნელობის ჩვენება',
      replace: 'ჩანაცვლება',
      set: 'დაყენება',
      clear: 'გასუფთავება'
    },
    gateway: {
      loading: 'იტვირთება გეითვეის პარამეტრები...',
      unavailableTitle: 'გეითვეის პარამეტრები მიუწვდომელია',
      unavailableDesc: 'დესკტოპის IPC ხიდი არ ამჟღავნებს გეითვეის პარამეტრებს.',
      title: 'კავშირი გეითვეისთან',
      envOverride: 'env-ის გადაფარვა',
      intro:
        'OpenAmer Desktop ნაგულისხმევად საკუთარ ლოკალურ გეითვეის უშვებს. გამოიყენე დისტანციური გეითვეი, როცა გინდა ეს აპი მართავდეს უკვე გაშვებულ OpenAmer ბექენდს სხვა მანქანაზე ან სანდო პროქსის უკან. აირჩიე პროფილი ქვემოთ, რომ მას თავისი დისტანციური ჰოსტი მისცე.',
      appliesTo: 'ვრცელდება',
      allProfiles: 'ყველა პროფილზე',
      defaultConnection: 'ნაგულისხმევი კავშირი ყველა პროფილისთვის, რომელსაც საკუთარი გადაფარვა არ აქვს.',
      profileConnection: profile =>
        `კავშირი, რომელიც გამოიყენება მხოლოდ მაშინ, როცა “${profile}” აქტიური პროფილია. აირჩიე ნაგულისხმევი გეითვეის გამოყენება მისი გადაფარვის მოსაშორებლად.`,
      envOverrideTitle: 'გარემოს ცვლადები მართავს ამ დესკტოპ სესიას.',
      envOverrideDesc:
        'მოხსენი OPENAMER_DESKTOP_REMOTE_URL და OPENAMER_DESKTOP_REMOTE_TOKEN, რომ გამოიყენო ქვემოთ შენახული პარამეტრი.',
      modeTitle: 'კავშირის რეჟიმი',
      localTitle: 'ლოკალური გეითვეი',
      localDesc: 'გაუშვი პირადი OpenAmer ბექენდი localhost-ზე. ეს ნაგულისხმევია და მუშაობს ოფლაინ.',
      inheritTitle: 'ნაგულისხმევი გეითვეის გამოყენება',
      inheritDesc: 'მოხსენი ამ პროფილის გადაფარვა და გამოიყენე ნაგულისხმევი კავშირი.',
      remoteTitle: 'დისტანციური გეითვეი',
      remoteDesc: 'დაუკავშირე ეს დესკტოპ გარსი დისტანციურ OpenAmer ბექენდს.',
      remoteAuthHint: 'ჰოსტინგის გეითვეები იყენებენ OAuth-ს ან მომხმარებელს და პაროლს; თვითჰოსტინგის — სესიის ტოკენს.',
      cloudTitle: 'OpenAmer ღრუბელი',
      cloudDesc: 'შედი ერთხელ OpenAmer Cloud-ში და აირჩიე შენი ანგარიშის აგენტებიდან — URL-ის ჩასმა არ არის საჭირო.',
      cloudSignInTitle: 'OpenAmer ღრუბელი',
      cloudSignIn: 'OpenAmer Cloud-ში შესვლა',
      cloudSignedIn: 'OpenAmer Cloud-ში შესული ხარ',
      cloudNeedsSignIn: 'შედი OpenAmer Cloud-ში, რომ იპოვო შენი ანგარიშის აგენტები.',
      cloudSignedInDesc: 'შესული ხარ. აირჩიე აგენტი ქვემოთ; სესია ავტომატურად განახლდება.',
      cloudAgentsTitle: 'შენი აგენტები',
      cloudOrgPickerTitle: 'აირჩიე ორგანიზაცია',
      cloudOrgSelect: 'არჩევა',
      cloudOrgChange: 'ორგანიზაციის შეცვლა',
      cloudOrgRole: role => `როლი: ${role}`,
      cloudLoadingAgents: 'იტვირთება შენი აგენტები…',
      cloudNoAgents: {
        before: 'ამ ანგარიშზე აგენტები ვერ მოიძებნა. შექმენი ერთი ',
        linkText: 'OpenAmer პორტალში',
        after: ', შემდეგ განაახლე.'
      },
      cloudRefresh: 'განახლება',
      cloudConnect: 'დაკავშირება',
      cloudConnecting: 'უკავშირდება…',
      cloudDiscoverFailed: 'OpenAmer Cloud-ის აგენტები ვერ ჩაიტვირთა',
      cloudConnectFailed: 'ამ აგენტთან დაკავშირება ვერ მოხერხდა',
      cloudSignInFailed: 'OpenAmer Cloud-ში შესვლა ვერ მოხერხდა',
      cloudSignedOutTitle: 'OpenAmer Cloud-იდან გახვედი',
      cloudSignedOutMessage: 'OpenAmer Cloud-ის სესია გასუფთავდა.',
      cloudConnectedTitle: 'დაკავშირებულია',
      cloudConnectedPill: 'დაკავშირებულია',
      cloudConnectedTo: name => `დაკავშირებულია ${name}-თან.`,
      cloudAgentProvisioning: 'მზადდება…',
      cloudStatusLabel: status => `სტატუსი: ${status}`,
      remoteUrlTitle: 'დისტანციური URL',
      remoteUrlDesc:
        'საბაზისო URL დისტანციური დაშბორდ ბექენდისთვის. ბილიკის პრეფიქსები მხარდაჭერილია, მაგალითად /openamer.',
      probing: 'ვამოწმებ, როგორ ავტორიზდება ეს გეითვეი…',
      probeError: 'ჯერ ვერ მივაღწიე ამ გეითვეის. შეამოწმე URL — ავტორიზაციის მეთოდი გამოჩნდება, როცა უპასუხებს.',
      signedIn: 'შესული ხარ',
      signIn: 'შესვლა',
      signOut: 'გასვლა',
      signInWith: provider => `შესვლა ${provider}-ით`,
      authTitle: 'ავტორიზაცია',
      authSignedInPassword: 'ეს გეითვეი იყენებს მომხმარებელს და პაროლს. შესული ხარ; სესია ავტომატურად განახლდება.',
      authSignedInOauth: 'ეს გეითვეი იყენებს OAuth-ს. შესული ხარ; სესია ავტომატურად განახლდება.',
      authNeedsPassword: 'ეს გეითვეი იყენებს მომხმარებელს და პაროლს. შედი, რომ ავტორიზაცია მისცე ამ დესკტოპ აპს.',
      authNeedsOauth: provider =>
        `ეს გეითვეი იყენებს OAuth-ს. შედი ${provider}-ით, რომ ავტორიზაცია მისცე ამ დესკტოპ აპს.`,
      tokenTitle: 'სესიის ტოკენი',
      tokenDesc: 'დაშბორდის სესიის ტოკენი REST და WebSocket წვდომისთვის. დატოვე ცარიელი, რომ შენახული ტოკენი დარჩეს.',
      existingToken: value => `არსებული ტოკენი ${value}`,
      savedToken: 'შენახული',
      pasteSessionToken: 'სესიის ტოკენის ჩასმა',
      testRemote: 'დისტანციურის ტესტი',
      saveForRestart: 'შენახვა შემდეგი გადატვირთვისთვის',
      saveAndReconnect: 'შენახვა და ხელახლა დაკავშირება',
      diagnostics: 'დიაგნოსტიკა',
      diagnosticsDesc: 'გამოავლინე desktop.log ფაილების მენეჯერში — გამოსადეგია, როცა გეითვეი ვერ ირთვება.',
      openLogs: 'ლოგების გახსნა',
      incompleteTitle: 'დისტანციური გეითვეი არასრულია',
      incompleteSignIn: 'შეიყვანე დისტანციური URL და შედი, სანამ დისტანციურზე გადახვალ.',
      incompleteToken: 'შეიყვანე დისტანციური URL და სესიის ტოკენი, სანამ დისტანციურზე გადახვალ.',
      incompleteSignInTest: 'შეიყვანე დისტანციური URL და შედი, სანამ ტესტს გააკეთებ.',
      incompleteTokenTest: 'შეიყვანე დისტანციური URL და სესიის ტოკენი, სანამ ტესტს გააკეთებ.',
      enterUrlFirst: 'ჯერ შეიყვანე დისტანციური URL.',
      restartingTitle: 'გეითვეის კავშირი ახლდება',
      savedTitle: 'გეითვეის პარამეტრები შენახულია',
      restartingMessage: 'OpenAmer Desktop ხელახლა დაუკავშირდება შენახული პარამეტრებით — გარსი ღია დარჩება.',
      savedMessage: 'შენახულია შემდეგი გადატვირთვისთვის.',
      connectedTo: (baseUrl, version) => `დაკავშირებულია ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-თან`,
      reachableTitle: 'დისტანციური გეითვეი ხელმისაწვდომია',
      signedOutTitle: 'გახვედი',
      signedOutMessage: 'დისტანციური გეითვეის სესია გასუფთავდა.',
      failedLoad: 'გეითვეის პარამეტრები ვერ ჩაიტვირთა',
      signInFailed: 'შესვლა ვერ მოხერხდა',
      signOutFailed: 'გასვლა ვერ მოხერხდა',
      testFailed: 'დისტანციური გეითვეის ტესტი ვერ შესრულდა',
      applyFailed: 'გეითვეის პარამეტრები ვერ გამოიყენა',
      saveFailed: 'გეითვეის პარამეტრები ვერ შეინახა',
      sshTitle: 'SSH-ით დაკავშირება',
      sshDesc:
        'OpenAmer გაეშვება დისტანციურად SSH-ის გავლით და გვირაბით მოდის ამ აპში — არაფერია დასაწყები ან გასამჟღავნებელი. საჭიროა მუშა გასაღებზე დაფუძნებული SSH წვდომა ჰოსტთან.',
      sshTrustHint: 'პირველი წარმოდგენილი ჰოსტის გასაღები სანდოდ მიიღება და მიმაგრდება; შემდგომი ცვლილებები იხურება.',
      sshHostTitle: 'ჰოსტი',
      sshHostDesc: 'user@host, ან Host ალიასი ~/.ssh/config-იდან.',
      sshHostPick: 'აირჩიე ჰოსტი…',
      sshHostPickTitle: 'ჰოსტი',
      sshHostPickDesc: 'Host ალიასი ~/.ssh/config-იდან, ან Custom ხელით შესაყვანად.',
      sshHostCustom: 'Custom (ხელით შეყვანა)…',
      sshUserTitle: 'მომხმარებელი',
      sshUserDesc: 'ცარიელი = ~/.ssh/config ან შენი მიმდინარე მომხმარებელი.',
      sshUserPlaceholder: '~/.ssh/config-იდან',
      sshPortTitle: 'პორტი',
      sshPortDesc: 'ცარიელი = 22 ან ~/.ssh/config-ის პორტი.',
      sshKeyTitle: 'იდენტობის ფაილი',
      sshKeyDesc: 'პირადი გასაღების ბილიკი. ცარიელი = ssh-agent ან ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-ის ბილიკი (არასავალდებულო)',
      sshOpenAmerPathDesc: 'სრული ბილიკი დისტანციურ openamer ბინარულ ფაილამდე. ცარიელი = ავტომატური ამოცნობა.',
      sshOpenAmerPathPlaceholder: 'ავტომატური ამოცნობა',
      sshTestConnection: 'SSH-ის ტესტი',
      sshConnect: 'დაკავშირება',
      sshButtonsHint: 'შენახვა მოქმედებს შემდეგ გაშვებაზე. დაკავშირება ხელახლა უკავშირდება ახლა.',
      sshReachable: (host, platform) => `ხელმისაწვდომია: ${host} (${platform}) — OpenAmer მოიძებნა`,
      sshIncompleteHost: 'შეიყვანე SSH ჰოსტი დაკავშირებამდე.',
      sshErrUnreachable: 'ამ ჰოსტს SSH-ით ვერ მივაღწიე. შეამოწმე ჰოსტი, პორტი და ქსელი.',
      sshErrAuth:
        'SSH ავტორიზაცია ვერ მოხერხდა. ჩატვირთე გასაღები ssh-agent-ში (ssh-add) ან დააყენე IdentityFile ~/.ssh/config-ში — OpenAmer ssh-ს არაინტერაქტიულად უშვებს.',
      sshErrHostKey:
        'ჰოსტის გასაღები შეიცვალა ბოლო დაკავშირების შემდეგ. დაადასტურე, რომ ეს მოსალოდნელია, შემდეგ გაუშვი ssh-keygen -R <host> და დაუკავშირდი ხელახლა.',
      sshErrNotInstalled:
        'OpenAmer არ არის დაინსტალირებული დისტანციურ ჰოსტზე. დააინსტალირე იქ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ან დააყენე OpenAmer-ის ბილიკი.',
      sshErrPlatform:
        'მხარდაუჭერელი დისტანციური პლატფორმა. OpenAmer Desktop SSH რეჟიმი უჭერს მხარს Linux, macOS და Windows დისტანციურ ჰოსტებს.',
      sshErrTimeout: 'SSH კავშირის დრო ამოიწურა. ჰოსტი შეიძლება მიუწვდომელი ან ძილშია.',
      sshErrUpdateRequired: 'განაახლე OpenAmer დისტანციურ ჰოსტზე Desktop SSH-ით დაკავშირებამდე.',
      sshErrUnknown: 'SSH კავშირი ვერ დამყარდა.'
    },
    keys: {
      loading: 'იტვირთება API გასაღებები და მონაცემები...',
      failedLoad: 'API გასაღებები ვერ ჩაიტვირთა',
      empty: 'ამ კატეგორიაში ჯერ არაფერია კონფიგურირებული.'
    },
    mcp: {
      loading: 'იტვირთება MCP სერვერები...',
      failedLoad: 'MCP კონფიგურაცია ვერ ჩაიტვირთა',
      nameRequiredTitle: 'სახელი სავალდებულოა',
      nameRequiredMessage: 'მიეცი ამ MCP სერვერს კონფიგურაციის გასაღები.',
      objectRequired: 'სერვერის კონფიგურაცია უნდა იყოს JSON ობიექტი',
      invalidJson: 'არასწორი MCP JSON',
      saveFailed: 'შენახვა ვერ მოხერხდა',
      removeFailed: 'მოცილება ვერ მოხერხდა',
      gatewayUnavailableTitle: 'გეითვეი მიუწვდომელია',
      gatewayUnavailableMessage: 'ხელახლა დაუკავშირდი გეითვეის MCP-ის გადატვირთვამდე.',
      reloadedTitle: 'MCP ხელსაწყოები გადაიტვირთა',
      reloadedMessage: 'ახალი ხელსაწყოს სქემები ვრცელდება ახალ ნაბიჯებზე.',
      reloadFailed: 'MCP-ის გადატვირთვა ვერ მოხერხდა',
      savedTitle: 'MCP სერვერი შენახულია',
      savedMessage: name => `${name} ვრცელდება MCP-ის გადატვირთვის შემდეგ.`,
      newServer: 'ახალი სერვერი',
      reload: 'MCP-ის გადატვირთვა',
      reloading: 'გადაიტვირთება...',
      emptyTitle: 'MCP სერვერები არ არის',
      emptyDesc: 'დაამატე stdio ან HTTP სერვერი MCP ხელსაწყოების გამოსავლენად.',
      disabled: 'გამორთული',
      editServer: 'სერვერის რედაქტირება',
      name: 'სახელი',
      serverJson: 'სერვერის JSON',
      remove: 'მოცილება',
      saveServer: 'სერვერის შენახვა',
      test: 'კავშირის ტესტი',
      testing: 'მოწმდება...',
      testOk: count => `დაკავშირებულია — ${count} tool${count === 1 ? '' : 's'} ხელმისაწვდომია`,
      testFailed: 'კავშირი ვერ დამყარდა',
      enableServer: name => `${name}-ის ჩართვა`,
      disableServer: name => `${name}-ის გამორთვა`,
      serverEnabled: name => `${name} ჩართულია — ვრცელდება ახალ სესიებზე.`,
      serverDisabled: name => `${name} გამორთულია — ვრცელდება ახალ სესიებზე.`,
      toggleFailed: name => `${name}-ის გადართვა ვერ მოხერხდა`,
      tabServers: 'სერვერები',
      tabCatalog: 'კატალოგი',
      catalogLoading: 'იტვირთება MCP კატალოგი...',
      catalogLoadFailed: 'MCP კატალოგი ვერ ჩაიტვირთა',
      catalogEmpty: 'კატალოგის ჩანაწერები არ არის.',
      catalogInstalled: 'დაყენებული',
      catalogEnabled: 'ჩართული',
      catalogNeedsInstall: 'საჭიროებს აწყობას',
      catalogInstall: 'ინსტალაცია',
      catalogInstalling: 'ინსტალდება...',
      catalogInstallStarted: name => `${name}-ის ინსტალაცია... დასრულებისას ვრცელდება ახალ სესიებზე.`,
      catalogInstallFailed: name => `${name}-ის ინსტალაცია ვერ მოხერხდა`,
      catalogEnvPrompt: name => `${name} მოითხოვს მონაცემებს`,
      catalogEnvRequired: 'შეავსე სავალდებულო მნიშვნელობები ინსტალაციამდე.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ჩართულია`,
      statusConnecting: 'უკავშირდება…',
      statusNeedsAuth: 'საჭიროა ავტორიზაცია',
      statusError: 'შეცდომა',
      statusOff: 'გამორთული',
      allServers: 'ყველა სერვერი',
      authenticatedTitle: 'ავტორიზებულია',
      authenticatedMessage: (server, count) => `${server}: ${count} ხელსაწყო`,
      waitingForBrowser: 'ბრაუზერს ველოდები…',
      authenticate: 'ავტორიზაცია',
      unsavedConnect: 'არ არის შენახული — შეინახე mcp.json დასაკავშირებლად.',
      enableTool: tool => `${tool}-ის ჩართვა`,
      disableTool: tool => `${tool}-ის გამორთვა`,
      noOutput: 'ჯერ გამოტანა არ არის.'
    },
    customEndpoints: {
      title: 'მორგებული ენდპოინტები',
      delete: 'ენდპოინტის წაშლა',
      emptyTitle: 'მორგებული ენდპოინტები არ არის',
      emptyDesc: 'ქვემოთ დაამატეთ OpenAI-თან თავსებადი ენდპოინტი.',
      providerId: 'პროვაიდერის ID',
      endpointUrl: 'ენდპოინტის URL',
      defaultModel: 'ნაგულისხმევი მოდელი',
      apiKey: 'API გასაღები',
      useForNewChats: 'გამოყენება ახალი ჩატებისთვის',
      discover: 'მოდელების აღმოჩენა',
      newEndpoint: 'ახალი ენდპოინტი'
    },
    computerUse: {
      checking: 'კომპიუტერთან მუშაობის სტატუსის შემოწმება…',
      installHint: 'ამ მანქინის სამართავად დააინსტალირეთ cua-driver უკანა პლატფორმა ქვემოთ.',
      screenRecording: 'ეკრანის ჩაწერა',
      driverHealth: 'დრაივერის მდგომარეობა',
      ready: 'კომპიუტერთან მუშაობა მზადაა. სთხოვეთ აგენტს აპლიკაციის გადაღება და დაწკაპუნება.'
    },
    uninstall: {
      dangerZone: 'საფრთხე ზონა',
      confirm: 'წაშლის დადასტურება',
      action: 'OpenAmer-ის წაშლა',
      guiTitle: 'მხოლოდ Chat GUI-ის წაშლა',
      guiDesc: 'წაშლით ეს დესკტოპ აპი. OpenAmer აგენტი, თქვენი კონფიგურაცია და ჩატები რჩება.',
      guiConsequence: 'დესკტოპ Chat GUI (ეს აპი და მისი მონაცემები)',
      liteTitle: 'GUI-ისა და აგენტის წაშლა, ჩემი მონაცემების შენახვა',
      liteDesc:
        'წაშლით აპი და OpenAmer აგენტი, მაგრამ შეინახეთ კონფიგურაცია, ჩატები და სეკრეტები ხელახლა დაყენებისთვის.',
      liteConsequence: 'Chat GUI და OpenAmer აგენტი (კონფიგურაცია, ჩატები და სეკრეტები რჩება)',
      fullTitle: 'ყველაფრის წაშლა',
      fullDesc:
        'წაშლით აპი, აგენტი და ყველა მომხმარებლის მონაცემი — კონფიგურაცია, ჩატები, დაგეგმილი დავალებები, სეკრეტები, ლოგები.',
      fullConsequence: 'ყველაფერი — Chat GUI, OpenAmer აგენტი და თქვენი ყველა კონფიგურაცია, ჩატები, სეკრეტები და ლოგები'
    },
    billingUi: {
      threshold: 'ზღვარი',
      thresholdAria: 'ავტოშევსების ზღვარი',
      reloadTo: 'გადატვირთვა',
      reloadToAria: 'ავტოშევსების გადატვირთვის რაოდენობა',
      turnOffQuestion: 'გამორთოთ ავტოშევსება?',
      turnOff: 'გამორთოთ',
      disable: 'გამორთე',
      openVerification: 'გახსენი დადასტურების გვერდი',
      dismiss: 'დახურე',
      waiting: 'დადასტურების ბმულს ველოდებით…',
      verifyToContinue: 'გასაგრძელებლად დაადასტურე',
      openPortal: 'გახსენი პორტალი',
      currentPlan: 'მიმდინარე გეგმა',
      scheduled: 'დაგეგმილი',
      downgrade: 'დაქვეითება',
      backToBilling: 'ბილინგზე დაბრუნება',
      plans: 'გეგმები',
      noPlans: 'ამჟამად არ არის ხელმისაწვდომი გეგმები გადასართავად.',
      tryAgain: 'სცადე ხელახლა'
    },
    memoryProvider: {
      loadFailed: error => `მეხსიერების მომწოდებლის პარამეტრები ვერ ჩაიტვირთა: ${error}`,
      retry: 'ხელახლა სცადე',
      loading: 'მეხსიერების მომწოდებლის პარამეტრები იტვირთება...',
      settingsTitle: label => `${label} პარამეტრები`,
      pillSet: label => `${label} დაყენებულია`,
      pillUnset: label => `${label} არ არის დაყენებული`,
      fullConfig: 'სრული კონფიგურაცია…'
    }
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'გამოყენების პანელი',
        detail: 'ტოკენები, ხარჯი და უნარების აქტივობა'
      },
      sessions: {
        title: 'სესიების პანელი',
        detail: 'სესიების ძებნა, დამაგრება და მართვა'
      },
      system: {
        title: 'სისტემის პანელი',
        detail: 'გეითვეის სტატუსი, ლოგები, გადატვირთვა/განახლება'
      }
    },
    providerNavigate: 'ნავიგაცია',
    providerSessions: 'სესიები',
    refresh: 'განახლება',
    refreshing: 'განახლება...',
    noResults: 'შესაბამისი შედეგები არ მოიძებნა.',
    pinSession: 'სესიის დამაგრება',
    unpinSession: 'სესიის დამაგრების მოხსნა',
    exportSession: 'სესიის ექსპორტი',
    deleteSession: 'სესიის წაშლა',
    noSessions: 'სესიები ჯერ არ არის.',
    gatewayRunning: 'შეტყობინებების გეითვეი მუშაობს',
    gatewayStopped: 'შეტყობინებების გეითვეი გაჩერებულია',
    restartGateway: 'გეითვეის გადატვირთვა',
    gatewayRestartFailed: 'გეითვეის გადატვირთვა ვერ მოხერხდა.',
    updateOpenAmer: 'OpenAmer-ის განახლება',
    actionRunning: 'მუშაობს',
    actionDone: 'დასრულდა',
    actionFailed: 'ვერ მოხერხდა',
    actionStartedWaiting: 'მოქმედება დაიწყო, სტატუსის ლოდინი...',
    loadingStatus: 'სტატუსის ჩატვირთვა...',
    recentLogs: 'ბოლო ლოგები',
    noLogs: 'ლოგები ჯერ არ ჩატვირთულა.',
    statSessions: 'სესიები',
    statApiCalls: 'API გამოძახებები',
    statTokens: 'ტოკენები შემავალი/გამომავალი',
    statCost: 'სავარ. ღირებულება',
    loadingUsage: 'გამოყენების ჩატვირთვა...',
    retry: 'ხელახლა ცდა',
    dailyTokens: 'დღიური ტოკენები',
    input: 'შემავალი',
    output: 'გამომავალი',
    noDailyActivity: 'დღიური აქტივობა არ არის.',
    topModels: 'ტოპ მოდელები',
    noModelUsage: 'მოდელების გამოყენება ჯერ არ არის.',
    topSkills: 'ტოპ უნარები',
    noSkillActivity: 'უნარების აქტივობა ჯერ არ არის.',
    logFile: 'ლოგის ფაილი',
    logLevel: 'დონე',
    close: 'ბრძანებების ცენტრის დახურვა',
    paletteTitle: 'ბრძანებების პალიტრა',
    back: 'უკან',
    searchPlaceholder: 'სესიების, ხედების და მოქმედებების ძებნა',
    goTo: 'გადასვლა',
    goToSession: 'სესიაზე გადასვლა',
    branches: 'განშტოებები',
    commands: 'ბრძანებები',
    startInBranch: branch => `ახალი საუბარი ${branch}-ში`,
    commandCenter: 'ბრძანებების ცენტრი',
    appearance: 'გარეგნობა',
    settings: 'პარამეტრები',
    changeTheme: 'თემის შეცვლა',
    changeColorMode: 'ფერის რეჟიმის შეცვლა…',
    pets: {
      title: 'ცხოველები',
      placeholder: 'ცხოველების ძებნა…',
      loading: 'იტვირთება petdex გალერეა…',
      error: 'petdex გალერეა მიუწვდომელია.',
      staleBackend: 'გადატვირთე OpenAmer ცხოველების გამოსაყენებლად — ბექენდი ამ ფუნქციამდეა.',
      empty: 'შესაბამისი ცხოველები არ არის.',
      turnOff: 'გამორთვა',
      turnOn: 'ჩართვა',
      installed: 'დაყენებული',
      generatedTag: 'გენერირებული',
      adoptFailed: 'ამ ცხოველის აყვანა ვერ მოხერხდა.',
      toggleFailed: 'ცხოველის გადართვა ვერ მოხერხდა.',
      noneAvailable: 'ცხოველები არ არის — აირჩიე ერთი ქვემოთ დასაყენებლად.'
    },
    generatePet: {
      title: 'ცხოველის გენერირება',
      placeholder: 'აღწერე ცხოველი გენერირებისთვის…',
      promptHint: 'აკრიფე აღწერა, შემდეგ დააჭირე Enter-ს ოთხი იერსახის მონახაზისთვის.',
      readyHint: 'დააჭირე Enter-ს ოთხი იერსახის მონახაზისთვის შენი აღწერიდან.',
      generate: 'გენერირება',
      generating: 'გენერირდება…',
      retry: 'ხელახლა ცდა',
      hatch: 'გამოჩეკვა',
      spawning: 'ჩნდება…',
      hatching: 'შენი ცხოველი იჩეკება…',
      hatchingSub: 'სიცოცხლეს ვაძლევთ…',
      hatched: 'გამოიჩეკა!',
      hatchRow: (_state, done, total) => `კადრის მონახაზი ${done} / ${total}…`,
      hatchComposing: 'ვაწყობთ…',
      hatchSaving: 'თითქმის მზადაა…',
      namePlaceholder: 'დაარქვი სახელი შენს ცხოველს',
      staleBackend: 'განაახლე OpenAmer ცხოველების გენერირებისთვის.',
      backgroundHint: 'შეგიძლია დახურო — OpenAmer შეგატყობინებს, როცა დასრულდება.',
      slowProviderHint: 'შეიძლება რამდენიმე წუთი დასჭირდეს',
      remix: 'რემიქსი',
      remixConfirmTitle: 'გავაკეთო ამ იერსახის რემიქსი?',
      remixConfirmBody: 'ეს ქმნის ახალ მონახაზებს ამის საწყის წერტილად გამოყენებით. შეიძლება რამდენიმე წუთი დასჭირდეს.',
      genericError: 'გენერირება ვერ მოხერხდა — სცადე ხელახლა ან აირჩიე შემოთავაზება.',
      referenceImageTooLarge: 'საცნობი სურათი ძალიან დიდია. გამოიყენე 16 MB-ზე ნაკლები.',
      referenceImageInvalid: 'ამ საცნობი სურათის წაკითხვა ვერ მოხერხდა. სცადე PNG, JPG, WebP ან GIF.',
      adopt: 'აყვანა',
      startOver: 'თავიდან დაწყება'
    },
    installTheme: {
      title: 'თემის ინსტალაცია…',
      pageTitle: 'თემის ინსტალაცია',
      placeholder: 'ძებნა VS Code Marketplace-ში...',
      loading: 'Marketplace-ში ძებნა...',
      error: 'Marketplace მიუწვდომელია.',
      empty: 'შესაბამისი თემები არ არის.',
      install: 'ინსტალაცია',
      installing: 'ინსტალდება...',
      installed: 'დაყენებულია',
      installs: count => `${count} ინსტალაცია`
    },
    settingsFields: 'პარამეტრების ველები',
    mcpServers: 'MCP სერვერები',
    archivedChats: 'დაარქივებული ჩატები',
    sections: {
      maintenance: 'მოვლა',
      sessions: 'სესიები',
      system: 'სისტემა',
      usage: 'გამოყენება'
    },
    sectionDescriptions: {
      maintenance: 'დიაგნოსტიკა, სარეზერვო ასლები, კურატორი და მეხსიერების მონაცემები',
      sessions: 'სესიების ძებნა და მართვა',
      system: 'სტატუსი, ლოგები და სისტემური მოქმედებები',
      usage: 'ტოკენები, ხარჯი და უნარების აქტივობა დროში'
    },
    nav: {
      newChat: {
        title: 'ახალი სესია',
        detail: 'დაიწყე ახალი სესია'
      },
      settings: {
        title: 'პარამეტრები',
        detail: 'OpenAmer Desktop-ის კონფიგურირება'
      },
      skills: {
        title: 'შესაძლებლობები',
        detail: 'უნარები, ხელსაწყოები და MCP სერვერები'
      },
      messaging: {
        title: 'შეტყობინებები',
        detail: 'Telegram-ის, Slack-ის, Discord-ის და სხვების დაყენება'
      },
      artifacts: {
        title: 'არტეფაქტები',
        detail: 'გენერირებული შედეგების დათვალიერება'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · აქტიური სესიები ${count}`,
    days: count => `${count}დღ`,
    actualCost: cost => `რეალური ${cost}`,
    noUsage: period => `ბოლო ${period} დღეში გამოყენება არ არის.`,
    actions: count => `${count} მოქმედება`,
    logSearchPlaceholder: 'ლოგის ხაზების ფილტრი...',
    maintenance: {
      runOps: 'დიაგნოსტიკა',
      doctor: 'doctor-ის გაშვება',
      doctorDesc: 'ინსტალაციის, კონფიგის და პროვაიდერების ჯანმრთელობის შემოწმება',
      securityAudit: 'უსაფრთხოების აუდიტი',
      securityAuditDesc: 'კონფიგისა და უნარების სკანირება რისკიან პარამეტრებზე',
      backup: 'სარეზერვო ასლის შექმნა',
      backupDesc: 'კონფიგის, მეხსიერებების, უნარების და სესიების ZIP-ად შეფუთვა',
      debugShare: 'გაზიარება დებაგისთვის',
      debugShareDesc: 'ატვირთე დაფარული ანგარიში + ლოგები, მიიღე გასაზიარებელი ბმულები (ავტომატურად იშლება 6 საათში)',
      debugShareRunning: 'დებაგ ანგარიშის ატვირთვა...',
      debugShareLinks: 'გაზიარების ბმულები',
      debugShareFailed: 'დებაგის გაზიარება ვერ მოხერხდა',
      copyLink: 'ბმულის კოპირება',
      linkCopied: 'ბმული დაკოპირდა',
      curator: 'უნარების კურატორი',
      curatorDesc: 'ფონური მიმოხილვა, რომელიც არქივებს მოძველებულ, აგენტის მიერ შექმნილ უნარებს',
      curatorPaused: 'შეჩერებულია',
      curatorActive: 'აქტიური',
      curatorDisabled: 'გამორთული',
      curatorLastRun: when => `ბოლო გაშვება ${when}`,
      curatorNeverRan: 'არასდროს გაშვებულა',
      pause: 'შეჩერება',
      resume: 'გაგრძელება',
      runNow: 'ახლა გაშვება',
      memoryData: 'მეხსიერების მონაცემები',
      memoryDataDesc: 'ჩაშენებული მეხსიერების ფაილები, რომლებიც ყველა სესიაში შეჰყავს',
      memoryProvider: name => `აქტიური პროვაიდერი: ${name}`,
      builtinMemory: 'ჩაშენებული',
      memoryFile: 'აგენტის მეხსიერება (MEMORY.md)',
      userFile: 'მომხმარებლის პროფილი (USER.md)',
      bytes: size => size,
      empty: 'ცარიელი',
      resetMemory: 'მეხსიერების განულება',
      resetUser: 'პროფილის განულება',
      resetAll: 'ორივეს განულება',
      resetConfirm: target => `წავშალო ${target}? ამას უკან ვერ დააბრუნებ.`,
      resetDone: files => `წაიშალა ${files}.`,
      resetFailed: 'მეხსიერების განულება ვერ მოხერხდა',
      actionStarted: name => `${name} დაიწყო — ლოგს ვადევნებ თვალს...`,
      actionFailed: name => `${name} ვერ გაეშვა`,
      running: 'მიმდინარეობს...',
      viewLog: 'მოქმედებების ლოგი'
    }
  },
  webhooks: {
    fieldDescription: 'აღწერა',
    fieldDescriptionPlaceholder: 'რას აკეთებს ეს ვებჰუკი (არასავალდებულო)',
    fieldEvents: 'მოვლენები',
    fieldEventsPlaceholder: 'მძიმით გამოყოფილი, დატოვეთ ცარიელი ყველასთვის',
    fieldSkills: 'უნარები',
    fieldSkillsPlaceholder: 'მძიმით გამოყოფილი უნარების სახელები (არასავალდებულო)',
    fieldDeliver: 'მიწოდება',
    fieldDeliverOnly: 'მხოლოდ payload-ის მიწოდება',
    fieldPrompt: 'პრომპტი',
    fieldPromptPlaceholder: 'ინსტრუქციები აგენტისთვის, როდესაც ეს ვებჰუკი გააქტიურდება (არასავალდებულო)',
    nameRequired: 'სახელი სავალდებულოა',
    create: 'შექმნა',
    creating: 'იქმნება...',
    created: 'შექმნილია',
    copy: 'კოპირება',
    deliverOptions: {
      log: 'ლოგი',
      email: 'ელფოსტა',
      github_comment: 'GitHub-ის კომენტარი',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'ვებჰუკების ძებნა...',
    loading: 'იტვირთება ვებჰუკები...',
    loadFailed: 'ვებჰუკები ვერ ჩაიტვირთა',
    subscriptions: (count: number) => `გამოწერები (${count})`,
    hint: 'გამოწერების ცვლილებები ცხლად გადაიტვირთება, როცა მიმღები მუშაობს. გამორთული გამოწერები უარყოფს შემომავალ მოვლენებს.',
    empty: 'ჯერ ვებჰუკ გამოწერები არ არის.',
    disabledTitle: 'ვებჰუკის მიმღები გამორთულია',
    disabledBody:
      'ვებჰუკები საკუთარი გეითვეი პლატფორმაა. ჩართე აქ, რომ მიიღო შემომავალი HTTP მოვლენები; ჩატის არხები საჭიროა მხოლოდ მაშინ, როცა გამოწერა აწვდის Telegram-ს, Discord-ს, Slack-ს ან სხვა არხს.',
    enable: 'ვებჰუკების ჩართვა',
    enabling: 'ჩართვა...',
    enabled: (name: string) => `ჩართული: "${name}"`,
    disabled: (name: string) => `გამორთული: "${name}"`,
    enableRow: 'ჩართვა',
    disableRow: 'გამორთვა',
    delete: 'წაშლა',
    deleting: 'წაშლა...',
    deleted: 'ვებჰუკი წაიშალა',
    deleteTitle: 'ვებჰუკის წაშლა',
    deleteDescPrefix: 'ეს სამუდამოდ წაშლის ',
    deleteDescSuffix: '. ამას უკან ვერ დააბრუნებ.',
    deleteFailed: (name: string) => `"${name}"-ის წაშლა ვერ მოხერხდა`,
    toggleFailed: (name: string) => `"${name}"-ის განახლება ვერ მოხერხდა`,
    newSubscription: 'ახალი გამოწერა',
    restarting: 'გეითვეი იტვირთება...',
    restartNeeded: 'ვებჰუკები ჩართულია, მაგრამ გეითვეის ჯერ გადატვირთვა სჭირდება, სანამ მიმღები ამუშავდება.',
    restartGateway: 'გეითვეის გადატვირთვა',
    restartingGateway: 'გადატვირთვა...',
    restartFailed: (detail: string) => `გეითვეის გადატვირთვა ვერ მოხერხდა${detail}`,
    enabledRestarting: 'ვებჰუკები ჩართულია; გეითვეი იტვირთება...',
    all: '(ყველა)',
    deliverOnly: 'მხოლოდ მიწოდება',
    createdTitle: 'გამოწერა შეიქმნა',
    createdSecretHint: 'დააკოპირე საიდუმლო ახლა — ის მხოლოდ ერთხელ ჩანს.',
    webhookUrl: 'ვებჰუკის URL',
    secretOnce: 'საიდუმლო (ერთხელ ჩანს)',
    done: 'მზადაა',
    fieldName: 'სახელი',
    fieldNamePlaceholder: 'მაგ. github-push',
    createFailed: (detail: string) => `შექმნა ვერ მოხერხდა: ${detail}`
  },
  profiles: {
    close: 'პროფილების დახურვა',
    nameHint: 'პატარა ასოები, ციფრები, დეფისები და ქვედა ხაზები. უნდა დაიწყოს ასოთი ან ციფრით.',
    title: 'პროფილები',
    search: 'პროფილების ძიება...',
    loading: 'პროფილები იტვირთება...',
    newProfile: 'ახალი პროფილი',
    allProfiles: 'ყველა პროფილი',
    showAllProfiles: 'ყველა პროფილის ჩვენება',
    manageProfiles: 'პროფილების მართვა…',
    color: 'ფერი…',
    autoColor: 'ავტო',
    noProfiles: 'ჯერ პროფილები არ არის.',
    selectPrompt: 'აირჩიეთ პროფილი დეტალების სანახავად.',
    refresh: 'პროფილების განახლება',
    refreshing: 'პროფილები ახლდება',
    default: 'ნაგულისხმევი',
    env: 'გარემო',
    defaultBadge: 'ნაგულისხმევი',
    rename: 'სახელის შეცვლა',
    renameMenu: 'გადარქმევა…',
    editSoul: 'SOUL.md-ის რედაქტირება…',
    copySetup: 'დაყენების კოპირება',
    copying: 'კოპირება...',
    modelLabel: 'მოდელი',
    skillsLabel: 'უნარები',
    notSet: 'არ არის დაყენებული',
    soulDesc: 'სისტემური მითითება და პერსონის ინსტრუქციები, ჩაშენებული ამ პროფილში.',
    soulOptional: 'არასავალდებულო',
    soulPlaceholderCloned: 'კლონირებული',
    soulPlaceholderEmpty: 'ცარიელი',
    unsavedChanges: 'შეუნახავი ცვლილებები',
    loadingSoul: 'SOUL.md იტვირთება...',
    emptySoul: 'ცარიელი SOUL.md — დაიწყეთ პერსონის წერა...',
    saving: 'ინახება...',
    saveSoul: 'SOUL.md-ის შენახვა',
    deleteTitle: 'პროფილის წაშლა?',
    deleteDescPrefix: 'ეს წაშლის',
    deleteDescMid: 'და წაშლის მის',
    deleteDescSuffix: 'დირექტორიას. ამის გაუქმება შეუძლებელია.',
    deleting: 'იშლება...',
    createDesc: 'პროფილები დამოუკიდებელი OpenAmer გარემოებია: ცალკეული კონფიგურაცია, უნარები და SOUL.md.',
    nameLabel: 'სახელი',
    cloneFrom: 'კლონირება წყაროდან',
    cloneFromNone: 'არცერთი (ცარიელი)',
    cloneFromDesc: 'აკოპირებს კონფიგურაციას, უნარებსა და SOUL.md-ს არჩეული წყარო პროფილიდან.',
    cloneFromDefault: 'კლონირება ნაგულისხმევიდან',
    cloneFromDefaultDesc: 'დააკოპირეთ კონფიგურაცია, უნარები და SOUL.md თქვენი ნაგულისხმევი პროფილიდან.',
    nameRequired: 'სახელი სავალდებულოა.',
    creating: 'იქმნება...',
    createAction: 'პროფილის შექმნა',
    renameTitle: 'პროფილის გადარქმევა',
    renameDescPrefix: 'გადარქმევა აახლებს პროფილის დირექტორიას და ნებისმიერ სახვევ სკრიპტს',
    renameDescSuffix: '.',
    newNameLabel: 'ახალი სახელი',
    renaming: 'გადარქმევა...',
    created: 'პროფილი შექმნილია',
    renamed: 'პროფილი გადარქმეულია',
    deleted: 'პროფილი წაშლილია',
    setupCopied: 'დაყენების ბრძანება დაკოპირებულია',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `გადასვლა ${name}-ზე`,
    actionsFor: name => `მოქმედებები ${name}-ისთვის`,
    colorFor: name => `ფერი ${name}-ისთვის`,
    setColor: color => `ფერის დაყენება ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `სისტემური ინსტრუქცია / პერსონა ამ პროფილისთვის.
დატოვე ცარიელი ${mode}-ის ნაგულისხმევის შესანარჩუნებლად.`,
    invalidName: hint => `არასწორი სახელი. ${hint}`,
    soulSaved: 'SOUL.md შენახულია',
    failedLoad: 'პროფილები ვერ ჩაიტვირთა',
    failedDelete: 'პროფილის წაშლა ვერ მოხერხდა',
    failedCopy: 'დაყენების ბრძანების კოპირება ვერ მოხერხდა',
    failedLoadSoul: 'SOUL.md ვერ ჩაიტვირთა',
    failedSaveSoul: 'SOUL.md ვერ შეინახა',
    failedCreate: 'პროფილის შექმნა ვერ მოხერხდა',
    failedRename: 'პროფილის გადარქმევა ვერ მოხერხდა'
  },
  artifacts: {
    refreshing: 'არტეფაქტების განახლება',
    indexing: 'ბოლო სესიის არტეფაქტების ინდექსირება',
    tabAll: 'ყველა',
    tabImages: 'სურათები',
    tabFiles: 'ფაილები',
    tabLinks: 'ბმულები',
    noArtifactsTitle: 'არტეფაქტები ვერ მოიძებნა',
    noArtifactsDesc: 'გენერირებული სურათები და ფაილების შედეგები აქ გამოჩნდება, როცა სესიები მათ შექმნიან.',
    failedLoad: 'არტეფაქტების ჩატვირთვა ვერ მოხერხდა',
    openFailed: 'გახსნა ვერ მოხერხდა',
    itemsImage: 'სურათები',
    itemsLink: 'ბმულები',
    itemsFile: 'ფაილები',
    itemsGeneric: 'ელემენტები',
    zero: '0',
    colTitleLink: 'ბმულის სათაური',
    colTitleFile: 'სახელი',
    colTitleDefault: 'სათაური / სახელი',
    colLocationLink: 'URL',
    colLocationFile: 'ბილიკი',
    colLocationDefault: 'მდებარეობა',
    colSession: 'სესია',
    kindImage: 'სურათი',
    kindFile: 'ფაილი',
    kindLink: 'ბმული',
    chat: 'ჩატი',
    copyUrl: 'URL-ის კოპირება',
    copyPath: 'ბილიკის კოპირება',
    search: 'არტეფაქტების ძებნა...',
    refresh: 'არტეფაქტების განახლება',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `გადადი ${itemLabel} გვერდზე ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'ახალი სესია',
      skills: 'შესაძლებლობები',
      messaging: 'შეტყობინებები',
      artifacts: 'არტეფაქტები'
    },
    searchAria: 'სესიების ძიება',
    searchPlaceholder: 'სესიების ძიება…',
    clearSearch: 'ძიების გასუფთავება',
    results: 'შედეგები',
    pinned: 'მიმაგრებული',
    sessions: 'სესიები',
    cronJobs: 'Cron-ის ამოცანები',
    groupAriaGrouped: 'სესიების ერთ სიად ჩვენება',
    noMatch: query => `არცერთი სესია არ ემთხვევა “${query}”.`,
    groupAriaUngrouped: 'სესიების დაჯგუფება სამუშაო სივრცის მიხედვით',
    showProjects: 'პროექტების ჩვენება',
    showSessions: 'სესიების ჩვენება',
    groupTitleGrouped: 'სესიების დაჯგუფების გაუქმება',
    groupTitleUngrouped: 'დაჯგუფება სამუშაო სივრცის მიხედვით',
    allPinned: 'აქ ყველაფერი დამაგრებულია. მოხსენი ჩატის დამაგრება, რომ ბოლოში გამოჩნდეს.',
    shiftClickHint: 'Shift-დაწკაპუნება ჩატზე დასამაგრებლად',
    noWorkspace: 'სამუშაო სივრცე არ არის',
    noProject: 'პროექტი არ არის',
    projectEmpty: 'ჯერ სესიები არ არის',
    noSessions: 'ჯერ სესიები არ არის',
    projects: {
      sectionLabel: 'პროექტები',
      newButton: 'ახალი პროექტი',
      createTitle: 'ახალი პროექტი',
      createDesc: 'დაარქვი სახელი სამუშაო სივრცეს და დაამატე ერთი ან მეტი საქაღალდე.',
      renameTitle: 'პროექტის გადარქმევა',
      addFolderTitle: 'საქაღალდის დამატება',
      namePlaceholder: 'მაგ. Skunkworks',
      foldersLabel: 'საქაღალდეები',
      ideaLabel: 'იდეა',
      ideaPlaceholder: 'რაზეა ეს პროექტი? (ინახება IDEA.md-ში)',
      ideaGenerate: 'იდეის გენერირება',
      ideaGenerating: 'გენერირდება…',
      ideaShuffle: 'შაბლონების არევა',
      noFolders: 'ჯერ საქაღალდეები არ არის დამატებული.',
      addFolder: 'საქაღალდის დამატება',
      primaryBadge: 'მთავარი',
      removeFolder: 'მოცილება',
      create: 'შექმნა',
      menu: 'პროექტის მოქმედებები',
      menuRename: 'გადარქმევა',
      menuAppearance: 'გარეგნობა',
      noColor: 'ფერის გარეშე',
      menuAddFolder: 'საქაღალდის დამატება',
      menuSetActive: 'აქტიურად დაყენება',
      menuDelete: 'წაშლა',
      reveal: 'საქაღალდეში ჩვენება',
      copyPath: 'ბილიკის კოპირება',
      removeFromSidebar: 'გვერდითი ზოლიდან დამალვა',
      createFailed: 'პროექტის შექმნა ვერ მოხერხდა',
      staleBackend:
        'განაახლე OpenAmer ბექენდი პროექტების შესაქმნელად — შენი ბექენდი უფრო ძველია ვიდრე ეს დესკტოპ აპი (პარამეტრები → განახლებები → ბექენდი).',
      deleteConfirm: 'ეს შლის შენახულ პროექტს OpenAmer-იდან. ფაილები, git რეპოზიტორიები და worktrees უცვლელი რჩება.',
      startWork: 'ახალი worktree',
      newWorktreeTitle: 'ახალი worktree',
      newWorktreeDesc: 'დაარქვი სახელი განშტოებას ამ worktree-სთვის.',
      branchPlaceholder: 'მაგ. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'განშტოებების ძებნა…',
      baseBranchNone: 'განშტოებები ვერ მოიძებნა',
      startWorkFailed: 'worktree-ს შექმნა ვერ მოხერხდა',
      convertBranch: 'განშტოების კონვერტაცია…',
      convertBranchTitle: 'განშტოების კონვერტაცია',
      convertBranchDesc: 'გახსენი checkout-ში მყოფი განშტოებები, ან შექმენი worktree თავისუფალი განშტოებისთვის.',
      convertBranchPlaceholder: 'განშტოებების ძებნა…',
      convertBranchInstead: 'არსებული განშტოების კონვერტაცია',
      branchOpenExisting: 'ღია',
      branchSwitchHome: 'home-ის გადართვა',
      branchCreateWorktree: 'ახალი worktree',
      branchesLoading: 'იტვირთება განშტოებები…',
      noBranches: 'განშტოებები ვერ მოიძებნა',
      removeWorktree: 'worktree-ს მოცილება',
      removeWorktreeFailed: 'worktree ვერ მოიხსნა (შეუნახავი ცვლილებები?)',
      removeWorktreeConfirm:
        'მოხსენი git-იდან (შლის worktree საქაღალდეს; განშტოება რჩება), ან უბრალოდ დამალე ზოლი გვერდითი ზოლიდან და დატოვე worktree დისკზე.',
      removeWorktreeDirty:
        'ამ worktree-ს აქვს შეუნახავი ცვლილებები. მოხსენი იძულებით (ყრის ამ ცვლილებებს), ან უბრალოდ დამალე ზოლი და დატოვე დისკზე.',
      forceRemove: 'იძულებით მოცილება',
      enter: label => `${label}-ის გახსნა`,
      reorder: label => `${label}-ის გადალაგება`,
      toggle: label => `${label} სესიების გადართვა`,
      back: 'ყველა პროექტი'
    },
    newSessionIn: label => `ახალი სესია ${label}-ში`,
    showMoreIn: (count, label) => `კიდევ ${count} ${label}-ში`,
    loading: 'იტვირთება…',
    loadMore: 'მეტის ჩატვირთვა',
    loadCount: step => `კიდევ ${step} ჩატვირთვა`,
    row: {
      pin: 'დამაგრება',
      unpin: 'დამაგრების მოხსნა',
      copyId: 'ID-ის კოპირება',
      export: 'ექსპორტი',
      branchFrom: 'განშტოება',
      rename: 'გადარქმევა',
      archive: 'არქივი',
      newWindow: 'ახალი ფანჯარა',
      hideTabBar: 'ჩანართების ზოლის დამალვა',
      openInNewTab: 'ახალ ჩანართში გახსნა',
      openInSplit: 'გაყოფილში გახსნა',
      copyIdFailed: 'სესიის ID-ის კოპირება ვერ მოხერხდა',
      actionsFor: title => `მოქმედებები ${title}-ისთვის`,
      sessionActions: 'სესიის მოქმედებები',
      sessionRunning: 'სესია მუშაობს',
      needsInput: 'საჭიროა შენი შეყვანა',
      waitingForAnswer: 'შენს პასუხს ელოდება',
      finishedUnread: 'დასრულდა — წაუკითხავი',
      backgroundRunning: 'ფონური დავალება მუშაობს',
      handoffOrigin: platform => `გადმოცემულია ${platform}-იდან`,
      ownedByProfile: profile => `პროფილი: ${profile}`,
      renamed: 'გადაერქვა',
      renameFailed: 'გადარქმევა ვერ მოხერხდა',
      renameTitle: 'სესიის გადარქმევა',
      renameDesc: 'დაარქვი ამ ჩატს დასამახსოვრებელი სათაური. დატოვე ცარიელი გასასუფთავებლად.',
      untitledPlaceholder: 'უსათაურო სესია',
      untitledChat: id => `ჩატი ${id}`,
      ageNow: 'ახლა',
      ageDay: 'დღ',
      ageHour: 'სთ',
      ageMin: 'წთ'
    },
    dateDivider: {
      today: 'დღეს ადრე',
      yesterday: 'გუშინ',
      thisWeek: 'ამ კვირაში ადრე',
      lastWeek: 'გასულ კვირას',
      thisMonth: 'ამ თვეში ადრე'
    }
  },
  composer: {
    queueStuckTitle: 'რიგში მყოფი შეტყობინება არ გაიგზავნა',
    queueStuckBody: 'რიგში მყოფი ნაბიჯი გაგზავნას ვერ ახერხებდა. ის კვლავ რიგშია — სცადეთ ხელახლა გაგზავნა.',
    previewUnavailable: 'გადახედვა მიუწვდომელია',
    dictating: 'კარნახი',
    preparingAudio: 'აუდიოს მომზადება',
    speakingResponse: 'პასუხის ხმამაღლა კითხვა',
    readingAloud: 'ხმამაღლა კითხვა',
    themeSuggestions: 'დესკტოპის თემების შეთავაზებები',
    noMatchingThemes: 'შესაბამისი თემები არ მოიძებნა.',
    themeTryPre: 'სცადეთ',
    themeTryPost: '.',
    attachLabel: 'მიმაგრება',
    files: 'ფაილები…',
    folder: 'საქაღალდე…',
    images: 'სურათები…',
    pasteImage: 'სურათის ჩასმა',
    promptSnippets: 'პრომპტის ფრაგმენტები…',
    tipPre: 'რჩევა: აკრიფეთ',
    tipPost: 'რომ ფაილები პირდაპირ მიუთითოთ.',
    snippetsTitle: 'პრომპტის ფრაგმენტები',
    snippetsDesc: 'აირჩიეთ საწყისი პრომპტი კომპოზიტორში ჩასასმელად.',
    dropFiles: 'ჩააგდეთ ფაილები მისამაგრებლად',
    dropSession: 'ჩააგდეთ ამ ჩატის მისაბმელად',
    snippets: {
      codeReview: {
        label: 'კოდის მიმოხილვა',
        description:
          'შეამოწმეთ მიმდინარე ცვლილება რეგრესიებზე, გამოტოვებულ კიდურ შემთხვევებზე და გამოტოვებულ ტესტებზე.',
        text: 'გთხოვთ, გადახედეთ ამას ხარვეზებზე, რეგრესიებსა და გამოტოვებულ ტესტებზე.'
      },
      implementationPlan: {
        label: 'განხორციელების გეგმა',
        description: 'დახაზეთ მიდგომა კოდის შეცვლამდე, რომ დიფი ფოკუსირებული დარჩეს.',
        text: 'გთხოვთ, კოდის შეცვლამდე შეადგინეთ მოკლე განხორციელების გეგმა.'
      },
      explainThis: {
        label: 'ახსენით ეს',
        description: 'გაიარეთ, როგორ მუშაობს არჩეული კოდი და მიუთითეთ მთავარ ფაილებზე.',
        text: 'გთხოვთ, ახსენით როგორ მუშაობს ეს და მიმითითეთ მთავარ ფაილებზე.'
      }
    },
    stopShort: 'შეჩერება',
    endConversation: 'ხმოვანი საუბრის დასრულება',
    endShort: 'დასრულება',
    stopDictation: 'კარნახის შეჩერება',
    transcribingDictation: 'კარნახი ტრანსკრიბირდება',
    voiceDictation: 'ხმოვანი კარნახი',
    speakReplies: 'პასუხების ხმამაღლა წაკითხვა',
    stopSpeakingReplies: 'პასუხების ხმამაღლა წაკითხვის შეჩერება',
    lookupLoading: 'მიმდინარეობს ძიება…',
    lookupNoMatches: 'დამთხვევები არ არის.',
    lookupTry: 'სცადეთ',
    lookupOr: 'ან',
    commonCommands: 'საერთო ბრძანებები',
    hotkeys: 'მალსახმობები',
    helpFooter: 'ხსნის სრულ პანელს · backspace ხურავს',
    commandDescs: {
      '/help': 'ბრძანებებისა და მალსახმობების სრული სია',
      '/clear': 'ახალი სესიის დაწყება',
      '/resume': 'წინა სესიის გაგრძელება',
      '/details': 'ტრანსკრიპტის დეტალურობის დონის მართვა',
      '/copy': 'არჩეულის ან ასისტენტის ბოლო შეტყობინების კოპირება',
      '/quit': 'openamer-დან გასვლა'
    },
    hotkeyDescs: {
      'composer.mention': 'ფაილების, საქაღალდეების, URL-ების, git-ის მითითება',
      'composer.slash': 'slash ბრძანებების პალიტრა',
      'composer.help': 'ეს სწრაფი დახმარება (დასახურად delete)',
      'composer.sendNewline': 'გაგზავნა · Shift+Enter ახალი ხაზისთვის',
      'composer.sendQueued': 'რიგში მდგომი შემდეგი ტურის გაგზავნა',
      'keybinds.openPanel': 'ყველა კლავიატურის მალსახმობი',
      'composer.cancel': 'პოპოვერის დახურვა · გაშვების გაუქმება',
      'composer.history': 'პოპოვერის / ისტორიის მონაცვლეობა'
    },
    attachUrlTitle: 'URL-ის მიმაგრება',
    attachUrlDesc: 'OpenAmer მოიტანს გვერდს და მას ამ ტურის კონტექსტად ჩართავს.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'შეიყვანეთ სრული URL, მაგ.',
    attach: 'მიმაგრება',
    attachmentOnly: 'ტური მხოლოდ მიმაგრებით',
    emptyTurn: 'ცარიელი ტური',
    editingInComposer: 'რედაქტირება კომპოზერში',
    editingQueuedInComposer: 'რიგში მდგომი ტურის რედაქტირება კომპოზერში',
    queueEdit: 'რედაქტირება',
    queueSendNext: 'შემდეგი',
    message: 'შეტყობინება',
    wakingProfile: profile => `ვაღვიძებ ${profile}-ს…`,
    placeholderStarting: 'OpenAmer იწყება...',
    placeholderReconnecting: 'ხელახლა ვუკავშირდები OpenAmer-ს…',
    placeholderFollowUp: 'გამომძახებელი შეტყობინების გაგზავნა',
    newSessionPlaceholders: [
      'რას ვაშენებთ?',
      'მიეცი OpenAmer-ს დავალება',
      'რა გიფიქრია?',
      'აღწერე, რა გჭირდება',
      'რას მივხედოთ?',
      'ჰკითხე ყველაფერი',
      'დაიწყე მიზნით'
    ],
    followUpPlaceholders: [
      'გაგზავნე გაგრძელება',
      'დაამატე მეტი კონტექსტი',
      'დააზუსტე მოთხოვნა',
      'რა შემდეგ?',
      'გააგრძელე ასე',
      'წაიყვანე უფრო შორს',
      'შეცვალე ან გააგრძელე'
    ],
    startVoice: 'ხმოვანი საუბრის დაწყება',
    queueMessage: 'შეტყობინების რიგში დაყენება',
    steer: 'მიმდინარე გაშვების მართვა',
    stop: 'შეჩერება',
    send: 'გაგზავნა',
    speaking: 'ვლაპარაკობ',
    transcribing: 'ტრანსკრიბირება',
    thinking: 'ვფიქრობ',
    muted: 'ხმა გამორთულია',
    listening: 'ვუსმენ',
    muteMic: 'მიკროფონის გამორთვა',
    unmuteMic: 'მიკროფონის ჩართვა',
    stopListening: 'მოსმენის შეჩერება და გაგზავნა',
    queued: count => `${count} რიგში`,
    queuedPaused: count => `${count} რიგში — შეჩერებული`,
    attachments: count => `${count} დანართი${count === 1 ? '' : 's'}`,
    queueSend: 'გაგზავნა',
    queueDelete: 'წაშლა',
    queueResume: 'გაგრძელება',
    queueResumeTip: 'შეჩერებულია Stop-ით — განაახლე რიგში მდგომი ნაბიჯების გაგზავნა',
    previewLabel: label => `გადახედვა ${label}`,
    couldNotPreview: label => `${label}-ის გადახედვა ვერ მოხერხდა`,
    removeAttachment: label => `${label}-ის მოცილება`,
    url: 'URL…',
    promptLab: {
      title: 'პრომპტ ლაბი',
      description: 'მოძებნეთ, დაათვალიერეთ თემების მიხედვით ან შეინახეთ საკუთარი პრომპტები.',
      searchPlaceholder: 'პრომპტების მოძებნა',
      saved: 'შენახული პრომპტები',
      savedEmpty: 'ჯერ არ არის შენახული პრომპტები',
      topicsTitle: 'თემები',
      showLess: 'ნაკლების ჩვენება',
      showMore: 'მეტის ჩვენება',
      filterAll: 'ყველა',
      filterCore: 'OpenAmer',
      filterOwn: 'ჩემი',
      empty: 'შესაბამისი პრომპტი არ არის',
      emptyHint: 'აირჩიეთ სხვა თემა ან გაასუფთავეთ ძებნა.',
      newPrompt: 'ახალი პრომპტი',
      newPromptTitle: 'სათაური',
      newPromptBody: 'პრომპტის ტექსტი [ადგილმასნიშნებით]',
      savePrompt: 'პრომპტის შენახვა',
      cancelPrompt: 'გაუქმება',
      bookmark: 'პრომპტის სანიშნეში დამატება',
      unsavePrompt: 'სანიშნის წაშლა',
      removePrompt: 'პრომპტის წაშლა',
      suggestedByCore: 'OpenAmer-ის შემოთავაზებული',
      createdByYou: 'თქვენ მიერ შექმნილი',
      insertHint: 'პრომპტზე დაჭერა ჩასვამს მას შედგენის ველში',
      topics: {
        analyze: 'გაანალიზება',
        ask: 'კითხვა',
        assist: 'დახმარება',
        followUp: 'შემდეგი ნაბიჯები',
        code: 'კოდირება',
        create: 'შექმნა',
        edit: 'რედაქტირება',
        learn: 'სწავლა',
        optimize: 'ოპტიმიზაცია',
        personalize: 'პერსონალიზაცია',
        prepare: 'მომზადება',
        troubleshoot: 'პრობლემების გადაჭირვა'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'შეადარეთ AI-ის დახმარებით განსაზღვრული ანალიზი ხელით ანალიზს [მიზნის] მიხედვით: ძლიერებები, ბრუნი წერტილები და რომელი მეთოდი რომელ შემთხვევაში იგრძლევა.',
          title: 'შეადარეთ AI ხელით ანალიზს'
        },
        'compare-options': {
          body: 'ჩამოთვალეთ [ვარიანტი A]-სა და [ვარიანტი B]-ის უპირატესობები და უნაკლებობები [პროექტის] მიხედვით ერთ და იმავე კრიტერიუმებით, შემდეგ შეიძლება ერთი მიზნით და მიზეზით.',
          title: 'შეაფასეთ ვარიანტი A და B'
        },
        'compare-history': {
          body: 'შეადარეთ, როგორ მოქმედებდა [პროექტები ან მიდგომები] [პერიოდის განმავლობაში], და გამოიყვანეთ გაკვეთილები, რომლებიც ამჟერაც ძალაშია.',
          title: 'შეადარეთ წინა შედეგებს'
        },
        'summarize-differences': {
          body: 'შეაჯამეთ [ხელსაწყო 1]-სა და [ხელსაწყო 2]-ის ძირითადი განსხვავებები [გამოყენების სფეროს] მიხედვით ცხრილში: შეიძლება, ღირება, ძლიერება, რისკი.',
          title: 'შეაჯამეთ ხელსაწყოების განსხვავებები'
        },
        'root-cause': {
          body: 'გაანალიზეთ [სიმპტომი] და განაცვლეთ ძირითადი მიზეზი გვერდითი ეფექტისგან. თითოეული ჰიპოთეზისთვის დაუსახელეთ შემოწმება, რომელიც მას გამოცრუნებს.',
          title: 'განაცვალეთ მიზეზი სიმპტომისგან'
        },
        'measure-claim': {
          body: 'ჩემი მოთხვავია [მოთხვავი]. განსაზღვრეთ ზუსტი გაზომვა, რომელიც დაადასტურებს ან გამოცრუნებს მას, შემდეგ შეასრულეთ და მოგვაცნობეთ რიცხვი.',
          title: 'გარდაქმენეთ მოთხვავი გაზომვად'
        },
        'clarify-scope': {
          body: 'სანამ დააიმპლენტირებთ [ამოცარებას], დამიკითხეთ ხუთი კითხვა, რომლების პასუხები ყველაზე მეტ შეცვლიდა დიზაინს.',
          title: 'დაზუსტება დაშვებამდე'
        },
        'challenge-assumptions': {
          body: 'ყველა ატანასის სია, რომელიც ეს პლანი აკონტროლებს [region]-ზე. ნახეთ, რომელები ვერიფიცირებულია, ხოლო რომელები მხოლოდ suppositions (გამოყენებები)ა.',
          title: 'დამოწმებული ათანასის გამოსახვა'
        },
        'whats-missing': {
          body: 'რა აქვსmissing here [goal]-ისთვის, რომ ვთქვათ, რომ დავerge? ენახეთabsence of evidence, tests, docs და error handling-ს különად.',
          title: 'რა még missingა'
        },
        'decision-record': {
          body: 'წერეთ მოთხოვნილი დეკიციის ჩანაწერი [decision]-ისთვის: context, options considered, choice, consequences, და რა იქნებოდა, რათა ის დაბრუნდეს.',
          title: 'დეკიციის ჩანაწერის წერა'
        },
        'second-opinion': {
          body: 'ტაკეთეთ სკეტკი [plan ან code]-ზე. სადაც იქნება, რომ ვთქვათ, რომ ის დაწყდება, და რა არის ყველაზე-cheapest guard-ი?',
          title: 'მიიღეთ მეორე მოსაზრება'
        },
        'plan-my-day': {
          body: 'დალაგეთ ამ პროექტში ღია სამუშაოები ზემოქმედების მიხედვით და აირჩიეთ სამი რამ, რაც უნდა გავაკეთო დღეს, თითოეული მიზეზით',
          title: 'დღის პლანირება'
        },
        'summarize-thread': {
          body: 'შეჯამეთ ეს საუბარი: მიღებული გადაწყვეტილებები, ღია კითხვები და მომდევნო ნაბიჯები. შეინარჩუნეთ 150 სიტყვის ფარგლებში',
          title: 'შეჯამეთ ეს ნაკადი'
        },
        'draft-reply': {
          body: 'მოგვწერეთ პასუხის მონახაზი [message]-სთვის ჩემს ხმის მიხედვით: მოკლე, ფაქტობრივი, ზედმეტი არ იყოს. მიუთითეთ ერთი რამ, რაც ჯერ კიდევ მჭირდება მათგან',
          title: 'მოგვწერეთ პასუხის მონახაზი'
        },
        checklist: {
          body: 'გადაიყვანეთ [goal] დალაგებულ შემოწმების სიად თითოეული ელემენტისთვის გადამოწმების ნაბიჯით, რათა არაფერი ჩაინიშნოს დასრულებულად, თუ არ არის მტკიცებულება',
          title: 'გადაიყვანეთ ეს შემოწმების სიად'
        },
        'meeting-notes': {
          body: 'გადაიყვანეთ ეს შენიშვნები მოქმედებებად მფლობელით და შემდეგ ნაბიჯით, შემდეგ ჩამოთვალეთ, რაც ჯერ კიდევ არ არის გადაწყვეტილი',
          title: 'შენიშვნები მოქმედებებად'
        },
        'resume-work': {
          body: 'კითხულეთ ამ პროექტის მიმდინარე მდგომარეობა და მომაწოდეთ ზუსტად, სად შევაჩერეთ, რა არის გადამოწმებული და შემდეგი ერთი ნაბიჯი',
          title: 'გაგრძელეთ, სადაც შევაჩერეთ'
        },
        'find-open-todos': {
          body: 'ძებნეთ ამ პროექტში TODO, FIXME და ნახევრად დასრულებული კოდის გზები, შემდეგ დააფასეთ რისკის მიხედვით, თუ დატოვებთ მათ მარტო',
          title: 'იპოვეთ ღია დასასრულები'
        },
        'recap-session': {
          body: 'შეჯამეთ ბოლო სესია [topic]-ზე: რა შეიცვალა დისკზე, რა მხოლოდ მოითხოვდა და რა ჯერ კიდევ საჭიროებს დამტკიცებას',
          title: 'შეჯამეთ ბოლო სესია'
        },
        'catch-up-changes': {
          body: 'აჩვენეთ, რა შეიცვალა ამ რეპოში [date or commit]-ის შემდეგ და გამოარჩევთ ქცევის ცვლილებებს რეფაქტორებიდან და ფორმატირებიდან',
          title: 'ცვლილებების გადახედვა'
        },
        'restore-context': {
          body: 'ჩემი კონტექსტის აღდგენა [task]‑ისთვის რეპოდან და შენიშვნებიდან: რას აკეთებს, როგორ ტესტირდება და სად ხშირად ავარირდება',
          title: 'ჩემი კონტექსტის აღდგენა'
        },
        'code-review': {
          body: 'გადახედე მიმდინარე ცვლილება რეგრესიის, გამოტოვებული კიდე შემთხვევებისა და დაკარგული ტესტებისათვის. შედეგები გადმოგზავნი სერიოზულობის, ფაილისა და ხაზის მიხედვით',
          title: 'კოდის გადახედვა'
        },
        'implementation-plan': {
          body: 'წერე მოკლე განხორციელების გეგმა, სანამ კოდს შეწვდები: ფაილები, ცვლილებების მიმდევრობა, რისკები და თითოეული ნაბიჯის შემოწმება',
          title: 'შესრულების გეგმა'
        },
        'explain-this': {
          body: 'განმარტე, როგორ მუშაობს და მიუთითე ძირითადი ფაილები: შესვლის წერტილი, მონაცემთა ნაკადი და არაოჩნეველი ნაწილი',
          title: 'ამ კოდის ახსნა'
        },
        'write-tests': {
          body: 'წერე ტესტები, რომლებიც ამ ცვლილებას აკლია, მათ შორის ერთი, რომელიც წარუმატებელია გასწორებამდე. გაუშვი ისინი და აჩვენე შედეგები',
          title: 'აკლული ტესტების დაწერა'
        },
        'find-bug': {
          body: 'იპოვე, რატომ ხდება [symptom]. თითოეული ჰიპოთეზა ერთი-ერთი, დაამტკიცე ან გააუქმე მას გაზომვით, და მხოლოდ შემდეგ შეცვალე კოდი',
          title: 'იპოვე შეცდომა'
        },
        'tighten-diff': {
          body: 'შემცირე ეს ცვლილება ყველაზე მცირე განსხვავებაზე, რომელიც ამ პრობლემას გადაწყვეტს. ჩამოთვალე, რაც დატოვებ და რატომ',
          title: 'შეინარჩუნე diff‑ს პატარა'
        },
        'scaffold-feature': {
          body: 'შეადგინე [feature]‑ის სრული სტრუქტურა: მონაცემთა მოდელი, შესვლის წერტილი, ტესტები და დოკუმენტები. მიუთითე ყველა შექმნილი ფაილი',
          title: 'შეადგინე ფუნქცია'
        },
        'write-readme': {
          body: 'წერე README‑ს ამ პროექტისთვის: რას აკეთებს, როგორ გაუშვება, როგორ შემოწმდეს მუშაობა და ცნობილი შეზღუდვები',
          title: 'README‑ის დაწერა'
        },
        'api-endpoint': {
          body: 'დაამატე [resource]‑ის endpoint: რაუნტი, გადამოწმება, შეცდომის შემთხვევები და თითოეული შემთხვევისთვის ტესტი. მიჰყევი არსებულ ნიმუშებს',
          title: 'endpoint‑ის დამატება'
        },
        'ui-component': {
          body: 'შექმენი [component] არსებული პრიმიტივებით: მდგომარეობები ჩატვირთვის, ცარიელ, შეცდომის და სრული, ასევე კლავიატურის წვდომა',
          title: 'UI კომპონენტის შექმნა'
        },
        'sample-data': {
          body: 'გენერირება რეალისტური მაგალითი მონაცემები [entity]‑ისთვის: 20 მწკრივი, რომლებიც აჩვენებს UI‑ს გადაჭარბებული შემთხვევებს',
          title: 'მაგალითი მონაცემების გენერირება'
        },
        'rename-across': {
          body: 'გადაარქვით სახელი [old name]-ს [new name]-ით ყველგან, სადაც ის გამოიყენება, მათ შორის ტესტებში, დოკუმენტაციასა და კონფიგურაციაში. რედაქტირებამდე აჩვენეთ სია.',
          title: 'სახელის შეცვლა კოდის ბაზაში'
        },
        'extract-function': {
          body: 'გამოიტანეთ [block] ცალკე დასახელებულ ფუნქციაში ტესტით. შეინარჩუნეთ იდენტური ქცევა და განმარტეთ, რატომ არის ეს სახელი სწორი.',
          title: 'ფუნქციის გამოტანა'
        },
        'migrate-api': {
          body: 'გადაიტანეთ [call site] [new API]-ზე. ჩამოთვალეთ ქცევის ყველა განსხვავება და თითოეული დაფარეთ ტესტით.',
          title: 'მიგრაცია ახალ API-ზე'
        },
        'update-deps': {
          body: 'განაახლეთ [dependency] უახლეს თავსებად ვერსიამდე, გაუშვით შემოწმებები და შეტყობინეთ, რა დაირღვა და მოიტანეთ შესწორების diff.',
          title: 'დამოკიდებულებების განახლება'
        },
        'format-pass': {
          body: 'გაუშვით ფორმატირება [path]-ზე ცალკე commit-ად, რათა შემდეგი რეალური ცვლილება იყოს წაკითხვადი. დაამტკიცეთ, რომ diff მხოლოდ ფორმატირებას ეხება.',
          title: 'მხოლოდ ფორმატირება'
        },
        'tour-codebase': {
          body: 'გამიტარეთ კოდის ბაზის მიმოხილვა: ხუთი ფაილი, რომლებიც ყველაფერს განმარტავს, სწორი თანმიმდევრობით, თითო წინადადებით.',
          title: 'კოდის ბაზის ტური'
        },
        'teach-concept': {
          body: 'მასწავლეთ [concept], დაყრდნობით იმაზე, რაც უკვე ვიცი [related thing]-ის შესახებ, ერთი პრაქტიკული მაგალითითა და ერთი შეცდომის მაგალითით.',
          title: 'კონცეფციის სწავლება'
        },
        'trace-dataflow': {
          body: 'გამოყოლეთ [value] იქიდან, სადაც ის სისტემაში შედის, იქამდე, სადაც ის ინახება და რენდერდება. დაასახელეთ თითოეული ეტაპი ფაილისა და ფუნქციის მიხედვით.',
          title: 'მონაცემთა ნაკადის თვალთვალება'
        },
        'quiz-me': {
          body: 'გამომიტესტეთ [topic] ხუთი კითხვით, რომლებიც სულ უფრო რთულდება, შემდეგ კი განმარტეთ ის კითხვები, რომლებზეც ვერ ვუპასუხე.',
          title: 'ტესტირება'
        },
        'reading-list': {
          body: 'მომცეთ მოკლე საკითხავი სია [topic]-ზე: ჯერ პირველადი წყაროები, თითოეულისთვის კი ის, რას პასუხობს და რას არა.',
          title: 'საკითხავი სიის შედგენა'
        },
        'profile-hotpath': {
          body: 'გააკეთეთ [path or function]-ის პროფაილირება და დაასახელეთ სამი ყველაზე რესურსტევადი წერტილი ციფრებით. არაფერი შეცვალოთ გაზომვის გამეორებამდე.',
          title: 'ცხელი გზის პროფაილირება'
        },
        'reduce-tokens': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ტოკენების ღირებულების შემცირება'
        },
        'cache-plan': {
          body: 'შეიმუშავეთ ქეში [call]-ისთვის: გასაღები, ინვალიდაცია, მოძველების რისკი და ტესტი, რომელიც ამტკიცებს, რომ მოძველებული წაკითხვა შეუძლებელია.',
          title: 'ქეშის დამატება'
        },
        'query-tuning': {
          body: 'გააუმჯობესეთ [query]-ის სისწრაფე და აჩვენეთ გეგმა მანამდე და შემდეგ. თუ გეგმა არ შეიცვლება, აღნიშნეთ ეს და შეწყვიტეთ.',
          title: 'მოთხოვნის ოპტიმიზაცია'
        },
        'bundle-size': {
          body: 'განმარტეთ, რამ გაზარდა [bundle] [size]-ით და წაშალეთ ის ქცევის შეცვლის გარეშე. დაამტკიცეთ ზომის განსხვავება.',
          title: 'ბანდლის შემცირება'
        },
        'set-tone': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ტონალობის განსაზღვრა'
        },
        'set-format': {
          body: 'ჯერ მიპასუხეთ შედეგით, შემდეგ კი მაქსიმუმ სამი დამხმარე ხაზით. შესავლის და დასკვნის გარეშე.',
          title: 'პასუხის ფორმატის განსაზღვრა'
        },
        'define-boundaries': {
          body: 'დაიმახსოვრეთ ეს წესები ამ პროექტისთვის: ყოველთვის [გააკეთეთ ეს], არასოდეს [გააკეთოთ ის]. გამოიყენეთ ისინი განმეორებითი კითხვის გარეშე.',
          title: 'რა გაკეთდეს და რა არა'
        },
        'remember-context': {
          body: 'შეინახეთ ეს როგორც მუდმივი კონტექსტი: [fact]. გამოიყენეთ მომავალ სესიებში კითხვის გარეშე.',
          title: 'კონტექსტის დამახსოვრება'
        },
        'explain-my-style': {
          body: 'გადაიკითხეთ ჩემი ბოლო შეტყობინებები, აღწერეთ ჩემი მუშაობის სტილი ხუთ პუნქტად და მითხარით, რა უნდა შეცვალოთ მის მოსარგებად.',
          title: 'სტილის გაანალიზება'
        },
        'release-checklist': {
          body: 'წერეთ გამოშვების შემოწმების სია [version]-ისთვის: რა არის გადამოწმებული, რა გამოაქვეყნდება, რა არის გამოცხადებული და როლბექის ტრიგერი',
          title: 'რელიზის ჩეკლისტი'
        },
        'migration-plan': {
          body: 'დაწერეთ მიგრაციის გეგმა [change]-ისთვის: ნაბიჯების თანმიმდევრობა, რა გაეშვება ორჯერ უსაფრთხოდ და როგორ გადამოწმდება თითოეული ეტაპი.',
          title: 'მიგრაციის გეგმა'
        },
        'test-plan': {
          body: 'დაწერეთ ტესტირების გეგმა [feature]-ისთვის: მნიშვნელოვანი შემთხვევები, თითო ტესტი თითოეულზე და რომელი დაწერთ პირველად.',
          title: 'ტესტირების გეგმა'
        },
        'risk-register': {
          body: 'ჩამოთვალეთ [plan]-ის რისკები ალბათობით, გავლენით და თითოეულისთვის ყველაზე იაფი ადრეული სიგნალით.',
          title: 'რისკების რეესტრი'
        },
        'rollback-plan': {
          body: 'დაწერეთ რელიზის გაუქმების (rollback) გეგმა [change]-ისთვის: ზუსტი უკანდაბრუნების ნაბიჯები, რა მონაცემები უნდა შენარჩუნდეს და როგორ დაამტკიცოთ, რომ გაუქმება წარმატებით დასრულდა.',
          title: 'გაუქმების გეგმა'
        },
        'debug-repro': {
          body: 'ააგე [bug]-ის უმცირესი რეპროდუქცია და აჩვენე, რომ ვარდება. ნუ შეასწორებ, სანამ რეპროდუქცია საიმედო არ გახდება.',
          title: 'ააგე რეპროდუქცია'
        },
        'read-stacktrace': {
          body: 'წაიკითხე ეს სტეკის კვალი, დაასახელე პირველი ჩარჩო, რომელიც ჩვენია, და თქვი, რა მდგომარეობაში იყო კოდი იმ მომენტში.',
          title: 'წაიკითხე სტეკის კვალი'
        },
        'flaky-test': {
          body: 'გაარკვიე, რატომ არის [test] არასტაბილური: დროის ფაქტორია, საერთო მდგომარეობა თუ გარემო? წარმოადგინე მტკიცებულება, შემდეგ გაასწორე მიზეზი.',
          title: 'მოათვინიერე არასტაბილური ტესტი'
        },
        'env-diff': {
          body: 'შეადარე გარემო, სადაც [thing] მუშაობს, იმ გარემოს, სადაც ვარდება: ვერსიები, ბილიკები, გარემოს ცვლადები, ნებართვები.',
          title: 'შეადარე გარემოები'
        },
        'recover-state': {
          body: 'ეს მდგომარეობა გატეხილია: [symptom]. გაარკვიე, რა არის ჯერ კიდევ ხელუხლებელი, გააკეთე სარეზერვო ასლი, შემდეგ შეაკეთე თითო გადამოწმებადი ნაბიჯით.',
          title: 'აღადგინე გატეხილი მდგომარეობა'
        }
      }
    }
  },
  statusStack: {
    agents: 'აგენტები',
    running: 'მუშაობს',
    stop: 'შეჩერება',
    dismiss: 'დახურვა',
    coding: {
      title: 'სამუშაო ხე',
      noBranch: 'განშტოება არ არის',
      detached: 'განცალკევებული',
      clean: 'გასუფთავება',
      review: 'გადახედვა',
      close: 'დახურვა',
      openChanges: 'ცვლილებების გახსნა',
      openFile: 'ფაილის გახსნა',
      stage: 'დამატება',
      unstage: 'დამატების გაუქმება',
      stageAll: 'ყველას დამატება',
      viewAsTree: 'ხის სახით ნახვა',
      viewAsList: 'სიის სახით ნახვა',
      revert: 'დაბრუნება',
      revertAll: 'ყველას დაბრუნება',
      revertConfirm:
        'გაუქმდეს ცვლილებები ამ ფაილში და აღდგეს ის დაკომიტებულ მდგომარეობამდე? ამის გაუქმება შეუძლებელია.',
      revertAllConfirm:
        'გაუქმდეს ყველა ცვლილება და აღდგეს ფაილები დაკომიტებულ მდგომარეობამდე? ამის გაუქმება შეუძლებელია.',
      staged: 'დამატებული',
      noChanges: 'ცვლილებები არ არის',
      notRepo: 'ეს არ არის git-ის რეპოზიტორია',
      noDiff: 'საჩვენებელი diff არ არის',
      scopeUncommitted: 'დაუკომიტებელი',
      scopeBranch: 'შტო',
      scopeLastTurn: 'ბოლო ტური',
      commit: 'დაკომიტება',
      commitAndPush: 'დაკომიტება და გაგზავნა',
      generateCommitMessage: 'კომიტის შეტყობინების გენერირება',
      stopGenerating: 'გენერირების შეწყვეტა',
      createPr: 'PR-ის შექმნა',
      openPr: 'PR-ის გახსნა',
      ghMissing: 'დააყენეთ GitHub CLI (gh) და შედით სისტემაში PR-ების გასახსნელად',
      agentShip: 'სთხოვეთ OpenAmer-ს PR-ის გახსნა',
      agentShipPrompt:
        'გადახედეთ მიმდინარე ცვლილებებს, დააკომიტეთ ისინი მკაფიო conventional-commit შეტყობინებით, გაგზავნეთ შტო და გახსენით pull request.',
      newBranch: 'ახალი შტო',
      worktrees: 'სამუშაო ხეები',
      changed: count => `${count} შეცვლილი`,
      ahead: count => `${count} წინ`,
      behind: count => `${count} უკან`,
      commitPlaceholder: 'შეტყობინება (⌘↵ კომიტისთვის)',
      branchOffFrom: base => `ახალი განშტოება ${base}-იდან`,
      switchTo: branch => `${branch}-ზე გადასვლა`,
      switchFailed: branch => `${branch}-ზე გადასვლა ვერ მოხერხდა`
    },
    background: count => `${count} ფონში`,
    subagents: count => `${count} ქვეაგენტი${count === 1 ? '' : 's'}`,
    todos: (done, total) => `დავალებები ${done}/${total}`,
    exit: code => `გასვლა ${code}`
  },
  updates: {
    stages: {
      restart: 'OpenAmer-ის გადატვირთვა…',
      done: 'განახლება დასრულდა',
      manual: 'განაახლეთ ტერმინალიდან',
      guiSkew: 'განაახლეთ დესკტოპ აპი',
      error: 'განახლება შეჩერებულია',
      idle: 'მზადება…',
      prepare: 'მზადება…',
      fetch: 'ჩამოტვირთვა…',
      pull: 'თითქმის მზადაა…',
      pydeps: 'დასრულება…',
      update: 'OpenAmer-ის განახლება…',
      rebuild: 'დესკტოპ აპლიკაციის ხელახლა აწყობა…'
    },
    checking: 'მიმდინარეობს განახლებების ძებნა…',
    checkFailedTitle: 'განახლებების შემოწმება ვერ მოხერხდა',
    tryAgain: 'სცადეთ ხელახლა',
    notAvailableTitle: 'განახლება მიუწვდომელია',
    unsupportedMessage: 'OpenAmer-ის ეს ვერსია აპიდან თავის განახლებას ვერ ახერხებს.',
    connectionRetry: 'შეამოწმეთ კავშირი და სცადეთ ხელახლა.',
    latestBody: 'თქვენ იყენებთ უახლეს ვერსიას.',
    latestBodyBackend: 'ბექენდი უახლეს ვერსიაზე მუშაობს.',
    allSetTitle: 'ყველაფერი მზადაა',
    availableTitle: 'ხელმისაწვდომია ახალი განახლება',
    availableBody: 'OpenAmer-ის ახალი ვერსია მზადაა დასაყენებლად.',
    availableTitleBackend: 'ხელმისაწვდომია ბექენდის განახლება',
    availableBodyBackend: 'დაკავშირებული OpenAmer-ის ბექენდის უფრო ახალი ვერსია მზადაა დასაყენებლად.',
    availableBodyNoChangelog: 'უფრო ახალი ვერსია მზადაა. გამოშვების შენიშვნები ამ ინსტალაციის ტიპისთვის მიუწვდომელია.',
    updateNow: 'განახლეთ ახლა',
    maybeLater: 'მოგვიანებით',
    manualTitle: 'განაახლეთ ტერმინალიდან',
    manualBody:
      'თქვენ OpenAmer დააყენეთ ბრძანების ხაზიდან, ამიტომ განახლებებიც იქ გაეშვება. ჩასვით ეს თქვენს ტერმინალში:',
    manualPickedUp: 'OpenAmer ახალ ვერსიას მიიღებს მისი შემდეგი გაშვებისას.',
    guiSkewTitle: 'განაახლეთ დესკტოპ აპი',
    guiSkewBody:
      'ბექენდი განახლდა, მაგრამ ამ დესკტოპ აპის პაკეტი არ შეიცვალა. განაახლეთ ან გადააყენეთ OpenAmer-ის დესკტოპ აპი (თქვენი AppImage / .deb / .rpm), რომ შეესაბამებოდეს.',
    copy: 'კოპირება',
    copied: 'დაკოპირებულია',
    done: 'დასრულდა',
    applyingBody:
      'OpenAmer-ის განახლების პროგრამა გადადის საკუთარ ფანჯარაში და დასრულების შემდეგ OpenAmer-ს ავტომატურად ხელახლა გახსნის. გთხოვთ, განახლების დროს თავად ნუ გახსნით OpenAmer-ს.',
    applyingBodyBackend:
      'დისტანციური ბექენდი ახორციელებს განახლებას და გადაიტვირთება. OpenAmer ავტომატურად ხელახლა დაუკავშირდება, როცა ის დაბრუნდება.',
    applyingClose: 'ეს ფანჯარა დაიხურება განახლების მსვლელობისას, შემდეგ OpenAmer დამოუკიდებლად გაიხსნება.',
    errorTitle: 'განახლება არ დასრულდა',
    errorBody: 'ნუ ინერვიულებთ — არაფერი დაიკარგა. ახლა შეგიძლიათ ხელახლა სცადოთ.',
    notNow: 'ახლა არა',
    applyStatus: {
      preparing: 'მიმდინარეობს ბექენდის განახლება…',
      pulling: 'ბექენდი ახლდება…',
      restarting: 'ბექენდი გადაიტვირთება განახლების ჩასატვირთად…',
      notAvailable: 'განახლება მიუწვდომელია ამ ბექენდისთვის.',
      failed: 'ბექენდის განახლება ვერ მოხერხდა.',
      noReturn: 'ბექენდი ონლაინ არ დაბრუნდა. განახლება, შესაძლოა, არ დასრულებულა — შეამოწმე ბექენდის ჰოსტი.'
    },
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} დამატებით შედის.`,
    appErrors: {
      updateLocked:
        'განახლება შეწყდა: სხვა OpenAmer ფანჯარა ან ტერმინალი, რომელიც openamer-ს უშვებს, ამ ინსტალაციას ღიად იჭერს. დახურე და სცადე ხელახლა.',
      updateFailed: 'განახლება არ დასრულდა. ნუ დარდობ — არაფერი დაიკარგა. შეგიძლია ახლა სცადო.'
    }
  },
  modelPicker: {
    loadFailed: 'მოდელების ჩატვირთვა ვერ მოხერხდა',
    noAuthenticatedProviders: 'ავტორიზებული პროვაიდერები არ არის.',
    proNeedsSubscription: 'Pro მოდელებისთვის საჭიროა ფასიანი OpenAmer გამოწერა.',
    free: 'უფასო',
    freeTier: 'უფასო დონე',
    priceTitle: 'შეყვანის / გამოყვანის ფასი მილიონ ტოკენზე',
    wasPrice: 'იყო',
    title: 'მოდელის შეცვლა',
    current: 'მიმდინარე:',
    unknown: '(უცნობი)',
    search: 'პროვაიდერების და მოდელების ფილტრი...',
    noModels: 'მოდელები ვერ მოიძებნა.',
    addProvider: 'პროვაიდერის დამატება',
    pro: 'პრო'
  },
  modelVisibility: {
    title: 'მოდელები',
    search: 'მოდელების ძიება',
    noAuthenticatedProviders: 'ავტორიზებული პროვაიდერები არ არის.',
    addProvider: 'პროვაიდერის დამატება…'
  },
  shell: {
    windowControls: 'ფანჯრის კონტროლი',
    paneControls: 'პანელის კონტროლი',
    appControls: 'აპის კონტროლი',
    modelMenu: {
      search: 'მოდელების ძიება',
      noModels: 'მოდელები ვერ მოიძებნა',
      editModels: 'მოდელების რედაქტირება…',
      refreshModels: 'მოდელების განახლება',
      fast: 'სწრაფი'
    },
    modelOptions: {
      noOptions: 'ამ მოდელისთვის პარამეტრები არ არის',
      options: 'პარამეტრები',
      thinking: 'ფიქრი',
      fast: 'სწრაფი',
      effort: 'ძალისხმევა',
      minimal: 'მინიმალური',
      low: 'დაბალი',
      medium: 'საშუალო',
      high: 'მაღალი',
      xhigh: 'ძალიან მაღალი',
      max: 'მაქს',
      ultra: 'ულტრა',
      updateFailed: 'მოდელის პარამეტრის განახლება ვერ მოხერხდა',
      fastFailed: 'სწრაფი რეჟიმის განახლება ვერ მოხერხდა'
    },
    gatewayMenu: {
      gateway: 'გეითვეი',
      connected: 'დაკავშირებულია',
      connecting: 'მიმდინარეობს დაკავშირება',
      offline: 'ხაზგარეშე',
      inferenceReady: 'ინფერენსი მზადაა',
      inferenceNotReady: 'ინფერენსი მზად არ არის',
      checkingInference: 'ინფერენსის შემოწმება',
      disconnected: 'კავშირი გაწყვეტილია',
      openSystem: 'სისტემის პანელის გახსნა',
      connection: label => `კავშირი: ${label}`,
      recentActivity: 'ბოლო აქტივობა',
      viewAllLogs: 'ყველა ლოგის ნახვა →',
      messagingPlatforms: 'საკომუნიკაციო პლატფორმები'
    },
    approvalMode: {
      title: 'დადასტურების რეჟიმი',
      ariaLabel: mode => `დადასტურების რეჟიმი: ${mode}`,
      manual: 'ხელით',
      manualDescription: 'ჰკითხე დადასტურების მოთხოვნელ მოქმედებებამდე',
      smart: 'ჭკვიანური',
      smartDescription: 'ავტომატურად შეაფასე მოქმედებები და ჰკითხე საჭიროებისას',
      off: 'გამორთული',
      offDescription: 'იმუშავე დადასტურების მოთხოვნების გარეშე'
    },
    statusbar: {
      unknown: 'უცნობი',
      restart: 'გადატვირთვა',
      update: 'განახლება',
      updateInProgress: 'განახლება მიმდინარეობს',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} უკან ${branch}-ისგან`,
      desktopVersion: version => `OpenAmer დესკტოპი v${version}`,
      backendVersion: version => `ბექენდი v${version}`,
      clientLabel: version => `კლიენტი v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `დისტანციური: ${host}`,
      connectionCloud: host => `ღრუბელი: ${host}`,
      connectionCloudTooltip: host => `დაკავშირებულია OpenAmer Cloud-თან ${host}-ზე · დააწკაპუნე მართვისთვის`,
      connectionSshTooltip: host => `დაკავშირებულია SSH-ით ${host}-თან · დააწკაპუნე მართვისთვის`,
      connectionRemoteTooltip: host => `დაკავშირებულია დისტანციურ ბექენდთან ${host} · დააწკაპუნე მართვისთვის`,
      backendLabel: version => `ბექენდი v${version}`,
      commit: sha => `კომიტი ${sha}`,
      branch: branch => `განშტოება ${branch}`,
      closeCommandCenter: 'ბრძანებების ცენტრის დახურვა',
      openCommandCenter: 'ბრძანებების ცენტრის გახსნა',
      showTerminal: 'ტერმინალის ჩვენება',
      hideTerminal: 'ტერმინალის დამალვა',
      gateway: 'გეითვეი',
      gatewayReady: 'მზადაა',
      gatewayNeedsSetup: 'საჭიროებს დაყენებას',
      gatewayChecking: 'მოწმდება',
      gatewayConnecting: 'უკავშირდება',
      gatewayOffline: 'ოფლაინ',
      gatewayRestarting: 'იტვირთება…',
      gatewayTitle: 'OpenAmer-ის ინფერენს გეითვეის სტატუსი',
      agents: 'აგენტები',
      closeAgents: 'აგენტების დახურვა',
      openAgents: 'აგენტების გახსნა',
      subagents: count => `${count} ქვეაგენტი${count === 1 ? '' : 's'}`,
      failed: count => `${count} ვერ შესრულდა`,
      running: count => `${count} მიმდინარეობს`,
      cron: 'კრონი',
      openCron: 'cron დავალებების გახსნა',
      webhooks: 'ვებჰუკები',
      openWebhooks: 'ვებჰუკების გახსნა',
      starmap: 'მეხსიერების გრაფი',
      openStarmap: 'მეხსიერების გრაფის გახსნა',
      turnRunning: 'მიმდინარეობს',
      currentTurnElapsed: 'მიმდინარე ნაბიჯის დრო',
      contextUsage: 'კონტექსტის გამოყენება',
      contextUsagePanel: {
        categories: {
          conversation: 'საუბარი',
          mcp: 'MCP',
          memory: 'მეხსიერება',
          rules: 'წესები',
          skills: 'უნარები',
          subagent_definitions: 'ქვეაგენტის განსაზღვრებები',
          system_prompt: 'სისტემური ინსტრუქცია',
          tool_definitions: 'ხელსაწყოს განსაზღვრებები'
        },
        empty: 'ჯერ კონტექსტის მონაცემები არ არის',
        loading: 'იტვირთება დაშლა…',
        percentFull: percent => `${percent}% სავსე`,
        title: 'კონტექსტის გამოყენება',
        tokenSummary: (used, max) => `${used} / ${max} ტოკენი`
      },
      openContextUsage: 'კონტექსტის გამოყენების დაშლის გახსნა',
      session: 'სესია',
      runtimeSessionElapsed: 'სესიის გაშვების დრო',
      yoloOn:
        'YOLO ჩართულია — ავტომატურად ამტკიცებს საშიშ ბრძანებებს. დააწკაპუნე გამოსართავად. Shift+დაწკაპუნება გლობალურად ცვლის.',
      yoloOff:
        'YOLO გამორთულია — დააწკაპუნე საშიში ბრძანებების ავტომატური დასამტკიცებლად. Shift+დაწკაპუნება გლობალურად ცვლის.',
      modelNone: 'არცერთი',
      noModel: 'მოდელი არ არის',
      switchModel: 'მოდელის შეცვლა',
      openModelPicker: 'მოდელის ამრჩევის გახსნა',
      modelPinned: 'შენ დაგამაგრე; ახალი ჩატები ამას იყენებს პარამეტრების ნაგულისხმევის ნაცვლად',
      modelTitle: (provider, model) => `მოდელი · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  assistant: {
    thread: {
      branchNewChat: 'განშტოება ახალ ჩატში',
      dismissError: 'შეცდომის დახურვა',
      readAloudFailed: 'ხმამაღლა კითხვა ვერ შესრულდა',
      preparingAudio: 'აუდიოს მომზადება...',
      stopReading: 'კითხვის შეჩერება',
      readAloud: 'ხმამაღლა კითხვა',
      editMessage: 'შეტყობინების რედაქტირება',
      expandMessage: 'შეტყობინების გაშლა',
      scrollToBottom: 'ბოლოში ჩასქროლვა',
      stop: 'შეჩერება',
      restorePrevious: 'წინა საკონტროლო წერტილის აღდგენა',
      restoreCheckpoint: 'საკონტროლო წერტილის აღდგენა',
      restoreFromHere: 'საკონტროლო წერტილის აღდგენა — ხელახლა გაშვება ამ პრომპტიდან',
      restoreTitle: 'ამ საკონტროლო წერტილზე აღდგეს?',
      restoreBody: 'ამ პრომპტის შემდეგ ყველაფერი წაიშლება საუბრიდან და პრომპტი აქედან ხელახლა გაეშვება.',
      restoreConfirm: 'აღდგენა და ხელახლა გაშვება',
      restoreNext: 'შემდეგი საკონტროლო წერტილის აღდგენა',
      goForward: 'წინ გადასვლა',
      sendEdited: 'რედაქტირებული შეტყობინების გაგზავნა',
      attachingFile: 'მიმაგრება…',
      loadingSession: 'იტვირთება სესია',
      showEarlier: 'ადრინდელი შეტყობინებების ჩვენება',
      loadingResponse: 'OpenAmer პასუხს ტვირთავს',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ვფიქრობ',
      today: time => `დღეს, ${time}`,
      yesterday: time => `გუშინ, ${time}`,
      copy: 'კოპირება',
      refresh: 'განახლება',
      moreActions: 'მეტი მოქმედება'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-ის გეითვეი არ არის დაკავშირებული',
      sendFailed: 'დამტკიცების პასუხის გაგზავნა ვერ მოხერხდა',
      run: 'გაშვება',
      command: 'ბრძანება',
      moreOptions: 'დამტკიცების დამატებითი პარამეტრები',
      allowSession: 'ამ სესიის დაშვება',
      alwaysAllowMenu: 'ყოველთვის დაშვება…',
      jumpToApproval: 'საჭიროა დამტკიცება',
      reject: 'უარყოფა',
      alwaysTitle: 'ყოველთვის დაშვებული იყოს ეს ბრძანება?',
      alwaysAllow: 'ყოველთვის დაშვება',
      alwaysDescription: pattern =>
        `ეს ამატებს “${pattern}” შაბლონს შენს მუდმივ დაშვებების სიაში (~/.openamer/config.yaml). OpenAmer აღარ იკითხავს მსგავს ბრძანებებზე — ამ სესიაში ან მომავალში.`
    },
    clarify: {
      notReady: 'დაზუსტების მოთხოვნა ჯერ მზად არ არის',
      gatewayDisconnected: 'OpenAmer-ის გეითვეი არ არის დაკავშირებული',
      sendFailed: 'დაზუსტების პასუხის გაგზავნა ვერ მოხერხდა',
      loadingQuestion: 'კითხვის ჩატვირთვა…',
      other: 'სხვა (შეიყვანეთ პასუხი)',
      placeholder: 'შეიყვანეთ პასუხი…',
      skip: 'გამოტოვება',
      skipped: 'გამოტოვებული',
      continueLabel: 'გაგრძელება',
      lateAnswer: (question, choice) => `რე: "${question}" — ჩემი პასუხი: ${choice}`,
      lateAnswerTip: 'ეს პასუხი შეადგინე გაგრძელების შეტყობინებად',
      lateAnswerHint: 'ეს მოთხოვნა აღარ ელოდება. აირჩიე ვარიანტი, რომ შეადგინო გაგრძელების შეტყობინებად.'
    },
    tool: {
      prefixes: {
        web: 'ვები',
        browser: 'ბრაუზერი'
      },
      titles: {
        browser_click: {
          done: 'დაწკაპუნებული გვერდის ელემენტი',
          pending: 'გვერდის ელემენტზე დაწკაპუნება',
          pendingAction: 'დაწკაპუნება'
        },
        browser_fill: {
          done: 'შევსებული ფორმის ველი',
          pending: 'ფორმის ველის შევსება',
          pendingAction: 'შევსება'
        },
        browser_navigate: {
          done: 'გახსნილი გვერდი',
          pending: 'გვერდის გახსნა',
          pendingAction: 'გახსნა'
        },
        browser_snapshot: {
          done: 'გადაღებული გვერდის სნეპშოტი',
          pending: 'გვერდის სნეპშოტის გადაღება',
          pendingAction: 'გადაღება'
        },
        browser_take_screenshot: {
          done: 'გადაღებული ეკრანის სურათი',
          pending: 'ეკრანის სურათის გადაღება',
          pendingAction: 'გადაღება'
        },
        browser_type: {
          done: 'გვერდზე აკრეფილი',
          pending: 'გვერდზე აკრეფა',
          pendingAction: 'აკრეფა'
        },
        clarify: {
          done: 'დასმული კითხვა',
          pending: 'კითხვის დასმა',
          pendingAction: 'დასმა'
        },
        cronjob: {
          done: 'Cron ამოცანა',
          pending: 'Cron ამოცანის დაგეგმვა',
          pendingAction: 'დაგეგმვა'
        },
        edit_file: {
          done: 'რედაქტირებული ფაილი',
          pending: 'ფაილის რედაქტირება',
          pendingAction: 'რედაქტირება'
        },
        execute_code: {
          done: 'გაშვებული კოდი',
          pending: 'სკრიპტირება',
          pendingAction: 'სკრიპტირება'
        },
        image_generate: {
          done: 'გენერირებული სურათი',
          pending: 'სურათის გენერირება',
          pendingAction: 'გენერირება'
        },
        list_files: {
          done: 'ჩამოთვლილი ფაილები',
          pending: 'ფაილების ჩამოთვლა',
          pendingAction: 'ჩამოთვლა'
        },
        patch: {
          done: 'დაპატჩილი ფაილი',
          pending: 'ფაილის დაპატჩვა',
          pendingAction: 'დაპატჩვა'
        },
        read_file: {
          done: 'ფაილი წაკითხულია',
          pending: 'ფაილი იკითხება',
          pendingAction: 'კითხულობს'
        },
        search_files: {
          done: 'ფაილები მოძებნილია',
          pending: 'ფაილები მოიძებნება',
          pendingAction: 'ეძებს'
        },
        session_search_recall: {
          done: 'სესიების ისტორია მოძებნილია',
          pending: 'სესიების ისტორია მოიძებნება',
          pendingAction: 'ეძებს'
        },
        terminal: {
          done: 'ბრძანება გაეშვა',
          pending: 'ბრძანება იშვება',
          pendingAction: 'უშვებს'
        },
        todo: {
          done: 'დავალებები განახლდა',
          pending: 'დავალებები ახლდება',
          pendingAction: 'აახლებს'
        },
        vision_analyze: {
          done: 'სურათი გაანალიზდა',
          pending: 'სურათი ანალიზდება',
          pendingAction: 'აანალიზებს'
        },
        web_extract: {
          done: 'ვებ გვერდი წაკითხულია',
          pending: 'ვებ გვერდი იკითხება',
          pendingAction: 'კითხულობს'
        },
        web_search: {
          done: 'ვებ მოძებნილია',
          pending: 'ვებ მოიძებნება',
          pendingAction: 'ეძებს'
        },
        write_file: {
          done: 'ფაილი რედაქტირებულია',
          pending: 'ფაილი რედაქტირდება',
          pendingAction: 'არედაქტირებს'
        }
      },
      code: 'კოდი',
      copyCode: 'კოდის კოპირება',
      renderingImage: 'სურათის გამოსახვა',
      copyOutput: 'გამოტანის კოპირება',
      copyCommand: 'ბრძანების კოპირება',
      copyContent: 'შიგთავსის კოპირება',
      copyUrl: 'URL-ის კოპირება',
      copyResults: 'შედეგების კოპირება',
      copyQuery: 'მოთხოვნის კოპირება',
      copyFile: 'ფაილის კოპირება',
      copyPath: 'ბილიკის კოპირება',
      outputAlt: 'ხელსაწყოს გამოტანა',
      rawResponse: 'ნედლი პასუხი',
      copyActivity: 'აქტივობის კოპირება',
      recoveredOne: 'აღდგა 1 წარუმატებელი ნაბიჯის შემდეგ',
      recoveredMany: count => `აღდგა ${count} წარუმატებელი ნაბიჯის შემდეგ`,
      failedOne: '1 ნაბიჯი ვერ შესრულდა',
      failedMany: count => `${count} ნაბიჯი ვერ შესრულდა`,
      statusRunning: 'მიმდინარეობს',
      statusError: 'შეცდომა',
      statusRecovered: 'აღდგა',
      statusDone: 'დასრულდა',
      actions: {
        read: 'წაკითხვა',
        reading: 'ვკითხულობ',
        opened: 'გაიხსნა',
        opening: 'ვხსნი',
        failedToOpen: 'გახსნა ვერ მოხერხდა',
        searched: 'მოძებნა',
        searching: 'ვეძებ',
        ran: 'გაშვებულია',
        running: 'მიმდინარეობს',
        ranCode: 'კოდი გაეშვა',
        runningCode: 'სკრიპტირება'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ვუშვებ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ვუშვებ ${action.toLowerCase()}`
      }
    }
  },
  preview: {
    overwrite: 'გადაწერა',
    discardReload: 'გაუქმება და ხელახლა ჩატვირთვა',
    console: {
      deselect: 'ჩანაწერის მონიშვნის მოხსნა',
      select: 'ჩანაწერის არჩევა',
      copyFailed: 'კონსოლის გამოტანის კოპირება ვერ მოხერხდა',
      copyEntry: 'ამ ჩანაწერის კოპირება',
      sendEntry: 'ამ ჩანაწერის ჩატში გაგზავნა',
      resize: 'გადახედვის კონსოლის ზომის შეცვლა',
      title: 'გადახედვის კონსოლი',
      sendToChat: 'ჩატში გაგზავნა',
      copySelected: 'არჩეულის ბუფერში კოპირება',
      copyAll: 'ყველაფრის ბუფერში კოპირება',
      copy: 'კოპირება',
      clear: 'გასუფთავება',
      empty: 'კონსოლის შეტყობინებები ჯერ არ არის.',
      promptHeader: 'გადახედვის კონსოლი:',
      sentTitle: 'ჩატში გაგზავნილია',
      messages: count => `${count} კონსოლის შეტყობინება`,
      selected: count => `${count} არჩეული`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} დაემატა შემდგენელს`
    },
    web: {
      appFailedToBoot: 'გადახედვის აპლიკაციის გაშვება ვერ მოხერხდა',
      serverNotFound: 'სერვერი ვერ მოიძებნა',
      failedToLoad: 'გადახედვის ჩატვირთვა ვერ მოხერხდა',
      tryAgain: 'სცადე ხელახლა',
      restarting: 'OpenAmer გადაიტვირთება...',
      askRestart: 'სთხოვე OpenAmer-ს სერვერის გადატვირთვა',
      restartingTitle: 'გადახედვის სერვერი გადაიტვირთება',
      restartingMessage: 'OpenAmer ფონურ რეჟიმში მუშაობს. პროგრესს გადახედვის კონსოლში ნახავ.',
      restartFailed: 'სერვერის გადატვირთვა ვერ მოხერხდა',
      hideConsole: 'გადახედვის კონსოლის დამალვა',
      showConsole: 'გადახედვის კონსოლის ჩვენება',
      hideDevTools: 'გადახედვის DevTools-ის დამალვა',
      openDevTools: 'გადახედვის DevTools-ის გახსნა',
      unknownError: 'უცნობი შეცდომა',
      restartedTitle: 'გადახედვის სერვერი გადაიტვირთა',
      reloadingNow: 'გადახედვა ახლა გადაიტვირთება.',
      restartFailedTitle: 'გადახედვის გადატვირთვა ვერ მოხერხდა',
      restartFailedMessage: 'OpenAmer-მა სერვერის გადატვირთვა ვერ შეძლო.',
      stillWorking:
        'OpenAmer ჯერ კიდევ მუშაობს, მაგრამ გადატვირთვის შედეგი ჯერ არ მოსულა. შესაძლოა სერვერის ბრძანება წინა პლანზე მუშაობდეს.',
      workspaceReloading: 'სამუშაო სივრცე შეიცვალა, გადახედვა გადაიტვირთება',
      moduleMimeDescription:
        'მოდულის სკრიპტები არასწორი MIME ტიპით მიეწოდება. ეს ჩვეულებრივ ნიშნავს, რომ სტატიკური ფაილების სერვერი Vite/React აპლიკაციას ემსახურება პროექტის dev სერვერის ნაცვლად.',
      unreachableDescription: 'გადახედვის გვერდთან დაკავშირება ვერ მოხერხდა.',
      fallbackTitle: 'გადახედვა',
      lookingRestart: taskId => `OpenAmer ეძებს გადასატვირთ პრევიუ სერვერს (${taskId})`,
      startRestartFailed: message => `სერვერის გადატვირთვის დაწყება ვერ მოხერხდა: ${message}`,
      finishedRestarting: message => `OpenAmer-მა დაასრულა პრევიუ სერვერის გადატვირთვა${message ? `: ${message}` : ''}`,
      failedRestarting: message => `სერვერის გადატვირთვა ვერ მოხერხდა: ${message}`,
      fileChanged: url => `ფაილი შეიცვალა, გადახედვა იტვირთება: ${url}`,
      filesChanged: (count, url) => `${count} ფაილის ცვლილება, გადახედვა იტვირთება: ${url}`,
      watchFailed: message => `პრევიუ ფაილზე დაკვირვება ვერ მოხერხდა: ${message}`,
      loadFailedConsole: (code, message) => `ჩატვირთვა ვერ მოხერხდა${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url}-ის გახსნა`
    },
    tab: 'გადახედვა',
    closeTab: label => `${label}-ის დახურვა`,
    closeOthers: 'სხვების დახურვა',
    closeToRight: 'მარჯვნიდან დახურვა',
    closeAll: 'ყველას დახურვა',
    closePane: 'გადახედვის პანელის დახურვა',
    loading: 'იტვირთება გადახედვა',
    unavailable: 'გადახედვა მიუწვდომელია',
    opening: 'იხსნება...',
    hide: 'დამალვა',
    openPreview: 'გადახედვის გახსნა',
    openInBrowser: 'ბრაუზერში გახსნა',
    linkHint: '⌘/Ctrl-დაწკაპუნება გადახედვის პანელისთვის',
    sourceLineTitle: 'დააწკაპუნე ასარჩევად · shift-დაწკაპუნება გასაფართოებლად · გადაათრიე შემდგენელში',
    source: 'წყარო',
    renderedPreview: 'გადახედვა',
    diff: 'დიფი',
    unknownSize: 'უცნობი ზომა',
    binaryTitle: 'ეს ბინარულ ფაილს ჰგავს',
    binaryBody: label => `${label}-ის გადახედვამ შეიძლება წაუკითხავი ტექსტი აჩვენოს.`,
    largeTitle: 'ეს ფაილი დიდია',
    largeBody: (label, size) => `${label} არის ${size}. OpenAmer მხოლოდ პირველ 512 KB-ს აჩვენებს.`,
    previewAnyway: 'მაინც ნახე',
    truncated: 'ნაჩვენებია პირველი 512 KB.',
    noInlineTitle: 'ჩაშენებული გადახედვა არ არის',
    noInlineBody: mimeType => `${mimeType || 'This file type'} მაინც შეიძლება დაერთოს კონტექსტად.`,
    edit: 'რედაქტირება',
    editing: 'რედაქტირება',
    unsavedChanges: 'შეუნახავი ცვლილებები',
    saveFailed: message => `შენახვა ვერ მოხერხდა: ${message}`,
    diskChangedTitle: 'ფაილი დისკზე შეიცვალა',
    diskChangedBody:
      'ეს ფაილი გახსნის შემდეგ შეიცვალა. გადავაწერო შენი ვერსიით, თუ გავაუქმო ცვლილებები და ხელახლა ჩავტვირთო?'
  },
  desktop: {
    yoloToggleFailed: 'YOLO-ის გადართვა ვერ მოხერხდა',
    unknownProfile: 'უცნობი პროფილი',
    setProfileFailed: 'პროფილის დაყენება ვერ მოხერხდა',
    sttDisabled: 'მეტყველების ტექსტად გარდაქმნა გამორთულია პარამეტრებში.',
    stopFailed: 'შეჩერება ვერ მოხერხდა',
    regenerateFailed: 'ხელახლა გენერირება ვერ მოხერხდა',
    editFailed: 'რედაქტირება ვერ მოხერხდა',
    resumeFailed: 'გაგრძელება ვერ მოხერხდა',
    resumeStrandedTitle: 'ამ სესიის ჩატვირთვა ვერ მოხერხდა',
    resumeStrandedBody:
      'ამ სესიასთან კავშირი ვერ დამყარდა და ავტომატური ხელახალი ცდები შეწყდა. შეამოწმეთ, მუშაობს თუ არა gateway, შემდეგ სცადეთ ხელახლა.',
    resumeRetry: 'ხელახლა ცდა',
    nothingToBranch: 'გასაშტო არაფერია',
    branchNeedsChat: 'დაწყეთ ან გააგრძელეთ ჩატი განშტოებამდე.',
    sessionBusy: 'სესია დაკავებულია',
    branchStopCurrent: 'შეაჩერეთ მიმდინარე ნაბიჯი ამ ჩატის განშტოებამდე.',
    branchNoText: 'ამ შეტყობინებას განშტოებისთვის ტექსტი არ აქვს.',
    branchFailed: 'განშტოება ვერ მოხერხდა',
    deleteFailed: 'წაშლა ვერ მოხერხდა',
    archived: 'დაარქივებულია',
    archiveFailed: 'დაარქივება ვერ მოხერხდა',
    cwdChangeFailed: 'სამუშაო დირექტორიის შეცვლა ვერ მოხერხდა',
    cwdStagedTitle: 'სამუშაო დირექტორიის ცვლილება მომზადებულია',
    cwdStagedMessage: 'გადატვირთეთ დესკტოპის ბექენდი, რათა cwd-ის ცვლილებები გამოყენებული იყოს ამ აქტიურ სესიაზე.',
    modelSwitchFailed: 'მოდელის გადართვა ვერ მოხერხდა',
    sessionExported: 'სესია ექსპორტირებულია',
    sessionExportFailed: 'სესიის ექსპორტი ვერ მოხერხდა',
    imageSaved: 'სურათი შენახულია',
    downloadStarted: 'ჩამოტვირთვა დაიწყო',
    restartToUseSaveImage: 'გადატვირთეთ OpenAmer Desktop, რომ გამოიყენოთ სურათის შენახვა.',
    restartToSaveImages: 'გადატვირთეთ OpenAmer Desktop სურათების შესანახად',
    imageDownloadFailed: 'სურათის ჩამოტვირთვა ვერ მოხერხდა',
    openImage: 'სურათის გახსნა',
    downloadImage: 'სურათის ჩამოტვირთვა',
    savingImage: 'სურათის შენახვა',
    imagePreviewFailed: 'სურათის გადახედვა ვერ მოხერხდა',
    imageAttach: 'სურათის მიმაგრება',
    imageWriteFailed: 'სურათის დისკზე ჩაწერა ვერ მოხერხდა.',
    imageAttachFailed: 'სურათის მიმაგრება ვერ მოხერხდა',
    attachImages: 'სურათების მიმაგრება',
    clipboard: 'ბუფერი',
    audioReadFailed: 'ჩაწერილი აუდიოს წაკითხვა ვერ მოხერხდა',
    sessionUnavailable: 'სესია მიუწვდომელია',
    createSessionFailed: 'ახალი სესიის შექმნა ვერ მოხერხდა',
    promptFailed: 'ინსტრუქცია ვერ შესრულდა',
    providerCredentialRequired: 'დაამატე პროვაიდერის მონაცემები პირველი შეტყობინების გაგზავნამდე.',
    emptySlashCommand: 'ცარიელი slash ბრძანება',
    desktopCommands: 'დესკტოპ ბრძანებები',
    skillCommandsAvailable: count => `${count} უნარის ბრძანება ხელმისაწვდომია.`,
    warningLine: message => `გაფრთხილება: ${message}`,
    yoloArmed: 'YOLO ამ ჩატისთვის მზადაა',
    yoloOff: 'YOLO გამორთულია',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ამ სესიისთვის`,
    yoloTitle: 'მხოლოდ ერთხელ ვცხოვრობთ',
    profileStatus: current =>
      `პროფილი: ${current}. გამოიყენე /profile <name> ან „ახალი სესიის“ ამრჩევი სხვა პროფილში ჩატის დასაწყებად.`,
    noProfileNamed: (target, available) => `პროფილი სახელით "${target}" არ არის. ხელმისაწვდომი: ${available}`,
    newChatsProfile: name => `ახალი ჩატები გამოიყენებს პროფილს ${name}.`,
    branchTitle: n => `მონახაზი: განშტოება #${n}`,
    noClipboardImage: 'ბუფერში სურათი ვერ მოიძებნა',
    clipboardPasteFailed: 'ბუფერიდან ჩასმა ვერ მოხერხდა',
    dropFiles: 'ფაილების ჩაგდება',
    handoff: {
      pickPlatform: 'აირჩიე დანიშნულება',
      success: platform => `გადაეცა ${platform}-ს. აქ ნებისმიერ დროს შეგიძლია გააგრძელო.`,
      systemNote: platform => `↻ გადაეცა ${platform}-ს — აქ ნებისმიერ დროს შეგიძლია გააგრძელო.`,
      failed: error => `გადაცემა ვერ მოხერხდა: ${error}`,
      timedOut: 'გეითვეის ლოდინის დრო ამოიწურა. მუშაობს `openamer gateway`?'
    }
  },
  common: {
    apply: 'გამოყენება',
    back: 'უკან',
    save: 'შენახვა',
    saving: 'ინახება…',
    cancel: 'გაუქმება',
    change: 'შეცვლა',
    choose: 'არჩევა',
    clear: 'გასუფთავება',
    close: 'დახურვა',
    collapse: 'ჩაკეცვა',
    confirm: 'დადასტურება',
    connect: 'დაკავშირება',
    connecting: 'უკავშირდება',
    continue: 'გაგრძელება',
    copied: 'დაკოპირდა',
    copy: 'კოპირება',
    copyFailed: 'კოპირება ვერ მოხერხდა',
    delete: 'წაშლა',
    docs: 'დოკუმენტაცია',
    done: 'მზადაა',
    error: 'შეცდომა',
    expand: 'გაშლა',
    failed: 'ვერ მოხერხდა',
    formatJson: 'JSON-ის ფორმატირება',
    free: 'უფასო',
    loading: 'იტვირთება…',
    notSet: 'არ არის დაყენებული',
    refresh: 'განახლება',
    remove: 'მოცილება',
    replace: 'ჩანაცვლება',
    retry: 'ხელახლა ცდა',
    run: 'გაშვება',
    send: 'გაგზავნა',
    set: 'დაყენება',
    skip: 'გამოტოვება',
    update: 'განახლება',
    tryHint: term => `სცადე “${term}”`,
    on: 'ჩართული',
    off: 'გამორთული'
  },
  fileMenu: {
    revealFinder: 'Finder-ში ჩვენება',
    revealExplorer: 'File Explorer-ში ჩვენება',
    revealFileManager: 'შემცველი საქაღალდის გახსნა',
    revealInSidebar: 'ფაილების ხეში ჩვენება',
    copyPath: 'ბილიკის კოპირება',
    copyRelativePath: 'ფარდობითი ბილიკის კოპირება',
    rename: 'გადარქმევა…',
    delete: 'წაშლა',
    renameTitle: 'გადარქმევა',
    renameLabel: 'ახალი სახელი',
    deleteTitle: name => `წავშალო ${name}?`,
    deleteBody: 'ის გადავა ნაგავში — იქიდან შეგიძლია აღადგინო.',
    pathCopied: 'ბილიკი დაკოპირდა'
  },
  boot: {
    ready: 'OpenAmer Desktop მზადაა',
    desktopBootFailedWithMessage: message => `OpenAmer Desktop-ის გაშვება ვერ მოხერხდა: ${message}`,
    steps: {
      connectingGateway: 'ერთვება პირდაპირი დესკტოპ გეითვეი',
      loadingSettings: 'იტვირთება OpenAmer-ის პარამეტრები',
      loadingSessions: 'იტვირთება ბოლო სესიები',
      startingDesktopConnection: 'იწყება დესკტოპ კავშირი',
      startingOpenAmerDesktop: 'იწყება OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer-ის ფონური პროცესი დასრულდა.',
      backgroundExitedDuringStartup: 'OpenAmer-ის ფონური პროცესი გაშვებისას დასრულდა.',
      backendStopped: 'ბექენდი გაჩერდა',
      desktopBootFailed: 'დესკტოპის გაშვება ვერ მოხერხდა',
      gatewayConnectionLost: 'გეითვეისთან კავშირი დაიკარგა',
      gatewaySignInRequired: 'საჭიროა გეითვეიში შესვლა',
      ipcBridgeUnavailable: 'დესკტოპის IPC ხიდი მიუწვდომელია.'
    },
    failure: {
      title: 'OpenAmer ვერ გაეშვა',
      description:
        'ფონური გეითვეი არ ამოქმედდა. სცადე აღდგენის ერთ-ერთი ნაბიჯი ქვემოთ. არცერთი მათგანი არ შლის შენს ჩატებს ან პარამეტრებს.',
      remoteTitle: 'საჭიროა დისტანციურ გეითვეიში შესვლა',
      remoteDescription:
        'შენი დისტანციური გეითვეის სესია ამოიწურა. გაიარე ავტორიზაცია ხელახლა. აქ არაფერი შლის ჩატებს ან პარამეტრებს.',
      retry: 'ხელახლა ცდა',
      repairInstall: 'ინსტალაციის შეკეთება',
      useLocalGateway: 'ლოკალური გეითვეის გამოყენება',
      gatewaySettings: 'გეითვეის პარამეტრები',
      back: 'უკან',
      openLogs: 'ლოგების გახსნა',
      repairHint: 'შეკეთება ხელახლა უშვებს ინსტალერს და ახალ მანქანაზე შეიძლება რამდენიმე წუთი დასჭირდეს.',
      remoteSignInHint: signInLabel =>
        `გამოდის შენახული დისტანციური ბრაუზერის სესიიდან და შემდეგ ხსნის ${signInLabel}. გამოიყენე ლოკალური გეითვეი ჩაშენებულ ბექენდზე გადასასვლელად.`,
      signOutAndSignIn: 'გასვლა და შესვლა',
      remoteFailureHint: 'შეამოწმე გეითვეის URL და ავტორიზაცია გეითვეის პარამეტრებში, ან გადადი ლოკალურ გეითვეიზე.',
      hideRecentLogs: 'ბოლო ლოგების დამალვა',
      showRecentLogs: 'ბოლო ლოგების ჩვენება',
      signedInTitle: 'შესული ხარ',
      signedInMessage: 'ხელახლა ვუკავშირდები დისტანციურ გეითვეის…',
      signInIncompleteTitle: 'ავტორიზაცია არ დასრულდა',
      signInIncompleteMessage: 'შესვლის ფანჯარა დაიხურა ავტორიზაციის დასრულებამდე.',
      signInFailed: 'შესვლა ვერ მოხერხდა',
      signInToRemoteGateway: 'დისტანციურ გეითვეიში შესვლა',
      signInWithProvider: provider => `შესვლა ${provider}-ით`,
      identityProvider: 'შენი იდენტობის პროვაიდერი'
    }
  },
  notifications: {
    region: 'შეტყობინებები',
    hide: 'დამალვა',
    show: 'ჩვენება',
    more: count => `კიდევ ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'ყველას გასუფთავება',
    dismiss: 'შეტყობინების დახურვა',
    details: 'დეტალები',
    copyDetail: 'დეტალის კოპირება',
    copyDetailFailed: 'შეტყობინების დეტალის კოპირება ვერ მოხერხდა',
    backendOutOfDateTitle: 'ბექენდი მოძველებულია',
    backendOutOfDateMessage:
      'შენი OpenAmer ბექენდი უფრო ძველია ვიდრე ეს დესკტოპ აწყობა და შეიძლება არასწორად იმუშაოს. განაახლე მათი შესაბამისობისთვის.',
    installMethodUnsupportedTitle: 'ინსტალაციის მხარდაუჭერელი მეთოდი',
    updateOpenAmer: 'OpenAmer-ის განახლება',
    updateReadyTitle: 'განახლება მზადაა',
    updateReadyMessage: count => `${count} ახალი ცვლილება${count === 1 ? '' : 's'} ხელმისაწვდომია.`,
    seeWhatsNew: 'ნახე რა არის ახალი',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-ს სჭირდება ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs-მა უარყო API გასაღები (401).',
      gatewayAuthFailed: 'გეითვეის ავტორიზაცია ვერ მოხერხდა — შეამოწმე API_SERVER_KEY.',
      methodNotAllowed:
        'დესკტოპ ბექენდმა უარყო ეს მოთხოვნა (405 Method Not Allowed). სცადე OpenAmer Desktop-ის გადატვირთვა.',
      microphonePermission: 'მიკროფონის ნებართვა უარყოფილია.',
      openaiRejectedApiKey: 'OpenAI-მ უარყო API გასაღები.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI-მ უარყო API გასაღები (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS-ს სჭირდება VOICE_TOOLS_OPENAI_KEY ან OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'კონფიგურირე მეტყველების ტექსტად გარდაქმნა ხმოვანი რეჟიმისთვის.',
      couldNotStartSession: 'ხმოვანი სესიის დაწყება ვერ მოხერხდა',
      microphoneAccessDenied: 'მიკროფონზე წვდომა უარყოფილია.',
      microphoneConstraintsUnsupported: 'ეს მოწყობილობა არ უჭერს მხარს მიკროფონის შეზღუდვებს.',
      microphoneFailed: 'მიკროფონი ვერ მუშაობს',
      microphoneInUse: 'მიკროფონი უკვე გამოიყენება სხვა აპის მიერ.',
      microphonePermissionDenied: 'მიკროფონის ნებართვა უარყოფილია.',
      microphoneStartFailed: 'მიკროფონის ჩაწერის დაწყება ვერ მოხერხდა.',
      microphoneUnsupported: 'ეს გარემო არ უჭერს მხარს მიკროფონით ჩაწერას.',
      noMicrophone: 'მიკროფონი ვერ მოიძებნა.',
      noSpeechDetected: 'მეტყველება არ დაფიქსირდა',
      playbackFailed: 'ხმის დაკვრა ვერ მოხერხდა',
      recordingFailed: 'ხმის ჩაწერა ვერ მოხერხდა',
      transcriptionFailed: 'ხმის ტრანსკრიფცია ვერ მოხერხდა',
      transcriptionUnavailable: 'ხმის ტრანსკრიფცია ჯერ არ არის ხელმისაწვდომი.',
      tryRecordingAgain: 'სცადე ხელახლა ჩაწერა.',
      unavailable: 'ხმა მიუწვდომელია'
    },
    native: {
      approvalTitle: 'საჭიროა დადასტურება',
      approveAction: 'დადასტურება',
      rejectAction: 'უარყოფა',
      inputTitle: 'საჭიროა შეყვანა',
      inputBody: 'OpenAmer შენს პასუხს ელოდება.',
      turnDoneTitle: 'OpenAmer დაასრულა',
      turnDoneBody: 'პასუხი მზადაა.',
      turnErrorTitle: 'ნაბიჯი ვერ შესრულდა',
      backgroundDoneTitle: 'ფონური დავალება დასრულდა',
      backgroundFailedTitle: 'ფონური დავალება ვერ შესრულდა',
      creditsTitle: 'კრედიტები'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `აქტიურია პროგრამული რენდერინგი — დაფიქსირდა დისტანციური ეკრანი (${reason}). GPU აჩქარება გამორთულია ციმციმის თავიდან ასაცილებლად.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-ის კრედიტები ამოიწურა',
    titleProvider: provider => `კრედიტები ამოიწურა — ${provider}`,
    fallbackMessage: 'შენს ანგარიშს კრედიტები ამოეწურა. დაამატე კრედიტები გასაგრძელებლად.',
    openBilling: 'ბილინგის გახსნა',
    addCredits: 'კრედიტების დამატება',
    dismiss: 'დახურვა'
  },
  titlebar: {
    hideSidebar: 'გვერდითი ზოლის დამალვა',
    showSidebar: 'გვერდითი ზოლის ჩვენება',
    search: 'ძებნა',
    searchTitle: 'სესიების, ხედების და მოქმედებების ძებნა',
    swapSidebarSides: 'გვერდითი ზოლის მხარეების გაცვლა',
    swapSidebarSidesTitle: 'სესიების და ფაილების ბრაუზერის მხარეების გაცვლა',
    hideRightSidebar: 'მარჯვენა გვერდითი ზოლის დამალვა',
    showRightSidebar: 'მარჯვენა გვერდითი ზოლის ჩვენება',
    muteHaptics: 'ჰაპტიკის გამორთვა',
    unmuteHaptics: 'ჰაპტიკის ჩართვა',
    openSettings: 'პარამეტრების გახსნა',
    openStarmap: 'მეხსიერების გრაფის გახსნა',
    openKeybinds: 'კლავიატურის მალსახმობები',
    layoutEditor: 'განლაგების რედაქტორი',
    layoutEditorTitle: 'განლაგების რედაქტორი — ⌘-დაწკაპუნება აბრუნებს განლაგებას',
    minimize: 'შემცირება',
    maximize: 'გაზრდა',
    closeWindow: 'დახურვა'
  },
  keybinds: {
    title: 'კლავიატურის მალსახმობები',
    subtitle: open => `დააწკაპუნე მალსახმობაზე მის შესაცვლელად · ${open} ხელახლა ხსნის ამ პანელს.`,
    search: 'მალსახმობების ძებნა…',
    rebind: 'მიბმის შეცვლა',
    reset: 'ნაგულისხმევზე დაბრუნება',
    resetAll: 'ყველას დაბრუნება',
    pressKey: 'დააჭირე ღილაკს…',
    set: 'დაყენებული',
    conflictWith: label => `ასევე მიბმულია “${label}”-ზე`,
    categories: {
      composer: 'შემდგენელი',
      profiles: 'პროფილები',
      session: 'სესია',
      navigation: 'ნავიგაცია',
      view: 'ხედი'
    },
    actions: {
      'keybinds.openPanel': 'კლავიატურის მალსახმობების გახსნა',
      'nav.commandPalette': 'ბრძანებების პალიტრის გახსნა',
      'nav.commandCenter': 'ბრძანებების ცენტრის გახსნა',
      'nav.settings': 'პარამეტრების გახსნა',
      'nav.profiles': 'პროფილების გახსნა',
      'nav.skills': 'უნარების გახსნა',
      'nav.messaging': 'შეტყობინებების გახსნა',
      'nav.artifacts': 'არტეფაქტების გახსნა',
      'nav.cron': 'დაგეგმილი დავალებების გახსნა',
      'nav.agents': 'აგენტების გახსნა',
      'session.new': 'ახალი სესია',
      'session.newTab': 'ახალი სესიის ჩანართი',
      'session.newWindow': 'ახალი ფანჯარა',
      'session.next': 'შემდეგი სესია',
      'session.prev': 'წინა სესია',
      'session.slot.1': 'ბოლო სესიაზე გადასვლა 1',
      'session.slot.2': 'ბოლო სესიაზე გადასვლა 2',
      'session.slot.3': 'ბოლო სესიაზე გადასვლა 3',
      'session.slot.4': 'ბოლო სესიაზე გადასვლა 4',
      'session.slot.5': 'ბოლო სესიაზე გადასვლა 5',
      'session.slot.6': 'ბოლო სესიაზე გადასვლა 6',
      'session.slot.7': 'ბოლო სესიაზე გადასვლა 7',
      'session.slot.8': 'ბოლო სესიაზე გადასვლა 8',
      'session.slot.9': 'ბოლო სესიაზე გადასვლა 9',
      'session.focusSearch': 'სესიების ძებნა',
      'session.togglePin': 'მიმდინარე სესიის დამაგრება / მოხსნა',
      'workspace.newWorktree': 'ახალი worktree',
      'composer.focus': 'შემდგენელზე ფოკუსი',
      'composer.modelPicker': 'მოდელის ამრჩევის გახსნა',
      'composer.voice': 'ხმოვანი საუბრის დაწყება / შეწყვეტა',
      'view.toggleSidebar': 'სესიების გვერდითი ზოლის გადართვა',
      'view.toggleRightSidebar': 'ფაილების ბრაუზერის გადართვა',
      'view.toggleReview': 'მიმოხილვის პანელის გადართვა',
      'view.showFiles': 'ფაილების ბრაუზერის ჩვენება',
      'view.showTerminal': 'ტერმინალის გადართვა',
      'view.newTerminal': 'ახალი ტერმინალი',
      'view.nextTerminal': 'შემდეგი ტერმინალი',
      'view.prevTerminal': 'წინა ტერმინალი',
      'view.closeTerminal': 'ტერმინალის დახურვა',
      'view.terminalSelection': 'ტერმინალის არჩევანის შემდგენელში გაგზავნა',
      'view.closeTab': 'ჩანართის დახურვა',
      'view.reopenTab': 'დახურული ჩანართის ხელახლა გახსნა',
      'view.flipPanes': 'გვერდითი ზოლის მხარეების გაცვლა',
      'appearance.toggleMode': 'ღია / მუქი რეჟიმის გადართვა',
      'profile.default': 'ნაგულისხმევ პროფილზე გადასვლა',
      'profile.switch.1': '1 პროფილზე გადასვლა',
      'profile.switch.2': '2 პროფილზე გადასვლა',
      'profile.switch.3': '3 პროფილზე გადასვლა',
      'profile.switch.4': '4 პროფილზე გადასვლა',
      'profile.switch.5': '5 პროფილზე გადასვლა',
      'profile.switch.6': '6 პროფილზე გადასვლა',
      'profile.switch.7': '7 პროფილზე გადასვლა',
      'profile.switch.8': '8 პროფილზე გადასვლა',
      'profile.switch.9': '9 პროფილზე გადასვლა',
      'profile.switch.10': '10 პროფილზე გადასვლა',
      'profile.switch.11': '11 პროფილზე გადასვლა',
      'profile.switch.12': '12 პროფილზე გადასვლა',
      'profile.switch.13': '13 პროფილზე გადასვლა',
      'profile.switch.14': '14 პროფილზე გადასვლა',
      'profile.switch.15': '15 პროფილზე გადასვლა',
      'profile.switch.16': '16 პროფილზე გადასვლა',
      'profile.switch.17': '17 პროფილზე გადასვლა',
      'profile.switch.18': '18 პროფილზე გადასვლა',
      'profile.next': 'შემდეგი პროფილი',
      'profile.prev': 'წინა პროფილი',
      'profile.toggleAll': 'ყველა პროფილის ხედის გადართვა',
      'profile.create': 'პროფილის შექმნა',
      'composer.send': 'შეტყობინების გაგზავნა',
      'composer.newline': 'ახალი ხაზის ჩასმა',
      'composer.steer': 'მიმდინარე ნაბიჯის მართვა',
      'composer.queue': 'შეტყობინების რიგში დაყენება',
      'composer.sendQueued': 'რიგში მდგომი შემდეგი ნაბიჯის გაგზავნა',
      'composer.mention': 'ფაილებზე, საქაღალდეებზე, URL-ებზე მითითება',
      'composer.slash': 'slash ბრძანებების პალიტრა',
      'composer.help': 'სწრაფი დახმარება',
      'composer.history': 'პოპოვერის / ისტორიის ციკლი',
      'composer.cancel': 'პოპოვერის დახურვა · გაშვების გაუქმება'
    }
  },
  language: {
    label: 'ენა',
    description: 'აირჩიე დესკტოპ ინტერფეისის ენა.',
    saving: 'ენა ინახება…',
    saveError: 'ენის განახლება ვერ მოხერხდა',
    switchTo: 'ენის შეცვლა',
    searchPlaceholder: 'ენების ძებნა…',
    noResults: 'ენები ვერ მოიძებნა'
  },
  skills: {
    tabSkills: 'უნარები',
    tabToolsets: 'ხელსაწყოები',
    tabMcp: 'MCP',
    tabHub: 'ჰაბის დათვალიერება',
    all: 'ყველა',
    searchSkills: 'უნარების ძებნა...',
    searchToolsets: 'ხელსაწყოების ძებნა...',
    refresh: 'უნარების განახლება',
    refreshing: 'უნარები ახლდება',
    loading: 'იტვირთება შესაძლებლობები...',
    noSkillsTitle: 'უნარები ვერ მოიძებნა',
    noSkillsDesc: 'სცადე უფრო ფართო ძებნა ან სხვა კატეგორია.',
    noToolsetsTitle: 'ხელსაწყოების ნაკრებები ვერ მოიძებნა',
    noToolsetsDesc: 'სცადე უფრო ფართო საძიებო მოთხოვნა.',
    noDescription: 'აღწერა არ არის.',
    configured: 'კონფიგურირებულია',
    needsKeys: 'საჭიროებს გასაღებებს',
    visionModelHint:
      'ხედვა იყენებს შენი დამხმარე მოდელის კონფიგურაციას — სურათების მქონე მოდელი იქ ირჩევა, არა აქ პროვაიდერის მიხედვით.',
    visionModelLink: 'აირჩიე ხედვის მოდელი პარამეტრებში → მოდელები',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ხელსაწყოს ნაკრები ჩართულია`,
    configureToolset: label => `${label}-ის კონფიგურირება`,
    toggleToolset: label => `${label} ხელსაწყოს ნაკრების გადართვა`,
    skillsLoadFailed: 'უნარები ვერ ჩაიტვირთა',
    toolsetsRefreshFailed: 'ხელსაწყოს ნაკრებების განახლება ვერ მოხერხდა',
    skillEnabled: 'უნარი ჩართულია',
    skillDisabled: 'უნარი გამორთულია',
    toolsetEnabled: 'ხელსაწყოს ნაკრები ჩართულია',
    toolsetDisabled: 'ხელსაწყოს ნაკრები გამორთულია',
    appliesToNewSessions: name => `${name} ვრცელდება ახალ სესიებზე.`,
    failedToUpdate: name => `${name}-ის განახლება ვერ მოხერხდა`,
    sortMostUsed: 'ყველაზე ხშირად გამოყენებული',
    sortAlpha: 'ა–ჰ',
    sortMostUsedDesc: '↓ ყველაზე ხშირად',
    sortLeastUsedAsc: '↑ ყველაზე იშვიათად',
    enableAll: 'ყველას ჩართვა',
    disableAll: 'ყველას გამორთვა',
    disableUnused: 'გამოუყენებლის გამორთვა',
    bulkUpdated: count => `განახლდა ${count} ${count === 1 ? 'item' : 'items'} ახალი სესიებისთვის.`,
    bulkNoChange: 'შესაცვლელი არაფერია.',
    usageCount: count => `გამოყენებული ${count}×`,
    provenance: {
      agent: 'ნასწავლი',
      bundled: 'ჩაშენებული',
      hub: 'ჰაბი'
    },
    emptyNoneFound: noun => `${noun} ვერ მოიძებნა`,
    emptyNothingMatches: query => `არაფერი ემთხვევა “${query}”.`,
    emptyNoneAvailable: noun => `${noun} ჯერ არ არის ხელმისაწვდომი.`,
    changesApplyNewSessions: 'ცვლილებები ვრცელდება ახალ სესიებზე.',
    skillUpdated: 'უნარი განახლდა',
    edit: 'რედაქტირება',
    archive: 'არქივი',
    skillArchivedTitle: 'უნარი დაარქივდა',
    skillArchivedMessage: 'აღდგენადია openamer curator restore-ით.',
    hub: {
      searchPlaceholder: 'უნარების ჰაბში ძებნა',
      search: 'ძებნა',
      searching: 'მოძებნა...',
      connectingHubs: 'უერთდება უნარების ჰაბებს...',
      connectedHubs: 'დაკავშირებული ჰაბები:',
      featured: 'გამორჩეული უნარები',
      landingHint:
        'მოძებნე ჰაბში, რომ დაათვალიერო დასაყენებელი უნარები ოფიციალური ინდექსიდან, GitHub-იდან და საზოგადოების წყაროებიდან.',
      noResults: 'ჰაბში შესაბამისი უნარები ვერ მოიძებნა.',
      resultCount: (count, ms) =>
        `შედეგები: ${count} result${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `დრო ამოიწურა: ${sources}`,
      installed: 'დაყენებული',
      install: 'ინსტალაცია',
      installing: 'ინსტალდება...',
      uninstall: 'დეინსტალაცია',
      uninstalling: 'დეინსტალდება...',
      updateAll: 'დაყენებულების განახლება',
      updating: 'ახლდება...',
      preview: 'გადახედვა',
      scan: 'სკანირება',
      scanning: 'სკანირდება...',
      close: 'დახურვა',
      files: 'ფაილები',
      noReadme: 'ამ უნარს SKILL.md-ის გადახედვა არ აქვს.',
      trust: {
        builtin: 'ჩაშენებული',
        trusted: 'სანდო',
        community: 'საზოგადოებრივი'
      },
      verdictSafe: 'უსაფრთხო',
      verdictCaution: 'სიფრთხილე',
      verdictDangerous: 'საშიში',
      policyAllow: 'ინსტალაცია დაშვებულია',
      policyAsk: 'გადახედე ინსტალაციამდე',
      policyBlock: 'ინსტალაცია დაბლოკილია პოლიტიკით',
      findings: count => `${count} აღმოჩენა${count === 1 ? '' : 's'}`,
      noFindings: 'უსაფრთხოების დარღვევები არ არის.',
      installStarted: name => `${name}-ის ინსტალაცია...`,
      uninstallStarted: name => `${name}-ის დეინსტალაცია...`,
      updateStarted: 'დაყენებული უნარები ახლდება...',
      actionFailed: 'უნარის მოქმედება ვერ შესრულდა',
      actionLog: 'მოქმედებების ლოგი',
      loadFailed: 'უნარების ჰაბი ვერ ჩაიტვირთა',
      previewFailed: 'უნარის გადახედვა ვერ მოხერხდა',
      scanFailed: 'უსაფრთხოების სკანირება ვერ მოხერხდა',
      searchFailed: 'ჰაბში ძებნა ვერ მოხერხდა'
    },
    tabPlugins: 'პლაგინები',
    searchPlugins: 'პლაგინების ძებნა...',
    pluginsCount: n => `${n} დანამატი`,
    pluginsEmptyTitle: 'პლაგინები ვერ მოიძებნა',
    pluginsEmptyDesc: 'დააინსტალირეთ Git რეპოზიტორიდან ზემოთ — აგენტის პლაგინები ინერტულია გააქტიურებამდე.',
    pluginsNoMatch: 'ძებნას არ შეესაბამება არცერთი პლაგინი',
    pluginsLoadFailed: 'პლაგინების ჩატვირთვა ვერ მოხერხდა',
    pluginsInstall: 'დაყენება',
    pluginsInstallOk: name => `პლაგინი "${name}" დაინსტალირებულია`,
    pluginsInstallFailed: 'ინსტალაცია ვერ მოხერხდა',
    pluginsInstallPlaceholder: 'მფლობელი/რეპო ან https://github.com/მფლობელი/რეპო',
    pluginsRescan: 'გადასკანირება',
    pluginsRescanFailed: 'გადასკანირება ვერ მოხერხდა',
    pluginsStatusDisabled: 'გამორთულია',
    pluginsStatusEnabled: 'ჩართულია',
    pluginsSearchFailed: 'GitHub-ზე ძებნა ვერ მოხერხდა',
    pluginsDiscoverAction: query => `მოძებნეთ GitHub-ზე "${query}"`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin თეგით მონიშნული ${n} რეპოზიტორია "${query}"-სთვის`,
    pluginsDiscoverEmpty: query =>
      `GitHub-ზე არაფერია "${query}"-ისთვის — ძებნა პოულობს მხოლოდ რეპოზიტორებს openamer-plugin თემით, ხოლო ავტორიზაციის გარეშე ძებნას აქვს ლიმიტი. ამის ნაცვლად, დააინსტალირეთ ზუსტი მფლობელი/რეპო ზემოთ.`,
    pluginsStatusInactive: 'ინაქტიური',
    pluginsToggleFailed: 'პლაგინის სტატუსის შეცვლა ვერ მოხერხდა'
  },
  starmap: {
    title: 'მეხსიერების გრაფი',
    subtitle: (nodes, clusters) => `${nodes} უნარი ${clusters} კატეგორიაში`,
    close: 'მეხსიერების გრაფის დახურვა',
    refresh: 'განახლება',
    memory: 'მეხსიერება',
    filterAll: 'ყველა',
    filterUsed: 'გამოყენებული',
    filterLearned: 'ნასწავლი',
    viewGraph: 'გრაფი',
    loadFailed: 'მეხსიერების გრაფი ვერ ჩაიტვირთა',
    loading: 'იტვირთება…',
    emptyTitle: 'ჯერ არაფერია ნასწავლი',
    emptyDesc: 'როცა OpenAmer შენი სამუშაოსთვის უნარებსა და მეხსიერებებს აგროვებს, ისინი აქ ჩნდება.',
    share: 'რუკის გაზიარება',
    shareHint:
      'დააკოპირე კოდი რუკის გასაზიარებლად, ან ჩასვი ერთი ჩასატვირთად. შეიცავს მხოლოდ განლაგებას, არა შენს მეხსიერებას ან უნარების ტექსტს.',
    shareTitle: 'რუკის იმპორტი / ექსპორტი',
    sharePlaceholder: 'ჩასვი რუკის კოდი…',
    copy: 'რუკის კოდის კოპირება',
    copied: 'დაკოპირდა!',
    importMap: 'რუკის იმპორტი',
    importBtn: 'ჩატვირთვა',
    importEmpty: 'ჩასვი რუკის კოდი ჩასატვირთად.',
    importSuccess: nodes => `ჩაიტვირთა რუკა ${nodes} ${nodes === 1 ? 'node' : 'nodes'}-ით.`,
    importedBadge: 'იმპორტირებული რუკა',
    resetToMine: 'ჩემს რუკაზე დაბრუნება'
  },
  agents: {
    close: 'აგენტების დახურვა',
    title: 'წარმოშობის ხე',
    subtitle: 'ცოცხალი ქვეაგენტების აქტივობა მიმდინარე ნაბიჯისთვის.',
    emptyTitle: 'ცოცხალი ქვეაგენტები არ არის',
    emptyDesc: 'როცა ნაბიჯი სამუშაოს აძლევს სხვას, შვილობილი აგენტები პროგრესს აქ გადმოსცემენ.',
    running: 'მიმდინარეობს',
    failed: 'ვერ შესრულდა',
    done: 'დასრულდა',
    streaming: 'სტრიმინგი',
    files: 'ფაილები',
    moreFiles: count => `+${count} მეტი ფაილი`,
    delegation: index => `დელეგირება ${index}`,
    workers: count => `${count} მუშა`,
    workersActive: count => `${count} აქტიური`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} აქტიური`,
    failedCount: count => `${count} ვერ შესრულდა`,
    toolsCount: count => `${count} ხელსაწყო`,
    filesCount: count => `${count} ფაილი`,
    updatedAgo: age => `განახლდა ${age}`,
    ageNow: 'ახლა',
    ageSeconds: seconds => `${seconds}წმ-ის წინ`,
    ageMinutes: minutes => `${minutes}წთ-ის წინ`,
    ageHours: hours => `${hours}სთ-ის წინ`,
    ageDays: days => `${days} დღის წინ`,
    durationSeconds: seconds => `${seconds}წმ`,
    durationMinutes: (minutes, seconds) => `${minutes}წთ ${seconds}წმ`,
    tokens: value => `${value} ტოკ`
  },
  messaging: {
    search: 'შეტყობინებების ძებნა...',
    loading: 'იტვირთება საკომუნიკაციო პლატფორმები...',
    loadFailed: 'საკომუნიკაციო პლატფორმები ვერ ჩაიტვირთა',
    states: {
      connected: 'დაკავშირებულია',
      connecting: 'უკავშირდება',
      disabled: 'გამორთული',
      fatal: 'შეცდომა',
      gateway_stopped: 'საკომუნიკაციო გეითვეი გაჩერდა',
      not_configured: 'საჭიროებს დაყენებას',
      pending_restart: 'საჭიროა გადატვირთვა',
      retrying: 'ხელახლა ცდის',
      startup_failed: 'გაშვება ვერ მოხერხდა'
    },
    unknown: 'უცნობი',
    hintPendingRestart: 'სტატუსის ზოლიდან გადატვირთე გეითვეი ამ ცვლილების გამოსაყენებლად.',
    hintGatewayStopped: 'სტატუსის ზოლიდან გაუშვი გეითვეი დასაკავშირებლად.',
    credentialsSet: 'მონაცემები დაყენებულია',
    needsSetup: 'საჭიროებს დაყენებას',
    gatewayStopped: 'საკომუნიკაციო გეითვეი გაჩერდა',
    getCredentials: 'მიიღე შენი მონაცემები',
    openSetupGuide: 'დაყენების გზამკვლევის გახსნა',
    required: 'სავალდებულო',
    recommended: 'რეკომენდებული',
    advanced: count => `დამატებითი (${count})`,
    noTokenNeeded: 'ამ პლატფორმას აქ ტოკენი არ სჭირდება. გამოიყენე დაყენების გზამკვლევი ზემოთ, შემდეგ ჩართე ქვემოთ.',
    enabled: 'ჩართული',
    disabled: 'გამორთული',
    unsavedChanges: 'შეუნახავი ცვლილებები',
    saving: 'ინახება...',
    saveChanges: 'ცვლილებების შენახვა',
    saved: 'შენახულია',
    replaceValue: 'მიმდინარე მნიშვნელობის ჩანაცვლება',
    openDocs: 'დოკუმენტაციის გახსნა',
    clearField: key => `${key}-ის გასუფთავება`,
    enableAria: name => `${name}-ის ჩართვა`,
    disableAria: name => `${name}-ის გამორთვა`,
    platformEnabled: name => `${name} ჩართულია`,
    platformDisabled: name => `${name} გამორთულია`,
    restartToApply: 'ეს ცვლილება ძალაში შევა გეითვეის გადატვირთვის შემდეგ.',
    setupSaved: name => `${name}-ის დაყენება შენახულია`,
    restartToReconnect: 'ახალი მონაცემები ძალაში შევა გეითვეის გადატვირთვის შემდეგ.',
    keyCleared: key => `${key} გასუფთავდა`,
    setupUpdated: name => `${name}-ის დაყენება განახლდა.`,
    failedUpdate: name => `${name}-ის განახლება ვერ მოხერხდა`,
    failedSave: name => `${name}-ის შენახვა ვერ მოხერხდა`,
    failedClear: key => `${key}-ის გასუფთავება ვერ მოხერხდა`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ბოტის ტოკენი',
        help: 'შექმენი ბოტი @BotFather-ით, შემდეგ ჩასვი მის მიერ მოცემული ტოკენი.',
        placeholder: 'ჩასვი Telegram ბოტის ტოკენი'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'დაშვებული Telegram მომხმარებლის ID-ები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი რიცხვითი ID-ები @userinfobot-იდან. ამის გარეშე ნებისმიერს შეუძლია შენს ბოტს მისწეროს.'
      },
      TELEGRAM_PROXY: {
        label: 'პროქსის URL',
        help: 'საჭიროა მხოლოდ იმ ქსელებში, სადაც Telegram დაბლოკილია.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ბოტის ტოკენი',
        help: 'შექმენი აპლიკაცია Discord Developer Portal-ში, დაამატე ბოტი, შემდეგ ჩასვი მისი ტოკენი.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'დაშვებული Discord მომხმარებლის ID-ები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი Discord მომხმარებლის ID-ები.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'პასუხის სტილი',
        help: 'first, all ან off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'ყველა Discord მომხმარებლის დაშვება',
        help: 'მხოლოდ განვითარებისთვის. true-ს შემთხვევაში ნებისმიერს შეუძლია ბოტს მისწეროს დაშვებების სიის გარეშე.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'მთავარი არხის ID',
        help: 'არხი, სადაც ბოტი აგზავნის პროაქტიულ შეტყობინებებს (cron გამოტანა, შეხსენებები).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'მთავარი არხის სახელი',
        help: 'მთავარი არხის საჩვენებელი სახელი ლოგებში და სტატუსის გამოტანაში.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'ყველა iMessage მომხმარებლის დაშვება',
        help: 'true-ს შემთხვევაში BlueBubbles-ის დაშვებების სია გამოტოვდება.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'ყველა Mattermost მომხმარებლის დაშვება'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'მთავარი არხი'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'ყველა QQ მომხმარებლის დაშვება'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-ის მთავარი არხი',
        help: 'ნაგულისხმევი არხი ან ჯგუფი cron-ის მიწოდებისთვის.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-ის მთავარი არხის სახელი'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ბოტის ტოკენი',
        help: 'გამოიყენე ბოტის ტოკენი OAuth & Permissions-იდან Slack აპის დაყენების შემდეგ.',
        placeholder: 'ჩასვი Slack ბოტის ტოკენი'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack აპის ტოკენი',
        help: 'გამოიყენე აპის დონის ტოკენი, რომელიც Socket Mode-ს სჭირდება.',
        placeholder: 'ჩასვი Slack აპის ტოკენი'
      },
      SLACK_ALLOWED_USERS: {
        label: 'დაშვებული Slack მომხმარებლის ID-ები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი Slack მომხმარებლის ID-ები.'
      },
      MATTERMOST_URL: {
        label: 'სერვერის URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ბოტის ტოკენი'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'დაშვებული მომხმარებლის ID-ები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი Mattermost მომხმარებლის ID-ები.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-ის URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'წვდომის ტოკენი'
      },
      MATRIX_USER_ID: {
        label: 'ბოტის მომხმარებლის ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'დაშვებული Matrix მომხმარებლის ID-ები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი ID-ები @user:server ფორმატში.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ხიდის URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'მოქმედი signal-cli REST ხიდის URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ტელეფონის ნომერი',
        help: 'ნომერი, რომელიც შენს signal-cli ხიდზეა რეგისტრირებული.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'დაშვებული Signal მომხმარებლები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი Signal იდენტიფიკატორები.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ხიდის ჩართვა',
        help: 'ავტომატურად დგება ქვემოთ მოცემული გადამრთველით. ნუ შეეხები, თუ არ იცი, რომ გჭირდება.'
      },
      WHATSAPP_MODE: {
        label: 'ხიდის რეჟიმი'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'დაშვებული WhatsApp მომხმარებლები',
        help: 'რეკომენდებული. მძიმით გამოყოფილი ტელეფონის ნომრები ან WhatsApp ID-ები.'
      }
    },
    platformIntro: {}
  },
  cron: {
    close: 'cron-ის დახურვა',
    title: 'დაგეგმილი დავალებები',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'cron დავალებების ძებნა...',
    loading: 'იტვირთება cron დავალებები...',
    states: {
      enabled: 'ჩართული',
      scheduled: 'დაგეგმილი',
      running: 'მიმდინარეობს',
      paused: 'შეჩერებული',
      disabled: 'გამორთული',
      error: 'შეცდომა',
      completed: 'დასრულებული'
    },
    deliveryLabels: {
      local: 'ეს დესკტოპი',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ელფოსტა'
    },
    scheduleLabels: {
      daily: 'ყოველდღე',
      weekdays: 'სამუშაო დღეები',
      weekly: 'ყოველკვირეული',
      monthly: 'ყოველთვიური',
      hourly: 'ყოველსაათიანი',
      'every-15-minutes': 'ყოველ 15 წუთში',
      custom: 'მორგებული'
    },
    scheduleHints: {
      daily: 'ყოველ დღე 9:00-ზე',
      weekdays: 'ორშაბათიდან პარასკევამდე 9:00-ზე',
      weekly: 'ყოველ ორშაბათს 9:00-ზე',
      monthly: 'ყოველი თვის პირველ დღეს 9:00-ზე',
      hourly: 'ყოველი საათის დასაწყისში',
      'every-15-minutes': 'ყოველ 15 წუთში',
      custom: 'cron სინტაქსი ან ბუნებრივი ენა'
    },
    days: {
      '0': 'კვირა',
      '1': 'ორშაბათი',
      '2': 'სამშაბათი',
      '3': 'ოთხშაბათი',
      '4': 'ხუთშაბათი',
      '5': 'პარასკევი',
      '6': 'შაბათი',
      '7': 'კვირა'
    },
    dayFallback: value => `დღე ${value}`,
    everyDayAt: time => `ყოველ დღე ${time}-ზე`,
    weekdaysAt: time => `სამუშაო დღეებში ${time}-ზე`,
    everyDayOfWeekAt: (day, time) => `ყოველ ${day} ${time}-ზე`,
    monthlyOnDayAt: (dayOfMonth, time) => `ყოველთვიურად ${dayOfMonth} რიცხვში ${time}-ზე`,
    topOfHour: 'ყოველი საათის დასაწყისში',
    everyHourAt: minute => `ყოველ საათს :${minute}-ზე`,
    newCron: 'ახალი cron',
    emptyDescNew:
      'დაგეგმე ინსტრუქცია cron გამოსახულებით გასაშვებად. OpenAmer გაუშვებს და შედეგებს შენს მიერ არჩეულ დანიშნულებაზე მიაწვდის.',
    emptyDescSearch: 'სცადე უფრო ფართო საძიებო მოთხოვნა.',
    emptyTitleNew: 'ჯერ დაგეგმილი დავალებები არ არის',
    emptyTitleSearch: 'დამთხვევები არ არის',
    last: 'ბოლო:',
    next: 'შემდეგი:',
    noRuns: 'ჯერ გაშვებები არ არის',
    manage: 'მართვა',
    showRuns: 'გაშვებების ჩვენება',
    hideRuns: 'გაშვებების დამალვა',
    runHistory: 'გაშვებების ისტორია',
    actionsFor: title => `მოქმედებები ${title}-ისთვის`,
    actionsTitle: 'cron დავალების მოქმედებები',
    resume: 'cron-ის გაგრძელება',
    pause: 'cron-ის შეჩერება',
    resumeTitle: 'გაგრძელება',
    pauseTitle: 'შეჩერება',
    triggerNow: 'ახლა გაშვება',
    edit: 'cron-ის რედაქტირება',
    deleteTitle: 'წავშალო cron დავალება?',
    deleteDescPrefix: 'ეს წაშლის ',
    deleteDescSuffix: ' სამუდამოდ. ის დაუყოვნებლივ შეწყვეტს გაშვებას.',
    deleting: 'წაშლა...',
    resumed: 'cron გაგრძელდა',
    paused: 'cron შეჩერდა',
    triggered: 'cron გაეშვა',
    deleted: 'cron წაიშალა',
    created: 'cron შეიქმნა',
    updated: 'cron განახლდა',
    failedLoad: 'cron დავალებები ვერ ჩაიტვირთა',
    failedUpdate: 'cron დავალების განახლება ვერ მოხერხდა',
    failedTrigger: 'cron დავალების გაშვება ვერ მოხერხდა',
    failedDelete: 'cron დავალების წაშლა ვერ მოხერხდა',
    failedSave: 'cron დავალების შენახვა ვერ მოხერხდა',
    editTitle: 'cron დავალების რედაქტირება',
    createTitle: 'ახალი cron დავალება',
    editDesc: 'განაახლე განრიგი, ინსტრუქცია ან მიწოდების დანიშნულება. ცვლილებები ძალაში შედის შემდეგ გაშვებაზე.',
    createDesc:
      'დაგეგმე ინსტრუქცია ავტომატურად გასაშვებად. გამოიყენე cron სინტაქსი ან ბუნებრივი ფრაზა, მაგ. "ყოველ 15 წუთში".',
    nameLabel: 'სახელი',
    namePlaceholder: 'დილის ბრიფინგი',
    promptLabel: 'ინსტრუქცია',
    promptPlaceholder: 'შეაჯამე ჩემი წაუკითხავი Slack თრედები და გამომიგზავნე ტოპ 5 ელფოსტით...',
    frequencyLabel: 'სიხშირე',
    deliverLabel: 'მიწოდება',
    deliverNeedsHomeChannel: 'ჯერ დააყენე მთავარი არხი',
    modelLabel: 'მოდელი',
    modelDefault: 'ნაგულისხმევი (გლობალური მოდელი)',
    customScheduleLabel: 'მორგებული განრიგი',
    customPlaceholder: '0 9 * * * ან სამუშაო დღეებში 9-ზე',
    customHint: 'cron გამოსახულება, ან ფრაზები როგორიცაა "ყოველ საათს" ან "სამუშაო დღეებში 9-ზე".',
    optional: 'არასავალდებულო',
    promptRequired: 'ინსტრუქცია სავალდებულოა.',
    promptScheduleRequired: 'ინსტრუქცია და განრიგი სავალდებულოა.',
    scheduleRequired: 'განრიგი სავალდებულოა.',
    scriptOnlyEditHint: 'დავალება მხოლოდ სკრიპტით (AI ინსტრუქციის გარეშე). დავალების id:',
    saveChanges: 'ცვლილებების შენახვა',
    createAction: 'cron-ის შექმნა',
    tabs: {
      jobs: 'დავალებები',
      blueprints: 'შაბლონები'
    },
    blueprints: {
      tab: 'შაბლონები',
      startFrom: 'დაწყება',
      custom: 'მორგებული',
      subtitle: 'მზა ავტომატიზაციები',
      dialogDesc: 'შეავსე დეტალები და დაგეგმე.',
      scheduleIt: 'დაგეგმვა',
      scheduling: 'დაგეგმვა...',
      scheduled: 'შაბლონი დაგეგმილია',
      loading: 'იტვირთება შაბლონები...',
      failedLoad: 'შაბლონები ვერ ჩაიტვირთა',
      emptyTitle: 'შაბლონები არ არის',
      emptyDesc: 'ამ ბექენდზე ავტომატიზაციის შაბლონები არ არის.'
    },
    runOk: 'კარგი',
    runFailed: 'ვერ მოხერხდა'
  },
  install: {
    stageStates: {
      pending: 'მოლოდინში',
      running: 'ინსტალდება',
      succeeded: 'მზადაა',
      skipped: 'გამოტოვებული',
      failed: 'ვერ მოხერხდა'
    },
    oneTimeTitle: 'OpenAmer-ს სჭირდება ერთჯერადი ინსტალაცია',
    unsupportedDesc: platform =>
      `ავტომატური პირველი გაშვების ინსტალაცია ჯერ არ არის ხელმისაწვდომი ${platform}-ზე. გახსენი ტერმინალი და გაუშვი ქვემოთ მოცემული ბრძანება, შემდეგ ხელახლა გაუშვი ეს აპი. შემდგომი გაშვებები გამოტოვებს ამ ნაბიჯს.`,
    installCommand: 'ინსტალაციის ბრძანება',
    copyCommand: 'ბრძანების კოპირება',
    viewDocs: 'ინსტალაციის დოკუმენტაცია',
    installTo: 'დაყენდება',
    retryAfterRun: 'გავუშვი -- სცადე ხელახლა',
    setupChoiceTitle: 'OpenAmer Desktop-ის დაყენება',
    setupChoiceDesc:
      'დაუკავშირე ეს აპი უკვე მოქმედ OpenAmer გეითვეის, ან დააინსტალირე OpenAmer ლოკალურად ამ კომპიუტერზე.',
    connectExistingTitle: 'არსებულ OpenAmer-თან დაკავშირება',
    connectExistingShort: 'არსებულის დაკავშირება',
    connectExistingDesc:
      'გამოიყენე დისტანციური ბექენდი სესიის ტოკენით ან ბრაუზერით შესვლით. ლოკალური ინსტალაცია არ დაიწყება.',
    installLocalTitle: 'OpenAmer-ის ლოკალურად ინსტალაცია',
    installLocalDesc: 'ჩამოტვირთე OpenAmer, შექმენი მისი Python გარემო და გაუშვი ბექენდი ამ კომპიუტერზე.',
    localStartUnavailable: 'ლოკალური ინსტალაცია ვერ დაიწყო. გადატვირთე OpenAmer Desktop და სცადე ხელახლა.',
    remoteSetupTitle: 'არსებულ OpenAmer-თან დაკავშირება',
    remoteSetupDesc: 'შეიყვანე გეითვეის URL. OpenAmer Desktop დაადგენს, ტოკენი სჭირდება თუ ბრაუზერით შესვლა.',
    remoteUrlTitle: 'გეითვეის URL',
    remoteUrlDesc: 'გამოიყენე OpenAmer გეითვეის საბაზისო URL, დისტანციურის შემთხვევაში https://-ის ჩათვლით.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'გეითვეის ავტორიზაციის ამოცნობა...',
    probeError: 'ამ OpenAmer გეითვეის ვერ მივაღწიე.',
    identityProvider: 'შენი იდენტობის პროვაიდერი',
    authTitle: 'ავტორიზაცია',
    authNeedsOauth: provider => `შედი ${provider}-ით ამ გეითვეის ტესტირებამდე.`,
    authSignedIn: 'ბრაუზერით შესვლა დასრულდა.',
    connected: 'დაკავშირებულია',
    signIn: 'შესვლა',
    signInWith: provider => `შესვლა ${provider}-ით`,
    enterUrlFirst: 'ჯერ შეიყვანე გეითვეის URL.',
    signInIncomplete: 'შესვლის ფანჯარა დაიხურა ავტორიზაციის დასრულებამდე.',
    tokenTitle: 'სესიის ტოკენი',
    tokenDesc: 'ჩასვი სესიის ტოკენი დისტანციური გეითვეის .env ფაილიდან.',
    pasteSessionToken: 'სესიის ტოკენის ჩასმა',
    incompleteSignInTest: 'შედი OAuth-ით დაცული გეითვეის ტესტირებამდე.',
    incompleteTokenTest: 'შეიყვანე სესიის ტოკენი ამ გეითვეის ტესტირებამდე.',
    testConnection: 'კავშირის ტესტი',
    testSucceeded: (baseUrl, version) => `დაკავშირებულია ${baseUrl}${version ? ` (${version})` : ''}-თან.`,
    applyRemote: 'გამოყენება და ხელახლა დაკავშირება',
    backToSetup: 'უკან',
    failedTitle: 'ინსტალაცია ვერ მოხერხდა',
    settingUpTitle: 'OpenAmer Agent-ის დაყენება',
    finishingTitle: 'დასრულება',
    failedDesc:
      'ინსტალაციის ერთი ნაბიჯი ვერ შესრულდა. Windows-ზე ეს შეიძლება მოხდეს, თუ სხვა OpenAmer CLI ან დესკტოპ ინსტანცია მუშაობს. გააჩერე ყველა მოქმედი OpenAmer ინსტანცია და სცადე ხელახლა. ნახე დეტალები ქვემოთ ან დესკტოპის ლოგი სრული ტრანსკრიპტისთვის.',
    activeDesc:
      'ეს არის ერთჯერადი დაყენება. OpenAmer-ის ინსტალერი ტვირთავს დამოკიდებულებებს და აკონფიგურირებს შენს მანქანას. შემდგომი გაშვებები გამოტოვებს ამ ნაბიჯს.',
    progress: (completed, total) => `${completed} / ${total} ნაბიჯი დასრულებულია`,
    currentStage: stage => `  -- ახლა: ${stage}`,
    fetchingManifest: 'ინსტალერის მანიფესტის ჩამოტვირთვა...',
    error: 'შეცდომა',
    hideOutput: 'ინსტალერის გამოტანის დამალვა',
    showOutput: 'ინსტალერის გამოტანის ჩვენება',
    lines: count => `${count} ხაზი${count === 1 ? '' : 's'}`,
    noOutput: 'ჯერ გამოტანა არ არის.',
    cancelling: 'გაუქმება...',
    cancelInstall: 'ინსტალაციის გაუქმება',
    transcriptSaved: 'სრული ტრანსკრიპტი შენახულია',
    copiedOutput: 'დაკოპირდა!',
    copyOutput: 'გამოტანის კოპირება',
    reloadRetry: 'განახლება და ხელახლა ცდა'
  },
  onboarding: {
    headerTitle: 'მოდი, დაგაყენოთ OpenAmer Agent-ით',
    headerDesc: 'დაუკავშირე მოდელის პროვაიდერი, რომ დაიწყო საუბარი. უმეტეს ვარიანტს ერთი დაწკაპუნება სჭირდება.',
    preparingInstall: 'OpenAmer ასრულებს ინსტალაციას. პირველ გაშვებაზე ეს ჩვეულებრივ წუთზე ნაკლებს იკავებს.',
    starting: 'OpenAmer იწყება…',
    lookingUpProviders: 'პროვაიდერების ძებნა...',
    collapse: 'ჩაკეცვა',
    otherProviders: 'სხვა პროვაიდერები',
    haveApiKey: 'მაქვს API გასაღები',
    chooseLater: 'პროვაიდერს მოგვიანებით ავირჩევ',
    recommended: 'რეკომენდებული',
    connected: 'დაკავშირებულია',
    featuredPitch: 'ერთი გამოწერა, 300+ frontier მოდელი — OpenAmer-ის გაშვების რეკომენდებული გზა',
    fireworksPitch: 'პირდაპირი მოდელის API — Fireworks-ზე ჰოსტირებული frontier მოდელები',
    openRouterPitch: 'ერთი გასაღები, ასობით მოდელი — მყარი ნაგულისხმევი',
    apiKeyOptions: {
      fireworks: {
        short: 'პირდაპირი მოდელის API',
        description: 'პირდაპირი წვდომა Fireworks AI-ზე ჰოსტირებულ მოდელებზე.'
      },
      openrouter: {
        short: 'ერთი გასაღები, ბევრი მოდელი',
        description: 'ასობით მოდელი ერთი გასაღების უკან. კარგი ნაგულისხმევი ახალი ინსტალაციებისთვის.'
      },
      openai: {
        short: 'GPT კლასის მოდელები',
        description: 'პირდაპირი წვდომა OpenAI მოდელებზე.'
      },
      gemini: {
        short: 'Gemini მოდელები',
        description: 'პირდაპირი წვდომა Google Gemini მოდელებზე.'
      },
      xai: {
        short: 'Grok მოდელები',
        description: 'პირდაპირი წვდომა xAI Grok მოდელებზე.'
      },
      local: {
        short: 'თვითჰოსტინგი',
        description:
          'მიუთითე OpenAmer ლოკალურ ან თვითჰოსტინგის OpenAI-თავსებად ენდპოინტზე (vLLM, llama.cpp, Ollama და სხვა).'
      }
    },
    backToSignIn: 'შესვლაზე დაბრუნება',
    getKey: 'გასაღების მიღება',
    replaceCurrent: 'მიმდინარე მნიშვნელობის ჩანაცვლება',
    pasteApiKey: 'API გასაღების ჩასმა',
    localApiKeyPlaceholder: 'API გასაღები (არასავალდებულო — მხოლოდ თუ შენს ენდპოინტს სჭირდება)',
    couldNotSave: 'მონაცემების შენახვა ვერ მოხერხდა.',
    connecting: 'უკავშირდება',
    update: 'განახლება',
    flowSubtitles: {
      pkce: 'ხსნის ბრაუზერს შესვლისთვის, შემდეგ აგრძელებს აქ',
      device_code: 'ხსნის ვერიფიკაციის გვერდს ბრაუზერში — OpenAmer ავტომატურად უკავშირდება',
      external: 'შედი ერთხელ ტერმინალში, შემდეგ დაბრუნდი ჩატში'
    },
    startingSignIn: provider => `${provider}-ით შესვლის დაწყება...`,
    verifyingCode: provider => `კოდის ვერიფიკაცია ${provider}-ით...`,
    connectedProvider: provider => `${provider} დაკავშირებულია`,
    connectedPicking: provider => `${provider} დაკავშირებულია. ნაგულისხმევი მოდელის არჩევა...`,
    signInFailed: 'შესვლა ვერ მოხერხდა. სცადე ხელახლა.',
    pickDifferentProvider: 'სხვა პროვაიდერის არჩევა',
    signInWith: provider => `შესვლა ${provider}-ით`,
    openedBrowser: provider => `${provider} გავხსენით შენს ბრაუზერში.`,
    authorizeThere: 'ავტორიზაცია მიეცი OpenAmer-ს იქ.',
    copyAuthCode: 'დააკოპირე ავტორიზაციის კოდი და ჩასვი ქვემოთ.',
    pasteAuthCode: 'ავტორიზაციის კოდის ჩასმა',
    reopenAuthPage: 'ავტორიზაციის გვერდის ხელახლა გახსნა',
    autoBrowser: provider =>
      `${provider} გავხსენით შენს ბრაუზერში. მიეცი OpenAmer-ს ავტორიზაცია იქ და ავტომატურად დაუკავშირდები — არაფერია კოპირებადი ან ჩასასმელი.`,
    reopenSignInPage: 'შესვლის გვერდის ხელახლა გახსნა',
    waitingAuthorize: 'ველოდები ავტორიზაციას...',
    externalPending: provider =>
      `${provider} საკუთარი CLI-ით შედის. გაუშვი ეს ბრძანება ტერმინალში, შემდეგ დაბრუნდი და აირჩიე „შევედი“:`,
    signedIn: 'შევედი',
    deviceCodeOpened: provider => `${provider} გავხსენით შენს ბრაუზერში. შეიყვანე ეს კოდი იქ:`,
    reopenVerification: 'ვერიფიკაციის გვერდის ხელახლა გახსნა',
    copy: 'კოპირება',
    defaultModel: 'ნაგულისხმევი მოდელი',
    freeTier: 'უფასო გეგმა',
    pro: 'პრო',
    free: 'უფასო',
    price: (input, output) => `${input} შეყვანა / ${output} გამოტანა Mtok-ზე`,
    change: 'შეცვლა',
    startChatting: 'დაწყება',
    docs: provider => `${provider} დოკუმენტაცია`
  },
  rightSidebar: {
    aria: 'მარჯვენა გვერდითი ზოლი',
    panelsAria: 'მარჯვენა გვერდითი ზოლის პანელები',
    files: 'ფაილური სისტემა',
    terminal: 'ტერმინალი',
    noFolderSelected: 'საქაღალდე არ არის არჩეული',
    changeCwdTitle: 'სამუშაო საქაღალდის შეცვლა',
    remotePickerTitle: 'დისტანციური საქაღალდის არჩევა',
    remotePickerDescription: 'დაათვალიერე საქაღალდეები დაკავშირებულ ბექენდზე.',
    remotePickerSelect: 'საქაღალდის არჩევა',
    folderTip: cwd => `${cwd} — დააწკაპუნე საქაღალდის შესაცვლელად`,
    openFolder: 'საქაღალდის გახსნა',
    refreshTree: 'ხის განახლება',
    collapseAll: 'ყველა საქაღალდის ჩაკეცვა',
    previewUnavailable: 'გადახედვა მიუწვდომელია',
    couldNotPreview: path => `${path}-ის გადახედვა ვერ მოხერხდა`,
    noProjectTitle: 'პროექტი არ არის',
    noProjectBody: 'გახსენი პროექტი მისი ფაილების დასათვალიერებლად და ცვლილებების მისახედად.',
    noProjectOpen: 'პროექტი არ არის გახსნილი',
    noDiffs: 'დიფები არ არის',
    unreadableTitle: 'წაუკითხავი',
    unreadableBody: error => `ამ საქაღალდის წაკითხვა ვერ მოხერხდა (${error}).`,
    emptyTitle: 'ცარიელი',
    emptyBody: 'ეს საქაღალდე ცარიელია.',
    treeErrorTitle: 'ხის შეცდომა',
    treeErrorBody: 'ფაილების ხე შეცდომას წააწყდა ამ საქაღალდის გამოსახვისას.',
    tryAgain: 'სცადე ხელახლა',
    loadingTree: 'იტვირთება ფაილების ხე',
    loadingFiles: 'იტვირთება ფაილები',
    terminalHide: 'ტერმინალის დამალვა',
    terminalsAria: 'ტერმინალები',
    terminalNew: 'ახალი ტერმინალი',
    terminalCloseOthers: 'სხვების დახურვა',
    terminalCloseAll: 'ყველას დახურვა',
    addToChat: 'ჩატში დამატება'
  },
  zones: {
    showHeader: 'სათაურის ჩვენება',
    hideHeader: 'სათაურის დამალვა',
    minimize: 'მინიმიზაცია',
    restore: 'აღდგენა',
    closeRunningTitle: 'დავხურო აქტიური ჩანართი?',
    closeRunningBody:
      'ეს ჩატი ჯერ მუშაობს (ან შენს შეყვანას ელოდება). ჩანართის დახურვა დამალავს — სესია ინახავს პროგრესს და გვერდითი ზოლიდან ხელახლა გაიხსნება.',
    closeRunningConfirm: 'ჩანართის დახურვა',
    closeOthers: 'სხვების დახურვა',
    closeToRight: 'მარჯვნიდან დახურვა',
    closeAll: 'ყველას დახურვა',
    newSessionTab: 'ახალი სესიის ჩანართი',
    split: dir => `${dir}-ის გაყოფა`,
    move: dir => `${dir}-ის გადატანა`,
    dirUp: 'ზემოთ',
    dirDown: 'ქვემოთ',
    dirLeft: 'მარცხნივ',
    dirRight: 'მარჯვნივ',
    pluginDisabled: pluginId => `დანამატი "${pluginId}" გამორთულია`,
    pluginDisabledBody: 'ხელახლა ჩართე პარამეტრებში → დანამატები, რომ პანელი დაბრუნდეს.',
    missingPane: paneId => `აკლია პანელი: ${paneId}`,
    editTitle: 'განლაგებები',
    editHint: 'აირჩიე განლაგება, ან გადაათრიე პანელები ზონებს შორის. მარჯვენა დაწკაპუნება ზონაზე გასაყოფად.',
    reset: 'განულება',
    templates: 'შაბლონები',
    custom: 'მორგებული',
    newGridLayout: 'ახალი ბადისებრი განლაგება',
    saveCurrentAs: 'მიმდინარე განლაგების შაბლონად შენახვა',
    nameLayoutPlaceholder: 'დაარქვი სახელი ამ განლაგებას…',
    deletePreset: name => `${name}-ის წაშლა`,
    zoneEditorTitle: 'ზონების რედაქტორი',
    editorHintPre: 'დააწკაპუნე გასაყოფად · ',
    editorHintPost:
      '  ხაზს აბრუნებს · გადაათრიე ზონებს შორის გასაერთიანებლად · გადაათრიე საერთო კიდეები ზომის შესაცვლელად',
    templateColumns: 'სვეტები',
    templateRows: 'რიგები',
    templateGrid: 'ბადე',
    templatePriority: 'პრიორიტეტი',
    zoneTag: index => `ზონა ${index}`,
    mergeZones: count => `${count} ზონის გაერთიანება`,
    customZoneName: count => `მორგებული ${count}-ზონიანი`,
    layoutNamePlaceholder: fallback => `განლაგების სახელი (${fallback})`,
    saveApply: 'შენახვა და გამოყენება',
    notExpressible: 'ეს განლაგება იკვეთება (pinwheel) — ჯერ არ არის გამოსახვადი ჩადგმული გაყოფებით',
    zoneCount: count => `${count} ზონა`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer გეითვეი არ არის დაკავშირებული',
    sudoSendFailed: 'sudo პაროლის გაგზავნა ვერ მოხერხდა',
    secretSendFailed: 'საიდუმლოს გაგზავნა ვერ მოხერხდა',
    sudoTitle: 'ადმინისტრატორის პაროლი',
    sudoDesc:
      'OpenAmer-ს სჭირდება შენი sudo პაროლი პრივილეგირებული ბრძანების გასაშვებად. ის მხოლოდ შენს ლოკალურ აგენტს ეგზავნება.',
    sudoPlaceholder: 'sudo პაროლი',
    secretTitle: 'საჭიროა საიდუმლო',
    secretDesc: 'OpenAmer-ს სჭირდება მონაცემები გასაგრძელებლად.',
    secretPlaceholder: 'საიდუმლოს მნიშვნელობა'
  },
  errors: {
    genericFailure: 'რაღაც შეცდა',
    boundaryTitle: 'ინტერფეისში რაღაც გატყდა',
    boundaryDesc: 'ხედი მოულოდნელ შეცდომას წააწყდა. შენი ჩატები და პარამეტრები უსაფრთხოდაა.',
    reloadWindow: 'ფანჯრის ხელახლა ჩატვირთვა',
    openLogs: 'ლოგების გახსნა'
  },
  ui: {
    search: {
      clear: 'ძებნის გასუფთავება'
    },
    pagination: {
      label: 'გვერდებად დაყოფა',
      previous: 'წინა',
      previousAria: 'წინა გვერდზე გადასვლა',
      next: 'შემდეგი',
      nextAria: 'შემდეგ გვერდზე გადასვლა'
    },
    sidebar: {
      title: 'გვერდითი ზოლი',
      description: 'აჩვენებს მობილურ გვერდით ზოლს.',
      toggle: 'გვერდითი ზოლის გადართვა'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent მზად არის.',
          'რას ვაშენებთ დღეს?',
          'დაიწყეთ ნებისმიერ ადგილას.',
          'თქვენი სამუშაო სივრცე, ერთი პრომპტის დაშორებით.',
          'მზად ვარ, როცა თქვენ იქნებით.'
        ],
        bodies: [
          'დასვით კითხვა, ჩასვით შეცდომა ან მიუთითეთ რეპოზიტორი. შემიძლია წავიკითხო კოდი, გავუშვა ხელსაწყოები და დაგეხმაროთ რელიზში.',
          'აღწერეთ დავალება თქვენი სიტყვებით. მე შევარჩევ შესაბამის ხელსაწყოებს, ავხსნი გეგმას და შევამოწმებ რისკიან ნაბიჯებს.',
          'ჩასვით ფაილის გზა, traceback ან დაახლო იდეა. მე გამოვიკვლევ, შევთავაზებ შემდეგ ნაბიჯებს და ყველაფერს შევინარჩუნებ შექცევად.',
          'მოძებნეთ რეპოზიტორში, ჩაასწორეთ ფაილები, გაუშვით ტესტები, გახსენით PR-ები. მითხარით მიზანი და მე მოვუვლი ტექნიკურ ნაწილებს.',
          'ჩაწერეთ დავალება, კითხვა ან ფრაგმენტი. მე მახსოვს სესია, მივუთითებ წყაროებს და შევჩერდები კითხვის დასასმელად, როცა დავეჭვები.'
        ]
      },
      catgirl: {
        headlines: [
          'ნია~ რას ვჰაკავთ?',
          '*ისწელება* მზად ვარ კოდისთვის, ნია',
          'მრრპ! ახალი სესია გაიხსნა',
          'კუდი მაღლა, კლანგები შეკრული',
          'ნიააა~ OpenAmer ამტყობინებს'
        ],
        bodies: [
          'ჩასვით ფაილი, დააჭირეთ ბაგს ან მომაწოდეთ რეპო. მე დავტრიალდები ჩავარდნილ ტესტებზე და დავტოვებ სუფთა diff-ებს, ნიან~',
          'აღწერეთ დავალება. მე გავასწორებ, შევამოწმებ და დავმტკბი თქვენს PR-ს. ფრთხილად - არასაჭირო იმპორტებს ვკბენ!',
          'მომეცით მიზანი და მე მას კოდის ბაზაში დავევెంబედავ. კითხვა, რედაქტირება, გაშვება - ყველაფერი კუდით ქნევასთან ერთად.',
          'ჩასვით შეცდომა ან გეგმა. ვადებაგერ როგორც ვნადირობ: ჩუმად, საფუძვლიანად და დროდადრო მოულოდნელი სირბილით.',
          'მითხარით და მე წავიკითხავ თქვენს ფაილებს, გავუშვებ ტესტებს და თქვენს ბრენჩში მოვკრუნტვლები მოწესრიგებული commit-ით.'
        ]
      },
      concise: {
        headlines: ['მზად ვარ.', 'ველოდები შეყვანილ მონაცემებს', 'წარმართეთ.', 'მზად ვარ', 'თქვენი სვლაა'],
        bodies: [
          'აღწერეთ დავალება. მე გავაკეთებ.',
          'ჩასვით კოდი, შეცდომები ან მიზანი. მოკლე პასუხები, სწრაფი რედაქტირება.',
          'იკითხეთ. წავიკითხავ ფაილებს, გავუშვებ ტესტებს, გავუშვებ პატჩებს. ზედმეტი სიტყვების გარეშე.',
          'ერთი ხაზიც საკმარისია. გავაფართოვებ მხოლოდ მაშინ, როცა საჭირო იქნება.',
          'ბრძანება, კითხვა ან ფაილის გზა. დანარჩენს მე მოვუვლი.'
        ]
      },
      creative: {
        headlines: [
          'ცარიელი რეპო, მოლოდინში მყოფი კურსორი',
          'ახალი ტილო, თბილი კომპილატორი',
          'მოდით, რამე შევქმნათ',
          'ახალი ფაილი, ახალი შესაძლებლობები',
          'მუზა ჩართულია'
        ],
        bodies: [
          'რას ავაშენებთ? ჩასვით იდეა, ნახევრად გატეხილი ფუნქცია ან ოცნება. მე მას ფორმას მივცემ.',
          'მომეცით ნაპერწკალი - ფუნქცია, რეფაქტორინგი, გიჟური პროტოტიპი - და მე მას კოდად ვაქცევ, რომელსაც გაუშვებთ.',
          'აღწერეთ ის, რაც ჯერ არ არსებობს. მე მოვუზღუდავ ტესტებს, ფაილებსა და API-ებს მომუშავე ვერსიამდე.',
          'მომიტანეთ განზრახვა და არა სპეციფიკაცია. შეგვიძლია სწრაფად დავაპროტოტიპოთ, მოგვიანებით დავხვეწოთ და სამყარო თავიდან დავწეროთ.',
          'მითხარით, რას ეძებთ. მე გადავამუშავებ მაგალითებს, მოვარგებ ფრაგმენტებს და დავტოვებ მოწესრიგებულ commit-ს.'
        ]
      },
      helpful: {
        headlines: [
          'მზად ვარ, როცა თქვენ იქნებით',
          'რით შემიძლია დაგეხმაროთ დღეს?',
          'დავიწყოთ',
          'მითხარით, რა გჭირდებათ',
          'გამარჯობა, ეს OpenAmer-ია'
        ],
        bodies: [
          'მთხოვეთ რეპოზიტორიუმის გახსნა, ტესტების გაშვება, ბაგის გასწორება ან PR-ის მომზადება. ნაბიჯ-ნაბიჯ გიძღებივართ.',
          'მიუთითეთ ფაილი, ჩასვით შეცდომა ან აღწერეთ, რას ქმნით. მე კი ყველაფერს გავაგრძელებ.',
          'სცადეთ: გადახედე ჩემს diff-ს, გაუშვი ტესტების ნაკრები ან ამიხსენი ეს ფუნქცია. მკითხეთ ყველაფერი თქვენს კოდზე.',
          'შემიძლია ფაილების რედაქტირება, ბრძანებების გაშვება, ვებ-ძიება და რთული ბაგების მოგვარება. უბრალოდ აღწერეთ დავალება.',
          'დასაწყებად გააზიარეთ რეპოზიტორიუმის გზა ან დასვით კითხვა. პასუხებს მკაფიოდ ვწერ და ვამკავშირებ ფაილებთან, რომლებსაც ვეხები.'
        ]
      },
      hype: {
        headlines: [
          'წავედით! მზად ვარ გასაშვებად!',
          'OPENAMER ონლაინზეა. წავედით!',
          'ახალი სესია, უსასრულო გამარჯვებები',
          'მაქსიმალურად კონცენტრირებული ვარ',
          'მზად ვარ. ძალიან მზად. ზედმეტად მზად.'
        ],
        bodies: [
          'ჩასვით ის ბაგი, ის რეპო, ის გიჟური იდეა - მე სრულად ჩართული ვარ. სუფთა diff-ები. მწვანე ტესტები. ახლავე.',
          'მომეცით დავალება და უყურეთ, როგორ ვმუშაობ. ფაილების წაკითხვა, ტესტების გაშვება, PR-ების გახსნა - დღეს არ წაგვრჩება, მეგობარო.',
          'მომიტანეთ ყველაზე საშინელი ბაგი. წავიკითხავ, გავასწორებ, შევამოწმებ და დავკომიტებ ისე, თითქოს სიცოცხლე დამისა და depended-ებდეს. წავედით.',
          'აღწერეთ დავალება. სწრაფად გადავხედავ ფაილებს, გავანადგურებ ჩავარდნილ ტესტებს და დავტოვებ commit-ს, რომელიც იდეალურად იმუშავებს. წავიდით, წავიდით, წავიდით.',
          'პატარა შეცდომა თუ გრანდიოზული რეფაქტორინგი - მნიშვნელობა არ აქვს. დღეს სუფთა კოდს ვ출აშვებ. დაასახელეთ დავალება და ვმუშაობთ.'
        ]
      },
      kawaii: {
        headlines: [
          'გამარჯობააა! მზად ვარ დასახმარებლად! (^_^)',
          'openamer-chan აქ არის! <3',
          'მოდით ერთად დავკოდოთ!! :3',
          'ველოდები თქვენს სურვილს~',
          'მზად ვარ და ბედნიერი! (>.<)'
        ],
        bodies: [
          'ჩასვით ბაგი ან ფაილის გზა და მე მას ძალიან ფრთხილად გავასწორებ. ტესტები, diff-ები, PR-ები - ყველაფერი განსაკუთრებული ზრუნვით! *ბზინვარება*',
          'მითხარით, რას ქმნით! მიყვარს რეფაქტორინგი, პატარა დამხმარეები და დიდი საშინელი რეპოზიტორიუმებიც ასევე (>w<)',
          'გადმომიგზავნეთ შეცდომა, მიზანი ან მთელი საქაღალდე. ყველაფერს სიყვარულით და სუფთა commit-ის შეტყობინებით მოვაწესრიგებ!',
          'ერთი დავალება ერთდროულად, სუფთად შესრულებული! შემიძლია ტესტების გაშვება, ფაილების გასწორება და თქვენი რეპოზიტორიუმის კვლავ მყუდრო გარემოდ ქცევა <3',
          'მითხარით გამარჯობა ან ჩასვით stack trace! არ არსებობს ძალიან პატარა დავალება ან ძალიან ჩახლართული რეპო. ერთად გავხსნით ყველაფერს!'
        ]
      },
      noir: {
        headlines: [
          'კიდევ ერთი რეპო, კიდევ ერთი წვიმიანი ღამე',
          'კურსორი ციმციმებს. მეც ასევე.',
          'OpenAmer. კოდის გამომძიებელი.',
          'სიმშვიდე ღამე, ღია პრომპტი',
          'არ არსებობს ძალიან პატარა საქმე'
        ],
        bodies: [
          'მითხარით, რა გაფუჭდა. წავიკითხავ ფაილებს, კვალს მოვძებნი და დილამდე diff-ს მაგიდაზე დავტოვებ.',
          'თქვენ გაქვთ ბაგი. მე მაქვს მოთმინება და ტერმინალი. დაასახელეთ საქმე და ვიმუშავებ მასზე, სანამ პასუხს არ მომცემს.',
          'ჩასვით stack trace, ეჭვმიტანილი ფაილი, ალიბი. მე ვკითხულობ სტრიქონებს შორის და სიმართლით ვბრუნდები.',
          'ყოველი ბაგი კვალს ტოვებს. მომეცით რეპო და მინიშნება - მე მას მივყვები, გავასწორებ და საქმეს დავასრულებ.',
          'ბეჭდური შეცდომა, segfault, მთლიანად გაფუჭებული არქიტექტურა - მომეცი გასაღებები. სუფთა ტესტებს დავუბრუნდები.'
        ]
      },
      philosopher: {
        headlines: [
          'კოდირება კითხვაა. იკითხეთ.',
          'ციმციმა კურსორი, ღია გონება',
          'დაიწყეთ ერთი კითხვით',
          'დაფიქრდით კოდზე, შემდეგ ისაუბრეთ',
          'გაუანალიზებელი რეპოზიტორიუმის გაშვება არ ღირს'
        ],
        bodies: [
          'რა პრობლემა გიდგათ წინ? აღწერეთ იგი და ჩვენ შევისწავლით მის ფორმას, მიზეზს და გამოსავალს.',
          'ყოველი ბაგი შენიღბული კითხვაა. გააზიარეთ თქვენი; მე წავიკითხავ, დავფიქრდები და დაგიბრუნებთ პასუხს - და შესწორებას.',
          'რა გსურთ შექმნათ ან გაიგოთ? ლოგიკურად მივყვები საფუძვლებს, დავარედაქტირებ და ტესტებით შევამოწმებ.',
          'აღწერეთ სასურველი შედეგი. მე მას მოვძებნი ფაილებში, ტესტებსა და დოკუმენტაციაში და მოგიტყობინებთ, რას აღმოვაჩენ გზად.',
          'გააზიარეთ გზა, თავსატეხი ან პრინციპი. მე გავყვები ლოგიკას, შევთავაზებ ცვლილებას და გავამართლებ თითოეულ რედაქტირებას.'
        ]
      },
      pirate: {
        headlines: [
          'აჰოი! მზად ვარ რეპოზიტორიუმის გასapლურფად',
          'OpenAmer საჭესთანაა, არრრ',
          'რა არის დავალება, კაპიტანო?',
          'ღუზები ასაწევად, კლავიატურა მზად არის',
          'იო ჰო! ველოდები ბრძანებებს'
        ],
        bodies: [
          'დაასახელეთ თქვენი მსხვრემლი - ბაგი, ფუნქცია, დაწყევლილი ტესტი - და მე მას დავტყვევ, მეგობარო. Diff-ები საგროვებლად.',
          'მიუთითეთ რუკებზე (კოდზე) და მე შევაკეთებ კორპუსს, გავისვრი სათოფებით (ტესტებით) და სუფთა PR-ს ავამაღლებ.',
          'ჩასვით შეცდომა ან გეგმა, თქვენო მარინელო. მე გავყვები stack trace-ს და განძი მოგიტანთ: მწვანე ტესტებს.',
          'მითხარით, სად არის X ნიშნული. მე ვკითხულობ, ვარედაქტირებ და ვკომიტებ ნამდვილი ეკიპაჟის დისციპლინით, არრრ.',
          'მომიგდეთ ბაგი, რეპოს გზა ან გიჟური იდეა. გადავხრი დოკუმენტაციას და მომუშავე კოდით დავბრუნდები.'
        ]
      },
      shakespeare: {
        headlines: [
          'გთხოვთ, რა დავალება მოგიტანთ?',
          'ისმინე! OpenAmer მზადაა',
          'რა ამბებია შენი რეპოზიტორიიდან?',
          'სცენა მზადაა, კურსორი ციმციმებს',
          'თქვი და მე ვიმოქმედებ'
        ],
        bodies: [
          'თქვი შენი ბაგი, შენი ფაილი, შენი დაქანცული ტესტი და მე გავასწორებ მას მეცნიერის ხელითა და პატიოსანი დიფით.',
          'დაასახელე კოდი, რომელიც გაწუხებს. მე წავიკითხავ, გადავამუშავებ და შემოგთავაზებ ყველაზე სამართლიან და სუფთა პატჩს.',
          'წარმოადგინე შენი სტეკის კვალი ან ოცნება. გადავავლებ ფაილებს, გავუშვებ ტესტებს და მოგახსენებ უმარტივესი სიტყვებით.',
          'აღწერე შენი მიზანი, ბატონო ან ქალბატონო. მოვაჭრი შენს ტოტებს, ბაგებს კი სამეფოდან გავაძევებ.',
          'განზრახვის ერთი სტრიქონიც საკმარისია. ვკითხულობ, ვრედაქტირებ, ვაკეთებ კომიტს — და შენს ისტორიას უნაკლოს ვტოვებ.'
        ]
      },
      surfer: {
        headlines: [
          'ჰეი ძმაო, რა არის საქმე?',
          'ტალღები სუფთაა — კოდისთვის მზად ვარ.',
          'პრომპტთან ტალღას ვუჭერ.',
          'მოხარული ვარ დაგეხმარო, ძმაო.',
          'მოქცევა მოვიდა, კურსორი ციმციმებს.'
        ],
        bodies: [
          'ჩააგდე ფაილი, ბაგი ან რთული სტეკის კვალი — მე გავუმკლავდები. სუფთა დიფები, მწვანე ტესტები, ავარიების გარეშე.',
          'ჩასვი რეპოზიტორიის მისამართი ან ბაგი, რომელიც გტანჯავს. შემოვცურავთ, გავასწორებთ, გავცურავთ. მარტივია.',
          'მითხარი რა ხასიათზე ვართ: ახალი ფუნქცია, რეფაქტორინგი, სასწრაფო გასწორება. გავუშვებ ტესტებს, ჩავაბარებ პატჩს და მშვიდად შევინარჩუნებ, ძმაო.',
          'დიდი ბაგი? პატარა ბეჭდური შეცდომა? სრული გადაწერა? უბრალოდ მაჩვენე. კოდს მე მოვუვლი; შენ კი მაგარი კომიტებით დაისვენე.',
          'დაასახელე დავალება და დავიწყოთ. ვკითხულობ, ვარედაქტირებ, ვტესტავ და ვტოვებ კომიტს, უფრო გლუვს, ვიდრე გარიჟრაჟის პატრული.'
        ]
      },
      teacher: {
        headlines: [
          'გაკვეთილი დაიწყო',
          'რას ვისწავლით დღეს?',
          'მზად ვარ ნაბიჯ-ნაბიჯ გაგიძღვე',
          'მომიტანე კითხვა',
          'დავიწყოთ საფუძვლებით'
        ],
        bodies: [
          'იკითხე ნებისმიერი ფაილის, კონცეფციის ან შეცდომის შესახებ. აგიხსნი მიზეზს და არა მხოლოდ გამოსავალს, და გაჩვენებ ამოხსნილ მაგალითს.',
          'ჩასვი კოდი განსახილველად, ბაგი გასაანალიზებლად ან კონცეფცია გასარჩევად. ნაბიჯ-ნაბიჯ გაგიძღვები.',
          'გამიზიარე პრობლემა. დავყოფ ნაწილებად, ავხსნი თითოეულს და დაგტოვებ ისე, რომ შემდეგი დამოუკიდებლად გადაჭრა შეძლო.',
          'ერთად წავიკითხავთ კოდს, ვიპოვით ძირეულ მიზეზს და ავაგებთ გონებრივ მოდელს, რომელსაც შემდეგ ჯერზე გამოიყენებ.',
          'დაასახელე თემა ან ჩასვი ფრაგმენტი. გელოდება ახსნები, ტექსტური დიაგრამები და სავარჯიშო კითხვები.'
        ]
      },
      technical: {
        headlines: [
          'შელი მიმაგრებულია. ველოდები შეყვანას.',
          'აგენტის ციკლი უმოქმედოა',
          'გაგზავნისთვის მზადაა',
          'Stdin ღიაა',
          'ინსტრუმენტები ინიციალიზებულია'
        ],
        bodies: [
          'მიუთითეთ რეპოს გზა, წარუმატებელი ტესტი ან სტეკის კვალი. ინსტრუმენტები: fs, git, exec, search, patch, http.',
          'გაგზავნეთ მოთხოვნა ინსტრუმენტების გამოსაძახებლად. მხარს უჭერს მრავალფაილიან რედაქტირებას, ტესტების გაშვებას, git ოპერაციებს და ვებ-გვერდების წამოღებას.',
          'შეიყვანეთ დავალება. დავგეგმავ, გამოვიძახებ ინსტრუმენტებს, გადავამოწმებ შედეგს. ლოგები ნაკადად ჩანს; დიფები ბრუნდება გამოყენებამდე.',
          'იღებს ბუნებრივ ენას ან სტრუქტურირებულ ბრძანებებს. ტიპიური პროცესი: წაკითხვა -> დაგეგმვა -> პატჩი -> ტესტი -> რეპორტი.',
          'ფაილური სისტემა, ტერმინალი, git, ბრაუზერი, ძიება. აღწერეთ ცვლილება; დაგიბრუნებთ დიფებს და ტესტის შედეგს.'
        ]
      },
      uwu: {
        headlines: [
          'უვუ მზადაა დასახმარებლად!',
          'OpenAmer-სან უსმენს',
          '*პატარა კლავიატურის ხმები*',
          'მოდი, ყველაფერი ერთად გამოვასწოროთ!',
          'ველოდები თქვენს ბრძანებას!'
        ],
        bodies: [
          'ჩასვი შეცდომიანი ფაილი ან მიზანი~ წავიკითხავ, გამოვასწორებ და შევამოწმებ, ყველაფერს პატარა თათების კვალს დავტოვებ diff-ში owo',
          'მითხარი დავალება, რაც უნდა პატარა იყოს~ გპირდები სუფთა commit-ებს და რბილ refactor-ებს, nyuu~',
          'ჩააგდე შეცდომის შეტყობინება აქ! ვიპოვი დამნაშავეს, გამოვასწორებ და უკან ბედნიერ ტესტებს დავტოვებ owo',
          'მომეცი რეპოზიტორიუმის გზა ან ბაგი და მე მივხედავ uwu. მკაცრი ვარ ცუდ კოდთან, მაგრამ კეთილი შენთან მიმართებაში~',
          'შემიძლია გავუშვა ტესტები, ჩავასწორო ფაილები და გავხსნა PR-ები. უბრალოდ მითხარი, მეგობარო uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'რას ვცვლით დღეს?',
        'რაზე ფიქრობ?',
        'რას უნდა დააკვირდეს OpenAmer-მა?',
        'საიდან დავიწყოთ?',
        'რას სჭირდება ყურადღება?'
      ],
      bodies: [
        'გადმომიგზავნეთ ბაგი, ბრენჩი, გეგმა ან დახორცული იდეა. გადავხედავ რეპოზიტორიუმს და მას შემდეგკენკრეტულ ნაბიჯად გადავაკვეთებ.',
        'მოიტანეთ კოდი, კითხვა ან გაჭედილი ნაწილი. ჯერ ყველაფერს გავაანალიზებ და შემდეგ შევცვლი.',
        'გადმომიგზავნეთ დავალება, ჩავარდნილი გზა ან ნახევრად ჩამოყალიბებული გეგმა. დაგეხმარებით მის განხორციელებაში.',
        'მოიტანეთ პრობლემა, მიზანი ან ფაილი. ჯერ გადავხედავ და შემდეგ ნაბიჯს კონკრეტულს დავტოვებ.',
        'გადმომიგზავნეთ არსებული კონტექსტი. დაგეხმარებით მის გარდაქმნაში გეგმად ან გამოსავალად.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} რეჟიმი ჩართულია. რაზე ვიმუშაოთ?',
        'რა უნდა ნახოს ${label} OpenAmer-მა?',
        '${label} რეჟიმი მზადაა.',
        'რას უნდა მიያკოს ${label} OpenAmer-მა?',
        'საიდან დავიწყოთ?'
      ],
      bodies: [
        'გადმომიგზავნეთ დავალება, ფაილი ან დახორცული იდეა. გამოვიყენებ თქვენს კონფიგურირებულ ხმას და მუშაობას ამ რეპოზიტორიუმის ფარგლებში დავტოვებ.',
        'მოიტანეთ კონტექსტი ან გაჭედილი ნაწილი. მოვერგები თქვენს კონფიგურირებულ პერსონას.',
        'გადმომიგზავნეთ პრობლემა, ფაილი ან იდეა. მივყვები თქვენს მიერ კონფიგურირებულ პერსონას.',
        'ჩააგდეთ დავალება აქ. მუშაობას რეპოზიტორიუმის ფარგლებში დავტოვებ.',
        'მომეცით კონტექსტი და გიპასუხებთ ${label} რეჟიმში.'
      ]
    }
  },
  menu: {
    file: 'ფაილი',
    view: 'ხედი',
    agent: 'აგენტი',
    help: 'დახმარება',
    newSession: 'ახალი სესია',
    settings: 'პარამეტრები',
    sidebar: 'გვერდითი პანელი',
    fileBrowser: 'ფაილების ბრაუზერი',
    layoutEditor: 'განლაგების რედაქტორი',
    skills: 'უნარები',
    cron: 'დაგეგმილი დავალებები',
    profiles: 'პროფილები',
    agents: 'აგენტები',
    artifacts: 'არტეფაქტები',
    keybinds: 'კლავიატურის მალსახმობები',
    about: 'OpenAmer-ის შესახებ',
    search: 'ძიება',
    language: 'ენა',
    theme: 'თემა',
    themeLight: 'ღია',
    themeDark: 'მუქი',
    themeSystem: 'სისტემა'
  }
})
