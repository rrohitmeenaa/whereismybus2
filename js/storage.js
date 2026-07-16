const get=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const set=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
export const getFavorites=()=>get('wimb-favorites');
export function toggleFavorite(type,id){const key=`${type}:${id}`,items=getFavorites(),next=items.includes(key)?items.filter(x=>x!==key):[...items,key];set('wimb-favorites',next);return next.includes(key)}
export const isFavorite=(type,id)=>getFavorites().includes(`${type}:${id}`);
export const getRecent=()=>get('wimb-recent');
export function addRecent(term){if(!term?.trim())return;set('wimb-recent',[term.trim(),...getRecent().filter(x=>x.toLowerCase()!==term.trim().toLowerCase())].slice(0,10))}
export const getTheme=()=>localStorage.getItem('wimb-theme')||'light';
export const setTheme=t=>localStorage.setItem('wimb-theme',t);
