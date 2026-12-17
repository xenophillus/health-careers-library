import {profilePhotos} from '../../data/profile-photos.js';
import {careerMap} from '../../data/career-map.js';
import {esc} from '../dom.js';
import {validateProfilePhoto} from '../profile-photo.js';
import {heldPhotoIds} from '../../data/photo-review.js';

export function photoCreditEntries(registry=profilePhotos){
 const groups=new Map();
 for(const p of Object.values(registry)){
  if(heldPhotoIds.has(p.careerId)||validateProfilePhoto(p,p.careerId).length)continue;
  let entry=groups.get(p.assetPath);
  if(!entry){entry={...p,profiles:[],attributions:[]};groups.set(p.assetPath,entry);}
  entry.profiles.push(p.careerId);
  const attribution=Object.fromEntries(['credit','sourceTitle','sourceUrl','licenseLabel','licenseUrl','modifications','requiredNotice'].filter(k=>p[k]!==undefined).map(k=>[k,p[k]]));
  if(!entry.attributions.some(a=>JSON.stringify(a)===JSON.stringify(attribution)))entry.attributions.push(attribution);
 }
 return [...groups.values()];
}
export function photoCredits(){
 const entries=photoCreditEntries(),notices=[...new Set(entries.map(p=>p.requiredNotice?.text).filter(Boolean))];
 const titles=new Map(careerMap.map(c=>[c.id,c.title]));
 return `<article class="wrap photo-credits"><h1 id="photo-credits-heading" tabindex="-1">Photo Credits</h1>
 <div class="photo-credit-list">${entries.map(p=>`<section class="photo-credit-entry" id="photo-credit-${esc(p.assetId)}" tabindex="-1"><h2>${esc(p.sourceTitle)}</h2>${p.attributions.map((a,i)=>`<p>${i?`${esc(a.sourceTitle)} · `:''}Photo: ${esc(a.credit)} · <a href="${esc(a.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source</a> · <a href="${esc(a.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(a.licenseLabel)}</a>${a.modifications?` · ${esc(a.modifications)}`:''}</p>`).join('')}<p>Featured in: ${p.profiles.map(id=>`<a href="#career-map/${esc(id)}">${esc(titles.get(id)||id)}</a>`).join(', ')}${p.requiredNotice?` · <a href="#photo-credits/notice-${notices.indexOf(p.requiredNotice.text)+1}">Image notice</a>`:''}</p></section>`).join('')}</div>
 ${notices.length?`<section class="photo-credit-notices"><h2>Military imagery</h2>${notices.map((text,i)=>`<p id="photo-credit-notice-${i+1}" tabindex="-1">${esc(text)}</p>`).join('')}</section>`:''}<section class="photo-credit-archive"><h2>Earlier homepage image</h2><p>Medical_Laboratory_Scientist_US_NIH.jpg · Photo: National Institutes of Health · <a href="https://commons.wikimedia.org/wiki/File:Medical_Laboratory_Scientist_US_NIH.jpg" target="_blank" rel="noopener noreferrer">Source</a></p></section></article>`;
}
