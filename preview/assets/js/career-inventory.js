import {careerMap} from '../data/career-map.js';
import {specialtyProfiles} from '../data/specialty-profiles.js';
// Published profile inventory is separate from assessment/filter coverage.
export const originalCareerCount=new Set(careerMap.filter(c=>!c.supplemental).map(c=>c.id)).size;
export const specialtyCareerCount=Object.keys(specialtyProfiles).filter(id=>!careerMap.some(c=>c.id===id)).length;
export const supplementalCareerCount=careerMap.filter(c=>c.supplemental).length;
export const publishedCareerCount=originalCareerCount+supplementalCareerCount+specialtyCareerCount;
