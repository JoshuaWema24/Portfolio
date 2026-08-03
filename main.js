/* ==========================================================================
   main.js
   Handles: page loader, sticky header, mobile nav, active-section tracking,
   skills tabs, contact form validation, back-to-top, footer year.
   ========================================================================== */

/* ---------------------------------------------------------------------
   Loader
   --------------------------------------------------------------------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 350);
  }
});

/* ---------------------------------------------------------------------
   Sticky header background on scroll
   --------------------------------------------------------------------- */
const header = document.getElementById("siteHeader");
function handleHeaderScroll() {
  if (!header) return;
  if (window.scrollY > 24) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
}
document.addEventListener("scroll", handleHeaderScroll, { passive: true });
handleHeaderScroll();

/* ---------------------------------------------------------------------
   Mobile nav toggle
   --------------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navList.classList.toggle("mobile-open");
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("mobile-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------------------------------------------------------------
   Active section highlighting in nav
   --------------------------------------------------------------------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("[data-nav]");

function setActiveLink(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
  });
}

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

/* ---------------------------------------------------------------------
   Skills tabs
   --------------------------------------------------------------------- */
const skillTabs = document.querySelectorAll(".skills-tab");
const skillPanels = document.querySelectorAll(".skills-panel");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");

    skillTabs.forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });

    skillPanels.forEach((panel) => {
      const isTarget = panel.getAttribute("data-panel") === target;
      panel.classList.toggle("active", isTarget);
      if (isTarget && window.fillSkillBars) window.fillSkillBars(panel);
    });
  });
});

/* ---------------------------------------------------------------------
   Contact form (front-end validation + friendly confirmation)
   Note: wire `action`/fetch endpoint to your own backend or form service
   before going live — this currently simulates a successful send.
   --------------------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const cfStatus = document.getElementById("cf-status");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cf-name");
    const email = document.getElementById("cf-email");
    const subject = document.getElementById("cf-subject");
    const message = document.getElementById("cf-message");
    const submitBtn = document.getElementById("cf-submit");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid =
      name.value.trim() &&
      emailPattern.test(email.value.trim()) &&
      subject.value.trim() &&
      message.value.trim();

    if (!isValid) {
      cfStatus.textContent = "Please fill in every field with a valid email address.";
      cfStatus.style.color = "var(--color-accent-dark)";
      return;
    }

    submitBtn.textContent = "Sending…";
    submitBtn.disabled = true;

    // Simulated send — replace with a real endpoint (e.g. Formspree, your API).
    setTimeout(() => {
      cfStatus.textContent = `Thanks, ${name.value.trim().split(" ")[0]} — your message has been sent. I'll reply within 24 hours.`;
      cfStatus.style.color = "var(--color-success)";
      submitBtn.textContent = "Send Message";
      submitBtn.disabled = false;
      contactForm.reset();
    }, 900);
  });
}

/* ---------------------------------------------------------------------
   Back to top button
   --------------------------------------------------------------------- */
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  document.addEventListener(
    "scroll",
    () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true }
  );
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotionSafe() ? "auto" : "smooth" });
  });
}

function prefersReducedMotionSafe() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------------------------------------------------------------------
   Footer year
   --------------------------------------------------------------------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();