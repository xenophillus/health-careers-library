import {careerMap} from '../data/career-map.js';
import {finderFacts} from '../data/finder-facts.js';
import {canonicalId,knownFavorite,savedTitle} from './profile-identity.js';
import {safeSourceUrl} from './canonical-profiles.js';

export const COMPARISON_MAX=3;
export const comparisonTopics=[
 {id:'overview',label:'At a glance',icon:'grid'},
 {id:'education',label:'Education',icon:'cap',section:7},
 {id:'pay',label:'Pay & outlook',icon:'trend',section:9},
 {id:'work',label:'Workday & setting',icon:'clock',sections:[2,4]},
 {id:'credentials',label:'Credentials',icon:'badge',section:8},
 {id:'skills',label:'Skills',icon:'bulb',section:5},
 {id:'demands',label:'Demands',icon:'scale',section:6},
 {id:'rewards',label:'Benefits & challenges',icon:'sun',section:11},
 {id:'growth',label:'Advancement',icon:'growth',section:10}
];
export const comparisonState={ids:[],initialized:false,topic:'overview'};
export function savedComparisonCareers(ids){
 const seen=new Set();
 return ids.filter(id=>typeof id==='string'&&knownFavorite(id)).map(original=>{const candidate=canonicalId(original),career=careerMap.find(c=>c.id===candidate),canonical=career?.id;return {id:canonical||original,title:savedTitle(original),canonical:!!canonical,career};}).filter(c=>{if(seen.has(c.id))return false;seen.add(c.id);return true;});
}
export function reconcileComparison(ids,{initialize=false}={}){
 const allowed=savedComparisonCareers(ids).filter(c=>c.canonical).map(c=>c.id);
 comparisonState.ids=[...new Set(comparisonState.ids)].filter(id=>allowed.includes(id)).slice(0,COMPARISON_MAX);
 if(initialize&&!comparisonState.initialized){comparisonState.ids=allowed.slice(0,COMPARISON_MAX);comparisonState.initialized=true;}
 return comparisonState.ids;
}
export function toggleComparison(id,ids){
 reconcileComparison(ids);
 if(!savedComparisonCareers(ids).some(c=>c.canonical&&c.id===id))return false;
 if(comparisonState.ids.includes(id)){comparisonState.ids=comparisonState.ids.filter(x=>x!==id);return true;}
 if(comparisonState.ids.length>=COMPARISON_MAX)return false;
 comparisonState.ids.push(id);return true;
}
export function setComparisonTopic(id){if(comparisonTopics.some(t=>t.id===id))comparisonState.topic=id;}
// A visual is allowed only for like-for-like, exact occupational medians. Never
// annualize hourly rates, infer a starting wage, or chart employer/group ranges.
export function comparablePay(ids,facts=finderFacts){
 const groups=new Map();
 for(const id of ids){
  const byKey=new Map();
  for(const p of facts[id]?.pay||[]){
   if(p.comparisonEligible!==true||!['exact','reviewed-alias'].includes(p.scope)||p.statistic!=='median'||(p.bound&&p.bound!=='exact')||!Number.isFinite(p.value)||p.value<=0||!['year','hour'].includes(p.unit)||!p.currency||!p.date||!p.geography||!safeSourceUrl(p.source))continue;
   const geography=['US','United States','U.S.'].includes(p.geography)?'United States':p.geography;
   const key=JSON.stringify([p.currency,p.unit,p.date,geography]);
   if(!byKey.has(key))byKey.set(key,[]);byKey.get(key).push({...p,geography});
  }
  // Multiple conflicting medians for the same career/context are ambiguous.
  for(const [key,entries] of byKey){if(new Set(entries.map(p=>p.value)).size!==1)continue;if(!groups.has(key))groups.set(key,[]);groups.get(key).push({id,...entries[0]});}
 }
 return [...groups.values()].filter(g=>g.length>=2).sort((a,b)=>b.length-a.length||String(b[0].date).localeCompare(String(a[0].date)))[0]||[];
}
export function numericPay(id,facts=finderFacts){return (facts[id]?.pay||[]).filter(p=>p.comparisonEligible!==false&&['exact','reviewed-alias'].includes(p.scope)&&(!p.bound||p.bound==='exact')&&Number.isFinite(p.value)&&safeSourceUrl(p.source));}
