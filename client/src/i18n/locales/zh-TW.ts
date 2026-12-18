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
    placeholder: 'Ask me anything...',
    thinking: 'Shuan is thinking...',
    send: 'Send',
    footer: 'Training Mode Enabled • v0.1-alpha',
    emptyTitle: 'Digital Soul System',
    emptyDescription: '正在整理 RAG 資料庫，未來將能即時回答我的經歷、技能與專案細節。',
    error: '抱歉，我現在遇到一點問題。',
  },
};

/** Shape every language dictionary must match. */
export type Messages = typeof zhTW;
