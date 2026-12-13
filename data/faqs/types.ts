export interface Faq {
  question: string;
  /** 40 to 60 words, plain text */
  answer: string;
  /** The page this answer links to for more detail */
  link: string;
  /** Pages (besides /faq) where this question is shown */
  pages: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  faqs: Faq[];
}
