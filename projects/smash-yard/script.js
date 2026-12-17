(() => {
'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const filters = $$('.filter');
const items = $$('.menu-item');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(other => {other.classList.toggle('active',other===button);other.setAttribute('aria-pressed',String(other===button));});
  let count=0;
  items.forEach(item=>{item.hidden=button.dataset.filter!=='all' && item.dataset.category!==button.dataset.filter;if(!item.hidden)count++;});
  $('#menu-status').textContent='Widoczne pozycje: '+count;
}));

const products = {
  classic:{name:'Classic Smash',price:26}, double:{name:'Double Trouble',price:34},
  hot:{name:'Hot Yard',price:30}, onion:{name:'Onion Smash',price:29},
  fries:{name:'Golden Fries',price:12}, loaded:{name:'Loaded Fries',price:19},
  lemonade:{name:'Domowa lemoniada',price:12}, soda:{name:'Napój 330 ml',price:8}
};
const money = amount => amount.toFixed(2).replace('.',',')+' zł';
const key='smash-yard-demo-cart-v3';
const cart = new Map();
try {
  const saved=JSON.parse(localStorage.getItem(key)||'[]');
  if(Array.isArray(saved)) for(const entry of saved) {
    if(Array.isArray(entry) && Object.prototype.hasOwnProperty.call(products,entry[0]) && Number.isInteger(entry[1]) && entry[1]>0 && entry[1]<=20) cart.set(entry[0],entry[1]);
  }
} catch(_) {}
function save(){try{localStorage.setItem(key,JSON.stringify(Array.from(cart)));}catch(_){}}
function totals(){let count=0,total=0;cart.forEach((qty,id)=>{count+=qty;total+=qty*products[id].price;});return {count,total};}
const dialog=$('#cart-dialog'),list=$('#cart-items'),bar=$('#cart-bar');
const announce=text=>{$('#cart-status').textContent=text;};
let stage='basket',opener=null;
function view(next){
  stage=next;
  ['basket','review','success'].forEach(id=>{$('#'+id+'-view').hidden=id!==next;});
  $('#cart-title').textContent=next==='basket'?'Twój koszyk.':next==='review'?'Podsumowanie.':'Zamówienie demo.';
}
function openCart(source){view('basket');if(!dialog.open){opener=source;dialog.showModal();document.body.classList.add('cart-open');}$('#close-cart').focus();}
function closeCart(goMenu){if(dialog.open)dialog.close();document.body.classList.remove('cart-open');if(goMenu){$('#menu').scrollIntoView({block:'start'});const first=$('.filter.active');if(first)first.focus({preventScroll:true});}else if(opener&&!opener.hidden)opener.focus({preventScroll:true});}
dialog.addEventListener('close',()=>document.body.classList.remove('cart-open'));
dialog.addEventListener('click',e=>{if(e.target===dialog)closeCart(false);});
$$('[data-open-cart]').forEach(button=>button.addEventListener('click',()=>openCart(button)));
$('#close-cart').addEventListener('click',()=>closeCart(false));
$('#continue-shopping').addEventListener('click',()=>closeCart(true));
$('#done-order').addEventListener('click',()=>closeCart(true));
function make(tag,classname,text){const node=document.createElement(tag);if(classname)node.className=classname;if(text!==undefined)node.textContent=text;return node;}
function update(id,qty){
  if(!Object.prototype.hasOwnProperty.call(products,id))return;
  const next=Math.min(20,Math.max(0,qty));
  if(next)cart.set(id,next);else cart.delete(id);
  save();render();announce(products[id].name+': '+next+' szt. w koszyku.');
}
function render(){
  list.replaceChildren();
  if(!cart.size){const empty=make('div','empty-cart');empty.append(make('strong','','Koszyk jest pusty'),make('span','','Dodaj burgera lub dodatki z menu.'));list.append(empty);}
  cart.forEach((qty,id)=>{
    const product=products[id],row=make('div','cart-line');
    const name=make('div','cart-line-name',product.name);name.append(make('small','',money(product.price)+' / szt.'));
    const controls=make('div','cart-quantity');
    const minus=make('button','qty-btn','−'),plus=make('button','qty-btn','+');
    minus.type=plus.type='button';minus.setAttribute('aria-label','Zmniejsz ilość: '+product.name);plus.setAttribute('aria-label','Zwiększ ilość: '+product.name);plus.disabled=qty>=20;
    minus.dataset.focus=id+'-minus';plus.dataset.focus=id+'-plus';
    function change(next,which){update(id,next);const target=list.querySelector('[data-focus="'+id+'-'+which+'"]');if(target&&!target.disabled)target.focus({preventScroll:true});else $('#close-cart').focus();}
    minus.addEventListener('click',()=>change(qty-1,'minus'));plus.addEventListener('click',()=>change(qty+1,'plus'));
    controls.append(minus,make('span','',String(qty)),plus);
    const remove=make('button','remove-item','Usuń');remove.type='button';remove.setAttribute('aria-label','Usuń '+product.name);remove.addEventListener('click',()=>{update(id,0);$('#close-cart').focus();});
    row.append(name,make('strong','line-total',money(qty*product.price)),controls,remove);list.append(row);
  });
  const {count,total}=totals();
  $('#cart-count').textContent=String(count);$('#bar-count').textContent=String(count);$('#bar-total').textContent=money(total);$('#cart-total').textContent=money(total);
  bar.hidden=count===0;$('#checkout').disabled=count===0;$('#clear-cart').hidden=count===0;$('#cart-mode').hidden=count===0;
  $$('.add-btn').forEach(button=>{const qty=cart.get(button.dataset.item)||0;button.querySelector('.add-label').textContent=qty?'Dodaj ('+qty+')':'Dodaj';button.classList.toggle('added',qty>0);});
}
$$('.add-btn').forEach(button=>button.addEventListener('click',()=>{
  const id=button.dataset.item,qty=cart.get(id)||0;
  if(qty>=20){announce('Limit 20 sztuk danego produktu.');return;}
  const wasEmpty=cart.size===0;update(id,qty+1);
  if(wasEmpty)openCart(button);
}));
$('#clear-cart').addEventListener('click',()=>{cart.clear();save();render();announce('Koszyk wyczyszczony.');$('#close-cart').focus();});
function method(){const input=$('input[name="method"]:checked');return input?input.value:'Na wynos';}
$('#checkout').addEventListener('click',()=>{
  if(!cart.size)return;
  const review=$('#review-lines');review.replaceChildren();cart.forEach((qty,id)=>{const line=make('div','review-line');line.append(make('span','',qty+' × '+products[id].name),make('strong','',money(qty*products[id].price)));review.append(line);});
  $('#review-method').textContent=method();$('#review-total').textContent=money(totals().total);view('review');$('#back-to-cart').focus();
});
$('#back-to-cart').addEventListener('click',()=>{view('basket');$('#checkout').focus();});
$('#confirm-order').addEventListener('click',()=>{
  if(stage!=='review'||!cart.size)return;
  const {count,total}=totals();$('#success-summary').textContent=method()+' · '+count+' szt. · '+money(total);
  cart.clear();save();render();view('success');$('#done-order').focus();announce('Zamówienie testowe zakończone. Nie wysłano zamówienia.');
});
render();
})();
