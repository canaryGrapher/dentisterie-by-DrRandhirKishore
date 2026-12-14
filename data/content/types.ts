export interface Step {
  title: string;
  text: string;
}

export interface Card {
  title: string;
  text: string;
  href?: string;
}

/** One block of page copy. Every field except heading is optional. */
export interface ContentSection {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: Step[];
  cards?: Card[];
  note?: string;
}

export interface PageContent {
  /** Short direct answer shown under the hero, written for search snippets */
  intro: string;
  sections: ContentSection[];
  /** Related internal links shown near the end of the page */
  related?: { label: string; href: string }[];
}
