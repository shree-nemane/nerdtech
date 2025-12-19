
export enum ProjectCategory {
  Engineering = 'Software Engineering',
  Branding = 'Brand Creation'
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  client: string;
  location: string;
  industry: string;
  summary: string;
  resultHeadline: string;
  challenge: string;
  engineeringApproach: string;
  engineeringDetails: string[];
  brandingApproach?: string;
  brandingDetails?: string[];
  techStack: string[];
  features: string[];
  impact: string[];
  stats: { label: string; value: string }[];
  testimonial: { quote: string; author: string };
  heroImage: string;
  gallery: string[];
  galleryCaptions: string[];
}
