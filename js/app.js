(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------- Loader ---------------- */
  const loader = document.getElementById("loader");
  const loaderProgress = document.getElementById("loaderProgress");
  let pct = 0;
  const loadInterval = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) {
      pct = 100;
      clearInterval(loadInterval);
      setTimeout(() => loader.classList.add("hidden"), 250);
    }
    loaderProgress.style.width = pct + "%";
  }, 120);

  window.addEventListener("load", () => {
    setTimeout(() => loader && loader.classList.add("hidden"), 400);
  });

  /* ---------------- Header scroll state + progress bar + active link ---------------- */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("progressBar");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 40);
    backToTop.classList.toggle("visible", scrollY > 600);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docHeight > 0 ? (scrollY / docHeight) * 100 + "%" : "0%";

    let currentId = sections[0]?.id;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.getElementById("navToggle");
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => header.classList.remove("menu-open"));
  });

  /* ---------------- Project Filters ---------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const cats = card.dataset.category.split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------------- Testimonial Slider ---------------- */
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  let slideIndex = 0;
  const slideCount = track ? track.children.length : 0;

  function updateSlide() {
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
  }
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      slideIndex = (slideIndex - 1 + slideCount) % slideCount;
      updateSlide();
    });
    nextBtn.addEventListener("click", () => {
      slideIndex = (slideIndex + 1) % slideCount;
      updateSlide();
    });
    let autoSlide = setInterval(() => {
      slideIndex = (slideIndex + 1) % slideCount;
      updateSlide();
    }, 6000);
    track.closest(".testimonial-slider").addEventListener("mouseenter", () => clearInterval(autoSlide));
  }

  /* ---------------- Copy Email Button ---------------- */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = original), 1800);
      } catch (err) {
        console.error("Copy failed:", err);
      }
    });
  });

  /* ---------------- Contact Form (client-side only, no backend wired) ---------------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Thanks! This form isn't wired to a backend yet — email me directly for now.";
  });

  /* ---------------- Command Palette (Ctrl+K) ---------------- */
  const cmdkOverlay = document.getElementById("cmdkOverlay");
  const cmdkInput = document.getElementById("cmdkInput");
  const cmdkResults = document.getElementById("cmdkResults");
  const cmdkTrigger = document.getElementById("cmdkTrigger");

  const commands = [
    { label: "Go to Home", href: "#home" },
    { label: "Go to About", href: "#about" },
    { label: "Go to Skills", href: "#skills" },
    { label: "Go to Experience", href: "#experience" },
    { label: "Go to Projects", href: "#projects" },
    { label: "Go to Cybersecurity", href: "#security" },
    { label: "Go to Certifications", href: "#certifications" },
    { label: "Go to Blog", href: "#blog" },
    { label: "Go to Contact", href: "#contact" },
    { label: "Download Resume", href: "assets/Joshua_Wema_Wotia_Resume.pdf" },
    { label: "GitHub Profile", href: "https://github.com/joshuawotia" },
    { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/joshuawotia" },
  ];

  function renderCommands(list) {
    cmdkResults.innerHTML = list
      .map((c) => `<li><a href="${c.href}">${c.label}</a></li>`)
      .join("");
  }
  renderCommands(commands);

  function openPalette() {
    cmdkOverlay.classList.add("open");
    cmdkInput.value = "";
    renderCommands(commands);
    setTimeout(() => cmdkInput.focus(), 50);
  }
  function closePalette() {
    cmdkOverlay.classList.remove("open");
  }

  cmdkTrigger.addEventListener("click", openPalette);
  cmdkOverlay.addEventListener("click", (e) => {
    if (e.target === cmdkOverlay) closePalette();
  });
  cmdkInput.addEventListener("input", () => {
    const q = cmdkInput.value.toLowerCase();
    renderCommands(commands.filter((c) => c.label.toLowerCase().includes(q)));
  });
  cmdkResults.addEventListener("click", (e) => {
    if (e.target.tagName === "A") closePalette();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdkOverlay.classList.contains("open") ? closePalette() : openPalette();
    }
    if (e.key === "Escape") closePalette();
  });
})();
