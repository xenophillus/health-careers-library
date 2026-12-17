import {canonicalId,knownFavorite} from './profile-identity.js';
import { $ } from './dom.js';
export let favorites=[];
try{
  favorites=JSON.parse(localStorage.getItem('hcl-favorites')||'[]');
  if(!Array.isArray(favorites))favorites=[];
  favorites=[...new Set(favorites.filter(id=>typeof id==='string'))]
}catch(e){
}
export function saveFav(){
  let persisted=true;
  try{
    localStorage.setItem('hcl-favorites',JSON.stringify(favorites))
  }catch(e){
    persisted=false;
  }setCount();return persisted
}export function setCount(){
  const x=$('favCount');
  if(x)x.textContent=new Set(favorites.filter(knownFavorite).map(id=>canonicalId(id)||id)).size
}export function toggleFav(id){
  if(!knownFavorite(id))return;
  const target=canonicalId(id)||id,match=x=>(canonicalId(x)||x)===target;
  favorites=favorites.some(match)?favorites.filter(x=>!match(x)):[...favorites,id];
  return saveFav()
}
export function clearFavorites(){
 favorites=[];
 let persisted=true;
 try{localStorage.removeItem('hcl-favorites')}catch(e){persisted=false}
 setCount();return persisted;
}
export const isFavorite=id=>favorites.some(x=>(canonicalId(x)||x)===(canonicalId(id)||id));
export function mergeFavorites(ids){
 const normalized=ids.map(canonicalId);
 if(normalized.some(id=>!id))return false;
 for(const id of normalized)if(!isFavorite(id))favorites.push(id);
 return saveFav();
}
