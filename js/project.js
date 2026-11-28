let currentProjectId = null;
let currentLevel = "level1";

document.addEventListener("DOMContentLoaded", () => {
  if (!window.PORTFOLIO_DATA || !window.PortfolioPrefs) return;

  const params = new URLSearchParams(window.location.search);
  currentProjectId = params.get("id");

  const validLevels = ["level1", "level2", "level3"];
  const initialHash = window.location.hash.replace("#", "");
  currentLevel = validLevels.includes(initialHash) ? initialHash : "level1";

  window.PortfolioPrefs.onLangChange((lang) => {
    renderProjectLocale(lang);
  });

  window.PortfolioPrefs.init();
  renderProjectLocale(window.PortfolioPrefs.getLang());

  const switcher = document.getElementById("level-switcher");
  if (switcher) {
    switcher.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-level]");
      if (!btn) return;
      const nextLevel = btn.dataset.level;
      if (!validLevels.includes(nextLevel)) return;
      currentLevel = nextLevel;
      history.replaceState(null, "", `#${currentLevel}`);
      setActiveTab(currentLevel);
      renderProjectLocale(window.PortfolioPrefs.getLang());
    });
  }

  initScrollProgress();
  initProjectBackground();
});

function getProjectLocaleData(lang) {
  return window.PORTFOLIO_DATA[lang] || window.PORTFOLIO_DATA.en;
}

function renderProjectLocale(lang) {
  const data = getProjectLocaleData(lang);
  if (!data || !Array.isArray(data.projects)) return;

  window.PortfolioPrefs.applyI18n(data.ui);

  const project =
    data.projects.find((p) => p.id === currentProjectId) || data.projects[0];
  if (!project) return;

  renderProjectHeader(project, data.ui);
  setActiveTab(currentLevel);
  renderArticle(project, currentLevel);
  renderOtherProjects(data.projects, project.id);
}

function renderProjectHeader(project, ui) {
  document.title = `${project.title} | José Sánchez`;

  const badgesEl = document.getElementById("project-badges");
  const titleEl = document.getElementById("project-title");
  const subtitleEl = document.getElementById("project-subtitle");
  const linksEl = document.getElementById("project-links");

  if (badgesEl) {
    badgesEl.innerHTML = `
      <span class="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/30">${project.categoryLabel || "Project"}</span>
      ${project.isPlaceholder ? `<span class="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-zinc-200 border border-white/15">${ui.projectTemplateBadge}</span>` : ""}
      ${(project.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("")}
    `;
  }

  if (titleEl) titleEl.textContent = project.title;
  if (subtitleEl) subtitleEl.textContent = project.summary;

  if (linksEl) {
    const links = [];
    if (project.githubUrl) {
      links.push(
        `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-4 py-2 text-sm inline-flex items-center gap-2">${ui.projectGithubBtn}</a>`
      );
    }
    if (project.liveUrl) {
      links.push(
        `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary px-4 py-2 text-sm inline-flex items-center gap-2">${ui.projectLiveBtn}</a>`
      );
    }
    linksEl.innerHTML = links.join("");
  }
}

function setActiveTab(levelKey) {
  const buttons = document.querySelectorAll("#level-switcher .level-tab");
  buttons.forEach((btn) => {
    const isActive = btn.dataset.level === levelKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function renderArticle(project, levelKey) {
  const levelData = project.levels && project.levels[levelKey];
  if (!levelData) return;

  const readTimeEl = document.getElementById("level-read-time");
  const noteEl = document.getElementById("level-note");
  const contentEl = document.getElementById("article-content");

  if (readTimeEl) {
    readTimeEl.textContent = levelData.readTime || "";
  }

  if (noteEl) {
    noteEl.innerHTML = `
      <span class="font-mono text-xs uppercase tracking-wider text-teal-300">${levelData.audience}</span>
      <p class="mt-2 text-base text-zinc-200 leading-relaxed">${levelData.intro}</p>
    `;
  }

  if (!contentEl) return;

  const blocks = levelData.blocks || [];
  contentEl.innerHTML = blocks
    .map((block) => {
      if (block.type === "heading") {
        return `<h2>${block.text}</h2>`;
      }
      if (block.type === "paragraph") {
        return `<p>${block.text}</p>`;
      }
      if (block.type === "bullets") {
        return `<ul>${(block.items || []).map((item) => `<li>${item}</li>`).join("")}</ul>`;
      }
      if (block.type === "figure") {
        if (block.imagePath) {
          return `
            <figure class="article-figure">
              <img src="${block.imagePath}" alt="${block.caption || "Project figure"}" class="w-full rounded-lg border border-white/10" />
              ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
            </figure>
          `;
        }
        if (block.embedHtml) {
          return `
            <figure class="article-figure">
              ${block.embedHtml}
              ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
            </figure>
          `;
        }
        return `
          <figure class="article-figure">
            <div class="rounded-lg border border-dashed border-white/20 bg-white/[0.02] px-6 py-12 text-center">
              <span class="font-mono text-xs uppercase tracking-widest text-teal-300">${block.label || "Figure Slot"}</span>
              <p class="mt-2 mb-0 text-sm text-zinc-200">${block.placeholderText || ""}</p>
            </div>
            ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
          </figure>
        `;
      }
      if (block.type === "code") {
        return `
          <div class="my-7">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-sm font-semibold text-white">${block.title || "Code"}</span>
              <span class="font-mono text-xs px-2.5 py-0.5 rounded bg-white/10 text-zinc-200">${block.language || "Code"}</span>
            </div>
            <pre class="rounded-xl bg-[#0f172a] border border-white/15 p-4 sm:p-5 overflow-x-auto text-sm font-mono text-zinc-100 keep-light-text leading-relaxed"><code class="keep-light-text">${escapeHtml(block.code || "")}</code></pre>
          </div>
        `;
      }
      return "";
    })
    .join("");
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderOtherProjects(projects, currentId) {
  const grid = document.getElementById("other-projects-grid");
  if (!grid) return;
  const others = projects.filter((p) => p.id !== currentId);
  grid.innerHTML = others
    .map(
      (p) => `
      <a href="project.html?id=${encodeURIComponent(p.id)}" class="obsidian-card p-6 block group">
        <span class="font-mono text-xs text-teal-300 uppercase tracking-wider">${p.categoryLabel || "Project"}</span>
        <h3 class="mt-2 text-lg font-bold text-white group-hover:text-teal-300 transition-colors">${p.title}</h3>
        <p class="mt-2 text-sm text-zinc-300 leading-relaxed">${p.summary}</p>
      </a>
    `
    )
    .join("");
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

function initProjectBackground() {
  const canvas = document.getElementById("data-wave-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let time = 0;
  let nodes = [];
  const pointer = { x: 0.5, y: 0.35, targetX: 0.5, targetY: 0.35, px: null, py: null };

  const waveDefs = [
    { baseY: 0.25, amp: 30, freq: 0.002, speed: 0.004, accent: true, width: 1.0 },
    { baseY: 0.65, amp: 36, freq: 0.0017, speed: 0.0032, accent: false, width: 0.9 },
  ];

  function createNodes() {
    nodes = [];
    const count = Math.min(Math.max(Math.floor((width * height) / 16000), 40), 80);
    for (let i = 0; i < count; i++) {
      const isBright = i % 3 === 0;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        r: isBright ? Math.random() * 1.2 + 1.4 : Math.random() * 1.0 + 1.0,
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

    const step = 14;
    const glowX = pointer.x * width;
    waveDefs.forEach((wave, idx) => {
      ctx.beginPath();
      const verticalBase = wave.baseY * height + (pointer.y - 0.5) * 18;
      for (let x = 0; x <= width + step; x += step) {
        const phase = time * wave.speed + idx * 1.4;
        const y =
          verticalBase +
          Math.sin(x * wave.freq + phase) * wave.amp +
          Math.cos(x * wave.freq * 0.55 - phase * 0.7) * (wave.amp * 0.4) +
          Math.exp(-Math.pow((x - glowX) / 280, 2)) * (pointer.y - wave.baseY) * 35;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      if (isLight) {
        ctx.strokeStyle = wave.accent
          ? "rgba(13, 148, 136, 0.13)"
          : "rgba(15, 23, 42, 0.06)";
      } else {
        ctx.strokeStyle = wave.accent
          ? "rgba(45, 212, 191, 0.10)"
          : "rgba(255, 255, 255, 0.05)";
      }
      ctx.lineWidth = wave.width;
      ctx.stroke();
    });

    const mouseRadius = 140;
    const connectDist = 135;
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
          ? "rgba(15, 23, 42, 0.38)"
          : "rgba(100, 116, 139, 0.30)";
      } else {
        ctx.fillStyle = n.isBright
          ? "rgba(255, 255, 255, 0.7)"
          : "rgba(161, 161, 170, 0.48)";
      }
      ctx.fill();
    }

    for (let a = 0; a < nodes.length; a++) {
      for (let b = a + 1; b < nodes.length; b++) {
        const dist = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
        if (dist < connectDist) {
          const alpha = (1 - dist / connectDist) * (isLight ? 0.15 : 0.22);
          ctx.strokeStyle = isLight
            ? `rgba(71, 85, 105, ${alpha})`
            : `rgba(212, 212, 216, ${alpha})`;
          ctx.lineWidth = 0.85;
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
