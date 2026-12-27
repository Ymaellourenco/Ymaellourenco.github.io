export type Link = { label: string; url: string };

export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: "Review" | "Original research" | "Research proposal" | "Course project";
  status?: "Published" | "Preprint" | "In progress" | "Presented";
  summary: string;
  abstract?: string;
  highlight?: string;
  details?: string[];
  cite?: string;
  links?: Link[];
};

export type Project = {
  name: string;
  tagline: string;
  year: string;
  status: string;
  description: string;
  tags: string[];
  image?: string;
  links?: Link[];
};

export type CertCategory =
  | "Medicine & Emergency"
  | "Research & Science"
  | "Computer Science"
  | "Service & Security"
  | "Education & Languages";

export type Certificate = {
  title: string;
  issuer: string;
  date?: string;
  category: CertCategory;
  note?: string;
  url?: string;
  file?: string;
};

export type Experience = {
  role: string;
  org: string;
  place?: string;
  period: string;
  points: string[];
};

export type Award = {
  title: string;
  event: string;
  year: string;
  detail?: string;
};

export type SkillGroup = { group: string; skills: string[] };
export type Language = { name: string; level: string };
