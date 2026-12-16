const menu=document.querySelector('#menu'),nav=document.querySelector('#nav'),narrow=window.matchMedia('(max-width: 850px)');
function syncMenu(){nav.hidden=narrow.matches;menu.setAttribute('aria-expanded',String(!nav.hidden));}
syncMenu();narrow.addEventListener('change',syncMenu);
menu.addEventListener('click',()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(narrow.matches)syncMenu();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&narrow.matches&&!nav.hidden){syncMenu();menu.focus();}});
const colors=[...document.querySelectorAll('[data-color]')];
colors.forEach(button=>button.addEventListener('click',()=>{colors.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelector('#color').textContent=button.dataset.color;}));
const services={classic:{name:'Manicure klasyczny',price:70,time:45},hybrid:{name:'Manicure hybrydowy',price:110,time:60},art:{name:'Stylizacja ze zdobieniem',price:145,time:90}};
const service=document.querySelector('#service'),day=document.querySelector('#day'),slot=document.querySelector('#slot'),feedback=document.querySelector('#feedback'),form=document.querySelector('#booking');
function localDate(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
day.min=localDate(new Date()); day.value=day.min;
function update(){const s=services[service.value];document.querySelector('#price').textContent=s.price+' zł';document.querySelector('#duration').textContent=s.time+' min';feedback.textContent='';}
form.addEventListener('change',update);
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const s=services[service.value];feedback.textContent='Podsumowanie demo: '+s.name+', '+day.value.split('-').reverse().join('.')+', godz. '+slot.value+', '+s.price+' zł. Nie dokonano rezerwacji.';});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{service.value=a.dataset.service;update();}));
update();
