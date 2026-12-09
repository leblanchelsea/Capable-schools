(function(){
  var ids=[1,2,3,4,5],LOW=0.25,HIGH=0.5,WEEKS=36;
  function fmt(n){var r=Math.round(n*2)/2;return (r%1===0)?String(r):r.toFixed(1)}
  function upd(){
    var t=0;
    ids.forEach(function(i){var v=parseFloat(document.getElementById('q'+i).value)||0;t+=v;document.getElementById('o'+i).textContent=fmt(v)+' hrs/wk'});
    var big=document.getElementById('big'),yr=document.getElementById('yr'),fill=document.getElementById('fill');
    if(t<=0){big.textContent='Slide to start';yr.textContent='Add the hours your office spends each week.';fill.style.width='0';return}
    var lo=t*LOW,hi=t*HIGH;
    big.textContent=fmt(lo)+' to '+fmt(hi)+' hrs a week';
    yr.textContent='About '+Math.round(lo*WEEKS)+' to '+Math.round(hi*WEEKS)+' hours over a school year, out of '+fmt(t)+' hours a week now.';
    fill.style.width=Math.min(100,HIGH*100)+'%';
  }
  ids.forEach(function(i){document.getElementById('q'+i).addEventListener('input',upd)});
  upd();
})();