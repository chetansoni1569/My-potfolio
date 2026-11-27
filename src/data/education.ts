export interface Education {
  id: number;
  degree: string;
  institution: string;
  location?: string;
  board?: string;
  period: string;
  description: string;
  icon: string;
}

export const education: Education[] = [
  {
    id: 1,
    degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
    institution: 'Mirai School of Technology',
    location: 'Ghaziabad, Uttar Pradesh, India',
    period: '2025 – 2029',
    description: 'Pursuing specialization in Artificial Intelligence and Machine Learning with focus on full-stack development and competitive programming.',
    icon: '🎓',
  },
  {
    id: 2,
    degree: 'Class XII (Senior Secondary)',
    institution: 'Devasthaly Vidyapeeth School',
    board: 'CBSE',
    period: '2024 – 2025',
    description: 'Completed senior secondary education under CBSE curriculum.',
    icon: '📚',
  },
  {
    id: 3,
    degree: 'Class X (Secondary)',
    institution: 'Devasthaly Vidyapeeth School',
    board: 'CBSE',
    period: '2022 – 2023',
    description: 'Completed secondary education under CBSE curriculum.',
    icon: '📖',
  },
];
