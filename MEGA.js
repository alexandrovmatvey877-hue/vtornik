// Конфиг меню
const MENU_DATA = [
  { id: 1, title: 'Трюфельная Маргарита', category: 'cheese', price: 790, img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80', desc: 'Моцарелла Fior di Latte, соус из белых томатов, трюфельное масло, свежий базилик.' },
  { id: 2, title: 'Пепперони Дьяволо', category: 'spicy', price: 850, img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80', desc: 'Острая салями, перец Халапеньо, хлопья Чили, томатный соус, сыр Моцарелла.' },
  { id: 3, title: 'Четыре Сыра & Мёд', category: 'cheese', price: 920, img: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=600&q=80', desc: 'Горгонзола, Пармезан, Моцарелла, Рикотта, грецкий орех и трюфельный мёд.' },
  { id: 4, title: 'Прошутто и Рукола', category: 'meat', price: 990, img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80', desc: 'Вяленая итальянская ветчина, рукола, черри, слайсы Пармезана.' }
];

let cart = [];

// DOM Элементы
const menuGrid = document.getElementById('menuGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');

// Рендер меню
function renderMenu(filter = 'all') {
  menuGrid.innerHTML = '';
  const items = filter === 'all' ? MENU_DATA : MENU_DATA.filter(i => i.category === filter);
  
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card show';
    card.innerHTML = `
      <img src="${item.img}" class="card-img" alt="${item.title}" loading="lazy"/>
      <div class="card-info">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="card-bottom">
          <span class="price">${item.price} ₽</span>
          <button class="btn btn-primary" onclick="addToCart(${item.id})">+ В корзину</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Фильтрация
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderMenu(e.target.dataset.filter);
  });
});

// Корзина
function addToCart(id) {
  const product = MENU_DATA.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartCount.innerText = cart.length;
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div>
        <h4>${item.title}</h4>
        <small>${item.price} ₽</small>
      </div>
      <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#ff4500;cursor:pointer;">Удалить</button>
    `;
    cartItems.appendChild(itemEl);
  });
  cartTotalPrice.innerText = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

document.getElementById('cartTrigger').onclick = () => cartModal.classList.add('open');
document.getElementById('closeCart').onclick = () => cartModal.classList.remove('open');

// Конструктор Пиццы
const customPriceEl = document.getElementById('customPrice');
const checkboxes = document.querySelectorAll('.custom-check input');
const radioSizes = document.querySelectorAll('input[name="size"]');

function calculateCustom() {
  let basePrice = 690;
  let sizeAdd = 0;
  radioSizes.forEach(r => { if(r.checked) sizeAdd = r.value == '35' ? 200 : (r.value == '40' ? 400 : 0); });
  
  let toppings = 0;
  checkboxes.forEach(cb => {
    const layer = document.getElementById(`layer${cb.dataset.ingredient.charAt(0).toUpperCase() + cb.dataset.ingredient.slice(1)}`);
    if(cb.checked) {
      toppings += parseInt(cb.dataset.price);
      if(layer) layer.classList.add('active');
    } else {
      if(layer) layer.classList.remove('active');
    }
  });

  const total = basePrice + sizeAdd + toppings;
  customPriceEl.innerText = total;
  return total;
}

checkboxes.forEach(cb => cb.addEventListener('change', calculateCustom));
radioSizes.forEach(r => r.addEventListener('change', calculateCustom));

document.getElementById('addCustomCart').onclick = () => {
  const price = calculateCustom();
  cart.push({ title: 'Кастомная Пицца', price });
  updateCart();
  cartModal.classList.add('open');
};

// Отправка в Telegram
document.getElementById('orderForm').onsubmit = (e) => {
  e.preventDefault();
  if(!cart.length) return alert('Корзина пуста!');
  
  const name = document.getElementById('custName').value;
  const phone = document.getElementById('custPhone').value;
  const address = document.getElementById('custAddress').value;

  let text = `🔥 *Новый Заказ (140k Site)*%0A`;
  text += `👤 Имя: ${name}%0A📞 Тел: ${phone}%0A📍 Адрес: ${address}%0A%0A*Заказ:*%0A`;
  cart.forEach(i => text += `- ${i.title} (${i.price}₽)%0A`);
  text += `%0A*Итого:* ${cartTotalPrice.innerText}₽`;

  // Редирект на Telegram владельца (Замени USERNAME на свой ТГ)
  window.open(`https://t.me/YOUR_TELEGRAM_USERNAME?text=${text}`, '_blank');
};

// Canvas Анимация Искр Углей в Hero
const canvas = document.getElementById('emberCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const embers = Array.from({length: 45}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  size: Math.random() * 3 + 1,
  speedY: Math.random() * 1.5 + 0.5,
  opacity: Math.random()
}));

function animateEmbers() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  embers.forEach(e => {
    e.y -= e.speedY;
    if (e.y < 0) e.y = canvas.height;
    ctx.fillStyle = `rgba(255, 69, 0, ${e.opacity})`;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateEmbers);
}
animateEmbers();

// Инициализация
renderMenu();
