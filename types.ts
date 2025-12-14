export interface ServiceDetail {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  symptoms: string[];
  treatment: string[];
  iconName: string;
}

export interface ExperienceItem {
  role: string;
  place: string;
  period: string;
  details: string[];
}

export interface SkillItem {
  category: string;
  items: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
  iconName: string;
}