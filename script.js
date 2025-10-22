document.addEventListener('DOMContentLoaded', () => {

  // --- Elementos del DOM ---
  const yearSpan = document.getElementById('year');
  const mainContent = document.getElementById('main-content');
  const simulatorsSection = document.getElementById('simulators-section');
  const quienesSomosSection = document.getElementById('quienes-somos-section');
  const trabajaNosotrosSection = document.getElementById('trabaja-con-nosotros-section');
  
  // Array con todas las secciones que funcionan como "páginas"
  const pageSections = [mainContent, simulatorsSection, quienesSomosSection, trabajaNosotrosSection];

  // --- Actualizar el año en el footer ---
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- Lógica de Navegación y Vistas (Router Mejorado) ---
  function handleViewChange() {
    const hash = window.location.hash;

    // 1. Ocultar todas las secciones
    pageSections.forEach(section => {
      if (section) section.style.display = 'none';
    });

    // 2. Mostrar la sección correcta según el hash
    switch (hash) {
      case '#simuladores':
        if (simulatorsSection) simulatorsSection.style.display = 'block';
        break;
      case '#quienes-somos':
        if (quienesSomosSection) quienesSomosSection.style.display = 'block';
        break;
      case '#trabaja-con-nosotros':
        if (trabajaNosotrosSection) trabajaNosotrosSection.style.display = 'block';
        break;
      default: // Para #, #inicio o cualquier otra cosa, muestra la página principal
        if (mainContent) mainContent.style.display = 'block';
        break;
    }
    // 3. Subir al inicio de la página en cada cambio
    window.scrollTo(0, 0);
  }
  
  // Escuchar cambios en el hash de la URL (cuando se hace clic en un enlace del menú)
  window.addEventListener('hashchange', handleViewChange);
  
  // Ejecutar la función una vez al cargar la página para mostrar la vista correcta
  handleViewChange();

  // ===== SISTEMA DE MODALES (SIN CAMBIOS, YA FUNCIONABA BIEN) =====
  const openModalButtons = document.querySelectorAll('[data-modal-target]');
  let activeModal = null;

  const openModal = (modal) => {
    if (modal == null) return;
    modal.classList.add('is-visible');
    activeModal = modal;
  };

  const closeModal = (modal) => {
    if (modal == null) return;
    modal.classList.remove('is-visible');
    activeModal = null;
  };

  openModalButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = document.querySelector(button.dataset.modalTarget);
      openModal(modal);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      const modal = backdrop.closest('.modal-backdrop');
      closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-close-btn').forEach(button => {
    button.addEventListener('click', () => {
      const modal = button.closest('.modal-backdrop');
      closeModal(modal);
    });
  });
  
  document.querySelectorAll('.modal').forEach(modalContent => {
    modalContent.addEventListener('click', (e) => e.stopPropagation());
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal != null) {
      closeModal(activeModal);
    }
  });
});