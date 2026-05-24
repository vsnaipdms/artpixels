/*
  ArtPixels - Cart Module
  Handles cart state in localStorage, add/remove/update items, and WhatsApp checkout.
*/

const CART_KEY = 'artpixels_cart';
const WHATSAPP_NUMBER = '919666311165';

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(product, size = 'A4 Size', quantity = 1, notes = '') {
  const cart = getCart();
  const existingIndex = cart.findIndex(item => item.id === product.id && item.size === size);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
    if (notes) cart[existingIndex].notes = notes;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      size: size,
      quantity: quantity,
      notes: notes
    });
  }

  saveCart(cart);
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId, size) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  saveCart(cart);
  renderCartPage();
}

function updateQuantity(productId, size, delta) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId && item.size === size);
  if (item) {
    item.quantity = Math.max(1, item.quantity + delta);
    saveCart(cart);
    renderCartPage();
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
  renderCartPage();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function buildWhatsAppCheckoutMessage() {
  const cart = getCart();
  if (cart.length === 0) return '';

  let msg = 'Hello ArtPixels! I would like to place an order:\n\n';
  msg += '*Order Details:*\n';

  cart.forEach((item, index) => {
    msg += `\n${index + 1}. *${item.name}*`;
    msg += `\n   Category: ${item.category}`;
    msg += `\n   Size: ${item.size}`;
    msg += `\n   Qty: ${item.quantity}`;
    msg += `\n   Price: ₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;
    if (item.notes) {
      msg += `\n   Notes: ${item.notes}`;
    }
  });

  const total = getCartTotal();
  msg += `\n\n*Total Amount: ₹${total}*`;
  msg += `\n*Delivery:* Free Delivery All Over India`;
  msg += `\n*Location:* Hyderabad, Telangana`;
  msg += `\n\nPlease confirm my order. Thank you!`;

  return encodeURIComponent(msg);
}

function checkoutOnWhatsApp() {
  const message = buildWhatsAppCheckoutMessage();
  if (!message) {
    showToast('Your cart is empty!');
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

function openWhatsApp(product = null, size = 'A4 Size', quantity = 1, notes = '') {
  let msg;
  if (product) {
    msg = `Hello ArtPixels! I'm interested in:\n\n`;
    msg += `*${product.name}*\n`;
    msg += `Category: ${product.category}\n`;
    msg += `Size: ${size}\n`;
    msg += `Quantity: ${quantity}\n`;
    msg += `Price: ₹${product.price} each\n`;
    if (notes) msg += `Notes: ${notes}\n`;
    msg += `\n*Delivery:* Free Delivery All Over India`;
    msg += `\n*Location:* Hyderabad, Telangana`;
  } else {
    msg = 'Hello ArtPixels! I would like to know more about your custom art services.';
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function renderCartPage() {
  const container = document.querySelector('.cart-items-container');
  const summaryContainer = document.querySelector('.cart-summary');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added any art services yet. Explore our collection!</p>
        <a href="shop.html" class="btn btn-primary">Browse Art Services</a>
      </div>
    `;
    if (summaryContainer) {
      summaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        <div class="cart-summary-row"><span>Subtotal</span><span>₹0</span></div>
        <div class="cart-summary-row"><span>Delivery</span><span>Free</span></div>
        <div class="cart-summary-row total"><span>Total</span><span>₹0</span></div>
      `;
    }
    return;
  }

  let itemsHtml = '';
  let totalAmount = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalAmount += itemTotal;

    itemsHtml += `
      <div class="cart-item" data-id="${item.id}" data-size="${item.size}">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy"
               onerror="this.src='https://artpixels.co/cdn/shop/files/placeholder.jpg'">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">Category: ${item.category} | Size: ${item.size}</div>
          ${item.notes ? `<div class="cart-item-meta">Notes: ${item.notes}</div>` : ''}
          <div class="cart-item-price">₹${itemTotal.toLocaleString()}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">−</button>
            <input type="text" class="qty-input" value="${item.quantity}" readonly>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')">Remove</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = `<div class="cart-items">${itemsHtml}</div>`;

  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <h3>Order Summary</h3>
      <div class="cart-summary-row"><span>Subtotal</span><span>₹${totalAmount.toLocaleString()}</span></div>
      <div class="cart-summary-row"><span>Delivery</span><span>Free</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>₹${totalAmount.toLocaleString()}</span></div>
      <button class="btn btn-whatsapp" onclick="checkoutOnWhatsApp()">
        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/></svg>
        Order on WhatsApp
      </button>
      <button class="btn btn-outline" onclick="clearCart()">Clear Cart</button>
      <a href="shop.html" class="btn btn-outline" style="text-align:center;display:flex">Continue Shopping</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', updateCartCount);
