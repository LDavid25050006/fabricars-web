/* ══════════════════════════════════════════
   FABRICARS — app.js
   ══════════════════════════════════════════ */

/* ─────────────────────────────────────────
   CONFIG
   Actualiza estos valores con los datos
   reales del cliente antes de publicar.
   ───────────────────────────────────────── */
const CONFIG = {
  whatsapp: "5215500000000",      // Número con código de país, sin + ni espacios
  email:    "contacto@fabricars.com",
  location: "México",
};

/* ─────────────────────────────────────────
   INICIALIZACIÓN
   ───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  loadContactInfo();
  initHamburger();
  initScrollReveal();
});

/* ─────────────────────────────────────────
   DATOS DE CONTACTO
   Rellena los campos del HTML con CONFIG
   ───────────────────────────────────────── */
function loadContactInfo() {
  document.getElementById("phone-display").textContent    = "+" + CONFIG.whatsapp;
  document.getElementById("email-display").textContent    = CONFIG.email;
  document.getElementById("location-display").textContent = CONFIG.location;
  document.getElementById("waFloatBtn").href              = `https://wa.me/${CONFIG.whatsapp}`;
}

/* ─────────────────────────────────────────
   FORMULARIO → WHATSAPP
   Construye un mensaje y abre WhatsApp Web
   ───────────────────────────────────────── */
function sendWhatsApp() {
  const name    = document.getElementById("f-name").value.trim();
  const contact = document.getElementById("f-contact").value.trim();
  const model   = document.getElementById("f-model").value;
  const msg     = document.getElementById("f-msg").value.trim();

  if (!name) {
    alert("Por favor ingresa tu nombre.");
    return;
  }

  let text = `Hola FabriCars! 👋\n\n*Nombre:* ${name}`;
  if (contact) text += `\n*Contacto:* ${contact}`;
  if (model)   text += `\n*Modelo de interés:* ${model}`;
  if (msg)     text += `\n*Mensaje:* ${msg}`;

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

/* ─────────────────────────────────────────
   SCROLL SUAVE A CONTACTO
   Usado por los botones "Cotizar" del catálogo
   ───────────────────────────────────────── */
function scrollToContact() {
  document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
}

/* ─────────────────────────────────────────
   MENÚ HAMBURGUESA (móvil)
   ───────────────────────────────────────── */
function initHamburger() {
  const hamburger  = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });
}

function closeMobile() {
  document.getElementById("mobileMenu").classList.remove("open");
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
   Anima los elementos con clase .reveal
   al entrar en el viewport
   ───────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach((el) => observer.observe(el));
}
