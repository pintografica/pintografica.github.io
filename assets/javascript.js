/* ==========================================================================
   JavaScript del portafolio. Tres bloques: animaciones, filtros y formulario.
   ========================================================================== */

/* >>> EDITA AQUÍ: tu número de WhatsApp con prefijo de país, sin + ni espacios <<< */
const WHATSAPP_NUMBER = "34600000000";
const WHATSAPP_VISIBLE = "+34 600 000 000";

/* Marca la página como "con JavaScript" para activar las animaciones de CSS */
document.documentElement.classList.add("js");
document.getElementById("waShown").textContent = WHATSAPP_VISIBLE;

/* ---------- 1. Animaciones al hacer scroll ---------- */
(function () {
  const items = document.querySelectorAll(".reveal");
  // Si el navegador no soporta IntersectionObserver, se muestra todo directamente
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("in")); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target); // cada elemento se anima una sola vez
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
})();

/* ---------- 2. Filtros del portfolio ---------- */
(function () {
  const chips = document.querySelectorAll(".chip[data-filter]");
  const cards = document.querySelectorAll("#grid .card");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      cards.forEach(card => {
        // Se muestra la tarjeta si el filtro es "todos" o coincide con su categoría
        card.hidden = !(filter === "todos" || card.dataset.cat === filter);
      });
    });
  });
})();

/* ---------- 3. Formulario → mensaje de WhatsApp ----------
   El formulario no envía datos a ningún servidor: construye un enlace de
   WhatsApp con el mensaje escrito y lo muestra para que la persona lo abra. */
(function () {
  const form = document.getElementById("contactForm");
  const result = document.getElementById("result");
  const preview = document.getElementById("preview");
  const waLink = document.getElementById("waLink");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // evita el envío real del formulario

    const nombre = form.nombre.value.trim();
    const servicio = form.servicio.value;
    const mensaje = form.mensaje.value.trim();

    // Validación sencilla con mensajes claros
    document.getElementById("errNombre").textContent = nombre ? "" : "Escribe tu nombre para que sepa quién eres.";
    document.getElementById("errMensaje").textContent = mensaje ? "" : "Cuéntame un poco tu idea.";
    if (!nombre || !mensaje) { result.hidden = true; return; }

    // Texto final del mensaje
    const texto = `Hola Isabela, soy ${nombre}.\nMe interesa: ${servicio}.\n\n${mensaje}`;
    preview.textContent = texto;
    waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* Botón para copiar el número (si el navegador no lo permite, no pasa nada) */
  document.getElementById("copyNumber").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const done = () => { btn.textContent = "Copiado"; setTimeout(() => btn.textContent = "Copiar número", 1800); };
    try { navigator.clipboard.writeText(WHATSAPP_VISIBLE).then(done, () => {}); } catch (err) { /* sin portapapeles */ }
  });
})();