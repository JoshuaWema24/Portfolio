(function () {
  "use strict";

  const canvas = document.getElementById("particles");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;
  let animationId;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor((width * height) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.5 ? "30,136,229" : "255,140,0",
      alpha: Math.random() * 0.5 + 0.15,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
      ctx.fill();
    });
    animationId = requestAnimationFrame(step);
  }

  function init() {
    resize();
    createParticles();
    if (!prefersReducedMotion) {
      cancelAnimationFrame(animationId);
      step();
    } else {
      // draw a single static frame
      step();
      cancelAnimationFrame(animationId);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            init();
          } else {
            cancelAnimationFrame(animationId);
          }
        });
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
  } else {
    init();
  }

  /* ---------------- Code Rain (Security section) ---------------- */
  const codeRainEl = document.getElementById("codeRain");
  if (codeRainEl && !prefersReducedMotion) {
    const chars = "01{}<>/;$#[]ABCDEF";
    const columnCount = 24;
    for (let i = 0; i < columnCount; i++) {
      const col = document.createElement("div");
      col.style.position = "absolute";
      col.style.left = (i / columnCount) * 100 + "%";
      col.style.top = "-20%";
      col.style.fontSize = "14px";
      col.style.color = i % 2 === 0 ? "#1E88E5" : "#FF8C00";
      col.style.animation = `fall ${8 + Math.random() * 10}s linear infinite`;
      col.style.animationDelay = Math.random() * 8 + "s";
      let text = "";
      for (let j = 0; j < 30; j++) {
        text += chars[Math.floor(Math.random() * chars.length)] + "<br/>";
      }
      col.innerHTML = text;
      codeRainEl.appendChild(col);
    }
  }
})();
