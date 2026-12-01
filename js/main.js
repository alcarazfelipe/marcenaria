document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Navbar Glassmorphism ao Rolar + Menu Mobile
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Slider Automático e Manual
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  let currentHero = 0;
  let heroTimer;

  const showHeroSlide = (index) => {
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    heroDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    currentHero = index;
  };

  const startHeroAuto = () => {
    heroTimer = setInterval(() => {
      const next = (currentHero + 1) % heroSlides.length;
      showHeroSlide(next);
    }, 6500);
  };

  if (heroSlides.length > 0) {
    heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        clearInterval(heroTimer);
        showHeroSlide(Number(dot.dataset.index));
        startHeroAuto();
      });
    });
    startHeroAuto();
  }

  /* ------------------------------------------------------------------------
     3. Filtro Interativo de Ambientes
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const envCards = document.querySelectorAll(".env-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      envCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.classList.remove("hidden-card");
        } else {
          card.classList.add("hidden-card");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Carrossel da Fábrica / Produção Própria
     ------------------------------------------------------------------------ */
  const factorySlides = document.querySelectorAll(".factory-slide");
  const prevFactory = document.getElementById("factory-prev");
  const nextFactory = document.getElementById("factory-next");
  let factoryIndex = 0;

  const updateFactorySlide = (index) => {
    factorySlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    factoryIndex = index;
  };

  if (prevFactory && nextFactory && factorySlides.length > 0) {
    prevFactory.addEventListener("click", () => {
      const prev = (factoryIndex - 1 + factorySlides.length) % factorySlides.length;
      updateFactorySlide(prev);
    });

    nextFactory.addEventListener("click", () => {
      const next = (factoryIndex + 1) % factorySlides.length;
      updateFactorySlide(next);
    });
  }

  /* ------------------------------------------------------------------------
     5. Simulador Interativo do Catálogo de Acabamentos (MDF)
     ------------------------------------------------------------------------ */
  const swatchBtns = document.querySelectorAll(".swatch-btn");
  const swatchPlate = document.getElementById("swatch-plate");
  const swatchCode = document.getElementById("swatch-code");
  const swatchTitle = document.getElementById("swatch-title");
  const swatchDesc = document.getElementById("swatch-desc");
  const floatingTile = document.getElementById("floating-tile");
  const floatingLabel = document.getElementById("floating-label");

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const bg = btn.style.background;
      const name = btn.dataset.name;
      const code = btn.dataset.code;
      const desc = btn.dataset.desc;

      if (swatchPlate) swatchPlate.style.background = bg;
      if (floatingTile) floatingTile.style.background = bg;
      if (swatchCode) swatchCode.textContent = code;
      if (swatchTitle) swatchTitle.textContent = name;
      if (swatchDesc) swatchDesc.textContent = desc;
      if (floatingLabel) floatingLabel.textContent = name;
    });
  });

  /* ------------------------------------------------------------------------
     6. Modal de Atendimento e Formulário
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("consult-modal");
  const modalTitle = document.getElementById("modal-title");
  const interestSelect = document.getElementById("lead-interest");
  const openModalBtns = document.querySelectorAll(".open-modal-btn");
  const closeModalBtn = document.getElementById("modal-close");
  const consultForm = document.getElementById("consult-form");
  const formSuccess = document.getElementById("form-success");
  const successCloseBtn = document.getElementById("success-close-btn");

  const openModal = (subject) => {
    if (!modal) return;
    if (subject && modalTitle) {
      modalTitle.textContent = subject;
    }
    if (subject && interestSelect) {
      Array.from(interestSelect.options).forEach((opt) => {
        if (opt.value === subject) opt.selected = true;
      });
    }
    if (consultForm) consultForm.hidden = false;
    if (formSuccess) formSuccess.hidden = true;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.dataset.subject || "Solicitar Atendimento");
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (successCloseBtn) successCloseBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      consultForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
      consultForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Animações Suaves ao Rolar (Intersection Observer)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
});
