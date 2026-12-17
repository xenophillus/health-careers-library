import {canonicalProfileCatalog as catalog} from '../data/canonical-profile-catalog.js';
import {careerMap} from '../data/career-map.js';
const titles=new Map(careerMap.map(c=>[c.id,c.title]));
export function safeSourceUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
// This normalized runtime shape is deliberately separate from private export/history fields.
export function validateCanonicalProfile(profile,id,sectionDefinitions){const errors=[];
 if(!profile||typeof profile!=='object')return ['Profile missing'];
 if(profile.id!==id||profile.title!==titles.get(id))errors.push('Original title identity mismatch');
 if(!['Factcheck','Modelreview','Draft','Approved'].includes(profile.reviewState))errors.push('Unknown profile review state');
 if(!Array.isArray(sectionDefinitions)||sectionDefinitions.length!==15)return [...errors,'Canonical section definitions missing'];
 const sections=profile.sections;if(!Array.isArray(sections)||sections.length!==15)return [...errors,'Expected 15 canonical section slots'];
 if(profile.publicationApproved!==(catalog.profiles[id]?.publicationApproved===true))errors.push('Unexpected publication approval');
 const sources=Array.isArray(profile.sources)?profile.sources:[],sourceIds=new Set();
 for(const s of sources){if(!s||!['external','editorial','editorial_with_external_context'].includes(s.kind)||typeof s.id!=='string'||sourceIds.has(s.id)||typeof s.title!=='string'||!s.title.trim()||(s.kind==='editorial'?!!s.url:!safeSourceUrl(s.url)))errors.push('Invalid public source');else sourceIds.add(s.id);}
 for(let i=0;i<15;i++){const s=sections[i],def=sectionDefinitions[i];if(!s||s.id!==def.id||s.heading!==def.heading||s.ordinal!==i+1)errors.push('Section identity/order mismatch');if(typeof s?.text!=='string'||typeof s?.status!=='string'||typeof s?.held!=='boolean')errors.push('Invalid section content/state');if(!s?.held&&!s?.text?.trim())errors.push('Non-held section has no manuscript');if(!Array.isArray(s?.sourceIds)||s.sourceIds.some(ref=>!sourceIds.has(ref)))errors.push('Unresolved section source');const counts=s?.sourceMappingCounts;if(!counts||Array.isArray(counts)||typeof counts!=='object'||Object.keys(counts).length!==s?.sourceIds?.length||s?.sourceIds?.some(ref=>!Number.isSafeInteger(counts[ref])||counts[ref]<1))errors.push('Invalid source mapping multiplicity');}
 return errors;
}
const loaded=new Map(),pending=new Map();
export function canonicalProfileState(id){return loaded.get(id)||{status:catalog.profiles[id]?'idle':'missing'};}
export async function loadCanonicalProfile(id){if(pending.has(id))return pending.get(id);if(loaded.has(id))return loaded.get(id);const item=catalog.profiles[id];if(!item)return {status:'missing'};
 const job=(async()=>{try{if(!titles.has(id)||item.file!==`${id}.json`||!/^[-a-z0-9]+$/.test(id))throw Error('Invalid profile location');const response=await fetch(new URL(`../data/profiles/${item.file}`,import.meta.url));if(!response.ok)throw Error('Profile unavailable');const profile=JSON.parse(await response.text()),errors=validateCanonicalProfile(profile,id,catalog.sections);if(errors.length)throw Error(errors.join('; '));const value={status:'ready',profile};loaded.set(id,value);return value;}catch{const value={status:'error'};loaded.set(id,value);return value;}finally{pending.delete(id);}})();pending.set(id,job);return job;
}
export {catalog as canonicalProfileCatalog};
