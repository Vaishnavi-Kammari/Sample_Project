/**
 * FoodieExpress — Application Logic
 * File: js/app.js
 *
 * Depends on: js/data.js (must load first)
 * Handles: rendering, filtering, cart, modals, toast
 */

/* ============================================================
   STATE
   ============================================================ */
let cart              = [];
let currentRestaurant = null;
let currentFilter     = 'all';
let currentSearch     = '';

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderRestaurants();
});

/* ============================================================
   RESTAURANT RENDERING
   ============================================================ */

/**
 * Build a single restaurant card HTML string.
 * @param {Object} r - Restaurant data object from RESTAURANTS array
 * @returns {string} HTML string
 */
function buildRestaurantCard(r) {
  return `
    <div class="restaurant-card" onclick="openMenu(${r.id})">
      <div class="rest-img">
        ${r.emoji}
        <div class="rest-tag">${r.tag}</div>
        <div class="rest-fav" onclick="toggleFavourite(event, this)">♡</div>
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-cuisine">${r.cuisine}</div>
        <div class="rest-meta">
          <div class="rest-rating">★ ${r.rating}</div>
          <div class="rest-time">⏱ ${r.time}</div>
          <div class="rest-delivery ${r.deliveryFree ? 'free' : ''}">
            ${r.deliveryFree ? '🛵 ' : ''}${r.delivery}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Filter RESTAURANTS by current category + search term, then render cards.
 */
function renderRestaurants() {
  const grid = document.getElementById('restaurants-grid');

  const filtered = RESTAURANTS.filter(r => {
    const matchCat    = currentFilter === 'all' || r.category === currentFilter;
    const matchSearch = r.name.toLowerCase().includes(currentSearch)
                     || r.cuisine.toLowerCase().includes(currentSearch);
    return matchCat && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--muted)">
        😕 No restaurants found. Try a different search or category.
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(buildRestaurantCard).join('');
}

/* ============================================================
   CATEGORY FILTER
   ============================================================ */

/**
 * Set active category and re-render restaurant list.
 * @param {string} cat  - Category key ('all' | 'biryani' | 'pizza' | …)
 * @param {HTMLElement} el - Clicked pill element
 */
function filterByCategory(cat, el) {
  currentFilter = cat;
  document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  renderRestaurants();
}

/* ============================================================
   SEARCH FILTER
   ============================================================ */

/**
 * Called by the search input's oninput event.
 * Reads the input value and re-renders the restaurant list.
 */
function filterRestaurants() {
  currentSearch = document.getElementById('search-input').value.toLowerCase().trim();
  renderRestaurants();
}

/* ============================================================
   FAVOURITES
   ============================================================ */

/**
 * Toggle heart icon on a restaurant card (UI only — no persistence).
 * @param {Event}       e   - Click event (stopped so card modal doesn't open)
 * @param {HTMLElement} btn - The heart button element
 */
function toggleFavourite(e, btn) {
  e.stopPropagation();
  const isFav = btn.textContent === '♥';
  btn.textContent = isFav ? '♡' : '♥';
  btn.style.color = isFav ? '' : 'var(--accent)';
  showToast(isFav ? 'Removed from favourites' : '❤️ Added to favourites!');
}

/* ============================================================
   MENU MODAL
   ============================================================ */

/**
 * Build menu HTML for a single menu category section.
 * @param {Object} cat - { cat: string, items: Array }
 * @param {string} restName - Name of the restaurant (used in addToCart)
 * @returns {string} HTML string
 */
function buildMenuSection(cat, restName) {
  const items = cat.items.map(item => `
    <div class="menu-item">
      <div class="menu-item-emoji">${item.emoji}</div>
      <div class="menu-item-info">
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-desc">${item.desc}</div>
      </div>
      <div class="menu-item-right">
        <div class="menu-item-price">₹${item.price}</div>
        <button
          class="add-btn"
          onclick="addToCart(
            '${item.name.replace(/'/g, "\\'")}',
            ${item.price},
            '${item.emoji}',
            '${restName.replace(/'/g, "\\'")}'
          ); event.stopPropagation()"
          aria-label="Add ${item.name} to cart"
        >+</button>
      </div>
    </div>
  `).join('');

  return `<div class="menu-section-title">${cat.cat}</div>${items}`;
}

/**
 * Open the menu slide-up panel for a given restaurant.
 * @param {number} id - Restaurant ID
 */
function openMenu(id) {
  currentRestaurant = RESTAURANTS.find(r => r.id === id);
  if (!currentRestaurant) return;

  document.getElementById('modal-rest-name').textContent = currentRestaurant.name;
  document.getElementById('modal-rest-meta').textContent =
    `${currentRestaurant.cuisine} · ★ ${currentRestaurant.rating} · ${currentRestaurant.time}`;

  const body = document.getElementById('menu-body');
  body.innerHTML = currentRestaurant.menu
    .map(cat => buildMenuSection(cat, currentRestaurant.name))
    .join('');

  document.getElementById('menu-overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

/** Close the menu modal. */
function closeMenu() {
  document.getElementById('menu-overlay').classList.remove('show');
  document.body.style.overflow = '';
}

/**
 * Close menu only when clicking directly on the dark overlay background.
 * @param {Event} e
 */
function closeMenuIfOverlay(e) {
  if (e.target === document.getElementById('menu-overlay')) {
    closeMenu();
  }
}

/* ============================================================
   CART
   ============================================================ */

/**
 * Add an item to the cart or increment its quantity if it already exists.
 * @param {string} name  - Item name
 * @param {number} price - Item unit price
 * @param {string} emoji - Emoji icon for display
 * @param {string} rest  - Restaurant name
 */
function addToCart(name, price, emoji, rest) {
  const existing = cart.find(i => i.name === name && i.rest === rest);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, emoji, rest, qty: 1 });
  }
  updateCartCount();
  showToast(`${emoji} ${name} added to cart!`);
}

/**
 * Change the quantity of a cart item by delta (+1 or -1).
 * Removes the item if quantity reaches 0.
 * @param {number} idx   - Index in the cart array
 * @param {number} delta - +1 or -1
 */
function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartCount();
  renderCart();
}

/** Sync the nav cart badge count with the current cart state. */
function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = total;
}

/** Open or close the cart side panel. */
function toggleCart() {
  const overlay = document.getElementById('cart-overlay');
  const isOpen  = overlay.classList.toggle('show');
  if (isOpen) {
    renderCart();
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

/**
 * Build the cart item list HTML.
 * @returns {string} HTML string
 */
function buildCartItems() {
  return cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-rest">${item.rest}</div>
      </div>
      <div class="cart-qty">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
        <div class="qty-num">${item.qty}</div>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)" aria-label="Increase quantity">+</button>
      </div>
      <div class="cart-item-price">₹${item.price * item.qty}</div>
    </div>
  `).join('');
}

/**
 * Build cart footer with subtotal, delivery fee, GST, total and checkout button.
 * @param {number} subtotal
 * @returns {string} HTML string
 */
function buildCartFooter(subtotal) {
  const delivery = subtotal > 299 ? 0 : 29;
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + delivery + tax;

  const deliveryDisplay = delivery === 0
    ? '<span style="color:#4ade80">Free</span>'
    : `₹${delivery}`;

  return `
    <div class="cart-summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
    <div class="cart-summary-row"><span>Delivery fee</span><span>${deliveryDisplay}</span></div>
    <div class="cart-summary-row"><span>GST (5%)</span><span>₹${tax}</span></div>
    <div class="cart-total-row"><span>Total</span><span>₹${total}</span></div>
    <button class="btn-checkout" onclick="placeOrder()">Place Order 🚀</button>
  `;
}

/** Render the full cart panel (items + footer). */
function renderCart() {
  const body   = document.getElementById('cart-body');
  const footer = document.getElementById('cart-footer');

  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty.<br>Add some delicious food!</p>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML   = buildCartItems();
  const subtotal   = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  footer.innerHTML = buildCartFooter(subtotal);
}

/* ============================================================
   ORDER PLACEMENT
   ============================================================ */

/** Clear cart and show the order confirmation modal. */
function placeOrder() {
  cart = [];
  updateCartCount();

  // Close cart panel
  document.getElementById('cart-overlay').classList.remove('show');
  document.body.style.overflow = '';

  // Show order modal
  document.getElementById('order-modal').classList.add('show');
}

/** Close the order confirmation modal. */
function closeOrderModal() {
  document.getElementById('order-modal').classList.remove('show');
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */

let toastTimer = null;

/**
 * Show a temporary toast notification.
 * @param {string} msg  - Message text to display
 * @param {string} icon - Optional emoji icon (default '✅')
 */
function showToast(msg, icon = '✅') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent  = msg;
  document.getElementById('toast-icon').textContent = icon;

  toast.classList.add('show');

  // Reset any existing timer
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
