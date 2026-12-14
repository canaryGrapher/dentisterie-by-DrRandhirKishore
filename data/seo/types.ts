export interface PageSeo {
  /** Route path, for example /services/rct */
  path: string;
  /** Short name used in menus and breadcrumbs */
  name: string;
  /** <title> without the brand suffix (the layout template adds it) */
  title: string;
  description: string;
  h1: string;
  subheading: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** Sitemap hint between 0 and 1 */
  priority: number;
  image?: string;
}
