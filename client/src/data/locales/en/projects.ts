import type { ProjectId, ProjectText } from '../../projects';

export const projectsEn: Record<ProjectId, ProjectText> = {
  'ransomcheck': {
    subtitle: 'Deep-learning ransomware detection platform',
    description: 'Developed a Transformer-based ransomware detection model that extracts behavioral features from API call sequences captured through dynamic analysis, reaching an accuracy of 0.9994. Integrated React and Flask into a real-time web platform for security analysis.',
    tags: ['IEA/AIE 2025', 'NSTC Undergraduate Research', 'Capstone Honorable Mention', 'Ransomware Detection', 'Deep Learning', 'NLP', 'Team Project'],
  },
  'reddit-sentiment': {
    subtitle: 'Social media sentiment analysis with BERT and Bi-LSTM',
    description: 'Combines the Reddit API with deep learning models to analyze the sentiment of large volumes of comments across subreddits. The BERT model reaches over 95% accuracy, and interactive Observable visualizations reveal how emotions shift and spread across online communities.',
    tags: ['NLP', 'Sentiment Analysis', 'Data Visualization', 'Team Project'],
  },
  'fb-scam-hunter': {
    subtitle: 'Real-time Facebook scam ad flagging tool',
    description: 'FB Scam Hunter is a browser extension that identifies scam ads on Facebook. It automatically extracts ad content, runs semantic analysis and risk scoring with an XGBoost model on the backend, and outlines suspected scam posts in red in real time.',
    tags: ['Cybersecurity', 'AIS3 Hackathon', 'Machine Learning', 'Anti-Fraud', 'Team Project'],
  },
  'selfmap': {
    subtitle: 'Build your own travel map',
    description: 'SelfMap is a personalized map-pinning platform for saving hidden gems, writing travel journals, and building shared maps with travel companions. Its intuitive interface turns the footprints and thoughts of every trip into a map of memories.',
    tags: ['Frontend', 'Travel Tech', 'Collaborative Maps', 'Vibe Coding', 'Solo Project'],
  },
  'elecookie': {
    subtitle: 'Multi-role cookie e-commerce platform',
    description: 'A cookie shop website built with React and ASP.NET Core. It supports member, staff, and admin roles, with a full shopping cart, order tracking, and store product management and tracking.',
    tags: ['E-commerce', 'Full-stack', 'Database Design', 'Access Control', 'Team Project'],
  },
  'boxbob': {
    subtitle: '2D box-pushing puzzle game',
    description: 'A 2D puzzle game built for an object-oriented programming course. Using the course’s C++/MFC game engine framework, we implemented loading for 16 levels, character movement and collision detection, game state transitions, and sound effect triggers.',
    tags: ['Game Development', 'Object-Oriented Programming', 'Puzzle Game', 'Team Project'],
  },
  'onchained': {
    subtitle: 'Blockchain learning credential platform',
    description: 'A decentralized certificate system for educational institutions that combines the W3C Verifiable Credentials standard with permanent storage on IPFS. Students manage their own internationally recognized digital credentials, and employers can verify them instantly by QR code without a central server.',
    tags: ['Web3', 'Blockchain', 'Decentralized Identity', 'EdTech', 'Team Project'],
  },
  'clickclack': {
    subtitle: 'AI-powered typing practice platform',
    description: 'ClickClack is a typing trainer that combines generative AI with document analysis. Generate custom passages with an AI writer, or upload a PDF/PPTX to extract and expand its key points for practice.',
    tags: ['Frontend', 'AI Applications', 'Productivity', 'EdTech', 'Solo Project'],
  },
  'article-reader': {
    subtitle: 'Smart read-aloud assistant (WIP)',
    description: 'Combines Flutter cross-platform development with Python Selenium automation. It parses the paragraphs of web articles, moves on to the next chapter automatically, and saves bookmarks down to the paragraph so reading can resume where it stopped.',
    tags: ['Cross-platform', 'Automation', 'Hybrid Architecture', 'Software Engineering', 'Solo Project'],
  },
  'note-generator': {
    subtitle: 'Personal handwriting synthesis tool (WIP)',
    description: 'A desktop app that combines image processing with text analysis. Upload samples of your own handwriting, and it turns a .txt file into handwritten-note images with a natural, random feel. Supports multiple handwriting samples and random offset simulation.',
    tags: ['Image Synthesis', 'Automation Tool', 'Desktop App', 'Handwriting Simulation', 'Team Project'],
  },
  'ntut-random-food': {
    subtitle: 'Random lunch picker for NTUT students (WIP)',
    description: 'A lunch decision tool for NTUT students. It includes a list of restaurants around campus, a smooth sliding side-menu animation, random pick logic, and a professional dark-green design.',
    tags: ['Utility', 'Vanilla Web', 'Campus App', 'Frontend', 'Team Project'],
  },
};
