/* V8 — accessible menu and consent-based map loading. External form submissions suspended. */
(function(){
'use strict';
const nav=document.getElementById('nav'),btn=document.querySelector('.navbtn'),year=document.getElementById('year');
if(year)year.textContent=String(new Date().getFullYear());
function setOpen(open){if(!nav||!btn)return;nav.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',String(open));}
if(nav&&btn){
btn.addEventListener('click',()=>setOpen(!nav.classList.contains('is-open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){setOpen(false);btn.focus();}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
document.addEventListener('click',e=>{if(!btn.contains(e.target)&&!nav.contains(e.target))setOpen(false);});
}
document.querySelectorAll('.v8-map-load').forEach(button=>{button.addEventListener('click',()=>{
const wrap=button.closest('.v8-map');if(!wrap||wrap.querySelector('iframe'))return;
const src=wrap.dataset.mapSrc;if(!src||!src.startsWith('https://maps.google.com/maps?'))return;
const frame=document.createElement('iframe');frame.title=wrap.dataset.mapTitle||'Google Maps';frame.width='100%';frame.height='260';frame.referrerPolicy='no-referrer';frame.allowFullscreen=true;frame.src=src;wrap.appendChild(frame);button.disabled=true;frame.tabIndex=0;frame.focus();
});});
})();
