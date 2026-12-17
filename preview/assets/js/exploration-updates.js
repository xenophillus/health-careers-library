const safeUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
export function validateNewsSource(item){
 const errors=[];
 for(const key of ['id','title','description'])if(typeof item?.[key]!=='string'||!item[key].trim())errors.push(key);
 if(!safeUrl(item?.url))errors.push('url');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(item?.checkedAt||''))errors.push('checkedAt');
 return errors;
}
export function validateUpdate(item,kind,knownIds){
 const errors=[];
 for(const k of ['id','title','summary','sourceLabel','checkedAt'])if(typeof item[k]!=='string'||!item[k].trim())errors.push(k);
 if(!safeUrl(item.sourceUrl))errors.push('sourceUrl');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(item.checkedAt||''))errors.push('checkedAt');
 if(!Array.isArray(item.careerIds)||item.careerIds.some(id=>!knownIds.includes(id)))errors.push('careerIds');
 if(kind==='news'&&(!item.publishedAt||!Number.isFinite(Date.parse(item.publishedAt))))errors.push('publishedAt');
 if(kind==='article'&&item.publishedAt&&!Number.isFinite(Date.parse(item.publishedAt)))errors.push('publishedAt');
 if(kind==='news'||kind==='article'){
  for(const key of ['evidenceStage','whyItMatters','careerConnection','studentQuestion','activity'])if(typeof item[key]!=='string'||!item[key].trim())errors.push(key);
  if(!Array.isArray(item.topics)||!item.topics.length||item.topics.some(t=>typeof t!=='string'||!t.trim()))errors.push('topics');
 }
 if(kind==='event'){
  if(item.nextStepUrl&&!safeUrl(item.nextStepUrl))errors.push('nextStepUrl');
  for(const k of ['endDate','expiresAfterDate','deadlineDate'])if(item[k]&&!/^\d{4}-\d{2}-\d{2}$/.test(item[k]))errors.push(k);
  for(const k of ['startAt','endAt','deadlineAt'])if(item[k]!=null&&(!/T.*(?:Z|[+-]\d\d:\d\d)$/.test(item[k])||!Number.isFinite(Date.parse(item[k]))))errors.push(k);
  if(item.startAt&&item.endAt&&Date.parse(item.endAt)<Date.parse(item.startAt))errors.push('dateOrder');
  if(item.startAt&&!item.endAt)errors.push('endAt');
 }
 return errors;
}
export function eventState(item,now=Date.now()){
 // Date-only events have no invented timezone: retire after the date has ended everywhere (UTC−12).
 const lastDate=item.endDate||item.expiresAfterDate;
 if(lastDate&&Date.parse(lastDate+'T12:00:00Z')+86400000<=now)return 'past';
 if(item.endAt&&Date.parse(item.endAt)<=now)return 'past';
 if(item.deadlineDate&&Date.parse(item.deadlineDate+'T12:00:00Z')+86400000<=now)return 'closed';
 if(item.deadlineAt&&Date.parse(item.deadlineAt)<now)return 'closed';
 if(!item.startAt)return 'ongoing';
 return Date.parse(item.startAt)>now?'upcoming':'in-progress';
}

// Curated metadata only: no requests or prose-derived career classification.
const matchesReadingFilters=(item,{topic='',query=''}={})=>{
 const term=query.trim().toLocaleLowerCase();
 return (!topic||item.topics?.includes(topic))&&(!term||[item.title,item.summary,item.whyItMatters,item.careerConnection,...(item.topics||[])].join(' ').toLocaleLowerCase().includes(term));
};
export function selectArticles(records,filters={},now=Date.now()){
 return records.filter(item=>!item.publishedAt||(Number.isFinite(Date.parse(item.publishedAt))&&Date.parse(item.publishedAt)<=now)).filter(item=>matchesReadingFilters(item,filters));
}
export function selectNews(records,{topic='',query=''}={},now=Date.now()){
 return records.filter(item=>Number.isFinite(Date.parse(item.publishedAt))&&Date.parse(item.publishedAt)<=now)
 .filter(item=>matchesReadingFilters(item,{topic,query}))
 .sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)||a.id.localeCompare(b.id));
}

export const opportunityGroups={
 'open':'Applications open',
 'check':'Check with your school',
 'watchlist':'Plan ahead',
 'on-demand':'Explore on demand',
 'closed':'Closed / past'
};
export function opportunityAvailability(item,now=Date.now()){
 if(['past','closed'].includes(eventState(item,now)))return 'closed';
 // A date or application URL alone does not establish open student registration.
 if(item.availability==='open')return item.registrationVerified===true?'open':'watchlist';
 return Object.hasOwn(opportunityGroups,item.availability)?item.availability:'watchlist';
}
export function selectOpportunities(records,{format='',type='',availability='current'}={},now=Date.now()){
 return records.filter(e=>(!format||e.formatKey===format)&&(!type||e.type===type)).filter(e=>{
  const value=opportunityAvailability(e,now);return availability==='all'||(availability==='current'?value!=='closed':value===availability);
 });
}

// Presentation only: retain the established availability filters and expiry rules.
// Date-only values are ordered at UTC noon, without asserting an organizer timezone.
export function opportunityActionDate(item,now=Date.now()){
 const availability=opportunityAvailability(item,now);
 if(availability==='closed'||availability==='on-demand')return null;
 const dates=[item.deadlineAt?Date.parse(item.deadlineAt):item.deadlineDate?Date.parse(item.deadlineDate+'T12:00:00Z'):NaN,
  item.startAt?Date.parse(item.startAt):item.endDate?Date.parse(item.endDate+'T12:00:00Z'):NaN];
 if(eventState(item,now)==='in-progress')dates.push(now);
 // Keep date-only deadlines/events visible through their existing expiry grace period.
 if(item.deadlineDate&&!item.deadlineAt&&Date.parse(item.deadlineDate+'T12:00:00Z')<now)dates.push(now);
 if(item.endDate&&!item.startAt&&Date.parse(item.endDate+'T12:00:00Z')<now)dates.push(now);
 const upcoming=dates.filter(value=>Number.isFinite(value)&&value>=now);
 return upcoming.length?Math.min(...upcoming):null;
}
export function groupOpportunities(items,now=Date.now()){
 const horizon=now+30*86400000;
 const soon=items.map(item=>({item,date:opportunityActionDate(item,now)}))
  .filter(({date})=>date!==null&&date<=horizon)
  .sort((a,b)=>a.date-b.date||a.item.id.localeCompare(b.item.id)).map(({item})=>item);
 const promoted=new Set(soon);
 return [{key:'soon',label:'Coming up in the next 30 days',items:soon},
  ...Object.entries(opportunityGroups).map(([key,label])=>({key,label,items:items.filter(item=>!promoted.has(item)&&opportunityAvailability(item,now)===key)}))]
  .filter(group=>group.items.length);
}
