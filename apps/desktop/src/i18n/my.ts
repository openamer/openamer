import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// my — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const my = defineLocale({
  settings: {
    plugins: {
      empty: 'ဒီးကတ်ပလဂ်ဂ်များ မည်သူမျှ မတင်နိုင်သေးပါ။',
      kinds: {
        bundled: 'ပါဝင်သည်',
        disk: 'ဒစ်ခ်ပေါ်တွင်',
        runtime: 'အလုပ်လုပ်အချိန်'
      },
      title: 'ဒက်စတော့ plugins များ',
      blurb:
        'ဤအက်ပ်တွင် ထည့်သွင်းထားသော UI extension များ — build နှင့်အတူ ပါရှိသည် သို့မဟုတ် desktop-plugins ဖိုဒါထဲသို့ ထည့်ထားသည် (OpenAmer ရေးသားထားသည်များ အပါအဝင်)။ ပိတ်လိုက်ပါက plugin ကို ချက်ချင်းဖြုတ်ချမည်ဖြစ်ပြီး restart ချပြီးနောက်တွင်လည်း ပိတ်ထားမည်ဖြစ်သည်။',
      count: n => `${n} ထည့်သွင်းထားသည်`,
      openFolder: 'plugins ဖိုဒါကို ဖွင့်ရန်',
      rescan: 'ပြန်လည်စစ်ဆေးရန်',
      reveal: 'ဖိုင်မန်နေဂျာတွင် ပြရန်',
      enable: 'ဖွင့်ရန်',
      disable: 'ပိတ်ရန်',
      failed: 'မအောင်မြင်ပါ',
      manage: 'agent plugins များကို စီမံရန်'
    },
    notifications: {
      title: 'အကြောင်းကြားချက်များ',
      intro:
        'အမှီအယုံ ဒီးကတ် အကြောင်းကြားချက်များ။ အက်ပ်အတွင်း ချက်ပြမှုများမှ သီးခြားသည်။ ဤသည်များသည် စက်လုံးအတွက် ဒေသမှာသာ ဖြစ်ပြီး ကျော်ကြောင်းတိုင်းက ကိုယ်ပိုင် ဆက်တင်များကို သိမ်းဆည်းထားပါမည်။',
      enableAll: 'အကြောင်းကြားချက်များ ဖွင့်ရန်',
      enableAllDesc: 'အဓိက ခလုတ်။ အောက်ရှိ အကြောင်းကြားချက်အားလုံးကို အသံပိတ်ရန် ဤကို ပိတ်ပါ။',
      focusedHint: 'ပြီးဆုံးချက်ချင်းများကို OpenAmer နောက်ခံအခြေအနေတွင် ရှိစဉ်သာ ထုတ်ပေးပါမည်။',
      kinds: {
        approval: {
          label: 'အတည်ပြုမှု လိုအပ်သည်',
          description: 'အတည်ပြုရန် သို့မဟုတ် ငြင်းပယ်ရန် စောင့်ဆိုင်းနေသော ကိုမ်းရိုးတစ်ခု ရှိပါသည်။'
        },
        input: {
          label: 'ထည့်သွင်းမှု လိုအပ်သည်',
          description: 'OpenAmer က မေးခွန်းတစ်ခု မေးခြင်း သို့မဟုတ် စကားဝှက်စကား လိုအပ်နေသည်။'
        },
        turnDone: {
          label: 'ပြောပြန်ချက် အသင့်ဖြစ်ပါပြီ',
          description: 'OpenAmer နောက်ခံအခြေအနေတွင် ရှိစဉ် အလုပ်လုပ်မှုတစ်ခု ပြီးဆုံးခဲ့သည်။'
        },
        turnError: {
          label: 'အလုပ်လုပ်မှု မအောင်မြင်ပါ',
          description: 'အလုပ်လုပ်မှုသည် အမှားဖြင့် ပြီးဆုံးခဲ့သည်။'
        },
        backgroundDone: {
          label: 'နောက်ခံလုပ်ငန်း ပြီးဆုံးခဲ့သည်',
          description: 'နောက်ခံအခြေအနေတွင် လုပ်ဆောင်ခဲ့သော တာမီနယ် ကိုမ်းရိုး ပြီးဆုံးခဲ့သည်။'
        },
        credits: {
          label: 'ချွန်းသတိပေးချက်များ',
          description: 'ချေးချင်းအသုံးပြုမှုကို ခဏရပ်ထားသည် သို့မဟုတ် ပြန်လည်သွင့်ပေးထားသည်။'
        }
      },
      test: 'စမ်းသပ်အကြောင်းကြားချက် ပို့ရန်',
      testTitle: 'OpenAmer',
      testBody: 'အကြောင်းကြားချက်များ အလုပ်လုပ်နေသည်။',
      testSent:
        'စမ်းသပ်ပို့ပြီးပါပြီ။ ဘာမှ မပေါ်လာပါက သင့် OS ၏ အကြောင်းကြားချက် ခွင့်ပြုချက်များနှင့် အာရုံစိုင်မှု/မစွပ်ရန် ဆက်တင်ကို စစ်ဆေးပါ။',
      testUnsupported: 'ဤစနစ်သည် ပုံမှန် OS အကြောင်းကြားချက်များကို မပံ့ပိုးပါ။',
      completionSoundTitle: 'ပြီးဆုံးအသံ',
      completionSoundDesc: 'အက်ဇိုဂျင်တစ်ချက် ပြီးဆုံးသည့်အခါ ဖွင့်ပါမည်။ ပုံမှန်တစ်ခုရွေး၍ ဤနေရာတွင် ကြိုတင်နှင့်းပါ။',
      completionSoundPreview: 'ကြိုတင်နှင့်း'
    },
    sections: {
      model: 'မော်ဒယ်',
      chat: 'စကားဝိုင်း',
      appearance: 'ပုံပန်းပြင်ပ',
      workspace: 'အလုပ်ဇာတ်ပြုရာ',
      safety: 'ဘေးကင်းရေး',
      memory: 'မှတ်တမ်းနှင့် အခြေအနေ',
      voice: 'အသံ',
      advanced: 'အဆင့်မြင့်'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop အကြောင်း',
      config: 'ဆက်တင်များရှာဖွေရန်...',
      gateway: 'ဂိတ်ဝေးဝေချိတ်ဆက်မှု...',
      keys: 'API သားချိတ်များ ရှာဖွေရန်...',
      mcp: 'MCP ဆာဗာများ ရှာဖွေရန်...',
      sessions: 'မိုးမှတ်တမ်းထားသော အသုံးအနေများ ရှာဖွေရန်...'
    },
    modeOptions: {
      light: {
        label: 'အလင်းမျက်နှာ',
        description: 'အလင်းရှင်းသော ဒေစာင်မျက်နှာနောက်ခံများ'
      },
      dark: {
        label: 'အမှောင်',
        description: 'အလင်းမျက်စိမ်းသည့် အလုပ်ဇိုင်း'
      },
      system: {
        label: 'စနစ်',
        description: 'OS အပြင်အဆင်ကို နားလိုက်ရန်'
      }
    },
    appearance: {
      title: 'အပြင်အဆင်',
      intro:
        'ဤတို့သည် ဒေစာင်သာ ပြသမှု စိတ်ကြိုက်ရမှုများဖြစ်သည်။ အပြင်အဆင်က အလင်းပြင်းမှုကို နားချိန်သည်။ အပြင်အဆင်အရောင်သည် အထူးအရောင်စီစဉ်နှင့် စကားဝိုင်း နောက်ခံပုံစတာကို နားချိန်သည်။',
      colorMode: 'အရောင်အပြင်အဆင်',
      colorModeDesc: 'ပုံသေတဲ့အပြင်အဆင်ကို ရွေးချယ်ပါ သို့မဟုတ် OpenAmer ကို စနစ်ဆက်တင်ကို နားလိုက်ရန် ခွင့်ပြုပါ။',
      toolViewTitle: 'ကိရိယာခေါ်ဝေါ်မှု ပြသမှု',
      toolViewDesc:
        'Product က ကိရိယာ၏ ရှိလင်းသော သတင်းအချက်အလက်များကို ဖုံးပါသည်။ Technical က အချက်အလက်ထိုးအတွင်း/အထွက်ကို အပြည့်အစုံ ပြသါသည်။',
      uiScaleTitle: 'UI အရွယ်အစား',
      translucencyTitle: 'ပြတ်ပိုင်း စိတ်လင်မြည်ခြင်း',
      translucencyDesc:
        'ပြတ်ပိုင်းတစ်ခုလုံးမှတစ်ဆင့် သင့်ဒေစာင်ကို မြင်ရန် ရနိုင်သည်။ macOS နှင့် Windows တွင်သာ အလုပ်ဆောင်သည်။',
      backdropTitle: 'စကားဝိုင်း နောက်ခံပုံ',
      backdropDesc: 'စကားဝိုင်းနောက်တွင် ရှိသော မှိန်းဖျော့သည့် ရာစုရုပ်ပုံ။',
      pet: {
        turnOnFailed: 'ပိတ်ကို ဖွင့်၍ မရပါ။',
        turnOffFailed: 'ပိတ်ကို ပိတ်၍ မရပါ။',
        title: 'အိမ်မွေးတိရစ္ဆာန်',
        intro:
          'OpenAmer ၏ လုပ်ဆောင်ချက်များအပေါ် တုံ့ပြန်ပေးမည့် (ဥပမာ- tool များ အလုပ်လုပ်နေစဉ် ပြေးလွှားခြင်း၊ အောင်မြင်ပါက အောင်ပွဲခံခြင်း၊ အမှားတက်ပါက စိတ်ကောက်ခြင်း) အန်နီမေးရှင်းပါဝင်သော petdex mascot လေးတစ်ကောင်ကို မွေးမြူပါ။',
        restartHint:
          'အိမ်မွေးတိရစ္ဆာန်များအတွက် app ကို restart လုပ်ရန် လိုအပ်ပါသည် — ဤ feature မပါရှိခင် app ကို စတင်ခဲ့သောကြောင့် ဖြစ်ပါသည်။ OpenAmer ကို ပိတ်ပြီး ပြန်ဖွင့်ပါ၊ ထို့နောက် ဤနေရာသို့ ပြန်လာပါ။',
        on: 'ဖွင့်',
        off: 'ပိတ်',
        scaleTitle: 'အရွယ်အစား',
        scaleDesc: 'မျောနေသော mascot ၏ အရွယ်အစားကို ပြောင်းလဲပါ။ နေရာတိုင်းတွင် ချက်ချင်းသက်ရောက်မည်ဖြစ်သည်။',
        roamTitle: 'လျှောက်သွားခြင်း',
        roamDesc: 'အသုံးမပြုဘဲ အားနေချိန်တွင် mascot ကို window ပေါ်တွင် အလိုအလျောက် လျှောက်သွားစေပါ။',
        chooseTitle: 'အိမ်မွေးတိရစ္ဆာန် ရွေးချယ်ပါ',
        chooseDesc: 'တစ်ခုကို ရွေးချယ်လိုက်ပါက (လိုအပ်ပါက) ထည့်သွင်းပေးမည်ဖြစ်ပြီး ၎င်းကို အသက်ဝင်စေမည်ဖြစ်သည်။',
        searchPlaceholder: 'အိမ်မွေးတိရစ္ဆာန်များ ရှာဖွေရန်…',
        unreachable: 'petdex gallery သို့ ချိတ်ဆက်၍မရပါ။ အင်တာနက်ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ဤစာမျက်နှာကို ပြန်ဖွင့်ပါ။',
        noMatch: query => `"${query}" နှင့် ကိုက်ညီသော အိမ်မွေးတိရစ္ဆာန် မရှိပါ။`,
        installedTag: 'ထည့်သွင်းပြီး',
        generatedTag: 'ဖန်တီးပြီး',
        countCapped: (cap, total) => `${cap} ခုကို ${total} ခုအနက် ပြသနေသည် — ကျဉ်းမြောင်းရန် ရိုက်ထည့်ပါ။`,
        count: n => `${n} တိရစ္ဆာန်${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ကို ပယ်ဖျက်ရန်`,
        delete: name => `${name} ကို ဖျက်ရန်`,
        deleteTitle: name => `${name} ကို ဖျက်မည်လား?`,
        deleteBody: 'ဤသည်မှာ အိမ်မွေးတိရစ္ဆာန်ကို အပြီးတိုင်ဖျက်ခြင်းဖြစ်သည် — ပြန်လည်ထည့်သွင်း၍ မရနိုင်ပါ။',
        deleteConfirm: 'ဖျက်ရန်',
        rename: name => `${name} ကို အမည်ပြောင်းရန်`,
        renameTitle: 'အိမ်မွေးတိရစ္ဆာန် အမည်ပြောင်းရန်',
        renamePlaceholder: 'သင့်အိမ်မွေးတိရစ္ဆာန်ကို အမည်ပေးပါ',
        renameSave: 'သိမ်းဆည်းရန်',
        exportPet: name => `${name} ထုတ်ယူ`,
        adoptFailed: slug => `${slug} ကို မွေးမြူ၍မရပါ`,
        uninstallFailed: slug => `${slug} ကို ပယ်ဖျက်၍မရပါ`,
        renameFailed: slug => `${slug} ကို အမည်ပြောင်း၍မရပါ`,
        exportFailed: slug => `${slug} ကို export လုပ်၍မရပါ`,
        noneAvailable: 'ယခုအချိန်တွင် ဖွင့်ရန် အိမ်မွေးတိရစ္ဆာန် မရှိပါ။'
      },
      uiScaleDesc: (percent: number) =>
        `အက်ပ်တစ်ခုလုံးရှိ စာသားနှင့် ထိန်းချုပ်မှုများကို ပုံကြီးချဲ့/ချုံ့သည်။ Cmd/Ctrl နှင့် +, - နှင့် 0 တို့ကိုလည်း အသုံးပြုနိုင်သည်။ လက်ရှိ- ${percent}%.`,
      embedsTitle: 'Inline Embeds များ',
      embedsDesc:
        "ပြင်ပဆိုဒ်များ (YouTube, X, …) မှ rich previews များကို ဖော်ပြသည်။ 'မေးမြန်းရန်' သည် တစ်ခုချင်းစီကို ခွင့်ပြုသည်အထိ နေရာလွတ်တစ်ခုကို ပြသမည်၊ 'အမြဲတမ်း' သည် ၎င်းတို့ကို အလိုအလျောက် ဖော်ပြမည်၊ 'ပိတ်ရန်' သည် ရိုးရိုးလင့်ခ်များအဖြစ်သာ ထားရှိမည်။",
      embedsAsk: 'မေးမြန်းရန်',
      embedsAlways: 'အမြဲတမ်း',
      embedsOff: 'ပိတ်ရန်',
      embedsReset: (count: number) =>
        `ခွင့်ပြုထားသော ${count} ခုကို ပြန်လည်သတ်မှတ်ရန် ${count === 1 ? 'service' : 'services'}`,
      product: 'ထုတ်ကုန်',
      productDesc: 'လိုရင်းတိုရှင်း အနှစ်ချုပ်များဖြင့် လူသားများနားလည်လွယ်သော tool activity များ။',
      technical: 'နည်းပညာပိုင်း',
      technicalDesc: 'raw tool args/results နှင့် အသေးစိတ် အချက်အလက်များကို ထည့်သွင်းရန်။',
      themeTitle: 'သံမ်း',
      themeDesc: 'ဒက်စတော့ palette များသာ။ ရွေးချယ်ထားသော mode ကို အပေါ်မှ ထပ်ဆင့်အသုံးပြုသည်။',
      themeProfileNote: profile =>
        `${profile} ပရိုဖိုင်အတွက် သိမ်းဆည်းထားသည် — ပရိုဖိုင်တစ်ခုစီတွင် ကိုယ်ပိုင် theme ရှိသည်။`,
      installTitle: 'VS Code မှတစ်ဆင့် ထည့်သွင်းရန်',
      installDesc:
        'အရောင်အသွေး theme ကို desktop palette အဖြစ် ပြောင်းလဲရန် Marketplace extension id (ဥပမာ dracula-theme.theme-dracula) ကို ဤနေရာတွင် ပေးပါ။',
      installPlaceholder: 'ထုတ်ဝေသူ.တိုးချဲ့မှု',
      installButton: 'ထည့်သွင်းရန်',
      installing: 'ထည့်သွင်းနေသည်…',
      installError: 'ထို theme ကို ထည့်သွင်း၍မရပါ။',
      installed: name => `“${name}” ကို ထည့်သွင်းပြီးပါပြီ။`,
      removeTheme: 'Theme ကို ဖယ်ရှားရန်',
      importedBadge: 'Import လုပ်ပြီး',
      themeDescriptions: {
        cyberpunk: 'နီယင်အစိမ်းရောင်၊ အနက်ရောင်နောက်ခံ — မက်ထရစ် တာမီနယ်',
        ember: 'နွေးထွေးသော ခရီဆင်ဆန်နှင့် ဘရုန်းရောင် — သဲသဲဝံသော ခံစားချက်',
        midnight: 'နက်ရှိုင်းသော ခရိုက်-စိမ်းရောင်၊ အေးချမ်းသော အသားအပြောင်းများဖြင့်',
        mono: 'သန့်ရှင်းသော မီးဖြိုင်ရောင် — ရိုးရှင်းပြီး အာရုံစိုက်',
        openamer: 'မှုန်ပြတ်သော နာမာနိုင်အရောင်များ၊ OpenAmer အပြာရောင် အသားအပြောင်းများဖြင့်',
        'openamer-2026':
          'ကြားနေမီးခိုးရောင်များ၊ အနက်ရောင်နီးပါး လုပ်ဆောင်ချက်များ၊ ပီလ်ပုံစံ ဖန်တီးသူ — ၂၀၂၆ စံနှုန်း',
        slate: 'အေးမြသော slate အပြာရောင် — အာရုံစိုက်ထားသော developer သီမ်',
        'openamer-2027': 'အလွှာလိုက် စက္ကူကင်းဗတ်၊ အော့ပ်စီဒီယမ် အမှောင်၊ အပြာရောင် အချက်ပြလျှပ်တစ်ခု — 2027 စံနှုန်း'
      },
      themeSearchPlaceholder: 'သင်၏သီမ်များ သို့မဟုတ် VS Code Marketplace တွင် ရှာဖွေပါ…',
      themeMarketplaceTag: 'VS Code Marketplace မှ'
    },
    about: {
      heading: 'OpenAmer ဒေဃန်းတစ်',
      versionUnavailable: 'ဗားကို မရရှိနိုင်ပါ',
      updates: 'အဆင့်မြင့်များ',
      checkNow: 'ယခု စစ်ဆေးပါ',
      checking: 'စစ်ဆေးနေသည်…',
      seeWhatsNew: 'အသစ်များကို ကြည့်ပါ',
      updateNow: 'ယခု အဆင့်မြင့်ပါ',
      releaseNotes: 'ထုတ်လွင်မှု မှတ်တမ်းများ',
      onLatest: 'သင့်တွင် နောက်ဆုံးဗား ရှိနေပါသည်။',
      installing: 'အဆင့်မြင့်တစ်ခုကို ထည့်နေပါသည်။',
      cantUpdate: 'ဤဗားကို အက်ပ်အတွင်းမှ ကိုယ်တိုင် မွမ်းမံနိုင်ခြင်း မရှိပါ။',
      cantReach: 'အဆင့်မြင့်ဆာဗာကို မဆက်သွယ်နိုင်ပါ။',
      tapCheck: 'အဆင့်မြင့်များ ရှာဖွေရန် “ယခု စစ်ဆေးပါ” ကို နှိပ်ပါ။',
      justNowSuffix: '· ခုလေးတင်',
      automaticUpdates: 'အလိုအလျောက် အဆင့်မြင့်များ',
      automaticUpdatesDesc:
        'OpenAmer သည် နောက်ခံလုပ်တွင် အဆင့်မြင့်များကို အလိုအလျောက် စစ်ဆေးပြီး အဆင့်မြင့် ရနိုင်သည့်အခါ အကြောင်းကြားပေးပါသည်။',
      never: 'ဘယ်တော့မှ',
      justNow: 'ခုလေးတင်',
      version: value => `ဗားရှင်း ${value}`,
      updateReady: count =>
        `အသစ်သော အပ်ဒိတ်တစ်ခု အသင့်ဖြစ်နေသည် (${count} ပြောင်းလဲမှု${count === 1 ? '' : 's'} ပါဝင်သည်)။`,
      lastChecked: age => `နောက်ဆုံးစစ်ဆေးခဲ့သည် ${age}`,
      branchCommit: (branch, commit) => `ဇွန် ${branch} · ကော်မီတ် ${commit}`,
      minAgo: count => `${count} မိနစ်က`,
      hoursAgo: count => `${count} နာရီက`,
      daysAgo: count => `${count} ရက်က`
    },
    config: {
      none: 'မရှိ',
      noneParen: '(မရှိ)',
      builtinOnly: 'ပုံမှန်သောသားသာများသာ',
      notSet: 'မသတ်မှတ်ထား',
      commaSeparated: 'ကော်မာဖြင့် သီးခြားထားသောတန်ဖိုးများ',
      loading: 'OpenAmer ဖွဲ့စည်းပုံကို ဖတ်နေသည်...',
      emptyTitle: 'သင့်လို့ မည်သူများကို မဆိုထားရ',
      emptyDesc: 'ဤအပိုင်းတွင် ချိန်ညှိနိုင်သော ဆက်တင်များ မရှိပါ။',
      failedLoad: 'ဆက်တင်များကို မဖတ်နိုင်ပါ',
      autosaveFailed: 'အလိုအလျောက် သိမ်းဆည်းမှု မအောင်မြင်ပါ',
      imported: 'ဖွဲ့စည်းပုံကို တင်ယူပြီးပါပြီ',
      invalidJson: 'ဖွဲ့စည်းပုံ JSON မမှန်ကန်ပါ',
      keepAwakeTitle: 'ကွန်ပျူတာကို မအိပ်စေထားရ',
      keepAwakeDesc:
        'ကွန်ပျူတာကို အိပ်ခြင်းမှ တားဆီးထားပါမည်။ ရှည်လျားသော သို့မဟုတ် ညနေအထက်အစ် လုပ်ဆောင်မှုများ ဆက်လက်လုပ်ဆောင်နိုင်ပါမည်။ ပြသစက်များကိုတို့ မှောင်းနိုင်သေးသည်။'
    },
    credentials: {
      pasteKey: 'ကိုယ်ရေးကို ကူးထည့်ရန်',
      optional: 'ရွေးချယ်နိုင်သည်',
      enterValueFirst: 'ဦးစွာ တန်ဖိုးတစ်ခုကို ထည့်ပါ။',
      couldNotSave: 'အထောင့်အစားရင်းအမှတ်ကို မသိမ်းဆည်းနိုင်ပါ။',
      remove: 'ဖယ်ရှားရန်',
      getKey: 'ကိုယ်ရေးရယူရန်',
      saving: 'သိမ်းဆည်းခြင်း',
      pasteLabelKey: label => `${label} key ကို ပေးပါ`
    },
    envActions: {
      credentialActions: 'အမှတ်အသားစီမံခြင်းလုပ်ငန်းများ',
      manageInKeys: 'API သားဖြင့်စီမံရန်',
      docs: 'စာရွက်စာတမ်းများ',
      hideValue: 'တန်ဖိုးကိုဖျော့ပါ',
      revealValue: 'တန်ဖိုးကိုပြသပါ',
      replace: 'အစားထိုးရန်',
      set: 'သတ်မှတ်ရန်',
      clear: 'ရှင်းလင်းရန်',
      actionsFor: label => `${label} အတွက် လုပ်ဆောင်ချက်များ`
    },
    gateway: {
      loading: 'ဂိတ်ဝေးဆက်တိုက်ဆက် ဆက်တင်မှုများ ဖွင့်နေသည်...',
      unavailableTitle: 'ဂိတ်ဝေးဆက်တိုက်ဆက် ဆက်တင်မှုများ မရရှိနိုင်ပါ',
      unavailableDesc: 'ဒက်စတော IPC ချိတ်ဆက်က ဂိတ်ဝေးဆက်တိုက်ဆက် ဆက်တင်မှုများကို မဖွင့်ပါ။',
      title: 'ဂိတ်ဝေးဆက်တိုက်ဆက်ချိတ်ဆက်မှု',
      envOverride: 'ပတ်ဝန်းပိုင်း အတည်ပြုချက်ပို့စ်ခြင်း',
      intro:
        'OpenAmer Desktop က မူလအနေဖြင့် ကိုယ်တိုင်ရှိ ဒေသခံဂိတ်ဝေးကို စတင်သည်။ အခြားစက်တစ်ခုတွင် သို့မဟုတ် ယုံကြည်လောက်သော proxy အနောက်ရှိ အဆင်းရှိ OpenAmer backend ကို ဤအက်ပ်က ထိန်းချုပ်လိုလျှင် အဝေးခံဂိတ်ဝေးကို သုံးပါ။ ကိုယ်ပိုင်အဝေးခံအင်္ဂါတစ်ခု သတ်မှတ်ရန် အောက်ရှိ ပရိုဖိုင်တစ်ခုကို ရွေးပါ။',
      appliesTo: 'အသုံးပြုသည့်နေရာ',
      allProfiles: 'ပရိုဖိုင်အားလုံး',
      defaultConnection: 'ကိုယ်ပိုင် အတည်ပြုချက်ပို့စ်မှုမရှိသော ပရိုဖိုင်အားလုံးအတွက် မူလအသုံးပြုသည့်ချိတ်ဆက်မှု။',
      envOverrideTitle: 'ပတ်ဝန်းပိုင်းပြောင်းလဲမှန်းများက ဤဒက်စတောအသုံးပြုမှုကို တိုက်ရိုက်ထိန်းချုပ်ထားသည်။',
      envOverrideDesc:
        'အောက်ရှိ သိမ်းဆည်းထားသော ဆက်တင်မှုကို သုံးရန် OPENAMER_DESKTOP_REMOTE_URL နှင့် OPENAMER_DESKTOP_REMOTE_TOKEN ကို မသတ်မှတ်ဘဲထားပါ။',
      signOut: 'ထွက်ခြင်း',
      authTitle: 'အမှတ်စစ်ခြင်း',
      authSignedInPassword:
        'ဤဂိတ်ဝေကတ်သည် အသုံးပြုသူအမည်နှင့် စကားဝှက်ကို သုံးသည်။ သင့်သည် ဝင်ရောက်ထားပြီး အသုံးပြုမှုကို အလိုအလျောက် ပြန်လည်အသစ်စေသည်။',
      authSignedInOauth:
        'ဤဂိတ်ဝေကတ်သည် OAuth ကို သုံးသည်။ သင့်သည် ဝင်ရောက်ထားပြီး အသုံးပြုမှုကို အလိုအလျောက် ပြန်လည်အသစ်စေသည်။',
      authNeedsPassword:
        'ဤဂိတ်ဝေကတ်သည် အသုံးပြုသူအမည်နှင့် စကားဝှက်ကို သုံးသည်။ ဤဒက်စတေပ်အက်ပ်ကို ခွင့်ပြုရန် ဝင်ရောက်ပါ။',
      tokenTitle: 'အသုံးပြုမှု တိုက်',
      tokenDesc:
        'REST နှင့် WebSocket ချိတ်ဆက်ရေးအတွက် သုံးသည့် ဒက်စတေပ်အက်ပ် အသုံးပြုမှု တိုက်။ သိမ်းဆည်းထားသော တိုက်ကို ဆက်လက်သုံးရန် ဗလာထားပါ။',
      savedToken: 'သိမ်းဆည်းထားသည်',
      pasteSessionToken: 'အသုံးပြုမှု တိုက်ကို ကူးထည့်ပါ',
      testRemote: 'အဝေးမှန် စမ်းသပ်ပါ',
      saveForRestart: 'နောက်ထပ် ပြန်လည်စတင်ရန် သိမ်းဆည်းပါ',
      saveAndReconnect: 'သိမ်းဆည်းပြီး ပြန်လည်ချိတ်ဆက်ပါ',
      diagnostics: 'ရေးယုံးခြင်းများ',
      diagnosticsDesc:
        'သင့်ဖိုင်မန်ဂေးစာတမ်းတွင် `desktop.log` ကို ပေါ်လွင်ပါ — ဂိတ်ဝေကတ် မစတင်နိုင်ချိန်တွင် အသုံးဝင်သည်။',
      openLogs: 'မှတ်တမ်းများ ဖွင့်ပါ',
      incompleteTitle: 'အဝေးမှန် ဂိတ်ဝေကတ် မပြည့်စုံပါ',
      incompleteSignIn: 'အဝေးမှန် URL ထည့်ပြီး အဝေးမှန်သို့ ကူးပြောင်းမည်အတွက် ဦးစွာ ဝင်ရောက်ပါ။',
      incompleteToken: 'အဝေးမှန် URL နှင့် အသုံးပြုမှု တိုက်ကို ထည့်ပြီးမှ အဝေးမှန်သို့ ကူးပြောင်းပါ။',
      incompleteSignInTest: 'အဝေးမှန် URL ထည့်ပြီး ဝင်ရောက်ပြီးမှ စမ်းသပ်ပါ။',
      incompleteTokenTest: 'အဝေးမှန် URL နှင့် အသုံးပြုမှု တိုက်ကို ထည့်ပြီးမှ စမ်းသပ်ပါ။',
      sshHostPickTitle: 'အက်အဖုတ်',
      sshHostPickDesc: '~/.ssh/config မှအက်အဖုတ် အကျောင်းများ၊ သို့မဟုတ် လက်တွေ့ထည့်ရန် Custom။',
      sshHostCustom: 'Custom (လက်တွေ့ထည့်ရန်)…',
      sshUserTitle: 'အသုံးပြုသူ',
      sshUserDesc: 'ချစ်ချက်ချက်ထားပါက = ~/.ssh/config သို့မဟုတ် လက်ရှိအသုံးပြုသူ။',
      sshUserPlaceholder: '~/.ssh/config မှ',
      sshPortTitle: 'ပို့တ်',
      sshPortDesc: 'ချစ်ချက်ထားပါက = 22 သို့မဟုတ် ~/.ssh/config ပို့တ်။',
      sshKeyTitle: 'အမည်ခံရိက်ဖိုင်',
      sshKeyDesc: 'သီးသန့်ကိုးချောင်းလမ်း။ ချစ်ချက်ထားပါက = ssh-agent သို့မဟုတ် ~/.ssh/config။',
      sshOpenAmerPathTitle: 'OpenAmer လမ်း (ရွေးချယ်နိုင်)',
      sshOpenAmerPathDesc: 'remote openamer binary ပြည့်လမ်း။ ချစ်ချက်ထားပါက = အလိုအလျောက်ရှာဖွေမည်။',
      sshOpenAmerPathPlaceholder: 'အလိုအလျောက်ရှာဖွေမည်',
      sshTestConnection: 'SSH စမ်းသပ်ရန်',
      sshConnect: 'ချိတ်ဆက်ရန်',
      sshButtonsHint: 'သိမ်းဆည်းမှုကို နောက်တစ်ကြိမ်စတင်သည့်အခါ အသုံးပြုမည်။ Connect က ယခု ပြန်လည်ချိတ်ဆက်မည်။',
      sshIncompleteHost: 'ချိတ်ဆက်မီမတိုင် ရို့ကောက် SSH အက်အဖုတ်ထည့်ပါ။',
      sshErrUnreachable: 'SSH မှတဆင့် အက်အဖုတ်ကို မရောက်နိုင်ပါ။ အက်အဖုတ်၊ ပို့တ်နှင့် ကွန်တက်ဝက်ကို စစ်ဆေးပါ။',
      sshErrAuth:
        'SSH အတည်ပြုမှု မအောင်မြင်ပါ။ သင့်ကိုးချောင်းကို ssh-agent (ssh-add) ထဲတွင် ထည့်ပါ သို့မဟုတ် ~/.ssh/config တွင် IdentityFile သတ်မှတ်ပါ — OpenAmer သည် ssh ကို အပြန်အလှန်မဟုတ်ဘဲ လုပ်ဆောင်သည်။',
      sshErrHostKey:
        'နောက်ဆုံးချိတ်ဆက်ခဲ့သည့်အခါမှစ၍ အက်အဖုတ်ကီးသည် ပြောင်းလဲနေသည်။ ယခုအတိုင်အောက်စဉ်ဖြစ်ကြောင်း အတည်ပြုပြီးနောက် ssh-keygen -R <host> ကို လုပ်ဆောင်ကာ ပြန်လည်ချိတ်ဆက်ပါ။',
      enterUrlFirst: 'ဦးစွာ အလင်္က် URL ထည့်ပါ။',
      restartingTitle: 'Gateway ချိတ်ဆက်မှုကို ပြန်လည်စတင်နေသည်',
      savedTitle: 'Gateway ဆက်တင်များကို သိမ်းဆည်းပြီးပါပြီ',
      restartingMessage:
        'OpenAmer Desktop သည် သိမ်းဆည်းထားသော ဆက်တင်များဖြင့် ပြန်လည်ချိတ်ဆက်မည် — shell ကို ဖွင့်ထားဆဲဖြစ်သည်။',
      savedMessage: 'နောက်တစ်ခါ ပြန်လည်စတင်ရန် သိမ်းဆည်းထားပြီး။',
      reachableTitle: 'Remote gateway ကို ရောက်ရှိနိုင်သည်',
      signedOutTitle: 'အကောင့်မှ ထွက်ပြီးပါပြီ',
      signedOutMessage: 'Remote gateway session ကို ရှင်းလင်းပြီးပါပြီ။',
      failedLoad: 'Gateway ဆက်တင်များကို မဖတ်နိုင်ပါ',
      signInFailed: 'အကောင့်ဝင်မှု မအောင်မြင်ပါ',
      signOutFailed: 'အကောင့်ထွက်မှု မအောင်မြင်ပါ',
      testFailed: 'Remote gateway စမ်းသပ်မှု မအောင်မြင်ပါ',
      applyFailed: 'Gateway ဆက်တင်များကို မသုံးနိုင်ပါ',
      saveFailed: 'Gateway ဆက်တင်များကို မသိမ်းဆည်းနိုင်ပါ',
      sshTitle: 'SSH မှတစ်ဆင့် ချိတ်ဆက်ရန်',
      sshDesc:
        'OpenAmer ကို remote တွင် SSH မှတစ်ဆင့် စတင်ပြီး ဤ app သို့ tunnel လုပ်ထားသည် — စတင်ရန်မှု သို့မဟုတ် ကိုယ်တိုင် expose လုပ်ရန် မလိုအပ်ပါ။ host သို့ key-based SSH access အလုပ်လုပ်ရန် လိုအပ်သည်။',
      sshTrustHint:
        'ပထမဆုံး တင်ပြသော host key ကို ယုံကြည်ပြီး pin လုပ်ထားသည်; နောက်ပိုင်း ပြောင်းလဲမှုများကို fail closed အဖြစ် ငြင်းထားသည်။',
      sshHostDesc: 'user@host သို့မဟုတ် ~/.ssh/config မှ Host alias။',
      sshHostPick: 'Host ရွေးပါ…',
      sshErrNotInstalled:
        '`OpenAmer` ကို အလှပြင်သောအကြားစက်တွင် မထည့်ရှိသေးပါ။ ထိုင်းလိုက်ပါ (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) သို့မဟုတ် `OpenAmer` path ကို သတ်မှတ်ပါ။',
      sshErrPlatform:
        'အလှပြင်သော platform ကို မပံ့ပိုးပါ။ `OpenAmer Desktop` SSH mode သည် Linux၊ macOS နှင့် Windows အကြားစက်များကို ပံ့ပိုးသည်။',
      sshErrTimeout: 'SSH ချိတ်ဆက်မှု အချိန်ကုန်သွားပါသည်။ အကြားစက်သည် မရောက်နိုင်သော သို့မဟုတ် အိပ်နေသည်ဖြစ်နိုင်သည်။',
      sshErrUpdateRequired:
        '`Desktop SSH` ဖြင့် ချိတ်ဆက်မည်မသည်မတိုင်မီ အလှပြင်သောအကြားစက်တွင် `OpenAmer` ကို အဆင့်မြှင့်တင်ပါ။',
      sshErrUnknown: 'SSH ချိတ်ဆက်မှု မအောင်မြင်ပါ။',
      profileConnection: profile =>
        `ဤချိတ်ဆက်မှုကို “${profile}” profile အသုံးပြုနေချိန်တွင်သာ အသုံးပြုပါသည်။ ၎င်း၏ override ကို ဖယ်ရှားရန် 'Use default gateway' ကို ရွေးချယ်ပါ။`,
      modeTitle: 'ချိတ်ဆက်မှု ပုံစံ',
      localTitle: 'လိုကယ်ဂိတ်ေဝါ',
      localDesc:
        'localhost ပေါ်တွင် သီးသန့် OpenAmer backend တစ်ခုကို စတင်ပါ။ ၎င်းသည် default ဖြစ်ပြီး offline တွင် အလုပ်လုပ်ပါသည်။',
      inheritTitle: 'Default gateway ကို အသုံးပြုရန်',
      inheritDesc: 'ဤ profile ၏ override ကို ဖယ်ရှားပြီး default ချိတ်ဆက်မှုကို အသုံးပြုပါ။',
      remoteTitle: 'ရေမိုတ်ဂိတ်ေဝါ',
      remoteDesc: 'ဤ desktop shell ကို remote OpenAmer backend တစ်ခုနှင့် ချိတ်ဆက်ပါ။',
      remoteAuthHint:
        'Hosted gateways များသည် OAuth သို့မဟုတ် username နှင့် password ကို အသုံးပြုပြီး self-hosted များသည် session token ကို အသုံးပြုနိုင်ပါသည်။',
      cloudTitle: 'OpenAmer ကလောက်',
      cloudDesc:
        'OpenAmer Cloud သို့ တစ်ကြိမ်ဝင်ရောက်ပြီး သင့်အကောင့်ရှိ agent များထဲမှ ရွေးချယ်ပါ — URL ပေးရန် မလိုပါ။',
      cloudSignInTitle: 'OpenAmer ကလောက်',
      cloudSignIn: 'OpenAmer Cloud သို့ Sign in ဝင်ပါ',
      cloudSignedIn: 'OpenAmer Cloud သို့ Sign in ဝင်ပြီးပါပြီ',
      cloudNeedsSignIn: 'သင့်အကောင့်ရှိ agent များကို ရှာဖွေရန် OpenAmer Cloud သို့ Sign in ဝင်ပါ။',
      cloudSignedInDesc:
        'သင် Sign in ဝင်ထားပြီး ဖြစ်ပါသည်။ အောက်မှ agent တစ်ခုကို ရွေးချယ်ပါ၊ session သည် အလိုအလျောက် refresh ဖြစ်မည်ဖြစ်သည်။',
      cloudAgentsTitle: 'သင့် agent များ',
      cloudOrgPickerTitle: 'အဖွဲ့အစည်းတစ်ခု ရွေးချယ်ပါ',
      cloudOrgSelect: 'ရွေးချယ်ပါ',
      cloudOrgChange: 'အဖွဲ့အစည်း ပြောင်းရန်',
      cloudOrgRole: role => `ဘာသာပြု: ${role}`,
      cloudLoadingAgents: 'သင်၏ agent များကို တင်နေသည်…',
      cloudNoAgents: {
        before: 'ဤအကောင့်တွင် agent တစ်စုံတစ်ရာ မတွေ့ရှိပါ။ ',
        linkText: 'OpenAmer ပိုတာလ်',
        after: 'တွင် တစ်ခုဖန်တီးပြီး refresh ပြုလုပ်ပါ။'
      },
      cloudRefresh: 'ရီဖရက့်',
      cloudConnect: 'ချိတ်ဆက်ရန်',
      cloudConnecting: 'ချိတ်ဆက်နေသည်…',
      cloudDiscoverFailed: 'သင်၏ OpenAmer Cloud agent များကို မတင်နိုင်ပါ',
      cloudConnectFailed: 'ထို agent နှင့် ချိတ်ဆက်၍မရပါ',
      cloudSignInFailed: 'OpenAmer Cloud sign-in မအောင်မြင်ပါ',
      cloudSignedOutTitle: 'OpenAmer Cloud မှ sign out ပြုလုပ်ပြီးပါပြီ',
      cloudSignedOutMessage: 'OpenAmer Cloud session ကို ရှင်းလင်းပြီးပါပြီ။',
      cloudConnectedTitle: 'ချိတ်ဆက်ပြီး',
      cloudConnectedPill: 'ချိတ်ဆက်ပြီး',
      cloudConnectedTo: name => `${name} နှင့် ချိတ်ဆက်ပြီးဖြစ်သည်။`,
      cloudAgentProvisioning: 'Provisioning ပြုလုပ်နေသည်…',
      cloudStatusLabel: status => `အခြေအနေ: ${status}`,
      remoteUrlTitle: 'ရေမိုတ် URL',
      remoteUrlDesc: 'Remote dashboard backend အတွက် Base URL ဖြစ်သည်။ Path prefixes များကို လက်ခံသည်၊ ဥပမာ /openamer။',
      probing: 'ဤ gateway မည်သို့ authentication ပြုလုပ်သည်ကို စစ်ဆေးနေသည်…',
      probeError:
        'ဤ gateway သို့ မရောက်ရှိနိုင်သေးပါ။ URL ကို စစ်ဆေးပါ — ၎င်းတုံ့ပြန်သည်နှင့် auth method ပေါ်လာမည်ဖြစ်သည်။',
      signedIn: 'Sign in ပြီး',
      signIn: 'Sign in ဝင်ရန်',
      signInWith: provider => `${provider} ဖြင့် Sign in ဝင်ရန်`,
      authNeedsOauth: provider =>
        `ဤ gateway သည် OAuth ကို အသုံးပြုသည်။ ဤ desktop app ကို ခွင့်ပြုရန် ${provider} ဖြင့် Sign in ဝင်ပါ။`,
      existingToken: value => `ရှိပြီးသား token ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} သို့ ကနက့်ပြီးပါပြီ${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'ဟိုစ်',
      sshReachable: (host, platform) => `ရောက်ရှိနိုင်သည်: ${host} (${platform}) — OpenAmer ကို တွေ့ရှိသည်`
    },
    mcp: {
      reloadFailed: 'MCP ပြန်လည်ဖတ်ခြင်း မအောင်မြင်ပါ',
      savedTitle: 'MCP ဆာဗာ သိမ်းဆည်းပြီး',
      newServer: 'ဆာဗာအသစ်',
      reload: 'MCP ပြန်လည်ဖတ်ရန်',
      reloading: 'ပြန်လည်ဖတ်နေသည်...',
      emptyTitle: 'MCP ဆာဗာ မရှိပါ',
      emptyDesc: 'MCP အကိရာများ ထုတ်ပေးရန် stdio သို့မဟုတ် HTTP ဆာဗာ ထည့်ပါ။',
      disabled: 'ပိတ်ထားသည်',
      editServer: 'ဆာဗာ တည်းဖြတ်ရန်',
      name: 'အမည်',
      serverJson: 'ဆာဗာ JSON',
      remove: 'ဖယ်ရှားရန်',
      saveServer: 'ဆာဗာ သိမ်းရန်',
      test: 'ချိတ်ဆက်မှု စမ်းသပ်ရန်',
      testing: 'စမ်းသပ်နေသည်...',
      testFailed: 'ချိတ်ဆက်မှု မအောင်မြင်ပါ',
      tabServers: 'ဆာဗာများ',
      tabCatalog: 'ကတ်တလောက်',
      catalogLoading: 'MCP ကတ်တလောက် ဖတ်နေသည်...',
      catalogLoadFailed: 'MCP ကတ်တလောက် မဖတ်နိုင်ပါ',
      loading: 'MCP servers များကို ဖတ်နေသည်...',
      failedLoad: 'MCP config ကို မဖတ်နိုင်ပါ။',
      nameRequiredTitle: 'အမည် လိုအပ်သည်',
      nameRequiredMessage: 'ဤ MCP server အတွက် config key တစ်ခု သတ်မှတ်ပါ။',
      objectRequired: 'Server config သည် JSON object တစ်ခု ဖြစ်ရပါမည်',
      invalidJson: 'MCP JSON မမှန်ကန်ပါ။',
      saveFailed: 'သိမ်းဆည်းမှု မအောင်မြင်ပါ။',
      removeFailed: 'ဖယ်ရှားမှု မအောင်မြင်ပါ။',
      gatewayUnavailableTitle: 'Gateway မရနိုင်ပါ။',
      gatewayUnavailableMessage: 'MCP ကို ပြန်ဖတ်မည်မသည်မတိုင်မီ gateway ကို ပြန်ချိတ်ဆက်ပါ။',
      reloadedTitle: 'MCP tools များကို ပြန်ဖတ်ပြီးပါပြီ',
      reloadedMessage: 'Tool schemas အသစ်များသည် ခေါ်ဆိုမှုအသစ်များတွင် အသက်ဝင်မည်။',
      savedMessage: name => `MCP ပြန်တင်ပြီးနောက် ${name} သက်ရောက်မည်။`,
      testOk: count => `ချိတ်ဆက်ထားသည် — ကိရိယာ ${count} ခု ${count === 1 ? '' : 's'} ရနိုင်သည်`,
      enableServer: name => `${name} ကို ဖွင့်ရန်`,
      disableServer: name => `${name} ကို ပိတ်ရန်`,
      serverEnabled: name => `${name} ဖွင့်ထားသည် — အသစ်သော စက်ရှင်များအတွက် သက်ရောက်သည်။`,
      serverDisabled: name => `${name} ပိတ်ထားသည် — အသစ်သော စက်ရှင်များအတွက် သက်ရောက်သည်။`,
      toggleFailed: name => `${name} ကို ပြောင်းလဲ၍ မရပါ`,
      catalogEmpty: 'Catalog entries များ မရှိပါ။',
      catalogInstalled: 'Install လုပ်ပြီး',
      catalogEnabled: 'ဖွင့်ထားသည်',
      catalogNeedsInstall: 'Build လုပ်ရန် လိုအပ်သည်',
      catalogInstall: 'ထည့်သွင်းပါ',
      catalogInstalling: 'Install လုပ်နေသည်...',
      catalogInstallStarted: name =>
        `${name} ကို Install လုပ်နေသည်... ပြီးသွားပါက session အသစ်များတွင် အကျိုးသက်ရောက်မည်။`,
      catalogInstallFailed: name => `${name} ကို Install လုပ်၍ မရပါ`,
      catalogEnvPrompt: name => `${name} အတွက် အထောက်အထား လိုအပ်သည်`,
      catalogEnvRequired: 'Install မလုပ်မီ လိုအပ်သော တန်ဖိုးများကို ဖြည့်စွက်ပါ။',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ဖွင့်ထားသည်`,
      statusConnecting: 'ချိတ်ဆက်နေသည်…',
      statusNeedsAuth: 'Authentication လိုအပ်သည်',
      statusError: 'အမှား',
      statusOff: 'ပိတ်ထားသည်',
      allServers: 'Server အားလုံး',
      authenticatedTitle: 'Authenticated ဖြစ်ပြီး',
      authenticatedMessage: (server, count) => `${server}: ${count} ကိရိယာများ`,
      waitingForBrowser: 'Browser ကို စောင့်ဆိုင်းနေသည်…',
      authenticate: 'Authenticate ပြုလုပ်ရန်',
      unsavedConnect: 'မသိမ်းရသေးပါ — ချိတ်ဆက်ရန် mcp.json ကို သိမ်းဆည်းပါ။',
      enableTool: tool => `${tool} ကို ဖွင့်ရန်`,
      disableTool: tool => `${tool} ကို ပိတ်ရန်`,
      noOutput: 'Output မရှိသေးပါ။'
    },
    keys: {
      loading: 'API keys နှင့် credentials များကို ဖတ်နေသည်...',
      failedLoad: 'API keys များကို မဖတ်နိုင်ပါ။',
      empty: 'ဤအမျိုးအစားတွင် မည်သူမျှ မစီစဉ်ရှိသေးပါ။'
    },
    model: {
      tasks: {
        compression: {
          label: 'ဖိအားချိန်ခြင်း',
          hint: 'အခြေအနေ ပေါ်တွင်းလျှင့်ချုပ်ခြင်း'
        },
        skills_hub: {
          label: 'ကျွမ်းမာ ဗီဘာ',
          hint: 'ကျွမ်းမာ ရှာဖွေခြင်း'
        },
        approval: {
          label: 'အတည်ပြုချက်',
          hint: 'အလိုအလျောက် အတည်ပြုခြင်း'
        },
        mcp: {
          hint: 'MCP ရေက်လမ်းညွှန်ခြင်း',
          label: 'MCP'
        },
        title_generation: {
          label: 'ခေါင်းစဉ် ထုတ်လုပ်ခြင်း',
          hint: 'အသုံးအစား ခေါင်းစဉ်များ'
        },
        curator: {
          label: 'စောင့်သပ်သူ',
          hint: 'ကျွမ်းမာအသုံးပြုမှု ပြန်လည်စစ်ဆေးခြင်း'
        },
        vision: {
          label: 'အမြင်အာရုံ',
          hint: 'ပုံခွမ်းစိစစ်ခြင်း'
        },
        web_extract: {
          label: 'ဝဘ်မှ ထုတ်ယူခြင်း',
          hint: 'စာမျက်နှာ အနှစ်ချုပ်ခြင်း'
        }
      },
      loading: 'Model configuration ကို တင်နေသည်...',
      appliesDesc:
        'Session အသစ်များတွင် အကျိုးသက်ရောက်မည်။ လက်ရှိ chat ကို ချက်ချင်းပြောင်းလဲရန် composer ရှိ model picker ကို အသုံးပြုပါ။',
      provider: 'ပံ့ပိုးသူ',
      model: 'မော်ဒယ်',
      applying: 'အကျိုးသက်ရောက်စေနေသည်...',
      defaultsLabel: 'ဒီဖေါ်လတ်များ',
      reasoning: 'အယူအဆချက်ပြုလုပ်မှု',
      reasoningOff: 'ပိတ်ထားသည်',
      defaultsFailed: 'မော်ဒယ် ပုံသေများကို သိမ်းဆည်း၍ မရပါ',
      auxiliaryTitle: 'အရန်မော်ဒယ်များ',
      resetAllToMain: 'အားလုံးကို ပင်မသို့ ပြန်လည်သတ်မှတ်ရန်',
      auxiliaryDesc:
        'အကူအညီလုပ်ငန်းများသည် ပုံသေအားဖြင့် ပင်မမော်ဒယ်တွင် လုပ်ဆောင်ပါသည်။ မည်သည့်လုပ်ငန်းအတွက်မဆို သီးသန့်မော်ဒယ်တစ်ခု သတ်မှတ်၍ အစားထိုးနိုင်ပါသည်။',
      setToMain: 'ပင်မသို့ သတ်မှတ်ရန်',
      change: 'ပြောင်းရန်',
      autoUseMain: 'အလိုအလျောက် · ပင်မမော်ဒယ်ကို အသုံးပြု',
      providerDefault: '(ပံ့ပိုးသူ၏ ပုံသေ)',
      fallbackAdd: 'အရန်ထည့်ရန်',
      fallbackEmpty: 'အရန်မော်ဒယ်များ မရှိပါ — ပုံသေမော်ဒယ်ကို မအောင်မြင်သည်အထိ အသုံးပြုပါသည်။',
      notInCatalog: 'ဤပံ့ပိုးသူ၏ မော်ဒယ်စာရင်းတွင် မပါဝင်ပါ — ခေါ်ဆိုမှုများသည် အရန်တစ်ခုသို့ ပြောင်းနိုင်ပါသည်။',
      moaDesc:
        'Mixture of Agents ပံ့ပိုးသူအောက်တွင် မော်ဒယ်များအဖြစ် ပေါ်လာမည့် အမည်ပေးထားသော ကြိုတင်သတ်မှတ်ချက်များကို  yapı configure လုပ်ပါ။ Aggregator သည် လုပ်ဆောင်မည့် မော်ဒယ်ဖြစ်သည် - ၎င်းသည် tool loop ၏ အဆင့်တိုင်းကို လုပ်ဆောင်ပြီး run cost အများစုကို ၎င်း၏ ပံ့ပိုးသူထံမှ ကောက်ခံမည်ဖြစ်သည်။',
      staleAux: (count, names, provider) =>
        `${count} အရန်တာဝန်${count === 1 ? '' : 's'} (${names}) များသည် သင်၏ ပင်မမော်ဒယ်တွင်မဟုတ်ဘဲ ${provider} တွင် ဆက်လက်လုပ်ဆောင်နေပါသည်။`,
      otherProviders: 'အခြားပံ့ပိုးသူများ',
      setDefault: 'ပုံသေသတ်မှတ်ရန်',
      addPreset: 'ကြိုတင်သတ်မှတ်ချက် ထည့်ရန်',
      addReference: 'ရည်ညွှန်းမော်ဒယ် ထည့်ရန်',
      aggregator: 'စုစည်းပေးသူ'
    },
    providers: {
      connectAccount: 'အကောင့်တစ်ခု ချိတ်ဆက်ပါ',
      haveApiKey: 'API သေား ရှိပါသလား?',
      intro:
        'သုံးသပ်ချက်ဖြင့့ ဝင်ရောက်ပါ — ကူးစက်ရန် API သေားမလိုအပ်ပါ။ OpenAmer သည် ဤအက်ပ်အတွင်းမှ ဘရောက်ဆာဝင်ရောက်မှုကို အလိုအလျောက် လုပ်ဆောင်ပေးပါမည်။',
      connected: 'ချိတ်ဆက်ပြီး',
      collapse: 'ပိုမိုပေါ်နေရာသို့ ပြန်လည်ဖွင့်ပါ',
      connectAnother: 'ပေါ်ပေါ်ထွက် ပေးသူတစ်ခုကို ချိတ်ဆက်ပါ',
      otherProviders: 'အခြား ပေးသူများ',
      disconnect: 'ဖယ်လျှတ်ပါ',
      disconnectInTerminal: 'ချိတ်ဆက်မှု ဖယ်ရှားပါ (terminal တွင် ဖယ်ရှားမှု command ကို အသုံးပြုသည်)',
      removedTitle: 'အကောင့်ကို ဖယ်ရှားပြီး',
      noProviderKeys: 'ဝန်ဆောင်သူများ၏ API ကီးများ မရှိပါ။',
      searchKeys: 'ဝန်ဆောင်သူများ ရှာဖွေရန်…',
      noKeysMatch: 'ရှာဖွေမှုနှင့်ကိုက်ညီသော ဝန်ဆောင်သူ မရှိပါ။',
      localEndpoint: {
        title: 'ဒေသအတွင်း / သီးသန့် အဆုံးအမည်',
        description:
          'OpenAmer ကို OpenAI နှင့်ကိုက်ညီသော အဆုံးအမည်တိုင်းသို့ ညွှန်ပါ (Zyphra, vLLM, llama.cpp, Ollama, စသည်ဖြင့်)။'
      },
      loading: 'ဝန်ဆောင်သူများ ဖွင့်နေသည်...',
      removeConfirm: provider => `${provider} ကို ဖယ်ရှာမည်လဲ။`,
      removeExternalGeneric: provider =>
        `${provider} ကို ကိုယ်တိုင် CLI ဖြင့် စီမံခြင်းဖြစ်သည် — ထိုနေရာတွင် ဖယ်ရှာပါ။`,
      removeKeyManaged: provider =>
        `${provider} ကို API သို့မဟုတ် လက်ကမ်းစာရင်းမှ စီမံထားသည်။ ၎င်းကို API သို့မဟုတ် လက်ကမ်းစာရင်းများမှ ဖယ်ရှာပါ။`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ချိတ်ဆက်မှုကို ဖြတ်မည်လဲ။ အထိအောင်စာရင်းကို ရှင်းလင်းရန် အတန်းလမ်းတွင် "${command}" ကို လုပ်ဆောင်မည်။`,
      removeTerminalRunning: provider => `အတန်းလမ်းတွင် ${provider} ချိတ်ဆက်မှုဖြတ်နေသည်…`,
      removedMessage: provider => `${provider} ကို ဖယ်ရှာပြီးဖြစ်သည်။`,
      failedRemove: provider => `${provider} ကို မဖယ်ရှာနိုင်ခဲ့ပါ`
    },
    sessions: {
      autoArchiveFailed: 'အော်တီကာဗိုင်းကို မွမ်းမံ့ မရှိနိုင်ခဲ့',
      defaultDirTitle: 'မူလအကြမ်း ပိုစတာ ဖိုင်တွဲ',
      defaultDirDesc:
        'အခြားသင့်ဖိုင်တွဲကို မရွေးချယ်ဘဲ ဆက်တိုက်စမ်းသပ်ခန်းများသည် ဤဖိုင်တွဲတွင် စတင်ပါမည်။ သင့်အိမ်ဖိုင်တွဲကို အသုံးပြုရန် မသတ်မှတ်ထားပါ။',
      defaultDirUpdated:
        'မူလအကြမ်း ပိုစတာ ဖိုင်တွဲကို ပြောင်းလဲပြီး — အသုံးပြုရန် ဆက်တိုက်စမ်းသပ်ခန်းအသစ်ကို စတင်ပါ (Ctrl/⌘+N)',
      change: 'ပြောင်းလဲပါ',
      choose: 'ရွေးပါ',
      clear: 'ရှင်းလင်းပါ',
      notSet: 'မသတ်မှတ်ရှိ',
      failedLoad: 'သိမ်းဆည်းထားသော ဆက်တိုက်စမ်းသပ်ခန်းများကို မဖတ်နိုင်ခဲ့',
      unarchiveFailed: 'သိမ်းဆည်းထားခြင်းကို ဖယ်ရှား၍ မအောင်မြင်ခဲ့',
      deleteFailed: 'ဖျက်ရှား၍ မအောင်မြင်ခဲ့',
      updateDirFailed: 'မူလဖိုင်တွဲကို မွမ်းမံ့ မရှိနိုင်ခဲ့',
      clearDirFailed: 'မူလဖိုင်တွဲကို မရှင်းလင်းနိုင်ခဲ့',
      loading: 'မော်ကားထားသော အသုံးအထိုးများ ဖွင့်နေသည်…',
      archivedTitle: 'မော်ကားထားသော အသုံးအထိုးများ',
      archivedIntro:
        'မော်ကားထားသော စကားဝိုင်းများကို ဘေးလမ်းတွင် ဖုံးကွယ်ထားသော်လည်း မကြားခဲ့ဘဲ မကြောင်းခံမှုအားလုံး ထိန်းသိမ်းထားပါမည်။ ဘေးလမ်းရှိ စကားဝိုင်းကို မော်ကားရန် Ctrl/⌘-click ပြုလုပ်ပါ။',
      emptyArchivedTitle: 'မော်ကားထားသည့်အများ မရှိပါ',
      emptyArchivedDesc: 'ဤနေရာတွင် ဖုံးကွယ်ရန် စကားဝိုင်းကို မော်ကားပါ။',
      unarchive: 'မော်ကားမှုကို ပြန်ဖြည်ရန်',
      deletePermanently: 'အပြီးတည်း ဖျက်ပါ',
      restored: 'ပြန်လည်ရေးသွင်းပြီး',
      autoArchiveTitle: 'အသုံးမပြုသော စကားဝိုင်းများကို အလိုအလျောက် မော်ကားရန်',
      autoArchiveDesc:
        'အချိန်ကြာစွာ မသုံးသော စကားဝိုင်းများကို အလိုအလျောက် မော်ကားပါမည်။ ချည်နှောင်ထားသော စကားဝိုင်းများကို မည်သည့်အခါမျှ မော်ကားမည် မဟုတ်ပါ။ ဘာများမှ မဖျက်မည် ဖြစ်ပြီး မော်ကားထားသော စကားဝိုင်းများသာ ဤနေရာသို့ ရွှေ့ပါမည်။',
      autoArchiveDaysLabel: 'မော်ကားမည့်အချိန်',
      autoArchiveDaysUnit: 'လှုပ်ရှားမှုမရှိသော ရက်များအောက်တွင်',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ကို အပြီးတိုင်ဖျက်ရန်လား? ဤလုပ်ဆောင်ချက်ကို ပြန်ပြင်၍မရပါ။`,
      defaultsTo: label => `မူလသတ်မှတ်ချက်မှာ ${label} ဖြစ်သည်။`
    },
    toolsets: {
      loadingConfig: 'ဖွဲ့စည်းပုံကို ဖွင့်နေသည်',
      savedTitle: 'အက္ခရာအမှတ်စုံကို သိမ်းဆည်းပြီး',
      removedTitle: 'အက္ခရာအမှတ်စုံကို ဖယ်ရှားပြီး',
      set: 'သတ်မှတ်ပါ',
      notSet: 'မသတ်မှတ်ရှိ',
      selectedTitle: 'ပိုစတာကို ရွေးချယ်ပြီး',
      failedLoad: 'အသုံးပြုစနစ် ဖွဲ့စည်းပုံကို မဖတ်နိုင်ခဲ့',
      webCapabilityUnset: 'မသတ်မှတ်ထား',
      webUseForSearch: 'ရှာဖွေရန်အသုံးပြုပါ',
      webUseForExtract: 'ထုတ်ယူရန်အသုံးပြုပါ',
      webUsedForSearch: 'ရှာဖွေမှုနောက်ခံစနစ်',
      webUsedForExtract: 'ထုတ်ယူမှုနောက်ခံစနစ်',
      loadingModels: 'မော်ဒယ်စာရင်းကို ဖွင့်နေသည်...',
      modelSectionTitle: 'မော်ဒယ်',
      modelInUse: 'အသုံးပြုနေသည်',
      modelDefault: 'မူလအတိုင်း',
      modelInactiveHint: 'ဤနောက်ခံစနစ်၏ မော်ဒယ်ကို ပြောင်းလဲရန် ဦးစွာရွေးပါ။',
      modelSelectedTitle: 'မော်ဒယ်ကို ရွေးပြီးပါပြီ',
      terminalBackend: {
        sectionTitle: 'လုပ်ဆောင်မှုနောက်ခံစနစ်',
        loading: 'လုပ်ဆောင်မှုနောက်ခံစနစ်များကို စစ်ဆေးနေသည်…',
        failedLoad: 'တိုင်းနယ်နောက်ခံစနစ်များကို မဖွင့်နိုင်ခဲ့',
        ready: 'အဆင်သင့်ပါပြီ',
        needsSetup: 'တပ်ဆင်ရန်လိုအနည်း',
        unavailable: 'မရနိုင်ပါ',
        inUse: 'အသုံးပြုနေသည်',
        selectedTitle: 'နောက်ခံစနစ်ကို ရွေးပြီးပါပြီ',
        needsSetupHint: 'ဤနောက်ခံစနစ်ကို ယခုရွေးနိုင်ပါသည် — တပ်ဆင်မှုပြီးမီအထိ ကိုးမိုဒ်များ မအောင်မြင်ပါ။',
        selectedMessage: backend =>
          `Terminal command များကို ယခုအခါ ${backend} မှတစ်ဆင့် လုပ်ဆောင်နိုင်သည်။ session အသစ်များအတွက် အကျုံးဝင်သည်။`,
        failedSelect: backend => `${backend} ကို ရွေးချယ်၍မရပါ`
      },
      noProviderOptions: 'ဤလုပ်ငန်းစုံတွင် ပေးသူမရှိပါ — ဖွင့်ပေးရုံသာလျှင် လက်ရှိစီမံချိတ်ဖြင့် အလုပ်လုပ်ပါမည်။',
      noProviders: 'ဤလုပ်ငန်းစုံအတွက် ယခုအချိန်တွင် ပေးသူမရှိပါ။',
      ready: 'အသင့်ဖြစ်ပါပြီ',
      needsSignIn: 'ဝင်ရောက်ရန် လိုအပ်သည်',
      needsSetup: 'တည်ဆောက်ရန် လိုအပ်သည်',
      openamerIncluded: 'OpenAmer အသုံးချောင်းနှင့် ပါဝင်သည် — အသုံးပြုရန် OpenAmer Portal သို့ ဝင်ရောက်ပါ။',
      openamerAuthNeededTitle: 'OpenAmer Portal သို့ ဝင်ရောက်ပါ',
      openamerAuthSignIn: 'ဝင်ရောက်ပါ',
      openamerAuthDoneTitle: 'OpenAmer Portal ချိတ်ဆက်ပြီးပါပြီ',
      openamerAuthDoneMessage: 'သင့်အသုံးချောင်းနောက်ခံများ အသုံးပြုနိုင်အောင် ဖွင့်လှုပ်ပြီးပါပြီ။',
      openamerAuthFailed: 'OpenAmer Portal သို့ ဝင်ရောက်မှု မပြီးဆုံးပါ',
      noApiKeyRequired: 'API ကီး မလိုအပ်ပါ။',
      postSetupInstalledHint: 'တည်ဆောက်ပြီးပါပြီ။ ချို့လျှင် တစ်ခုခု ချို့ယွင်းနေပါကသာ တည်ဆောက်မှုကို ပြန်လည်လုပ်ပါ။',
      postSetupRun: 'တည်ဆောက်မှု လုပ်ပါ',
      postSetupRerun: 'တည်ဆောက်မှုကို ပြန်လည်လုပ်ပါ',
      postSetupInstalled: 'တည်ဆောက်ပြီးပါပြီ',
      postSetupRunning: 'တည်ဆောက်နေသည်…',
      postSetupStarting: 'စတင်နေသည်…',
      postSetupCompleteTitle: 'တည်ဆောက်မှု ပြီးဆုံးပါပြီ',
      postSetupErrorTitle: 'တည်ဆောက်မှု အမှားများဖြင့် ပြီးဆုံးပါပြီ',
      savedMessage: key => `${key} ကို မွမ်းမံပြီးပါပြီ။`,
      removedMessage: key => `${key} ကို ဖယ်ရှားပြီးပါပြီ။`,
      failedSave: key => `${key} ကို သိမ်းဆည်း၍မရပါ`,
      failedRemove: key => `${key} ကို ဖယ်ရှား၍မရပါ`,
      failedReveal: key => `${key} ကို ရှာဖွေဖော်ပြ၍မရပါ`,
      removeConfirm: key => `.env မှ ${key} ကို ဖယ်ရှားမလား?`,
      selectedMessage: provider => `${provider} ယခု အသက်ဝင်နေပါပြီ။`,
      failedSelect: provider => `${provider} ကို ရွေးချယ်၍မရပါ`,
      openamerAuthNeededMessage: provider =>
        `${provider} ကို သိမ်းဆည်းထားပြီးဖြစ်သော်လည်း OpenAmer ပေါ်တယ်သို့ ဝင်ရောက်သည်အထိ အသက်ဝင်မည်မဟုတ်ပါ။`,
      postSetupHint: step =>
        `ဤ backend အတွက် တစ်ကြိမ်တည်းတင်ပြီး install လုပ်ရန်လိုအပ်သည် (${step})။ ဤစက်တွင် အလုပ်လုပ်မည်ဖြစ်ပြီး မိနစ်အနည်းငယ် ကြာနိုင်ပါသည်။`,
      postSetupCompleteMessage: step => `${step} ထည့်သွင်းပြီးပါပြီ။`,
      postSetupErrorMessage: step => `${step} log ကို စစ်ဆေးပါ။`,
      postSetupFailed: step => `${step} setup ကို လုပ်ဆောင်၍မရပါ`,
      webSearchActive: backend => `ရှာဖွေရန်: ${backend}`,
      webExtractActive: backend => `ထုတ်ယူခြင်း: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ယခု ဝဘ် ${capability} ကို ကိုင်တွယ်ပါပြီ။`,
      failedSelectCapability: provider => `${provider} ကို သတ်မှတ်၍မရပါ`,
      modelCount: count => `${count} မော်ဒယ်${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} သည် စက်ရှင်အသစ်များတွင် အကျုံးဝင်သည်။`,
      failedSelectModel: model => `${model} ကို ရွေးချယ်၍မရပါ`
    },
    closeSettings: 'ဆက်တင်များ ပိတ်ရန်',
    exportConfig: 'config ထုတ်ယူရန်',
    importConfig: 'config ထည့်သွင်းရန်',
    resetToDefaults: 'မူလအတိုင်း ပြန်ထားရန်',
    resetConfirm: 'ဆက်တင်အားလုံးကို OpenAmer မူလအတိုင်း ပြန်ထားမလား?',
    exportFailed: 'ထုတ်ယူမှု မအောင်မြင်ပါ',
    resetFailed: 'ပြန်ထားမှု မအောင်မြင်ပါ',
    nav: {
      providers: 'ပံ့ပိုးသူများ',
      providerAccounts: 'အကောင့်များ',
      providerApiKeys: 'API keys များ',
      providerCustomEndpoints: 'စိတ်ကြိုက် Endpoints များ',
      gateway: 'ဂိတ်ဝေး',
      apiKeys: 'Tools နှင့် Keys များ',
      keybinds: 'ကီးဘုတ် ဖြတ်လမ်းများ',
      keysTools: 'ကိရိယာများ',
      keysSettings: 'ဆက်တင်များ',
      mcp: 'MCP',
      archivedChats: 'သိမ်းဆည်းထားသော ချတ်များ',
      about: 'အကြောင်းအရာ',
      billing: 'ငွေတောင်းခံလွှာ',
      notifications: 'အသိပေးချက်များ',
      plugins: 'Plugins များ',
      groups: {
        chat: 'ချက်တင်နှင့် အဖြေများ',
        connect: 'ဝင်ရောက်ခွင့်နှင့် ကီးများ',
        behavior: 'အပြုအမူ',
        surface: 'အင်တာဖေ့စ်',
        system: 'စနစ်'
      },
      appearanceViews: {
        display: 'ပြသမှု',
        language: 'ဘာသာစကား',
        pet: 'အဖော်',
        theme: 'အပြင်အဆင်'
      },
      modelViews: {
        main: 'အဓိက မော်ဒယ်',
        fallback: 'အရန် မော်ဒယ်များ',
        auxiliary: 'အကူ မော်ဒယ်များ',
        subagents: 'အခွဲ အေးဂျင့်များ',
        moa: 'အေးဂျင့် ရောနှောမှု'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'စိတ်ကြိုက် အဆုံးမှတ်များ',
      delete: 'အဆုံးမှတ်ကို ဖျက်ရန်',
      emptyTitle: 'စိတ်ကြိုက် အဆုံးမှတ် မရှိပါ',
      emptyDesc: 'အိုပန်အိုင် နှင့် ကိုက်ညီသော အဆုံးမှတ်ကို အောက်တွင် ထည့်ပါ။',
      providerId: 'ပံ့ပိုးသူ ID',
      endpointUrl: 'အဆုံးမှတ် URL',
      defaultModel: 'မူလ မော်ဒယ်',
      apiKey: 'API ကီး',
      useForNewChats: 'ချက်တင်အသစ်များအတွက် အသုံးပြုရန်',
      discover: 'မော်ဒယ်များရှာဖွေ',
      newEndpoint: 'သစ်အဆုံးသတ်'
    },
    computerUse: {
      checking: 'ကွန်ပျူတာအသုံးပြုမှု စစ်ဆေးနေသည်…',
      installHint: 'အောက်က cua-driver backend ကို ထည့်သွင်းပြီး စက်ကို ထိန်းချုပ်ပါ။',
      screenRecording: 'မျက်နှာပြင်သွင်း',
      driverHealth: 'ဒရိုက်ယာကျန်းမာရေး',
      ready:
        'ကွန်ပျူတာအသုံးပြုမှု ပြင်ဆင်ပြီးပါပြီ။ အက်ဂျင့်ကို အက်ပ်တစ်ခု ဖမ်းယူပြီး မျက်နှာပြင်အတွင်းကလစ်လုပ်ရန် တောင်းပါ။'
    },
    uninstall: {
      dangerZone: 'အန္တရာယ်ဇုန်',
      confirm: 'ဖယ်ရှားမှု အတည်ပြု',
      action: 'OpenAmer ကို ဖယ်ရှားပါ',
      guiTitle: 'Chat GUI ကိုသာ ဖယ်ရှားပါ',
      guiDesc: 'ဒီဒက်စ်တပ်အက်ပ်ကို ဖယ်ရှားပါ။ OpenAmer agent, config, chats များ မပြောင်းလဲပါ။',
      guiConsequence: 'ဒက်စ်တပ် Chat GUI (ဤအက်ပ်နှင့် ဒေတာများ)',
      liteTitle: 'GUI + agent ကို ဖယ်ရှားပြီး ဒေတာကို ထိန်းသိမ်းပါ',
      liteDesc: 'အက်ပ်နှင့် OpenAmer agent ကို ဖယ်ရှားပါ၊ config, chats, secrets များကို ထိန်းသိမ်းပါ။',
      liteConsequence: 'Chat GUI နှင့် OpenAmer agent (config, chats, secrets များ ထိန်းသိမ်းထားသည်)',
      fullTitle: 'အားလုံး ဖယ်ရှားပါ',
      fullDesc: 'အက်ပ်၊ agent နှင့် အသုံးပြုသူဒေတာအားလုံး (config, chats, scheduled jobs, secrets, logs) ဖယ်ရှားပါ။',
      fullConsequence: 'အားလုံး - Chat GUI, OpenAmer agent, config, chats, secrets, logs များအားလုံး'
    },
    billingUi: {
      threshold: 'ကန့်သတ်ချက်',
      thresholdAria: 'အလိုအလျောက်ပြန်ထည့်ကန့်သတ်ချက်',
      reloadTo: 'ပြန်လည်သွင်းရန်',
      reloadToAria: 'အလိုအလျောက်ပြန်ထည့် reload-to ပမာဏ',
      turnOffQuestion: 'Auto-refill ကို ပိတ်မလား?',
      turnOff: 'ပိတ်ပါ',
      disable: 'ပိတ်ပါ',
      openVerification: 'အတည်ပြုခြင်း စာမျက်နှာကို ဖွင့်ပါ',
      dismiss: 'ပယ်ဖျက်ပါ',
      waiting: 'အတည်ပြုခြင်း လင့်ကို စောင့်ဆိုင်းနေသည်…',
      verifyToContinue: 'ဆက်လက်ရန် အတည်ပြုပါ',
      openPortal: 'ပိုတ်ခေါင်းကို ဖွင့်ပါ',
      currentPlan: 'လက်ရှိ အစီအစဉ်',
      scheduled: 'အစီအစဉ်ချိန်ရှိသည်',
      downgrade: 'အဆင့်လျှော့ပါ',
      backToBilling: 'ငွေတောက်ချောင်းသို့ ပြန်ပါ',
      plans: 'အစီအစဉ်များ',
      noPlans: 'ယခုအချိန်တွင် ပြောင်းနိုင်သော အစီအစဉ် မရှိပါ။',
      tryAgain: 'ထပ်ကြိုးစားပါ'
    },
    memoryProvider: {
      loadFailed: error => `မမ်မိုရီ ပံ့ပိုးသူ ဆက်တင်များ တင်ရန် မအောင်မြင်ပါ- ${error}`,
      retry: 'ထပ်ကြိုးစားပါ',
      loading: 'မှတ်သားမှု ပေးသူဆက်တင်များ ဖွင့်နေသည်...',
      settingsTitle: label => `${label} ဆက်တင်များ`,
      pillSet: label => `${label} သတ်မှတ်ပြီး`,
      pillUnset: label => `${label} မသတ်မှတ်ထားပါ`,
      fullConfig: 'အပြည့်အစုံ ဆက်တင်များ…'
    }
  },
  skills: {
    toolsetsRefreshFailed: 'လုပ်ငန်းစုံများ မွမ်းမံခြင်း မအောင်မြင်',
    skillEnabled: 'ကိရိယာ ဖွင့်ထားသည်',
    skillDisabled: 'ကိရိယာ ပိတ်ထားသည်',
    toolsetEnabled: 'လုပ်ငန်းစုံ ဖွင့်ထားသည်',
    toolsetDisabled: 'လုပ်ငန်းစုံ ပိတ်ထားသည်',
    sortMostUsed: 'အများဆုံး အသုံးပြုသည်',
    sortMostUsedDesc: '↓ အများဆုံး အသုံးပြုသည်',
    sortLeastUsedAsc: '↑ အနည်းဆုံး အသုံးပြုသည်',
    enableAll: 'အားလုံးကို ဖွင့်မည်',
    disableAll: 'အားလုံးကို ပိတ်မည်',
    disableUnused: 'မအသုံးပြုထားသောများကို ပိတ်မည်',
    bulkNoChange: 'ပြောင်းလဲရန် မရှိပါ။',
    provenance: {
      agent: 'လေ့လာပြီးပါပြီ',
      bundled: 'ပုံပိုင်းအတွဲ',
      hub: 'ဗဟိုတ်ဘ်'
    },
    changesApplyNewSessions: 'ပြောင်းလဲမှုများသည် ဆက်စပီရှင်းများတွင် အသုံးပြုရမည်။',
    skillUpdated: 'ကိရိယာ ပြောင်းလဲပြီးပါပြီ',
    edit: 'တည်းဖြတ်',
    archive: 'မှတ်တမ်းတင်',
    skillArchivedTitle: 'လုပ်ငန်းအောင်မှတ်တမ်းရှိုင်းထားသည်',
    skillArchivedMessage: '`openamer curator restore` ဖြင့် ပြန်လည်သုံးနိုင်သည်။',
    hub: {
      searchPlaceholder: 'လုပ်ငန်းဗီတာကို ရှာဖွေရန်',
      search: 'ရှာဖွေမည်',
      searching: 'ရှာဖွေနေသည်...',
      connectingHubs: 'လုပ်ငန်းဗီတာများနှင့် ချိတ်ဆက်နေသည်...',
      connectedHubs: 'ချိတ်ဆက်ထားသော ဗီတာများ:',
      featured: 'အထူးပေါ်ပြားလုပ်ငန်းများ',
      landingHint:
        'တရားဝင်ညွှန်းစာရင်း၊ GitHub နှင့် လူထုအရင်းအနှီးများမှ တပ်ဆင်နိုင်သော လုပ်ငန်းများကို ကြည့်ရန် ဗီတာတွင် ရှာဖွေပါ။',
      noResults: 'ဗီတာတွင် မတူညီသော လုပ်ငန်းများ မတွေ့ပါ။',
      installed: 'တပ်ဆင်ပြီး',
      install: 'တပ်ဆင်မည်',
      installing: 'တပ်ဆင်နေသည်...',
      uninstall: 'ဖျက်မည်',
      uninstalling: 'ဖျက်နေသည်...',
      updateAll: 'တပ်ဆင်ထားသည့်များကို မွမ်းမံမည်',
      updating: 'မွမ်းမံနေသည်...',
      preview: 'အမှီအယုံကြည့်မည်',
      scan: 'စစ်ဆေးမည်',
      scanning: 'စစ်ဆေးနေသည်...',
      close: 'ပိတ်ရန်',
      files: 'ဖိုင်များ',
      noReadme: 'ဤကျွမ်းစားစွမ်းတွင် SKILL.md အစမ်းမြင်ကို မပါရှိပါ။',
      trust: {
        builtin: 'ပုံကြီးသင့်လုပ်ဆောင်နေသည်',
        trusted: 'ယုံကြည်ရသည်',
        community: 'လူထုအကယ်'
      },
      verdictSafe: 'ဘေးကင်မှု',
      verdictCaution: 'သတိပေးရန်',
      verdictDangerous: 'အန္တရာယ်',
      policyAllow: 'ထည့်သွင်းခွင့်ပြုသည်',
      policyAsk: 'ထည့်သွင်းမည်မီ စစ်ဆေးရန်',
      policyBlock: 'မူဝါဒအရ ထည့်သွင်းခြင်း ပိတ်ပင်ထားသည်',
      noFindings: 'ဘေးကင်မှု မတွေ့ရှိပါ။',
      updateStarted: 'ထည့်သွင်းထားသော ကျွမ်းစားစွမ်းများကို မွမ်းမံနေသည်...',
      actionFailed: 'ကျွမ်းစားစွမ်း လုပ်ဆောင်မှု မအောင်မြင်ပါ',
      actionLog: 'လုပ်ဆောင်မှု မှတ်တမ်း',
      loadFailed: 'ကျွမ်းစားစွမ်း ဟပ်ကို ဖွင့်နေရာ မအောင်မြင်ပါ',
      previewFailed: 'ကျွမ်းစားစွမ်း အစမ်းမြင် မအောင်မြင်ပါ',
      scanFailed: 'ဘေးကင်မှု စစ်ဆေးမှု မအောင်မြင်ပါ',
      searchFailed: 'ဟပ်ရှာဖွေမှု မအောင်မြင်ပါ',
      resultCount: (count, ms) => `${count} ရလဒ်${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `အချိန်ကုန်ဆုံးသွားသည်: ${sources}`,
      findings: count => `${count} ရှာနေသည်${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ကို install လုပ်နေသည်...`,
      uninstallStarted: name => `${name} ကို uninstall လုပ်နေသည်...`
    },
    tabSkills: 'ကျွမ်းမှုများ',
    tabToolsets: 'လုပ်ငန်းများ',
    tabHub: 'ဘရောင်းဒေးဗုဒ်',
    all: 'အားလုံး',
    searchSkills: 'ကျွမ်းမှုများရှာဖွေရန်...',
    searchToolsets: 'လုပ်ငန်းများရှာဖွေရန်...',
    refresh: 'ကျွမ်းမှုများ ပြန်ဖတ်ရန်',
    refreshing: 'ကျွမ်းမှုများ ပြန်လည်ဖတ်နေသည်',
    loading: 'စွမ်းဆောင်ချက်များ ဖွင့်နေသည်...',
    noSkillsTitle: 'ကျွမ်းမှုများ မတွေ့ရှိပါ',
    noSkillsDesc: 'ပိုမိုကျယ်ပြန့်သော ရှာဖွေမှု သို့မဟုတ် အမျိုးအစားအချိုးကို စမ်းကြည့်ပါ။',
    noToolsetsTitle: 'လုပ်ငန်းအစုံများ မတွေ့ရှိပါ',
    noToolsetsDesc: 'ပိုမိုကျယ်ပြန့်သော ရှာဖွေမှုကို စမ်းကြည့်ပါ။',
    noDescription: 'ဖော်ပြချက်မရှိပါ။',
    configured: 'သတ်မှတ်ပြီး',
    needsKeys: 'သော့ချက်များ လိုအပ်သည်',
    visionModelHint:
      'ဝေမ်းမြင်မှုသည် သင့်အကူအကောင့်မော်ဒယ်ဆက်တင်ကို အသုံးပြုသည် — ပုံရိုက်နိုင်သောမော်ဒယ်ကို ဤနေရာတွင်မဟုတ်ဘဲ ထိုနေရာတွင် ရွေးချယ်ပါသည်။',
    visionModelLink: 'ဆက်တင်များ → မော်ဒယ်များတွင် ဝေမ်းမြင်မော်ဒယ်ရွေးပါ',
    skillsLoadFailed: 'ကျွမ်းမှုများ ဖွင့်ရန် မအောင်မြင်ပါ',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolset များ ဖွင့်ထားသည်`,
    configureToolset: label => `${label} ကို configure လုပ်ရန်`,
    toggleToolset: label => `${label} toolset ကို အဖွင့်/အပိတ်လုပ်ရန်`,
    appliesToNewSessions: name => `${name} သည် session အသစ်များအတွက် အကျုံးဝင်သည်။`,
    failedToUpdate: name => `${name} ကို update လုပ်၍မရပါ`,
    sortAlpha: 'အက္ခရာစဉ်',
    bulkUpdated: count => `ဆက်ရှင်အသစ်များအတွက် ${count} ${count === 1 ? 'item' : 'items'} ကို အပ်ဒိတ်လုပ်ထားသည်။`,
    usageCount: count => `${count} ကြိမ် အသုံးပြုခဲ့သည်`,
    emptyNoneFound: noun => `${noun} မတွေ့ရှိပါ`,
    emptyNothingMatches: query => `“${query}” နှင့် ကိုက်ညီမှုမရှိပါ။`,
    emptyNoneAvailable: noun => `${noun} မရရှိနိုင်သေးပါ။`,
    tabPlugins: 'Plugins များ',
    searchPlugins: 'Plugins များ ရှာဖွေရန်...',
    pluginsCount: n => `ပလပ်အင် ${n} ခု`,
    pluginsEmptyTitle: 'Plugin တစ်ခုမှ မတွေ့ရှိပါ',
    pluginsEmptyDesc:
      'အထက်ပါ Git repository မှ တစ်ခုကို install လုပ်ပါ — agent plugins များသည် enable မလုပ်မချင်း အလုပ်မလုပ်ပါ။',
    pluginsNoMatch: 'ဤရှာဖွေမှုနှင့် ကိုက်ညီသော plugin မရှိပါ',
    pluginsLoadFailed: 'Plugins များကို load လုပ်၍မရပါ',
    pluginsInstall: 'ထည့်သွင်းရန်',
    pluginsInstallOk: name => `Plugin "${name}" ကို install လုပ်ပြီးပါပြီ`,
    pluginsInstallFailed: 'Install လုပ်ဆောင်မှု မအောင်မြင်ပါ',
    pluginsInstallPlaceholder: 'owner/repo သို့မဟုတ် https://github.com/owner/repo',
    pluginsRescan: 'ပြန်ရှာရန်',
    pluginsRescanFailed: 'ပြန်ရှာခြင်း မအောင်မြင်ပါ',
    pluginsStatusDisabled: 'ပိတ်ထားသည်',
    pluginsStatusEnabled: 'ဖွင့်ထားသည်',
    pluginsSearchFailed: 'GitHub ရှာဖွေမှု မအောင်မြင်ပါ',
    pluginsDiscoverAction: query => `GitHub တွင် "${query}" ကို ရှာဖွေရန်`,
    pluginsDiscoverResults: (n, query) => `${n} သိုလှောင်ရာများကို "${query}" အတွက် openamer-plugin ဟု တဂ်ထားသည်`,
    pluginsDiscoverEmpty: query =>
      `GitHub တွင် "${query}" အတွက် ဘာမှမရှိပါ — ဤရှာဖွေမှုသည် openamer-plugin topic ပါသော repository များကိုသာ ရှာဖွေပေးပြီး၊ အကောင့်မဝင်ဘဲ ရှာဖွေခြင်းသည် ကန့်သတ်ချက်ရှိပါသည်။ အထက်တွင် တိကျသော owner/repo ကို install လုပ်ပါ။`,
    pluginsStatusInactive: 'အသုံးမပြုဘဲရှိသည်',
    pluginsToggleFailed: 'Plugin အခြေအနေကို ပြောင်းလဲ၍မရပါ'
  },
  starmap: {
    title: 'မှတ်တမ်း မြင်ကွက်',
    close: 'မှတ်တမ်း မြင်ကွက်ကို ပိတ်ပါ',
    refresh: 'ပြန်လည်ဖတ်ရန်',
    memory: 'မှတ်တမ်း',
    filterAll: 'အားလုံး',
    filterUsed: 'အသုံးပြုထားသည်',
    filterLearned: 'လေ့လာပြီးပါပြီ',
    viewGraph: 'မြင်ကွက်',
    loadFailed: 'မှတ်တမ်း မြင်ကွက်ကို မဖွင့်နိုင်ပါ',
    loading: 'ဖွင့်နေသည်…',
    emptyTitle: 'မလေ့လာရသေးပါ',
    emptyDesc: 'သင့်အလုပအတွက် OpenAmer က ကျွမ်းမှုများနှင့် မှတ်တမ်းများကို တည်ဆောက်သည့်အတိုင်း ယခုဒီမှာ ပေါ်လာပါမည်။',
    share: 'မြင်ကွက် မှတ်သိမ်းရန်',
    shareHint:
      'ဤမြင်ကွက်ကို မှတ်သိမ်းရန် ကုဒ်ကို ကူးယူပါ သို့မဟုတ် ဖွင့်ရန် ကူးထည့်ပါ။ ၎င်းတွင် အပြင်အဆင်သာ ပါဝင်ပြီး မှတ်တမ်း သို့မဟုတ် ကျွမ်းမှု စာသားများ မပါဝင်ပါ။',
    shareTitle: 'မြင်ကွက် တင်သွင်း/တင်ပို့ရန်',
    sharePlaceholder: 'မြင်ကွက်ကုဒ်ကို ကူးထည့်ပါ…',
    copy: 'မြင်ကွက်ကုဒ်ကို ကူးယူရန်',
    copied: 'ကူးယူပြီးပါပြီ!',
    importMap: 'မြင်ကွက်တစ်ခု တင်သွင်းရန်',
    importBtn: 'ဖွင့်ဖတ်ရန်',
    importEmpty: 'ဖွင့်ရန် မှတ်တမ်းကုဒ်ကို ကူးထည့်ပါ။',
    importedBadge: 'ပြောင်းထုတ်ထားသော မှတ်တမ်း',
    resetToMine: 'ကျွန်ုပ်၏မှတ်တမ်းသို့ ပြန်သွားပါ',
    subtitle: (nodes, clusters) => `${nodes} ကျွမ်းကျင်မှုများ ${clusters} အမျိုးအစားများအတွင်း`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ပါဝင်သော map တစ်ခုကို load လုပ်ပြီးပါပြီ။`
  },
  agents: {
    close: 'အက်အက်တ်များ ပိတ်ပါ',
    title: 'အချိုင်းဖွင့်မျိုးပင်',
    subtitle: 'လက်ရှိအကြောင်းအရာအတွက် အက်အက်တ်၏ တိုက်ရိုက်လှုပ်ရှားမှု။',
    emptyTitle: 'တိုက်ရိုက်လှုပ်ရှားနေသော အခွဲအက်အက်တ်များ မရှိပါ',
    emptyDesc: 'အလုပ်အပိုင်းများ အက်အက်တ်များသည် တိုးတန်းကို ဤနေရာတွင် ထုတ်လွှတ်ပေးပါမည်။',
    running: 'လုပ်ဆောင်နေသည်',
    failed: 'မအောင်မြင်ခဲ့ပါ',
    done: 'ပြီးပါပြီ',
    streaming: 'ထုတ်လွှတ်နေသည်',
    files: 'ဖိုင်များ',
    ageNow: 'ယခုလေး',
    moreFiles: count => `ဖိုင် ${count} ခု ပိုရှိသည်`,
    delegation: index => `လွှဲအပ်မှု ${index}`,
    workers: count => `${count} အလုပ်သမားများ`,
    workersActive: count => `${count} အသက်ဝင်`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} အသက်ဝင်`,
    failedCount: count => `${count} မအောင်မြင်`,
    toolsCount: count => `${count} ကိရိယာများ`,
    filesCount: count => `${count} ဖိုင်များ`,
    updatedAgo: age => `${age} ကို update လုပ်ပြီးသည်`,
    ageSeconds: seconds => `${seconds} စက္ကန့်က`,
    ageMinutes: minutes => `${minutes} မိနစ်က`,
    ageHours: hours => `${hours} နာရီက`,
    ageDays: days => `${days} ရက်က`,
    durationSeconds: seconds => `${seconds} စက္ကန့်`,
    durationMinutes: (minutes, seconds) => `${minutes} မိနစ် ${seconds} စက္ကန့်`,
    tokens: value => `${value} တိုကင်`
  },
  commandCenter: {
    close: 'အမိန့်ဗီးစင်တာ ပိတ်ပါ',
    paletteTitle: 'အမိန့်ပေါင်းစု',
    back: 'နောက်သို့',
    searchPlaceholder: 'အစည်းအဝေများ၊ မြင်မှုများနှင့် လုပ်ဆောင်ချက်များကို ရှာပါ',
    goTo: 'သွားရန်',
    goToSession: 'အစည်းအဝေသို့ သွားရန်',
    branches: 'အခြေအနေများ',
    commands: 'အမိန့်များ',
    commandCenter: 'အမိန့်စင်ခေတ်',
    appearance: 'အပြင်အဆင်',
    settings: 'ဆက်တင်များ',
    changeTheme: 'အသွင်ပုံစံကို ပြောင်းမည်',
    changeColorMode: 'အရောင်မုဒ်ကို ပြောင်းမည်…',
    pets: {
      title: 'ပိုးများ',
      placeholder: 'ပိုးများရှာမည်…',
      loading: 'ပိုးများပြခန်းကို ဖွင့်နေသည်…',
      error: 'ပိုးများပြခန်းကို မဆက်သွယ်နိုင်ပါ။',
      staleBackend: 'ပိုးများအသုံးပြုရန် OpenAmer ကို ပြန်လည်စတင်ပါ — နောက်ကွယ်သည် ဤအင်္ဂါရပ်ထက် ရှေ့သို့ ထွက်သည်။',
      empty: 'တူညီသော ပိုးများ မရှိပါ။',
      turnOff: 'ပိတ်မည်',
      turnOn: 'ဖွင့်မည်',
      installed: 'တင်ဆက်ပြီး',
      generatedTag: 'ထုတ်လုပ်ပြီး',
      adoptFailed: 'ထိုပိုးများကို မော်စားနိုင်ခဲ့ပါမည်မထရဆို။',
      toggleFailed: 'ပိုးများကို ဖွင့်/ပိတ် မပြုနိုင်ခဲ့ပါ။',
      noneAvailable: 'ပိုးများ မရှိသေးပါ — တင်ဆက်ရန် အောက်တွင် တစ်ကောင်ကို ရွေးပါ။'
    },
    generatePet: {
      title: 'ပိုင်းတစ်ကောင် ဖန်တီးပါ',
      placeholder: 'ပိုင်းတစ်ကောင်ကို ဖော်ပြပါ…',
      promptHint: 'ဖော်ပြချက်ရိုက်ရေးပြီး Enter နှိပ်ပါ ဒီဇိုင်း ၄ မျိုး အမြင်နော်ဖွဲ့ရန်။',
      readyHint: 'Enter နှိပ်ပါ သင့်ဖော်ပြချက်မှ ဒီဇိုင်း ၄ မျိုး အမြင်နော်ဖွဲ့ရန်။',
      generate: 'ဖန်တီးပါ',
      generating: 'ဖန်တီးနေသည်…',
      retry: 'ထပ်စမ်းပါ',
      hatch: 'ဥပ္ပတ္တန်ဖွားပါ',
      spawning: 'ပေါက်နေသည်…',
      hatching: 'သင့်ပိုင်းတစ်ကောင်ကို ဥပ္ပတ္တန်ဖွားနေသည်…',
      hatchingSub: 'အသက်ရှူစေနေသည်…',
      hatched: 'ပေါက်သွားပြီ!',
      hatchComposing: 'စုစည်းနေသည်…',
      hatchSaving: 'နီးနီးချင်းပါ…',
      namePlaceholder: 'ပိုင်းတစ်ကောင်အမည်ပေးပါ',
      staleBackend: 'ပိုင်းတစ်ကောင်များ ဖန်တီးရန် `OpenAmer` ကို အဆင့်မြှင့်ပါ။',
      backgroundHint: 'ဤကို ပိတ်နိုင်ပါသည် — ပြီးသည်သောအခါ `OpenAmer` က အကြောင်းကြားပေးပါမည်။',
      slowProviderHint: 'ဤသည် မိနစ်အနောက်ပိုင်း ကြာနိုင်သည်',
      remix: 'ပြန်လည်ဖွဲ့စည်းပါ',
      remixConfirmTitle: 'ဒီဒုံးကို ပြန်လည်ဖွဲ့စည်းမလား?',
      remixConfirmBody:
        'ဤအရာကို အခြေခံအဖြစ်အသုံးပြု၍ ဆွဲထုတ်မည့် မူရင်းအစားအစာများကို ထုတ်လုပ်ပေးပါသည်။ မိနစ်များစွာ ကြာနိုင်ပါသည်။',
      genericError: 'ထုတ်လုပ်ခြင်း မအောင်မြင်ပါ — ထပ်မံကြိုးစားပါ သို့မဟုတ် အကြံပြုချက်တစ်ခုကို ရွေးပါ။',
      referenceImageTooLarge: 'ကိုယ်ကိုးကားပုံက ကြီးလွန်းနေပါသည်။ 16 MB အောက်ရှိ ပုံကို သုံးပါ။',
      referenceImageInvalid: 'ကိုယ်ကိုးကားပုံကို ဖတ်၍ မရပါ။ PNG, JPG, WebP သို့မဟုတ် GIF ကို ကြိုးစားပါ။',
      adopt: 'လက်ခံရေး',
      startOver: 'အစမှ စတင်ရန်',
      hatchRow: (_state, done, total) => `Frame ${done} (စုစုပေါင်း ${total}) ကို ပုံကြမ်းဆွဲနေသည်...`
    },
    installTheme: {
      title: 'အပြင်အဆင် တပ်ဆင်ရန်…',
      pageTitle: 'အပြင်အဆင် တပ်ဆင်ရန်',
      placeholder: 'VS Code Marketplace ကို ရှာဖွေရန်...',
      loading: 'Marketplace ကို ရှာဖွေနေပါသည်...',
      error: 'Marketplace ကို မဆက်သွယ်နိုင်ပါ။',
      empty: 'တူညီသော အပြင်အဆင်များ မရှိပါ။',
      install: 'တပ်ဆင်ရန်',
      installing: 'တပ်ဆင်နေပါသည်...',
      installed: 'တပ်ဆင်ပြီးပါပြီ',
      installs: count => `${count} ထည့်သွင်းမှု`
    },
    settingsFields: 'ဆက်တင်နေရာများ',
    mcpServers: 'MCP ဆာဗာများ',
    archivedChats: 'သိမ်းဆည်းထားသော စကားဝိုင်များ',
    sections: {
      maintenance: 'ထိန်းသိမ်းရေး',
      sessions: 'အထိအစ်များ',
      system: 'စနစ်',
      usage: 'အသုံးပြုမှု'
    },
    sectionDescriptions: {
      maintenance: 'ရေးနပ်ခြင်းများ၊ မိတ်ကန်များ၊ စောင့်ရှောက်သူနှင့် မှတ်တမ်းဒေတာ',
      sessions: 'အကြောင်းအရာများရှာဖွေပြီး စကားဝိန်းများကို စီမံပါ',
      system: 'အခြေအနေ၊ မှတ်တမ်းများနှင့် စနစ်လုပ်ဆောင်ချက်များ',
      usage: 'ဒေတာ၊ ကုန်ကျစရိတ်နှင့် ကျွမ်းကျင်မှုများ အချိန်တိုင်'
    },
    nav: {
      newChat: {
        title: 'စကားဝိန်းအသစ်',
        detail: 'စကားဝိန်းအသစ်ဖွင့်ပါ'
      },
      settings: {
        title: 'ဆက်တင်များ',
        detail: '`OpenAmer` ဒေတ်စတောကို ပုံဖော်ပါ'
      },
      skills: {
        title: 'စွမ်းဆောင်ရည်များ',
        detail: 'ကျွမ်းကျင်မှုများ၊ ကိရိယာများနှင့် MCP ဆာဗာများ'
      },
      messaging: {
        title: 'မက်ဆေ့ဂျစ်နိုင်မှု',
        detail: 'Telegram၊ Slack၊ Discord နှင့် နောက်ထပ်များကို သတ်မှတ်ပါ'
      },
      artifacts: {
        title: 'အနုပညာများ',
        detail: 'ထုတ်လုပ်ထားသော ရလဒ်များကို ရှာဖွေပါ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'စကားဝိန်းပန်းချက်',
        detail: 'စကားဝိန်းများရှာဖွေပြီး ပူးတွယ်ကာ စီမံပါ'
      },
      system: {
        title: 'စနစ်ပန်းချက်',
        detail: 'Gateway အခြေအနေ၊ မှတ်တမ်းများ၊ ပြန်လည်စတင်/မွမ်းမံ'
      },
      usage: {
        title: 'အသုံးပြုမှုအပိုင်း',
        detail: 'တိုက်ခေါင်း၊ ကုန်ကျစရိတ်နှင့် ကျွမ်းကျင်မှု'
      }
    },
    providerNavigate: 'ရွှေ့နိုင်ရန်',
    providerSessions: 'စကားဝေများ',
    refresh: 'ပြန်လည်ဖတ်ရန်',
    refreshing: 'ပြန်လည်ဖတ်နေသည်...',
    noResults: 'မတူညီသော ရလဒ်များ မတွေ့ပါ။',
    pinSession: 'စကားဝေကို တွဲဖက်ရန်',
    unpinSession: 'စကားဝေကို ပြေဖျက်ရန်',
    exportSession: 'စကားဝေကို တင်ပို့ရန်',
    deleteSession: 'စကားဝေကို ဖျက်ရန်',
    noSessions: 'စကားဝေများ မရှိသေးပါ။',
    gatewayRunning: 'မက်ဆေ့ဂေတ်ဝေး လည်ပတ်နေသည်',
    gatewayStopped: 'မက်ဆေ့ဂေတ်ဝေး ရပ်နေသည်',
    restartGateway: 'ဂေတ်ဝေးကို ပြန်လည်စတင်ရန်',
    gatewayRestartFailed: 'ဂေတ်ဝေးကို ပြန်လည်စတင်၍ မအောင်မြင်ပါ။',
    updateOpenAmer: 'OpenAmer ကို အဆင့်မြှင့်တင်ရန်',
    actionRunning: 'လည်ပတ်နေသည်',
    actionDone: 'ပြီးပါပြီ',
    actionFailed: 'မအောင်မြင်ပါ',
    actionStartedWaiting: 'လုပ်ဆောင်ခြင်း စတင်ပြီး အခြေအနေကို စောင့်ဆိုင်းနေသည်...',
    loadingStatus: 'အခြေအနေ ဖွင့်နေသည်...',
    recentLogs: 'မကြာမီမှတ်တမ်းများ',
    noLogs: 'မှတ်တမ်းများ မသွင့်ခဲ့သေးပါ။',
    statSessions: 'စက်နှင့်များ',
    statApiCalls: 'API ခေါ်ဆိုမှုများ',
    statTokens: 'ထုတ်/ထည့် တိုက်ကွက်များ',
    statCost: 'ခန့်မှန်းကုန်ကျစရိတ်',
    loadingUsage: 'အသုံးပြုမှုကို ဖွင့်နေသည်...',
    retry: 'ထပ်စမ်းပါ',
    dailyTokens: 'နေ့စဉ်တိုက်ကွက်များ',
    input: 'ထည့်သွင့်သော',
    output: 'ထုတ်သော',
    noDailyActivity: 'နေ့စဉ်လှုပ်ရှားမှု မရှိသေးပါ။',
    topModels: 'အများဆုံးလုပ်ဆောင်ခဲ့သော မော်ဒယ်များ',
    noModelUsage: 'မော်ဒယ်အသုံးပြုမှု မရှိသေးပါ။',
    topSkills: 'အများဆုံးအသုံးပြုခဲ့သော လုပ်ငန်းများ',
    noSkillActivity: 'လုပ်ငန်းအသုံးပြုမှု မရှိသေးပါ။',
    logFile: 'မှတ်တမ်းဖိုင်',
    logLevel: 'အဆင့်',
    logSearchPlaceholder: 'မှတ်တမ်းစာကြောင်းများ စစ်ဆေးရန်...',
    maintenance: {
      runOps: 'ရေးနစ်စစ်ဆေးချက်',
      doctor: 'ဒေါက်တာ ရေးဆွဲရန်',
      doctorDesc: 'ထည့်ရေးမှု၊ ပုံစံနှင့် ဝန်ဆောင်မှုများကို ကျန်းမာရေး စစ်ဆေးရန်',
      securityAudit: 'လုံခြုံရေး စိစစ်ချက်',
      securityAuditDesc: 'ပုံစံနှင့် ကျွမ်းကျင်များကို အန္တရာယ်ရှိသည့် ဆက်တင်များ စစ်ဆေးရန်',
      backup: 'အရန်ကူးမှတ်တမ်း ဖန်တီးရန်',
      backupDesc: 'ပုံစံ၊ မှတ်တမ်းများ၊ ကျွမ်းကျင်များနှင့် အသုံးအထိုးမှုများကို ဇစ်ပိုင်း ထုပ်ရန်',
      debugShare: 'ရှုပ်ထွေးမှု မျှဝေမှု',
      debugShareDesc:
        'လွတ်လင်းချက်ပြင်ထားသော အစီရံချက်နှင့် မှတ်တမ်းများ တင်ပြီး မျှဝေနိုင်သည့် လင့်ခ်များ ရယူရန် (နာရီ ၆ အတွင်း အလိုအလျောက် ဖျက်မည်)',
      debugShareRunning: 'ရှုပ်ထွေးမှု အစီရံချက် တင်နေသည်...',
      debugShareLinks: 'မျှဝေလင့်ခ်များ',
      debugShareFailed: 'ရှုပ်ထွေးမှု မျှဝေမှု မအောင်မြင်ပါ',
      copyLink: 'လင့်ခ် ကူးယူရန်',
      linkCopied: 'လင့်ခ်ကို ကူးယူပြီးပါပြီ',
      curator: 'ကျွမ်းကျင် စည်းမံသူ',
      curatorDesc: 'အချိန်ကြာသွားသော အက်ဇိတ်မှ ဖန်တီးထားသော ကျွမ်းကျင်များကို သိုလှောင်းရန် နောက်ကွယ် စိစစ်မှု',
      curatorPaused: 'ခဏရပ်ထားသည်',
      curatorActive: 'အသုံးပြုနေသည်',
      curatorDisabled: 'ပိတ်ပြီးသည်',
      curatorNeverRan: 'ဘယ်တော့မှ မလှမ်းခဲ့ဖူး',
      pause: 'ခဏရပ်',
      resume: 'ဆက်လက်',
      runNow: 'ယခုလေးလှမ်း',
      memoryData: 'မှတ်တမ်းဒေတာ',
      memoryDataDesc: 'ပေါ်တွင်းမှတ်တမ်းဖိုင်များကို အသုံးပြုမှုတိုင်းတွင် ထည့်သွင်းသည်',
      builtinMemory: 'ပေါ်တွင်းသုံး',
      memoryFile: 'အက်းန့် မှတ်တမ်း',
      userFile: 'အသုံးပြုသူ ပြောင်းစာရင်တ်',
      empty: 'ဗလာ',
      resetMemory: 'မှတ်တမ်း ပြန်လည်သတ်မှတ်',
      resetUser: 'ပြောင်းစာရင်တ် ပြန်လည်သတ်မှတ်',
      resetAll: 'နှစ်ခုစလုံး ပြန်လည်သတ်မှတ်',
      resetFailed: 'မှတ်တမ်း ပြန်လည်သတ်မှတ်ခြင်း မအောင်မြင်',
      running: 'လှမ်းနေသည်...',
      viewLog: 'လုပ်ဆောင်ချက် မှတ်တမ်း',
      curatorLastRun: when => `နောက်ဆုံးအသုံးပြုမှု ${when}`,
      memoryProvider: name => `လက်ရှိ ဝန်ဆောင်မှုပေးသူ − ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} ကို ဖျက်မလား? ဤလုပ်ဆောင်ချက်ကို ပြန်ပြင်၍မရပါ။`,
      resetDone: files => `${files} ကို ဖျက်ပြီးပါပြီ။`,
      actionStarted: name => `${name} စတင်ပါပြီ — လော့ဂ်ကို နောက်ကပ်ကြည့်နေသည်...`,
      actionFailed: name => `${name} စတင်မှု မအောင်မြင်ပါ`
    },
    startInBranch: branch => `${branch} တွင် စကားပြောဆိုမှုအသစ်`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · လက်ရှိ ဆက်ရှင်များ ${count}`,
    days: count => `${count} ရက်`,
    actualCost: cost => `အမှန်တကယ် ${cost}`,
    noUsage: period => `ပြီးခဲ့သော ${period} ရက်အတွင်း အသုံးပြုမှုမရှိပါ။`,
    actions: count => `${count} လုပ်ဆောင်ချက်`
  },
  messaging: {
    search: 'မက်ဆေ့ဂျင်းများ ရှာဖွေ...',
    loading: 'မက်ဆေ့ဂျင်းပလက်ဖေများ ဖွင့်နေသည်...',
    loadFailed: 'မက်ဆေ့ဂျင်းပလက်ဖေများ ဖွင့်နိုင်ခြင်း မအောင်မြင်',
    states: {
      connected: 'ချိတ်ဆက်နေပြီး',
      connecting: 'ချိတ်ဆက်နေသည်',
      disabled: 'ပိတ်ထားသည်',
      fatal: 'အမှား',
      gateway_stopped: 'မက်ဆေ့ဂေမျိုး ရပ်တန့်နေသည်',
      not_configured: 'တပ်ဆင်ရန်လိုအပ်သည်',
      pending_restart: 'ပြန်စတင်ရန်လိုအပ်သည်',
      retrying: 'ထပ်စမ်းနေသည်',
      startup_failed: 'စတင်မှု မအောင်မြင်'
    },
    unknown: 'မသိ',
    hintPendingRestart: 'ဤပြောင်းလဲမှုကို အသုံးပြုရန် အချိန်းဘားကို ပြန်စတင်ပါ။',
    hintGatewayStopped: 'ချိတ်ဆက်ရန် အချိန်းဘားကို အချိန်းဘားဘက်မှ စတင်ပါ။',
    credentialsSet: 'အထောင့်အမှတ်များ သတ်မှတ်ပြီးသည်',
    needsSetup: 'တပ်ဆင်ရန်လိုအပ်သည်',
    gatewayStopped: 'မက်ဆေ့ဂေမျိုး ရပ်တန့်နေသည်',
    getCredentials: 'သင့်အထောင့်အမှတ်များ ရယူပါ',
    openSetupGuide: 'တပ်ဆင်လမ်းညွှန် ဖွင့်ပါ',
    required: 'လိုအပ်သည်',
    recommended: 'အကြံပြုထားသည်',
    noTokenNeeded: 'ဤပလက်တော်တွင် တိုက်တာ မလိုအပ်ပါ။ အထက်ရှိ တပ်ဆင်လမ်းညွှန်ကို အသုံးပြုပြီးနောက် အောက်တွင် ဖွင့်ပါ။',
    enabled: 'ဖွင့်ထားသည်',
    disabled: 'မသုံးချင်',
    unsavedChanges: 'မသိမ်းထားသော ပြောင်းလဲမှုများ',
    saving: 'သိမ်းဆည်းနေသည်...',
    saveChanges: 'ပြောင်းလဲမှုများကို သိမ်းဆည်းပါ',
    saved: 'သိမ်းဆည်းပြီး',
    replaceValue: 'လက်ရှိတန်ဖိုးကို အစားထိုးပါ',
    openDocs: 'စာရွက်စာတမ်းများကို ဖွင့်ပါ',
    restartToApply: 'ဤပြောင်းလဲမှုသည် ဂိတ်ဝေးထောင်ကို ပြန်လည်စတင်ပြီးမှ အသက်သားဝင်မည်။',
    restartToReconnect: 'အကောင့်အမှတ်အသစ်များသည် ဂိတ်ဝေးထောင်ကို ပြန်လည်စတင်ပြီးမှ အသက်သားဝင်မည်။',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ဘော့တိုကတ်',
        help: '@BotFather ဖြင့် ဘော့တစ်ခုဖန်တီးပြီး ပေးထားသော တိုက်ကို ကူးထည့်ပါ။',
        placeholder: 'Telegram ဘော့တိုက်ကို ကူးထည့်ပါ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော Telegram အသုံးပြုသူ ID များ',
        help: 'အကြံပြုထားသည်။ @userinfobot မှ ရှေးကျက်စဉ်ဖြင့် နံပါတ်ဆိုင်ရာ ID များ။ မသတ်မှတ်ထားပါက လူတိုင်းသည် သင့်ဘော့ကို DM ပို့နိုင်မည်။'
      },
      TELEGRAM_PROXY: {
        label: 'ပရိုစီ URL',
        help: 'Telegram ကို ပိတ်ဆိုင်းထားသော ကွန်တက်များတွင်သာ လိုအပ်ပါသည်။'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ဘော့တိုက်',
        help: 'Discord Developer Portal တွင် အက်ပ်လီကေးရှင်းတစ်ခုဖန်တီးပြီး ဘော့ထည့်ကာ တိုက်ကို ကူးထည့်ပါ။'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော Discord အသုံးပြုသူ ID များ',
        help: 'အကြံပြုထားသည်။ ရှေးကျက်စဉ်ဖြင့် ဖော်ပြထားသော Discord အသုံးပြုသူ ID များ။'
      },
      SLACK_APP_TOKEN: {
        help: 'Socket Mode အတွက် လိုအပ်သော အက်ပ်အဆင့် တိုက်ကို သုံးပါ။',
        placeholder: 'Slack အက်ပ် တိုက်ကို ကူးထည့်ပါ',
        label: 'Slack အက်ပ် တိုက်ကန်'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော Slack အသုံးပြုသူ ID များ',
        help: 'အကြံပြုထားသည်။ Slack အသုံးပြုသူ ID များကို ကော်မာဖြင့် ချိတ်ထားပါ။'
      },
      MATTERMOST_URL: {
        label: 'ဆာဗာ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ဘော့တ် တိုက်'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော အသုံးပြုသူ ID များ',
        help: 'အကြံပြုထားသည်။ Mattermost အသုံးပြုသူ ID များကို ကော်မာဖြင့် ချိတ်ထားပါ။'
      },
      MATRIX_HOMESERVER: {
        label: 'ပင်မဆာဗာ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ဝင်ခွင့် တိုက်'
      },
      MATRIX_USER_ID: {
        label: 'ဘော့တ် အသုံးပြုသူ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော Matrix အသုံးပြုသူ ID များ',
        help: 'အကြံပြုထားသည်။ @user:server ပုံစံဖြင့် အသုံးပြုသူ ID များကို ကော်မာဖြင့် ချိတ်ထားပါ။'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ချိတ်ဆက်မှု URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'လည်ပတ်နေသော signal-cli REST ချိတ်ဆက်မှု၏ URL။'
      },
      SIGNAL_ACCOUNT: {
        label: 'ဖုန်းနံပါတ်',
        help: 'သင့် signal-cli လွတ်စ်ရှင်းနှင့် မှတ်ပြီးထားသော နံပါတ်။'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ပထမ်း၊ အားလုံး သို့မဟုတ် ပိတ်',
        help: 'ပထမ်း၊ အားလုံး သို့မဟုတ် ပိတ်'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord အသုံးပြုသူအားလုံးကို ခွင့်ပေးရန်',
        help: 'ဖွံ့ဖြို့လုပ်ရန်သာ။ true ဖြစ်လျှင် ခွင့်ပေးစာရင်းမရှိဘဲ ဘော့ကို မည်သူမျိုးလည်း DM ပို့နိုင်သည်။'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ပင်ရိယာ ID',
        help: 'ဘော့က အစောအတိုင်း မကြာမီ မက်ဆေဂျ်များ (cron ရလဒ်၊ သတိပေးချက်များ) ပို့သည့် ချန်း။'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ပင်ရိယာ အမည်',
        help: 'မှတ်တမ်းများနှင့် အခြေအနေ ရလဒ်တွင် ပင်ရိယာအတွက် ပြသထားမည့် အမည်။'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage အသုံးပြုသူအားလုံးကို ခွင့်ပေးရန်',
        help: 'true ဖြစ်လျှင် BlueBubbles ခွင့်ပေးစာရင်းကို ကျော်ရန်။'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost အသုံးပြုသူအားလုံးကို ခွင့်ပေးရန်'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ပင်ရိယာ ချန်း'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ အသုံးပြုသူအားလုံးကို ခွင့်ပေးရန်'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ပင်ရိယာ ချန်း',
        help: 'cron ဖြင့် ပို့ဆောင်ရန် ပုံမှန် ချန်း သို့မဟုတ် အုပ်စု။'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ပင်ရိယာ အမည်'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ဘော့ တိုက်ကန်',
        help: 'Slack အက်ပ်ကို ထည့်သွင်းပြီးနောက် OAuth & Permissions မှ ဘော့ တိုက်ကန်ကို သုံးပါ။',
        placeholder: 'Slack ဘော့ တိုက်ကန်ကို ကူးထည့်ပါ'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော Signal အသုံးပြုသူများ',
        help: 'အကြံပြုထားသည်။ ကော်မာဖြင့် ခွဲထားသော Signal အမှတ်အသားများ။'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp လွတ်စ်ရှင်းကို ဖွင့်ရန်',
        help: 'အောက်ရှိ ခလုတ်ဖြင့် အလိုအလျောက် သတ်မှတ်ပေးပါမည်။ လိုအပ်သည်ဟု မသိမှ မလှမ်းရန်။'
      },
      WHATSAPP_MODE: {
        label: 'လွတ်စ်ရှင်းမုဒ်'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ခွင့်ပြုထားသော WhatsApp အသုံးပြုသူများ',
        help: 'အကြံပြုထားသည်။ ကော်မာဖြင့် ခွဲထားသော ဖုန်းနံပါတ်များ သို့မဟုတ် WhatsApp IDs များ။'
      }
    },
    advanced: count => `အဆင့်မြင့် (${count})`,
    clearField: key => `${key} ကို ရှင်းလင်းရန်`,
    enableAria: name => `${name} ကို ဖွင့်ရန်`,
    disableAria: name => `${name} ပိတ်ရန်`,
    platformEnabled: name => `${name} ဖွင့်ထားသည်`,
    platformDisabled: name => `${name} ပိတ်ထားသည်`,
    setupSaved: name => `${name} ဆက်တင် သိမ်းဆည်းပြီးပါပြီ`,
    keyCleared: key => `${key} ရှင်းလင်းပြီးပါပြီ`,
    setupUpdated: name => `${name} ဆက်တင်ကို အပ်ဒိတ်လုပ်ပြီးပါပြီ။`,
    failedUpdate: name => `${name} ကို အပ်ဒိတ်လုပ်ရန် မအောင်မြင်ပါ။`,
    failedSave: name => `${name} ကို သိမ်းဆည်းရန် မအောင်မြင်ပါ။`,
    failedClear: key => `${key} ကို ရှင်းလင်းရန် မအောင်မြင်ပါ။`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ဝဘ်ချောင်းများ ရှာဖွေရန်...',
    loading: 'ဝဘ်ချောင်းများ ဖွင့်နေသည်...',
    loadFailed: 'ဝဘ်ချောင်းများကို မဖွင့်နိုင်ခဲ့ပါ',
    hint: 'လက်ခံသူ စတင်အလုပ်လုပ်ပြီးနောက် အကျုသီပြောင်းလဲမှုများကို ချက်ချင်း ပြန်ဖတ်ပေးပါမည်။ ပိတ်ထားသော အကျုသီများက ဝင်ရောက်လာသော ဖြစ်ပွားမှုများကို ငြင်းပယ်ပါမည်။',
    empty: 'ဝဘ်ချောင်း အကျုသီများ မရှိသေးပါ။',
    disabledTitle: 'ဝဘ်ချောင်း လက်ခံသူ ပိတ်ထားသည်',
    disabledBody:
      'ဝဘ်ချောင်းများသည် သီးသန့် ဂိတ်ဝေးပလက်ဖောမ်းများ ဖြစ်ကြသည်။ ဝင်ရောက်လာသော HTTP ဖြစ်ပွားမှုများကို လက်ခံရန် ဤနေရာတွင် ဖွင့်ပါ။ အကျုသီတစ်ခုက Telegram၊ Discord၊ Slack သို့မဟုတ် ကျန်ခေတ်ပိတ်တစ်ခုသို့ ပေးပို့သည့်အခါသာ ခေတ်ပိတ်များ လိုအပ်ပါမည်။',
    enable: 'ဝဘ်ချောင်းများကို ဖွင့်ရန်',
    enabling: 'ဖွင့်နေသည်...',
    enableRow: 'ဖွင့်ရန်',
    disableRow: 'ပိတ်ရန်',
    delete: 'ဖျက်ရန်',
    fieldDescription: 'ဖော်ပြချက်',
    fieldDescriptionPlaceholder: 'ဤ ဝက်ခ်လုပ် ဘာလုပ်သနည်း (ရွေးချယ်ခြင်းမလို)',
    fieldEvents: 'ဖြစ်ပါသည့်အချက်များ',
    fieldEventsPlaceholder: 'ကိုက်တင်ထားသည် (အားလုံးအတွက် ဗလာထားရန်)',
    fieldSkills: 'ကျွမ်းစာများ',
    fieldSkillsPlaceholder: 'ကိုက်တင်ထားသော ကျွမ်းစာအမည်များ (ရွေးချယ်ခြင်းမလို)',
    fieldDeliver: 'ပို့ဆောင်ရန်',
    fieldDeliverOnly: 'ပို့ဆောင်မည့် ပိုဒေတာကိုသာ',
    fieldPrompt: 'ညွှန်ကား',
    fieldPromptPlaceholder: 'ဤ ဝက်ခ်လုပ် အလုပ်ဖြစ်သည့်အခါ အက်ဂျင့်အတွက် ညွှန်ကားများ (ရွေးချယ်ခြင်းမလို)',
    nameRequired: 'အမည်ထည့်ရန်လိုသည်',
    create: 'ဖန်တီးရန်',
    creating: 'ဖန်တီးနေသည်...',
    created: 'ဖန်တီးပြီးသား',
    copy: 'ကူးယူရန်',
    deliverOptions: {
      log: 'မှတ်တမ်း',
      email: 'အီးမေးလ်',
      github_comment: 'GitHub မှတိုင်းချက်',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    deleting: 'ဖျက်နေသည်...',
    deleted: 'ဝဲဗှုက် ဖျက်ပြီးပါပြီ',
    deleteTitle: 'ဝဲဗှုက် ဖျက်ရန်',
    deleteDescPrefix: 'ဤသည်ကို အပြီတ်အောင် ဖယ်ရှားပါမည်',
    deleteDescSuffix: '။ ဤသည်ကို နောက်ပိုင်း ပြန်လည်မပြုနိုင်ပါ။',
    newSubscription: 'သတ်မှတ်မှုအသစ်',
    restarting: 'ဂိတ်ဝေ ပြန်စတင်နေသည်...',
    restartNeeded: 'ဝဲဗှုက်များ ဖွင့်ထားသော်လည်း လက်ခံသူ အွန်လိုင်လာရန် ဂိတ်ဝေကို ပြန်စတင်ရန် လိုအပ်ပါသေးသည်။',
    restartGateway: 'ဂိတ်ဝေ ပြန်စတင်ရန်',
    restartingGateway: 'ပြန်စတင်နေသည်...',
    enabledRestarting: 'ဝဲဗှုက်များ ဖွင့်ထားပြီး ဂိတ်ဝေ ပြန်စတင်နေသည်...',
    all: '(အားလုံး)',
    deliverOnly: 'သာ ပေးပို့ရန်',
    createdTitle: 'သတ်မှတ်မှု ဖန်တီးပြီးပါပြီ',
    createdSecretHint: 'လျှပ်စလိုင်ကို ယခု ကူးယူပါ — တစ်ခါတလေသာ ပြသမည်။',
    webhookUrl: 'ဝဲဗှုက် URL',
    secretOnce: 'လျှပ်စလိုင် (တစ်ခါတလေသာ ပြသမည်)',
    done: 'ပြီးပါပြီ',
    fieldName: 'အမည်',
    fieldNamePlaceholder: 'ဥပမာ - github-push',
    subscriptions: (count: number) => `စာရင်းသွင်းမှုများ (${count})`,
    enabled: (name: string) => `ဖွင့်ထားသည်: "${name}"`,
    disabled: (name: string) => `ပိတ်ထားသည်: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ကို ဖျက်ရန် မအောင်မြင်ပါ။`,
    toggleFailed: (name: string) => `"${name}" ကို အပ်ဒိတ်လုပ်ရန် မအောင်မြင်ပါ`,
    restartFailed: (detail: string) => `ဂိတ်ဝေး ပြန်လည်စတင်ခြင်း မအောင်မြင်ပါ${detail}`,
    createFailed: (detail: string) => `ဖန်တီးရန် မအောင်မြင်ပါ: ${detail}`
  },
  profiles: {
    close: 'ပရိုဖိုင်များကို ပိတ်ပါ',
    nameHint:
      'အင်္ဂလိပ်စာလုံးအောက်ခေါင်း၊ နံပါတ်များ၊ သင်္ကေတများနှင့် အောက်မျက်စိနှင့် ဖြစ်သင့်သည်။ စာလုံးသို့မဟုတ် နံပါတ်ဖြင့် စတင်ရမည်။',
    title: 'ပရိုဖိုင်များ',
    search: 'ပရိုဖိုင်များရှာဖွေပါ...',
    loading: 'ပရိုဖိုင်များကို ဖွင့်နေသည်...',
    newProfile: 'ပရိုဖိုင်အသစ်',
    allProfiles: 'ပရိုဖိုင်အားလုံး',
    showAllProfiles: 'ပရိုဖိုင်အားလုံးကို ပြပါ',
    manageProfiles: 'ပရိုဖိုင်များကို စီမံရှုပါ…',
    color: 'အရောင်…',
    autoColor: 'အလိုအလျောက်',
    noProfiles: 'ပရိုဖိုင်များ မရှိသေးပါ။',
    selectPrompt: 'အသေးစိတ်ကို ကြည့်ရန် ပရိုဖိုင်တစ်ခုကို ရွေးပါ။',
    refresh: 'ပရိုဖိုင်များကို ပြန်ဖတ်ပါ',
    refreshing: 'ပရိုဖိုင်များကို ပြန်ဖတ်နေသည်',
    default: 'မူလည်း',
    env: 'ပတ်ဝန်းကား',
    defaultBadge: 'မူလည်း',
    rename: 'အမည်ပြောင်းပါ',
    renameMenu: 'အမည်ပြောင်းရန်…',
    editSoul: 'SOUL.md ကို တည်းဖြတ်ရန်…',
    copySetup: 'setup ကို ကူးယူရန်',
    copying: 'ကူးယူနေသည်...',
    modelLabel: 'မော်ဒယ်',
    skillsLabel: 'ကျွမ်းကျင်မှုများ',
    notSet: 'သတ်မှတ်မထားရှိ',
    soulDesc: 'ဤပရိုဖိုင်ထဲတွင် စနစ်ပရိုမပ္ပတ်နှင့် မယ်ရှင်သား ညွှန်ကြားချက်များ ပါဝင်သည်။',
    soulOptional: 'ရွေးချယ်စရာ',
    soulPlaceholderCloned: 'ကော်ပီလုပ်ပြီး',
    soulPlaceholderEmpty: 'ဗလာ',
    unsavedChanges: 'မသိမ်းဆည်းထားသော ပြောင်းလဲမှုများ',
    loadingSoul: 'SOUL.md ကို ဖတ်နေသည်...',
    emptySoul: 'SOUL.md ဗလာဖြစ်နေသည် — မယ်ရှင်သားကို စတင်ရေးရန်...',
    saving: 'သိမ်းဆည်းနေသည်...',
    saveSoul: 'SOUL.md ကို သိမ်းဆည်းရန်',
    deleteTitle: 'ပရိုဖိုင်ကို ဖျက်မလား?',
    deleteDescPrefix: 'ဤနည်းဖြင့်',
    deleteDescMid: 'ကို ဖျက်ပြီး ၎င်း၏',
    deleteDescSuffix: 'မြို့တွဲကို ဖျက်မည်။ ဤလုပ်ဆောင်ခြင်းကို နောက်ပြန် မပြုနိုင်ပါ။',
    deleting: 'ဖျက်နေသည်...',
    createDesc:
      'ပရိုဖိုင်များသည် အချင်းချင်းကိုယ်ပိုင် OpenAmer ပတ်ဝန်းကျင်များဖြစ်ပြီး config၊ skills နှင့် SOUL.md တို့ကို သီးခြားစီမံကိုင်ထားသည်။',
    nameLabel: 'အမည်',
    cloneFrom: 'မှတ်တောက်မှကူးထုတ်ရန်',
    cloneFromNone: 'မရှိ (ဗလက်ကင်း)',
    cloneFromDesc: 'ရွေးချယ်ထားသော ရင်းမြစ်ပရိုဖိုင်မှ config၊ skills နှင့် SOUL.md တို့ကို ကူးထုတ်သည်။',
    cloneFromDefault: 'မူလပရိုဖိုင်မှ ကူးထုတ်ရန်',
    cloneFromDefaultDesc: 'သင့်မူလပရိုဖိုင်မှ config၊ skills နှင့် SOUL.md တို့ကို ကူးထုတ်သည်။',
    nameRequired: 'အမည်ထည့်ရန် လိုအပ်သည်။',
    creating: 'ဖန်တီးနေသည်...',
    createAction: 'ပရိုဖိုင်ဖန်တီးရန်',
    renameTitle: 'ပရိုဖိုင်အမည်ပြောင်းရန်',
    renameDescPrefix: 'အမည်ပြောင်းခြင်းသည် ပရိုဖိုင်ဖိုင်တွဲနှင့်',
    renameDescSuffix: '.',
    newNameLabel: 'အမည်အသစ်',
    renaming: 'အမည်ပြောင်းနေသည်...',
    created: 'ပရိုဖိုင်ဖန်တီးပြီး',
    renamed: 'ပရိုဖိုင်အမည်ပြောင်းပြီး',
    deleted: 'ပရိုဖိုင်ဖျက်ပြီး',
    setupCopied: 'စီမံကိုင်မှုအမိန့်ကို ကူးထုတ်ပြီး',
    soulSaved: 'SOUL.md ကို သိမ်းဆည်းပြီးပါပြီ',
    failedLoad: 'ပရိုဖိုင်များ မဖွင့်နိုင်ခဲ့ပါ',
    failedDelete: 'ပရိုဖိုင်ကို မဖျက်နိုင်ခဲ့ပါ',
    failedCopy: 'သတ်မှတ်မှု ကူးပြောင်းခြင်း မအောင်မြင်ခဲ့ပါ',
    failedLoadSoul: 'SOUL.md ကို မဖွင့်နိုင်ခဲ့ပါ',
    failedSaveSoul: 'SOUL.md ကို မသိမ်းဆည်းနိုင်ခဲ့ပါ',
    failedCreate: 'ပရိုဖိုင်ကို မဖန်တီးနိုင်ခဲ့ပါ',
    failedRename: 'ပရိုဖိုင်အမည်ကို မပြောင်းနိုင်ခဲ့ပါ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} သို့ ပြောင်းရန်`,
    actionsFor: name => `${name} အတွက် လုပ်ဆောင်ချက်များ`,
    colorFor: name => `${name} အတွက် အရောင်`,
    setColor: color => `အရောင် သတ်မှတ်ရန် ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ဤပရိုဖိုင်အတွက် စနစ်ပရော့ပ် / ပင်ကိုယ်ပုံစံ။
မူလ ${mode} တန်ဖိုးကို ထားရှိရန် ကွက်လပ်ထားပါ။`,
    invalidName: hint => `အမည် မမှန်ကန်ပါ။ ${hint}`
  },
  cron: {
    close: 'ကရန်ပိတ်ရန်',
    title: 'အချိန်ဇယားအလုပ်များ',
    search: 'ကရန်အလုပ်များ ရှာဖွေရန်...',
    loading: 'ကရန်အလုပ်များ ဖွင့်နေသည်...',
    states: {
      enabled: 'ဖွင့်ထားသည်',
      scheduled: 'အချိန်ဇယားရှိသည်',
      running: 'လုပ်ဆောင်နေသည်',
      paused: 'ခဏရပ်ထားသည်',
      disabled: 'ပိတ်ထားသည်',
      error: 'အမှား',
      completed: 'ပြီးဆုံးသည်'
    },
    deliveryLabels: {
      local: 'ဤဒက်စ်တုပ်',
      email: 'အီးမေးလ်',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'နေ့စဉ်',
      weekdays: 'အပတ်ရက်များ',
      weekly: 'အပတ်တိုင်း',
      monthly: 'လတိုင်း',
      hourly: 'နာရီတိုင်း',
      'every-15-minutes': 'မိနစ် 15 ခုတိုင်း',
      custom: 'စိတ်ကြိုက်'
    },
    scheduleHints: {
      daily: 'နေ့တိုင်း နံနက် ၉:၀၀ တွင်',
      weekdays: 'တနင်္လာမှ သောကြာ နံနက် ၉:၀၀ တွင်',
      weekly: 'တနင်္လာနေ့တိုင်း နံနက် ၉:၀၀ တွင်',
      monthly: 'လတိုင်း၏ ပထမဆုံးနေ့ နံနက် ၉:၀၀ တွင်',
      hourly: 'နာရီတိုင်း၏ အစောပိုင်းတွင်',
      'every-15-minutes': 'မိနစ် 15 ခုတိုင်း',
      custom: 'Cron အသုံးအနှုန်း သို့မဟုတ် သဘာဝအသုံးအနှုန်း'
    },
    days: {
      '0': 'တနင်္ဂနွေ',
      '1': 'တနင်္လာ',
      '2': 'အင်္ဂါ',
      '3': 'ဗုဒ္ဓဟူး',
      '4': 'ကြာသပတေး',
      '5': 'သောကြာ',
      '6': 'စနေ',
      '7': 'တနင်္ဂနွေ'
    },
    topOfHour: 'နာရီတိုင်းတိုင်း အပေါ်ဆုံးတွင်',
    newCron: 'ခရန်အသစ်',
    emptyDescNew:
      'ခရန်ဖော်ပြချက်အတိုင်း ပြေးဆောင်ရန် ပြဇာတ်ကို ရက်စွဲချိန်တင်ပါ။ OpenAmer က လုပ်ဆောင်ပေးပြီး ရလဒ်များကို သင့်ရွေးချယ်ထားသည့်နေရာသို့ ပေးပို့ပါမည်။',
    emptyDescSearch: 'ပိုမိုကျယ်ပြန့်သော ရှာဖွေမှုကို စမ်းပါ။',
    emptyTitleNew: 'ရက်စွဲချိန်တင်ထားသော အလုပ်များ မရှိသေးပါ',
    emptyTitleSearch: 'မတူညီမှုများ မရှိပါ',
    last: 'နောက်ဆုံး−',
    next: 'နောက်တွင်−',
    noRuns: 'လုပ်ဆောင်မှုများ မရှိသေးပါ',
    manage: 'စီမံပါ',
    showRuns: 'လုပ်ဆောင်မှုများကို ပြပါ',
    hideRuns: 'လုပ်ဆောင်မှုများကို ဖျောက်ပါ',
    runHistory: 'လုပ်ဆောင်မှုမှတ်တမ်း',
    actionsTitle: 'ခရန်အလုပ် လုပ်ဆောင်ခြင်းများ',
    resume: 'အချိန်ဇယားကို ပြန်လည်လုပ်ဆောင်ရန်',
    pause: 'အချိန်ဇယားကို ခဏရပ်ရန်',
    resumeTitle: 'ပြန်လည်လုပ်ဆောင်ရန်',
    pauseTitle: 'ခဏရပ်ရန်',
    triggerNow: 'ယခု စတင်ရန်',
    edit: 'အချိန်ဇယား တည်းဖြတ်ရန်',
    deleteTitle: 'အချိန်ဇယားအလုပ်ကို ဖျက်မည်လား?',
    deleteDescPrefix: 'ဤသည်ဖြင့်',
    deleteDescSuffix: 'ကို အမြဲတမြဲ ဖျက်ပါမည်။ ၎င်းသည် ချက်ချင်း ရပ်တန့်သွားပါမည်။',
    deleting: 'ဖျက်နေသည်...',
    resumed: 'အချိန်ဇယား ပြန်လည်လုပ်ဆောင်ပါသည်',
    paused: 'အချိန်ဇယား ခဏရပ်ပါသည်',
    triggered: 'အချိန်ဇယား စတင်ပါသည်',
    deleted: 'အချိန်ဇယား ဖျက်ပြီးပါပြီ',
    created: 'အချိန်ဇယား ဖန်တီးပြီးပါပြီ',
    updated: 'အချိန်ဇယား ပြောင်းလဲပြီးပါပြီ',
    failedLoad: 'အချိန်ဇယားအလုပ်များ ဖတ်နိုင်ခြင်း မအောင်မြင်ပါ',
    failedUpdate: 'အချိန်ဇယားအလုပ် မွမ်းမံခြင်း မအောင်မြင်ပါ',
    failedTrigger: 'အချိန်ဇယားအလုပ် စတင်ခြင်း မအောင်မြင်ပါ',
    failedDelete: 'အချိန်ဇယားအလုပ် ဖျက်ခြင်း မအောင်မြင်ပါ',
    failedSave: 'cron job ကို သိမ်းဆည်း၍ မအောင်မြင်ပါ',
    editTitle: 'cron job ကို တည်းဖြတ်ရန်',
    createTitle: 'cron job အသစ်',
    editDesc:
      'အချိန်စီစဉ်၊ သတိပေးချက် သို့မဟုတ် ပို့ဆောင်ရမည့်နေရာကို ပြောင်းလဲပါ။ ပြောင်းလဲမှုများကို နောက်တစ်ကြိမ် လုပ်ဆောင်ချိန်တွင် အသက်သွင်းမည်။',
    createDesc:
      'သတိပေးချက်တစ်ခုကို အလိုအလျောက် လုပ်ဆောင်ရန် အချိန်စီစဉ်ပေးပါ။ cron ဖွဲ့စည်းပုံ သို့မဟုတ် “မိနစ်ပိုင်းတိုင်း” ကဲ့သို့သော စာသားသုံးပါ။',
    nameLabel: 'အမည်',
    namePlaceholder: 'မနက်စောစာစီစဉ်',
    promptLabel: 'သတိပေးချက်',
    promptPlaceholder: 'ကျွန်ုပ်၏ မဖတ်ရသေးသော Slack thread များကို အကျဉ်းချုပ်ပြီး ထိပ်ဆုံး ၅ ခုကို အီးမေးလ်ပို့ပါ...',
    frequencyLabel: 'အကြိမ်ပိုင်း',
    deliverLabel: 'ပို့ဆောင်ရမည့်နေရာ',
    deliverNeedsHomeChannel: 'ဦးစွာ home channel တစ်ခု သတ်မှတ်ပါ',
    modelLabel: 'မော်ဒယ်',
    modelDefault: 'မူလအတိုင်း (ကမ္ဘာ့အတွင်း မော်ဒယ်)',
    customScheduleLabel: 'စိတ်ကြိုက်အချိန်စီစဉ်',
    customPlaceholder: '0 9 * * * သို့မဟုတ် အပတ်ထက်ရက် နံနက် ၉ နာရီ',
    customHint: 'Cron ဖွဲ့စည်းပုံ သို့မဟုတ် “နာရီတိုင်း” သို့မဟုတ် “အပတ်ထက်ရက် နံနက် ၉ နာရီ” ကဲ့သို့သော စာသားများ။',
    optional: 'ရွေးချယ်တင်နိုင်သည်',
    promptRequired: 'သတိပေးချက် လိုအပ်ပါသည်။',
    promptScheduleRequired: 'သတိပေးချက်နှင့် အချိန်စီစဉ် လိုအပ်ပါသည်။',
    scheduleRequired: 'အချိန်ဇယား ကို ထည့်ရန်လိုအပ်သည်။',
    scriptOnlyEditHint: 'စက်ရင်းသာ အလုပ် (AI prompt မရှိ)။ အလုပ် id:',
    saveChanges: 'ပြောင်းလဲမှုများကို သိမ်းဆည်းရန်',
    createAction: 'cron ဖန်တီးရန်',
    tabs: {
      jobs: 'အလုပ်များ',
      blueprints: 'ပုံစံများ'
    },
    blueprints: {
      tab: 'ပုံစံများ',
      startFrom: 'မည်မှာမှ စတင်ရန်',
      custom: 'စိတ်ကြိုက်',
      subtitle: 'အသင့်ပြုထားသော အလိုအလျောက်စနစ်များ',
      dialogDesc: 'အသေးစိတ်များကို ဖြည့်ပြီး အချိန်ဇယား သတ်မှတ်ရန်။',
      scheduleIt: 'အချိန်ဇယား သတ်မှတ်ရန်',
      scheduling: 'အချိန်ဇယား ချမှတ်နေသည်...',
      scheduled: 'ပုံစံကို အချိန်ဇယား သတ်မှတ်ပြီး',
      loading: 'ပုံစံများ ဖွင့်နေသည်...',
      failedLoad: 'ပုံစံများ မဖွင့်နိုင်ခဲ့ပါ',
      emptyTitle: 'ပုံစံများ မရှိပါ',
      emptyDesc: 'ဤ backend တွင် အလိုအလျောက်စနစ် ပုံစံများ မရှိပါ။'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ရက် ${value}`,
    everyDayAt: time => `နေ့တိုင်း ${time} တွင်`,
    weekdaysAt: time => `အလုပ်ရက် ${time} တွင်`,
    everyDayOfWeekAt: (day, time) => `${day} တိုင်း ${time} တွင်`,
    monthlyOnDayAt: (dayOfMonth, time) => `လစဉ် ရက် ${dayOfMonth} ${time} တွင်`,
    everyHourAt: minute => `နာရီတိုင်း :${minute} တွင်`,
    actionsFor: title => `${title} အတွက် လုပ်ဆောင်ချက်များ`,
    runOk: 'အိုကေ',
    runFailed: 'မအောင်မြင်ပါ'
  },
  artifacts: {
    search: 'အနုပ်အရာများကို ရှာဖွေရန်...',
    refresh: 'အနုပ်အရာများကို ပြန်ဖတ်ရန်',
    refreshing: 'အနုပ်ချုပ်များ ပြန်လည်ဖတ်နေသည်',
    indexing: 'မကြာမီကာလ အသုံးပြုမှု အနုပ်ချုပ်များကို မှတ်ပုံတင်နေသည်',
    tabAll: 'အားလုံး',
    tabImages: 'ပုံများ',
    tabFiles: 'ဖိုင်များ',
    tabLinks: 'လင့်များ',
    noArtifactsTitle: 'အနုပ်ချုပ်များ မတွေ့ပါ',
    noArtifactsDesc: 'အသုံးပြုမှုများတွင် ပုံများနှင့် ဖိုင်ရလဒ်များ ထုတ်လုပ်သည့်အခါ ဤနေရာတွင် ပေါ်လာပါမည်။',
    failedLoad: 'အနုပ်ချုပ်များ ဖတ်၍ မရပါ',
    openFailed: 'မဖွင့်နိုင်ပါ',
    itemsImage: 'ပုံများ',
    itemsLink: 'လင့်များ',
    itemsFile: 'ဖိုင်များ',
    itemsGeneric: 'ပစ္စည်းများ',
    zero: '၀',
    colTitleLink: 'လင့်ခေါင်းစဉ်',
    colTitleFile: 'အမည်',
    colTitleDefault: 'ခေါင်းစဉ် / အမည်',
    colLocationLink: 'URL',
    colLocationFile: 'လမ်းကြောင်း',
    colLocationDefault: 'တည်နှစ်ချက်',
    colSession: 'အစ်ကား',
    kindImage: 'ပုံ',
    kindFile: 'ဖိုင်',
    kindLink: 'လင့်',
    chat: 'စကားဝိုင်း',
    copyUrl: 'URL ကိုယ်ပိုင်ရန်',
    copyPath: 'လမ်းကြောင်းကိုယ်ပိုင်ရန်',
    rangeOf: (start, end, total) => `${start}-${end} အနက် ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} စာမျက်နှာ ${page} သို့ သွား`
  },
  sidebar: {
    nav: {
      'new-session': 'အစ်ကားအသစ်',
      skills: 'စွမ်းဆောင်ရည်များ',
      messaging: 'မက်ဆေ့ဂျင်း',
      artifacts: 'ရလဒ်ဖိုင်များ'
    },
    searchAria: 'အစ်ကားများရှာဖွေရန်',
    searchPlaceholder: 'အစ်ကားများရှာဖွေရန်…',
    clearSearch: 'ရှာဖွေမှု ရှင်းလင်းရန်',
    results: 'ရလဒ်များ',
    pinned: 'ကိုယ်ပိုင်ချည်ထားသည်',
    sessions: 'အစ်ကားများ',
    cronJobs: 'အချိန်ပေးအလုပ်များ',
    groupAriaGrouped: 'အစ်ကားများကို စာရင်းတစ်ခုအတည်အဖြစ် ပြရန်',
    groupAriaUngrouped: 'အလုပ်ငန်းခွဲအလိုက် အသုံးပြုမှုများ စီစဉ်ရှားပါ',
    showProjects: 'စီမံကိန်းများ ပြပါ',
    showSessions: 'အသုံးပြုမှုများ ပြပါ',
    groupTitleGrouped: 'အသုံးပြုမှုများ အစီအစဉ်မှ ဖယ်ရှားပါ',
    groupTitleUngrouped: 'အလုပ်ငန်းခွဲအလိုက် စီစဉ်ရှားပါ',
    allPinned: 'ဤအားလုံး ချည်နှောင်ထားပါသည်။ ခိုကာတိုင်းကို မှတ်တမ်းများတွင် ပြသရန် ချည်နှောင်ဖြေပါ။',
    shiftClickHint: 'ချည်နှောင်ရန် Shift-click ကို နှိပ်ပါ',
    noWorkspace: 'အလုပ်ငန်းခွဲ မရှိပါ',
    noProject: 'စီမံကိန်း မရှိပါ',
    projectEmpty: 'အသုံးပြုမှုများ မရှိသေးပါ',
    noSessions: 'အသုံးပြုမှုများ မရှိသေးပါ',
    projects: {
      sectionLabel: 'စီမံကိန်းများ',
      newButton: 'စီမံကိန်းအသစ်',
      createTitle: 'စီမံကိန်းအသစ်',
      createDesc: 'အလုပ်ငန်းခွဲအမည် ပေးပြီး ဖိုင်တွဲတစ်ခုများ ထည့်ပါ။',
      renameTitle: 'စီမံကိန်းအမည် ပြောင်းပါ',
      addFolderTitle: 'ဖိုင်တွဲ ထည့်ပါ',
      namePlaceholder: 'ဥပမာ - Skunkworks',
      foldersLabel: 'ဖိုင်တွဲများ',
      ideaLabel: 'အကြောင်းအရာ',
      ideaPlaceholder: 'ဒီပရောဂျ်အကြောင်းမည်လိုနေသနဲ့? (IDEA.md တွင် သိမ်းဆည်းထားသည်)',
      ideaGenerate: 'အကြံဉာဏ် ထုတ်လုပ်ပါ',
      ideaGenerating: 'ထုတ်လုပ်နေသည်…',
      ideaShuffle: 'ပုံစံများ ရောနှင့်ပေးပါ',
      noFolders: 'ဖိုင်တွဲ မသွင်းရသေးပါ။',
      addFolder: 'ဖိုင်တွဲ ထည့်ပါ',
      primaryBadge: 'အဓိက',
      removeFolder: 'ဖယ်ရှားပါ',
      create: 'ဖန်တီးပါ',
      menu: 'ပရောဂျ် လုပ်ဆောင်ချက်များ',
      menuRename: 'အမည်ပြောင်းပါ',
      menuAppearance: 'အပြင်အဆင်ပုံစံ',
      noColor: 'အရောင်မရှိပါ',
      menuAddFolder: 'ဖိုင်တွဲ ထည့်ပါ',
      menuSetActive: 'အသုံးပြုရန် သတ်မှတ်ပါ',
      menuDelete: 'ဖျက်ပါ',
      reveal: 'ဖိုင်တွဲတွင် ပြသပါ',
      copyPath: 'လမ်းကြောင်း ကူးယူပါ',
      removeFromSidebar: 'ဘယ်ဘက်ခေတ်မှုမှ ဖယ်ရှားပါ',
      createFailed: 'ပရောဂျ် မဖန်တီးနိုင်ပါ',
      staleBackend:
        'OpenAmer နောက်ကွယ်ကို စီမံကိန်းများဖန်တီးနိုင်ရန် ပြင်ဆင်ပါ — သင့် နောက်ကွယ်သည် ဤ desktop အက်ပ်ထက် နောက်ကျက်နေသည် (ဆက်တင်မှုများ → နောက်ကွယ်)',
      deleteConfirm:
        'သိမ်းထားသော စီမံကိန်းကို OpenAmer မှ ဖယ်ရှားပါမည်။ ဖိုင်များ၊ git repos နှင့် worktrees များကို မထိခိုက်ပါ။',
      startWork: 'အသစ် worktree',
      newWorktreeTitle: 'အသစ် worktree',
      newWorktreeDesc: 'ဤ worktree အတွက် branch အမည်ပေးပါ။',
      branchPlaceholder: 'ဥပမာ - my-feature',
      baseBranchPlaceholder: 'Branch များရှာပါ…',
      baseBranchNone: 'Branch များ မတွေ့ပါ',
      startWorkFailed: 'Worktree ကို မဖန်တီးနိုင်ပါ',
      convertBranch: 'Branch ကို ပြောင်းလဲပါ…',
      convertBranchTitle: 'Branch ကို ပြောင်းလဲရန်',
      convertBranchDesc: 'Checked-out branch များကို ဖွင့်ပါ သို့မဟုတ် လွတ်သော branch အတွက် worktree ဖန်တီးပါ။',
      convertBranchPlaceholder: 'Branch များရှာပါ…',
      convertBranchInstead: 'ရှိပြီးသော branch ကို ပြောင်းလဲပါ',
      branchOpenExisting: 'ဖွင့်ပါ',
      branchSwitchHome: 'ပင်မကို ပြောင်းပါ',
      branchCreateWorktree: 'အသစ် worktree',
      branchesLoading: 'Branch များကို ဖတ်နေသည်…',
      noBranches: 'Branch များ မတွေ့ပါ',
      removeWorktree: 'Worktree ကို ဖယ်ရှားပါ',
      removeWorktreeFailed: 'အလုပ်စောင်ကို မဖျက်နိုင်ခဲ့ပါ (မသိမ်းဆည်းထားသော ပြောင်းလဲမှုများ ရှိသလား?)',
      removeWorktreeConfirm:
        'အဲဒါကို git မှ ဖယ်ရှာပါ (အလုပ်စောင် နိုင်ခွဲကို ဖျက်မည်; အခက်ကူး အတည်နေမည်), ဒီကဇာမှာ လမ်းကြောင်းကို ဖုံးပြီး အလုပ်စောင်ကို ဒစ်ခ်ထဲတွင် ထားခဲ့ပါ။',
      removeWorktreeDirty:
        'ဤအလုပ်စောင်တွင် မသိမ်းဆည်းထားသော ပြောင်းလဲမှုများ ရှိနေသည်။ အချင်းဖျက်ပါ (ပြောင်းလဲမှုများကို ပစ်ပျိုးမည်), ဒီကဇာမှာ လမ်းကြောင်းကို ဖုံးပြီး ဒစ်ခ်ထဲတွင် ထားခဲ့ပါ။',
      forceRemove: 'အချင်းဖျက်မည်',
      back: 'စီမံကိုးအားလုံး',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ဖွင့်`,
      reorder: label => `${label} ပြန်စီ`,
      toggle: label => `${label} ဆက်ရှင်များ ဖွင့်/ပိတ်`
    },
    loading: 'ဖွင့်နေသည်…',
    loadMore: 'နောက်ထပ်ဖွင့်မည်',
    row: {
      pin: 'တွဲပါ',
      unpin: 'တွဲခွာပါ',
      copyId: 'ID ကို ကူးယူပါ',
      export: 'တင်ပိုးပါ',
      branchFrom: 'အခက်ကူး',
      rename: 'အမည်ပြောင်းပါ',
      archive: 'ဖိုက်သိုမ်းပါ',
      newWindow: 'လေးတက်အသစ်',
      hideTabBar: 'တက်ဘားဘားကို ဖုံးပါ',
      openInNewTab: 'အသစ်တက်ဘားတွင် ဖွင့်ပါ',
      openInSplit: 'နှစ်ပိုင်းတွင် ဖွင့်ပါ',
      copyIdFailed: 'အစည်းကောင် ID ကို ကူးယူမထုတ်နိုင်ခဲ့ပါ',
      sessionActions: 'အစည်းကောင် လုပ်ဆောင်ချက်များ',
      sessionRunning: 'စကားဝန် လုပ်ဆောင်နေသည်',
      needsInput: 'သင့်အမြင်အား လိုအပ်သည်',
      waitingForAnswer: 'သင့်အဖြေကို စောင့်နေသည်',
      finishedUnread: 'ပြီးပါပြီ — မဖတ်ရသေး',
      backgroundRunning: 'နောက်ကွယ်အလုပ် လုပ်ဆောင်နေသည်',
      renamed: 'အမည်ပြောင်းပြီးပါပြီ',
      renameFailed: 'အမည်ပြောင်း၍ မအောင်မြင်ပါ',
      renameTitle: 'စကားဝန်ကို အမည်ပြောင်းရန်',
      renameDesc: 'ဤစကားဝန်ကို မှတ်သားရလွယ်သော အမည်ပေးပါ။ ရှင်းလင်းအောင် ဗလာထားပါ။',
      untitledPlaceholder: 'အမည်မရှိ စကားဝန်',
      ageNow: 'ယခုအချိန်',
      ageDay: 'ရက်',
      ageHour: 'နာရီ',
      ageMin: 'မိနစ်',
      actionsFor: title => `${title} အတွက် လုပ်ဆောင်ချက်များ`,
      handoffOrigin: platform => `${platform} ထံမှ လွှဲပြောင်းထားသည်`,
      ownedByProfile: profile => `ပရိုဖိုင်: ${profile}`,
      untitledChat: id => `${id} နှင့် ချတ်`
    },
    dateDivider: {
      today: 'ယနေ့ အထက်တွင်',
      yesterday: 'မနက်ဖြန်',
      thisWeek: 'ဤအပတ် အထက်တွင်',
      lastWeek: 'ပြီးခဲ့သောအပတ်',
      thisMonth: 'ဤလ အထက်တွင်'
    },
    noMatch: query => `“${query}” နှင့် ကိုက်ညီသော ဆက်ရှင်များ မရှိပါ။`,
    newSessionIn: label => `${label} တွင် ဆက်ရှင်အသစ်`,
    showMoreIn: (count, label) => `${count} ကို ${label} တွင် ပိုပြပါ`,
    loadCount: step => `နောက်ထပ် ${step} ခု ဖွင့်ရန်`
  },
  composer: {
    message: 'မက်ဆေဇာဘိုတ်',
    placeholderStarting: 'OpenAmer စတင်နေသည်...',
    placeholderReconnecting: 'OpenAmer နှင့် ပြန်လည်ချိတ်ဆက်နေသည်…',
    placeholderFollowUp: 'နောက်ဆက်တွယ်စာ ပို့ရန်',
    startVoice: 'အသံစကားပြောမှု စတင်ရန်',
    queueMessage: 'မက်ဆေ့ဂျ်ထဲထည့်ရန်',
    steer: 'လက်ရှိလုပ်ဆောင်မှုကို ဦးညွှတ်ရန်',
    stop: 'ရပ်ရန်',
    send: 'ပို့ရန်',
    speaking: 'စကားပြောနေသည်',
    transcribing: 'စာရိုက်ယူနေသည်',
    thinking: 'စဉ်းစားနေသည်',
    muted: 'အသံပိတ်ထားသည်',
    listening: 'နေထိုင်နေသည်',
    muteMic: 'မိုက်ရောက်အသံပိတ်ရန်',
    unmuteMic: 'မိုက်ရောက်အသံဖွင့်ရန်',
    stopListening: 'နေထိုင်ခြင်းရပ်ပြီး ပို့ရန်',
    stopShort: 'ရပ်ရန်',
    endConversation: 'အသံစကားပြောမှု အဆုံးရှုံးရန်',
    endShort: 'အဆုံးရှုံးရန်',
    stopDictation: 'ရက်တင်ခြင်း ရပ်ရန်',
    transcribingDictation: 'စကားတင်ခြင်းကို ရေးသားခြင်း',
    voiceDictation: 'အသံစကားတင်ခြင်း',
    speakReplies: 'ပြန်စာများကို အသံဖတ်ပါ',
    stopSpeakingReplies: 'အသံဖတ်ခြင်းကို ရပ်ပါ',
    lookupLoading: 'ရှာဖွေနေသည်…',
    lookupNoMatches: 'မတူညီမှုများ။',
    lookupTry: 'ကြိုးစားပါ',
    lookupOr: 'သို့မဟုတ်',
    commonCommands: 'အများကြီး အမိန့်များ',
    hotkeys: 'ဟော်တီများ',
    helpFooter: 'အပြည့်ပိုင်းကို ဖွင့်သည် · backspace ဖြင့် ပိတ်သည်',
    commandDescs: {
      '/help': 'အမိန့်များ + ဟော်တီများ အပြည့်စာရင်',
      '/clear': 'စွန့်ချန်မှုအသစ် စတင်ပါ',
      '/resume': 'ယခင်စွန့်ချန်မှုကို ဆက်လုပ်ပါ',
      '/details': 'စကားမှတ်တမ်း အသေးစိတ်အဆင့်ကို ထိန်းချုပ်ပါ',
      '/copy': 'ရွေးချယ်မှု သို့မဟုတ် အကူအကောင့်၏ နောက်ဆုံး မက်ဆော်စာကို ကူးထည့်ပါ',
      '/quit': '`OpenAmer` မှ ထွက်ပါ'
    },
    hotkeyDescs: {
      'composer.mention': 'ရိုင်္ဖိုင်များ၊ ဖိုင်တန်းများ၊ url၊ git',
      'composer.slash': 'စလျင်အမိန့် မီနူး',
      'composer.help': 'ဤ အမြန်အကြန် အကူညီမှု (ဖျက်လိုက်ပါက ပိတ်သည်)',
      'composer.sendNewline': 'ပို့ရန် · အဆုံးစားရှင်းရန် Shift+Enter',
      'composer.sendQueued': 'တန်းစီထားသော နောက်တစ်ခုကို ပို့ရန်',
      'keybinds.openPanel': 'ကီးဘိုတ်ဖြတ်လမ်းအားလုံး',
      'composer.cancel': 'ပို့က်ပေါ်ဝန်ကို ပိတ်ရန် · ပို့မှုကို ပယ်ဖျက်ရန်',
      'composer.history': 'ပို့က်ပေါ်ဝန် / မှတ်တမ်းအား လှည့်ရန်'
    },
    attachUrlTitle: 'URL တွဲဖိုက်ရန်',
    attachUrlDesc: 'OpenAmer သည် စာမျက်နှာကို ရယူကာ ဤပို့မှုအတွက် ဆက်စပ်မှုအဖြစ် ထည့်ပေးမည်။',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'အပြည့်အစုံ URL ကို ထည့်ပါ၊ ဥပမာ-',
    attach: 'တွဲဖိုက်ရန်',
    attachmentOnly: 'တွဲဖိုက်မှုသာ ပါသော ပို့မှု',
    emptyTurn: 'ဗလာ ပို့မှု',
    editingInComposer: 'ရေးသားရာကွင်းတွင် တည်းဖြတ်နေသည်',
    editingQueuedInComposer: 'ရေးသားရာကွင်းတွင် တန်းစီပို့မှုကို တည်းဖြတ်နေသည်',
    queueEdit: 'တည်းဖြတ်',
    queueSendNext: 'နောက်တစ်ခု',
    queueSend: 'ပို့',
    queueDelete: 'ဖျက်ပစ်',
    queueResume: 'ဆက်လုပ်',
    queueResumeTip: 'ရပ်ဖျက်ခြင်းကြောင့် ခဏရပ်ထားသည် — တန်းစီပို့မှုများကို ဆက်လုပ်ပို့ရန်',
    queueStuckTitle: 'စုစည်းထားသော မက်ဆေ့ချ် မပို့ရသေးပါ',
    queueStuckBody:
      'စုစည်းထားသော အကြောင်းပြချက်ကို ပို့ရန် ဆက်တိုက် မအောင်မြင်ခဲ့ပါ။ အဲဒီသော စာရင်းထဲတွင် ရှိနေဆဲဖြစ်သေးပါ — ထပ်မံပို့ကြည့်ပါ။',
    previewUnavailable: 'အကြိတ်မှု မရှိနိုင်ပါ',
    dictating: 'စကားမေးနေသည်',
    preparingAudio: 'အသံအသင့်နေသည်',
    speakingResponse: 'အဖြေကို ပြောနေသည်',
    readingAloud: 'အသံပြုနေသည်',
    themeSuggestions: 'ဒေသင်ယာ အပြင်အဆင် အကြံပြုချက်များ',
    noMatchingThemes: 'တူညီသော အပြင်အဆင် မရှိပါ။',
    themeTryPre: 'ကြိုးစားပါ',
    themeTryPost: '။',
    attachLabel: 'ဖိုင်ဖက်ရန်',
    files: 'ဖိုင်များ…',
    folder: 'ဖိုင်တွဲ…',
    images: 'ပုံများ…',
    pasteImage: 'ပုံကို ကူးထည့်ရန်',
    url: 'လုံးမှုအမည်…',
    promptSnippets: 'အချက်အလက်အစားများ…',
    tipPre: 'အကြံပြုချက် - ရိုက်ရိုက်ရေးရန်',
    tipPost: 'ဖိုင်များကို မက်ဆေ့ချ်အတွင်း ရည်ညွှန်းရန်။',
    snippetsTitle: 'ပြောဆိုချက် နာမည်ချက်အစည်းအနှစ်များ',
    snippetsDesc: 'ရေးသားမည့်နေရာထဲ ထည့်ရန် အစမှုပြောဆိုချက်တစ်ခု ရွေးပါ။',
    dropFiles: 'ပူးထိုးရန် ဖိုင်များကို ဆွဲထည့်ပါ',
    dropSession: 'ဤစကားဝှက်နှင့် ချိတ်ဆက်ရန် ဆွဲထည့်ပါ',
    snippets: {
      codeReview: {
        label: 'ကုဒ်ပိုင်း ပြန်လည်စစ်ခြင်း',
        description:
          'လက်ရှိပြောင်းလဲမှုတွင် ပြန်လည်လှမ်းမှုများ၊ လွတ်ကျန်အခြေအနေများနှင့် မရှိသောစမ်းသပ်မှုများကို စစ်ဆေးပါ။',
        text: 'ပြန်လည်စစ်ပေးရန် ဘူးများ၊ ပြန်လည်လှမ်းမှုများနှင့် မရှိသောစမ်းသပ်မှုများကို စစ်ဆေးပါ။'
      },
      implementationPlan: {
        label: 'အဖွဲ့စည်းချက် လမ်းညွှန်ချက်',
        description: 'ကုဒ်ကို မထိမ်းမီ နည်းလမ်းတစ်ခု ရှင်းလင်းချက်ပေးပါ။',
        text: 'ကုဒ်ပြောင်းလဲမှုများမလုပ်မီ ကုဒ်သည်းတင် အဖွဲ့စည်းချက် လမ်းညွှန်ချက်တစ်ခု ပေးပါ။'
      },
      explainThis: {
        label: 'ဤသည်ကို ရှင်းပြပါ',
        description: 'ရွေးထားသောကုဒ် မည်သို့လုပ်သည်ကို ရှင်းပြပီး အဓိကဖိုင်များကို လင့်ခ်ပါ။',
        text: 'ဤသည်ကို ရှင်းပြပီး အဓိကဖိုင်များကို ညွှန်ပြပါ။'
      }
    },
    wakingProfile: profile => `${profile} နိုးထနေသည်…`,
    newSessionPlaceholders: [
      'ဘာတွေ တည်ဆောက်နေကြသလဲ?',
      'OpenAmer ကို တာဝန်တစ်ခု ပေးပါ',
      'စိတ်ထဲ ဘာရှိလဲ?',
      'လိုအပ်တာကို ဖော်ပြပါ',
      'ဘာကို ကိုင်တွယ်ကြမလဲ?',
      'ဘာမဆို မေးပါ',
      'ပန်းတိုင်တစ်ခုဖြင့် စတင်ပါ'
    ],
    followUpPlaceholders: [
      'နောက်ဆက်တွဲ ပို့ပါ',
      'အကြောင်းအရာ ထပ်ထည့်ပါ',
      'တောင်းဆိုချက် ပြုပြင်ပါ',
      'နောက်တစ်ဆင့် ဘာလဲ။',
      'ဆက်လုပ်ပါ',
      'ပိုမိုလုပ်ဆောင်ပါ',
      'ချိန်ညှိ သို့မဟုတ် ဆက်လုပ်ပါ'
    ],
    queued: count => `${count} စောင့်ဆိုင်းနေသည်`,
    queuedPaused: count => `${count} စောင့်ဆိုင်းနေသည် — ခေတ္တရပ်ထားသည်`,
    attachments: count => `${count} ပူးတွဲဖိုင်${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} အစမ်းကြည့်`,
    couldNotPreview: label => `${label} ကို အစမ်းကြည့်၍ မရပါ`,
    removeAttachment: label => `${label} ကို ဖယ်ရှားရန်`,
    promptLab: {
      title: 'ပရော့ပ်ဓာတ်ခွဲခန်း',
      description: 'ရှာဖွေပါ၊ ခေါင်းစဉ်အလိုက် ကြည့်ရှုပါ၊ သို့မဟုတ် သင့်ကိုယ်ပိုင် ပရော့ပ်များကို သိမ်းဆည်းပါ။',
      searchPlaceholder: 'ပရော့ပ်ရှာရန်',
      saved: 'သိမ်းထားသော ပရော့ပ်များ',
      savedEmpty: 'သိမ်းထားသော ပရော့ပ်များ မရှိသေးပါ',
      topicsTitle: 'ခေါင်းစဉ်များ',
      showLess: 'လျှော့ပြရန်',
      showMore: 'ပိုပြရန်',
      filterAll: 'အားလုံး',
      filterCore: 'OpenAmer',
      filterOwn: 'ကျွန်ုပ်၏',
      empty: 'ကိုက်ညီသော ပရော့ပ် မရှိပါ',
      emptyHint: 'အခြားခေါင်းစဉ်တစ်ခု ရွေးပါ သို့မဟုတ် ရှာဖွေမှုကို ရှင်းပါ။',
      newPrompt: 'ပရော့ပ်အသစ်',
      newPromptTitle: 'ခေါင်းစဉ်',
      newPromptBody: '[နေရာကိုင်များ] ပါသော ပရော့ပ်စာသား',
      savePrompt: 'ပရော့ပ်သိမ်းရန်',
      cancelPrompt: 'ပယ်ဖျက်',
      bookmark: 'ပရော့ပ်ကို မှတ်သားရန်',
      unsavePrompt: 'မှတ်သားမှု ဖယ်ရှားရန်',
      removePrompt: 'ပရော့ပ်ဖျက်ရန်',
      suggestedByCore: 'OpenAmer မှ အကြံပြုထားသည်',
      createdByYou: 'သင်ဖန်တီးထားသည်',
      insertHint: 'ပရော့ပ်တစ်ခုပေါ်တွင် နှိပ်ပါက စာရေးကွက်ထဲသို့ ထည့်သွင်းသည်',
      topics: {
        analyze: 'ခွဲခြမ်းစိတ်ဖြာ',
        ask: 'မေးမြန်းရန်',
        assist: 'ကူညီရန်',
        followUp: 'နောက်ဆက်တွဲ',
        code: 'ကုဒ်',
        create: 'ဖန်တီးရန်',
        edit: 'တည်းဖြတ်ရန်',
        learn: 'လေ့လာရန်',
        optimize: 'အကောင်းဆုံးဖြစ်စေရန်',
        personalize: 'စိတ်ကြိုက်ပြင်ရန်',
        prepare: 'ပြင်ဆင်ရန်',
        troubleshoot: 'ပြဿနာဖြေရှင်းရန်'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[ရည်ရွယ်ချက်] အတွက် AI အကူအညီဖြင့် ခွဲခြမ်းစိတ်ဖြာမှုနှင့် လက်ဖြင့်ခွဲခြမ်းစိတ်ဖြာမှုကို နှိုင်းယှဉ်ပါ- အားသာချက်များ၊ အားနည်းချက်များနှင့် မည်သည့်အခြေအနေတွင် မည်သည့်နည်းလမ်းက ပိုကောင်းသည်ကို ဖော်ပြပါ။',
          title: 'AI နှင့် လက်ဖြင့်ခွဲခြမ်းစိတ်ဖြာမှုကို နှိုင်းယှဉ်ပါ'
        },
        'compare-options': {
          body: '[ပရောဂျက်] အတွက် [ရွေးချယ်စရာ A] နှင့် [ရွေးချယ်စရာ B] ၏ အားသာချက်၊ အားနည်းချက်များကို တူညီသောစံနှုန်းများဖြင့် စာရင်းပြုစုပြီး အကြောင်းပြချက်နှင့်အတူ တစ်ခုကို အကြံပြုပါ။',
          title: 'ရွေးချယ်စရာ A နှင့် B ကို ချိန်ဆပါ'
        },
        'compare-history': {
          body: '[အချိန်ကာလ] အတွင်း [ပရောဂျက်များ သို့မဟုတ် ချဉ်းကပ်မှုများ] ၏ စွမ်းဆောင်ရည်ကို နှိုင်းယှဉ်ပြီး ယခုတိုင် အသုံးချနိုင်သော သင်ခန်းစာများကို ထုတ်ယူပါ။',
          title: 'ယခင်စွမ်းဆောင်ရည်ကို နှိုင်းယှဉ်ပါ'
        },
        'summarize-differences': {
          body: '[အသုံးပြုမည့်အခြေအနေ] အတွက် [ကိရိယာ ၁] နှင့် [ကိရိယာ ၂] တို့၏ အဓိကကွာခြားချက်များကို ဇယားဖြင့် အနှစ်ချုပ်ဖော်ပြပါ- စွမ်းဆောင်ရည်၊ ကုန်ကျစရိတ်၊ ကြိုးပမ်းမှု၊ စွန့်စားမှု။',
          title: 'ကိရိယာများ၏ ကွာခြားချက်ကို အနှစ်ချုပ်ပါ'
        },
        'root-cause': {
          body: '[လက္ခဏာ] ကို ခွဲခြမ်းစိတ်ဖြာပြီး အရင်းခံအကြောင်းရင်းနှင့် ဘေးထွက်ဆိုးကျိုးကို ခွဲခြားပါ။ ယူဆချက်တစ်ခုချင်းစီအတွက် ၎င်းကို မှားယွင်းကြောင်း သက်သေပြနိုင်မည့် စစ်ဆေးမှုကို ဖော်ပြပါ။',
          title: 'အကြောင်းရင်းနှင့် လက္ခဏာကို ခွဲခြားပါ'
        },
        'measure-claim': {
          body: 'ကျွန်ုပ်၏ အဆိုပြုချက်မှာ [အဆိုပြုချက်] ဖြစ်သည်။ ၎င်းကို မှန်ကန်ကြောင်း သို့မဟုတ် မှားယွင်းကြောင်း သက်သေပြနိုင်မည့် တိကျသော တိုင်းတာမှုကို သတ်မှတ်ပါ၊ ထို့နောက် ၎င်းကို လုပ်ဆောင်ပြီး ရလဒ်ကို အစီရင်ခံပါ။',
          title: 'အဆိုပြုချက်ကို တိုင်းတာမှုအဖြစ် ပြောင်းလဲပါ'
        },
        'clarify-scope': {
          body: '[လုပ်ဆောင်ချက်] ကို အကောင်အထည်မဖော်မီ၊ ဒီဇိုင်းကို အပြောင်းလဲနိုင်ဆုံးဖြစ်စေမည့် မေးခွန်းငါးခုကို ကျွန်ုပ်အား မေးမြန်းပါ။',
          title: 'မတည်ဆောက်မီ ရှင်းလင်းအောင်လုပ်ပါ'
        },
        'challenge-assumptions': {
          body: 'ဤအစီအစဉ်က [area] နှင့်ပတ်သက်၍ ယူဆထားသမျှကို စာရင်းပြုစုပါ။ အတည်ပြုပြီးသားနှင့် ခန့်မှန်းချက်များကို ခွဲခြားမှတ်သားပါ။',
          title: 'ဝှက်ထားသော ယူဆချက်များကို ဖော်ထုတ်ပါ'
        },
        'whats-missing': {
          body: '[goal] ကို ပြီးမြောက်သည်ဟု သတ်မှတ်ရန် ဘာများ လိုအပ်နေသေးသနည်း။ အထောက်အထား၊ စမ်းသပ်မှု၊ မှတ်တမ်းနှင့် အမှားပြင်ဆင်မှု လိုအပ်ချက်များကို သီးခြားစီ ဖော်ပြပါ။',
          title: 'ဘာများ လိုအပ်နေသေးသနည်း'
        },
        'decision-record': {
          body: '[decision] အတွက် ဆုံးဖြတ်ချက်မှတ်တမ်း အတိုတစ်ခု ရေးသားပါ - အကြောင်းအရာ၊ စဉ်းစားထားသော ရွေးချယ်စရာများ၊ ရွေးချယ်မှု၊ အကျိုးဆက်များနှင့် ပြန်လည်ပြင်ဆင်နိုင်မည့် အချက်များ ပါဝင်ပါစေ။',
          title: 'ဆုံးဖြတ်ချက်မှတ်တမ်း ရေးသားပါ'
        },
        'second-opinion': {
          body: '[plan or code] ကို သံသယရှိသော ပြန်လည်သုံးသပ်သူအဖြစ် လုပ်ဆောင်ပါ။ မည်သည့်နေရာတွင် အမှားအယွင်း အစောဆုံး ဖြစ်နိုင်သနည်း၊ ၎င်းကို ကာကွယ်ရန် အသက်သာဆုံးနည်းလမ်းမှာ အဘယ်နည်း။',
          title: 'ဒုတိယအကြံဉာဏ် ရယူပါ'
        },
        'plan-my-day': {
          body: 'ဤပရောဂျက်ရှိ လုပ်ဆောင်ရန်ကျန်သည်များကို သက်ရောက်မှုအလိုက် စီစစ်ပြီး ယနေ့လုပ်ဆောင်သင့်သည့် အချက်သုံးချက်နှင့် အကြောင်းပြချက်များကို ရွေးချယ်ပေးပါ။',
          title: 'ကျွန်ုပ်၏နေ့စဉ်အစီအစဉ် ဆွဲပါ'
        },
        'summarize-thread': {
          body: 'ဤစကားပြောဆိုမှုကို အနှစ်ချုပ်ပါ - ချမှတ်ခဲ့သော ဆုံးဖြတ်ချက်များ၊ မဖြေရှင်းရသေးသော မေးခွန်းများနှင့် နောက်ထပ်လုပ်ဆောင်မည့်အချက်များ။ စကားလုံး ၁၅၀ အောက်တွင် ထားပါ။',
          title: 'ဤအကြောင်းအရာကို အနှစ်ချုပ်ပါ'
        },
        'draft-reply': {
          body: '[message] အတွက် ကျွန်ုပ်၏လေသံဖြင့် အကြောင်းပြန်စာမူကြမ်း ရေးပါ - တိုတိုနှင့် တိတိကျကျဖြစ်ရမည်။ ၎င်းတို့ထံမှ ကျွန်ုပ်လိုအပ်နေသေးသော တစ်ခုတည်းသောအချက်ကို ဖော်ပြပါ။',
          title: 'အကြောင်းပြန်စာမူကြမ်း ရေးပါ'
        },
        checklist: {
          body: '[goal] ကို အစီအစဉ်တကျ စစ်ဆေးရမည့်စာရင်း (checklist) အဖြစ် ပြောင်းလဲပါ။ အထောက်အထားမရှိဘဲ ပြီးမြောက်သည်ဟု မမှတ်သားနိုင်စေရန် အချက်တစ်ခုချင်းစီအတွက် အတည်ပြုခြင်းအဆင့် ထည့်သွင်းပါ။',
          title: 'ဒါကို စစ်ဆေးရမည့်စာရင်းအဖြစ် ပြောင်းပါ'
        },
        'meeting-notes': {
          body: 'ဤမှတ်စုများကို တာဝန်ခံနှင့် နောက်ထပ်လုပ်ဆောင်ရမည့်အဆင့်များပါဝင်သော လုပ်ဆောင်ချက်များအဖြစ် ပြောင်းလဲပြီး မဆုံးဖြတ်ရသေးသည်များကို စာရင်းပြုစုပါ။',
          title: 'မှတ်စုများကို လုပ်ဆောင်ချက်များအဖြစ် ပြောင်းပါ'
        },
        'resume-work': {
          body: 'ဤပရောဂျက်၏ လက်ရှိအခြေအနေကို ဖတ်ပြီး ကျွန်ုပ်တို့ မည်သည့်နေရာတွင် ရပ်တန့်ခဲ့သည်၊ ဘာများကို အတည်ပြုပြီးပြီ၊ နှင့် နောက်ထပ်လုပ်ဆောင်ရမည့် တစ်ခုတည်းသောအဆင့်ကို အတိအကျ ပြောပြပါ။',
          title: 'ရပ်တန့်ခဲ့သည့်နေရာမှ ပြန်စပါ'
        },
        'find-open-todos': {
          body: 'ဤပရောဂျက်တွင် TODO၊ FIXME နှင့် တစ်ဝက်တစ်ပျက် ပြီးစီးနေသော ကုဒ်လမ်းကြောင်းများကို ရှာဖွေပြီး၊ ပစ်ထားပါက ဖြစ်လာနိုင်သော အန္တရာယ်အလိုက် အဆင့်သတ်မှတ်ပါ။',
          title: 'မပြီးပြတ်သေးသည်များကို ရှာဖွေပါ'
        },
        'recap-session': {
          body: '[topic] နှင့်ပတ်သက်သော နောက်ဆုံးအကြိမ် လုပ်ဆောင်ချက်များကို ပြန်လည်သုံးသပ်ပါ - ဖိုင်များတွင် ဘာများပြောင်းလဲသွားသနည်း၊ ဘာများကို ပြောရုံသာ ပြောခဲ့သနည်း၊ နှင့် ဘာများ သက်သေပြရန် လိုအပ်နေသေးသနည်း။',
          title: 'နောက်ဆုံးအကြိမ် လုပ်ဆောင်ချက်များကို ပြန်သုံးသပ်ပါ'
        },
        'catch-up-changes': {
          body: '[date or commit] မှစ၍ ဤ repo တွင် ဘာများပြောင်းလဲသွားသည်ကို ပြပါ၊ လုပ်ဆောင်ချက်ပြောင်းလဲမှုများကို refactors နှင့် formatting များမှ သီးခြားခွဲထုတ်ပြပါ။',
          title: 'ပြောင်းလဲမှုများကို နောက်ဆုံးအခြေအနေထိကြည့်ပါ'
        },
        'restore-context': {
          body: 'repo နှင့် မှတ်စုများမှ [task] အတွက် ကျွန်ုပ်၏ context ကို ပြန်လည်တည်ဆောက်ပါ- ၎င်းသည် ဘာလုပ်သည်၊ မည်သို့စမ်းသပ်သည် နှင့် များသောအားဖြင့် မည်သည့်နေရာတွင် အမှားတက်သည်ကို ဖော်ပြပါ။',
          title: 'ကျွန်ုပ်၏ context ကို ပြန်လည်ရယူပါ'
        },
        'code-review': {
          body: 'လက်ရှိပြောင်းလဲမှုတွင် regression များ၊ ကျန်ရစ်ခဲ့သော edge case များနှင့် ပျောက်ဆုံးနေသော စမ်းသပ်မှုများကို ပြန်လည်သုံးသပ်ပါ။ တွေ့ရှိချက်များကို ဖိုင်နှင့် လိုင်းနံပါတ်နှင့်တကွ ပြင်းထန်မှုအလိုက် အစီရင်ခံပါ။',
          title: 'ကုဒ်ပြန်လည်သုံးသပ်ခြင်း'
        },
        'implementation-plan': {
          body: 'ကုဒ်များကို မပြင်မီ တိုတောင်းသော အကောင်အထည်ဖော်မှု အစီအစဉ်ကို ရေးသားပါ- ဖိုင်များ၊ ပြောင်းလဲမှုအစီအစဉ်၊ စွန့်စားရမှုများနှင့် အဆင့်တစ်ခုချင်းစီကို မည်သို့စစ်ဆေးမည်ကို ဖော်ပြပါ။',
          title: 'အကောင်အထည်ဖော်မှု အစီအစဉ်'
        },
        'explain-this': {
          body: 'ဤအရာသည် မည်သို့အလုပ်လုပ်သည်ကို ရှင်းပြပြီး အဓိကဖိုင်များကို ညွှန်ပြပါ- entry point၊ data flow နှင့် သတိမထားမိနိုင်သော အစိတ်အပိုင်းများ။',
          title: 'ဤကုဒ်ကို ရှင်းပြပါ'
        },
        'write-tests': {
          body: 'ဤပြောင်းလဲမှုတွင် ပျောက်ဆုံးနေသော စမ်းသပ်မှုများကို ရေးသားပါ၊ ပြင်ဆင်မှုမလုပ်မီ အမှားတက်မည့် စမ်းသပ်မှုတစ်ခု အပါအဝင် ဖြစ်ရမည်။ ၎င်းတို့ကို လုပ်ဆောင်ပြီး ရလဒ်ကို ပြပါ။',
          title: 'ပျောက်ဆုံးနေသော စမ်းသပ်မှုများကို ရေးသားပါ'
        },
        'find-bug': {
          body: '[symptom] အဘယ်ကြောင့် ဖြစ်ရသည်ကို ရှာပါ။ တစ်ကြိမ်လျှင် အယူအဆတစ်ခုသာ ထုတ်ဖော်ပါ၊ တိုင်းတာမှုတစ်ခုဖြင့် သက်သေပြပါ သို့မဟုတ် ပယ်ဖျက်ပါ၊ ထို့နောက်မှသာ ကုဒ်ကို ပြင်ဆင်ပါ။',
          title: 'bug ကို ရှာပါ'
        },
        'tighten-diff': {
          body: 'ဤပြောင်းလဲမှုကို ပြဿနာကို ဖြေရှင်းနိုင်မည့် အသေးငယ်ဆုံး diff အဖြစ် လျှော့ချပါ။ သင်ဖယ်ထုတ်မည့်အရာများနှင့် အဘယ်ကြောင့်ဖြစ်သည်ကို စာရင်းပြုစုပါ။',
          title: 'diff ကို အသေးငယ်ဆုံးထားပါ'
        },
        'scaffold-feature': {
          body: '[feature] ကို အစမှအဆုံး ပုံစံချပါ- data model၊ entry point၊ စမ်းသပ်မှုများနှင့် မှတ်တမ်းများ။ သင်ဖန်တီးသော ဖိုင်တိုင်းကို အမည်ပေးပါ။',
          title: 'feature တစ်ခုကို ပုံစံချပါ'
        },
        'write-readme': {
          body: 'ဤပရောဂျက်အတွက် README ရေးသားပါ- ၎င်းသည် ဘာလုပ်သည်၊ မည်သို့ run ရမည်၊ အလုပ်လုပ်ကြောင်း မည်သို့စစ်ဆေးမည်နှင့် သိရှိထားသော ကန့်သတ်ချက်များ။',
          title: 'README ရေးသားပါ'
        },
        'api-endpoint': {
          body: '[resource] အတွက် endpoint တစ်ခု ထည့်ပါ- route၊ validation၊ error case များနှင့် case တစ်ခုချင်းစီအတွက် စမ်းသပ်မှုတစ်ခု။ ရှိပြီးသား ပုံစံများကို လိုက်နာပါ။',
          title: 'endpoint တစ်ခု ထည့်ပါ'
        },
        'ui-component': {
          body: 'ရှိပြီးသား primitives များကို အသုံးပြု၍ [component] ကို တည်ဆောက်ပါ- loading၊ empty၊ error နှင့် full အခြေအနေများအပြင် keyboard access ပါဝင်ရမည်။',
          title: 'UI component တစ်ခု တည်ဆောက်ပါ'
        },
        'sample-data': {
          body: '[entity] အတွက် လက်တွေ့ကျသော နမူနာဒေတာများကို ထုတ်ပေးပါ- UI က ဖြေရှင်းနိုင်ရမည့် edge case များကို ဖော်ပြသော အတန်း ၂၀။',
          title: 'နမူနာဒေတာများ ထုတ်ပေးပါ'
        },
        'rename-across': {
          body: 'အရာအားလုံးတွင် [old name] ကို [new name] သို့ ပြန်အမည်ပြောင်းပါ၊ စမ်းသပ်မှု၊ စာရွက်စာတမ်း၊ ဖိုင်အဆောက်အအုံအပါအဝင်။ ပြင်ဆင်မည်မီ စာရင်းကို ပြပါ။',
          title: 'ကုဒ်အခြေတစ်ခုလုံးတွင် ပြန်အမည်ပြောင်းပါ'
        },
        'extract-function': {
          body: '[block] ကို အမည်ရှိသော ဖန်ရှင်းသို့ ထုတ်ယူပါ၊ စမ်းသပ်မှုတစ်ခုပါ။ လုပ်ဆောင်ချက်ကို တူညီအောင် ထားပြီး အမည်ကောင်းသောအကြောင်းပြပါ။',
          title: 'ဖန်ရှင်းထုတ်ယူပါ'
        },
        'migrate-api': {
          body: '[call site] ကို [new API] သို့ မိုက်ဂရိတ်လုပ်ပါ။ လုပ်ဆောင်ချက်ကွာဟချက်အားလုံးကို စာရင်းပြပါ၊ တစ်ခုချင်းစီကို စမ်းသပ်မှုတစ်ခုဖြင့် ဖုံးကွယ်ပါ။',
          title: 'သစ် API သို့ မိုက်ဂရိတ်လုပ်ပါ'
        },
        'update-deps': {
          body: '[dependency] ကို အသစ်ဆုံးအညီအတူတူသော ဗားရှင်းသို့ အပ်ဒိတ်လုပ်ပါ၊ စစ်ဆေးမှုများကို လုပ်ပါ၊ ပြဿနာဖြစ်သည့်အရာကို diff ဖြင့် ပြန်လည်သတင်းပို့ပါ။',
          title: 'အာမခံချက်များကို အပ်ဒိတ်လုပ်ပါ'
        },
        'format-pass': {
          body: '[path] တွင် ဖော်မတ်တာကို သီးခြား commit တစ်ခုအဖြစ် လုပ်ပါ၊ နောက်တစ်ခုတည်းသော အမှန်တကယ်ပြောင်းလဲမှုသည် ဖတ်ရှုနိုင်သလို။ diff သည် ဖော်မတ်တစ်ခုသာဖြစ်သည်ဟု သက်သေပြပါ။',
          title: 'ဖော်မတ်တစ်ခုသာ'
        },
        'tour-codebase': {
          body: 'ဤကုဒ်အခြေကို ဖတ်ရှုသွားရန် လမ်းညွှန်ပေးပါ၊ အဓိကအချက်များကို ဖော်ပြသည့် ဖိုင် ၅ ခုကို မှန်ကန်သော အစီအစဉ်အလိုက် တစ်ကြောင်းစီဖြင့် ဖော်ပြပါ။',
          title: 'ကုဒ်အခြေကို လမ်းညွှန်ပါ'
        },
        'teach-concept': {
          body: '[concept] ကို သင်ကြားပါ၊ သင်သိသည့် [related thing] မှ စတင်၍ တစ်ခုသော လုပ်ဆောင်ထားသော ဥပမာနှင့် တစ်ခုသော မတော်တဆမှုတစ်ခုပါဝင်ပါ။',
          title: 'အကြောင်းအရာကို သင်ကြားပါ'
        },
        'trace-dataflow': {
          body: '[value] ကို စနစ်ထဲဝင်သည့်နေရာမှ သိမ်းဆည်းသည့်နေရာနှင့် ပြသသည့်နေရာအထိ လမ်းကြောင်းကို တစ်ခုချင်းစီ ဖိုင်နှင့် ဖန်ရှင်းအမည်ဖြင့် ဖော်ပြပါ။',
          title: 'ဒေတာလမ်းကြောင်းကို လမ်းကြောင်းပြပါ'
        },
        'quiz-me': {
          body: '[topic] အပေါ်တွင် မေးခွန်း ၅ မေးခွန်းဖြင့် စမ်းသပ်ပါ၊ တစ်ခုချင်းစီသည် ပိုမိုခက်ခဲသွားမည်။ မဖြစ်နိုင်သော မေးခွန်းများကို ရှင်းလင်းပါ။',
          title: 'မေးခွန်းမေးပါ'
        },
        'reading-list': {
          body: '[topic] အတွက် ဖတ်ရှုစာရင်းတစ်ခု ပေးပါ၊ ပထမဆုံးအဓိကအရင်းအမြစ်များ၊ တစ်ခုချင်းစီအတွက် မည်သို့ဖြေဆိုသလို မဖြေဆိုသလို ဖော်ပြပါ။',
          title: 'ဖတ်ရှုစာရင်းကို စီမံပါ'
        },
        'profile-hotpath': {
          body: '[path or function] ကို ပရိုဖိုင်လုပ်ပါ၊ အထိအကွာအဝေးသုံးခုကို ဂဏန်းဖြင့် ဖော်ပြပါ။ တိုင်းတာမှုကို ထပ်မံပြန်လည်လုပ်မည်ထိ မည်သည့်အရာကိုမဆို ပြောင်းလဲမည်မဟုတ်ပါ။',
          title: 'အပူလမ်းကြောင်းကို ပရိုဖိုင်လုပ်ပါ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ၏ တန်ဖိုးကုန်ကျစရိတ်ကို တစ်ဝက်သို့ လျှော့ချပါ၊ ဖြေဆိုချက်ကို ပြောင်းလဲသည့် အပိုင်းများကို မဆုံးသွားအောင်။ မတိုင်မီနှင့် မပြီးသည့်အခြေအနေကို ပြပါ။',
          title: 'တန်ဖိုးကုန်ကျစရိတ်လျှော့ချပါ'
        },
        'cache-plan': {
          body: '[call] အတွက် cache ကို ဒီဇိုင်းထုတ်ပါ၊ key, invalidation, staleness risk နှင့် stale read မဖြစ်နိုင်သည့် စမ်းသပ်မှုကို ဖော်ပြပါ။',
          title: 'Cache တစ်ခုထည့်ပါ'
        },
        'query-tuning': {
          body: '[query] ကို ပိုမြန်အောင်လုပ်ပြီး အစီအစဉ်ကို အရင်နှင့် နောက်ပိုင်း နှိုင်းယှဉ်ပြပါ။ အစီအစဉ်မပြောင်းလဲပါက ထိုသို့ပြောပြီး ရပ်တန့်ပါ။',
          title: 'Query ကို ညှိပါ'
        },
        'bundle-size': {
          body: '[bundle] သည် [size] အထိ အဘယ်ကြောင့် ကြီးထွားလာသည်ကို ရှင်းပြပြီး လုပ်ဆောင်ချက်မပြောင်းလဲဘဲ ဖယ်ရှားပါ။ အရွယ်အစားကွာခြားချက်ကို သက်သေပြပါ။',
          title: 'Bundle ကို လျှော့ချပါ'
        },
        'set-tone': {
          body: 'ယခုမှစ၍ [tone, ဥပမာ- ပြတ်သားပြီး တိုတိုတုတ်တုတ်] ဖြင့် ဖြေဆိုပါ။ ကုဒ်နှင့် commit များကို အင်္ဂလိပ်ဘာသာဖြင့်သာ ထားပါ။',
          title: 'လေသံသတ်မှတ်ပါ'
        },
        'set-format': {
          body: 'ရလဒ်ကို အရင်ဖြေဆိုပြီး ထောက်ပံ့ပေးမည့် စာကြောင်း အများဆုံး သုံးကြောင်းသာ ရေးပါ။ အစပျိုးစာနှင့် အဆုံးသတ်အနှစ်ချုပ်များ မပါရပါ။',
          title: 'အဖြေပုံစံ သတ်မှတ်ပါ'
        },
        'define-boundaries': {
          body: 'ဤပရောဂျက်အတွက် ဤစည်းမျဉ်းများကို မှတ်သားထားပါ- အမြဲတမ်း [ဤသို့လုပ်ပါ]၊ ဘယ်တော့မှ [ဤသို့မလုပ်ပါ]။ ထပ်မမေးဘဲ ၎င်းတို့ကို ကျင့်သုံးပါ။',
          title: 'လုပ်ဆောင်ရန်နှင့် မလုပ်ဆောင်ရန် သတ်မှတ်ပါ'
        },
        'remember-context': {
          body: 'ဤအချက်ကို အမြဲတမ်းအကြောင်းအရာအဖြစ် သိမ်းဆည်းပါ- [fact]။ နောက်ပိုင်း session များတွင် ထပ်မမေးဘဲ အသုံးပြုပါ။',
          title: 'ဤအကြောင်းအရာကို မှတ်သားထားပါ'
        },
        'explain-my-style': {
          body: 'ကျွန်ုပ်၏ နောက်ဆုံးမက်ဆေ့ချ်များကို ဖတ်ပြီး ကျွန်ုပ်၏ အလုပ်လုပ်ပုံစံကို အချက်ငါးချက်ဖြင့် ဖော်ပြပါ၊ ထို့နောက် ၎င်းနှင့်ကိုက်ညီစေရန် သင်ဘာပြောင်းလဲသင့်သည်ကို ပြောပြပါ။',
          title: 'ကျွန်ုပ်၏ပုံစံကို ဖတ်ပါ'
        },
        'release-checklist': {
          body: '[version] အတွက် release checklist ကို ရေးပါ- ဘာကိုစစ်ဆေးပြီးပြီ၊ ဘာတွေပါဝင်မည်၊ ဘာတွေကိုကြေညာမည် နှင့် rollback ပြုလုပ်ရမည့် အချက်များ။',
          title: 'ထုတ်လွှတ်ရန် စစ်ဆေးစာရင်း'
        },
        'migration-plan': {
          body: '[change] အတွက် migration အစီအစဉ်ကို ရေးပါ- အဆင့်များ၏ အစီအစဉ်၊ ဘာကိုနှစ်ကြိမ် ဘေးကင်းစွာ လုပ်ဆောင်နိုင်သည် နှင့် အဆင့်တစ်ခုချင်းစီကို မည်သို့စစ်ဆေးမည်။',
          title: 'Migration အစီအစဉ်'
        },
        'test-plan': {
          body: '[feature] အတွက် စမ်းသပ်မှုအစီအစဉ်ကို ရေးပါ- အရေးကြီးသော အခြေအနေများ၊ တစ်ခုချင်းစီအတွက် စမ်းသပ်မှုတစ်ခုနှင့် မည်သည်ကို အရင်ရေးမည်။',
          title: 'စမ်းသပ်မှုအစီအစဉ်'
        },
        'risk-register': {
          body: '[plan] ၏ ဖြစ်နိုင်ခြေရှိသော အန္တရာယ်များကို ဖြစ်နိုင်ခြေ၊ သက်ရောက်မှုနှင့် အစောဆုံးသိနိုင်မည့် အချက်များဖြင့် စာရင်းပြုစုပါ။',
          title: 'အန္တရာယ်မှတ်တမ်း'
        },
        'rollback-plan': {
          body: '[change] အတွက် rollback အစီအစဉ်ကို ရေးပါ- နောက်ပြန်ဆုတ်မည့် အဆင့်များ၊ မည်သည့်ဒေတာများကို ထိန်းသိမ်းရမည် နှင့် rollback အောင်မြင်ကြောင်း မည်သို့သက်သေပြမည်။',
          title: 'Rollback အစီအစဉ်'
        },
        'debug-repro': {
          body: '[bug] ကို ထုတ်ပြနိုင်ရန် အနည်းဆုံး ဖြစ်ပွားမှုကို ဖန်တီးပြီး မအောင်မြင်ကြောင်း ပြသပါ။ repro ကို ယုံကြည်အောင် မဖြစ်မီ ပြင်ဆင်ခြင်း မလုပ်နိုင်။',
          title: 'ဖြစ်ပွားမှုကို ထုတ်ပြခြင်း ဖန်တီးပါ'
        },
        'read-stacktrace': {
          body: 'ဤ stack trace ကို ဖတ်ပြီး ကျွန်တော်တို့အဖြစ်ပါသော frame ပထမဆုံးကို အမည်ပြုပါ။ ထိုအချိန်တွင် code သည် မည်သို့သော အခြေအနေတွင် ရှိနေကြောင်း ပြောပါ။',
          title: 'Stack trace ကို ဖတ်ပါ'
        },
        'flaky-test': {
          body: '[test] မတည်ငြိမ်နေရသည့် အကြောင်း ရှာဖွေပါ။ အချိန်ကို ဆိုလိုသည်လား၊ shared state ကိုလား၊ သို့မဟုတ် environment ကိုလား? သက်သေပ္ပံကို တင်ပြီးနောက် အကြောင်းရင်းကို ပြင်ဆင်ပါ။',
          title: 'မတည်ငြိမ်နေသော test ကို စိတ်ချပါ'
        },
        'env-diff': {
          body: '[thing] အလုပ်လုပ်သော environment ကို မအလုပ်လုပ်သော environment နှင့် နှိုင်းယှဉ်ပါ။ versions၊ paths၊ env vars၊ permissions။',
          title: 'Environment များကို နှိုင်းယှဉ်ခြင်း'
        },
        'recover-state': {
          body: 'ဤအခြေအနေသည် ချို့ယွင်းနေပါသည်။ [symptom]။ မဆိုးမကျဲသေးသော အစိတ်အပိုးကို စိစစ်ပါ၊ backup လုပ်ပါ၊ ပြီးလျှင် မှတ်သားနိုင်သော အဆင့်တစ်ခုချင်းစီ ပြင်ဆင်ပါ။',
          title: 'ချို့ယွင်းနေသော အခြေအနေကို ပြန်လည်ကောင်းလှစေခြင်း'
        }
      }
    }
  },
  statusStack: {
    agents: 'အက်ဂျင်များ',
    running: 'လုပ်ဆောင်နေသည်',
    stop: 'ရပ်',
    dismiss: 'ပယ်ဖျက်',
    coding: {
      title: 'အလုပ်လုပ်သော သစ်ပတိတ်',
      noBranch: 'ဖြတ်မှန်းမရှိ',
      detached: 'ခွဲထားခြင်း',
      clean: 'သန့်ရှင်းရေး',
      review: 'သုံးသပ်မှု',
      close: 'ပိတ်မည်',
      openChanges: 'အပြင်းအနားများဖွင့်မည်',
      openFile: 'ဖိုင်ဖွင့်မည်',
      stage: 'အဆင့်သို့တင်မည်',
      unstage: 'အဆင့်တင်မှုဖယ်ရှားမည်',
      stageAll: 'အားလုံးကို အဆင့်သို့တင်မည်',
      viewAsTree: 'အပင်အနားအတုံးအတန်းဖြင့်ကြည့်မည်',
      viewAsList: 'စာရင်းအတုံးအတန်းဖြင့်ကြည့်မည်',
      revert: 'ပြန်လည်ရေးသားမည်',
      revertAll: 'အားလုံးကို ပြန်လည်ရေးသားမည်',
      revertConfirm:
        'ဤဖိုင်၏ အပြင်းအနားများကို ပစ်ပယ်ပြီး တင်သွင်းထားသောအတိုင်း ပြန်လည်သို့ ရေးသားမည်လား။ ဤသည်ကို နောက်ပြန်မရှိနိုင်ပါ။',
      revertAllConfirm:
        'အပြင်းအနားအားလုံးကို ပစ်ပယ်ပြီး ဖိုင်များကို တင်သွင်းထားသောအတိုင်း ပြန်လည်သို့ ရေးသားမည်လား။ ဤသည်ကို နောက်ပြန်မရှိနိုင်ပါ။',
      staged: 'အဆင့်တင်ပြီး',
      noChanges: 'အပြင်းအနားမရှိပါ',
      notRepo: 'Git သို့မဟုတ်ပါ',
      noDiff: 'ပြထားရန် ကွာချက်မရှိပါ',
      scopeUncommitted: 'မတင်ရသေးပါ',
      scopeBranch: 'အချို့',
      scopeLastTurn: 'နောက်ဆုံး အကြောင်း',
      commit: 'မှတ်သားရန်',
      commitAndPush: 'မှတ်သားပြီး တင်သွင်းရန်',
      commitPlaceholder: 'မက်ဆေ့ဂျ (⌘↵ ဖြင့် မှတ်သားရန်)',
      generateCommitMessage: 'မှတ်သားမက်ဆေ့ဂျ ဖန်တီးပါ',
      stopGenerating: 'ဖန်တီးခြင်း ရပ်ပါ',
      createPr: 'PR ဖန်တီးပါ',
      openPr: 'PR ဖွင့်ပါ',
      ghMissing: 'GitHub CLI (gh) ကို ထည့်သွင်းပြီး PR ဖွင့်ရန် ဝင်ရောက်ပါ',
      agentShip: 'OpenAmer ကို PR ဖွင့်ပေးရန် ပြောပါ',
      agentShipPrompt:
        'လက်ရှိပြောင်းလဲမှုများကို စစ်ဆေးပြီး ရှင်းလင်းသော conventional-commit မက်ဆေ့ဂျဖြင့် မှတ်သားကာ အချိုက်ကို တင်သွင်းပြီး pull request ဖွင့်ပါ။',
      newBranch: 'အချိုက်အသစ်',
      worktrees: 'အလုပ်သစ်ချိုက်များ',
      changed: count => `${count} ပြောင်းလဲထားသည်`,
      ahead: count => `${count} ရှေ့ရောက်နေသည်`,
      behind: count => `${count} နောက်ကျနေသည်`,
      branchOffFrom: base => `${base} မှ ဘရန်ခ်အသစ်`,
      switchTo: branch => `${branch} သို့ ပြောင်းရန်`,
      switchFailed: branch => `${branch} သို့ ပြောင်း၍ မရပါ`
    },
    background: count => `${count} နောက်ခံ`,
    subagents: count => `${count} ခွဲအေးဂျင့်${count === 1 ? '' : 's'}`,
    todos: (done, total) => `လုပ်ဆောင်စရာများ ${done}/${total}`,
    exit: code => `${code} ထွက်ရန်`
  },
  updates: {
    stages: {
      idle: 'ပြင်ဆင်နေသည်…',
      prepare: 'ပြင်ဆင်နေသည်…',
      fetch: 'ဒေါင်းလုဒ်နေသည်…',
      pull: 'နီးပြီးကြောင်း…',
      pydeps: 'နောက်ဆုံး လုပ်ဆောင်နေသည်…',
      update: 'OpenAmer ကို အဆင့်မြှင့်တင်နေသည်…',
      rebuild: 'ဒက်စတော့ အက်ပ်ကို ပြန်လည်တည်ဆောက်နေသည်…',
      restart: 'OpenAmer ကို ပြန်လည်စတင်နေသည်…',
      done: 'အဆင်မွမ်းပြီးပါပြီ',
      manual: 'Terminal မှတစ်ဆင့်တင်မွမ်းပါလိုက်',
      guiSkew: 'ဒေးစတော့အက်ပ်ကို တင်မွမ်းပါလိုက်',
      error: 'တင်မွမ်းမှု ခဏရပ်နေသည်'
    },
    checking: 'အဆင်မွမ်းများ ရှာဖွေနေသည်…',
    checkFailedTitle: 'အဆင်မွမ်းများ စစ်ဆေးမရှုပ်နိုင်ခဲ့ပါ',
    tryAgain: 'ထပ်မံကြိုးစားပါ',
    notAvailableTitle: 'အဆင်မွမ်းမရှိပါ',
    unsupportedMessage: 'ဤ OpenAmer ဗားရှင်သည် အက်ပ်အတွင်းမှ ကိုယ်တိုင်အဆင်မွမ်းနိုင်ခြင်း မရှိပါ။',
    connectionRetry: 'သင့်ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်မံကြိုးစားပါ။',
    latestBody: 'သင့်အမှာ နောက်ဆုံးဗားရှင်ကို အသုံးပြုနေသည်။',
    latestBodyBackend: 'နောက်ကွယ်သည် နောက်ဆုံးဗားရှင်ကို အသုံးပြုနေသည်။',
    allSetTitle: 'အားလုံး ပြီးပါပြီ။',
    availableTitle: 'အဆင်မွမ်းအသစ် ရရှိနိုင်သည်',
    availableBody: 'OpenAmer ဗားရှင်အသစ် ရနိုင်သည်။',
    availableTitleBackend: 'နောက်ကွယ်အဆင်မွမ်း ရရှိနိုင်သည်',
    availableBodyBackend: 'ချိတ်ဆက်ထားသော OpenAmer နောက်ကွယ်၏ နောက်ဆုံးဗားရှင် ပြင်ဆင်ရန် အသင့်ဖြစ်ပါပြီ။',
    availableBodyNoChangelog:
      'ဗားရှင်အသစ် အသင့်ဖြစ်ပါပြီ။ ဤထည့်သွင်းအမျိုးအစားအတွက် ထုတ်လွှင်မှတ်တမ်းများ မရရှိနိုင်ပါ။',
    updateNow: 'ယခုတင်မွမ်းပါ',
    maybeLater: 'နောက်မှပြန်မည်',
    manualTitle: 'သင့် စက်ပိုးအခေါ်အောင်မှတစ်ဆင့် အဆင်သတ်မွမ်းရန်',
    manualBody:
      'သင် အမိန့်ကြောင်းလမ်းမှတစ်ဆင့် OpenAmer ကို ထည့်သွင်းခဲ့သဖြင့် အဆင်သတ်မွမ်းမှုများကိုလည်း ထိုမှတ်တမ်းတွင်ပင် လုပ်ဆောင်ပါမည်။ ဤကို သင့်စက်ပိုးအခေါ်အောင်ထဲ ကူးထည့်ပါ။',
    manualPickedUp: 'OpenAmer ကို နောက်တစ်ကြိမ် ဖွင့်တဲ့အခါ အဆင်သတ်မွမ်းမှုအသစ်ကို အလိုအလျောက် ရယူမည်။',
    guiSkewTitle: 'ဒေက်စတောပ် အက်ပ်ကို အဆင်သတ်မွမ်းရန်',
    guiSkewBody:
      'နောက်ကွယ်မှုကို အဆင်သတ်မွမ်းခဲ့သော်လည်း ဤဒေက်စတောပ် အက်ပ် ပက်ကေ့ဂျ်ကို မပြောင်းလဲခဲ့ပါ။ ညီညွတ်အောင် OpenAmer ဒေက်စတောပ် အက်ပ်ကို အဆင်သတ်မွမ်းရန် သို့မဟုတ် ပြန်ထည့်ရန် (သင့် AppImage / .deb / .rpm) လုပ်ပါ။',
    copy: 'ကူးယူရန်',
    copied: 'ကူးယူပြီး',
    done: 'ပြီးပါပြီ',
    applyingBody:
      'OpenAmer အဆင်သတ်မွမ်းသူက အဆင်သတ်မွမ်းမှုကို သီးသန့်ပေါ်တွင် လက်ယူလုပ်ဆောင်ပြီး ပြီးဆုံးတွင် OpenAmer ကို အလိုအလျောက် ပြန်ဖွင့်ပေးပါမည်။ အဆင်သတ်မွမ်းနေစဉ် OpenAmer ကို ကိုယ်တိုင် ပြန်ဖွင့်မည်ကို မလုပ်ပါနှင့်။',
    applyingBodyBackend:
      'ပိုမိုနောက်ကွယ်မှုက အဆင်သတ်မွမ်းမှုကို လုပ်ဆောင်ပြီး ပြန်လည်စတင်မည်။ ပြန်ရောက်လာပါက OpenAmer က အလိုအလျောက် ပြန်ချိတ်ဆက်မည်။',
    applyingClose:
      'အဆင်သတ်မွမ်းမှု လုပ်ဆောင်နေစဉ် ဤပြတ်တောက်မှုက ပိတ်သွားပြီးနောက် OpenAmer က အလိုအလျောက် ပြန်ဖွင့်မည်။',
    errorTitle: 'အဆင်သတ်မွမ်းမှု မပြီးပါ',
    errorBody: 'စိတ်ရှည်ပါစေ — မည်သူမျှ မဆုံးရှုံးခဲ့ပါ။ ယခု ထပ်မံကြိုးစားနိုင်ပါသည်။',
    notNow: 'ယခုမဟုတ်ဘူး',
    applyStatus: {
      preparing: 'နောက်ကွယ်မှု အဆင်သတ်မွမ်းနေပါသည်…',
      pulling: 'နောက်ကွယ်မှု အဆင်သတ်မွမ်းနေပါသည်…',
      restarting: 'အဆင်သတ်မွမ်းမှုကို ဖတ်ရန် နောက်ကွယ်မှုကို ပြန်လည်စတင်နေပါသည်…',
      notAvailable: 'ဤနောက်ကွယ်မှုအတွက် အဆင်သတ်မွမ်းမှု မရှိပါ။',
      failed: 'နောက်ကွယ်မှု အဆင်သတ်မွမ်းမှု မအောင်မြင်ပါ။',
      noReturn:
        'နောက်ကွယ်သော အဝေးချိုင့်စနစ် ပြန်လည်အွန်လိုင်မလာပါ။ အပြင်းအဆင်း မပြီးဆုံးနိုင်ခြင်း မရှိနိုင်သေးသောလျှင် — အဝေးချိုင့်စနစ်အိမ်ရှိကို စစ်ဆေးပါ။'
    },
    appErrors: {
      updateLocked:
        'အပြင်းအဆင်း ပျက်ပန်းခဲ့သည်။ OpenAmer လေးတစ်ခုချင်း သို့မဟုတ် တစ်ခုချင်းတွင် `openamer` ကို လုပ်ဆောင်နေသည့် terminal က ထည့်သွင်းမှုကို ဖွင့်ထားသဖြင့် ဖြစ်ပါသည်။ အတန်းကို ပိတ်ပြီး ထပ်ကြိုးစားပါ။',
      updateFailed:
        'အပြင်းအဆင်း မပြီးဆုံးခဲ့ပါ။ စိတ်ရှည်ပါးမထိပ်ရ — မည်သူမျှ မဆုံးရှုံးခဲ့ပါ။ ယခု ထပ်ကြိုးစားနိုင်ပါသည်။'
    },
    moreChanges: count => `+ ထပ်ဆောင်း အပြောင်းအလဲ ${count} ခု${count === 1 ? '' : 's'} ပါဝင်သည်။`
  },
  install: {
    stageStates: {
      pending: 'ဆိုင်းငံ့ထား',
      running: 'ထည့်သွင်းနေသည်',
      succeeded: 'ပြီးဆုံး',
      skipped: 'ကျော်လို့',
      failed: 'မအောင်မြင်'
    },
    oneTimeTitle: 'OpenAmer အတွက် တစ်ခါတစ်လေ ထည့်သွင်းရန်လိုသည်',
    installCommand: 'ထည့်သွင်းမှု အမိန့်',
    copyCommand: 'အမိန့် ကူးယူရန်',
    viewDocs: 'ထည့်သွင်းမှု စာရွက်စာတမ်းများ ကြည့်ရန်',
    installTo: 'ထည့်သွင်းမည့် နေရာ',
    retryAfterRun: 'ကျွန်ုပ် လုပ်ပြီးပါပြီ -- ထပ်ကြိုးစားပါ',
    setupChoiceTitle: 'OpenAmer Desktop ကို တပ်ဆင်ရန်',
    setupChoiceDesc:
      'ဤအက်ပ်ကို သင့်ရှိပြီးသော OpenAmer gateway နှင့် ချိတ်ဆက်ပါ၊ သို့မဟုတ် ဤကွန်ပျူတာထဲတွင် OpenAmer ကို တိုင်းရင်းထည့်သွင်းပါ။',
    connectExistingTitle: 'ရှိပြီးသော OpenAmer နှင့် ချိတ်ဆက်ရန်',
    connectExistingShort: 'ရှိပြီးသောကို ချိတ်ဆက်ရန်',
    connectExistingDesc:
      'စကားရှင် token သို့မဟုတ် ဘရောက်စာရင်းဝင်ခြင်းဖြင့် အဝေးချိုင့် အဝေးချိုင့်စနစ်ကို သုံးပါ။ တိုင်းရင်း ထည့်သွင်းမှု မစတင်ပါ။',
    installLocalTitle: 'OpenAmer ကို တိုင်းရင်းထည့်သွင်းရန်',
    installLocalDesc:
      'OpenAmer ကို ဒေါင်လုဒ်လုပ်၊ Python ပတ်ဝန်းကျင်ကို ဖန်တီးပါ၊ ပြီးလျှင် backend ကို ဤကွန်ပျူတာတွင် အသုံးပြုပါ။',
    localStartUnavailable: 'ဒေသဖွင့်မှု မစတင်နိုင်ပါ။ OpenAmer Desktop ကို ပြန်လည်စတင်ကာ ထပ်မံကြိုးစားပါ။',
    remoteSetupTitle: 'လက်ရှိ OpenAmer နှင့် ချိတ်ဆက်ပါ',
    remoteSetupDesc:
      'ဂိတ်ဝေ URL ကို ထည့်ပါ။ OpenAmer Desktop က တိုက်ကလေး သို့မဟုတ် ဘရောက်ဇာ ဝင်ရောက်မှု လိုအပ်သည်မှာ သိမ်းဆေးပါမည်။',
    remoteUrlTitle: 'ဂိတ်ဝေ URL',
    remoteUrlDesc: 'အမြဲလ်ဂိတ်ဝေအတွက် https:// ပါဝင်သော OpenAmer ဂိတ်ဝေ၏ အခြေခံ URL ကို သုံးပါ။',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ဂိတ်ဝေ မှတ်ပြန်မှုကို စစ်ဆေးနေသည်...',
    probeError: 'ထို OpenAmer ဂိတ်ဝေကို မရောက်ရှိနိုင်ပါ။',
    identityProvider: 'သင့် အမှတ်စစ်ပေးသူ',
    authTitle: 'မှတ်ပြန်မှု',
    authSignedIn: 'ဘရောက်ဇာတ်များဖြင့် ဝင်ရောက်ခြင်း ပြီးပါပြီ။',
    connected: 'ချိတ်ဆက်ပါပြီ',
    signIn: 'ဝင်ရောက်ပါ',
    enterUrlFirst: 'ဦးစွာ ဂိတ်ဝေ URL ကို ထည့်ပါ။',
    signInIncomplete: 'မှတ်ပြန်မှု မပြီမီခင် ဝင်ရောက်မှုဝင်းကန် ပိတ်သွားပါသည်။',
    tokenTitle: 'စကားရှင်း တိုက်ကလေး',
    tokenDesc: 'အမြဲလ်ဂိတ်ဝေ၏ .env ဖိုင်မှ စကားရှင်း တိုက်ကလေးကို ကူးထည့်ပါ။',
    pasteSessionToken: 'စကားရှင်း တိုက်ကလေး ကူးထည့်ပါ',
    incompleteSignInTest: 'ဤ OAuth-ဂိတ်ဆိုင်ရှိ ဂိတ်ဝေကို စမ်းသပ်မည်များများမတိုင်မီ ဝင်ရောက်ပါ။',
    incompleteTokenTest: 'ဤ gateway ကို စမ်းသပ်မည့်အတွက် အောက်ပါ session token ကို ထည့်ပါ။',
    testConnection: 'ချိတ်ဆက်မှု စမ်းသပ်ပါ',
    applyRemote: 'အသုံးပြုပြီး ပြန်လည်ချိတ်ဆက်ပါ',
    backToSetup: 'နောက်သို့',
    failedTitle: 'တပ်ဆင်မှု မအောင်မြင်ပါ',
    settingUpTitle: 'OpenAmer Agent ကို တည်ဆောက်နေသည်',
    finishingTitle: 'နောက်ဆုံးဆုံး လုပ်ဆောင်နေသည်',
    failedDesc:
      'တပ်ဆင်မှု အဆင့်တစ်ခုခု မအောင်မြင်ပါ။ Windows တွင် OpenAmer CLI သို့မဟုတ် desktop instance အချားတစ်ခုခု အကြောင်းရှိနေသည့်အခါ ဖြစ်နိုင်သည်။ အကြောင်းရှိသော OpenAmer instances အားရပ်ပြီးနောက် ထပ်စမ်းသပ်ပါ။ အပြည့်အစုံ မှတ်တမ်းကို အောက်ပါအသေးစိတ်များ သို့မဟုတ် desktop log တွင် ကြည့်ပါ။',
    activeDesc:
      'ဤသည်မှာ တစ်ခါတလေသော တည်ဆောက်မှု ဖြစ်ပါသည်။ OpenAmer installer က dependencies များကို ဒေါင်းလုဒ်နေပြီး သင့်စက်ကို ဖွဲ့စည်းနေသည်။ နောက်လည်များတွင် ဤအဆင့်ကို ကျော်သွားပါမည်။',
    fetchingManifest: 'Installer manifest ကို ယူယူနေသည်...',
    error: 'အမှား',
    hideOutput: 'Installer output ကို ဖုံးပါ',
    showOutput: 'Installer output ကို ပြပါ',
    noOutput: 'ရလဒ် မရှိသေးပါ။',
    cancelling: 'ပယ်ဖျက်နေသည်...',
    cancelInstall: 'တပ်ဆင်မှု ပယ်ဖျက်ပါ',
    transcriptSaved: 'အပြည့်အစုံ မှတ်တမ်းကို သိမ်းဆည်းထားသည် —',
    copiedOutput: 'ကူးယူပြီး!',
    copyOutput: 'ရလဒ်ကို ကူးယူရန်',
    reloadRetry: 'ပြန်လည်ဖတ်ရေးပြီး ထပ်စမ်းသပ်ပါ',
    unsupportedDesc: platform =>
      `${platform} တွင် အလိုအလျောက် ပထမဆုံးစတင်တပ်ဆင်မှုကို မရနိုင်သေးပါ။ Terminal ကိုဖွင့်ပြီး အောက်ပါ command ကို လုပ်ဆောင်ပါ၊ ထို့နောက် ဤအက်ပ်ကို ပြန်ဖွင့်ပါ။ နောက်တစ်ကြိမ်မှစ၍ ဤအဆင့်ကို ကျော်သွားပါမည်။`,
    authNeedsOauth: provider => `ဤ gateway ကို မစမ်းသပ်မီ ${provider} ဖြင့် အကောင့်ဝင်ပါ။`,
    signInWith: provider => `${provider} ဖြင့် အကောင့်ဝင်ရန်`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} သို့ ချိတ်ဆက်ပြီးပါပြီ။`,
    progress: (completed, total) => `${completed}/${total} အဆင့် ပြီးစီး`,
    currentStage: stage => ` -- ယခု: ${stage}`,
    lines: count => `စာကြောင်း ${count} ${count === 1 ? '' : 's'} ခု`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent ကို သင့်အတွက် သတ်မှတ်ပါ',
    headerDesc: 'စကားပြောရန် မော်ဒယ်ပေးသူကို ချိတ်ဆက်ပါ။ အများစုက နှိပ်တစ်ခုတည်းနဲ့ ချိတ်ဆက်ပါတယ်။',
    preparingInstall: 'OpenAmer ကို ထည့်နေပါသေးတယ်။ ပထမအကြိမ်မှာ လက်ဝယ်မှုသာ မိနစ်ခွန်ကျော်ပါတယ်။',
    starting: 'OpenAmer ကို စတင်နေပါသေးတယ်…',
    lookingUpProviders: 'ပေးသူများကို ရှာဖွေနေပါသေးတယ်...',
    collapse: 'ပေါ်ပိုးပါ',
    otherProviders: 'အခြားပေးသူများ',
    haveApiKey: 'ကျွန်မှာ API key ရှိပါတယ်',
    chooseLater: 'ပေးသူကို နောက်မှ ရွေးမယ်',
    recommended: 'အကြံပြုထားသည်',
    connected: 'ချိတ်ဆက်ပြီးပါပြီ',
    featuredPitch: 'ဒီတစ်ခုတည်းနဲ့ ရှေ့ဆက်မော်ဒယ် ၃၀၀ ခွဲ — OpenAmer ကို အသုံးပြုရန် အကြံပြုထားသည့်နည်းလမ်း',
    fireworksPitch: 'Direct model API — Fireworks ကိုင်းသည့် ရှေ့ဆက်မော်ဒယ်များ',
    openRouterPitch: 'ခုလေးတစ်ခုနဲ့ မော်ဒယ်များရာ — ကောင်းမွန်းသော ပုံမှန်ရွေးချယ်မှု',
    apiKeyOptions: {
      fireworks: {
        description: 'Fireworks AI ကိုင်းသည့် မော်ဒယ်များကို တိုက်ရိုက်အသုံးပြုနိုင်ပါသည်။',
        short: 'တိုက်ရိုက် မော်ဒယ် API'
      },
      openrouter: {
        short: 'ခုလေးတစ်ခုနဲ့ မော်ဒယ်များစွာ',
        description:
          'ခုလေးတစ်ခုတည်းအောက် မော်ဒယ်များစွာကို ပေးသည်။ အသစ်ထည့်မှုများအတွက် ကောင်းမွန်းသော ပုံမှန်ရွေးချယ်မှု။'
      },
      openai: {
        short: 'GPT အဆင့် မော်ဒယ်များ',
        description: 'OpenAI မော်ဒယ်များကို တိုက်ရိုက်အသုံးပြုနိုင်ပါသည်။'
      },
      gemini: {
        short: 'Gemini မော်ဒယ်များ',
        description: 'Google Gemini မော်ဒယ်များကို တိုက်ရိုက်အသုံးပြုရန်။'
      },
      xai: {
        short: 'Grok မော်ဒယ်များ',
        description: 'xAI Grok မော်ဒယ်များကို တိုက်ရိုက်အသုံးပြုရန်။'
      },
      local: {
        short: 'ကိုယ်တိုင်အိမ်တွင် ဖွင့်ထားသည်',
        description:
          'OpenAmer ကို ဒေသမြေနိုင်ရာ သို့မဟုတ် ကိုယ်တိုင်အိမ်တွင်ဖွင့်ထားသော OpenAI-တူညီသည့် endpoint သို့ ညွှန်ချရန် (vLLM, llama.cpp, Ollama, စသည်)။'
      }
    },
    backToSignIn: 'အကောင့်ဝင်မှုသို့ ပြန်သွားရန်',
    getKey: 'key ရယူရန်',
    replaceCurrent: 'လက်ရှိတန်ဖိုးကို အစားထိုးရန်',
    pasteApiKey: 'API key ကူးထည့်ရန်',
    localApiKeyPlaceholder: 'API key (မလိုအပ်ပါ — endpoint က လိုအပ်ပါကသာ)',
    couldNotSave: 'credential ကို သိမ်းဆည်းနိုင်ခဲ့ခြင်း မရှိပါ။',
    connecting: 'ချိတ်ဆက်နေသည်',
    update: 'အသစ်ဖြင့် ပြောင်းလဲရန်',
    flowSubtitles: {
      pkce: 'သင့် browser ကို ဖွင့်၍ အကောင့်ဝင်ပြီးနောက် ဤနေရာတွင် ဆက်လက်ရန်',
      device_code:
        'သင့် browser တွင် အတည်ပြုစစ်ဆေးမှုစာမျက်နှာကို ဖွင့်ပေးပါမည် — OpenAmer သည် အလိုအလျောက် ချိတ်ဆက်ပါမည်',
      external: 'သင့် terminal တွင် တစ်ကြိမ် အကောင့်ဝင်ပြီးနောက် စကားဆိုရန် ပြန်လာပါ'
    },
    signInFailed: 'အကောင့်ဝင်ခြင်း မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။',
    pickDifferentProvider: 'အခြား provider တစ်ခု ရွေးရန်',
    authorizeThere: 'ထိုနေရာတွင် OpenAmer ကို ခွင့်ပြုပေးရန်။',
    copyAuthCode: 'ခွင့်ပြုချက်ကုဒ်ကို ကူးယူပြီး အောက်တွင် ကူးထည့်ပါ။',
    pasteAuthCode: 'ခွင့်ပြုချက်ကုဒ်ကို ကူးထည့်ပါ',
    reopenAuthPage: 'ခွင့်ပြုချက်စာမျက်နှာကို ပြန်ဖွင့်ပါ',
    reopenSignInPage: 'အကောင့်ဝင်စာမျက်နှာကို ပြန်ဖွင့်ပါ',
    waitingAuthorize: 'သင့်မှ ခွင့်ပြုပေးမည်ကို စောင့်ဆိုင်းနေသည်...',
    signedIn: 'အကောင့်ဝင်ပြီးပါပြီ',
    reopenVerification: 'အတည်ပြုချက်စာမျက်နှာကို ပြန်ဖွင့်ပါ',
    copy: 'ကူးယူရန်',
    defaultModel: 'မူလအသုံးပြုသည့် မော်ဒယ်',
    freeTier: 'အခမဲ့အဆင့်',
    pro: 'အဆင့်မြင့်',
    free: 'အခမဲ့',
    change: 'ပြောင်းလဲရန်',
    startChatting: 'စတင်ရန်',
    startingSignIn: provider => `စတင်လော့ဂ်အင်လုပ်နေသည် ${provider}...`,
    verifyingCode: provider => `သင့်ကုဒ်ကို ${provider} ဖြင့်စစ်ဆေးနေသည်...`,
    connectedProvider: provider => `${provider} ချိတ်ဆက်ပြီး`,
    connectedPicking: provider => `${provider} ချိတ်ဆက်ပြီး။ မူလမော်ဒယ်ရွေးချယ်နေသည်...`,
    signInWith: provider => `${provider} ဖြင့်လော့ဂ်အင်`,
    openedBrowser: provider => `သင်၏ဘရောက်ဇာတွင် ${provider} ဖွင့်ခဲ့သည်။`,
    autoBrowser: provider =>
      `သင်၏ဘရောက်ဇာတွင် ${provider} ဖွင့်ခဲ့သည်။ OpenAmer ကို အဲဒီမှာ ခွင့်ပြုပါက သင်အလိုအလျောက်ချိတ်ဆက်မည် — ကူးယူသို့မဟုတ်ထည့်သွင်းရန်မလိုပါ။`,
    externalPending: provider =>
      `${provider} သည်၎င်း၏ CLI မှတစ်ဆင့်လော့ဂ်အင်လုပ်သည်။ တာမန်နယ်တွင် ဤအမိန့်ကိုသုံးပြီး၊ ပြန်လာ၍ "လော့ဂ်အင်ပြီး" ကိုရွေးပါ။`,
    deviceCodeOpened: provider => `သင်၏ဘရောက်ဇာတွင် ${provider} ဖွင့်ခဲ့သည်။ ဤကုဒ်ကိုထိုနေရာတွင်ထည့်ပါ။`,
    price: (input, output) => `${input} အတွင်း / ${output} အပြင် တစ်မိုက်တောက်စီ`,
    docs: provider => `${provider} စာရွက်`
  },
  modelPicker: {
    title: 'မော်ဒယ်ကို ပြောင်းရန်',
    current: 'လက်ရှိ-',
    unknown: '(မသိရှိသော)',
    search: 'ပိုးငောလက်များနှင့် မော်ဒယ်များကို စစ်ဆေးရန်...',
    noModels: 'မော်ဒယ်များ မတွေ့ရှိပါ။',
    addProvider: 'ပိုးငောလက်အသစ် ထည့်သွင်းရန်',
    loadFailed: 'မော်ဒယ်များ ဖတ်နိုင်ခဲ့မှု မရှိပါ',
    noAuthenticatedProviders: 'အတည်ပြုပြီးသော ပေးသန်များ မရှိပါ။',
    pro: 'ပရို',
    proNeedsSubscription: 'ပရိုမော်ဒယ်များအတွက် ပေးဆောင်မှုရှိသော OpenAmer သတ်မတန်းလိုအပ်ပါသည်။',
    free: 'အခမဲ့',
    freeTier: 'အခမဲ့အဆင့်',
    priceTitle: 'သက်တမ်း တစ်သင်းလျှင် ထည့်သွင်းခြင်း/ထုတ်ခြင်း စျေးနှုန်း',
    wasPrice: 'ဖြစ်ခဲ့သည်'
  },
  modelVisibility: {
    title: 'မော်ဒယ်များ',
    search: 'မော်ဒယ်များ ရှာဖွေရန်',
    noAuthenticatedProviders: 'အတည်ပြုပြီးသော ပေးသန်များ မရှိပါ။',
    addProvider: 'ပေးသန်ထည့်ရန်…'
  },
  shell: {
    windowControls: 'အခန်းထိန်းချုပ်များ',
    paneControls: 'ပိုင်းထိန်းချုပ်များ',
    appControls: 'အက်ပ်ထိန်းချုပ်များ',
    modelMenu: {
      search: 'မော်ဒယ်များ ရှာဖွေရန်',
      noModels: 'မော်ဒယ်များ မတွေ့ရှိပါ',
      editModels: 'မော်ဒယ်များ တည်းဖြတ်ရန်…',
      refreshModels: 'မော်ဒယ်များ ပြန်ဖတ်ရန်',
      fast: 'လျင်မြန်'
    },
    modelOptions: {
      noOptions: 'ဤမော်ဒီလ်အတွက် ရွေးစားချက်မရှိပါ',
      options: 'ရွေးစားချက်များ',
      thinking: 'စဉ်းစားနေသည်',
      fast: 'မြန်မြန်',
      effort: 'အလှုပ်စွမ်း',
      minimal: 'အနည်းဆုံး',
      low: 'နိမ့်',
      medium: 'အလယ်',
      high: 'မြင့်',
      xhigh: 'အလွန်မြင့်',
      max: 'အမြင့်ဆုံး',
      ultra: 'အလွန်အစွန်ဆုံး',
      updateFailed: 'မော်ဒီလ်ရွေးစားချက် မွမ်းမံခြင်း မအောင်မြင်ပါ',
      fastFailed: 'မြန်မြန်သောမုဒ် မွမ်းမံခြင်း မအောင်မြင်ပါ'
    },
    gatewayMenu: {
      gateway: 'ဂိတ်ဝေယျ',
      connected: 'ချည်နှောက်ထားသည်',
      connecting: 'ချည်နှောက်နေသည်',
      offline: 'အွန်လိုင်မရှိပါ',
      inferenceReady: 'ခန့်ဖြင့်မှု အသင့်သည်',
      inferenceNotReady: 'ခန့်ဖြင့်မှု အသင့်မဟုတ်ပါ',
      checkingInference: 'အနုင်းစစ်မှု စစ်ဆေးနေသည်',
      disconnected: 'ချိတ်ဆက်မှု ပိတ်နေသည်',
      openSystem: 'စစ်ပွာကို ဖွင့်ပါ',
      recentActivity: 'လွန်ခဲ့သော လှုပ်ရှားမှုများ',
      viewAllLogs: 'မှတ်တမ်းအားလုံးကို ကြည့်ပါ →',
      messagingPlatforms: 'မက်ဆေ့ဂျင်းပလက်ဖောင်းများ',
      connection: label => `ချိတ်ဆက်မှု: ${label}`
    },
    approvalMode: {
      title: 'အတည်ပြုမှု မုဒ်',
      manual: 'လက်ဖြင့်',
      manualDescription: 'အတည်ပြုမှု လိုအပ်သော လုပ်ဆောင်ခြင်းများကို မလုပ်ခင် မေးပါ',
      smart: 'အလိုအလျောက်',
      smartDescription: 'လုပ်ဆောင်ခြင်းများကို အလိုအလျောက် တွင်းဝင်စစ်ပြီး လိုအပ်ပါက မေးပါ',
      off: 'ပိတ်',
      offDescription: 'အတည်ပြုမှု မေးခွန်းများမရှိဘဲ လုပ်ဆောင်ပါ',
      ariaLabel: mode => `အတည်ပြုမှုမုဒ်- ${mode}`
    },
    statusbar: {
      unknown: 'မသိ',
      restart: 'ပြန်စတင်ပါ',
      update: 'အဆင့်မြင့်တင်ပါ',
      updateInProgress: 'အဆင့်မြင့်တင်နေသည်',
      closeCommandCenter: 'အမိန့်ဌက်တွင်းကို ပိတ်ပါ',
      openCommandCenter: 'အမိန့်ဌက်တွင်းကို ဖွင့်ပါ',
      showTerminal: 'တာမီနယ်ကို ပြပါ',
      hideTerminal: 'တိုင်းရင်းကို ဖျောက်ရန်',
      gateway: 'ဂိတ်ဝေး',
      gatewayReady: 'အသင့်အနေ',
      gatewayNeedsSetup: 'တည်ဆောက်မှု လိုအပ်သည်',
      gatewayChecking: 'စစ်ဆေးနေသည်',
      gatewayConnecting: 'ချိတ်ဆက်နေသည်',
      gatewayOffline: 'အွန်လိုင်မရှိ',
      gatewayRestarting: 'ပြန်လည်စတင်နေသည်…',
      gatewayTitle: 'OpenAmer ခန့်သာမှု ဂိတ်ဝေး အခြေအနေ',
      agents: 'အက်စေနများ',
      closeAgents: 'အက်စေနများကို ပိတ်ရန်',
      openAgents: 'အက်စေနများကို ဖွင့်ရန်',
      cron: 'အချိန်ဇယား',
      openCron: 'အချိန်ဇယားအလုပ်များကို ဖွင့်ရန်',
      webhooks: 'ဝဘ်ခွပ်များ',
      openWebhooks: 'ဝဘ်ခွပ်များကို ဖွင့်ရန်',
      starmap: 'မှတ်တမ်း ဂရှပ်',
      openStarmap: 'မှတ်တမ်း ဂရှပ်ကို ဖွင့်ရန်',
      turnRunning: 'လည်ပတ်နေသည်',
      currentTurnElapsed: 'လက်ရှိ အကြောင်းကြာ ကုန်ချိန်',
      contextUsage: 'အကြောင်းအရာ အသုံးပြုမှု',
      contextUsagePanel: {
        categories: {
          conversation: 'စကားဝိသာ',
          memory: 'မှတ်တမ်း',
          rules: 'စည်းမျဉ်းများ',
          skills: 'ကျွမ်းကျင်များ',
          subagent_definitions: 'ဒုတိယအကူ သတ်မှတ်ချက်များ',
          system_prompt: 'စစ်မက် ပြောဆိုချက်',
          tool_definitions: 'လုပ်ငန်းစနစ် သတ်မှတ်ချက်များ',
          mcp: 'MCP'
        },
        empty: 'အကြောင်းအရာ ဒေတာမရှိသေးပါ',
        loading: 'အသုံးပြုမှု ခွဲခြမ်းမှုကို ဖတ်နေသည်…',
        title: 'အကြောင်းအရာ အသုံးပြုမှု',
        percentFull: percent => `${percent}% ပြည့်`,
        tokenSummary: (used, max) => `${used} / ${max} တိုကင်`
      },
      openContextUsage: 'အကြောင်းအရာ အသုံးပြုမှု ခွဲခြမ်းမှုကို ဖွင့်ပါ',
      session: 'အစ်းနှင့်',
      runtimeSessionElapsed: 'အစ်းနှင့် ကြာချိန်',
      yoloOn:
        'YOLO ဖွင့်နေသည် — အန္တရာယ်ရှိသော ကွေ့ပို့စတို့ကို အလိုအလျောက် ခွင့်ပြုနေသည်။ ပိတ်ရန် နှိပ်ပါ။ Shift+click ဖြင့် တစ်ဝှမ်းတလုံးတွင် ပြောင်းလဲပေးသည်။',
      yoloOff:
        'YOLO ပိတ်နေသည် — အန္တရာယ်ရှိသော ကွေ့ပို့စတို့ကို အလိုအလျောက် ခွင့်ပြုရန် နှိပ်ပါ။ Shift+click ဖြင့် တစ်ဝှမ်းတလုံးတွင် ပြောင်းလဲပေးသည်။',
      modelNone: 'မရှိ',
      noModel: 'မော်ဒယ်မရှိ',
      switchModel: 'မော်ဒယ်ပြောင်းပါ',
      openModelPicker: 'မော်ဒယ် ရွေးချယ်စီးရင်မ် ဖွင့်ရန်',
      modelPinned: 'သင်က ချိတ်ထားသည်။ ဆက်ဖောက်စကားများတွင် Settings မူလအစား ဤကို သုံးပါမည်',
      commitsBehind: (count, branch) => `${count} ကော်မစ်${count === 1 ? '' : 's'} ${branch} နောက်ကျနေ`,
      desktopVersion: version => `OpenAmer ဒက်စတော့ v${version}`,
      backendVersion: version => `နောက်ခံစနစ် v${version}`,
      clientLabel: version => `ကလိုင်းယန့် v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remote- ${host}`,
      connectionCloud: host => `Cloud- ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud ${host} တွင် ချိတ်ဆက်ထားသည် · စီမံရန် နှိပ်ပါ`,
      connectionSshTooltip: host => `SSH မှတစ်ဆင့် ${host} တွင် ချိတ်ဆက်ထားသည် · စီမံရန် နှိပ်ပါ`,
      connectionRemoteTooltip: host => `remote backend ${host} တွင် ချိတ်ဆက်ထားသည် · စီမံရန် နှိပ်ပါ`,
      backendLabel: version => `နောက်ခံစနစ် v${version}`,
      commit: sha => `ကော်မစ် ${sha}`,
      branch: branch => `ဘရန်ချ် ${branch}`,
      subagents: count => `${count} ခွဲအေးဂျင့်${count === 1 ? '' : 's'}`,
      failed: count => `${count} မအောင်မြင်ပါ`,
      running: count => `${count} လည်ပတ်နေသည်`,
      modelTitle: (provider, model) => `မော်ဒယ် · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'ညာဘက် လေးထွက်ခေါင်းစီး',
    panelsAria: 'ညာဘက် လေးထွက်ခေါင်းစီး ပန်းချီးများ',
    files: 'ဖိုင်စနစ်',
    terminal: 'တာမီနယ်',
    noFolderSelected: 'ဖိုင်တိုက် မရွေးထား',
    changeCwdTitle: 'လုပ်ဆောင်ရာ ဖိုင်တိုက် ပြောင်းရန်',
    remotePickerTitle: 'အဝေးကုန် ဖိုင်တိုက် ရွေးရန်',
    remotePickerDescription: 'ချိတ်ဆက်ထားသော နောက်ဆုတ်တွင် ဖိုင်တိုက်များ ရှာဖွေရန်။',
    remotePickerSelect: 'ဖိုင်တိုက် ရွေးရန်',
    openFolder: 'ဖိုင်တိုက် ဖွင့်ရန်',
    refreshTree: 'အပူတိုက်ကို ပြန်ဖတ်ရန်',
    collapseAll: 'ဖိုင်တိုက်အားလုံး ပေါ်ပေါက်ဖွဲ့ရန်',
    previewUnavailable: 'ပြန်ကြည့်ခြင်း မရှိနိုင်',
    noProjectTitle: 'ပရောဂျစ် မရှိ',
    noProjectBody: 'ပရောဂျစ်တစ်ခု ဖွင့်၍ ဖိုင်များကို ရှာကြည့်ပြီး ပြောင်းလဲမှုများ စစ်ဆေးရန်။',
    noProjectOpen: 'ပရောဂျစ် မဖွင့်ထား',
    noDiffs: 'ကွာခြားချက် မရှိ',
    unreadableTitle: 'မဖတ်နိုင်',
    emptyTitle: 'ဗလာ',
    emptyBody: 'ဤဖိုင်တွဲသည် ဗလာဖြစ်နေသည်။',
    treeErrorTitle: 'ဖွဲ့စည်းပုံ အမှား',
    treeErrorBody: 'ဖိုင်တွဲပုံကို ရေးဆွဲရာတွင် ဖိုင်တွဲပုံသည် အမှားတစ်ခု ဖြစ်ပွားခဲ့သည်။',
    tryAgain: 'ထပ်မံကြိုးစားပါ',
    loadingTree: 'ဖိုင်တွဲပုံ ဖွင့်နေသည်',
    loadingFiles: 'ဖိုင်များ ဖွင့်နေသည်',
    terminalHide: 'တာ်ဒီနယ် ဖုံးပါ',
    terminalsAria: 'တာ်ဒီနယ်များ',
    terminalNew: 'တာ်ဒီနယ်အသစ်',
    terminalCloseOthers: 'အခြားများ ပိတ်ပါ',
    terminalCloseAll: 'အားလုံး ပိတ်ပါ',
    addToChat: 'ခိုင်းတိုင််သို့ ထည့်ပါ',
    folderTip: cwd => `${cwd} — ဖိုလ်ဒါပြောင်းရန် နှိပ်ပါ`,
    couldNotPreview: path => `${path} ကို ကြိုတင်မကြည့်နိုင်ပါ`,
    unreadableBody: error => `ဤဖိုဒါ (${error}) ကို ဖတ်၍မရပါ`
  },
  preview: {
    tab: 'အကြည့်ရှုမှု',
    closeOthers: 'အခြားများ ပိတ်ပါ',
    closeToRight: 'ညာဘက်များ ပိတ်ပါ',
    closeAll: 'အားလုံး ပိတ်ပါ',
    closePane: 'အကြည့်ရှုပန်းကား ပိတ်ပါ',
    loading: 'အကြည့်ရှုမှု ဖွင့်နေသည်',
    unavailable: 'အကြည့်ရှုမှု မရနိုင်ပါ',
    opening: 'ဖွင့်နေသည်...',
    hide: 'ဖျောက်ပါ',
    openPreview: 'အမှီမြန်းကိုဖွင့်ပါ',
    openInBrowser: 'ဘရာဆာတွင်ဖွင့်ပါ',
    linkHint: 'အမှီမြန်းပိုင်းအတွက် ⌘/Ctrl-click',
    sourceLineTitle: 'ရွေးချယ်ရန် နှိပ်ပါ · တိုးချယ်ရန် shift-click ပါ · composer သို့ ဆွဲပါ',
    source: 'မူရင်း',
    renderedPreview: 'အမှီမြန်း',
    diff: 'ကွာခြားချက်',
    unknownSize: 'အရွယ်အစား မသိ',
    binaryTitle: 'ဤသည်မှာ ဒုတ်ဖိုင်ဖိုင်သည်',
    largeTitle: 'ဤဖိုင်သည် ကြီးသည်',
    previewAnyway: 'အမှီမြန်းကို ပင်မလိုကြောင်း ဖွင့်ကြည့်ပါ',
    truncated: 'ပထမ 512 KB ကို ပြထားသည်။',
    noInlineTitle: 'တွင်းအမှီမြန်း မရှိပါ',
    edit: 'တည်းဖြတ်ပါ',
    editing: 'တည်းဖြတ်နေသည်',
    unsavedChanges: 'မသိမ်းဆုံးရသော ပြောင်းလဲမှုများ',
    diskChangedTitle: 'ဖိုင်သည် ဒစ်ကွင့်တွင် ပြောင်းလဲသွားသည်',
    diskChangedBody:
      'ဤဖိုင်သည် သင့်ဖွင့်ချိန်ကတည်းက ပြောင်းလဲခဲ့သည်။ ၎င်းကို သင့်ဗားစနှင့် အစားထိုးမည်လား၊ သို့မဟုတ် သင့်တည်းဖြတ်မှုများကို ပယ်ဖျက်၍ ပြန်ဖတ်မလား။',
    overwrite: 'အစားထိုးရန်',
    discardReload: 'ပယ်ဖျက်ပြီး ပြန်ဖတ်ရန်',
    console: {
      deselect: 'အချက်အလက်ကို ရွေးချယ်မှုမှ ဖယ်ရှားရန်',
      select: 'အချက်အလက်ကို ရွေးချယ်ရန်',
      copyFailed: 'ကွန်ဆိုလ်အထွက်ကို မဖိုးနိုင်ခဲ့ပါ',
      copyEntry: 'ဤအချက်အလက်ကို ဖိုးရန်',
      sendEntry: 'ဤအချက်အလက်ကို စကားဝိုင်းသို့ ပို့ရန်',
      resize: 'မူးရင်းစစ်ဆေးမှု အရွယ်အစား ပြန်လည်သတ်မှတ်ရန်',
      title: 'မူးရင်းစစ်ဆေးမှု',
      sendToChat: 'စကားဝိုင်းသို့ ပို့ရန်',
      copySelected: 'ရွေးချယ်ထားသည်ကို ကလီပ်ဘုတ်သို့ ဖိုးရန်',
      copyAll: 'အားလုံးကို ကလီပ်ဘုတ်သို့ ဖိုးရန်',
      copy: 'ဖိုးရန်',
      clear: 'ရှင်းလင်းရန်',
      empty: 'ကွန်ဆိုလ်မက်ဆေ့ဂျ်များ မရှိသေးပါ။',
      promptHeader: 'မူးရင်းစစ်ဆေးမှု:',
      sentTitle: 'စကားဝိုင်းသို့ ပို့ပြီးပါပြီ',
      messages: count => `ကွန်ဆိုးလ် မက်ဆေ့ချ် ${count} ခု`,
      selected: count => `${count} ခု ရွေးထားသည်`,
      sentMessage: count => `${count} လော့ဂ် မှတ်တမ်း ${count === 1 ? 'y' : 'ies'} ကို ကွန်ပိုဇာသို့ ထည့်ထားသည်`
    },
    web: {
      appFailedToBoot: 'မူးရင်းအက်ပ် မစတင်နိုင်ခဲ့ပါ',
      serverNotFound: 'ဆာဗာ မတွေ့ရှိပါ',
      failedToLoad: 'မူးရင်းကို မဖတ်နိုင်ခဲ့ပါ',
      tryAgain: 'ထပ်စမ်းကြည့်ပါ',
      restarting: 'OpenAmer ကို ပြန်လည်စတင်နေသည်...',
      askRestart: 'OpenAmer ကို ဆာဗာကို ပြန်လည်စတင်ရန် ပြောပါ',
      restartingTitle: 'ပြန်လည်ကြည့်ဆာဗာကို ပြန်လည်စတင်နေသည်',
      restartingMessage:
        'OpenAmer က နောက်ကွယ်တွင် အလုပ်လုပ်နေသည်။ တိုးမျက်နှာ ကွန်ဆိုလ်တွင် တိုးမျက်နှာကို စောင့်ကြည့်ပါ။',
      restartFailed: 'ဆာဗာကို ပြန်လည်စတင်ခြင်း မအောင်မြင်ပါ',
      hideConsole: 'ပြန်လည်ကြည့်ဆာဗာကို ဖျောက်ပါ',
      showConsole: 'ပြန်လည်ကြည့်ဆာဗာကို ပြပါ',
      hideDevTools: 'ပြန်လည်ကြည့် DevTools ကို ဖျောက်ပါ',
      openDevTools: 'ပြန်လည်ကြည့် DevTools ကို ဖွင့်ပါ',
      unknownError: 'အမျိုးမသိထားသော အမှား',
      restartedTitle: 'ပြန်လည်ကြည့်ဆာဗာကို ပြန်လည်စတင်ပြီးပါပြီ',
      reloadingNow: 'ပြန်လည်ကြည့်မှုကို ယခု ပြန်လည်ဖတ်နေသည်။',
      restartFailedTitle: 'ပြန်လည်ကြည့်မှုကို ပြန်လည်စတင်ခြင်း မအောင်မြင်ပါ',
      restartFailedMessage: 'OpenAmer က ဆာဗာကို ပြန်လည်မစတင်နိုင်ပါ။',
      stillWorking:
        'OpenAmer က နောက်ကွယ်တွင် ဆက်လက်အလုပ်လုပ်နေသော်လည်း ပြန်လည်စတင်မှုရလဒ် မရောက်သေးပါ။ ဆာဗာကိုင်းက ရှေ့တွင် အလုပ်လုပ်နေနိုင်သည်။',
      workspaceReloading: 'လုပ်ငန်းချိန်ပြောင်းလဲသဖြင့် ပြန်လည်ကြည့်မှုကို ပြန်လည်ဖတ်နေသည်',
      moduleMimeDescription:
        'Module scripts များကို မှားသော MIME type ဖြင့် ဝန်ဆောင်နေသည်။ ယခုအခြေအနေက ပုံမှန်သော ဖိုင်ဆာဗာတစ်ခုက Vite/React အက်ပ်ကို ဝန်ဆောင်နေခြင်းကြောင့် ဖြစ်ပါသည်။',
      unreachableDescription: 'ပြန်လည်ကြည့်မှုစာမျက်နှာကို မရောက်နိုင်ပါ။',
      fallbackTitle: 'ပြန်လည်ကြည့်မှု',
      lookingRestart: taskId => `OpenAmer သည် ပြန်လည်စတင်ရန် preview server ကို ရှာဖွေနေသည် (${taskId})`,
      startRestartFailed: message => `Server ပြန်လည်စတင်ခြင်းကို မလုပ်ဆောင်နိုင်ပါ- ${message}`,
      finishedRestarting: message =>
        `OpenAmer သည် preview server ကို ပြန်လည်စတင်ခြင်း ပြီးဆုံးပါပြီ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server ပြန်လည်စတင်ခြင်း မအောင်မြင်ပါ- ${message}`,
      fileChanged: url => `ဖိုင်ပြောင်းလဲသွားသည်၊ preview ကို ပြန်တင်နေသည်- ${url}`,
      filesChanged: (count, url) => `ဖိုင် ပြောင်းလဲမှု ${count} ခု၊ အစမ်းကြည့်ကို ပြန်တင်နေသည်: ${url}`,
      watchFailed: message => `preview ဖိုင်ကို စောင့်ကြည့်၍မရပါ- ${message}`,
      loadFailedConsole: (code, message) => `တင်ခြင်း မအောင်မြင်ပါ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} ကို ဖွင့်ပါ`
    },
    closeTab: label => `${label} ကို ပိတ်ပါ`,
    binaryBody: label => `${label} ကို ကြိုတင်ကြည့်ရှုရာတွင် ဖတ်မရသော စာသားများ ပေါ်လာနိုင်သည်`,
    largeBody: (label, size) => `${label} သည် ${size} ဖြစ်သည်။ OpenAmer သည် ပထမ 512 KB ကိုသာ ပြသမည်။`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ကို အကြောင်းအရာအဖြစ် ဆက်ပူးတွဲနိုင်သည်။`,
    saveFailed: message => `သိမ်းဆည်း၍မရပါ- ${message}`
  },
  zones: {
    showHeader: 'ခေါင်းစဉ်ပြထားရန်',
    hideHeader: 'ခေါင်းစဉ်ဖုံးရန်',
    minimize: 'အနည်းဆုံးသောအောင်လုပ်ရန်',
    restore: 'ပြန်လည်ဖွင့်ရန်',
    closeRunningTitle: 'အလုပ်လုပ်နေသော တပ်းကို ပိတ်မည်လား?',
    closeRunningBody:
      'ဤစကားက မလုပ်ဆောင်နေသေး (သို့မဟုတ် သင့်သွင်းချက်ကို စောင့်ဆိုင်းနေသည်)။ တပ်းကို ပိတ်လိုက်ပါက ဖုံးသွားမည်ဖြစ်သော်လည်း စကားသည် ဆက်လက်တိုးမှုကို ထိန်းသိမ်းထားပြီး ရေဘူးဘားမှ ပြန်လည်ဖွင့်နိုင်သည်။',
    closeRunningConfirm: 'တပ်းပိတ်ရန်',
    closeOthers: 'အခြားတပ်းများပိတ်ရန်',
    closeToRight: 'ညာဘက်ရှိ တပ်းများပိတ်ရန်',
    closeAll: 'တပ်းအားလုံးပိတ်ရန်',
    newSessionTab: 'စကားအသစ်တပ်း',
    dirUp: 'အပေါ်',
    dirDown: 'အောက်',
    dirLeft: 'ဘယ်',
    dirRight: 'ညာ',
    pluginDisabledBody: 'ပိုင်းကို ပြန်လည်ဖွင့်ရန် ဆက်တင်များ → ပလက်ဂင်များတွင် ပြန်လည်ဖွင့်ပါ။',
    editTitle: 'အပြင်အဆင်များ',
    editHint:
      'အပြင်အဆင်တစ်ခုကို ရွေးချယ်ပါ။ သို့မဟုတ် ပိုင်းအပိုင်းများကို ဇုန်းများအကြား ဆွဲနိုင်သည်။ ဇုန်းတစ်ခုကို ညာဘက်နှိပ်၍ နှစ်ပိုင်းခွဲနိုင်သည်။',
    reset: 'ပြန်လည်သတ်မှတ်ရန်',
    templates: 'ပုံစံများ',
    custom: 'စိတ်ကူးပြုစုံ',
    newGridLayout: 'အသစ် ဂရိတ်အပြင်အစီအစဉ်',
    saveCurrentAs: 'လက်ရှိအစီအစဉ်ကို မော်ဒယ်အဖြစ် သိမ်းဆည်းရန်',
    nameLayoutPlaceholder: 'ဤအပြင်အစီအစဉ်ကို အမည်ပေးရန်…',
    zoneEditorTitle: 'ဇုန် တည်းဖြတ်သူ',
    editorHintPre: 'နှိပ်၍ ဝေခွဲရန် ·',
    editorHintPost: 'လိုင်းကို လှန်သည် · ဇုန်များကို ဆွဲပြီး ပေါင်းစပ်ရန် · အတူတွေ့နေရာကို ဆွဲ၍ အရွယ်အစားပြောင်းရန်',
    templateColumns: 'ကောက်လံများ',
    templateRows: 'အတန်းများ',
    templateGrid: 'ဂရိတ်',
    templatePriority: 'ဦးစားပေးမှု',
    saveApply: 'သိမ်းဆည်းပြီး အသုံးချရန်',
    notExpressible: 'ဤအစီအစဉ်သည် ရင်းနှီးစပ်နေသည် (ပင်ဝှီလ) — အတွင်းချခွဲမှုများဖြင့် မသို့ဟုတ်ကဲ့ မဖော်ပြနိုင်သေး',
    split: dir => `${dir} ကို ခွဲပါ`,
    move: dir => `${dir} ကို ရွှေ့ပါ`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" ကို ပိတ်ထားသည်`,
    missingPane: paneId => `pane ပျောက်ဆုံးနေသည်- ${paneId}`,
    deletePreset: name => `${name} ကို ဖျက်ပါ`,
    zoneTag: index => `ဇုန် ${index}`,
    mergeZones: count => `${count} ဇုန်များကို ပေါင်းပါ`,
    customZoneName: count => `စိတ်ကြိုက် ${count}-ဇုန်`,
    layoutNamePlaceholder: fallback => `Layout အမည် (${fallback})`,
    zoneCount: count => `ဇုန် ${count} ခု`
  },
  assistant: {
    thread: {
      loadingSession: 'အစည်းအဝေးကို ဖွင့်ဆွေးနေသည်',
      showEarlier: 'ယခင်မကြားခဲ့သော မက်ဆေ့ဂျ်များကို ပြရန်',
      loadingResponse: 'OpenAmer က တုံ့ပြန်ချက်ကို ဖွင့်ဆွေးနေသည်',
      thinking: 'တွေးခေါန်းနေသည်',
      copy: 'ကူးယူရန်',
      refresh: 'ပြန်ဖတ်ရန်',
      moreActions: 'လုပ်ဆောင်ချက်များ ထပ်မံ',
      branchNewChat: 'ခေတ်စားပြောင်းတွင် အသောင်းဖွဲ့',
      dismissError: 'အမှားကို ပယ်ဖျက်',
      readAloudFailed: 'ကြားဖတ်ခြင်း မအောင်မြင်',
      preparingAudio: 'အသံပြုပြင်နေသည်...',
      stopReading: 'ကြားဖတ်ခြင်း ရပ်',
      readAloud: 'ကြားဖတ်',
      editMessage: 'မက်ဆေ့ဂျ် တည်းဖြတ်',
      expandMessage: 'မက်ဆေ့ဂျ် ဖွင့်',
      scrollToBottom: 'အောက်ဆုံးသို့ လှိမ့်',
      stop: 'ရပ်',
      restorePrevious: 'ယခင် အမှတ်အသားကို ပြန်လည်သုံးသပ်',
      restoreCheckpoint: 'အမှတ်အသားကို ပြန်လည်သုံးသပ်',
      restoreFromHere: 'အမှတ်အသားကို ပြန်လည်သုံးသပ် — ဤအခေါင်းစဉ်မှ ပြန်လည်လုပ်',
      restoreTitle: 'ဤအမှတ်အသားသို့ ပြန်လည်သုံးသပ်မည်လား?',
      restoreBody:
        'ဤအခေါင်းစဉ်နောက်ရှေ့ရှိ အားလုံးကို စကားဝှေ့ပိုင်းမှ ဖျက်လိမ့်ပြီး အခေါင်းစဉ်ကို ဤနေရာမှ ပြန်လည်လုပ်ပါမည်။',
      restoreConfirm: 'ပြန်လည်သုံးသပ်ပြီး ပြန်လည်လုပ်',
      restoreNext: 'နောက်အမှတ်အသားကို ပြန်လည်သုံးသပ်',
      goForward: 'ရှေ့သို့သွား',
      sendEdited: 'တည်းဖြတ်ထားသော မက်ဆေ့ဂျ် ပို့',
      attachingFile: 'ပူးတှက်နေသည်…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ယနေ့၊ ${time}`,
      yesterday: time => `မနေ့က၊ ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway မချိတ်ဆက်ထားပါ',
      sendFailed: 'အတည်ပြုမှု အဖြေကို မလွှတ်နိုင်ပါ',
      run: 'လုပ်ဆောင်ပါ',
      command: 'အမိန့်',
      moreOptions: 'အတည်ပြုမှု နောက်ထပ် ရွေးစရာများ',
      allowSession: 'ဤအစ်ကိုက်ကို ခွင့်ပြုပါ',
      alwaysAllowMenu: 'အပြုံလျက် ခွင့်ပြုပါ…',
      jumpToApproval: 'အတည်ပြုမှု လိုအပ်ပါသည်',
      reject: 'ငြင်းပယ်ပါ',
      alwaysTitle: 'ဤအမိန့်ကို အပြုံလျက် ခွင့်ပြုမည်လား?',
      alwaysAllow: 'အပြုံလျက် ခွင့်ပြုပါ',
      alwaysDescription: pattern =>
        `ဤသည်မှာ “${pattern}” ပုံစံကို သင်၏ အမြဲတမ်းခွင့်ပြုစာရင်း (~/.openamer/config.yaml) သို့ ထည့်သွင်းမည်ဖြစ်သည်။ OpenAmer သည် ဤ session သို့မဟုတ် နောင်တွင် ဤကဲ့သို့သော အမိန့်များအတွက် ထပ်မံမမေးတော့ပါ။`
    },
    clarify: {
      notReady: 'ရှင်းလင်းချက် တောင်းဆိုချက်သည် အဆင်သင့်မဟုတ်သေးပါ',
      gatewayDisconnected: 'OpenAmer gateway မချိတ်ဆက်ထားပါ',
      sendFailed: 'ရှင်းလင်းချက် အဖြေကို မလွှတ်နိုင်ပါ',
      loadingQuestion: 'မေးခွန်းကို ဖတ်နေပါသည်…',
      other: 'အခြား (အဖြေကို ရိုက်ထည့်ပါ)',
      placeholder: 'အဖြေကို ရိုက်ထည့်ပါ…',
      skip: 'ကျော်လိုက်ပါ။',
      skipped: 'ကျော်လိုက်ပါပြီ။',
      continueLabel: 'ဆက်လက်ပါ',
      lateAnswerTip: 'ဤအဖြေကို လုပ်ဆောင်ချက်အဖြစ် ရေးဆွဲရန်',
      lateAnswerHint: 'ဤပြေးစာကို မစောင့်တော့ပါ။ လုပ်ဆောင်ချက်အဖြစ် ရေးဆွဲရန် ရွေးချယ်စရိတ်တစ်ခုကို ရွေးပါ။',
      lateAnswer: (question, choice) => `Re: "${question}" — ကျွန်ုပ်၏ အဖြေ- ${choice}`
    },
    tool: {
      code: 'ကုဒ်',
      copyCode: 'ကုဒ်ကိုယ်တိုင်းရန်',
      renderingImage: 'ပုံဖော်ခြင်း',
      copyOutput: 'ရလဒ်ကိုယ်တိုင်းရန်',
      copyCommand: 'အမိန့်ကိုယ်တိုင်းရန်',
      copyContent: 'အကြောင်းအရာကိုယ်တိုင်းရန်',
      copyUrl: 'URL ကိုယ်တိုင်းရန်',
      copyResults: 'ရလဒ်များကိုယ်တိုင်းရန်',
      copyQuery: 'မေးခွန်းကိုယ်တိုင်းရန်',
      copyFile: 'ဖိုင်ကိုယ်တိုင်းရန်',
      copyPath: 'လမ်းကြောင်းကိုယ်တိုင်းရန်',
      outputAlt: 'အကျိန်ဆက်အမျိန်',
      rawResponse: 'ကြမ်းတမ်းတိုင်းတုံ့ပြန်ချက်',
      copyActivity: 'လုပ်ဆောင်ချက်ကိုယ်တိုင်းရန်',
      recoveredOne: 'အဆင့် ၁ မအောင်မြင်ပြီးနောက် ပြန်လည်ရရှိခဲ့သည်',
      failedOne: 'အဆင့် ၁ မအောင်မြင်ခဲ့သည်',
      statusRunning: 'လုပ်ဆောင်နေသည်',
      statusError: 'အမှားအယောင်',
      statusRecovered: 'ပြန်လည်ရရှိပြီး',
      statusDone: 'ပြီးပါပြီ',
      actions: {
        read: 'ဖတ်ပြီး',
        reading: 'ဖတ်နေသည်',
        opened: 'ဖွင့်ပြီး',
        opening: 'ဖွင့်နေသည်',
        failedToOpen: 'ဖွင့်ရန် မအောင်မြင်ပါ',
        searched: 'ရှာဖွေပြီး',
        searching: 'ရှာဖွေနေသည်',
        ran: 'လုပ်ဆောင်ပြီး',
        running: 'လုပ်ဆောင်နေသည်',
        ranCode: 'ကုဒ်ကို လုပ်ဆောင်ပြီး',
        runningCode: 'စကရင်းရေးနေသည်'
      },
      prefixes: {
        browser: 'ဘရာဝက်တာ',
        web: 'ဝက်'
      },
      titles: {
        browser_click: {
          done: 'စာမျက်နှာပေါ်ရှိ အစိတ်အပိုးကို နှိပ်ပြီး',
          pending: 'စာမျက်နှာပေါ်ရှိ အစိတ်အပိုးကို နှိပ်နေသည်',
          pendingAction: 'နှိပ်နေသည်'
        },
        browser_fill: {
          done: 'ပုံစံအကွက်ကို ဖြည့်ပြီး',
          pending: 'ပုံစံအကွက်ကို ဖြည့်နေသည်',
          pendingAction: 'ဖြည့်နေသည်'
        },
        browser_navigate: {
          done: 'စာမျက်နှာကို ဖွင့်ပြီး',
          pending: 'စာမျက်နှာကို ဖွင့်နေသည်',
          pendingAction: 'ဖွင့်နေသည်'
        },
        browser_snapshot: {
          done: 'စာမျက်နှာ ပုံရိပ်ကို ဖမ်းယူပြီး',
          pending: 'စာမျက်နှာ ပုံရိပ်ကို ဖမ်းယူနေသည်',
          pendingAction: 'ဖမ်းယူနေသည်'
        },
        browser_take_screenshot: {
          done: 'မြင်ကောင်းတင်ကို ဖမ်းယူပြီး',
          pending: 'မြင်ကောင်းတင်ကို ဖမ်းယူနေသည်',
          pendingAction: 'ဖမ်းယူနေသည်'
        },
        browser_type: {
          done: 'စာမျက်နှာတွင် ရိုက်ထည့်ပြီး',
          pending: 'စာမျက်နှာတွင် ရိုက်ထည့်နေသည်',
          pendingAction: 'ရိုက်ထည့်နေသည်'
        },
        clarify: {
          done: 'မေးခွန်းမေးပြီး',
          pending: 'မေးခွန်းမေးနေသည်',
          pendingAction: 'မေးခွန်းမေးနေသည်'
        },
        cronjob: {
          done: 'အချိန်ဇယားအလုပ်',
          pending: 'အချိန်ဇယားအလုပ်ကို အချိန်ဇယားမှတ်ပုံတင်နေသည်',
          pendingAction: 'အချိန်ဇယားချရနေသည်'
        },
        edit_file: {
          done: 'ဖိုင်ကို တည်းဖြတ်ပြီး',
          pending: 'ဖိုင်ကို တည်းဖြတ်နေသည်',
          pendingAction: 'တည်းဖြတ်နေသည်'
        },
        execute_code: {
          done: 'ကုဒ်ကို လုပ်ဆောင်လိုက်သည်',
          pending: 'စိတ်ကူးရေးလုပ်နေသည်',
          pendingAction: 'စိတ်ကူးရေးလုပ်နေသည်'
        },
        image_generate: {
          done: 'ပုံကို ထုတ်လုပ်လိုက်သည်',
          pending: 'ပုံထုတ်လုပ်နေသည်',
          pendingAction: 'ထုတ်လုပ်နေသည်'
        },
        list_files: {
          done: 'ဖိုင်များကို စာရင်းပြုလိုက်သည်',
          pending: 'ဖိုင်များကို စာရင်းပြုနေသည်',
          pendingAction: 'စာရင်းပြုနေသည်'
        },
        patch: {
          done: 'ဖိုင်ကို ပြင်ဆင်လိုက်သည်',
          pending: 'ဖိုင်ကို ပြင်ဆင်နေသည်',
          pendingAction: 'ပြင်ဆင်နေသည်'
        },
        read_file: {
          done: 'ဖိုင်ကို ဖတ်လိုက်သည်',
          pending: 'ဖိုင်ကို ဖတ်နေသည်',
          pendingAction: 'ဖတ်နေသည်'
        },
        search_files: {
          done: 'ဖိုင်များကို ရှာဖွေလိုက်သည်',
          pending: 'ဖိုင်များကို ရှာဖွေနေသည်',
          pendingAction: 'ရှာဖွေနေသည်'
        },
        session_search_recall: {
          done: 'အကြောင်းအရာမှတ်တမ်း ရှာဖွေပြီး',
          pending: 'အကြောင်းအရာမှတ်တမ်း ရှာဖွေနေသည်',
          pendingAction: 'ရှာဖွေနေသည်'
        },
        terminal: {
          done: 'အမိန့်ကို လုပ်ဆောင်ပြီး',
          pending: 'အမိန့်ကို လုပ်ဆောင်နေသည်',
          pendingAction: 'လုပ်ဆောင်နေသည်'
        },
        todo: {
          done: 'လုပ်ငန်းစဉ်များ ပြောင်းလဲပြီး',
          pending: 'လုပ်ငန်းစဉ်များ ပြောင်းလဲနေသည်',
          pendingAction: 'ပြောင်းလဲနေသည်'
        },
        vision_analyze: {
          done: 'ပုံကို ခွဲခြမ်းစိတ်ဖြာပြီး',
          pending: 'ပုံကို ခွဲခြမ်းစိတ်ဖြာနေသည်',
          pendingAction: 'ခွဲခြမ်းစိတ်ဖြာနေသည်'
        },
        web_extract: {
          done: 'ဝဘ်ဘုတ်ကို ဖတ်ပြီး',
          pending: 'ဝဘ်ဘုတ်ကို ဖတ်နေသည်',
          pendingAction: 'ဖတ်နေသည်'
        },
        web_search: {
          done: 'ဝဘ်ကို ရှာဖွေပြီး',
          pending: 'ဝဘ်ကို ရှာဖွေနေသည်',
          pendingAction: 'ရှာဖွေနေသည်'
        },
        write_file: {
          done: 'ဖိုင်ကို တည်းဖြတ်ပြီး',
          pending: 'ဖိုင်ကို တည်းဖြတ်နေသည်',
          pendingAction: 'တည်းဖြတ်ခြင်း'
        }
      },
      recoveredMany: count => `ကျရှုံးခဲ့သော အဆင့် ${count} ခုပြီးနောက် ပြန်လည်ရရှိသည်`,
      failedMany: count => `${count} အဆင့်များ မအောင်မြင်ခဲ့ပါ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `လုပ်ဆောင်နေသည် ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `လုပ်ဆောင်နေသည် ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO ကို ဖွင့်/ပိတ်နိုင်ခဲ့မရ',
    unknownProfile: 'မသိရှိသော ပရိုဖိုင်',
    setProfileFailed: 'ပရိုဖိုင် သတ်မှတ်ရန် မအောင်မြင်ပါ',
    sttDisabled: 'စကားမှ စာသားပြောပြခြင်းကို ဆက်တင်ချိန်တွင် ပိတ်ထားပါသည်။',
    stopFailed: 'ရပ်တန့်ရန် မအောင်မြင်ပါ',
    regenerateFailed: 'ထပ်မံထုတ်လုပ်ရန် မအောင်မြင်ပါ',
    editFailed: 'တည်းဖြတ်ရန် မအောင်မြင်ပါ',
    resumeFailed: 'ဆက်လုပ်ရန် မအောင်မြင်ပါ',
    resumeStrandedTitle: 'ဤစကားသုံးကို မဖွင့်နိုင်ခဲ့ပါ',
    resumeStrandedBody:
      'ဤစကားသုံးနှင့် ချိတ်ဆက်မှု မအောင်မြင်ပြီး အလိုအလျောက် ထပ်ကြိုးစားမှုများလည်း ရပ်တန့်သွားပါသည်။ ဂိတ်ဝေးဝါစ် လည်ပတ်နေကြောင်း စစ်ဆေးပြီး ထပ်ကြိုးစားကြည့်ပါ။',
    resumeRetry: 'ထပ်ကြိုးစားပါ',
    nothingToBranch: 'ခေတ်ခွဲစရာ မရှိပါ',
    branchNeedsChat: 'ခေတ်ခွဲမည်ဆိုပါက စကားသုံးတစ်ခုကို စတင်ရန် သို့မဟုတ် ဆက်လုပ်ရန်ပါ။',
    sessionBusy: 'စကားသုံးအလုပ်ရှိနေပါသည်',
    branchStopCurrent: 'ဤစကားသုံးကို ခေတ်ခွဲမည်ဆိုပါက လက်ရှိအလုပ်ကို ရပ်တန့်ပါ။',
    branchNoText: 'ခေတ်ခွဲရန် ဤမက်ဆေ့ချ်တွင် စာသား မရှိပါ။',
    branchFailed: 'ခေတ်ခွဲရန် မအောင်မြင်ပါ',
    deleteFailed: 'ဖျက်ရန် မအောင်မြင်ပါ',
    archived: 'မော်ကတ်ပို့ပြီးပါပြီ',
    archiveFailed: 'မော်ကတ်ပို့ရန် မအောင်မြင်ပါ',
    audioReadFailed: 'မှတ်တမ်းတင်ထားသော အသံ မဖတ်နိုင်ပါ',
    sessionUnavailable: 'အခန်းကို မရနိုင်ပါ',
    createSessionFailed: 'အခန်းအသစ် မဖန်တီးနိုင်ပါ',
    promptFailed: 'prompt မအောင်မြင်ပါ',
    providerCredentialRequired: 'ပထမဆုံး မက်ဆော့ချင်မီ ပေါ်က်ဒေါယိုက် credential ထည့်ပါ။',
    emptySlashCommand: 'ဗလာ slash command',
    desktopCommands: 'ဒေသဂိုလိုက် command များ',
    yoloArmed: 'ဤစကားတွင် YOLO ကို ဖွင့်ထားပါသည်',
    yoloOff: 'YOLO ပိတ်ထားပါသည်',
    yoloTitle: 'ယိုလို',
    cwdChangeFailed: 'လုပ်ဆောင်မှု လမ်းညွှန်ပြောင်းလဲမှု မအောင်မြင်ပါ',
    cwdStagedTitle: 'လုပ်ဆောင်မှု လမ်းညွှန်ကို ပြင်ဆင်ပြီး',
    cwdStagedMessage:
      'ဤ အသက်ဝင်သော စကားဝင်မှုတွင် cwd ပြောင်းလဲမှုများ အသုံးပြုရန် ဒက်စတောန် နောက်ကွယ်ကို ပြန်လည်စတင်ပါ။',
    modelSwitchFailed: 'မော်ဒယ် ပြောင်းလဲမှု မအောင်မြင်ပါ',
    sessionExported: 'စကားဝင်မှု တင်ပို့ပြီး',
    sessionExportFailed: 'စကားဝင်မှုကို မတင်ပို့နိုင်ပါ',
    imageSaved: 'ပုံ သိမ်းပြီး',
    downloadStarted: 'ဒေါင်းလုဒ် စတင်ပြီး',
    restartToUseSaveImage: 'OpenAmer Desktop ကို ပြန်လည်စတင်ကာ ပုံသိမ်းမှုကို အသုံးပြုပါ။',
    restartToSaveImages: 'OpenAmer Desktop ကို ပြန်လည်စတင်ကာ ပုံများကို သိမ်းပါ။',
    imageDownloadFailed: 'ပုံ ဒေါင်းလုဒ်မှု မအောင်မြင်ပါ',
    openImage: 'ပုံ ဖွင့်ပါ',
    downloadImage: 'ပုံ ဒေါင်းလုဒ်ပါ',
    savingImage: 'ပုံ သိမ်းနေသည်',
    imagePreviewFailed: 'ပုံ အကြည့်ခြင်း မအောင်မြင်ပါ',
    imageAttach: 'ပုံ တွဲဖက်ရန်',
    imageWriteFailed: 'ပုံကို ဒစ်ခ်မှာ ရေးသား၍ မအောင်မြင်ပါ။',
    imageAttachFailed: 'ပုံ တွဲဖက်မှု မအောင်မြင်ပါ',
    attachImages: 'ပုံများ တွဲဖက်ပါ',
    clipboard: 'ကလစ်ဘုတ်',
    noClipboardImage: 'ကလစ်ဘုတ်ထဲတွင် ပုံမတွေ့ရ',
    clipboardPasteFailed: 'ကလစ်ဘုတ်ကို ကူးထည့်၍ မအောင်မြင်ပါ',
    dropFiles: 'ဖိုင်များ ချထားပါ',
    handoff: {
      pickPlatform: 'သို့မဟုတ် ရွေးချယ်မည့် ခွင်း',
      timedOut: 'ဂိတ်ဝေးအတွက် စောင့်ရှောက်ချိန် ကုန်သွားပါသည်။ `openamer gateway` ကို လည်ပတ်နေပါသလား။',
      success: platform => `${platform} ထံ လွှဲပြောင်းပေးပြီးပါပြီ။ အချိန်မရွေး ဤနေရာတွင် ပြန်စပါ။`,
      systemNote: platform => `↻ ${platform} ထံ လွှဲပြောင်းပေးပြီးပါပြီ — အချိန်မရွေး ဤနေရာတွင် ပြန်စပါ။`,
      failed: error => `လွှဲပြောင်းမှု မအောင်မြင်ပါ- ${error}`
    },
    skillCommandsAvailable: count => `${count} ကျွမ်းကျင်မှု အမိန့်များ ရနိုင်ပါသည်။`,
    warningLine: message => `သတိပေးချက်- ${message}`,
    yoloSystem: active => `ဤဆက်ရှင်အတွက် YOLO ${active ? 'on' : 'off'}`,
    profileStatus: current =>
      `Profile- ${current}။ အခြား profile တစ်ခုတွင် chat စတင်ရန် /profile <name> သို့မဟုတ် "New session" ကို အသုံးပြုပါ။`,
    noProfileNamed: (target, available) => `"${target}" အမည်ရှိ profile မရှိပါ။ ရရှိနိုင်သည်များ- ${available}`,
    newChatsProfile: name => `Chat အသစ်များသည် profile ${name} ကို အသုံးပြုမည်ဖြစ်သည်။`,
    branchTitle: n => `မူကြမ်း- Branch #${n}`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway ချိတ်ဆက်မှု မရှိပါ',
    sudoSendFailed: 'sudo စားပြီးမှု မပို့နိုင်ပါ',
    secretSendFailed: 'လျှိုက်နှင့် မပို့နိုင်ပါ',
    sudoTitle: 'အက်ဒမင်စားပြီး စားပြီးမှု',
    sudoDesc:
      'OpenAmer သည် privileged command ကို လုပ်ရန် sudo စားပြီးမှု လိုအပ်ပါသည်။ သင့်ဒေသဂိုလိုက် agent သို့သာ ပို့ပါမည်။',
    sudoPlaceholder: 'sudo စားပြီးမှု',
    secretTitle: 'လျှိုက်နှင့် လိုအပ်ပါသည်',
    secretDesc: 'OpenAmer သည် ဆက်လက်ရန် credential တစ်ခု လိုအပ်ပါသည်။',
    secretPlaceholder: 'လျှိုက်နှင့် တန်ဖိုး'
  },
  errors: {
    genericFailure: 'တစ်ခုခု မှားယွင်းသွားပါသည်',
    boundaryTitle: 'အင်တာပ်ဖေးစနစ်တွင် တစ်ခုခု ပျက်စီးသွားပါသည်',
    boundaryDesc:
      'မြင်ကြည့်မှုတွင် မမူနောက်သည့် အမှားဖြစ်ပွားခဲ့ပါသည်။ သင့်စကားများနှင့် ဆက်တင်များမှာ ဘေးမလိုက်ဘဲ ရှိပါသည်။',
    reloadWindow: 'ဝင်းကို ပြန်ဖတ်ပါ',
    openLogs: 'မှတ်တမ်းများ ဖွင့်ပါ'
  },
  ui: {
    search: {
      clear: 'ရှာဖွေမှု ရှင်းလင်းပါ'
    },
    pagination: {
      label: 'စာမျက်နှာ ရှင်းလင်းခြင်း',
      previous: 'ရှေ့သို့',
      previousAria: 'ယခင်စာမျက်နှာသို့ သွားပါ',
      next: 'နောက်သို့',
      nextAria: 'နောက်စာမျက်နှာသို့ သွားပါ'
    },
    sidebar: {
      title: 'ဘကားဘက်ကား',
      description: 'မိုဘိုင်းဘက်ကားကို ပြသည်။',
      toggle: 'ဘက်ကားကို ဖွင့်/ပိတ်ပါ'
    }
  },
  common: {
    apply: 'အသုံးပြုပါ',
    back: 'နောက်သို့',
    save: 'သိမ်းပါ',
    saving: 'သိမ်းနေသည်…',
    cancel: 'မလုပ်ဆောင်ပါ',
    change: 'ပြောင်းလဲ',
    choose: 'ရွေးချယ်ပါ',
    clear: 'ရှင်းလင်းပါ',
    close: 'ပိတ်ပါ',
    collapse: 'ချုပ်ပါ',
    confirm: 'အတည်ပြုပါ',
    connect: 'ချိတ်ဆက်ပါ',
    connecting: 'ချိတ်ဆက်နေသည်',
    continue: 'ဆက်လက်ပါ',
    copied: 'ကူးယူပြီး',
    copy: 'ကူးယူ',
    copyFailed: 'ကူးယူမှု မအောင်မြင်ပါ',
    delete: 'ဖျက်ပါ',
    docs: 'စာရွက်စာတမ်းများ',
    done: 'ပြီးပါပြီ',
    error: 'အမှား',
    expand: 'ဖွင့်ပါ',
    failed: 'မအောင်မြင်ပါ',
    formatJson: 'JSON ကိုဖော်မူစီမံပါ',
    free: 'အခမဲ့',
    loading: 'လှုပ်ရှားနေသည်…',
    notSet: 'သတ်မှတ်မထားပါ',
    refresh: 'ပြန်လည်သွင်းပါ',
    remove: 'ဖယ်ရှားပါ',
    replace: 'အစားထိုးပါ',
    retry: 'ထပ်ကြိုးစားပါ',
    run: 'လုပ်ဆောင်ရန်',
    send: 'ပို့ပါ',
    set: 'သတ်မှတ်ရန်',
    skip: 'လွှတ်ပါ',
    update: 'မွမ်းမံရန်',
    tryHint: term => `Try "${term}"`,
    on: 'ဖွင့်ထားသည်',
    off: 'ပိတ်ထားသည်'
  },
  fileMenu: {
    revealFinder: 'Finder တွင်ပြပါ',
    revealExplorer: 'File Explorer တွင်ပြပါ',
    revealFileManager: 'အထောက်အထားဖိုင်ထဲဖွင့်ပါ',
    revealInSidebar: 'ဖိုင်တစ်ခုတည်းတွင်ပြပါ',
    copyPath: 'လမ်းကြောင်းကူးယူပါ',
    copyRelativePath: 'သက်ဆိုင်ရာလမ်းကြောင်းကူးယူပါ',
    rename: 'အမည်ပြောင်းပါ…',
    delete: 'ဖျက်ပါ',
    renameTitle: 'အမည်ပြောင်းပါ',
    renameLabel: 'အသစ်အမည်',
    deleteTitle: name => `${name} ကိုဖျက်ပါသလား?`,
    deleteBody: '၎င်းကို Trash သို့ရွှေ့မည် — သင်ထိုနေရာမှပြန်လည်ထူထောင်နိုင်သည်။',
    pathCopied: 'လမ်းကြောင်းကူးယူပြီး'
  },
  boot: {
    ready: 'OpenAmer Desktop အသင့်ဖြစ်သည်',
    desktopBootFailedWithMessage: message => `Desktop boot မအောင်မြင်ပါ: ${message}`,
    steps: {
      connectingGateway: 'Live desktop gateway ကိုချိတ်ဆက်နေသည်',
      loadingSettings: 'OpenAmer settings ကိုလှုပ်ရှားနေသည်',
      loadingSessions: 'မကြာသေးမီ session များကိုလှုပ်ရှားနေသည်',
      startingDesktopConnection: 'Desktop ချိတ်ဆက်မှုကိုစတင်နေသည်',
      startingOpenAmerDesktop: 'OpenAmer Desktop ကိုစတင်နေသည်…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process ပိတ်သွားသည်။',
      backgroundExitedDuringStartup: 'OpenAmer background process စတင်ချိန်တွင်ပိတ်သွားသည်။',
      backendStopped: 'Backend ပိတ်သွားသည်',
      desktopBootFailed: 'Desktop boot မအောင်မြင်ပါ',
      gatewayConnectionLost: 'gateway နှင့်ချိတ်ဆက်မှု ပျောက်သွားသည်',
      gatewaySignInRequired: 'Gateway sign-in လိုအပ်သည်',
      ipcBridgeUnavailable: 'Desktop IPC bridge မရနိုင်ပါ။'
    },
    failure: {
      title: 'OpenAmer ကို စတင်၍မရပါ',
      description:
        'နောက်ခံ gateway ပွင့်မလာပါ။ အောက်ပါ ပြန်လည်ပြုပြင်ရေး အဆင့်များကို စမ်းကြည့်ပါ။ ဤနေရာတွင် သင်၏ chat များ သို့မဟုတ် ဆက်တင်များကို ဖျက်ပစ်မည်မဟုတ်ပါ။',
      remoteTitle: 'Remote gateway တွင် sign-in ဝင်ရန် လိုအပ်သည်',
      remoteDescription:
        'သင်၏ remote gateway session သက်တမ်းကုန်ဆုံးသွားပါပြီ။ ပြန်လည်ချိတ်ဆက်ရန် sign in ပြန်ဝင်ပါ။ ဤနေရာတွင် သင်၏ chat များ သို့မဟုတ် ဆက်တင်များကို ဖျက်ပစ်မည်မဟုတ်ပါ။',
      retry: 'ပြန်ကြိုးစားရန်',
      repairInstall: 'Repair install ပြုလုပ်ရန်',
      useLocalGateway: 'Local gateway ကို အသုံးပြုရန်',
      gatewaySettings: 'Gateway ဆက်တင်များ',
      back: 'နောက်သို့',
      openLogs: 'Logs များဖွင့်ရန်',
      repairHint: 'Repair သည် installer ကို ပြန်လည်ပတ်စေပြီး စက်အသစ်တွင် မိနစ်အနည်းငယ် ကြာနိုင်ပါသည်။',
      remoteSignInHint: signInLabel =>
        `သိမ်းဆည်းထားသော remote browser session မှ sign out လုပ်ပြီး ${signInLabel} ကို ဖွင့်ပါမည်။ bundled backend သို့ ပြောင်းရန် local gateway ကို အသုံးပြုပါ။`,
      signOutAndSignIn: 'Sign out လုပ်ပြီး sign in ဝင်ရန်',
      remoteFailureHint:
        'Gateway settings အောက်ရှိ gateway URL နှင့် sign-in ကို စစ်ဆေးပါ သို့မဟုတ် local gateway သို့ ပြောင်းပါ။',
      hideRecentLogs: 'လတ်တလော logs များကို ဖျောက်ရန်',
      showRecentLogs: 'လတ်တလော logs များကို ပြရန်',
      signedInTitle: 'Sign in ဝင်ပြီး',
      signedInMessage: 'Remote gateway သို့ ပြန်လည်ချိတ်ဆက်နေသည်…',
      signInIncompleteTitle: 'Sign-in မပြီးဆုံးသေးပါ',
      signInIncompleteMessage: 'အထောက်အထား စစ်ဆေးခြင်း မပြီးဆုံးမီ login window ပိတ်သွားခဲ့သည်။',
      signInFailed: 'Sign-in မအောင်မြင်ပါ',
      signInToRemoteGateway: 'Remote gateway တွင် sign in ဝင်ရန်',
      signInWithProvider: provider => `${provider} ဖြင့် sign in ဝင်ရန်`,
      identityProvider: 'သင်၏ identity provider'
    }
  },
  notifications: {
    region: 'အသိပေးချက်များ',
    hide: 'ဖျောက်ရန်',
    show: 'ပြရန်',
    more: count => `${count} နောက်ထပ် ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'အားလုံးဖျက်ရန်',
    dismiss: 'အကြောင်းကြားချက်ကို ပယ်ဖျက်ရန်',
    details: 'အသေးစိတ်',
    copyDetail: 'အသေးစိတ်ကို ကူးယူရန်',
    copyDetailFailed: 'အကြောင်းကြားချက် အသေးစိတ်ကို ကူးယူ၍မရပါ',
    backendOutOfDateTitle: 'Backend ဗားရှင်း ဟောင်းနေသည်',
    backendOutOfDateMessage:
      'သင်၏ OpenAmer backend သည် ဤ desktop build ထက် ပိုဟောင်းနေပြီး မှန်ကန်စွာ အလုပ်မလုပ်နိုင်ပါ။ ၎င်းတို့ကို ကိုက်ညီစေရန် update ပြုလုပ်ပါ။',
    installMethodUnsupportedTitle: 'ထောက်ပံ့မှုမရှိသော install နည်းလမ်း',
    updateOpenAmer: 'OpenAmer ကို update ပြုလုပ်ရန်',
    updateReadyTitle: 'Update အဆင်သင့်ဖြစ်ပြီ',
    updateReadyMessage: count => `${count} ပြောင်းလဲမှုအသစ် ${count === 1 ? '' : 's'} ခု ရရှိနိုင်ပါသည်။`,
    seeWhatsNew: 'ဘာတွေအသစ်ပါလာလဲ ကြည့်ရန်',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT အတွက် ELEVENLABS_API_KEY လိုအပ်ပါသည်။',
      elevenLabsRejectedKey: 'ElevenLabs မှ API key ကို ပယ်ချခဲ့သည် (401)။',
      gatewayAuthFailed: 'Gateway authentication မအောင်မြင်ပါ — သင်၏ API_SERVER_KEY ကို စစ်ဆေးပါ။',
      methodNotAllowed:
        'Desktop backend မှ ထိုတောင်းဆိုချက်ကို ပယ်ချခဲ့သည် (405 Method Not Allowed)။ OpenAmer Desktop ကို restart လုပ်ကြည့်ပါ။',
      microphonePermission: 'မိုက်ခရိုဖုန်း ခွင့်ပြုချက် ငြင်းပယ်ခံရသည်။',
      openaiRejectedApiKey: 'OpenAI မှ API key ကို ပယ်ချခဲ့သည်။',
      openaiRejectedApiKeyWithStatus: status => `OpenAI မှ API key ကို ပယ်ချခဲ့သည် (${status} invalid_api_key)။`,
      openaiTtsNeedsKey: 'OpenAI TTS အတွက် VOICE_TOOLS_OPENAI_KEY သို့မဟုတ် OPENAI_API_KEY လိုအပ်ပါသည်။'
    },
    voice: {
      configureSpeechToText: 'အသံမုဒ် (voice mode) အသုံးပြုရန် speech-to-text ကို configure ပြုလုပ်ပါ။',
      couldNotStartSession: 'အသံ session ကို စတင်၍မရပါ',
      microphoneAccessDenied: 'မိုက်ခရိုဖုန်း အသုံးပြုခွင့် ငြင်းပယ်ခံရသည်။',
      microphoneConstraintsUnsupported: 'ဤစက်သည် မိုက်ခရိုဖုန်း ကန့်သတ်ချက်များကို ထောက်ပံ့မှုမရှိပါ။',
      microphoneFailed: 'မိုက်ခရိုဖုန်း အမှားအယွင်းဖြစ်သည်',
      microphoneInUse: 'မိုက်ခရိုဖုန်းကို အခြား app တစ်ခုမှ အသုံးပြုနေပါသည်။',
      microphonePermissionDenied: 'မိုက်ခရိုဖုန်း ခွင့်ပြုချက် ငြင်းပယ်ခံရသည်။',
      microphoneStartFailed: 'မိုက်ခရိုဖုန်း အသံသွင်းခြင်းကို စတင်၍မရပါ။',
      microphoneUnsupported: 'ဤ runtime သည် မိုက်ခရိုဖုန်း အသံသွင်းခြင်းကို ထောက်ပံ့မှုမရှိပါ။',
      noMicrophone: 'မိုက်ခရိုဖုန်း ရှာမတွေ့ပါ။',
      noSpeechDetected: 'အသံ မထွက်ပေါ်ပါ',
      playbackFailed: 'အသံပြန်ဖွင့်ခြင်း မအောင်မြင်ပါ',
      recordingFailed: 'အသံသွင်းခြင်း မအောင်မြင်ပါ',
      transcriptionFailed: 'အသံမှ စာသားပြောင်းလဲခြင်း မအောင်မြင်ပါ',
      transcriptionUnavailable: 'အသံမှ စာသားပြောင်းလဲခြင်း လုပ်ဆောင်ချက် မရရှိသေးပါ။',
      tryRecordingAgain: 'ပြန်လည်သွင်းရန် ကြိုးစားပါ။',
      unavailable: 'အသံ မရနိုင်ပါ'
    },
    native: {
      approvalTitle: 'အတည်ပြုချက်လိုအပ်သည်',
      approveAction: 'အတည်ပြု',
      rejectAction: 'ငြင်းပယ်',
      inputTitle: 'အချက်အလက်လိုအပ်သည်',
      inputBody: 'OpenAmer သည် သင်၏ တုံ့ပြန်ချက်ကို မျှော်လင့်နေသည်။',
      turnDoneTitle: 'OpenAmer ပြီးဆုံးသွားသည်',
      turnDoneBody: 'တုံ့ပြန်ချက် ပြင်ဆင်ပြီးပါပြီ။',
      turnErrorTitle: 'ပြောင်းလဲမှု မအောင်မြင်ပါ',
      backgroundDoneTitle: 'နောက်ခံလုပ်ငန်း ပြီးဆုံးသွားသည်',
      backgroundFailedTitle: 'နောက်ခံလုပ်ငန်း မအောင်မြင်ပါ',
      creditsTitle: 'ခရက်ဒစ်များ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ဆော့ဝဲလ် rendering လုပ်ဆောင်နေသည် — အဝေးကွန်ရက်ပြသနာ (${reason}) တွေ့ရှိသည်။ GPU တိုးတက်မှုကို ပိတ်ထားသည်။`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer credit မရှိသေးပါ',
    titleProvider: provider => `credit မရှိသေးပါ — ${provider}`,
    fallbackMessage: 'သင်၏အကောင့်တွင် credit မရှိသေးပါ။ ဆက်လက်လုပ်ဆောင်ရန် credit ထပ်ထည့်ပါ။',
    openBilling: 'ငွေပေးချေမှု ဖွင့်ပါ',
    addCredits: 'credit ထပ်ထည့်ပါ',
    dismiss: 'ပယ်ဖျက်ပါ'
  },
  titlebar: {
    hideSidebar: 'sidebar ကို ဖုံးကွယ်ပါ',
    showSidebar: 'sidebar ကို ပြပါ',
    search: 'ရှာဖွေရန်',
    searchTitle: 'အခန်း၊ မြင်ကွင်းနှင့် လုပ်ဆောင်ချက်များကို ရှာပါ',
    swapSidebarSides: 'sidebar ၏ ဘေးကို ပြောင်းပါ',
    swapSidebarSidesTitle: 'အခန်းနှင့် ဖိုင်ဘရောက်ဇာဘေးများကို ပြောင်းပါ',
    hideRightSidebar: 'ညာဘက် sidebar ကို ဖုံးကွယ်ပါ',
    showRightSidebar: 'ညာဘက် sidebar ကို ပြပါ',
    muteHaptics: 'haptics ကို ပိတ်ပါ',
    unmuteHaptics: 'haptics ကို ဖွင့်ပါ',
    openSettings: 'သတ်မှတ်ချက်များ ဖွင့်ပါ',
    openStarmap: 'မှတ်ဉာဏ်ဂရပ် ဖွင့်ပါ',
    openKeybinds: 'ကီးဘုတ်အတိုကောက်များ',
    layoutEditor: 'အဆောက်အအုံတည်းဖြတ်ကိရိယာ',
    layoutEditorTitle: 'အဆောက်အအုံတည်းဖြတ်ကိရိယာ — ⌘-click သည် အဆောက်အအုံကို ပြန်လည်သတ်မှတ်သည်',
    minimize: 'သိမ်းသိမ်း',
    maximize: 'အများဆုံး',
    closeWindow: 'ပိတ်မည်'
  },
  keybinds: {
    title: 'ကီးဘုတ်အတိုကောက်များ',
    subtitle: open => `အတိုကောက်တစ်ခုကို နှိပ်၍ ပြန်လည်ချိတ်ဆက်ပါ · ${open} သည် ဤပန်းလ်ကို ပြန်ဖွင့်သည်။`,
    search: 'အတိုကောက်များ ရှာပါ…',
    rebind: 'ပြန်ချိတ်ဆက်ပါ',
    reset: 'မူလတန်ဖိုးသို့ ပြန်လည်သတ်မှတ်ပါ',
    resetAll: 'အားလုံး ပြန်လည်သတ်မှတ်ပါ',
    pressKey: 'ကီးတစ်ခုနှိပ်ပါ…',
    set: 'သတ်မှတ်',
    conflictWith: label => `ထပ်မံ “${label}” သို့ ချိတ်ဆက်ထားသည်`,
    categories: {
      composer: 'ရေးသားသူ',
      profiles: 'ပရိုဖိုင်များ',
      session: 'ဆက်ရှင်',
      navigation: 'လမ်းညွှန်',
      view: 'ကြည့်ရန်'
    },
    actions: {
      'keybinds.openPanel': 'ကီးဘုတ်အတိုကောက်များ ဖွင့်ပါ',
      'nav.commandPalette': 'အမိန့်ပလက်ဖောင်း ဖွင့်ပါ',
      'nav.commandCenter': 'အမိန့်စင်တာ ဖွင့်ပါ',
      'nav.settings': 'သတ်မှတ်ချက်များ ဖွင့်ပါ',
      'nav.profiles': 'အကောင့်များ ဖွင့်ပါ',
      'nav.skills': 'ကျွမ်းကျင်မှုများ ဖွင့်ပါ',
      'nav.messaging': 'သတင်းပို့ဆောင်မှု ဖွင့်ပါ',
      'nav.artifacts': 'အထူးအရာများ ဖွင့်ပါ',
      'nav.cron': 'သတ်မှတ်ထားသောအလုပ်များ ဖွင့်ပါ',
      'nav.agents': 'အေဂျင်များ ဖွင့်ပါ',
      'session.new': 'အသစ်အခန်း',
      'session.newTab': 'အသစ်အခန်းတပ်',
      'session.newWindow': 'အသစ်ဝင်းဒိုး',
      'session.next': 'နောက်တစ်ခန်း',
      'session.prev': 'ယခင်ခန်း',
      'session.slot.1': 'အနီးကပ်ဆုံး session 1 သို့ ပြောင်းပါ',
      'session.slot.2': 'သစ် session 2 သို့ပြောင်းရန်',
      'session.slot.3': 'သစ် session 3 သို့ပြောင်းရန်',
      'session.slot.4': 'သစ် session 4 သို့ပြောင်းရန်',
      'session.slot.5': 'သစ် session 5 သို့ပြောင်းရန်',
      'session.slot.6': 'သစ် session 6 သို့ပြောင်းရန်',
      'session.slot.7': 'သစ် session 7 သို့ပြောင်းရန်',
      'session.slot.8': 'သစ် session 8 သို့ပြောင်းရန်',
      'session.slot.9': 'သစ် session 9 သို့ပြောင်းရန်',
      'session.focusSearch': 'session များရှာဖွေ',
      'session.togglePin': 'လက်ရှိ session ကို pin / unpin',
      'workspace.newWorktree': 'သစ် worktree',
      'composer.focus': 'composer ကို focus',
      'composer.modelPicker': 'model picker ကိုဖွင့်',
      'composer.voice': 'voice conversation ကို စတင် / ရပ်တန့်',
      'view.toggleSidebar': 'sessions sidebar ကို toggle',
      'view.toggleRightSidebar': 'file browser ကို toggle',
      'view.toggleReview': 'review pane ကို toggle',
      'view.showFiles': 'file browser ကိုပြသ',
      'view.showTerminal': 'terminal ကို toggle',
      'view.newTerminal': 'သစ် terminal',
      'view.nextTerminal': 'နောက်တစ် terminal',
      'view.prevTerminal': 'ယခင် terminal',
      'view.closeTerminal': 'terminal ကိုပိတ်',
      'view.terminalSelection': 'terminal ရွေးချယ်မှုကို composer သို့ပို့',
      'view.closeTab': 'tab ကိုပိတ်',
      'view.reopenTab': 'ပိတ်ထားသော tab ကိုပြန်ဖွင့်',
      'view.flipPanes': 'sidebar sides ကိုပြောင်း',
      'appearance.toggleMode': 'light / dark ကို toggle',
      'profile.default': 'default profile သို့ပြောင်း',
      'profile.switch.1': 'profile 1 သို့ပြောင်း',
      'profile.switch.2': 'profile 2 သို့ပြောင်း',
      'profile.switch.3': 'profile 3 သို့ပြောင်း',
      'profile.switch.4': 'profile 4 သို့ပြောင်း',
      'profile.switch.5': 'profile 5 သို့ပြောင်း',
      'profile.switch.6': 'profile 6 သို့ပြောင်း',
      'profile.switch.7': 'profile 7 သို့ပြောင်း',
      'profile.switch.8': 'profile 8 သို့ပြောင်း',
      'profile.switch.9': 'profile 9 သို့ပြောင်း',
      'profile.switch.10': 'profile 10 သို့ပြောင်း',
      'profile.switch.11': 'profile 11 သို့ပြောင်း',
      'profile.switch.12': 'profile 12 သို့ပြောင်း',
      'profile.switch.13': 'profile 13 သို့ပြောင်း',
      'profile.switch.14': 'ပရိုဖိုင် 14 သို့ပြောင်းရန်',
      'profile.switch.15': 'ပရိုဖိုင် 15 သို့ပြောင်းရန်',
      'profile.switch.16': 'ပရိုဖိုင် 16 သို့ပြောင်းရန်',
      'profile.switch.17': 'ပရိုဖိုင် 17 သို့ပြောင်းရန်',
      'profile.switch.18': 'ပရိုဖိုင် 18 သို့ပြောင်းရန်',
      'profile.next': 'နောက်ပရိုဖိုင်',
      'profile.prev': 'ယခင်ပရိုဖိုင်',
      'profile.toggleAll': 'ပရိုဖိုင်အားလုံးကြည့်ရှုမှုကို ပြောင်းလဲရန်',
      'profile.create': 'ပရိုဖိုင်အသစ်ပြုလုပ်ရန်',
      'composer.send': 'မက်ဆေ့ဂျ်ပို့ရန်',
      'composer.newline': 'စာကြောင်းအသစ်ထည့်ရန်',
      'composer.steer': 'လက်ရှိအလှည့်ကို ထိန်းကျောင်းရန်',
      'composer.queue': 'မက်ဆေ့ဂျ်ကို တန်းစီရန်',
      'composer.sendQueued': 'နောက်ထပ်တန်းစီထားသော အလှည့်ကို ပို့ရန်',
      'composer.mention': 'ဖိုင်များ၊ ဖိုဒါများ၊ URL များကို ရည်ညွှန်းရန်',
      'composer.slash': 'Slash ကွန်မန်ပယ်လက်တ်',
      'composer.help': 'အမြန်အကူအညီ',
      'composer.history': 'popover / history ကို အလှည့်ကျပြရန်',
      'composer.cancel': 'popover ပိတ်ရန် · လုပ်ဆောင်ချက်ကို ပယ်ဖျက်ရန်'
    }
  },
  language: {
    label: 'ဘာသာစကား',
    description: 'ဒက်စတော့အင်တာဖေ့စ်အတွက် ဘာသာစကားကို ရွေးချယ်ပါ။',
    saving: 'ဘာသာစကား သိမ်းဆည်းနေသည်…',
    saveError: 'ဘာသာစကား အပ်ဒိတ်ပြုလုပ်မှု မအောင်မြင်ပါ',
    switchTo: 'ဘာသာစကား ပြောင်းရန်',
    searchPlaceholder: 'ဘာသာစကားများ ရှာဖွေရန်…',
    noResults: 'ဘာသာစကား တစ်စုံတစ်ရာ မတွေ့ရှိပါ'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent အဆင်သင့်ဖြစ်ပါပြီ။',
          'ဒီနေ့ ဘာတွေ တည်ဆောက်ကြမလဲ?',
          'မည်သည့်နေရာမှမဆို စတင်ပါ။',
          'သင်၏ လုပ်ငန်းခွင်၊ prompt တစ်ခုတည်းဖြင့်။',
          'သင်အဆင်သင့်ဖြစ်ချိန်တွင် ကျွန်ုပ်လည်း အဆင်သင့်ပါ။'
        ],
        bodies: [
          'မေးခွန်းတစ်ခုမေးပါ၊ error တစ်ခုကို paste လုပ်ပါ၊ သို့မဟုတ် repo တစ်ခုကို ညွှန်ပြပါ။ ကျွန်ုပ်သည် ကုဒ်များကို ဖတ်နိုင်သည်၊ tools များကို အသုံးပြုနိုင်သည်၊ နှင့် သင့်ကို ကူညီပေးနိုင်ပါသည်။',
          'လုပ်ဆောင်ရမည့်အလုပ်ကို သင့်စကားလုံးများဖြင့် ဖော်ပြပါ။ ကျွန်ုပ်သည် မှန်ကန်သော tools များကို ရွေးချယ်မည်၊ အစီအစဉ်ကို ရှင်းပြမည်၊ နှင့် စွန့်စားရသော အဆင့်များမတိုင်မီ အကြောင်းကြားပါမည်။',
          'ဖိုင်လမ်းကြောင်း၊ traceback သို့မဟုတ် အကြမ်းဖျင်း အကြံဉာဏ်တစ်ခု ပေးပါ။ ကျွန်ုပ်သည် စုံစမ်းစစ်ဆေးမည်၊ နောက်ထပ်လုပ်ဆောင်ရမည့် အဆင့်များကို အကြံပြုမည်၊ နှင့် ပြန်ပြင်နိုင်သော အခြေအနေတွင် ထားရှိပါမည်။',
          'repo ကို ရှာဖွေပါ၊ ဖိုင်များကို ပြင်ဆင်ပါ၊ tests များကို run ပါ၊ PR များ ဖွင့်ပါ။ ပန်းတိုင်ကို ပြောပြပါ၊ ကျွန်ုပ်က နည်းပညာပိုင်းဆိုင်ရာများကို ကိုင်တွယ်ပါမည်။',
          'အလုပ်တစ်ခု၊ မေးခွန်းတစ်ခု သို့မဟုတ် ကုဒ်အပိုင်းအစတစ်ခုကို ရိုက်ထည့်ပါ။ ကျွန်ုပ်သည် session ကို မှတ်မိသည်၊ အကိုးအကားများကို ဖော်ပြသည်၊ နှင့် မသေချာပါက ရပ်တန့်၍ မေးမြန်းပါမည်။'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ဘာတွေ hack ကြမလဲ?',
          '*အကြောဆန့်သည်* ကုဒ်ရေးရန် အဆင်သင့်ပါပဲ၊ ညား',
          'မြွတ်! session အသစ် ဖွင့်လိုက်ပါပြီ',
          'အမြီးထောင်၊ လက်သည်းဝှက်',
          'ညားးး~ OpenAmer သတင်းပို့ပါတယ်'
        ],
        bodies: [
          'ဖိုင်တစ်ခု ကူးထည့်၊ ချို့ယွင်းချက်တစ်ခုကို လိုက်ရှာခိုင်း၊ ဒါမှမဟုတ် ကုဒ်သိုလှောင်ရာကို ပေးလိုက်ပါ။ မအောင်မြင်တဲ့ စမ်းသပ်မှုတွေကို ဖမ်းပြီး သန့်ရှင်းတဲ့ ပြောင်းလဲချက်တွေ ချန်ထားခဲ့မယ်၊ ညောင်~',
          'လုပ်စရာကို ဖော်ပြပါ။ ကုဒ်ပြင်၊ စမ်းသပ်ပြီး သင့် PR ကို ကျေနပ်စွာ ကြည့်ပေးမယ်။ သတိထားပါ—မသုံးတဲ့ တင်သွင်းမှုတွေကို ကိုက်ဖြတ်တတ်တယ်နော်!',
          'ရည်မှန်းချက်တစ်ခု ပေးလိုက်ပါ၊ ကုဒ်အခြေခံတစ်လျှောက် လိုက်လုပ်မယ်။ ဖတ်၊ ပြင်၊ လုပ်ဆောင်—အမြီးလှုပ်လှုပ်နဲ့ပေါ့။',
          'အမှားတစ်ခု ဒါမှမဟုတ် အစီအစဉ်တစ်ခု ကူးထည့်ပါ။ အမှားရှာတာကို အမဲလိုက်သလို တိတ်တိတ်ဆိတ်ဆိတ်၊ စေ့စေ့စပ်စပ် လုပ်မယ်။ တစ်ခါတလေတော့ အပျော်ပြေးလေးလည်း ပြေးမယ်။',
          'ပြောလိုက်တာနဲ့ ဖိုင်တွေဖတ်၊ စမ်းသပ်မှုတွေ လုပ်ဆောင်ပြီး သင့်ကုဒ်ခွဲထဲမှာ သပ်ရပ်တဲ့ ကွန်မစ်တစ်ခုနဲ့ နားနေမယ်။'
        ]
      },
      concise: {
        headlines: ['အဆင်သင့်ပါ။', 'ထည့်သွင်းချက်ကို စောင့်နေသည်', 'စလိုက်ပါ။', 'အသင့်စောင့်နေသည်', 'သင့်အလှည့်ပါ'],
        bodies: [
          'လုပ်စရာကို ဖော်ပြပါ။ လုပ်ပေးမယ်။',
          'ကုဒ်၊ အမှားများ ဒါမှမဟုတ် ရည်မှန်းချက်တစ်ခု ကူးထည့်ပါ။ အဖြေတိုတို၊ ပြင်ဆင်မှုမြန်မြန်။',
          'မေးပါ။ ဖိုင်ဖတ်၊ စမ်းသပ်၊ ပြင်ဆင်ချက်ပို့။ မလိုအပ်တာ မထည့်။',
          'တစ်လိုင်းတည်းက够။ အရေးပါသလောက်တည်းတိုးချဲ့မယ်။',
          'အမိန့်၊ မေးခွန်း၊ ဖိုင်လမ်းကြောင်း။ ကျွန်တော် ကျန်တာကို စီမံမယ်။'
        ]
      },
      creative: {
        headlines: [
          'အလွတ် repo, စောင့်နေတဲ့ cursor',
          'သစ်သစ်ကန်ဗာ၊ နွေးထွေးတဲ့ compiler',
          'အရာတစ်ခုလုပ်ကြမယ်',
          'ဖိုင်အသစ်၊ အခွင့်အလမ်းအသစ်',
          'အင်္ဂါရပ်ပြင်ဆင်'
        ],
        bodies: [
          'ဘာတည်ဆောက်မလဲ? အကြံ၊ တစ်စိတ်တစ်ပိုင်း မကောင်းတဲ့ function သို့မဟုတ် မျှော်လင့်ချက် တစ်ခု ပိုက်ထုတ်ပါ။ ကျွန်တော် ပုံစံသို့ ဆွဲမယ်။',
          'အလှည့်တစ်ခု - လုပ်ဆောင်ချက်၊ ပြန်လည်ဖန်တီးမှု၊ မထင်ရှားတဲ့ prototype - ပေးပါ။ ကျွန်တော် သင်မည့်အလုပ်လုပ်နိုင်တဲ့ code သို့ ပြောင်းမယ်။',
          'မရှိသေးတဲ့အရာကို ဖော်ပြပါ။ ကျွန်တော် စမ်းသပ်ချက်၊ ဖိုင်၊ API များကို လုပ်ဆောင်နိုင်တဲ့ draft သို့ ဆွဲမယ်။',
          'ရည်ရွယ်ချက်တစ်ခု ပို့ပါ၊ သတ်မှတ်ချက်မဟုတ်။ ကျွန်တော်တို့ မြန်ဆန် prototype လုပ်နိုင်တယ်၊ နောက်ပိုင်း တိုးတက်အောင် ပြင်ဆင်နိုင်တယ်၊ များကွက်ထဲကကမ္ဘာကို ပြန်ရေးနိုင်တယ်။',
          'ဘာကို လိုက်ရှာနေလဲ ပြောပါ။ ဥပမာတွေကို ပြန်ရောစပ်ပေးမယ်၊ ကုဒ်တိုတွေကို သင့်တော်အောင် ပြင်ပေးမယ်၊ ပြီးရင် သပ်ရပ်တဲ့ ကော်မစ်တစ်ခု ချန်ထားခဲ့မယ်။'
        ]
      },
      helpful: {
        headlines: [
          'အဆင်သင့်ရှိရင် စတင်နိုင်ပါတယ်',
          'ဒီနေ့ ဘယ်လိုကူညီပေးရမလဲ။',
          'စတင်လိုက်ကြစို့',
          'ဘာလိုအပ်လဲ ပြောပါ',
          'မင်္ဂလာပါ၊ OpenAmer ပါ'
        ],
        bodies: [
          'ရီပိုတစ်ခု ဖွင့်ပေးပါ၊ စမ်းသပ်မှုများ လုပ်ပေးပါ၊ ချို့ယွင်းချက် ပြင်ပေးပါ သို့မဟုတ် PR မူကြမ်း ရေးပေးပါလို့ ပြောပါ။ အဆင့်တွေကို အတူ လမ်းညွှန်ပေးမယ်။',
          'ဖိုင်တစ်ခု ညွှန်ပြပါ၊ အမှားတစ်ခု ကူးထည့်ပါ သို့မဟုတ် ဘာကို တည်ဆောက်နေလဲ ဖော်ပြပါ။ ကျန်တာကို ဆက်ကိုင်တွယ်ပေးမယ်။',
          'စမ်းကြည့်ပါ — ကုဒ်ကွဲပြားချက်ကို ပြန်စစ်ပါ၊ စမ်းသပ်မှုအစုကို လုပ်ပါ သို့မဟုတ် ဒီလုပ်ဆောင်ချက်ကို ရှင်းပြပါ။ သင့်ကုဒ်အကြောင်း ဘာမဆို မေးပါ။',
          'ဖိုင်တွေ ပြင်နိုင်၊ အမိန့်တွေ လုပ်နိုင်၊ ဝဘ်မှာ ရှာနိုင်၊ ခက်ခဲတဲ့ ချို့ယွင်းချက်တွေကို အဆင့်လိုက် ရှင်းပြပေးနိုင်ပါတယ်။ လုပ်ငန်းကို ဖော်ပြရုံပါပဲ။',
          'စတင်ဖို့ ရီပိုလမ်းကြောင်း သို့မဟုတ် မေးခွန်းတစ်ခု မျှဝေပါ။ ပြန်ကြားချက်တွေကို ရှင်းရှင်းလင်းလင်း ထားပြီး ထိထားတဲ့ ဖိုင်တွေဆီ ပြန်ချိတ်ပေးမယ်။'
        ]
      },
      hype: {
        headlines: [
          'စလိုက်ကြစို့။ ထုတ်လွှတ်ဖို့ အဆင်သင့်ပြီ။',
          'OPENAMER အွန်လိုင်းပါ။ သွားကြမယ်။',
          'အစည်းအဝေးအသစ်၊ အောင်မြင်မှုတွေအဆုံးမရှိ',
          'လုံးဝအာရုံစိုက်ထားတယ်',
          'အဆင်သင့်ပါပြီ။ အရမ်းအဆင်သင့်ပါပဲ။ လွန်လွန်းအောင် အဆင်သင့်ပါပဲ။'
        ],
        bodies: [
          'အဲဒီချို့ယွင်းချက်၊ ကုဒ်သိုလှောင်ရာ၊ အမိုက်စားလုပ်ဆောင်ချက်စိတ်ကူးကို ကူးထည့်လိုက်ပါ — ကျွန်တော် အပြည့်အဝအာရုံစိုက်ထားပါတယ်။ ရှင်းလင်းတဲ့ ကွဲပြားချက်တွေ။ အောင်မြင်တဲ့ စမ်းသပ်မှုတွေ။ အခုချက်ချင်း။',
          'လုပ်စရာကို ပေးလိုက်ပြီး ကျွန်တော် ဘယ်လိုလုပ်ပြမလဲ ကြည့်လိုက်ပါ။ ဖိုင်တွေဖတ်ပြီး၊ စမ်းသပ်မှုတွေလုပ်ပြီး၊ ပေါင်းစည်းရန် တောင်းဆိုချက်တွေဖွင့်ပြီးပြီ — ဒီနေ့တော့ ကျွန်တော်တို့ မရှုံးဘူးနော် မိတ်ဆွေ။',
          'အခက်ခဲဆုံးချို့ယွင်းချက်ကို ယူလာခဲ့ပါ။ ကျွန်တော် ဖတ်မယ်၊ ပြင်မယ်၊ စမ်းသပ်မယ်၊ အသက်ပေးရသလို အပြင်းအထန် အတည်ပြုမယ်။ စကြစို့။',
          'လုပ်စရာကို ဖော်ပြပါ။ ဖိုင်တွေကို အမြန်ဖြတ်သန်းပြီး၊ မအောင်မြင်တဲ့ စမ်းသပ်မှုတွေကို ဖြေရှင်းပြီး၊ အမိုက်စား အတည်ပြုချက်တစ်ခု ချန်ထားခဲ့မယ်။ သွားသွားသွား။',
          'စာလုံးပေါင်းအသေးစားအမှားဖြစ်ဖြစ်၊ အကြီးစားပြန်လည်ပြင်ဆင်မှုဖြစ်ဖြစ် အရေးမကြီးပါဘူး။ ဒီနေ့ သန့်ရှင်းတဲ့ ကုဒ်ကို ထုတ်ပေးမယ်။ လုပ်စရာကို ပြောပြီး အလုပ်လုပ်ကြစို့။'
        ]
      },
      kawaii: {
        headlines: [
          'ဟိုင်း! ကူညီဖို့ အဆင်သင့်ပါပဲ! (^_^)',
          'openamer-chan ရောက်နေပါပြီ! <3',
          'အတူတူ ကုဒ်ရေးကြစို့!! :3',
          'သင့်အလိုရှိတာကို စောင့်ဆိုင်းနေပါတယ်~',
          'အဆင်သင့်ရှိပြီး ပျော်ရွှင်နေပါတယ်! (>.<)'
        ],
        bodies: [
          'bug တစ်ခု သို့မဟုတ် ဖိုင်လမ်းကြောင်းတစ်ခုကို paste လုပ်ပါ၊ ကျွန်ုပ် အသာအယာ ပြင်ဆင်ပေးပါ့မယ်။ tests, diffs, PRs - အားလုံးကို အထူးဂရုစိုက်ပေးပါ့မယ်! *sparkle*',
          'သင် ဘာဖန်တီးနေလဲ ပြောပြပါ! refactors တွေ၊ အကူအညီပေးတဲ့ tool အသေးလေးတွေနဲ့ ကြီးမားပြီး ခက်ခဲတဲ့ repos တွေကိုလည်း နှစ်သက်ပါတယ် (>w<)',
          'error တစ်ခု၊ ပန်းတိုင်တစ်ခု သို့မဟုတ် folder တစ်ခုလုံးကို ပေးပို့ပါ။ ကျွန်ုပ်က ချစ်ခြင်းမေတ္တာများစွာဖြင့် သပ်ရပ်သော commit message နှင့်အတူ ရှင်းလင်းပေးပါ့မယ်!',
          'တစ်ကြိမ်လျှင် အလုပ်တစ်ခု၊ သပ်သပ်ရပ်ရပ် လုပ်ဆောင်ပေးပါ့မယ်! tests များ run ခြင်း၊ ဖိုင်များကို patch လုပ်ခြင်းနှင့် သင့် repo ကို ပြန်လည်သက်တောင့်သက်သာဖြစ်အောင် လုပ်ပေးနိုင်ပါတယ် <3',
          'နှုတ်ဆက်ပါ သို့မဟုတ် stack trace တစ်ခုကို paste လုပ်ပါ! ဘယ်အလုပ်မှ မသေးလွန်းပါဘူး၊ ဘယ် repo မှ မရှုပ်ထွေးလွန်းပါဘူး။ ကျွန်ုပ်တို့ အတူတူ ဖြေရှင်းကြပါစို့!'
        ]
      },
      noir: {
        headlines: [
          'နောက်ထပ် repo တစ်ခု၊ နောက်ထပ် မိုးရွာသောညတစ်ည',
          'cursor က မှိတ်တုတ်မှိတ်တုတ် ဖြစ်နေတယ်။ ကျွန်ုပ်လည်း ထို့အတူပါပဲ။',
          'OpenAmer။ ကုဒ်စစ်ဆေးသူ။',
          'တိတ်ဆိတ်သောည၊ ပွင့်နေသော prompt',
          'ဘယ်အမှုမှ မသေးလွန်းပါ'
        ],
        bodies: [
          'ဘာတွေချို့ယွင်းနေလဲ ပြောပါ။ ကျွန်တော် ဖိုင်တွေကိုဖတ်မယ်၊ အထောက်အထားရှာမယ်၊ မနက်မိုးလင်းရင် ဖြေရှင်းချက်ကို စားပွဲပေါ်မှာ ထားခဲ့ပါ့မယ်။',
          'သင့်မှာ bug ရှိနေတယ်။ ကျွန်တော့်မှာတော့ စိတ်ရှည်မှုနဲ့ terminal ရှိတယ်။ ပြဿနာကို အမည်ပေးပါ၊ အဖြေရတဲ့အထိ ကျွန်တော် ဖြေရှင်းပေးပါ့မယ်။',
          'stack trace၊ သံသယရှိတဲ့ဖိုင်နဲ့ အကြောင်းပြချက်တွေကို ပေးပါ။ ကျွန်တော် အသေးစိတ်ဖတ်ပြီး အမှန်တရားကို ပြန်ပြောပြပါ့မယ်။',
          'bug တိုင်းမှာ ခြေရာရှိတယ်။ repo နဲ့ သဲလွန်စပေးပါ - ကျွန်တော် ခြေရာခံမယ်၊ ပြင်ဆင်မယ်၊ ပြီးရင် ဖိုင်ကို ပိတ်ပါ့မယ်။',
          'စာလုံးမှားတာ၊ segfault ဖြစ်တာ ဒါမှမဟုတ် ပုံစံတစ်ခုလုံး မှားနေတာပဲဖြစ်ဖြစ် - သော့ပေးလိုက်ပါ။ သန့်စင်တဲ့ test တွေနဲ့အတူ ကျွန်တော် ပြန်လာပါ့မယ်။'
        ]
      },
      philosopher: {
        headlines: [
          'ကုဒ်ရေးခြင်းသည် စူးစမ်းခြင်းဖြစ်သည်။ မေးမြန်းပါ။',
          'လက်တုန်နေသော cursor တစ်ခုနှင့် ပွင့်လင်းသော စိတ်ကူးတစ်ခု',
          'မေးခွန်းတစ်ခုတည်းဖြင့် စတင်ပါ',
          'ကုဒ်ကို အရင်စဉ်းစားပါ၊ ပြီးမှ ပြောပါ',
          'စစ်ဆေးမှုမရှိသော repo သည် run ရန် မတန်ပါ'
        ],
        bodies: [
          'သင့်ရှေ့မှာ ဘယ်ပြဿနာရှိနေသလဲ? ၎င်းကို ဖော်ပြပါ၊ ကျွန်တော်တို့ ၎င်း၏ ပုံစံ၊ အကြောင်းရင်းနှင့် ဖြေရှင်းချက်ကို စစ်ဆေးကြပါစို့။',
          'bug တိုင်းသည် ရုပ်ဖျက်ထားသော မေးခွန်းတစ်ခုဖြစ်သည်။ သင့်ပြဿနာကို မျှဝေပါ၊ ကျွန်တော် ဖတ်မယ်၊ ဆင်ခြင်မယ်၊ ပြီးရင် အဖြေနဲ့ patch တစ်ခု ပြန်ပေးပါ့မယ်။',
          'ဘာကို တည်ဆောက်ချင်တာလဲ၊ ဒါမှမဟုတ် ဘာကို နားလည်ချင်တာလဲ။ အခြေခံသဘောတရားတွေကနေ ဆင်ခြင်ပြီး ပြင်ဆင်ကာ စမ်းသပ်မှုတွေနဲ့ အတည်ပြုပေးမယ်။',
          'ရည်မှန်းထားတာကို ဖော်ပြပါ။ ဖိုင်တွေ၊ စမ်းသပ်မှုတွေနဲ့ စာရွက်စာတမ်းတွေကို လေ့လာပြီး လမ်းတစ်လျှောက် တွေ့ရှိတာတွေကို ပြောပြမယ်။',
          'လမ်းကြောင်းတစ်ခု၊ ပဟေဠိတစ်ခု ဒါမှမဟုတ် အခြေခံမူတစ်ခုကို မျှဝေပါ။ ယုတ္တိကို ခြေရာခံပြီး ပြောင်းလဲမှုတစ်ခု အဆိုပြုကာ ပြင်ဆင်ချက်တိုင်းကို အကြောင်းပြပေးမယ်။'
        ]
      },
      pirate: {
        headlines: [
          'ဟေးဟေး! ပရောဂျက်ကုဒ်သိုလှောင်ရာကို ရွက်လွှင့်ဖို့ အသင့်ပဲ',
          'OpenAmer က ပဲ့ကိုင်မှာနော်၊ အာရ်ရ်',
          'ဘာတာဝန်ရှိလဲ၊ ကပ္ပတိန်ရေ။',
          'ကျောက်ဆူးတင်ပြီးပြီ၊ ကီးဘုတ်လည်း အသင့်ပဲ',
          'ဟိုဟို! အမိန့်ကို စောင့်နေတယ်'
        ],
        bodies: [
          'လိုက်ရှာရမယ့်အရာကို ပြောပါ—ချို့ယွင်းချက်၊ လုပ်ဆောင်ချက်အသစ်၊ ဒါမှမဟုတ် ကျိန်စာသင့်နေတဲ့ စမ်းသပ်မှု။ ရဲဘော်ရေ၊ လိုက်ရှာပေးမယ်။ ကွာခြားချက်တွေကို လုယူဖို့ ပြင်ထားတယ်။',
          'မြေပုံတွေ (ကုဒ်) ကို ညွှန်ပြပါ။ သင်္ဘောကိုယ်ထည်ကို ဖာထေး၊ အမြောက်တွေ (စမ်းသပ်မှုတွေ) ပစ်ပြီး သပ်ရပ်တဲ့ PR ကို လွှင့်တင်ပေးမယ်။',
          'အမှားစာသား ဒါမှမဟုတ် အစီအစဉ်ကို ကူးထည့်ပါ၊ ပင်လယ်ဓားပြဆိုးရေ။ စာရင်းခေါ်ဆိုမှုလမ်းကြောင်းကို ဖြတ်သန်းပြီး ရတနာ—အောင်မြင်တဲ့ စမ်းသပ်မှုတွေ—ကို ပြန်ယူလာမယ်။',
          'X နေရာမှာ ရတနာရှိတယ်ဆိုတာ ပြောပြပါ။ စည်းကမ်းပြည့်ဝတဲ့ သင်္ဘောသားလို ဖတ်ရှု၊ ပြင်ဆင်ပြီး မှတ်တမ်းတင်ပေးမယ်၊ အာရ်ရ်။',
          'ဘာဂ်တစ်ခု၊ ကုဒ်သိုလှောင်ရာ လမ်းကြောင်းတစ်ခု သို့မဟုတ် ရူးသွပ်တဲ့အကြံတစ်ခု ပေးလိုက်ပါ။ စာရွက်စာတမ်းတွေကို လိုက်ရှာပြီး အလုပ်ဖြစ်တဲ့ကုဒ်နဲ့ ပြန်လာမယ်။'
        ]
      },
      shakespeare: {
        headlines: [
          'ဘယ်တာဝန်ကို ယူလာသလဲ။',
          'နားထောင်ပါ။ OpenAmer အသင့်ရှိပါပြီ။',
          'သင့်ကုဒ်သိုလှောင်ရာမှ ဘာသတင်းရှိသလဲ။',
          'စင်မြင့်အသင့်ဖြစ်ပြီ၊ ကာဆာက မှိတ်တုတ်မှိတ်တုတ်ဖြစ်နေတယ်။',
          'ပြောလိုက်ပါ၊ ဆောင်ရွက်ပေးမယ်။'
        ],
        bodies: [
          'သင့်ဘာဂ်၊ သင့်ဖိုင်၊ ပင်ပန်းနေသော သင့်စမ်းသပ်မှုကို ပြောပါ။ ပညာရှင်လက်ဖြင့် ရိုးသားသော ပြောင်းလဲမှုဖြင့် ပြင်ပေးမည်။',
          'နှောင့်ယှက်နေတဲ့ ကုဒ်ကို ပြောပါ။ ဖတ်ပြီး ပြန်လည်တည်းဖြတ်ကာ အလွန်သပ်ရပ်သန့်ရှင်းတဲ့ ပြင်ဆင်ချက်တစ်ခု ပေးမယ်။',
          'သင့်စတက်ခ်ခြေရာ သို့မဟုတ် သင့်အိပ်မက်ကို တင်ပြပါ။ ဖိုင်များကို ဖြတ်သန်း၊ စမ်းသပ်မှုများ လုပ်ပြီး အရိုးရှင်းဆုံးစကားဖြင့် အစီရင်ခံမည်။',
          'သင့်ရည်ရွယ်ချက်ကို ဖော်ပြပါ၊ ခင်ဗျာ သို့မဟုတ် မမ။ သင့်ဘရန်ခ်များကို ချုံ့ပြီး သင့်ဘာဂ်များကို နယ်မြေမှ နှင်ထုတ်မည်။',
          'ရည်ရွယ်ချက်တစ်ကြောင်း လုံလောက်တယ်။ ဖတ်၊ တည်းဖြတ်၊ ကွန်မစ်လုပ်ပြီး သင့်မှတ်တမ်းကို အပြစ်အနာအဆာမရှိအောင် ထားခဲ့မယ်။'
        ]
      },
      surfer: {
        headlines: [
          'ဟေး၊ ဘာလုပ်ရမလဲ။',
          'လှိုင်းတွေ ကြည့်ကောင်းနေပြီ၊ ကုဒ်ရေးဖို့ အဆင်သင့်ပဲ',
          'ပရော့မ့်မှာ အေးဆေးထိုင်နေတယ်',
          'ကူညီပေးဖို့ စိတ်အားထက်သန်နေတယ် သူငယ်ချင်း',
          'ဒီရေတက်လာပြီ၊ ကာဆာလည်း မှိတ်တုတ်မှိတ်တုတ်နဲ့'
        ],
        bodies: [
          'ဖိုင်တစ်ဖိုင်၊ ချို့ယွင်းချက်တစ်ခု၊ ရှုပ်ထွေးတဲ့ စတက်ခ်ထရေ့စ်တစ်ခု ပေးလိုက်ပါ—အဆုံးထိ ကိုင်တွယ်ပေးမယ်။ ကွဲပြားချက်တွေ ရှင်းလင်း၊ စမ်းသပ်ချက်တွေ အောင်မြင်၊ အမှားအယွင်းမရှိစေရဘူး။',
          'သင့်ရဲ့ ရီပိုလမ်းကြောင်း ဒါမှမဟုတ် စိတ်ညစ်စေတဲ့ ချို့ယွင်းချက်ကို ကူးထည့်လိုက်ပါ။ အတူတူ ဝင်ဖြေရှင်းပြီး ပြန်ထွက်လာကြမယ်။ လွယ်ပါတယ်။',
          'လုပ်ဆောင်ချက်အသစ်၊ ပြန်လည်ပြင်ဆင်မှု၊ အရေးပေါ်ပြင်ဆင်မှု—ဘယ်လိုမျိုးလဲ ပြောပါ။ စမ်းသပ်ချက်တွေ လုပ်၊ ပြင်ဆင်ချက် ပို့ပြီး အေးဆေးထားပေးမယ် သူငယ်ချင်း။',
          'ချို့ယွင်းချက်ကြီးလား၊ စာလုံးပေါင်းမှားတာလေးလား၊ အကုန်ပြန်ရေးရမှာလား။ ညွှန်ပြလိုက်ပါ။ ကုဒ်ကို ကျွန်တော်ကိုင်တွယ်မယ်၊ သင်က ကောင်းမွန်တဲ့ ကွန်မစ်တွေကိုပဲ အေးဆေးကြည့်နေပါ။',
          'လုပ်စရာကို ပြောလိုက်တာနဲ့ စကြမယ်။ ဖတ်၊ ပြင်၊ စမ်းသပ်ပြီး မနက်စောစော လှိုင်းစီးထွက်သလို ချောမွေ့တဲ့ ကွန်မစ်တစ်ခု ချန်ထားခဲ့မယ်။'
        ]
      },
      teacher: {
        headlines: [
          'သင်ခန်းစာ စတင်ပါပြီ',
          'ဒီနေ့ ဘာသင်ယူကြမလဲ။',
          'လမ်းညွှန်ပေးဖို့ အဆင်သင့်ပါပဲ',
          'မေးခွန်းတစ်ခု ပေးပါ',
          'အခြေခံများမှ စတင်ကြရအောင်'
        ],
        bodies: [
          'မည်သည့်ဖိုင်၊ အယူအဆ သို့မဟုတ် အမှားကိုမဆို မေးပါ။ ပြုပြင်ချက်သာမဟုတ်ဘဲ အကြောင်းရင်းကို ရှင်းပြပြီး လုပ်ပြထားသည့် ဥပမာတစ်ခု ပြပါမည်။',
          'ပြန်လည်သုံးသပ်ရန် ကုဒ်တစ်ခု၊ အမှားရှာရန် ဘੱਗ်တစ်ခု သို့မဟုတ် ရှင်းလင်းရန် အယူအဆတစ်ခုကို ကူးထည့်ပါ။ အဆင့်ဆင့် လမ်းညွှန်ပါမည်။',
          'ပြဿနာကို မျှဝေပါ။ အပိုင်းများခွဲပြီး တစ်ခုချင်း ရှင်းပြမည်။ နောက်တစ်ခုကို ကိုယ်တိုင် ဖြေရှင်းနိုင်စေရန် ထားခဲ့ပါမည်။',
          'ကုဒ်ကို အတူတကွ ဖတ်ပြီး အရင်းအမြစ် အကြောင်းရင်းကို ရှာကာ နောက်တစ်ကြိမ် ပြန်သုံးနိုင်သည့် စိတ်ပုံစံတစ်ခု တည်ဆောက်ပါမည်။',
          'ခေါင်းစဉ်ကို ပြောပါ သို့မဟုတ် ကုဒ်အပိုင်းအစကို ကူးထည့်ပါ။ ရှင်းလင်းချက်များ၊ စာသားဖြင့် ပုံဖော်ချက်များနှင့် လေ့ကျင့်ခန်း မေးခွန်းများကို မျှော်လင့်ပါ။'
        ]
      },
      technical: {
        headlines: [
          'ရှဲလ် တပ်ဆင်ပြီး။ ထည့်သွင်းမှုကို စောင့်နေသည်။',
          'အေးဂျင့် လှည့်ပတ်မှု အနားယူနေသည်',
          'ပို့ရန် အသင့်',
          'စံထည့်သွင်း ဖွင့်ထားသည်',
          'ကိရိယာများ စတင်ပြီး'
        ],
        bodies: [
          'repo လမ်းကြောင်း၊ မအောင်မြင်သော test သို့မဟုတ် stack trace ကို ပေးပါ။ အသုံးပြုနိုင်သော tools များ- fs, git, exec, search, patch, http။',
          'tool များကို ခေါ်ယူရန် prompt တစ်ခု ပေးပို့ပါ။ ဖိုင်အများအပြား ပြင်ဆင်ခြင်း၊ test များ ပတ်ခြင်း၊ git လုပ်ဆောင်ချက်များနှင့် web fetch များကို ထောက်ပံ့ပေးပါသည်။',
          'လုပ်ဆောင်ရမည့်အလုပ်ကို ရိုက်ထည့်ပါ။ ကျွန်ုပ်က အစီအစဉ်ဆွဲမည်၊ tools များကို ခေါ်ယူမည်၊ ရလဒ်ကို စစ်ဆေးမည်။ Logs များကို တိုက်ရိုက်ပြသမည်ဖြစ်ပြီး diff များကို အသုံးမပြုမီ ပြန်ပေးမည်ဖြစ်သည်။',
          'သာမန်ဘာသာစကား သို့မဟုတ် ပုံစံကျညွှန်ကြားချက်များကို လက်ခံပါသည်။ ပုံမှန်လုပ်ငန်းစဉ်- ဖတ်ရှုခြင်း -> အစီအစဉ်ဆွဲခြင်း -> patch ပြုလုပ်ခြင်း -> စမ်းသပ်ခြင်း -> အစီရင်ခံခြင်း။',
          'filesystem, terminal, git, browser, search။ ပြောင်းလဲလိုသည်များကို ဖော်ပြပါ၊ ကျွန်ုပ်က diff များနှင့် test ရလဒ်များကို ပြန်ပေးပါမည်။'
        ]
      },
      uwu: {
        headlines: [
          'uwu ကူညီဖို့ အဆင်သင့်ပဲနော်!',
          'openamer-san နားထောင်နေပါတယ်',
          '*ကီးဘုတ်ရိုက်သံ သေးသေးလေးများ*',
          'အတူတူ ပြင်ကြရအောင်!',
          'ညွှန်ကြားချက်ကို စောင့်နေပါတယ်!'
        ],
        bodies: [
          'bug ရှိတဲ့ဖိုင် ဒါမှမဟုတ် ပန်းတိုင်တစ်ခုခုကို paste လုပ်ပေးပါ~ ကျွန်ုပ်က ဖတ်မယ်၊ patch လုပ်မယ်၊ ပြီးတော့ test လုပ်မယ်၊ diff တွေပေါ်မှာ ခြေရာလေးတွေ ချန်ထားခဲ့မယ် owo',
          'အလုပ်ကို ပြောပြပါ၊ ဘယ်လောက်ပဲ သေးငယ်ပါစေ~ သန့်ရှင်းတဲ့ commit တွေနဲ့ ညင်သာတဲ့ refactor တွေ လုပ်ပေးမယ်လို့ ကတိပေးပါတယ်၊ nyuu~',
          'error message ကို ဒီမှာ ချပေးပါ! တရားခံကို ရှာမယ်၊ ပြင်မယ်၊ ပြီးတော့ ပျော်ရွှင်စရာကောင်းတဲ့ test suite လေးတစ်ခု ချန်ထားခဲ့မယ် owo',
          'repo လမ်းကြောင်း ဒါမှမဟုတ် bug တစ်ခုခု ပေးပါ၊ ကျွန်ုပ် ဖြေရှင်းပေးပါမယ် uwu။ ကုဒ်ညံ့တွေကို နှိမ်မယ်၊ သင့်အပေါ်တော့ ကြင်နာမယ်~',
          'ကျွန်ုပ် test တွေ ပတ်နိုင်တယ်၊ ဖိုင်တွေ ပြင်နိုင်တယ်၊ ပြီးတော့ please-look PR တွေ ဖွင့်ပေးနိုင်တယ်။ စကားတစ်ခွန်းပဲ ပြောပါ သူငယ်ချင်း uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ဒီနေ့ ဘာတွေ ရွှေ့ကြမလဲ?',
        'ဘာတွေ စဉ်းစားနေလဲ?',
        'OpenAmer ဘာကို ကြည့်ပေးရမလဲ?',
        'ဘယ်ကနေ စကြမလဲ?',
        'ဘာတွေ အာရုံစိုက်ဖို့ လိုမလဲ?'
      ],
      bodies: [
        'bug၊ branch၊ အစီအစဉ် သို့မဟုတ် အကြမ်းဖျင်း အကြံဉာဏ်တစ်ခု ပေးပို့ပါ။ ကျွန်ုပ် repo ကို စစ်ဆေးပြီး နောက်ထပ် လက်တွေ့ကျသော အဆင့်တစ်ခုအဖြစ် ပြောင်းလဲပေးပါမည်။',
        'ကုဒ်၊ မေးခွန်း သို့မဟုတ် ပိတ်မိနေသော အပိုင်းကို ယူဆောင်လာပါ။ ပြင်ဆင်မှုများ မပြုလုပ်မီ အခြေအနေကို အရင်ဖတ်ပါမည်။',
        'လုပ်ဆောင်ရမည့်အလုပ်၊ မအောင်မြင်သောလမ်းကြောင်း သို့မဟုတ် အကြမ်းဖျင်း အစီအစဉ်ကို ပေးပို့ပါ။ လက်တွေ့အကောင်အထည်ဖော်နိုင်ရန် ကျွန်ုပ် ကူညီပါမည်။',
        'ပြဿနာ၊ ပန်းတိုင် သို့မဟုတ် ဖိုင်ကို ယူဆောင်လာပါ။ ကျွန်ုပ် အရင်စစ်ဆေးပြီး နောက်ထပ်အဆင့်ကို တိကျစေပါမည်။',
        'သင့်တွင်ရှိသော အကြောင်းအရာများကို ပေးပို့ပါ။ အစီအစဉ်တစ်ခု သို့မဟုတ် ပြင်ဆင်မှုတစ်ခုအဖြစ် စီစဉ်ပေးပါမည်။'
      ]
    },
    personaMode: {
      headlines: [
        '${label} မုဒ် ဖွင့်ထားပါတယ်။ ဘာကို လုပ်ဆောင်ကြမလဲ။',
        '${label} OpenAmer ဘာကို မြင်ဖို့ လိုမလဲ?',
        '${label} မုဒ် အသင့်ဖြစ်ပါပြီ။',
        '${label} OpenAmer ဘာကို ဖြေရှင်းရမလဲ?',
        'ဘယ်ကနေ စတင်ကြမလဲ?'
      ],
      bodies: [
        'လုပ်ဆောင်ရမည့်အလုပ်၊ ဖိုင် သို့မဟုတ် အကြမ်းဖျင်း အကြံဉာဏ်ကို ပေးပို့ပါ။ သင်သတ်မှတ်ထားသော အသံ (voice) ကို အသုံးပြုမည်ဖြစ်ပြီး ဤ repo ပေါ်တွင် အခြေခံ၍ လုပ်ဆောင်ပါမည်။',
        'အကြောင်းအရာ သို့မဟုတ် ပိတ်မိနေသော အပိုင်းကို ယူဆောင်လာပါ။ သင်သတ်မှတ်ထားသော ပင်ကိုယ်စရိုက် (personality) အတိုင်း လိုက်လျောညီထွေ လုပ်ဆောင်ပါမည်။',
        'ပြဿနာ၊ ဖိုင် သို့မဟုတ် အကြံဉာဏ်ကို ပေးပို့ပါ။ သင်သတ်မှတ်ထားသော ပင်ကိုယ်စရိုက်အတိုင်း ကျွန်ုပ် လိုက်နာပါမည်။',
        'လုပ်ဆောင်ရမည့်အလုပ်ကို ဒီမှာ ချပေးပါ။ ဤ repo ပေါ်တွင် အခြေခံ၍ လုပ်ဆောင်ပါမည်။',
        'အကြောင်းအရာများကို ပေးပါ၊ ကျွန်ုပ်က ${label} mode ဖြင့် ဖြေကြားပါမည်။'
      ]
    }
  },
  menu: {
    file: 'ဖိုင်',
    view: 'ကြည့်မည်',
    agent: 'အေးဂျင့်',
    help: 'အကူအညီ',
    newSession: 'သစ် session',
    settings: 'သတ်မှတ်ချက်များ',
    sidebar: 'ဘေးတန်း',
    fileBrowser: 'ဖိုင်ရှာဖွေ',
    layoutEditor: 'အဆောက်အအုံတည်းဖြတ်ကိရိယာ',
    skills: 'ကျွမ်းကျင်မှုများ',
    cron: 'သတ်မှတ်ထားသောအလုပ်များ',
    profiles: 'ပရိုဖိုင်များ',
    agents: 'အေးဂျင့်များ',
    artifacts: 'ရလဒ်များ',
    keybinds: 'ကီးဘုတ်အတိုကောက်များ',
    about: 'OpenAmer အ关',
    search: 'ရှာဖွေ',
    language: 'ဘာသာစကား',
    theme: 'အTheme',
    themeLight: 'အလင်း',
    themeDark: 'အမှောင်',
    themeSystem: 'စနစ်'
  }
})
