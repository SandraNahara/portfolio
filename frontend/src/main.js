// frontend/src/main.js
console.log("✨ Portafolio cargado correctamente");

// Utilidad para escapar HTML y prevenir XSS
const escapeHtml = (unsafe = "") =>
  String(unsafe)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
// Animación de scroll suave mejorada
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Animación de elementos al hacer scroll (Intersection Observer)
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observar todas las secciones
  document.querySelectorAll(".section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });
}

// Efecto de tipeo en el hero (opcional)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Partículas de fondo en el hero (efecto visual)
function createParticles() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 1}px;
      height: ${Math.random() * 4 + 1}px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation: float ${Math.random() * 10 + 5}s infinite ease-in-out;
      animation-delay: ${Math.random() * 5}s;
    `;
    hero.appendChild(particle);
  }

  // Agregar animación CSS
  const style = document.createElement("style");
  style.textContent = `
    @keyframes float {
      0%, 100% {
        transform: translateY(0) translateX(0);
        opacity: 0;
      }
      10% {
        opacity: 1;
      }
      90% {
        opacity: 1;
      }
      50% {
        transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
      }
    }
  `;
  document.head.appendChild(style);
}

// Cargar proyectos desde el backend
async function loadProjects() {
  const list = document.getElementById("project-list");
  if (!list) return;

  // Mostrar skeleton loader
  list.innerHTML = `
    <div class="loading-skeleton">
      ${Array(3)
        .fill()
        .map(
          () => `
        <div class="skeleton-card">
          <div class="skeleton-line skeleton-title"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-button"></div>
        </div>
      `
        )
        .join("")}
    </div>
  `;

  try {
    const res = await fetch(`${API_BASE}/api/projects`);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const projects = await res.json();

    if (!Array.isArray(projects) || projects.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="9" x2="15" y2="15"></line>
            <line x1="15" y1="9" x2="9" y2="15"></line>
          </svg>
          <p>No hay proyectos disponibles en este momento.</p>
        </div>
      `;
      return;
    }

    // Renderizar proyectos con animación escalonada
    list.innerHTML = projects
      .map(
        (p, index) => `
        <article class="project-card" style="animation-delay: ${index * 0.1}s">
          <h3>${escapeHtml(p.title || "Proyecto sin título")}</h3>
          <p>${escapeHtml(p.description || "Sin descripción")}</p>
          ${
            p.tags
              ? `
            <div class="project-tags">
              ${p.tags
                .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          `
              : ""
          }
          ${
            p.link
              ? `
            <a href="${escapeHtml(
              p.link
            )}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Ver Proyecto
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          `
              : ""
          }
        </article>
      `
      )
      .join("");
  } catch (err) {
    console.error("❌ Error cargando proyectos:", err);
    list.innerHTML = `
      <div class="error-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <p>No se pudieron cargar los proyectos.</p>
        <button onclick="location.reload()" class="btn btn-outline">Reintentar</button>
      </div>
    `;
  }
}

// Manejar el formulario de contacto
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Deshabilitar el botón de envío
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span>Enviando...</span>
      <svg class="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
      </svg>
    `;

    // Agregar spinner CSS
    if (!document.getElementById("spinner-style")) {
      const style = document.createElement("style");
      style.id = "spinner-style";
      style.textContent = `
        .spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }

    const fd = new FormData(form);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
    };

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      // Éxito
      if (status) {
        status.textContent =
          "✅ ¡Mensaje enviado con éxito! Te responderé pronto.";
        status.style.color = "#10b981";
        status.style.background = "#d1fae5";
        status.style.padding = "12px";
        status.style.borderRadius = "8px";
      }

      form.reset();

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => {
        if (status) status.textContent = "";
      }, 5000);
    } catch (err) {
      console.error("❌ Error al enviar contacto:", err);

      if (status) {
        status.textContent =
          "⚠️ Error al enviar. Por favor, intenta más tarde.";
        status.style.color = "#dc2626";
        status.style.background = "#fee2e2";
        status.style.padding = "12px";
        status.style.borderRadius = "8px";
      }
    } finally {
      // Restaurar botón
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}

// Botón de scroll to top
function initScrollToTop() {
  const scrollBtn = document.createElement("button");
  scrollBtn.innerHTML = "↑";
  scrollBtn.className = "scroll-to-top";
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
    z-index: 1000;
  `;

  document.body.appendChild(scrollBtn);

  // Mostrar/ocultar botón según scroll
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.style.opacity = "1";
      scrollBtn.style.visibility = "visible";
    } else {
      scrollBtn.style.opacity = "0";
      scrollBtn.style.visibility = "hidden";
    }
  });

  // Scroll al hacer clic
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Hover effect
  scrollBtn.addEventListener("mouseenter", () => {
    scrollBtn.style.transform = "scale(1.1)";
  });

  scrollBtn.addEventListener("mouseleave", () => {
    scrollBtn.style.transform = "scale(1)";
  });
}

// Validación de formulario en tiempo real
function initFormValidation() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const inputs = form.querySelectorAll("input, textarea");

  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.value.trim() === "") {
        input.style.borderColor = "#ef4444";
      } else {
        input.style.borderColor = "#10b981";
      }
    });

    input.addEventListener("focus", () => {
      input.style.borderColor = "var(--primary)";
    });
  });
}

// Inicializar todo cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 Inicializando portafolio...");

  // Año en el footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Inicializar funcionalidades
  initSmoothScroll();
  initScrollAnimations();
  initContactForm();
  initScrollToTop();
  initFormValidation();
  loadProjects();
  createParticles();

  // Efecto de tipeo opcional en el hero
  const heroTitle = document.querySelector(".hero-title .highlight");
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    // Descomentar para activar el efecto de tipeo:
    // typeWriter(heroTitle, originalText, 100);
  }

  console.log("✅ Portafolio inicializado correctamente");
});

// Manejo de errores global
window.addEventListener("error", (e) => {
  console.error("❌ Error global:", e.error);
});

// Performance observer (opcional, para debugging)
if ("PerformanceObserver" in window) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log(`⚡ ${entry.name}: ${entry.duration.toFixed(2)}ms`);
    }
  });

  // Descomentar para ver métricas de rendimiento:
  // observer.observe({ entryTypes: ['measure', 'navigation'] });
}
