import {usNews2026,usNews2026Ranks} from '../data/usnews-rankings.js';
import {esc} from './dom.js';
import {safeSourceUrl} from './canonical-profiles.js';

// Only explicitly verified career IDs receive a ranking; do not inherit ranks
// through search aliases, related careers, specialties, or occupational groups.
export function usNewsRankingMarkup(careerId){
  const entry=Object.hasOwn(usNews2026Ranks,careerId)?usNews2026Ranks[careerId]:null;
  const url=safeSourceUrl(usNews2026.sourceUrl);
  if(!entry||!Number.isInteger(entry.rank)||entry.rank<1||entry.rank>100||!entry.title||!url)return '';
  return `<p class="career-ranking"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">U.S. News &amp; World Report ranked ${esc(entry.title)} No. ${entry.rank} in its ${esc(usNews2026.year)} 100 Best Jobs list.</a></p>`;
}

export function usNewsLibraryMarkup(){
  const url=safeSourceUrl(usNews2026.sourceUrl);
  return url?`<p class="library-ranking-resource">Explore national career rankings in <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">U.S. News &amp; World Report’s ${esc(usNews2026.year)} 100 Best Jobs list</a>.</p>`:'';
}
