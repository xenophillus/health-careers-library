import {specialtyProfiles} from '../data/specialty-profiles.js';
import {canonicalProfileCatalog,safeSourceUrl} from './canonical-profiles.js';
import {normalizeSearch} from './career-search.js';
export const specialtyId=value=>Object.keys(specialtyProfiles).find(id=>id===value||specialtyProfiles[id].routeAliases?.includes(value))||null;
export const getSpecialtyProfile=id=>specialtyProfiles[specialtyId(id)]||null;
export function specialtySearchResults(query=''){
 const q=normalizeSearch(query),tokens=q.split(' ').filter(Boolean);
 return Object.values(specialtyProfiles).filter(p=>!q||[p.title,...p.aliases,...p.searchTerms].some(term=>{
  const normalized=normalizeSearch(term),words=normalized.split(' ');
  return normalized===q||tokens.every(t=>words.some(w=>t.length<=2?w===t:w.startsWith(t)));
 }));
}
export function validateSpecialtyProfile(p){
 const errors=[];if(!p||!Object.hasOwn(specialtyProfiles,p.id)||!p.title)errors.push('Specialty identity mismatch');
 if(p?.publicationApproved!==true||p?.assessmentStatus!=='not-integrated'||p?.canonicalInventoryMember!==false)errors.push('Publication scope mismatch');
 if(!Array.isArray(p?.sections)||p.sections.length!==15)errors.push('Expected 15 sections');
 const sources=new Map((p?.sources||[]).map(s=>[s.id,s]));if(sources.size!==(p?.sources||[]).length)errors.push('Duplicate source IDs');
 for(const s of p?.sources||[])if(!s.id||!s.title||(s.kind!=='editorial'&&!safeSourceUrl(s.url))||!s.accessed)errors.push('Invalid source');
 for(const [i,s] of (p?.sections||[]).entries()){
  const d=canonicalProfileCatalog.sections[i];if(!d||s.id!==d.id||s.heading!==d.heading||s.ordinal!==i+1||!s.text?.trim()||s.held!==false)errors.push('Invalid section '+(i+1));
  if(!s.sourceIds?.length||s.sourceIds.some(id=>!sources.has(id)))errors.push('Unresolved section sources');
 }
 return errors;
}
