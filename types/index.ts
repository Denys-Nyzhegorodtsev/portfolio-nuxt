export interface Project {
  id: string;
  title: string;
  description: string;
  work: string;
  image: string;
  preview?: string;
  link?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  level?: number;
}
