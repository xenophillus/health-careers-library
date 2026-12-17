import {specialtyProfiles} from '../data/specialty-profiles.js';
import {careerSearchMatch} from './career-search.js';
import {workSettings,workSettingOptions} from '../data/work-settings.js';
import {explorationFacts} from '../data/exploration-facts.js';
import {evaluateExploration,explorationVisible} from './exploration-facts.js';
import {readOptions,inspectEvidence,validCue,evaluateOption,dominanceFronts,optionKey,validEquivalence,signalsFor,cueApplies,conflictingSignals,contextualAccess,coherentScope} from './finder-policy.js';
import {validateFinderFacts} from './finder-facts-validation.js';
import {careerMap} from '../data/career-map.js';
import {careerAttributes,careerAttributeMappings} from '../data/career-attributes.js';
import {finderQuestions,finderOptionalQuestions,finderQuestionVersion,finderContentVersion,finderDimensionHash} from '../data/finder-questions.js';
import {finderV3Evidence} from '../data/finder-v3-evidence.js';
import {finderFacts} from '../data/finder-facts.js';
export {finderQuestions,finderOptionalQuestions,finderQuestionVersion,finderContentVersion,finderDimensionHash};
const allQuestions=[...finderQuestions,...finderOptionalQuestions];
const factErrors=validateFinderFacts(finderFacts);if(factErrors.length)throw Error('Finder facts need review: '+factErrors.join('; '));
const initialFilters=()=>({query:'',path:'all',credential:'any',minYears:null,maxYears:null,minPay:null,maxPay:null,geography:'US',payPeriod:'any',mode:'prefer',credentialMode:'prefer',timeMode:'prefer',payMode:'prefer',workSetting:'all',});
export const finderState={questionVersion:finderQuestionVersion,migrationNotice:'',activeFollowUp:null,selectedSettings:{},answers:{},important:[],filters:initialFilters(),kept:[],view:'shortlist',page:0,filtersOpen:false,followUpsDeclined:false,followUpsAsked:[]};
export function resetFinderFilters(){finderState.filters=initialFilters();finderState.selectedSettings={};finderState.kept=[];finderState.page=0;}
export function startFinderOver(){finderState.questionVersion=finderQuestionVersion;finderState.migrationNotice='';finderState.answers={};finderState.selectedSettings={};finderState.activeFollowUp=null;finderState.important=[];resetFinderFilters();finderState.view='shortlist';finderState.filtersOpen=false;finderState.followUpsDeclined=false;finderState.followUpsAsked=[];}
export function ensureFinderVersion(){if(finderState.questionVersion===finderQuestionVersion)return false;const hadAnswers=Object.keys(finderState.answers).length>0;finderState.answers={};finderState.selectedSettings={};finderState.activeFollowUp=null;finderState.important=[];finderState.followUpsAsked=[];finderState.followUpsDeclined=false;finderState.questionVersion=finderQuestionVersion;finderState.page=0;finderState.migrationNotice=hadAnswers?'The questions have changed. Your earlier answers were cleared so they are not given a new meaning. Your filters and favorites are unchanged.':'';return hadAnswers;}
export function answerFinder(id,value){ensureFinderVersion();const q=allQuestions.find(q=>q.id===id);if(!q||!q.options.some(([v])=>v===value))return;finderState.answers[id]=value;if(!isActive(value))finderState.important=finderState.important.filter(x=>x!==id);finderState.page=0;}
export function answerAdaptiveFinder(id,value){ensureFinderVersion();const q=allQuestions.find(q=>q.id===id);if(!q||!['paired','contact','interest'].includes(q.kind)||!(q.adaptiveOptions||q.options).some(([v])=>v===value))return;finderState.answers[id]=value;if(!isActive(value))finderState.important=finderState.important.filter(x=>x!==id);finderState.page=0;}
export function skipFinder(id){ensureFinderVersion();if(allQuestions.some(q=>q.id===id)){finderState.answers[id]='skipped';finderState.important=finderState.important.filter(x=>x!==id);}}
export function prioritizeFinder(id,on){ensureFinderVersion();if(isActive(finderState.answers[id])&&allQuestions.some(q=>q.id===id&&['interest','paired','contact'].includes(q.kind)))finderState.important=on?[...new Set([...finderState.important,id])].slice(0,3):finderState.important.filter(x=>x!==id);}
export const isActive=a=>a!==undefined&&!['neutral','unsure','skipped','mixed','both'].includes(a);
export function setFinderFilter(key,value){if(['includeUnknown','unknown','excludeBlood','excludeEmergency','credential','geography','payPeriod','mode','credentialMode','timeMode','payMode'].includes(key)||!Object.hasOwn(initialFilters(),key))return;const f=finderState.filters;if(['minYears','maxYears','minPay','maxPay'].includes(key)){f[key]=value==null||value===''?null:Number(value);if(f[key]!==null&&(!Number.isFinite(f[key])||f[key]<0))f[key]=null;}else if(key==='workSetting')f[key]=Object.hasOwn(workSettingOptions,value)?value:'all';else f[key]=value;for(const [lo,hi] of [['minYears','maxYears'],['minPay','maxPay']])if(f[lo]!=null&&f[hi]!=null&&f[lo]>f[hi]){if(key===lo)f[lo]=f[hi];else f[hi]=f[lo];}if(key==='mode')for(const k of ['credentialMode','timeMode','payMode'])f[k]=value;finderState.page=0;}
export function keepFinderEntry(id,key=''){const token=key?`${id}::${key}`:id;if(careerMap.some(c=>c.id===id)&&!finderState.kept.includes(token))finderState.kept.push(token);}
// Content/role validation is shared by comparisons, explanations and adaptive contrasts.
export const validV3Evidence=validCue;
export const evidenceDiagnostics=(evidence=finderV3Evidence)=>inspectEvidence(evidence);
export function mappedQuestionCount(q){if(['value','comfort'].includes(q.kind))return 0;return careerMap.filter(c=>readOptions(finderV3Evidence[c.id]).some(o=>signalsFor(o,q.id).some(e=>validCue(e,q,o)&&cueApplies(e,o,finderState.selectedSettings[c.id])))).length;}
export function setFinderSetting(id,key,evidence=finderV3Evidence){if(key===''){delete finderState.selectedSettings[id];finderState.page=0;return;}if(!readOptions(evidence[id]).some(o=>optionKey(o)===key&&o.applicability!=='context-only'))return;finderState.selectedSettings[id]=key;finderState.page=0;}
export function preferenceEvaluation(entry,answers=finderState.answers,important=finderState.important,option=null){return evaluateOption(option,answers,important,finderState.selectedSettings[entry.id]);}
// No inferred conversions: a compatible published median is already annual USD.
export function payCheck(records=[],filters){if(filters.minPay==null&&filters.maxPay==null)return {status:'unused'};if(filters.mixedPayPeriods)return {status:'unknown',reason:'Select one pay reference period before comparing these records'};const comparable=records.filter(p=>(!filters.payPeriod||filters.payPeriod==='any'||p.date===filters.payPeriod)&&p.currency==='USD'&&p.unit==='year'&&p.statistic==='median'&&p.geography===filters.geography&&Number.isFinite(p.value)&&p.date&&p.source&&['reviewed','canonical-extraction-reviewed'].includes(p.verification)&&p.comparisonEligible!==false);
 const exact=comparable.filter(p=>p.scope==='exact'||p.scope==='reviewed-alias').sort((a,b)=>b.date.localeCompare(a.date));if(!exact.length)return {status:'unknown',reason:comparable.some(p=>p.scope==='broader-group')?'Only broader occupational-group median available':'Comparable published median not established',record:comparable[0]};
 const latest=exact.filter(p=>p.date===exact[0].date);if(new Set(latest.map(p=>`${p.value}:${p.bound||'exact'}`)).size>1)return {status:'unknown',reason:'Conflicting medians need review'};const p=exact[0],bound=p.bound||'exact',low=filters.minPay??-Infinity,high=filters.maxPay??Infinity;
 const knownLow=['exact','at-least','above'].includes(bound)?p.value:-Infinity,knownHigh=['exact','at-most','below'].includes(bound)?p.value:Infinity;
 const status=knownLow>=low&&knownHigh<=high?'pass':knownLow>high||knownHigh<low||bound==='above'&&knownLow===high||bound==='below'&&knownHigh===low?'fail':'unknown';return {status,record:p,reason:status==='unknown'?'Published pay bound does not establish this range':status==='fail'?`Published median${bound==='exact'?'':' bound'}: ${p.value} USD/year; selected range: ${filters.minPay??'no minimum'} to ${filters.maxPay??'no maximum'} USD/year. This does not meet the requirement.`:'Published median, not starting pay'};
}
export function trainingCheck(routes=[],filters,routeCoverage='unknown'){if(filters.maxYears==null&&filters.minYears==null&&filters.credential==='any')return {status:'unused'};
 if(!routes.length)return {status:'unknown',reason:'Training routes not established'};
 const results=routes.map(r=>{if(!['reviewed','canonical-extraction-reviewed'].includes(r.verification)||!r.source||!['exact','reviewed-alias'].includes(r.scope))return {status:'unknown',reason:'Route scope needs checking',route:r};
 if(filters.credential!=='any'&&!r.credential)return {status:'unknown',reason:'Credential level unknown',route:r};
 if(filters.credential!=='any'&&r.credential!==filters.credential)return {status:'fail',reason:'Different entry credential',route:r};
 if(filters.maxYears==null&&filters.minYears==null)return {status:'pass',route:r};
 const t=r.totalAfterHighSchool;if(!t||t.basis!=='reviewed-route-total'||!Number.isFinite(t.min)||!Number.isFinite(t.max)||t.min>t.max)return {status:'unknown',reason:'Total including prerequisites and additional training not established',route:r};
 const low=filters.minYears??-Infinity,high=filters.maxYears??Infinity,status=t.min>=low&&t.max<=high?'pass':t.max<low||t.min>high?'fail':'unknown';
 return {status,reason:status==='unknown'?'Route range crosses your time limit':'Reviewed total after high school',route:r};});
 return results.find(r=>r.status==='pass')||results.find(r=>r.status==='unknown')||(routeCoverage==='reviewed-applicable-routes'?{status:'fail',reason:'All reviewed applicable routes conflict with these settings'}:{status:'unknown',reason:'Complete applicable route set not established'});
}
export function qualificationCheck(f,filters){if(filters.credential==='any')return {status:'unused'};if(!f.educationContexts)return trainingCheck(f.trainingRoutes,{...filters,minYears:null,maxYears:null},f.trainingRouteCoverage);const context=f.educationContexts.find(c=>c.levels.includes(filters.credential)&&['reviewed','canonical-extraction-reviewed'].includes(c.verification)&&['exact','reviewed-alias'].includes(c.roleScope)&&c.credentialRole==='applicable-route');return context?{status:'pass',reason:'Mentioned in a reported route or employer context; not a universal minimum',context}:{status:'unknown',reason:'This credential is not explicitly mapped in the available route contexts'};}
export function filterEvaluation(entry,filters=finderState.filters,facts=finderFacts,kept=finderState.kept,option=null){
 const f=facts[entry.id]||{};const pay=payCheck(f.pay,filters),training=trainingCheck(f.trainingRoutes,filters,f.trainingRouteCoverage);
 const credential=qualificationCheck(f,filters),time=trainingCheck(f.trainingRoutes,{...filters,credential:'any'},f.trainingRouteCoverage);
 const failures=[],unknowns=[],requiredFailures=[],requiredUnknowns=[];let preferencePenalty=0;
 for(const [name,result,mode] of [['Pay',pay,filters.payMode||filters.mode],['Credential',credential,filters.credentialMode||filters.mode],['Training time',time,filters.timeMode||filters.mode]]){
  if(result.status==='fail'){failures.push(name+': '+(result.reason||'outside your settings'));if(mode==='require')requiredFailures.push(name);else preferencePenalty++;}
  if(result.status==='unknown'){unknowns.push(name+': '+result.reason);if(mode==='require')requiredUnknowns.push(name);}
 }
 // Requiring both credential and time needs one route satisfying both, not two incompatible alternatives.
 if((filters.credentialMode||filters.mode)==='require'&&(filters.timeMode||filters.mode)==='require'&&training.status!=='pass'&&training.status!=='unused'&&!requiredFailures.length&&!requiredUnknowns.length)(training.status==='fail'?requiredFailures:requiredUnknowns).push('Combined training route');
 const exposure=[],exposureUnknown=[];

 const explicitlyKept=kept.includes(entry.id);const hidden=!explicitlyKept&&(requiredFailures.length>0);
 const needsChecking=!hidden&&!explicitlyKept&&requiredUnknowns.length>0;
 const matchesText=careerSearchMatch(entry.id,filters.query).matched&&(filters.path==='all'||entry.pathways.includes(filters.path));
 return {pay,training,credential,failures,unknowns,exposure,exposureUnknown,explicitlyKept,hidden,needsChecking,matchesText,preferencePenalty,requiredFailures,requiredUnknowns};
}
const tierOrder={supported:0,limited:1,explore:2};
// Facts for a specific subrole/setting must be bound to exactly that option. Never pool title-wide facts into subroles.
export function optionFacts(entry,option,facts){if(option.roleId==='default'&&option.settingId==='default'&&option.applicability==='whole-reviewed-role'&&['exact','reviewed-alias'].includes(option.roleScope))return facts[entry.id]||{};const f=facts[entry.id]?.roleOptions?.[optionKey(option)];return f&&f.roleId===option.roleId&&f.settingId===option.settingId&&f.bindingReviewId?f:{};}
export function evaluateFinder(answers=finderState.answers,filters=finderState.filters,facts=finderFacts,evidence=finderV3Evidence,{kept=finderState.kept,exploration=explorationFacts}={}){
 // Legacy option-bound education/pay controls cannot gate exploration.
 const effectiveFilters={...filters,credential:'any',minPay:null,maxPay:null,minYears:null,maxYears:null,mixedPayPeriods:false};
 return careerMap.map(c=>{
  const options=readOptions(evidence?.[c.id]).map(option=>{const scopedFacts=optionFacts(c,option,facts);return {title:c.title,entryId:c.id,option,optionKey:optionKey(option),scopedFacts,preference:preferenceEvaluation(c,answers,finderState.important,option),filter:filterEvaluation(c,effectiveFilters,{[c.id]:scopedFacts},kept.includes(`${c.id}::${optionKey(option)}`)?[c.id]:[],option)};});
  const eligible=options.filter(o=>!o.filter.hidden&&!o.filter.needsChecking&&o.preference.tier==='supported');
  const fronts=dominanceFronts(eligible);fronts.forEach((front,i)=>front.forEach(o=>o.front=i));
  const chosen=fronts[0]?.[0]||options.filter(o=>!o.filter.hidden&&!o.filter.needsChecking).sort((a,b)=>tierOrder[a.preference.tier]-tierOrder[b.preference.tier]||a.option.label.localeCompare(b.option.label))[0]||options.find(o=>!o.filter.hidden)||options[0];
  return {...c,exploration:evaluateExploration(exploration[c.id],filters,workSettings[c.id]),explorationAllowed:explorationVisible(evaluateExploration(exploration[c.id],filters,workSettings[c.id]),filters),options,preference:chosen?.preference||preferenceEvaluation(c,answers,finderState.important),filter:chosen?.filter||filterEvaluation(c,effectiveFilters,facts,kept),selectedOption:chosen||null,scopedFacts:chosen?.scopedFacts};
 }).sort((a,b)=>a.title.localeCompare(b.title));
}
export function evaluateLibrary(answers=finderState.answers,filters=finderState.filters){
 const rows=evaluateFinder(answers,filters);
 const filterSettings={...filters,credential:'any',minPay:null,maxPay:null,minYears:null,maxYears:null};
 const specialties=Object.values(specialtyProfiles).map(profile=>{
  const entry={id:profile.id,title:profile.title,pathways:[profile.pathway],physicianSpecialty:true};
  const exploration=evaluateExploration(explorationFacts[entry.id],filters,workSettings[entry.id]);
  return {...entry,exploration,explorationAllowed:exploration.status!=='outside',filter:filterEvaluation(entry,filterSettings)};
 });
 return [...rows,...specialties].sort((a,b)=>a.title.localeCompare(b.title));
}

export function finderResults(rows=evaluateFinder()){
 const matched=rows.filter(c=>c.filter.matchesText),hidden=matched.filter(c=>c.filter.hidden),uncertain=matched.filter(c=>!c.filter.hidden&&(c.filter.needsChecking||c.exploration?.status==='unknown')),eligible=matched.filter(c=>!c.filter.hidden&&!c.filter.needsChecking&&c.exploration?.status!=='unknown');
 const candidates=matched.flatMap(c=>c.options.filter(o=>!o.filter.hidden&&!o.filter.needsChecking&&o.preference.tier==='supported').map(o=>({...c,preference:o.preference,filter:o.filter,selectedOption:o,scopedFacts:o.scopedFacts,optionKey:o.optionKey})));
 const fronts=dominanceFronts(candidates),clusters=new Map();
 fronts.forEach((front,i)=>front.forEach(c=>{const eq=c.selectedOption.option.equivalence,key=validEquivalence(eq)?'reviewed:'+eq.clusterId:'title:'+c.id;c.front=i;if(!clusters.has(key))clusters.set(key,{...c,clusterKey:key,clusterMembers:[]});clusters.get(key).clusterMembers.push(c);}));
 const uncertainOptions=matched.filter(c=>!c.filter.needsChecking).flatMap(c=>c.options.filter(o=>o.filter.needsChecking).map(o=>({...c,preference:o.preference,filter:o.filter,selectedOption:o,scopedFacts:o.scopedFacts})));
 const hiddenOptions=matched.filter(c=>!c.filter.hidden).flatMap(c=>c.options.filter(o=>o.filter.hidden).map(o=>({...c,preference:o.preference,filter:o.filter,selectedOption:o,scopedFacts:o.scopedFacts})));
 const supported=[...clusters.values()].filter(c=>c.explorationAllowed!==false&&c.exploration?.status!=='unknown'),shortlist=supported.slice(0,6),boundary=shortlist.at(-1);const tied=boundary?supported.filter(c=>c.front===boundary.front).length:0;
 return {evaluated:rows.length,rangeOutside:matched.filter(c=>c.exploration?.status==='outside').length,rangeUnknown:matched.filter(c=>c.exploration?.status==='unknown').length,matched:matched.filter(c=>c.explorationAllowed!==false),hidden:hidden.filter(c=>c.explorationAllowed!==false),uncertain:uncertain.filter(c=>c.exploration?.status!=='outside'),uncertainOptions:uncertainOptions.filter(c=>c.explorationAllowed!==false),hiddenOptions:hiddenOptions.filter(c=>c.explorationAllowed!==false),eligible:eligible.filter(c=>c.explorationAllowed!==false),supported,shortlist,tied,supportedCount:supported.length,fronts:fronts.map(front=>front.map(c=>({id:c.id,optionKey:c.optionKey,bounds:c.preference.bounds})))};
}
export function targetedFollowUp(rows=evaluateFinder(),answers=finderState.answers,evidence=finderV3Evidence){
 if(finderState.followUpsDeclined||finderState.followUpsAsked.length>=3)return null;
 const pool=finderResults(rows).supported.slice(0,12);if(pool.length<2)return null;
 const options=allQuestions.filter(q=>(!q.optional||q.adaptiveEligible)&&['paired','contact','interest'].includes(q.kind)&&[undefined,'unsure','skipped'].includes(answers[q.id])&&!finderState.followUpsAsked.includes(q.id)).map((q,index)=>{
  const buckets=new Map();
  for(const c of pool){
   const o=c.selectedOption.option,selection=finderState.selectedSettings[c.id];
   if(conflictingSignals(o,q.id))continue;
   const signals=signalsFor(o,q.id).filter(e=>validCue(e,q,o));
   const active=signals.filter(e=>cueApplies(e,o,selection));
   let pole;
   if(q.kind==='interest'){
    if(active.length)pole='present';
    else if(signals.some(e=>e.status==='absent'&&e.annotationUse!=='context-only'&&!contextualAccess(e)&&coherentScope(e,o)&&o.applicability!=='context-only'&&(o.applicability==='whole-reviewed-role'||selection===optionKey(o))))pole='absent';
   }else{
    const values=new Set(active.map(e=>e.preferenceValue).filter(v=>q.options.some(([value])=>value===v&&isActive(value))));
    if(values.size===1)pole=[...values][0];
   }
   // A candidate contributes once. Missing/context-only evidence is not a pole.
   if(pole)buckets.set(pole,(buckets.get(pole)||0)+1);
  }
  const counts=[...buckets.values()],count=counts.reduce((n,v)=>n+v,0);
  const pairs=counts.reduce((n,v,i)=>n+v*counts.slice(i+1).reduce((sum,x)=>sum+x,0),0);
  return {q,count,pool:pool.length,values:new Set(buckets.keys()),pairs,index};
 }).filter(x=>x.values.size>=2).sort((a,b)=>b.pairs-a.pairs||b.count-a.count||a.index-b.index);
 if(!options.length)return null;
 const {pairs,index,...best}=options[0];return {kind:'question',...best};
}
