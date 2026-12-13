import { DENTAL_TREATMENT_FOR_NRIS } from './posts/dentalTreatmentForNris';
import { HOW_DIGITAL_SMILE_DESIGN_WORKS } from './posts/howDigitalSmileDesignWorks';
import { HOW_LONG_DO_IMPLANTS_LAST } from './posts/howLongDoImplantsLast';
import { IMPLANTS_OR_DENTURES } from './posts/implantsOrDentures';
import { IS_DENTAL_TOURISM_SAFE } from './posts/isDentalTourismSafe';
import { IS_ROOT_CANAL_PAINFUL } from './posts/isRootCanalPainful';
import { SMILE_DESIGN_VENEERS_OR_ALIGNERS } from './posts/smileDesignVeneersOrAligners';
import { WHAT_IS_FULL_MOUTH_REHABILITATION } from './posts/whatIsFullMouthRehabilitation';
import { BlogPost } from './types';

/** Starter articles from the "Blog Topics" tab of the sitemap. Newest first. */
export const BLOG_POSTS: BlogPost[] = [
  SMILE_DESIGN_VENEERS_OR_ALIGNERS,
  HOW_DIGITAL_SMILE_DESIGN_WORKS,
  WHAT_IS_FULL_MOUTH_REHABILITATION,
  IMPLANTS_OR_DENTURES,
  DENTAL_TREATMENT_FOR_NRIS,
  IS_DENTAL_TOURISM_SAFE,
  IS_ROOT_CANAL_PAINFUL,
  HOW_LONG_DO_IMPLANTS_LAST,
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getLatestPosts(count: number): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, count);
}

export type { BlogPost };
