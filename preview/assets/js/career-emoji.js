// Pathway line icons (decorative; the pathway is always named in text nearby).
import {icon} from './icons.js';
export const pathwayIcon=Object.freeze({'Therapeutic Services':'stethoscope','Diagnostic Services':'microscope','Health Informatics':'monitor','Support Services':'wrench','Biotechnology Research and Development':'dna'});
export function careerEmoji(c){return icon(pathwayIcon[c.primaryPathway||c.pathways?.[0]]||'hospital');}
