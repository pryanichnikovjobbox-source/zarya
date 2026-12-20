'use strict';
const menu=document.querySelector('.menu');
const navigation=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(expanded));menu.setAttribute('aria-label',expanded?'Закрыть меню':'Открыть меню');navigation.classList.toggle('open',expanded)});
navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');navigation.classList.remove('open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');navigation.classList.remove('open')}});
const meetingTime=document.querySelector('#meeting-time').firstChild.textContent.trim();
const [meetingHour,meetingMinute]=meetingTime.split(':').map(Number);
const groupPhone=document.querySelector('.big-phone').textContent.trim();
function nextMeeting(now=new Date()){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 const localDay=new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)));
 let delta=(7-localDay.getUTCDay())%7;
 if(delta===0&&Number(p.hour)*60+Number(p.minute)>=meetingHour*60+meetingMinute)delta=7;
 localDay.setUTCDate(localDay.getUTCDate()+delta);return new Date(Date.UTC(localDay.getUTCFullYear(),localDay.getUTCMonth(),localDay.getUTCDate(),meetingHour-3,meetingMinute));
}
const next=nextMeeting();
document.querySelector('#next-date').textContent=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long'}).format(next);
let toastTimer;function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3200)}
document.querySelector('#copy-address').addEventListener('click',async()=>{const address='Балашиха, микрорайон Заря, ул. Ленина, 6. КДЦ «Заря», библиотека. От входа налево до конца.';try{await navigator.clipboard.writeText(address);toast('Адрес скопирован')}catch{const box=document.createElement('textarea');box.value=address;box.setAttribute('readonly','');box.style.position='fixed';box.style.opacity='0';document.body.append(box);box.select();const copied=document.execCommand('copy');box.remove();toast(copied?'Адрес скопирован':'Балашиха, мкр. Заря, ул. Ленина, 6')}});
document.querySelector('#calendar').addEventListener('click',()=>{const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const escape=s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zarya AA//Meetings//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:zarya-'+stamp(next)+'@zarya-aa-group','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(next),'SUMMARY:Собрание группы АА «Заря»','LOCATION:'+escape('Балашиха, мкр. Заря, ул. Ленина, 6 — КДЦ «Заря», библиотека'),'DESCRIPTION:'+escape('Собрание по воскресеньям в ' + meetingTime + ' МСК. От входа налево до конца. Телефон: ' + groupPhone + '. Длительность уточните у группы. Источник: https://aamos.ru/index.php/timetable-today/group-list/zarya'),'URL:https://aamos.ru/index.php/timetable-today/group-list/zarya','END:VEVENT','END:VCALENDAR'].join('\r\n');const url=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='zarya-meeting.ics';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Встреча сохранена в файл календаря')});
