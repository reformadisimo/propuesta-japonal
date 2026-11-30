/* Momento de "hecho": sello 受 y petalos suaves, una sola vez, al mostrarse el resumen. */
(function(){
var css='.rc-sello{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 10px;border-radius:14px;background:#b3262a;color:#fff;font:700 38px/1 "Noto Serif JP","Hiragino Mincho ProN",serif;transform:rotate(-4deg);box-shadow:0 8px 18px rgba(179,38,42,.3)}.rc-pt{position:fixed;top:-30px;z-index:200;pointer-events:none;color:#f4a9bf;opacity:0;font-family:"Noto Serif JP",serif}@keyframes rcs{from{transform:rotate(-16deg) scale(1.8);opacity:0}to{transform:rotate(-4deg) scale(1);opacity:1}}@keyframes rcc{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}10%{opacity:.9}100%{transform:translate3d(var(--dx),105vh,0) rotate(var(--rot));opacity:.6}}@media(prefers-reduced-motion:no-preference){.rc-sello{animation:rcs .7s cubic-bezier(.2,1.4,.4,1) both}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var hecho=false;
function lluvia(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(var i=0;i<14;i++){var p=document.createElement('span');p.className='rc-pt';p.setAttribute('aria-hidden','true');p.textContent=i%3?'❀':'桜';p.style.cssText='left:'+(Math.random()*100)+'vw;font-size:'+(14+Math.random()*14)+'px;--dx:'+((Math.random()*140)-70)+'px;--rot:'+((Math.random()*500)-250)+'deg;animation:rcc '+(5+Math.random()*4)+'s linear '+(Math.random()*1.5)+'s 1 forwards';document.body.appendChild(p);setTimeout(function(n){return function(){n.remove()}}(p),11000)}}
function celebrar(caja){if(hecho)return;hecho=true;var s=document.createElement('div');s.className='rc-sello';s.setAttribute('aria-hidden','true');s.textContent='受';caja.insertBefore(s,caja.firstChild);lluvia();try{window.dataLayer&&window.dataLayer.push({event:'recibido_visto',demo:true})}catch(e){}}
function ver(){var r=document.getElementById('res'),m=document.getElementById('modal');
 if(r){new MutationObserver(function(){if(!r.hidden)celebrar(r)}).observe(r,{attributes:true,attributeFilter:['hidden']})}
 if(m){new MutationObserver(function(){if(m.classList.contains('on'))celebrar(m.querySelector('.mb')||m)}).observe(m,{attributes:true,attributeFilter:['class']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ver);else ver();
})();
