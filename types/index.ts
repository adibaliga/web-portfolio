export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: 'web' | 'mobile' | 'full-stack' | 'iot' | 'all';
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  achievements?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'tools' | 'other';
  proficiency: 'advanced' | 'intermediate' | 'beginner';
}

