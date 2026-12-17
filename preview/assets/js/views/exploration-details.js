import {esc} from '../dom.js';
import {safeSourceUrl} from '../canonical-profiles.js';
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const basisLabel=p=>p.scopeKind==='broader-occupation'?'Broader occupation':p.scopeKind==='related-occupation'?'Related occupation':p.scopeKind==='related-employer-role'?'Related-role example':p.sourceType==='employer-example'?'Employer example':p.sourceType==='survey-mean'?'Survey average':p.statistic==='median'?'U.S. median':p.label;
const sources=urls=>[...new Set(urls||[])].filter(safeSourceUrl).map((url,i)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Source ${i+1}</a>`).join(' · ');
export function schoolingYears(y){
 if(!y||y.bound==='unknown'||y.min==null&&y.max==null)return '';
 if(y.min===0&&y.max===0)return 'Workplace training';
 if(y.bound==='lower-bound')return `At least ${y.min} known schooling years; additional program duration unspecified`;
 if(y.bound==='upper-bound')return `${y.maxExclusive?'Less than':'Up to'} ${y.max} ${y.max===1?'year':'years'} after high school`;
 if(y.min==null||y.max==null)return '';
 return `Approximately ${y.min===y.max?y.min:y.min+'–'+y.max} ${y.max===1?'year':'years'} after high school`;
}
export function explorationDetails(record){
 return (record?.contexts||[]).map(c=>`<section class="exploration-context"><h4>${esc(c.label)}</h4>${(c.pay||[]).map(p=>{
 const a=p.annualComparison,comparison=p.comparisonEligible&&a?.basis==='hourly-40x52'?`<p>Full-time comparison (40 hours/week × 52): ${money(a.min)}${a.max!=null&&a.max!==a.min?'–'+money(a.max):a.bound==='lower-bound'?'+':''}</p>`:'';
 return `<p><strong>${esc(basisLabel(p))}</strong>: ${esc(p.displayText)}</p>${comparison}${p.actualSchedule?`<p>${esc(p.actualSchedule)}</p>`:''}<p>${[p.geography,p.referencePeriod?.value].filter(Boolean).map(esc).join(' · ')} ${sources(p.sourceUrls)}</p>`;
 }).join('')}${(c.schooling||[]).map(r=>`<p><strong>${esc(r.years?.min===0&&r.years?.max===0?'Workplace training':r.label)}</strong></p>${schoolingYears(r.years)&&!(r.years?.min===0&&r.years?.max===0)?`<p>${esc(schoolingYears(r.years))}</p>`:''}${r.excluded?.length?`<p>Separate from schooling years:</p><ul>${r.excluded.map(e=>`<li>${esc(e.label)}${e.reason?': '+esc(e.reason):''}</li>`).join('')}</ul>`:''}${r.requiredPreparation?.length?`<ul>${r.requiredPreparation.map(p=>`<li>${esc(p.label)}${p.amount!=null?' · '+esc(String(p.amount))+' '+esc(p.unit||''):''}</li>`).join('')}</ul>`:''}<p>${sources(r.sourceUrls)}</p>`).join('')}</section>`).join('');
}
