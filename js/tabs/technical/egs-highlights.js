/**
 * EGS project highlights — max BHT, measured depth, power capacity, ROP.
 * Data: CATF EGS Projects Data (project + wells sheets).
 */
(function (global) {
  function num(v) {
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function isOperating(p) {
    return /operat/i.test(String(p.status || ""));
  }

  function pickMax(projects, key) {
    let best = null;
    projects.forEach((p) => {
      if (!isOperating(p)) return;
      const v = num(p[key]);
      if (v == null || v <= 0) return;
      if (!best || v > best.value) best = { project: p, value: v };
    });
    return best;
  }

  function formatInt(n) {
    return Math.round(n).toLocaleString();
  }

  const US_STATE_NAMES = {
    AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
    CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
    HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
    KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
    MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
    MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
    NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
    OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
    SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
    VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };

  /** Format as "Region, Country" (e.g. Leyte, Philippines / California, USA). */
  function placeLabel(p) {
    const region = String(p.region || "").trim();
    const country = String(p.country || "").trim();

    if (/^(usa|us|united states)$/i.test(country)) {
      const abbr = (region.match(/,\s*([A-Z]{2})\s*$/) || [])[1];
      if (abbr && US_STATE_NAMES[abbr]) return `${US_STATE_NAMES[abbr]}, USA`;
      const named = Object.values(US_STATE_NAMES).find((s) =>
        new RegExp("\\b" + s + "\\b", "i").test(region)
      );
      if (named) return `${named}, USA`;
      if (/\bCA\b|Sonoma|Geysers/i.test(region) || /geysers/i.test(String(p.name || ""))) {
        return "California, USA";
      }
      return region ? `${region}, USA` : "USA";
    }

    if (region && country) {
      if (new RegExp("\\b" + country.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(region)) {
        return region;
      }
      return `${region}, ${country}`;
    }
    return region || country || "Location unspecified";
  }

  function yearCompleted(p) {
    const y = num(p.operationalYear);
    if (y != null && y >= 1900 && y <= 2100) return String(Math.round(y));
    return "Year unspecified";
  }

  function yearFromWell(w) {
    const y = num(w.drillingYear);
    if (y != null && y >= 1900 && y <= 2100) return String(Math.round(y));
    const raw = String(w.drillingYearRaw || "").match(/(19|20)\d{2}/);
    if (raw) return raw[0];
    return "Year unspecified";
  }

  function highlightMeta(p) {
    return `${yearCompleted(p)} · ${placeLabel(p)}`;
  }

  function pickMaxRop(wells, projects) {
    let best = null;
    (wells || []).forEach((w) => {
      const v = num(w.ropMhr);
      if (v == null || v <= 0) return;
      if (!best || v > best.value) best = { well: w, value: v };
    });
    if (!best) return null;
    const project =
      (projects || []).find((p) => p.name === best.well.projectName) || null;
    return { well: best.well, value: best.value, project };
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function animateValue(el, target, durationMs, formatter) {
    const start = performance.now();
    const from = 0;
    function frame(now) {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = from + (target - from) * eased;
      el.textContent = formatter(val);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function sourceInfoHtml(source) {
    const text = String(source || "").trim();
    if (!text) return "";
    return `
      <span class="map-popup-info egs-highlight-info" tabindex="0" aria-label="Source">
        <span class="map-popup-info-mark" aria-hidden="true">i</span>
        <span class="map-popup-info-tip" role="tooltip">
          <span class="map-popup-info-tip-label">Source</span>
          <span class="egs-highlight-source-text">${escapeHtml(text)}</span>
        </span>
      </span>`;
  }

  /** Flat-style icons (thermometer, depth well, bolt, spinning drill bit for ROP). */
  function iconSvg(tone) {
    if (tone === "temp") {
      return `<svg class="egs-hi-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path class="egs-hi-heat egs-hi-heat-a" d="M30 10c2.2-1.2 4.2-.2 5.2 1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path class="egs-hi-heat egs-hi-heat-b" d="M32 16c2.4-1.4 4.6-.3 5.6 1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path class="egs-hi-heat egs-hi-heat-c" d="M31 22c2.2-1.2 4.3-.2 5.3 1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <rect x="14" y="6" width="10" height="24" rx="5" stroke="currentColor" stroke-width="2.4"/>
        <circle cx="19" cy="36" r="7" stroke="currentColor" stroke-width="2.4"/>
        <path class="egs-hi-mercury" d="M19 36v-16" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="19" cy="36" r="3.2" fill="currentColor"/>
      </svg>`;
    }
    if (tone === "depth") {
      return `<svg class="egs-hi-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M16 8h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M24 8v28" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
        <path class="egs-hi-bit" d="M18 34l6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 14h6M30 14h6M12 22h6M30 22h6M14 30h4M30 30h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      </svg>`;
    }
    if (tone === "power") {
      return `<svg class="egs-hi-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path class="egs-hi-bolt" d="M27 6L14 26h9l-2 16 15-22h-9L27 6z" fill="currentColor"/>
      </svg>`;
    }
    // rop — drilling rig (derrick + substructure)
    return `<svg class="egs-hi-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M6 42h36" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="8" y="34" width="14" height="8" rx="1.2" stroke="currentColor" stroke-width="2"/>
      <rect x="11" y="30" width="8" height="4" rx="0.8" stroke="currentColor" stroke-width="1.8"/>
      <path d="M15 30V10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M9 30L15 10l6 20" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M11 24h8M12.2 18h5.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M15 10l3-3h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="egs-hi-rop-spin">
        <path d="M15 14v20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M12.5 34h5l-2.5 4.5L12.5 34z" fill="currentColor"/>
      </g>
      <path d="M28 42V22h12v20" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 27h6M31 32h6M31 37h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/>
      <circle cx="34" cy="18" r="3.2" stroke="currentColor" stroke-width="1.8"/>
    </svg>`;
  }

  function cardHtml(item) {
    return `
      <article class="egs-highlight-card" data-tone="${item.tone}">
        <div class="egs-highlight-icon" data-tone="${item.tone}" aria-hidden="true">${iconSvg(item.tone)}</div>
        <p class="egs-highlight-label"><span>${escapeHtml(item.label)}</span>${sourceInfoHtml(item.source)}</p>
        <p class="egs-highlight-value"><span data-role="count">${item.placeholder}</span><span class="egs-highlight-unit">${escapeHtml(item.unit)}</span></p>
        <p class="egs-highlight-project">${escapeHtml(item.projectName)}</p>
        <p class="egs-highlight-meta">${escapeHtml(item.meta)}</p>
      </article>`;
  }

  async function mount(container) {
    container.innerHTML = `
      <section class="egs-highlights">
        <div class="panel-intro panel-intro-wide">
          <h2>EGS project highlights</h2>
          <p>EGS has progressed from experimental reservoir-stimulation research toward increasingly capable field demonstrations and commercial development. The projects highlighted here illustrate how the industry is advancing and where important technical milestones have been achieved.</p>
        </div>
        <div class="status-banner" data-tone="loading">Loading EGS project highlights…</div>
        <div class="egs-highlight-grid" hidden data-role="grid"></div>
      </section>`;

    const status = container.querySelector(".status-banner");
    const grid = container.querySelector('[data-role="grid"]');

    let data;
    try {
      const res = await fetch("data/egs-projects.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      data = await res.json();
    } catch (err) {
      status.dataset.tone = "error";
      status.textContent = "Could not load data/egs-projects.json.";
      return;
    }

    const projects = data.projects || [];
    const wells = data.wells || [];
    const maxBht = pickMax(projects, "maxBhtC");
    const maxDepth = pickMax(projects, "maxMeasuredDepthM");
    const maxMwe = pickMax(projects, "powerCapMWe");
    const capeStation = projects.find((p) => p.name === "Cape Station");
    const powerHighlight = capeStation
      ? { project: capeStation, value: 33 }
      : maxMwe;
    const maxRop = pickMaxRop(wells, projects);

    if (!maxBht || !maxDepth || !powerHighlight || !maxRop) {
      status.dataset.tone = "error";
      status.textContent = "EGS highlight metrics could not be computed from the project file.";
      return;
    }

    const ropPlace = maxRop.project
      ? placeLabel(maxRop.project)
      : placeLabel({ country: maxRop.well.country, region: "" });
    const ropWellName = String(maxRop.well.wellName || "")
      .replace(/\s+/g, " ")
      .trim();

    const cards = [
      {
        tone: "temp",
        label: "Max bottom-hole temperature",
        value: maxBht.value,
        placeholder: "0",
        unit: "°C",
        projectName: maxBht.project.name,
        meta: highlightMeta(maxBht.project),
        source: `${maxBht.project.tempRef || "CATF EGS Projects Data"}, in CATF EGS Projects Data (2025)`,
        formatter: (v) => formatInt(v),
      },
      {
        tone: "depth",
        label: "Deepest measured depth",
        value: maxDepth.value,
        placeholder: "0",
        unit: "m MD",
        projectName: maxDepth.project.name,
        meta: highlightMeta(maxDepth.project),
        source: `${maxDepth.project.depthRef || "CATF EGS Projects Data"}, in CATF EGS Projects Data (2025)`,
        formatter: (v) => formatInt(v),
      },
      {
        tone: "power",
        label: "Max project power capacity",
        value: powerHighlight.value,
        placeholder: "0",
        unit: "MWe",
        projectName: "Cape Station Phase 1",
        meta: "September 30, 2026 · Beaver County, Utah, USA",
        source: "Fervo Energy, 2026, Fervo Energy Reports Third Quarter 2026 Results (Nov. 9, 2026), https://ir.fervoenergy.com/news-releases/news-release-details/fervo-energy-reports-third-quarter-2026-results",
        formatter: (v) => (v >= 10 ? formatInt(v) : v.toFixed(1)),
      },
      {
        tone: "rop",
        label: "Highest reported ROP",
        value: maxRop.value,
        placeholder: "0",
        unit: "m/hr",
        projectName: `${maxRop.well.projectName || "EGS project"} · ${ropWellName}`,
        meta: `${yearFromWell(maxRop.well)} · ${ropPlace}`,
        source: `${maxRop.well.ropRef || maxRop.well.ropRaw || "CATF EGS Projects Data"}, in CATF EGS Projects Data — Wells sheet (2025)`,
        formatter: (v) => (v >= 10 ? v.toFixed(1) : v.toFixed(2)),
      },
      {
        tone: "depth",
        label: "Number of wells",
        value: 128,
        placeholder: "0",
        unit: "wells",
        projectName: "Illustrative EGS portfolio",
        meta: "Sample values · not real data",
        source: "Placeholder only. This is not real EGS project data.",
        formatter: (v) => formatInt(v),
      },
      {
        tone: "temp",
        label: "Number of projects",
        value: 27,
        placeholder: "0",
        unit: "projects",
        projectName: "Illustrative EGS portfolio",
        meta: "Sample values · not real data",
        source: "Placeholder only. This is not real EGS project data.",
        formatter: (v) => formatInt(v),
      },
      {
        tone: "power",
        label: "Megawatts online",
        value: 540,
        placeholder: "0",
        unit: "MWe",
        projectName: "Illustrative EGS portfolio",
        meta: "Sample values · not real data",
        source: "Placeholder only. This is not real EGS project data.",
        formatter: (v) => formatInt(v),
      },
      {
        tone: "rop",
        label: "Countries with EGS projects",
        value: 11,
        placeholder: "0",
        unit: "countries",
        projectName: "Illustrative EGS portfolio",
        meta: "Sample values · not real data",
        source: "Placeholder only. This is not real EGS project data.",
        formatter: (v) => formatInt(v),
      },
    ];

    status.remove();
    grid.hidden = false;
    grid.innerHTML = cards.map(cardHtml).join("");

    const nodes = grid.querySelectorAll(".egs-highlight-card");
    nodes.forEach((node, i) => {
      const duration = 1100 + i * 120;
      node.classList.add("is-counting");
      const el = node.querySelector('[data-role="count"]');
      animateValue(el, cards[i].value, duration, cards[i].formatter);
      window.setTimeout(() => node.classList.remove("is-counting"), duration + 80);
    });
  }

  global.TechnicalSections = global.TechnicalSections || {};
  global.TechnicalSections.egsHighlights = mount;
})(window);
