export type SkillCategory =
  | 'Backend & Frameworks'
  | 'Databases & Caching'
  | 'Architecture & Security'
  | 'Queues, DevOps & Testing';

export type SkillTier = 'Core' | 'Working Knowledge';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  tier: SkillTier;
  proof: string;
  usedIn: { label: string; to?: string; href?: string }[];
}

export interface SkillGroup {
  title: SkillCategory;
  skills: SkillItem[];
}
