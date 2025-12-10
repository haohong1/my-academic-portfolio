export type Language = 'en' | 'cn';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  link?: string;
  tags: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface AIConfig {
  initialMessage: string;
  title: string;
  placeholder: string;
  disclaimer: string;
}

export interface ProfileData {
  nav: {
    about: string;
    education: string;
    publications: string;
    experience: string;
    awards: string;
    skills: string;
    contact: string;
  };
  hero: {
    name: string;
    title: string;
    tagline: string;
    location: string;
    email: string;
    scholar: string;
    avatarUrl: string;
  };
  about: {
    title: string;
    content: string;
  };
  education: {
    title: string;
    items: Education[];
  };
  publications: {
    title: string;
    items: Publication[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  awards: {
    title: string;
    items: string[];
  };
  skills: {
    title: string;
    categories: {
      name: string;
      items: string[];
    }[];
  };
  ai: AIConfig;
}