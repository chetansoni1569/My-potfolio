export interface Skill {
  name: string;
  icon: string;
  category: 'language' | 'frontend' | 'backend' | 'aiml' | 'database' | 'tool';
  artifactType: 'emblem' | 'spell-circle' | 'relic-gear' | 'crystal-orb' | 'mystic-instrument' | 'hologram-prism';
  rune: string;
  glowColor: string;
  lore: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  artifactType: 'emblem' | 'spell-circle' | 'relic-gear' | 'crystal-orb' | 'mystic-instrument' | 'hologram-prism';
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: '⚡',
    artifactType: 'emblem',
    description: 'Enchanted runic emblems of logic, algorithm compilation, and low-level computational incantations.',
    skills: [
      {
        name: 'C',
        icon: 'c',
        category: 'language',
        artifactType: 'emblem',
        rune: 'ᚨ',
        glowColor: '#38bdf8',
        lore: 'The primordial foundational dialect of machine logic',
      },
      {
        name: 'C++',
        icon: 'cpp',
        category: 'language',
        artifactType: 'emblem',
        rune: 'ᚲ',
        glowColor: '#60a5fa',
        lore: 'High-speed object architecture & algorithmic competitive duels',
      },
      {
        name: 'Python',
        icon: 'python',
        category: 'language',
        artifactType: 'emblem',
        rune: 'ᛈ',
        glowColor: '#facc15',
        lore: 'The serpent script of artificial intelligence and deep modeling',
      },
      {
        name: 'JavaScript',
        icon: 'javascript',
        category: 'language',
        artifactType: 'emblem',
        rune: 'ᛃ',
        glowColor: '#fbbf24',
        lore: 'The dynamic language breathing life into the interactive web realm',
      },
    ],
  },
  {
    title: 'Frontend Development',
    icon: '✨',
    artifactType: 'spell-circle',
    description: 'Floating orbital spell circles projecting responsive, fluid interfaces and magical browser experiences.',
    skills: [
      {
        name: 'React.js',
        icon: 'react',
        category: 'frontend',
        artifactType: 'spell-circle',
        rune: 'ᚱ',
        glowColor: '#38bdf8',
        lore: 'Declarative component spellcraft powering reactive user interfaces',
      },
      {
        name: 'HTML5',
        icon: 'html',
        category: 'frontend',
        artifactType: 'spell-circle',
        rune: 'ᚺ',
        glowColor: '#fb923c',
        lore: 'The semantic skeleton anchoring all digital structures',
      },
      {
        name: 'CSS3 / Tailwind',
        icon: 'css',
        category: 'frontend',
        artifactType: 'spell-circle',
        rune: 'ᛋ',
        glowColor: '#38bdf8',
        lore: 'Visual alchemy of glassmorphism, responsive flow and dark aesthetics',
      },
      {
        name: 'EJS',
        icon: 'ejs',
        category: 'frontend',
        artifactType: 'spell-circle',
        rune: 'ᛖ',
        glowColor: '#f472b6',
        lore: 'Server-side template weaving directly rendered on the wire',
      },
    ],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    artifactType: 'relic-gear',
    description: 'Enchanted mechanical relics, session conduits, RESTful pipelines, and secure server engines.',
    skills: [
      {
        name: 'Node.js',
        icon: 'nodejs',
        category: 'backend',
        artifactType: 'relic-gear',
        rune: 'ᚾ',
        glowColor: '#4ade80',
        lore: 'Asynchronous event-driven server runtime handling thousands of spirits',
      },
      {
        name: 'Express.js',
        icon: 'express',
        category: 'backend',
        artifactType: 'relic-gear',
        rune: 'ᛪ',
        glowColor: '#e2e8f0',
        lore: 'Minimalist routing matrix routing packets through secure gateways',
      },
      {
        name: 'RESTful APIs',
        icon: 'api',
        category: 'backend',
        artifactType: 'relic-gear',
        rune: 'ᛏ',
        glowColor: '#c5a66a',
        lore: 'Standardized communication scrolls bridging disparate systems',
      },
    ],
  },
  {
    title: 'Databases',
    icon: '🔮',
    artifactType: 'crystal-orb',
    description: 'Glowing crystal storage orbs housing persistent vaults of indexed records and transactional truths.',
    skills: [
      {
        name: 'MongoDB',
        icon: 'mongodb',
        category: 'database',
        artifactType: 'crystal-orb',
        rune: 'ᛒ',
        glowColor: '#22c55e',
        lore: 'NoSQL document vaults storing dynamic polymorphic schemata',
      },
      {
        name: 'MongoDB Atlas',
        icon: 'mongodb',
        category: 'database',
        artifactType: 'crystal-orb',
        rune: 'ᛚ',
        glowColor: '#10b981',
        lore: 'Cloud-replicated multi-region database cluster with auto-scaling',
      },
      {
        name: 'Firebase',
        icon: 'firebase',
        category: 'database',
        artifactType: 'crystal-orb',
        rune: 'ᚠ',
        glowColor: '#f97316',
        lore: 'Real-time synchronization matrix and instantaneous auth conduits',
      },
      {
        name: 'Supabase',
        icon: 'supabase',
        category: 'database',
        artifactType: 'crystal-orb',
        rune: 'ᛋ',
        glowColor: '#34d399',
        lore: 'PostgreSQL-backed relational vault with row-level security wards',
      },
    ],
  },
  {
    title: 'Development Tools',
    icon: '📜',
    artifactType: 'mystic-instrument',
    description: 'Ancient magical instruments, version control chronometers, and cloud deployment airships.',
    skills: [
      {
        name: 'Git',
        icon: 'git',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚷ',
        glowColor: '#f43f5e',
        lore: 'Temporal version tracking chronometer branching alternate timelines',
      },
      {
        name: 'GitHub',
        icon: 'github',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚺ',
        glowColor: '#f1ebd8',
        lore: 'The global collaborative forge where wizards unite repositories',
      },
      {
        name: 'VS Code',
        icon: 'vscode',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚢ',
        glowColor: '#38bdf8',
        lore: 'The supreme arcane IDE equipped with compilers, debuggers and linters',
      },
      {
        name: 'Android Studio',
        icon: 'androidstudio',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚨ',
        glowColor: '#4ade80',
        lore: 'Mobile application crucible forging native handheld artifacts',
      },
      {
        name: 'Vercel',
        icon: 'vercel',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚹ',
        glowColor: '#e2e8f0',
        lore: 'Global edge network projecting instant deployment worldwide',
      },
      {
        name: 'Render',
        icon: 'render',
        category: 'tool',
        artifactType: 'mystic-instrument',
        rune: 'ᚱ',
        glowColor: '#06b6d4',
        lore: 'Containerized cloud hosting platform running persistent backend daemons',
      },
    ],
  },
];