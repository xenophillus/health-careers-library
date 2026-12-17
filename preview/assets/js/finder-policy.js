import {publicBindings} from '../data/finder-public-bindings.js';
import {careerMap} from '../data/career-map.js';
// Internal bounded product-rule prototype. No fit score or validated suitability claim.
import {finderQuestions,finderOptionalQuestions,finderContentVersion,finderDimensionHash} from '../data/finder-questions.js';
export const policyQuestions=[...finderQuestions,...finderOptionalQuestions];
const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const url=x=>typeof x==='string'&&/^https:\/\//.test(x);
export const optionKey=o=>`${o.roleId}::${o.settingId}`;
export const directional=a=>a!==undefined&&!['neutral','unsure','skipped','mixed','both'].includes(a);
export function optionErrors(o){
 if(!object(o))return ['malformed/null option'];
 const errors=[];
 if(o.version!==finderContentVersion||o.dimensionHash!==finderDimensionHash)errors.push('incompatible question content version or dimension hash');
 if(!(/^[a-z0-9.-]+$/).test(o.roleId||'')||!(/^[a-z0-9.-]+$/).test(o.settingId||'')||!nonempty(o.label)||!nonempty(o.reviewId)||!url(o.source)||o.verification!=='reviewed'||!['exact','reviewed-alias','broader-group','related','employer','historical','unresolved','subrole'].includes(o.roleScope))errors.push('role/setting identity or scope needs review');
 if(!['whole-reviewed-role','requires-explicit-selection','context-only'].includes(o.applicability))errors.push('explicit applicability required');
 if(o.applicability!=='context-only'&&!['exact','reviewed-alias'].includes(o.roleScope)&&!reviewedScopedOption(o))errors.push('non-exact option must remain context-only');
 if(!object(o.cues))errors.push('malformed cue collection');
 return errors;
}
export function cueErrors(e,q,o){
 if(!object(e))return ['malformed/null annotation'];
 const errors=[];
 if(e.version!==finderContentVersion||e.dimensionHash!==finderDimensionHash)errors.push('incompatible question content version or dimension hash');
 if(!q||e.dimension!==q.id)errors.push('unknown or mismatched dimension');
 if(e.verification!=='reviewed'||!nonempty(e.reviewId)||!url(e.source)||!nonempty(e.explanation)||!nonempty(e.claimId)||!nonempty(e.independenceGroup))errors.push('claim/source review incomplete');
 if(!['exact','reviewed-alias','broader-group','related','employer','historical','subrole','unresolved'].includes(e.scope)||!['regular','core','setting-dependent','activity-present','context-present','exposure-present','documented-context','absent','not-applicable'].includes(e.status))errors.push('invalid duty status or role scope');
 if(!nonempty(e.roleId)||!nonempty(e.settingId)||o&&(e.roleId!==o.roleId||e.settingId!==o.settingId))errors.push('stale or mismatched role/setting scope');
 if(q&&['paired','contact'].includes(q.kind)&&!['absent','not-applicable','context-present'].includes(e.status)&&e.annotationUse!=='context-only'&&!q.options.some(([v])=>directional(v)&&v===e.preferenceValue))errors.push('invalid categorical pole');
 return errors;
}
export const validCue=(e,q,o)=>cueErrors(e,q,o).length===0;
export function readOptions(record){return object(record)&&Array.isArray(record.options)?record.options.filter(o=>optionErrors(o).length===0&&record.options.filter(other=>other&&optionKey(other)===optionKey(o)).length===1):[];}
export function inspectEvidence(records){
 if(!object(records))return ['malformed evidence collection'];const errors=[];
 for(const [id,record] of Object.entries(records)){
  if(!careerMap.some(c=>c.id===id))errors.push(`${id}: unknown career ID`);
  if(!object(record)||!Array.isArray(record.options)){errors.push(`${id}: malformed option collection (review-bound options required)`);continue;}
  const keys=new Set();for(const [i,o] of record.options.entries()){
   const problems=optionErrors(o);for(const p of problems)errors.push(`${id}/option${i}: ${p}`);if(problems.length)continue;
   if(keys.has(optionKey(o)))errors.push(`${id}/${optionKey(o)}: duplicate option identity`);keys.add(optionKey(o));
   for(const [dimension,raw] of Object.entries(o.cues)){for(const e of Array.isArray(raw)?raw:[raw])for(const p of cueErrors(e,policyQuestions.find(q=>q.id===dimension),o))errors.push(`${id}/${optionKey(o)}/${dimension}: ${p}`);if(conflictingSignals(o,dimension))errors.push(`${id}/${optionKey(o)}/${dimension}: conflicting signals retained as context`);}
   if(o.equivalence&&!validEquivalence(o.equivalence))errors.push(`${id}/${optionKey(o)}: unreviewed equivalence ignored`);
  }
 }return errors;
}
export const validEquivalence=e=>object(e)&&e.verification==='reviewed'&&nonempty(e.clusterId)&&nonempty(e.reviewId)&&url(e.source);
export const signalsFor=(o,id)=>{const raw=o?.cues?.[id];return raw===undefined?[]:Array.isArray(raw)?raw:[raw];};
export function conflictingSignals(o,id){const q=policyQuestions.find(q=>q.id===id),signals=signalsFor(o,id).filter(e=>validCue(e,q,o));const states=new Set(signals.map(e=>['absent','not-applicable'].includes(e.status)?'absent':'present'));return states.size>1||new Set(signals.map(e=>e.preferenceValue).filter(Boolean)).size>1;}
export const optionSelected=(o,selection)=>selection===optionKey(o);
export const contextualAccess=e=>e.temporalScope==='historical'||e.provenance?.access&&e.provenance.access.status!=='full-text';
export const reviewedScopedOption=o=>{const b=publicBindings[o?.reviewId];return !!b&&['subrole','employer'].includes(o.roleScope)&&o.applicability==='requires-explicit-selection'&&Object.keys(b).every(k=>o[k]===b[k]);};
export const coherentScope=(e,o)=>['exact','reviewed-alias'].includes(e.scope)||reviewedScopedOption(o)&&['subrole','employer'].includes(e.scope);
export function cueApplies(e,o,selection){return !contextualAccess(e)&&!!o&&o.applicability!=='context-only'&&coherentScope(e,o)&&(o.applicability==='whole-reviewed-role'||optionSelected(o,selection))&&(e.status==='documented-context'&&e.annotationUse==='soft-candidate'||['regular','core'].includes(e.status)||e.status==='setting-dependent'&&optionSelected(o,selection)||e.status==='activity-present'&&e.annotationUse==='soft-candidate'&&policyQuestions.find(q=>q.id===e.dimension)?.kind==='interest');}
export function evaluateOption(option,answers={},priorities=[],selection=null){
 const o=optionErrors(option).length?null:option,positive=[],tradeoffs=[],context=[],considerations=[],unmapped=[],trace=[];
 const parents=new Map();const root=x=>{if(!parents.has(x))parents.set(x,x);if(parents.get(x)!==x)parents.set(x,root(parents.get(x)));return parents.get(x);};
 const union=(a,b)=>{a=root(a);b=root(b);if(a!==b)parents.set(a<b?b:a,a<b?a:b);};
 // Preserve all signals. One answered dimension is capped at one component, without overwriting source claims.
 for(const q of policyQuestions)for(const e of signalsFor(o,q.id))if(validCue(e,q,o)&&coherentScope(e,o)){union('claim:'+e.claimId,'group:'+e.independenceGroup);union('dimension:'+q.id,'claim:'+e.claimId);}
 const known={positive:new Set(),priorityPositive:new Set(),tradeoff:new Set(),priorityTradeoff:new Set()},possible={positive:new Set(),priorityPositive:new Set(),tradeoff:new Set(),priorityTradeoff:new Set()};
 const add=(sets,channel,key,priority)=>{sets[channel].add(key);if(priority)sets[channel==='positive'?'priorityPositive':'priorityTradeoff'].add(key);};
 for(const q of policyQuestions){const a=answers[q.id];if(!directional(a)||![...q.options,...q.adaptiveOptions||[]].some(([v])=>v===a)||q.kind==='value')continue;
  const signals=signalsFor(o,q.id).filter(e=>!!o&&validCue(e,q,o)),priority=priorities.includes(q.id),notes=signals.map(e=>({...e,question:q.id,answer:[...q.options,...q.adaptiveOptions||[]].find(([v])=>v===a)?.[1],priority,scoped:contextualAccess(e)||!coherentScope(e,o)||o.applicability==='context-only'}));
  if(q.kind==='comfort'){if(notes.length)considerations.push(...notes.map(note=>({...note,comfortResponse:a})));else unmapped.push(q.id);continue;}
  const conflict=conflictingSignals(o,q.id),active=notes.filter(e=>!conflict&&cueApplies(e,o,selection));
  const resolved=!conflict&&notes.some(e=>!contextualAccess(e)&&o.applicability!=='context-only'&&(o.applicability==='whole-reviewed-role'||optionSelected(o,selection))&&coherentScope(e,o)&&['absent','not-applicable'].includes(e.status));
  if(active.length){for(const note of active){const key=root('claim:'+note.claimId),channel=q.kind==='interest'?(a==='enjoy'?'positive':'tradeoff'):(a===note.preferenceValue?'positive':'tradeoff');add(known,channel,key,priority);(channel==='positive'?positive:tradeoffs).push({...note,component:key});trace.push({dimension:q.id,resolution:channel,component:key,priority,claimId:note.claimId,reviewId:note.reviewId,roleId:o.roleId,settingId:o.settingId,provenance:note.provenance});}context.push(...notes.filter(n=>!active.includes(n)));continue;}
  if(resolved){trace.push({dimension:q.id,resolution:'reviewed-absence-or-not-applicable',reviewIds:notes.map(e=>e.reviewId)});continue;}
  context.push(...notes);unmapped.push(q.id);const exact=notes.find(e=>!e.scoped),key=exact?root('claim:'+exact.claimId):'unknown:'+q.id;
  if(q.kind==='interest')add(possible,a==='enjoy'?'positive':'tradeoff',key,priority);else{if(a!=='neither')add(possible,'positive',key,priority);add(possible,'tradeoff',key,priority);}
  trace.push({dimension:q.id,resolution:conflict?'conflicting-evidence':'unknown-or-contextual',component:key,priority});
 }
 const bounds=Object.fromEntries(Object.keys(known).map(channel=>[channel,{min:known[channel].size,max:new Set([...known[channel],...possible[channel]]).size}]));
 return {tier:bounds.positive.min>=2?'supported':bounds.positive.min?'limited':'explore',positive,tradeoffs,context,considerations,unmapped,trace,bounds,positiveCount:bounds.positive.min,tradeoffCount:bounds.tradeoff.min,option:o,key:o?optionKey(o):null};
}
export function robustlyDominates(a,b){a=a.bounds||a;b=b.bounds||b;let strict=false;
 for(const k of ['positive','priorityPositive']){if(a[k].min<b[k].max)return false;if(a[k].min>b[k].max)strict=true;}
 for(const k of ['tradeoff','priorityTradeoff']){if(a[k].max>b[k].min)return false;if(a[k].max<b[k].min)strict=true;}
 return strict;
}
export function dominanceFronts(items){let pending=[...items],fronts=[];while(pending.length){const front=pending.filter(b=>!pending.some(a=>a!==b&&robustlyDominates(a.preference,b.preference))).sort((a,b)=>a.title.localeCompare(b.title)||String(a.optionKey).localeCompare(String(b.optionKey)));if(!front.length)throw Error('Unexpected dominance cycle');fronts.push(front);pending=pending.filter(x=>!front.includes(x));}return fronts;}
