(function(){
var els=document.querySelectorAll('[data-latest]');if(!els.length)return;
var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fd(d){var p=d.split('-');return +p[2]+' '+M[+p[1]-1]+' '+p[0]}
fetch('/assets/latest/latest.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(L){
L.sort(function(a,b){return a.date<b.date?1:-1});
els.forEach(function(el){var n=+el.dataset.latest||L.length,full=el.dataset.full==='1';
el.innerHTML=L.slice(0,n).map(function(e){var img=/^https?:|^\//.test(e.img)?e.img:'/assets/latest/'+e.img;
return '<article class="lt"><a class="lt-img" href="'+esc(e.ig)+'" target="_blank" rel="noopener"><img src="'+esc(img)+'" alt="'+esc(e.title)+'" loading="lazy"></a><div class="lt-b"><span class="lt-m"><b>'+esc(e.tag)+'</b> &middot; <time datetime="'+e.date+'">'+fd(e.date)+'</time></span><h3>'+esc(e.title)+'</h3>'+(full?'<p>'+esc(e.text)+'</p>':'')+'<a class="lt-ig" href="'+esc(e.ig)+'" target="_blank" rel="noopener">Watch on Instagram →</a></div></article>'}).join('')})
}).catch(function(){})})();
