// Reviewed numeric facts only. No display-prose parsing or assessment-option binding.
const active=(lo,hi)=>lo!=null||hi!=null;
const or=states=>states.includes('match')?'match':states.includes('unknown')||!states.length?'unknown':'outside';
const and=states=>states.includes('outside')?'outside':states.includes('unknown')?'unknown':'match';
const finite=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
export function intervalMatch(interval,lo,hi,dimension='schooling'){
 if(!active(lo,hi))return 'match';
 if(!interval)return 'unknown';
 const {min,max,minExclusive=false,maxExclusive=false}=interval,bound=interval.bound;
 if(min!=null&&!finite(min)||max!=null&&!finite(max)||min!=null&&max!=null&&min>max)return 'unknown';
 const low=lo??-Infinity,high=hi??Infinity;
 if(min!=null&&(high<min||high===min&&minExclusive)||max!=null&&(low>max||low===max&&maxExclusive))return 'outside';
 if(bound==='unknown'||min==null&&max==null)return 'unknown';
 if(bound==='lower-bound'||max==null){
  if(min==null)return 'unknown';
  if(dimension==='pay')return low<=min&&high>=min&&!minExclusive?'match':'unknown';
  return hi==null&&low<=min?'match':'unknown';
 }
 if(bound==='upper-bound'||min==null)return lo==null&&high>=max?'match':'unknown';
 return 'match'; // Supported finite point/range overlaps the selected interval.
}
export function evaluateExploration(record,filters={},workplace=null){
 const settingActive=!!filters.workSetting&&filters.workSetting!=='all';
 const settingMatch=tags=>!tags?.length?'unknown':tags.includes(filters.workSetting)?'match':'outside';
 const payActive=active(filters.minPay,filters.maxPay),schoolActive=active(filters.minYears,filters.maxYears);
 if(!payActive&&!schoolActive)return {status:settingActive?settingMatch(workplace?.settings):'match',contexts:[]};
 const usablePay=c=>(c.pay||[]).filter(p=>p.comparisonEligible===true&&p.annualComparison!=null);
 const contexts=(record?.contexts||[]).filter(c=>payActive&&schoolActive?usablePay(c).length||c.schooling?.length:payActive?usablePay(c).length:c.schooling?.length).map(c=>{
  const pay=payActive?or(usablePay(c).map(p=>intervalMatch(p.annualComparison,filters.minPay,filters.maxPay,'pay'))):'match';
  const schooling=schoolActive?or((c.schooling||[]).map(r=>intervalMatch(r.years,filters.minYears,filters.maxYears))):'match';
  const setting=settingActive?settingMatch(workplace?.contexts?.[c.id]?.settings):'match';
  return {id:c.id,pay,schooling,...(settingActive?{setting}:{}),status:and([pay,schooling,setting])};
 });
 return {status:or(contexts.map(c=>c.status)),contexts};
}
export function explorationVisible(result,filters){return result.status==='match';}
