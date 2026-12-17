export const featuredStorageKey='hcl-featured-careers';
// Layout eligibility only: current collage tiles fit within 350 × 360 CSS px.
// 400 px on both axes also covers their 1.045 hover scale. Keep this bound
// aligned with the responsive layout; smaller images remain valid in profiles.
export function fitsFeaturedLayout(photo){
 return Number.isInteger(photo?.width)&&Number.isInteger(photo?.height)&&photo.width>=400&&photo.height>=400;
}
export function randomIndex(bound){
 const cryptoApi=globalThis.crypto;
 if(cryptoApi?.getRandomValues){const a=new Uint32Array(1),limit=2**32-(2**32%bound);do{cryptoApi.getRandomValues(a);}while(a[0]>=limit);return a[0]%bound;}
 return Math.floor(Math.random()*bound);
}
const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v;};
function combinationRank(indices,n){let rank=0,start=0;for(let i=0;i<indices.length;i++){for(let j=start;j<indices[i];j++)rank+=choose(n-j-1,indices.length-i-1);start=indices[i]+1;}return rank;}
function combinationAt(rank,n,k){const out=[];for(let next=0;out.length<k;next++){const count=choose(n-next-1,k-out.length-1);if(rank<count)out.push(next);else rank-=count;}return out;}
export function selectFeaturedCareers(pool,previous=[],pick=randomIndex){
 const unique=[...new Map(pool.map(p=>[p.id,p])).values()],n=unique.length,k=Math.min(3,n);if(!k)return [];
 const prior=Array.isArray(previous)?previous:[],indices=prior.map(id=>unique.findIndex(p=>p.id===id));
 const valid=indices.length===k&&indices.every(i=>i>=0)&&new Set(indices).size===k;
 let selected;
 if(n>k){const total=choose(n,k),excluded=valid?combinationRank([...indices].sort((a,b)=>a-b),n):-1;let rank=pick(total-(valid?1:0));if(excluded>=0&&rank>=excluded)rank++;selected=combinationAt(rank,n,k).map(i=>unique[i]);}
 else selected=unique;
 // At most six permutations: uniformly choose an ordering, excluding the previous
 // ordering when every eligible career fits in the collage.
 const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];
 const orders=permutations(selected).filter(order=>!(n===k&&k>1&&valid&&order.every((p,i)=>p.id===prior[i])));
 return orders[pick(orders.length)];
}
export function featuredForPage(pool,storage,pick=randomIndex){
 let previous=[];try{previous=JSON.parse(storage?.getItem(featuredStorageKey)||'[]');}catch{}
 const selection=selectFeaturedCareers(pool,previous,pick);
 try{storage?.setItem(featuredStorageKey,JSON.stringify(selection.map(p=>p.id)));}catch{}
 return selection;
}
