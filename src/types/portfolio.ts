export type ViewMode = 'ART' | 'SYSTEM';

export type ArtworkCategory = 'CHARACTER_ART' | 'FAN_ART' | 'SKETCH' | 'CONCEPT';

export type ArchitectureNodeType = 'client' | 'server' | 'db' | 'service';

export type SkillIcon = 'code' | 'cpu' | 'palette';

export type SectionKey = 'hero' | 'projects' | 'stack' | 'zoneTransition' | 'studio' | 'footer';

export interface SectionVisibility {
  hero: boolean;
  projects: boolean;
  stack: boolean;
  zoneTransition: boolean;
  studio: boolean;
  footer: boolean;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: ArchitectureNodeType;
}

export interface Project {
  id: string;
  title: string;
  category?: string;
  tagline: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  imageAlt?: string;
  demoUrl?: string;
  repoUrl?: string;
  architecture?: ArchitectureNode[];
  metrics?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  highlights: string[];
}

export interface Skill {
  id: string;
  category: string;
  icon: SkillIcon;
  items: string[];
}

export interface ArtworkItem {
  id: string;
  title: string;
  category: ArtworkCategory;
  imageUrl: string;
  imageAlt: string;
  width: number;
  height: number;
  dimensions: string;
  year: number;
  palette: string[];
  note?: string;
}

export interface HeroSticker {
  id: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
}

export interface HeroArtwork {
  imageUrl: string;
  imageAlt: string;
  width: number;
  height: number;
  palette: string[];
  stickers: HeroSticker[];
}

export interface Contact {
  email: string;
  github: string;
  githubUrl: string;
  linkedin?: string;
  linkedinUrl?: string;
  twitter?: string;
}

export interface HeadlineSegment {
  text: string;
  accent?: 'accent' | 'hydro';
}

export interface SiteContent {
  name: string;
  role: string;
  statusArt: string;
  statusSystem: string;
  accentColor?: string;
  visibility: SectionVisibility;
  hero: {
    eyebrow: string;
    headline: HeadlineSegment[];
    lead: string;
  };
  studio: {
    eyebrow: string;
    title: string;
    commissionLabel: string;
    cta: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
  };
  stack: {
    eyebrow: string;
    title: string;
  };
  marquee: string[];
  marqueeSecondary: string[];
  sketchbook: {
    title: string;
    subtitle: string;
    empty: string;
    trigger: string;
  };
  footer: {
    bio: string;
    connectLabel: string;
    colophonLabel: string;
    colophon: string[];
    rights: string;
    crafted: string;
  };
}
