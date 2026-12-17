import {esc} from './dom.js';
import {safeSourceUrl} from './canonical-profiles.js';
const text=v=>typeof v==='string'&&v.trim().length>0;
const date=v=>typeof v==='string'&&/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(v);
export function validateReviewedSummary(summary,profileId){
 const errors=[];
 if(!summary||summary.profileId!==profileId)return ['Summary profile identity mismatch'];
 for(const kind of ['pay','education']){
  if(!Array.isArray(summary[kind])){errors.push(`${kind} must be an array`);continue;}
  for(const [i,e] of summary[kind].entries()){
   const prefix=`${kind}[${i}]`;
   if(!e||!text(e.displayText)||(kind==='pay'?!text(e.scopeText):typeof e.scopeText!=='string')) {errors.push(`${prefix} needs text and scope`);continue;}
   if(!text(e.contextId)||!text(e.contextLabel))errors.push(`${prefix} needs context identity and label`);
   // Preserve distinct reviewed labels even when they share a route ID.
   if(!Array.isArray(e.sourceUrls)||!e.sourceUrls.length||e.sourceUrls.some(u=>!safeSourceUrl(u)))errors.push(`${prefix} needs HTTPS references`);
   if(e.evidenceCheckedDate!=null&&!date(e.evidenceCheckedDate))errors.push(`${prefix} needs a separate evidenceCheckedDate`);
   if(e.referenceDate!=null&&!(date(e.referenceDate)||/^(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/.test(e.referenceDate)))errors.push(`${prefix} invalid referenceDate`);
   if(kind==='pay'&&(!['annual median','hourly median','employer range','employer minimum','employer rate','employer starting rate','employer hourly rate','survey annual mean'].includes(e.payType)||!text(e.geography)||(e.payPeriod!=null&&!['year','hour'].includes(e.payPeriod))))errors.push(`${prefix} needs pay type, geography and period`);
   // Education route and credential scope are expressed in the reviewed text and scopeText.
  }
 }
 return errors;
}
export function reviewedSummaryMarkup(summary,profileId){
 if(validateReviewedSummary(summary,profileId).length)return '';
 const urls=[...new Set([...summary.pay,...summary.education].flatMap(e=>e.sourceUrls))];
 const citations=e=>`<span class="summary-citations">${e.sourceUrls.map(u=>{const label=String.fromCharCode(65+urls.indexOf(u)),host=new URL(u).hostname;return `<a href="${esc(safeSourceUrl(u))}" target="_blank" rel="noopener noreferrer" aria-label="Summary source ${label}: ${esc(host)} (opens in a new tab)" title="Summary source ${label}: ${esc(host)}">[${label}]</a>`;}).join(' ')}</span>`;
 // Presentation shortening only; the reviewed registry and its full scope remain unchanged.
 const conciseScope=e=>e.scopeText.replace(/^Published pay minimum for a role requiring /,'Requires ').replace(/^Advertised Monitor II range; /,'').replace(/^Archived advertised range; /,'Archived posting; ').replace(/^./,c=>c.toUpperCase());
 const contextKey=e=>JSON.stringify([e.contextId,e.contextLabel]);
 const entries=(kind,key)=>summary[kind].filter(e=>contextKey(e)===key).map(e=>{
  const period=kind==='pay'&&e.payPeriod&&!/\b(?:annual|year|hour)\b/i.test(e.displayText)?` per ${esc(e.payPeriod)}`:'';
  const type=kind==='pay'&&/median|survey/.test(e.payType)&&!new RegExp(e.payType.includes('survey')?'survey':'median','i').test(e.displayText)?` · ${esc(e.payType==='survey annual mean'?'Survey average':e.payType)}`:'';
  return `<div class="reviewed-summary-entry"><p><strong>${esc(e.displayText)}${period}</strong>${type}${kind==='pay'?` · ${esc(e.geography.replace(/ — university employer$/,''))}.` : /[.!?]$/.test(e.displayText)?'':'.'} ${esc(conciseScope(e))}${e.referenceDate&&!e.displayText.includes(e.referenceDate)?` · Reference period: ${esc(e.referenceDate)}`:''} ${citations(e)}</p></div>`;
 }).join('');
 const contexts=[...new Map([...summary.pay,...summary.education].map(e=>[contextKey(e),e.contextLabel]))];
 const payHeading=summary.pay.length?`<h3 class="summary-pay-heading">${summary.pay.every(e=>e.payType.startsWith('employer '))?'Pay examples':summary.pay.every(e=>!e.payType.startsWith('employer '))?'Pay benchmarks':'Pay benchmarks & examples'}</h3>`:'';
 return payHeading+contexts.map(([id,label])=>`<section class="reviewed-summary-context">${/^(?:Pay|Pay example|Pay benchmark)$/.test(label)&&!summary.education.some(e=>contextKey(e)===id)?'':`<h3>${esc(label)}</h3>`}${entries('pay',id)}${entries('education',id)}</section>`).join('');
}
