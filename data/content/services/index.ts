import { PageContent } from '../types';
import { CAD_CAM_CONTENT } from './cadCam';
import { COSMETIC_CONTENT } from './cosmetic';
import { FULL_MOUTH_CONTENT } from './fullMouth';
import { IMPLANTS_CONTENT } from './implants';
import { INVISALIGN_CONTENT } from './invisalign';
import { RCT_CONTENT } from './rct';
import { SMILE_DESIGN_CONTENT } from './smileDesign';
import { WHITENING_CONTENT } from './whitening';

/** Page copy keyed by service id (the /services/[slug] value). */
export const SERVICE_CONTENT: Record<string, PageContent> = {
  'smile-design': SMILE_DESIGN_CONTENT,
  'full-mouth-rehabilitation': FULL_MOUTH_CONTENT,
  rct: RCT_CONTENT,
  implants: IMPLANTS_CONTENT,
  cosmetic: COSMETIC_CONTENT,
  invisalign: INVISALIGN_CONTENT,
  whitening: WHITENING_CONTENT,
  'cad-cam': CAD_CAM_CONTENT,
};
