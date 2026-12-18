import type { Language } from '../i18n/config';
import { projectsZhTW } from './locales/zh-TW/projects';
import { projectsEn } from './locales/en/projects';

export type ProjectId =
  | 'ransomcheck'
  | 'reddit-sentiment'
  | 'fb-scam-hunter'
  | 'selfmap'
  | 'elecookie'
  | 'boxbob'
  | 'onchained'
  | 'clickclack'
  | 'article-reader'
  | 'note-generator'
  | 'ntut-random-food';

/** Language-independent project fields. Order here is display order. */
export interface ProjectBase {
  id: ProjectId;
  type: 'image' | 'video';
  /** Paths under public/ (image slideshow) or a single video. */
  image: string[];
  /** Product name, shown as-is in every language. */
  title: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
}

/** Project text that is written separately for each language. */
export interface ProjectText {
  subtitle: string;
  description: string;
  tags: string[];
}

export type ProjectItem = ProjectBase & ProjectText;

const projectsBase: ProjectBase[] = [
  {
    id: 'ransomcheck',
    type: 'image',
    image: ['images/RANsomCheck_1.png', 'images/RANsomCheck_2.png', 'images/RANsomCheck_3.png'],
    title: 'RANsomCheck',
    technologies: ['PyTorch', 'Transformer', 'React', 'Flask', 'TypeScript'],
    liveLink: 'https://link.springer.com/chapter/10.1007/978-981-96-8892-0_10',
    githubLink: 'https://github.com/Shuan0402/RANsomCheck-Backend',
  },
  {
    id: 'reddit-sentiment',
    type: 'image',
    image: ['images/reddit_1.png', 'images/reddit_2.png', 'images/reddit_3.png', 'images/reddit_4.png', 'images/reddit_5.png', 'images/reddit_6.png'],
    title: 'Reddit Sentiment Analysis',
    technologies: ['BERT', 'Bi-LSTM', 'Python', 'NLTK', 'Observable', 'Weights & Biases'],
    liveLink: 'https://kiri487.github.io/2024-Spring-NLP-Reddit-Sentiment-Analysis/',
    githubLink: 'https://github.com/Kiri487/2024-Spring-NLP-Reddit-Sentiment-Analysis',
  },
  {
    id: 'fb-scam-hunter',
    type: 'video',
    image: ['videos/fb_scam_hunter.mp4'],
    title: 'FB Scam Hunter',
    technologies: ['FastAPI', 'XGBoost Classifier', 'Python', 'NLP', 'Chrome Extension V3', 'Feature Engineering'],
    liveLink: 'https://www.youtube.com/watch?v=PMrFTh-90as',
    githubLink: 'https://github.com/Shuan0402/FB_ScamHunter_backend',
  },
  {
    id: 'selfmap',
    type: 'video',
    image: ['videos/SelfMap.mp4'],
    title: 'SelfMap',
    technologies: ['React', 'Firebase', 'MUI', 'Vite', 'ChatGPT 5.1'],
    liveLink: 'https://shuan0402.github.io/selfMap/',
    githubLink: 'https://github.com/shuan0402/selfMap',
  },
  {
    id: 'elecookie',
    type: 'image',
    image: ['images/elecookie_1.png', 'images/elecookie_2.png', 'images/elecookie_3.png', 'images/elecookie_4.png', 'images/elecookie_5.png', 'images/elecookie_6.png'],
    title: 'Elecookie',
    technologies: ['React.js', 'ASP.NET Core', 'PostgreSQL', 'Entity Framework Core'],
    githubLink: 'https://github.com/Zch720/NTUT_112_1_DatabaseProject_backend',
  },
  {
    id: 'boxbob',
    type: 'video',
    image: ['videos/boxbob.mp4'],
    title: 'BoxBob',
    technologies: ['C++', 'MFC', 'Win32 API', 'GDI+'],
    liveLink: 'https://youtu.be/WznII5vH8jw',
    githubLink: 'https://github.com/Kiri487/2022-Spring-OOPL',
  },
  {
    id: 'onchained',
    type: 'video',
    image: ['videos/onchained.mp4'],
    title: 'OnChainED',
    technologies: ['React', 'MetaMask', 'DID/VC', 'SpruceID', 'IPFS/Arweave', 'Ethereum/Polygon'],
    githubLink: 'https://github.com/Shuan0402/OnChainED',
  },
  {
    id: 'clickclack',
    type: 'video',
    image: ['videos/click-clack.mp4'],
    title: 'ClickClack',
    technologies: ['React 18', 'Zustand', 'Tailwind CSS', 'Node.js/Python API', 'Vite', 'LLM'],
    liveLink: 'https://shuan0402.github.io/click-clack/',
    githubLink: 'https://github.com/shuan0402/click-clack/',
  },
  {
    id: 'article-reader',
    type: 'image',
    image: ['images/article_reader.png'],
    title: 'ArticleReader',
    technologies: ['Flutter', 'Python', 'Selenium', 'FastAPI', 'TTS'],
    githubLink: 'https://github.com/Shuan0402/ArticleReader',
  },
  {
    id: 'note-generator',
    type: 'image',
    image: ['images/note_generator_1.png', 'images/note_generator_2.png'],
    title: 'note_generator',
    technologies: ['Python 3.10', 'Tkinter', 'Pillow (PIL)', 'WSLg', 'Pathlib'],
    githubLink: 'https://github.com/Shuan0402/Note_generator',
  },
  {
    id: 'ntut-random-food',
    type: 'image',
    image: ['images/random_food_1.png', 'images/random_food_2.png', 'images/random_food_3.png'],
    title: 'Ntut_RandomFood',
    technologies: ['JavaScript (ES6)', 'HTML5', 'CSS3 Animations'],
    liveLink: 'https://shuan0402.github.io/Ntut_RandomFood/',
    githubLink: 'https://github.com/Shuan0402/Ntut_RandomFood',
  },
];

// Record<ProjectId, ...> makes TypeScript require text for every project in every language.
const projectTexts: Record<Language, Record<ProjectId, ProjectText>> = {
  'zh-TW': projectsZhTW,
  en: projectsEn,
};

export function getProjects(lang: Language): ProjectItem[] {
  const texts = projectTexts[lang];
  return projectsBase.map((project) => ({ ...project, ...texts[project.id] }));
}
