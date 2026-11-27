export interface Achievement {
  id: number;
  title: string;
  description: string;
  organization?: string;
  category: 'patent' | 'competitive' | 'opensource' | 'club';
  icon: string;
  link?: string;
  status?: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    title: 'Patent Filed — Vista AI',
    organization: 'Intellectual Property India',
    description: 'Filed patent for Vista AI, an AI-powered safety and assistance system for blind and visually impaired people, integrating real-time computer vision for obstacle detection and independent navigation.',
    category: 'patent',
    status: 'Patent Filed / In Progress',
    icon: '📜',
  },
  {
    id: 2,
    title: 'Competitive Programming: 200+ Problems Solved',
    organization: 'Codeforces & LeetCode',
    description: 'Solved 100+ problems on Codeforces and 100+ problems on LeetCode. Active participant in online rated contests on Codeforces and CodeChef.',
    category: 'competitive',
    icon: '🏆',
    link: 'https://codeforces.com/profile/chetansoni707',
  },
  {
    id: 3,
    title: 'GirlScript Summer of Code (GSSoC) 2026',
    organization: 'GirlScript Foundation',
    description: 'Selected for GirlScript Summer of Code (GSSoC) 2026, engaging in global open-source software development, peer code reviews, and collaborative problem solving.',
    category: 'opensource',
    icon: '🌟',
  },
  {
    id: 4,
    title: 'Open-Source Contributions',
    organization: 'GitHub Community',
    description: 'Independently contributed to open-source software repositories with pull requests successfully merged and recognized.',
    category: 'opensource',
    icon: '🔓',
    link: 'https://github.com/chetansoni1569',
  },
  {
    id: 5,
    title: 'Technical Club Member',
    organization: 'Mirai School of Technology',
    description: 'Active core member of the technical club at Mirai School of Technology, organizing hackathons and technical workshops.',
    category: 'club',
    icon: '⚙️',
  },
];
