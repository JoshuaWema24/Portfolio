(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Scroll Reveal ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.style.setProperty("--i", idx % 8);
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------- Animated Number Counters ---------------- */
  const counters = document.querySelectorAll(".stat-number");
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------------- Typed Role Text (Hero) ---------------- */
  const roles = [
    "Software Developer",
    "Full Stack Developer",
    "Flutter Developer",
    "AI Engineer",
    "Cybersecurity Enthusiast",
  ];
  const typedEl = document.getElementById("typedRole");

  if (typedEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeTick() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeTick, 1600);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(typeTick, deleting ? 35 : 65);
    }
    typeTick();
  } else if (typedEl) {
    typedEl.textContent = roles[0];
  }

  /* ---------------- Terminal Typed Lines (Security) ---------------- */
  const terminalBody = document.getElementById("terminalBody");
  const terminalLines = [
    { prompt: "$", text: "whoami" },
    { prompt: ">", text: "joshua_wema_wotia — full stack + cybersecurity" },
    { prompt: "$", text: "nmap -sV --top-ports 100 target.local" },
    { prompt: ">", text: "scan complete — 0 critical vulnerabilities" },
    { prompt: "$", text: "echo $STATUS" },
    { prompt: ">", text: "secure_by_design: true" },
  ];

  if (terminalBody && "IntersectionObserver" in window) {
    let played = false;
    const termObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !played) {
            played = true;
            playTerminal();
          }
        });
      },
      { threshold: 0.4 }
    );
    termObserver.observe(terminalBody);

    function playTerminal() {
      terminalBody.innerHTML = "";
      let lineIdx = 0;

      function nextLine() {
        if (lineIdx >= terminalLines.length) return;
        const { prompt, text } = terminalLines[lineIdx];
        const p = document.createElement("p");
        const promptSpan = document.createElement("span");
        promptSpan.className = "prompt";
        promptSpan.textContent = prompt;
        const textSpan = document.createElement("span");
        p.appendChild(promptSpan);
        p.appendChild(textSpan);
        terminalBody.appendChild(p);

        if (prefersReducedMotion) {
          textSpan.textContent = text;
          lineIdx++;
          setTimeout(nextLine, 120);
          return;
        }

        let i = 0;
        (function typeChar() {
          if (i <= text.length) {
            textSpan.textContent = text.slice(0, i);
            i++;
            setTimeout(typeChar, 22);
          } else {
            lineIdx++;
            setTimeout(nextLine, 400);
          }
        })();
      }
      nextLine();
    }
  }

  /* ---------------- Magnetic Buttons ---------------- */
  if (!prefersReducedMotion && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  /* ---------------- 3D Tilt Cards ---------------- */
  if (!prefersReducedMotion && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  }

  /* ---------------- Hero Mouse Parallax ---------------- */
  const heroVisual = document.getElementById("heroVisual");
  if (heroVisual && !prefersReducedMotion && matchMedia("(hover: hover)").matches) {
    document.querySelector(".hero")?.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      heroVisual.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ---------------- Cursor Glow ---------------- */
  const glow = document.getElementById("cursorGlow");
  if (glow && matchMedia("(hover: hover)").matches) {
    window.addEventListener("mousemove", (e) => {
      glow.style.opacity = "1";
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
    window.addEventListener("mouseleave", () => (glow.style.opacity = "0"));
  }
})();
