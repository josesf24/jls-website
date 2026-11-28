let activeFilter = "all";
let typingTimerId = null;

document.addEventListener("DOMContentLoaded", () => {
  if (!window.PORTFOLIO_DATA || !window.PortfolioPrefs) return;

  window.PortfolioPrefs.onLangChange((lang) => {
    renderLocale(lang, false);
  });

  window.PortfolioPrefs.init();
  renderLocale(window.PortfolioPrefs.getLang(), true);

  initMobileMenu();
  initProjectFiltering();
  initScrollProgress();
  initBackToTop();
  initDataWaveBackground();
  initScrollAnimations();
});

function getLocaleData(lang) {
  return window.PORTFOLIO_DATA[lang] || window.PORTFOLIO_DATA.en;
}

function renderLocale(lang, animateTyping) {
  const data = getLocaleData(lang);
  if (!data) return;

  document.title = data.ui.pageTitle || document.title;
  window.PortfolioPrefs.applyI18n(data.ui);

  renderAbout(data.aboutParagraphs);
  renderSkills(data.skills);
  renderProjectFilters(data.projectCategories);
  renderProjects(data.projects, data.ui);
  applyProjectFilter(activeFilter);
  renderExperience(data.experience, data.ui);
  renderEducation(data.education, data.ui);
  renderCertifications(data.certifications, data.ui);
  applyProfileLinks(data.profile);

  if (animateTyping) {
    initTypingEffect(data.profile.roleTypingText);
  } else {
    setTypingInstant(data.profile.roleTypingText);
  }
}

function applyProfileLinks(profile) {
  const githubLink = document.getElementById("hero-github-link");
  const linkedinLink = document.getElementById("hero-linkedin-link");
  const contactLinkedin = document.getElementById("contact-linkedin-link");
  const cvBtn = document.getElementById("hero-cv-btn");

  if (githubLink && profile.githubUrl) githubLink.href = profile.githubUrl;
  if (linkedinLink && profile.linkedinUrl) linkedinLink.href = profile.linkedinUrl;
  if (contactLinkedin && profile.linkedinUrl) contactLinkedin.href = profile.linkedinUrl;

  if (cvBtn) {
    if (profile.cvPath) {
      cvBtn.href = profile.cvPath;
      cvBtn.setAttribute("download", "");
      cvBtn.classList.remove("opacity-60", "cursor-not-allowed");
    } else {
      cvBtn.href = "#contact";
      cvBtn.title = "Add your PDF CV in assets/cv/ and set cvPath in js/data.js";
    }
  }
}

function renderAbout(paragraphs) {
  const container = document.getElementById("about-content");
  if (!container) return;
  container.innerHTML = paragraphs
    .map(
      (p) =>
        `<p class="text-base sm:text-lg text-zinc-300 leading-relaxed">${p}</p>`
    )
    .join("");
}

function renderSkills(skillGroups) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.innerHTML = skillGroups
    .map(
      (group, idx) => `
      <div class="obsidian-card p-6 sm:p-7">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-white">${group.category}</h3>
          <span class="font-mono text-xs text-zinc-500">0${idx + 1}</span>
        </div>
        <div class="flex flex-wrap gap-2.5">
          ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderProjectFilters(categories) {
  const container = document.getElementById("filter-container");
  if (!container) return;
  container.innerHTML = categories
    .map(
      (cat) => `
      <button
        class="filter-btn ${cat.id === activeFilter ? "active" : ""} px-4 py-1.5 rounded-full font-medium text-xs sm:text-sm"
        data-filter="${cat.id}"
      >
        ${cat.label}
      </button>
    `
    )
    .join("");
}

function renderProjects(projects, ui) {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project) => {
      const detailUrl = `project.html?id=${encodeURIComponent(project.id)}`;

      if (project.isPlaceholder) {
        return `
          <article class="project-placeholder-card project-card flex flex-col" data-category="${project.category}">
            <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="project-placeholder-frame flex flex-col items-center justify-center p-6 text-center group">
              <div class="w-11 h-11 rounded-xl border border-dashed border-teal-400/50 bg-teal-400/10 flex items-center justify-center text-teal-300 mb-3 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <span class="font-mono text-xs uppercase tracking-widest text-teal-300">${project.slotLabel}</span>
              <span class="text-xs text-zinc-400 mt-1 group-hover:text-white transition-colors">${ui.projectOpenPreview}</span>
            </a>
            <div class="p-6 flex-1 flex flex-col">
              <div class="flex flex-wrap gap-2 mb-3">
                ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
              <h3 class="text-lg font-bold text-white">
                <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">${project.title}</a>
              </h3>
              <p class="mt-2 text-zinc-400 text-sm leading-relaxed flex-1">${project.summary}</p>
              <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono">
                <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="text-teal-300 hover:text-white transition-colors inline-flex items-center gap-1.5 font-semibold">
                  <span>${ui.projectPreviewLink}</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                  </svg>
                </a>
                <span class="text-zinc-500">${ui.projectLevelsBadge}</span>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <article class="project-card obsidian-card flex flex-col" data-category="${project.category}">
          <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="block overflow-hidden">
            <img src="${project.image}" class="w-full h-48 object-cover border-b border-white/10 hover:scale-[1.02] transition-transform duration-300" alt="${project.title}" />
          </a>
          <div class="p-6 flex-1 flex flex-col">
            <div class="flex flex-wrap gap-2 mb-3">
              ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
            <h3 class="text-lg font-bold text-white">
              <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">${project.title}</a>
            </h3>
            <p class="mt-2 text-zinc-400 text-sm leading-relaxed flex-1">${project.summary}</p>
            <div class="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
              <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="font-semibold text-teal-300 hover:text-white transition-colors inline-flex items-center gap-1.5">
                <span>${ui.projectOpenLink}</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
              </a>
              ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="font-mono text-xs text-zinc-400 hover:text-white transition-colors">GitHub</a>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderExperience(items, ui) {
  const container = document.getElementById("experience-timeline");
  if (!container) return;
  container.innerHTML = items
    .map((item) => {
      const hasMultipleRoles = item.roles && item.roles.length > 1;
      return `
      <article class="record-row p-6 sm:p-7 ${item.isPlaceholder ? "placeholder-card" : ""}">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
          <div class="md:col-span-4">
            <div class="flex items-center gap-2.5 flex-wrap">
              ${item.isCurrent ? `<span class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/30"><span class="w-1.5 h-1.5 rounded-full bg-teal-300"></span>${ui.presentBadge}</span>` : ""}
              ${item.isPlaceholder ? `<span class="text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 text-zinc-400">${ui.placeholderBadge}</span>` : ""}
            </div>
            <h3 class="${item.isCurrent || item.isPlaceholder ? "mt-3" : ""} text-xl font-bold text-white tracking-tight">${item.company}</h3>
            <div class="mt-2.5 space-y-1 font-mono text-xs text-zinc-400">
              ${item.dates ? `<p class="text-zinc-300">${item.dates}</p>` : ""}
              ${item.employmentType ? `<p>${item.employmentType}</p>` : ""}
              ${item.location ? `<p class="text-zinc-500">${item.location}</p>` : ""}
            </div>
          </div>
          <div class="md:col-span-8">
            <div class="${hasMultipleRoles ? "space-y-6 border-l border-white/10 pl-4 sm:pl-5" : ""}">
              ${item.roles
                .map(
                  (role) => `
                <div>
                  <h4 class="text-lg font-semibold text-teal-300">${role.title}</h4>
                  ${
                    role.dates || role.employmentType || role.location
                      ? `<div class="mt-1.5 mb-2.5 space-y-0.5 font-mono text-xs text-zinc-500">
                          ${role.dates ? `<p class="text-zinc-400">${role.dates}</p>` : ""}
                          ${role.employmentType ? `<p>${role.employmentType}</p>` : ""}
                          ${role.location ? `<p>${role.location}</p>` : ""}
                        </div>`
                      : ""
                  }
                  <p class="${role.dates ? "" : "mt-2.5"} text-sm sm:text-base text-zinc-300 leading-relaxed">${role.description}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderEducation(items, ui) {
  const container = document.getElementById("education-timeline");
  if (!container) return;
  container.innerHTML = items
    .map(
      (item) => `
      <article class="obsidian-card p-6 sm:p-7 flex flex-col ${item.isPlaceholder ? "placeholder-card" : ""}">
        <div class="flex items-center justify-between gap-2 mb-3">
          <time class="font-mono text-xs text-zinc-400">${item.dates}</time>
          ${item.isCurrent ? `<span class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/30"><span class="w-1.5 h-1.5 rounded-full bg-teal-300"></span>${ui.presentBadge}</span>` : ""}
        </div>
        <h3 class="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">${item.university}</h3>
        ${item.faculty ? `<p class="mt-1 font-mono text-xs text-zinc-500">${item.faculty}</p>` : ""}
        <p class="mt-3 text-base font-semibold text-teal-300">${item.degree}</p>
        <p class="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed flex-1">${item.description}</p>
      </article>
    `
    )
    .join("");
}

function renderCertifications(certs, ui) {
  const grid = document.getElementById("certifications-grid");
  if (!grid) return;
  grid.innerHTML = certs
    .map(
      (cert) => `
      <div class="obsidian-card p-6 sm:p-7 flex items-center gap-5 ${cert.isPlaceholder ? "placeholder-card" : ""}">
        <div class="shrink-0">
          ${
            cert.badgePath
              ? `<img src="${cert.badgePath}" alt="${cert.title}" class="w-16 h-16 object-contain rounded-lg" />`
              : `<div class="w-16 h-16 rounded-xl border border-dashed border-white/15 bg-white/[0.03] flex items-center justify-center text-zinc-500 font-mono text-[10px] text-center px-1">${ui.certBadgeLabel}</div>`
          }
        </div>
        <div class="min-w-0">
          <h3 class="text-lg font-bold text-white">${cert.title}</h3>
          <p class="text-sm text-zinc-400 mt-0.5">${cert.issuer}</p>
          ${
            cert.credentialUrl
              ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 text-sm font-semibold text-teal-300 hover:text-white transition-colors">${ui.certViewLink}</a>`
              : `<p class="mt-2 text-xs text-zinc-500 font-mono">${cert.note || ""}</p>`
          }
        </div>
      </div>
    `
    )
    .join("");
}

function setTypingInstant(text) {
  if (typingTimerId) {
    clearTimeout(typingTimerId);
    typingTimerId = null;
  }
  const el = document.getElementById("typing-text");
  if (el) el.textContent = text;
}

function initTypingEffect(text) {
  const el = document.getElementById("typing-text");
  if (!el) return;
  if (typingTimerId) clearTimeout(typingTimerId);
  el.textContent = "";
  let index = 0;
  function type() {
    if (index < text.length) {
      el.textContent += text.charAt(index);
      index++;
      typingTimerId = setTimeout(type, 55);
    }
  }
  typingTimerId = setTimeout(type, 260);
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("mobile-menu-overlay");
  const closeBtn = document.getElementById("mobile-menu-close");
  const links = document.querySelectorAll(".mobile-nav-link");
  if (!btn || !menu || !overlay || !closeBtn) return;

  const open = () => {
    menu.classList.add("open");
    overlay.classList.add("active");
    btn.classList.add("active");
    btn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    menu.classList.remove("open");
    overlay.classList.remove("active");
    btn.classList.remove("active");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  btn.addEventListener("click", () => (menu.classList.contains("open") ? close() : open()));
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);
  links.forEach((l) => l.addEventListener("click", () => setTimeout(close, 100)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) close();
  });
}

function applyProjectFilter(filter) {
  const projectGrid = document.getElementById("project-grid");
  if (!projectGrid) return;
  const cards = Array.from(projectGrid.querySelectorAll(".project-card"));
  cards.forEach((card) => {
    const show = filter === "all" || card.dataset.category === filter;
    card.style.display = show ? "flex" : "none";
  });
}

function initProjectFiltering() {
  const filterContainer = document.getElementById("filter-container");
  if (!filterContainer) return;

  filterContainer.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-filter]");
    if (!button) return;

    activeFilter = button.dataset.filter;
    filterContainer.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    applyProjectFilter(activeFilter);
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    bar.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  const toggle = () => {
    if (window.scrollY > 300) btn.classList.add("visible");
    else btn.classList.remove("visible");
  };
  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  toggle();
}

/**
 * Theme-aware Interactive Data Nodes & Subtle Flowing Contour Waves.
 * Adapts dot and line palette cleanly between Dark Mode and Light Mode.
 */
function initDataWaveBackground() {
  const canvas = document.getElementById("data-wave-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let time = 0;
  let nodes = [];
  const pointer = { x: 0.5, y: 0.35, targetX: 0.5, targetY: 0.35, px: null, py: null };

  const waveDefs = [
    { baseY: 0.24, amp: 32, freq: 0.0021, speed: 0.0042, accent: true, width: 1.1 },
    { baseY: 0.48, amp: 46, freq: 0.0015, speed: 0.0030, accent: false, width: 0.9 },
    { baseY: 0.72, amp: 36, freq: 0.0019, speed: 0.0036, accent: true, width: 1.0 },
  ];

  function createNodes() {
    nodes = [];
    const count = Math.min(Math.max(Math.floor((width * height) / 14500), 50), 95);
    for (let i = 0; i < count; i++) {
      const isBright = i % 3 === 0;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        dx: (Math.random() - 0.5) * 0.34,
        dy: (Math.random() - 0.5) * 0.34,
        r: isBright ? Math.random() * 1.3 + 1.5 : Math.random() * 1.1 + 1.1,
        isBright,
      });
    }
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createNodes();
  };

  window.addEventListener("mousemove", (e) => {
    pointer.targetX = e.clientX / Math.max(width, 1);
    pointer.targetY = e.clientY / Math.max(height, 1);
    pointer.px = e.clientX;
    pointer.py = e.clientY;
  });

  window.addEventListener("mouseout", () => {
    pointer.px = null;
    pointer.py = null;
  });

  function draw() {
    time += 1;
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    const isLight = document.documentElement.dataset.theme === "light";
    ctx.clearRect(0, 0, width, height);

    const glowX = pointer.x * width;

    // Subtle flowing statistical contour curves
    const step = 14;
    waveDefs.forEach((wave, idx) => {
      ctx.beginPath();
      const verticalBase = wave.baseY * height + (pointer.y - 0.5) * (20 + idx * 8);
      for (let x = 0; x <= width + step; x += step) {
        const phase = time * wave.speed + idx * 1.4;
        const primary = Math.sin(x * wave.freq + phase) * wave.amp;
        const harmonic = Math.cos(x * wave.freq * 0.55 - phase * 0.7) * (wave.amp * 0.42);
        const mousePull = Math.exp(-Math.pow((x - glowX) / 280, 2)) * (pointer.y - wave.baseY) * 48;
        const y = verticalBase + primary + harmonic + mousePull;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      if (isLight) {
        ctx.strokeStyle = wave.accent
          ? "rgba(13, 148, 136, 0.14)"
          : "rgba(15, 23, 42, 0.07)";
      } else {
        ctx.strokeStyle = wave.accent
          ? "rgba(45, 212, 191, 0.12)"
          : "rgba(255, 255, 255, 0.06)";
      }
      ctx.lineWidth = wave.width;
      ctx.stroke();
    });

    // Update & draw theme-aware floating dots
    const mouseRadius = 150;
    const connectDist = 140;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.x > width || n.x < 0) n.dx = -n.dx;
      if (n.y > height || n.y < 0) n.dy = -n.dy;

      if (pointer.px !== null && pointer.py !== null) {
        const mdx = pointer.px - n.x;
        const mdy = pointer.py - n.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < mouseRadius) {
          n.x -= mdx * 0.012;
          n.y -= mdy * 0.012;
        }
      }

      n.x += n.dx;
      n.y += n.dy;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      if (isLight) {
        ctx.fillStyle = n.isBright
          ? "rgba(15, 23, 42, 0.42)"
          : "rgba(100, 116, 139, 0.34)";
      } else {
        ctx.fillStyle = n.isBright
          ? "rgba(255, 255, 255, 0.72)"
          : "rgba(161, 161, 170, 0.52)";
      }
      ctx.fill();
    }

    // Fine connecting lines
    for (let a = 0; a < nodes.length; a++) {
      for (let b = a + 1; b < nodes.length; b++) {
        const dist = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
        if (dist < connectDist) {
          const alpha = (1 - dist / connectDist) * (isLight ? 0.16 : 0.24);
          ctx.strokeStyle = isLight
            ? `rgba(71, 85, 105, ${alpha})`
            : `rgba(212, 212, 216, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(nodes[b].x, nodes[b].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function initScrollAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll("section:not(#hero)").forEach((section) => {
    gsap.from(section.children, {
      opacity: 0,
      y: 28,
      duration: 0.65,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 86%",
        once: true,
      },
    });
  });
}
