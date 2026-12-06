export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: "design" | "development" | "maintenance" | "custom";
}

export interface SkillItem {
  id: string;
  name: string;
  sublabel: string;
  icon_key: string;
  image_url?: string;
}

export interface SkillGroup {
  id: string;
  heading: string;
  items: SkillItem[];
}

export interface CMSProject {
  key: string;
  categories: ("fullstack" | "aisystems")[];
  eyebrow: string;
  metric: string;
  title: string;
  shortDesc: string;
  hoverTech: string;
  hoverDesc: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: "telemetry" | "rag" | "wisbees" | "erp" | "ecopack" | "reframe" | "image";
  imageUrl?: string;
  galleryImages?: string[];
}

export interface CMSExperience {
  id: string;
  role: string;
  period: string;
  company: string;
  description: string;
}

export interface CMSHackathon {
  id: string;
  title: string;
  event: string;
  badge: string;
  date: string;
  description: string;
  image_url?: string;
  link_url?: string;
  link_label?: string;
  github_url?: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  link_label?: string;
  link_url?: string;
}

export interface CustomSection {
  id: string;
  placement:
    | "after_about"
    | "after_skills"
    | "after_portfolio"
    | "after_experience"
    | "after_hackathons";
  heading: string;
  items: CustomSectionItem[];
}

export interface PortfolioCMSData {
  id?: number;
  theme_id: string;
  logo_letter: string;
  hero_greeting: string;
  hero_name: string;
  hero_subtitle: string;
  portrait_url: string;
  resume_url: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  leetcode_url: string;
  spotlight_title: string;
  spotlight_body: string;
  spotlight_cta: string;
  about_title: string;
  about_body: string;
  about_cta: string;
  pillars: PillarItem[];
  skill_groups: SkillGroup[];
  projects: CMSProject[];
  experiences: CMSExperience[];
  hackathons: CMSHackathon[];
  custom_sections: CustomSection[];
  contact_title: string;
  contact_intro: string;
  updated_at?: string;
}

export interface AdminMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  building_context: string;
  created_at: string;
}
