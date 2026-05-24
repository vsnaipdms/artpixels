/*
  ArtPixels - Main Script
  Shared functionality across all pages.
*/

document.addEventListener('DOMContentLoaded', function () {

  // --- Mobile Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navOverlay = document.createElement('div');
  navOverlay.className = 'nav-overlay';
  document.body.appendChild(navOverlay);

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      navLinks.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
  }

  navOverlay.addEventListener('click', function () {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    this.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- Active Nav Link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // --- Header Scroll Effect ---
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- Back to Top Button ---
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" fill="currentColor"/></svg>';
  backToTop.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Animate on Scroll ---
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (animateElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(el => observer.observe(el));
  }

  // --- Lightbox ---
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <span class="lightbox-close">&times;</span>
    <img src="" alt="Gallery Image">
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('img');

  document.addEventListener('click', function (e) {
    const galleryItem = e.target.closest('.gallery-item');
    if (galleryItem) {
      const img = galleryItem.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === this) {
      this.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // --- Floating WhatsApp Tooltip Auto-hide ---
  const whatsappTooltip = document.querySelector('.whatsapp-float-tooltip');
  if (whatsappTooltip) {
    setTimeout(() => {
      whatsappTooltip.style.display = 'none';
    }, 8000);
  }

  // --- Counter Animation for Stats ---
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString();
    }, 16);
  }

  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
  }

  // --- Product Detail Page ---
  const detailContainer = document.querySelector('.product-detail');
  if (detailContainer) {
    loadProductDetail();
  }

  // --- Shop Page ---
  const shopContainer = document.querySelector('.products-grid');
  if (shopContainer && shopContainer.classList.contains('shop-products')) {
    initShop();
  }

  // --- Gallery Page ---
  const galleryContainer = document.querySelector('.gallery-grid');
  if (galleryContainer && galleryContainer.classList.contains('gallery-page-grid')) {
    loadGalleryPage();
  }

  // --- Contact Form ---
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const name = formData.get('name') || '';
      const phone = formData.get('phone') || '';
      const service = formData.get('service') || '';
      const message = formData.get('message') || '';

      let msg = `Hello ArtPixels! I'm interested in your services.\n\n`;
      msg += `*Name:* ${name}\n`;
      msg += `*Phone:* ${phone}\n`;
      if (service) msg += `*Service:* ${service}\n`;
      if (message) msg += `*Message:* ${message}\n`;
      msg += `\nPlease contact me. Thank you!`;

      window.open(`https://wa.me/919666311165?text=${encodeURIComponent(msg)}`, '_blank');

      showToast('Message sent via WhatsApp!');
      this.reset();
    });
  }

  // --- Testimonials Page / Section ---
  const testimonialGrid = document.querySelector('.testimonials-grid');
  if (testimonialGrid && typeof testimonials !== 'undefined') {
    loadTestimonials(testimonialGrid);
  }
});

function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  if (!productId) {
    document.querySelector('.product-detail').innerHTML = '<p class="container" style="text-align:center;padding:3rem 0">Product not found. <a href="shop.html">Browse our services</a></p>';
    return;
  }

  const product = getProductById(productId);
  if (!product) {
    document.querySelector('.product-detail').innerHTML = '<p class="container" style="text-align:center;padding:3rem 0">Product not found. <a href="shop.html">Browse our services</a></p>';
    return;
  }

  document.title = `${product.name} - ArtPixels`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = product.description;

  const imageContainer = document.querySelector('.product-detail-image');
  const infoContainer = document.querySelector('.product-detail-info');

  if (imageContainer) {
    imageContainer.innerHTML = `
      <img src="${product.image}" alt="${product.name}"
           onerror="this.src='https://artpixels.co/cdn/shop/files/placeholder.jpg'">
    `;
  }

  if (infoContainer) {
    infoContainer.innerHTML = `
      <div class="product-detail-category">${product.category}</div>
      <h1 class="product-detail-title">${product.name}</h1>
      <p class="product-detail-desc">${product.description}</p>
      <div class="product-detail-price">
        <span class="current-price">Starting from ₹${product.price.toLocaleString()}</span>
        <span class="old-price">₹${product.oldPrice.toLocaleString()}</span>
      </div>
      <div class="product-options">
        <label for="size">Select Size</label>
        <select id="size">
          <option value="A4 Size">A4 Size</option>
          <option value="A3 Size">A3 Size</option>
          <option value="12x18 inches">12x18 inches</option>
          <option value="16x20 inches">16x20 inches</option>
          <option value="24 inches Canvas">24 inches Canvas</option>
          <option value="Custom Size">Custom Size</option>
        </select>
      </div>
      <div class="product-options">
        <label>Quantity</label>
        <div class="qty-selector">
          <button class="qty-btn" onclick="adjustQty(-1)" id="qtyMinus">−</button>
          <input type="text" class="qty-input" id="qtyInput" value="1" readonly>
          <button class="qty-btn" onclick="adjustQty(1)" id="qtyPlus">+</button>
        </div>
      </div>
      <div class="product-options">
        <label for="notes">Special Instructions (optional)</label>
        <textarea id="notes" rows="3" placeholder="Any specific requirements or references..."></textarea>
      </div>
      <div class="product-actions-detail">
        <button class="btn btn-primary" onclick="handleAddToCart(productId=${product.id})">
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/></svg>
          Add to Cart
        </button>
        <button class="btn btn-whatsapp" onclick="handleWhatsAppOrder(productId=${product.id})">
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/></svg>
          Order on WhatsApp
        </button>
      </div>
      <div class="product-detail-meta">
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Delivery:</strong> Free Delivery All Over India</p>
        <p><strong>Location:</strong> Hyderabad, Telangana</p>
        ${product.badge ? `<p><strong>Tag:</strong> ${product.badge}</p>` : ''}
      </div>
    `;
  }

  // Load related products
  loadRelatedProducts(product);
}

function loadRelatedProducts(product) {
  const container = document.querySelector('.related-products-grid');
  if (!container) return;

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  if (related.length === 0) {
    const randomOthers = products.filter(p => p.id !== product.id);
    related.push(...randomOthers.slice(0, 4));
  }

  container.innerHTML = related.map(p => `
    <div class="product-card">
      <div class="product-badge badge-${p.badge.toLowerCase()}">${p.badge}</div>
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
             onerror="this.src='https://artpixels.co/cdn/shop/files/placeholder.jpg'">
        <div class="product-actions-overlay">
          <a href="product-detail.html?id=${p.id}" class="btn btn-sm btn-outline">View</a>
          <button class="btn btn-sm btn-primary" onclick="addToCart(${JSON.stringify(p).replace(/"/g, "'")})">Add to Cart</button>
        </div>
      </div>
      <div class="product-details">
        <div class="product-category">${p.category}</div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-price">
          <span class="current-price">₹${p.price.toLocaleString()}</span>
          <span class="old-price">₹${p.oldPrice.toLocaleString()}</span>
        </div>
        <div class="product-actions">
          <a href="product-detail.html?id=${p.id}" class="btn btn-sm btn-dark">View Details</a>
          <button class="btn btn-sm btn-cart" onclick="addToCart(${JSON.stringify(p).replace(/"/g, "'")})">Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function handleAddToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const size = document.getElementById('size')?.value || 'A4 Size';
  const qty = parseInt(document.getElementById('qtyInput')?.value || '1');
  const notes = document.getElementById('notes')?.value || '';
  addToCart(product, size, qty, notes);
}

function handleWhatsAppOrder(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const size = document.getElementById('size')?.value || 'A4 Size';
  const qty = parseInt(document.getElementById('qtyInput')?.value || '1');
  const notes = document.getElementById('notes')?.value || '';
  openWhatsApp(product, size, qty, notes);
}

function adjustQty(delta) {
  const input = document.getElementById('qtyInput');
  const val = parseInt(input.value) + delta;
  if (val >= 1) input.value = val;
}

function initShop() {
  const container = document.querySelector('.shop-products');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('.shop-search input');

  let activeCategory = 'All';
  let searchTerm = '';

  function renderProducts() {
    const filtered = products.filter(p => {
      const matchCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:3rem 1rem">
          <h3 style="margin-bottom:0.5rem">No services found</h3>
          <p style="color:var(--gray-600)">Try a different category or search term</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(p => `
      <div class="product-card animate-on-scroll">
        <div class="product-badge badge-${p.badge.toLowerCase()}">${p.badge}</div>
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy"
               onerror="this.src='https://artpixels.co/cdn/shop/files/placeholder.jpg'">
          <div class="product-actions-overlay">
            <a href="product-detail.html?id=${p.id}" class="btn btn-sm btn-outline">View Details</a>
            <button class="btn btn-sm btn-primary" onclick="addToCart({id:${p.id},name:'${p.name}',category:'${p.category}',price:${p.price},image:'${p.image}'})">Add to Cart</button>
          </div>
        </div>
        <div class="product-details">
          <div class="product-category">${p.category}</div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-price">
            <span class="current-price">₹${p.price.toLocaleString()}</span>
            <span class="old-price">₹${p.oldPrice.toLocaleString()}</span>
          </div>
          <div class="product-actions">
            <a href="product-detail.html?id=${p.id}" class="btn btn-sm btn-dark">View Details</a>
            <button class="btn btn-sm btn-whatsapp" onclick="openWhatsApp({id:${p.id},name:'${p.name}',category:'${p.category}',price:${p.price}})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Re-trigger animation
    setTimeout(() => {
      document.querySelectorAll('.animate-on-scroll').forEach(el => el.classList.add('visible'));
    }, 100);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      activeCategory = this.dataset.category || 'All';
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchTerm = this.value;
      renderProducts();
    });
  }

  renderProducts();
}

function loadGalleryPage() {
  const container = document.querySelector('.gallery-page-grid');
  if (!container || typeof galleryImages === 'undefined') return;

  container.innerHTML = galleryImages.map(img => `
    <div class="gallery-item">
      <img src="${img.src}" alt="${img.alt}" loading="lazy"
           onerror="this.src='https://artpixels.co/cdn/shop/files/placeholder.jpg'">
      <div class="gallery-overlay">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </div>
    </div>
  `).join('');
}

function loadTestimonials(container) {
  if (typeof testimonials === 'undefined') return;
  container.innerHTML = testimonials.map(t => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const initials = t.name.split(' ').map(n => n[0]).join('');
    return `
      <div class="testimonial-card animate-on-scroll">
        <div class="testimonial-stars">${stars}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${initials}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-location">${t.location}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  setTimeout(() => {
    document.querySelectorAll('.testimonials-grid .animate-on-scroll').forEach(el => el.classList.add('visible'));
  }, 200);
}
