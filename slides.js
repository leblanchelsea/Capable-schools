(function(){
var sec=document.getElementById('slides'),box=document.getElementById('slidebox'),cap=document.getElementById('slidecap');
function ok(u){return /^[A-Za-z0-9_\-\/.]+$/.test(u||'')&&u.indexOf('..')<0}
fetch('photos.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
 var p=(j.photos||[]).filter(function(x){return ok(x.src)});if(!p.length)return;
 p.forEach(function(x){var f=document.createElement('figure'),i=document.createElement('img');i.src=x.src;i.alt=x.alt||'';i.loading='lazy';f.appendChild(i);f.dataset.cap=x.caption||'';box.appendChild(f)});
 sec.hidden=false;
 function idx(){return Math.round(box.scrollLeft/box.clientWidth)}
 function upd(){var f=box.children[Math.min(idx(),box.children.length-1)];cap.textContent=f?f.dataset.cap:''}
 function go(n){var k=Math.max(0,Math.min(box.children.length-1,n));box.scrollTo({left:k*box.clientWidth,behavior:'smooth'})}
 document.getElementById('slideprev').addEventListener('click',function(){go(idx()-1)});
 document.getElementById('slidenext').addEventListener('click',function(){go(idx()+1)});
 box.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(idx()+1);if(e.key==='ArrowLeft')go(idx()-1)});
 box.addEventListener('scroll',upd);upd();
}).catch(function(){});
})();