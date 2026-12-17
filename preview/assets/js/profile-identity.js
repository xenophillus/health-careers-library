import {careerMap} from '../data/career-map.js';
import {careers} from '../data/careers.js';
import {canonicalProfileCatalog as catalog} from '../data/canonical-profile-catalog.js';
export function canonicalId(id){if(careerMap.some(c=>c.id===id))return id;if(catalog.aliases[id])return catalog.aliases[id];const old=careers.find(c=>c.id===id);return old?careerMap.find(c=>c.title===old.name)?.id:null;}
export function savedTitle(id){return careerMap.find(c=>c.id===canonicalId(id))?.title||careers.find(c=>c.id===id)?.name||id;}
export const knownFavorite=id=>!!canonicalId(id)||careers.some(c=>c.id===id);
