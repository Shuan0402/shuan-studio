import type { ProfileText } from '../../profile';

export const profileEn: ProfileText = {
  name: 'Ho Ying-Hsuan',
  altName: '何穎宣',
  // The name exactly as it appears on the LinkedIn profile.
  linkedinName: '穎宣 何',
  title: 'AI Application / Software Engineer',
  education: [
    {
      school: 'National Taipei University of Technology',
      department: 'Undergraduate Program in EECS, Computer Science Track',
      status: 'Graduated',
      period: '2021 - 2025',
    },
    {
      school: 'National Tsing Hua University',
      department: 'Institute of Information Security',
      status: 'Currently enrolled',
      period: '2025 - 2027',
    },
  ],
  bio: 'Dedicated to AI applications and software development. Seeking full-time roles from September 2027, after completing my master’s degree.',
  languages: 'Languages: Mandarin (native), English (TOEIC 755)',
  skills: [
    'Python', 'C++', 'JavaScript', 'React',
    'Flask / FastAPI', 'Automated Testing (CI/CD)',
    'AI/LLM Applications', 'Software Quality Management', 'Git Version Control',
  ],
};
