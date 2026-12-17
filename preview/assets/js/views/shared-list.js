import {decodeSharedList} from '../saved-list.js';
import {savedTitle} from '../profile-identity.js';
import {esc} from '../dom.js';
import {state} from '../state.js';
export function sharedList(){
 const result=decodeSharedList(state.id||'');
 return `<article class="wrap canonical-profile"><h1 tabindex="-1" id="shared-list-heading">Shared careers</h1>${!result.ok?`<p role="alert">${esc(result.error)}</p>`:result.ids.length?`<p>Review this list before adding it to your saved careers. Adding merges the lists and keeps your existing saved careers.</p><ul>${result.ids.map(id=>`<li><a href="#career-map/${id}">${esc(savedTitle(id))}</a></li>`).join('')}</ul><button class="btn" onclick="importSharedCareers()">Add these to saved careers</button>`:'<p>This shared list is empty.</p>'}<p id="shared-list-status" role="status" aria-live="polite"></p><p><a href="#favorites">Your saved careers</a> · <a href="#library">Explore all careers</a></p></article>`;
}
