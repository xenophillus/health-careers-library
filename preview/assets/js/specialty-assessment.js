import {specialtyProfiles} from '../data/specialty-profiles.js';
import {specialtyAssessmentEvidence} from '../data/specialty-assessment.js';
import {readOptions,evaluateOption,dominanceFronts} from './finder-policy.js';
import {specialtySearchResults} from './specialty-profiles.js';
// Kept separate from the broad shortlist: more physician profiles must not displace other careers.
export function evaluateSpecialties(answers={},priorities=[],filters={}){
 const searched=new Set(specialtySearchResults(filters.query).map(p=>p.id));
 const numericFilter=['minPay','maxPay','minYears','maxYears'].some(k=>filters[k]!=null);
 const workplaceFilter=filters.workSetting&&filters.workSetting!=='all';
 const rows=Object.values(specialtyProfiles).filter(p=>searched.has(p.id)&&(!filters.path||filters.path==='all'||filters.path===p.pathway)).map(p=>{
  const o=readOptions(specialtyAssessmentEvidence[p.id])[0];
  return {...p,option:o,preference:evaluateOption(o,answers,priorities),needsChecking:numericFilter||workplaceFilter};
 });
 const supported=rows.filter(p=>p.preference.tier==='supported'&&!p.needsChecking);
 const fronts=dominanceFronts(supported);fronts.forEach((f,i)=>f.forEach(p=>p.front=i));
 return {rows,supported:fronts.flat(),checking:rows.filter(p=>p.needsChecking),other:rows.filter(p=>!p.needsChecking&&p.preference.tier!=='supported')};
}
