/* ============================================================
   HYDRA MINI TRANSPORT — Main JavaScript
   ============================================================ */

'use strict';

// ── Vehicle Data ────────────────────────────────────────────
const VEHICLES = {
  1: {
    id: 1,
    name:     'Mini Box Cargo',
    img:      'miniboxcargo.png',
    route:    'Chennai → Hyderabad',
    capacity: 'Up to 600 kg',
    type:     'Closed Container',
    price:    '₹7,999',
    pickup:   'Doorstep pickup within Chennai city limits',
    delivery: 'Delivered to your address in Hyderabad',
    safety:   'Cargo secured inside closed box container. Waterproof and tamper-proof.',
    service:  'Mini Household / Light Cargo'
  },
  2: {
    id: 2,
    name:     'Pickup Load Carrier',
    img:      'pickupload.png',
    route:    'Chennai → Hyderabad',
    capacity: 'Up to 1 Ton',
    type:     'Open Flatbed',
    price:    '₹11,999',
    pickup:   'Doorstep pickup within Chennai city limits',
    delivery: 'Delivered to your address in Hyderabad',
    safety:   'Cargo tied with heavy-duty ratchet straps. Tarpaulin cover available.',
    service:  'Room Shifting / Light Commercial'
  },
  3: {
    id: 3,
    name:     'Medium Goods Truck',
    img:      'mediumgoods.png',
    route:    'Chennai → Hyderabad',
    capacity: 'Up to 2 Ton',
    type:     'Open High-Deck',
    price:    '₹18,999',
    pickup:   'Doorstep pickup within Chennai city limits',
    delivery: 'Delivered to your address in Hyderabad',
    safety:   'High-deck open body with safety rails. Padded loading assistance available.',
    service:  'Full House Shifting / Medium Cargo'
  },
  4: {
    id: 4,
    name:     'Heavy Cargo Truck',
    img:      'heavycargo.png',
    route:    'Chennai → Hyderabad',
    capacity: 'Up to 5 Ton',
    type:     'Steel Cage Body',
    price:    '₹32,999',
    pickup:   'Doorstep pickup within Chennai city limits',
    delivery: 'Delivered to your address in Hyderabad',
    safety:   'Heavy steel cage body. GPS-monitored. Professional loading crew available.',
    service:  'Industrial / Heavy Commercial Cargo'
  }
};

// ── Booking State ───────────────────────────────────────────
let bookingItems = {};  // { vehicleId: vehicle }

// ── DOM Ready ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroEffect();
  initSmoothScroll();
  initActiveNav();
  initHamburger();
});

/* ── Navbar scroll effect ─────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ── Hero parallax ────────────────────────────────────────── */
function initHeroEffect() {
  const hero = document.querySelector('.hero');
  if (hero) setTimeout(() => hero.classList.add('loaded'), 100);
}

/* ── Smooth Scroll for anchor links ──────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 75;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile nav
      document.getElementById('nav-links').classList.remove('open');
    });
  });
}

/* ── Active Nav highlight ─────────────────────────────────── */
function initActiveNav() {
  const sections = ['home', 'vehicles', 'how-it-works', 'why-us'];
  const links = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* ── Hamburger menu ───────────────────────────────────────── */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

/* ============================================================
   VEHICLE MODAL
   ============================================================ */
function openModal(vehicleId) {
  const v = VEHICLES[vehicleId];
  if (!v) return;

  const alreadyAdded = !!bookingItems[vehicleId];
  const btnLabel = alreadyAdded ? '✓ Added to Booking' : 'Add to Booking';
  const btnClass = alreadyAdded ? 'btn btn-outline-green btn-block' : 'btn btn-primary btn-block';

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-vehicle-header">
      <div class="modal-img-wrap">
        <img src="${v.img}" alt="${v.name}" />
      </div>
      <div class="modal-title-area">
        <span class="modal-route-badge">
          <i class="fas fa-route"></i> ${v.route}
        </span>
        <h2 class="modal-vehicle-name">${v.name}</h2>
        <div class="modal-vehicle-price">
          <span class="price-from">Starting from</span>
          <span class="price-value">${v.price}</span>
        </div>
        <button class="${btnClass}" id="modal-add-btn" onclick="addToBookingFromModal(${vehicleId})">
          <i class="fas fa-${alreadyAdded ? 'check' : 'plus'}"></i> ${btnLabel}
        </button>
      </div>
    </div>

    <div class="modal-details-grid">
      <div class="modal-detail-item">
        <span class="modal-detail-label">Maximum Capacity</span>
        <span class="modal-detail-value"><i class="fas fa-weight-hanging"></i>${v.capacity}</span>
      </div>
      <div class="modal-detail-item">
        <span class="modal-detail-label">Vehicle Type</span>
        <span class="modal-detail-value"><i class="fas fa-truck"></i>${v.type}</span>
      </div>
      <div class="modal-detail-item">
        <span class="modal-detail-label">Service Type</span>
        <span class="modal-detail-value"><i class="fas fa-box"></i>${v.service}</span>
      </div>
      <div class="modal-detail-item">
        <span class="modal-detail-label">Route</span>
        <span class="modal-detail-value"><i class="fas fa-route"></i>${v.route}</span>
      </div>
      <div class="modal-detail-item">
        <span class="modal-detail-label">Pickup</span>
        <span class="modal-detail-value" style="font-size:13px">${v.pickup}</span>
      </div>
      <div class="modal-detail-item">
        <span class="modal-detail-label">Delivery</span>
        <span class="modal-detail-value" style="font-size:13px">${v.delivery}</span>
      </div>
      <div class="modal-detail-item" style="grid-column: 1/-1">
        <span class="modal-detail-label">Safety Information</span>
        <span class="modal-detail-value" style="font-size:13px"><i class="fas fa-shield-alt"></i>${v.safety}</span>
      </div>
    </div>
  `;

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function addToBookingFromModal(vehicleId) {
  addToBooking(vehicleId);
  // Update modal button
  const btn = document.getElementById('modal-add-btn');
  if (btn) {
    btn.className = 'btn btn-outline-green btn-block';
    btn.innerHTML = '<i class="fas fa-check"></i> ✓ Added to Booking';
  }
}

/* ============================================================
   BOOKING LOGIC
   ============================================================ */
function addToBooking(vehicleId) {
  const v = VEHICLES[vehicleId];
  if (!v) return;

  if (bookingItems[vehicleId]) {
    // Already added — show notification
    showToast(`${v.name} is already in your booking!`);
    return;
  }

  bookingItems[vehicleId] = v;

  // Update card button
  const card = document.querySelector(`.vehicle-card[data-vehicle="${vehicleId}"]`);
  if (card) {
    const btn = card.querySelector('.add-booking-btn');
    if (btn) {
      btn.classList.add('added');
      btn.innerHTML = '<i class="fas fa-check"></i> Added ✓';
    }
  }

  updateBookingWidget();
  updateBookingPanel();
  showToast(`${v.name} added to your booking!`);
}

function removeFromBooking(vehicleId) {
  delete bookingItems[vehicleId];

  // Reset card button
  const card = document.querySelector(`.vehicle-card[data-vehicle="${vehicleId}"]`);
  if (card) {
    const btn = card.querySelector('.add-booking-btn');
    if (btn) {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="fas fa-plus"></i> Add to Booking';
    }
  }

  updateBookingWidget();
  updateBookingPanel();
}

function updateBookingWidget() {
  const count  = Object.keys(bookingItems).length;
  const widget = document.getElementById('booking-widget');
  const countEl = document.getElementById('booking-count');

  if (count > 0) {
    widget.classList.add('visible');
    countEl.textContent = count + (count === 1 ? ' Vehicle' : ' Vehicles');
  } else {
    widget.classList.remove('visible');
    // Close panel if open
    document.getElementById('booking-panel').classList.remove('open');
    document.getElementById('booking-widget-inner')?.classList.remove('open');
  }
}

function updateBookingPanel() {
  const body   = document.getElementById('booking-panel-body');
  const footer = document.getElementById('booking-panel-footer');
  const total  = document.getElementById('booking-total');
  const items  = Object.values(bookingItems);

  if (items.length === 0) {
    body.innerHTML = '<p class="booking-empty">No vehicles selected yet.<br />Browse our fleet below.</p>';
    if (footer) footer.style.display = 'none';
    return;
  }

  body.innerHTML = items.map(v => `
    <div class="booking-item">
      <div class="booking-item-img">
        <img src="${v.img}" alt="${v.name}" />
      </div>
      <div class="booking-item-info">
        <div class="booking-item-name">${v.name}</div>
        <div class="booking-item-detail"><i class="fas fa-route" style="color:var(--green-dark);margin-right:4px;font-size:10px"></i>${v.route}</div>
        <div class="booking-item-detail"><i class="fas fa-weight-hanging" style="color:var(--green-dark);margin-right:4px;font-size:10px"></i>${v.capacity}</div>
        <div class="booking-item-price">${v.price}</div>
      </div>
      <button class="booking-item-remove" onclick="removeFromBooking(${v.id})" title="Remove">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join('');

  if (footer) {
    footer.style.display = 'flex';
    footer.style.flexDirection = 'column';
    footer.style.gap = '10px';
  }
  if (total) {
    total.textContent = `Total Selected: ${items.length} Vehicle${items.length !== 1 ? 's' : ''}`;
  }
}

function toggleBookingSummary() {
  const panel   = document.getElementById('booking-panel');
  const trigger = document.querySelector('.booking-widget-inner');
  const isOpen  = panel.classList.contains('open');

  panel.classList.toggle('open', !isOpen);
  if (trigger) trigger.classList.toggle('open', !isOpen);
}

function continueBooking() {
  // Close booking panel
  document.getElementById('booking-panel').classList.remove('open');
  // Show demo modal
  document.getElementById('booking-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  document.getElementById('booking-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Close modal on Escape ────────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeBookingModal();
    document.getElementById('booking-panel').classList.remove('open');
  }
});

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(message) {
  // Remove existing toast
  const existing = document.getElementById('hydra-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'hydra-toast';
  toast.style.cssText = `
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--green-deep, #0a2e1a);
    color: #fff;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 14px;
    font-weight: 600;
    z-index: 2000;
    box-shadow: 0 8px 24px rgba(0,0,0,.3);
    opacity: 0;
    transition: all .3s ease;
    white-space: nowrap;
    border: 1px solid rgba(0,200,150,.4);
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  // Animate out
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* ============================================================
   INTERSECTION OBSERVER — Card entrance animation
   ============================================================ */
(function initAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      opacity: 0;
      transform: translateY(30px);
    }
    .animate-in.visible {
      opacity: 1;
      transform: translateY(0);
      transition: opacity .55s ease, transform .55s ease;
    }
  `;
  document.head.appendChild(style);

  const animEls = document.querySelectorAll(
    '.feature-card, .vehicle-card, .step, .trust-inner, .route-visual'
  );
  animEls.forEach((el, i) => {
    el.classList.add('animate-in');
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animEls.forEach(el => observer.observe(el));
})();
