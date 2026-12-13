export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  primaryKeyword: string;
  category: 'Smile Design' | 'Full Mouth Rehabilitation' | 'International Patients' | 'Treatments';
  /** The service page this article supports */
  servicePath: string;
  serviceName: string;
  datePublished: string;
  sections: BlogSection[];
}
