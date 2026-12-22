import {favorites} from '../favorites.js';
import {esc} from '../dom.js';
import {careerEmoji} from '../career-emoji.js';
import {icon as svgIcon} from '../icons.js';
import {manuscriptMarkup} from '../manuscript.js';
import {canonicalProfileState,loadCanonicalProfile,safeSourceUrl} from '../canonical-profiles.js';
import {reviewedProfileSummaries} from '../../data/reviewed-profile-summaries.js';
import {validateReviewedSummary} from '../reviewed-summary.js';
import {COMPARISON_MAX,comparisonState,comparisonTopics,savedComparisonCareers,reconcileComparison,comparablePay,numericPay,toggleComparison,setComparisonTopic} from '../career-comparison.js';

const money=p=>new Intl.NumberFormat('en-US',{style:'currency',currency:p.currency,minimumFractionDigits:p.unit==='hour'?2:0,maximumFractionDigits:p.unit==='hour'?2:0}).format(p.value);
const profileLink=(id,section)=>`#career-map/${encodeURIComponent(id)}${section?'/section-'+section:''}`;
const refs=urls=>[...new Set(urls)].filter(safeSourceUrl).map((url,i)=>`<a href="${esc(safeSourceUrl(url))}" target="_blank" rel="noopener noreferrer" aria-label="Source ${i+1}: ${esc(new URL(url).hostname)} (opens in a new tab)">${esc(new URL(url).hostname.replace(/^www\./,''))}</a>`).join(' · ');
function summary(id){const s=reviewedProfileSummaries[id];return s&&!validateReviewedSummary(s,id).length?s:null;}
function summaryEntries(id,kind){const value=canonicalProfileState(id);if(value.status!=='ready'||value.profile.sections.find(s=>s.ordinal===(kind==='pay'?9:7))?.held)return '';const s=summary(id);if(!s?.[kind]?.length)return '';
 return s[kind].map(e=>`<div class="compare-fact"><span class="compare-context">${esc(e.contextLabel)}</span><p class="compare-primary-fact">${esc(e.displayText)}</p>${kind==='pay'?`<p class="compare-meta">${esc(e.payType)} · ${esc(e.geography)}${e.referenceDate?' · '+esc(e.referenceDate):' · Date not specified'}</p>`:''}<p>${esc(e.scopeText)}</p><p class="compare-sources">${refs(e.sourceUrls)}</p></div>`).join('');
}
function sourceSection(id,ordinal){
 const value=canonicalProfileState(id);
 if(value.status!=='ready')return `<p class="compare-missing">${value.status==='error'?'This profile could not be loaded. Try reloading the page.':value.status==='missing'?'Profile information is not available.':'Loading profile information…'}</p>`;
 const section=value.profile.sections.find(s=>s.ordinal===ordinal);
 if(!section||section.held||!section.text.trim())return '<p class="compare-missing">This topic is not yet available in the profile.</p>';
 return `<div class="compare-prose">${manuscriptMarkup(section.text)}</div><a class="compare-section-link" href="${profileLink(id,ordinal)}">Full section & sources <span aria-hidden="true">↗</span></a>`;
}
function education(id){return summaryEntries(id,'education')||sourceSection(id,7);}
function pay(id){
 const value=canonicalProfileState(id);if(value.status!=='ready'||value.profile.sections.find(s=>s.ordinal===9)?.held)return sourceSection(id,9);
 const reviewed=summaryEntries(id,'pay');if(reviewed)return reviewed;
 const facts=numericPay(id);return facts.length?facts.map(p=>`<div class="compare-fact"><p class="compare-primary-fact">${esc(money(p))} per ${esc(p.unit)}</p><p>${esc(p.statistic)} · ${esc(p.geography)} · ${esc(p.date)}</p><p>${esc(p.occupation)}</p><p class="compare-sources">${refs([p.source])}</p></div>`).join(''):'<p class="compare-missing">No directly comparable pay figure is available. See the profile’s salary section for context.</p>';
}
function careerLabel(c,index){return `<span class="compare-color compare-color-${index}" aria-hidden="true"></span><span>${esc(c.title)}</span>`;}
function row(title,icon,selected,body,description=''){
 return `<section class="compare-topic-section"><h2><span class="compare-topic-icon" aria-hidden="true">${svgIcon(icon)}</span>${esc(title)}</h2>${description?`<p class="compare-row-note">${esc(description)}</p>`:''}<div class="compare-grid" style="--compare-count:${selected.length}">${selected.map((c,i)=>`<article class="compare-detail compare-accent-${i}"><h3 class="compare-career-label">${careerLabel(c,i)}</h3>${body(c.id)}</article>`).join('')}</div></section>`;
}
function salaryVisual(selected){
 const cohort=comparablePay(selected.filter(c=>{const value=canonicalProfileState(c.id);return value.status==='ready'&&!value.profile.sections.find(s=>s.ordinal===9)?.held;}).map(c=>c.id));
 if(!cohort.length)return `<section class="compare-chart"><h2><span aria-hidden="true">↗</span> Pay at a glance</h2><p>These careers do not share a comparable pay benchmark in the library. Use <button type="button" class="compare-text-button" data-compare-topic="pay">Pay & outlook</button> to see available figures with their dates and context.</p></section>`;
 const max=Math.max(...cohort.map(p=>p.value)),sample=cohort[0],unit=sample.unit==='year'?'Annual':'Hourly';
 return `<section class="compare-chart"><div class="compare-chart-heading"><div><h2>${unit} median pay</h2><p>${esc(sample.geography)} · ${esc(sample.date)} · ${esc(sample.currency)} · same scale, starting at zero</p></div><span class="compare-benchmark">Published benchmark</span></div><ul class="compare-bars" aria-label="${unit} median pay comparison">${selected.map((c,i)=>{const p=cohort.find(p=>p.id===c.id);return `<li><div class="compare-bar-label">${careerLabel(c,i)}<strong>${p?esc(money(p))+' / '+esc(p.unit):'Not comparable'}</strong></div>${p?`<div class="compare-bar-track" aria-hidden="true"><span class="compare-bar compare-bar-${i}" style="width:${(p.value/max*100).toFixed(2)}%"></span></div><p class="compare-sources">${refs([p.source])}</p>`:'<p class="compare-missing">No matching median for this year, location and pay period.</p>'}</li>`;}).join('')}</ul><p class="compare-chart-note">A median is the middle of reported earnings, not starting pay or a promised salary. Employer examples, broader occupational groups and unlike pay periods are not charted.</p></section>`;
}
export function comparisonPanel(){
 const selected=comparisonState.ids.map(id=>savedComparisonCareers(favorites).find(c=>c.id===id)).filter(Boolean);
 if(selected.length<2)return `<div class="compare-empty"><span class="empty-icon" aria-hidden="true">${svgIcon('grid',28)}</span><h2>Choose ${2-selected.length} more career${selected.length?'':'s'} to compare</h2><p>Select two or three favorites above. Your saved list stays unchanged.</p></div>`;
 if(selected.some(c=>canonicalProfileState(c.id).status==='idle'))return '<div class="compare-empty" role="status"><h2>Loading career details…</h2><p>Your selected careers are being prepared for comparison.</p></div>';
 const topic=comparisonTopics.find(t=>t.id===comparisonState.topic)||comparisonTopics[0];
 if(topic.id==='overview')return salaryVisual(selected)+row('Education routes','cap',selected,education,'Compare the route and prerequisites, not just a degree name. Program length is not inferred.')+row('Benefits & challenges','sun',selected,id=>sourceSection(id,11),'Career rewards and trade-offs. Employer benefits such as insurance and paid leave vary by job.');
 if(topic.id==='education')return row('Education & training','cap',selected,id=>education(id)+`<details class="compare-more"><summary>Read education details</summary>${sourceSection(id,7)}</details>`);
 if(topic.id==='pay')return salaryVisual(selected)+row('Pay figures & outlook','↗',selected,id=>pay(id)+`<details class="compare-more"><summary>Read salary & outlook details</summary>${sourceSection(id,9)}</details>`,'Read the type, date, geography and occupation with each figure. Employer ranges are examples, not national medians.');
 if(topic.id==='work')return row('Daily responsibilities','◷',selected,id=>sourceSection(id,2))+row('Work setting & schedule','◷',selected,id=>sourceSection(id,4));
 return row(topic.label,topic.icon,selected,id=>sourceSection(id,topic.section),topic.id==='rewards'?'Career rewards and trade-offs. Employer benefits vary by job.':'');
}
export function careerComparison(){
 reconcileComparison(favorites,{initialize:true});
 const saved=savedComparisonCareers(favorites),eligible=saved.filter(c=>c.canonical),count=comparisonState.ids.length;
 return `<div class="wrap career-comparison"><div class="compare-heading"><div><a class="compare-back" href="#favorites">← Your saved careers</a><p class="eyebrow">Explore the differences</p><h1 id="comparison-heading" tabindex="-1">Compare your careers</h1><p class="subhead">Put two or three favorites side by side. Find the work, preparation and trade-offs that matter to you.</p></div><button type="button" class="btn secondary compare-print" data-compare-print>Print comparison</button></div>
 <section class="compare-picker" aria-labelledby="compare-picker-heading"><div class="compare-picker-heading"><h2 id="compare-picker-heading">Choose from your favorites</h2><strong id="compare-selection-count">${count} of ${COMPARISON_MAX} selected</strong></div><p id="compare-selection-help">Compare up to three at a time so the details stay readable. Removing a career here keeps it in Favorites.</p>${eligible.length?`<div class="compare-choices">${eligible.map(c=>{const selected=comparisonState.ids.includes(c.id),disabled=!selected&&count>=COMPARISON_MAX;return `<label class="compare-choice ${selected?'is-selected':''} ${disabled?'is-unavailable':''}"><input type="checkbox" data-compare-id="${esc(c.id)}" ${selected?'checked':''} ${disabled?'disabled':''} aria-describedby="compare-selection-help"><span aria-hidden="true">${careerEmoji(c.career)}</span><span>${esc(c.title)}</span></label>`;}).join('')}</div>`:'<p>No current careers saved yet. Open a career profile and choose “Add to Favorites.”</p>'}${saved.some(c=>!c.canonical)?'<p class="compare-missing">Some legacy favorites do not have an exact current profile match. They remain saved, but cannot be compared.</p>':''}<div class="compare-picker-actions"><a class="compare-link" href="#library">Find more careers →</a>${count>=COMPARISON_MAX?'<span>Uncheck one to choose a different career.</span>':''}</div></section>
 <div class="compare-status sr-only" id="compare-status" role="status" aria-live="polite"></div>
 ${count>=2?`<nav class="compare-topics" aria-label="Comparison topics">${comparisonTopics.map(t=>`<button type="button" data-compare-topic="${t.id}" aria-pressed="${comparisonState.topic===t.id}" aria-controls="comparison-panel"><span aria-hidden="true">${svgIcon(t.icon,16)}</span>${esc(t.label)}</button>`).join('')}</nav>`:''}
 <div id="comparison-panel" aria-busy="false">${comparisonPanel()}</div>
 <p class="compare-source-note">Details reflect the library’s current draft profiles and their cited sources; this comparison does not add a new fact-check. A missing figure means the information is unavailable for this comparison, not that the career has no opportunities. No scores or “best career” ranking are assigned.</p></div>`;
}
export function bindCareerComparison(host,{render}={}){
 if(!host.querySelector('.career-comparison'))return;
 const update=(focus,announcement)=>{render({focusHeading:false});host.querySelector(focus)?.focus({preventScroll:true});const status=host.querySelector('#compare-status');if(status)status.textContent=announcement;};
 host.querySelectorAll('[data-compare-id]').forEach(input=>input.addEventListener('change',()=>{const id=input.dataset.compareId;toggleComparison(id,favorites);update(`[data-compare-id="${id}"]`,`${comparisonState.ids.length} of ${COMPARISON_MAX} careers selected.`);}));
 host.querySelectorAll('[data-compare-topic]').forEach(button=>button.addEventListener('click',()=>{setComparisonTopic(button.dataset.compareTopic);update(`.compare-topics [data-compare-topic="${button.dataset.compareTopic}"]`,`${comparisonTopics.find(t=>t.id===comparisonState.topic).label} comparison shown.`);}));
 host.querySelector('[data-compare-print]')?.addEventListener('click',()=>window.print());
 // Update only the content panel when fetches settle. Do not steal keyboard focus,
 // re-open a dismissed comparison, or replace a newer selection/navigation.
 const ids=[...comparisonState.ids],panel=host.querySelector('#comparison-panel');
 const pending=ids.filter(id=>canonicalProfileState(id).status==='idle');
 if(pending.length){panel?.setAttribute('aria-busy','true');Promise.all(pending.map(loadCanonicalProfile)).then(()=>{if(!panel?.isConnected||ids.join('|')!==comparisonState.ids.join('|'))return;panel.innerHTML=comparisonPanel();panel.setAttribute('aria-busy','false');const status=host.querySelector('#compare-status');if(status)status.textContent='Career details loaded.';const button=panel.querySelector('[data-compare-topic]');button?.addEventListener('click',()=>{setComparisonTopic(button.dataset.compareTopic);update(`.compare-topics [data-compare-topic="${button.dataset.compareTopic}"]`,'Pay and outlook comparison shown.');});});}
}
