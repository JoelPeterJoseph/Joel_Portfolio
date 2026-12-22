/**
 * Joel Peter Joseph — Ocean Portfolio Engine
 * Update PROFILE_LINKS below with your exact LinkedIn, GitHub, and ORCID URLs.
 */
const PROFILE_LINKS = {
  linkedin: "https://www.linkedin.com/in/joel-peter-joseph-1a0374230",
  github: "https://github.com/JoelPeterJoseph/",
  orcid: "https://orcid.org/0009-0000-5291-1197"
};

const PROJECT_DETAILS = {
  neelanetra: {
    kicker: "FLAGSHIP // ICAR-CIFT & IEEE XPLORE",
    title: "NeelaNetra: A Maritime Intelligence System",
    summary:
      "Developed at the Central Institute of Fisheries Technology (ICAR-CIFT) and published on IEEE Xplore. NeelaNetra unifies maritime AIS telemetry with deep vision and gradient-boosted risk models.",
    highlights: [
      "Built end-to-end vessel tracking, risk profiling, and geospatial analytics pipelines.",
      "Combined AIS analytics with Vision Transformer (ViT) representations and XGBoost.",
      "Published as 'NeelaNetra: A Maritime Intelligence System' in IEEE Xplore."
    ],
    tags: ["AIS Analytics", "Vision Transformer", "XGBoost", "Geospatial Pipelines", "IEEE Xplore"]
  },
  fishtracking: {
    kicker: "REMOTE SENSING // SATELLITE OCEANOGRAPHY",
    title: "AI-Powered Fish Tracking Web",
    summary:
      "A web-accessible geospatial deep learning system for Potential Fishing Zone (PFZ) prediction using multi-band satellite oceanography data.",
    highlights: [
      "Trained a U-Net semantic segmentation architecture on MODIS satellite imagery.",
      "Fused chlorophyll concentration and Sea Surface Temperature (SST) layers.",
      "Designed for Potential Fishing Zone (PFZ) prediction to support sustainable fisheries."
    ],
    tags: ["U-Net", "MODIS", "Chlorophyll", "SST", "PFZ Prediction"]
  },
  river: {
    kicker: "HYDROLOGICAL AI // FORECASTING & RL",
    title: "AI-Driven River Pollution Forecasting & Restoration",
    summary:
      "A hybrid temporal forecasting and decision-making framework that predicts river water quality trends and recommends restoration actions.",
    highlights: [
      "Used LSTM networks to model multi-step temporal river pollution dynamics.",
      "Paired forecasting outputs with Deep Q-Network (DQN) reinforcement learning.",
      "Optimized sequential restoration strategies under changing environmental states."
    ],
    tags: ["LSTM", "DQN", "Reinforcement Learning", "Time-Series Forecasting"]
  },
  separation: {
    kicker: "EDGE AI // MECHATRONICS & VISION",
    title: "Simple Product Separation System",
    summary:
      "An automated real-time physical sorting pipeline bridging computer vision inference with embedded hardware actuation.",
    highlights: [
      "Trained a Convolutional Neural Network (CNN) for visual product classification.",
      "Deployed inference on Raspberry Pi communicating with Arduino controllers.",
      "Automated physical separation with low-latency edge coordination."
    ],
    tags: ["CNN", "Raspberry Pi", "Arduino", "Computer Vision", "Mechatronics"]
  }
};

/* ==========================================================================
   1. INTERACTIVE OCEAN CANVAS ENGINE
   ========================================================================== */
class OceanCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = 0;
    this.height = 0;
    this.time = 0;
    this.scrollProgress = 0;
    this.targetScroll = 0;
    this.mouse = { x: -9999, y: -9999, active: false };
    this.particles = [];
    this.beams = [];

    this.resize();
    this.initParticles();
    this.initBeams();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  initParticles() {
    const count = Math.min(95, Math.max(45, Math.floor((this.width * this.height) / 18000)));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: Math.random() * 2.2 + 0.8,
      vy: -(Math.random() * 0.35 + 0.12),
      vx: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.45 ? "56, 189, 248" : "45, 212, 191",
      alpha: Math.random() * 0.55 + 0.2
    }));
  }

  initBeams() {
    this.beams = Array.from({ length: 5 }, (_, i) => ({
      xRatio: 0.12 + i * 0.2,
      width: 90 + Math.random() * 110,
      angle: 0.18 + Math.random() * 0.12,
      speed: 0.35 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2
    }));
  }

  bindEvents() {
    window.addEventListener("resize", () => {
      this.resize();
      this.initParticles();
    });

    window.addEventListener(
      "scroll",
      () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        this.targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      },
      { passive: true }
    );

    window.addEventListener(
      "pointermove",
      (e) => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
        this.mouse.active = true;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      this.mouse.active = false;
    });
  }

  lerp(a, b, t) {
    return a + (b - a) * t;
  }

  lerpColor(c1, c2, t) {
    return [
      Math.round(this.lerp(c1[0], c2[0], t)),
      Math.round(this.lerp(c1[1], c2[1], t)),
      Math.round(this.lerp(c1[2], c2[2], t))
    ];
  }

  drawBackground() {
    // Interpolate from sunlit pelagic surface -> twilight -> abyssal trench
    const p = this.scrollProgress;
    const topColor =
      p < 0.5
        ? this.lerpColor([7, 62, 96], [4, 30, 54], p * 2)
        : this.lerpColor([4, 30, 54], [2, 11, 22], (p - 0.5) * 2);

    const botColor =
      p < 0.5
        ? this.lerpColor([3, 30, 52], [2, 16, 32], p * 2)
        : this.lerpColor([2, 16, 32], [1, 5, 12], (p - 0.5) * 2);

    const grad = this.ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, `rgb(${topColor.join(",")})`);
    grad.addColorStop(1, `rgb(${botColor.join(",")})`);
    this.ctx.fillStyle = grad;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawSunbeams() {
    const surfaceVisibility = Math.max(0, 1 - this.scrollProgress * 2.1);
    if (surfaceVisibility <= 0.01) return;

    this.ctx.save();
    for (const beam of this.beams) {
      const sway = Math.sin(this.time * beam.speed + beam.phase) * 35;
      const startX = beam.xRatio * this.width + sway;
      const endX = startX + Math.tan(beam.angle) * this.height;

      const grad = this.ctx.createLinearGradient(startX, 0, endX, this.height * 0.85);
      grad.addColorStop(0, `rgba(125, 211, 252, ${0.11 * surfaceVisibility})`);
      grad.addColorStop(0.55, `rgba(45, 212, 191, ${0.04 * surfaceVisibility})`);
      grad.addColorStop(1, "rgba(2, 11, 20, 0)");

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.moveTo(startX - beam.width * 0.4, 0);
      this.ctx.lineTo(startX + beam.width * 0.4, 0);
      this.ctx.lineTo(endX + beam.width * 1.35, this.height * 0.9);
      this.ctx.lineTo(endX - beam.width * 0.85, this.height * 0.9);
      this.ctx.closePath();
      this.ctx.fill();
    }
    this.ctx.restore();
  }

  drawWaves() {
    const layers = [
      { yBase: 0.14, amp: 18, freq: 0.0045, speed: 0.7, alpha: 0.09, color: "125, 211, 252" },
      { yBase: 0.22, amp: 24, freq: 0.0032, speed: -0.5, alpha: 0.07, color: "56, 189, 248" },
      { yBase: 0.78, amp: 22, freq: 0.0038, speed: 0.45, alpha: 0.06, color: "45, 212, 191" },
      { yBase: 0.88, amp: 16, freq: 0.0052, speed: -0.65, alpha: 0.08, color: "14, 116, 144" }
    ];

    const scrollShift = this.scrollProgress * 90;

    for (const layer of layers) {
      this.ctx.beginPath();
      const baseY = layer.yBase * this.height - scrollShift * 0.35;
      this.ctx.moveTo(0, this.height);

      for (let x = 0; x <= this.width + 24; x += 24) {
        const y =
          baseY +
          Math.sin(x * layer.freq + this.time * layer.speed) * layer.amp +
          Math.cos(x * layer.freq * 0.6 - this.time * layer.speed * 0.7) * (layer.amp * 0.5);
        this.ctx.lineTo(x, y);
      }

      this.ctx.lineTo(this.width, this.height);
      this.ctx.closePath();
      this.ctx.fillStyle = `rgba(${layer.color}, ${layer.alpha})`;
      this.ctx.fill();
    }
  }

  drawParticles() {
    for (const p of this.particles) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(this.time * 0.8 + p.phase) * 0.14;

      if (p.y < -12) {
        p.y = this.height + 12;
        p.x = Math.random() * this.width;
      }
      if (p.x < -12) p.x = this.width + 12;
      if (p.x > this.width + 12) p.x = -12;

      let boost = 0;
      if (this.mouse.active) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.1) {
          const force = (1 - dist / 130) * 1.4;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
          boost = (1 - dist / 130) * 0.5;
        }
      }

      const shimmer = 0.7 + 0.3 * Math.sin(this.time * 1.8 + p.phase);
      const alpha = Math.min(0.95, (p.alpha + boost) * shimmer);

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r + boost * 1.5, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${p.hue}, ${alpha})`;
      this.ctx.fill();
    }
  }

  animate() {
    this.time += 0.016;
    this.scrollProgress += (this.targetScroll - this.scrollProgress) * 0.08;

    this.drawBackground();
    this.drawSunbeams();
    this.drawWaves();
    this.drawParticles();

    requestAnimationFrame(() => this.animate());
  }
}

/* ==========================================================================
   2. UI CONTROLLERS & SMOOTH TRANSITIONS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("ocean-canvas");
  if (canvas) new OceanCanvas(canvas);

  // Intro Curtain Reveal
  const curtain = document.getElementById("intro-curtain");
  setTimeout(() => {
    curtain?.classList.add("hidden");
  }, 450);

  // Staggered Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
    revealObserver.observe(el);
  });

  // Glass Card Cursor Sheen & Subtle 3D Tilt
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      if (!reduceMotion && card.hasAttribute("data-tilt")) {
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (card.hasAttribute("data-tilt")) {
        card.style.transform = "";
      }
    });
  });

  // Navigation Indicator & Depth Gauge Sync
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navIndicator = document.getElementById("nav-indicator");
  const sections = Array.from(document.querySelectorAll("main .section"));
  const depthZone = document.getElementById("depth-zone");
  const depthMeters = document.getElementById("depth-meters");
  const depthFill = document.getElementById("depth-fill");
  const depthDots = Array.from(document.querySelectorAll(".depth-dot"));

  function moveNavIndicator(activeEl) {
    if (!navIndicator || !activeEl) return;
    navIndicator.style.width = `${activeEl.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${activeEl.offsetLeft}px)`;
  }

  const activeInitial = document.querySelector(".nav-link.active");
  if (activeInitial) moveNavIndicator(activeInitial);
  window.addEventListener("resize", () => {
    const current = document.querySelector(".nav-link.active");
    if (current) moveNavIndicator(current);
  });

  function updateScrollTelemetry() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (depthFill) depthFill.style.height = `${ratio * 100}%`;
    if (depthMeters) {
      const meters = Math.round(ratio * 4000);
      depthMeters.textContent = `${String(meters).padStart(4, "0")} m`;
    }

    let currentSection = sections[0];
    for (const sec of sections) {
      const top = sec.offsetTop - window.innerHeight * 0.35;
      if (scrollY >= top) currentSection = sec;
    }

    if (currentSection) {
      const id = currentSection.id;
      const zone = currentSection.dataset.zone || "EPIPELAGIC";
      if (depthZone) depthZone.textContent = zone;

      navLinks.forEach((link) => {
        const isMatch = link.dataset.section === id;
        link.classList.toggle("active", isMatch);
        if (isMatch) moveNavIndicator(link);
      });

      depthDots.forEach((dot) => {
        dot.classList.toggle("active", dot.dataset.target === id);
      });
    }
  }

  window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
  updateScrollTelemetry();

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileBtn?.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer?.classList.remove("open");
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Project Filtering with Sliding Pill
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const filterPill = document.getElementById("project-filter-pill");
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  function moveFilterPill(btn) {
    if (!filterPill || !btn) return;
    filterPill.style.width = `${btn.offsetWidth}px`;
    filterPill.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  }

  const activeFilterBtn = document.querySelector(".filter-btn.active");
  if (activeFilterBtn) setTimeout(() => moveFilterPill(activeFilterBtn), 60);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      moveFilterPill(btn);

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.remove("is-showing");
        if (match) {
          card.classList.remove("is-hidden");
          void card.offsetWidth; // trigger reflow for smooth pop-in
          card.classList.add("is-showing");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // Skills Tabs
  const skillTabs = Array.from(document.querySelectorAll(".skill-tab"));
  const skillGroups = Array.from(document.querySelectorAll(".skill-group"));

  skillTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      skillTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const cat = tab.dataset.skillCat;

      skillGroups.forEach((group) => {
        const match = cat === "all" || group.dataset.group === cat;
        group.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Project Architecture Modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");

  function openProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights
      .map((h) => `<div class="modal-highlight-item">${h}</div>`)
      .join("");
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.project));
  });
  modalClose?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeProjectModal();
  });

  // Toast & Copy Email
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "peterjoeljoseph@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // Profile Links Handler
  document.querySelectorAll("[data-profile]").forEach((el) => {
    const key = el.dataset.profile;
    const url = PROFILE_LINKS[key];
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`Add your ${key.toUpperCase()} URL in app.js (PROFILE_LINKS.${key})`);
      });
    }
  });
});
