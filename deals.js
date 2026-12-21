(function(){
var list=document.getElementById('deals'),cnt=document.getElementById('dcount'),upd=document.getElementById('dupd');
var q=document.getElementById('dq'),cat=document.getElementById('dcat'),fr=document.getElementById('dfree');
var all=[];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(d){var t=new Date(d+'T12:00:00');return isNaN(t)?d:t.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function safe(u){return /^https:\/\//.test(u||'')?u:'#'}
function live(d){var today=new Date().toISOString().slice(0,10);return !d.expires||d.expires>=today}
var launch='';function isNew(d){if(!d.added||!launch||d.added<=launch)return false;return (Date.now()-new Date(d.added+'T12:00:00').getTime())<30*864e5}
function render(){
 var t=(q.value||'').toLowerCase(),c=cat.value,f=fr.checked;
 var rows=all.filter(function(d){return live(d)&&(!c||d.category===c)&&(!f||d.free)&&(!t||(d.name+' '+d.offer+' '+d.how+' '+d.category+' '+(d.where||'')).toLowerCase().indexOf(t)>-1)});
 cnt.textContent=rows.length+(rows.length===1?' offer':' offers');
 list.innerHTML=rows.map(function(d){var seas=d.seasonal?'<p class="seas">'+esc(d.seasonal)+'</p>':'';var src=d.src?esc(d.src):'';var official=!d.src&&!d.seasonal;return '<article class="deal'+(d.seasonal?' seasonal':'')+'"><span class="cat">'+esc(d.category)+'</span><h3>'+esc(d.name)+(d.free?'<span class="tagfree">Free</span>':'')+(isNew(d)?'<span class="tagnew">New</span>':'')+'</h3><p class="offer">'+esc(d.offer)+'</p>'+seas+'<p>'+esc(d.how)+'</p><p class="meta">'+(d.where?esc(d.where)+' &middot; ':'')+'Checked '+esc(fmt(d.verified))+(src?' &middot; '+src:'')+'</p><p class="go"><a href="'+esc(safe(d.url))+'" rel="noopener" target="_blank">'+(official?'Go to the official page':'See the source')+'</a></p></article>'}).join('')||'<p>No offers match. Try clearing a filter.</p>';
}
fetch('deals.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
 launch=j.launch||'';all=(j.deals||[]).slice().sort(function(a,b){return (a.seasonal?1:0)-(b.seasonal?1:0)});var cs={};all.forEach(function(d){cs[d.category]=1});
 Object.keys(cs).sort().forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k;cat.appendChild(o)});
 if(j.lastChecked)upd.textContent='Last full check: '+fmt(j.lastChecked)+'.';
 [q,cat,fr].forEach(function(e){e.addEventListener('input',render)});render();
}).catch(function(){list.innerHTML='<p>The list could not load right now. Please refresh, or email chelsea@capableschools.com.</p>'});
})();