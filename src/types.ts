export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend' | 'AI / Machine Learning' | 'Cloud & Systems';
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  keyFeatures: string[];
  metrics?: { label: string; value: string }[];
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0-100
    icon?: string;
    description?: string;
    category?: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Lead' | 'Startup';
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}

export interface DeveloperProfile {
  name: string;
  role: string;
  headline: string;
  bio: string;
  detailedBio: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  avatar: string;
  availabilityStatus: string;
  yearsOfExperience: number;
  completedProjects: number;
  codeCommits: number;
  starsEarned: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
