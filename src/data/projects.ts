export interface Project {
  id: number;
  title: string;
  description: string;
  details: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'PARAKH AI',
    description: 'MPLADS AI Vigilance Platform',
    details: [
      'AI-powered monitoring and decision-support platform to analyze MPLADS projects for financial and execution anomalies.',
      'Detects cost escalations, budget overruns, project delays, and duplicate infrastructure projects.',
      'Uses machine learning for anomaly detection and project risk prediction via web dashboard.',
    ],
    technologies: ['Python', 'TypeScript', 'AI/ML', 'Web Technologies'],
    liveUrl: 'https://parakh-cl7p.vercel.app',
    icon: '🔍',
  },
  {
    id: 2,
    title: 'CourierTrack',
    description: 'Full-Stack Courier & Parcel Delivery Tracking System',
    details: [
      'Online parcel booking with automatic tracking ID generation and delivery charge calculation.',
      'Parcel tracking with status updates and role-based access for customers, agents, and admins.',
      'Admin dashboard for managing parcels, agents, and delivery zones.',
    ],
    technologies: ['EJS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas'],
    liveUrl: 'https://lnkd.in/d3tBTkKn',
    icon: '📦',
  },
  {
    id: 3,
    title: 'LifeLink',
    description: 'Blood Donation & Blood Bank Management System',
    details: [
      'Donor registration capturing blood group and last donation date to connect donors with patients.',
      'Search for available blood by blood group and submit emergency blood requests.',
      'Admin dashboard for managing donors, blood inventory, and request statuses.',
    ],
    technologies: ['EJS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas'],
    liveUrl: 'https://lnkd.in/dKqEk-F2',
    icon: '🩸',
  },
];
