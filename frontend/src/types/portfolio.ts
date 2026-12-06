export interface Profile {
  id: number;
  name: string;
  handle: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  university: string;
  degree: string;
  cgpa: string;
  graduation_period: string;
  github_url: string;
  linkedin_url: string;
  leetcode_url: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location_type: string;
  summary: string;
  highlights: string[];
  tech_stack: string[];
  links: { label: string; url: string }[];
  order: number;
}

export interface Project {
  id: number;
  title: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
  tech_stack: string[];
  github_url: string;
  live_url: string;
  featured: boolean;
  order: number;
}

export interface Achievement {
  id: number;
  title: string;
  organization: string;
  date: string;
  badge: string;
  description: string;
  order: number;
}

export interface Building {
  id: number;
  slug: string;
  name: string;
  japanese_name: string;
  district: string;
  category: string;
  subtitle: string;
  description: string;
  interior_theme: string;
  npc_name: string;
  npc_role: string;
  npc_greeting: string;
  accent_color: string;
  icon_name: string;
  position_x: number;
  position_y: number;
  position_z: number;
  door_x: number;
  door_z: number;
  camera_x: number;
  camera_y: number;
  camera_z: number;
  order: number;
  experiences: Experience[];
  projects: Project[];
  achievements: Achievement[];
}

export interface SkillCategory {
  id: number;
  name: string;
  japanese_label: string;
  skills: string[];
  order: number;
}

export interface PatrolRoute {
  building_slug: string;
  building_name: string;
  direction_hint: string;
  dialogue: string;
  path: [number, number][];
}

export interface TownNPC {
  id: number;
  slug: string;
  name: string;
  japanese_title: string;
  role: string;
  outfit_color: string;
  accent_color: string;
  hair_color: string;
  start_x: number;
  start_z: number;
  patrol_routes: PatrolRoute[];
  order: number;
}

export interface TownBootstrap {
  profile: Profile;
  buildings: Building[];
  skills: SkillCategory[];
  npcs: TownNPC[];
  stats: {
    buildings_count: number;
    projects_count: number;
    internships_count: number;
    achievements_count: number;
    npcs_count: number;
  };
}

export type TimeOfDay = "day" | "dusk" | "night";
