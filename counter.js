/* kareem-portfolio: anonymous visit counter.
   Counts each device once a day. No cookies, no personal data, no reading data.
   The site works normally if the counter service is down or blocked. */
(()=>{
'use strict';
if(window.__kpVC)return;window.__kpVC=true;
if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true)return;
var API='https://abacus.jasoncameron.dev',NS='kareememad01',KEY='portfolio-visits',LS='kp.vc.v1';
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function render(n){
  var f=document.querySelector('footer .wrap')||document.querySelector('footer');
  if(!f||document.getElementById('kp-vc'))return;
  var box=document.createElement('div');box.id='kp-vc';
  box.style.cssText='margin-top:16px;display:flex;flex-direction:column;align-items:center;gap:7px';
  if(window.innerWidth<=700)box.style.paddingBottom='150px';
  var chip=document.createElement('span');
  chip.style.cssText='display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border-radius:999px;background:rgba(214,168,79,.08);border:1px solid rgba(214,168,79,.28);color:var(--gold2,#f1d38b);font-size:.85rem;font-weight:700';
  chip.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var num=document.createElement('span');num.textContent=n.toLocaleString('en-US')+' زيارة';
  chip.appendChild(num);
  var note=document.createElement('span');
  note.style.cssText='font-size:.72rem;color:var(--mut,#9aa3b0);opacity:.85';
  note.textContent='عدّاد مجهول: من غير كوكيز ولا بيانات شخصية، والجهاز بيتحسب مرة واحدة في اليوم.';
  box.appendChild(chip);box.appendChild(note);f.appendChild(box);
}
function run(){
  var count=true;
  try{var s=JSON.parse(localStorage.getItem(LS)||'{}')||{};count=s.day!==today()}catch(e){}
  var ctrl=('AbortController' in window)?new AbortController():null;
  var to=ctrl?setTimeout(function(){ctrl.abort()},8000):0;
  fetch(API+(count?'/hit/':'/get/')+NS+'/'+KEY,{cache:'no-store',signal:ctrl?ctrl.signal:undefined})
   .then(function(r){return r.ok?r.json():null})
   .then(function(j){
     if(to)clearTimeout(to);
     if(!j||typeof j.value!=='number')return;
     render(j.value);
     if(count){try{localStorage.setItem(LS,JSON.stringify({day:today()}))}catch(e){}}
   }).catch(function(){if(to)clearTimeout(to)});
}
function start(){setTimeout(run,1200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
