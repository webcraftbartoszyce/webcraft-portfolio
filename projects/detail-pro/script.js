const menu=document.querySelector('#menu');
const nav=document.querySelector('#nav');
const narrow=window.matchMedia('(max-width: 850px)');
function syncMenu(){nav.hidden=narrow.matches;menu.setAttribute('aria-expanded',String(!nav.hidden));}
syncMenu();
narrow.addEventListener('change',syncMenu);
menu.addEventListener('click',()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(narrow.matches)syncMenu();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&narrow.matches&&!nav.hidden){syncMenu();menu.focus();}});
const form=document.querySelector('#calculator'),service=document.querySelector('#service'),vehicle=document.querySelector('#vehicle'),result=document.querySelector('#result'),feedback=document.querySelector('#feedback');
const prices={interior:250,paint:500,ceramic:900},factors={small:1,medium:1.2,large:1.4};
function calculate(){return Math.round(prices[service.value]*factors[vehicle.value]/10)*10;}
function update(){result.textContent=calculate().toLocaleString('pl-PL')+' zł';feedback.textContent='Przykładowe kwoty, ostateczna cena wymaga oględzin.';}
form.addEventListener('change',update);
form.addEventListener('submit',e=>{e.preventDefault();update();feedback.textContent='Wycena demonstracyjna obliczona. Nie wysłano żadnych danych.';});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{service.value=a.dataset.service;update();}));
update();
