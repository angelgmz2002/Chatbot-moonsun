// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== BURGER MENU =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.textContent = '☰';
  });
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#ff6b1a', '#ffb830', '#e8202a', '#c0000a'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (Math.random() * 10 + 8) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    container.appendChild(p);
  }
}
createParticles();

// ===== SCROLL REVEAL =====
function setupReveal() {
  const targets = document.querySelectorAll(
    '.card, .stat-card, .about-text, .section-header, .footer-brand, .footer-links, .footer-contact, .footer-newsletter'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
}
setupReveal();

// ===== STAT COUNTER =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased).toLocaleString();
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target === 100 ? '100%' : target.toLocaleString() + '+';
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}
animateCounters();

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== ADD TO CART =====
function addToCart(name) {
  showToast('🔥 ¡' + name + ' agregada al carrito!');
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('emailInput');
  showToast('✉️ ¡Gracias por suscribirte, ' + input.value.split('@')[0] + '!');
  input.value = '';
}

// ===== CHATBOT =====
const chatFab = document.getElementById('chatFab');
const chatWidget = document.getElementById('chatWidget');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatBadge = document.getElementById('chatBadge');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatMessages = document.getElementById('chatMessages');

chatFab.addEventListener('click', () => {
  chatWidget.classList.add('open');
  chatFab.classList.add('open');
  chatBadge.style.display = 'none';
});

chatCloseBtn.addEventListener('click', () => {
  chatWidget.classList.remove('open');
  chatFab.classList.remove('open');
});

function sendSuggestion(text) {
  chatInput.value = text;
  handleChatSubmit();
}

function handleChatSubmit() {
  const mensaje = chatInput.value.trim();
  if (!mensaje) return;

  // Añadir mensaje del usuario
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.textContent = mensaje;
  chatMessages.appendChild(userMsg);

  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Generar respuesta del bot
  let respuesta = "Lo siento, aún estoy aprendiendo, ¿Puedes ser más claro?.";
  let texto = mensaje.toLowerCase();

  if(texto.includes("hola") || texto.includes("buenas")) {
      respuesta = "¡Hola! 🌙 Bienvenido a MoonSun 🍭";
  } else if(texto.includes("venden")) {
      respuesta = "En MoonSun nos dedicamos a la venta de paletas artesanales, están super ricas ¿Las has probado?";
  } else if(texto.includes("sabor")) {
      respuesta = "Tenemos mango 🥭, tamarindo 🌶️, sandía 🍉 y chamoy explosivo 🔥";
  } else if(texto.includes("envio") || texto.includes("envío")) {
      respuesta = "Hacemos envíos sin costo en la CDMX, para el resto de la república tiene costo extra";
  } else if(texto.includes("proveedor") || texto.includes("mayoreo")) {
      respuesta = "Con gusto pordemos ayudarte, por favor envíanos un mensaje con todos los datos para hacerte la cotización sin costo a la siguiente dirección: moonsunventas@msn.com.mx ";
  } else if(texto.includes("precio") || texto.includes("costo") || texto.includes("cuestan")) {
      respuesta = "Nuestras paletas cuestan desde $35 😄";
  } else if(texto.includes("horario") || texto.includes("abren") || texto.includes("cierran")) {
      respuesta = "Abrimos de 10 AM a 9 PM ⏰";
  } else if(texto.includes("ubicacion") || texto.includes("ubicación") || texto.includes("donde")) {
      respuesta = "Estamos en Cuajimalpa, CDMX 📍";
  } else if(texto.includes("instagram") || texto.includes("redes")) {
      respuesta = "Síguenos como @moonsun 🍭";
  } else if(texto.includes("favorit")) {
      respuesta = "¡Todos amamos Chamoy explosivo!🍭";
  } else if(texto.includes("bye") || texto.includes("adios") || texto.includes("adiós")) {
      respuesta = "Nos vemos, sigue disfrutando con MoonSun";
  }

  // Mostrar respuesta después de un delay
  setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-msg bot';
      botMsg.innerHTML = `<span>${respuesta}</span>`;
      chatMessages.appendChild(botMsg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 600);
}

chatSendBtn.addEventListener('click', handleChatSubmit);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleChatSubmit();
});
