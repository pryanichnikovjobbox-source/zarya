(()=>{
 const id=115250733,key='zarya-analytics-v1';
 const panel=document.querySelector('#privacy-panel');
 const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
 let active=false;
 function start(){
  if(active)return;
  active=true;
  const ym=window.ym=function(){(ym.a=ym.a||[]).push(arguments)};
  ym.l=Date.now();
  const script=document.createElement('script');
  script.async=true;
  script.referrerPolicy='no-referrer';
  script.src='https://mc.yandex.ru/metrika/tag.js?id='+id;
  ym(id,'init',{clickmap:false,webvisor:false,trackLinks:false,accurateTrackBounce:false,url:'https://aazarya.com/',referrer:''});
  document.head.append(script);
 }
 const choice=read();
 if(choice==='yes')start();
 panel.hidden=!!choice;
 document.querySelector('#privacy-settings').onclick=()=>{panel.hidden=false;panel.querySelector('button').focus()};
 function choose(value){
  try{localStorage.setItem(key,value)}catch{}
  panel.hidden=true;
  if(value==='yes')start();
  else if(active){active=false;window.ym(id,'destruct');location.reload()}
 }
 panel.querySelector('[data-deny]').onclick=()=>choose('no');
 panel.querySelector('[data-allow]').onclick=()=>choose('yes');
 window.addEventListener('storage',e=>{if(active&&(!e.key||e.key===key)&&read()!=='yes')location.reload()});
 document.addEventListener('click',e=>{
  if(!active)return;
  const el=e.target.closest('button,a');
  if(!el)return;
  const goal=el.id==='calendar'?'group_calendar':el.matches('.route-link')?'group_route':el.matches('.nav-call,.big-phone,#newcomer a[href^="tel:"]')?'group_phone':null;
  if(goal)window.ym(id,'reachGoal',goal);
 },true);
})();
