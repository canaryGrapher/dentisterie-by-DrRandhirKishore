export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  icon: string;
  tag: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: string;
  location?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
