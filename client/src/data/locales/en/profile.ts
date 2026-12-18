import type { ProfileText } from '../../profile';

export const profileEn: ProfileText = {
  name: 'Ho Ying-Hsuan',
  altName: '何穎宣',
  // The name exactly as it appears on the LinkedIn profile.
  linkedinName: '穎宣 何',
  title: 'Software Engineer Intern Candidate',
  education: [
    {
      school: 'National Taipei University of Technology',
      department: 'Undergraduate Program in EECS, Computer Science Track',
      status: 'Graduated',
    },
    {
      school: 'National Tsing Hua University',
      department: 'Institute of Information Security',
      status: 'Currently enrolled',
    },
  ],
  bio: 'Dedicated to AI applications and software development.',
  skills: [
    'Python', 'C++', 'JavaScript', 'React/Vue',
    'Node.js/Flask', 'Automated Testing (CI/CD)',
    'AI/LLM Applications', 'Software Quality Management', 'Git Version Control',
  ],
};
