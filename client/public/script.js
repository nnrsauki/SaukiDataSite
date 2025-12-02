// SAUKI DATA - iOS-Style Premium JavaScript
// Ultra-minimalist, Apple Human Interface Guidelines inspired

// ==================== DATA ====================
const dataPlans = {
  mtn: {
    name: 'MTN Products',
    plans: [
      { id: 'mtn-1gb', name: '1GB Data', duration: '30 days', price: 500 },
      { id: 'mtn-2gb', name: '2GB Data', duration: '30 days', price: 1000 },
      { id: 'mtn-5gb', name: '5GB Data', duration: '30 days', price: 2000 },
      { id: 'mtn-10gb', name: '10GB Data', duration: '30 days', price: 4000 }
    ]
  },
  airtel: {
    name: 'Airtel Products',
    plans: [
      { id: 'airtel-10gb', name: '10GB Data', duration: '30 days', price: 4000 },
      { id: 'airtel-25gb', name: '25GB Data', duration: '30 days', price: 10000 }
    ]
  },
  glo: {
    name: 'Glo Products',
    plans: [
      { id: 'glo-1gb', name: '1GB Data', duration: '30 days', price: 500 },
      { id: 'glo-5gb', name: '5GB Data', duration: '30 days', price: 2500 },
      { id: 'glo-10gb', name: '10GB Data', duration: '30 days', price: 4000 }
    ]
  },
  offers: {
    name: 'Current Offers',
    plans: [
      { id: 'offer-mtn-5gb', name: 'MTN 5GB Special', duration: '30 days', price: 1800 },
      { id: 'offer-airtel-15gb', name: 'Airtel 15GB Promo', duration: '30 days', price: 6000 },
      { id: 'offer-glo-8gb', name: 'Glo 8GB Weekend', duration: '7 days', price: 2000 }
    ]
  }
};

const paymentDetails = {
  accountNumber: '8164135836',
  bank: 'Opay / Sterling Bank',
  name: 'Abdullahi Adam Usman'
};

const whatsappNumber = '2348164135836';

// ==================== STATE ====================
let currentSection = 'home';
let selectedPlan = null;
let orderDetails = {};

// ==================== DOM ELEMENTS ====================
const elements = {
  navLinks: document.querySelectorAll('.nav-link'),
  sections: document.querySelectorAll('.section'),
  menuToggle: document.querySelector('.menu-toggle'),
  navLinksContainer: document.querySelector('.nav-links'),
  modalOverlay: document.getElementById('modal-overlay'),
  toast: document.getElementById('toast')
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initProductCards();
  initButtons();
  showSection('home');
});

// ==================== NAVIGATION ====================
function initNavigation() {
  elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      showSection(section);
      closeMobileMenu();
    });
  });

  if (elements.menuToggle) {
    elements.menuToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && elements.navLinksContainer.classList.contains('active')) {
      closeMobileMenu();
    }
  });
}

function showSection(sectionId) {
  currentSection = sectionId;
  
  elements.sections.forEach(section => {
    section.classList.remove('active');
  });
  
  elements.navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === sectionId) {
      link.classList.add('active');
    }
  });
  
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    setTimeout(() => {
      targetSection.classList.add('active');
    }, 50);
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  elements.navLinksContainer.classList.toggle('active');
  elements.menuToggle.classList.toggle('active');
}

function closeMobileMenu() {
  elements.navLinksContainer.classList.remove('active');
  elements.menuToggle.classList.remove('active');
}

// ==================== PRODUCT CARDS ====================
function initProductCards() {
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const network = card.dataset.network;
      if (network && dataPlans[network]) {
        openPlansModal(network);
      }
    });
  });
}

// ==================== MODALS ====================
function openModal(content) {
  const modalBody = document.getElementById('modal-body');
  const modalTitle = document.getElementById('modal-title');
  
  modalBody.innerHTML = content.body;
  modalTitle.textContent = content.title;
  
  elements.modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Re-initialize buttons in modal
  initModalButtons();
}

function closeModal() {
  elements.modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function initModalButtons() {
  // Close button
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  // Plan cards in modal
  const planCards = document.querySelectorAll('.plan-card');
  planCards.forEach(card => {
    card.addEventListener('click', () => {
      const planId = card.dataset.planId;
      const networkKey = card.dataset.network;
      selectPlan(networkKey, planId);
    });
  });
  
  // Copy button
  const copyBtn = document.getElementById('copy-account');
  if (copyBtn) {
    copyBtn.addEventListener('click', copyAccountNumber);
  }
  
  // I Have Paid button
  const paidBtn = document.getElementById('paid-btn');
  if (paidBtn) {
    paidBtn.addEventListener('click', openOrderForm);
  }
  
  // Preview Order button
  const previewBtn = document.getElementById('preview-order');
  if (previewBtn) {
    previewBtn.addEventListener('click', previewOrder);
  }
  
  // Proceed to WhatsApp button
  const whatsappBtn = document.getElementById('whatsapp-order');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', proceedToWhatsApp);
  }
  
  // Add ripple effect to all buttons in modal
  const buttons = document.querySelectorAll('.modal-body .btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', createRipple);
  });
}

// ==================== PLANS MODAL ====================
function openPlansModal(networkKey) {
  const network = dataPlans[networkKey];
  
  let plansHTML = network.plans.map(plan => `
    <div class="plan-card fade-in" data-plan-id="${plan.id}" data-network="${networkKey}" data-testid="plan-card-${plan.id}">
      <div class="plan-info">
        <h4 data-testid="plan-name-${plan.id}">${plan.name}</h4>
        <p data-testid="plan-duration-${plan.id}">Valid for ${plan.duration}</p>
      </div>
      <div class="plan-price" data-testid="plan-price-${plan.id}">${formatPrice(plan.price)}</div>
    </div>
  `).join('');
  
  openModal({
    title: network.name,
    body: `<div class="plans-list" data-testid="plans-list-${networkKey}">${plansHTML}</div>`
  });
}

function selectPlan(networkKey, planId) {
  const network = dataPlans[networkKey];
  const plan = network.plans.find(p => p.id === planId);
  
  if (plan) {
    selectedPlan = {
      network: network.name,
      ...plan
    };
    openPaymentModal();
  }
}

// ==================== PAYMENT MODAL ====================
function openPaymentModal() {
  const content = `
    <div class="payment-details" data-testid="payment-details">
      <div class="payment-row">
        <label>Account Number</label>
        <span data-testid="text-account-number">${paymentDetails.accountNumber}</span>
      </div>
      <div class="payment-row">
        <label>Bank</label>
        <span data-testid="text-bank-name">${paymentDetails.bank}</span>
      </div>
      <div class="payment-row">
        <label>Account Name</label>
        <span data-testid="text-account-name">${paymentDetails.name}</span>
      </div>
      <div class="payment-row">
        <label>Amount</label>
        <span data-testid="text-amount">${formatPrice(selectedPlan.price)}</span>
      </div>
    </div>
    <div class="payment-buttons">
      <button class="btn btn-full" id="copy-account" data-testid="button-copy-account">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="9" y="9" width="13" height="13" rx="2"/>
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
        </svg>
        Copy Account Number
      </button>
      <button class="btn btn-primary btn-full" id="paid-btn" data-testid="button-i-have-paid">
        I Have Paid
      </button>
    </div>
  `;
  
  openModal({
    title: 'Payment Instructions',
    body: content
  });
}

function copyAccountNumber() {
  navigator.clipboard.writeText(paymentDetails.accountNumber).then(() => {
    showToast('Account number copied!');
  }).catch(() => {
    showToast('Failed to copy');
  });
}

// ==================== ORDER FORM ====================
function openOrderForm() {
  const content = `
    <form class="order-form" id="order-form" data-testid="order-form">
      <div class="form-group">
        <label>Product</label>
        <div class="readonly-field" data-testid="text-order-product">${selectedPlan.network} - ${selectedPlan.name}</div>
      </div>
      <div class="form-group">
        <label>Price</label>
        <div class="readonly-field" data-testid="text-order-price">${formatPrice(selectedPlan.price)}</div>
      </div>
      <div class="form-group">
        <label>Name on Transfer Receipt</label>
        <input type="text" class="input-field" id="customer-name" placeholder="Enter your name" required data-testid="input-customer-name">
      </div>
      <div class="form-group">
        <label>Phone Number</label>
        <input type="tel" class="input-field" id="phone-number" placeholder="08012345678" required data-testid="input-phone-number">
      </div>
      <button type="button" class="btn btn-primary btn-full" id="preview-order" data-testid="button-preview-order">
        Preview Order
      </button>
    </form>
  `;
  
  openModal({
    title: 'Order Details',
    body: content
  });
}

function previewOrder() {
  const nameInput = document.getElementById('customer-name');
  const phoneInput = document.getElementById('phone-number');
  
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  
  // Validate
  if (!name) {
    showToast('Please enter your name');
    nameInput.focus();
    return;
  }
  
  if (!validateNigerianPhone(phone)) {
    showToast('Please enter a valid Nigerian phone number');
    phoneInput.focus();
    return;
  }
  
  orderDetails = {
    customerName: name,
    phoneNumber: formatPhoneNumber(phone),
    product: `${selectedPlan.network} ${selectedPlan.name} (${selectedPlan.duration})`,
    price: selectedPlan.price
  };
  
  openPreviewModal();
}

function validateNigerianPhone(phone) {
  // Remove spaces and dashes
  const cleaned = phone.replace(/[\s-]/g, '');
  // Nigerian phone: starts with 0 followed by 7,8,9 and 9 more digits OR +234...
  const pattern = /^(0[789][01]\d{8}|(\+?234)[789][01]\d{8})$/;
  return pattern.test(cleaned);
}

function formatPhoneNumber(phone) {
  const cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.startsWith('+234')) {
    return cleaned;
  } else if (cleaned.startsWith('234')) {
    return '+' + cleaned;
  } else if (cleaned.startsWith('0')) {
    return '+234' + cleaned.substring(1);
  }
  return cleaned;
}

// ==================== PREVIEW MODAL ====================
function openPreviewModal() {
  const content = `
    <div class="preview-card" data-testid="preview-card">
      <div class="preview-row">
        <label>Name on Transfer</label>
        <span data-testid="text-preview-name">${orderDetails.customerName}</span>
      </div>
      <div class="preview-row">
        <label>Product</label>
        <span data-testid="text-preview-product">${orderDetails.product}</span>
      </div>
      <div class="preview-row">
        <label>Price Paid</label>
        <span data-testid="text-preview-price">${formatPrice(orderDetails.price)}</span>
      </div>
      <div class="preview-row">
        <label>Phone Number</label>
        <span data-testid="text-preview-phone">${orderDetails.phoneNumber}</span>
      </div>
    </div>
    <button class="btn btn-primary btn-full" id="whatsapp-order" data-testid="button-whatsapp-order">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
      </svg>
      Proceed on WhatsApp
    </button>
  `;
  
  openModal({
    title: 'Order Preview',
    body: content
  });
}

function proceedToWhatsApp() {
  const message = `Hello Sauki Data Links,

I just made payment and would like to purchase data.

ORDER DETAILS:
Name on Transfer: ${orderDetails.customerName}
Product: ${orderDetails.product}
Price Paid: ${formatPrice(orderDetails.price)}
Phone Number: ${orderDetails.phoneNumber}

Thank you!`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappURL, '_blank');
  closeModal();
  showToast('Opening WhatsApp...');
}

// ==================== SUBSCRIBE ====================
function subscribeViaWhatsApp() {
  const phoneInput = document.getElementById('subscribe-phone');
  const phone = phoneInput ? phoneInput.value.trim() : '';
  
  if (phone && !validateNigerianPhone(phone)) {
    showToast('Please enter a valid phone number');
    return;
  }
  
  const message = phone 
    ? `Hello Sauki Data Links, I would like to subscribe for updates. My phone number is ${formatPhoneNumber(phone)}.`
    : `Hello Sauki Data Links, I would like to subscribe for updates.`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappURL, '_blank');
  showToast('Opening WhatsApp...');
}

// ==================== CONTACT ====================
function openWhatsAppChat() {
  const message = 'Hello Sauki Data Links, I have an inquiry.';
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
}

function callPhone() {
  window.location.href = `tel:+${whatsappNumber}`;
}

function sendEmail() {
  window.location.href = 'mailto:contact@saukidatalinks.com?subject=Inquiry';
}

// ==================== UTILITIES ====================
function formatPrice(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount).replace('NGN', '\u20A6');
}

function showToast(message) {
  const toast = elements.toast;
  toast.textContent = message;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 2500);
}

function createRipple(e) {
  const button = e.currentTarget;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  
  button.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// ==================== BUTTON INITIALIZATION ====================
function initButtons() {
  // Hero CTA
  const heroCta = document.getElementById('hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', () => showSection('buy-data'));
  }
  
  // Subscribe button
  const subscribeBtn = document.getElementById('subscribe-btn');
  if (subscribeBtn) {
    subscribeBtn.addEventListener('click', subscribeViaWhatsApp);
  }
  
  // Contact cards
  const whatsappContact = document.getElementById('contact-whatsapp');
  if (whatsappContact) {
    whatsappContact.addEventListener('click', openWhatsAppChat);
  }
  
  const phoneContact = document.getElementById('contact-phone');
  if (phoneContact) {
    phoneContact.addEventListener('click', callPhone);
  }
  
  const emailContact = document.getElementById('contact-email');
  if (emailContact) {
    emailContact.addEventListener('click', sendEmail);
  }
  
  // Modal overlay close on background click
  if (elements.modalOverlay) {
    elements.modalOverlay.addEventListener('click', (e) => {
      if (e.target === elements.modalOverlay) {
        closeModal();
      }
    });
  }
  
  // Add ripple to all buttons
  document.querySelectorAll('.btn, .hero-cta').forEach(btn => {
    btn.addEventListener('click', createRipple);
  });
}

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && elements.modalOverlay.classList.contains('active')) {
    closeModal();
  }
});
