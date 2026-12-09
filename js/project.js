let currentProjectId = null;
let currentLevel = "level1";
let activeLiveCharts = [];
let cachedPanamaForecast = null;
let mountedTopWidgetKey = null;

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
  renderTopLiveWidget(project, lang);

  const levelKeys = project.levels ? Object.keys(project.levels) : [];
  const isSingleLevel = levelKeys.length <= 1;
  const levelSectionEl = document.getElementById("level-switcher-section");
  if (levelSectionEl) {
    levelSectionEl.classList.toggle("hidden", isSingleLevel);
  }
  if (!project.levels || !project.levels[currentLevel]) {
    currentLevel = levelKeys[0] || "level1";
  }

  setActiveTab(currentLevel);
  renderArticle(project, currentLevel, isSingleLevel);
  renderOtherProjects(data.projects, project.id);
}

function renderTopLiveWidget(project, lang) {
  const sectionEl = document.getElementById("project-live-section");
  const containerEl = document.getElementById("project-live-container");
  if (!sectionEl || !containerEl) return;

  if (!project.liveWidgetId) {
    sectionEl.classList.add("hidden");
    containerEl.innerHTML = "";
    mountedTopWidgetKey = null;
    return;
  }

  sectionEl.classList.remove("hidden");
  const nextKey = `${project.id}:${project.liveWidgetId}:${lang}`;
  if (mountedTopWidgetKey === nextKey) return;
  mountedTopWidgetKey = nextKey;

  destroyLiveCharts();
  containerEl.innerHTML = `
    <div
      class="light-card rounded-2xl border border-slate-200 bg-white text-slate-900 p-5 sm:p-7 shadow-xl"
      data-live-widget="${project.liveWidgetId}"
    >
      <div class="text-sm font-mono text-slate-600">Loading live forecast data...</div>
    </div>
  `;
  mountLiveWidgets(containerEl);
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
        `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-4 py-2 text-sm inline-flex items-center gap-2"><svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg><span>${ui.projectGithubBtn}</span></a>`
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

function renderArticle(project, levelKey, isSingleLevel = false) {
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
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-xs uppercase tracking-wider text-teal-300">${levelData.audience}</span>
        ${isSingleLevel && levelData.readTime ? `<span class="font-mono text-xs text-zinc-400">${levelData.readTime}</span>` : ""}
      </div>
      <p class="mt-2 text-base text-zinc-200 leading-relaxed">${levelData.intro}</p>
    `;
  }

  if (!contentEl) return;

  const blocks = levelData.blocks || [];

  contentEl.innerHTML = blocks
    .map((block, blockIdx) => {
      if (block.type === "heading") {
        return `<h2>${block.text}</h2>`;
      }
      if (block.type === "paragraph") {
        return `<p>${block.text}</p>`;
      }
      if (block.type === "bullets") {
        return `<ul>${(block.items || []).map((item) => `<li>${item}</li>`).join("")}</ul>`;
      }
      if (block.type === "callout") {
        return `
          <div class="my-6 rounded-xl border-l-4 border-teal-400 bg-teal-400/10 px-5 py-4">
            ${block.title ? `<div class="font-mono text-xs uppercase tracking-wider font-bold text-teal-300 mb-1.5">${block.title}</div>` : ""}
            <p class="m-0 text-zinc-100 leading-relaxed">${block.text || ""}</p>
          </div>
        `;
      }
      if (block.type === "pipelineDiagram") {
        const steps = block.steps || [];
        const stepCards = steps
          .map((s, idx) => {
            const borderCol = s.accent === "amber" ? "#f59e0b" : s.accent === "blue" ? "#38bdf8" : "#2dd4bf";
            const labelCol = s.accent === "amber" ? "#fbbf24" : s.accent === "blue" ? "#38bdf8" : "#2dd4bf";
            const arrow =
              idx < steps.length - 1
                ? `<div class="hidden lg:flex items-center justify-center text-teal-600 shrink-0 px-1" aria-hidden="true">
                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                     </svg>
                   </div>`
                : "";
            return `
              <div class="flex-1 min-w-[155px] rounded-xl p-4 text-center flex flex-col justify-between" style="background:#0f172a; border:1.5px solid ${borderCol};">
                <div class="font-mono text-[10px] font-bold uppercase tracking-widest" style="color:${labelCol};">${s.station}</div>
                <div class="mt-1.5 text-sm font-bold text-white leading-snug">${s.title}</div>
                <div class="mt-1.5 text-xs text-slate-300 leading-relaxed">${s.desc}</div>
                ${s.tech ? `<div class="mt-2.5 pt-2 border-t border-white/10 font-mono text-[10px] text-slate-400">${s.tech}</div>` : ""}
              </div>
              ${arrow}
            `;
          })
          .join("");
        return `
          <div class="light-card my-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-lg">
            ${block.title ? `<div class="text-sm sm:text-base font-bold text-slate-900 mb-4">${block.title}</div>` : ""}
            <div class="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-1.5">${stepCards}</div>
            ${block.caption ? `<p class="light-card-caption mt-3.5 mb-0 text-xs leading-relaxed">${block.caption}</p>` : ""}
          </div>
        `;
      }
      if (block.type === "table") {
        const headers = block.headers || [];
        const rows = block.rows || [];
        const highlightRows = new Set(block.highlightRows || []);
        return `
          <div class="light-card my-7 rounded-xl border border-slate-200 bg-white overflow-x-auto shadow-md">
            ${block.title ? `<div class="px-4 py-3 border-b border-slate-200 bg-slate-50 text-sm font-bold text-slate-900">${block.title}</div>` : ""}
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-[#0f172a] text-white">
                  ${headers.map((h) => `<th class="px-4 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold">${h}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map((row, rIdx) => {
                    const isHl = highlightRows.has(rIdx);
                    const rowCls = isHl
                      ? "bg-teal-50 text-slate-900 font-semibold border-b border-teal-200"
                      : rIdx % 2 === 1
                      ? "bg-slate-50/70 text-slate-800 border-b border-slate-200"
                      : "bg-white text-slate-800 border-b border-slate-200";
                    return `<tr class="${rowCls}">${row.map((cell) => `<td class="px-4 py-2.5 align-top leading-snug">${cell}</td>`).join("")}</tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      }
      if (block.type === "liveWidget") {
        return `
          <div
            class="light-card my-8 rounded-2xl border border-slate-200 bg-white text-slate-900 p-5 sm:p-7 shadow-xl"
            data-live-widget="${block.widgetId || ""}"
            data-widget-index="${blockIdx}"
          >
            <div class="text-sm font-mono text-slate-600">Loading live forecast data...</div>
          </div>
        `;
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

  mountLiveWidgets(contentEl);
}

function destroyLiveCharts() {
  activeLiveCharts.forEach((chart) => {
    try {
      chart.destroy();
    } catch (_) {}
  });
  activeLiveCharts = [];
}

function mountLiveWidgets(container) {
  const widgets = container.querySelectorAll("[data-live-widget='panama-canal-live']");
  if (!widgets.length) return;
  const lang = window.PortfolioPrefs ? window.PortfolioPrefs.getLang() : "en";
  widgets.forEach((el) => renderPanamaCanalLiveWidget(el, lang));
}

async function fetchPanamaForecastData() {
  if (cachedPanamaForecast) return cachedPanamaForecast;
  try {
    const res = await fetch("assets/data/panama-canal-forecast.json", { cache: "no-store" });
    if (res.ok) {
      cachedPanamaForecast = await res.json();
      return cachedPanamaForecast;
    }
  } catch (_) {
    // Fallback for local file:// preview when browser blocks fetch()
  }
  if (window.PANAMA_FORECAST_DATA) {
    cachedPanamaForecast = window.PANAMA_FORECAST_DATA;
    return cachedPanamaForecast;
  }
  throw new Error("Forecast data unavailable");
}

async function renderPanamaCanalLiveWidget(container, lang) {
  const isEs = lang === "es";
  const t = isEs
    ? {
        eyebrow: "PIPELINE AUTOMATIZADO EN VIVO · GITHUB ACTIONS",
        title: "Pronóstico del Canal de Panamá (14 Días) y Monitor de Tráfico",
        latestData: "Último dato PortWatch",
        updated: "Actualizado",
        kpiLatest: "Último día observado",
        kpi7d: "Promedio 7 días",
        kpiForecast: "Pronóstico 14 días",
        kpiRain: "Lluvia Gatún (30d)",
        kpiStatus: "Estado del Canal (Prom. 14d)",
        shipsUnit: "barcos/día",
        rangePrefix: "Rango esperado",
        toWord: "a",
        rain9mPrefix: "Lluvia 9m",
        statusAvgPrefix: "Prom. 14d",
        vsNormalPrefix: "vs. normal",
        rainToggle: "Mostrar lluvia diaria en Gatún (mm)",
        actualLabel: "Tránsitos diarios (real)",
        rollLabel: "Tendencia 7 días",
        fcLabel: "Pronóstico Linear Regression (14d)",
        p90Label: "Rango esperado (+/- 1.5 SD)",
        p10Label: "Límite inferior del rango",
        rainLabel: "Lluvia Lago Gatún (mm)",
        footerPrefix: "MAE Prueba (2024 a 2026)",
        coverage: "Acierto del rango",
        sourcesHtml:
          'Fuentes: <a href="https://portwatch.imf.org/" target="_blank" rel="noopener noreferrer" class="underline hover:text-teal-700">IMF PortWatch</a> y <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" class="underline hover:text-teal-700">Open-Meteo</a>',
        statusMap: {
          Normal: "Normal",
          "Below Average": "Bajo el promedio",
          "Elevated Stress": "Bajo el promedio",
          "Bottleneck Alert": "Alerta de Cuello de Botella",
        },
        errMsg:
          "Abre el portafolio con un servidor local (python3 -m http.server 8000) o en GitHub Pages para cargar el pronóstico JSON en vivo.",
      }
    : {
        eyebrow: "LIVE AUTOMATED PIPELINE · GITHUB ACTIONS",
        title: "Panama Canal 14-Day Forecast & Traffic Monitor",
        latestData: "Latest PortWatch data",
        updated: "Refreshed",
        kpiLatest: "Latest Daily Transits",
        kpi7d: "7-Day Rolling Avg",
        kpiForecast: "14-Day ML Forecast",
        kpiRain: "Gatun Rain (30d)",
        kpiStatus: "Canal Status (14d Avg)",
        shipsUnit: "ships/day",
        rangePrefix: "Expected range",
        toWord: "to",
        rain9mPrefix: "9-month rain",
        statusAvgPrefix: "14d avg",
        vsNormalPrefix: "vs. normal",
        rainToggle: "Show Gatun daily rainfall (mm)",
        actualLabel: "Actual Daily Transits",
        rollLabel: "7-Day Rolling Trend",
        fcLabel: "Linear Regression 14-Day Forecast",
        p90Label: "Expected Range (+/- 1.5 SD)",
        p10Label: "Lower Range Band",
        rainLabel: "Gatun Lake Rain (mm)",
        footerPrefix: "Test MAE (2024 to 2026)",
        coverage: "Range Hit Rate",
        sourcesHtml:
          'Sources: <a href="https://portwatch.imf.org/" target="_blank" rel="noopener noreferrer" class="underline hover:text-teal-700">IMF PortWatch</a> &amp; <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" class="underline hover:text-teal-700">Open-Meteo</a>',
        statusMap: {
          Normal: "Normal",
          "Below Average": "Below Average",
          "Elevated Stress": "Below Average",
          "Bottleneck Alert": "Bottleneck Alert",
        },
        errMsg:
          "Serve the portfolio over HTTP (python3 -m http.server 8000) or GitHub Pages to load the live forecast JSON.",
      };

  try {
    const data = await fetchPanamaForecastData();
    const k = data.kpis;
    const m = data.model_summary;
    const statusText = t.statusMap[k.stress_status] || k.stress_status;
    const statusClasses =
      k.stress_status === "Bottleneck Alert"
        ? "bg-rose-50 text-rose-700 border-rose-300"
        : k.stress_status === "Below Average" || k.stress_status === "Elevated Stress"
        ? "bg-amber-50 text-amber-800 border-amber-300"
        : "bg-emerald-50 text-emerald-700 border-emerald-300";

    const canvasId = `panama-live-chart-${Math.random().toString(36).slice(2, 8)}`;
    const toggleId = `panama-rain-toggle-${Math.random().toString(36).slice(2, 8)}`;

    container.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div class="flex items-center gap-2">
            <span class="inline-block w-2 h-2 rounded-full bg-teal-600 animate-pulse"></span>
            <span class="font-mono text-[11px] uppercase tracking-widest text-teal-700 font-semibold">${t.eyebrow}</span>
          </div>
          <h3 class="mt-1.5 text-lg sm:text-xl font-bold text-slate-900">${t.title}</h3>
        </div>
        <div class="font-mono text-[11px] text-slate-500 sm:text-right">
          <div>${t.latestData}: <span class="text-slate-800 font-semibold">${data.latest_observed_date}</span></div>
          <div>${t.updated}: <span class="text-slate-800 font-semibold">${data.updated_at_utc}</span></div>
        </div>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-5 gap-3 my-5">
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${t.kpiLatest}</div>
          <div class="mt-1.5 text-xl font-extrabold text-slate-900">${k.latest_daily_ships}</div>
          <div class="text-[11px] text-slate-500">${t.shipsUnit}</div>
        </div>
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${t.kpi7d}</div>
          <div class="mt-1.5 text-xl font-extrabold text-teal-700">${k.rolling_7d_avg_ships}</div>
          <div class="text-[11px] text-slate-500">${t.shipsUnit}</div>
        </div>
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${t.kpiForecast}</div>
          <div class="mt-1.5 text-xl font-extrabold text-orange-600">${k.forecast_14d_avg_ships}</div>
          <div class="text-[11px] text-slate-500">${t.rangePrefix}: ${k.forecast_14d_low} ${t.toWord} ${k.forecast_14d_high}</div>
        </div>
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${t.kpiRain}</div>
          <div class="mt-1.5 text-xl font-extrabold text-blue-600">${k.gatun_rain_30d_mm} <span class="text-xs font-normal text-slate-500">mm</span></div>
          <div class="text-[11px] text-slate-500">${t.rain9mPrefix}: ${Math.round(k.gatun_rain_270d_mm ?? k.gatun_water_bal_270d_mm ?? 0).toLocaleString()} mm</div>
        </div>
        <div class="col-span-2 lg:col-span-1 rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col justify-between">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${t.kpiStatus}</div>
          <div class="mt-1.5">
            <span class="inline-block font-mono text-xs font-semibold px-2.5 py-1 rounded-full border ${statusClasses}">${statusText}</span>
          </div>
          <div class="mt-1 text-[11px] text-slate-500">${k.pct_vs_normal !== undefined ? `${t.statusAvgPrefix}: ${k.pct_vs_normal > 0 ? "+" : ""}${k.pct_vs_normal}% ${t.vsNormalPrefix} (z = ${k.traffic_zscore})` : `z = ${k.traffic_zscore}`}</div>
        </div>
      </div>

      <div class="flex items-center justify-end mb-2">
        <label class="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
          <input id="${toggleId}" type="checkbox" checked class="accent-blue-600 rounded cursor-pointer" />
          <span>${t.rainToggle}</span>
        </label>
      </div>

      <div class="relative w-full h-80 sm:h-96 bg-white rounded-lg">
        <canvas id="${canvasId}"></canvas>
      </div>

      <div class="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
        <span>${m.model_name ? `<strong class="text-slate-800">${m.model_name}</strong> · ` : ""}${t.footerPrefix}: <strong class="text-slate-900">${m.test_daily_mae ?? m.oof_daily_mae}</strong> ${t.shipsUnit} · ${t.coverage}: <strong class="text-teal-700">${m.band_hit_rate_pct ?? m.pi80_empirical_coverage_pct}%</strong></span>
        <span>${t.sourcesHtml}</span>
      </div>
    `;

    if (typeof window.Chart === "undefined") return;

    const actuals = data.recent_actuals || [];
    const forecast = data.forecast_14d || [];
    const labels = actuals.map((r) => r.date).concat(forecast.map((r) => r.date));
    const nAct = actuals.length;

    const actualSeries = actuals.map((r) => r.ships).concat(forecast.map(() => null));
    const rollSeries = actuals.map((r) => r.rolling_7d).concat(forecast.map(() => null));

    const lastActVal = nAct > 0 ? actuals[nAct - 1].rolling_7d : null;
    const fcSeries = actuals
      .map((_, i) => (i === nAct - 1 ? lastActVal : null))
      .concat(forecast.map((r) => r.predicted_ships));
    const p90Series = actuals
      .map((_, i) => (i === nAct - 1 ? lastActVal : null))
      .concat(forecast.map((r) => r.p90_high));
    const p10Series = actuals
      .map((_, i) => (i === nAct - 1 ? lastActVal : null))
      .concat(forecast.map((r) => r.p10_low));
    const rainSeries = actuals
      .map((r) => r.rain_mm)
      .concat(forecast.map((r) => r.forecast_rain_mm));

    const ctx = document.getElementById(canvasId).getContext("2d");
    const chart = new window.Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: t.p90Label,
            data: p90Series,
            borderColor: "rgba(217, 119, 6, 0.45)",
            backgroundColor: "rgba(245, 158, 11, 0.20)",
            borderWidth: 1,
            pointRadius: 0,
            fill: "+1",
            tension: 0.25,
            yAxisID: "y",
          },
          {
            label: t.p10Label,
            data: p10Series,
            borderColor: "rgba(217, 119, 6, 0.45)",
            backgroundColor: "transparent",
            borderWidth: 1,
            pointRadius: 0,
            fill: false,
            tension: 0.25,
            yAxisID: "y",
          },
          {
            label: t.actualLabel,
            data: actualSeries,
            borderColor: "rgba(100, 116, 139, 0.50)",
            backgroundColor: "rgba(100, 116, 139, 0.55)",
            borderWidth: 1.2,
            pointRadius: 1.8,
            tension: 0.15,
            yAxisID: "y",
          },
          {
            label: t.rollLabel,
            data: rollSeries,
            borderColor: "#0f766e",
            backgroundColor: "#0f766e",
            borderWidth: 2.6,
            pointRadius: 0,
            tension: 0.3,
            yAxisID: "y",
          },
          {
            label: t.fcLabel,
            data: fcSeries,
            borderColor: "#ea580c",
            backgroundColor: "#ea580c",
            borderWidth: 2.8,
            borderDash: [6, 4],
            pointRadius: 3,
            pointBackgroundColor: "#ea580c",
            tension: 0.25,
            yAxisID: "y",
          },
          {
            type: "bar",
            label: t.rainLabel,
            data: rainSeries,
            backgroundColor: "rgba(37, 99, 235, 0.28)",
            borderColor: "#2563eb",
            borderWidth: 1,
            yAxisID: "yRain",
            hidden: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: {
            labels: {
              color: "#334155",
              boxWidth: 12,
              font: { size: 11.5, family: "Plus Jakarta Sans, sans-serif" },
              filter: (item) => item.text !== t.p10Label,
            },
          },
          tooltip: {
            backgroundColor: "#0f172a",
            borderColor: "rgba(13, 148, 136, 0.4)",
            borderWidth: 1,
            titleColor: "#ffffff",
            bodyColor: "#e2e8f0",
          },
        },
        scales: {
          x: {
            ticks: { color: "#475569", maxTicksLimit: 10, font: { size: 10.5 } },
            grid: { color: "#f1f5f9" },
          },
          y: {
            position: "left",
            title: { display: true, text: t.shipsUnit, color: "#334155", font: { size: 11, weight: "bold" } },
            ticks: { color: "#475569", font: { size: 10.5 } },
            grid: { color: "#e2e8f0" },
            suggestedMin: 18,
            suggestedMax: 38,
          },
          yRain: {
            position: "right",
            display: true,
            title: { display: true, text: "mm", color: "#2563eb", font: { size: 10.5, weight: "bold" } },
            ticks: { color: "#2563eb", font: { size: 10.5 } },
            grid: { drawOnChartArea: false },
            beginAtZero: true,
            suggestedMax: 60,
          },
        },
      },
    });

    activeLiveCharts.push(chart);

    const toggleEl = document.getElementById(toggleId);
    if (toggleEl) {
      toggleEl.addEventListener("change", () => {
        const rainDataset = chart.data.datasets[5];
        rainDataset.hidden = !toggleEl.checked;
        chart.options.scales.yRain.display = toggleEl.checked;
        chart.update();
      });
    }
  } catch (err) {
    container.innerHTML = `<p class="light-card-warn text-sm font-medium m-0">${t.errMsg}</p>`;
  }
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
