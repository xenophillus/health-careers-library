import {publishedCareerCount} from '../career-inventory.js';
import {careerMap} from '../../data/career-map.js';
import {profilePhotos} from '../../data/profile-photos.js';
import {heldPhotoIds} from '../../data/photo-review.js';
import {validateProfilePhoto} from '../profile-photo.js';
import {featuredForPage,fitsFeaturedLayout} from '../featured-careers.js';
import {esc} from '../dom.js';

const categoryLabels={diagnosticmedicalsonographer:'Medical imaging',veterinariantechnician:'Animal care',medicallaboratoryscientist:'Laboratory science'};
const eligibleMedia=Object.values(profilePhotos).filter(p=>!heldPhotoIds.has(p.careerId)&&!validateProfilePhoto(p,p.careerId).length&&fitsFeaturedLayout(p)&&careerMap.some(c=>c.id===p.careerId)).map(p=>({...p,id:p.careerId}));
let tabStorage;try{tabStorage=globalThis.sessionStorage;}catch{}
// Preserve the existing three-photo selection and stable in-session navigation.
const featuredSelection=featuredForPage(eligibleMedia,tabStorage);
const arrow='<svg class="home-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
function featuredCareer(item){
 const career=careerMap.find(c=>c.id===item.id),label=categoryLabels[item.id]||career.pathways[0];
 return `<article class="home-career"><a class="home-career-link" href="#career-map/${esc(item.id)}"><div class="home-career-image"><img src="${esc(item.assetPath)}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="eager"></div><div class="home-career-caption"><p>${esc(label)}</p><h3>${esc(career.title)} ${arrow}</h3></div></a></article>`;
}
export function home(){
 return `<div class="home-editorial">
 <div class="wrap">
 <section class="home-intro" aria-labelledby="home-heading">
  <div class="home-intro-copy">
   <p class="home-kicker">Your future in health &amp; science</p>
   <h1 id="home-heading">Explore<br>healthcare <em>careers.</em></h1>
   <p class="home-lede">Read about healthcare careers, including daily work, education and pay.</p>
   <a class="home-button" href="#career-map">Explore ${publishedCareerCount} career profiles <span aria-hidden="true">→</span></a>
  </div>
  <aside class="home-start" aria-labelledby="home-start-heading">
   <h2 id="home-start-heading">Where would you like to start?</h2>
   <a href="#assessment"><span class="home-step" aria-hidden="true">01</span><span><strong>Find my match</strong><small>Explore careers through your interests and preferences.</small></span>${arrow}</a>
   <a href="#favorites"><span class="home-step" aria-hidden="true">02</span><span><strong>Save &amp; compare</strong><small>Build a shortlist. Compare up to three careers side by side.</small></span>${arrow}</a>
   <a href="#news"><span class="home-step" aria-hidden="true">03</span><span><strong>Healthcare news and resources</strong><small>Explore healthcare news, career articles and guides.</small></span>${arrow}</a>
  </aside>
 </section>
 <section class="home-discover" aria-labelledby="home-discover-heading">
  <div class="home-section-heading"><div><p class="home-kicker">A few starting points</p><h2 id="home-discover-heading">Featured healthcare careers</h2></div><a class="home-text-link" href="#career-map">Browse the Career Library <span aria-hidden="true">→</span></a></div>
  <div class="home-careers">${featuredSelection.map(featuredCareer).join('')}</div>
  <p class="home-photo-note"><a href="#photo-credits">Photo credits &amp; context</a></p>
 </section>
 </div>
 <section class="home-compare" aria-labelledby="home-compare-heading">
 <div class="wrap home-compare-inner">
  <div class="home-compare-copy"><h2 id="home-compare-heading">Compare saved careers</h2><p>Save careers that interest you, then compare up to three. Look beyond the title at preparation, pay, daily work and the rewards and challenges of each path.</p><a class="home-button" href="#favorites">Open my saved careers <span aria-hidden="true">→</span></a><p class="home-storage-note">Your favorites are saved in this browser.</p></div>
  <div class="home-compare-guide"><h3>Topics to compare</h3><ul><li><span>Preparation</span><small>Education, training &amp; credentials</small></li><li><span>The work</span><small>Settings, tasks &amp; skills</small></li><li><span>Pay and career growth</span><small>Pay, outlook &amp; career growth</small></li><li><span>The trade-offs</span><small>Rewards, challenges &amp; demands</small></li></ul><a class="home-text-link" href="#compare">Explore the comparison tool <span aria-hidden="true">→</span></a></div>
 </div>
 </section>
 <section class="wrap home-beyond" aria-labelledby="home-beyond-heading">
  <div class="home-section-heading"><div><p class="home-kicker">Keep exploring</p><h2 id="home-beyond-heading">Healthcare news and student opportunities</h2></div></div>
  <div class="home-beyond-grid">
   <article><h3>Healthcare News &amp; Resources</h3><p>Follow developments in healthcare and explore career articles and guides, with source links to help you go further.</p><a class="home-text-link" href="#news">Read news &amp; resources <span aria-hidden="true">→</span></a></article>
   <article><h3>Events and opportunities</h3><p>Find experiences that connect learning with healthcare. Explore events, opportunities and ways to get involved through Kansas HOSA.</p><a class="home-text-link" href="#experiences">Explore opportunities <span aria-hidden="true">→</span></a><a class="home-sub-link" href="#kansas-hosa">Learn about Kansas HOSA ${arrow}</a></article>
  </div>
 </section>
 </div>`;
}
