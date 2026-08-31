export type PageId = 'home' | 'about' | 'experience' | 'work' | 'thinking' | 'background' | 'contact';

export interface ThinkingItem {
  id: string;
  title: string;
  linkedInUrl: string;
  thumbnailUrl: string;
  category?: string;
  readTime?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technology: string[];
  evidenceType: 'flow-diagram' | 'video' | 'prototype' | 'nda-flow-diagram';
  evidenceUrl?: string;
  flowSteps?: { title: string; subtitle?: string; icon?: string }[];
  ndaNote?: string;
}

export interface ExperienceRole {
  company: string;
  role: string;
  dates: string;
  location: string;
  highlights: {
    category: string;
    items: string[];
  }[];
  coreTheme: string;
}

export interface BackgroundData {
  education: {
    institution: string;
    degree: string;
    gradYear: string;
    location: string;
  };
  leadership: {
    title: string;
    organization: string;
    highlights: string[];
  };
  speakingMUN: {
    event: string;
    award: string;
  }[];
  skills: {
    category: string;
    description?: string;
    items: string[];
  }[];
}
