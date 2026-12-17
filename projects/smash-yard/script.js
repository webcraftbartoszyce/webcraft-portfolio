const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.menu-item');
const status = document.querySelector('#menu-status');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(other => {
    const active = other === button;
    other.classList.toggle('active', active);
    other.setAttribute('aria-pressed', String(active));
  });
  let count = 0;
  items.forEach(item => {
    item.hidden = category !== 'all' && item.dataset.category !== category;
    if (!item.hidden) count++;
  });
  status.textContent = 'Liczba widocznych pozycji: ' + count;
}));

// Demonstration cart. All prices are integer PLN, no network requests or personal data.
const products = Object.freeze({
  classic: {name:'Classic Smash', price:26},
  double: {name:'Double Trouble', price:34},
  hot: {name:'Hot Yard', price:30},
  onion: {name:'Onion Smash', price:29},
  fries: {name:'Golden Fries', price:12},
  loaded: {name:'Loaded Fries', price:19},
  lemonade: {name:'Domowa lemoniada', price:12},
  soda: {name:'Napój 330 ml', price:8}
});
const cart = new Map();
const cartItems = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const checkout = document.querySelector('#checkout');
const clearCart = document.querySelector('#clear-cart');
const result = document.querySelector('#order-result');
const cartStatus = document.querySelector('#cart-status');
const money = amount => amount + ' zł';
function hideResult() { result.hidden = true; result.textContent = ''; }
function updateItem(id, change) {
  if (!Object.hasOwn(products, id)) return;
  const next = Math.max(0, Math.min(20, (cart.get(id) || 0) + change));
  if (next) cart.set(id, next); else cart.delete(id);
  hideResult();
  renderCart();
  const nextFocus = cartItems.querySelector('[data-id="' + id + '"][data-change="' + change + '"]');
  if (nextFocus) nextFocus.focus({preventScroll:true});
  if (!next && change < 0 && !nextFocus) {
    const nextButton = cartItems.querySelector('button');
    if (nextButton) nextButton.focus({preventScroll:true});
    else document.querySelector('.order-link').focus({preventScroll:true});
  }
  cartStatus.textContent = products[id].name + ': ' + next + ' sztuk w koszyku.';
}
function make(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function getTotals() {
  let count = 0, total = 0;
  cart.forEach((quantity,id) => {count += quantity; total += quantity * products[id].price;});
  return {count,total};
}
function renderCart() {
  cartItems.replaceChildren();
  if (!cart.size) cartItems.append(make('p','empty-cart','Twój koszyk jest pusty. Wybierz coś pysznego z menu!'));
  cart.forEach((quantity,id) => {
    const product = products[id];
    const row = make('div','cart-line');
    const name = make('div','cart-line-name',product.name);
    name.append(make('small','',money(product.price) + ' / szt.'));
    const controls = make('div','cart-quantity');
    [-1,1].forEach(change => {
      if (change === 1) controls.append(make('span','',String(quantity)));
      const button = make('button','qty-btn',change === 1 ? '+' : '−');
      button.type = 'button'; button.dataset.id = id; button.dataset.change = String(change);
      button.setAttribute('aria-label',(change === 1 ? 'Zwiększ ilość: ' : 'Zmniejsz ilość: ') + product.name);
      button.disabled = change === 1 && quantity >= 20;
      button.addEventListener('click',() => updateItem(id,change));
      controls.append(button);
    });
    row.append(name,controls,make('span','line-total',money(quantity * product.price)));
    cartItems.append(row);
  });
  const {count,total} = getTotals();
  cartTotal.textContent = money(total); cartCount.textContent = String(count);
  checkout.disabled = !count; clearCart.disabled = !count;
}
document.querySelectorAll('.add-btn').forEach(button => button.addEventListener('click',() => {
  const id = button.dataset.item;
  if ((cart.get(id) || 0) >= 20) {cartStatus.textContent = 'Maksymalnie 20 sztuk danej pozycji.'; return;}
  cart.set(id,(cart.get(id) || 0) + 1);
  hideResult(); renderCart();
  cartStatus.textContent = 'Dodano ' + products[id].name + '. W koszyku: ' + getTotals().count + ' szt.';
  button.classList.add('added');
  button.firstChild.textContent = 'Dodano ';
  window.setTimeout(() => {button.firstChild.textContent = 'Dodaj ';button.classList.remove('added');},800);
}));
clearCart.addEventListener('click',() => {
  cart.clear(); hideResult(); renderCart(); cartStatus.textContent = 'Koszyk wyczyszczony.';
  document.querySelector('.order-link').focus({preventScroll:true});
});
checkout.addEventListener('click',() => {
  if (!cart.size) return;
  const method = document.querySelector('input[name="method"]:checked').value;
  const {count,total} = getTotals();
  const summary = Array.from(cart,([id,quantity]) => quantity + ' × ' + products[id].name).join(', ');
  result.textContent = 'Zamówienie testowe zakończone!\n' + summary + '\n' + method + ' · ' + count + ' szt. · ' + money(total) + '\nNie wysłano zamówienia ani płatności.';
  result.hidden = false;
  cart.clear(); renderCart();
});
renderCart();
