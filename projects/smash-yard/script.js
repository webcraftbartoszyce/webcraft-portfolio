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
