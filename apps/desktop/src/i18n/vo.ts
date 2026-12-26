import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// vo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const vo = defineLocale({
  sidebar: {
    row: {
      sessionRunning: 'Sesion runo',
      needsInput: 'Bedarf lö din',
      waitingForAnswer: 'Ogtet lö din',
      finishedUnread: 'Fini — ne les',
      backgroundRunning: 'Bakhgrund task runo',
      renamed: 'Nomen sükod',
      renameFailed: 'Nomen sükod nolik',
      renameTitle: 'Sesion nomen sükodo',
      renameDesc: 'Dät chatta memorable titulo pos. Läsig lös tel lös.',
      untitledPlaceholder: 'Namenlöse sesion',
      ageNow: 'nu',
      pin: 'Pinü',
      unpin: 'Unpinü',
      copyId: 'Kopü ID',
      export: 'Eksportü',
      branchFrom: 'Brans',
      rename: 'Namnem',
      archive: 'Arkiiv',
      newWindow: 'Nü venü',
      hideTabBar: 'Hidü tabbar',
      openInNewTab: 'Open in nü tab',
      copyIdFailed: 'No binom kopü sesion-ID',
      sessionActions: 'Sesion aktsions',
      openInSplit: 'Opena in split',
      actionsFor: title => `Aktiones pro ${title}`,
      handoffOrigin: platform => `Tradedom fun ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Çat ${id}`,
      ageDay: 'del',
      ageHour: 'düp',
      ageMin: 'minut'
    },
    dateDivider: {
      today: 'Düso taro',
      yesterday: 'Aruvo',
      thisWeek: 'Düso vun ta',
      lastWeek: 'Ofala vun ta',
      thisMonth: 'Düso monato'
    },
    projects: {
      staleBackend:
        'Updatü de OpenAmer bakend, as structü projektas — din bakend is eli as this desktop-app (Stellungs → Lünekams → Bakend).',
      deleteConfirm: 'This removü de säpü projekt from OpenAmer. Fails, git repos, and wurmtrais bleib unplamü.',
      startWork: 'Nü wurmtrai',
      newWorktreeTitle: 'Nü wurmtrai',
      newWorktreeDesc: 'Namnem de brans pro this wurmtrai.',
      branchPlaceholder: 'eg. me-feature',
      baseBranchPlaceholder: 'Sük bransas…',
      baseBranchNone: 'No bransas ekäs',
      startWorkFailed: 'No binom structü wurmtrai',
      convertBranch: 'Konvertü brans…',
      convertBranchTitle: 'Konvertü brans',
      convertBranchDesc: 'Open utcheckü bransas, or structü a wurmtrai pro en fri brans.',
      convertBranchPlaceholder: 'Sük bransas…',
      convertBranchInstead: 'Konvertü en existü brans',
      branchOpenExisting: 'Open',
      branchSwitchHome: 'Hweil home',
      branchCreateWorktree: 'Nü wurmtrai',
      branchesLoading: 'Ladü bransas…',
      noBranches: 'No bransas ekäs',
      removeWorktree: 'Removü wurmtrai',
      removeWorktreeFailed: 'No binom removü wurmtrai (nochained chanses?)',
      removeWorktreeConfirm:
        'Removü it from git (deletü de wurmtrai direktori; de brans bleib), or nur hidü de lane from de sidebar and löü de wurmtrai on disk.',
      removeWorktreeDirty:
        'This wurmtrai het nochained chanses. Forse-removü it (discardü de chanses), or nur hidü de lane and behaltü it on disk.',
      forceRemove: 'Forse removü',
      back: 'All projektas',
      sectionLabel: 'Projekis',
      newButton: 'Nulik projekt',
      createTitle: 'Nulik projekt',
      createDesc: 'Noman bal werkstat e adon bal o plü foldeis.',
      renameTitle: 'Renoman projekt',
      addFolderTitle: 'Adon folde',
      namePlaceholder: 'p.ex. Skunkworks',
      foldersLabel: 'Foldeis',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Vat binon dis projekt büt? (sevob in IDEA.md)',
      ideaGenerate: 'Genera ide',
      ideaGenerating: 'Genera…',
      ideaShuffle: 'Mik modeli',
      noFolders: 'Nul foldes ad nü.',
      addFolder: 'Ad folde',
      primaryBadge: 'prim',
      removeFolder: 'Rimu',
      create: 'Krea',
      menu: 'Projekt aksions',
      menuRename: 'Renama',
      menuAppearance: 'Aparans',
      noColor: 'Nul kolor',
      menuAddFolder: 'Ad folde',
      menuSetActive: 'Set aktiv',
      menuDelete: 'Deleta',
      reveal: 'Revela in folde',
      copyPath: 'Kopi pat',
      removeFromSidebar: 'Hida de sidebar',
      createFailed: 'No kan krea projekt',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Öpen ${label}`,
      reorder: label => `Reordona ${label}`,
      toggle: label => `Kanala ${label} sesiones`
    },
    loading: 'Ladü…',
    loadMore: 'Lodü plo',
    nav: {
      'new-session': 'Nul sesion',
      skills: 'Mägans',
      messaging: 'Mesedän',
      artifacts: 'Artefakts'
    },
    searchAria: 'Sük sesions',
    searchPlaceholder: 'Sük sesions…',
    clearSearch: 'Lir sük',
    noMatch: query => `Nul sesions matx “${query}”.`,
    results: 'Resultäns',
    pinned: 'Fikad',
    sessions: 'Sesions',
    cronJobs: 'Kron vörks',
    groupAriaGrouped: 'Mon sesions vi ün list',
    groupAriaUngrouped: 'Grupp sesions pa vörkplas',
    showProjects: 'Sevom projekis',
    showSessions: 'Sevom sesiones',
    groupTitleGrouped: 'Desgrupan sesiones',
    groupTitleUngrouped: 'Grupan pa werkstat',
    allPinned: 'Äls her binon fiksat. Defiksan bal chat por sevom it in nünikis.',
    shiftClickHint: 'Shift-klik bal chat por fiksan',
    noWorkspace: 'Nul werkstat',
    noProject: 'Nul projekt',
    projectEmpty: 'Nul sesiones nün',
    noSessions: 'Nul sesiones nün',
    newSessionIn: label => `Nulik sesion in ${label}`,
    showMoreIn: (count, label) => `Mon ${count} mot in ${label}`,
    loadCount: step => `Loda ${step} mot`
  },
  composer: {
    message: 'Messa',
    placeholderStarting: 'OpenAmer starto...',
    placeholderReconnecting: 'OpenAmer no kone...',
    placeholderFollowUp: 'Folg messa sendo',
    startVoice: 'Stimmdiskusio starto',
    queueMessage: 'Messa in listo',
    steer: 'Aktu runo stiaro',
    stop: 'Stoppo',
    send: 'Sendo',
    speaking: 'Toko',
    transcribing: 'Transkribo',
    thinking: 'Tenko',
    muted: 'Mutiko',
    listening: 'Lauso',
    muteMic: 'Mikrofon mutiko',
    unmuteMic: 'Mikrofon nemutiko',
    stopListening: 'Lausop stoppo e messa sando',
    stopShort: 'Stoppo',
    endConversation: 'Stimmdiskusio endo',
    endShort: 'Endo',
    stopDictation: 'Diktando stoppo',
    wakingProfile: profile => `Vakob ${profile}…`,
    newSessionPlaceholders: [
      'Vat bino om konstruam?',
      'Dona Openamer un task',
      'Vat binon in yuf pens?',
      'Deskriba vat yu nid',
      'Vat sulo om takla?',
      'Fraga öko',
      'Kömosi mit gol'
    ],
    followUpPlaceholders: [
      'Sendi folowap',
      'Adi pli kontekst',
      'Finigi peton',
      'Vat secedon?',
      'Hali om gangön',
      'Püxi om plu',
      'Adapti o kontinyu'
    ],
    transcribingDictation: 'Transkribän diktat',
    voiceDictation: 'Vöd diktat',
    speakReplies: 'Lisi respons laudik',
    stopSpeakingReplies: 'Stöp lisen respons laudik',
    lookupLoading: 'Sekan üp…',
    lookupNoMatches: 'Nul matc.',
    lookupTry: 'Probi',
    lookupOr: 'o',
    commonCommands: 'Komün komans',
    hotkeys: 'Hotkis',
    helpFooter: 'Öpni ful panel · bakspes dismisi',
    commandDescs: {
      '/help': 'Ful list ov komans + hotkis',
      '/clear': 'komencän nu sesion',
      '/resume': 'resumön priora sesion',
      '/details': 'kontrolön detali niveli transkripti',
      '/copy': 'kopiön selekt o lasta assistenti mesed',
      '/quit': 'exitön openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referön failis, foldis, urls, git',
      'composer.slash': 'slash komando palet',
      'composer.help': 'tis kwik help (deletön por dismissön)',
      'composer.sendNewline': 'sendön · Shift+Enter por nü lin',
      'composer.sendQueued': 'sendön näxst kued turn',
      'keybinds.openPanel': 'al klaviatür shortcuts',
      'composer.cancel': 'klos popover · cancelön run',
      'composer.history': 'cikl popover / history'
    },
    attachUrlTitle: 'atachän URL',
    attachUrlDesc: 'Openamer vil fetc tis paged e inkludön om as kontext por tis turn.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkludön tä ful URL, z.B. ',
    attach: 'Atachän',
    queued: count => `${count} Kued`,
    queuedPaused: count => `${count} Kued — pausad`,
    attachmentOnly: 'Vegiläd-ünik vänd',
    emptyTurn: 'Vaküik vänd',
    attachments: count => `${count} vegiläd${count === 1 ? '' : 's'}`,
    editingInComposer: 'Redakom in komposator',
    editingQueuedInComposer: 'Redakom ködönik vänd in komposator',
    queueEdit: 'Redakom',
    queueSendNext: 'Näxik',
    queueSend: 'Sedöm',
    queueDelete: 'Delöm',
    queueResume: 'Resümom',
    queueResumeTip: 'Pausod fa Stop — resümom sedom ködönik vänds',
    queueStuckTitle: 'Ködönik mesäd no sedom',
    queueStuckBody: 'Ködönik vänd blibof flidom sedom. Omi bin gletik in köd — provom sedom om zänik.',
    previewUnavailable: 'Prävü no döpik',
    previewLabel: label => `Prävü ${label}`,
    couldNotPreview: label => `No känom prävü ${label}`,
    removeAttachment: label => `Rimom ${label}`,
    dictating: 'Diktom',
    preparingAudio: 'Preparom audio',
    speakingResponse: 'Spikom respons',
    readingAloud: 'Lisant lautik',
    themeSuggestions: 'Skritop tema sugestiones',
    noMatchingThemes: 'Nul tema matxik.',
    themeTryPre: 'Proba ',
    themeTryPost: '.',
    attachLabel: 'Ataca',
    files: 'Dats…',
    folder: 'Maps…',
    images: 'Ims…',
    pasteImage: 'Glipa im',
    url: 'URL…',
    promptSnippets: 'Promt snipets…',
    tipPre: 'Konsil: tipa ',
    tipPost: ' por referer dats inline.',
    snippetsTitle: 'Promt snipets',
    snippetsDesc: 'Sel starta promt por läs in komposer.',
    dropFiles: 'Läs dats por ataca',
    dropSession: 'Läs por länk dis çat',
    snippets: {
      codeReview: {
        label: 'Kod revü',
        description: 'Revü dis nünik änd por regresions, falid rand kas, e mankant tests.',
        text: 'Binsitom revisom dis pro bugans, regressions, e absentik probas.'
      },
      implementationPlan: {
        label: 'Plän realisation',
        description: 'Skizom akses bifo tuçom kod, så diff restom fokusat.',
        text: 'Binsitom façom kurt realisation plän bifo çanjem kod.'
      },
      explainThis: {
        label: 'Klarom dis',
        description: 'Ganomträversom vi selektet kod funkcionas e ligom ki çef datans.',
        text: 'Binsitom esplikom vi dis funkcionas e montrom mi çef datans.'
      }
    },
    promptLab: {
      title: 'Prompt-laboratorium',
      description: 'Söka, bloda bi tema, ova löik prompts.',
      searchPlaceholder: 'Hev prompts',
      saved: 'Saval prompts',
      savedEmpty: 'No saval prompts yet',
      topicsTitle: 'Tems',
      showLess: 'Displa mino',
      showMore: 'Displa ve',
      filterAll: 'Alik',
      filterCore: 'OpenAmer',
      filterOwn: 'Mina',
      empty: 'No prompt lebt',
      emptyHint: 'Töik othem tema ova elidö söka.',
      newPrompt: 'Nü prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompt tekst ko [plaholders]',
      savePrompt: 'Saval prompt',
      cancelPrompt: 'Anulö',
      bookmark: 'Bukmarka prompt',
      unsavePrompt: 'Rovö bukmark',
      removePrompt: 'Delet prompt',
      suggestedByCore: 'Sugested de OpenAmer',
      createdByYou: 'Kreata de äs',
      insertHint: 'on prompt insera it in de komposer',
      topics: {
        analyze: 'Analisa',
        ask: 'Säk',
        assist: 'Hülp',
        followUp: 'Folog',
        code: 'Kod',
        create: 'Sif',
        edit: 'Redak',
        learn: 'Lär',
        optimize: 'Optimo',
        personalize: 'Personali',
        prepare: 'Prepar',
        troubleshoot: 'Trublesut'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Kontrast AI-hülped analüis e manual analüis dö [bälid]: stärks, blind plis, e hvat metod binom velsi velsi käs.',
          title: 'Kontrast AI e manual analüis'
        },
        'compare-options': {
          body: 'Lisd favors e nadels [Option A] e [Option B] dö [projekt] aginst sams kriteris, eik rökom ünam dö räson.',
          title: 'Väg opšons A e B'
        },
        'compare-history': {
          body: 'Kontrast hü [projekts or apüks] prävägten dö [time range] e utnim lärpas hü no eik aplik.',
          title: 'Kontrast löp prävägt'
        },
        'summarize-differences': {
          body: 'Sumarize esend differenses [tool 1] e [tool 2] dö [use case] in tabul: kapabil, kost, mük, risk.',
          title: 'Sumarize instrument differenses'
        },
        'root-cause': {
          body: 'Analüse [symptom] e separat röt kaus e sekundär efekt. Dö ek hipotez nemek kontroll hü falsifik e.',
          title: 'Separat kaus e symptom'
        },
        'measure-claim': {
          body: 'Meno mein pos [claim]. Defino eksakt mezür hü prüf or disprüf e, eik run e e raporto num.',
          title: 'Vänd pos in mezür'
        },
        'clarify-scope': {
          body: 'Befor du implement [task], sük mi fiv questis hü repons mosti vänd disain.',
          title: 'Klarifio befor builden'
        },
        'challenge-assumptions': {
          body: 'Listik olöf asumpciunon pülanin lüf [area]. Markon lüf vöfifikad e lüf gueson.',
          title: 'Exponon hiden asumpciunon'
        },
        'whats-missing': {
          body: 'Süf lüf missin lüf [goal] don? Nemön gapon in evidencen, teston, docon e error handling sepuläli.',
          title: 'Süf lüf stil missin'
        },
        'decision-record': {
          body: 'Scribon short decision record lüf [decision]: context, options considerad, choice, consequences, e süf reverseon it.',
          title: 'Scribon decision record'
        },
        'second-opinion': {
          body: 'Acton as skeptical reviewer lüf [plan or code]. Süf lüf beton it breaks first, e süf lüf cheapest guard against that?',
          title: 'Geton second opinion'
        },
        'plan-my-day': {
          body: 'Sorton open work in project lüf impact e pickon three things I should do today, vec reason lüf each.',
          title: 'Planon my day'
        },
        'summarize-thread': {
          body: 'Summarizon conversation: decisions mad, open questions, e süf happens next. Keepon it under 150 words.',
          title: 'Summarizon thread'
        },
        'draft-reply': {
          body: 'Drafton reply lüf [message] in my voice: short, factual, no filler. Nemön one thing I stil need lüf them.',
          title: 'Drafton reply'
        },
        checklist: {
          body: 'Turnon [goal] into ordered checklist vec verification step per item, so nothing can be marked don without evidence.',
          title: 'Turnon this into checklist'
        },
        'meeting-notes': {
          body: 'Turnon notes into action items vec owner e next step, then liston süf lüf stil undecided.',
          title: 'Noets ad dunots'
        },
        'resume-work': {
          body: 'Readon current state lüf project e tellon me exactly süf we stopped, süf lüf vöfifikad, e single next step.',
          title: 'Resumon süf we stopped'
        },
        'find-open-todos': {
          body: 'Searchon project lüf TODO, FIXME e half-finished code paths, then rankon them by risk if left alone.',
          title: 'Findon open ends'
        },
        'recap-session': {
          body: 'Recapon last session on [topic]: süf changed on disk, süf lüf only claimed, e süf stil needs proof.',
          title: 'Recapon last session'
        },
        'catch-up-changes': {
          body: 'Showon me süf changed in repo since [date or commit] e separateon behaviour changes lüf refactors e formatting.',
          title: 'Käpükolöf loföns'
        },
        'restore-context': {
          body: 'Rikonolöf nükontekst pö [task] löpö repo e nütöns: nüt lüköf, nüt tistöf, e nüt büköf.',
          title: 'Ristörölöf nükontekst'
        },
        'code-review': {
          body: 'Rivevölöf lüföns pö regresiöns, lüföns lüfölöf e tistöns nüt lüköf. Raportölöf pö sevöriti, pö fil e lin.',
          title: 'Kod-rivevöl'
        },
        'implementation-plan': {
          body: 'Scribölöf korta implementöl-plan pöfön kod-tüköf: fils, ordör loföns, risköns, e nüt tistöf.',
          title: 'Implementöl-plan'
        },
        'explain-this': {
          body: 'Explikölöf nüt lüköf e pükölöf nü-fils: entri-pöint, dat-flö, e nüt nüt-obvios.',
          title: 'Explikölöf nüt kod'
        },
        'write-tests': {
          body: 'Scribölöf tistöns nüt lüköf, inkludölöf ün tist pöfön faliöf. Runölöf e sükölöf output.',
          title: 'Scribölöf tistöns nüt lüköf'
        },
        'find-bug': {
          body: 'Findölöf nüt [symptom] lüköf. Formölöf ün hipotez, pruvölöf o kilölöf pö mensuröl, e nüt loföf kod.',
          title: 'Findölöf bug'
        },
        'tighten-diff': {
          body: 'Redukölöf nüt loföns pö smallest diff pö solöv problem. Listölöf nüt lüfölöf e nüt.',
          title: 'Kipölöf diff korta'
        },
        'scaffold-feature': {
          body: 'Scaffoldölöf [feature] end-to-end: dat-model, entri-pöint, tistöns e doks. Namölöf evri fil.',
          title: 'Scaffoldölöf feature'
        },
        'write-readme': {
          body: 'Scribölöf README pö nüt projek: nüt lüköf, nüt runöl, nüt pruvöl, e nüt limitöns.',
          title: 'Scribölöf README'
        },
        'api-endpoint': {
          body: 'Adölöf endpoint pö [resource]: rut, validöl, errör-kasöns e ün tist pö kas. Folölöf existing paterns.',
          title: 'Adölöf endpoint'
        },
        'ui-component': {
          body: 'Buildölöf [component] pö existing primitivs: states pö loading, empty, errör e full, plus keyboard-akses.',
          title: 'Buildölöf UI-komponent'
        },
        'sample-data': {
          body: 'Generölöf realistic sample-dat pö [entity]: 20 rows pö edge-kasöns pö UI.',
          title: 'Generölöf sample-dat'
        },
        'rename-across': {
          body: 'Renomä [old name] ä [new name] obolöf, inklusiv tistons, dokums e konfig. Göf li listöf poföf editon.',
          title: 'Renomä obolöf kod'
        },
        'extract-function': {
          body: 'Ekstrak [block] in nömik fonksion pü tiston. Kép behaviour identik e söl why li nöm ok.',
          title: 'Ekstrak fonksion'
        },
        'migrate-api': {
          body: 'Migrat [call site] ä [new API]. Listöf obolöf behaviour difen e kovä lü pü tiston.',
          title: 'Migrat ä növ API'
        },
        'update-deps': {
          body: 'Updat [dependency] ä növ kompatibil version, rön li checks, e raportöf what brok pü li difflöf fixon.',
          title: 'Updat dependens'
        },
        'format-pass': {
          body: 'Rön li formatter ob [path] as sepärit commit so li növ real change ok readabil. Provä li diff ok formatting only.',
          title: 'Paset fomätama te'
        },
        'tour-codebase': {
          body: 'Givöf me reading tour ob kod: li fünf fileslöf explain most, in li rit ordör, pü one sentens each.',
          title: 'Tour ob kod'
        },
        'teach-concept': {
          body: 'Täc me [concept] startön pü what I already knöv ob [related thing], pü one worked example e one trap.',
          title: 'Täc li concept'
        },
        'trace-dataflow': {
          body: 'Träc [value] pü where it entärs li sistem ä where it ok storäd e renderäd. Nöm each hop pü file e fonksion.',
          title: 'Träc li data flow'
        },
        'quiz-me': {
          body: 'Quiz me ob [topic] pü fünf questionslöf get harder, then explain li ones I miss.',
          title: 'Säkolöd obi'
        },
        'reading-list': {
          body: 'Givöf me short reading list ob [topic]: primär sources first, pü each one what it answärs e what it not.',
          title: 'Curat reading list'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] e nöm li top three costs pü numbers. Change nothing until li measurement ok repeatäd.',
          title: 'Profil li hot path'
        },
        'reduce-tokens': {
          body: 'Cut li token cost ob [prompt or request] pü half without losön li partslöf change li answär. Göf li before e after.',
          title: 'Reduc token cost'
        },
        'cache-plan': {
          body: 'Design li cache pü [call]: key, invalidation, staleness risk e li tiston provön stale read cannot happen.',
          title: 'Adon kache'
        },
        'query-tuning': {
          body: 'Maki [query] fasik e lofö lofö plän pöl e pos. If plän nüt pölö, lofö e stop.',
          title: 'Tünon query'
        },
        'bundle-size': {
          body: 'Explikon what maki [bundle] grow pöl [size] e removon it sin nüt change behaviour. Provon size diff.',
          title: 'Srinkon bundle'
        },
        'set-tone': {
          body: 'From now on ansüron in [tone, e.g. blunt and short]. Keep code e commits in English.',
          title: 'Seton tone'
        },
        'set-format': {
          body: 'Ansüron result first, then max üç support lin. No preamble, no summary pos.',
          title: 'Seton ansür format'
        },
        'define-boundaries': {
          body: 'Remembon rules fül project: always [do this], never [do that]. Applyon sin askon again.',
          title: 'Definon do e do not'
        },
        'remember-context': {
          body: 'Storeon as durable context: [fact]. Useon in future sessions sin askon.',
          title: 'Remembon context'
        },
        'explain-my-style': {
          body: 'Readon last messages e describeon working style in fünf points, then lofö what you should change.',
          title: 'Readon style'
        },
        'release-checklist': {
          body: 'Writeon release checklist fül [version]: what verified, what ships, what announced, e rollback trigger.',
          title: 'Lised libükama'
        },
        'migration-plan': {
          body: 'Writeon migration plan fül [change]: order of steps, what runs twice safely, e how verify each stage.',
          title: 'Plän migama'
        },
        'test-plan': {
          body: 'Writeon test plan fül [feature]: cases that matter, one test each, e which one write first.',
          title: 'Plän testa'
        },
        'risk-register': {
          body: 'Liston risks of [plan] with likelihood, impact e cheapest early signal fül each.',
          title: 'Registar riskas'
        },
        'rollback-plan': {
          body: 'Writeon rollback plan fül [change]: exact steps back, what data must preserve, e how provon rollback worked.',
          title: 'Plän gevega'
        },
        'debug-repro': {
          body: 'Pükon obolük reproduction li [bug] e gödön li faliön. Nu fix pükon obolük repro li reliable.',
          title: 'Pükon reproduction'
        },
        'read-stacktrace': {
          body: 'Löf obolük stack trace, nemön obolük first frame li our, e gödön what state li code li at that point.',
          title: 'Löf stack trace'
        },
        'flaky-test': {
          body: 'Findön why [test] li flaky: li timing, shared state o environment? Reportön evidence, then fixön cause.',
          title: 'Tameön flaky test'
        },
        'env-diff': {
          body: 'Compareön environment where [thing] works vö [thing] fails: versions, paths, env vars, permissions.',
          title: 'Compareön environments'
        },
        'recover-state': {
          body: 'State li broken: [symptom]. Determineön what li intact, back it up, then repairön vö one verifiable step at a time.',
          title: 'Recoverön broken state'
        }
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'No pos-rok YOLO',
    unknownProfile: 'Profil nenöpik',
    setProfileFailed: 'Profil no setiko',
    sttDisabled: 'Kodäto se sesaglob no gebo lä settings.',
    stopFailed: 'Stopp no äran',
    regenerateFailed: 'No generate no äran',
    editFailed: 'Edit no äran',
    resumeFailed: 'Resume no äran',
    resumeStrandedTitle: 'No kar load ses',
    resumeStrandedBody:
      'Koneksion lä ses no äran, autodret retries no sävan. Kontrollar pos gateway tö, ob tö tra ven.',
    resumeRetry: 'Tra ven',
    nothingToBranch: 'Nop branch',
    branchNeedsChat: 'Starta ob resume chat ven, kote branch.',
    sessionBusy: 'Ses bisik',
    branchStopCurrent: 'Stopp current turn ven, kote branch chat.',
    branchNoText: 'Dis msg no het tekst vo branch.',
    branchFailed: 'Branch no äran',
    deleteFailed: 'Delete no äran',
    archived: 'Arkivad',
    archiveFailed: 'Arkiv no äran',
    cwdChangeFailed: 'Arbeitskatalog no peşed',
    cwdStagedTitle: 'Arbeitskatalog stajad',
    cwdStagedMessage: 'Starta desktop backend ven, vo applic cwd peşos lä active ses.',
    modelSwitchFailed: 'Model no peşed',
    sessionExported: 'Ses exportad',
    sessionExportFailed: 'No export ses',
    imageSaved: 'Imäg spared',
    downloadStarted: 'Download startad',
    restartToUseSaveImage: 'Starta OpenAmer Desktop ven, vo nu Save Image.',
    restartToSaveImages: 'Starta OpenAmer Desktop ven, vo sparem imägs',
    imageDownloadFailed: 'Imäg download no äran',
    openImage: 'Öp imäg',
    downloadImage: 'Download imäg',
    savingImage: 'Sparem imäg',
    imagePreviewFailed: 'Imäg preview no äran',
    imageAttach: 'Atat imäg',
    imageWriteFailed: 'No skriv imäg lä diske.',
    imageAttachFailed: 'Atat imäg no äran',
    attachImages: 'Atat imägs',
    clipboard: 'Klikbord',
    audioReadFailed: 'No künön lisenön rekodät audio',
    sessionUnavailable: 'Sesion nedisponibl',
    createSessionFailed: 'No künön kreön ün nü sesion',
    promptFailed: 'Promt flid',
    providerCredentialRequired: 'Aded kredential provider bifo sended ol mesaj.',
    emptySlashCommand: 'Vöid slash-kommand',
    desktopCommands: 'Desktop-kommands',
    skillCommandsAvailable: count => `${count} habil kommands venik.`,
    warningLine: message => `Varn: ${message}`,
    yoloArmed: 'YOLO armat pro dis chat',
    yoloOff: 'YOLO of',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pro dis sesion`,
    yoloTitle: 'Yolo',
    profileStatus: current =>
      `Profil: ${current}. Uze /profil <nam> o "Nulik sesion" elektil pro komensed chat in oter profil.`,
    noProfileNamed: (target, available) => `Nul profil namik "${target}". Venik: ${available}`,
    newChatsProfile: name => `Nulik chats uze profil ${name}.`,
    branchTitle: n => `Skis: Branc #${n}`,
    noClipboardImage: 'Nul bild trovit in klipbord',
    clipboardPasteFailed: 'Klipbord past flid',
    dropFiles: 'Lased failes',
    handoff: {
      pickPlatform: 'Elekt destin',
      success: platform => `Transfed a ${platform}. Resumed hir koytem.`,
      systemNote: platform => `↻ Transfed a ${platform} — resumed hir koytem.`,
      failed: error => `Lifom fälid: ${error}`,
      timedOut: 'Tem fätom vätän pro yel gayt. Bin `openamer gateway` lufom?'
    }
  },
  common: {
    apply: 'Apliko',
    back: 'Züru',
    save: 'Sefo',
    saving: 'Sefom…',
    cancel: 'Kanseko',
    change: 'Çanjo',
    choose: 'Seliko',
    clear: 'Kliriko',
    close: 'Kloso',
    collapse: 'Foldo',
    confirm: 'Konfirmo',
    connect: 'Koneko',
    connecting: 'Konekom',
    continue: 'Kontinüo',
    copied: 'Kopiom',
    copy: 'Kopio',
    copyFailed: 'Kopio flop',
    delete: 'Delo',
    docs: 'Doks',
    done: 'Finom',
    error: 'Erör',
    expand: 'Völad',
    failed: 'Misslög',
    formatJson: 'Formataj JSON',
    free: 'Frei',
    loading: 'Lädön…',
    notSet: 'No stad',
    refresh: 'Refreš',
    remove: 'Remov',
    replace: 'Replaz',
    retry: 'Retri',
    run: 'Lauf',
    send: 'Sedön',
    set: 'Stad',
    skip: 'Nedunön',
    update: 'Updat',
    tryHint: term => `Proba “${term}”`,
    on: 'Onik',
    off: 'Of'
  },
  fileMenu: {
    revealFinder: 'Revel in Finder',
    revealExplorer: 'Hiện trong File Explorer',
    revealFileManager: 'Mở thư mục chứa',
    revealInSidebar: 'Hiện trong cây tệp',
    copyPath: 'Sao chép đường dẫn',
    copyRelativePath: 'Sao chép đường dẫn tương đối',
    rename: 'Đổi tên…',
    delete: 'Xóa',
    renameTitle: 'Đổi tên',
    renameLabel: 'Tên mới',
    deleteTitle: name => `Xóa ${name}?`,
    deleteBody: 'Nó sẽ được chuyển vào Thùng rác — bạn có thể khôi phục từ đó.',
    pathCopied: 'Đã sao chép đường dẫn'
  },
  boot: {
    ready: 'OpenAmer Desktop đã sẵn sàng',
    desktopBootFailedWithMessage: message => `Khởi động Desktop thất bại: ${message}`,
    steps: {
      connectingGateway: 'Đang kết nối cổng desktop trực tiếp',
      loadingSettings: 'Đang tải cài đặt OpenAmer',
      loadingSessions: 'Đang tải các phiên gần đây',
      startingDesktopConnection: 'Đang bắt đầu kết nối desktop',
      startingOpenAmerDesktop: 'Đang khởi động OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Tiến trình nền OpenAmer đã thoát.',
      backgroundExitedDuringStartup: 'Proses bakgrundik OpenAmer eblibom dun start.',
      backendStopped: 'Proses bak stöpom',
      desktopBootFailed: 'Skritabel start faliom',
      gatewayConnectionLost: 'Koneksion ad yul pälom',
      gatewaySignInRequired: 'Yul sain-in nödik',
      ipcBridgeUnavailable: 'Skritabel IPC pont ne-dobik.'
    },
    failure: {
      title: 'OpenAmer no startik',
      description: 'Yul bak no kom. Provü voni baks rekoverik sil. Nul hie delit vüra çats o settings.',
      remoteTitle: 'Yul distanik sain-in nödik',
      remoteDescription:
        'Vüra sesion yul distanik expirom. Sain-in zänom ad re-konekt. Nul hie delit vüra çats o settings.',
      retry: 'Reprovü',
      repairInstall: 'Repar instäl',
      useLocalGateway: 'Uzil yul lokalik',
      gatewaySettings: 'Yul konfigurats',
      back: 'Bak',
      openLogs: 'Lef logi',
      repairHint: 'Repar re-ronom instälador e kan tak pauc minuts on masin nifik.',
      remoteSignInHint: signInLabel =>
        `Sain-uton fon sesion navigat distanik sefik, po lefom ${signInLabel}. Uzil yul lokalik ad sving ad backend bundlik vice.`,
      signOutAndSignIn: 'Sain-ut & sain-in',
      remoteFailureHint: 'Chek URL yul e sain-in sil konfigurats yul, o sving ad yul lokalik.',
      hideRecentLogs: 'Hidom nünik logs',
      showRecentLogs: 'Sevom nünik logs',
      signedInTitle: 'Insinöd',
      signedInMessage: 'Reikonektön al yel gateway…',
      signInIncompleteTitle: 'Insinön no komplätik',
      signInIncompleteMessage: 'Yel login fenetr klosäd bifo autentifikon finäd.',
      signInFailed: 'Insinön missuksesäd',
      signInToRemoteGateway: 'Insinön al yel gateway',
      signInWithProvider: provider => `Insinön mit ${provider}`,
      identityProvider: 'Ol identitet proväda'
    }
  },
  notifications: {
    region: 'Notifikes',
    hide: 'Hidom',
    show: 'Sevom',
    more: count => `${count} plu ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Klarik al',
    dismiss: 'Ignorom notifike',
    details: 'Detales',
    copyDetail: 'Kopi detale',
    copyDetailFailed: 'No kan kopi notifike detale',
    backendOutOfDateTitle: 'Backend no aktualik',
    backendOutOfDateMessage:
      'Vob OpenAmer backend binon äldik ka dis desktop build e meibinon no vörobik korektik. Updatön por alinim olis.',
    installMethodUnsupportedTitle: 'No suportat install metod',
    updateOpenAmer: 'Updatön OpenAmer',
    updateReadyTitle: 'Update pret',
    updateReadyMessage: count => `${count} nuf ändag${count === 1 ? '' : 's'} fädik.`,
    seeWhatsNew: 'Lukon vat binon nuf',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT bédeom ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs refudom API key (401).',
      gatewayAuthFailed: 'Gateway autentifikat failon — chekon vob API_SERVER_KEY.',
      methodNotAllowed:
        'Dis desktop backend refudom dat request (405 Method Not Allowed). Provön restarten OpenAmer Desktop.',
      microphonePermission: 'Mikrofon permes refuson.',
      openaiRejectedApiKey: 'OpenAI refudom API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI refudom API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS bédeom VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigürön spik-to-text por usön vöis mod.',
      couldNotStartSession: 'No kuneom starten vöis session',
      microphoneAccessDenied: 'Mikrofon acces refuson.',
      microphoneConstraintsUnsupported: 'Mikrofon constraints no suportat fon dis aparat.',
      microphoneFailed: 'Mikrofon failon',
      microphoneInUse: 'Mikrofon binon äd in us fon oter app.',
      microphonePermissionDenied: 'Permeis mikrofönik binom refüsöd.',
      microphoneStartFailed: 'No kanom komeins mikrofönik registram.',
      microphoneUnsupported: 'Dis runtime no suporta mikrofönik registram.',
      noMicrophone: 'Nen mikrofön binom fündom.',
      noSpeechDetected: 'Nen spik detektöd',
      playbackFailed: 'Vöd reproduktam failöd',
      recordingFailed: 'Vöd registram failöd',
      transcriptionFailed: 'Vöd transkriptam failöd',
      transcriptionUnavailable: 'Vöd transkriptam no disponibik nün.',
      tryRecordingAgain: 'Proba registram zänö.',
      unavailable: 'Vöd no disponibik'
    },
    native: {
      approvalTitle: 'Aprobam nedik',
      approveAction: 'Aproba',
      rejectAction: 'Refüsa',
      inputTitle: 'Inpot nedik',
      inputBody: 'Openamer vätom jor respond.',
      turnDoneTitle: 'Openamer finom',
      turnDoneBody: 'Respond binom pret.',
      turnErrorTitle: 'Torn failöd',
      backgroundDoneTitle: 'Täg bakgrundik finom',
      backgroundFailedTitle: 'Fägön bakgrundik fälob',
      creditsTitle: 'Kredites'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Program rendring aktiv — fern displat detektet (${reason}). GPU akselerasion disablöd po prevent fliker.`
  },
  billingBlock: {
    titleOpenamer: 'Nul OpenAmer kredites',
    titleProvider: provider => `Nul kredites — ${provider}`,
    fallbackMessage: 'Vob konto nul kredites. Ad kredites po kontinü.',
    openBilling: 'Löf faktur',
    addCredits: 'Ad kredites',
    dismiss: 'Ignor'
  },
  titlebar: {
    hideSidebar: 'Kel sidebar',
    showSidebar: 'Sag sidebar',
    search: 'Sek',
    searchTitle: 'Sek sesiones, vuds, e aciones',
    swapSidebarSides: 'Çanġ sidebar flanks',
    swapSidebarSidesTitle: 'Çanġ sesiones e fail browser flanks',
    hideRightSidebar: 'Kel dext sidebar',
    showRightSidebar: 'Sag dext sidebar',
    muteHaptics: 'Mut haptiks',
    unmuteHaptics: 'Demut haptiks',
    openSettings: 'Löf settings',
    openStarmap: 'Mở đồ thị bộ nhớ',
    openKeybinds: 'Phím tắt',
    layoutEditor: 'Trình chỉnh sửa bố cục',
    layoutEditorTitle: 'Trình chỉnh sửa bố cục — ⌘-click để đặt lại bố cục',
    minimize: 'Minimükön',
    maximize: 'Maximükön',
    closeWindow: 'Färmükön'
  },
  keybinds: {
    title: 'Phím tắt',
    subtitle: open => `Nhấp vào phím tắt để thay đổi · ${open} để mở lại bảng này.`,
    search: 'Tìm phím tắt…',
    rebind: 'Thay đổi',
    reset: 'Đặt lại mặc định',
    resetAll: 'Đặt lại tất cả',
    pressKey: 'Nhấn một phím…',
    set: 'đặt',
    conflictWith: label => `Cũng được gán cho “${label}”`,
    categories: {
      composer: 'Penöp',
      profiles: 'Hồ sơ',
      session: 'Phiên',
      navigation: 'Điều hướng',
      view: 'Xem'
    },
    actions: {
      'keybinds.openPanel': 'Mở phím tắt',
      'nav.commandPalette': 'Mở bảng lệnh',
      'nav.commandCenter': 'Löfom zentrum komandom',
      'nav.settings': 'Löfom stelats',
      'nav.profiles': 'Löfom profils',
      'nav.skills': 'Löfom kapabs',
      'nav.messaging': 'Löfom mesed',
      'nav.artifacts': 'Löfom artefaks',
      'nav.cron': 'Löfom vöks planats',
      'nav.agents': 'Löfom agents',
      'session.new': 'Nulik sesion',
      'session.newTab': 'Nulik tab sesion',
      'session.newWindow': 'Nulik fönster',
      'session.next': 'Sekwent sesion',
      'session.prev': 'Präcedent sesion',
      'session.slot.1': 'Çanom a sesion lastik 1',
      'session.slot.2': 'Çanom a sesion lastik 2',
      'session.slot.3': 'Çanom a sesion lastik 3',
      'session.slot.4': 'Çanom a sesion lastik 4',
      'session.slot.5': 'Çanom a sesion lastik 5',
      'session.slot.6': 'Çanom a sesion lastik 6',
      'session.slot.7': 'Çanom a sesion lastik 7',
      'session.slot.8': 'Svitom ad resen sesion 8',
      'session.slot.9': 'Svitom ad resen sesion 9',
      'session.focusSearch': 'Sek sesions',
      'session.togglePin': 'Fik / defik nün sesion',
      'workspace.newWorktree': 'Ne vörktre',
      'composer.focus': 'Fokus komponer',
      'composer.modelPicker': 'Öpen model pik',
      'composer.voice': 'Start / stop vöd spik',
      'view.toggleSidebar': 'Cang sesion saidbar',
      'view.toggleRightSidebar': 'Cang fail brauser',
      'view.toggleReview': 'Cang revü pan',
      'view.showFiles': 'Sig fail brauser',
      'view.showTerminal': 'Cang terminal',
      'view.newTerminal': 'Ne terminal',
      'view.nextTerminal': 'Pos terminal',
      'view.prevTerminal': 'Pre terminal',
      'view.closeTerminal': 'Tap terminal',
      'view.terminalSelection': 'Mit terminal gewählt ad komponer',
      'view.closeTab': 'Tap tab',
      'view.reopenTab': 'Näp öpen tap tab',
      'view.flipPanes': 'Cangon bords del bords-menü',
      'appearance.toggleMode': 'Cangon lit / dik',
      'profile.default': 'Cangon ad standik profil',
      'profile.switch.1': 'Cangon ad profil 1',
      'profile.switch.2': 'Cangon ad profil 2',
      'profile.switch.3': 'Cangon ad profil 3',
      'profile.switch.4': 'Cangon ad profil 4',
      'profile.switch.5': 'Cangon ad profil 5',
      'profile.switch.6': 'Cangon ad profil 6',
      'profile.switch.7': 'Cangon ad profil 7',
      'profile.switch.8': 'Cangon ad profil 8',
      'profile.switch.9': 'Cangon ad profil 9',
      'profile.switch.10': 'Cangon ad profil 10',
      'profile.switch.11': 'Cangon ad profil 11',
      'profile.switch.12': 'Cangon ad profil 12',
      'profile.switch.13': 'Cangon ad profil 13',
      'profile.switch.14': 'Cangon ad profil 14',
      'profile.switch.15': 'Cangon ad profil 15',
      'profile.switch.16': 'Cangon ad profil 16',
      'profile.switch.17': 'Cangon ad profil 17',
      'profile.switch.18': 'Svitom ad profil 18',
      'profile.next': 'Nexa profil',
      'profile.prev': 'Präv profil',
      'profile.toggleAll': 'Toglam äll-profils sicht',
      'profile.create': 'Kreye profil',
      'composer.send': 'Sedöm mesed',
      'composer.newline': 'Inseröm nü lin',
      'composer.steer': 'Stürom löfik tur',
      'composer.queue': 'Küe mesed',
      'composer.sendQueued': 'Sedöm nexa küedik tur',
      'composer.mention': 'Referens dats, foldrs, URLs',
      'composer.slash': 'Släsh kommand palet',
      'composer.help': 'Kwik help',
      'composer.history': 'Sikl popover / histör',
      'composer.cancel': 'Klös popover · cansel lön'
    }
  },
  language: {
    label: 'Spik',
    description: 'Velom spik pro desktop interfäs.',
    saving: 'Sevön spik…',
    saveError: 'Spik updät fail',
    switchTo: 'Svitom spik',
    searchPlaceholder: 'Serch spik…',
    noResults: 'No spik labod'
  },
  settings: {
    closeSettings: 'Klosi stel',
    exportConfig: 'Export konfigur',
    importConfig: 'Import konfigur',
    resetToDefaults: 'Riset a standart',
    resetConfirm: 'Riset ale stel a OpenAmer standart?',
    exportFailed: 'Export fail',
    resetFailed: 'Riset fail',
    nav: {
      providers: 'Provid',
      providerAccounts: 'Konts',
      providerApiKeys: 'API yels',
      providerCustomEndpoints: 'Propri finpunkts',
      gateway: 'Yat',
      apiKeys: 'Ins & Yels',
      keybinds: 'Klaviat kurts',
      keysTools: 'Ins',
      keysSettings: 'Stel',
      mcp: 'MCP',
      archivedChats: 'Arkiv babs',
      about: 'Bü',
      billing: 'Bil',
      notifications: 'Notifiks',
      plugins: 'Plugs',
      groups: {
        chat: 'Spikot e gespiks',
        connect: 'Nüd e kiks',
        behavior: 'Kondöt',
        surface: 'Nüfät',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Jonam',
        language: 'Pük',
        pet: 'Kompenan',
        theme: 'Teg'
      },
      modelViews: {
        main: 'Cifamodel',
        fallback: 'Modeles retik',
        auxiliary: 'Modeles yufik',
        subagents: 'Donagentans',
        moa: 'Koboyüm agentas'
      }
    },
    plugins: {
      title: 'Desk plugs',
      blurb:
        'UI plugs loaded in this app — bundlad with build, or put in desk-plugs fold (incl. ones OpenAmer writes). Disabl unloads plug live and survives restarts.',
      count: n => `${n} instalad`,
      openFolder: 'Öp plugs fold',
      rescan: 'Reskan',
      reveal: 'Rev in fil manag',
      enable: 'Enabl',
      disable: 'Disabl',
      failed: 'failad',
      empty: 'No desk plugs instalad yed.',
      kinds: {
        bundled: 'bundlad',
        disk: 'su disk',
        runtime: 'läuf'
      },
      manage: 'Gidöplük agent-plügins'
    },
    notifications: {
      title: 'Notifiks',
      intro: 'Nat desk notifiks, separ from in-ap toasts. Tis bin dis-lok — each komp kep sis o set.',
      enableAll: 'Enabl notifiks',
      enableAllDesc: 'Yul balid. Kelo om ofik pö siledön vöno notifikabom nela.',
      focusedHint: 'Finäl alertons fäyü omi OpenAmer binon in bakgrund.',
      kinds: {
        approval: {
          label: 'Aprobam bénef',
          description: 'Komand vätön pö ol aprobön o rejektön om.'
        },
        input: {
          label: 'Inpüt bénef',
          description: 'OpenAmer äskon qüest o bénef pasvord o sekret.'
        },
        turnDone: {
          label: 'Respons redi',
          description: 'Vän finon vile OpenAmer binon in bakgrund.'
        },
        turnError: {
          label: 'Vän failon',
          description: 'Vän eon mit eror.'
        },
        backgroundDone: {
          label: 'Bakgrund täsk finon',
          description: 'Bakgrunded terminal komand komplited.'
        },
        credits: {
          label: 'Kredit alertons',
          description: 'Kredit akses pauzom o restorom.'
        }
      },
      test: 'Sedön test notifikab',
      testTitle: 'OpenAmer',
      testBody: 'Notifikaboms vörkon.',
      testSent: 'Test sedom. If noþing apar, tjek yur OS notifikab permesions e Fokus/No Disturb.',
      testUnsupported: 'Dis sistem no supört nativ notifikaboms.',
      completionSoundTitle: 'Finäl Sond',
      completionSoundDesc: 'Pladom ven agent tur finom. Selaf preset e pladom om cis.',
      completionSoundPreview: 'Pladom'
    },
    sections: {
      model: 'Modèl',
      chat: 'Spik',
      appearance: 'Luk',
      workspace: 'Wörkplas',
      safety: 'Sikurt',
      memory: 'Memor e Kontest',
      voice: 'Stim',
      advanced: 'Avansat'
    },
    searchPlaceholder: {
      about: 'Büt OpenAmer Desktop',
      config: 'Sök setings...',
      gateway: 'Port konekt...',
      keys: 'Sök API klaves...',
      mcp: 'Sök MCP servs...',
      sessions: 'Sök arquiv sesions...'
    },
    modeOptions: {
      light: {
        label: 'Ljus',
        description: 'Ljus deskop surfases'
      },
      dark: {
        label: 'Mök',
        description: 'Mök-gler wörkplas'
      },
      system: {
        label: 'Sistem',
        description: 'Sekwö OS aspekt'
      }
    },
    appearance: {
      title: 'Aspekt',
      intro:
        'Olis binon desktop-nur dispreferens. Mod kontrola lumines; tema kontrola akcent palet e chat surfac stil.',
      colorMode: 'Kolor Mod',
      colorModeDesc: 'Selekta fix mod o lasa OpenAmer sekwö ol sistem seting.',
      toolViewTitle: 'Tool Vok Displey',
      toolViewDesc: 'Produkt kelas raw tool payloads; Teknikal monstra plen input/output.',
      uiScaleTitle: 'UI Skal',
      uiScaleDesc: (percent: number) =>
        `Skala text e kontrols trans la tot app. Cmd/Ctrl kun +, - e 0 anka funkcion. Aktual: ${percent}%.`,
      translucencyTitle: 'Fenestra Translucentie',
      translucencyDesc: 'Vida ol desktop trans la tot fenestra. macOS e Windows nur.',
      backdropTitle: 'Chat Fondo',
      backdropDesc: 'La debil statua bild hinter la konversation.',
      embedsTitle: 'Inlin Inkluzios',
      embedsDesc:
        'Rik previsas cargas de tiers-parti sitos (YouTube, X, …). Fråga monstra un plaseholder til vu permesa ca un; Semper cargas les automatic; Of konservas simpl links.',
      embedsAsk: 'Fråga',
      embedsAlways: 'Semper',
      embedsOff: 'Of',
      embedsReset: (count: number) => `Reset ${count} permesat ${count === 1 ? 'service' : 'services'}`,
      product: 'Sản phẩm',
      productDesc: 'Hoạt động công cụ thân thiện với người dùng kèm tóm tắt ngắn gọn.',
      technical: 'Kỹ thuật',
      technicalDesc: 'Bao gồm đối số/kết quả thô của công cụ và chi tiết cấp thấp.',
      themeTitle: 'Chủ đề',
      themeDesc: 'Chỉ bảng màu máy tính. Chế độ đã chọn sẽ được áp dụng lên trên.',
      themeProfileNote: profile => `Đã lưu cho hồ sơ ${profile} — mỗi hồ sơ giữ chủ đề riêng.`,
      installTitle: 'Cài đặt từ VS Code',
      installDesc:
        'Dán ID tiện ích mở rộng Marketplace (ví dụ: dracula-theme.theme-dracula) để chuyển đổi chủ đề màu của nó thành bảng màu máy tính.',
      installPlaceholder: 'dabükan.läükot',
      installButton: 'Cài đặt',
      installing: 'Đang cài đặt…',
      installError: 'Không thể cài đặt chủ đề đó.',
      installed: name => `Đã cài đặt “${name}”.`,
      removeTheme: 'Xóa chủ đề',
      importedBadge: 'Đã nhập',
      pet: {
        title: 'Thú cưng',
        intro:
          'Nhận một linh vật petdex hoạt hình bay trên ứng dụng và phản ứng với những gì OpenAmer đang làm — chạy khi công cụ thực thi, ăn mừng khi thành công, ủ rũ khi có lỗi.',
        restartHint:
          'Thú cưng cần khởi động lại nhanh — ứng dụng đang chạy đã bắt đầu trước khi tính năng này được thêm vào. Thoát và mở lại OpenAmer, sau đó quay lại đây.',
        on: 'Bật',
        off: 'Of',
        scaleTitle: 'Gral',
        scaleDesc: 'Sänom gral mascot flenik. Aplikes evriwe instan.',
        roamTitle: 'Vag',
        roamDesc: 'Lof pet vag fenesträ seaut dum nulik.',
        chooseTitle: 'Sel pet',
        chooseDesc: 'Selom instales om (venädik) e makes om aktiv.',
        searchPlaceholder: 'Sök pets…',
        unreachable: 'No kan reac petdex galeri. Chek konnexion e reopen dis paged.',
        noMatch: query => `Nul pets matc "${query}".`,
        installedTag: 'instalad',
        generatedTag: 'Generad',
        countCapped: (cap, total) => `Montr ${cap} de ${total} — tipod por smalit.`,
        count: n => `${n} nimil${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstal ${name}`,
        delete: name => `Delet ${name}`,
        deleteTitle: name => `Delet ${name}?`,
        deleteBody: 'Dis delet pet permanen — it no kan reinstal.',
        deleteConfirm: 'Delet',
        rename: name => `Renom ${name}`,
        renameTitle: 'Nomenon anim',
        renamePlaceholder: 'Nomenon vö anim',
        renameSave: 'Savon',
        exportPet: name => `Exporton ${name}`,
        adoptFailed: slug => `No kan adopte ${slug}`,
        uninstallFailed: slug => `No kan desinstal ${slug}`,
        renameFailed: slug => `No kan nomenon ${slug}`,
        exportFailed: slug => `No kan exporton ${slug}`,
        noneAvailable: 'Nul anims disponibls po aktivon nu.',
        turnOnFailed: 'No kan aktivon anim.',
        turnOffFailed: 'No kan desaktivon anim.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon grim on black — matrix terminal',
        ember: 'Warm kru crimson e bronze — forge atmosfer',
        midnight: 'Deep blü-violet ko kül aktsent',
        mono: 'Klean grayskal — minimal e foküs',
        openamer: 'Glas neytral ko OpenAmer blü aktsent',
        'openamer-2026': 'Neutik gediks, dunots nilü blägik — komposan pilula, standad 2026',
        slate: 'Külik slatik bluvik — tema foküsik pro programan',
        'openamer-2027': 'Lagedik papakanvad, dagik äs obsidan, bal mal blövik — standad 2027'
      },
      themeSearchPlaceholder: 'Suk temis olik u in VS Code Marketplace…',
      themeMarketplaceTag: 'Se VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Skrivtisch',
      version: value => `Fomam ${value}`,
      versionUnavailable: 'Version ne disponibl',
      updates: 'Äpdatons',
      checkNow: 'Prüfon nu',
      checking: 'Prüfom…',
      seeWhatsNew: 'Viden vö nov',
      updateNow: 'Äpdaton nu',
      releaseNotes: 'Publikazion nots',
      onLatest: 'Bạn đang ở phiên bản mới nhất.',
      installing: 'Bản cập nhật đang được cài đặt.',
      cantUpdate: 'Phiên bản này không thể tự cập nhật từ trong ứng dụng.',
      cantReach: 'Không thể kết nối với máy chủ cập nhật.',
      tapCheck: 'Nhấn "Kiểm tra ngay" để tìm bản cập nhật.',
      updateReady: count => `Đã có bản cập nhật mới (bao gồm ${count} thay đổi${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kiểm tra lần cuối ${age}`,
      justNowSuffix: ' · vừa xong',
      automaticUpdates: 'Cập nhật tự động',
      automaticUpdatesDesc: 'OpenAmer tự động kiểm tra cập nhật trong nền và thông báo cho bạn khi có sẵn.',
      branchCommit: (branch, commit) => `Nhánh ${branch} · Commit ${commit}`,
      never: 'không bao giờ',
      justNow: 'vừa xong',
      minAgo: count => `${count} phút trước`,
      hoursAgo: count => `${count} giờ trước`,
      daysAgo: count => `${count} ngày trước`
    },
    config: {
      none: 'Không có',
      noneParen: '(không có)',
      builtinOnly: 'Chỉ tích hợp sẵn',
      notSet: 'Chưa thiết lập',
      commaSeparated: 'valüis koma-separadobs',
      loading: 'Ladom OpenAmer konfigur...',
      emptyTitle: 'Nulikös konfigurön',
      emptyDesc: 'Dis sektion non hab ajustablä stadjins.',
      failedLoad: 'Stadjins fälid ladön',
      autosaveFailed: 'Autosav fälid',
      imported: 'Konfigur importäd',
      invalidJson: 'Konfigur JSON invalid',
      keepAwakeTitle: 'Halt komputad wakan',
      keepAwakeDesc: 'Stöp dis maschin sopan tam long o nökturn läufs blifon. Dis display kan gref dim.'
    },
    credentials: {
      pasteKey: 'Päst kläv',
      pasteLabelKey: label => `Päst ${label} kläv`,
      optional: 'Opsional',
      enterValueFirst: 'Inscriv valü prime.',
      couldNotSave: 'No kan sav kredencial.',
      remove: 'Rimov',
      getKey: 'Obten kläv',
      saving: 'Savön'
    },
    envActions: {
      actionsFor: label => `Aktions pö ${label}`,
      credentialActions: 'Kredencial aktions',
      manageInKeys: 'Mened in API Keys',
      docs: 'Doks',
      hideValue: 'Hid valüm',
      revealValue: 'Revel valüm',
      replace: 'Replaz',
      set: 'Stel',
      clear: 'Klar'
    },
    gateway: {
      loading: 'Lodad gatveyd stelens...',
      unavailableTitle: 'Gatveyd stelens neiniköm',
      unavailableDesc: 'Dil desktop IPC brid ne ekspos gatveyd stelens.',
      title: 'Gatveyd Konekt',
      envOverride: 'env överrid',
      intro:
        'OpenAmer Desktop komens sen omi lok gatveyd bay default. Yuz remot gatveyd ven vu vol dis app kontrol yala-lauf OpenAmer bakend on oter masin o bhind konfik prox. Pik profil bilow por giv om sen omi remot host.',
      appliesTo: 'Apliko a',
      allProfiles: 'Al profils',
      defaultConnection: 'Standik konekt por äv profil dat no häv överrid omi.',
      profileConnection: profile =>
        `Konekt yuzed onli ven “${profile}” bin aktiv profil. Chus yuz standik gatveyd por remo sen överrid.`,
      envOverrideTitle: 'Variabls ambient kontrol dis desktop sesion.',
      envOverrideDesc:
        'Unset OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN por yuz dil seved stel bilow.',
      modeTitle: 'Konekt mod',
      localTitle: 'Lok gat',
      localDesc: 'Komenc ün privat OpenAmer backend on localhost. Dis bin defaut e vörk offlin.',
      inheritTitle: 'Uz defaut gat',
      inheritDesc: 'Rimov dis profils overrid e uz defaut konekt.',
      remoteTitle: 'Remot gat',
      remoteDesc: 'Konekt dis desktop shel a remot OpenAmer backend.',
      remoteAuthHint: 'Hosted gats uz OAuth o ün yuzernam e pasvord; self-hosted vons mey uz sesion token.',
      cloudTitle: 'OpenAmer Lefog',
      cloudDesc: 'Sin in vons to OpenAmer Cloud e pik fram agents on yur acount — no URL to past.',
      cloudSignInTitle: 'OpenAmer Lefog',
      cloudSignIn: 'Sin in to OpenAmer Cloud',
      cloudSignedIn: 'Sin in bin to OpenAmer Cloud',
      cloudNeedsSignIn: 'Sin in to OpenAmer Cloud por diskover agents on yur acount.',
      cloudSignedInDesc: 'Yu bin sin in. Pik ün agent lo; sesion refresk automat.',
      cloudAgentsTitle: 'Yur agents',
      cloudOrgPickerTitle: 'Chuz ün organisat',
      cloudOrgSelect: 'Selekt',
      cloudOrgChange: 'Ändön organisat',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Lod yur agents…',
      cloudNoAgents: {
        before: 'Nul agents binom obsikü in dis konto. Kreativ ün in del ',
        linkText: 'portal OpenAmer',
        after: ', po refresi.'
      },
      cloudRefresh: 'Refresi',
      cloudConnect: 'Konekt',
      cloudConnecting: 'Konektän…',
      cloudDiscoverFailed: 'No kan lädol ier OpenAmer Cloud agents',
      cloudConnectFailed: 'No kan konekt a dat agent',
      cloudSignInFailed: 'OpenAmer Cloud inlogon failit',
      cloudSignedOutTitle: 'Deloged fon OpenAmer Cloud',
      cloudSignedOutMessage: 'Klarit del OpenAmer Cloud sesion.',
      cloudConnectedTitle: 'Konektet',
      cloudConnectedPill: 'Konektet',
      cloudConnectedTo: name => `Konektet a ${name}.`,
      cloudAgentProvisioning: 'Provisän…',
      cloudStatusLabel: status => `Statu: ${status}`,
      remoteUrlTitle: 'Remot URL',
      remoteUrlDesc: 'Basis URL por le remot dashboard backend. Prefixes del pad supportet, exempl /openamer.',
      probing: 'Chekän kom dis gateway autentiket…',
      probeError: 'No kan ating dis gateway nün. Chek le URL — le autentik metod ve aparit ven it respondet.',
      signedIn: 'Sined in',
      signIn: 'Sined in',
      signOut: 'Sined aut',
      signInWith: provider => `Sined in with ${provider}`,
      authTitle: 'Autentik',
      authSignedInPassword: 'Dis yuf usas un nomen e pasvort. Yu bin sined in; del sesion refreŝas automatik.',
      authSignedInOauth: 'Dis yuf usas OAuth. Yu bin sined in; del sesion refreŝas automatik.',
      authNeedsPassword: 'Dis yuf usas un nomen e pasvort. Sined in ad autoriz dis desktap ap.',
      authNeedsOauth: provider => `Dis yuf usas OAuth. Sined in with ${provider} ad autoriz dis desktap ap.`,
      tokenTitle: 'Sesion token',
      tokenDesc: 'Del dashbord sesion token usad pro REST e WebSocket aces. Las blanc ad kep del seved token.',
      existingToken: value => `Existant token ${value}`,
      savedToken: 'seved',
      pasteSessionToken: 'Past sesion token',
      testRemote: 'Test remot',
      saveForRestart: 'Sev pro nex restart',
      saveAndReconnect: 'Sev e rekon',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Rev desktop.log in yur fil manag — util ven del yuf fal ad stat.',
      openLogs: 'Op logs',
      incompleteTitle: 'Yuf gateway neplenik',
      incompleteSignIn: 'Lilof yuf URL e silof in bifor switchön ko yuf.',
      incompleteToken: 'Lilof yuf URL e session token bifor switchön ko yuf.',
      incompleteSignInTest: 'Lilof yuf URL e silof in bifor testön.',
      incompleteTokenTest: 'Lilof yuf URL e session token bifor testön.',
      enterUrlFirst: 'Lilof yuf URL zun.',
      restartingTitle: 'Gateway konektion restartom',
      savedTitle: 'Gateway stetings sefob',
      restartingMessage: 'OpenAmer Desktop ve rekonnektön usan sefob stetings — shell stei openik.',
      savedMessage: 'Sefob pro näx restart.',
      connectedTo: (baseUrl, version) => `Konnektet ko ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Yuf gateway yekik',
      signedOutTitle: 'Silof aut',
      signedOutMessage: 'Klarob yuf gateway session.',
      failedLoad: 'Gateway stetings failob lulodön',
      signInFailed: 'Silof in failob',
      signOutFailed: 'Silof aut failob',
      testFailed: 'Yuf gateway test failob',
      applyFailed: 'No yekob aplikön gateway stetings',
      saveFailed: 'No yekob sefön gateway stetings',
      sshTitle: 'Konektöd per SSH',
      sshDesc:
        'OpenAmer binom lansatü on li remota per SSH e tunelitü a dis app — nülikö te lansamü o eksponamü yuf. Folgü vörkik SSH akses bäsetik su klävs tu li host.',
      sshTrustHint: 'Li unesim presentat host kläv binom fidat e pinnat; pospül änds faila klosat.',
      sshHostTitle: 'Gastigeb',
      sshHostDesc: 'yuser@gastigeb, o un host alias fon ~/.ssh/config.',
      sshHostPick: 'Selektöd un gastigeb…',
      sshHostPickTitle: 'Gastigeb',
      sshHostPickDesc: 'Un gastigeb alias fon ~/.ssh/config, o Personal te tipamü un.',
      sshHostCustom: 'Personal (enmanü)…',
      sshUserTitle: 'Yuser',
      sshUserDesc: 'Blanc = ~/.ssh/config o yur nünik yuser.',
      sshUserPlaceholder: 'fon ~/.ssh/config',
      sshPortTitle: 'Pof',
      sshPortDesc: 'Blanc = 22 o li ~/.ssh/config port.',
      sshKeyTitle: 'Identita datei',
      sshKeyDesc: 'Privat kläv pat. Blanc = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer pat (opsional)',
      sshOpenAmerPathDesc: 'Plen pat tu li remota OpenAmer binari. Blanc = auto-detekt.',
      sshOpenAmerPathPlaceholder: 'auto-detekt',
      sshTestConnection: 'Testön SSH',
      sshConnect: 'Konekt',
      sshButtonsHint: 'Sef aplikom po näxst start. Konekt re-konekt nu.',
      sshReachable: (host, platform) => `Yufik: ${host} (${platform}) — OpenAmer geflen`,
      sshIncompleteHost: 'Inscib SSH host bifo konekt.',
      sshErrUnreachable: 'No yufik tat host po SSH. Chek host, port, e ier net.',
      sshErrAuth:
        'SSH autentifik fail. Laden ier klü in ssh-agent (ssh-add) o set IdentityFile in ~/.ssh/config — OpenAmer läuf ssh non-interaktiv.',
      sshErrHostKey:
        'Host klü CHANGED sins ier last konekt. Verifik dis es expectat, po läuf ssh-keygen -R <host> e re-konekt.',
      sshErrNotInstalled:
        'OpenAmer no instalat po remote host. Instal it dere (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o set OpenAmer pad.',
      sshErrPlatform:
        'Non-supportat remote platform. OpenAmer Desktop SSH mod support Linux, macOS, e Windows remote hosts.',
      sshErrTimeout: 'SSH konekt timeout. Host mey be non-yufik o sleep.',
      sshErrUpdateRequired: 'Updat OpenAmer po remote host bifo konekt mit Desktop SSH.',
      sshErrUnknown: 'SSH konekt fail.'
    },
    keys: {
      loading: 'Laden API klüs e kredentials...',
      failedLoad: 'API klüs fail laden',
      empty: 'Nul konfigurat in dis kategory yet.'
    },
    mcp: {
      loading: 'Laden MCP servers...',
      failedLoad: 'MCP config fail laden',
      nameRequiredTitle: 'Nam nödik',
      nameRequiredMessage: 'Geve dis MCP server config klü.',
      objectRequired: 'Server config mus bin JSON objekt',
      invalidJson: 'MCP JSON invalidik',
      saveFailed: 'Sparön ofik',
      removeFailed: 'Lemovön ofik',
      gatewayUnavailableTitle: 'Gateway non-disponik',
      gatewayUnavailableMessage: 'Yunonon gateway bifo relodon MCP.',
      reloadedTitle: 'MCP yulols relodoms',
      reloadedMessage: 'Nulik yulol skemas aplikos a nulik vens.',
      reloadFailed: 'MCP relodon ofik',
      savedTitle: 'MCP server sparom',
      savedMessage: name => `${name} aplikos pos MCP relodon.`,
      newServer: 'Nul server',
      reload: 'Relodon MCP',
      reloading: 'Relodonom...',
      emptyTitle: 'Servers MCP nonik',
      emptyDesc: 'Adonon nul stdio o HTTP server po exponon MCP yulols.',
      disabled: 'disablik',
      editServer: 'Redakton server',
      name: 'Nem',
      serverJson: 'JSON servera',
      remove: 'Lemovon',
      saveServer: 'Sef server',
      test: 'Test konnexion',
      testing: 'Testom...',
      testOk: count => `Konnektet — ${count} tool${count === 1 ? '' : 's'} disponik`,
      testFailed: 'Konnexion failit',
      enableServer: name => `Aktivit ${name}`,
      disableServer: name => `Desaktivit ${name}`,
      serverEnabled: name => `${name} aktivit — aplikes a nuns sesiones.`,
      serverDisabled: name => `${name} desaktivit — aplikes a nuns sesiones.`,
      toggleFailed: name => `Failit toggl ${name}`,
      tabServers: 'Serverem',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ladet MCP katalog...',
      catalogLoadFailed: 'MCP katalog failit ladom',
      catalogEmpty: 'Nul katalog enträgs disponik.',
      catalogInstalled: 'Instalet',
      catalogEnabled: 'Aktivit',
      catalogNeedsInstall: 'Begon bildom',
      catalogInstall: 'Instal',
      catalogInstalling: 'Instalom...',
      catalogInstallStarted: name => `Instalol ${name}... apliko ad nuns sesones ven finom.`,
      catalogInstallFailed: name => `Failom instalön ${name}`,
      catalogEnvPrompt: name => `${name} postule kredentials`,
      catalogEnvRequired: 'Fulikön postulöd vals bifo instalön.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ebliköm`,
      statusConnecting: 'Konektol…',
      statusNeedsAuth: 'Postule autentifik',
      statusError: 'Erör',
      statusOff: 'Of',
      allServers: 'Äl servors',
      authenticatedTitle: 'Autentifiköm',
      authenticatedMessage: (server, count) => `${server}: ${count} instruments`,
      waitingForBrowser: 'Vatol pro browser…',
      authenticate: 'Autentifikön',
      unsavedConnect: 'Nosavöd — savön mcp.json pro konektön.',
      enableTool: tool => `Eblikön ${tool}`,
      disableTool: tool => `Diseblikön ${tool}`,
      noOutput: 'No autput yut.'
    },
    model: {
      loading: 'Ladol model konfiguracion...',
      appliesDesc: 'Apliko ad nuns sesones. Uso model pikar in komposer pro hot-swap aktiva chat.',
      provider: 'Providar',
      model: 'Samod',
      applying: 'Aplikiom...',
      defaultsLabel: 'Standards',
      reasoning: 'Rasonam',
      reasoningOff: 'Of',
      defaultsFailed: 'Failom sevön model standards',
      auxiliaryTitle: 'Auxiliari models',
      resetAllToMain: 'Resetom ale a main',
      auxiliaryDesc: 'Helpi taskas ronom on main model per standard. Atribuo dedicat model a eni task por override.',
      setToMain: 'Setom a main',
      change: 'Çanjo',
      autoUseMain: 'auto · uzo main model',
      providerDefault: '(providar standard)',
      fallbackAdd: 'Adio fallback',
      fallbackEmpty: 'No fallback models — standard model uzoom nos it failom.',
      notInCatalog: 'No binom in dis providar model list — vokas meibi fallback a backup.',
      tasks: {
        vision: {
          label: 'Logam',
          hint: 'Bild analis'
        },
        web_extract: {
          label: 'Veb ekstrakto',
          hint: 'Pag samarifik'
        },
        compression: {
          label: 'Kompresion',
          hint: 'Kontekst kompaktifik'
        },
        skills_hub: {
          label: 'Deks zentrum',
          hint: 'Dek serch'
        },
        approval: {
          label: 'Aproval',
          hint: 'Smat auto-aproval'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP tul rut'
        },
        title_generation: {
          label: 'Titil jen',
          hint: 'Sesion titils'
        },
        curator: {
          label: 'Kurator',
          hint: 'Dek-usag revü'
        }
      },
      moaDesc:
        'Konfigön presets labü nems, kels jonons oki as models dis providan Mixture of Agents. Kobükan binon model dunöl — dunon valik step luta tula, e mödikün kost vobagena paleigoton kol providan oka.',
      staleAux: (count, names, provider) =>
        `${count} task yufik ${count === 1 ? '' : 's'} (${names}) nog dunon su ${provider}, no model cifik olik.`,
      otherProviders: 'providans votik',
      setDefault: 'Välön standard',
      addPreset: 'Läükön preset',
      addReference: 'Läükön model referik',
      aggregator: 'Kobükan'
    },
    providers: {
      connectAccount: 'Konekt un konto',
      haveApiKey: 'Labol un API yel oiköd?',
      intro:
        'Sin in mit un abonament — no API yel ko kopi. OpenAmer läufas li browser sin-in för yu, rait hir in li app.',
      connected: 'Konektet',
      collapse: 'Kolaps',
      connectAnother: 'Konekt un oter provida',
      otherProviders: 'Oter providas',
      disconnect: 'Disconect',
      disconnectInTerminal: 'Disconect (läfons komad eliä in terminal)',
      removeConfirm: provider => `Läfom ${provider}?`,
      removeExternalGeneric: provider => `${provider} binon managöd fon ons CLI — läfom om lä.`,
      removeKeyManaged: provider => `${provider} binon konfiguräd fon API yel. Läfom om fon API Yels.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconect ${provider}? Cis läfons "${command}" in terminal po klir kredencial.`,
      removeTerminalRunning: provider => `Läfons ${provider} disconect in terminal…`,
      removedTitle: 'Konto läfomöd',
      removedMessage: provider => `${provider} binon läfomöd.`,
      failedRemove: provider => `No kan läfom ${provider}`,
      noProviderKeys: 'Nul providär API yels disponibl.',
      searchKeys: 'Serch providärs…',
      noKeysMatch: 'Nul providärs matç töl serch.',
      localEndpoint: {
        title: 'Lokal / custom endpoint',
        description: 'Direkt OpenAmer a eni OpenAI-kompatibl endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Lädons providärs...'
    },
    sessions: {
      loading: 'Lädons arkivöd sessions…',
      archivedTitle: 'Arkivöd sessions',
      archivedIntro:
        'Arkivöd çats binon hidöd fon sidebar bat kil ön obs mesags. Ctrl/⌘-klik en çat in sidebar po arkivom om.',
      emptyArchivedTitle: 'Nul arkivöd',
      emptyArchivedDesc: 'Arkiveeri katse, et see siin nähtamatuks jääks.',
      unarchive: 'Võta arkiveerimisest välja',
      deletePermanently: 'Kustuta jäädavalt',
      messages: count => `Nuns: ${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Taastatud',
      deleteConfirm: title => `Kas kustutada "${title}" jäädavalt? Seda ei saa tagasi pöörata.`,
      autoArchiveTitle: 'Arkiveeri vananenud katseid automaatselt',
      autoArchiveDesc:
        'Arkiveeri automaatselt katseid, mida sa pole pikemalt puudutanud. Kinnitatud katseid ei arkiveerita ja midagi ei kustuta — arkiveeritud katseid viiakse ainult siia.',
      autoArchiveDaysLabel: 'Arkiveeri pärast',
      autoArchiveDaysUnit: 'päeva järelmõtust',
      autoArchiveFailed: 'Autoarkiveerimist ei õnnestunud uuendada',
      defaultDirTitle: 'Vaikimisi projektikaust',
      defaultDirDesc:
        'Uued sessioonid algavad selles kaustas, kui sa ei vali teist. Jäta see määramata, et kasutada oma kodukausta.',
      defaultDirUpdated: 'Vaikimisi projektikaust uuendati — alusta uus katse (Ctrl/⌘+N), et see jõustuks',
      defaultsTo: label => `Vaikimisi on ${label}.`,
      change: 'Muuda',
      choose: 'Vali',
      clear: 'Tühjenda',
      notSet: 'Määramata',
      failedLoad: 'Arkiveeritud sessioone ei õnnestunud laadida',
      unarchiveFailed: 'Dezipifikom failit',
      deleteFailed: 'Deletom failit',
      updateDirFailed: 'No kanat aktualikom defautik direktori',
      clearDirFailed: 'No kanat clarikom defautik direktori'
    },
    toolsets: {
      loadingConfig: 'Ladom konfigurasion',
      savedTitle: 'Kredential registrit',
      savedMessage: key => `${key} aktualit.`,
      removedTitle: 'Kredential deletit',
      removedMessage: key => `${key} deletit.`,
      failedSave: key => `Failit sekurikom ${key}`,
      failedRemove: key => `Failit deletikom ${key}`,
      failedReveal: key => `Failit revelikom ${key}`,
      removeConfirm: key => `Deletikom ${key} de .env?`,
      set: 'Stabilit',
      notSet: 'No stabilit',
      selectedTitle: 'Provaider selektit',
      selectedMessage: provider => `${provider} nu aktiv.`,
      failedSelect: provider => `Failit selektikom ${provider}`,
      failedLoad: 'Instrument konfigurasion failit ladom',
      noProviderOptions: 'Dis toolset no hava provaider opsiones — aktivikom it e it funkcionas kun vö nünik setup.',
      noProviders: 'Nul providäns binon disponibl pro dis toolset nu.',
      ready: 'Prätik',
      needsSignIn: 'Nödön sain-in',
      needsSetup: 'Nödön setup',
      openamerIncluded: 'Inkludid mit un OpenAmer abonament — sain-in in OpenAmer Portal por aktivikön.',
      openamerAuthNeededTitle: 'Sain-in in OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} binon seved ab no aktivikomos til vu sain-in in OpenAmer Portal.`,
      openamerAuthSignIn: 'Sain-in',
      openamerAuthDoneTitle: 'OpenAmer Portal konekted',
      openamerAuthDoneMessage: 'Vur abonament backends binon nu aktiv.',
      openamerAuthFailed: 'OpenAmer Portal sain-in no komplited',
      noApiKeyRequired: 'Nul API yel nödönik.',
      postSetupHint: step =>
        `Dis backend nödön un bal-ün instalasion (${step}). Läufon på dis mascin — möge teke pauc minuts.`,
      postSetupInstalledHint: 'Instaled. Re-läufon setup nur if etwas broked.',
      postSetupRun: 'Läufon setup',
      postSetupRerun: 'Re-läufon setup',
      postSetupInstalled: 'Instaled',
      postSetupRunning: 'Instalön…',
      postSetupStarting: 'Startön…',
      postSetupCompleteTitle: 'Setup komplited',
      postSetupCompleteMessage: step => `${step} instalad.`,
      postSetupErrorTitle: 'Instalad finäd mit erröfs',
      postSetupErrorMessage: step => `Prüfom ${step} log.`,
      postSetupFailed: step => `Nön sukcesod lüödön ${step} instalad`,
      webSearchActive: backend => `Serch: ${backend}`,
      webExtractActive: backend => `Ekstrakt: ${backend}`,
      webCapabilityUnset: 'No stad',
      webUseForSearch: 'Nuzom för Serch',
      webUseForExtract: 'Nuzom för Ekstrakt',
      webUsedForSearch: 'Serch bakend',
      webUsedForExtract: 'Ekstrakt bakend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nu handlom veb ${capability}.`,
      failedSelectCapability: provider => `Nön sukcesod stad ${provider}`,
      loadingModels: 'Lodom model katalog...',
      modelSectionTitle: 'Samod',
      modelCount: count => `${count} samod${count === 1 ? '' : 's'}`,
      modelInUse: 'In uz',
      modelDefault: 'Standik',
      modelInactiveHint: 'Selektom dis bakend first för tšanjom ons model.',
      modelSelectedTitle: 'Model selekted',
      modelSelectedMessage: model => `${model} aplikas a nun sesiones.`,
      failedSelectModel: model => `Falid selkt ${model}`,
      terminalBackend: {
        sectionTitle: 'Eksekut bakan',
        loading: 'Chek eksekut bakan…',
        failedLoad: 'No kan lod fin bakan',
        ready: 'Pret',
        needsSetup: 'Bez instal',
        unavailable: 'Non disponibl',
        inUse: 'In uze',
        selectedTitle: 'Bakan selkt',
        selectedMessage: backend => `Fin kommandos nu ron via ${backend}. Aplikas a nun sesiones.`,
        failedSelect: backend => `Falid selkt ${backend}`,
        needsSetupHint: 'Yu kan selkt dis bakan nu — kommandos vil falid til instal komplit.'
      }
    },
    customEndpoints: {
      title: 'Endopuns patik',
      delete: 'Moükön endopuni',
      emptyTitle: 'No endopuns patik',
      emptyDesc: 'Läükön dono endopuni kel kompatibon ko OpenAI.',
      providerId: 'ID providana',
      endpointUrl: 'URL endopuna',
      defaultModel: 'Model standatik',
      apiKey: 'Kik API',
      useForNewChats: 'Gebön pro spikots nulik',
      discover: 'Düse modas',
      newEndpoint: 'Nü andpunkt'
    },
    computerUse: {
      checking: 'Kontrolando Computer Use status…',
      installHint: 'Instale bakend cua-driver ad, dö vü maşin.',
      screenRecording: 'Ekran registrando',
      driverHealth: 'Drajver sänit',
      ready: 'Computer Use es redü. Sök agenten registrar app e klik dö.'
    },
    uninstall: {
      dangerZone: 'Dänger zon',
      confirm: 'Kontrol uninstall',
      action: 'Moükön OpenAmer',
      guiTitle: 'Uninstall Chat GUI sä',
      guiDesc: 'Remov dis desktop app. OpenAmer agent, yel konfig e sats alik töv tef.',
      guiConsequence: 'de desktop Chat GUI (dis app e its dat)',
      liteTitle: 'Uninstall GUI + agent, tef min dat',
      liteDesc: 'Remov app e OpenAmer agent, dö tef konfig, sats e sekrets pro futüre reinstall.',
      liteConsequence: 'de Chat GUI e de OpenAmer agent (konfig, sats e sekrets tef)',
      fullTitle: 'Uninstall alik',
      fullDesc: 'Remov app, agent e alik user dat - konfig, sats, planif jobs, sekrets, logs.',
      fullConsequence: 'ALIK - de Chat GUI, de OpenAmer agent, e alik yel konfig, sats, sekrets e logs'
    },
    billingUi: {
      threshold: 'Limit',
      thresholdAria: 'Autorefil limit',
      reloadTo: 'Reload hü',
      reloadToAria: 'Autorefil reload-hü mäng',
      turnOffQuestion: 'Sälid autorefil?',
      turnOff: 'Sälid',
      disable: 'Foban',
      openVerification: 'Open verifikasion leam',
      dismiss: 'Ignor',
      waiting: 'Awa verifikasion lenk…',
      verifyToContinue: 'Verifikir to kontinuir',
      openPortal: 'Dajonön portali',
      currentPlan: 'Aktual plan',
      scheduled: 'Planad',
      downgrade: 'Nidgräd',
      backToBilling: 'Retro to faktür',
      plans: 'Pläns',
      noPlans: 'Nu plans sin disponibel to vö to nu.',
      tryAgain: 'Try age'
    },
    memoryProvider: {
      loadFailed: error => `Memori providir setings failad to load: ${error}`,
      retry: 'Repö',
      loading: 'Loadig memori providir setings...',
      settingsTitle: label => `${label} setings`,
      pillSet: label => `${label} konlet`,
      pillUnset: label => `${label} no set`,
      fullConfig: 'Full konfig…'
    }
  },
  skills: {
    tabSkills: 'Habilitäs',
    tabToolsets: 'Instrumentos',
    tabMcp: 'MCP',
    tabHub: 'Browz Centro',
    all: 'Omik',
    searchSkills: 'Serch habilitäs...',
    searchToolsets: 'Serch instrumentos...',
    refresh: 'Refreskam abilitis',
    refreshing: 'Refreskom abilitis',
    loading: 'Ladom kapablis...',
    noSkillsTitle: 'Nen abilitis gefunom',
    noSkillsDesc: 'Probat lüodik serch o diferent kategorie.',
    noToolsetsTitle: 'Nen instrumentasets gefunom',
    noToolsetsDesc: 'Probat lüodik serchfrage.',
    noDescription: 'Nen deskripzion.',
    configured: 'Konfigurom',
    needsKeys: 'Behofos klaves',
    visionModelHint:
      'Viden usez jor auxilier model konfiguration — li bild-kapabl model is gewählt dä, no per-provider hie.',
    visionModelLink: 'Wähl viden model in Konfigurationes → Modeles',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} instrumentasets aktivom`,
    configureToolset: label => `Konfigurom ${label}`,
    toggleToolset: label => `Alternom ${label} instrumentaset`,
    skillsLoadFailed: 'Abilitis failom ladom',
    toolsetsRefreshFailed: 'Instrumentasets failom refreskom',
    skillEnabled: 'Abilit aktivom',
    skillDisabled: 'Abilit deaktivom',
    toolsetEnabled: 'Instrumentaset aktivom',
    toolsetDisabled: 'Yelset blibik',
    appliesToNewSessions: name => `${name} apliko bu sesions nufs.`,
    failedToUpdate: name => `Nonsukces updatön ${name}`,
    sortMostUsed: 'Pleik yuzat',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Pleik yuzat',
    sortLeastUsedAsc: '↑ Leik yuzat',
    enableAll: 'Eblik al',
    disableAll: 'Blibik al',
    disableUnused: 'Blibik noyuzat',
    bulkUpdated: count => `Updatom ${count} ${count === 1 ? 'item' : 'items'} pro sesions nufs.`,
    bulkNoChange: 'Nulö cangön.',
    usageCount: count => `yuzat ${count}×`,
    provenance: {
      agent: 'Lernom',
      bundled: 'Inbild',
      hub: 'Nod'
    },
    emptyNoneFound: noun => `Nul ${noun} finom`,
    emptyNothingMatches: query => `Nulö matç “${query}”.`,
    emptyNoneAvailable: noun => `Nul ${noun} disponib yit.`,
    changesApplyNewSessions: 'Canges apliko bu sesions nufs.',
    skillUpdated: 'Kapablitäd aktualiköm',
    edit: 'Çanjel',
    archive: 'Arkiv',
    skillArchivedTitle: 'Kapablitäd arkiviköm',
    skillArchivedMessage: 'Restorablik via openamer kurator restor.',
    hub: {
      searchPlaceholder: 'Serch kapablitäd-hub',
      search: 'Serch',
      searching: 'Serchän...',
      connectingHubs: 'Konektän a kapablitäd-hubs...',
      connectedHubs: 'Konektik hubs:',
      featured: 'Promotik kapablitäds',
      landingHint: 'Serch hub por navigabl instalebl kapablitäds de oficial index, GitHub, e komunitik fonts.',
      noResults: 'Nen kongru kapablitäds trovit in hub.',
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tem finik: ${sources}`,
      installed: 'Instaliköm',
      install: 'Instal',
      installing: 'Instalän...',
      uninstall: 'Deinstal',
      uninstalling: 'Deinstalän...',
      updateAll: 'Updat instalöt',
      updating: 'Updatöl...',
      preview: 'Prälüd',
      scan: 'Skän',
      scanning: 'Skänöl...',
      close: 'Clös',
      files: 'Filas',
      noReadme: 'Dis kil no hav SKILL.md prälüd.',
      trust: {
        builtin: 'Inbaut',
        trusted: 'Fidik',
        community: 'Komunitä'
      },
      verdictSafe: 'Säk',
      verdictCaution: 'Atens',
      verdictDangerous: 'Danjerik',
      policyAllow: 'Instal permesik',
      policyAsk: 'Revü bifor instalön',
      policyBlock: 'Instal bloked pa politik',
      findings: count => `${count} trovan${count === 1 ? '' : 's'}`,
      noFindings: 'No sikürtrovans.',
      installStarted: name => `Instalön ${name}...`,
      uninstallStarted: name => `Deinstalol ${name}...`,
      updateStarted: 'Datüpalol instalöls küns...',
      actionFailed: 'Kün aksion fälid',
      actionLog: 'Aksion registram',
      loadFailed: 'Kün zentrum fälid lädol',
      previewFailed: 'Kün prälok fälid',
      scanFailed: 'Sikurtät skan fälid',
      searchFailed: 'Zentrum serch fälid'
    },
    tabPlugins: 'Plügins',
    searchPlugins: 'Söka plügins...',
    pluginsCount: n => `${n} plügins`,
    pluginsEmptyTitle: 'Nul plügins püköda',
    pluginsEmptyDesc: 'Instalön ün fof Git-repozüköli püköda — agent-plügins lüköfön nüt lüvöfön.',
    pluginsNoMatch: 'Nul plügin püköda löf lüvöfön',
    pluginsLoadFailed: 'Nü lüvöfön lödöplük plügins',
    pluginsInstall: 'Instal',
    pluginsInstallOk: name => `Plügin "${name}" instalöda`,
    pluginsInstallFailed: 'Instalöplük fäilöda',
    pluginsInstallPlaceholder: 'owner/repo od https://github.com/owner/repo',
    pluginsRescan: 'Reskan',
    pluginsRescanFailed: 'Reskan fäilöda',
    pluginsStatusDisabled: 'disablöda',
    pluginsStatusEnabled: 'enablöda',
    pluginsSearchFailed: 'GitHub söka fäilöda',
    pluginsDiscoverAction: query => `Söka GitHub löf "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} reposi tagad openamer-plugin för "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nul löf GitHub löf "${query}" — söka püköda nüt repozüköli cül openamer-plugin topik, e unauthenticated GitHub söka li rate limited. Instalön exact owner/repo püköda.`,
    pluginsStatusInactive: 'inaktif',
    pluginsToggleFailed: 'Nü lüvöfön lödöplük plügin-stät'
  },
  starmap: {
    title: 'Memor grafik',
    subtitle: (nodes, clusters) => `${nodes} küns trans ${clusters} kategors`,
    close: 'Klud memor grafik',
    refresh: 'Refreš',
    memory: 'Memor',
    filterAll: 'Al',
    filterUsed: 'Üsad',
    filterLearned: 'Lernad',
    viewGraph: 'Grafik',
    loadFailed: 'No kan lädol memor grafik',
    loading: 'Lädol…',
    emptyTitle: 'Nul lernad nünu',
    emptyDesc: 'Ven Openamer büikön kills e mems pö del vöks, ons lüköns hie.',
    share: 'Teilön karta',
    shareHint:
      'Kopön kodi pö teilöns dis karta, o glibön bal pö lädöns et. Et inklüdöns nün dispos, no del mem o kill text.',
    shareTitle: 'Importön / exportön karta',
    sharePlaceholder: 'Glibön karta kodi…',
    copy: 'Kopön karta kodi',
    copied: 'Kopöd!',
    importMap: 'Importön bal karta',
    importBtn: 'Lädöns',
    importEmpty: 'Glibön karta kodi pö lädöns et.',
    importSuccess: nodes => `Lädöd bal karta mit ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Importöd karta',
    resetToMine: 'Bak pö men karta'
  },
  agents: {
    close: 'Klösöns agens',
    title: 'Kreöns trim',
    subtitle: 'Lif subagens aktivitäd pö dis tur.',
    emptyTitle: 'No lif subagens',
    emptyDesc: 'Ven tur delegöns vök, pül agens flüköns eir progres hie.',
    running: 'Lauföns',
    failed: 'Misslägöd',
    done: 'Finit',
    streaming: 'Fludän',
    files: 'Dats',
    moreFiles: count => `+${count} pli dats`,
    delegation: index => `Delegat ${index}`,
    workers: count => `${count} labolans`,
    workersActive: count => `${count} aktiv`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'} dabinons`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} falit`,
    toolsCount: count => `${count} inslis`,
    filesCount: count => `${count} dats`,
    updatedAgo: age => `üpdetik ${age}`,
    ageNow: 'Nu',
    ageSeconds: seconds => `${seconds}s bä`,
    ageMinutes: minutes => `${minutes}m bä`,
    ageHours: hours => `${hours}h bä`,
    ageDays: days => `${days}d bä`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sek`,
    tokens: value => `${value} mal`
  },
  commandCenter: {
    close: 'Klos komand zentr',
    paletteTitle: 'Komand palet',
    back: 'Bak',
    searchPlaceholder: 'Serch sesions, vus, e akcions',
    goTo: 'Gan a',
    goToSession: 'Gan a sesion',
    branches: 'Brans',
    commands: 'Komands',
    startInBranch: branch => `Nü konversation in ${branch}`,
    commandCenter: 'Komand Zentr',
    appearance: 'Aparens',
    settings: 'Setings',
    changeTheme: 'Çanj tem',
    changeColorMode: 'Çanj kolor mod…',
    pets: {
      title: 'Nimils',
      placeholder: 'Serch pets…',
      loading: 'Loding petdex galeri…',
      error: 'No kan rik the petdex galeri.',
      staleBackend: 'Restart OpenAmer a yuz pets — the backend predates this feature.',
      empty: 'Nen matikanimals.',
      turnOff: 'Fadof',
      turnOn: 'Fadon',
      installed: 'Instalad',
      generatedTag: 'Generad',
      adoptFailed: 'No kan adopti omik animal.',
      toggleFailed: 'No kan tugl ti animal.',
      noneAvailable: 'Nen animals disponik — seli bal telo por instalön.'
    },
    generatePet: {
      title: 'Genera animal',
      placeholder: 'Deskribi animal por genera…',
      promptHint: 'Skribi deskripsion, po premi Enter por skisar fol formas.',
      readyHint: 'Premi Enter por skisar fol formas de din deskripsion.',
      generate: 'Genera',
      generating: 'Generad…',
      retry: 'Riprova',
      hatch: 'Haca',
      spawning: 'Naskad…',
      hatching: 'Hacad din animal…',
      hatchingSub: 'Vivifik om…',
      hatched: 'Om hacad!',
      hatchRow: (_state, done, total) => `Vẽ khung ${done} trên ${total}…`,
      hatchComposing: 'Đang lắp ghép…',
      hatchSaving: 'Sắp xong rồi…',
      namePlaceholder: 'Đặt tên thú cưng',
      staleBackend: 'Cập nhật OpenAmer để tạo thú cưng.',
      backgroundHint: 'Bạn có thể đóng cửa sổ này — OpenAmer sẽ thông báo khi hoàn tất.',
      slowProviderHint: 'Quá trình này có thể mất vài phút',
      remix: 'Phối lại',
      remixConfirmTitle: 'Phối lại giao diện này?',
      remixConfirmBody: 'Thao tác này tạo một bộ nháp mới dựa trên bản hiện tại. Có thể mất vài phút.',
      genericError: 'Tạo thất bại — hãy thử lại hoặc chọn gợi ý.',
      referenceImageTooLarge: 'Ảnh tham chiếu quá lớn. Hãy dùng ảnh dưới 16 MB.',
      referenceImageInvalid: 'Không thể đọc ảnh tham chiếu. Hãy thử định dạng PNG, JPG, WebP hoặc GIF.',
      adopt: 'Nhận nuôi',
      startOver: 'Bắt đầu lại'
    },
    installTheme: {
      title: 'Cài đặt chủ đề…',
      pageTitle: 'Cài đặt chủ đề',
      placeholder: 'Tìm kiếm trên VS Code Marketplace...',
      loading: 'Đang tìm kiếm Marketplace...',
      error: 'Không thể kết nối với Marketplace.',
      empty: 'Nen matik tems.',
      install: 'Instal',
      installing: 'Instalom...',
      installed: 'Instalöl',
      installs: count => `${count} instalons`
    },
    settingsFields: 'Stel fäls',
    mcpServers: 'MCP serbers',
    archivedChats: 'Arkivik cets',
    sections: {
      maintenance: 'Mantenans',
      sessions: 'Sesions',
      system: 'Sistem',
      usage: 'Usag'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiks, bakups, kurator, e dat mem',
      sessions: 'Sök e menaj sesions',
      system: 'Status, logs, e acions sistemik',
      usage: 'Token, kost, e aktivitad skill temik'
    },
    nav: {
      newChat: {
        title: 'Nulik session',
        detail: 'Kömens nulik session'
      },
      settings: {
        title: 'Stels',
        detail: 'Konfig OpenAmer desktop'
      },
      skills: {
        title: 'Kapablitäds',
        detail: 'Küns, tools, e MCP servs'
      },
      messaging: {
        title: 'Komunik',
        detail: 'Instal Telegram, Slack, Discord, e plu'
      },
      artifacts: {
        title: 'Artefakts',
        detail: 'Skän generat outputs'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Session pänels',
        detail: 'Sërch, fik, e manag sessions'
      },
      system: {
        title: 'Sistem pänels',
        detail: 'Gateway status, logs, restart/updat'
      },
      usage: {
        title: 'Usaj pänels',
        detail: 'Token, kost, e küna aktivitäd'
      }
    },
    providerNavigate: 'Navig',
    providerSessions: 'Sesions',
    refresh: 'Refreš',
    refreshing: 'Refreš...',
    noResults: 'Nul matšing results fünd.',
    pinSession: 'Fik session',
    unpinSession: 'Unfik session',
    exportSession: 'Eksportön sesioni',
    deleteSession: 'Deles sesion',
    noSessions: 'No sesions yit.',
    gatewayRunning: 'Mesaging yat laufom',
    gatewayStopped: 'Mesaging yat stöpom',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktik sesions ${count}`,
    restartGateway: 'Reinicio yat',
    gatewayRestartFailed: 'Yat reinicio failom.',
    updateOpenAmer: 'Updet OpenAmer',
    actionRunning: 'laufom',
    actionDone: 'finom',
    actionFailed: 'failom',
    actionStartedWaiting: 'Aktion begunom, vätom pro status...',
    loadingStatus: 'Ladom status...',
    recentLogs: 'Nüik logs',
    noLogs: 'No logs ladom yit.',
    days: count => `${count} del`,
    statSessions: 'Sesions',
    statApiCalls: 'API vokoms',
    statTokens: 'Tokens in/plöd',
    statCost: 'Est. kost',
    actualCost: cost => `aktuäl ${cost}`,
    loadingUsage: 'Ladead usag...',
    noUsage: period => `Nul usag in lü last ${period} dails.`,
    retry: 'Reprova',
    dailyTokens: 'Jenädik tokans',
    input: 'inpot',
    output: 'autpot',
    noDailyActivity: 'Nul jenädik aktivitäd.',
    topModels: 'Top modals',
    noModelUsage: 'Nul modal usag nünu.',
    topSkills: 'Top habilitäns',
    noSkillActivity: 'Nul habilitäd aktivitäd nünu.',
    actions: count => `${count} azions`,
    logFile: 'Log fail',
    logLevel: 'Niväl',
    logSearchPlaceholder: 'Filtr log línes...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Lauf doktor',
      doctorDesc: 'Chek sanitäd lü instalation, konfig, e provedants',
      securityAudit: 'Sikurit audit',
      securityAuditDesc: 'Skan konfigur e küns pro riskik stellungen',
      backup: 'Kreä sikurkopi',
      backupDesc: 'Komprim konfigur, memoris, küns, e sessions',
      debugShare: 'Depan teile',
      debugShareDesc: 'Uplod redaktet report + logs, get teilebl links (auto-delet in 6h)',
      debugShareRunning: 'Uplod depan report...',
      debugShareLinks: 'Teile links',
      debugShareFailed: 'Depan teile failon',
      copyLink: 'Kopi link',
      linkCopied: 'Link kopi',
      curator: 'Kunst kurator',
      curatorDesc: 'Bakgrund revü ki arkiv stal agent-kreät küns',
      curatorPaused: 'Pausat',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Disablat',
      curatorLastRun: when => `Dunam lätik ${when}`,
      curatorNeverRan: 'Nevr ran',
      pause: 'Paus',
      resume: 'Resum',
      runNow: 'Run nu',
      memoryData: 'Dätams memora',
      memoryDataDesc: 'Flis memora inbäudik injeksöd in jeni sesion',
      memoryProvider: name => `Providar aktiv: ${name}`,
      builtinMemory: 'inbäudik',
      memoryFile: 'Memor agentik (MEMORY.md)',
      userFile: 'Profil usera (USER.md)',
      bytes: size => size,
      empty: 'vaku',
      resetMemory: 'Reseta memor',
      resetUser: 'Reseta profil',
      resetAll: 'Reseta bosi',
      resetConfirm: target => `Deleta ${target}? Dis no kan binon undon.`,
      resetDone: files => `Deletöd ${files}.`,
      resetFailed: 'Reseta memor failöd',
      actionStarted: name => `${name} startöd — seku log...`,
      actionFailed: name => `${name} failöd startön`,
      running: 'Laufön...',
      viewLog: 'Log aksionik'
    }
  },
  messaging: {
    search: 'Seka mesaging...',
    loading: 'Loded platformas mesagingik...',
    loadFailed: 'Platformas mesagingik failöd lodedön',
    states: {
      connected: 'Konektet',
      connecting: 'Konektän',
      disabled: 'Disaablik',
      fatal: 'Erar',
      gateway_stopped: 'Mesag-yal stöpöt',
      not_configured: 'Nid konfiguration',
      pending_restart: 'Behöf reinstärt',
      retrying: 'Reprobatön',
      startup_failed: 'Stärt missukses'
    },
    unknown: 'Nevidik',
    hintPendingRestart: 'Reinstärt yal fon status-lin aplidik tis tšanj.',
    hintGatewayStopped: 'Stärt yal fon status-lin konektik.',
    credentialsSet: 'Kredencials stelöt',
    needsSetup: 'Nid konfiguration',
    gatewayStopped: 'Mesag-yal stöpöt',
    getCredentials: 'Läb ol kredencials',
    openSetupGuide: 'Vöf konfiguration-gid',
    required: 'Nidik',
    recommended: 'Rekomendik',
    advanced: count => `Avancet (${count})`,
    noTokenNeeded: 'Platfom at no neodon token is. Gebolös gidi stukama löp, den mögükolös oni dis.',
    enabled: 'Pedälöl',
    disabled: 'No pedälöl',
    unsavedChanges: 'Votükams no pedakipöl',
    saving: 'Dakipöl...',
    saveChanges: 'Dakipön votükamis',
    saved: 'Pedakipöl',
    replaceValue: 'Pladulön völadi anuik',
    openDocs: 'Maifikön dokumis',
    clearField: key => `Vagükön ${key}`,
    enableAria: name => `Mögükön ${name}`,
    disableAria: name => `Nemögükön ${name}`,
    platformEnabled: name => `${name} pedälükon`,
    platformDisabled: name => `${name} penedälükon`,
    restartToApply: 'Votükam at labon fluni pos dönukopam lüodüköma.',
    setupSaved: name => `Seadots ${name} pekipons`,
    restartToReconnect: 'Kredans nulik labons fluni pos dönukopam lüodüköma.',
    keyCleared: key => `${key} pemoükon`,
    setupUpdated: name => `Seadots ${name} perevidons.`,
    failedUpdate: name => `No eplöpos ad nulükön ${name}`,
    failedSave: name => `Missalod salodön ${name}`,
    failedClear: key => `Missalod klirön ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Stofön bot möd @BotFather, po lüko token ki om givom ol.',
        placeholder: 'Lüko Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permebid Telegram user IDs',
        help: 'Rekomended. Komat-separatid numelik IDs fon @userinfobot. Bidosi dis, enikul kan DM ol bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Nul nedik o nets bodi Telegram bloked.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bota',
        help: 'Stofön applikation in Discord Developer Portal, adö bot, po lüko om token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Permebid Discord user IDs',
        help: 'Rekomended. Komat-separatid Discord user IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Replid stil',
        help: 'först, al, od of.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permebön al Discord users',
        help: 'Entwicklung nul. Ven ver, enikul kan DM bot bido allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Heim kanal ID',
        help: 'Kanal bodi bot sended proaktiv mesages (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Heim kanal nam',
        help: 'Nhật ký và trạng thái: tên hiển thị cho kênh chính.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Cho phép tất cả người dùng iMessage',
        help: 'Khi bật, bỏ qua danh sách cho phép của BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Cho phép tất cả người dùng Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kênh chính'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Cho phép tất cả người dùng QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kênh chính QQ',
        help: 'Kênh hoặc nhóm mặc định để gửi cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Tên kênh chính QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Sử dụng token bot từ OAuth & Permissions sau khi cài đặt ứng dụng Slack.',
        placeholder: 'Dán token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ứng dụng Slack',
        help: 'Sử dụng token cấp ứng dụng cần thiết cho Socket Mode.',
        placeholder: 'Dán token ứng dụng Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID người dùng Slack được phép',
        help: 'Khuyến nghị. Các ID người dùng Slack cách nhau bằng dấu phẩy.'
      },
      MATTERMOST_URL: {
        label: 'URL máy chủ',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Permesäd yuser IDs',
        help: 'Rekomended. Komat-separäd Mattermost yuser IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'Heimserver URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Acces token'
      },
      MATRIX_USER_ID: {
        label: 'Bot yuser ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Permesäd Matrix yuser IDs',
        help: 'Rekomended. Komat-separäd yuser IDs in @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pon Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL fon runän signal-cli REST bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon numer',
        help: 'Numer registred mit ier signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Permesäd Signal yusers',
        help: 'Rekomended. Komat-separäd Signal identifikators.'
      },
      WHATSAPP_ENABLED: {
        label: 'Eabl WhatsApp bridge',
        help: 'Setät automatisik pü toggle bü. Läs alon les yu no yu nid it.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge mod'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Permesäd WhatsApp yusers',
        help: 'Rekomended. Komat-separat telefön numers o WhatsApp IDs.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Sük webhooks...',
    loading: 'Ladom webhooks...',
    loadFailed: 'Webhooks fäled ladom',
    subscriptions: (count: number) => `Abonaments (${count})`,
    hint: 'Abonament cängs hot-relod vons receiver bin luf. Bloked abonaments rejekt inköm events.',
    empty: 'No webhook abonaments yut.',
    disabledTitle: 'Webhook receiver bloked',
    disabledBody:
      'Webhooks bin eir own gateway platform. Aktived ols hir to accept inköm HTTP events; chat kanals bin only needed ven abonament deliver to Telegram, Discord, Slack, o anik channel.',
    enable: 'Aktived webhooks',
    enabling: 'Aktivom...',
    enabled: (name: string) => `Aktived: "${name}"`,
    disabled: (name: string) => `Bloked: "${name}"`,
    enableRow: 'Aktived',
    disableRow: 'Bloked',
    delete: 'Delet',
    deleting: 'Deletom...',
    deleted: 'Webhook delet',
    deleteTitle: 'Delet webhook',
    deleteDescPrefix: 'Dis vil permanet remov ',
    deleteDescSuffix: '. At no kanon paseilön.',
    deleteFailed: (name: string) => `No eplöpon ad delemön "${name}".`,
    toggleFailed: (name: string) => `No eplöpon ad nulükön "${name}".`,
    newSubscription: 'Boned nulik',
    restarting: 'Gätaveg padönuprimon...',
    restartNeeded: 'Vebähuks pekanükons, ab gätaveg nog nedon dönuprimi büä getan kanon komön suline.',
    restartGateway: 'Dönuprimön gätavegi',
    restartingGateway: 'Dönuprimon...',
    restartFailed: (detail: string) => `Dönuprim gätavega no eplöpon${detail}`,
    enabledRestarting: 'Vebähuks pekanükons; gätaveg padönuprimon...',
    all: '(valik)',
    deliverOnly: 'Te loveükön',
    createdTitle: 'Boned pejafon',
    createdSecretHint: 'Kopiedolös sekreti nu — palejon te balna.',
    webhookUrl: 'Vebähuk URL',
    secretOnce: 'Sekret (palejon balna)',
    done: 'Pefinon',
    fieldName: 'Nem',
    fieldNamePlaceholder: 'a.s. github-push',
    fieldDescription: 'Bepenam',
    fieldDescriptionPlaceholder: 'Vat þis vebhuk dös (opsional)',
    fieldEvents: 'Eventons',
    fieldEventsPlaceholder: 'komat-separat, läs fomik pö ale',
    fieldSkills: 'Küns',
    fieldSkillsPlaceholder: 'komat-separat kün namis (opsional)',
    fieldDeliver: 'Lifük ad',
    fieldDeliverOnly: 'Lifük peilod ünlik',
    fieldPrompt: 'Promt',
    fieldPromptPlaceholder: 'Instruksions pö agent ven þis vebhuk fajs (opsional)',
    nameRequired: 'Nam nödik',
    create: 'Schaffen',
    creating: 'Schaffön...',
    created: 'Schaffät',
    createFailed: (detail: string) => `Failät e schaffen: ${detail}`,
    copy: 'Kopië',
    deliverOptions: {
      log: 'log',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'GitHub komet'
    }
  },
  profiles: {
    close: 'Closi profils',
    nameHint: 'Smals liters, digis, stregs, e underscores. Musi komensi ko liter o digi.',
    title: 'Profils',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'} dabinons`,
    search: 'Serchi profils...',
    loading: 'Ladi profils...',
    newProfile: 'Nulik profil',
    allProfiles: 'Al profils',
    showAllProfiles: 'Mon al profils',
    switchToProfile: name => `Çanji a ${name}`,
    manageProfiles: 'Mena profils…',
    actionsFor: name => `Acions por ${name}`,
    color: 'Kolor…',
    colorFor: name => `Kolor por ${name}`,
    setColor: color => `Stabi kolor ${color}`,
    autoColor: 'Automat',
    noProfiles: 'Nul profils nünu.',
    selectPrompt: 'Seligi profil por luki omik detals.',
    refresh: 'Refrechi profils',
    refreshing: 'Refreşik profils',
    default: 'Standik',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'} dabinons`,
    env: 'Zirk',
    defaultBadge: 'Standik',
    rename: 'Renomik',
    renameMenu: 'Renomik…',
    editSoul: 'Redakt SOUL.md…',
    copySetup: 'Kopi konfigur',
    copying: 'Kopik...',
    modelLabel: 'Sam',
    skillsLabel: 'Küns',
    notSet: 'No instälöd',
    soulDesc: 'Sistama promt e persona instruksiones baköd in dis profil.',
    soulOptional: 'Opsional',
    soulPlaceholder: mode => `Sistama promt / persona por dis profil.
Lass vaku por behalt ${mode} standik.`,
    soulPlaceholderCloned: 'Klonöd',
    soulPlaceholderEmpty: 'Vaku',
    unsavedChanges: 'No-següröd änds',
    loadingSoul: 'Lädik SOUL.md...',
    emptySoul: 'Vak SOUL.md — komencen skribön persona...',
    saving: 'Sevön...',
    saveSoul: 'Sev SOUL.md',
    deleteTitle: 'Del profil?',
    deleteDescPrefix: 'Dis vil del ',
    deleteDescMid: ' e remos omik ',
    deleteDescSuffix: ' direktorium. Dis no kan binon undon.',
    deleting: 'Delön...',
    createDesc: 'Profils binon independik OpenAmer vironons: separatik config, skills, e SOUL.md.',
    nameLabel: 'Nöm',
    cloneFrom: 'Klons fon',
    cloneFromNone: 'Nulik (vak)',
    cloneFromDesc: 'Kopis config, skills, e SOUL.md fon selektet fonta profil.',
    cloneFromDefault: 'Klons fon standart',
    cloneFromDefaultDesc: 'Kopi config, skills, e SOUL.md fon ol standart profil.',
    invalidName: hint => `Nulvalid nöm. ${hint}`,
    nameRequired: 'Nöm binon nödik.',
    creating: 'Kreön...',
    createAction: 'Kre profil',
    renameTitle: 'Renöm profil',
    renameDescPrefix: 'Nomenatikön updatas profil direktori e eni wrapper skripts in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nün nam',
    renaming: 'Nomenatikön...',
    created: 'Profil blidik',
    renamed: 'Profil nomenatik',
    deleted: 'Profil delik',
    setupCopied: 'Setüp kommand kopik',
    soulSaved: 'SOUL.md sekurik',
    failedLoad: 'Failik lädön profils',
    failedDelete: 'Failik delikön profil',
    failedCopy: 'Failik kopikön setüp kommand',
    failedLoadSoul: 'Failik lädön SOUL.md',
    failedSaveSoul: 'Failik sekurikön SOUL.md',
    failedCreate: 'Failik blidikön profil',
    failedRename: 'Failik nomenatikön profil'
  },
  cron: {
    close: 'Clösik cron',
    title: 'Planik jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'} dabinons`,
    search: 'Sökik cron jobs...',
    loading: 'Ladom cron-obs...',
    states: {
      enabled: 'eigblib',
      scheduled: 'planed',
      running: 'läufik',
      paused: 'pausod',
      disabled: 'diseblib',
      error: 'eror',
      completed: 'finid'
    },
    deliveryLabels: {
      local: 'dis desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-pöst'
    },
    scheduleLabels: {
      daily: 'dägik',
      weekdays: 'vegadägs',
      weekly: 'vegik',
      monthly: 'menodik',
      hourly: 'horik',
      'every-15-minutes': 'Yel 15 minuts',
      custom: 'kustom'
    },
    scheduleHints: {
      daily: 'Jilad dil jü 9:00 AM',
      weekdays: 'Mäned do fridä jü 9:00 AM',
      weekly: 'Jilad mäned jü 9:00 AM',
      monthly: 'Balid dil de jil monat jü 9:00 AM',
      hourly: 'Jü süm de jilad stul',
      'every-15-minutes': 'Jilad degtel minuts',
      custom: 'Cron sintaks od spik naturalik'
    },
    days: {
      '0': 'Suläd',
      '1': 'Mäned',
      '2': 'Tuläd',
      '3': 'Veläd',
      '4': 'Foläd',
      '5': 'Fridä',
      '6': 'Seläd',
      '7': 'Suläd'
    },
    dayFallback: value => `dil ${value}`,
    everyDayAt: time => `Jilad dil jü ${time}`,
    weekdaysAt: time => `Veksdils jü ${time}`,
    everyDayOfWeekAt: (day, time) => `Jilad ${day} jü ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monatik po dil ${dayOfMonth} jü ${time}`,
    topOfHour: 'Jil yel at jöl',
    everyHourAt: minute => `Jil yel at :${minute}`,
    newCron: 'Nulik kron',
    emptyDescNew:
      'Plänom nulik promt lan rulon at kron ekspression. OpenAmer vil rulon om e delivom resultis a destinatión vot pükob.',
    emptyDescSearch: 'Provom plidik serch kwestion.',
    emptyTitleNew: 'Nul plänom wobs nün',
    emptyTitleSearch: 'Nul samik',
    last: 'Lasil:',
    next: 'Sekvöd:',
    noRuns: 'Nul ruls nün',
    manage: 'Menadschom',
    showRuns: 'Monstrom ruls',
    hideRuns: 'Kelom ruls',
    runHistory: 'Rul histori',
    actionsFor: title => `Azions por ${title}`,
    actionsTitle: 'Kron wob azions',
    resume: 'Kontinuom kron',
    pause: 'Pauzom kron',
    resumeTitle: 'Kontinuom',
    pauseTitle: 'Pauzom',
    triggerNow: 'Shtimü nü',
    edit: 'Redakti kron',
    deleteTitle: 'Deliti kron jäb?',
    deleteDescPrefix: 'Dis vil deliti ',
    deleteDescSuffix: ' permanenti. It vil stöp shtimü mediad.',
    deleting: 'Deliti...',
    resumed: 'Kron kontinui',
    paused: 'Kron pauzi',
    triggered: 'Kron shtimü',
    deleted: 'Kron deliti',
    created: 'Kron kreäti',
    updated: 'Kron aktualiki',
    failedLoad: 'Fali lodi kron jäbs',
    failedUpdate: 'Fali aktualiki kron jäb',
    failedTrigger: 'Fali shtimü kron jäb',
    failedDelete: 'Fali deliti kron jäb',
    failedSave: 'Fali sevi kron jäb',
    editTitle: 'Redakti kron jäb',
    createTitle: 'Nulik kron jäb',
    editDesc: 'Aktualiki li skedül, promt, o livräzi zilen. Çanjis apliki on näxst läuf.',
    createDesc: 'Pledom promt bü yelo automatiko. Yuf cron sintaks o fraz natüralik vi "yels 15 minuts".',
    nameLabel: 'Nam',
    namePlaceholder: 'Morgin inform',
    promptLabel: 'Promt',
    promptPlaceholder: 'Samarizeik min neleg Slack fäds e postom omik top 5...',
    frequencyLabel: 'Frekwens',
    deliverLabel: 'Lifom ad',
    deliverNeedsHomeChannel: 'stipelom kanäl hemün först',
    modelLabel: 'Sam',
    modelDefault: 'Standart (model globik)',
    customScheduleLabel: 'Pled kustomik',
    customPlaceholder: '0 9 * * * o veksdeis at 9am',
    customHint: 'Cron espression, o frazs vi "yels hor" o "veksdeis at 9am".',
    optional: 'Opsional',
    promptRequired: 'Promt bin nödik.',
    promptScheduleRequired: 'Promt e pled bin nödik.',
    scheduleRequired: 'Pled bin nödik.',
    scriptOnlyEditHint: 'Skript-nul wörk (no AI promt). Wërk id:',
    saveChanges: 'Sefom cänjs',
    createAction: 'Kreom cron',
    tabs: {
      jobs: 'Vobs',
      blueprints: 'Plans'
    },
    blueprints: {
      tab: 'Plans',
      startFrom: 'Koma de',
      custom: 'Egen',
      subtitle: 'Prät-fätik automatons',
      dialogDesc: 'Plenik detals e planom ol.',
      scheduleIt: 'Planom ol',
      scheduling: 'Planom...',
      scheduled: 'Plan planik',
      loading: 'Lade plans...',
      failedLoad: 'Fälik lade plans',
      emptyTitle: 'Nul plans döpik',
      emptyDesc: 'Nul automat-plans döpik on dis bakend.'
    }
  },
  artifacts: {
    search: 'Sük artefakts...',
    refresh: 'Nüik artefakts',
    refreshing: 'Nüikom artefakts',
    indexing: 'Indeksik nünik sesion artefakts',
    tabAll: 'Al',
    tabImages: 'Bilds',
    tabFiles: 'Dats',
    tabLinks: 'Liens',
    noArtifactsTitle: 'Nen artefaks labom',
    noArtifactsDesc: 'Jenerat bils e dat-utputs vil komom hir as sesions produktons olis.',
    failedLoad: 'Artefaks faled lädön',
    openFailed: 'Läf faled',
    itemsImage: 'bils',
    itemsLink: 'liens',
    itemsFile: 'dats',
    itemsGeneric: 'pats',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Gidom ad ${itemLabel} paged ${page}`,
    colTitleLink: 'Lien titel',
    colTitleFile: 'Nam',
    colTitleDefault: 'Titel / nam',
    colLocationLink: 'URL',
    colLocationFile: 'Pad',
    colLocationDefault: 'Lok',
    colSession: 'Sesion',
    kindImage: 'bild',
    kindFile: 'dät',
    kindLink: 'lin',
    chat: 'Bespik',
    copyUrl: 'Kopí URL',
    copyPath: 'Kopí veg'
  },
  statusStack: {
    agents: 'Dunans',
    background: count => `${count} Fon`,
    subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taskans ${done}/${total}`,
    running: 'Laufom',
    stop: 'Stöp',
    dismiss: 'Forjed',
    exit: code => `Sortiom ${code}`,
    coding: {
      title: 'Arbor vörkik',
      noBranch: 'Nul branc',
      detached: 'Separat',
      clean: 'Pulit',
      changed: count => `${count} Çanjet`,
      ahead: count => `${count} fos`,
      behind: count => `${count} pos`,
      review: 'Revü',
      close: 'Klud',
      openChanges: 'Löf Cänjs',
      openFile: 'Löf Fil',
      stage: 'Steij',
      unstage: 'Unsteij',
      stageAll: 'Steij Öls',
      viewAsTree: 'Sik kün Trü',
      viewAsList: 'Sik kün List',
      revert: 'Ristäb',
      revertAll: 'Ristäb Öls',
      revertConfirm: 'Diskard cänjs bü dis fil e ristäb om kün komited stat? Dis no kan undon.',
      revertAllConfirm: 'Diskard jü cänj e ristäb fils kün komited stat? Dis no kan undon.',
      staged: 'Steijed',
      noChanges: 'Nul Cänjs',
      notRepo: 'No Git Repositor',
      noDiff: 'Nul Dif pö Mon',
      scopeUncommitted: 'Nokomited',
      scopeBranch: 'Bran',
      scopeLastTurn: 'Lät vänd',
      commit: 'Komit',
      commitAndPush: 'Komit e Pux',
      commitPlaceholder: 'Mesod (⌘↵ po komit)',
      generateCommitMessage: 'Jenerat komit mesod',
      stopGenerating: 'Stöp jeneraden',
      createPr: 'Krei PR',
      openPr: 'Öpen PR',
      ghMissing: 'Instal GitHub CLI (gh) e lögon po öpen PRs',
      agentShip: 'Frag OpenAmer po öpen PR',
      agentShipPrompt: 'Revü nünik änds, komit oms mit klir konvencional-komit mesod, pux bran, e öpen pul reqest.',
      newBranch: 'Nü bran',
      branchOffFrom: base => `Nü bran fon ${base}`,
      switchTo: branch => `Svic a ${branch}`,
      switchFailed: branch => `No kan svic a ${branch}`,
      worktrees: 'Vörktris'
    }
  },
  updates: {
    stages: {
      idle: 'Präparom…',
      prepare: 'Präparom…',
      fetch: 'Davlodam…',
      pull: 'Presk däl…',
      pydeps: 'Finisän süp…',
      update: 'Updät OpenAmer…',
      rebuild: 'Rebuildik desktop app…',
      restart: 'Restartik OpenAmer…',
      done: 'Updät komplät',
      manual: 'Updät fon yur terminal',
      guiSkew: 'Updät desktop app',
      error: 'Updät pauzät'
    },
    checking: 'Sekün updät…',
    checkFailedTitle: 'No kän sekün updät',
    tryAgain: 'Proba denov',
    notAvailableTitle: 'Updät no disponibl',
    unsupportedMessage: 'Dis version of OpenAmer no kän updät self fon insid the app.',
    connectionRetry: 'Sekün yur konekt e proba denov.',
    latestBody: 'Yu rün the lastik version.',
    latestBodyBackend: 'The backend is rün the lastik version.',
    allSetTitle: 'Yu all pret',
    availableTitle: 'Nul updät disponibl',
    availableBody: 'Nul version of OpenAmer is pret to install.',
    availableTitleBackend: 'Nulükam backenda dabinon',
    availableBodyBackend: 'Fom nulikum backenda OpenAmer peyumöla binon blümik ad pastälön.',
    availableBodyNoChangelog: 'Fom nulikum binon blümik. Nunäds nulükama no dabinons pro stälasot at.',
    updateNow: 'Nulükön nu',
    maybeLater: 'Ba poso',
    moreChanges: count => `+ ${count} votükam plu ${count === 1 ? '' : 's'} pekeninüköl.`,
    manualTitle: 'Nulükön de terminal olik',
    manualBody: 'Estälol OpenAmer de lien komanda, so nulükams jenons us i. Kleibölös atosi in terminal olik:',
    manualPickedUp: 'OpenAmer olasumon fomi nulik ven ostärtol oni nexiko.',
    guiSkewTitle: 'Nulükön programi tabik',
    guiSkewBody:
      'Backend penulükon, ab pakot programa tabik at no pevotükon. Nulükölös u stälölös dönu programi tabik OpenAmer (AppImage / .deb / .rpm olik) ad fitön.',
    copy: 'Kopiedön',
    copied: 'Pekopiedon',
    done: 'Pefinon',
    applyingBody:
      'Nulükian OpenAmer sumon kontroli in fenät okik e maifüton OpenAmer ito ven binon finik. No maifüölös OpenAmer ito ol it durante nulükam.',
    applyingBodyBackend: 'Backend remotaik kleibon nulükami e ostarton dönu. OpenAmer oyumon ito ven gebidon dönu.',
    applyingClose: 'Fenät at ofärmon du nulükam jenon, täno OpenAmer omaifüton ito.',
    errorTitle: 'Nulükam no pefinon',
    errorBody: 'No ledeb — nos peperon. Kanol steifön dönu nu.',
    notNow: 'No nu',
    applyStatus: {
      preparing: 'Backend updon…',
      pulling: 'Backend updon…',
      restarting: 'Backend rekomencan por lädon li update…',
      notAvailable: 'Update no disponibl por dis backend.',
      failed: 'Backend update failon.',
      noReturn: 'Backend no rekomon online. Li update mey no finon — tseka li backend host.'
    },
    appErrors: {
      updateLocked:
        'Update aborton: altre OpenAmer fenetr o terminal vadi openamer haltan dis install opern. Klos it e retry.',
      updateFailed: 'Li update no finon. No pri — notik loson. Yu kan retry nu.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pendan',
      running: 'Installan',
      succeeded: 'Finon',
      skipped: 'Salton',
      failed: 'Failon'
    },
    oneTimeTitle: 'OpenAmer beson un install unik',
    unsupportedDesc: platform =>
      `Automatik first-launch install no disponibl on ${platform} yit. Opern Terminal e vadi li kommand sub, po rekomenc dis app. Sekvent launches saltos dis step.`,
    installCommand: 'Install kommand',
    copyCommand: 'Kopi kommand',
    viewDocs: 'Vidi install doks',
    installTo: 'Vil install a',
    retryAfterRun: 'I vadi it -- retry',
    setupChoiceTitle: 'Instalön OpenAmer Desktop',
    setupChoiceDesc: 'Konektön dis app a OpenAmer yelüd, kel ol yed rulon, o instalön OpenAmer lokälik su dis maschin.',
    connectExistingTitle: 'Konektön a yedon OpenAmer',
    connectExistingShort: 'Konektön yedon',
    connectExistingDesc: 'Nuzön remoten backend mit session token o browser sign-in. Nul lokal instal von onkön.',
    installLocalTitle: 'Instalön OpenAmer lokälik',
    installLocalDesc: 'Lädon OpenAmer, sevon sen Python völ, e rulon backend su dis maschin.',
    localStartUnavailable: 'Lokal instal no von onkön. Re-startön OpenAmer Desktop e provon yed.',
    remoteSetupTitle: 'Konektön a yedon OpenAmer',
    remoteSetupDesc: 'Inscrifön ol yelüd URL. OpenAmer Desktop von detekton of it nöd token o browser sign-in.',
    remoteUrlTitle: 'Yelüd URL',
    remoteUrlDesc: 'Nuzön base URL de OpenAmer yelüd, inklusiv https:// ven remoten.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detektont yelüd autentifik...',
    probeError: 'No von atingön dat OpenAmer yelüd.',
    identityProvider: 'ol identitet providär',
    authTitle: 'Autentifik',
    authNeedsOauth: provider => `Sign-in mit ${provider} bifo testön dis yelüd.`,
    authSignedIn: 'Browser sign-in komplät.',
    connected: 'Konektet',
    signIn: 'Lilogin',
    signInWith: provider => `Lilogin mit ${provider}`,
    enterUrlFirst: 'Inscrif gateway URL fos.',
    signInIncomplete: 'Li lilogin fenäd klosäd bifo öf autentik komplid.',
    tokenTitle: 'Sesion token',
    tokenDesc: 'Glipa li sesion token fon li remota gateway .env dömat.',
    pasteSessionToken: 'Glipa sesion token',
    incompleteSignInTest: 'Lilogin bifo testadi dis OAuth-gated gateway.',
    incompleteTokenTest: 'Inscrif sesion token bifo testadi dis gateway.',
    testConnection: 'Testa konektion',
    testSucceeded: (baseUrl, version) => `Konekted a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplika e re-konekte',
    backToSetup: 'Bak',
    failedTitle: 'Instalation failid',
    settingUpTitle: 'Konfigura OpenAmer Agent',
    finishingTitle: 'Finida',
    failedDesc:
      'Un fon li instal stäps failid. On Windows, dis kan hapen if anik OpenAmer CLI o desktop instans ron. Stopa äv OpenAmer instanss ron, po retry. Cheka li detalios nide o li desktop log pro li ful transkript.',
    activeDesc:
      'Dis is un vun-tim setup. Li OpenAmer instalator downloda dependenss e konfiguron vö mašin. Sekvent lançs vil skip dis step.',
    progress: (completed, total) => `${completed} fon ${total} stäps komplid`,
    currentStage: stage => ` -- nu: ${stage}`,
    fetchingManifest: 'Lädöns instalad manifest...',
    error: 'Erör',
    hideOutput: 'Hidel instalad output',
    showOutput: 'Montr instalad output',
    lines: count => `${count} lined${count === 1 ? '' : 's'}`,
    noOutput: 'Nul output yed.',
    cancelling: 'Kancellän...',
    cancelInstall: 'Kancell instalad',
    transcriptSaved: 'Plen transkript seved a',
    copiedOutput: 'Kopied!',
    copyOutput: 'Kopi output',
    reloadRetry: 'Relod e retry'
  },
  onboarding: {
    headerTitle: 'Setup yu mit OpenAmer Agent',
    headerDesc: 'Konekt un model provider por komenc chatt. Max options tak un klik.',
    preparingInstall: 'OpenAmer finis instalad. Dis usual tak sub un minut at first run.',
    starting: 'Komenc OpenAmer…',
    lookingUpProviders: 'Serk providers...',
    collapse: 'Kolaps',
    otherProviders: 'Oter providers',
    haveApiKey: 'I hav un API key',
    chooseLater: 'Ob vil sel bal providär lätik',
    recommended: 'Rekomended',
    connected: 'Konekted',
    featuredPitch: 'Bal abonament, 300+ frontier moduls — el rekomeded väg ad lufön OpenAmer',
    fireworksPitch: 'Diret model API — Fireworks-hosted frontier moduls',
    openRouterPitch: 'Bal kil, hundeds moduls — bal solid default',
    apiKeyOptions: {
      fireworks: {
        short: 'diret model API',
        description: 'Diret akses ad moduls hosted bä Fireworks AI.'
      },
      openrouter: {
        short: 'bal kil, mani moduls',
        description: 'Hosts hundeds moduls bähind bal kil. Gud default för nius instals.'
      },
      openai: {
        short: 'GPT-klas moduls',
        description: 'Diret akses ad OpenAI moduls.'
      },
      gemini: {
        short: 'Gemini moduls',
        description: 'Diret akses ad Google Gemini moduls.'
      },
      xai: {
        short: 'Grok moduls',
        description: 'Diret akses ad xAI Grok moduls.'
      },
      local: {
        short: 'söl-hosted',
        description:
          'Point OpenAmer ad bal lokal o söl-hosted OpenAI-kompatibel endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Bak ad sign in',
    getKey: 'Läb bal kil',
    replaceCurrent: 'Setom nünik väli',
    pasteApiKey: 'Gluton API yel',
    localApiKeyPlaceholder: 'API yel (opsional — ünli yuf endpoint olik fomidom oni)',
    couldNotSave: 'No kanob sevolon kredential.',
    connecting: 'Konektön',
    update: 'Nünikön',
    flowSubtitles: {
      pkce: 'Öfom olik browser po sinin, po kontinyu hie',
      device_code: 'Öfom verifikasitel blad in olik browser — OpenAmer konektom automatik',
      external: 'Sinin bal in olik terminal, po komün bäk po chat'
    },
    startingSignIn: provider => `Kömän sinin pro ${provider}...`,
    verifyingCode: provider => `Verifikom olik kod mit ${provider}...`,
    connectedProvider: provider => `${provider} konektet`,
    connectedPicking: provider => `${provider} konektet. Seledom standik model...`,
    signInFailed: 'Sinin failit. Provö bäk.',
    pickDifferentProvider: 'Seledom diferik provida',
    signInWith: provider => `Sinin mit ${provider}`,
    openedBrowser: provider => `Obs öfom ${provider} in olik browser.`,
    authorizeThere: 'Autorizom OpenAmer lä.',
    copyAuthCode: 'Kopiyom autorizakod e glutom om lä.',
    pasteAuthCode: 'Glutom autorizakod',
    reopenAuthPage: 'Reöpen autorisazion paged',
    autoBrowser: provider =>
      `No öpenom ${provider} in jor browser. Autorisob OpenAmer ädelo e vos vil binon konektet automatiko — nünik ko kopie o paste.`,
    reopenSignInPage: 'Reöpen sin-in paged',
    waitingAuthorize: 'Vatob pro vos autorisob...',
    externalPending: provider =>
      `${provider} sin-inom per sen oun CLI. Läufof dis komando in terminal, po komefo bäk e väliof "No binom sin-in":`,
    signedIn: 'No binom sin-in',
    deviceCodeOpened: provider => `No öpenom ${provider} in jor browser. Inseriof dis kod ädelo:`,
    reopenVerification: 'Reöpen verifikazion paged',
    copy: 'Kopie',
    defaultModel: 'Standart model',
    freeTier: 'Frii niveli',
    pro: 'Profesional',
    free: 'Frii',
    price: (input, output) => `${input} in / ${output} aut per Mtok`,
    change: 'Çanjo',
    startChatting: 'Komeço',
    docs: provider => `${provider} doks`
  },
  modelPicker: {
    title: 'Çanjo model',
    current: 'corent:',
    unknown: '(nöno)',
    search: 'Filtrön providärs e moduls...',
    noModels: 'Nul moduls gefundon.',
    addProvider: 'Adö providär',
    loadFailed: 'No kan lädön moduls',
    noAuthenticatedProviders: 'Nul autentik providärs.',
    pro: 'Profesional',
    proNeedsSubscription: 'Profesional moduls bezonön pagad OpenAmer abonament.',
    free: 'Frei',
    freeTier: 'Frei niv',
    priceTitle: 'Inpu / Autpu pris per milion tokans',
    wasPrice: 'binon'
  },
  modelVisibility: {
    title: 'Moduls',
    search: 'Sök moduls',
    noAuthenticatedProviders: 'Nul autentik providärs.',
    addProvider: 'Adö providär…'
  },
  shell: {
    windowControls: 'Fenestr kontrols',
    paneControls: 'Pan kontrols',
    appControls: 'Apl kontrols',
    modelMenu: {
      search: 'Sök moduls',
      noModels: 'Nul moduls gefundon',
      editModels: 'Ädit Modeles…',
      refreshModels: 'Refreš Modeles',
      fast: 'Vifik'
    },
    modelOptions: {
      noOptions: 'Nen opcions pos dis model',
      options: 'Opcions',
      thinking: 'Pensän',
      fast: 'Vifik',
      effort: 'Efort',
      minimal: 'Minimik',
      low: 'Lik',
      medium: 'Median',
      high: 'Hik',
      xhigh: 'Extra Hik',
      max: 'Maxim',
      ultra: 'Vemo',
      updateFailed: 'Model opcion äpdet fälad',
      fastFailed: 'Vifik mod äpdet fälad'
    },
    gatewayMenu: {
      gateway: 'Gät',
      connected: 'Konektet',
      connecting: 'Konektän',
      offline: 'Oflein',
      inferenceReady: 'Inferens prets',
      inferenceNotReady: 'Inferens no prets',
      checkingInference: 'Prüfom inferens',
      disconnected: 'Disconectet',
      openSystem: 'Löfom sistem panäl',
      connection: label => `Connecion: ${label}`,
      recentActivity: 'Lätik aktivitäd',
      viewAllLogs: 'Lukom ale logas →',
      messagingPlatforms: 'Mesedj platformas'
    },
    approvalMode: {
      title: 'Aproba mod',
      ariaLabel: mode => `Aproba mod: ${mode}`,
      manual: 'Manuik',
      manualDescription: 'Fragom bifor acions kel requir aproba',
      smart: 'Smat',
      smartDescription: 'Automat evalue acions e fragom ven beson',
      off: 'Of',
      offDescription: 'Laufom widaut aproba prompts'
    },
    statusbar: {
      unknown: 'Ünno',
      restart: 'Re-starta',
      update: 'üpdet',
      updateInProgress: 'Aktualisön in progres',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} bhind ${branch}`,
      desktopVersion: version => `OpenAmer Desktöp v${version}`,
      backendVersion: version => `Backend, fomam v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Klaud: ${host}`,
      connectionCloudTooltip: host => `Konektet a OpenAmer Klaud at ${host} · klik por manag`,
      connectionSshTooltip: host => `Konektet vü SSH a ${host} · klik por manag`,
      connectionRemoteTooltip: host => `Konektet a remot backend ${host} · klik por manag`,
      backendLabel: version => `backend, fomam v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `branc ${branch}`,
      closeCommandCenter: 'Klös Komand Sentr',
      openCommandCenter: 'Öpen Komand Sentr',
      showTerminal: 'Monstr terminal',
      hideTerminal: 'Kel terminal',
      gateway: 'Geitvei',
      gatewayReady: 'prät',
      gatewayNeedsSetup: 'behöfom instale',
      gatewayChecking: 'prüfom',
      gatewayConnecting: 'konektom',
      gatewayOffline: 'oflein',
      gatewayRestarting: 'rekomencom…',
      gatewayTitle: 'OpenAmer inferens yat status',
      agents: 'Agentes',
      closeAgents: 'Klud agentes',
      openAgents: 'Öp agentes',
      subagents: count => `${count} subagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} failit`,
      running: count => `${count} lafom`,
      cron: 'Dünotükam timik',
      openCron: 'Öp cron arbeids',
      webhooks: 'Vüretanunods',
      openWebhooks: 'Öp webhooks',
      starmap: 'Memor Grafik',
      openStarmap: 'Öp memor grafik',
      turnRunning: 'Lafom',
      currentTurnElapsed: 'Jölak turän abläbod',
      contextUsage: 'Kontekst usağ',
      contextUsagePanel: {
        categories: {
          conversation: 'Konsed',
          mcp: 'MCP',
          memory: 'Memor',
          rules: 'Rulons',
          skills: 'Köns',
          subagent_definitions: 'Subagend definis',
          system_prompt: 'Sistem promt',
          tool_definitions: 'Instrum definis'
        },
        empty: 'Nul kontekst dat yed',
        loading: 'Lodön detalyat…',
        percentFull: percent => `${percent}% Ful`,
        title: 'Kontekst Usağ',
        tokenSummary: (used, max) => `${used} / ${max} Tokäns`
      },
      openContextUsage: 'Löfob kontekst usağ detalyat',
      session: 'Sesion',
      runtimeSessionElapsed: 'Laufsesion abläbod',
      yoloOn: 'YOLO aktiv — avtomatik aproba danjerik komans. Klik por disaktiv. Shift+klik tuglobik globalik.',
      yoloOff: 'YOLO inaktiv — klik por avtomatik aproba danjerik komans. Shift+klik tuglobik globalik.',
      modelNone: 'nen',
      noModel: 'nen model',
      switchModel: 'Çanjed model',
      openModelPicker: 'Löf model-val',
      modelPinned: 'pinit fa yu; nün cets usom tis vice stetings defolt',
      modelTitle: (provider, model) => `Samod · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Regt said-bar',
    panelsAria: 'Regt said-bar panls',
    files: 'Fil sistem',
    terminal: 'Terminäl',
    noFolderSelected: 'Nen folder selekted',
    changeCwdTitle: 'Çanjed vörk-direktor',
    remotePickerTitle: 'Vel remo folder',
    remotePickerDescription: 'Serç foldrs on konnekted bakend.',
    remotePickerSelect: 'Selekt folder',
    folderTip: cwd => `${cwd} — klik por çanjed folder`,
    openFolder: 'Löf folder',
    refreshTree: 'Nüik tre',
    collapseAll: 'Fald omn foldrs',
    previewUnavailable: 'Prälüd no kan',
    couldNotPreview: path => `No kan prälüdön ${path}`,
    noProjectTitle: 'Nul projekt',
    noProjectBody: 'Löfob projekt, köm lükeis e revüis cängs.',
    noProjectOpen: 'Nul projekt löfob',
    noDiffs: 'Nul difs',
    unreadableTitle: 'No legiköm',
    unreadableBody: error => `No kan legön dis flder (${error}).`,
    emptyTitle: 'Vak',
    emptyBody: 'Dis flder binom vak.',
    treeErrorTitle: 'Trie eror',
    treeErrorBody: 'Fl trie hiton eror rendirän dis flder.',
    tryAgain: 'Sökön zü',
    loadingTree: 'Lädön fl trie',
    loadingFiles: 'Lädön fls',
    terminalHide: 'Hidön terminal',
    terminalsAria: 'Terminalems',
    terminalNew: 'Nulik terminal',
    terminalCloseOthers: 'Clösön oters',
    terminalCloseAll: 'Clösön al',
    addToChat: 'Adedön ad chad'
  },
  preview: {
    tab: 'Prälud',
    closeTab: label => `Blokön ${label}`,
    closeOthers: 'Blokön alis',
    closeToRight: 'Blokön ad reit',
    closeAll: 'Blokön al',
    closePane: 'Blokön prälud fenet',
    loading: 'Ladön prälud',
    unavailable: 'Prälud no posibl',
    opening: 'Öpön...',
    hide: 'Kelön',
    openPreview: 'Öpön prälud',
    openInBrowser: 'Öpön in browser',
    linkHint: '⌘/Ctrl-klik för prälud fenet',
    sourceLineTitle: 'Klik för selktön · shift-klik för extendön · drag ad komponer',
    source: 'FONT',
    renderedPreview: 'PRÄLUD',
    diff: 'DIFS',
    unknownSize: 'nöno grös',
    binaryTitle: 'Dis lükom o binär fail',
    binaryBody: label => `Prälüd ${label} magon sevon bledik text.`,
    largeTitle: 'Dil fail bin grof',
    largeBody: (label, size) => `${label} bin ${size}. Openamer vonon sevon nol 512 KB.`,
    previewAnyway: 'Prälüd tamen',
    truncated: 'Sevonon nol 512 KB.',
    noInlineTitle: 'Nen inlin prälüd',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan grefom blibon e kontext.`,
    edit: 'Redak',
    editing: 'Redakom',
    unsavedChanges: 'Nesevedik cängans',
    saveFailed: message => `No kunsaved: ${message}`,
    diskChangedTitle: 'Fail cängom on disk',
    diskChangedBody: 'Dil fail cängom sins ol ofom om. Yüscriv om mid ol version, o skac ol redakans e relod?',
    overwrite: 'Yüscriv',
    discardReload: 'Skac & relod',
    console: {
      deselect: 'Deselkt artik',
      select: 'Selkt artik',
      copyFailed: 'No kuncop konsol autput',
      copyEntry: 'Cop dil artik',
      sendEntry: 'Sed dil artik a chat',
      messages: count => `${count} konsol mesagis`,
      resize: 'Skalul antavis konsol',
      title: 'Antavis Konsol',
      selected: count => `${count} seledik`,
      sendToChat: 'Sedis ad çat',
      copySelected: 'Kopis seledik ad klipbord',
      copyAll: 'Kopis alis ad klipbord',
      copy: 'Kopis',
      clear: 'Klarik',
      empty: 'Nul konsol mesagis nünu.',
      promptHeader: 'Antavis konsol:',
      sentTitle: 'Sedis ad çat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} adedis ad kompozitor`
    },
    web: {
      appFailedToBoot: 'Antavis aplik faileda starton',
      serverNotFound: 'Server no funed',
      failedToLoad: 'Antavis faileda çargen',
      tryAgain: 'Proba zänö',
      restarting: 'OpenAmer restartom...',
      askRestart: 'Frag OpenAmer restarton server',
      lookingRestart: taskId => `OpenAmer seka antavis server restarton (${taskId})`,
      restartingTitle: 'Rebegänom preview servet',
      restartingMessage: 'OpenAmer vörkön in bakgrund. Lükön preview konsol pro progres.',
      startRestartFailed: message => `No kan begänön servet rebegän: ${message}`,
      restartFailed: 'Servet rebegän flid',
      hideConsole: 'Hidön preview konsol',
      showConsole: 'Sagon preview konsol',
      hideDevTools: 'Hidön preview DevTools',
      openDevTools: 'Öpenön preview DevTools',
      finishedRestarting: message => `OpenAmer finid rebegänom preview servet${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Servet rebegän flid: ${message}`,
      unknownError: 'Unnod eror',
      restartedTitle: 'Preview servet rebegänöd',
      reloadingNow: 'Relodön preview nu.',
      restartFailedTitle: 'Preview rebegän flid',
      restartFailedMessage: 'OpenAmer no kan rebegänön servet.',
      stillWorking: 'OpenAmer vörkön adelo, ab nen rebegän result arivöd yed. Servet kommand mö läufön in forgrund.',
      workspaceReloading: 'Vörkplas tšanjöd, relodön preview',
      fileChanged: url => `Fail tšanjöd, relodön preview: ${url}`,
      filesChanged: (count, url) => `${count} fail tšanj, relodön preview: ${url}`,
      watchFailed: message => `No kan lükön preview fail: ${message}`,
      moduleMimeDescription:
        'Modul skrips binon serväds mit fali MIME tip. Düs binon üsualik menas ke statik fail server servom Vite/React apl statt projek dev server.',
      loadFailedConsole: (code, message) => `Lädon failon${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Previd päj no binon reikäd.',
      openTarget: url => `Löf ${url}`,
      fallbackTitle: 'Previd'
    }
  },
  zones: {
    showHeader: 'Säg hed',
    hideHeader: 'Hel hed',
    minimize: 'Minimik',
    restore: 'Restor',
    closeRunningTitle: 'Klös läufan tab?',
    closeRunningBody:
      'Düs çat binon nün werkan (o vätan tvo input). Klösan del tab helom it — sesion hälom sin progres e kan binon löfäds fo del saidbar.',
    closeRunningConfirm: 'Klös tab',
    closeOthers: 'Klös oters',
    closeToRight: 'Klös a rait',
    closeAll: 'Klös al',
    newSessionTab: 'Nü sesion tab',
    split: dir => `Dilam ${dir}`,
    move: dir => `Muv ${dir}`,
    dirUp: 'ap',
    dirDown: 'daun',
    dirLeft: 'läv',
    dirRight: 'rät',
    pluginDisabled: pluginId => `Plugïn "${pluginId}" disablöd`,
    pluginDisabledBody: 'Reablol ol in Stelats → Plugïns po bringön el pän bäk.',
    missingPane: paneId => `missöd pän: ${paneId}`,
    editTitle: 'Layaüts',
    editHint: 'Pikön ün layaüt, o dragön päns betev zons. Rät-klikön ün zon po splitön.',
    reset: 'Resetön',
    templates: 'Templats',
    custom: 'Kustom',
    newGridLayout: 'Nü grid layaüt',
    saveCurrentAs: 'Sevön korent arranjament as ün templat',
    nameLayoutPlaceholder: 'Namön dis layaüt…',
    deletePreset: name => `Delön ${name}`,
    zoneEditorTitle: 'Zon editor',
    editorHintPre: 'Klikön po splitön · ',
    editorHintPost: ' Flipos el lin · dragön trans zons po mergön · dragön komun edjes po rezisön',
    templateColumns: 'Koloms',
    templateRows: 'Rös',
    templateGrid: 'Gril',
    templatePriority: 'Priorit',
    zoneTag: index => `zon ${index}`,
    mergeZones: count => `Miks ${count} zons`,
    customZoneName: count => `Kustom ${count}-zon`,
    layoutNamePlaceholder: fallback => `Dispos nam (${fallback})`,
    saveApply: 'Spar & aplik',
    notExpressible: 'Dis dispos interlok (pinvil) — no esprim als nested split nun',
    zoneCount: count => `${count} zons`
  },
  assistant: {
    thread: {
      loadingSession: 'Lod sesion',
      showEarlier: 'Mon fru mesags',
      loadingResponse: 'OpenAmer lod un respons',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pens',
      today: time => `Yed, ${time}`,
      yesterday: time => `Yey, ${time}`,
      copy: 'Kopi',
      refresh: 'Refres',
      moreActions: 'Plu akts',
      branchNewChat: 'Branc in nu chat',
      dismissError: 'Dismis eror',
      readAloudFailed: 'Leg laut fal',
      preparingAudio: 'Preparan audio...',
      stopReading: 'Stopo lektön',
      readAloud: 'Lektön laudik',
      editMessage: 'Redakton depes',
      expandMessage: 'Expandön depes',
      scrollToBottom: 'Skrolön ad bas',
      stop: 'Stopo',
      restorePrevious: 'Restauro precedent chekpoint',
      restoreCheckpoint: 'Restauro chekpoint',
      restoreFromHere: 'Restauro chekpoint — re-ejecutön de tis prompt',
      restoreTitle: 'Restauro ad tis chekpoint?',
      restoreBody: 'Omni pos tis prompt es remuvet de konversation, e prompt re-ejecutön denov de hir.',
      restoreConfirm: 'Restauro & re-ejecutön',
      restoreNext: 'Restauro sekwent chekpoint',
      goForward: 'Go avan',
      sendEdited: 'Sended redaktet depes',
      attachingFile: 'Atachan…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway es no konektet',
      sendFailed: 'No pos sended aprobat respons',
      run: 'Ejecutön',
      command: 'Befeit',
      moreOptions: 'Plu lonamayüls',
      allowSession: 'Lonön sesuni at',
      alwaysAllowMenu: 'Lonön ai…',
      jumpToApproval: 'Lonam nedon',
      reject: 'Refudön',
      alwaysTitle: 'Lonön ai befeiti at?',
      alwaysDescription: pattern =>
        `At lüükon patedi “${pattern}” lü lonalised laidüpik olik (~/.openamer/config.yaml). OpenAmer no osäkön dönu pro befeits sümik at — in sesun at u in sesuns futürik.`,
      alwaysAllow: 'Lonön ai'
    },
    clarify: {
      notReady: 'Säk klilükamik no binon nog blümik',
      gatewayDisconnected: 'Gatavey OpenAmer no binon peyümöl',
      sendFailed: 'No ekanon sedön gepüki klilükamik',
      loadingQuestion: 'Pabelodön säk…',
      other: 'Votik (penolöd gepüki olik)',
      placeholder: 'Penolöd gepüki olik…',
      skip: 'Lüvön',
      skipped: 'Pelüvöl',
      continueLabel: 'Föfön',
      lateAnswer: (question, choice) => `Dö: "${question}" — gepük obik: ${choice}`,
      lateAnswerTip: 'Draftön gepüki at as nun fovik',
      lateAnswerHint: 'Dis prompt non plu vät. Söl omikön pö sketön om vi pos-messäg.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kop kod',
      renderingImage: 'Rendir bild',
      copyOutput: 'Kop äsut',
      copyCommand: 'Kop kommand',
      copyContent: 'Kop kontent',
      copyUrl: 'Kop URL',
      copyResults: 'Kop rezults',
      copyQuery: 'Kop kweri',
      copyFile: 'Kop fail',
      copyPath: 'Kop pat',
      outputAlt: 'Tul äsut',
      rawResponse: 'Rau respons',
      copyActivity: 'Kop aktivitäd',
      recoveredOne: 'Rekuperät pos 1 failik step',
      recoveredMany: count => `Rekuperät pos ${count} failik steps`,
      failedOne: '1 step failik',
      failedMany: count => `${count} steps failik`,
      statusRunning: 'Laufik',
      statusError: 'Erör',
      statusRecovered: 'Rekuperat',
      statusDone: 'Finit',
      actions: {
        read: 'Lelat',
        reading: 'Lelid',
        opened: 'Öpenat',
        opening: 'Öpenid',
        failedToOpen: 'Öpenön missukses',
        searched: 'Serchat',
        searching: 'Serchid',
        ran: 'Rülat',
        running: 'Rülid',
        ranCode: 'Rülat kod',
        runningCode: 'Skriptid'
      },
      prefixes: {
        browser: 'browser',
        web: 'Vüret'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Laufom ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Laufom ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikat paged element',
          pending: 'Klikom paged element',
          pendingAction: 'Klikom'
        },
        browser_fill: {
          done: 'Fülat formul feld',
          pending: 'Fülom formul feld',
          pendingAction: 'Fülom'
        },
        browser_navigate: {
          done: 'Öpat paged',
          pending: 'Öpom paged',
          pendingAction: 'Öpom'
        },
        browser_snapshot: {
          done: 'Kaptat paged momentanbild',
          pending: 'Kaptom paged momentanbild',
          pendingAction: 'Kaptom'
        },
        browser_take_screenshot: {
          done: 'Kaptat skrinbild',
          pending: 'Kaptom skrinbild',
          pendingAction: 'Kaptom'
        },
        browser_type: {
          done: 'Tibat su paged',
          pending: 'Tibom su paged',
          pendingAction: 'Tibom'
        },
        clarify: {
          done: 'Fragom frage',
          pending: 'Fragöl frage',
          pendingAction: 'Fragöl'
        },
        cronjob: {
          done: 'Kron-job',
          pending: 'Planöl kron-job',
          pendingAction: 'Planöl'
        },
        edit_file: {
          done: 'Äditom fail',
          pending: 'Äditöl fail',
          pendingAction: 'Äditöl'
        },
        execute_code: {
          done: 'Laufom kod',
          pending: 'Skriptöl',
          pendingAction: 'Skriptöl'
        },
        image_generate: {
          done: 'Generatom bild',
          pending: 'Generöl bild',
          pendingAction: 'Generöl'
        },
        list_files: {
          done: 'Listom fails',
          pending: 'Listöl fails',
          pendingAction: 'Listöl'
        },
        patch: {
          done: 'Patšom fail',
          pending: 'Patšöl fail',
          pendingAction: 'Patiköl'
        },
        read_file: {
          done: 'Lilön dat',
          pending: 'Lilöl dat',
          pendingAction: 'Lilöl'
        },
        search_files: {
          done: 'Soköd datis',
          pending: 'Soköl datis',
          pendingAction: 'Soköl'
        },
        session_search_recall: {
          done: 'Soköd sesion historik',
          pending: 'Soköl sesion historik',
          pendingAction: 'Soköl'
        },
        terminal: {
          done: 'Lilod komando',
          pending: 'Lilöl komando',
          pendingAction: 'Lilöl'
        },
        todo: {
          done: 'Datöd todis',
          pending: 'Datöl todis',
          pendingAction: 'Datöl'
        },
        vision_analyze: {
          done: 'Analisöd bild',
          pending: 'Analisöl bild',
          pendingAction: 'Analisöl'
        },
        web_extract: {
          done: 'Lilön vebpag',
          pending: 'Lisen vebapäg',
          pendingAction: 'Lisen'
        },
        web_search: {
          done: 'Serchät veb',
          pending: 'Serchön veb',
          pendingAction: 'Serchön'
        },
        write_file: {
          done: 'Edität flä',
          pending: 'Editön flä',
          pendingAction: 'Editön'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gätün binon no konektet',
    sudoSendFailed: 'No künön senden sudo pasvört',
    secretSendFailed: 'No künön senden sekret',
    sudoTitle: 'Administratör pasvört',
    sudoDesc: 'OpenAmer beön vö sudo pasvört ad rün privilegit kommand. Om binon sendet sol ad vö lokal agent.',
    sudoPlaceholder: 'sudo pasvört',
    secretTitle: 'Sekret nödik',
    secretDesc: 'OpenAmer beön ün kredential ad kontinü.',
    secretPlaceholder: 'sekret väl'
  },
  errors: {
    genericFailure: 'Ät fälid',
    boundaryTitle: 'Ät brokäd in yel interfäs',
    boundaryDesc: 'Yel viset fätom än neväntet eror. Yels cets e setings bin säf.',
    reloadWindow: 'Relod fenet',
    openLogs: 'Löf logs'
  },
  ui: {
    search: {
      clear: 'Klar serch'
    },
    pagination: {
      label: 'paginat',
      previous: 'Präv',
      previousAria: 'Go to präv päg',
      next: 'Neks',
      nextAria: 'Go to neks päg'
    },
    sidebar: {
      title: 'Saidbar',
      description: 'Displey yel mobil saidbar.',
      toggle: 'Togl Saidbar'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent li redi.',
          'Süni lüvöfön lödöplük today?',
          'Startön fof anyvän.',
          'Yal workspace, ün prompt away.',
          'Redi vön yu.'
        ],
        bodies: [
          'Aska ün künskun, pasteön ün error, od pointön me at ün repo. I lüvöfön lödöplük kod, runön tools, e helpön yu ship.',
          'Describeön yal task in yal own words. I lüvöfön lödöplük right tools, explainön yal plan, e checkön in before risky steps.',
          'Dropön ün file path, ün traceback, od ün rough idea. I lüvöfön lödöplük investigate, suggestön next steps, e keepön things reversible.',
          'Söka yal repo, editön files, runön tests, openön PRs. Tellön me yal goal e I lüvöfön lödöplük mechanical parts.',
          'Typeön ün task, künskun, od snippet. I rememberön yal session, citeön yal sources, e stopön löf aska vön I li unsure.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ süni lüvöfön lödöplük hacking on?',
          '*stretches* redi löf kod, nya',
          'mrrp! new session openöda',
          'caud up, klows sheathed',
          'nyaaa~ OpenAmer raporton'
        ],
        bodies: [
          'pasteön ün file, paw at ün bug, od tossön me ün repo. i lüvöfön lödöplük pounce on failing tests e leaveön clean diffs, nyan~',
          'describeön yal task. i lüvöfön lödöplük patch, test, e purr over yal PR. careful - i nip at unused imports!',
          'giveön me ün goal e i lüvöfön lödöplük chase it through yal codebase. reads, edits, runs - all vith ün twitchy tail.',
          'pasteön ün error od ün plan. i debugön like i hunt: quietly, thoroughly, vith yal occasional zoomie.',
          'sayön yal word e i lüvöfön lödöplük readön yal files, runön yal tests, e curl up in yal branch vith ün tidy commit.'
        ]
      },
      concise: {
        headlines: ['Redi.', 'Waiting löf input', 'Goh.', 'Standön by', 'Yal move'],
        bodies: [
          'Describeön yal task. I lüvöfön lödöplük it.',
          'Pasteön kod, errors, od ün goal. Short answers, fast edits.',
          'Aska. I lüvöfön lödöplük readön files, runön tests, shipön patches. Nul filler.',
          'Ün line li enough. I lüvöfön lödöplük expandön only vön it matters.',
          'Command, künskun, od file path. I handleön yal rest.'
        ]
      },
      creative: {
        headlines: [
          'Ün blank repo, ün waiting cursor',
          'Flesk kanvas, vörm kompilör',
          'Lüvöfön lödöplük makeön something',
          'Niv fil, niv posibilitäten',
          'Yal muse li patched in'
        ],
        bodies: [
          'Süni lüvöfön lödöplük build? Pasteön ün idea, ün half-broken function, od ün dream. I lüvöfön lödöplük sketch it into shape.',
          'Giveön me ün spark - ün feature, ün refactor, ün wild prototype - e I lüvöfön lödöplük turn it into kod yu can run.',
          'Describeön yal thing dat nüt exist yet. I lüvöfön lödöplük pull tests, files, e APIs into ün working draft.',
          'Bringön ün intent, nüt ün spec. We can prototype fast, refine later, e rewriteön yal world in yal margins.',
          'Tellön me süni yu chasing. I lüvöfön lödöplük remix examples, adapt snippets, e leaveön ün tidy commit behind.'
        ]
      },
      helpful: {
        headlines: [
          'Redi vön yu',
          'Küm kan löp help todai?',
          "Löt's get started",
          'Töl me vut yu nid',
          'Hi, OpenAmer hika'
        ],
        bodies: [
          'Begolös obe ad maifükön repo, ad dunön testedis, ad korugön pöki, u ad preparön PR. Oplänobös stapis ko ol.',
          'Jonolös obe ragivi, kleibölös pöki, u sagolös, kisi jafol. Okipobös de us.',
          'Steifölös: reidolös diff obik, dunolös testedis valik, u plänolös funksi at. Begolös nosi tefü koded olik.',
          'Kanob redakön ragivis, dunön komendis, sukön in resod, e plänön pökis fikulik. Te sagolös taski.',
          'Jonolös luvegi repo u säki ad beginön. Obinobös kleilik in gepüks e elinkobös ad ragivs, kelis retob.'
        ]
      },
      hype: {
        headlines: [
          "LÖT'S GOOOO! READY TO SHIP!",
          'OPENAMER ONLAIN. LFG.',
          "Niv sesion, infinite W's",
          'PAREODIK LEDESINIKO',
          'Gidid. To gidid. To müt gidid.'
        ],
        bodies: [
          'Paston dat bug, dat repo, dat vild fätüral idä - LÖKED IN LÖKED IN. Klina difs. Grin tasts. NÜN.',
          'Löfön ya tusk e vätön zu kük. Fils red, tasts run, PRs opön - nüt lözön tidä, fründ.',
          'Bring dat müt bug. Red, patc, tast, komit lük lif. GÖN.',
          'Diskribön dat tusk. Blitzön fils, krüsön tasts, e komit dat SLAPS. Gö gö gö.',
          'Tini typo o müt refaktör - nüt matör. Sipön klina kod tidä. Nemön dat tusk e VÖRK.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! gidid helpön! (^_^)',
          'OpenAmer-chan hika! <3',
          "löt's code together!! :3",
          'awaiting yu wish~',
          'gidid e hapik! (>.<)'
        ],
        bodies: [
          'paston bug o fil pat e fixön gentil. tasts, difs, PRs - tut vüt kair! *sparkle*',
          "töl me vut yu're making! i love refactors, tiny helpers, and big scary repos alike (>w<)",
          'pütölö error, goal, o folder. nütölö li tidi it cul lof e clean commit message!',
          'un task at a time, done neatly! li can run tests, patch files, e make your repo cozy <3',
          'say hi o paste stack trace! no task too small, no repo too tangled. untangle it together!'
        ]
      },
      noir: {
        headlines: [
          'Anut repo, anut rainy night',
          'Cursor blinks. So do I.',
          'OpenAmer. Kod-investigadör.',
          'Silek nüt, opän prompt',
          'Nul kas tül smol'
        ],
        bodies: [
          "Töl me vut's broken. I'll read the files, dust for prints, and leave a diff on the desk by morning.",
          "You've got bug. I've got patience e terminal. Name case e I'll work it till it talks.",
          'Paste stack trace, suspect file, alibi. I read between lines e return with truth.',
          'Alik pök lüvom spayi. Givolöd obe kopedi e bledi - osukob omi, opäfob omi, e ofärmükob ragivi.',
          'Pökapükat, memapök, ivedik bumav - givolöd obe kikis. Ogivob blufs kleanik.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodön binon säkön. Säkolöd.',
          'Kurad blinöl, tikäl pletik',
          'Primolöd me säk bal',
          'Lülogolöd kodi, poso pükolöd',
          'Koped no pevestigöl no binon völadik ad dunön'
        ],
        bodies: [
          'Vut problem sits before yu? Describe it, and we shall examine its form, its cause, and its solution.',
          'Alik pök binon säk in kläd. Givolöd obe oliki; oreidob, otikob, e ogegivob gesagi - e päfi.',
          "Vut do yu wish to build, or to understand? I'll reason from first principles, edit, and verify with tests.",
          'Describe the end yu seek. I pursue it through files, tests, and docs, and report vut I found on the way.',
          'Givolöd obe vegi, rädi, u prinsipi. Ospayob tikamagoti, omobob votükami, e olegitükob alik redakami.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Redi lüvob repo',
          'OpenAmer ob lüvob, arrr',
          "Vut be the task, cap'n?",
          'Ankors away, klaviatu redi',
          "Yo ho! Awaitin' ordons"
        ],
        bodies: [
          'Nomob quarry - bug, feature, cursed test - e lüvob chase it, matey. Diffs lö plundon.',
          'Point me ob charts (code) e lüvob patch hull, fire cannons (tests), hoist clean PR.',
          'Paste error ou plan, ye scurvy dog. Lüvob navigate stack trace e bring treasure: green tests.',
          'Tell me kük X marks spot. Lüvob read, edit, e commit ob discipline ob proper crew, arrr.',
          "Throw me bug, repo path, ou wild idea. Lüvob plunder docs e return ob workin' code."
        ]
      },
      shakespeare: {
        headlines: [
          'Pray, kül task dost thou bring?',
          'Hark! OpenAmer standeth redi',
          'Wen news von de repo?',
          'De stage es set, de cursor blinks',
          'Sprek, und i shal akt'
        ],
        bodies: [
          "Sprek de bug, de file, de test, und i shal mend it mit de scholar's hand und honest diff.",
          'Naim de code de vexeth i. I shal read, revise, und render a patch most fair und clean.',
          'Present de stack trace or de dream. I shal traverse files, run tests, und report in plainest verse.',
          'Describe de aim, good sir or madam. De branches shal be trimmed, de bugs cast from de realm.',
          'A line of intent sufficeth. I read, I edit, I commit - und leave de history unblemished.'
        ]
      },
      surfer: {
        headlines: [
          "Yo dude, what's de task?",
          'Vavs lükön klän, redi lö kod',
          "Hangin' ten at de prompt",
          'Stoked lö help, bro',
          'Vat lüvob, kursor blinkob'
        ],
        bodies: [
          'Döp fil, bug, stack trace - nü lüvob. Clean diffs, green tests, nul wipeouts.',
          'Pastop repo path ov bug. Nü lüvob, fixob, lüvob. Ezil.',
          'Dizob vibe: feature, refactor, hotfix. Nü runob tests, shipob patch, mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Pointob. Nü handleob code; yu chillob rad commits.',
          'Namob task e nü goob. Nü readob, editob, testob, e commitob smoother than dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Klass is in session',
          'Quid nü learnob today?',
          'Readyob walkob yu',
          'Bringob nü question',
          'Startob basics'
        ],
        bodies: [
          'Askob fil, concept, ov error. Nü explainob why, nul just fix, e showob example.',
          'Pastik kod lövük, bug lövük, ob konsept lövük. Li guidik ob step by step.',
          'Serep ob problem. Li breakik ob parts, explainik each, e leaveik ob solveik ob next alone.',
          'Li readik ob kod together, findik ob root cause, e buildik ob mental model ob reuseik next time.',
          'Namik ob topic ob pastik ob snippet. Expectik explanations, diagrams in prose, e practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell monted. Awaiting input.',
          'Agent lup vakan',
          'Redi lö dispatch',
          'Stdin opän',
          'Tuls initialized'
        ],
        bodies: [
          'Provideik repo path, failing test, ob stack trace. Tools: fs, git, exec, search, patch, http.',
          'Sendik ob prompt lövük tool calls. Supports multi-file edits, test runs, git ops, e web fetches.',
          'Enterik task. Li planik, callik tools, verifyik output. Logs stream inline; diffs returned pre-apply.',
          'Aksepted natüral lögöf ok stüktüred komandons. Tipik flö: led -> plan -> patc -> test -> repot.',
          'filsistäm, tewminäl, git, brousä, sörc. Deskrib ob lögöf; lön rüturn diffs ok test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu redi lö hewp!',
          'OpenAmer-san ist wistening',
          '*tinik keyboard sounds*',
          'Lefs fikom pöks togeter!',
          'awaiting yur komand!'
        ],
        bodies: [
          'paste a buggy fiwe ok a goaw~ lön led, patc, ok test, aww with tinik pawprints on diff owo',
          'teww me ob task, no matter how smoww~ lön pwomise cwean commits ok gentwe refactors, nyuu~',
          'dwop yur ewwor message hewe! lön find ob cuwpwit, fix it, ok leave a happy test suite behind me owo',
          'give me a repo path ow a buggo ok lön take cawe of it uwu. gwr at bad code, kind to yu~',
          'lön can wun tests, edit fiwes, ok open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kön ons movon di?',
        'Kön ons on vos mind?',
        'Kön OpenAmer lüf?',
        'Kön ons start?',
        'Kön ons attention?'
      ],
      bodies: [
        'Sänd bug, branch, plan, olö rough idea. Lio inspect lö repo e tün it lö next concrete step.',
        'Bring lö kod, question, olö stuck part. Lio read lö room bifö making changes.',
        'Sänd lö task, failing path, olö half-formed plan. Lio help tün it lö action.',
        'Bring lö problem, goal, olö file. Lio inspect first e keep lö next step concrete.',
        'Sänd lö context you have. Lio help sort it lö plan olö fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod binon aktiv. Kisosi mutobs vobön tefü?',
        'Wut does ${label} OpenAmer need lö see?',
        'Fom ${label} binon blümik.',
        'Kisi ${label} OpenAmer muton bejäfön?',
        'Kipladö mutobs beginön?'
      ],
      bodies: [
        'Sedolöd vobodi, ragivi, u tiki grotik. Ogebob vögi olik pekonfiguröl e okipob vobodi stabilik in ragiv at.',
        'Blünolöd kunteksti u dili pebloköl. Olönedükob obi ad pösodöf olik pekonfiguröl.',
        'Sedolöd problemi, ragivi, u tiki. Olsökob pösodöfi pekonfiguröl fa ol.',
        'Pladolöd vobodi is. Okipob vobodi stabilik in ragiv.',
        'Givolöd obe kunteksti e ogepükob in fom ${label}.'
      ]
    }
  },
  menu: {
    file: 'Ragiv',
    view: 'Logam',
    agent: 'Dunidan',
    help: 'Yuf',
    newSession: 'Sesion nulik',
    settings: 'Paramets',
    sidebar: 'Flankapad',
    fileBrowser: 'Ragivalogam',
    layoutEditor: 'Plänaredakan',
    skills: 'Kuns',
    cron: 'Vobs pedämik',
    profiles: 'Profils',
    agents: 'Agenti',
    artifacts: 'Artefakti',
    keybinds: 'Klavasotavafs',
    about: 'Tä OpenAmer',
    search: 'Sök',
    language: 'Pük',
    theme: 'Tema',
    themeLight: 'Lit',
    themeDark: 'Dagik',
    themeSystem: 'Sistem'
  }
})
