// Kind words: shows only rows Chelsea approved in her sheet. The section stays hidden when there are none.
(function(){
var box=document.getElementById('kind-words');if(!box||!window.fetch)return;
var U='https://docs.google.com/spreadsheets/d/e/2PACX-1vRYKDuT-Kf_Jzos4P90fGApcsSyB4sLZz_uvlwAMJMKcZveZxiTb15mhoXt5kfqYbw1zcVRLUjTsYuA/pub?gid=777&single=true&output=csv';
function csv(t){var r=[],w=[],c='',q=false,i,h;for(i=0;i<t.length;i++){h=t[i];if(q){if(h=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=h}else if(h=='"')q=true;else if(h==','){w.push(c);c=''}else if(h=='\n'){w.push(c);r.push(w);w=[];c=''}else if(h!='\r')c+=h}w.push(c);r.push(w);return r}
function el(n,k,t){var e=document.createElement(n);if(k)e.className=k;if(t)e.textContent=t;return e}
fetch(U).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
var rows=csv(t).filter(function(r){return (r[0]||'').trim()}).reverse().slice(0,6);if(!rows.length)return;
var g=box.querySelector('.kw');rows.forEach(function(r){
var f=el('figure','kwc');if(/^[\w-]{15,}$/.test((r[3]||'').trim())){var m=el('img');m.alt='';m.loading='lazy';m.width=84;m.height=84;m.referrerPolicy='no-referrer';m.onerror=function(){m.remove()};m.src='https://lh3.googleusercontent.com/d/'+r[3].trim()+'=w240';f.appendChild(m)}
f.appendChild(el('blockquote','',r[0].trim()));var c=el('figcaption');if((r[1]||'').trim())c.appendChild(el('b','',r[1].trim()));c.appendChild(el('span','',(r[2]||'').trim()));f.appendChild(c);g.appendChild(f)});
box.hidden=false}).catch(function(){})})();
