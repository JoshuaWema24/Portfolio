/* ==========================================================================
   animations.js
   Handles: scroll reveals, animated counters, typing effect, hero canvas
   "system scan" visual, card tilt, button ripple, GitHub heatmap placeholder.
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------
   Reveal on scroll
   --------------------------------------------------------------------- */
function initRevealOnScroll() {
  const targets = document.querySelectorAll(".reveal, .reveal-stagger");
  if (!targets.length) return;

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------
   Animated counters (data-counter="20" -> counts 0 to 20)
   --------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-counter"), 10) || 0;
    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------
   Typing effect for hero role line
   --------------------------------------------------------------------- */
function initTypingEffect() {
  const el = document.getElementById("typedRole");
  if (!el) return;

  const phrases = [
    "Full Stack Software Engineer",
    "AI Developer",
    "Cybersecurity Enthusiast",
    "Founder, Afribyt",
  ];

  if (prefersReducedMotion) {
    el.textContent = phrases.join(" · ");
    return;
  }

  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.textContent = "\u00A0";

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    el.textContent = current.substring(0, charIndex);
    el.appendChild(cursor);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(tick, 55);
    } else if (!deleting && charIndex === current.length) {
      deleting = true;
      setTimeout(tick, 1400);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(tick, 30);
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, 300);
    }
  }
  tick();
}

/* ---------------------------------------------------------------------
   Hero canvas: "live system scan" — nodes for Software / AI / Security
   connected by lines, swept by a radar-style scan line.
   --------------------------------------------------------------------- */
function initScanCanvas() {
  const canvas = document.getElementById("scanCanvas");
  const statusEl = document.getElementById("scanStatus");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w, h, dpr;
  const nodes = [];
  const labels = ["SOFTWARE", "AI", "SECURITY"];
  const statusMessages = [
    "> scanning disciplines: software · ai · security",
    "> 0 vulnerabilities found on last audit",
    "> uptime: building since 2022",
    "> status: open to new projects",
  ];
  let statusIndex = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedNodes() {
    nodes.length = 0;
    const count = 14;
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: i < 3 ? 4.5 : 2,
        label: i < 3 ? labels[i] : null,
      });
    }
  }

  let scanAngle = 0;

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // connective lines
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(143, 227, 192, ${0.16 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.beginPath();
      ctx.fillStyle = n.label ? "#f66530" : "rgba(143, 227, 192, 0.75)";
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      if (n.label) {
        ctx.font = "600 9px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(238, 243, 249, 0.85)";
        ctx.fillText(n.label, n.x + 8, n.y + 3);
      }
    });

    // rotating radar sweep from center
    const cx = w / 2, cy = h / 2;
    const radius = Math.max(w, h);
    scanAngle += 0.012;
    const grad = ctx.createConicGradient
      ? ctx.createConicGradient(scanAngle, cx, cy)
      : null;
    if (grad) {
      grad.addColorStop(0, "rgba(23, 166, 115, 0.16)");
      grad.addColorStop(0.06, "rgba(23, 166, 115, 0)");
      grad.addColorStop(1, "rgba(23, 166, 115, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReducedMotion) requestAnimationFrame(draw);
  }

  resize();
  seedNodes();
  draw();

  window.addEventListener("resize", () => {
    resize();
  });

  if (!prefersReducedMotion && statusEl) {
    setInterval(() => {
      statusIndex = (statusIndex + 1) % statusMessages.length;
      statusEl.style.opacity = 0;
      setTimeout(() => {
        statusEl.textContent = statusMessages[statusIndex];
        statusEl.style.opacity = 1;
      }, 280);
    }, 3600);
    statusEl.style.transition = "opacity 280ms ease";
  }
}

/* ---------------------------------------------------------------------
   Card tilt on mouse move (subtle, disabled on touch / reduced motion)
   --------------------------------------------------------------------- */
function initCardTilt() {
  if (prefersReducedMotion || matchMedia("(hover: none)").matches) return;
  const cards = document.querySelectorAll(".project-card, .pillar, .cert-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------------------------------------------------------------------
   Button ripple effect
   --------------------------------------------------------------------- */
function initButtonRipple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      if (prefersReducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);
    });
  });
}

/* ---------------------------------------------------------------------
   Skill bar fill animation (runs when skill panel becomes visible)
   --------------------------------------------------------------------- */
function fillSkillBars(scope) {
  const items = scope.querySelectorAll(".skill-item");
  items.forEach((item) => {
    const level = item.getAttribute("data-level") || 0;
    const bar = item.querySelector(".skill-bar-fill");
    requestAnimationFrame(() => {
      bar.style.width = `${level}%`;
    });
  });
}

/* ---------------------------------------------------------------------
   GitHub heatmap placeholder generator
   --------------------------------------------------------------------- */
function initHeatmap() {
  const el = document.getElementById("ghHeatmap");
  if (!el) return;
  const cells = 26 * 7;
  for (let i = 0; i < cells; i++) {
    const span = document.createElement("span");
    const intensity = Math.random();
    let bg = "var(--color-bg-alt)";
    if (intensity > 0.85) bg = "#054684";
    else if (intensity > 0.65) bg = "#3d7cb3";
    else if (intensity > 0.45) bg = "#a9c8e2";
    span.style.background = bg;
    el.appendChild(span);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initRevealOnScroll();
  initCounters();
  initTypingEffect();
  initScanCanvas();
  initCardTilt();
  initButtonRipple();
  initHeatmap();

  // Animate the first (active) skills panel on load
  const activePanel = document.querySelector(".skills-panel.active");
  if (activePanel) fillSkillBars(activePanel);
});

// Exposed for main.js to trigger on tab switch
window.fillSkillBars = fillSkillBars;   