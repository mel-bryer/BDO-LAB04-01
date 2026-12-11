// ================= JavaScript TODOs =================
//Name: THWISAP NUMNIUM
//ID: 682115016
// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 1. Mobile nav toggle: toggle hidden on #navMobile and aria-expanded on #navToggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

if (navToggle && navMobile) {
  navToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if (expanded) {
      navMobile.setAttribute('hidden', '');
      navToggle.textContent = 'Menu';
    } else {
      navMobile.removeAttribute('hidden');
      navToggle.textContent = 'Close';
    }
  });
}

// 2. Accordion: one open at a time
const accButtons = document.querySelectorAll('.acc-btn');
function closeAllAcc() { 
  accButtons.forEach(btn => { 
    btn.setAttribute('aria-expanded', 'false'); 
    const p = document.getElementById(btn.getAttribute('aria-controls')); 
    if (p) p.hidden = true; 
  }); 
}

accButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    closeAllAcc();
    if (!isExpanded) {
      btn.setAttribute('aria-expanded', 'true');
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = false;
    }
  });
});

// 3. Modal: add X at the top right corner to close the modal.
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]'); 
  if (!opener) return;
  const id = opener.getAttribute('data-open'); 
  const dlg = document.getElementById(`modal-${id}`);
  if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
});

document.querySelectorAll('dialog').forEach(dlg => {
  dlg.addEventListener('click', e => {
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; 
    if (!inside) dlg.close();
  });
  
  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.setAttribute('aria-label', 'Close modal');
  closeBtn.setAttribute('type', 'button');
  closeBtn.style.width = '10%'
  closeBtn.innerHTML = '×';
  closeBtn.addEventListener('click', () => dlg.close());
  
  const modalContent = dlg.querySelector('.modal');
  if (modalContent) {
    modalContent.insertBefore(closeBtn, modalContent.firstChild);
  }
});

// 4. Slider for classes cards: translateX(-index*100%) on a track element
const grid = document.querySelector('.grid');
const prevBtn = document.querySelector('[data-prev]');
const nextBtn = document.querySelector('[data-next]');
const dotBtns = document.querySelectorAll('[data-dot]');
let currentSlide = 0;

function updateSlider() {
  const cards = grid.querySelectorAll('.card');
  cards.forEach((card, idx) => {
    if (idx === currentSlide) {
      card.style.display = 'block';
      card.style.animation = 'slideIn 0.5s ease-in-out';
    } else {
      card.style.display = 'none';
      card.style.animation = 'none';
    }
  });
  
  dotBtns.forEach((dot, idx) => {
    dot.setAttribute('aria-selected', idx === currentSlide ? 'true' : 'false');
  });
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    const cards = grid.querySelectorAll('.card');
    currentSlide = (currentSlide - 1 + cards.length) % cards.length;
    updateSlider();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    const cards = grid.querySelectorAll('.card');
    currentSlide = (currentSlide + 1) % cards.length;
    updateSlider();
  });
}

dotBtns.forEach(dot => {
  dot.addEventListener('click', () => {
    currentSlide = parseInt(dot.getAttribute('data-dot'));
    updateSlider();
  });
});

// Initialize slider - hide all cards except first one
updateSlider();

// Initialize slider - hide all cards except first one
updateSlider();
// 5. Form validation: email pattern + message min length; show #formErr role="alert"
const form = document.querySelector('form[novalidate]');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const errorMsg = document.getElementById('formErr');
    
    let hasError = false;
    
    // Validate name
    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      hasError = true;
    } else {
      nameInput.classList.remove('error');
    }
    
    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
      emailInput.classList.add('error');
      hasError = true;
    } else {
      emailInput.classList.remove('error');
    }
    
    // Validate message (min length 20)
    if (messageInput.value.length < 20) {
      messageInput.classList.add('error');
      hasError = true;
    } else {
      messageInput.classList.remove('error');
    }
    
    if (hasError) {
      errorMsg.hidden = false;
      errorMsg.setAttribute('role', 'alert');
    } else {
      errorMsg.hidden = true;
      alert('Form submitted successfully!');
      form.reset();
    }
  });
}