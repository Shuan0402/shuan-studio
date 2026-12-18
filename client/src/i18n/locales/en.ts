import type { Messages } from './zh-TW';

export const en: Messages = {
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
      work: 'Work',
      research: 'Research',
      awards: 'Awards & Certifications',
      activities: 'Activities',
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
    emptyDescription:
      "I'm still building my RAG knowledge base. Soon it will answer questions about my experience, skills, and projects in real time.",
    error: "Sorry, I'm having some trouble right now.",
  },
};
