import {canonicalId,knownFavorite,savedTitle} from './profile-identity.js';
import {careerMap} from '../data/career-map.js';
const catalog=new Map(careerMap.map(c=>[c.id,c]));
export function validateSharedIds(ids){
 if(!Array.isArray(ids)||ids.length>catalog.size||ids.some(id=>typeof id!=='string'||!catalog.has(id)))return {ok:false,ids:[],error:'This list contains an unrecognized career or is too long.'};
 return {ok:true,ids:[...new Set(ids)]};
}
export function decodeSharedList(value=''){
 if(value.length>16000)return {ok:false,ids:[],error:'This shared list is too long.'};
 try{return validateSharedIds(value?decodeURIComponent(value).split(','):[]);}catch{return {ok:false,ids:[],error:'This shared link could not be read.'};}
}
export function sharedListUrl(ids,base){
 const result=validateSharedIds(ids);if(!result.ok)throw Error(result.error);
 const url=new URL(base);url.search='';url.hash='saved-list/'+encodeURIComponent(result.ids.join(','));return url.href;
}
export function exportSavedList(ids,base){
 if(!Array.isArray(ids)||ids.length>1000||ids.some(id=>typeof id!=='string'||!knownFavorite(id)))throw Error('This saved list contains an unrecognized title.');
 const normalized=[...new Set(ids.map(id=>canonicalId(id)||id))];
 return ['Healthcare Career Explorer — Saved careers','',...normalized.flatMap(id=>{const canonical=canonicalId(id),c=catalog.get(canonical),u=new URL(base);u.search='';u.hash='career-map/'+canonical;return c?[c.title,c.pathways.join(' · '),u.href,'']:[savedTitle(id),'Legacy saved title; choose a current profile in the career library.',''];}),'Explore careers: '+new URL(base).origin+'/',''].join('\n');
}
