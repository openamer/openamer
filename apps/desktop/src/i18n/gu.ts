import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// gu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const gu = defineLocale({
  settings: {
    model: {
      model: 'મોડેલ',
      applying: 'લાગુ કરવામાં આવી રહ્યું છે...',
      defaultsLabel: 'ડિફોલ્ટ',
      reasoning: 'તર્ક',
      reasoningOff: 'બંધ',
      defaultsFailed: 'મોડેલના ડિફોલ્ટ સાચવવામાં નિષ્ફળતા',
      auxiliaryTitle: 'સહાયક મોડેલો',
      resetAllToMain: 'બધાને મુખ્ય મોડેલ પર રીસેટ કરો',
      auxiliaryDesc:
        'સહાયક કાર્યો ડિફોલ્ટ રીતે મુખ્ય મોડેલ પર ચાલે છે. ઓવરરાઇડ કરવા માટે કોઈપણ કાર્યને વિશેષ મોડેલ ફાળવો.',
      setToMain: 'મુખ્ય મોડેલ પર સેટ કરો',
      change: 'બદલો',
      autoUseMain: 'ઓટો · મુખ્ય મોડેલ વાપરો',
      providerDefault: '(પ્રવાદકનો ડિફોલ્ટ)',
      fallbackAdd: 'ફોલબેક ઉમેરો',
      fallbackEmpty: 'કોઈ ફોલબેક મોડેલ નથી — નિષ્ફળ થવા સિવાય ડિફોલ્ટ મોડેલ વપરાશે.',
      notInCatalog: 'આ પ્રવાદકની મોડેલ યાદીમાં નથી — કૉલ્સ બેકઅપ પર જઈ શકે છે.',
      tasks: {
        vision: {
          label: 'વિઝન',
          hint: 'ચિત્ર વિશ્લેષણ'
        },
        web_extract: {
          label: 'વેબ એક્સટ્રેક્ટ',
          hint: 'પેજ સારાંશ'
        },
        compression: {
          label: 'કમ્પ્રેશન',
          hint: 'કન્ટેક્સ્ટ કમ્પેક્શન'
        },
        skills_hub: {
          label: 'સ્કિલ્સ હબ',
          hint: 'સ્કિલ શોધ'
        },
        approval: {
          label: 'મંજૂરી',
          hint: 'સ્માર્ટ ઓટો-એપ્રૂવ'
        },
        mcp: {
          hint: 'MCP ટૂલ રૂટિંગ',
          label: 'MCP'
        },
        title_generation: {
          label: 'ટાઇટલ જનરેશન',
          hint: 'સેશન ટાઇટલ'
        },
        curator: {
          label: 'ક્યુરેટર',
          hint: 'સ્કિલ-વપરાશ સમીક્ષા'
        }
      },
      loading: 'મોડલ કન્ફિગરેશન લોડ થઈ રહ્યું છે...',
      appliesDesc: 'નવા સેશન્સ પર લાગુ પડે છે. સક્રિય ચેટને હોટ-સ્વેપ કરવા કમ્પોઝરમાં મોડલ પિકર વાપરો.',
      provider: 'પ્રદાતા',
      moaDesc:
        'નામ આપેલા પ્રીસેટ ગોઠવો જે Mixture of Agents પ્રોવાઇડર હેઠળ મોડલ તરીકે દેખાય છે. એગ્રીગેટર એ કાર્યરત મોડલ છે - તે ટૂલ લૂપનો દરેક પગલો ચલાવે છે અને રનનો મોટાભાગનો ખર્ચ તેના પ્રોવાઇડરને ચાર્જ થાય છે.',
      staleAux: (count, names, provider) =>
        `${count} સહાયક કાર્ય${count === 1 ? '' : 's'} (${names}) હજી પણ ${provider} પર ચાલે છે, તમારા મુખ્ય મોડેલ પર નહીં.`,
      otherProviders: 'અન્ય પ્રોવાઇડર્સ',
      setDefault: 'ડિફૉલ્ટ સેટ કરો',
      addPreset: 'પ્રીસેટ ઉમેરો',
      addReference: 'રેફરન્સ મોડલ ઉમેરો',
      aggregator: 'એગ્રીગેટર'
    },
    providers: {
      connectAccount: 'એકાઉન્ટ કનેક્ટ કરો',
      haveApiKey: 'વિકલ્પે API કી છે?',
      intro:
        'સબ્સક્રિપ્શનથી સાઇન ઇન કરો — કોપી કરવા માટે API કી જરૂર નથી. OpenAmer તમારા માટે બ્રાઉઝર સાઇન-ઇન ચલાવશે, જ આ એપ અંદર.',
      connected: 'કનેક્ટ થયું',
      collapse: 'સંકુચિત કરો',
      connectAnother: 'બીજો પ્રવાદક કનેક્ટ કરો',
      otherProviders: 'અન્ય પ્રવાદકો',
      disconnect: 'ડિસ્કનેક્ટ',
      disconnectInTerminal: 'ડિસ્કનેક્ટ કરો (ટર્મિનલમાં રિમૂવલ કમાન્ડ ચલાવે છે)',
      removedTitle: 'એકાઉન્ટ દૂર કર્યું',
      noProviderKeys: 'કોઈ પ્રદાતા API કી ઉપલબ્ધ નથી.',
      searchKeys: 'પ્રદાતાઓ શોધો…',
      noKeysMatch: 'તમારી શોધ સાથે કોઈ પ્રદાતા મેળ ખાતા નથી.',
      localEndpoint: {
        title: 'સ્થાનિક / કસ્ટમ એન્ડપોઇન્ટ',
        description:
          'OpenAmer ને કોઈપણ OpenAI-સુસંગત એન્ડપોઇન્ટ પર નિર્દેશિત કરો (Zyphra, vLLM, llama.cpp, Ollama વગેરે).'
      },
      loading: 'પ્રદાતાઓ લોડ થઈ રહ્યા છે...',
      removeConfirm: provider => `${provider} દૂર કરવું છે?`,
      removeExternalGeneric: provider => `${provider}નું સંચાલન તેના પોતાના CLI દ્વારા થાય છે — તેને ત્યાંથી દૂર કરો.`,
      removeKeyManaged: provider => `${provider} API કી વડે ગોઠવેલું છે. તેને API કીમાંથી દૂર કરો.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider}નું જોડાણ તોડવું છે? ઓળખપત્ર સાફ કરવા માટે આ ટર્મિનલમાં "${command}" ચલાવશે.`,
      removeTerminalRunning: provider => `ટર્મિનલમાં ${provider}નું જોડાણ તોડવાની પ્રક્રિયા ચાલી રહી છે…`,
      removedMessage: provider => `${provider} દૂર કર્યું.`,
      failedRemove: provider => `${provider} દૂર કરી શકાયું નહીં`
    },
    closeSettings: 'સેટિંગ્સ બંધ',
    exportConfig: 'કન્ફિગરેશન એક્સપોર્ટ',
    importConfig: 'કન્ફિગરેશન ઇમ્પોર્ટ',
    resetToDefaults: 'ડિફોલ્ટમાં રિસેટ',
    resetConfirm: 'OpenAmer ડિફોલ્ટમાં બધા સેટિંગ્સ રિસેટ?',
    exportFailed: 'એક્સપોર્ટ નિષ્ફળ',
    resetFailed: 'રિસેટ નિષ્ફળ',
    nav: {
      providers: 'પ્રોવાઇડર્સ',
      providerAccounts: 'એકાઉન્ટ્સ',
      providerApiKeys: 'API કીઝ',
      providerCustomEndpoints: 'કસ્ટમ એન્ડપોઇન્ટ્સ',
      gateway: 'ગેટવે',
      apiKeys: 'ટૂલ્સ અને કીઝ',
      keybinds: 'કીબોર્ડ શોર્ટકટ્સ',
      keysTools: 'ટૂલ્સ',
      keysSettings: 'સેટિંગ્સ',
      archivedChats: 'આર્કાઇવ્ડ ચેટ્સ',
      about: 'વિગતો',
      billing: 'બિલિંગ',
      notifications: 'નોટિફિકેશન',
      plugins: 'પ્લગિન્સ',
      mcp: 'MCP',
      groups: {
        chat: 'ચેટ અને જવાબો',
        connect: 'ઍક્સેસ અને કી',
        behavior: 'વર્તન',
        surface: 'ઇન્ટરફેસ',
        system: 'સિસ્ટમ'
      },
      appearanceViews: {
        display: 'ડિસ્પ્લે',
        language: 'ભાષા',
        pet: 'સાથી',
        theme: 'થીમ'
      },
      modelViews: {
        main: 'મુખ્ય મોડેલ',
        fallback: 'ફોલબેક મોડેલ્સ',
        auxiliary: 'સહાયક મોડેલ્સ',
        subagents: 'સબએજન્ટ્સ',
        moa: 'એજન્ટ્સનું મિશ્રણ'
      }
    },
    plugins: {
      empty: 'હજી સુધી ડેસ્કટોપ પ્લગિન્સ ઇન્સ્ટોલ થયેલા નથી.',
      kinds: {
        bundled: 'બંધિત',
        disk: 'ડિસ્ક પર',
        runtime: 'રન્ટાઇમ'
      },
      title: 'ડેસ્કટોપ પ્લગિન્સ',
      blurb:
        'આપણા એપમાં લોડ કરેલ UI એક્સ્ટેન્શન્સ — બિલ્ડ સાથે બંડલ કરેલા અથવા desktop-plugins ફોલ્ડરમાં ડ્રોપ કરેલા (ઓપનએમર દ્વારા લખાયેલા સામાન્ય પ્લગિન્સ સહિત). ડિસેબલ કરવાથી પ્લગિન લાઇવમાં અનલોડ થાય છે અને રિસ્ટાર્ટ પછી પણ ટકી રહે છે.',
      openFolder: 'ઓપન પ્લગિન્સ ફોલ્ડર',
      rescan: 'રિસ્કેન',
      reveal: 'ફાઇલ મેનેજરમાં દેખાવો',
      enable: 'એનેબલ',
      disable: 'ડિસેબલ',
      failed: 'અસફળ',
      count: n => `${n} ઇન્સ્ટોલ કરેલું`,
      manage: 'એજન્ટ પ્લગઇન્સ મેનેજ કરો'
    },
    notifications: {
      title: 'સૂચનાઓ',
      intro:
        'નેટિવ ડેસ્કટોપ નોટિફિકેશન્સ, ઇન-એપ ટોસ્ટ્સથી અલગ. આ ઉપકરણ-સ્થાનિક છે — દરેક કમ્પ્યુટર પોતાની સેટિંગ્સ રાખે છે.',
      enableAll: 'નોટિફિકેશન્સ સક્રિય કરો',
      enableAllDesc: 'માસ્ટર સ્વિચ. નીચેની દરેક નોટિફિકેશનને શાંત કરવા આ બંધ કરો.',
      focusedHint: 'કમ્પ્લીટેશન એલર્ટ્સ ફક્ત OpenAmer બેકગ્રાઉન્ડ હોય ત્યારે ફાયર થાય છે.',
      kinds: {
        approval: {
          label: 'સમીક્ષા જરૂરી છે.',
          description: 'એક કમાન્ડ તમને તેને સ્વીકારવા અથવા રજી કરવા માટે રાહ જોઈ રહ્યો છે.'
        },
        input: {
          label: 'ઇનપુટ જરૂરી છે.',
          description: 'OpenAmerએ એક પ્રશ્ન પૂછ્યો છે અથવા તેને પાસવોર્ડ અથવા સેક્રેટની જરૂર છે.'
        },
        turnDone: {
          label: 'પ્રતિસાદ તૈયાર છે.',
          description: 'એક ટર્ન બેકગ્રાઉન્ડ હોય ત્યારે પૂર્ણ થયો.'
        },
        turnError: {
          label: 'ટર્ન નિષ્ફળ થયો.',
          description: 'એક ટર્ન ભૂલ સાથે પૂર્ણ થયો.'
        },
        backgroundDone: {
          label: 'બેકગ્રાઉન્ડ ટાસ્ક પૂર્ણ થયો.',
          description: 'બેકગ્રાઉન્ડ કરેલો ટર્મિનલ કમાન્ડ પૂર્ણ થયો.'
        },
        credits: {
          label: 'ક્રેડિટ એલર્ટ્સ',
          description: 'ક્રેડિટ ઍક્સેસ થોભાવેલી અથવા પુનઃસ્થાપિત છે.'
        }
      },
      test: 'પરીક્ષણ સૂચના મોકલો',
      testTitle: 'OpenAmer',
      testBody: 'સૂચનાઓ કાર્યરત છે.',
      testSent: 'પરીક્ષણ મોકલ્યું. જો કંઈ દેખાય નહીં, તો તમારી OS સૂચના પરવાનગીઓ અને ફોકસ/ડુ નોટ ડિસ્ટર્બ તપાસો.',
      testUnsupported: 'આ સિસ્ટમ નેટિવ સૂચનાઓને સપોર્ટ કરતી નથી.',
      completionSoundTitle: 'પૂર્ણતા ધ્વનિ',
      completionSoundDesc: 'એજન્ટ ટર્ન પૂર્ણ થાય ત્યારે વાગે છે. પ્રીસેટ પસંદ કરો અને તેનું અહીં પૂર્વાવલોકન કરો.',
      completionSoundPreview: 'પૂર્વાવલોકન'
    },
    searchPlaceholder: {
      keys: 'API કીઝ શોધો...',
      mcp: 'MCP સર્વરો શોધો...',
      sessions: 'આર્કાઇવ કરેલ સેશનો શોધો...',
      about: 'OpenAmer Desktop વિશે',
      config: 'સેટિંગ્સ શોધો...',
      gateway: 'ગેટવે કનેક્શન...'
    },
    modeOptions: {
      light: {
        label: 'પ્રકાશ',
        description: 'ચમકતી ડેસ્ક્ટોપ સપાટીઓ'
      },
      dark: {
        label: 'આંધારી',
        description: 'નીચો ચમકતા વર્કસ્પેસ'
      },
      system: {
        label: 'સિસ્ટમ',
        description: 'OS દેખાવ અનુસરો'
      }
    },
    appearance: {
      title: 'આપરેશન',
      intro:
        'આ એ ડેસ્ક્ટોપ માટે જમાવટ પસંદગીઓ છે. મોડે ચમકતા નિયંત્રિત થાય છે; થીમ એક્સેન્ટ પેલેટ અને ચેટ સર્ફેસ સ્ટાઇલિંગ નિયંત્રિત કરે છે.',
      colorMode: 'રંગ મોડ',
      colorModeDesc: 'એક નિશ્ચિત મોડો પસંદ કરો અથવા OpenAmer ને તમારા સિસ્ટમ સેટિંગ અનુસરો.',
      toolViewTitle: 'ટૂલ કોલ ડિસ્પ્લે',
      toolViewDesc: 'પ્રોડક્ટ કાચા ટૂલ પેલોડ્સ છુપાવે છે; ટેકનિકલ પૂરું ઇનપુટ/આઉટપુટ દર્શાવે છે.',
      uiScaleTitle: 'UI સ્કેલ',
      translucencyTitle: 'વિન્ડો ટ્રાન્સલુકન્સી',
      translucencyDesc: 'પૂરા વિન્ડોમાં તમારો ડેસ્ક્ટોપ જોઈો. macOS અને Windows માત્ર.',
      backdropTitle: 'ચેટ બેકડ્રપ',
      pet: {
        intro:
          'ઓપનએમર કેમેરા પર ફ્લોટ થતો એક એનિમેટેડ પેટડેક માસ્કોટ છે જે એપ પર ફ્લોટ થાય છે અને ઓપનએમર શું કરી રહ્યો છે તેને પ્રતિસાદ આપે છે — ટૂલ્સ ચલાવતી વખતે દોડે છે, સફળતા પર ઉજવાય છે, ભૂલ પર ગુસ્સે રહે છે.',
        restartHint:
          'પેટ્સને ઝડપી રિસ્ટાર્ટની જરૂર છે — આ એપ પહેલેથી ચલાવાઈ હતી, આ ફીચર જોડવામાં પહેલાં શરૂ થયું હતું. ઓપનએમર બંધ કરો અને ફરીથી ખોલો, પછી અહીં પાછો આવો.',
        on: 'ઓન',
        off: 'ઓફ',
        scaleTitle: 'સાઇઝ',
        scaleDesc: 'ફ્લોટિંગ માસ્કોટનું સાઇઝ કરો. તાત્કાલિક રીતે દરેક જગ્યાએ લાગુ પડે છે.',
        roamTitle: 'રોમ',
        roamDesc: 'જ્યારે બિનસક્રિય હોય ત્યારે પેટને વિન્ડો પર પોતાની જગ્યાએ ચાલવા દો.',
        chooseTitle: 'પેટ પસંદ કરો',
        chooseDesc: 'એક પેટ પસંદ કરવાથી તેને ઇન્સ્ટોલ કરે છે (જો જરૂર હોય) અને તેને સક્રિય બનાવે છે.',
        searchPlaceholder: 'પેટ્સ શોધો…',
        unreachable: 'પેટડેક ગેલેરી સુધી પહોંચી શક્યો નહીં. તમારી કનેક્શન ચકાસો અને આ પેજ ફરીથી ખોલો.',
        installedTag: 'ઇન્સ્ટોલ કર્યો',
        generatedTag: 'ઉત્પન્ન થયો',
        deleteBody: 'આ પેટને સ્થાયી રીતે મરાવે છે — તેને ફરીથી ઇન્સ્ટોલ કરી શકાય નહીં.',
        deleteConfirm: 'મર્યાદા',
        renameTitle: 'પેટનું નામ બદલો',
        renamePlaceholder: 'તમારા પેટનું નામ આપો',
        renameSave: 'સેવ',
        noneAvailable: 'હાલમાં કોઈ પેટ્સ ઉપલબ્ધ નથી જે ચાલવા માટે હોય.',
        turnOnFailed: 'પેટને ચાલુ કરવાનું શક્ય નથી.',
        turnOffFailed: 'પેટને બંધ કરવાનું શક્ય નથી.',
        title: 'પેટ',
        noMatch: query => `કોઈ પણ પેટ "${query}" સાથે મેચ થતા નથી.`,
        countCapped: (cap, total) =>
          `દર્શાવવામાં આવી રહ્યું છે ${cap} માંથી ${total} — તેને સંકુચિત કરવા માટે ટાઇપ કરો.`,
        count: n => `${n} પાલતુ પ્રાણી${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} અનઇન્સ્ટોલ કરો`,
        delete: name => `${name} ડિલીટ કરો`,
        deleteTitle: name => `${name} ડિલીટ કરો?`,
        rename: name => `${name} નામ બદલો`,
        exportPet: name => `${name} નિકાસ કરો`,
        adoptFailed: slug => `${slug} ને અપનાવી શકાયું નથી`,
        uninstallFailed: slug => `${slug} અનઇન્સ્ટોલ કરી શકાયું નથી`,
        renameFailed: slug => `${slug} નું નામ બદલી શકાયું નથી`,
        exportFailed: slug => `${slug} એક્સપોર્ટ કરી શકાયું નથી`
      },
      backdropDesc: 'વાતચીતની પાછળની ઝાંખી પ્રતિમાની છબી.',
      embedsTitle: 'ઇનલાઇન એમ્બેડ્સ',
      embedsDesc:
        'શ્રીમંત પૂર્વાવલોકનો તૃતીય-પક્ષની સાઇટ્સ (YouTube, X, …) પરથી લોડ થાય છે. પૂછો દરેકને મંજૂરી આપો ત્યાં સુધી પ્લેસહોલ્ડર બતાવે છે; હંમેશા તેમને આપમેળે લોડ કરે છે; બંધ સાદી લિંક્સ રાખે છે.',
      embedsAsk: 'પૂછો',
      embedsAlways: 'હંમેશા',
      embedsOff: 'બંધ',
      product: 'ઉત્પાદન',
      productDesc: 'સંક્ષિપ્ત સારાંશ સાથે માનવ-મૈત્રીપૂર્ણ ટૂલ પ્રવૃત્તિ.',
      technical: 'ટેકનિકલ',
      technicalDesc: 'કાચા ટૂલ આર્ગ્યુમેન્ટ્સ/પરિણામો અને નીચલી-સ્તરની વિગતો શામેલ કરો.',
      themeTitle: 'થીમ',
      themeDesc: 'ફક્ત ડેસ્કટોપ પેલેટ. પસંદ કરેલ મોડ ઉપર લાગુ થાય છે.',
      installTitle: 'VS Code માંથી ઇન્સ્ટોલ કરો',
      installDesc:
        'માર્કેટપ્લેસ એક્સટેન્શન ID પેસ્ટ કરો (દા.ત. dracula-theme.theme-dracula) જેથી તેની રંગ થીમને ડેસ્કટોપ પેલેટમાં રૂપાંતરિત કરી શકાય.',
      installButton: 'ઇન્સ્ટોલ કરો',
      installing: 'ઇન્સ્ટોલ થઈ રહ્યું છે…',
      installError: 'તે થીમ ઇન્સ્ટોલ કરી શકાઈ નહીં.',
      uiScaleDesc: (percent: number) =>
        `સમગ્ર એપમાં ટેક્સ્ટ અને કંટ્રોલ્સને સ્કેલ કરે છે. Cmd/Ctrl સાથે +, - અને 0 પણ કામ કરે છે. વર્તમાન: ${percent}%.`,
      embedsReset: (count: number) => `${count} માટે મંજૂર ${count === 1 ? 'service' : 'services'} રીસેટ કરો`,
      themeProfileNote: profile => `${profile} પ્રોફાઇલ માટે સેવ કરેલ — દરેક પ્રોફાઇલ તેની પોતાની થીમ રાખે છે.`,
      installPlaceholder: 'પ્રકાશક.એક્સ્ટેન્શન',
      installed: name => `“${name}” ઇન્સ્ટોલ કર્યું.`,
      removeTheme: 'થીમ દૂર કરો',
      importedBadge: 'ઇમ્પોર્ટ કરેલ',
      themeDescriptions: {
        cyberpunk: 'કાળા પર નિયોન લીલો — મેટ્રિક્સ ટર્મિનલ',
        ember: 'ગરમ ક્રિમસન અને બ્રોન્ઝ — ફોર્જ વાઇબ્સ',
        midnight: 'ઠંડા એક્સેન્ટ સાથે ઊંડો બ્લુ-વાયોલેટ',
        mono: 'સ્વચ્છ ગ્રેસ્કેલ — ન્યૂનતમ અને કેન્દ્રિત',
        openamer: 'OpenAmer બ્લુ એક્સેન્ટ સાથે ગ્લાસ ન્યુટ્રલ્સ',
        'openamer-2026': 'ન્યુટ્રલ ગ્રે, લગભગ કાળા એક્શન્સ, પિલ કમ્પોઝર — 2026નો ધોરણ',
        slate: 'ઠંડા સ્લેટ વાદળી — વિકાસક માટે કેન્દ્રિત થીમ',
        'openamer-2027': 'સ્તરીકૃત પેપર કેનવાસ, ઓબ્સિડિયન શ્યામ, એક વાદળી સંકેત — 2027 ધોરણ'
      },
      themeSearchPlaceholder: 'તમારી થીમ અથવા VS Code Marketplace શોધો…',
      themeMarketplaceTag: 'VS Code Marketplace થી'
    },
    about: {
      heading: 'OpenAmer ડેસ્કટોપ',
      versionUnavailable: 'વર્ઝન ઉપલબ્ધ નથી.',
      updates: 'અપડેટ્સ',
      checkNow: 'હવે ચેક કરો.',
      checking: 'ચેક કરી રહ્યો છું…',
      seeWhatsNew: 'નવું જોઈએ.',
      updateNow: 'હવે અપડેટ કરો.',
      releaseNotes: 'રિલીઝ નોટ્સ',
      onLatest: 'તમે સૌથી નવી વર્ઝન પર છો.',
      installing: 'એક અપડેટ હાલમાં ઇન્સ્ટોલ થઈ રહ્યો છે.',
      cantUpdate: 'આ બિલ્ડ આપની અંદરથી સ્વયં અપડેટ કરી શકતો નથી.',
      cantReach: 'અમે અપડેટ સર્વર સુધી પહોંચી શક્યા નથી.',
      tapCheck: 'અપડેટ શોધવા માટે "Check now" પર ટેપ કરો.',
      automaticUpdates: 'આટોમેટિક અપડેટ્સ',
      automaticUpdatesDesc: 'OpenAmer પૃષ્ઠભૂમિમાં સ્વયં અપડેટ શોધે છે અને તમને તૈયાર હોય ત્યારે જણાવે છે.',
      never: 'નહીં',
      justNow: '· just now',
      version: value => `સંસ્કરણ ${value}`,
      updateReady: count => `નવું અપડેટ તૈયાર છે (${count} ફેરફાર${count === 1 ? '' : 's'} સામેલ છે).`,
      lastChecked: age => `છેલ્લે ${age} તપાસ્યું`,
      justNowSuffix: ' · હમણાં જ',
      branchCommit: (branch, commit) => `બ્રાન્ચ ${branch} · કમિટ ${commit}`,
      minAgo: count => `${count} મિનિટ પહેલાં`,
      hoursAgo: count => `${count} કલાક પહેલાં`,
      daysAgo: count => `${count} દિવસ પહેલાં`
    },
    config: {
      none: 'કોઈ નથી',
      noneParen: 'કોઈ નથી',
      builtinOnly: 'કમ્પ્યુટરમાં માત્ર આંતરિક',
      notSet: 'સેટ નથી',
      commaSeparated: 'કમા-વિહિન્ટ મૂલ્યો',
      loading: 'OpenAmer કન્ફિગરેશન લોડ થઈ રહ્યું છે...',
      emptyTitle: 'કંઈ સેટ કરવાનું નથી',
      emptyDesc: 'આ વિભાગમાં કોઈ સેટિંગ્સ નથી.',
      failedLoad: 'સેટિંગ્સ લોડ ન થઈ શકે',
      autosaveFailed: 'ઓટોસેવ ફેલ્યા',
      imported: 'કન્ફિગરેશન ઇમ્પોર્ટ',
      invalidJson: 'અવધારિત કન્ફિગરેશન JSON',
      keepAwakeTitle: 'કમ્પ્યુટર જાગો',
      keepAwakeDesc: 'આ મશીનને ઊંઘવાથી રોકો. ડિસ્પ્લે હજુ પણ ધમકી શકે છે.'
    },
    credentials: {
      pasteKey: 'પેસ્ટ કી',
      optional: 'વૈકલ્પિક',
      enterValueFirst: 'પ્રથમ મૂલ્ય દાખલ કરો.',
      couldNotSave: 'ક્રેડેન્શિયલ સેવ ન થઈ શકે.',
      remove: 'રિમૂવ',
      getKey: 'એક કી મેળવો.',
      pasteLabelKey: label => `${label} કી પેસ્ટ કરો`,
      saving: 'સેવ થઈ રહ્યું છે'
    },
    gateway: {
      sshIncompleteHost: 'કનેક્ટ કરતા પહેલાં SSH હોસ્ટ દાખલ કરો.',
      sshErrUnreachable: 'SSH દ્વારા તે હોસ્ટ સુધી પહોંચી શકાયું નહીં. હોસ્ટ, પોર્ટ અને તમારું નેટવર્ક તપાસો.',
      sshErrAuth:
        'SSH પ્રમાણીકરણ નિષ્ફળ થયું. તમારી કીને ssh-agent (ssh-add) માં લોડ કરો અથવા ~/.ssh/config માં IdentityFile સેટ કરો — OpenAmer ssh બિન-ઇન્ટરેક્ટિવ રીતે ચલાવે છે.',
      sshErrHostKey:
        'તમે છેલ્લે કનેક્ટ થયા ત્યારથી હોસ્ટ કી બદલાઈ ગઈ છે. ચકાસો કે આ અપેક્ષિત છે, પછી ssh-keygen -R <host> ચલાવો અને ફરી કનેક્ટ કરો.',
      sshErrNotInstalled:
        'રિમોટ હોસ્ટ પર OpenAmer ઇન્સ્ટોલ કરેલું નથી. ત્યાં તેને ઇન્સ્ટોલ કરો (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) અથવા OpenAmer પાથ સેટ કરો.',
      sshErrPlatform:
        'અસમર્થિત રિમોટ પ્લેટફોર્મ. OpenAmer Desktop SSH મોડ Linux, macOS અને Windows રિમોટ હોસ્ટ્સને સપોર્ટ કરે છે.',
      sshErrTimeout: 'SSH કનેક્શન સમયસીમા વીતી ગઈ. હોસ્ટ પહોંચમાં ન હોઈ શકે અથવા સ્લીપ મોડમાં હોઈ શકે.',
      sshErrUpdateRequired: 'Desktop SSH સાથે કનેક્ટ કરતા પહેલાં રિમોટ હોસ્ટ પર OpenAmer અપડેટ કરો.',
      sshErrUnknown: 'SSH કનેક્શન નિષ્ફળ થયું.',
      cloudOrgPickerTitle: 'સંસ્થા પસંદ કરો',
      cloudOrgSelect: 'પસંદ કરો',
      cloudOrgChange: 'સંસ્થા બદલો',
      cloudLoadingAgents: 'તમારા એજન્ટ લોડ થઈ રહ્યા છે…',
      cloudNoAgents: {
        before: 'આ એકાઉન્ટમાં કોઈ એજન્ટ મળ્યા નથી. એક બનાવવા માટે',
        linkText: 'OpenAmer પોર્ટલમાં',
        after: ', પછી રિફ્રેશ કરો.'
      },
      cloudRefresh: 'રિફ્રેશ કરો',
      cloudConnect: 'કનેક્ટ કરો',
      cloudConnecting: 'કનેક્ટ થઈ રહ્યું છે…',
      cloudDiscoverFailed: 'તમારા OpenAmer ક્લાઉડ એજન્ટ લોડ કરી શકાયા નથી',
      cloudConnectFailed: 'તે એજન્ટ સાથે કનેક્ટ થઈ શકાયું નથી',
      cloudSignInFailed: 'OpenAmer ક્લાઉડ સાઇન-ઇન નિષ્ફળ થયું',
      cloudSignedOutTitle: 'OpenAmer ક્લાઉડમાંથી સાઇન આઉટ થયું',
      cloudSignedOutMessage: 'OpenAmer ક્લાઉડ સેશન સાફ કર્યું.',
      cloudConnectedTitle: 'કનેક્ટ થયું',
      cloudConnectedPill: 'કનેક્ટ થયું',
      cloudAgentProvisioning: 'પ્રોવિઝન થઈ રહ્યું છે…',
      remoteUrlTitle: 'રિમોટ URL',
      remoteUrlDesc: 'રિમોટ ડેશબોર્ડ બેકએન્ડ માટે બેઝ URL. પાથ પ્રીફિક્સ સપોર્ટેડ છે, ઉદાહરણ તરીકે /openamer.',
      probing: 'આ ગેટવે કેવી રીતે પ્રમાણિત કરે છે તે તપાસી રહ્યું છે…',
      probeError: 'આ ગેટવે સુધી હજી પહોંચી શકાયું નથી. URL તપાસો — તે જવાબ આપશે પછી પ્રમાણીકરણ પદ્ધતિ દેખાશે.',
      signedIn: 'સાઇન ઇન થયું',
      signIn: 'સાઇન ઇન કરો',
      signOut: 'સાઇન આઉટ કરો',
      authTitle: 'પ્રમાણીકરણ',
      authSignedInPassword: 'આ ગેટવે વપરાશકર્તાનામ અને પાસવર્ડ વાપરે છે. તમે સાઇન ઇન છો; સેશન આપોઆપ રિફ્રેશ થાય છે.',
      authSignedInOauth: 'આ ગેટવે OAuth વાપરે છે. તમે સાઇન ઇન છો; સેશન આપોઆપ રિફ્રેશ થાય છે.',
      authNeedsPassword: 'આ ગેટવે વપરાશકર્તાનામ અને પાસવર્ડ વાપરે છે. આ ડેસ્કટોપ એપને અધિકૃત કરવા સાઇન ઇન કરો.',
      tokenTitle: 'સેશન ટોકન',
      tokenDesc: 'REST અને WebSocket ઍક્સેસ માટે વપરાતું ડેશબોર્ડ સેશન ટોકન. સાચવેલ ટોકન રાખવા ખાલી છોડો.',
      savedToken: 'સાચવેલ',
      pasteSessionToken: 'સેશન ટોકન પેસ્ટ કરો',
      testRemote: 'રિમોટ ટેસ્ટ કરો',
      saveForRestart: 'આગલા રીસ્ટાર્ટ માટે સાચવો',
      saveAndReconnect: 'સાચવો અને ફરી કનેક્ટ કરો',
      diagnostics: 'ડાયગ્નોસ્ટિક્સ',
      diagnosticsDesc: 'તમારા ફાઇલ મેનેજરમાં desktop.log દેખાડો — જ્યારે ગેટવે શરૂ થવામાં નિષ્ફળ જાય ત્યારે ઉપયોગી.',
      openLogs: 'લોગ ખોલો',
      incompleteTitle: 'રિમોટ ગેટવે અપૂર્ણ છે',
      incompleteSignIn: 'રિમોટ પર સ્વિચ કરતાં પહેલાં રિમોટ URL દાખલ કરો અને સાઇન ઇન કરો.',
      incompleteToken: 'રિમોટ પર સ્વિચ કરતાં પહેલાં રિમોટ URL અને સેશન ટોકન દાખલ કરો.',
      incompleteSignInTest: 'પરીક્ષણ કરતાં પહેલાં રિમોટ URL દાખલ કરો અને સાઇન ઇન કરો.',
      incompleteTokenTest: 'પરીક્ષણ કરતાં પહેલાં રિમોટ URL અને સેશન ટોકન દાખલ કરો.',
      enterUrlFirst: 'પહેલાં રિમોટ URL દાખલ કરો.',
      restartingTitle: 'ગેટવે કનેક્શન ફરી શરૂ થઈ રહ્યું છે',
      savedTitle: 'ગેટવે સેટિંગ્સ સાચવાયાં',
      restartingMessage: 'OpenAmer Desktop સાચવેલી સેટિંગ્સનો ઉપયોગ કરીને ફરી કનેક્ટ થશે — શેલ ખુલ્લો રહેશે.',
      savedMessage: 'આગલા પુનઃપ્રારંભ માટે સાચવ્યું.',
      reachableTitle: 'રિમોટ ગેટવે સુલભ છે',
      signedOutTitle: 'સાઇન આઉટ થયું',
      signedOutMessage: 'રિમોટ ગેટવે સેશન સાફ કર્યું.',
      failedLoad: 'ગેટવે સેટિંગ્સ લોડ કરવામાં નિષ્ફળ',
      signInFailed: 'સાઇન-ઇન નિષ્ફળ',
      signOutFailed: 'સાઇન-આઉટ નિષ્ફળ',
      testFailed: 'રિમોટ ગેટવે પરીક્ષણ નિષ્ફળ',
      applyFailed: 'ગેટવે સેટિંગ્સ લાગુ કરી શકાયાં નહીં',
      saveFailed: 'ગેટવે સેટિંગ્સ સાચવી શકાયાં નહીં',
      sshTitle: 'SSH દ્વારા કનેક્ટ કરો',
      sshDesc:
        'OpenAmer રિમોટ પર SSH દ્વારા લોન્ચ થાય છે અને આ એપમાં ટનલ થાય છે — તમારે કંઈ શરૂ કરવાનું કે જાહેર કરવાનું નથી. હોસ્ટ પર કાર્યક્ષમ કી-આધારિત SSH ઍક્સેસ જરૂરી છે.',
      sshTrustHint:
        'પ્રથમ રજૂ થયેલી હોસ્ટ કી પર ભરોસો કરીને તેને પિન કરવામાં આવે છે; પછીના ફેરફારો નિષ્ફળ થઈને અટકાવાય છે.',
      sshHostTitle: 'હોસ્ટ',
      sshHostDesc: 'user@host, અથવા ~/.ssh/config માંથી હોસ્ટ ઍલિયાસ.',
      sshHostPick: 'હોસ્ટ પસંદ કરો…',
      sshHostPickTitle: 'હોસ્ટ',
      sshHostPickDesc: '~/.ssh/config માંથી હોસ્ટ ઍલિયાસ, અથવા એક લખવા માટે કસ્ટમ.',
      sshHostCustom: 'કસ્ટમ (જાતે દાખલ કરો)…',
      sshUserTitle: 'વપરાશકર્તા',
      sshUserDesc: 'ખાલી = ~/.ssh/config અથવા તમારો વર્તમાન વપરાશકર્તા.',
      sshUserPlaceholder: '~/.ssh/config માંથી',
      sshPortTitle: 'પોર્ટ',
      sshPortDesc: 'ખાલી = 22 અથવા ~/.ssh/config પોર્ટ.',
      sshKeyTitle: 'ઓળખ ફાઇલ',
      sshKeyDesc: 'ખાનગી કી પાથ. ખાલી = ssh-agent અથવા ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer પાથ (વૈકલ્પિક)',
      sshOpenAmerPathDesc: 'રિમોટ openamer બાઇનરીનો સંપૂર્ણ પાથ. ખાલી = સ્વયં-શોધ.',
      sshOpenAmerPathPlaceholder: 'સ્વયં-શોધ',
      sshTestConnection: 'SSH ચકાસો',
      sshConnect: 'કનેક્ટ કરો',
      sshButtonsHint: 'સાચવો આગલા લોન્ચ પર લાગુ થાય છે. કનેક્ટ હવે ફરી કનેક્ટ કરે છે.',
      loading: 'ગેટવે સેટિંગ્સ લોડ થઈ રહ્યા છે...',
      unavailableTitle: 'ગેટવે સેટિંગ્સ ઉપલબ્ધ નથી',
      unavailableDesc: 'ડેસ્કટોપ IPC બ્રિજ ગેટવે સેટિંગ્સ પ્રદર્શિત કરતું નથી.',
      title: 'ગેટવે કનેક્શન',
      envOverride: 'env ઓવરરાઇડ',
      intro:
        'OpenAmer ડેસ્કટોપ ડિફોલ્ટ રીતે તેનું પોતાનું લોકલ ગેટવે શરૂ કરે છે. જ્યારે તમે ઈચ્છો કે આ એપ અન્ય મશીન પર અથવા વિશ્વાસપાત્ર પ્રોક્સી પાછળ પહેલેથી ચાલતા OpenAmer બેકએન્ડને કંટ્રોલ કરે, ત્યારે રિમોટ ગેટવેનો ઉપયોગ કરો. તેને પોતાનું રિમોટ હોસ્ટ આપવા માટે નીચેથી પ્રોફાઇલ પસંદ કરો.',
      appliesTo: 'લાગુ પડે છે',
      allProfiles: 'તમામ પ્રોફાઇલ્સ',
      defaultConnection: 'દરેક પ્રોફાઇલ માટે ડિફોલ્ટ કનેક્શન જેનું પોતાનું કોઈ ઓવરરાઇડ નથી.',
      profileConnection: profile =>
        `કનેક્શનનો ઉપયોગ ફક્ત ત્યારે જ થાય છે જ્યારે “${profile}” સક્રિય પ્રોફાઇલ હોય. તેનું ઓવરરાઇડ દૂર કરવા માટે 'ડિફોલ્ટ ગેટવેનો ઉપયોગ કરો' પસંદ કરો.`,
      envOverrideTitle: 'એન્વાયરમેન્ટ વેરિએબલ્સ આ ડેસ્કટોપ સેશનને કંટ્રોલ કરી રહ્યા છે.',
      envOverrideDesc:
        'નીચેના સેવ કરેલા સેટિંગનો ઉપયોગ કરવા માટે OPENAMER_DESKTOP_REMOTE_URL અને OPENAMER_DESKTOP_REMOTE_TOKEN અનસેટ કરો.',
      modeTitle: 'કનેક્શન મોડ',
      localTitle: 'લોકલ ગેટવે',
      localDesc: 'localhost પર પ્રાઇવેટ OpenAmer બેકએન્ડ શરૂ કરો. આ ડિફોલ્ટ છે અને ઓફલાઇન કામ કરે છે.',
      inheritTitle: 'ડિફોલ્ટ ગેટવેનો ઉપયોગ કરો',
      inheritDesc: 'આ પ્રોફાઇલનું ઓવરરાઇડ દૂર કરો અને ડિફોલ્ટ કનેક્શનનો ઉપયોગ કરો.',
      remoteTitle: 'રિમોટ ગેટવે',
      remoteDesc: 'આ ડેસ્કટોપ શેલને દૂરસ્થ OpenAmer બૅકએન્ડ સાથે જોડો.',
      remoteAuthHint:
        'હોસ્ટ કરેલા ગેટવે OAuth અથવા વપરાશકર્તાનામ અને પાસવર્ડ વાપરે છે; સ્વ-હોસ્ટ કરેલા ગેટવે સત્ર ટોકન વાપરી શકે છે.',
      cloudTitle: 'OpenAmer ક્લાઉડ',
      cloudDesc:
        'OpenAmer ક્લાઉડમાં એક વાર સાઇન ઇન કરો અને તમારા ખાતાના એજન્ટોમાંથી પસંદ કરો — કોઈ URL પેસ્ટ કરવાની જરૂર નથી.',
      cloudSignInTitle: 'OpenAmer ક્લાઉડ',
      cloudSignIn: 'OpenAmer ક્લાઉડમાં સાઇન ઇન કરો',
      cloudSignedIn: 'OpenAmer ક્લાઉડમાં સાઇન ઇન કર્યું છે',
      cloudNeedsSignIn: 'તમારા ખાતાના એજન્ટો શોધવા OpenAmer ક્લાઉડમાં સાઇન ઇન કરો.',
      cloudSignedInDesc: 'તમે સાઇન ઇન કર્યું છે. નીચે એક એજન્ટ પસંદ કરો; સત્ર આપમેળે તાજું થાય છે.',
      cloudAgentsTitle: 'તમારા એજન્ટો',
      cloudOrgRole: role => `ભૂમિકા: ${role}`,
      cloudConnectedTo: name => `${name} સાથે જોડાયું.`,
      cloudStatusLabel: status => `સ્થિતિ: ${status}`,
      signInWith: provider => `${provider} વડે સાઇન ઇન કરો`,
      authNeedsOauth: provider => `આ ગેટવે OAuth વાપરે છે. આ ડેસ્કટોપ ઍપને અધિકૃત કરવા ${provider} વડે સાઇન ઇન કરો.`,
      existingToken: value => `હાલનું ટોકન ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} સાથે જોડાયું`,
      sshReachable: (host, platform) => `સંપર્ક કરી શકાય છે: ${host} (${platform}) — OpenAmer મળ્યું`
    },
    keys: {
      loading: 'API કી અને ક્રેડેન્શિયલ્સ લોડ થઈ રહ્યાં છે...',
      failedLoad: 'API કી લોડ થવામાં નિષ્ફળ',
      empty: 'આ કેટેગરીમાં હજી કંઈ કોન્ફિગર કરેલું નથી.'
    },
    mcp: {
      loading: 'MCP સર્વર્સ લોડ થઈ રહ્યાં છે...',
      failedLoad: 'MCP કોન્ફિગ લોડ થવામાં નિષ્ફળ',
      nameRequiredTitle: 'નામ જરૂરી',
      nameRequiredMessage: 'આ MCP સર્વરને કોન્ફિગ કી આપો.',
      objectRequired: 'સર્વર કોન્ફિગ JSON ઑબ્જેક્ટ હોવું જોઈએ',
      invalidJson: 'અમાન્ય MCP JSON',
      saveFailed: 'સેવ નિષ્ફળ',
      removeFailed: 'દૂર કરવું નિષ્ફળ',
      gatewayUnavailableTitle: 'ગેટવે ઉપલબ્ધ નથી',
      gatewayUnavailableMessage: 'MCP ફરી લોડ કરતા પહેલાં ગેટવે ફરી કનેક્ટ કરો.',
      reloadedTitle: 'MCP ટૂલ્સ ફરી લોડ થયાં',
      reloadedMessage: 'નવી ટૂલ સ્કીમાઓ નવા ટર્ન્સ પર લાગુ થાય છે.',
      reloadFailed: 'MCP ફરી લોડ કરવું નિષ્ફળ',
      savedTitle: 'MCP સર્વર સેવ થયું',
      newServer: 'નવું સર્વર',
      reload: 'MCP ફરી લોડ કરો',
      reloading: 'ફરી લોડ થઈ રહ્યું છે...',
      emptyTitle: 'કોઈ MCP સર્વર્સ નથી',
      emptyDesc: 'MCP ટૂલ્સ ખુલ્લાં કરવા માટે stdio અથવા HTTP સર્વર ઉમેરો.',
      disabled: 'નિષ્ક્રિય',
      editServer: 'સર્વર સંપાદિત કરો',
      name: 'નામ',
      serverJson: 'સર્વર JSON',
      remove: 'દૂર કરો',
      saveServer: 'સર્વર સેવ કરો',
      test: 'કનેક્શન ટેસ્ટ કરો',
      testing: 'ટેસ્ટ થઈ રહ્યું છે...',
      testFailed: 'કનેક્શન નિષ્ફળ થયું',
      tabServers: 'સર્વર્સ',
      tabCatalog: 'કેટલોગ',
      catalogLoading: 'MCP કેટલોગ લોડ થઈ રહ્યું છે...',
      catalogLoadFailed: 'MCP કેટલોગ લોડ કરવામાં નિષ્ફળ',
      catalogEmpty: 'કોઈ કેટલોગ એન્ટ્રીઓ ઉપલબ્ધ નથી.',
      catalogInstalled: 'ઇન્સ્ટોલ કરેલ',
      catalogEnabled: 'સક્ષમ',
      catalogNeedsInstall: 'બિલ્ડ જરૂરી',
      catalogInstall: 'ઇન્સ્ટોલ કરો',
      catalogInstalling: 'ઇન્સ્ટોલ થઈ રહ્યું છે...',
      catalogEnvRequired: 'ઇન્સ્ટોલ કરતાં પહેલાં જરૂરી મૂલ્યો ભરો.',
      statusConnecting: 'કનેક્ટ થઈ રહ્યું છે…',
      statusNeedsAuth: 'પ્રમાણીકરણ જરૂરી',
      statusError: 'ભૂલ',
      statusOff: 'બંધ',
      allServers: 'બધા સર્વર્સ',
      authenticatedTitle: 'પ્રમાણીકૃત',
      waitingForBrowser: 'બ્રાઉઝરની રાહ જોઈ રહ્યું છે…',
      authenticate: 'પ્રમાણીકરણ કરો',
      unsavedConnect: 'સાચવેલ નથી — કનેક્ટ કરવા mcp.json સાચવો.',
      noOutput: 'હજી કોઈ આઉટપુટ નથી.',
      savedMessage: name => `MCP ફરી લોડ થયા પછી ${name} લાગુ થશે.`,
      testOk: count => `જોડાયેલ — ${count} સાધન${count === 1 ? '' : 's'} ઉપલબ્ધ`,
      enableServer: name => `${name} સક્ષમ કરો`,
      disableServer: name => `${name} અક્ષમ કરો`,
      serverEnabled: name => `${name} સક્ષમ — નવા સત્રો પર લાગુ થશે.`,
      serverDisabled: name => `${name} નિષ્ક્રિય — નવા સત્રો પર લાગુ થાય છે.`,
      toggleFailed: name => `${name}ની સ્થિતિ બદલવામાં નિષ્ફળતા`,
      catalogInstallStarted: name => `${name} ઇન્સ્ટોલ થઈ રહ્યું છે... પૂર્ણ થયા પછી નવા સત્રો પર લાગુ થશે.`,
      catalogInstallFailed: name => `${name} ઇન્સ્ટોલ કરવામાં નિષ્ફળતા`,
      catalogEnvPrompt: name => `${name} માટે ઓળખપત્રો જરૂરી છે`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} સક્રિય છે`,
      authenticatedMessage: (server, count) => `${server}: ${count} સાધનો`,
      enableTool: tool => `${tool} સક્રિય કરો`,
      disableTool: tool => `${tool} નિષ્ક્રિય કરો`
    },
    sessions: {
      restored: 'પુનઃસ્થાપિત',
      autoArchiveTitle: 'જૂની ચેટ્સ આપમેળે આર્કાઇવ કરો',
      autoArchiveDesc:
        'થોડા સમયથી તમે વાપરી ન હોય એવી ચેટ્સ આપમેળે આર્કાઇવ કરો. પિન કરેલી ચેટ્સ ક્યારેય આર્કાઇવ થતી નથી, અને કંઈ ડિલીટ થતું નથી — આર્કાઇવ થયેલી ચેટ્સ ફક્ત અહીં ખસે છે.',
      autoArchiveDaysLabel: 'આ પછી આર્કાઇવ કરો',
      autoArchiveDaysUnit: 'દિવસની નિષ્ક્રિયતા',
      autoArchiveFailed: 'ઓટો-આર્કાઇવ અપડેટ કરી શકાયું નહીં',
      defaultDirTitle: 'ડિફોલ્ટ પ્રોજેક્ટ ડિરેક્ટરી',
      defaultDirDesc:
        'નવા સેશન આ ફોલ્ડરમાં શરૂ થાય છે, જ્યાં સુધી તમે બીજું ન પસંદ કરો. તમારી હોમ ડિરેક્ટરી વાપરવા માટે તેને સેટ ન કરેલું રાખો.',
      change: 'બદલો',
      choose: 'પસંદ કરો',
      clear: 'સાફ કરો',
      notSet: 'સેટ નથી',
      failedLoad: 'આર્કાઇવ કરેલા સેશન લોડ કરી શકાયા નહીં',
      unarchiveFailed: 'અનઆર્કાઇવ નિષ્ફળ',
      deleteFailed: 'ડિલીટ નિષ્ફળ',
      updateDirFailed: 'ડિફોલ્ટ ડિરેક્ટરી અપડેટ કરી શકાયી નહીં',
      clearDirFailed: 'ડિફોલ્ટ ડિરેક્ટરી સાફ કરી શકાયી નહીં',
      loading: 'આર્કાઇવ કરેલ સેશન્સ લોડ થઈ રહ્યાં છે…',
      archivedTitle: 'આર્કાઇવ કરેલ સેશન્સ',
      emptyArchivedTitle: 'કંઈ આર્કાઇવ કરેલ નથી',
      emptyArchivedDesc: 'તેને અહીં છુપાવવા ચેટ આર્કાઇવ કરો.',
      unarchive: 'આર્કાઇવમાંથી પાછું લાવો',
      deletePermanently: 'કાયમ માટે ડિલીટ કરો',
      archivedIntro:
        'સંગ્રહિત ચેટ બાજુની પટ્ટીમાં દેખાતી નથી, પણ તેના બધા સંદેશા જળવાઈ રહે છે. ચેટને સંગ્રહિત કરવા માટે બાજુની પટ્ટીમાં તેના પર કંટ્રોલ/⌘ સાથે ક્લિક કરો.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" કાયમ માટે કાઢી નાખવું છે? આ ક્રિયા પાછી ફેરવી શકાશે નહીં.`,
      defaultDirUpdated: 'મૂળભૂત પ્રોજેક્ટ ફોલ્ડર અપડેટ કર્યું — તે લાગુ કરવા નવી ચેટ શરૂ કરો (કંટ્રોલ/⌘+એન)',
      defaultsTo: label => `મૂળભૂત રીતે ${label} વપરાય છે.`
    },
    toolsets: {
      loadingConfig: 'કન્ફિગરેશન લોડ થઈ રહ્યું છે',
      savedTitle: 'ક્રેડેન્શિયલ સાચવ્યું',
      removedTitle: 'ક્રેડેન્શિયલ દૂર કર્યું',
      set: 'સેટ',
      notSet: 'સેટ નથી',
      selectedTitle: 'પ્રદાતા પસંદ થયો',
      failedLoad: 'ટૂલ કન્ફિગરેશન લોડ થવામાં નિષ્ફળ',
      noProviderOptions:
        'આ ટૂલસેટમાં કોઈ પ્રદાતા વિકલ્પ નથી — તેને સક્ષમ કરો અને તે તમારા વર્તમાન સેટઅપ સાથે કામ કરશે.',
      noProviders: 'આ ટૂલસેટ માટે હાલમાં કોઈ પ્રદાતા ઉપલબ્ધ નથી.',
      ready: 'તૈયાર',
      needsSignIn: 'સાઇન-ઇન જરૂરી',
      needsSetup: 'સેટઅપ જરૂરી',
      openamerIncluded: 'OpenAmer સબ્સ્ક્રિપ્શનમાં સમાવેશ — સક્રિય કરવા માટે OpenAmer પોર્ટલમાં સાઇન ઇન કરો.',
      openamerAuthNeededTitle: 'OpenAmer પોર્ટલમાં સાઇન ઇન કરો',
      openamerAuthSignIn: 'સાઇન ઇન',
      openamerAuthDoneTitle: 'OpenAmer પોર્ટલ કનેક્ટ થયું',
      openamerAuthDoneMessage: 'તમારા સબ્સ્ક્રિપ્શન બેકએન્ડ હવે સક્રિય છે.',
      openamerAuthFailed: 'OpenAmer પોર્ટલ સાઇન-ઇન પૂર્ણ થયું નહીં',
      noApiKeyRequired: 'API કી જરૂરી નથી.',
      postSetupInstalledHint: 'ઇન્સ્ટોલ થયું. કંઈક બગડ્યું હોય તો જ સેટઅપ ફરી ચલાવો.',
      postSetupRun: 'સેટઅપ ચલાવો',
      postSetupRerun: 'સેટઅપ ફરી ચલાવો',
      postSetupInstalled: 'સ્થાપિત',
      postSetupRunning: 'સ્થાપિત કરી રહ્યું છે…',
      postSetupStarting: 'શરૂ થઈ રહ્યું છે…',
      postSetupCompleteTitle: 'સેટઅપ પૂર્ણ',
      postSetupErrorTitle: 'સેટઅપ ભૂલો સાથે પૂર્ણ થયું',
      webCapabilityUnset: 'સેટ નથી',
      webUseForSearch: 'શોધ માટે વાપરો',
      webUseForExtract: 'એક્સટ્રેક્ટ માટે વાપરો',
      webUsedForSearch: 'શોધ બેકએન્ડ',
      webUsedForExtract: 'એક્સટ્રેક્ટ બેકએન્ડ',
      loadingModels: 'મોડેલ કેટલોગ લોડ કરી રહ્યું છે...',
      modelSectionTitle: 'મોડેલ',
      modelInUse: 'વપરાશમાં',
      modelDefault: 'ડિફોલ્ટ',
      modelInactiveHint: 'તેનું મોડેલ બદલવા માટે પહેલાં આ બેકએન્ડ પસંદ કરો.',
      modelSelectedTitle: 'મોડેલ પસંદ થયું',
      terminalBackend: {
        sectionTitle: 'એક્ઝિક્યુશન બેકએન્ડ',
        loading: 'એક્ઝિક્યુશન બેકએન્ડ તપાસી રહ્યું છે…',
        failedLoad: 'ટર્મિનલ બેકએન્ડ લોડ કરી શકાયા નથી',
        ready: 'તૈયાર',
        needsSetup: 'સેટઅપ જરૂરી',
        unavailable: 'ઉપલબ્ધ નથી',
        inUse: 'વપરાશમાં',
        selectedTitle: 'બેકએન્ડ પસંદ થયું',
        needsSetupHint: 'તમે હવે આ બેકએન્ડ પસંદ કરી શકો છો — સેટઅપ પૂર્ણ થાય ત્યાં સુધી આદેશો નિષ્ફળ જશે.',
        selectedMessage: backend => `ટર્મિનલ આદેશો હવે ${backend} દ્વારા ચાલે છે. નવા સત્રો પર લાગુ થાય છે.`,
        failedSelect: backend => `${backend} પસંદ કરવામાં નિષ્ફળ`
      },
      savedMessage: key => `${key} અપડેટ કર્યું.`,
      removedMessage: key => `${key} દૂર કર્યું.`,
      failedSave: key => `${key} સાચવવામાં નિષ્ફળ`,
      failedRemove: key => `${key} દૂર કરવામાં નિષ્ફળ`,
      failedReveal: key => `${key} બતાવવામાં નિષ્ફળ`,
      removeConfirm: key => `.env માંથી ${key} દૂર કરવું?`,
      selectedMessage: provider => `${provider} હવે સક્રિય છે.`,
      failedSelect: provider => `${provider} પસંદ કરવામાં નિષ્ફળ`,
      openamerAuthNeededMessage: provider =>
        `${provider} સાચવ્યું છે, પણ તમે OpenAmer પોર્ટલમાં સાઇન ઇન કરશો ત્યાં સુધી સક્રિય નહીં થાય.`,
      postSetupHint: step =>
        `આ બેકએન્ડને એક વાર ઇન્સ્ટોલ કરવું જરૂરી છે (${step}). આ મશીન પર ચાલે છે — થોડી મિનિટો લાગી શકે છે.`,
      postSetupCompleteMessage: step => `${step} ઇન્સ્ટોલ થયું.`,
      postSetupErrorMessage: step => `${step} નો લોગ તપાસો.`,
      postSetupFailed: step => `${step} નું સેટઅપ ચલાવવામાં નિષ્ફળ`,
      webSearchActive: backend => `શોધ: ${backend}`,
      webExtractActive: backend => `અર્ક: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} હવે વેબ ${capability} સંભાળે છે.`,
      failedSelectCapability: provider => `${provider} સેટ કરવામાં નિષ્ફળ`,
      modelCount: count => `${count} મોડેલ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} નવા સત્રો પર લાગુ થાય છે.`,
      failedSelectModel: model => `${model} પસંદ કરવામાં નિષ્ફળ`
    },
    sections: {
      model: 'મોડલ',
      chat: 'ચેટ',
      appearance: 'દેખાવ',
      workspace: 'વર્કસ્પેસ',
      safety: 'સુરક્ષા',
      memory: 'મેમરી અને સંદર્ભ',
      voice: 'અવાજ',
      advanced: 'અદ્યતન'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    envActions: {
      actionsFor: label => `${label} માટેના એક્શન`,
      credentialActions: 'ક્રેડેન્શિયલ એક્શન',
      manageInKeys: 'API કીઝમાં મેનેજ કરો',
      docs: 'ડોક્સ',
      hideValue: 'વેલ્યુ છુપાવો',
      revealValue: 'વેલ્યુ બતાવો',
      replace: 'બદલો',
      set: 'સેટ કરો',
      clear: 'ક્લિયર કરો'
    },
    customEndpoints: {
      title: 'કસ્ટમ એન્ડપોઇન્ટ્સ',
      delete: 'એન્ડપોઇન્ટ કાઢી નાખો',
      emptyTitle: 'કોઈ કસ્ટમ એન્ડપોઇન્ટ નથી',
      emptyDesc: 'નીચે OpenAI-સુસંગત એન્ડપોઇન્ટ ઉમેરો.',
      providerId: 'પ્રદાતા ID',
      endpointUrl: 'એન્ડપોઇન્ટ URL',
      defaultModel: 'ડિફૉલ્ટ મોડેલ',
      apiKey: 'API કી',
      useForNewChats: 'નવી ચેટ્સ માટે વાપરો',
      discover: 'મોડલ્સ શોધો',
      newEndpoint: 'નવો એન્ડપોઇન્ટ'
    },
    computerUse: {
      checking: 'Computer Use ની સ્થિતિ તપાસી રહ્યા છીએ…',
      installHint: 'આ મશીનને નિયંત્રિત કરવા નીચે cua-driver બેકએન્ડ ઇન્સ્ટોલ કરો.',
      screenRecording: 'સ્ક્રીન રેકોર્ડિંગ',
      driverHealth: 'ડ્રાઇવર હેલ્થ',
      ready: 'Computer Use તૈયાર છે. એજન્ટને એપ કૅપ્ચર કરવા અને ક્લિક કરવા કહો.'
    },
    uninstall: {
      dangerZone: 'જોખમ વિભાગ',
      confirm: 'અનઇન્સ્ટોલની પુષ્ટિ કરો',
      action: 'OpenAmer અનઇન્સ્ટોલ કરો',
      guiTitle: 'ફક્ત Chat GUI અનઇન્સ્ટોલ કરો',
      guiDesc: 'આ ડેસ્કટોપ એપ દૂર કરો. OpenAmer એજન્ટ, તમારું કન્ફિગ અને ચેટ્સ બધું રહેશે.',
      guiConsequence: 'ડેસ્કટોપ Chat GUI (આ એપ અને તેનો ડેટા)',
      liteTitle: 'GUI + એજન્ટ અનઇન્સ્ટોલ કરો, મારો ડેટા રાખો',
      liteDesc: 'એપ અને OpenAmer એજન્ટ દૂર કરો, પણ ભવિષ્યની ફેરઇન્સ્ટોલ માટે કન્ફિગ, ચેટ્સ અને સિક્રેટ્સ રાખો.',
      liteConsequence: 'Chat GUI અને OpenAmer એજન્ટ (કન્ફિગ, ચેટ્સ અને સિક્રેટ્સ રખાય છે)',
      fullTitle: 'બધું અનઇન્સ્ટોલ કરો',
      fullDesc: 'એપ, એજન્ટ અને બધો યુઝર ડેટા - કન્ફિગ, ચેટ્સ, શેડ્યુલ્ડ જોબ, સિક્રેટ્સ, લોગ્સ દૂર કરો.',
      fullConsequence: 'બધું - Chat GUI, OpenAmer એજન્ટ, અને તમારું બધું કન્ફિગ, ચેટ્સ, સિક્રેટ્સ અને લોગ્સ'
    },
    billingUi: {
      threshold: 'થ્રેશોલ્ડ',
      thresholdAria: 'ઓટો-રિફિલ થ્રેશોલ્ડ',
      reloadTo: 'ફરી લોડ થાય ત્યાં સુધી',
      reloadToAria: 'ઓટો-રિફિલ ફરી લોડ થાય ત્યાંની રકમ',
      turnOffQuestion: 'ઓટો-રિફિલ બંધ કરવું?',
      turnOff: 'બંધ કરો',
      disable: 'નિષ્ક્રિય કરો',
      openVerification: 'ચકાસણી પૃષ્ઠ ખોલો',
      dismiss: 'બંધ કરો',
      waiting: 'ચકાસણી લિંકની રાહ જોઈ રહ્યા છીએ…',
      verifyToContinue: 'ચાલુ રાખવા ચકાસો',
      openPortal: 'પોર્ટલ ખોલો',
      currentPlan: 'વર્તમાન પ્લાન',
      scheduled: 'નિર્ધારિત',
      downgrade: 'ડાઉનગ્રેડ કરો',
      backToBilling: 'બિલિંગ પર પાછા જાઓ',
      plans: 'પ્લાનો',
      noPlans: 'અત્યારે બદલવા માટે કોઈ પ્લાન ઉપલબ્ધ નથી.',
      tryAgain: 'ફરી પ્રયાસ કરો'
    },
    memoryProvider: {
      loadFailed: error => `મેમરી પ્રોવાઇડર સેટિંગ્સ લોડ કરવામાં નિષ્ફળ: ${error}`,
      retry: 'ફરી પ્રયાસ કરો',
      loading: 'મેમરી પ્રોવાઇડર સેટિંગ્સ લોડ થઈ રહી છે...',
      settingsTitle: label => `${label} સેટિંગ્સ`,
      pillSet: label => `${label} સેટ છે`,
      pillUnset: label => `${label} સેટ નથી`,
      fullConfig: 'સંપૂર્ણ કોન્ફિગ…'
    }
  },
  titlebar: {
    showSidebar: 'સાઇડબાર શો',
    search: 'સર્ચ',
    searchTitle: 'સર્ચ સેશન્સ, વ્યુઝ અને એક્શન્સ',
    swapSidebarSides: 'સાઇડબાર સાઇડ્સ સ્વેપ',
    swapSidebarSidesTitle: 'સેશન્સ અને ફાઇલ બ્રાઉઝર સાઇડ્સ સ્વેપ',
    hideRightSidebar: 'રાઇટ સાઇડબાર છુપાવો',
    showRightSidebar: 'રાઇટ સાઇડબાર શો',
    muteHaptics: 'હેપ્ટિક્સ મ્યુટ',
    unmuteHaptics: 'હેપ્ટિક્સ અનમ્યુટ',
    openSettings: 'સેટિંગ્સ ખોલો',
    openStarmap: 'મેમરી ગ્રાફ ખોલો',
    openKeybinds: 'કીબોર્ડ શોર્ટકટ્સ',
    layoutEditor: 'લેઆઉટ એડિટર',
    hideSidebar: 'સાઇડબાર છુપાવો',
    layoutEditorTitle: 'લેઆઉટ એડિટર — ⌘-ક્લિક લેઆઉટ રિસેટ કરે છે',
    minimize: 'ન્યૂનતમ કરો',
    maximize: 'મહત્તમ કરો',
    closeWindow: 'બંધ કરો'
  },
  keybinds: {
    title: 'કીબોર્ડ શોર્ટકટ્સ',
    search: 'સર્ચ શોર્ટકટ્સ…',
    rebind: 'રિબેન્ડ',
    reset: 'ડિફોલ્ટમાં રીસેટ',
    resetAll: 'સંપૂર્ણ રીસેટ',
    pressKey: 'એક કીબોર્ડ પ્રેશ કરો…',
    actions: {
      'view.showTerminal': 'બતવું',
      'view.newTerminal': 'નવો ટર્મિનલ',
      'view.nextTerminal': 'આગામી ટર્મિનલ',
      'view.prevTerminal': 'પૂર્વ ટર્મિનલ',
      'view.closeTerminal': 'ટર્મિનલ બંધ',
      'view.terminalSelection': 'કમ્પોઝરમાં ટર્મિનલ પસંદગી મોકલો',
      'view.closeTab': 'ટેબ બંધ',
      'view.reopenTab': 'બંધ ટેબ ફરીથી ખોલો',
      'view.flipPanes': 'સાઇડબાર બદલો',
      'appearance.toggleMode': 'લાઇટ/ડાર્ક બતવું',
      'profile.default': 'ડિફોલ્ટ પ્રોફાઇલ સ્વિચ',
      'profile.switch.1': 'પ્રોફાઇલ 1 સ્વિચ',
      'profile.switch.2': 'પ્રોફાઇલ 2 સ્વિચ',
      'profile.switch.3': 'પ્રોફાઇલ 3 સ્વિચ',
      'profile.switch.4': 'પ્રોફાઇલ 4 સ્વિચ',
      'profile.switch.5': 'પ્રોફાઇલ 5 સ્વિચ',
      'profile.switch.6': 'પ્રોફાઇલ 6 સ્વિચ',
      'profile.switch.7': 'પ્રોફાઇલ 7 સ્વિચ',
      'profile.switch.8': 'પ્રોફાઇલ 8 સ્વિચ',
      'profile.switch.9': 'પ્રોફાઇલ 9 સ્વિચ',
      'composer.help': 'ત્વરિત મદદ',
      'composer.history': 'પોપોવર બંધ · ચાલુ રોકવું',
      'composer.cancel': 'ભાષા સેવા …',
      'keybinds.openPanel': 'કીબોર્ડ શોર્ટકટ્સ ખોલો',
      'nav.commandPalette': 'કમાન્ડ પેલેટ ખોલો',
      'nav.commandCenter': 'કમાન્ડ સેન્ટર ખોલો',
      'nav.settings': 'સેટિંગ્સ ખોલો',
      'nav.profiles': 'પ્રોફાઇલ્સ ખોલો',
      'nav.skills': 'સ્કિલ્સ ખોલો',
      'nav.messaging': 'મેસેજિંગ ખોલો',
      'nav.artifacts': 'આર્ટિફેક્ટ્સ ખોલો',
      'nav.cron': 'શેડ્યુલ કરેલા જોબ્સ ખોલો',
      'nav.agents': 'એજન્ટ્સ ખોલો',
      'session.new': 'નવું સેશન',
      'session.newTab': 'નવું સેશન ટૅબ',
      'session.newWindow': 'નવી વિન્ડો',
      'composer.slash': 'સ્લેશ કમાન્ડ પેલેટ',
      'session.next': 'આગલું સેશન',
      'session.prev': 'પાછલું સેશન',
      'session.slot.1': 'તાજેતરના સેશન 1 પર જાઓ',
      'session.slot.2': 'તાજેતરના સેશન 2 પર જાઓ',
      'session.slot.3': 'તાજેતરના સેશન 3 પર જાઓ',
      'session.slot.4': 'તાજેતરના સેશન 4 પર જાઓ',
      'session.slot.5': 'તાજેતરના સેશન 5 પર જાઓ',
      'session.slot.6': 'તાજેતરના સેશન 6 પર જાઓ',
      'session.slot.7': 'તાજેતરના સેશન 7 પર જાઓ',
      'session.slot.8': 'તાજેતરના સેશન 8 પર જાઓ',
      'session.slot.9': 'તાજેતરના સેશન 9 પર જાઓ',
      'session.focusSearch': 'સેશન શોધો',
      'session.togglePin': 'વર્તમાન સેશન પિન / અનપિન કરો',
      'workspace.newWorktree': 'નવું વર્કટ્રી',
      'composer.focus': 'કંપોઝર ફોકસ કરો',
      'composer.modelPicker': 'મોડલ પિકર ખોલો',
      'composer.voice': 'વોઇસ વાતચીત શરૂ / બંધ કરો',
      'view.toggleSidebar': 'સેશન સાઇડબાર ટૉગલ કરો',
      'view.toggleRightSidebar': 'ફાઇલ બ્રાઉઝર ટૉગલ કરો',
      'view.toggleReview': 'રિવ્યૂ પેન ટૉગલ કરો',
      'view.showFiles': 'ફાઇલ બ્રાઉઝર બતાવો',
      'profile.switch.10': 'પ્રોફાઇલ 10 પર જાઓ',
      'profile.switch.11': 'પ્રોફાઇલ 11 પર જાઓ',
      'profile.switch.12': 'પ્રોફાઇલ 12 પર જાઓ',
      'profile.switch.13': 'પ્રોફાઇલ 13 પર જાઓ',
      'profile.switch.14': 'પ્રોફાઇલ 14 પર જાઓ',
      'profile.switch.15': 'પ્રોફાઇલ 15 પર જાઓ',
      'profile.switch.16': 'પ્રોફાઇલ 16 પર જાઓ',
      'profile.switch.17': 'પ્રોફાઇલ 17 પર જાઓ',
      'profile.switch.18': 'પ્રોફાઇલ 18 પર જાઓ',
      'profile.next': 'આગલી પ્રોફાઇલ',
      'profile.prev': 'પાછલી પ્રોફાઇલ',
      'profile.toggleAll': 'બધા-પ્રોફાઇલ વ્યૂ ટૉગલ કરો',
      'profile.create': 'પ્રોફાઇલ બનાવો',
      'composer.send': 'સંદેશ મોકલો',
      'composer.newline': 'નવી લાઇન દાખલ કરો',
      'composer.steer': 'ચાલુ ટર્નને દિશા આપો',
      'composer.queue': 'સંદેશ ક્યૂ કરો',
      'composer.sendQueued': 'આગલું ક્યૂ થયેલું ટર્ન મોકલો',
      'composer.mention': 'ફાઇલો, ફોલ્ડરો, URLs નો સંદર્ભ લો'
    },
    set: 'સેટ',
    categories: {
      composer: 'કમ્પોઝર',
      profiles: 'પ્રોફાઇલ્સ',
      session: 'સેશન',
      navigation: 'નેવિગેશન',
      view: 'જુઓ'
    },
    subtitle: open => `રીબાઇન્ડ કરવા માટે શોર્ટકટ પર ક્લિક કરો · ${open} આ પેનલ ફરી ખોલે છે.`,
    conflictWith: label => `“${label}” સાથે પણ જોડાયેલ છે`
  },
  language: {
    label: 'ભાષા',
    description: 'ડેસ્કટોપ ઇન્ટરફેસ માટે ભાષા પસંદ કરો',
    saving: 'ભાષા સેવા …',
    saveError: 'ભાષા અપડેટ નિષ્ફળ',
    switchTo: 'ભાષા સ્વિચ',
    searchPlaceholder: 'ભાષાઓ શોધો …',
    noResults: 'કોઈ ભાષા શોધી શકાય નહીં'
  },
  starmap: {
    sharePlaceholder: 'મૅપ કોડ પેસ્ટ કરો…',
    copy: 'મૅપ કોડ નકલ કરો',
    copied: 'કોપી થયું!',
    importMap: 'મૅપ આયાત કરો',
    importBtn: 'લોડ કરો',
    importEmpty: 'તેને લોડ કરવા માટે મૅપ કોડ પેસ્ટ કરો.',
    importedBadge: 'આયાત કરેલ મૅપ',
    resetToMine: 'મારા મૅપ પર પાછા',
    title: 'મેમરી ગ્રાફ',
    close: 'મેમરી ગ્રાફ બંધ કરો',
    refresh: 'રીફ્રેશ કરો',
    memory: 'મેમરી',
    filterAll: 'બધું',
    filterUsed: 'વપરાયેલ',
    filterLearned: 'શીખેલ',
    viewGraph: 'ગ્રાફ',
    loadFailed: 'મેમરી ગ્રાફ લોડ કરી શકાયો નહીં',
    loading: 'લોડ થઈ રહ્યું છે…',
    emptyTitle: 'હજી કંઈ શીખ્યું નથી',
    emptyDesc: 'જેમ OpenAmer તમારા કામ માટે સ્કિલ અને મેમરી બનાવે છે, તે અહીં દેખાય છે.',
    share: 'મેપ શેર કરો',
    shareHint:
      'આ મેપ શેર કરવા માટે કોડ કૉપી કરો, અથવા લોડ કરવા માટે એક પેસ્ટ કરો. તેમાં ફક્ત લેઆઉટનો સમાવેશ થાય છે, તમારી મેમરી અથવા સ્કિલ ટેક્સ્ટનો નહીં.',
    shareTitle: 'મેપ આયાત / નિકાસ',
    subtitle: (nodes, clusters) => `${nodes} શ્રેણીઓમાં ${clusters} કૌશલ્યો`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ધરાવતો નકશો લોડ કર્યો.`
  },
  agents: {
    close: 'એજન્ટ્સ બંધ કરો',
    title: 'ટ્રી સ્પૉન કરો',
    subtitle: 'વર્તમાન ટર્ન માટે લાઇવ સબએજન્ટ પ્રવૃત્તિ.',
    emptyTitle: 'કોઈ લાઇવ સબએજન્ટ નથી',
    emptyDesc: 'જ્યારે ટર્ન કામ સોંપે છે, ત્યારે ચાઇલ્ડ એજન્ટ્સ અહીં તેમની પ્રગતિ સ્ટ્રીમ કરે છે.',
    running: 'ચાલુ છે',
    failed: 'અસફળ',
    done: 'પૂર્ણ',
    streaming: 'સ્ટ્રીમિંગ',
    files: 'ફાઇલો',
    ageNow: 'હવે',
    moreFiles: count => `+${count} વધુ ફાઇલો`,
    delegation: index => `કાર્યસોંપણી ${index}`,
    workers: count => `${count} કાર્યકર્તાઓ`,
    workersActive: count => `${count} સક્રિય`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} સક્રિય`,
    failedCount: count => `${count} નિષ્ફળ`,
    toolsCount: count => `${count} સાધનો`,
    filesCount: count => `${count} ફાઇલો`,
    updatedAgo: age => `અપડેટ કર્યું ${age}`,
    ageSeconds: seconds => `${seconds} સેકંડ પહેલાં`,
    ageMinutes: minutes => `${minutes} મિનિટ પહેલાં`,
    ageHours: hours => `${hours} કલાક પહેલાં`,
    ageDays: days => `${days} દિવસ પહેલાં`,
    durationSeconds: seconds => `${seconds} સેકંડ`,
    durationMinutes: (minutes, seconds) => `${minutes} મિનિટ ${seconds} સેકંડ`,
    tokens: value => `${value} ટોકન`
  },
  commandCenter: {
    close: 'કમાન્ડ સેન્ટર બંધ કરો',
    paletteTitle: 'કમાન્ડ પેલેટ',
    back: 'પાછા',
    searchPlaceholder: 'સેશન, દૃશ્યો અને ક્રિયાઓ શોધો',
    goTo: 'જાઓ',
    goToSession: 'સેશન પર જાઓ',
    branches: 'બ્રાન્ચીસ',
    commands: 'કમાન્ડ્સ',
    commandCenter: 'કમાન્ડ સેન્ટર',
    appearance: 'દેખાવ',
    settings: 'સેટિંગ્સ',
    changeTheme: 'થીમ બદલો',
    changeColorMode: 'રંગ મોડ બદલો…',
    pets: {
      title: 'પેટ્સ',
      placeholder: 'પેટ્સ શોધો…',
      loading: 'પેટડેક ગેલેરી લોડ થઈ રહી છે…',
      error: 'પેટડેક ગેલેરી સુધી પહોંચી શક્યા નથી.',
      staleBackend: 'પેટ્સ વાપરવા માટે OpenAmer ફરી શરૂ કરો — બેકએન્ડ આ સુવિધા પહેલાંનું છે.',
      empty: 'કોઈ મેળ ખાતા પેટ્સ નથી.',
      turnOff: 'બંધ કરો',
      turnOn: 'ચાલુ કરો',
      installed: 'સ્થાપિત',
      generatedTag: 'જનરેટ થયેલ',
      adoptFailed: 'તે પેટ અપનાવી શકાયું નહીં.',
      toggleFailed: 'પેટ ટૉગલ કરી શકાયું નહીં.',
      noneAvailable: 'કોઈ પેટ ઉપલબ્ધ નથી — ઇન્સ્ટોલ કરવા નીચેથી એક પસંદ કરો.'
    },
    generatePet: {
      title: 'પેટ જનરેટ કરો',
      placeholder: 'જનરેટ કરવા પેટનું વર્ણન કરો…',
      promptHint: 'વર્ણન લખો, પછી ચાર લુકના ડ્રાફ્ટ માટે Enter દબાવો.',
      readyHint: 'તમારા વર્ણનમાંથી ચાર લુકના ડ્રાફ્ટ માટે Enter દબાવો.',
      generate: 'જનરેટ કરો',
      generating: 'જનરેટ થઈ રહ્યું છે…',
      retry: 'ફરી પ્રયાસ કરો',
      hatch: 'હેચ',
      spawning: 'સ્પોન થઈ રહ્યું છે…',
      hatching: 'તમારું પેટ હેચ થઈ રહ્યું છે…',
      hatchingSub: 'તેને જીવંત બનાવી રહ્યા છીએ…',
      hatched: 'તે હેચ થયું!',
      hatchComposing: 'તેને જોડી રહ્યા છીએ…',
      hatchSaving: 'લગભગ તૈયાર…',
      namePlaceholder: 'તમારા પેટનું નામ આપો',
      staleBackend: 'પેટ જનરેટ કરવા OpenAmer અપડેટ કરો.',
      backgroundHint: 'તમે આ બંધ કરી શકો છો — પૂર્ણ થાય ત્યારે OpenAmer તમને જાણ કરશે.',
      slowProviderHint: 'આમાં ઘણી મિનિટ લાગી શકે છે',
      remix: 'રીમિક્સ',
      remixConfirmTitle: 'આ લુક રીમિક્સ કરવો છે?',
      remixConfirmBody:
        'આ એકને શરૂઆતના બિંદુ તરીકે વાપરીને નવા ડ્રાફ્ટનો સેટ જનરેટ કરે છે. આમાં ઘણી મિનિટ લાગી શકે છે.',
      genericError: 'જનરેશન નિષ્ફળ ગયું — ફરી પ્રયાસ કરો અથવા સૂચન પસંદ કરો.',
      referenceImageTooLarge: 'સંદર્ભ છબી ખૂબ મોટી છે. 16 MB કરતાં નાની એક વાપરો.',
      referenceImageInvalid: 'તે સંદર્ભ છબી વાંચી શકાઈ નહીં. PNG, JPG, WebP, અથવા GIF અજમાવો.',
      adopt: 'અપનાવો',
      startOver: 'ફરીથી શરૂ કરો',
      hatchRow: (_state, done, total) => `ફ્રેમ ${done} માંથી ${total} સ્કેચ કરી રહ્યા છીએ…`
    },
    installTheme: {
      title: 'થીમ ઇન્સ્ટોલ કરો…',
      pageTitle: 'થીમ ઇન્સ્ટોલ કરો',
      placeholder: 'VS Code Marketplace માં શોધો...',
      loading: 'Marketplace માં શોધી રહ્યા છીએ...',
      error: 'Marketplace સુધી પહોંચી શકાયું નહીં.',
      empty: 'કોઈ મેળ ખાતી થીમ નથી.',
      install: 'ઇન્સ્ટોલ કરો',
      installing: 'ઇન્સ્ટોલ થઈ રહ્યું છે...',
      installed: 'સ્થાપિત',
      installs: count => `${count} ઇન્સ્ટોલ`
    },
    maintenance: {
      curator: 'કૌશલ્ય ક્યુરેટર',
      curatorDesc: 'એજન્ટ-બનાવેલ જૂની કૌશલ્યોને આર્કાઇવ કરતી પૃષ્ઠભૂમિ સમીક્ષા',
      curatorPaused: 'થંભાવેલ',
      curatorActive: 'સક્રિય',
      curatorDisabled: 'નિષ્ક્રિય',
      curatorNeverRan: 'ક્યારેય ચાલ્યું નથી',
      pause: 'થંભાવો',
      resume: 'ચાલુ રાખો',
      runNow: 'હમણાં ચલાવો',
      memoryData: 'મેમરી ડેટા',
      memoryDataDesc: 'દરેક સેશનમાં ઉમેરાતી બિલ્ટ-ઇન મેમરી ફાઇલો',
      builtinMemory: 'બિલ્ટ-ઇન',
      memoryFile: 'એજન્ટ મેમરી (MEMORY.md)',
      userFile: 'વપરાશકર્તા પ્રોફાઇલ (USER.md)',
      empty: 'ખાલી',
      resetMemory: 'મેમરી રીસેટ કરો',
      resetUser: 'પ્રોફાઇલ રીસેટ કરો',
      resetAll: 'બંને રીસેટ કરો',
      resetFailed: 'મેમરી રીસેટ નિષ્ફળ',
      running: 'ચાલી રહ્યું છે...',
      viewLog: 'ક્રિયા લોગ',
      runOps: 'નિદાન',
      doctor: 'ડોક્ટર ચલાવો',
      doctorDesc: 'ઇન્સ્ટોલ, રૂપરેખા અને પ્રદાતાઓની આરોગ્ય તપાસ કરો',
      securityAudit: 'સુરક્ષા ઓડિટ',
      securityAuditDesc: 'રૂપરેખા અને કુશળતાઓમાં જોખમી સેટિંગ્સ માટે સ્કેન કરો',
      backup: 'બેકઅપ બનાવો',
      backupDesc: 'રૂપરેખા, સ્મૃતિઓ, કુશળતાઓ અને સત્રો ઝિપ કરો',
      debugShare: 'ડિબગ શેર',
      debugShareDesc:
        'એક રેડેક્ટેડ રિપોર્ટ + લોગ્સ અપલોડ કરો, શેર કરી શકાય તેવા લિંક્સ મેળવો (6 કલાકમાં આપમેળે કાઢી નાખવામાં આવે છે)',
      debugShareRunning: 'ડિબગ રિપોર્ટ અપલોડ કરી રહ્યા છીએ...',
      debugShareLinks: 'લિંક્સ શેર કરો',
      debugShareFailed: 'ડિબગ શેર નિષ્ફળ થયું',
      copyLink: 'લિંક નકલ કરો',
      linkCopied: 'લિંક નકલ થઈ',
      curatorLastRun: when => `છેલ્લો ચલાવ ${when}`,
      memoryProvider: name => `સક્રિય પ્રદાતા: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} કાઢી નાખો? આ પાછું કરી શકાશે નહીં.`,
      resetDone: files => `${files} કાઢી નાખ્યું.`,
      actionStarted: name => `${name} શરૂ થયું — લોગ ટેલ કરી રહ્યાં છીએ...`,
      actionFailed: name => `${name} શરૂ કરવામાં નિષ્ફળ`
    },
    startInBranch: branch => `${branch}માં નવી વાતચીત`,
    settingsFields: 'સેટિંગ્સનાં ક્ષેત્રો',
    mcpServers: 'MCP સર્વરો',
    archivedChats: 'સંગ્રહિત ચેટ્સ',
    sections: {
      maintenance: 'જાળવણી',
      sessions: 'સત્રો',
      system: 'સિસ્ટમ',
      usage: 'વપરાશ'
    },
    sectionDescriptions: {
      maintenance: 'નિદાન, બૅકઅપ, ક્યુરેટર અને મેમરી ડેટા',
      sessions: 'સત્રો શોધો અને સંચાલિત કરો',
      system: 'સ્થિતિ, લૉગ અને સિસ્ટમ ક્રિયાઓ',
      usage: 'સમય જતાં ટોકન, ખર્ચ અને કૌશલ્ય પ્રવૃત્તિ'
    },
    nav: {
      newChat: {
        title: 'નવું સત્ર',
        detail: 'નવું સત્ર શરૂ કરો'
      },
      settings: {
        title: 'સેટિંગ્સ',
        detail: 'OpenAmer ડેસ્કટોપ ગોઠવો'
      },
      skills: {
        title: 'ક્ષમતાઓ',
        detail: 'કૌશલ્યો, સાધનો અને MCP સર્વરો'
      },
      messaging: {
        title: 'સંદેશાવ્યવહાર',
        detail: 'ટેલિગ્રામ, સ્લૅક, ડિસ્કોર્ડ અને વધુ ગોઠવો'
      },
      artifacts: {
        title: 'કૃતિઓ',
        detail: 'બનાવેલા આઉટપુટ જુઓ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'સત્રોની પેનલ',
        detail: 'સત્રો શોધો, પિન કરો અને સંચાલિત કરો'
      },
      system: {
        title: 'સિસ્ટમ પેનલ',
        detail: 'ગેટવેની સ્થિતિ, લૉગ, પુનઃપ્રારંભ/અપડેટ'
      },
      usage: {
        title: 'વપરાશ પેનલ',
        detail: 'ટોકન, ખર્ચ અને કૌશલ્ય પ્રવૃત્તિ'
      }
    },
    providerNavigate: 'નેવિગેટ કરો',
    providerSessions: 'સત્રો',
    refresh: 'તાજું કરો',
    refreshing: 'તાજું કરી રહ્યું છે...',
    noResults: 'કોઈ મેળ ખાતા પરિણામો મળ્યાં નથી.',
    pinSession: 'સત્ર પિન કરો',
    unpinSession: 'સત્રની પિન દૂર કરો',
    exportSession: 'સત્ર નિકાસ કરો',
    deleteSession: 'સત્ર કાઢી નાખો',
    noSessions: 'હજુ સુધી કોઈ સત્રો નથી.',
    gatewayRunning: 'સંદેશાવ્યવહાર ગેટવે ચાલુ છે',
    gatewayStopped: 'સંદેશાવ્યવહાર ગેટવે બંધ છે',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · સક્રિય સત્રો ${count}`,
    restartGateway: 'ગેટવે ફરી શરૂ કરો',
    gatewayRestartFailed: 'ગેટવે ફરી શરૂ કરવામાં નિષ્ફળતા.',
    updateOpenAmer: 'OpenAmer અપડેટ કરો',
    actionRunning: 'ચાલુ છે',
    actionDone: 'પૂર્ણ',
    actionFailed: 'નિષ્ફળ',
    actionStartedWaiting: 'ક્રિયા શરૂ થઈ, સ્થિતિની રાહ જોવાઈ રહી છે...',
    loadingStatus: 'સ્થિતિ લોડ થઈ રહી છે...',
    recentLogs: 'તાજેતરની નોંધો',
    noLogs: 'હજુ સુધી કોઈ લૉગ લોડ થયા નથી.',
    days: count => `${count}દિ`,
    statSessions: 'સત્રો',
    statApiCalls: 'API કૉલ્સ',
    statTokens: 'ઇનપુટ/આઉટપુટ ટોકન્સ',
    statCost: 'અંદાજિત ખર્ચ',
    actualCost: cost => `વાસ્તવિક ${cost}`,
    loadingUsage: 'વપરાશ લોડ થઈ રહ્યો છે...',
    noUsage: period => `છેલ્લા ${period} દિવસમાં કોઈ વપરાશ નથી.`,
    retry: 'ફરી પ્રયાસ કરો',
    dailyTokens: 'દૈનિક ટોકન્સ',
    input: 'ઇનપુટ',
    output: 'આઉટપુટ',
    noDailyActivity: 'કોઈ દૈનિક પ્રવૃત્તિ નથી.',
    topModels: 'શ્રેષ્ઠ મોડલ્સ',
    noModelUsage: 'હજી સુધી કોઈ મોડલ ઉપયોગ નથી.',
    topSkills: 'શ્રેષ્ઠ કુશળતાઓ',
    noSkillActivity: 'હજી સુધી કોઈ કુશળતા પ્રવૃત્તિ નથી.',
    actions: count => `${count} ક્રિયાઓ`,
    logFile: 'લોગ ફાઇલ',
    logLevel: 'સ્તર',
    logSearchPlaceholder: 'લોગ લાઇનો ફિલ્ટર કરો...'
  },
  webhooks: {
    deliverOptions: {
      log: 'લોગ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ઇમેઇલ',
      github_comment: 'GitHub ટિપ્પણી'
    },
    search: 'વેબહુક્સ શોધો...',
    loading: 'વેબહુક્સ લોડ થઈ રહ્યા છે...',
    loadFailed: 'વેબહુક્સ લોડ કરવામાં નિષ્ફળ',
    hint: 'રીસીવર ચાલુ થાય પછી સબ્સ્ક્રિપ્શન ફેરફારો હોટ-રીલોડ થાય છે. નિષ્ક્રિય સબ્સ્ક્રિપ્શન આવનારી ઘટનાઓને નકારે છે.',
    empty: 'હજી કોઈ વેબહુક સબ્સ્ક્રિપ્શન નથી.',
    disabledTitle: 'વેબહુક રીસીવર નિષ્ક્રિય',
    disabledBody:
      'વેબહુક્સ એ તેમનું પોતાનું ગેટવે પ્લેટફોર્મ છે. આવનારી HTTP ઘટનાઓ સ્વીકારવા માટે તેમને અહીં સક્ષમ કરો; ચેટ ચેનલોની જરૂર ફક્ત ત્યારે જ છે જ્યારે સબ્સ્ક્રિપ્શન Telegram, Discord, Slack અથવા બીજી ચેનલ પર પહોંચાડે.',
    enable: 'વેબહૂક્સ સક્રિય કરો',
    enabling: 'સક્રિય કરી રહ્યાં છે...',
    enableRow: 'સક્રિય કરો',
    disableRow: 'નિષ્ક્રિય કરો',
    delete: 'કાઢી નાખો',
    deleting: 'કાઢી નાખી રહ્યાં છે...',
    deleted: 'વેબહૂક કાઢી નાખ્યું',
    deleteTitle: 'વેબહૂક કાઢી નાખો',
    deleteDescPrefix: 'આ કાયમ માટે દૂર કરશે',
    deleteDescSuffix: '. આ પાછું વાળી શકાતું નથી.',
    newSubscription: 'નવું સબ્સ્ક્રિપ્શન',
    restarting: 'ગેટવે ફરી શરૂ થઈ રહ્યું છે...',
    restartNeeded: 'વેબહૂક્સ સક્રિય છે, પરંતુ રીસીવર ઑનલાઇન થાય તે પહેલાં ગેટવેને હજી ફરી શરૂ કરવાની જરૂર છે.',
    restartGateway: 'ગેટવે ફરી શરૂ કરો',
    restartingGateway: 'ફરી શરૂ થઈ રહ્યું છે...',
    enabledRestarting: 'વેબહૂક્સ સક્રિય; ગેટવે ફરી શરૂ થઈ રહ્યું છે...',
    all: '(બધા)',
    deliverOnly: 'ફક્ત પહોંચાડો',
    createdTitle: 'સબ્સ્ક્રિપ્શન બન્યું',
    createdSecretHint: 'હવે સિક્રેટ કૉપી કરો — તે ફક્ત એક જ વાર દેખાશે.',
    webhookUrl: 'વેબહૂક URL',
    secretOnce: 'સિક્રેટ (એક વાર દેખાશે)',
    done: 'થઈ ગયું',
    fieldName: 'નામ',
    fieldNamePlaceholder: 'દા.ત. github-push',
    fieldDescription: 'વર્ણન',
    fieldDescriptionPlaceholder: 'આ વેબહૂક શું કરે છે (વૈકલ્પિક)',
    fieldEvents: 'ઇવેન્ટ્સ',
    fieldEventsPlaceholder: 'અલ્પવિરામથી અલગ, બધા માટે ખાલી રાખો',
    fieldSkills: 'કૌશલ્યો',
    fieldSkillsPlaceholder: 'અલ્પવિરામથી અલગ કૌશલ્ય નામો (વૈકલ્પિક)',
    fieldDeliver: 'પહોંચાડવાનું સ્થળ',
    fieldDeliverOnly: 'ફક્ત પેલોડ પહોંચાડો',
    fieldPrompt: 'પ્રોમ્પ્ટ',
    fieldPromptPlaceholder: 'આ વેબહૂક ટ્રિગર થાય ત્યારે એજન્ટ માટેની સૂચનાઓ (વૈકલ્પિક)',
    nameRequired: 'નામ જરૂરી',
    create: 'બનાવો',
    creating: 'બનાવી રહ્યાં છે...',
    created: 'બન્યું',
    copy: 'કૉપી કરો',
    subscriptions: (count: number) => `સબ્સ્ક્રિપ્શન્સ (${count})`,
    enabled: (name: string) => `સક્ષમ: "${name}"`,
    disabled: (name: string) => `નિષ્ક્રિય: "${name}"`,
    deleteFailed: (name: string) => `"${name}" કાઢવામાં નિષ્ફળ`,
    toggleFailed: (name: string) => `"${name}" અપડેટ કરવામાં નિષ્ફળ`,
    restartFailed: (detail: string) => `ગેટવે ફરી શરૂ કરવામાં નિષ્ફળ${detail}`,
    createFailed: (detail: string) => `બનાવવામાં નિષ્ફળ: ${detail}`
  },
  profiles: {
    close: 'પ્રોફાઇલ બંધ',
    nameHint: 'લોઅરકેસ અક્ષરો, અંકો, હાયફન અને અન્ડરસ્કોર. અક્ષર અથવા અંકથી શરૂ થવું જોઈએ.',
    title: 'પ્રોફાઇલ્સ',
    search: 'પ્રોફાઇલ શોધો...',
    loading: 'પ્રોફાઇલ લોડ થઈ રહી છે...',
    newProfile: 'નવી પ્રોફાઇલ',
    allProfiles: 'બધી પ્રોફાઇલ્સ',
    showAllProfiles: 'બધી પ્રોફાઇલ્સ બતાવો',
    manageProfiles: 'પ્રોફાઇલ મેનેજ કરો…',
    color: 'રંગ…',
    autoColor: 'ઓટો',
    noProfiles: 'હજી પ્રોફાઇલ નથી.',
    selectPrompt: 'વિગતો જોવા માટે પ્રોફાઇલ પસંદ કરો.',
    refresh: 'પ્રોફાઇલ રિફ્રેશ કરો',
    refreshing: 'પ્રોફાઇલ રિફ્રેશ થઈ રહી છે',
    default: 'ડિફોલ્ટ',
    defaultBadge: 'ડિફોલ્ટ',
    rename: 'નામ બદલો',
    renameMenu: 'નામ બદલો…',
    editSoul: 'SOUL.md સંપાદિત કરો…',
    copySetup: 'સેટઅપ નકલ કરો',
    copying: 'નકલ થઈ રહી છે...',
    modelLabel: 'મોડેલ',
    skillsLabel: 'કૌશલ્ય',
    notSet: 'સેટ નથી',
    soulDesc: 'આ પ્રોફાઇલમાં સિસ્ટમ પ્રોમ્પ્ટ અને પર્સોના સૂચનાઓ સમાવિષ્ટ છે.',
    soulOptional: 'વૈકલ્પિક',
    soulPlaceholderCloned: 'ક્લોન થયેલ',
    soulPlaceholderEmpty: 'ખાલી',
    unsavedChanges: 'અસેવ કરેલ ફેરફારો',
    loadingSoul: 'SOUL.md લોડ થઈ રહ્યું છે...',
    emptySoul: 'ખાલી SOUL.md — પર્સોના લખવાનું શરૂ કરો...',
    saving: 'સેવ થઈ રહ્યું છે...',
    env: 'પર્યાવરણ',
    saveSoul: 'SOUL.md સાચવો',
    deleteTitle: 'પ્રોફાઇલ કાઢી નાખવી?',
    deleteDescPrefix: 'આ કાઢી નાખશે',
    deleteDescMid: 'અને તેની',
    deleteDescSuffix: 'ડિરેક્ટરી દૂર કરશે. આ પાછું વાળી શકાશે નહીં.',
    deleting: 'કાઢી નાખી રહ્યું છે...',
    createDesc: 'પ્રોફાઇલ્સ સ્વતંત્ર OpenAmer પર્યાવરણો છે: અલગ કન્ફિગ, કૌશલ્યો અને SOUL.md.',
    nameLabel: 'નામ',
    cloneFrom: 'આમાંથી ક્લોન કરો',
    cloneFromNone: 'કોઈ નહીં (ખાલી)',
    cloneFromDesc: 'પસંદ કરેલ સ્રોત પ્રોફાઇલમાંથી કન્ફિગ, કૌશલ્યો અને SOUL.md કૉપી કરે છે.',
    cloneFromDefault: 'ડિફોલ્ટમાંથી ક્લોન કરો',
    cloneFromDefaultDesc: 'તમારા ડિફોલ્ટ પ્રોફાઇલમાંથી કન્ફિગ, કૌશલ્યો અને SOUL.md કૉપી કરો.',
    nameRequired: 'નામ જરૂરી છે.',
    creating: 'બનાવી રહ્યું છે...',
    createAction: 'પ્રોફાઇલ બનાવો',
    renameTitle: 'પ્રોફાઇલનું નામ બદલો',
    renameDescPrefix: 'નામ બદલવાથી પ્રોફાઇલ ડિરેક્ટરી અને કોઈપણ રેપર સ્ક્રિપ્ટ્સ અપડેટ થાય છે',
    renameDescSuffix: '.',
    newNameLabel: 'નવું નામ',
    renaming: 'નામ બદલી રહ્યું છે...',
    created: 'પ્રોફાઇલ બનાવ્યું',
    renamed: 'પ્રોફાઇલનું નામ બદલ્યું',
    deleted: 'પ્રોફાઇલ કાઢી નાખ્યું',
    setupCopied: 'સેટઅપ કમાન્ડ કૉપી થયો',
    soulSaved: 'SOUL.md સાચવ્યું',
    failedLoad: 'પ્રોફાઇલ્સ લોડ કરવામાં નિષ્ફળ',
    failedDelete: 'પ્રોફાઇલ કાઢી નાખવામાં નિષ્ફળ',
    failedCopy: 'સેટઅપ કમાન્ડ કૉપી કરવામાં નિષ્ફળ',
    failedLoadSoul: 'SOUL.md લોડ કરવામાં નિષ્ફળ',
    failedSaveSoul: 'SOUL.md સાચવવામાં નિષ્ફળ',
    failedCreate: 'પ્રોફાઇલ બનાવવામાં નિષ્ફળ',
    failedRename: 'પ્રોફાઇલનું નામ બદલવામાં નિષ્ફળ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} પર સ્વિચ કરો`,
    actionsFor: name => `${name} માટેની ક્રિયાઓ`,
    colorFor: name => `${name} માટેનો રંગ`,
    setColor: color => `${color}નો રંગ સેટ કરો`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `આ પ્રોફાઇલ માટેનો સિસ્ટમ પ્રોમ્પ્ટ / વ્યક્તિત્વ.
${mode} ડિફૉલ્ટ રાખવા માટે ખાલી છોડો.`,
    invalidName: hint => `અમાન્ય નામ. ${hint}`
  },
  shell: {
    modelMenu: {
      search: 'મોડલ શોધો',
      noModels: 'કોઈ મોડલ મળ્યા નથી',
      editModels: 'મોડલ સંપાદિત કરો…',
      refreshModels: 'મોડલ રિફ્રેશ કરો',
      fast: 'ઝડપી'
    },
    modelOptions: {
      noOptions: 'આ મોડલ માટે કોઈ વિકલ્પો નથી',
      options: 'વિકલ્પો',
      thinking: 'વિચારણા',
      fast: 'ઝડપી',
      effort: 'પ્રયત્ન',
      minimal: 'ન્યૂનતમ',
      low: 'નીચું',
      medium: 'મધ્યમ',
      high: 'ઉચ્ચ',
      xhigh: 'અતિ ઊંચું',
      max: 'મહત્તમ',
      ultra: 'અલ્ટ્રા',
      updateFailed: 'મોડલ વિકલ્પ અપડેટ નિષ્ફળ',
      fastFailed: 'ઝડપી મોડ અપડેટ નિષ્ફળ'
    },
    gatewayMenu: {
      gateway: 'ગેટવે',
      connected: 'જોડાયેલ',
      connecting: 'જોડાઈ રહ્યું છે',
      offline: 'ઓફલાઇન',
      inferenceReady: 'અનુમાન તૈયાર',
      inferenceNotReady: 'અનુમાન તૈયાર નથી',
      checkingInference: 'અનુમાન ચકાસી રહ્યું છે',
      disconnected: 'વિચ્છિન્ન',
      openSystem: 'સિસ્ટમ પેનલ ખોલો',
      recentActivity: 'તાજેતરની પ્રવૃત્તિ',
      viewAllLogs: 'બધા લોગ જુઓ →',
      messagingPlatforms: 'મેસેજિંગ પ્લેટફોર્મ્સ',
      connection: label => `કનેક્શન: ${label}`
    },
    approvalMode: {
      title: 'મંજૂરી મોડ',
      manual: 'મેન્યુઅલ',
      manualDescription: 'મંજૂરી જરૂરી હોય તેવા ક્રિયાઓ પહેલાં પૂછો',
      smart: 'સ્માર્ટ',
      smartDescription: 'ક્રિયાઓ આપમેળે મૂલ્યાંકન કરો અને જરૂર પડે ત્યારે પૂછો',
      off: 'બંધ',
      offDescription: 'મંજૂરી વિનાના પ્રોમ્પ્ટ્સ સાથે ચલાવો',
      ariaLabel: mode => `મંજૂરી મોડ: ${mode}`
    },
    statusbar: {
      unknown: 'અજ્ઞાત',
      restart: 'પુનઃપ્રારંભ',
      update: 'અપડેટ',
      updateInProgress: 'અપડેટ પ્રગતિમાં છે',
      commitsBehind: (count, branch) => `${count} કમિટ${count === 1 ? '' : 's'} પાછળ ${branch}`,
      desktopVersion: version => `OpenAmer ડેસ્કટોપ v${version}`,
      backendVersion: version => `બેકએન્ડ v${version}`,
      clientLabel: version => `ક્લાયન્ટ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `રિમોટ: ${host}`,
      connectionCloud: host => `ક્લાઉડ: ${host}`,
      connectionCloudTooltip: host => `${host} પર OpenAmer ક્લાઉડ સાથે કનેક્ટેડ · મેનેજ કરવા માટે ક્લિક કરો`,
      connectionSshTooltip: host => `SSH દ્વારા ${host} સાથે કનેક્ટેડ · મેનેજ કરવા માટે ક્લિક કરો`,
      connectionRemoteTooltip: host => `રિમોટ બેકએન્ડ ${host} સાથે કનેક્ટેડ · મેનેજ કરવા માટે ક્લિક કરો`,
      backendLabel: version => `બેકએન્ડ v${version}`,
      commit: sha => `કમિટ ${sha}`,
      branch: branch => `બ્રાન્ચ ${branch}`,
      closeCommandCenter: 'કમાન્ડ સેન્ટર બંધ કરો',
      openCommandCenter: 'કમાન્ડ સેન્ટર ખોલો',
      showTerminal: 'ટર્મિનલ બતાવો',
      hideTerminal: 'ટર્મિનલ છુપાવો',
      gateway: 'ગેટવે',
      gatewayReady: 'તૈયાર',
      gatewayNeedsSetup: 'સેટઅપની જરૂર છે',
      gatewayChecking: 'તપાસી રહ્યા છીએ',
      gatewayConnecting: 'કનેક્ટ થઈ રહ્યું છે',
      gatewayOffline: 'ઓફલાઇન',
      gatewayRestarting: 'પુનઃપ્રારંભ થઈ રહ્યું છે…',
      gatewayTitle: 'OpenAmer ઇન્ફરન્સ ગેટવે સ્થિતિ',
      agents: 'એજન્ટ્સ',
      closeAgents: 'એજન્ટ્સ બંધ કરો',
      openAgents: 'એજન્ટ્સ ખોલો',
      subagents: count => `${count} સબએજન્ટ${count === 1 ? '' : 's'}`,
      failed: count => `${count} નિષ્ફળ`,
      running: count => `${count} ચાલુ`,
      cron: 'ક્રોન',
      openCron: 'ક્રોન જોબ્સ ખોલો',
      webhooks: 'વેબહૂક્સ',
      openWebhooks: 'વેબહૂક્સ ખોલો',
      starmap: 'મેમરી ગ્રાફ',
      openStarmap: 'મેમરી ગ્રાફ ખોલો',
      turnRunning: 'ચાલી રહ્યું છે',
      currentTurnElapsed: 'ચાલુ ટર્નનો વીતેલો સમય',
      contextUsage: 'કોન્ટેક્સ્ટ વપરાશ',
      contextUsagePanel: {
        categories: {
          conversation: 'સંવાદ',
          mcp: 'MCP',
          memory: 'મેમરી',
          rules: 'નિયમો',
          skills: 'કૌશલ્યો',
          subagent_definitions: 'સબએજન્ટ વ્યાખ્યાઓ',
          system_prompt: 'સિસ્ટમ પ્રોમ્પ્ટ',
          tool_definitions: 'સાધન વ્યાખ્યાઓ'
        },
        empty: 'હજી કોઈ સંદર્ભ ડેટા નથી',
        loading: 'વિભાજન લોડ થઈ રહ્યું છે…',
        percentFull: percent => `${percent}% ભરેલું`,
        title: 'સંદર્ભ વપરાશ',
        tokenSummary: (used, max) => `${used} / ${max} ટોકન્સ`
      },
      openContextUsage: 'સંદર્ભ વપરાશ વિભાજન ખોલો',
      session: 'સત્ર',
      runtimeSessionElapsed: 'રનટાઇમ સત્ર વીત્યું',
      yoloOn:
        'YOLO ચાલુ — જોખમી આદેશો આપમેળે મંજૂર થઈ રહ્યા છે. બંધ કરવા ક્લિક કરો. શિફ્ટ+ક્લિક તેને વૈશ્વિક રીતે ટૉગલ કરે છે.',
      yoloOff: 'YOLO બંધ — જોખમી આદેશો આપમેળે મંજૂર કરવા ક્લિક કરો. શિફ્ટ+ક્લિક તેને વૈશ્વિક રીતે ટૉગલ કરે છે.',
      modelNone: 'કોઈ નહીં',
      noModel: 'કોઈ મોડેલ નથી',
      switchModel: 'મોડેલ બદલો',
      openModelPicker: 'મોડેલ પસંદગી ખોલો',
      modelPinned: 'તમે પિન કર્યું છે; નવી ચેટ્સ સેટિંગ્સના ડિફોલ્ટને બદલે આનો ઉપયોગ કરશે',
      modelTitle: (provider, model) => `મોડેલ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'વિન્ડો કંટ્રોલ્સ',
    paneControls: 'પેન કંટ્રોલ્સ',
    appControls: 'એપ કંટ્રોલ્સ'
  },
  desktop: {
    branchNoText: 'આ સંદેશમાં શાખા માટે લખાણ નથી.',
    branchFailed: 'શાખા નિષ્ફળ',
    deleteFailed: 'કાઢી નાખવામાં નિષ્ફળ',
    archived: 'આર્કાઇવ થયેલ',
    archiveFailed: 'આર્કાઇવ કરવામાં નિષ્ફળ',
    cwdChangeFailed: 'કાર્ય ડિરેક્ટરી બદલવામાં નિષ્ફળ',
    cwdStagedTitle: 'કાર્ય ડિરેક્ટરી સ્ટેજ્ડ',
    cwdStagedMessage: 'આ સક્રિય સત્રમાં cwd ફેરફારો લાગુ કરવા માટે ડેસ્કટોપ બેકએન્ડ ફરી શરૂ કરો.',
    modelSwitchFailed: 'મોડલ સ્વિચ નિષ્ફળ',
    sessionExported: 'સત્ર નિકાસ થયું',
    sessionExportFailed: 'સત્ર નિકાસ કરી શક્યા નથી',
    imageSaved: 'ચિત્ર સાચવ્યું',
    downloadStarted: 'ડાઉનલોડ શરૂ થયું',
    restartToUseSaveImage: 'Save Image વાપરવા માટે OpenAmer Desktop ફરી શરૂ કરો.',
    restartToSaveImages: 'ચિત્રો સાચવવા માટે OpenAmer Desktop ફરી શરૂ કરો',
    imageDownloadFailed: 'ચિત્ર ડાઉનલોડ નિષ્ફળ',
    openImage: 'ચિત્ર ખોલો',
    downloadImage: 'ચિત્ર ડાઉનલોડ કરો',
    savingImage: 'ચિત્ર સાચવી રહ્યા છીએ',
    imagePreviewFailed: 'ચિત્ર પૂર્વદર્શન નિષ્ફળ',
    imageAttach: 'ચિત્ર જોડો',
    imageWriteFailed: 'ચિત્ર ડિસ્ક પર લખવામાં નિષ્ફળ.',
    imageAttachFailed: 'ચિત્ર જોડવામાં નિષ્ફળ',
    attachImages: 'ચિત્રો જોડો',
    clipboard: 'ક્લિપબોર્ડ',
    noClipboardImage: 'ક્લિપબોર્ડમાં કોઈ ચિત્ર મળ્યું નથી',
    clipboardPasteFailed: 'ક્લિપબોર્ડ પેસ્ટ નિષ્ફળ',
    dropFiles: 'ફાઇલો છોડો',
    handoff: {
      pickPlatform: 'ગંતવ્ય પસંદ કરો',
      timedOut: 'ગેટવે માટે રાહ જોતી વખતે સમય સમાપ્ત. `openamer gateway` ચાલી રહ્યું છે?',
      success: platform => `${platform} ને સોંપવામાં આવ્યું. ગમે ત્યારે અહીંથી ફરી શરૂ કરો.`,
      systemNote: platform => `↻ ${platform} ને સોંપવામાં આવ્યું — ગમે ત્યારે અહીંથી ફરી શરૂ કરો.`,
      failed: error => `હેન્ડઓફ નિષ્ફળ: ${error}`
    },
    resumeRetry: 'ફરી પ્રયાસ કરો',
    nothingToBranch: 'બ્રાન્ચ કરવા માટે કંઈ નથી',
    branchNeedsChat: 'બ્રાન્ચ કરતા પહેલાં ચેટ શરૂ કરો અથવા ફરી ચાલુ કરો.',
    sessionBusy: 'સેશન વ્યસ્ત છે',
    branchStopCurrent: 'આ ચેટ બ્રાન્ચ કરતા પહેલાં વર્તમાન ટર્ન બંધ કરો.',
    audioReadFailed: 'રેકોર્ડ કરેલ ઑડિયો વાંચી શકાયો નહીં',
    sessionUnavailable: 'સેશન ઉપલબ્ધ નથી',
    createSessionFailed: 'નવું સેશન બનાવી શકાયું નહીં',
    promptFailed: 'પ્રોમ્પ્ટ નિષ્ફળ થયો',
    providerCredentialRequired: 'તમારો પહેલો સંદેશ મોકલતા પહેલાં પ્રદાતા પ્રમાણપત્ર ઉમેરો.',
    emptySlashCommand: 'ખાલી સ્લેશ આદેશ',
    desktopCommands: 'ડેસ્કટોપ આદેશો',
    skillCommandsAvailable: count => `${count} કૌશલ્ય આદેશો ઉપલબ્ધ છે.`,
    warningLine: message => `ચેતવણી: ${message}`,
    yoloArmed: 'આ ચેટ માટે YOLO સક્રિય છે',
    yoloOff: 'YOLO બંધ છે',
    yoloSystem: active => `આ સેશન માટે YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO ટોગલ કરી શકાયું નથી',
    profileStatus: current =>
      `પ્રોફાઇલ: ${current}. અન્ય પ્રોફાઇલમાં ચેટ શરૂ કરવા માટે /profile <નામ> અથવા "નવું સત્ર" પિકરનો ઉપયોગ કરો.`,
    unknownProfile: 'અજ્ઞાત પ્રોફાઇલ',
    noProfileNamed: (target, available) => `"${target}" નામની કોઈ પ્રોફાઇલ નથી. ઉપલબ્ધ: ${available}`,
    newChatsProfile: name => `નવી ચેટ્સ પ્રોફાઇલ ${name} નો ઉપયોગ કરશે.`,
    setProfileFailed: 'પ્રોફાઇલ સેટ કરવામાં નિષ્ફળ',
    sttDisabled: 'સેટિંગ્સમાં સ્પીચ-ટુ-ટેક્સ્ટ નિષ્ક્રિય છે.',
    stopFailed: 'સ્ટોપ નિષ્ફળ',
    regenerateFailed: 'રીજનરેટ નિષ્ફળ',
    editFailed: 'એડિટ નિષ્ફળ',
    resumeFailed: 'રીઝ્યુમ નિષ્ફળ',
    resumeStrandedTitle: 'આ સત્ર લોડ કરી શકાયું નથી',
    resumeStrandedBody:
      'આ સત્ર સાથેનું કનેક્શન નિષ્ફળ ગયું અને ઓટોમેટિક પ્રયત્નો બંધ થયા. ગેટવે ચાલુ છે કે નહીં તે તપાસો, પછી ફરી પ્રયાસ કરો.',
    branchTitle: n => `ડ્રાફ્ટ: બ્રાન્ચ #${n}`
  },
  errors: {
    genericFailure: 'કંઈક ખોટું થયું',
    boundaryTitle: 'ઇન્ટરફેસમાં કંઈક તૂટી ગયું',
    boundaryDesc: 'વ્યૂમાં અનપેક્ષિત ભૂલ આવી. તમારી ચેટ્સ અને સેટિંગ્સ સુરક્ષિત છે.',
    reloadWindow: 'વિન્ડો ફરી લોડ કરો',
    openLogs: 'લોગ્સ ખોલો'
  },
  ui: {
    search: {
      clear: 'શોધ સાફ કરો'
    },
    pagination: {
      label: 'પેજિનેશન',
      previous: 'પાછળ',
      previousAria: 'પાછલા પૃષ્ઠ પર જાઓ',
      next: 'આગળ',
      nextAria: 'આગલા પૃષ્ઠ પર જાઓ'
    },
    sidebar: {
      title: 'સાઇડબાર',
      description: 'મોબાઇલ સાઇડબાર બતાવે છે.',
      toggle: 'સાઇડબાર ટોગલ કરો'
    }
  },
  skills: {
    hub: {
      updateAll: 'ઇન્સ્ટોલ કરેલું અપડેટ કરો',
      updating: 'અપડેટ થઈ રહ્યું છે...',
      preview: 'પૂર્વદર્શન',
      scan: 'સ્કેન',
      scanning: 'સ્કેન થઈ રહ્યું છે...',
      close: 'બંધ કરો',
      files: 'ફાઇલો',
      noReadme: 'આ સ્કિલમાં SKILL.md નું પૂર્વદર્શન નથી.',
      trust: {
        builtin: 'બિલ્ટ-ઇન',
        trusted: 'વિશ્વસ્ત',
        community: 'સમુદાય'
      },
      verdictSafe: 'સુરક્ષિત',
      verdictCaution: 'સાવધાન',
      verdictDangerous: 'જોખમી',
      policyAllow: 'ઇન્સ્ટોલ મંજૂર',
      policyAsk: 'ઇન્સ્ટોલ કરતાં પહેલાં સમીક્ષા કરો',
      policyBlock: 'નીતિ દ્વારા ઇન્સ્ટોલ અવરોધિત',
      noFindings: 'કોઈ સુરક્ષા નિષ્કર્ષણ નથી.',
      updateStarted: 'ઇન્સ્ટોલ કરેલી સ્કિલ્સ અપડેટ થઈ રહી છે...',
      actionFailed: 'સ્કિલ ક્રિયા નિષ્ફળ',
      actionLog: 'ક્રિયા લોગ',
      loadFailed: 'સ્કિલ હબ લોડ થવામાં નિષ્ફળ',
      previewFailed: 'સ્કિલ પૂર્વદર્શન નિષ્ફળ',
      scanFailed: 'સુરક્ષા સ્કેન નિષ્ફળ',
      searchFailed: 'હબ શોધ નિષ્ફળ',
      searchPlaceholder: 'કૌશલ્ય હબ શોધો',
      search: 'શોધો',
      searching: 'શોધી રહ્યું છે...',
      connectingHubs: 'કૌશલ્ય હબ્સ સાથે કનેક્ટ થઈ રહ્યું છે...',
      connectedHubs: 'કનેક્ટેડ હબ્સ:',
      featured: 'ફીચર્ડ કૌશલ્યો',
      landingHint:
        'સત્તાવાર ઇન્ડેક્સ, GitHub અને સમુદાય સ્રોતોમાંથી ઇન્સ્ટોલ કરી શકાય તેવા કૌશલ્યો બ્રાઉઝ કરવા માટે હબ શોધો.',
      noResults: 'હબમાં કોઈ મેળ ખાતું કૌશલ્ય મળ્યું નથી.',
      installed: 'ઇન્સ્ટોલ થયેલ',
      install: 'ઇન્સ્ટોલ કરો',
      installing: 'ઇન્સ્ટોલ થઈ રહ્યું છે...',
      uninstall: 'અનઇન્સ્ટોલ કરો',
      uninstalling: 'અનઇન્સ્ટોલ થઈ રહ્યું છે...',
      resultCount: (count, ms) => `${count} પરિણામ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `સમયમર્યાદા પૂરી થઈ: ${sources}`,
      findings: count => `${count} તારણ${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ઇન્સ્ટોલ થઈ રહ્યું છે...`,
      uninstallStarted: name => `${name} અનઇન્સ્ટોલ થઈ રહ્યું છે...`
    },
    tabSkills: 'કૌશલ્યો',
    tabToolsets: 'સાધનો',
    tabHub: 'હબ બ્રાઉઝ કરો',
    all: 'બધા',
    searchSkills: 'કૌશલ્યો શોધો...',
    searchToolsets: 'સાધનો શોધો...',
    refresh: 'કૌશલ્યો રિફ્રેશ કરો',
    refreshing: 'કૌશલ્યો રિફ્રેશ કરી રહ્યું છે',
    loading: 'ક્ષમતાઓ લોડ કરી રહ્યું છે...',
    noSkillsTitle: 'કોઈ કૌશલ્યો મળ્યાં નથી',
    noSkillsDesc: 'વધુ વ્યાપક શોધ અથવા અલગ શ્રેણી અજમાવો.',
    noToolsetsTitle: 'કોઈ ટૂલસેટ મળ્યા નથી',
    noToolsetsDesc: 'વધુ વ્યાપક શોધ ક્વેરી અજમાવો.',
    noDescription: 'કોઈ વર્ણન નથી.',
    configured: 'રૂપરેખાંકિત',
    needsKeys: 'કીની જરૂર છે',
    visionModelHint:
      'વિઝન તમારા સહાયક મોડલ રૂપરેખાંકનનો ઉપયોગ કરે છે — ઇમેજ-સક્ષમ મોડલ ત્યાં પસંદ થાય છે, અહીં પ્રતિ-પ્રદાતા નહીં.',
    visionModelLink: 'સેટિંગ્સ → મોડલ્સમાં વિઝન મોડલ પસંદ કરો',
    skillsLoadFailed: 'કૌશલ્યો લોડ કરવામાં નિષ્ફળ',
    toolsetsRefreshFailed: 'ટૂલસેટ્સ રિફ્રેશ કરવામાં નિષ્ફળ',
    skillEnabled: 'કૌશલ્ય સક્ષમ',
    skillDisabled: 'કૌશલ્ય નિષ્ક્રિય',
    toolsetEnabled: 'ટૂલસેટ સક્ષમ',
    toolsetDisabled: 'ટૂલસેટ નિષ્ક્રિય',
    sortMostUsed: 'સૌથી વધુ વપરાયેલ',
    sortMostUsedDesc: '↓ સૌથી વધુ વપરાયેલ',
    sortLeastUsedAsc: '↑ સૌથી ઓછું વપરાયેલ',
    enableAll: 'બધું સક્ષમ કરો',
    disableAll: 'બધું નિષ્ક્રિય કરો',
    disableUnused: 'ન વપરાયેલું નિષ્ક્રિય કરો',
    bulkNoChange: 'બદલવા માટે કંઈ નથી.',
    provenance: {
      agent: 'શીખેલું',
      bundled: 'બિલ્ટ-ઇન',
      hub: 'હબ'
    },
    changesApplyNewSessions: 'ફેરફારો નવા સત્રો પર લાગુ થશે.',
    skillUpdated: 'કૌશલ્ય અપડેટ થયું',
    edit: 'સંપાદિત કરો',
    archive: 'આર્કાઇવ',
    skillArchivedTitle: 'કૌશલ્ય આર્કાઇવ થયું',
    skillArchivedMessage: 'openamer curator restore દ્વારા પુનઃસ્થાપિત કરી શકાય છે.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} સાધનસમૂહો સક્ષમ`,
    configureToolset: label => `${label} ગોઠવો`,
    toggleToolset: label => `${label} સાધનસમૂહ ચાલુ/બંધ કરો`,
    appliesToNewSessions: name => `${name} નવા સત્રો પર લાગુ થાય છે.`,
    failedToUpdate: name => `${name} અપડેટ કરવામાં નિષ્ફળતા`,
    sortAlpha: 'અ–જ્ઞ',
    bulkUpdated: count => `નવા સત્રો માટે ${count} ${count === 1 ? 'item' : 'items'} અપડેટ કર્યું.`,
    usageCount: count => `${count}× વપરાયું`,
    emptyNoneFound: noun => `કોઈ ${noun} મળ્યું નથી`,
    emptyNothingMatches: query => `“${query}” સાથે કંઈ મેળ ખાતું નથી.`,
    emptyNoneAvailable: noun => `હજી કોઈ ${noun} ઉપલબ્ધ નથી.`,
    tabPlugins: 'પ્લગઇન્સ',
    searchPlugins: 'પ્લગઇન્સ શોધો...',
    pluginsCount: n => `${n} પ્લગિન્સ`,
    pluginsEmptyTitle: 'કોઈ પ્લગઇન્સ મળ્યા નથી',
    pluginsEmptyDesc:
      'ઉપરના Git રિપોઝિટરીમાંથી એક ઇન્સ્ટોલ કરો — એજન્ટ પ્લગઇન્સ સક્રિય ન થાય ત્યાં સુધી નિષ્ક્રિય રહે છે.',
    pluginsNoMatch: 'આ શોધ સાથે કોઈ પ્લગઇન મેળ ખાતું નથી',
    pluginsLoadFailed: 'પ્લગઇન્સ લોડ કરી શક્યા નથી',
    pluginsInstall: 'ઇન્સ્ટોલ કરો',
    pluginsInstallOk: name => `પ્લગઇન "${name}" ઇન્સ્ટોલ થયું`,
    pluginsInstallFailed: 'ઇન્સ્ટોલ નિષ્ફળ થયું',
    pluginsInstallPlaceholder: 'owner/repo અથવા https://github.com/owner/repo',
    pluginsRescan: 'ફરી સ્કેન કરો',
    pluginsRescanFailed: 'ફરી સ્કેન નિષ્ફળ થયું',
    pluginsStatusDisabled: 'નિષ્ક્રિય',
    pluginsStatusEnabled: 'સક્રિય',
    pluginsSearchFailed: 'GitHub શોધ નિષ્ફળ થઈ',
    pluginsDiscoverAction: query => `GitHub પર "${query}" શોધો`,
    pluginsDiscoverResults: (n, query) => `${n} રિપોઝિટરીઓ openamer-plugin ટેગ કરેલી "${query}" માટે`,
    pluginsDiscoverEmpty: query =>
      `GitHub પર "${query}" માટે કંઈ નથી — શોધ માત્ર openamer-plugin વિષય ધરાવતા રિપોઝિટરી શોધે છે, અને અનઑથન્ટિકેટેડ GitHub શોધ દર મર્યાદિત છે. તેના બદલે ઉપર ચોક્કસ owner/repo ઇન્સ્ટોલ કરો.`,
    pluginsStatusInactive: 'અક્રિય',
    pluginsToggleFailed: 'પ્લગઇન સ્થિતિ બદલી શક્યા નથી'
  },
  messaging: {
    search: 'મેસેજિંગ શોધો...',
    loading: 'મેસેજિંગ પ્લેટફોર્મ લોડ થઈ રહ્યાં છે...',
    loadFailed: 'મેસેજિંગ પ્લેટફોર્મ લોડ કરવામાં નિષ્ફળ',
    states: {
      connected: 'જોડાયેલ',
      connecting: 'જોડાઈ રહ્યું છે',
      disabled: 'નિષ્ક્રિય',
      fatal: 'ભૂલ',
      gateway_stopped: 'મેસેજિંગ ગેટવે બંધ',
      not_configured: 'સેટઅપ જરૂરી',
      pending_restart: 'રીસ્ટાર્ટ જરૂરી',
      retrying: 'ફરી પ્રયાસ કરી રહ્યું છે',
      startup_failed: 'શરૂઆત નિષ્ફળ'
    },
    unknown: 'અજ્ઞાત',
    hintPendingRestart: 'આ ફેરફાર લાગુ કરવા માટે સ્ટેટસ બારમાંથી ગેટવે રીસ્ટાર્ટ કરો.',
    hintGatewayStopped: 'જોડાવા માટે સ્ટેટસ બારમાંથી ગેટવે શરૂ કરો.',
    credentialsSet: 'ઓળખપત્રો સેટ થયા',
    needsSetup: 'સેટઅપ જરૂરી',
    gatewayStopped: 'મેસેજિંગ ગેટવે બંધ',
    getCredentials: 'તમારા ઓળખપત્રો મેળવો',
    fieldCopy: {
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ હોમ ચેનલ નામ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack બોટ ટોકન',
        help: 'તમારી Slack એપ ઇન્સ્ટોલ કર્યા પછી OAuth & Permissions માંથી બોટ ટોકન વાપરો.',
        placeholder: 'Slack બોટ ટોકન પેસ્ટ કરો'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack એપ ટોકન',
        help: 'Socket Mode માટે જરૂરી એપ-લેવલ ટોકન વાપરો.',
        placeholder: 'Slack એપ ટોકન પેસ્ટ કરો'
      },
      SLACK_ALLOWED_USERS: {
        label: 'માન્ય Slack વપરાશકર્તા ID',
        help: 'ભલામણ કરેલ. અલ્પવિરામથી અલગ કરેલ Slack વપરાશકર્તા ID.'
      },
      MATTERMOST_URL: {
        label: 'સર્વર URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'બોટ ટોકન'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'માન્ય વપરાશકર્તા ID',
        help: 'ભલામણ કરેલ. અલ્પવિરામથી અલગ કરેલ Mattermost વપરાશકર્તા ID.'
      },
      MATRIX_HOMESERVER: {
        label: 'હોમસર્વર URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'એક્સેસ ટોકન'
      },
      MATRIX_USER_ID: {
        label: 'બોટ વપરાશકર્તા ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'માન્ય Matrix વપરાશકર્તા ID',
        help: 'ભલામણ કરેલ. @user:server ફોર્મેટમાં અલ્પવિરામથી અલગ કરેલ વપરાશકર્તા ID.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal બ્રિજ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ચાલી રહેલ signal-cli REST બ્રિજનું URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ફોન નંબર',
        help: 'તમારા signal-cli બ્રિજ સાથે નોંધાયેલ નંબર.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'માન્ય Signal વપરાશકર્તા',
        help: 'ભલામણ કરેલ. અલ્પવિરામથી અલગ કરેલ Signal ઓળખકર્તા.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp બ્રિજ સક્ષમ કરો',
        help: 'નીચેના ટોગલ દ્વારા આપમેળે સેટ થાય છે. જ્યાં સુધી તમને જરૂર હોવાની ખાતરી ન હોય ત્યાં સુધી તેને બદલશો નહીં.'
      },
      WHATSAPP_MODE: {
        label: 'બ્રિજ મોડ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'માન્ય WhatsApp વપરાશકર્તા',
        help: 'ભલામણ કરેલ. અલ્પવિરામથી અલગ કરેલ ફોન નંબર અથવા WhatsApp ID.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'બોટ ટોકન',
        help: '@BotFather સાથે બોટ બનાવો, પછી તે આપે તે ટોકન પેસ્ટ કરો.',
        placeholder: 'Telegram બોટ ટોકન પેસ્ટ કરો'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'અનુમતિપ્રાપ્ત Telegram વપરાશકર્તા ID',
        help: 'ભલામણ કરેલ. @userinfobot તરફથી અલ્પવિરામથી અલગ કરેલ સંખ્યાત્મક ID. આ વિના, કોઈપણ તમારા બોટને DM કરી શકે છે.'
      },
      TELEGRAM_PROXY: {
        label: 'પ્રોક્સી URL',
        help: 'ફક્ત એવા નેટવર્ક પર જરૂરી જ્યાં Telegram બ્લોક હોય.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'બોટ ટોકન',
        help: 'Discord Developer Portalમાં એપ્લિકેશન બનાવો, બોટ ઉમેરો, પછી તેનું ટોકન પેસ્ટ કરો.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'અનુમતિપ્રાપ્ત Discord વપરાશકર્તા ID',
        help: 'ભલામણ કરેલ. અલ્પવિરામથી અલગ કરેલ Discord વપરાશકર્તા ID.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'જવાબ શૈલી',
        help: 'first, all, અથવા off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'બધા Discord વપરાશકર્તાઓને અનુમતિ આપો',
        help: 'ફક્ત વિકાસ માટે. જ્યારે true હોય, ત્યારે કોઈપણ અનુમતિસૂચિ વિના બોટને DM કરી શકે છે.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'હોમ ચેનલ ID',
        help: 'ચેનલ જ્યાં બોટ પ્રોએક્ટિવ સંદેશા મોકલે છે (cron આઉટપુટ, રિમાઇન્ડર્સ).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'હોમ ચેનલ નામ',
        help: 'લોગ્સ અને સ્ટેટસ આઉટપુટમાં હોમ ચેનલ માટે દર્શાવવાનું નામ.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'બધા iMessage વપરાશકર્તાઓને અનુમતિ આપો',
        help: 'જ્યારે true હોય, ત્યારે BlueBubbles અનુમતિસૂચિ છોડો.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'બધા Mattermost વપરાશકર્તાઓને અનુમતિ આપો'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'હોમ ચેનલ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'બધા QQ વપરાશકર્તાઓને અનુમતિ આપો'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ હોમ ચેનલ',
        help: 'cron ડિલિવરી માટે ડિફોલ્ટ ચેનલ અથવા જૂથ.'
      }
    },
    openSetupGuide: 'સેટઅપ માર્ગદર્શિકા ખોલો',
    required: 'જરૂરી',
    recommended: 'ભલામણ કરેલ',
    noTokenNeeded: 'આ પ્લેટફોર્મને અહીં ટોકનની જરૂર નથી. ઉપરની સેટઅપ માર્ગદર્શિકા વાપરો, પછી નીચે તેને સક્ષમ કરો.',
    enabled: 'સક્ષમ',
    disabled: 'નિષ્ક્રિય',
    unsavedChanges: 'અસાચવેલા ફેરફારો',
    saving: 'સાચવી રહ્યું છે...',
    saveChanges: 'ફેરફારો સાચવો',
    saved: 'સાચવ્યું',
    replaceValue: 'વર્તમાન મૂલ્ય બદલો',
    openDocs: 'દસ્તાવેજો ખોલો',
    restartToApply: 'આ ફેરફાર ગેટવે રીસ્ટાર્ટ પછી અમલમાં આવશે.',
    restartToReconnect: 'નવા ક્રેડેન્શિયલ્સ ગેટવે રીસ્ટાર્ટ પછી અમલમાં આવશે.',
    advanced: count => `અદ્યતન (${count})`,
    clearField: key => `${key} સાફ કરો`,
    enableAria: name => `${name} સક્રિય કરો`,
    disableAria: name => `${name} નિષ્ક્રિય કરો`,
    platformEnabled: name => `${name} સક્ષમ છે`,
    platformDisabled: name => `${name} અક્ષમ છે`,
    setupSaved: name => `${name} સેટઅપ સાચવ્યું`,
    keyCleared: key => `${key} સાફ કર્યું`,
    setupUpdated: name => `${name} સેટઅપ અપડેટ થયું.`,
    failedUpdate: name => `${name} અપડેટ કરવામાં નિષ્ફળ`,
    failedSave: name => `${name} સાચવવામાં નિષ્ફળ`,
    failedClear: key => `${key} સાફ કરવામાં નિષ્ફળ`,
    platformIntro: {}
  },
  cron: {
    states: {
      running: 'ચાલી રહ્યું છે',
      paused: 'થોભાવેલું',
      disabled: 'નિષ્ક્રિય',
      error: 'ભૂલ',
      completed: 'પૂર્ણ',
      enabled: 'સક્ષમ',
      scheduled: 'શેડ્યૂલ કરેલ'
    },
    deliveryLabels: {
      local: 'આ ડેસ્કટોપ',
      email: 'ઈમેલ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'દૈનિક',
      weekdays: 'કાર્યદિવસો',
      weekly: 'સાપ્તાહિક',
      monthly: 'માસિક',
      hourly: 'કલાકદીઠ',
      'every-15-minutes': 'દર 15 મિનિટે',
      custom: 'કસ્ટમ'
    },
    scheduleHints: {
      daily: 'દરરોજ સવારે 9:00 વાગ્યે',
      weekdays: 'સોમવારથી શુક્રવાર સવારે 9:00 વાગ્યે',
      weekly: 'દર સોમવારે સવારે 9:00 વાગ્યે',
      monthly: 'દર મહિનાના પહેલા દિવસે સવારે 9:00 વાગ્યે',
      hourly: 'દર કલાકની શરૂઆતમાં',
      'every-15-minutes': 'દર 15 મિનિટે',
      custom: 'Cron સિન્ટેક્સ અથવા સામાન્ય ભાષા'
    },
    days: {
      '0': 'રવિવાર',
      '1': 'સોમવાર',
      '2': 'મંગળવાર',
      '3': 'બુધવાર',
      '4': 'ગુરુવાર',
      '5': 'શુક્રવાર',
      '6': 'શનિવાર',
      '7': 'રવિવાર'
    },
    topOfHour: 'દર કલાકની શરૂઆતમાં',
    newCron: 'નવું Cron',
    emptyDescNew:
      'Cron અભિવ્યક્તિ પર પ્રોમ્પ્ટ ચલાવવાનું શેડ્યૂલ કરો. OpenAmer તેને ચલાવીને પરિણામો તમે પસંદ કરેલા ગંતવ્ય પર પહોંચાડશે.',
    emptyDescSearch: 'વધુ વ્યાપક શોધ ક્વેરી અજમાવો.',
    emptyTitleNew: 'હજી કોઈ નિર્ધારિત જોબ નથી',
    emptyTitleSearch: 'કોઈ મેળ નથી',
    last: 'છેલ્લું:',
    next: 'આગામી:',
    close: 'ક્રોન બંધ કરો',
    title: 'શેડ્યૂલ કરેલ જોબ્સ',
    search: 'ક્રોન જોબ્સ શોધો...',
    loading: 'ક્રોન જોબ્સ લોડ કરી રહ્યું છે...',
    deliverNeedsHomeChannel: 'પહેલા હોમ ચેનલ સેટ કરો',
    modelLabel: 'મોડેલ',
    modelDefault: 'ડિફોલ્ટ (ગ્લોબલ મોડેલ)',
    customScheduleLabel: 'કસ્ટમ શેડ્યૂલ',
    customPlaceholder: '0 9 * * * અથવા કામકાજના દિવસોમાં સવારે 9 વાગ્યે',
    customHint: 'ક્રોન અભિવ્યક્તિ, અથવા "દર કલાકે" અથવા "કામકાજના દિવસોમાં સવારે 9 વાગ્યે" જેવા શબ્દસમૂહો.',
    optional: 'વૈકલ્પિક',
    promptRequired: 'પ્રોમ્પ્ટ જરૂરી છે.',
    promptScheduleRequired: 'પ્રોમ્પ્ટ અને શેડ્યૂલ જરૂરી છે.',
    scheduleRequired: 'શેડ્યૂલ જરૂરી છે.',
    scriptOnlyEditHint: 'ફક્ત સ્ક્રિપ્ટ જોબ (AI પ્રોમ્પ્ટ વગર). જોબ id:',
    saveChanges: 'ફેરફારો સાચવો',
    createAction: 'ક્રોન બનાવો',
    tabs: {
      jobs: 'જોબ્સ',
      blueprints: 'બ્લુપ્રિન્ટ્સ'
    },
    blueprints: {
      tab: 'બ્લુપ્રિન્ટ્સ',
      startFrom: 'આમાંથી શરૂ કરો',
      custom: 'કસ્ટમ',
      subtitle: 'તૈયાર ઓટોમેશન',
      dialogDesc: 'વિગતો ભરો અને તેને શેડ્યૂલ કરો.',
      scheduleIt: 'તેને શેડ્યૂલ કરો',
      scheduling: 'શેડ્યૂલ થઈ રહ્યું છે...',
      scheduled: 'બ્લુપ્રિન્ટ શેડ્યૂલ થયું',
      loading: 'બ્લુપ્રિન્ટ્સ લોડ થઈ રહ્યા છે...',
      failedLoad: 'બ્લુપ્રિન્ટ્સ લોડ કરવામાં નિષ્ફળ',
      emptyTitle: 'કોઈ બ્લુપ્રિન્ટ્સ ઉપલબ્ધ નથી',
      emptyDesc: 'આ બેકએન્ડ પર કોઈ ઓટોમેશન બ્લુપ્રિન્ટ્સ ઉપલબ્ધ નથી.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `દિવસ ${value}`,
    everyDayAt: time => `દરરોજ ${time} વાગ્યે`,
    weekdaysAt: time => `કામકાજના દિવસોમાં ${time} વાગ્યે`,
    everyDayOfWeekAt: (day, time) => `દર ${day}, ${time} વાગ્યે`,
    monthlyOnDayAt: (dayOfMonth, time) => `દર મહિને દિવસ ${dayOfMonth}, ${time} વાગ્યે`,
    everyHourAt: minute => `દર કલાકે :${minute} વાગ્યે`,
    noRuns: 'હજી કોઈ રન નથી',
    manage: 'મેનેજ કરો',
    showRuns: 'રન બતાવો',
    hideRuns: 'રન છુપાવો',
    runHistory: 'રન ઇતિહાસ',
    actionsFor: title => `${title} માટે ક્રિયાઓ`,
    actionsTitle: 'ક્રોન જોબ ક્રિયાઓ',
    resume: 'ક્રોન ફરી ચાલુ કરો',
    pause: 'ક્રોન થોભાવો',
    resumeTitle: 'ફરી ચાલુ કરો',
    pauseTitle: 'થોભાવો',
    triggerNow: 'હમણાં ટ્રિગર કરો',
    edit: 'ક્રોન સંપાદિત કરો',
    deleteTitle: 'ક્રોન જોબ ડિલીટ કરવી?',
    deleteDescPrefix: 'આ દૂર કરશે ',
    deleteDescSuffix: ' કાયમી રીતે. તે તરત જ બંધ થઈ જશે.',
    deleting: 'મિટાવી રહ્યું છે...',
    resumed: 'ક્રોન ફરી શરૂ થયું',
    paused: 'ક્રોન રોકાયું',
    triggered: 'ક્રોન ટ્રિગર થયું',
    deleted: 'ક્રોન કાઢી નાખ્યું',
    created: 'ક્રોન બનાવ્યું',
    updated: 'ક્રોન અપડેટ થયું',
    failedLoad: 'ક્રોન જોબ્સ લોડ કરવામાં નિષ્ફળ',
    failedUpdate: 'ક્રોન જોબ અપડેટ કરવામાં નિષ્ફળ',
    failedTrigger: 'ક્રોન જોબ ટ્રિગર કરવામાં નિષ્ફળ',
    failedDelete: 'ક્રોન જોબ કાઢવામાં નિષ્ફળ',
    failedSave: 'ક્રોન જોબ સાચવવામાં નિષ્ફળ',
    editTitle: 'ક્રોન જોબ સંપાદિત કરો',
    createTitle: 'નવી ક્રોન જોબ',
    editDesc: 'શેડ્યૂલ, પ્રોમ્પ્ટ, અથવા ડિલિવરી લક્ષ્ય અપડેટ કરો. ફેરફારો આગામી ચલાવમાં લાગુ થશે.',
    createDesc:
      'પ્રોમ્પ્ટને આપમેળે ચલાવવા માટે શેડ્યૂલ કરો. ક્રોન સિન્ટેક્સ અથવા "દર 15 મિનિટે" જેવી કુદરતી વાક્યનો ઉપયોગ કરો.',
    nameLabel: 'નામ',
    namePlaceholder: 'સવારનું બ્રીફિંગ',
    promptLabel: 'પ્રોમ્પ્ટ',
    promptPlaceholder: 'મારા અણવાંચેલા Slack થ્રેડ્સનું સારાંશ આપો અને મને ટોચના 5 ઇમેઇલ કરો...',
    frequencyLabel: 'આવર્તન',
    deliverLabel: 'ડિલિવર કરો',
    runOk: 'બરાબર',
    runFailed: 'નિષ્ફળ'
  },
  composer: {
    images: 'છબીઓ…',
    pasteImage: 'છબી પેસ્ટ કરો',
    promptSnippets: 'પ્રોમ્પ્ટ સ્નિપેટ્સ…',
    tipPre: 'ટિપ: લખો',
    tipPost: 'ઇનલાઇન ફાઇલોનો સંદર્ભ લેવા માટે.',
    snippetsTitle: 'પ્રોમ્પ્ટ સ્નિપેટ્સ',
    snippetsDesc: 'કમ્પોઝરમાં મૂકવા માટે સ્ટાર્ટર પ્રોમ્પ્ટ પસંદ કરો.',
    dropFiles: 'જોડવા માટે ફાઇલો ડ્રોપ કરો',
    dropSession: 'આ ચેટ લિંક કરવા માટે ડ્રોપ કરો',
    snippets: {
      codeReview: {
        label: 'કોડ સમીક્ષા',
        description: 'રીગ્રેશન્સ, છૂટી ગયેલા એજ કેસેસ અને ખૂટતી ટેસ્ટ માટે વર્તમાન ફેરફારનું ઓડિટ કરો.',
        text: 'કૃપા કરીને બગ્સ, રીગ્રેશન્સ અને ખૂટતી ટેસ્ટ માટે આની સમીક્ષા કરો.'
      },
      implementationPlan: {
        label: 'અમલીકરણ યોજના',
        description: 'ડિફ ફોકસ્ડ રહે તે માટે કોડને સ્પર્શ કરતા પહેલાં અભિગમની રૂપરેખા આપો.',
        text: 'કૃપા કરીને કોડ બદલતા પહેલાં સંક્ષિપ્ત અમલીકરણ યોજના બનાવો.'
      },
      explainThis: {
        label: 'આ સમજાવો',
        description: 'પસંદ કરેલા કોડ કેવી રીતે કાર્ય કરે છે તે સમજાવો અને મુખ્ય ફાઇલોની લિંક આપો.',
        text: 'કૃપા કરીને આ કેવી રીતે કાર્ય કરે છે તે સમજાવો અને મુખ્ય ફાઇલો બતાવો.'
      }
    },
    commandDescs: {
      '/help': 'કમાન્ડ + હોટકીની સંપૂર્ણ સૂચિ',
      '/clear': 'નવું સેશન શરૂ કરો',
      '/resume': 'અગાઉનું સેશન ફરી ચાલુ કરો',
      '/details': 'ટ્રાન્સક્રિપ્ટ વિગત સ્તર નિયંત્રિત કરો',
      '/copy': 'પસંદગી અથવા છેલ્લો સહાયક સંદેશ કૉપી કરો',
      '/quit': 'openamer માંથી બહાર નીકળો'
    },
    hotkeyDescs: {
      'composer.mention': 'ફાઇલો, ફોલ્ડર્સ, URLs, git નો સંદર્ભ લો',
      'composer.slash': 'સ્લેશ કમાન્ડ પેલેટ',
      'composer.help': 'આ ઝડપી મદદ (બંધ કરવા માટે Delete દબાવો)',
      'composer.sendNewline': 'મોકલો · નવી લાઇન માટે Shift+Enter',
      'composer.sendQueued': 'આગળનો કતારબદ્ધ ટર્ન મોકલો',
      'keybinds.openPanel': 'બધા કીબોર્ડ શોર્ટકટ્સ',
      'composer.cancel': 'પોપઓવર બંધ કરો · રન રદ કરો',
      'composer.history': 'પોપઓવર / ઇતિહાસ ચક્ર કરો'
    },
    attachUrlTitle: 'URL જોડો',
    attachUrlDesc: 'OpenAmer પૃષ્ઠ લાવશે અને આ ટર્ન માટે તેને સંદર્ભ તરીકે સામેલ કરશે.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'સંપૂર્ણ URL સામેલ કરો, દા.ત.',
    attach: 'જોડો',
    attachmentOnly: 'ફક્ત જોડાણવાળો ટર્ન',
    emptyTurn: 'ખાલી ટર્ન',
    editingInComposer: 'કમ્પોઝરમાં સંપાદન કરી રહ્યાં છો',
    editingQueuedInComposer: 'કમ્પોઝરમાં કતારબદ્ધ ટર્નનું સંપાદન કરી રહ્યાં છો',
    queueEdit: 'સંપાદિત કરો',
    queueSendNext: 'આગળ',
    queueSend: 'મોકલો',
    queueDelete: 'કાઢી નાખો',
    queueResume: 'ફરી ચાલુ કરો',
    queueResumeTip: 'Stop દ્વારા થોભાવેલ — કતારબદ્ધ ટર્ન મોકલવાનું ફરી ચાલુ કરો',
    queueStuckTitle: 'કતારબદ્ધ સંદેશ મોકલાયો નથી',
    queueStuckBody: 'કતારબદ્ધ ટર્ન મોકલવામાં વારંવાર નિષ્ફળતા રહી. તે હજી કતારમાં છે — તેને ફરી મોકલવાનો પ્રયાસ કરો.',
    previewUnavailable: 'પૂર્વાવલોકન ઉપલબ્ધ નથી',
    dictating: 'શ્રુતલેખન થઈ રહ્યું છે',
    preparingAudio: 'ઑડિયો તૈયાર થઈ રહ્યો છે',
    speakingResponse: 'પ્રતિસાદ બોલાઈ રહ્યો છે',
    readingAloud: 'મોટેથી વાંચી રહ્યાં છો',
    themeSuggestions: 'ડેસ્કટોપ થીમ સૂચનો',
    noMatchingThemes: 'કોઈ મેળ ખાતી થીમ નથી.',
    themeTryPre: 'પ્રયાસ કરો',
    themeTryPost: '.',
    message: 'સંદેશ',
    wakingProfile: profile => `${profile} જાગૃત કરી રહ્યા છીએ…`,
    placeholderStarting: 'OpenAmer શરૂ કરી રહ્યા છીએ...',
    placeholderReconnecting: 'OpenAmer સાથે ફરી જોડાઈ રહ્યા છીએ…',
    placeholderFollowUp: 'ફોલો-અપ મોકલો',
    newSessionPlaceholders: [
      'અમે શું બનાવી રહ્યા છીએ?',
      'OpenAmer ને કાર્ય આપો',
      'તમારા મનમાં શું છે?',
      'તમને શું જોઈએ તે વર્ણવો',
      'અમે શું હલ કરવું જોઈએ?',
      'કોઈપણ પૂછો',
      'લક્ષ્ય સાથે શરૂ કરો'
    ],
    followUpPlaceholders: [
      'ફોલો-અપ મોકલો',
      'વધુ સંદર્ભ ઉમેરો',
      'વિનંતી સુધારો',
      'પછી શું?',
      'તે ચાલુ રાખો',
      'તેને વધુ આગળ ધપાવો',
      'સુધારો અથવા ચાલુ રાખો'
    ],
    startVoice: 'વોઇસ સંવાદ શરૂ કરો',
    queueMessage: 'સંદેશ કતારમાં મૂકો',
    steer: 'વર્તમાન રનને દિશા આપો',
    stop: 'બંધ કરો',
    send: 'મોકલો',
    speaking: 'બોલી રહ્યું છે',
    transcribing: 'ટ્રાન્સક્રાઇબ કરી રહ્યું છે',
    thinking: 'વિચારી રહ્યું છે',
    muted: 'મ્યૂટ કરેલું',
    listening: 'સાંભળી રહ્યું છે',
    muteMic: 'માઇક્રોફોન મ્યૂટ કરો',
    unmuteMic: 'માઇક્રોફોન અનમ્યૂટ કરો',
    stopListening: 'સાંભળવાનું બંધ કરો અને મોકલો',
    stopShort: 'બંધ કરો',
    endConversation: 'વોઇસ વાતચીત સમાપ્ત કરો',
    endShort: 'સમાપ્ત કરો',
    stopDictation: 'ડિક્ટેશન બંધ કરો',
    transcribingDictation: 'ડિક્ટેશન ટ્રાન્સક્રાઇબ થઈ રહ્યું છે',
    voiceDictation: 'વોઇસ ડિક્ટેશન',
    speakReplies: 'જવાબો મોટેથી વાંચો',
    stopSpeakingReplies: 'જવાબો મોટેથી વાંચવાનું બંધ કરો',
    lookupLoading: 'શોધી રહ્યું છે…',
    lookupNoMatches: 'કોઈ મેળ નથી.',
    lookupTry: 'અજમાવો',
    lookupOr: 'અથવા',
    commonCommands: 'સામાન્ય આદેશો',
    hotkeys: 'હોટકીઝ',
    helpFooter: 'સંપૂર્ણ પેનલ ખોલે છે · બેકસ્પેસ બંધ કરે છે',
    queued: count => `${count} કતારમાં`,
    queuedPaused: count => `${count} કતારમાં — થોભાવેલું`,
    attachments: count => `${count} જોડાણ${count === 1 ? '' : 's'}`,
    previewLabel: label => `પૂર્વદર્શન ${label}`,
    couldNotPreview: label => `પૂર્વદર્શન કરી શકાયું નહીં ${label}`,
    removeAttachment: label => `દૂર કરો ${label}`,
    attachLabel: 'જોડો',
    files: 'ફાઇલો…',
    folder: 'ફોલ્ડર…',
    url: 'URL…',
    promptLab: {
      title: 'પ્રોમ્પ્ટ લેબ',
      description: 'શોધો, વિષય પ્રમાણે બ્રાઉઝ કરો, અથવા તમારા પોતાના પ્રોમ્પ્ટ સાચવો.',
      searchPlaceholder: 'પ્રોમ્પ્ટ શોધો',
      saved: 'સાચવેલા પ્રોમ્પ્ટ',
      savedEmpty: 'હજી કોઈ પ્રોમ્પ્ટ સાચવ્યા નથી',
      topicsTitle: 'વિષયો',
      showLess: 'ઓછું બતાવો',
      showMore: 'વધુ બતાવો',
      filterAll: 'બધા',
      filterCore: 'OpenAmer',
      filterOwn: 'મારા',
      empty: 'કોઈ પ્રોમ્પ્ટ મળતો નથી',
      emptyHint: 'બીજું વિષય પસંદ કરો અથવા શોધ સાફ કરો.',
      newPrompt: 'નવો પ્રોમ્પ્ટ',
      newPromptTitle: 'શીર્ષક',
      newPromptBody: 'પ્લેસહોલ્ડર સાથે પ્રોમ્પ્ટ ટેક્સ્ટ',
      savePrompt: 'પ્રોમ્પ્ટ સાચવો',
      cancelPrompt: 'રદ કરો',
      bookmark: 'પ્રોમ્પ્ટ બુકમાર્ક કરો',
      unsavePrompt: 'બુકમાર્ક દૂર કરો',
      removePrompt: 'પ્રોમ્પ્ટ કાઢી નાખો',
      suggestedByCore: 'OpenAmer દ્વારા સૂચવેલું',
      createdByYou: 'તમારા દ્વારા બનાવેલું',
      insertHint: 'પ્રોમ્પ્ટ પર ક્લિક કરતાં તે કમ્પોઝરમાં દાખલ થાય છે',
      topics: {
        analyze: 'વિશ્લેષણ કરો',
        ask: 'પૂછો',
        assist: 'મદદ કરો',
        followUp: 'અનુસંધાન',
        code: 'કોડ',
        create: 'બનાવો',
        edit: 'સંપાદિત કરો',
        learn: 'શીખો',
        optimize: 'ઑપ્ટિમાઇઝ કરો',
        personalize: 'વ્યક્તિગત કરો',
        prepare: 'તૈયાર કરો',
        troubleshoot: 'સમસ્યા નિરાકરો'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] માટે AI-સહાયક વિશ્લેષણ અને જાણશ્રામક વિશ્લેષણની સરખામણી કરો: શક્તિઓ, અંધ બિંદુઓ, અને કઈ પદ્ધતિ કઈ સ્થિતિમાં વિજયી.',
          title: 'AI અને જાણશ્રામક વિશ્લેષણની સરખામણી કરો'
        },
        'compare-options': {
          body: '[project] માટે [Option A] અને [Option B] ના ફાયદા અને નુકસાન એક જ માપદંડ સામે સૂચવો, પછી કારણ સાથે એકનું ભલામણ કરો.',
          title: 'વિકલ્પ A અને B નું તુલન કરો'
        },
        'compare-history': {
          body: '[time range] દરમિયાન [projects or approaches] કેવી રીતે કામ કર્યું તેની સરખામણી કરો અને હજી લાગુ પડતા શીખવાના પાઠ કાઢો.',
          title: 'અગાઉના કાર્યક્ષમતાની સરખામણી કરો'
        },
        'summarize-differences': {
          body: '[use case] માટે [tool 1] અને [tool 2] વચ્ચેના મુખ્ય તફાવતોનો સારાંશ કરો: ક્ષમતા, ખર્ચ, મહેનત, જોખમ.',
          title: 'ટૂલ વચ્ચેના તફાવતોનો સારાંશ કરો'
        },
        'root-cause': {
          body: '[symptom] નું વિશ્લેષણ કરો અને મૂળ કારણને આનુંસાથીના પરિણામથી અલગ કરો. દરેક ધારણા માટે તેને ખોટું સાબિત કરે તેવી ચકાસણી નામો.',
          title: 'કારણને લક્ષણથી અલગ કરો'
        },
        'measure-claim': {
          body: 'મારો દાવો [claim] છે. તેને સાબિત કરે કે ખોટું સાબિત કરે તેવું ચોક્કસ માપન વ્યાખ્યાયિત કરો, પછી તેને ચલાવો અને સંખ્યા જાણ કરો.',
          title: 'દાવાને માપનમાં ફેરવો'
        },
        'clarify-scope': {
          body: '[task] અમલ કરતાં પહેલાં મને પાંચ પ્રશ્નો પૂછો જેના જવાબ ડિઝાઇનને સૌથી વધુ બદલી શકે.',
          title: 'બનાવતાં પહેલાં સ્પષ્ટ કરો'
        },
        'challenge-assumptions': {
          body: 'આ યોજનામાં [area] વિશે કરેલી દરેક ધારણાઓની યાદી બનાવો. કઈ પુષ્ટિ થયેલી છે અને કઈ અનુમાન છે તે ચિહ્નિત કરો.',
          title: 'છુપાયેલી ધારણાઓ બહાર લાવો'
        },
        'whats-missing': {
          body: '[goal] પૂર્ણ ગણવા માટે અહીં શું ગાયબ છે? પુરાવા, પરીક્ષણો, દસ્તાવેજો અને ભૂલ સંભાળમાં ખામીઓ અલગથી નામ આપો.',
          title: 'હજી શું ગાયબ છે'
        },
        'decision-record': {
          body: '[decision] માટે ટૂંકું નિર્ણય રેકોર્ડ લખો: સંદર્ભ, વિચારેલી વિકલ્પો, પસંદગી, પરિણામો, અને તેને ઉલટાવવા શું કરવું.',
          title: 'નિર્ણય રેકોર્ડ લખો'
        },
        'second-opinion': {
          body: '[plan or code] નો શંકાસ્પદ સમીક્ષક તરીકે કાર્ય કરો. તમે ક્યાં પ્રથમ તૂટશે તે ક્યાં બેટ કરશો, અને તેના સામે સૌથી સસ્તો રક્ષણ શું છે?',
          title: 'બીજી અભિપ્રાય મેળવો'
        },
        'plan-my-day': {
          body: 'આ પ્રોજેક્ટમાં ખુલ્લા કામને પ્રભાવ અનુસાર ગોઠવો અને આજે હું જે ત્રણ વસ્તુઓ કરવી જોઈએ તે પસંદ કરો, દરેક માટે કારણ સાથે.',
          title: 'મારો દિવસ આયોજન કરો'
        },
        'summarize-thread': {
          body: 'આ વાતચીતનું સારાંશ આપો: લેવાયેલા નિર્ણયો, ખુલ્લા પ્રશ્નો, અને આગળ શું થશે. 150 શબ્દોથી ઓછું રાખો.',
          title: 'આ થ્રેડનું સારાંશ આપો'
        },
        'draft-reply': {
          body: '[message] ને મારા અવાજમાં જવાબનો ડ્રાફ્ટ બનાવો: ટૂંકો, તથ્યાત્મક, કોઈ ભરણપોષણ નહીં. મને તેમની પાસેથી હજી જે એક વસ્તુ જોઈએ છે તે નામ આપો.',
          title: 'જવાબનો ડ્રાફ્ટ બનાવો'
        },
        checklist: {
          body: '[goal] ને ક્રમબદ્ધ ચેકલિસ્ટમાં ફેરવો, દરેક વસ્તુ માટે ચકાસણી પગલું સાથે, જેથી પુરાવા વિના કંઈપણ પૂર્ણ તરીકે ચિહ્નિત ન થઈ શકે.',
          title: 'આને ચેકલિસ્ટમાં ફેરવો'
        },
        'meeting-notes': {
          body: 'આ નોંધોને ક્રિયા વસ્તુઓમાં ફેરવો, માલિક અને આગામી પગલું સાથે, પછી શું હજી અનિર્ણિત છે તે યાદીબદ્ધ કરો.',
          title: 'નોંધોને ક્રિયાઓમાં ફેરવો'
        },
        'resume-work': {
          body: 'આ પ્રોજેક્ટની વર્તમાન સ્થિતિ વાંચો અને મને ચોક્કસ કહો કે અમે ક્યાં અટક્યા, શું પુષ્ટિ થયું, અને એકમાત્ર આગામી પગલું શું છે.',
          title: 'જ્યાં અમે અટક્યા ત્યાંથી ફરી શરૂ કરો'
        },
        'find-open-todos': {
          body: 'આ પ્રોજેક્ટમાં TODO, FIXME અને અર્ધ-પૂર્ણ કોડ માર્ગો શોધો, પછી તેમને જોખમ અનુસાર ક્રમબદ્ધ કરો જો તેઓને છોડવામાં આવે.',
          title: 'ખુલ્લા અંત શોધો'
        },
        'recap-session': {
          body: '[topic] પર છેલ્લી સત્રનું પુનરાવર્તન કરો: ડિસ્ક પર શું બદલાયું, શું માત્ર દાવો કરવામાં આવ્યું, અને શું હજી પુરાવાની જરૂર છે.',
          title: 'છેલ્લા સત્રનું પુનરાવર્તન કરો'
        },
        'catch-up-changes': {
          body: 'મને બતાવો કે [date or commit] થી આ રેપોમાં શું બદલાયું છે અને વર્તન બદલાવને રિફેક્ટર અને ફોર્મેટિંગથી અલગ કરો.',
          title: 'બદલાવ સાથે અપડેટ રહો'
        },
        'restore-context': {
          body: 'રિપોઝિટરી અને નોંધોથી [task] માટે મારું સંદર્ભ ફરીથી બનાવો: તે શું કરે છે, કેવી રીતે પરીક્ષણ થાય છે, અને ક્યાં સામાન્ય રીતે તૂટે છે.',
          title: 'મારું સંદર્ભ પુનઃસ્થાપિત કરો'
        },
        'code-review': {
          body: 'વર્તમાન બદલાવની સમીક્ષા કરો રિગ્રેશન, છોડાયેલા એજ કેસ અને ગૂમ થયેલા પરીક્ષણો માટે. ગંભીરતા અનુસાર શોધો રિપોર્ટ કરો, ફાઇલ અને લાઇન સાથે.',
          title: 'કોડ સમીક્ષા'
        },
        'implementation-plan': {
          body: 'કોડ સ્પર્શતા પહેલા ટૂંકી અમલીકરણ યોજના લખો: ફાઇલો, બદલાવનો ક્રમ, જોખમો, અને દરેક પગલું કેવી રીતે ચકાસવામાં આવે છે.',
          title: 'અમલીકરણ યોજના'
        },
        'explain-this': {
          body: 'આ કેવી રીતે કાર્ય કરે છે તે સમજાવો અને મુખ્ય ફાઇલો તરફ સૂચવો: પ્રવેશ બિંદુ, ડેટા પ્રવાહ, અને અસ્પષ્ટ ભાગ.',
          title: 'આ કોડ સમજાવો'
        },
        'write-tests': {
          body: 'આ બદલાવમાં ગૂમ થયેલા પરીક્ષણો લખો, જેમાં સુધારાથી પહેલાં નિષ્ફળ થતું એક પણ હોય. તેમને ચલાવો અને આઉટપુટ બતાવો.',
          title: 'ગૂમ થયેલા પરીક્ષણો લખો'
        },
        'find-bug': {
          body: 'શા માટે [symptom] થાય છે તે શોધો. એક સમયે એક હાઇપોથિસિસ બનાવો, માપ સાથે તેને સાબિત કરો અથવા નાબૂદ કરો, અને ત્યારબાદ જ કોડ બદલો.',
          title: 'બગ શોધો'
        },
        'tighten-diff': {
          body: 'આ બદલાવને સમસ્યા હલ કરતી સૌથી નાની ડિફ સુધી ઘટાડો. તમે શું છોડશો અને કેમ તે યાદીબદ્ધ કરો.',
          title: 'ડિફ નાનું રાખો'
        },
        'scaffold-feature': {
          body: '[feature] ને અંતથી અંત સુધી સ્કેફોલ્ડ કરો: ડેટા મોડેલ, પ્રવેશ બિંદુ, પરીક્ષણો અને દસ્તાવેજ. તમે બનાવેલા દરેક ફાઇલનું નામ આપો.',
          title: 'વિશેષતા સ્કેફોલ્ડ કરો'
        },
        'write-readme': {
          body: 'આ પ્રોજેક્ટ માટે README લખો: તે શું કરે છે, તેને કેવી રીતે ચલાવવું, કેવી રીતે તેની કાર્યક્ષમતા ચકાસવી, અને જાણીતા મર્યાદાઓ.',
          title: 'README લખો'
        },
        'api-endpoint': {
          body: '[resource] માટે એન્ડપોઇન્ટ ઉમેરો: રૂટ, માન્યતા, ભૂલ કેસ અને દરેક કેસ માટે પરીક્ષણ. વર્તમાન પેટર્નનું પાલન કરો.',
          title: 'એન્ડપોઇન્ટ ઉમેરો'
        },
        'ui-component': {
          body: 'વર્તમાન પ્રિમિટિવ્સ સાથે [component] બનાવો: લોડિંગ, ખાલી, ભૂલ અને સંપૂર્ણ સ્થિતિઓ, અને કીબોર્ડ ઍક્સેસ.',
          title: 'UI ઘટક બનાવો'
        },
        'sample-data': {
          body: '[entity] માટે વાસ્તવિક નમૂના ડેટા જનરેટ કરો: 20 પંક્તિઓ જે UI ને સહન કરવાના એજ કેસ દર્શાવે.',
          title: 'નમૂના ડેટા જનરેટ કરો'
        },
        'rename-across': {
          body: 'બધા સ્થળોએ [old name] ને [new name] માં બદલો, પરીક્ષણો, દસ્તાવેજો અને રૂપરેખાંકન સહિત. સંપાદન પહેલાં યાદી બતાવો.',
          title: 'કોડબેઝમાં ફરી નામ આપો'
        },
        'extract-function': {
          body: '[block] ને નામિત ફંક્શનમાં કાઢો અને પરીક્ષણ ઉમેરો. વર્તન સમાન રાખો અને નામ યોગ્ય કેમ છે તે જણાવો.',
          title: 'ફંક્શન કાઢો'
        },
        'migrate-api': {
          body: '[call site] ને [new API] માં સ્થળાંતર કરો. દરેક વર્તન તફાવત યાદીબદ્ધ કરો અને દરેક માટે પરીક્ષણ લખો.',
          title: 'નવી API માં સ્થળાંતર કરો'
        },
        'update-deps': {
          body: '[dependency] ને નવીનતમ સુસંગત આવૃત્તિમાં અપડેટ કરો, ચકાસણીઓ ચલાવો અને જે તૂટ્યું તે ડિફ સાથે રિપોર્ટ કરો.',
          title: 'આશ્રિતતાઓ અપડેટ કરો'
        },
        'format-pass': {
          body: '[path] પર ફોર્મેટર ચલાવો અલગ કમિટ તરીકે જેથી આગળનો વાસ્તવિક ફેરફાર વાંચી શકાય. ડિફ માત્ર ફોર્મેટિંગ છે તે સાબિત કરો.',
          title: 'ફોર્મેટર-માત્ર પાસ'
        },
        'tour-codebase': {
          body: 'આ કોડબેઝનો વાંચન પ્રવાસ આપો: પાંચ ફાઇલો જે વધુ સમજાવે છે, યોગ્ય ક્રમમાં, દરેક માટે એક વાક્ય.',
          title: 'કોડબેઝની મુલાકાત લો'
        },
        'teach-concept': {
          body: '[concept] શીખવો, જે હું [related thing] વિશે જાણું છું તે પરથી, એક ઉદાહરણ અને એક ફંદો સાથે.',
          title: 'મને સંકલ્પ શીખવો'
        },
        'trace-dataflow': {
          body: '[value] ને સિસ્ટમમાં પ્રવેશથી લઈને સંગ્રહ અને પ્રદર્શિત થવા સુધી ટ્રેસ કરો. દરેક હૉપને ફાઇલ અને ફંક્શન દ્વારા નામ આપો.',
          title: 'ડેટા પ્રવાહ ટ્રેસ કરો'
        },
        'quiz-me': {
          body: '[topic] પર મને ક્વિઝ કરો પાંચ પ્રશ્નો સાથે, જે મુશ્કેલ બનતા જાય, પછી હું ચૂકી ગયેલા પ્રશ્નો સમજાવો.',
          title: 'મને ક્વિઝ કરો'
        },
        'reading-list': {
          body: '[topic] પર ટૂંકી વાંચન સૂચિ આપો: પ્રાથમિક સ્ત્રોતો પહેલા, દરેક માટે શું જવાબ આપે છે અને શું નથી આપે તે.',
          title: 'વાંચન સૂચિ તૈયાર કરો'
        },
        'profile-hotpath': {
          body: '[path or function] પ્રોફાઇલ કરો અને ટોચના ત્રણ ખર્ચને સંખ્યાઓ સાથે નામ આપો. માપન પુનરાવર્તિત થાય ત્યાં સુધી કંઈ બદલશો નહીં.',
          title: 'હોટ પાથ પ્રોફાઇલ કરો'
        },
        'reduce-tokens': {
          body: '[prompt or request] નો ટોકન ખર્ચ અડધો કરો, જવાબ બદલતા ભાગો ગુમાવ્યા વગર. પહેલા અને પછી બતાવો.',
          title: 'ટોકન ખર્ચ ઘટાડો'
        },
        'cache-plan': {
          body: '[call] માટે કેશ ડિઝાઇન કરો: કી, અવૈધિકરણ, જૂની થવાની જોખમ અને પરીક્ષણ જે સાબિત કરે કે જૂનો વાંચન થઈ શકતો નથી.',
          title: 'કેડ cache ઉમેરો'
        },
        'query-tuning': {
          body: 'પ્રશ્ન [query] ઝડપી બનાવો અને તેના પહેલા અને પછીનો યોજન દર્શાવો. જો યોજન બદલ નહોં, તો તેની માહિતી દો અને બંધ કરો.',
          title: 'પ્રશ્ન સુધારો'
        },
        'bundle-size': {
          body: '[bundle] ઝૂંક વધારીના કારણ સમજો અને તેને વ્યવહાર બદલે ઉમેરો. કદરનો ફેરફાર દર્શાવો.',
          title: 'બંડલ સકોર કરો'
        },
        'set-tone': {
          body: 'આપણે હેતુે રહેતો, [tone, ઉદાહરણ તરીકે વેગી અને ટૂંક]માં જવાબ આપો. કોડ અને કમિટ્સ અંગ્રેજીમાં રાખો.',
          title: 'ટોન સેટ કરો'
        },
        'set-format': {
          body: 'જવાબ પરિણામે શરૂ કરો, પછી મોટાથી મોટા three સહાયક લાઈન. કોઈ વેડિયા, કોઈ સમારણ નથી.',
          title: 'જવાબનું રૂપ સેટ કરો'
        },
        'define-boundaries': {
          body: 'આ પ્રોજેક્ટ માટે આંકડા રાખો: હંમેશા [આ કરો], કદાચ [આ ન કરો]. ફરીથી પૂછા વગર તેમને લાગુ કરો.',
          title: 'દો અને નો દો.define'
        },
        'remember-context': {
          body: 'આંકડા ક્ષેત્રમાં સંગ્રહ કરો: [પ્રકાર]. ભવિષ્ય સેશન્સમાં પૂછા વગર તેનો ઉપયોગ કરો.',
          title: 'આંકડા ક્ષેત્રને યાદ રાખો'
        },
        'explain-my-style': {
          body: 'મારા પૂર્ણ પાછળના સંદેશો વાંચો અને મારી કાર્યશૈલી પાંચ બિંદુઓમાં વર્ણન કરો, પછી તેને ફિટ કરવા માટે મને શું બદલવું જોયએ તે મને કહો.',
          title: 'મારી શૈલી વાંચો'
        },
        'release-checklist': {
          body: '[વર્જન] માટે રિલીઝ ચેકલિસ્ટ લખો: શું વેરિફાયડ, શું શિપ્સ, શું અનોન્સ અને રોલબેક ટ્રiggers.',
          title: 'રિલીઝ ચેકલિસ્ટ'
        },
        'migration-plan': {
          body: '[change] માટે મિગ્રેશન પ્લાન લખો: કદમોનું ક્રમ, શું બે વખત ચલે છે સુરક્ષિત રીતે, અને કેવી રીતે દરેક સ્ટેજની વેરિફાયડ કરો.',
          title: 'મિગ્રેશન પ્લાન'
        },
        'test-plan': {
          body: '[ફીચર] માટે ટેસ્ટ પ્લાન લખો: મહત્વપૂર્ણ કેસ, એક-એક ટેસ્ટ, અને જે ટેસ્ટ તમે પ્રથમ લખશો.',
          title: 'ટેસ્ટ પ્લાન'
        },
        'risk-register': {
          body: '[પ્લાન]ના જોરिमોને યાદો, લાયકતા અને અસર સાથે લિસ્ટ કરો, અને દરેક માટે સૌથી સરળ પ્રથમ સિગ્નલ.',
          title: 'રિજISTER રિજISTER'
        },
        'rollback-plan': {
          body: '[change] માટે રોલબેક પ્લાન લખો: પૂર્ણ પાછળના સચેત પાછા કદમ, જે ડેટા સંગ્રહિત રાખવી જોઈએ, અને રોલબેક કામ કરવા દર્શાવવા માટે કેવી રીતે પ્રૂફ કરો.',
          title: 'રોલબેક પ્લાન'
        },
        'debug-repro': {
          body: '[bug] નું સૌથી નાનું પુનરાવર્તન બનાવો અને તે નિષ્ફળ થતું બતાવો. પુનરાવર્તન વિશ્વસનીય બને ત્યાર સુધી કોઈ સુધારો નહીં.',
          title: 'પુનરાવર્તન બનાવો'
        },
        'read-stacktrace': {
          body: 'આ સ્ટેક ટ્રેસ વાંચો, અમારા પાસેનું પ્રથમ ફ્રેમ નામ આપો, અને ત્યારે કોડ કેવી સ્થિતિમાં હતો તે કહો.',
          title: 'સ્ટેક ટ્રેસ વાંચો'
        },
        'flaky-test': {
          body: '[test] અસ્થિર કેમ છે તે શોધો: સમય, શેર કરેલી સ્થિતિ કે વાતાવરણ? પુરાવા અહેવાલ કરો, પછી કારણ સુધારો.',
          title: 'અસ્થિર ટેસ્ટને કાબૂમાં લો'
        },
        'env-diff': {
          body: '[thing] જ્યાં કામ કરે છે તે વાતાવરણની તે જ્યાં તે નિષ્ફળ થાય છે તે વાતાવરણ સાથે સરખામણી કરો: વર્ઝન, પાથ, એન્વ વેરિએબલ, પરવાનગીઓ.',
          title: 'વાતાવરણની સરખામણી કરો'
        },
        'recover-state': {
          body: 'આ સ્થિતિ તૂટેલી છે: [symptom]. શું હજી અખંડિત છે તે નક્કી કરો, તેનો બેકઅપ લો, પછી એક એક ચકાસી શકાય તેવા પગલાં સાથે સુધારો.',
          title: 'તૂટેલી સ્થિતિને પુનઃસ્થાપિત કરો'
        }
      }
    }
  },
  statusStack: {
    agents: 'એજન્ટ્સ',
    running: 'ચાલી રહ્યું છે',
    stop: 'અટકાવો',
    dismiss: 'હટાવો',
    coding: {
      title: 'વર્કિંગ ટ્રી',
      noBranch: 'કોઈ બ્રાન્ચ નથી',
      detached: 'ડિટેચ્ડ',
      clean: 'સ્વચ્છ',
      review: 'સમીક્ષા',
      close: 'બંધ કરો',
      openChanges: 'ફેરફારો ખોલો',
      openFile: 'ફાઇલ ખોલો',
      stage: 'સ્ટેજ કરો',
      unstage: 'અનસ્ટેજ કરો',
      stageAll: 'બધું સ્ટેજ કરો',
      viewAsTree: 'ટ્રી તરીકે જુઓ',
      viewAsList: 'સૂચિ તરીકે જુઓ',
      revert: 'પાછું ફેરવો',
      revertAll: 'બધું પાછું ફેરવો',
      revertConfirm:
        'આ ફાઇલના ફેરફારો કાઢી નાખો અને તેને કમિટ કરેલી સ્થિતિમાં પુનઃસ્થાપિત કરો? આ પાછું ફેરવી શકાશે નહીં.',
      revertAllConfirm:
        'દરેક ફેરફાર કાઢી નાખો અને ફાઇલોને કમિટ કરેલી સ્થિતિમાં પુનઃસ્થાપિત કરો? આ પાછું ફેરવી શકાશે નહીં.',
      staged: 'સ્ટેજ કરેલું',
      noChanges: 'કોઈ ફેરફાર નથી',
      notRepo: 'git રિપોઝિટરી નથી',
      noDiff: 'બતાવવા માટે કોઈ ડિફ નથી',
      scopeUncommitted: 'કમિટ ન કરેલું',
      scopeBranch: 'બ્રાન્ચ',
      scopeLastTurn: 'છેલ્લું ટર્ન',
      commit: 'કમિટ',
      commitAndPush: 'કમિટ અને પુશ',
      generateCommitMessage: 'કમિટ સંદેશ જનરેટ કરો',
      stopGenerating: 'જનરેટ કરવાનું બંધ કરો',
      createPr: 'PR બનાવો',
      openPr: 'PR ખોલો',
      ghMissing: 'PR ખોલવા GitHub CLI (gh) ઇન્સ્ટોલ કરો અને સાઇન ઇન કરો',
      agentShip: 'OpenAmer ને PR ખોલવા કહો',
      agentShipPrompt:
        'વર્તમાન ફેરફારોની સમીક્ષા કરો, સ્પષ્ટ conventional-commit સંદેશ સાથે તેમને કમિટ કરો, બ્રાન્ચ પુશ કરો અને પુલ રિક્વેસ્ટ ખોલો.',
      newBranch: 'નવી બ્રાન્ચ',
      worktrees: 'વર્કટ્રીસ',
      changed: count => `${count} બદલાયું`,
      ahead: count => `${count} આગળ`,
      behind: count => `${count} પાછળ`,
      commitPlaceholder: 'સંદેશ (કમીટ કરવા માટે ⌘↵)',
      branchOffFrom: base => `${base} પરથી નવી બ્રાન્ચ`,
      switchTo: branch => `${branch} પર સ્વિચ કરો`,
      switchFailed: branch => `${branch} પર સ્વિચ કરી શકાયું નથી`
    },
    background: count => `${count} પૃષ્ઠભૂમિ`,
    subagents: count => `${count} સબએજન્ટ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `કાર્યો ${done}/${total}`,
    exit: code => `બહાર નીકળો ${code}`
  },
  updates: {
    stages: {
      idle: 'તૈયાર થઈ રહ્યું છે…',
      prepare: 'તૈયાર થઈ રહ્યું છે…',
      fetch: 'ડાઉનલોડ થઈ રહ્યું છે…',
      pull: 'લગભગ પૂર્ણ…',
      pydeps: 'પૂર્ણ થઈ રહ્યું છે…',
      update: 'OpenAmer અપડેટ થઈ રહ્યું છે…',
      rebuild: 'ડેસ્કટોપ એપ ફરી બનાવી રહ્યું છે…',
      restart: 'OpenAmer ફરી શરૂ થઈ રહ્યું છે…',
      done: 'અપડેટ પૂર્ણ',
      manual: 'તમારા ટર્મિનલમાંથી અપડેટ કરો',
      guiSkew: 'ડેસ્કટોપ એપ અપડેટ કરો',
      error: 'અપડેટ થોભાવ્યું'
    },
    checking: 'અપડેટ શોધી રહ્યું છે…',
    checkFailedTitle: 'અપડેટ તપાસી શકાયું નહીં',
    tryAgain: 'ફરી પ્રયાસ કરો',
    notAvailableTitle: 'અપડેટ ઉપલબ્ધ નથી',
    unsupportedMessage: 'OpenAmer નું આ સંસ્કરણ એપની અંદરથી જાતે અપડેટ થઈ શકતું નથી.',
    connectionRetry: 'તમારું કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
    latestBody: 'તમે નવીનતમ સંસ્કરણ ચલાવી રહ્યા છો.',
    latestBodyBackend: 'બેકએન્ડ નવીનતમ સંસ્કરણ ચલાવી રહ્યું છે.',
    allSetTitle: 'બધું તૈયાર છે',
    availableTitle: 'નવું અપડેટ ઉપલબ્ધ છે',
    availableBody: 'OpenAmer નું નવું વર્ઝન ઇન્સ્ટોલ કરવા માટે તૈયાર છે.',
    availableTitleBackend: 'બેકએન્ડ અપડેટ ઉપલબ્ધ છે',
    availableBodyBackend: 'કનેક્ટેડ OpenAmer બેકએન્ડનું નવું વર્ઝન ઇન્સ્ટોલ કરવા માટે તૈયાર છે.',
    availableBodyNoChangelog: 'નવું વર્ઝન તૈયાર છે. આ ઇન્સ્ટોલ પ્રકાર માટે રિલીઝ નોટ્સ ઉપલબ્ધ નથી.',
    updateNow: 'હમણાં અપડેટ કરો',
    maybeLater: 'કદાચ પછી',
    moreChanges: count => `+ ${count} વધુ ફેરફાર ${count === 1 ? '' : 's'} સમાવેશ.`,
    manualTitle: 'તમારા ટર્મિનલમાંથી અપડેટ કરો',
    manualBody:
      'તમે કમાન્ડ લાઇન દ્વારા OpenAmer ઇન્સ્ટોલ કર્યું છે, તેથી અપડેટ્સ ત્યાં પણ ચાલશે. તમારા ટર્મિનલમાં આ પેસ્ટ કરો:',
    manualPickedUp: 'તમે જ્યારે આગલી વખતે OpenAmer લોન્ચ કરશો ત્યારે તે નવું વર્ઝન લઈ લેશે.',
    guiSkewTitle: 'ડેસ્કટોપ એપ અપડેટ કરો',
    guiSkewBody:
      'બેકએન્ડ અપડેટ કરવામાં આવ્યું હતું, પરંતુ આ ડેસ્કટોપ એપ પેકેજ બદલાયું નથી. તેને મેચ કરવા માટે OpenAmer ડેસ્કટોપ એપ (તમારું AppImage / .deb / .rpm) અપડેટ અથવા ફરીથી ઇન્સ્ટોલ કરો.',
    copy: 'કોપી કરો',
    copied: 'કોપી કર્યું',
    done: 'પૂર્ણ',
    applyingBody:
      'OpenAmer અપડેટર તેની પોતાની વિન્ડોમાં કાર્ય કરશે અને પૂર્ણ થયા પછી આપમેળે OpenAmer ફરીથી ખોલશે. કૃપા કરીને અપડેટ થતી વખતે જાતે OpenAmer ફરીથી ન ખોલશો.',
    applyingBodyBackend:
      'રિમોટ બેકએન્ડ અપડેટ લાગુ કરી રહ્યું છે અને રીસ્ટાર્ટ થશે. જ્યારે તે પાછું આવશે ત્યારે OpenAmer આપમેળે ફરીથી કનેક્ટ થશે.',
    applyingClose: 'અપડેટ ચાલતી વખતે આ વિન્ડો બંધ થઈ જશે, પછી OpenAmer આપમેળે ફરીથી ખુલશે.',
    errorTitle: 'અપડેટ પૂર્ણ થયું નથી',
    errorBody: 'ચિંતા કરશો નહીં — કંઈપણ ખોયું નથી. તમે હવે ફરી પ્રયાસ કરી શકો છો.',
    notNow: 'અત્યારે નહીં',
    applyStatus: {
      preparing: 'બેકએન્ડ અપડેટ થઈ રહ્યું છે...',
      pulling: 'બેકએન્ડ અપડેટિંગ...',
      restarting: 'અપડેટ લોડ કરવા માટે બેકએન્ડ રીસ્ટાર્ટ થઈ રહ્યું છે...',
      notAvailable: 'આ બેકએન્ડ માટે અપડેટ ઉપલબ્ધ નથી.',
      failed: 'બેકએન્ડ અપડેટ નિષ્ફળ ગયું.',
      noReturn: 'બેકએન્ડ ઓનલાઇન પાછું આવ્યું નથી. અપડેટ પૂર્ણ થયું ન હોઈ શકે — બેકએન્ડ હોસ્ટ તપાસો.'
    },
    appErrors: {
      updateLocked:
        'અપડેટ રદ કરવામાં આવ્યું: બીજી OpenAmer વિન્ડો અથવા ટર્મિનલમાં ચાલતું openamer આ ઇન્સ્ટોલને ખુલ્લું રાખી રહ્યું છે. તેને બંધ કરો અને ફરી પ્રયાસ કરો.',
      updateFailed: 'અપડેટ પૂર્ણ થયું નથી. ચિંતા કરશો નહીં — કંઈપણ ખોયું નથી. તમે હવે ફરી પ્રયાસ કરી શકો છો.'
    }
  },
  assistant: {
    tool: {
      titles: {
        clarify: {
          pending: 'પ્રશ્ન પૂછવો',
          pendingAction: 'પૂછવું',
          done: 'પ્રશ્ન પૂછ્યો'
        },
        cronjob: {
          done: 'ક્રોન જોબ',
          pending: 'ક્રોન જોબ શેડ્યુલ કરવી',
          pendingAction: 'શેડ્યુલ કરવું'
        },
        edit_file: {
          done: 'ફાઇલ સંપાદિત કરી',
          pending: 'ફાઇલ સંપાદિત કરવી',
          pendingAction: 'સંપાદિત કરવું'
        },
        execute_code: {
          done: 'કોડ ચલાવ્યો',
          pending: 'સ્ક્રિપ્ટિંગ',
          pendingAction: 'સ્ક્રિપ્ટિંગ'
        },
        image_generate: {
          done: 'ઇમેજ જનરેટ કરી',
          pending: 'ઇમેજ જનરેટ કરવી',
          pendingAction: 'જનરેટ કરવું'
        },
        list_files: {
          done: 'ફાઇલોની યાદી બનાવી',
          pending: 'ફાઇલોની યાદી બનાવવી',
          pendingAction: 'યાદી બનાવવી'
        },
        patch: {
          done: 'ફાઇલ પેચ કરી',
          pending: 'ફાઇલ પેચ કરવી',
          pendingAction: 'પેચ કરવું'
        },
        read_file: {
          done: 'ફાઇલ વાંચી',
          pending: 'ફાઇલ વાંચવી',
          pendingAction: 'વાંચવું'
        },
        search_files: {
          done: 'ફાઇલોમાં શોધ્યું',
          pending: 'ફાઇલોમાં શોધવું',
          pendingAction: 'શોધવું'
        },
        session_search_recall: {
          done: 'સેશન ઇતિહાસ શોધ્યો',
          pending: 'સેશન ઇતિહાસ શોધવો',
          pendingAction: 'શોધવું'
        },
        terminal: {
          done: 'કમાન્ડ ચલાવ્યો',
          pending: 'કમાન્ડ ચલાવવો',
          pendingAction: 'ચલાવવું'
        },
        todo: {
          done: 'ટૂડો અપડેટ કર્યા',
          pending: 'ટૂડો અપડેટ કરવા',
          pendingAction: 'અપડેટ કરવું'
        },
        vision_analyze: {
          done: 'ઇમેજનું વિશ્લેષણ કર્યું',
          pending: 'ઇમેજનું વિશ્લેષણ કરવું',
          pendingAction: 'વિશ્લેષણ કરવું'
        },
        web_extract: {
          done: 'વેબપેજ વાંચ્યું',
          pending: 'વેબપેજ વાંચવું',
          pendingAction: 'વાંચી રહ્યું છે'
        },
        browser_click: {
          done: 'પૃષ્ઠ ઘટક પર ક્લિક કર્યું',
          pending: 'પૃષ્ઠ ઘટક પર ક્લિક કરી રહ્યું છે',
          pendingAction: 'ક્લિક કરી રહ્યું છે'
        },
        browser_fill: {
          done: 'ફોર્મ ફીલ્ડ ભર્યું',
          pending: 'ફોર્મ ફીલ્ડ ભરી રહ્યું છે',
          pendingAction: 'ભરી રહ્યું છે'
        },
        browser_navigate: {
          done: 'પૃષ્ઠ ખોલ્યું',
          pending: 'પૃષ્ઠ ખોલી રહ્યું છે',
          pendingAction: 'ખોલી રહ્યું છે'
        },
        browser_snapshot: {
          done: 'પૃષ્ઠ સ્નેપશોટ કેપ્ચર કર્યો',
          pending: 'પૃષ્ઠ સ્નેપશોટ કેપ્ચર કરી રહ્યું છે',
          pendingAction: 'કેપ્ચર કરી રહ્યું છે'
        },
        browser_take_screenshot: {
          done: 'સ્ક્રીનશોટ કેપ્ચર કર્યો',
          pending: 'સ્ક્રીનશોટ કેપ્ચર કરી રહ્યું છે',
          pendingAction: 'કેપ્ચર કરી રહ્યું છે'
        },
        browser_type: {
          done: 'પૃષ્ઠ પર લખ્યું',
          pending: 'પૃષ્ઠ પર લખી રહ્યું છે',
          pendingAction: 'લખી રહ્યું છે'
        },
        web_search: {
          done: 'વેબ પર શોધ્યું',
          pending: 'વેબ પર શોધી રહ્યું છે',
          pendingAction: 'શોધી રહ્યું છે'
        },
        write_file: {
          done: 'ફાઇલ સંપાદિત કરી',
          pending: 'ફાઇલ સંપાદિત કરી રહ્યું છે',
          pendingAction: 'સંપાદિત કરી રહ્યું છે'
        }
      },
      code: 'કોડ',
      copyCode: 'કોડ કૉપી કરો',
      renderingImage: 'છબી રેન્ડર થઈ રહી છે',
      copyOutput: 'આઉટપુટ કૉપી કરો',
      copyCommand: 'આદેશ કૉપી કરો',
      copyContent: 'સામગ્રી કૉપી કરો',
      copyUrl: 'URL કૉપી કરો',
      copyResults: 'પરિણામો કૉપી કરો',
      copyQuery: 'ક્વેરી કૉપી કરો',
      copyFile: 'ફાઇલ કૉપી કરો',
      copyPath: 'પાથ કૉપી કરો',
      outputAlt: 'સાધન આઉટપુટ',
      rawResponse: 'કાચો પ્રતિસાદ',
      copyActivity: 'પ્રવૃત્તિ કૉપી કરો',
      recoveredOne: '1 નિષ્ફળ પગલા પછી પુનઃપ્રાપ્ત થયું',
      recoveredMany: count => `${count} નિષ્ફળ પગલાં પછી પુનઃપ્રાપ્ત થયું`,
      failedOne: '1 પગલું નિષ્ફળ',
      failedMany: count => `${count} પગલાં નિષ્ફળ`,
      statusRunning: 'ચાલી રહ્યું છે',
      statusError: 'ભૂલ',
      statusRecovered: 'પુનઃપ્રાપ્ત',
      statusDone: 'પૂર્ણ',
      actions: {
        read: 'વાંચો',
        reading: 'વાંચી રહ્યું છે',
        opened: 'ખોલ્યું',
        opening: 'ખોલી રહ્યું છે',
        failedToOpen: 'ખોલવામાં નિષ્ફળ',
        searched: 'શોધ્યું',
        searching: 'શોધી રહ્યું છે',
        ran: 'ચલાવ્યું',
        running: 'ચાલી રહ્યું છે',
        ranCode: 'કોડ ચલાવ્યો',
        runningCode: 'સ્ક્રિપ્ટિંગ'
      },
      prefixes: {
        browser: 'બ્રાઉઝર',
        web: 'વેબ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ચાલી રહ્યું છે`,
        runningTool: action => `${action.toLowerCase()} ચાલી રહ્યું છે`
      }
    },
    thread: {
      restorePrevious: 'અગાઉનું ચેકપોઇન્ટ પુનઃસ્થાપિત કરો',
      restoreCheckpoint: 'ચેકપોઇન્ટ પુનઃસ્થાપિત કરો',
      restoreFromHere: 'ચેકપોઇન્ટ પુનઃસ્થાપિત કરો — આ પ્રોમ્પ્ટથી ફરી ચલાવો',
      restoreTitle: 'આ ચેકપોઇન્ટ પર પુનઃસ્થાપિત કરવું?',
      restoreBody: 'આ પ્રોમ્પ્ટ પછીનું બધું વાર્તાલાપમાંથી દૂર થશે, અને પ્રોમ્પ્ટ અહીંથી ફરી ચાલશે.',
      restoreConfirm: 'પુનઃસ્થાપિત કરો અને ફરી ચલાવો',
      restoreNext: 'આગળનું ચેકપોઇન્ટ પુનઃસ્થાપિત કરો',
      goForward: 'આગળ વધો',
      sendEdited: 'સંપાદિત સંદેશ મોકલો',
      attachingFile: 'જોડી રહ્યાં છે…',
      loadingSession: 'સત્ર લોડ થઈ રહ્યું છે',
      showEarlier: 'અગાઉના સંદેશા બતાવો',
      loadingResponse: 'OpenAmer પ્રતિસાદ લોડ કરી રહ્યું છે',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'વિચારી રહ્યું છે',
      today: time => `આજે, ${time}`,
      yesterday: time => `ગઈકાલે, ${time}`,
      copy: 'કૉપી કરો',
      refresh: 'રીફ્રેશ કરો',
      moreActions: 'વધુ ક્રિયાઓ',
      branchNewChat: 'નવી ચેટમાં શાખા',
      dismissError: 'ભૂલ કાઢી નાખો',
      readAloudFailed: 'મોટેથી વાંચન નિષ્ફળ ગયું',
      preparingAudio: 'ઓડિયો તૈયાર થઈ રહ્યો છે...',
      stopReading: 'વાંચવાનું બંધ કરો',
      readAloud: 'મોટેથી વાંચો',
      editMessage: 'સંદેશ સંપાદિત કરો',
      expandMessage: 'સંદેશ વિસ્તૃત કરો',
      scrollToBottom: 'નીચે સ્ક્રોલ કરો',
      stop: 'બંધ કરો'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ગેટવે જોડાયેલો નથી',
      sendFailed: 'મંજૂરી પ્રતિસાદ મોકલી શકાયો નહીં',
      run: 'ચલાવો',
      command: 'આદેશ',
      moreOptions: 'વધુ મંજૂરી વિકલ્પો',
      allowSession: 'આ સેશનને મંજૂરી આપો',
      alwaysAllowMenu: 'હંમેશાં મંજૂરી આપો…',
      jumpToApproval: 'મંજૂરી જરૂરી',
      reject: 'નકારો',
      alwaysTitle: 'આ આદેશને હંમેશાં મંજૂરી આપવી?',
      alwaysAllow: 'હંમેશાં મંજૂરી આપો',
      alwaysDescription: pattern =>
        `આ “${pattern}” પેટર્નને તમારી કાયમી અનુમતિ સૂચિ (~/.openamer/config.yaml)માં ઉમેરે છે. OpenAmer આવા આદેશો માટે ફરી પૂછશે નહીં — આ સેશનમાં કે ભવિષ્યના કોઈપણ સેશનમાં.`
    },
    clarify: {
      notReady: 'સ્પષ્ટતા વિનંતી હજી તૈયાર નથી',
      gatewayDisconnected: 'OpenAmer ગેટવે જોડાયેલો નથી',
      sendFailed: 'સ્પષ્ટતા પ્રતિસાદ મોકલી શકાયો નહીં',
      loadingQuestion: 'પ્રશ્ન લોડ થઈ રહ્યો છે…',
      other: 'અન્ય (તમારો જવાબ લખો)',
      placeholder: 'તમારો જવાબ લખો…',
      skip: 'છોડો',
      skipped: 'છોડી દીધું',
      continueLabel: 'ચાલુ રાખો',
      lateAnswerTip: 'આ જવાબને ફોલો-અપ સંદેશ તરીકે ડ્રાફ્ટ કરો',
      lateAnswerHint: 'આ પ્રોમ્પ્ટ હવે પ્રતીક્ષા કરતો નથી. તેને ફોલો-અપ સંદેશ તરીકે ડ્રાફ્ટ કરવા વિકલ્પ પસંદ કરો.',
      lateAnswer: (question, choice) => `પ્રતિ: "${question}" — મારો જવાબ: ${choice}`
    }
  },
  common: {
    apply: 'લાગુ કરો',
    back: 'પાછળ',
    save: 'સાચવો',
    saving: 'સાચવી રહ્યું છે…',
    cancel: 'રદ કરો',
    change: 'બદલો',
    choose: 'પસંદ કરો',
    clear: 'સાફ કરો',
    close: 'બંધ કરો',
    collapse: 'સંકુચિત કરો',
    confirm: 'પુષ્ટિ કરો',
    connect: 'કનેક્ટ કરો',
    connecting: 'કનેક્ટ થઈ રહ્યું છે',
    continue: 'ચાલુ રાખો',
    copied: 'કૉપી થયું',
    copy: 'કૉપી કરો',
    copyFailed: 'કૉપી નિષ્ફળ',
    delete: 'કાઢી નાખો',
    docs: 'દસ્તાવેજો',
    done: 'થઈ ગયું',
    error: 'ભૂલ',
    expand: 'વિસ્તૃત કરો',
    failed: 'નિષ્ફળ',
    formatJson: 'JSON ફોર્મેટ કરો',
    free: 'ફ્રી',
    loading: 'લોડ થઈ રહ્યું છે…',
    notSet: 'સેટ નથી',
    refresh: 'રિફ્રેશ કરો',
    remove: 'દૂર કરો',
    replace: 'બદલી નાખો',
    retry: 'ફરી પ્રયાસ કરો',
    run: 'ચલાવો',
    send: 'મોકલો',
    set: 'સેટ કરો',
    skip: 'છોડો',
    update: 'અપડેટ કરો',
    on: 'ચાલુ',
    off: 'બંધ',
    tryHint: term => `“${term}” અજમાવો`
  },
  fileMenu: {
    revealFinder: 'Finder માં દેખાડો',
    revealExplorer: 'File Explorer માં દેખાડો',
    revealFileManager: 'સમાવતું ફોલ્ડર ખોલો',
    revealInSidebar: 'ફાઇલટ્રીમાં બતાવો',
    copyPath: 'પાથ કૉપી કરો',
    copyRelativePath: 'સંબંધિત પાથ કૉપી કરો',
    rename: 'નામ બદલો…',
    delete: 'કાઢી નાખો',
    renameTitle: 'નામ બદલો',
    renameLabel: 'નવું નામ',
    deleteBody: 'તેને ટ્રેશમાં ખસેડવામાં આવશે — તમે ત્યાંથી તેને પુનઃસ્થાપિત કરી શકો છો.',
    pathCopied: 'પાથ કૉપી થયો',
    deleteTitle: name => `${name} ડિલીટ કરો?`
  },
  boot: {
    ready: 'OpenAmer ડેસ્કટોપ તૈયાર છે',
    steps: {
      connectingGateway: 'લાઇવ ડેસ્કટોપ ગેટવે સાથે કનેક્ટ થઈ રહ્યું છે',
      loadingSettings: 'OpenAmer સેટિંગ્સ લોડ થઈ રહી છે',
      loadingSessions: 'તાજેતરના સેશન્સ લોડ થઈ રહ્યા છે',
      startingDesktopConnection: 'ડેસ્કટોપ કનેક્શન શરૂ થઈ રહ્યું છે',
      startingOpenAmerDesktop: 'OpenAmer ડેસ્કટોપ શરૂ થઈ રહ્યું છે…'
    },
    errors: {
      backgroundExited: 'OpenAmer બેકગ્રાઉન્ડ પ્રોસેસ બંધ થઈ ગઈ.',
      backgroundExitedDuringStartup: 'સ્ટાર્ટઅપ દરમિયાન OpenAmer બેકગ્રાઉન્ડ પ્રોસેસ બંધ થઈ ગઈ.',
      backendStopped: 'બેકએન્ડ બંધ થયું',
      desktopBootFailed: 'ડેસ્કટોપ બૂટ નિષ્ફળ થયું',
      gatewayConnectionLost: 'ગેટવે સાથેનું કનેક્શન ગુમ થયું',
      gatewaySignInRequired: 'ગેટવેમાં સાઇન-ઇન જરૂરી છે',
      ipcBridgeUnavailable: 'ડેસ્કટોપ IPC બ્રિજ ઉપલબ્ધ નથી.'
    },
    failure: {
      title: 'OpenAmer શરૂ થઈ શક્યું નથી',
      description:
        'બેકગ્રાઉન્ડ ગેટવે શરૂ થયું નથી. નીચેનામાંથી કોઈ એક રિકવરી સ્ટેપ અજમાવો. અહીં કંઈ પણ તમારી ચેટ્સ કે સેટિંગ્સ કાઢી નાખતું નથી.',
      remoteTitle: 'રિમોટ ગેટવેમાં સાઇન-ઇન જરૂરી છે',
      remoteDescription:
        'તમારું રિમોટ ગેટવે સેશન સમાપ્ત થઈ ગયું છે. ફરીથી કનેક્ટ થવા માટે ફરી સાઇન ઇન કરો. અહીં કંઈ પણ તમારી ચેટ્સ કે સેટિંગ્સ કાઢી નાખતું નથી.',
      retry: 'ફરી પ્રયાસ કરો',
      repairInstall: 'ઇન્સ્ટોલ સુધારો',
      useLocalGateway: 'સ્થાનિક ગેટવે વાપરો',
      gatewaySettings: 'ગેટવે સેટિંગ્સ',
      back: 'પાછળ',
      openLogs: 'લોગ ખોલો',
      repairHint: 'રિપેર ઇન્સ્ટોલરને ફરી ચલાવે છે અને નવા મશીન પર થોડી મિનિટો લઈ શકે છે.',
      signOutAndSignIn: 'સાઇન આઉટ અને સાઇન ઇન',
      remoteFailureHint: 'ગેટવે સેટિંગ્સમાં ગેટવે URL અને સાઇન-ઇન તપાસો, અથવા સ્થાનિક ગેટવે પર સ્વિચ કરો.',
      hideRecentLogs: 'તાજેતરના લોગ છુપાવો',
      showRecentLogs: 'તાજેતરના લોગ બતાવો',
      signedInTitle: 'સાઇન ઇન થયું છે',
      signedInMessage: 'રિમોટ ગેટવે સાથે ફરીથી કનેક્ટ થઈ રહ્યું છે…',
      signInIncompleteTitle: 'સાઇન-ઇન અપૂર્ણ',
      signInIncompleteMessage: 'પ્રમાણીકરણ પૂરું થાય તે પહેલાં લોગિન વિન્ડો બંધ થઈ ગઈ.',
      signInFailed: 'સાઇન-ઇન નિષ્ફળ',
      signInToRemoteGateway: 'રિમોટ ગેટવેમાં સાઇન ઇન કરો',
      identityProvider: 'તમારો ઓળખ પ્રદાતા',
      remoteSignInHint: signInLabel =>
        `સેવ કરેલા રિમોટ બ્રાઉઝર સેશનમાંથી સાઇન આઉટ કરે છે, પછી ${signInLabel} ખોલે છે. બંડલ કરેલા બેકએન્ડ પર સ્વિચ કરવા માટે લોકલ ગેટવેનો ઉપયોગ કરો.`,
      signInWithProvider: provider => `${provider} સાથે સાઇન ઇન કરો`
    },
    desktopBootFailedWithMessage: message => `ડેસ્કટોપ બૂટ નિષ્ફળ રહ્યું: ${message}`
  },
  notifications: {
    region: 'સૂચનાઓ',
    hide: 'છુપાવો',
    show: 'બતાવો',
    clearAll: 'બધું સાફ કરો',
    dismiss: 'સૂચના બંધ કરો',
    details: 'વિગતો',
    copyDetail: 'વિગત કૉપી કરો',
    copyDetailFailed: 'સૂચનાની વિગત કૉપી કરી શકાઈ નહીં',
    backendOutOfDateTitle: 'બેકએન્ડ જૂનું છે',
    backendOutOfDateMessage:
      'તમારું OpenAmer બેકએન્ડ આ ડેસ્કટોપ બિલ્ડ કરતાં જૂનું છે અને યોગ્ય રીતે કામ ન કરી શકે. તેમને સુસંગત કરવા અપડેટ કરો.',
    installMethodUnsupportedTitle: 'અસમર્થિત ઇન્સ્ટોલ પદ્ધતિ',
    updateOpenAmer: 'OpenAmer અપડેટ કરો',
    updateReadyTitle: 'અપડેટ તૈયાર છે',
    seeWhatsNew: 'નવું શું છે જુઓ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT માટે ELEVENLABS_API_KEY જરૂરી છે.',
      elevenLabsRejectedKey: 'ElevenLabs એ API કી નકારી (401).',
      gatewayAuthFailed: 'ગેટવે પ્રમાણીકરણ નિષ્ફળ — તમારી API_SERVER_KEY તપાસો.',
      methodNotAllowed:
        'ડેસ્કટોપ બેકએન્ડે તે વિનંતી નકારી (405 Method Not Allowed). OpenAmer Desktop ફરી શરૂ કરવાનો પ્રયાસ કરો.',
      microphonePermission: 'માઇક્રોફોન પરવાનગી નકારવામાં આવી.',
      openaiRejectedApiKey: 'OpenAI એ API કી નકારી.',
      openaiTtsNeedsKey: 'OpenAI TTS માટે VOICE_TOOLS_OPENAI_KEY અથવા OPENAI_API_KEY જરૂરી છે.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI એ API કી નકારી કાઢી (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'વોઇસ મોડ વાપરવા માટે સ્પીચ-ટુ-ટેક્સ્ટ ગોઠવો.',
      couldNotStartSession: 'વોઇસ સેશન શરૂ કરી શકાયું નહીં',
      microphoneAccessDenied: 'માઇક્રોફોન ઍક્સેસ નકારવામાં આવી.',
      microphoneConstraintsUnsupported: 'આ ઉપકરણ માઇક્રોફોન મર્યાદાઓને સપોર્ટ કરતું નથી.',
      microphoneFailed: 'માઇક્રોફોન નિષ્ફળ',
      microphoneInUse: 'માઇક્રોફોન અન્ય ઍપ દ્વારા પહેલેથી વપરાય છે.',
      microphonePermissionDenied: 'માઇક્રોફોન પરવાનગી નકારવામાં આવી.',
      microphoneStartFailed: 'માઇક્રોફોન રેકોર્ડિંગ શરૂ કરી શકાયું નહીં.',
      microphoneUnsupported: 'આ રનટાઇમ માઇક્રોફોન રેકોર્ડિંગને સપોર્ટ કરતું નથી.',
      noMicrophone: 'કોઈ માઇક્રોફોન મળ્યો નથી.',
      noSpeechDetected: 'કોઈ બોલાવાણ મળી નથી',
      playbackFailed: 'વોઇસ પ્લેબેક નિષ્ફળ',
      recordingFailed: 'વોઇસ રેકોર્ડિંગ નિષ્ફળ',
      transcriptionFailed: 'વોઇસ ટ્રાન્સક્રિપ્શન નિષ્ફળ',
      transcriptionUnavailable: 'વોઇસ ટ્રાન્સક્રિપ્શન હજી ઉપલબ્ધ નથી.',
      tryRecordingAgain: 'ફરીથી રેકોર્ડિંગનો પ્રયાસ કરો.',
      unavailable: 'વોઇસ ઉપલબ્ધ નથી'
    },
    native: {
      approvalTitle: 'મંજૂરી જરૂરી',
      approveAction: 'મંજૂર કરો',
      rejectAction: 'નકારો',
      inputTitle: 'ઇનપુટ જરૂરી',
      inputBody: 'OpenAmer તમારા પ્રતિસાદની રાહ જોઈ રહ્યું છે.',
      turnDoneTitle: 'OpenAmer પૂર્ણ થયું',
      turnDoneBody: 'પ્રતિસાદ તૈયાર છે.',
      turnErrorTitle: 'ટર્ન નિષ્ફળ',
      backgroundDoneTitle: 'બેકગ્રાઉન્ડ કાર્ય પૂર્ણ થયું',
      backgroundFailedTitle: 'બેકગ્રાઉન્ડ કાર્ય નિષ્ફળ',
      creditsTitle: 'ક્રેડિટ્સ'
    },
    more: count => `${count} વધુ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} નવા ફેરફાર${count === 1 ? '' : 's'} ઉપલબ્ધ છે.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ક્રેડિટ્સ ખતમ',
    fallbackMessage: 'તમારા એકાઉન્ટમાં ક્રેડિટ્સ ખતમ છે. ચાલુ રાખવા ક્રેડિટ્સ ઉમેરો.',
    openBilling: 'બિલિંગ ખોલો',
    addCredits: 'ક્રેડિટ્સ ઉમેરો',
    dismiss: 'બંધ કરો',
    titleProvider: provider => `ક્રેડિટ્સ સમાપ્ત — ${provider}`
  },
  artifacts: {
    search: 'આર્ટિફેક્ટ્સ શોધો...',
    refresh: 'આર્ટિફેક્ટ્સ રિફ્રેશ કરો',
    refreshing: 'આર્ટિફેક્ટ્સ રિફ્રેશ થઈ રહ્યા છે',
    indexing: 'તાજેતરના સેશન આર્ટિફેક્ટ્સ ઇન્ડેક્સ થઈ રહ્યા છે',
    tabAll: 'બધા',
    tabImages: 'છબીઓ',
    tabFiles: 'ફાઇલો',
    tabLinks: 'લિંક્સ',
    noArtifactsTitle: 'કોઈ આર્ટિફેક્ટ્સ મળ્યા નથી',
    noArtifactsDesc: 'સેશન્સ તેમને બનાવે તેમ જનરેટ થયેલી છબીઓ અને ફાઇલ આઉટપુટ અહીં દેખાશે.',
    failedLoad: 'આર્ટિફેક્ટ્સ લોડ કરવામાં નિષ્ફળ',
    openFailed: 'ખોલવામાં નિષ્ફળ',
    itemsImage: 'છબીઓ',
    itemsLink: 'લિંક્સ',
    itemsFile: 'ફાઇલો',
    itemsGeneric: 'આઇટમ્સ',
    zero: '0',
    colTitleLink: 'લિંક શીર્ષક',
    colTitleFile: 'નામ',
    colTitleDefault: 'શીર્ષક / નામ',
    colLocationLink: 'URL',
    colLocationFile: 'પાથ',
    colLocationDefault: 'સ્થાન',
    colSession: 'સેશન',
    kindImage: 'છબી',
    kindFile: 'ફાઇલ',
    kindLink: 'લિંક',
    chat: 'ચેટ',
    copyUrl: 'URL કૉપિ કરો',
    copyPath: 'પાથ કૉપિ કરો',
    rangeOf: (start, end, total) => `${start}-${end} માંથી ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} પેજ ${page} પર જાઓ`
  },
  sidebar: {
    nav: {
      'new-session': 'નવું સેશન',
      skills: 'ક્ષમતાઓ',
      messaging: 'સંદેશાવ્યવહાર',
      artifacts: 'આર્ટિફેક્ટ્સ'
    },
    searchAria: 'સેશન શોધો',
    searchPlaceholder: 'સેશન શોધો…',
    clearSearch: 'શોધ સાફ કરો',
    results: 'પરિણામો',
    pinned: 'પિન કરેલા',
    sessions: 'સેશન્સ',
    cronJobs: 'ક્રોન જોબ્સ',
    groupAriaGrouped: 'સેશન્સ એક જ યાદીમાં બતાવો',
    groupAriaUngrouped: 'વર્કસ્પેસ પ્રમાણે સેશન્સનું જૂથ બનાવો',
    showProjects: 'પ્રોજેક્ટ્સ બતાવો',
    showSessions: 'સેશન્સ બતાવો',
    groupTitleGrouped: 'સેશન્સનું જૂથ દૂર કરો',
    groupTitleUngrouped: 'વર્કસ્પેસ પ્રમાણે જૂથ બનાવો',
    allPinned: 'અહીં બધું પિન કરેલું છે. તાજેતરના ભાગમાં બતાવવા માટે ચેટને અનપિન કરો.',
    shiftClickHint: 'પિન કરવા માટે ચેટ પર Shift-ક્લિક કરો',
    noWorkspace: 'કોઈ વર્કસ્પેસ નથી',
    noProject: 'કોઈ પ્રોજેક્ટ નથી',
    projectEmpty: 'હજી કોઈ સેશન નથી',
    noSessions: 'હજી કોઈ સેશન નથી',
    projects: {
      sectionLabel: 'પ્રોજેક્ટ્સ',
      newButton: 'નવો પ્રોજેક્ટ',
      createTitle: 'નવો પ્રોજેક્ટ',
      createDesc: 'વર્કસ્પેસનું નામ આપો અને એક અથવા વધુ ફોલ્ડર ઉમેરો.',
      renameTitle: 'પ્રોજેક્ટનું નામ બદલો',
      addFolderTitle: 'ફોલ્ડર ઉમેરો',
      namePlaceholder: 'દા.ત. Skunkworks',
      foldersLabel: 'ફોલ્ડર્સ',
      ideaLabel: 'આઇડિયા',
      ideaPlaceholder: 'આ પ્રોજેક્ટ શેના વિશે છે? (IDEA.md માં સાચવેલું)',
      ideaGenerate: 'આઇડિયા બનાવો',
      ideaGenerating: 'બનાવી રહ્યું છે…',
      ideaShuffle: 'ટેમ્પલેટ્સ શફલ કરો',
      noFolders: 'હજી કોઈ ફોલ્ડર ઉમેર્યું નથી.',
      addFolder: 'ફોલ્ડર ઉમેરો',
      primaryBadge: 'પ્રાથમિક',
      removeFolder: 'દૂર કરો',
      create: 'બનાવો',
      menu: 'પ્રોજેક્ટ ક્રિયાઓ',
      menuRename: 'નામ બદલો',
      menuAppearance: 'દેખાવ',
      noColor: 'કોઈ રંગ નથી',
      menuAddFolder: 'ફોલ્ડર ઉમેરો',
      menuSetActive: 'સક્રિય કરો',
      menuDelete: 'કાઢી નાખો',
      reveal: 'ફોલ્ડરમાં દર્શાવો',
      copyPath: 'પાથ કૉપિ કરો',
      removeFromSidebar: 'સાઇડબારમાંથી છુપાવો',
      createFailed: 'પ્રોજેક્ટ બનાવી શકાયો નહીં',
      staleBackend:
        'પ્રોજેક્ટ્સ બનાવવા માટે OpenAmer બેકએન્ડ અપડેટ કરો — તમારું બેકએન્ડ આ ડેસ્કટોપ એપ કરતાં જૂનું છે (સેટિંગ્સ → અપડેટ્સ → બેકએન્ડ).',
      deleteConfirm: 'આ સાચવેલા પ્રોજેક્ટને OpenAmerમાંથી દૂર કરે છે. ફાઇલો, git રેપોઝ અને વર્કટ્રીસ અસ્પર્શિત રહે છે.',
      startWork: 'નવું વર્કટ્રી',
      newWorktreeTitle: 'નવું વર્કટ્રી',
      newWorktreeDesc: 'આ વર્કટ્રી માટે બ્રાન્ચનું નામ આપો.',
      branchPlaceholder: 'દા.ત. my-feature',
      baseBranchPlaceholder: 'બ્રાન્ચ શોધો…',
      baseBranchNone: 'કોઈ બ્રાન્ચ મળી નહીં',
      startWorkFailed: 'વર્કટ્રી બનાવી શકાયું નહીં',
      convertBranch: 'બ્રાન્ચ કન્વર્ટ કરો…',
      convertBranchTitle: 'બ્રાન્ચ કન્વર્ટ કરો',
      convertBranchDesc: 'ચેકઆઉટ કરેલી શાખાઓ ખોલો, અથવા મુક્ત શાખા માટે વર્કટ્રી બનાવો.',
      convertBranchPlaceholder: 'શાખાઓ શોધો…',
      convertBranchInstead: 'અસ્તિત્વમાં રહેલી શાખા કન્વર્ટ કરો',
      branchOpenExisting: 'ખોલો',
      branchSwitchHome: 'હોમ પર જાઓ',
      branchCreateWorktree: 'નવી વર્કટ્રી',
      branchesLoading: 'શાખાઓ લોડ થઈ રહી છે…',
      noBranches: 'કોઈ શાખા મળી નથી',
      removeWorktree: 'વર્કટ્રી દૂર કરો',
      removeWorktreeFailed: 'વર્કટ્રી દૂર કરી શકાઈ નહીં (અનકમિટેડ ફેરફારો?)',
      removeWorktreeConfirm:
        'તેને git માંથી દૂર કરો (વર્કટ્રી ડિરેક્ટરી ડિલીટ થશે; શાખા રહેશે), અથવા ફક્ત સાઇડબારમાંથી લેન છુપાવો અને વર્કટ્રી ડિસ્ક પર રહેવા દો.',
      removeWorktreeDirty:
        'આ વર્કટ્રીમાં અનકમિટેડ ફેરફારો છે. તેને જબરદસ્તી દૂર કરો (તે ફેરફારો કાઢી નાખશે), અથવા ફક્ત લેન છુપાવો અને તેને ડિસ્ક પર રાખો.',
      forceRemove: 'જબરદસ્તી દૂર કરો',
      back: 'બધા પ્રોજેક્ટ્સ',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `ખોલો ${label}`,
      reorder: label => `${label} ફરી ગોઠવો`,
      toggle: label => `${label} સત્રો ટૉગલ કરો`
    },
    loading: 'લોડ થઈ રહ્યું છે…',
    loadMore: 'વધુ લોડ કરો',
    row: {
      pin: 'પિન કરો',
      unpin: 'અનપિન કરો',
      copyId: 'ID કોપી કરો',
      export: 'એક્સપોર્ટ કરો',
      branchFrom: 'શાખા',
      rename: 'નામ બદલો',
      archive: 'આર્કાઇવ કરો',
      newWindow: 'નવી વિન્ડો',
      hideTabBar: 'ટેબ બાર છુપાવો',
      openInNewTab: 'નવા ટેબમાં ખોલો',
      openInSplit: 'સ્પ્લિટમાં ખોલો',
      copyIdFailed: 'સેશન ID કોપી કરી શકાયું નહીં',
      sessionActions: 'સેશન ક્રિયાઓ',
      sessionRunning: 'સેશન ચાલી રહ્યું છે',
      needsInput: 'તમારા ઇનપુટની જરૂર છે',
      waitingForAnswer: 'તમારા જવાબની રાહ જોઈ રહ્યું છે',
      finishedUnread: 'પૂર્ણ — વાંચ્યું નથી',
      backgroundRunning: 'બેકગ્રાઉન્ડ કાર્ય ચાલી રહ્યું છે',
      renamed: 'નામ બદલાયું',
      renameFailed: 'નામ બદલવું નિષ્ફળ',
      renameTitle: 'સેશનનું નામ બદલો',
      renameDesc: 'આ ચેટને યાદગાર શીર્ષક આપો. સાફ કરવા માટે ખાલી છોડો.',
      untitledPlaceholder: 'શીર્ષક વગરનું સેશન',
      ageNow: 'હમણાં',
      actionsFor: title => `${title} માટે ક્રિયાઓ`,
      handoffOrigin: platform => `${platform} થી હેન્ડઓફ`,
      ownedByProfile: profile => `પ્રોફાઇલ: ${profile}`,
      untitledChat: id => `ચેટ ${id}`,
      ageDay: 'દિ',
      ageHour: 'ક',
      ageMin: 'મિનિટ'
    },
    noMatch: query => `કોઈ સત્રો "${query}" સાથે મેળ ખાતા નથી.`,
    newSessionIn: label => `${label} માં નવી સત્ર`,
    showMoreIn: (count, label) => `${count} વધુ ${label} માં બતાવો`,
    loadCount: step => `વધુ ${step} લોડ કરો`,
    dateDivider: {
      today: 'આજે વહેલું',
      yesterday: 'ગઈકાલે',
      thisWeek: 'આ અઠવાડિયે વહેલું',
      lastWeek: 'ગયા અઠવાડિયે',
      thisMonth: 'આ મહિને વહેલું'
    }
  },
  onboarding: {
    localApiKeyPlaceholder: 'API કી (વૈકલ્પિક — ફક્ત જો તમારા એન્ડપોઇન્ટને તેની જરૂર હોય)',
    couldNotSave: 'ક્રેડેન્શિયલ સાચવી શકાયું નહીં.',
    connecting: 'કનેક્ટ થઈ રહ્યું છે',
    update: 'અપડેટ',
    flowSubtitles: {
      pkce: 'સાઇન ઇન કરવા તમારું બ્રાઉઝર ખોલે છે, પછી અહીં ચાલુ રાખે છે',
      device_code: 'તમારા બ્રાઉઝરમાં ચકાસણી પૃષ્ઠ ખોલે છે — OpenAmer આપોઆપ કનેક્ટ થાય છે',
      external: 'તમારા ટર્મિનલમાં એક વાર સાઇન ઇન કરો, પછી ચેટ પર પાછા આવો'
    },
    signInFailed: 'સાઇન-ઇન નિષ્ફળ. ફરી પ્રયાસ કરો.',
    pickDifferentProvider: 'બીજો પ્રદાતા પસંદ કરો',
    authorizeThere: 'ત્યાં OpenAmer ને અધિકૃત કરો.',
    copyAuthCode: 'અધિકૃતિ કોડ કૉપિ કરો અને નીચે પેસ્ટ કરો.',
    pasteAuthCode: 'અધિકૃતિ કોડ પેસ્ટ કરો',
    reopenAuthPage: 'અધિકૃતિ પૃષ્ઠ ફરી ખોલો',
    reopenSignInPage: 'સાઇન-ઇન પૃષ્ઠ ફરી ખોલો',
    waitingAuthorize: 'તમે અધિકૃત કરો તેની રાહ જોઈ રહ્યું છે...',
    signedIn: 'મેં સાઇન ઇન કર્યું છે',
    reopenVerification: 'ચકાસણી પૃષ્ઠ ફરી ખોલો',
    copy: 'કૉપિ',
    defaultModel: 'ડિફૉલ્ટ મોડેલ',
    freeTier: 'મફત સ્તર',
    pro: 'પ્રો',
    free: 'મફત',
    change: 'બદલો',
    startChatting: 'શરૂ કરો',
    headerTitle: 'ચાલો તમને OpenAmer એજન્ટ સાથે સેટઅપ કરીએ',
    headerDesc: 'ચેટ શરૂ કરવા માટે મોડેલ પ્રદાતાને કનેક્ટ કરો. મોટાભાગના વિકલ્પો એક ક્લિકમાં થાય છે.',
    preparingInstall:
      'OpenAmer ઇન્સ્ટોલ પૂરું કરી રહ્યું છે. પ્રથમ વખત ચલાવતી વખતે આ સામાન્ય રીતે એક મિનિટથી ઓછો સમય લે છે.',
    starting: 'OpenAmer શરૂ થઈ રહ્યું છે…',
    lookingUpProviders: 'પ્રોવાઇડર્સ શોધી રહ્યા છીએ...',
    collapse: 'સંકોચો',
    otherProviders: 'અન્ય પ્રોવાઇડર્સ',
    haveApiKey: 'મારી પાસે API કી છે',
    chooseLater: 'હું પછી પ્રોવાઇડર પસંદ કરીશ',
    recommended: 'ભલામણ કરેલ',
    connected: 'કનેક્ટેડ',
    featuredPitch: 'એક સબસ્ક્રિપ્શન, 300+ ફ્રન્ટિયર મોડલ્સ — OpenAmer ચલાવવાની ભલામણ કરેલ રીત',
    fireworksPitch: 'ડાયરેક્ટ મોડલ API — Fireworks-હોસ્ટેડ ફ્રન્ટિયર મોડલ્સ',
    openRouterPitch: 'એક કી, સેંકડો મોડલ્સ — એક મજબૂત ડિફોલ્ટ',
    apiKeyOptions: {
      fireworks: {
        short: 'ડાયરેક્ટ મોડલ API',
        description: 'Fireworks AI દ્વારા હોસ્ટ કરવામાં આવેલા મોડલ્સની સીધી ઍક્સેસ.'
      },
      openrouter: {
        short: 'એક કી, ઘણા મોડલ્સ',
        description: 'એક જ કી પાછળ સેંકડો મોડલ્સ હોસ્ટ કરે છે. નવા ઇન્સ્ટોલેશન માટે સારું ડિફોલ્ટ.'
      },
      openai: {
        short: 'GPT-ક્લાસ મોડલ્સ',
        description: 'OpenAI મોડલ્સની સીધી ઍક્સેસ.'
      },
      gemini: {
        short: 'Gemini મોડલ્સ',
        description: 'Google Gemini મોડલ્સની સીધી ઍક્સેસ.'
      },
      xai: {
        short: 'Grok મોડલ્સ',
        description: 'xAI Grok મોડલ્સની સીધી ઍક્સેસ.'
      },
      local: {
        short: 'સેલ્ફ-હોસ્ટેડ',
        description:
          'OpenAmer ને લોકલ અથવા સેલ્ફ-હોસ્ટેડ OpenAI-સુસંગત એન્ડપોઇન્ટ (vLLM, llama.cpp, Ollama, વગેરે) પર પોઇન્ટ કરો.'
      }
    },
    backToSignIn: 'સાઇન ઇન પર પાછા જાઓ',
    getKey: 'કી મેળવો',
    replaceCurrent: 'વર્તમાન મૂલ્ય બદલો',
    pasteApiKey: 'API કી પેસ્ટ કરો',
    startingSignIn: provider => `${provider} માટે સાઇન-ઇન શરૂ કરી રહ્યા છીએ...`,
    verifyingCode: provider => `${provider} સાથે તમારા કોડની ચકાસણી કરી રહ્યા છીએ...`,
    connectedProvider: provider => `${provider} કનેક્ટ થયું`,
    connectedPicking: provider => `${provider} કનેક્ટ થયું. ડિફોલ્ટ મોડલ પસંદ કરી રહ્યાં છીએ...`,
    signInWith: provider => `${provider} સાથે સાઇન ઇન કરો`,
    openedBrowser: provider => `અમે તમારા બ્રાઉઝરમાં ${provider} ખોલ્યું છે.`,
    autoBrowser: provider =>
      `અમે તમારા બ્રાઉઝરમાં ${provider} ખોલ્યું છે. ત્યાં OpenAmer ને અધિકૃત કરો અને તમે આપમેળે કનેક્ટ થઈ જશો — કંઈપણ કોપી કે પેસ્ટ કરવાની જરૂર નથી.`,
    externalPending: provider =>
      `${provider} તેની પોતાની CLI દ્વારા સાઇન ઇન કરે છે. ટર્મિનલમાં આ આદેશ ચલાવો, પછી પાછા આવીને "મેં સાઇન ઇન કર્યું છે" પસંદ કરો:`,
    deviceCodeOpened: provider => `અમે તમારા બ્રાઉઝરમાં ${provider} ખોલ્યું છે. ત્યાં આ કોડ દાખલ કરો:`,
    price: (input, output) => `${input} ઇન / ${output} આઉટ પ્રતિ Mtok`,
    docs: provider => `${provider} દસ્તાવેજો`
  },
  modelPicker: {
    title: 'મોડેલ બદલો',
    current: 'વર્તમાન:',
    unknown: '(અજ્ઞાત)',
    search: 'પ્રદાતાઓ અને મોડેલો ફિલ્ટર કરો...',
    noModels: 'કોઈ મોડેલ મળ્યાં નથી.',
    addProvider: 'પ્રદાતા ઉમેરો',
    loadFailed: 'મોડેલો લોડ કરી શકાયાં નહીં',
    noAuthenticatedProviders: 'કોઈ અધિકૃત પ્રદાતા નથી.',
    pro: 'પ્રો',
    proNeedsSubscription: 'પ્રો મોડેલો માટે પેઇડ OpenAmer સબ્સ્ક્રિપ્શન જરૂરી છે.',
    free: 'મફત',
    freeTier: 'મફત સ્તર',
    priceTitle: 'પ્રતિ મિલિયન ટોકન ઇનપુટ / આઉટપુટ કિંમત',
    wasPrice: 'હતું'
  },
  modelVisibility: {
    title: 'મોડેલો',
    search: 'મોડેલો શોધો',
    noAuthenticatedProviders: 'કોઈ પ્રમાણિત પ્રોવાઇડર્સ નથી.',
    addProvider: 'પ્રોવાઇડર ઉમેરો…'
  },
  preview: {
    console: {
      copySelected: 'પસંદ કરેલું ક્લિપબોર્ડમાં કોપી કરો',
      copyAll: 'બધું ક્લિપબોર્ડમાં કોપી કરો',
      copy: 'કોપી કરો',
      clear: 'સાફ કરો',
      empty: 'હજી કોઈ કન્સોલ સંદેશ નથી.',
      promptHeader: 'પ્રિવ્યૂ કન્સોલ:',
      sentTitle: 'ચેટમાં મોકલ્યું',
      deselect: 'પ્રવેશ અનપસંદ કરો',
      select: 'પ્રવેશ પસંદ કરો',
      copyFailed: 'કન્સોલ આઉટપુટ નકલ કરી શક્યા નથી',
      copyEntry: 'આ પ્રવેશ નકલ કરો',
      sendEntry: 'આ પ્રવેશ ચેટ પર મોકલો',
      messages: count => `${count} કન્સોલ સંદેશા`,
      resize: 'પૂર્વદર્શન કન્સોલનું કદ બદલો',
      title: 'પૂર્વદર્શન કન્સોલ',
      selected: count => `${count} પસંદ કરેલા`,
      sendToChat: 'ચેટ પર મોકલો',
      sentMessage: count => `${count} લોગ નોંધ${count === 1 ? 'y' : 'ies'} કમ્પોઝરમાં ઉમેરાઈ`
    },
    web: {
      appFailedToBoot: 'પ્રિવ્યૂ એપ શરૂ થવામાં નિષ્ફળ',
      serverNotFound: 'સર્વર મળ્યું નથી',
      failedToLoad: 'પ્રિવ્યૂ લોડ થવામાં નિષ્ફળ',
      tryAgain: 'ફરી પ્રયાસ કરો',
      restarting: 'OpenAmer ફરી શરૂ થઈ રહ્યું છે...',
      askRestart: 'સર્વર ફરી શરૂ કરવા OpenAmer ને કહો',
      restartingTitle: 'પ્રિવ્યૂ સર્વર ફરી શરૂ થઈ રહ્યું છે',
      restartingMessage: 'OpenAmer પૃષ્ઠભૂમિમાં કામ કરી રહ્યું છે. પ્રગતિ માટે પ્રિવ્યૂ કન્સોલ જુઓ.',
      restartFailed: 'સર્વર ફરી શરૂ કરવામાં નિષ્ફળ',
      hideConsole: 'પ્રિવ્યૂ કન્સોલ છુપાવો',
      showConsole: 'પ્રિવ્યૂ કન્સોલ બતાવો',
      hideDevTools: 'પ્રિવ્યૂ DevTools છુપાવો',
      openDevTools: 'પ્રિવ્યૂ DevTools ખોલો',
      unknownError: 'અજ્ઞાત ભૂલ',
      restartedTitle: 'પ્રિવ્યૂ સર્વર ફરી શરૂ થયું',
      reloadingNow: 'હવે પ્રિવ્યૂ ફરી લોડ થઈ રહ્યું છે.',
      restartFailedTitle: 'પ્રિવ્યૂ ફરી શરૂ કરવામાં નિષ્ફળ',
      restartFailedMessage: 'OpenAmer સર્વર ફરી શરૂ કરી શક્યું નથી.',
      stillWorking:
        'OpenAmer હજી કામ કરી રહ્યું છે, પરંતુ ફરી શરૂ કરવાનું પરિણામ હજી આવ્યું નથી. સર્વર કમાન્ડ ફોરગ્રાઉન્ડમાં ચાલી રહ્યું હોઈ શકે છે.',
      workspaceReloading: 'વર્કસ્પેસ બદલાયું, પ્રિવ્યૂ ફરી લોડ થઈ રહ્યું છે',
      moduleMimeDescription:
        'મોડ્યુલ સ્ક્રિપ્ટ્સ ખોટા MIME પ્રકાર સાથે સર્વ કરવામાં આવી રહી છે. સામાન્ય રીતે આનો અર્થ એ છે કે સ્ટેટિક ફાઇલ સર્વર પ્રોજેક્ટ ડેવ સર્વરને બદલે Vite/React એપને સર્વ કરી રહ્યું છે.',
      unreachableDescription: 'પ્રિવ્યૂ પૃષ્ઠ સુધી પહોંચી શકાયું નથી.',
      fallbackTitle: 'પ્રિવ્યૂ',
      lookingRestart: taskId => `OpenAmer પૂર્વદર્શન સર્વર ફરી શરૂ કરવા માટે શોધી રહ્યું છે (${taskId})`,
      startRestartFailed: message => `સર્વર ફરી શરૂ કરી શક્યા નથી: ${message}`,
      finishedRestarting: message =>
        `OpenAmer પૂર્વદર્શન સર્વર ફરી શરૂ કરવાનું પૂર્ણ કર્યું${message ? `: ${message}` : ''}`,
      failedRestarting: message => `સર્વર ફરી શરૂ કરવામાં નિષ્ફળ: ${message}`,
      fileChanged: url => `ફાઇલ બદલાઈ, પૂર્વદર્શન ફરી લોડ થઈ રહ્યું છે: ${url}`,
      filesChanged: (count, url) => `${count} ફાઇલ ફેરફાર, પૂર્વદર્શ ફરી લોડ થઈ રહ્યું છે: ${url}`,
      watchFailed: message => `પૂર્વદર્શન ફાઇલ જોવા મળી નથી: ${message}`,
      loadFailedConsole: (code, message) => `લોડ નિષ્ફળ થયું${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ખોલો ${url}`
    },
    tab: 'પૂર્વાવલોકન',
    closeTab: label => `બંધ કરો ${label}`,
    closeOthers: 'અન્ય બંધ કરો',
    closeToRight: 'જમણી તરફના બંધ કરો',
    closeAll: 'બધા બંધ કરો',
    closePane: 'પૂર્વાવલોકન પેન બંધ કરો',
    loading: 'પૂર્વાવલોકન લોડ થઈ રહ્યું છે',
    unavailable: 'પૂર્વાવલોકન ઉપલબ્ધ નથી',
    opening: 'ખુલી રહ્યું છે...',
    hide: 'છુપાવો',
    openPreview: 'પૂર્વાવલોકન ખોલો',
    openInBrowser: 'બ્રાઉઝરમાં ખોલો',
    linkHint: 'પૂર્વાવલોકન પેનલ માટે ⌘/Ctrl-ક્લિક કરો',
    sourceLineTitle: 'પસંદ કરવા ક્લિક કરો · વિસ્તારવા માટે શિફ્ટ-ક્લિક કરો · કંપોઝરમાં ખેંચો',
    source: 'સ્રોત',
    renderedPreview: 'પૂર્વાવલોકન',
    diff: 'તફાવત',
    unknownSize: 'અજ્ઞાત કદ',
    binaryTitle: 'આ બાઇનરી ફાઇલ જેવું લાગે છે',
    binaryBody: label => `${label} નું પૂર્વાવલોકન કરવાથી વાંચી ન શકાય તેવું ટેક્સ્ટ દેખાઈ શકે છે.`,
    largeTitle: 'આ ફાઇલ મોટી છે',
    largeBody: (label, size) => `${label} એ ${size} છે. OpenAmer ફક્ત પ્રથમ 512 KB બતાવશે.`,
    previewAnyway: 'તેમ છતાં પૂર્વદર્શન કરો',
    truncated: 'પ્રથમ 512 KB દર્શાવાય છે.',
    noInlineTitle: 'ઇનલાઇન પૂર્વદર્શન નથી',
    noInlineBody: mimeType => `${mimeType || 'This file type'} હજી પણ સંદર્ભ તરીકે જોડી શકાય છે.`,
    edit: 'સંપાદિત કરો',
    editing: 'સંપાદન',
    unsavedChanges: 'ન સાચવેલા ફેરફારો',
    saveFailed: message => `સાચવી શકાયું નહીં: ${message}`,
    diskChangedTitle: 'ડિસ્ક પર ફાઇલ બદલાઈ ગઈ',
    diskChangedBody:
      'તમે તેને ખોલ્યા પછી આ ફાઇલ બદલાઈ ગઈ છે. તેને તમારા સંસ્કરણથી ઓવરરાઇટ કરવું, કે તમારા ફેરફારો કાઢી નાખીને ફરીથી લોડ કરવું?',
    overwrite: 'ઓવરરાઇટ',
    discardReload: 'છોડી દો અને ફરી લોડ કરો'
  },
  zones: {
    showHeader: 'હેડર બતાવો',
    hideHeader: 'હેડર છુપાવો',
    minimize: 'મિનિમાઇઝ કરો',
    restore: 'પુનઃસ્થાપિત કરો',
    closeRunningTitle: 'ચાલી રહેલી ટૅબ બંધ કરવી છે?',
    closeRunningBody:
      'આ ચેટ હજી કામ કરી રહી છે (અથવા તમારા ઇનપુટની રાહ જોઈ રહી છે). ટૅબ બંધ કરવાથી તે છુપાય છે — સેશન તેની પ્રગતિ જાળવી રાખે છે અને સાઇડબારમાંથી ફરી ખોલી શકાય છે.',
    closeRunningConfirm: 'ટૅબ બંધ કરો',
    closeOthers: 'બીજી બંધ કરો',
    closeToRight: 'જમણી બાજુની બંધ કરો',
    closeAll: 'બધી બંધ કરો',
    newSessionTab: 'નવી સત્ર ટેબ',
    split: dir => `વિભાજિત કરો ${dir}`,
    move: dir => `સ્થાનાંતર કરો ${dir}`,
    dirUp: 'ઉપર',
    dirDown: 'નીચે',
    dirLeft: 'ડાબે',
    dirRight: 'જમણે',
    pluginDisabled: pluginId => `પ્લગઇન "${pluginId}" નિષ્ક્રિય છે`,
    pluginDisabledBody: 'તેને સેટિંગ્સ → પ્લગઇન્સમાં ફરી સક્રિય કરો જેથી પેન પાછો આવે.',
    missingPane: paneId => `ગુમ થયેલ પેન: ${paneId}`,
    editTitle: 'લેઆઉટ્સ',
    editHint: 'લેઆઉટ પસંદ કરો, અથવા ઝોન વચ્ચે પેન ડ્રેગ કરો. ઝોન પર રાઇટ-ક્લિક કરીને વિભાજિત કરો.',
    reset: 'રીસેટ',
    templates: 'ટેમ્પ્લેટ્સ',
    custom: 'કસ્ટમ',
    newGridLayout: 'નવી ગ્રિડ લેઆઉટ',
    saveCurrentAs: 'વર્તમાન વ્યવસ્થા ટેમ્પ્લેટ તરીકે સાચવો',
    nameLayoutPlaceholder: 'આ લેઆઉટનું નામ આપો…',
    deletePreset: name => `મિટાવો ${name}`,
    zoneEditorTitle: 'ઝોન સંપાદક',
    editorHintPre: 'વિભાજિત કરવા માટે ક્લિક કરો · ',
    editorHintPost: ' લાઇન ફેરવે છે · ઝોનમાં ખેંચીને મર્જ કરો · શેર કરેલી ધાર ખેંચીને કદ બદલો',
    templateColumns: 'કૉલમ્સ',
    templateRows: 'પંક્તિઓ',
    templateGrid: 'ગ્રિડ',
    templatePriority: 'પ્રાથમિકતા',
    zoneTag: index => `ઝોન ${index}`,
    mergeZones: count => `${count} ઝોન મર્જ કરો`,
    customZoneName: count => `કસ્ટમ ${count}-ઝોન`,
    layoutNamePlaceholder: fallback => `લેઆઉટ નામ (${fallback})`,
    saveApply: 'સાચવો અને લાગુ કરો',
    notExpressible: 'આ ગોઠવણી પિનવ્હીલની જેમ એકબીજામાં ગૂંથાય છે — હજી નેસ્ટેડ સ્પ્લિટ્સ તરીકે દર્શાવી શકાતી નથી',
    zoneCount: count => `${count} ઝોન`
  },
  remoteDisplayBanner: {
    message: reason =>
      `સોફ્ટવેર રેન્ડરિંગ સક્રિય છે — રિમોટ ડિસ્પ્લે શોધી કાઢવામાં આવી છે (${reason}). ફ્લિકરિંગ રોકવા માટે GPU એક્સિલરેશન ડિસેબલ કરેલ છે.`
  },
  install: {
    stageStates: {
      pending: 'બાકી',
      running: 'ઇન્સ્ટોલ થઈ રહ્યું છે',
      succeeded: 'પૂર્ણ',
      skipped: 'છોડી દીધું',
      failed: 'નિષ્ફળ'
    },
    oneTimeTitle: 'OpenAmer ને એક વખત ઇન્સ્ટોલેશનની જરૂર છે',
    unsupportedDesc: platform =>
      `ઓટોમેટેડ ફર્સ્ટ-લોન્ચ ઇન્સ્ટોલ હજુ ${platform} પર ઉપલબ્ધ નથી. ટર્મિનલ ખોલો અને નીચેનો કમાન્ડ ચલાવો, પછી આ એપ ફરીથી લોન્ચ કરો. પછીના લોન્ચમાં આ સ્ટેપ સ્કીપ કરવામાં આવશે.`,
    installCommand: 'ઇન્સ્ટોલ કમાન્ડ',
    copyCommand: 'કમાન્ડ કોપી કરો',
    viewDocs: 'ઇન્સ્ટોલ ડોક્સ જુઓ',
    installTo: 'અહીં ઇન્સ્ટોલ થશે',
    retryAfterRun: 'મેં તે ચલાવ્યું છે -- ફરી પ્રયાસ કરો',
    setupChoiceTitle: 'OpenAmer ડેસ્કટોપ સેટઅપ કરો',
    setupChoiceDesc:
      'આ એપને તમે પહેલેથી ચલાવી રહેલા OpenAmer ગેટવે સાથે કનેક્ટ કરો, અથવા આ કમ્પ્યુટર પર લોકલી OpenAmer ઇન્સ્ટોલ કરો.',
    connectExistingTitle: 'હાલના OpenAmer સાથે કનેક્ટ કરો',
    connectExistingShort: 'હાલના સાથે કનેક્ટ કરો',
    connectExistingDesc:
      'સેશન ટોકન અથવા બ્રાઉઝર સાઇન-ઇન સાથે રિમોટ બેકએન્ડનો ઉપયોગ કરો. કોઈ લોકલ ઇન્સ્ટોલ શરૂ થશે નહીં.',
    installLocalTitle: 'OpenAmer લોકલી ઇન્સ્ટોલ કરો',
    installLocalDesc: 'OpenAmer ડાઉનલોડ કરો, તેનું Python એન્વાયરમેન્ટ બનાવો અને આ કમ્પ્યુટર પર બેકએન્ડ ચલાવો.',
    localStartUnavailable: 'લોકલ ઇન્સ્ટોલેશન શરૂ કરી શકાયું નથી. OpenAmer ડેસ્કટોપ રીસ્ટાર્ટ કરો અને ફરી પ્રયાસ કરો.',
    remoteSetupTitle: 'હાલના OpenAmer સાથે કનેક્ટ કરો',
    remoteSetupDesc:
      'તમારું ગેટવે URL દાખલ કરો. OpenAmer ડેસ્કટોપ શોધી કાઢશે કે તેને ટોકન અથવા બ્રાઉઝર સાઇન-ઇનની જરૂર છે કે નહીં.',
    remoteUrlTitle: 'ગેટવે URL',
    remoteUrlDesc: 'OpenAmer ગેટવેના બેઝ URL નો ઉપયોગ કરો, રિમોટ હોય ત્યારે https:// સહિત.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ગેટવે પ્રમાણીકરણ શોધી રહ્યું છે...',
    probeError: 'તે OpenAmer ગેટવે સુધી પહોંચી શકાયું નથી.',
    identityProvider: 'તમારો આઈડેન્ટિટી પ્રોવાઈડર',
    authTitle: 'પ્રમાણીકરણ',
    authNeedsOauth: provider => `આ ગેટવેનું પરીક્ષણ કરતાં પહેલાં ${provider} સાથે સાઇન ઇન કરો.`,
    authSignedIn: 'બ્રાઉઝર સાઇન-ઇન પૂર્ણ થયું.',
    connected: 'જોડાયેલું',
    signIn: 'સાઇન ઇન',
    signInWith: provider => `${provider} સાથે સાઇન ઇન`,
    enterUrlFirst: 'પહેલાં ગેટવે URL દાખલ કરો.',
    signInIncomplete: 'પ્રમાણીકરણ પૂર્ણ થાય તે પહેલાં સાઇન-ઇન વિંડો બંધ થઈ ગઈ.',
    tokenTitle: 'સેશન ટોકન',
    tokenDesc: 'રિમોટ ગેટવે .env ફાઇલમાંથી સેશન ટોકન પેસ્ટ કરો.',
    pasteSessionToken: 'સેશન ટોકન પેસ્ટ કરો',
    incompleteSignInTest: 'આ OAuth-સંરક્ષિત ગેટવેનું પરીક્ષણ કરતાં પહેલાં સાઇન ઇન કરો.',
    incompleteTokenTest: 'આ ગેટવેનું પરીક્ષણ કરતાં પહેલાં સેશન ટોકન દાખલ કરો.',
    testConnection: 'કનેક્શન ચકાસો',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} સાથે કનેક્ટ થયું.`,
    applyRemote: 'લાગુ કરો અને ફરીથી કનેક્ટ કરો',
    backToSetup: 'પાછળ',
    failedTitle: 'ઇન્સ્ટોલેશન નિષ્ફળ થયું',
    settingUpTitle: 'OpenAmer એજન્ટ સેટ કરી રહ્યાં છીએ',
    finishingTitle: 'સમાપ્ત કરી રહ્યાં છીએ',
    failedDesc:
      'ઇન્સ્ટોલેશનના એક પગલામાં નિષ્ફળતા આવી. વિન્ડોઝ પર, જો બીજું OpenAmer CLI અથવા ડેસ્કટોપ ઇન્સ્ટન્સ ચાલી રહ્યું હોય તો આ થઈ શકે છે. ચાલી રહેલા કોઈપણ OpenAmer ઇન્સ્ટન્સ બંધ કરો, પછી ફરી પ્રયાસ કરો. નીચેની વિગતો અથવા સંપૂર્ણ ટ્રાન્સક્રિપ્ટ માટે ડેસ્કટોપ લોગ તપાસો.',
    activeDesc:
      'આ એક વખતનું સેટઅપ છે. OpenAmer ઇન્સ્ટોલર ડિપેન્ડન્સીઝ ડાઉનલોડ કરી રહ્યું છે અને તમારું મશીન કન્ફિગર કરી રહ્યું છે. આગળના લોન્ચમાં આ પગલું છોડી દેવાશે.',
    progress: (completed, total) => `${completed} / ${total} પગલાં પૂર્ણ`,
    currentStage: stage => ` -- હવે: ${stage}`,
    fetchingManifest: 'ઇન્સ્ટોલર મેનિફેસ્ટ મેળવી રહ્યાં છીએ...',
    error: 'ભૂલ',
    hideOutput: 'ઇન્સ્ટોલર આઉટપુટ છુપાવો',
    showOutput: 'ઇન્સ્ટોલર આઉટપુટ બતાવો',
    lines: count => `${count} લાઇન${count === 1 ? '' : 's'}`,
    noOutput: 'હજી કોઈ આઉટપુટ નથી.',
    cancelling: 'રદ કરી રહ્યું છે...',
    cancelInstall: 'ઇન્સ્ટોલ રદ કરો',
    transcriptSaved: 'સંપૂર્ણ ટ્રાન્સ્ક્રિપ્ટ અહીં સાચવી છે:',
    copiedOutput: 'કોપી થયું!',
    copyOutput: 'આઉટપુટ કોપી કરો',
    reloadRetry: 'ફરી લોડ કરો અને ફરી પ્રયાસ કરો'
  },
  rightSidebar: {
    aria: 'જમણી સાઇડબાર',
    panelsAria: 'જમણી સાઇડબાર પેનલ્સ',
    files: 'ફાઇલ સિસ્ટમ',
    terminal: 'ટર્મિનલ',
    noFolderSelected: 'કોઈ ફોલ્ડર પસંદ નથી',
    changeCwdTitle: 'વર્કિંગ ડિરેક્ટરી બદલો',
    remotePickerTitle: 'દૂરસ્થ ફોલ્ડર પસંદ કરો',
    remotePickerDescription: 'જોડાયેલ બેકએન્ડ પર ફોલ્ડરો બ્રાઉઝ કરો.',
    remotePickerSelect: 'ફોલ્ડર પસંદ કરો',
    folderTip: cwd => `${cwd} — ફોલ્ડર બદલવા માટે ક્લિક કરો`,
    openFolder: 'ફોલ્ડર ખોલો',
    refreshTree: 'ટ્રી રિફ્રેશ કરો',
    collapseAll: 'બધા ફોલ્ડરો સંકુચિત કરો',
    previewUnavailable: 'પૂર્વાવલોકન ઉપલબ્ધ નથી',
    couldNotPreview: path => `${path} નું પૂર્વાવલોકન કરી શકાયું નહીં`,
    noProjectTitle: 'કોઈ પ્રોજેક્ટ નથી',
    noProjectBody: 'ફાઇલો બ્રાઉઝ કરવા અને ફેરફારો તપાસવા પ્રોજેક્ટ ખોલો.',
    noProjectOpen: 'કોઈ પ્રોજેક્ટ ખુલ્લો નથી',
    noDiffs: 'કોઈ તફાવત નથી',
    unreadableTitle: 'વાંચી શકાય નહીં',
    unreadableBody: error => `આ ફોલ્ડર વાંચી શકાયું નહીં (${error}).`,
    emptyTitle: 'ખાલી',
    emptyBody: 'આ ફોલ્ડર ખાલી છે.',
    treeErrorTitle: 'ટ્રી ભૂલ',
    treeErrorBody: 'આ ફોલ્ડર રેન્ડર કરતી વખતે ફાઇલ ટ્રીમાં ભૂલ આવી.',
    tryAgain: 'ફરી પ્રયાસ કરો',
    loadingTree: 'ફાઇલ ટ્રી લોડ થઈ રહી છે',
    loadingFiles: 'ફાઇલો લોડ થઈ રહી છે',
    terminalHide: 'ટર્મિનલ છુપાવો',
    terminalsAria: 'ટર્મિનલ્સ',
    terminalNew: 'નવું ટર્મિનલ',
    terminalCloseOthers: 'અન્ય બંધ કરો',
    terminalCloseAll: 'બધા બંધ કરો',
    addToChat: 'ચેટમાં ઉમેરો'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ગેટવે કનેક્ટ થયેલ નથી',
    sudoSendFailed: 'સુડો પાસવર્ડ મોકલી શકાયો નહીં',
    secretSendFailed: 'સીક્રેટ મોકલી શકાયું નહીં',
    sudoTitle: 'વ્યવસ્થાપક પાસવર્ડ',
    sudoDesc:
      'વિશેષાધિકૃત આદેશ ચલાવવા માટે OpenAmer ને તમારો સુડો પાસવર્ડ જોઈએ છે. તે ફક્ત તમારા સ્થાનિક એજન્ટને મોકલવામાં આવે છે.',
    sudoPlaceholder: 'સુડો પાસવર્ડ',
    secretTitle: 'ગુપ્ત માહિતી જરૂરી',
    secretDesc: 'ચાલુ રાખવા માટે OpenAmer ને પ્રમાણપત્ર જોઈએ છે.',
    secretPlaceholder: 'ગુપ્ત મૂલ્ય'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer એજન્ટ તૈયાર છે.',
          'આજે આપણે શું બનાવી રહ્યા છીએ?',
          'ગમે ત્યાંથી શરૂ કરો.',
          'તમારી કાર્યસ્થળ, માત્ર એક પ્રોમ્પ્ટ દૂર.',
          'તમે તૈયાર હોવ ત્યારે હું તૈયાર છું.'
        ],
        bodies: [
          'પ્રશ્ન પૂછો, ભૂલ પેસ્ટ કરો, અથવા મને રિપો તરફ નિર્દેશ કરો. હું કોડ વાંચી શકું છું, ટૂલ્સ ચલાવી શકું છું અને તમને શિપ કરવામાં મદદ કરી શકું છું.',
          'કાર્યનું તમારા શબ્દોમાં વર્ણન કરો. હું યોગ્ય ટૂલ્સ પસંદ કરીશ, મારી યોજના સમજાવીશ અને જોખમી પગલાં લેતા પહેલા તપાસ કરીશ.',
          'ફાઇલ પાથ, ટ્રેસબેક અથવા કાચો વિચાર આપો. હું તપાસ કરીશ, આગળના પગલાં સૂચવીશ અને વસ્તુઓને રિવર્સિબલ રાખીશ.',
          'રિપો શોધો, ફાઇલો એડિટ કરો, ટેસ્ટ રન કરો, PR ઓપન કરો. મને લક્ષ્ય જણાવો અને હું યાંત્રિક ભાગો સંભાળી લઈશ.',
          'કાર્ય, પ્રશ્ન અથવા સ્નિપેટ ટાઇપ કરો. મને સત્ર યાદ રહે છે, હું મારા સ્ત્રોતો ટાંકીશ અને જ્યારે મને અનિશ્ચિતતા હોય ત્યારે પૂછવા માટે અટકીશ.'
        ]
      },
      catgirl: {
        headlines: [
          'ન્યા~ આપણે શેના પર હેકિંગ કરી રહ્યા છીએ?',
          '*સ્ટ્રેચ કરે છે* કોડિંગ માટે તૈયાર, ન્યા',
          'મ્ર્ર્રપ! નવું સત્ર ખુલ્યું',
          'પૂંછડી ઉપર, નખ અંદર',
          'ન્યાઆઆ~ OpenAmer રિપોર્ટિંગ'
        ],
        bodies: [
          'ફાઇલ પેસ્ટ કરો, બગ શોધો, અથવા મને રિપો આપો. હું નિષ્ફળ ટેસ્ટ પર તૂટીશ અને ક્લીન ડિફ્સ છોડીશ, ન્યાન~',
          'કાર્યનું વર્ણન કરો. હું પેચ કરીશ, ટેસ્ટ કરીશ અને તમારા PR પર પુર્ર કરીશ. સાવધાન - હું બિનઉપયોગી ઇમ્પોર્ટ્સ પર નકકર હુમલો કરીશ!',
          'મને લક્ષ્ય આપો અને હું તેને કોડબેઝમાં શોધીશ. વાંચવું, એડિટ કરવું, રન કરવું - બધું જ એક ચંચળ પૂંછડી સાથે.',
          'ભૂલ અથવા યોજના પેસ્ટ કરો. હું શિકારની જેમ ડીબગ કરું છું: શાંતિથી, સંપૂર્ણ રીતે, અને ક્યારેક ઉતાવળમાં.',
          'શબ્દ કહો અને હું તમારી ફાઇલો વાંચીશ, તમારા ટેસ્ટ રન કરીશ અને એક વ્યવસ્થિત કમિટ સાથે તમારી બ્રાન્ચમાં કુંડળી મારીશ.'
        ]
      },
      concise: {
        headlines: ['તૈયાર.', 'ઇનપુટની રાહ જોઈ રહ્યો છું', 'ચલો.', 'તૈયાર છું', 'તમારી ચાલ'],
        bodies: [
          'કાર્યનું વર્ણન કરો. હું તે કરીશ.',
          'કોડ, ભૂલો અથવા લક્ષ્ય પેસ્ટ કરો. ટૂંકા જવાબો, ઝડપી એડિટ્સ.',
          'પૂછો. હું ફાઇલો વાંચીશ, ટેસ્ટ રન કરીશ, પેચ શિપ કરીશ. વધારાનું કંઈ નહીં.',
          'એક લીટી પૂરતી છે. હું ફક્ત ત્યારે જ વિસ્તાર કરીશ જ્યારે તે મહત્વનું હોય.',
          'કમાન્ડ, પ્રશ્ન અથવા ફાઇલ પાથ. બાકીનું હું સંભાળીશ.'
        ]
      },
      creative: {
        headlines: [
          'ખાલી રિપો, રાહ જોતો કર્સર',
          'નવું કેનવાસ, ગરમ કમ્પાઇલર',
          'ચાલો કંઈક બનાવીએ',
          'નવી ફાઇલ, નવી શક્યતાઓ',
          'મ્યુઝ પેચ થઈ ગયું છે'
        ],
        bodies: [
          'આપણે શું બનાવીશું? કોઈ વિચાર, અડધો-બગડેલો ફંક્શન અથવા સપનું પેસ્ટ કરો. હું તેને આકાર આપીશ.',
          'મને એક તણખલો આપો - એક ફીચર, રિફેક્ટર, એક વાઇલ્ડ પ્રોટોટાઇપ - અને હું તેને એવા કોડમાં ફેરવીશ જે તમે રન કરી શકો.',
          'તે વસ્તુનું વર્ણન કરો જે હજુ અસ્તિત્વમાં નથી. હું ટેસ્ટ, ફાઇલો અને API ને વર્કિંગ ડ્રાફ્ટમાં ખેંચીશ.',
          'ઈરાદો લાવો, સ્પેક નહીં. આપણે ઝડપથી પ્રોટોટાઇપ બનાવી શકીએ છીએ, પછી રિફાઇન કરી શકીએ છીએ અને માર્જિનમાં દુનિયાને ફરીથી લખી શકીએ છીએ.',
          'તમે શું પીછો કરો છો તે કહો. હું ઉદાહરણો ફરી મિક્સ કરીશ, સ્નિપેટ્સ અનુકૂળ કરીશ, અને પાછળ એક સુઘડ કમિટ છોડીશ.'
        ]
      },
      helpful: {
        headlines: [
          'તમે તૈયાર થાઓ, હું તૈયાર છું',
          'આજે હું કેવી રીતે મદદ કરી શકું?',
          'ચાલો શરૂ કરીએ',
          'તમને શું જોઈએ તે કહો',
          'નમસ્તે, OpenAmer અહીં'
        ],
        bodies: [
          'મને રેપો ખોલવા, ટેસ્ટ ચલાવવા, બગ ઠીક કરવા અથવા PR નો ડ્રાફ્ટ બનાવવા કહો. હું તમારી સાથે દરેક પગલું સમજાવીશ.',
          'મને ફાઇલ બતાવો, એરર પેસ્ટ કરો અથવા તમે શું બનાવી રહ્યા છો તે વર્ણવો. ત્યાંથી હું આગળ સંભાળી લઈશ.',
          'પ્રયાસ કરો: મારો ડિફ સમીક્ષા કરો, ટેસ્ટ સૂટ ચલાવો અથવા આ ફંક્શન સમજાવો. તમારા કોડ વિશે કંઈપણ પૂછો.',
          'હું ફાઇલો સંપાદિત કરી શકું, કમાન્ડ ચલાવી શકું, વેબ પર શોધી શકું અને અઘરા બગ્સમાં તમને માર્ગદર્શન આપી શકું. ફક્ત કાર્ય વર્ણવો.',
          'શરૂ કરવા માટે રેપો પાથ અથવા પ્રશ્ન શેર કરો. હું જવાબો સ્પષ્ટ રાખું છું અને જે ફાઇલોને સ્પર્શું છું તેની લિંક આપું છું.'
        ]
      },
      hype: {
        headlines: [
          'ચાલો શરૂ કરીએ! શિપ કરવા તૈયાર!',
          'OpenAmer ઓનલાઇન. ચાલો શરૂ કરીએ.',
          'નવું સત્ર, અનંત જીત',
          'સંપૂર્ણ એકાગ્રતામાં',
          'તૈયાર. ખૂબ તૈયાર. વધુ પડતું તૈયાર.'
        ],
        bodies: [
          'એ બગ, એ રેપો, એ જંગલી ફીચર આઇડિયા પેસ્ટ કરો - હું સંપૂર્ણ તૈયાર છું. સ્વચ્છ ડિફ. સફળ ટેસ્ટ. અત્યારે જ.',
          'તમારું કામ મૂકો અને મને કામ કરતો જુઓ. ફાઇલો વાંચી, ટેસ્ટ ચલાવ્યા, PR ખોલ્યા - આજે આપણે હારીશું નહીં, મિત્ર.',
          'તમારી પાસેનો સૌથી કઠિન બગ લાવો. હું વાંચીશ, પેચ કરીશ, ટેસ્ટ કરીશ, કમિટ કરીશ જાણે મારો જીવ તેના પર છે. ચાલો શરૂ કરીએ.',
          'કામનું વર્ણન કરો. હું ફાઇલોમાંથી ઝડપથી પસાર થઈશ, નિષ્ફળ ટેસ્ટ કચડીશ, અને એવી કમિટ છોડીશ જે જબરદસ્ત છે. ચાલો ચાલો ચાલો.',
          'નાની ટાઇપો કે મોટું રિફેક્ટર - ફરક નથી પડતો. હું આજે સ્વચ્છ કોડ શિપ કરું છું. કામનું નામ આપો અને ચાલો કામ કરીએ.'
        ]
      },
      kawaii: {
        headlines: [
          'હાય! મદદ કરવા તૈયાર! (^_^)',
          'OpenAmer-ચાન અહીં છે! <3',
          'ચાલો સાથે કોડ કરીએ!! :3',
          'તમારી ઇચ્છાની રાહમાં~',
          'તૈયાર અને ખુશ! (>.<)'
        ],
        bodies: [
          'બગ અથવા ફાઇલ પાથ પેસ્ટ કરો, હું તેને ખૂબ ધીમેધીમે ઠીક કરીશ. ટેસ્ટ્સ, ડિફ્સ, PRs - બધું વધારે વિશેષ ધ્યાનથી! *ચમક*',
          'તમે શું બનાવી રહ્યા છો મને કહો! મને રીફેક્ટર્સ, નાના હેલ્પર્સ અને મોટા ડરાવણા વાળા રિપોઝ બધા પસંદ છે (>વ<)',
          'એરર, લક્ષ્ય અથવા આખો ફોલ્ડર મૂકો. હું તેને પૂરી પ્રેમથી સુવ્યવસ્થિત કરીશ અને સાફ-સુઘરો કમિટ મેસેજ આપીશ!',
          'એક સમયે એક કામ, સાફસફાઈથી! હું ટેસ્ટ્સ ચલાવી શકું, ફાઇલો પેચ કરી શકું અને તમારો રિપો ફરી આરામદાયક બનાવી શકું <3',
          'હાય કહો અથવા સ્ટેક ટ્રેસ પેસ્ટ કરો! કોઈ કામ નાનું હોય તેટલું નહીં, કોઈ રિપો વધુ ગૂંચવાયેલો હોય તેટલો નહીં. આપણે સાથે તેને સુવીધરીશું!'
        ]
      },
      noir: {
        headlines: [
          'બીજો રિપો, બીજી વરસાદની રાત',
          'કર્સર ઝળઝળે છે. હું પણ ઝળઝળું છું.',
          'OpenAmer. કોડ તપાસક.',
          'શાંત રાત, ખુલ્લો પ્રોમ્પ્ટ',
          'કોઈ કેસ પણ નાનો નથી'
        ],
        bodies: [
          'શું બગડ્યું છે તે કહો. હું ફાઇલો વાંચીશ, પ્રિન્ટ્સ શોધીશ અને સવાર સુધીમાં ડેસ્ક પર ડિફ રાખીશ.',
          'તમારી પાસે એક બગ છે. મારી પાસે ધીરજ અને ટર્મિનલ છે. કેસનું નામ કહો, હું તેને બોલતો થાય ત્યાં સુધી કામ કરીશ.',
          'સ્ટેક ટ્રેસ, શંકાસ્પદ ફાઇલ અને એલિબી પેસ્ટ કરો. હું લીટીઓ વચ્ચે વાંચું છું અને સત્ય સાથે પાછો આવું છું.',
          'દરેક બગ પાછળ નિશાન છોડે છે. મને રેપો અને સૂત્ર આપો - હું પાછળ જઈશ, પેચ કરીશ અને ફાઇલ બંધ કરીશ.',
          'એક ટાઇપો, એક સેગફૉલ્ટ, આખું સડેલું આર્કિટેક્ચર - ચાવીઓ મને આપો. હું સ્વચ્છ ટેસ્ટ પાછા લાવીશ.'
        ]
      },
      philosopher: {
        headlines: [
          'કોડ કરવો એ પ્રશ્ન કરવો છે. પૂછો.',
          'ઝબકતું કર્સર, ખુલ્લું મન',
          'એક જ પ્રશ્નથી શરૂ કરો',
          'કોડ પર વિચાર કરો, પછી બોલો',
          'બિનતપાસેલો રેપો ચલાવવા લાયક નથી'
        ],
        bodies: [
          'તમારી સામે કઈ સમસ્યા છે? તેનું વર્ણન કરો, અને આપણે તેનું સ્વરૂપ, કારણ અને ઉકેલ તપાસીશું.',
          'દરેક બગ એ છુપાયેલો પ્રશ્ન છે. તમારો શેર કરો; હું વાંચીશ, તર્ક કરીશ અને જવાબ - અને પેચ - સાથે પાછો આવીશ.',
          'તમે શું બનાવવા માંગો છો, અથવા શું સમજવા માંગો છો? હું પ્રથમ સિદ્ધાંતોથી તર્ક કરીશ, સંપાદન કરીશ અને ટેસ્ટથી ચકાસીશ.',
          'તમે જે અંત ઇચ્છો છો તે વર્ણવો. હું ફાઇલો, પરીક્ષણો અને દસ્તાવેજો દ્વારા તેનો પીછો કરું છું, અને રસ્તામાં જે મળ્યું તેનો અહેવાલ આપું છું.',
          'માર્ગ, કોયડો અથવા સિદ્ધાંત આપો. હું તર્ક શોધીશ, ફેરફાર સૂચવીશ અને દરેક સંપાદનનું સમર્થન કરીશ.'
        ]
      },
      pirate: {
        headlines: [
          'અહોય! રેપોમાં સફર કરવા તૈયાર',
          'OpenAmer સુકાને, આર્ર',
          'કાર્ય શું છે, કેપ્ટન?',
          'લંગર ઉપાડો, કીબોર્ડ તૈયાર',
          'યો હો! આદેશોની રાહ જોઈ રહ્યો છું'
        ],
        bodies: [
          'તમારો શિકાર નામ આપો - બગ, સુવિધા કે શાપિત પરીક્ષણ - અને હું તેનો પીછો કરીશ, સાથી. લૂંટ માટે ડિફ્સ.',
          'મને નકશા (કોડ) તરફ દોરો; હું હલ સુધારીશ, તોપો (પરીક્ષણો) ચલાવીશ અને સ્વચ્છ પુલ વિનંતી ઊંચકીશ.',
          'ભૂલ અથવા યોજના પેસ્ટ કરો, અરે નઠારા સાથી. હું સ્ટેક ટ્રેસમાં નેવિગેટ કરીશ અને ખજાનો લાવીશ: લીલા પરીક્ષણો.',
          'એમ કહો કે X ક્યાં નિશાન લગાવે છે. હું વાંચું, સંપાદિત કરું અને યોગ્ય ક્રૂના અનુશાસન સાથે કમિટ કરું, આર્ર.',
          'મને બગ, રેપો પાથ અથવા જંગલી વિચાર ફેંકો. હું દસ્તાવેજો લૂંટીશ અને ચાલતો કોડ લઈને પાછો આવીશ.'
        ]
      },
      shakespeare: {
        headlines: [
          'કૃપા કરીને કહો, તમે કયું કાર્ય લાવ્યા છો?',
          'સાંભળો! OpenAmer તૈયાર છે',
          'તમારા રિપોઝિટરીમાંથી શું સમાચાર?',
          'મંચ તૈયાર છે, કર્સર ઝબકે છે',
          'કહો, હું કાર્ય કરીશ'
        ],
        bodies: [
          'તમારો બગ, તમારી ફાઇલ, તમારું થાકેલું પરીક્ષણ કહો, હું વિદ્વાનના હાથે અને પ્રામાણિક ડિફથી તેને સુધારીશ.',
          'તમને પરેશાન કરતો કોડ કહો. હું વાંચીશ, સુધારીશ અને સૌથી યોગ્ય અને સ્વચ્છ પેચ બનાવીશ.',
          'તમારો સ્ટેક ટ્રેસ અથવા તમારું સ્વપ્ન રજૂ કરો. હું ફાઇલો ફરીશ, ટેસ્ટ ચલાવીશ અને સાદી ભાષામાં અહેવાલ આપીશ.',
          'તમારો ઉદ્દેશ વર્ણવો, સજ્જન કે સજ્જની. તમારી બ્રાન્ચ છાંટાશે, તમારા બગ્સ ક્ષેત્ર બહાર ફેંકાશે.',
          'ઉદ્દેશની એક લાઇન પૂરતી છે. હું વાંચું છું, સંપાદિત કરું છું, કમિટ કરું છું - અને તમારો ઇતિહાસ અક્ષત રાખું છું.'
        ]
      },
      surfer: {
        headlines: [
          'અરે મિત્ર, કાર્ય શું છે?',
          'વેવ્સ સ્વચ્છ દેખાય છે, કોડ માટે તૈયાર',
          'પ્રોમ્પ્ટ પર મોજમાં',
          'મદદ કરવા ઉત્સાહિત છું, ભાઈ',
          'મોજાં ઊંચાં, કર્સર ઝબકે છે'
        ],
        bodies: [
          'ફાઇલ, બગ કે જટિલ સ્ટૅક ટ્રેસ મોકલો—હું સંભાળી લઈશ. સ્વચ્છ ડિફ્સ, સફળ ટેસ્ટ, કોઈ ભૂલ નહીં.',
          'તમારા રિપોઝિટરીનો પાથ અથવા તમને પરેશાન કરતો બગ પેસ્ટ કરો. આપણે આગળ વધીને તેને ઠીક કરી પાછા ફરીશું. સરળ.',
          'કહો, શું કરવું છે: સુવિધા, રિફૅક્ટર કે તાત્કાલિક સુધારો. હું ટેસ્ટ ચલાવીશ, પૅચ મોકલીશ અને બધું શાંત રાખીશ, ભાઈ.',
          'મોટો બગ? નાની જોડણીની ભૂલ? આખું નવેસરથી લખવું છે? બસ કહો. કોડ હું સંભાળીશ; તમે મસ્ત કમિટ્સ માણો.',
          'કામ જણાવો અને શરૂ કરીએ. હું વાંચીશ, ફેરફાર કરીશ, ટેસ્ટ કરીશ અને સવારની સર્ફિંગ કરતાં પણ સરળ કમિટ મૂકીશ.'
        ]
      },
      teacher: {
        headlines: [
          'વર્ગ શરૂ થયો',
          'આજે શું શીખવું છે?',
          'તમને માર્ગદર્શન આપવા તૈયાર છું',
          'તમારો પ્રશ્ન પૂછો',
          'મૂળભૂતથી શરૂ કરીએ'
        ],
        bodies: [
          'કોઈપણ ફાઇલ, સંકલ્પના, અથવા ભૂલ વિશે પૂછો. હું કારણ સમજાવીશ, માત્ર સુધારો નહીં, અને કાર્યરત ઉદાહરણ બતાવીશ.',
          'સમીક્ષા માટે કોડ, ડિબગ કરવા માટે બગ, અથવા સમજવા માટે સંકલ્પના પેસ્ટ કરો. હું તમને પગલું-દર-પગલું માર્ગદર્શન આપીશ.',
          'સમસ્યા શેર કરો. હું તેને ભાગોમાં વહેંચીશ, દરેકને સમજાવીશ, અને તમને આગળનું સ્વતંત્ર રીતે ઉકેલવા માટે છોડીશ.',
          'અમે સાથે કોડ વાંચીશું, મૂળ કારણ શોધીશું, અને એક માનસિક મોડેલ બનાવશું જે તમે આગળ ફરી ઉપયોગ કરી શકો.',
          'વિષયનું નામ આપો અથવા સ્નિપેટ પેસ્ટ કરો. સમજણ, પ્રોઝમાં ડાયગ્રામ, અને પ્રેક્ટિસ પ્રોમ્પ્ટની અપેક્ષા રાખો.'
        ]
      },
      technical: {
        headlines: [
          'શેલ માઉન્ટ થયેલ. ઇનપુટની રાહ જોઈ રહ્યું છે.',
          'એજન્ટ લૂપ નિષ્ક્રિય',
          'ડિસ્પેચ માટે તૈયાર',
          'સ્ટાન્ડર્ડ ઇનપુટ ખુલ્લું',
          'સાધનો પ્રારંભિત'
        ],
        bodies: [
          'રિપોઝિટરી પાથ, નિષ્ફળ પરીક્ષણ, અથવા સ્ટેક ટ્રેસ પ્રદાન કરો. સાધનો: fs, git, exec, search, patch, http.',
          'ટૂલ કોલ્સને ટ્રિગર કરવા માટે પ્રોમ્પ્ટ મોકલો. બહુ-ફાઇલ સંપાદન, ટેસ્ટ રન, git ઓપરેશન્સ અને વેબ ફેચને સપોર્ટ કરે છે.',
          'કાર્ય દાખલ કરો. હું યોજના બનાવું, ટૂલ્સ કૉલ કરીશ, આઉટપુટ ચકાસીશ. લોગ્સ ઇનલાઇન સ્ટ્રીમ થાય છે; ડિફ્સ પૂર્વ-લાગુ પરત આવે છે.',
          'પ્રાકૃતિક ભાષા અથવા રચિત કમાન્ડ સ્વીકારશે. સામાન્ય પ્રવાહ: વાંચો -> યોજના -> પેચ -> ટેસ્ટ -> રિપોર્ટ.',
          'ફાઇલસિસ્ટમ, ટર્મિનલ, git, બ્રાઉઝર, શોધ. ફેરફાર વર્ણવો; હું ડિફ્સ અને ટેસ્ટ આઉટપુટ પરત કરું.'
        ]
      },
      uwu: {
        headlines: [
          'uwu તૈયાર મદદ કરવા!',
          'openamer-san રાહ જોઈ રહ્યું છે',
          '*સૂક્ષ્મ કીબોર્ડ અવાજ*',
          'ચાલો વસ્તુઓ સાથે સુધારીએ!',
          'તમારા આદેશની રાહ જોઈ રહ્યો છું!'
        ],
        bodies: [
          'બગવાળી ફાઇલ અથવા ગોઅવ પેસ્ટ કરો~ હું વાંચીશ, પેચ કરીશ અને ટેસ્ટ કરીશ, ડિફ પર નાની પાંખની છાપ સાથે owo',
          'મને કાર્ય જણાવો, કેટલું પણ નાનું હોય~ હું સ્વચ્છ કમિટ્સ અને સુંદર રિફેક્ટર્સનું વચન આપું છું, nyuu~',
          'તમારો ભૂલ સંદેશ અહીં છોડો! હું ખામી શોધી, સુધારીશ અને ખુશ ટેસ્ટ સુઈટને પાછળ મૂકીશ owo',
          'મને રેપોનો પાથ અથવા બગ આપો, હું તેને સંભાળી લઈશ ઉવુ. ખરાબ કોડ પર ગુસ્સો, તમારા માટે નમ્રતા~',
          'હું ટેસ્ટ ચલાવી શકું, ફાઇલો સંપાદિત કરી શકું અને સમીક્ષા માટે PRs ખોલી શકું. બસ શબ્દ કહો, મિત્ર ઉવુ'
        ]
      }
    },
    fallback: {
      headlines: [
        'આજે આપણે શું ખસેડી રહ્યા છીએ?',
        'તમારા મનમાં શું છે?',
        'OpenAmer શું તપાસે?',
        'આપણે ક્યાંથી શરૂ કરીએ?',
        'કઈ બાબતે ધ્યાન આપવું છે?'
      ],
      bodies: [
        'બગ, બ્રાન્ચ, યોજના અથવા અસ્પષ્ટ વિચાર મોકલો. હું રેપો તપાસીશ અને તેને આગલા નક્કર પગલામાં ફેરવીશ.',
        'કોડ, પ્રશ્ન અથવા અટકેલો ભાગ લાવો. ફેરફાર કરતા પહેલા હું પરિસ્થિતિ સમજીશ.',
        'કાર્ય, નિષ્ફળ પાથ અથવા અધૂરી યોજના મોકલો. હું તેને ક્રિયામાં ફેરવવામાં મદદ કરીશ.',
        'સમસ્યા, ધ્યેય અથવા ફાઇલ લાવો. હું પહેલા તપાસીશ અને આગલું પગલું નક્કર રાખીશ.',
        'તમારી પાસેનો સંદર્ભ મોકલો. હું તેને યોજના અથવા ઉકેલમાં ગોઠવવામાં મદદ કરીશ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} મોડ ચાલુ છે. આપણે શેના પર કામ કરીએ?',
        '${label} OpenAmer ને શું જોવાની જરૂર છે?',
        '${label} મોડ તૈયાર છે.',
        '${label} OpenAmer એ શું હાથ ધરવું જોઈએ?',
        'આપણે ક્યાંથી શરૂ કરીએ?'
      ],
      bodies: [
        'કાર્ય, ફાઇલ કે કાચો વિચાર મોકલો. હું તમારો ગોઠવેલો વોઇસ વાપરીશ અને કામ આ રેપોમાં જ આધારિત રાખીશ.',
        'સંદર્ભ કે અટકેલો ભાગ લાવો. હું તમારા ગોઠવેલા વ્યક્તિત્વને અનુરૂપ થઈશ.',
        'સમસ્યા, ફાઇલ કે વિચાર મોકલો. હું તમે ગોઠવેલું વ્યક્તિત્વ અનુસરીશ.',
        'કાર્ય અહીં મૂકો. હું કામ રેપોમાં જ આધારિત રાખીશ.',
        'મને સંદર્ભ આપો અને હું ${label} મોડમાં જવાબ આપીશ.'
      ]
    }
  },
  menu: {
    file: 'ફાઇલ',
    view: 'જુઓ',
    agent: 'એજન્ટ',
    help: 'મદદ',
    newSession: 'નવી સત્ર',
    settings: 'સેટિંગ્સ',
    sidebar: 'સાઇડબાર',
    fileBrowser: 'ફાઇલ બ્રાઉઝર',
    layoutEditor: 'લેઆઉટ સંપાદક',
    skills: 'કૌશલ્ય',
    cron: 'શેડ્યુલ કરેલ કામો',
    profiles: 'પ્રોફાઇલ્સ',
    agents: 'એજન્ટો',
    artifacts: 'કલાકૃતિઓ',
    keybinds: 'કીબોર્ડ શોર્ટકટ્સ',
    about: 'OpenAmer વિશે',
    search: 'શોધો',
    language: 'ભાષા',
    theme: 'થીમ',
    themeLight: 'લાઇટ',
    themeDark: 'ડાર્ક',
    themeSystem: 'સિસ્ટમ'
  }
})
