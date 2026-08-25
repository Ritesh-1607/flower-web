const products = [
  { id: 1, name: 'Rose', type: 'roses', detail: 'Classic red rose stems', price: 899, icon: '✿', color: 'coral', image: 'https://loremflickr.com/800/800/rose,flower?lock=1' },
  { id: 2, name: 'Sunflower', type: 'seasonal', detail: 'Bright golden sunflower', price: 699, icon: '✽', color: 'yellow', image: 'https://loremflickr.com/800/800/sunflowers?lock=2' },
  { id: 3, name: 'Lotus', type: 'seasonal', detail: 'Peaceful pink lotus bloom', price: 799, icon: '❀', color: 'pink', image: 'https://loremflickr.com/800/800/lotus,waterlily,flower?lock=3' },
  { id: 4, name: 'Jasmine', type: 'bouquet', detail: 'Fragrant white jasmine flowers', price: 599, icon: '✿', color: 'sage', image: 'https://loremflickr.com/800/800/jasmine-flower?lock=4' },
  { id: 5, name: 'Marigold', type: 'seasonal', detail: 'Warm orange marigold blooms', price: 499, icon: '✽', color: 'coral', image: 'https://loremflickr.com/800/800/marigold?lock=5' },
  { id: 6, name: 'Lily', type: 'bouquet', detail: 'Elegant fresh lily stems', price: 999, icon: '❀', color: 'pink', image: 'https://loremflickr.com/800/800/lily-flower?lock=6' },
  { id: 7, name: 'Daisy', type: 'bouquet', detail: 'Cheerful white daisies', price: 649, icon: '✿', color: 'yellow', image: 'https://loremflickr.com/800/800/daisy-flower?lock=7' },
  { id: 8, name: 'Hibiscus', type: 'roses', detail: 'Vivid tropical hibiscus bloom', price: 749, icon: '❀', color: 'coral', image: 'https://loremflickr.com/800/800/hibiscus?lock=8' }
];
let cart = [];
const grid = document.querySelector('#productGrid');
const cartItems = document.querySelector('#cartItems');
const cartCount = document.querySelector('#cartCount');
const cartTotal = document.querySelector('#cartTotal');
const modalTotal = document.querySelector('#modalTotal');
const drawer = document.querySelector('#cartDrawer');
const overlay = document.querySelector('#overlay');
const paymentModal = document.querySelector('#paymentModal');
const checkoutButton = document.querySelector('#checkoutButton');
const money = value => `₹${value.toLocaleString('en-IN')}`;

function renderProducts(filter = 'all') {
  const visible = filter === 'all' ? products : products.filter(product => product.type === filter);
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image ${product.color}"><img src="${product.image}" alt="${product.name} flowers" loading="lazy"></div>
      <div class="product-info"><div><h3>${product.name}</h3><p>${product.detail}</p></div><strong class="price">${money(product.price)}</strong></div>
      <button class="add-button" type="button" data-add="${product.id}">+ Add to bag</button>
    </article>`).join('');
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  modalTotal.textContent = money(total);
  checkoutButton.disabled = cart.length === 0;
  cartItems.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-item"><div class="cart-item-color ${item.color}">${item.icon}</div><div class="cart-item-info"><strong>${item.name}</strong><small>${money(item.price)} each</small></div><div class="quantity"><button type="button" data-minus="${item.id}" aria-label="Remove one">−</button><span>${item.quantity}</span><button type="button" data-plus="${item.id}" aria-label="Add one">+</button></div></div>`).join('') : '<div class="empty-cart"><span>✿</span><p>Your bag is waiting<br>for something lovely.</p></div>';
}

function openCart() { drawer.classList.add('open'); overlay.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
function showToast() { const toast = document.querySelector('#toast'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); }

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === product.id);
  existing ? existing.quantity++ : cart.push({ ...product, quantity: 1 });
  renderCart(); showToast();
});
cartItems.addEventListener('click', event => {
  const id = Number(event.target.dataset.plus || event.target.dataset.minus);
  if (!id) return;
  const item = cart.find(entry => entry.id === id);
  if (event.target.dataset.plus) item.quantity++;
  if (event.target.dataset.minus) item.quantity--;
  cart = cart.filter(entry => entry.quantity > 0);
  renderCart();
});
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { document.querySelector('.filter.active').classList.remove('active'); button.classList.add('active'); renderProducts(button.dataset.filter); }));
document.querySelector('#cartButton').addEventListener('click', openCart);
document.querySelector('#closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
checkoutButton.addEventListener('click', () => { closeCart(); paymentModal.classList.add('open'); paymentModal.setAttribute('aria-hidden', 'false'); });
document.querySelector('#closePayment').addEventListener('click', () => paymentModal.classList.remove('open'));
paymentModal.addEventListener('click', event => { if (event.target === paymentModal) paymentModal.classList.remove('open'); });
document.querySelector('#paymentForm').addEventListener('submit', event => { event.preventDefault(); paymentModal.classList.remove('open'); cart = []; renderCart(); alert('Thank you! Your flower order has been placed.'); });
renderProducts(); renderCart();
