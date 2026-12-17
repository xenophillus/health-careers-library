import {esc} from './dom.js';
import {safeSourceUrl} from './canonical-profiles.js';
import {profilePhotos} from '../data/profile-photos.js';
import {heldPhotoIds,heldPhotoEmoji} from '../data/photo-review.js';

export function validateProfilePhoto(photo,profileId){
 const errors=[];
 if(!photo||photo.careerId!==profileId)return ['Photo profile identity mismatch'];
 if(!/^assets\/images\/profiles\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(photo.assetPath||''))errors.push('Local profile image required');
 for(const key of ['width','height'])if(!Number.isSafeInteger(photo[key])||photo[key]<=0)errors.push('Positive image dimensions required');
 for(const key of ['alt','caption','credit','sourceTitle','licenseLabel'])if(typeof photo[key]!=='string'||!photo[key].trim())errors.push(`${key} required`);
 for(const key of ['sourceUrl','licenseUrl'])if(!safeSourceUrl(photo[key]))errors.push(`${key} must be HTTPS`);
 if(!['image/jpeg','image/png','image/webp'].includes(photo.mimeType))errors.push('Image MIME type required');
 if(photo.requiredNotice&&(typeof photo.requiredNotice.text!=='string'||!photo.requiredNotice.text.trim()))errors.push('Notice text required');
 return errors;
}

export function profilePhotoMarkup(profileId,registry=profilePhotos){
 if(heldPhotoIds.has(profileId))return `<figure class="profile-photo profile-emblem" aria-hidden="true"><span class="profile-emblem-mark">${heldPhotoEmoji[profileId]}</span></figure>`;
 const p=registry[profileId];if(validateProfilePhoto(p,profileId).length)return '';

 return `<figure class="profile-photo"><img src="${esc(p.assetPath)}" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}" decoding="async"><figcaption>${esc(p.caption)} <a class="profile-photo-credit-link" href="#photo-credits/${esc(p.assetId||p.careerId)}">Photo credits</a></figcaption></figure>`;
}
