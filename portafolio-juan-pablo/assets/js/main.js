/* ==========================================================================
   Retro Mecatrónica — Interactividad (JavaScript puro)
   - Menú de navegación móvil
   - Filtro de proyectos por disciplina (index.html)
   - Modal de ficha técnica de proyecto (index.html)
   - Filtro de línea de tiempo escolar (experiencia.html)
   ========================================================================== */

(function () {
  "use strict";

  /* Datos de fichas técnicas de proyectos */
  const PROJECT_DETAILS = {
    brazo: {
      code: "PRJ-01 · ROBÓTICA · 2025",
      title: "Brazo Robótico 4-DOF",
      description:
        "Manipulador articulado diseñado para prácticas de cinemática directa e inversa en laboratorio escolar. Incluye base giratoria, hombro, codo y pinza paralela.",
      specs:
        "Microcontrolador Arduino Mega · 4 Servomotores MG996R · Estructura PLA impresa en 3D · Alimentación regulada 5V 3A"
    },
    estacion: {
      code: "PRJ-02 · ELECTRÓNICA · 2025",
      title: "Estación Meteorológica Solar",
      description:
        "Sistema de monitoreo ambiental autónomo diseñado para medir temperatura, humedad y presión barométrica en el patio de ingeniería.",
      specs:
        "ESP32 en modo deep-sleep · Sensor BME280 · Panel solar 6V + batería Li-Ion 18650 · PCB diseñada en KiCad"
    },
    seguidor: {
      code: "PRJ-03 · CONTROL · 2024",
      title: "Seguidor de Línea PID",
      description:
        "Vehículo autónomo de competencia estudiantil con lectura de barra de 8 sensores infrarrojos y control proporcional-integral-derivativo.",
      specs:
        "Puente H TB6612FNG · Motores DC N20 600 RPM · Regleta QTR-8A · Frecuencia de muestreo 1 kHz en C++"
    }
  };

  /* Helper para filtros de chips */
  function setupFilterGroup(buttonSelector, itemSelector, dataAttribute) {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter") || "todos";

        buttons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });

        items.forEach(function (item) {
          const itemValue = item.getAttribute(dataAttribute);
          const visible = filter === "todos" || itemValue === filter;
          item.hidden = !visible;
        });
      });
    });
  }

  /* Menú móvil */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileMenuOpen(open) {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileMenuBtn.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    mobileNav.hidden = !open;
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", function () {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isExpanded);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    });
  }

  /* Filtros */
  setupFilterGroup(".project-filter", ".project-card", "data-category");
  setupFilterGroup(".timeline-filter", ".timeline-item", "data-kind");

  /* Modal de ficha técnica */
  const modal = document.getElementById("project-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const openModalBtns = document.querySelectorAll(".open-project-btn");
  let lastTriggerBtn = null;

  function openProjectModal(projectId, triggerBtn) {
    const project = PROJECT_DETAILS[projectId];
    if (!modal || !project) return;

    lastTriggerBtn = triggerBtn || null;
    modalCode.textContent = project.code;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;
    modalSpecs.textContent = project.specs;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeModalBtn) {
      closeModalBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  }

  if (modal && openModalBtns.length) {
    openModalBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProjectModal(btn.getAttribute("data-project-id"), btn);
      });
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closeProjectModal);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  /* Tecla Escape para cerrar modal o menú móvil */
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (modal && !modal.hidden) {
      closeProjectModal();
    } else if (mobileNav && !mobileNav.hidden) {
      setMobileMenuOpen(false);
    }
  });
})();
