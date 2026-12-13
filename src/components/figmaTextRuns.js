import catalog from '../figmaTypography.json';
const normalize=text=>text.replace(/\s+/gu,' ').trim();
const records=catalog.map(node=>{
 const chars=[],styles=[];let space=false;
 for(const run of node.runs)for(const char of run.text){
  if(/\s/u.test(char)){if(chars.length&&!space){chars.push(' ');styles.push(run);}space=true;}
  else{chars.push(char);styles.push(run);space=false;}
 }
 if(chars.at(-1)===' '){chars.pop();styles.pop();}
 return {...node,text:chars.join(''),styles};
});
const cache=new Map();
function signature(style){return JSON.stringify([style.weight,style.color,style.family,style.gradient]);}
// Only apply a fragment match when all matching layers agree. Ambiguous copy
// stays under its explicit component styling instead of borrowing another use.
export function textRuns(text,mobile){
 const cacheKey=String(mobile)+text;if(cache.has(cacheKey))return cache.get(cacheKey);
 const needle=normalize(text);if(!needle)return null;
 const fallbackNeedle=needle.replace(/(^|[^\p{L}])КП(?=[^\p{L}]|$)/gu,'$1ЖК');
 let matchNeedle=needle;
 let candidates=records.filter(n=>n.mobile===mobile&&n.text.includes(matchNeedle));
 if(!candidates.length&&mobile)candidates=records.filter(n=>!n.mobile&&n.text.includes(matchNeedle));
 if(!candidates.length&&fallbackNeedle!==needle){
  matchNeedle=fallbackNeedle;
  candidates=records.filter(n=>n.mobile===mobile&&n.text.includes(matchNeedle));
  if(!candidates.length&&mobile)candidates=records.filter(n=>!n.mobile&&n.text.includes(matchNeedle));
 }
 const exact=candidates.filter(n=>n.text===matchNeedle);if(exact.length)candidates=exact;
 const options=candidates.map(n=>{const offset=n.text.indexOf(matchNeedle);return n.styles.slice(offset,offset+matchNeedle.length);});
 if(!options.length||options.some(s=>s.map(signature).join('|')!==options[0].map(signature).join('|'))){cache.set(cacheKey,null);return null;}
 const matched=options[0];let cursor=0,inSpace=true;const result=[];
 for(const char of text){
  if(/\s/u.test(char)){if(!inSpace&&cursor<needle.length){cursor++;inSpace=true;}}
  else{inSpace=false;}
  const style=matched[Math.min(cursor,matched.length-1)];
  const last=result.at(-1);if(last&&signature(last.style)===signature(style))last.text+=char;else result.push({text:char,style});
  if(!/\s/u.test(char))cursor++;
 }
 // Resolve ranges by canonical index; whitespace never changes the original copy.
 cache.set(cacheKey,result);return result;
}
