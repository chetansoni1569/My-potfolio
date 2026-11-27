export interface Certification {
  id: number;
  title: string;
  issuer: string;
  issueDate?: string;
  description: string;
  icon: string;
  credentialUrl?: string;
  skills: string[];
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'AI/ML for Geodata Analytics',
    issuer: 'Indian Space Research Organisation (ISRO)',
    issueDate: '2024',
    description: 'Comprehensive program covering machine learning and deep learning methodologies applied to satellite imagery, geospatial processing, and remote sensing analytics.',
    icon: '🛰️',
    skills: ['Geodata Analytics', 'Machine Learning', 'Remote Sensing', 'Computer Vision'],
  },
  {
    id: 2,
    title: 'Generative AI Mastermind',
    issuer: 'Outskills',
    issueDate: '2024',
    description: 'Rigorous specialization program focusing on Large Language Models, prompt engineering, generative architectures, retrieval-augmented generation (RAG), and AI agent workflows.',
    icon: '🤖',
    skills: ['Generative AI', 'LLMs', 'Prompt Engineering', 'RAG'],
  },
];
