import {experiences,healthcareNews,healthcareArticles,healthcareNewsSources} from '../../data/exploration-updates.js?v=20261216';
import {eventState,validateUpdate,validateNewsSource,selectNews,selectArticles,opportunityGroups,groupOpportunities,opportunityAvailability,selectOpportunities} from '../exploration-updates.js';
import {careerMap} from '../../data/career-map.js';
import {esc} from '../dom.js';
const ids=careerMap.map(c=>c.id);
const careers=item=>item.careerIds.length?`<p>Explore related careers: ${item.careerIds.map(id=>`<a href="#career-map/${id}">${esc(careerMap.find(c=>c.id===id).title)}</a>`).join(' · ')}</p>`:item.relatedCareerNames?.length?`<p>Career connections: ${item.relatedCareerNames.map(esc).join(' · ')}</p>`:'';
const source=item=>`<p><a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.sourceLabel)}</a> · <span class="hcx-nowrap">Checked ${esc(item.checkedAt)}</span></p>`;
const date=(value,zone)=>{if(!value)return 'Not listed';try{return new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:zone||'UTC'}).format(new Date(value))+' ('+(zone||'UTC')+')';}catch{return value;}};

const opportunityFilters={format:'',type:'',availability:'current'};
const validOpportunities=()=>experiences.filter(e=>!validateUpdate(e,'event',ids).length);
const opportunityCard=(e,now)=>`<article class="map-card opportunity-card" aria-labelledby="opportunity-${esc(e.id)}">
 <p class="news-topics">${esc(e.type)} · ${esc(e.region)}</p><h3 id="opportunity-${esc(e.id)}">${esc(e.title)}</h3>
 <p>${esc(e.summary)}</p>
 <h4>What you could do &amp; learn</h4><ul>${e.learn.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <p>${esc(e.participation)}</p>
 <details class="news-explore"><summary>Connect this experience to careers</summary><p>${esc(e.careerContext)}</p>${careers(e)}<p class="news-context">Career links offer educational context for your exploration.</p></details>
 <p class="opportunity-closing">${esc(e.organizerTiming)}</p>
 ${eventState(e,now)==='past'?'<p>This dated event has ended. Visit the organizer for its next program.</p>':opportunityAvailability(e,now)==='closed'&&!/registration closed/i.test(e.participation)?'<p>Registration for this dated event has closed. Already registered? Follow your chapter or provider’s attendance instructions.</p>':''}
 <p><a class="opportunity-cta" href="${esc(e.nextStepUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.ctaLabel)} (opens in a new tab)</a></p>${source(e)}${e.id.startsWith('kansas-hosa-')?'<p><a href="https://www.kansashosa.org/calendars" target="_blank" rel="noopener noreferrer">Check the official HOSA calendar</a></p>':''}
 </article>`;
export function opportunityResults(filters=opportunityFilters,now=Date.now()){
 const items=selectOpportunities(validOpportunities(),filters,now);
 const html=groupOpportunities(items,now).map(({key,label,items:group})=>`<section class="opportunity-group" aria-labelledby="opportunity-group-${key}"><h2 id="opportunity-group-${key}">${esc(label)} <span class="opportunity-group-count">${group.length}</span></h2>${key==='soon'?'<p>Upcoming events and deadlines, with the nearest dates first.</p>':''}<div class="opportunity-grid">${group.map(e=>opportunityCard(e,now)).join('')}</div></section>`).join('');
 return {count:items.length,html:html||'<section class="news-empty"><h2>No opportunities match these filters</h2><p>Try another format or type, or use Reset opportunity filters above.</p></section>'};
}
export function experiencesPage(){
 const result=opportunityResults(),types=[...new Set(validOpportunities().map(e=>e.type))].sort();
 const options=(xs,value)=>xs.map(([id,label])=>`<option value="${esc(id)}"${value===id?' selected':''}>${esc(label)}</option>`).join('');
 return `<article class="wrap canonical-profile opportunities-page"><h1 id="updates-heading" tabindex="-1">Events and opportunities</h1><p class="news-intro">Find healthcare activities and experiences for students.</p><p>Watch a career video, plan a summer experience, or ask about observing a professional. Each listing explains what you could learn and what to do next.</p>
 <section class="news-filter-panel" aria-label="Filter opportunities"><label for="opportunity-format">Format<select id="opportunity-format">${options([['','All formats'],['virtual','Virtual / online'],['in-person','In person']],opportunityFilters.format)}</select></label>
 <label for="opportunity-type">Experience type<select id="opportunity-type">${options([['','All types'],...types.map(t=>[t,t])],opportunityFilters.type)}</select></label>
 <label for="opportunity-availability">Availability<select id="opportunity-availability">${options([['current','Current listings'],...Object.entries(opportunityGroups),['all','All, including closed / past']],opportunityFilters.availability)}</select></label><button type="button" id="opportunity-reset">Reset opportunity filters</button></section>
 <p id="opportunity-count" role="status" aria-live="polite" aria-atomic="true">${result.count} of ${validOpportunities().length} opportunities</p><p class="news-context">Explore at your own pace or plan an experience with your school. Official links and source-check dates accompany each listing.</p><div id="opportunity-results">${result.html}</div>
 <section class="opportunity-next"><h2>Plan an activity with your school</h2><p>Talk through a listing with a counselor, teacher or parent. For chapter activities and leadership opportunities, explore <a href="#kansas-hosa">Kansas HOSA</a>.</p><a href="#library">Explore the career library</a></section></article>`;
}
export function bindOpportunityControls(root=document){
 const format=root.querySelector('#opportunity-format'),type=root.querySelector('#opportunity-type'),availability=root.querySelector('#opportunity-availability'),reset=root.querySelector('#opportunity-reset');if(!format||!type||!availability||!reset)return;
 const update=()=>{Object.assign(opportunityFilters,{format:format.value,type:type.value,availability:availability.value});const result=opportunityResults();root.querySelector('#opportunity-results').innerHTML=result.html;root.querySelector('#opportunity-count').textContent=`${result.count} of ${validOpportunities().length} opportunities`;};
 for(const el of [format,type,availability])el.addEventListener('change',update);reset.addEventListener('click',()=>{format.value='';type.value='';availability.value='current';update();format.focus();});
}
export function newsSourceCards(records=healthcareNewsSources){
 const seen=new Set(),sources=records.filter(item=>{if(validateNewsSource(item).length||seen.has(item.id))return false;seen.add(item.id);return true;});
 if(!sources.length)return '';
 return `<section class="news-source-directory" aria-labelledby="news-sources-heading"><h2 id="news-sources-heading">Explore more healthcare news</h2><p>Browse these established sources for more reporting and research updates.</p>${sources.map(item=>`<article class="map-card news-source-card"><h3><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a></h3>${item.type?`<p>${esc(item.type)}${item.note?` · ${esc(item.note)}`:''}</p>`:''}<p>${esc(item.description)}</p><p>Link checked ${esc(item.checkedAt)}</p></article>`).join('')}</section>`;
}

const newsFilters={collection:'news',topic:'',query:''};
const collections={
 news:{title:'Latest News',noun:'stories',intro:'Dated healthcare and science reports, newest first. Each story shows its publication date and source-check date.'},
 articles:{title:'Career Articles & Guides',noun:'articles and guides',intro:'Career features, profiles and reference guides to return to beyond the news cycle. Publication dates and edition years provide context; rankings and other details can change.'}
};
const validReadings=collection=>(collection==='articles'?healthcareArticles:healthcareNews).filter(e=>!validateUpdate(e,collection==='articles'?'article':'news',ids).length);
const readings=(collection,filters={})=>(collection==='articles'?selectArticles:selectNews)(validReadings(collection),filters);
const story=(e,featured=false)=>`<article class="map-card news-story${featured?' news-featured':''}" aria-labelledby="story-${esc(e.id)}">
 ${featured?'<p class="news-eyebrow">Featured story · Start here</p>':''}
 <p class="news-topics">${e.topics.map(esc).join(' · ')}</p>
 <h3 id="story-${esc(e.id)}" class="news-story-title">${esc(e.title)}</h3>
 <p>${e.publishedAt?`Published <time datetime="${esc(e.publishedAt)}">${esc(e.publishedAt)}</time> · `:e.editionYear?`${esc(e.editionYear)} edition · `:''}${esc(e.sourceLabel)}</p>
 <p class="news-evidence">${esc(e.evidenceStage)}</p><p>${esc(e.summary)}</p>
 <h4>Why it matters</h4><p>${esc(e.whyItMatters)}</p>
 <h4>Related careers</h4><p>${esc(e.careerConnection)}</p>${careers(e)}
 <p class="news-context">Career connections are educational context, not a list of the reporting’s participants.</p>
 <details class="news-explore"><summary>Questions and activities</summary><p><strong>Discuss:</strong> ${esc(e.studentQuestion)}</p><p><strong>Try:</strong> ${esc(e.activity)}</p></details>
 <p><a href="${esc(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read the original article: ${esc(e.sourceLabel)} (opens in a new tab)</a></p><p class="news-checked">Source checked ${esc(e.checkedAt)}</p>
 </article>`;
export function newsResults(filters=newsFilters){
 const collection=filters.collection==='articles'?'articles':'news',items=readings(collection,filters),featured=collection==='news'?items.find(e=>e.featured):null;
 return {count:items.length,total:readings(collection).length,collection,html:items.length?`${featured?story(featured,true):''}<div class="news-story-grid">${items.filter(e=>e!==featured).map(e=>story(e)).join('')}</div>`:'<section class="news-empty"><h3>No items match these filters</h3><p>Try another topic or clear your search using Reset filters above.</p></section>'};
}
const topicOptions=()=>`<option value="">All topics</option>${[...new Set(readings(newsFilters.collection).flatMap(e=>e.topics))].sort().map(t=>`<option${newsFilters.topic===t?' selected':''} value="${esc(t)}">${esc(t)}</option>`).join('')}`;
const readingCount=result=>`${result.count} of ${result.total} ${collections[result.collection].noun}`;
export function newsPage(){
 const results=newsResults(),collection=collections[results.collection];
 return `<article class="wrap canonical-profile news-page"><h1 id="updates-heading" tabindex="-1">Healthcare News &amp; Resources</h1><p class="news-intro">Read healthcare and science news, with links to related careers.</p><p>Read recent developments or choose articles and guides for a deeper look at healthcare work.</p>
 <div class="news-collections" role="group" aria-label="Choose a reading section">${Object.entries(collections).map(([key,value])=>`<button type="button" data-news-collection="${key}" aria-pressed="${key===newsFilters.collection}" aria-controls="news-reading-section">${esc(value.title)}</button>`).join('')}</div>
 <section id="news-reading-section" aria-labelledby="news-section-heading"><h2 id="news-section-heading">${esc(collection.title)}</h2><p id="news-section-description">${esc(collection.intro)}</p>
 <section class="news-filter-panel" aria-label="Filter this reading section"><label for="news-topic">Topic<select id="news-topic">${topicOptions()}</select></label><label for="news-search">Search this section<input id="news-search" type="search" maxlength="200" value="${esc(newsFilters.query)}" placeholder="Try technology or careers"></label><button id="news-reset" type="button">Reset filters</button></section>
 <p id="news-count" role="status" aria-live="polite" aria-atomic="true">${readingCount(results)}</p><div id="news-results">${results.html}</div></section>
 ${newsSourceCards()}<a href="#library">Explore careers</a></article>`;
}
export function bindNewsControls(root=document){
 const topic=root.querySelector('#news-topic'),search=root.querySelector('#news-search'),reset=root.querySelector('#news-reset'),buttons=[...root.querySelectorAll('[data-news-collection]')];if(!topic||!search||!reset)return;
 const update=()=>{newsFilters.topic=topic.value;newsFilters.query=search.value;const result=newsResults();root.querySelector('#news-results').innerHTML=result.html;root.querySelector('#news-count').textContent=readingCount(result);};
 topic.addEventListener('change',update);search.addEventListener('input',update);reset.addEventListener('click',()=>{topic.value='';search.value='';update();search.focus();});
 buttons.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.newsCollection;if(key===newsFilters.collection||!Object.hasOwn(collections,key))return;
  Object.assign(newsFilters,{collection:key,topic:'',query:''});topic.innerHTML=topicOptions();topic.value='';search.value='';
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  root.querySelector('#news-section-heading').textContent=collections[key].title;root.querySelector('#news-section-description').textContent=collections[key].intro;update();
 }));
}
