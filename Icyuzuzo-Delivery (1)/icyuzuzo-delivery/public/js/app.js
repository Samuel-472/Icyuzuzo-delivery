// ==================== ICYUZUZO DELIVERY - Full Version ====================

const SEED = {
  categories: [
    { id: 1, name: 'Burgers', icon: '🍔' },
    { id: 2, name: 'Pizza', icon: '🍕' },
    { id: 3, name: 'Chicken', icon: '🍗' },
    { id: 4, name: 'Drinks', icon: '🥤' },
    { id: 5, name: 'Desserts', icon: '🍰' },
    { id: 6, name: 'Local Dishes', icon: '🍲' },
    { id: 7, name: 'Breakfast', icon: '🥞' },
    { id: 8, name: 'Seafood', icon: '🦐' }
  ],
  menu: [
    // Burgers
    { id: 1, category_id: 1, name: 'Classic Beef Burger', description: 'Juicy beef patty with lettuce, tomato, cheese and special sauce', price: 8.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
    { id: 2, category_id: 1, name: 'Chicken Burger', description: 'Crispy chicken fillet with mayo and fresh veggies', price: 7.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop' },
    { id: 3, category_id: 1, name: 'Double Cheese Burger', description: 'Two beef patties with double cheese', price: 11.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop' },
    { id: 4, category_id: 1, name: 'Veggie Burger', description: 'Plant-based patty with avocado and sprouts', price: 7.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop' },
    { id: 5, category_id: 1, name: 'Spicy Inferno Burger', description: 'Hot beef patty with jalapeños and chili sauce', price: 9.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop' },
    // Pizza
    { id: 6, category_id: 2, name: 'Margherita Pizza', description: 'Tomato sauce, mozzarella and fresh basil', price: 10.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
    { id: 7, category_id: 2, name: 'Pepperoni Pizza', description: 'Classic pepperoni with extra cheese', price: 12.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop' },
    { id: 8, category_id: 2, name: 'BBQ Chicken Pizza', description: 'BBQ sauce, chicken, red onions and cilantro', price: 13.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
    { id: 9, category_id: 2, name: 'Hawaiian Pizza', description: 'Ham, pineapple and mozzarella', price: 12.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop' },
    { id: 10, category_id: 2, name: 'Four Cheese Pizza', description: 'Mozzarella, cheddar, gouda and parmesan', price: 13.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop' },
    // Chicken
    { id: 11, category_id: 3, name: 'Fried Chicken Bucket (6pcs)', description: 'Crispy fried chicken with spicy seasoning', price: 14.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c870f9c7?w=400&h=300&fit=crop' },
    { id: 12, category_id: 3, name: 'Grilled Chicken Wings', description: '6 pieces of grilled wings with sauce', price: 9.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop' },
    { id: 13, category_id: 3, name: 'Chicken Shawarma', description: 'Marinated chicken wrapped in soft bread', price: 6.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1529006557810-274b0b6deb46?w=400&h=300&fit=crop' },
    { id: 14, category_id: 3, name: 'Chicken Biryani', description: 'Fragrant rice with spiced chicken', price: 11.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop' },
    { id: 15, category_id: 3, name: 'Chicken Curry', description: 'Rich creamy curry with tender chicken', price: 10.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1603894584374-b075eae7780f?w=400&h=300&fit=crop' },
    // Drinks
    { id: 16, category_id: 4, name: 'Coca-Cola (500ml)', description: 'Chilled soft drink', price: 1.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
    { id: 17, category_id: 4, name: 'Fresh Orange Juice', description: 'Freshly squeezed orange juice', price: 3.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop' },
    { id: 18, category_id: 4, name: 'Iced Coffee', description: 'Cold brew coffee with milk', price: 3.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=300&fit=crop' },
    { id: 19, category_id: 4, name: 'Bottled Water', description: 'Still mineral water 500ml', price: 1.00, is_popular: 0, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop' },
    { id: 20, category_id: 4, name: 'Mango Smoothie', description: 'Fresh mango blended with yogurt', price: 4.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop' },
    // Desserts
    { id: 21, category_id: 5, name: 'Chocolate Cake Slice', description: 'Rich chocolate cake with ganache', price: 4.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop' },
    { id: 22, category_id: 5, name: 'Ice Cream Sundae', description: 'Vanilla ice cream with chocolate sauce', price: 3.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop' },
    { id: 23, category_id: 5, name: 'Donuts (2pcs)', description: 'Glazed donuts', price: 2.99, is_popular: 0, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop' },
    { id: 24, category_id: 5, name: 'Brownie', description: 'Warm chocolate brownie with nuts', price: 3.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop' },
    // Local
    { id: 25, category_id: 6, name: 'Isombe with Cassava', description: 'Traditional greens with cassava', price: 7.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
    { id: 26, category_id: 6, name: 'Brochettes', description: 'Grilled meat skewers with plantain', price: 9.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop' },
    { id: 27, category_id: 6, name: 'Ugali & Fish', description: 'Ugali served with fried tilapia', price: 10.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop' },
    { id: 28, category_id: 6, name: 'Sambaza', description: 'Small fried fish with fries', price: 8.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop' },
    { id: 29, category_id: 6, name: 'Akabanga Chicken', description: 'Chicken cooked with Rwandan hot sauce', price: 11.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=300&fit=crop' },
    // Breakfast
    { id: 30, category_id: 7, name: 'Pancakes Stack', description: 'Fluffy pancakes with maple syrup', price: 6.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop' },
    { id: 31, category_id: 7, name: 'Eggs & Toast', description: 'Scrambled eggs with buttered toast', price: 5.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
    { id: 32, category_id: 7, name: 'Breakfast Burrito', description: 'Eggs, sausage, cheese wrapped in tortilla', price: 7.49, is_popular: 1, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
    // Seafood
    { id: 33, category_id: 8, name: 'Grilled Tilapia', description: 'Whole grilled tilapia with lemon', price: 12.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop' },
    { id: 34, category_id: 8, name: 'Shrimp Pasta', description: 'Creamy pasta with garlic shrimp', price: 13.49, is_popular: 0, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop' },
    { id: 35, category_id: 8, name: 'Fish & Chips', description: 'Crispy fried fish with fries', price: 11.99, is_popular: 1, image: 'https://images.unsplash.com/photo-1579208030886-b37d56e5d6c4?w=400&h=300&fit=crop' }
  ]
};

let currentUser = null;
let cart = JSON.parse(localStorage.getItem('icyuzuzo_cart') || '[]');
let menuItems = SEED.menu;
let categories = SEED.categories;
let currentFilter = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('icyuzuzo_users')) {
    localStorage.setItem('icyuzuzo_users', JSON.stringify([
      { id: 1, name: 'Admin User', email: 'admin@icyuzuzo.com', phone: '+250780000000', password: 'admin123', role: 'admin', address: 'Kigali HQ' },
      { id: 2, name: 'Jean Demo', email: 'customer@demo.com', phone: '+250788123456', password: 'customer123', role: 'customer', address: 'KG 123 St, Kigali' }
    ]));
  }
  if (!localStorage.getItem('icyuzuzo_orders')) localStorage.setItem('icyuzuzo_orders', JSON.stringify([]));

  // Dark mode
  if (localStorage.getItem('icyuzuzo_dark') === 'true') {
    document.body.classList.add('dark-mode');
    const toggle = document.getElementById('darkToggle');
    if (toggle) toggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  loadUserFromStorage();
  updateCartUI();
  loadCategories();
  loadPopularItems();
  showPage('home');
});

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('icyuzuzo_dark', isDark);
  const btn = document.getElementById('darkToggle');
  if (btn) btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function loadUserFromStorage() {
  const saved = localStorage.getItem('icyuzuzo_user');
  if (saved) { currentUser = JSON.parse(saved); updateAuthUI(); }
}

function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const ordersLink = document.getElementById('ordersLink');
  const adminLink = document.getElementById('adminLink');
  const greeting = document.getElementById('userGreeting');

  if (currentUser) {
    authButtons.style.display = 'none';
    userMenu.style.display = 'flex';
    userMenu.style.alignItems = 'center';
    userMenu.style.gap = '0.8rem';
    greeting.textContent = `Hi, ${currentUser.name.split(' ')[0]}`;
    ordersLink.style.display = 'inline';
    adminLink.style.display = currentUser.role === 'admin' ? 'inline' : 'none';
  } else {
    authButtons.style.display = 'flex';
    userMenu.style.display = 'none';
    ordersLink.style.display = 'none';
    adminLink.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const users = JSON.parse(localStorage.getItem('icyuzuzo_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) { showToast('Invalid email or password', 'error'); return; }
  currentUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, address: user.address };
  localStorage.setItem('icyuzuzo_user', JSON.stringify(currentUser));
  updateAuthUI();
  showToast('Welcome back, ' + currentUser.name.split(' ')[0] + '!', 'success');
  showPage('home');
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const address = document.getElementById('regAddress').value.trim();
  const password = document.getElementById('regPassword').value;
  const users = JSON.parse(localStorage.getItem('icyuzuzo_users') || '[]');
  if (users.find(u => u.email === email)) { showToast('Email already registered', 'error'); return; }
  const newUser = { id: Date.now(), name, email, phone, address, password, role: 'customer' };
  users.push(newUser);
  localStorage.setItem('icyuzuzo_users', JSON.stringify(users));
  currentUser = { id: newUser.id, name, email, phone, role: 'customer', address };
  localStorage.setItem('icyuzuzo_user', JSON.stringify(currentUser));
  updateAuthUI();
  showToast('Account created successfully!', 'success');
  showPage('home');
}

function logout() {
  currentUser = null;
  localStorage.removeItem('icyuzuzo_user');
  updateAuthUI();
  showToast('Logged out successfully');
  showPage('home');
}

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pageMap = {
    home: 'homePage', menu: 'menuPage', checkout: 'checkoutPage',
    orders: 'ordersPage', login: 'loginPage', register: 'registerPage',
    admin: 'adminPage', success: 'successPage', track: 'trackPage'
  };
  const el = document.getElementById(pageMap[page]);
  if (el) el.classList.add('active');

  if (page === 'menu') { currentFilter = 'all'; searchQuery = ''; loadFullMenu(); }
  if (page === 'orders') loadMyOrders();
  if (page === 'admin') {
    if (!currentUser || currentUser.role !== 'admin') { showToast('Admin access required', 'error'); showPage('login'); return; }
    loadAdminOrders();
  }
  if (page === 'checkout') prepareCheckout();
  if (page === 'track') loadTracking();

  document.getElementById('navLinks')?.classList.remove('mobile-open');
  window.scrollTo(0, 0);
}

function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('mobile-open');
}

function loadCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = categories.map(cat => `
    <div class="category-card" onclick="showPage('menu'); filterMenu('${cat.id}')">
      <div class="category-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
    </div>
  `).join('');

  const filters = document.querySelector('.menu-filters');
  if (filters) {
    filters.innerHTML = `<button class="filter-btn active" data-category="all" onclick="filterMenu('all')">All</button>` +
      categories.map(cat => `<button class="filter-btn" data-category="${cat.id}" onclick="filterMenu('${cat.id}')">${cat.icon} ${cat.name}</button>`).join('');
  }
}

function loadPopularItems() {
  renderMenuItems(menuItems.filter(i => i.is_popular), 'popularGrid');
}

function loadFullMenu() {
  applyFilters();
}

function filterMenu(categoryId) {
  currentFilter = categoryId;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === String(categoryId));
  });
  applyFilters();
}

function handleSearch() {
  searchQuery = document.getElementById('searchInput')?.value.toLowerCase().trim() || '';
  applyFilters();
}

function applyFilters() {
  let items = [...menuItems];
  if (currentFilter !== 'all') items = items.filter(i => i.category_id == currentFilter);
  if (searchQuery) {
    items = items.filter(i => 
      i.name.toLowerCase().includes(searchQuery) || 
      (i.description && i.description.toLowerCase().includes(searchQuery))
    );
  }
  renderMenuItems(items, 'menuGrid');
}

function renderMenuItems(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (items.length === 0) {
    container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--gray);padding:2rem;">No items found</p>';
    return;
  }
  container.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card-img">
        ${item.is_popular ? '<span class="badge">Popular</span>' : ''}
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'">
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.description || ''}</p>
        <div class="menu-card-footer">
          <span class="price">$${item.price.toFixed(2)}</span>
          <button class="add-btn" onclick="addToCart(${item.id})" title="Add to cart"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  if (!item) return;
  const existing = cart.find(c => c.id === item.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, quantity: 1 });
  saveCart();
  updateCartUI();
  showToast(`${item.name} added to cart`, 'success');
}

function changeQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartUI();
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartUI();
}

function saveCart() { localStorage.setItem('icyuzuzo_cart', JSON.stringify(cart)); }

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.textContent = count;
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-basket"></i><p>Your cart is empty</p>
      <button class="btn btn-primary" onclick="toggleCart(); showPage('menu')">Browse Menu</button></div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  if (footer) footer.style.display = 'block';
}

function toggleCart() {
  document.getElementById('cartSidebar')?.classList.toggle('active');
  document.getElementById('cartOverlay')?.classList.toggle('active');
}

function showCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty', 'error'); return; }
  toggleCart();
  showPage('checkout');
}

function prepareCheckout() {
  if (currentUser) {
    document.getElementById('customerName').value = currentUser.name || '';
    document.getElementById('customerPhone').value = currentUser.phone || '';
    document.getElementById('customerAddress').value = currentUser.address || '';
  }
  const summary = document.getElementById('checkoutSummary');
  if (summary) {
    summary.innerHTML = cart.map(item => `
      <div class="summary-item"><span>${item.quantity}× ${item.name}</span><span>$${(item.price * item.quantity).toFixed(2)}</span></div>
    `).join('');
  }
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalEl = document.getElementById('checkoutTotal');
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function placeOrder(e) {
  e.preventDefault();
  const order = {
    id: Date.now(),
    user_id: currentUser ? currentUser.id : null,
    customer_name: document.getElementById('customerName').value.trim(),
    customer_phone: document.getElementById('customerPhone').value.trim(),
    customer_address: document.getElementById('customerAddress').value.trim(),
    notes: document.getElementById('orderNotes').value.trim(),
    payment_method: document.querySelector('input[name="payment"]:checked').value,
    total_amount: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    status: 'pending',
    created_at: new Date().toISOString(),
    items: cart.map(item => ({ menu_item_id: item.id, quantity: item.quantity, price: item.price, item_name: item.name }))
  };
  const orders = JSON.parse(localStorage.getItem('icyuzuzo_orders') || '[]');
  orders.unshift(order);
  localStorage.setItem('icyuzuzo_orders', JSON.stringify(orders));
  cart = [];
  saveCart();
  updateCartUI();
  document.getElementById('successOrderId').textContent = '#' + order.id;
  showPage('success');
  showToast('Order placed successfully!', 'success');
}

function loadMyOrders() {
  const container = document.getElementById('ordersList');
  if (!container) return;
  if (!currentUser) {
    container.innerHTML = `<div style="text-align:center;padding:3rem;"><p>Please login to view your orders</p>
      <button class="btn btn-primary" onclick="showPage('login')" style="margin-top:1rem;">Login</button></div>`;
    return;
  }
  const orders = JSON.parse(localStorage.getItem('icyuzuzo_orders') || '[]').filter(o => o.user_id === currentUser.id);
  if (orders.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:3rem;color:var(--gray);">
      <i class="fas fa-receipt" style="font-size:3rem;opacity:0.3;margin-bottom:1rem;"></i>
      <p>You have no orders yet</p>
      <button class="btn btn-primary" onclick="showPage('menu')" style="margin-top:1rem;">Order Now</button></div>`;
    return;
  }
  container.innerHTML = orders.map(order => renderOrderCard(order)).join('');
}

function renderOrderCard(order, isAdmin = false) {
  const statusClass = 'status-' + order.status;
  const date = new Date(order.created_at).toLocaleString();
  let statusControl = `<span class="status-badge ${statusClass}">${order.status.replace(/_/g, ' ')}</span>`;
  if (isAdmin) {
    statusControl = `<select class="status-select" onchange="updateOrderStatus(${order.id}, this.value)">
      <option value="pending" ${order.status==='pending'?'selected':''}>Pending</option>
      <option value="confirmed" ${order.status==='confirmed'?'selected':''}>Confirmed</option>
      <option value="preparing" ${order.status==='preparing'?'selected':''}>Preparing</option>
      <option value="out_for_delivery" ${order.status==='out_for_delivery'?'selected':''}>Out for Delivery</option>
      <option value="delivered" ${order.status==='delivered'?'selected':''}>Delivered</option>
      <option value="cancelled" ${order.status==='cancelled'?'selected':''}>Cancelled</option>
    </select>`;
  }
  return `
    <div class="order-card">
      <div class="order-header">
        <div><div class="order-id">Order #${order.id}</div><div class="order-date">${date}</div></div>
        ${statusControl}
      </div>
      <div class="order-items">
        ${order.items.map(i => `<div class="order-item-row"><span>${i.quantity}× ${i.item_name}</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div>`).join('')}
      </div>
      <div class="order-footer">
        <div>
          <div style="font-size:0.85rem;color:var(--gray);">${order.customer_name} · ${order.customer_phone}</div>
          <div style="font-size:0.85rem;color:var(--gray);">${order.customer_address}</div>
        </div>
        <div class="order-total">$${order.total_amount.toFixed(2)}</div>
      </div>
      ${!isAdmin ? `<button class="btn btn-outline btn-sm" style="margin-top:1rem;" onclick="trackOrder(${order.id})"><i class="fas fa-map-marker-alt"></i> Track Order</button>` : ''}
    </div>`;
}

function trackOrder(orderId) {
  localStorage.setItem('icyuzuzo_track_id', orderId);
  showPage('track');
}

function loadTracking() {
  const orderId = localStorage.getItem('icyuzuzo_track_id');
  const container = document.getElementById('trackingContent');
  if (!container || !orderId) {
    if (container) container.innerHTML = '<p style="text-align:center;">No order selected</p>';
    return;
  }
  const orders = JSON.parse(localStorage.getItem('icyuzuzo_orders') || '[]');
  const order = orders.find(o => o.id == orderId);
  if (!order) {
    container.innerHTML = '<p style="text-align:center;">Order not found</p>';
    return;
  }

  const steps = [
    { key: 'pending', label: 'Order Placed', icon: '📝' },
    { key: 'confirmed', label: 'Confirmed', icon: '✅' },
    { key: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { key: 'out_for_delivery', label: 'On the Way', icon: '🛵' },
    { key: 'delivered', label: 'Delivered', icon: '🎉' }
  ];

  const currentIndex = steps.findIndex(s => s.key === order.status);
  const isCancelled = order.status === 'cancelled';

  container.innerHTML = `
    <div class="track-header">
      <h2>Order #${order.id}</h2>
      <p>${new Date(order.created_at).toLocaleString()}</p>
      <p class="track-total">Total: <strong>$${order.total_amount.toFixed(2)}</strong></p>
    </div>
    ${isCancelled ? '<div class="cancelled-banner">This order was cancelled</div>' : `
    <div class="progress-tracker">
      ${steps.map((step, i) => `
        <div class="progress-step ${i <= currentIndex ? 'completed' : ''} ${i === currentIndex ? 'current' : ''}">
          <div class="step-icon">${step.icon}</div>
          <div class="step-label">${step.label}</div>
          ${i < steps.length - 1 ? '<div class="step-line"></div>' : ''}
        </div>
      `).join('')}
    </div>`}
    <div class="track-details">
      <h3>Items</h3>
      ${order.items.map(i => `<div class="summary-item"><span>${i.quantity}× ${i.item_name}</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div>`).join('')}
      <h3 style="margin-top:1.5rem;">Delivery To</h3>
      <p>${order.customer_name}<br>${order.customer_phone}<br>${order.customer_address}</p>
    </div>
  `;
}

function showAdminTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('adminOrders').style.display = tab === 'orders' ? 'block' : 'none';
  document.getElementById('adminMenu').style.display = tab === 'menu' ? 'block' : 'none';
  if (tab === 'orders') loadAdminOrders();
  if (tab === 'menu') loadAdminMenu();
}

function loadAdminOrders() {
  const container = document.getElementById('adminOrdersList');
  const orders = JSON.parse(localStorage.getItem('icyuzuzo_orders') || '[]');
  if (orders.length === 0) { container.innerHTML = '<p style="text-align:center;color:var(--gray);">No orders yet</p>'; return; }
  container.innerHTML = orders.map(o => renderOrderCard(o, true)).join('');
}

function updateOrderStatus(orderId, status) {
  const orders = JSON.parse(localStorage.getItem('icyuzuzo_orders') || '[]');
  const order = orders.find(o => o.id == orderId);
  if (order) {
    order.status = status;
    localStorage.setItem('icyuzuzo_orders', JSON.stringify(orders));
    showToast('Order status updated', 'success');
  }
}

function loadAdminMenu() {
  renderMenuItems(menuItems, 'adminMenuList');
}

function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3000);
}
