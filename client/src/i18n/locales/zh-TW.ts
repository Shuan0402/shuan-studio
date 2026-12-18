/**
 * UI strings (labels, buttons, placeholders, aria labels).
 * Site content such as projects and experience lives in src/data, not here.
 * This dictionary defines the key structure every other language must follow (see `Messages`).
 */
export const zhTW = {
  nav: {
    brand: 'SHUAN',
    home: 'Home',
    experience: 'Experience',
    projects: 'Projects',
    chat: 'ChatAI',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Switch language',
  },
  home: {
    aboutMe: 'About Me',
    photoAlt: 'Profile',
    contact: {
      github: 'GitHub / {{username}}',
      linkedin: 'LinkedIn / {{name}}',
    },
  },
  experience: {
    heading: 'Experience',
    categories: {
      work: '工作經驗',
      research: '學術研究',
      awards: '競賽證照',
      activities: '社團活動',
    },
  },
  projects: {
    heading: 'Projects',
    previous: 'Previous project',
    next: 'Next project',
    technologies: 'Technologies',
    tags: 'Tags',
    website: 'Website',
    github: 'Github',
    volume: 'Volume',
    imageAlt: '{{title}} - {{index}}',
  },
  chat: {
    heading: 'Chat AI',
    placeholder: '想問 Shuan 的什麼？',
    thinking: '思考中…',
    send: 'Send',
    footer: '回答由 AI 根據 Shuan 整理的資料生成，可能有誤，請以網站內容為準。',
    emptyTitle: '想更認識 Shuan 嗎？',
    emptyDescription: '這是 Shuan 的 AI 助理，會根據網站上的經歷、研究與專案資料回答。從左側選一個主題開始，或直接輸入問題。',
    error: '抱歉，我現在遇到一點問題，請稍後再試。',
    topicsLabel: 'Topics',
    assistantLabel: 'Shuan 的助理',
    inspectButton: '查詢模式',
    quickPrompts: {
      profile: { label: '個人簡介', prompt: '請介紹 Shuan 的個人背景、學歷與求職方向。' },
      skills: { label: '技術能力', prompt: '請介紹 Shuan 的技術能力與技術棧。' },
      work: { label: '工作經驗', prompt: '請介紹 Shuan 的工作經驗。' },
      research: { label: '學術研究', prompt: '請介紹 Shuan 的學術研究經歷與成果。' },
      projects: { label: '專案經驗', prompt: '請介紹 Shuan 做過的專案。' },
      awards: { label: '競賽獲獎', prompt: '請介紹 Shuan 的競賽與獲獎紀錄。' },
      activities: { label: '社團活動', prompt: '請介紹 Shuan 參與過的社團與活動。' },
      contact: { label: '聯絡與常見問題', prompt: '要怎麼聯絡 Shuan？訪客通常還會問哪些問題？' },
    },
    info: {
      toggle: '使用說明',
      close: '收起說明',
      canAnswerTitle: '可以問什麼',
      canAnswer: 'Shuan 的學歷、經歷、研究、專案、技能、競賽與社團活動。回答來自 Shuan 整理並同步到知識庫的作品集資料。',
      howToTitle: '怎麼使用',
      howTo: '選一個主題，或直接輸入問題。也可以開啟「查詢模式」（此處或畫面右下角的放大鏡），再點選網站上的任一經歷、專案、技能或學歷，助理就會詳細介紹它；按「取消」或 Esc 可離開。',
      limitsTitle: '注意事項',
      limits: '支援繁體中文與英文，會依網站語言回答。回答由 AI 生成，可能不完全正確；聯絡方式僅提供 Email、LinkedIn 與 GitHub，不提供電話號碼。',
    },
  },
  inspect: {
    open: '查詢模式：點選網站內容詢問 AI',
    close: '離開查詢模式',
    banner: '查詢模式：點選任一經歷、專案、技能或學歷，AI 助理會詳細介紹它。',
    cancel: '取消',
    escHint: 'Esc',
    tooltip: '點擊詢問 AI',
    kinds: {
      profile: '個人簡介',
      education: '學歷',
      skill: '技能',
      project: '專案',
      work: '工作經驗',
      research: '學術研究',
      awards: '競賽證照',
      activities: '社團活動',
    },
    prompts: {
      profile: '請詳細介紹 Shuan（{{subject}}）：包含背景、學歷、求職方向與代表經歷。',
      education: '請詳細介紹 Shuan 的學歷「{{subject}}」：包含就讀期間、所學領域與相關研究或經歷。',
      skill: '請詳細說明 Shuan 的「{{subject}}」技能：在哪些專案、研究或工作中使用過，做了什麼？',
      project: '請詳細介紹 Shuan 的專案「{{subject}}」：包含專案目的、Shuan 負責的部分、使用的技術與成果。',
      work: '請詳細介紹 Shuan 的工作經驗「{{subject}}」：包含工作內容、使用的技術與成果。',
      research: '請詳細介紹 Shuan 的研究經歷「{{subject}}」：包含研究主題、Shuan 的角色與成果。',
      awards: '請詳細介紹 Shuan 的競賽或證照「{{subject}}」：包含比賽內容、Shuan 的角色與成績。',
      activities: '請詳細介紹 Shuan 參與的社團或活動「{{subject}}」：包含 Shuan 的角色與做過的事。',
    },
  },
};

/** Shape every language dictionary must match. */
export type Messages = typeof zhTW;
