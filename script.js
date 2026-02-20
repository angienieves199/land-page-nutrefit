/* ============================================
   NUTREFIT - Landing Page Script
   Configuración editable para WhatsApp
   ============================================ */

// ⚠️ EDITA ESTE NÚMERO - Formato: código país + número sin espacios
// Ejemplo Argentina: 5491112345678
// Ejemplo México: 5215512345678
// Ejemplo España: 34612345678
const WHATSAPP_NUMBER = '5491112345678';

// Mensaje prellenado para WhatsApp (Nutrefit)
const WHATSAPP_MESSAGE = 'Hola 💚 Quiero empezar con Nutrefit y recibir más información.';

// Mensaje prellenado para WhatsApp (Ebook)
const WHATSAPP_MESSAGE_EBOOK = 'Hola 💛 Quiero el ebook de recetas saludables de Nutrefit. ¿Me das info de precio?';

// Genera el enlace completo de WhatsApp
function getWhatsAppLink() {
  const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// Genera el enlace de WhatsApp para el ebook
function getWhatsAppLinkEbook() {
  const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE_EBOOK);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

// ============================================
// Asignar enlaces de WhatsApp a todos los botones
// ============================================
function initWhatsAppButtons() {
  const whatsappLink = getWhatsAppLink();
  
  // Seleccionar todos los elementos que deben abrir WhatsApp
  const buttons = [
    document.getElementById('hero-cta'),
    document.getElementById('benefits-cta'),
    document.getElementById('cta-button'),
    document.getElementById('final-cta'),
    document.getElementById('whatsapp-float'),
    document.querySelector('.header__cta')
  ];

  buttons.forEach(btn => {
    if (btn) {
      btn.href = whatsappLink;
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Botones del ebook (mensaje distinto)
  const ebookButtons = document.querySelectorAll('.btn-ebook-whatsapp');
  const ebookLink = getWhatsAppLinkEbook();
  ebookButtons.forEach(btn => {
    if (btn) {
      btn.href = ebookLink;
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

// ============================================
// Header sticky - cambio de estilo al hacer scroll
// ============================================
function initStickyHeader() {
  const header = document.getElementById('header');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// ============================================
// FAQ Acordeón - abrir/cerrar preguntas
// ============================================
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Cerrar todos
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Abrir el clicado si estaba cerrado
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// Animaciones al scroll - reveal elements
// ============================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.problem__card, .solution__content, .benefit__card, .ebook, .step, .testimonial, .faq__item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ============================================
// Botones interactivos - Like en testimonios
// ============================================
function initInteractiveButtons() {
  const likeButtons = document.querySelectorAll('.btn-like');

  likeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const countEl = btn.querySelector('.btn-interactive__count');
      const isActive = btn.classList.toggle('active');

      if (countEl) {
        let count = parseInt(countEl.textContent) || 0;
        count = isActive ? count + 1 : count - 1;
        countEl.textContent = Math.max(0, count);
      }
    });
  });

  // Efecto ripple en botones interactivos
  document.querySelectorAll('.btn-interactive').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.left = (e.clientX - rect.left - 10) + 'px';
      ripple.style.top = (e.clientY - rect.top - 10) + 'px';
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });
}

// ============================================
// Smooth scroll para enlaces internos
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// Ebook section - Tabs interactivos
// ============================================
function initEbookTabs() {
  const tabs = document.querySelectorAll('.ebook__tab');
  const panels = document.querySelectorAll('.ebook__panel');

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      if (panels[index]) panels[index].classList.add('active');
    });
  });
}

// ============================================
// Inicializar todo al cargar la página
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppButtons();
  initStickyHeader();
  initFAQ();
  initScrollReveal();
  initInteractiveButtons();
  initEbookTabs();
  initSmoothScroll();
});
