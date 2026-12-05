/**
 * Additional EGS-only technical KPI charts for Overview.
 * Source: CATF EGS Projects Data (project sheet), 2025.
 */
(function (global) {
  function num(v) {
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function normalizeStatus(s) {
    const t = String(s || "").trim().toLowerCase();
    if (!t) return "Unspecified";
    if (t.includes("operat")) return "Operating";
    if (t.includes("develop")) return "In development";
    if (t.includes("propos")) return "Proposed";
    if (t.includes("abandon")) return "Abandoned";
    if (t.includes("conclu")) return "Concluded";
    return String(s).trim();
  }

  /** Bucket statuses for the BHT bar chart legend. */
  function statusBucket(s) {
    const k = normalizeStatus(s);
    if (k === "Operating") return "Operating";
    if (k === "In development" || k === "Proposed") return "Planned / in development";
    if (k === "Abandoned" || k === "Concluded") return "Abandoned";
    return "Other / unspecified";
  }

  function statusBucketColor(bucket, theme) {
    if (bucket === "Operating") return theme.colors.accent || "#5BC2E7";
    if (bucket === "Planned / in development") return theme.colors.cobalt || "#3B6FB6";
    if (bucket === "Abandoned") return theme.colors.cadet || "#A8B5C4";
    return theme.colors.chathams || "#012149";
  }

  function normalizePlant(s) {
    const t = String(s || "").trim();
    if (!t || /^n\/?a$/i.test(t)) return "Unspecified";
    if (/orc/i.test(t)) return "ORC / binary";
    if (/binary/i.test(t)) return "ORC / binary";
    if (/chp|district/i.test(t)) return "CHP / district heat";
    if (/exist/i.test(t)) return "Existing plant";
    if (/flash|steam/i.test(t)) return "Steam / flash";
    return t.length > 28 ? t.slice(0, 26) + "…" : t;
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

  async function mount(container) {
    const defSource =
      "CATF EGS Projects Data (project sheet + Data Field Descriptions), 2025. Data type: actual / reported database fields.";
    const bhtSource =
      "CATF EGS Projects Data — MAX BHT (°C), Status, TEMP REF fields, 2025. Data type: actual / reported. EGS-specific.";
    const mweSource =
      "CATF EGS Projects Data — Power Cap (MWe), Power Plant Type, 2025. Data type: actual / reported. EGS-specific.";

    container.innerHTML = `
      <section class="egs-kpi-section">
        <div class="panel-intro panel-intro-wide">
          <h2>EGS technical KPIs</h2>
          <p>These charts summarize project-level technical indicators from the CATF EGS Projects Data workbook. They are exclusive to the technical / Overview stack (not the Financial tab). Yellow markers highlight the top value in ranked charts. Every series is EGS-project data; capacity charts use <strong>MWe only</strong>, and temperature charts use <strong>MAX BHT (°C)</strong> when reported.</p>
        </div>

        <section class="egs-definitions">
          <h3 class="egs-heading-with-info"><span>How we define the numbers</span>${sourceInfoHtml(defSource)}</h3>
          <div class="egs-def-grid">
            <article>
              <h4>Temperature</h4>
              <p>We report maximum bottom-hole temperature (BHT) as the primary temperature metric for highlights and comparison charts, as that data is more consistently available across projects compared to other metrics such as average resource or production temperature.</p>
            </article>
            <article>
              <h4>Capacity</h4>
              <p>Every electric capacity figure is <strong>MWe</strong> from Power Cap (MWe). Heat Cap (MWt) is thermal and is never plotted on the same graphic. When a source does not distinguish electric vs thermal clearly, that project is excluded from MWe charts rather than guessed.</p>
            </article>
            <article>
              <h4>Depth</h4>
              <p><strong>Max Measured Depth (m)</strong> is measured depth (MD) along the wellbore. Horizontals are included in MD when reported. This is not true vertical depth (TVD).</p>
            </article>
          </div>
        </section>

        <div class="status-banner" data-tone="loading">Loading EGS KPI charts…</div>
        <div class="egs-kpi-charts" hidden data-role="charts">
          <div class="egs-kpi-row">
            <article class="egs-kpi-card">
              <h3 class="egs-heading-with-info"><span>Highest reported bottom-hole temperatures</span>${sourceInfoHtml(bhtSource)}</h3>
              <p class="egs-kpi-lede">Ranked MAX BHT (°C) for EGS projects with a reported bottom-hole temperature. Bars are color-coded by project status: operating, planned / in development, or abandoned. Useful for comparing resource heat intensity across projects — not the same as sustained production temperature.</p>
              <div id="egs-kpi-bht-bar" class="egs-kpi-plot egs-kpi-plot-compact"></div>
            </article>

            <article class="egs-kpi-card">
              <h3 class="egs-heading-with-info"><span>Reported electric capacity by power-plant type</span>${sourceInfoHtml(mweSource)}</h3>
              <p class="egs-kpi-lede">Share of total Power Cap <strong>(MWe only)</strong> by reported power-plant type. Thermal capacity (MWt) is excluded so MWe and MWt are never mixed. Unspecified plant types are labelled rather than dropped.</p>
              <div id="egs-kpi-mwe-pie" class="egs-kpi-plot egs-kpi-plot-compact"></div>
            </article>
          </div>
        </div>
      </section>`;

    const status = container.querySelector(".status-banner");
    const charts = container.querySelector('[data-role="charts"]');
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

    const projects = data.projects || [];
    status.remove();
    charts.hidden = false;

    // --- Bar: top BHT, colored by status ---
    const bhtRows = projects
      .map((p) => ({
        name: p.name,
        v: num(p.maxBhtC),
        ref: p.tempRef || "",
        status: statusBucket(p.status),
      }))
      .filter((r) => r.v != null)
      .sort((a, b) => b.v - a.v)
      .slice(0, 12);
    const bhtOrder = bhtRows.map((r) => r.name).reverse();
    const bhtMax = bhtRows.reduce((m, r) => Math.max(m, r.v), 0);
    // Leave headroom so outside value labels (e.g. "500 °C") are not clipped
    const bhtXMax = Math.ceil((bhtMax * 1.22) / 50) * 50;
    const statusBuckets = ["Operating", "Planned / in development", "Abandoned", "Other / unspecified"];
    const bhtTraces = statusBuckets
      .map((bucket) => {
        const rows = bhtRows.filter((r) => r.status === bucket);
        if (!rows.length) return null;
        return {
          type: "bar",
          orientation: "h",
          name: bucket,
          y: rows.map((r) => r.name),
          x: rows.map((r) => r.v),
          text: rows.map((r) => r.v + " °C"),
          textposition: "outside",
          cliponaxis: false,
          constraintext: "none",
          textfont: { size: 12 },
          marker: { color: statusBucketColor(bucket, theme), line: { width: 0 } },
          hovertemplate:
            "%{y}<br>%{x:.0f} °C MAX BHT<br>" + bucket + "<extra></extra>",
        };
      })
      .filter(Boolean);
    const bhtHeight = Math.max(520, bhtRows.length * 48 + 110);
    await theme.plot("egs-kpi-bht-bar", bhtTraces, {
      margin: { l: 140, r: 72, t: 16, b: 72 },
      xaxis: {
        title: { text: "MAX BHT (°C)" },
        rangemode: "tozero",
        range: [0, bhtXMax],
        automargin: true,
      },
      yaxis: {
        title: { text: "" },
        automargin: true,
        categoryorder: "array",
        categoryarray: bhtOrder,
        tickfont: { size: 12 },
      },
      legend: { orientation: "h", y: -0.16 },
      barmode: "overlay",
      bargap: 0.42,
      height: bhtHeight,
    });

    // --- Pie: MWe by plant type ---
    const mweByType = {};
    projects.forEach((p) => {
      const mwe = num(p.powerCapMWe);
      if (mwe == null || mwe <= 0) return;
      const rawType = String(p.plantType || "");
      // Exclude Kalina-only plant types from this chart
      if (/kalina/i.test(rawType) && !/orc|binary|flash|steam|chp|district|exist/i.test(rawType)) {
        return;
      }
      const k = normalizePlant(p.plantType);
      if (/kalina/i.test(k)) return;
      mweByType[k] = (mweByType[k] || 0) + mwe;
    });
    const typeRows = Object.keys(mweByType)
      .map((k) => ({ k, v: mweByType[k] }))
      .sort((a, b) => b.v - a.v);
    const mweTotal = typeRows.reduce((s, r) => s + r.v, 0) || 1;
    const labelSize = 12;
    const textpositions = typeRows.map((r) =>
      r.v / mweTotal < 0.1 ? "outside" : "inside"
    );
    const mweColors = typeRows.map((r, i) => {
      if (/chp/i.test(r.k)) return "#1E4A7A"; // navy for CHP
      const palette = [
        theme.colors.accent || "#5BC2E7",
        theme.colors.cobalt || "#3B6FB6",
        theme.colors.chathams || "#012149",
        "#89D4F0",
        "#7A8B9C",
        "#A8B5C4",
      ];
      return palette[i % palette.length];
    });
    await theme.plot(
      "egs-kpi-mwe-pie",
      [
        {
          type: "pie",
          labels: typeRows.map((r) => r.k),
          values: typeRows.map((r) => r.v),
          hole: 0,
          marker: { colors: mweColors, line: { color: "#fff", width: 2 } },
          textinfo: "label+percent",
          textposition: textpositions,
          textfont: { size: labelSize, color: theme.colors.chathams || "#012149" },
          insidetextfont: { size: labelSize, color: "#ffffff" },
          outsidetextfont: { size: labelSize, color: theme.colors.chathams || "#012149" },
          insidetextorientation: "horizontal",
          hovertemplate:
            "%{label}<br>%{value:.1f} MWe total (%{percent})<extra></extra>",
          sort: false,
        },
      ],
      {
        margin: { l: 48, r: 48, t: 24, b: 48 },
        showlegend: true,
        legend: { orientation: "h", y: -0.08, font: { size: labelSize } },
        uniformtext: { minsize: labelSize, mode: "show" },
        height: 400,
      }
    );

    // Resize after mount (panel may have been hidden)
    ["egs-kpi-bht-bar", "egs-kpi-mwe-pie"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && window.Plotly) Plotly.Plots.resize(el);
    });
  }

  global.TechnicalSections = global.TechnicalSections || {};
  global.TechnicalSections.egsKpiCharts = mount;
})(window);
