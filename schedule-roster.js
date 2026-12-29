window.Sched=(()=>{const GT='(?:pre-? ?k(?:indergarten)?|preschool|nursery|p\\.?k\\.?|tk)(?:[ -]?[345](?![\\d]))?(?: ?year.?olds?)?|kinder(?:garten)?|(?:grade|gr\\.?) ?\\d{1,2}|\\d{1,2}(?:st|nd|rd|th)(?: grades?)?|\\bk\\b|\\b\\d{1,2}\\b';
const gradeNo=t=>{t=String(t||'').toLowerCase().trim();if(/^(pre|nurs|p\.?k|tk)/.test(t))return/3/.test(t)?-2:-1;if(/^k/.test(t))return 0;const w=['first','second','third','fourth','fifth','sixth','seventh','eighth'].findIndex(x=>t.startsWith(x));if(w>=0)return w+1;const m=t.match(/\d{1,2}/);return m?+m[0]:null};
return{GT,gradeNo}})();
// Reads a pasted staff list, one person per line, into grades, ancillaries and support staff.
(function(root){
const S=root.Sched||(typeof require!='undefined'?require('./solver.js'):null),{gradeNo,GT}=S;
const label=n=>n==-2?'Pre-K 3':n==-1?'Pre-K':n==0?'Kindergarten':'Grade '+n;
const ORD={first:'1st',second:'2nd',third:'3rd',fourth:'4th',fifth:'5th',sixth:'6th',seventh:'7th',eighth:'8th'};
const ANC=[['PE',/\bp\.? ?e\.?(?![a-z])|phys(ical)?\.? ?ed(ucation)?|\bgym\b|\bcoach\b/i],['Library',/librar(y|ian)|media (center|specialist)/i],['Music',/\bmusic\b|\bchoir\b|\bband\b/i],['Art',/\barts?\b(?! ?&| and crafts)/i],['STEM',/\bste(a)?m\b(?: lab)?/i],['Computer',/\bcomputers?(?: lab)?\b|\btechnology\b|\btech\b/i],['Spanish',/\bspanish\b/i],['French',/\bfrench\b/i],['Religion',/\breligion\b|\bbible\b/i],['Drama',/\bdrama\b|\btheat(er|re)\b/i],['Dance',/\bdance\b/i],['Agriculture',/\bagriculture\b|\bag\b/i]];
const AIDE=/\b(?:teacher'?s? )?(?:aides?|paras?|para-?professionals?|para-?educators?|teach(?:er|ing) assistants?|assistant teachers?|t\.?a\.?)\b(?!\w)/i,SUP=/\b(?:interventionists?|intervention|inclusion|sped|special ed(?:ucation)?|resource|floaters?|support(?: staff)?|title i|reading specialist|math specialist|tutors?|permanent sub(?:stitute)?|speech(?: therapist)?)\b/i,OFF=/\b(?:assistant principal|vice principal|principal|head of school|director|secretary|receptionist|office(?: manager)?|bookkeeper|nurse|counselor|social worker|custodians?|janitor|maintenance|cafeteria(?: \w+)?|cook|bus driver|bus|registrar)\b/i,GS=/kinder|pre-? ?k\b|\bpk\b|\b\d{1,2}(?:st|nd|rd|th)\b|\bgr(?:ade)?\.? ?\d|(?:^|[\t,:] ?)k(?= ?(?:$|[\t,]))|(?:^|[\t, ])[1-8][a-d]?(?= ?[\t,])/i;
const COL=/\b(?:name|teacher|teachers|staff|position|job|role|grade|class size|students|enrollment|room)\b/i;
function parse(text){const P=[],left=[],off=[],G={},kids={},seen={};let head=null;
 const lines=String(text||'').replace(/\r/g,'').split('\n').map(l=>l.replace(/[•●▪*]/g,' ').replace(/^\s*\d{1,2}[.)]\s+/,'').trim()).filter(Boolean);
 for(const raw of lines){let l=raw.replace(/\b(first|second|third|fourth|fifth|sixth|seventh|eighth)\b/gi,(m)=>ORD[m.toLowerCase()]).replace(/\s+[–—-]\s+|\t|\|/g,' , ');
  if(/^(name|teacher|staff)\b/i.test(l)&&(l.match(/,/g)||[]).length&&l.split(',').every(x=>COL.test(x)||!x.trim())){continue}
  if(/^(specials?|ancillar(y|ies)|encore|electives|support staff|support|office|administration|admin|other staff|staff)\s*:?$/i.test(l)){head=null;continue}
  const get=re=>{const m=l.match(re);if(!m)return null;l=l.replace(m[0],' , ');return m[0]};
  let size=null;const sm=l.match(/\b(\d{1,2}) ?(?:students?|kids|children|scholars|enrolled)\b/i)||l.match(/(?:class size|size|students|enrollment)[: ]+(\d{1,2})\b/i);if(sm){size=+sm[1];l=l.replace(sm[0],' , ')}
  l=l.replace(/\b(?:room|rm\.?) ?#? ?\w*\d\w*/ig,' , ');const om=l.match(OFF),isOff=om&&!(/^(cook|bus|director)$/i.test(om[0])&&GS.test(raw)),aide=!isOff&&get(AIDE);const jobs=[];if(!isOff||aide)for(const[n,re]of ANC){const m=l.match(re);if(m&&!(n=='Art'&&/language arts/i.test(l))&&!(GS.test(raw)&&!/\bk ?(?:-|to) ?\d/i.test(raw)&&new RegExp('[A-Z][\\w.]+ '+m[0]+'\\s*(?:$|[,\\t])').test(raw))){jobs.push(n);l=l.replace(m[0],' , ')}}
  l=l.replace(/\b(?:language arts|ela|math|science|social studies|reading|homeroom|combo|combination|teachers?|classroom|self.?contained)\b/ig,' , ');
  const sup=!isOff&&!jobs.length&&get(SUP);let gs=[];if(!isOff){const strong=new RegExp('(?:pre-? ?k(?:indergarten)?|preschool|nursery|p\\.?k\\.?|\\btk\\b)(?:[ -]?[345](?!\\d))?(?: ?year.?olds?)?|kinder(?:garten)?|(?:grades?|gr\\.?) ?\\d{1,2}|\\b\\d{1,2}(?:st|nd|rd|th)\\b(?: grades?)?|(?:^|[ ,:])k(?=$|[ ,:/-])|(?:^|[ ,])[1-8](?:[ -]?[a-d])(?=$|[ ,:])','ig');gs=[...new Set([...l.matchAll(strong)].map(m=>gradeNo(m[0].replace(/^[ ,:]+/,''))))].filter(x=>x!=null&&x<=12);l=l.replace(strong,' , ')}
  const nums=[...l.matchAll(/\b(\d{1,2})\b/g)].map(m=>+m[1]);if(size==null&&nums.length){const k=nums.filter(x=>x>8);if(gs.length||head!=null){if(k.length)size=k[0];else if(!gs.length&&nums.length==1&&nums[0]<=8&&0)gs=[nums[0]]}else if(nums[0]>=1&&nums[0]<=8){gs=[nums[0]];size=nums.slice(1).find(x=>x>3)??null}l=l.replace(/\b\d{1,2}\b/g,' , ')}
  const cl=l.replace(/[()\[\]:;/&]/g,' , ').replace(/\b(?:and|grade|grades|class|section|full.?time|part.?time|all day)\b/ig,' , ').split(',').map(x=>x.replace(/\s+/g,' ').replace(/^[-.\s]+|[-\s]+$/g,'').trim()).filter(x=>/[a-z]{2}/i.test(x));
  if(isOff&&!jobs.length&&!gs.length){off.push(raw);continue}
  const role=jobs.length?'anc':sup?'sup':null;
  if(!cl.length){if(gs.length==1&&!aide&&!role){head=gs[0];if(size)kids[head]=Math.max(kids[head]||0,size);if(gs.length)G[head]=G[head]||0;continue}if(!gs.length&&!role&&!aide){left.push(raw);continue}}
  let names=cl;const colon=/^[^:,]*:/.test(raw)&&(gs.length||role||aide);if(!colon){if(cl.length==2&&!/ /.test(cl[0].replace(/^(mr|mrs|ms|miss|dr|coach)\.? /i,''))&&!/ /.test(cl[1])&&(cl[0]+', '+cl[1]).length&&new RegExp(cl[0].replace(/\W/g,'.')+'\\s*,\\s*'+cl[1].replace(/\W/g,'.'),'i').test(raw))names=[cl[1]+' '+cl[0]];else if(cl.length>1&&!gs.length&&!role&&head!=null)names=cl;else names=cl.slice(0,1)}
  if(!names.length)names=[''];const g=gs.length?gs[0]:head;
  if(!role&&!aide&&g==null){left.push(raw);continue}
  for(const n of names){if(role=='anc')P.push({n,anc:jobs});else if(aide)P.push(g!=null?{n,aide:g}:{n,sup:1});else if(role=='sup')P.push({n,sup:1});else{P.push({n,g});G[g]=(G[g]||0)+1;if(size)kids[g]=Math.max(kids[g]||0,size)}}
  if(gs.length>1&&!aide&&!role)left.push(raw+' (listed with '+gs.map(label).join(' and ')+'; I used '+label(gs[0])+')')}
 for(const p of P)if(p.aide!=null)G[p.aide]=G[p.aide]||0;
 return{people:P,grades:Object.keys(G).map(Number).sort((a,b)=>a-b),kids,off,left,label}}
// Puts the roster into a setup. Keeps the day, subjects, spaces and rules that are already there.
function apply(c,r){const old=c.grades||[],gid={},sid={};c.grades=r.grades.map((n,i)=>{const nm=r.label(n),was=old.find(g=>gradeNo(g.n)===n&&g.n)||{};const g={n:nm,s:1,names:'',ls:0,ll:30,rs:0,rl:n<=5?30:0,band:'',xn:'',xs:0,xl:0,dep:false,mins:{},ps:0,...was,kids:r.kids[n]??was.kids??'',id:'g_'+i,age:n==-2?'3':n==-1?'4':''};gid[n]=g.id;return g});
 const names=[...new Set(r.people.flatMap(p=>p.anc||[]))],os=c.specials||[];c.specials=(names.length?names:[]).map((n,i)=>{const was=os.find(x=>x.n.toLowerCase()==n.toLowerCase());sid[n]='s_'+i;return{f:n=='PE'?0:1,c:1,m:45,tg:n=='PE',mx:false,...(was||{}),n,id:'s_'+i}});
 c.staff=r.people.map(p=>({n:p.n,j:p.anc?sid[p.anc[0]]:p.aide!=null?'a'+gid[p.aide]:p.sup?'h':gid[p.g],j2:p.anc&&p.anc[1]?sid[p.anc[1]]:''}));return c}
function sum(r){const o=[];for(const g of r.grades){const t=r.people.filter(p=>p.g===g).length,a=r.people.filter(p=>p.aide===g).length;o.push(`${r.label(g)}: ${t} class${t==1?'':'es'}${r.kids[g]?', largest '+r.kids[g]:''}${a?`, ${a} aide${a==1?'':'s'}`:''}`)}const n=r.people.filter(p=>p.sup).length,an=[...new Set(r.people.flatMap(p=>p.anc||[]))];if(an.length)o.push('Ancillaries: '+an.join(', '));if(n)o.push('Support staff: '+n);return o}
root.Roster={parse,apply,sum,label};if(typeof module!='undefined')module.exports=root.Roster;
})(typeof window!='undefined'?window:globalThis);
