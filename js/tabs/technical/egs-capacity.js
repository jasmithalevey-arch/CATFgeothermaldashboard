/**
 * EGS capacity by 5-year period (last 25 years):
 * - Solid stacks = cumulative operating capacity at period end (project sheet)
 * - Hashed stacks on the latest period = planned / in-development pipeline
 *   (project capacity + Wells-sheet drilling activity for timing)
 * Source: CATF EGS Projects Data — EGS + Wells sheets.
 */
(function (global) {
  // CATF website blues (navy / medium / sky) for stacked resource types
  const CLASS_COLORS = {
    "Enhanced hydrothermal (HYS)": "#5BC2E7",
    "Hot sedimentary aquifer (HSA)": "#3B6FB6",
    "Crystalline / petrothermal (CRN)": "#012149",
    "Crystalline fractured (CRF)": "#89D4F0",
    "Unspecified / other": "#A8B5C4",
  };

  function num(v) {
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function fmtCap(v, unit) {
    if (v == null) return "—";
    const n = Number(v);
    if (!Number.isFinite(n)) return "—";
    const s = n >= 10 ? Math.round(n).toLocaleString() : n.toFixed(1);
    return s + " " + unit;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sourceInfoHtml(source) {
    const text = String(source || "").trim();
    if (!text) return "";
    return `
      <span class="map-popup-info egs-source-info" tabindex="0" aria-label="Source">
        <span class="map-popup-info-mark" aria-hidden="true">i</span>
        <span class="map-popup-info-tip" role="tooltip">
          <span class="map-popup-info-tip-label">Source</span>
          <span class="egs-highlight-source-text">${escapeHtml(text)}</span>
        </span>
      </span>`;
  }

  function defaultClass(cls, classes) {
    return classes.indexOf(cls) >= 0 ? cls : "Unspecified / other";
  }

  function isPipelineStatus(status) {
    return /develop|propos|plan/i.test(String(status || ""));
  }

  function wasOnlineAt(p, year) {
    const opY = num(p.operationalYear);
    if (opY == null || opY > year) return false;
    const endY = num(p.endYear);
    if (endY != null && endY <= year) return false;
    return true;
  }

  function wellYearsForProject(wells, projectName) {
    return (wells || [])
      .filter((w) => w.projectName === projectName && num(w.drillingYear) != null)
      .map((w) => num(w.drillingYear));
  }

  function plannedCap(p, unit) {
    if (unit === "mwe") {
      return num(p.plannedPowerMWe) || (/\bplanned\b/i.test(String(p.powerCapRaw || "")) ? num(p.powerCapMWe) : null);
    }
    return num(p.plannedHeatMWt) || (/\bplanned\b/i.test(String(p.heatCapRaw || "")) ? num(p.heatCapMWt) : null);
  }

  function belongsInLatestPipeline(p, wells, binStart, binEnd) {
    if (!isPipelineStatus(p.status)) return false;
    const capMwe = plannedCap(p, "mwe");
    const capMwt = plannedCap(p, "mwt");
    if (!(capMwe > 0 || capMwt > 0)) return false;

    const hint = num(p.pipelineYear) || num(p.plannedYearHint) || num(p.startYear);
    const wYears = wellYearsForProject(wells, p.name);
    const wellsInWindow = wYears.some((y) => y >= binStart && y <= binEnd);
    const wellsNear = wYears.some((y) => y >= binStart - 1 && y <= binEnd + 1);

    // Include if timed into/near this window, or active drilling in the window.
    if (wellsInWindow || wellsNear) return true;
    if (hint != null && hint >= binStart && hint <= binEnd + 4) return true;
    if (num(p.startYear) != null && p.startYear >= binStart - 2 && p.startYear <= binEnd) return true;
    return false;
  }

  function buildPeriodBins(projects, wells, classes, endYear) {
    const span = 25;
    const binSize = 5;
    const startYear = endYear - span + 1;
    const bins = [];

    for (let y0 = startYear; y0 <= endYear; y0 += binSize) {
      const y1 = Math.min(y0 + binSize - 1, endYear);
      const isLatest = y1 === endYear;

      const opMwe = {};
      const opMwt = {};
      const planMwe = {};
      const planMwt = {};
      classes.forEach((c) => {
        opMwe[c] = 0;
        opMwt[c] = 0;
        planMwe[c] = 0;
        planMwt[c] = 0;
      });

      const operatingProjects = [];
      const plannedProjects = [];

      projects.forEach((p) => {
        const cls = defaultClass(p.resourceClass, classes);

        if (wasOnlineAt(p, y1)) {
          const mwe = num(p.powerCapMWe);
          const mwt = num(p.heatCapMWt);
          // Prefer reported operating caps; skip pure planned-only strings when possible
          const raw = String(p.powerCapRaw || "");
          const useMwe = mwe && mwe > 0 && !(isPipelineStatus(p.status) && /planned/i.test(raw) && !wasOnlineAt(p, y1));
          // If currently planned-only, wasOnlineAt is false anyway.
          if (mwe && mwe > 0) opMwe[cls] += mwe;
          if (mwt && mwt > 0) opMwt[cls] += mwt;
          operatingProjects.push({
            name: p.name,
            country: p.country,
            status: p.status,
            resourceClass: cls,
            operationalYear: num(p.operationalYear),
            powerCapMWe: mwe,
            heatCapMWt: mwt,
            powerCapRef: p.powerCapRef,
            thermalRef: p.thermalRef,
            wellCount: wellYearsForProject(wells, p.name).length,
          });
        }

        if (isLatest && belongsInLatestPipeline(p, wells, y0, y1)) {
          const pmwe = plannedCap(p, "mwe");
          const pmwt = plannedCap(p, "mwt");
          if (pmwe && pmwe > 0) planMwe[cls] += pmwe;
          if (pmwt && pmwt > 0) planMwt[cls] += pmwt;
          const wYears = wellYearsForProject(wells, p.name);
          plannedProjects.push({
            name: p.name,
            country: p.country,
            status: p.status,
            resourceClass: cls,
            pipelineYear: num(p.pipelineYear) || num(p.plannedYearHint) || num(p.startYear),
            powerCapMWe: pmwe,
            heatCapMWt: pmwt,
            powerCapRef: p.powerCapRef,
            thermalRef: p.thermalRef,
            wellCount: wYears.length,
            wellsInPeriod: wYears.filter((y) => y >= y0 && y <= y1).length,
          });
        }
      });

      operatingProjects.sort((a, b) => (a.operationalYear || 0) - (b.operationalYear || 0));
      plannedProjects.sort((a, b) => String(a.name).localeCompare(String(b.name)));

      bins.push({
        id: y0 + "-" + y1,
        label: y0 + "–" + y1,
        start: y0,
        end: y1,
        isLatest,
        opMwe,
        opMwt,
        planMwe,
        planMwt,
        totalOpMwe: classes.reduce((s, c) => s + opMwe[c], 0),
        totalOpMwt: classes.reduce((s, c) => s + opMwt[c], 0),
        totalPlanMwe: classes.reduce((s, c) => s + planMwe[c], 0),
        totalPlanMwt: classes.reduce((s, c) => s + planMwt[c], 0),
        operatingProjects,
        plannedProjects,
      });
    }
    return bins;
  }

  async function mount(container) {
    container.innerHTML = `
      <section class="egs-capacity">
        <div class="egs-capacity-header">
          <div class="panel-intro panel-intro-wide" style="margin:0;flex:1;">
            <h2 class="egs-heading-with-info"><span>EGS operating capacity by period</span>${sourceInfoHtml(
              "CATF EGS Projects Data — EGS sheet (Power Cap MWe, Heat Cap MWt, Operational Year, Status, Reservoir type) and Wells sheet (Drilling/Recompletion Year by project), 2025. Data type: actual / reported. EGS-specific."
            )}</h2>
            <p>Each bar is <strong>cumulative operating capacity at the end of a 5-year period</strong> (last 25 years). A project counts if its Operational Year is on or before the period end and it has not yet ended. Stacks are reservoir types from the project sheet. On the <strong>most recent period</strong>, hashed stacks add <strong>planned / in-development</strong> capacity; timing uses project planned-year hints plus well drilling years from the Wells sheet. Hover a period to see only projects <strong>commissioned in that window</strong> (not the full cumulative list). Toggle MWe vs MWt — never mixed on one axis.</p>
          </div>
          <div class="egs-capacity-controls">
            <div class="cost-seg" role="group" aria-label="Capacity unit">
              <button type="button" class="cost-seg-btn is-active" data-unit="mwe">MWe</button>
              <button type="button" class="cost-seg-btn" data-unit="mwt">MWt</button>
            </div>
          </div>
        </div>
        <div class="status-banner" data-tone="loading">Loading capacity timeline…</div>
        <div class="egs-capacity-body" hidden>
          <div class="egs-cap-legend-note"><span class="egs-cap-swatch is-solid"></span> Operating (cumulative)
            <span class="egs-cap-swatch is-hash"></span> Planned / in development (latest period only)</div>
          <div id="egs-capacity-chart" class="egs-capacity-plot"></div>
          <aside class="egs-capacity-detail" data-role="detail" aria-live="polite"></aside>
        </div>
      </section>`;

    const status = container.querySelector(".status-banner");
    const body = container.querySelector(".egs-capacity-body");
    const detail = container.querySelector('[data-role="detail"]');
    const theme = global.ChartTheme || ChartTheme;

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

    const classes = data.resourceClasses || Object.keys(CLASS_COLORS);
    const projects = data.projects || [];
    const wells = data.wells || [];
    const bins = buildPeriodBins(projects, wells, classes, 2026);

    if (!bins.length) {
      status.dataset.tone = "error";
      status.textContent = "Could not build capacity period bins.";
      return;
    }

    status.remove();
    body.hidden = false;

    let unit = "mwe";
    let selectedId = bins[bins.length - 1].id;

    function renderDetail(binId) {
      const row = bins.find((t) => t.id === binId);
      if (!row) {
        detail.innerHTML = `<div class="egs-cap-detail-kicker">SELECTED PERIOD</div><p class="egs-cap-detail-empty">Hover or click a period bar for project detail.</p>`;
        return;
      }
      const unitLabel = unit === "mwe" ? "MWe" : "MWt";
      const totalOp = unit === "mwe" ? row.totalOpMwe : row.totalOpMwt;
      const totalPlan = unit === "mwe" ? row.totalPlanMwe : row.totalPlanMwt;
      // Detail panel: only projects built / commissioned in this period (not the full cumulative set).
      const builtList = (row.operatingProjects || []).filter((p) => {
        const y = num(p.operationalYear);
        return y != null && y >= row.start && y <= row.end;
      });
      const planList = row.plannedProjects || [];

      const builtCards = builtList
        .slice()
        .sort((a, b) => (a.operationalYear || 0) - (b.operationalYear || 0))
        .map((p) => {
          const cap = unit === "mwe" ? p.powerCapMWe : p.heatCapMWt;
          const color = CLASS_COLORS[p.resourceClass] || CLASS_COLORS["Unspecified / other"];
          return `
            <article class="egs-cap-project" style="border-left-color:${color}">
              <h4>${p.name}</h4>
              <p class="egs-cap-project-meta">${p.country || "—"} · commissioned ${p.operationalYear || "—"} · ${p.resourceClass || ""} · ${p.wellCount || 0} well(s) in Wells sheet</p>
              <p class="egs-cap-project-val">${fmtCap(cap, unitLabel)}</p>
              <p class="egs-cap-project-src">${(unit === "mwe" ? p.powerCapRef : p.thermalRef) || "CATF EGS Projects Data"}</p>
            </article>`;
        })
        .join("");

      const planCards = planList
        .map((p) => {
          const cap = unit === "mwe" ? p.powerCapMWe : p.heatCapMWt;
          const color = CLASS_COLORS[p.resourceClass] || CLASS_COLORS["Unspecified / other"];
          return `
            <article class="egs-cap-project is-planned" style="border-left-color:${color}">
              <h4>${p.name} <span class="egs-cap-pill">Planned</span></h4>
              <p class="egs-cap-project-meta">${p.country || "—"} · ${p.status} · target ~${p.pipelineYear || "—"} · ${p.wellsInPeriod || 0}/${p.wellCount || 0} wells drilled in/near period</p>
              <p class="egs-cap-project-val">${fmtCap(cap, unitLabel)}</p>
              <p class="egs-cap-project-src">${(unit === "mwe" ? p.powerCapRef : p.thermalRef) || "CATF EGS Projects Data"}</p>
            </article>`;
        })
        .join("");

      detail.innerHTML = `
        <div class="egs-cap-detail-kicker">SELECTED PERIOD</div>
        <div class="egs-cap-detail-year">${row.label}</div>
        <p class="egs-cap-detail-sub">Bar total is cumulative operating <strong>${fmtCap(totalOp, unitLabel)}</strong> at period end${
          row.isLatest && totalPlan > 0
            ? ` · planned / in development <strong>${fmtCap(totalPlan, unitLabel)}</strong>`
            : ""
        }. Details below list only projects <strong>built in this period</strong>.</p>
        <h4 class="egs-cap-detail-section">Commissioned in ${row.label}</h4>
        <div class="egs-cap-project-grid">${builtCards || "<p class='egs-cap-detail-empty'>No projects with an Operational Year in this period.</p>"}</div>
        ${
          row.isLatest
            ? `<h4 class="egs-cap-detail-section">Planned / in development (hashed stack)</h4>
               <div class="egs-cap-project-grid">${planCards || "<p class='egs-cap-detail-empty'>No planned capacity timed to this period.</p>"}</div>`
            : ""
        }`;
    }

    async function draw() {
      const labels = bins.map((t) => t.label);
      const unitLabel = unit === "mwe" ? "MWe" : "MWt";
      const opKey = unit === "mwe" ? "opMwe" : "opMwt";
      const planKey = unit === "mwe" ? "planMwe" : "planMwt";
      const totals = bins.map((t) => {
        const op = unit === "mwe" ? t.totalOpMwe : t.totalOpMwt;
        const plan = unit === "mwe" ? t.totalPlanMwe : t.totalPlanMwt;
        return (op || 0) + (plan || 0);
      });

      const traces = [];

      classes.forEach((cls) => {
        traces.push({
          type: "bar",
          name: cls,
          legendgroup: cls,
          x: labels,
          y: bins.map((t) => num(t[opKey][cls]) || 0),
          customdata: bins.map((t) => t.id),
          marker: { color: CLASS_COLORS[cls] || theme.colors.cadet },
          hovertemplate: "%{x}<br>Operating · " + cls + ": %{y:.2f} " + unitLabel + "<extra></extra>",
        });
      });

      // Hashed planned stacks — only non-zero on latest bin
      classes.forEach((cls) => {
        const y = bins.map((t) => (t.isLatest ? num(t[planKey][cls]) || 0 : 0));
        if (!y.some((v) => v > 0)) return;
        traces.push({
          type: "bar",
          name: cls + " (planned)",
          legendgroup: cls,
          showlegend: false,
          x: labels,
          y,
          customdata: bins.map((t) => t.id),
          marker: {
            color: CLASS_COLORS[cls] || theme.colors.cadet,
            pattern: { shape: "/", bgcolor: "rgba(255,255,255,0.55)", fgcolor: CLASS_COLORS[cls] || theme.colors.cadet, size: 6, solidity: 0.45 },
          },
          hovertemplate: "%{x}<br>Planned · " + cls + ": %{y:.2f} " + unitLabel + "<extra></extra>",
        });
      });

      traces.push({
        type: "scatter",
        mode: "text",
        x: labels,
        y: totals,
        text: totals.map((v) => (v <= 0 ? "" : v >= 10 ? Math.round(v) : v.toFixed(1))),
        textposition: "top center",
        textfont: { family: theme.fonts.body, size: 11, color: theme.colors.chathams },
        hoverinfo: "skip",
        showlegend: false,
      });

      await theme.plot("egs-capacity-chart", traces, {
        barmode: "stack",
        margin: { l: 64, r: 24, t: 28, b: 64 },
        height: 480,
        xaxis: {
          title: { text: "5-year period (capacity at period end)" },
          type: "category",
        },
        yaxis: {
          title: { text: "Capacity (" + unitLabel + ")" },
          rangemode: "tozero",
        },
        legend: { orientation: "h", y: -0.28 },
        hovermode: "x unified",
      });

      const chart = document.getElementById("egs-capacity-chart");
      if (window.Plotly) Plotly.Plots.resize(chart);

      function selectFromEvent(ev) {
        const p = ev.points && ev.points[0];
        if (!p) return;
        const id = p.customdata || (bins.find((b) => b.label === p.x) || {}).id;
        if (!id) return;
        selectedId = id;
        renderDetail(selectedId);
      }
      chart.on("plotly_click", selectFromEvent);
      chart.on("plotly_hover", selectFromEvent);
    }

    container.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        unit = btn.getAttribute("data-unit");
        container.querySelectorAll("[data-unit]").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        await draw();
        renderDetail(selectedId);
      });
    });

    await draw();
    renderDetail(selectedId);
  }

  global.TechnicalSections = global.TechnicalSections || {};
  global.TechnicalSections.egsCapacity = mount;
})(window);
