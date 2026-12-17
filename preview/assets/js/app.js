import {careerComparison,bindCareerComparison} from './views/career-comparison.js';
import {bindLibrarySearch,suggestCareerRows} from './career-search.js';
import {hosaProfile} from './views/hosa.js';
import {kansasHosa} from '../data/kansas-hosa.js';
import {experiencesPage,newsPage,bindNewsControls,bindOpportunityControls} from './views/exploration-updates.js?v=20261216';
import {sharedList} from './views/shared-list.js';
import {sharedListUrl,exportSavedList,decodeSharedList} from './saved-list.js';
import {favorites,mergeFavorites} from './favorites.js';
import {photoCredits} from './views/photo-credits.js';
import {privacyHelp} from './views/privacy.js';
import {canonicalId,knownFavorite} from './profile-identity.js';
import {canonicalFavorites} from './views/canonical-favorites.js?v=20261217-style';
import {finderRangeSummary,finderRangeText,finderAssessment,sharedFinder,finderEntry,finderResultsMarkup,activeFilterChips} from './views/finder.js?v=20261217-row-emoji';
import {finderState,evaluateFinder,evaluateLibrary,answerFinder,answerAdaptiveFinder,skipFinder,finderQuestions,prioritizeFinder,setFinderFilter,resetFinderFilters,startFinderOver,keepFinderEntry,setFinderSetting} from './finder.js';
import { careers } from '../data/careers.js';
import { assessment, careerMapView, mapResults } from './views/assessment.js?v=preferences-2-1';
import {assessmentState,setAnswer,setExclusion,restoreEntry,resetAssessment} from './assessment.js?v=preferences-2-1';
import { state } from './state.js';
import { $, money } from './dom.js';
import { setCount, clearFavorites, toggleFav as updateFavorite } from './favorites.js';
import { home } from './views/home.js';
import { library, resultMarkup } from './views/library.js';
import { profile } from './views/profile.js';
function showFinderRequirements(){const control=$('finder-maxYears');control?.scrollIntoView({block:'center'});control?.focus({preventScroll:true});}
function finderFilterPanel(){const panel=document.querySelector('.finder-filter-panel');if(panel){finderState.filtersOpen=!panel.open;panel.open=finderState.filtersOpen;}}
function chooseFinderAnswer(id,value){answerFinder(id,value);const saved=document.querySelector('.finder-saved-answer');if(saved)saved.textContent='';finderState.view='shortlist';const next=$('finder-next');if(next)next.disabled=false;const important=$('finder-important');if(important){important.disabled=!value;important.checked=finderState.important.includes(id);}}
function markFinderImportant(id,on){prioritizeFinder(id,on);render();$('priority-'+id)?.focus();}
function skipFinderComfortSection(){for(const q of finderQuestions.filter(q=>q.kind==='comfort'))skipFinder(q.id);route('assessment','importance');}
function skipOptionalFinder(id){skipFinder(id);render();}
function skipFinderQuestion(id){skipFinder(id);}
function openFinderFollowUp(id,step){if(!finderState.followUpsAsked.includes(id))finderState.followUpsAsked.push(id);finderState.activeFollowUp=id;route('assessment','follow-up');}
function chooseAdaptiveFinder(id,value){answerAdaptiveFinder(id,value);const next=$('finder-adaptive-next');if(next)next.disabled=false;}
function declineFinderFollowUps(){finderState.followUpsDeclined=true;refreshFinder();}
// Presentation-only disclosure memory; keep each context independent of filter/answer state.
const filterDisclosureState=new Map();
function rememberFilterDisclosures(){document.querySelectorAll('details[data-filter-disclosure]').forEach(el=>filterDisclosureState.set(el.dataset.filterDisclosure,el.open));}
function restoreFilterDisclosures(){document.querySelectorAll('details[data-filter-disclosure]').forEach(el=>{if(filterDisclosureState.has(el.dataset.filterDisclosure))el.open=filterDisclosureState.get(el.dataset.filterDisclosure);});}
function changeFinderFilter(key,value){setFinderFilter(key,value);render({focusHeading:false});const control=$('finder-'+key);if(control?.getClientRects().length)control.focus({preventScroll:true});else $('finder-count')?.focus({preventScroll:true});}
// When thumbs coincide, pointer direction chooses the movable bound for this drag.
// Native keyboard input keeps its explicit lower/upper handle and clamping behavior.
let finderRangeDrag=null;
function beginFinderRangeDrag(key){const pay=key.endsWith('Pay'),max=pay?300000:20,lo=pay?'minPay':'minYears',hi=pay?'maxPay':'maxYears',low=finderState.filters[lo]??0,high=finderState.filters[hi]??max;finderRangeDrag={target:key,lo,hi,collapsed:low===high?low:null,moving:null};}
function endFinderRangeDrag(){const moving=finderRangeDrag?.moving;finderRangeDrag=null;if(moving)$('finder-'+moving)?.focus({preventScroll:true});}
window.addEventListener('pointerup',endFinderRangeDrag);
window.addEventListener('pointercancel',()=>{finderRangeDrag=null;});
function changeFinderRange(key,value){const drag=finderRangeDrag;if(drag?.target===key&&drag.collapsed!==null){if(!drag.moving&&Number(value)!==drag.collapsed)drag.moving=Number(value)<drag.collapsed?drag.lo:drag.hi;if(drag.moving)key=drag.moving;}if(!['minPay','maxPay','minYears','maxYears'].includes(key))return;const pay=key.endsWith('Pay'),max=pay?300000:20,isMin=key.startsWith('min'),kind=pay?'pay':'years';setFinderFilter(key,(isMin&&Number(value)===0||!isMin&&Number(value)===max)?'':value);const keys=pay?['minPay','maxPay']:['minYears','maxYears'];for(const [i,k] of keys.entries()){const input=$('finder-'+k),text=finderRangeText(k,finderState.filters[k]);if(input){input.value=finderState.filters[k]??(i?max:0);input.setAttribute('aria-valuetext',text);}const output=$('finder-'+k+'-value');if(output)output.textContent=text;}const output=$('finder-range-'+kind+'-value');if(output)output.textContent=finderRangeSummary(kind);const track=$('finder-range-'+kind)?.querySelector('.finder-dual-track');if(track){track.style.setProperty('--low',`${(finderState.filters[keys[0]]??0)/max*100}%`);track.style.setProperty('--high',`${(finderState.filters[keys[1]]??max)/max*100}%`);}refreshFinder({resetScroll:true});}
function clearFinderRange(kind){const keys=kind==='pay'?['minPay','maxPay']:['minYears','maxYears'];changeFinderRange(keys[0],0);changeFinderRange(keys[1],kind==='pay'?300000:20);}
function searchFinder(value){setFinderFilter('query',value);refreshFinder({resetScroll:true});}
function submitLibrarySearch(value){searchFinder(value);const count=$('finder-count');count?.focus({preventScroll:true});count?.scrollIntoView({block:'center',behavior:'instant'});}
function refreshFinder({resetScroll=false}={}){const chips=$('finder-active-filters');if(chips)chips.outerHTML=activeFilterChips();const el=$('finder-results');if(el)el.innerHTML=finderResultsMarkup(state.page==='assessment'?'results':'library');if(resetScroll){const pane=document.querySelector('.compact-main');if(pane)pane.scrollTop=0;}}
function setFinderView(view){finderState.view=view;finderState.page=0;refreshFinder();$('finder-count')?.focus();}
function pageFinder(delta){finderState.page=Math.max(0,finderState.page+delta);refreshFinder();$('finder-count')?.focus();}
function clearFinderFilters(){resetFinderFilters();render();$('finder-count')?.focus();}
function startOverFinder(){startFinderOver();route('assessment','1');}
function selectFinderSetting(id,setting){setFinderSetting(id,setting);refreshFinder();$('finder-count')?.focus();}
function keepFinder(id,key=''){keepFinderEntry(id,key);refreshFinder();$('finder-count')?.focus();}
function prioritizeFinderFromResults(id){prioritizeFinder(id,true);finderState.page=0;refreshFinder();$('finder-count')?.focus();}
function answerInterest(id,value){setAnswer(id,value);const next=$('assessment-next');if(next)next.disabled=false;const control=$('exclusion-control');if(control){control.hidden=value!==-1;const checkbox=$('assessment-exclude');if(checkbox)checkbox.checked=assessmentState.exclusions.includes(checkbox.dataset.attribute);}}
function setAssessmentExclusion(attribute,enabled){setExclusion(attribute,enabled);}
function restoreCareer(id){restoreEntry(id);render();}
function restartAssessment(){resetAssessment();route('assessment','1');}
function refreshCareerMap(focus=false){const el=$('map-results');if(el)el.innerHTML=mapResults();if($('map-path'))$('map-path').value=assessmentState.path;if($('map-search'))$('map-search').value=assessmentState.query;if(focus)$('map-count')?.focus();}
function filterCareerMap(key,value){if(!['query','path'].includes(key))return;assessmentState[key]=value;assessmentState.page=0;refreshCareerMap(key==='path');}
function applyAnswerFilters(){assessmentState.showHidden=false;assessmentState.page=0;render();$('map-count')?.focus();}
function showHiddenCareers(){assessmentState.showHidden=true;assessmentState.page=0;refreshCareerMap(true);}
function resetCareerMap(){Object.assign(assessmentState,{query:'',path:'all',page:0,showHidden:true});refreshCareerMap(true);}
function pageCareerMap(delta){assessmentState.page+=delta;refreshCareerMap(true);}
function toggleFav(id) {
  const activeHandler=document.activeElement?.getAttribute('onclick');
  const persisted=updateFavorite(id);
  render();
  const replacement=activeHandler&&[...document.querySelectorAll('button[onclick]')].find(b=>b.getAttribute('onclick')===activeHandler);
  if(replacement)replacement.focus({preventScroll:true});else if(state.page==='favorites')$('clear-saved-careers')?.focus({preventScroll:true});
  announceFavorites(persisted?'Saved careers updated in this browser.':'Saved careers changed for this visit only. Browser storage could not be updated; previously stored favorites may remain.',!persisted);
}
function announceFavorites(message,failed=false){const status=$('favorites-status');if(status){status.className=failed?'favorites-storage-warning wrap':'sr-only';status.textContent='';requestAnimationFrame(()=>{status.textContent=message;});}}
function clearSavedCareers(){const persisted=clearFavorites();render();$('clear-saved-careers')?.focus();announceFavorites(persisted?'Saved careers cleared from this browser. Answers and filters are unchanged.':'Saved careers cleared for this visit only. Browser storage could not be cleared; previously stored favorites may return. Answers and filters are unchanged.',!persisted);}
function route(page,id){
  state.page=page;
  state.id=id||null;
  state.section='overview';
  render();
  window.scrollTo({
    top:0,behavior:'instant'
  });
  try{
    location.hash=state.page+(state.id?'/'+state.id:'')
  }catch(e){
  }
}
function navActive(){
  document.querySelectorAll('[data-nav]').forEach(x=>{const active=x.dataset.nav===state.page||(state.page==='compare'&&x.dataset.nav==='favorites');x.classList.toggle('current',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});
  setCount()
}
function renderResults(){
  const r=$('results');
  if(r)r.innerHTML=resultMarkup();
  document.querySelectorAll('.rangevalue').forEach((e,i)=>e.textContent=i===0?`${state.yMin}–${state.yMax} years`:`${money(state.sMin)}–${money(state.sMax)}`)
}
function updateRange(which,value){
  state[which]=Number(value);
  if(state.yMin>state.yMax){
    if(which==='yMin')state.yMax=state.yMin;
    else state.yMin=state.yMax
  }if(state.sMin>state.sMax){
    if(which==='sMin')state.sMax=state.sMin;
    else state.sMin=state.sMax
  }for(const k of ['yMin','yMax','sMin','sMax']){
    const input=$({
      yMin:'ymin',yMax:'ymax',sMin:'smin',sMax:'smax'
    }[k]);
    if(input)input.value=state[k]
  }renderResults()
}
function resetFilters(){
  Object.assign(state,{
    query:'',path:'all',yMin:0,yMax:15,sMin:0,sMax:250000,sort:'az'
  });
  render()
}
function render({focusHeading=true}={}){
  rememberFilterDisclosures();
  if(state.page==='profile'){const mapped=canonicalId(state.id);if(mapped){state.page='career-map';state.id=mapped;history.replaceState(null,'','#career-map/'+mapped);}}
  if(state.page==='profile'){
    state.page='library';state.id=null;state.section='overview';
    history.replaceState(null,'','#library');
  }
  const app=$('app');
  app.classList.toggle('inner-editorial',state.page!=='home');
  app.innerHTML=state.page==='compare'?careerComparison():state.page==='kansas-hosa'?hosaProfile(kansasHosa):state.page==='experiences'?experiencesPage():state.page==='news'?newsPage():state.page==='saved-list'?sharedList():state.page==='photo-credits'?photoCredits():state.page==='privacy'?privacyHelp():state.page==='home'?home():state.page==='assessment'?finderAssessment():state.page==='career-map'?finderEntry():state.page==='library'?sharedFinder():state.page==='favorites'?canonicalFavorites():state.page==='profile'?profile():library();
  // Bind the rendered library on both entry routes; profile and other views safely no-op.
  bindLibrarySearch(app,{onSearch:searchFinder,onSubmit:submitLibrarySearch,getSuggestions:query=>suggestCareerRows(evaluateLibrary(finderState.answers,{...finderState.filters,query}),query),onChooseCareer:id=>route('career-map',id)});
  if(state.page==='compare')bindCareerComparison(app,{render});
  if(focusHeading&&state.page==='compare')$('comparison-heading')?.focus();
  if(state.page==='news')bindNewsControls(app);
  if(state.page==='experiences')bindOpportunityControls(app);
  restoreFilterDisclosures();
  navActive();
  if(focusHeading&&state.page==='kansas-hosa')$('hosa-heading')?.focus();
  if(focusHeading&&['experiences','news','kansas-hosa'].includes(state.page))$('updates-heading')?.focus();
  if(focusHeading&&state.page==='saved-list')$('shared-list-heading')?.focus();
  if(focusHeading&&state.page==='privacy')$('privacy-heading')?.focus();
  if(focusHeading&&state.page==='photo-credits'){const target=state.id?document.getElementById('photo-credit-'+state.id):null;(target||document.getElementById('photo-credits-heading'))?.focus();}
  if(focusHeading&&['assessment','career-map','library'].includes(state.page))$('finder-heading')?.focus();
  if(state.page==='library'||state.page==='favorites')renderResults()
}
// Inline template handlers use these explicit entry points; module internals stay private.
Object.assign(window, {
  beginFinderRangeDrag,clearFinderRange,changeFinderRange,selectFinderSetting,finderFilterPanel,showFinderRequirements,skipFinderQuestion,skipFinderComfortSection,skipOptionalFinder,openFinderFollowUp,chooseAdaptiveFinder,declineFinderFollowUps,chooseFinderAnswer,markFinderImportant,changeFinderFilter,searchFinder,setFinderView,pageFinder,clearFinderFilters,startOverFinder,keepFinder,prioritizeFinderFromResults,
  clearSavedCareers, state, route, render, renderResults, updateRange, resetFilters, toggleFav, answerInterest, setAssessmentExclusion, restoreCareer, restartAssessment, filterCareerMap, resetCareerMap, pageCareerMap, showHiddenCareers, applyAnswerFilters
});
const hash=location.hash.replace(/^#/,'').split('/');
if(['home','library','favorites','compare','profile','assessment','career-map','privacy','photo-credits','saved-list','experiences','news','kansas-hosa'].includes(hash[0])){
  state.page=hash[0];
  state.id=hash[1]||null;
  state.section=hash[0]==='career-map'&&/^section-([1-9]|1[0-5])$/.test(hash[2]||'')?hash[2]:'overview'
}render();
window.addEventListener('hashchange',()=>{
  const h=location.hash.replace(/^#/,'').split('/');
  const section=h[0]==='career-map'&&/^section-([1-9]|1[0-5])$/.test(h[2]||'')?h[2]:'overview';
  if(['home','library','favorites','compare','profile','assessment','career-map','privacy','photo-credits','saved-list','experiences','news','kansas-hosa'].includes(h[0])&&(h[0]!==state.page||(h[1]||null)!==state.id||section!==state.section)){
    const sameProfile=h[0]==='career-map'&&state.page===h[0]&&state.id===(h[1]||null);
    state.page=h[0];state.id=h[1]||null;state.section=section;
    render({focusHeading:!sameProfile});
    if(sameProfile){const chooser=document.getElementById('profile-section-select');if(chooser?.getClientRects().length)chooser.focus({preventScroll:true});else document.querySelector('.canonical-active h2')?.focus();}
  }
});
function selectProfileSection(section,keepChooserFocus=false){
 if(!/^section-([1-9]|1[0-5])$/.test(section)||state.page!=='career-map'||!state.id)return;
 state.section=section;location.hash=`career-map/${state.id}/${section}`;
 render({focusHeading:false});
 if(keepChooserFocus)document.getElementById('profile-section-select')?.focus({preventScroll:true});
 else document.querySelector('.canonical-active h2')?.focus();
}
document.getElementById('app').addEventListener('click',event=>{const button=event.target.closest('[data-canonical-section], [data-profile-jump]');if(!button)return;event.preventDefault();selectProfileSection(button.dataset.canonicalSection||button.dataset.profileJump);});
document.getElementById('app').addEventListener('change',event=>{if(event.target.id==='profile-section-select')selectProfileSection(event.target.value,true);});

function currentSavedIds(){return [...new Set(favorites.map(canonicalId).filter(Boolean))];}
async function shareSavedCareers(){
 const ids=currentSavedIds(),hostCheck=$('saved-share-result');if(favorites.some(id=>knownFavorite(id)&&!canonicalId(id))){if(hostCheck)hostCheck.textContent='This list includes legacy titles without a current profile link. Export the readable list, or remove those legacy entries before sharing a link.';return;}if(!ids.length)return;
 const url=sharedListUrl(ids,location.href),host=$('saved-share-result');if(!host)return;
 host.replaceChildren();
 const label=document.createElement('label');label.textContent='Shortlist link';
 const input=document.createElement('input');input.type='text';input.readOnly=true;input.value=url;input.style.width='100%';label.append(input);host.append(label);
 const message=document.createElement('p');host.append(message);
 try{if(!navigator.clipboard?.writeText)throw Error('Unavailable');await navigator.clipboard.writeText(url);message.textContent='Link copied. Anyone with this link can see these career titles.';}
 catch{message.textContent='Copy this link to share these career titles. Your saved careers and answers are unchanged.';input.focus();input.select();}
}
function downloadSavedCareers(){
 const ids=[...new Set(favorites.filter(knownFavorite).map(id=>canonicalId(id)||id))];if(!ids.length)return;
 const blob=new Blob([exportSavedList(ids,location.href)],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='healthcare-saved-careers.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function importSharedCareers(){
 const result=decodeSharedList(state.id||'');if(!result.ok||!result.ids.length)return;
 const persisted=mergeFavorites(result.ids),status=$('shared-list-status');if(status)status.textContent=persisted?'Careers added. Your existing saved careers were kept.':'Careers added for this visit. Browser storage could not be updated.';
}
Object.assign(window,{shareSavedCareers,downloadSavedCareers,importSharedCareers});
