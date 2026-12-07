/**
 * Cost focus — $/m over time and $/well by depth stacked vertically.
 * Styled with this dashboard's ChartTheme (Montserrat / cobalt / chathams).
 */
(function (global) {
  const STATUS = {
    operating: '#5BC2E7',
    planned: '#3B6FB6',
    inactive: '#A8B5C4',
    trend: '#012149',
  };

  function statusColor(sc) {
    if (sc === 'operating') return STATUS.operating;
    if (sc === 'planned') return STATUS.planned;
    return STATUS.inactive;
  }

  function purposeLabel(pc) {
    if (pc === 'commercial') return 'commercial well';
    if (pc === 'research') return 'research / test well';
    return 'purpose unspecified';
  }

  function symbolFor(pc) {
    if (pc === 'commercial') return 'circle';
    if (pc === 'research') return 'square';
    return 'diamond';
  }

  function formatMoneyM(m) {
    if (m == null) return '—';
    if (m >= 1) return '$' + m.toFixed(m >= 10 ? 1 : 2) + 'M';
    return '$' + Math.round(m * 1000).toLocaleString() + 'k';
  }

  function formatCpm(v) {
    return '$' + Math.round(v).toLocaleString();
  }

  function formatRop(v) {
    if (v == null || !Number.isFinite(Number(v))) return null;
    const n = Number(v);
    return (n >= 10 ? n.toFixed(1) : n.toFixed(2)) + ' m/hr';
  }

  function normKey(project, well) {
    return String(project || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
      + '||' +
      String(well || '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/\s*-\s*/g, '-')
        .trim();
  }

  /** Attach CATF Wells-sheet ROP (m/hr) onto cost wells when names match. */
  function enrichWellsWithRop(costWells, egsWells) {
    const byKey = new Map();
    (egsWells || []).forEach((w) => {
      const rop = w.ropMhr != null ? Number(w.ropMhr) : NaN;
      if (!Number.isFinite(rop) || rop <= 0) return;
      const key = normKey(w.projectName, w.wellName);
      byKey.set(key, {
        ropMhr: rop,
        ropRaw: w.ropRaw || '',
        ropRef: w.ropRef || '',
      });
    });
    costWells.forEach((w) => {
      const hit = byKey.get(normKey(w.project, w.well));
      if (!hit) return;
      w.ropMhr = hit.ropMhr;
      w.ropRaw = hit.ropRaw;
      w.ropRef = hit.ropRef;
    });
  }

  function emptySidebarHtml() {
    return `
      <div class="cost-side-kicker">SELECTED WELL</div>
      <h3 class="cost-side-title">Hover a point</h3>
      <p class="cost-side-empty">Move over a well to see cost per meter, depth, estimated cost per well, temperature, horizontal length, and ROP when reported.</p>`;
  }

  function wellSidebarHtml(well, idx) {
    const rows = [{ label: 'Cost / meter', value: formatCpm(well.cpm) }];
    if (well.depth != null) {
      rows.push({ label: 'Measured depth', value: `${Math.round(well.depth).toLocaleString()} m` });
    }
    if (well.cpw != null) {
      rows.push({ label: 'Cost / well', value: formatMoneyM(well.cpw) });
    }
    if (well.bht != null) {
      rows.push({ label: 'Bottom-hole temp', value: `${well.bht} °C` });
    }
    if (well.horiz != null) {
      rows.push({ label: 'Horizontal length', value: `${Math.round(well.horiz).toLocaleString()} m` });
    }
    const ropLabel = formatRop(well.ropMhr);
    if (ropLabel) {
      rows.push({ label: 'ROP', value: ropLabel });
    }
    const nn = String(idx + 1).padStart(2, '0');
    return `
      <div class="cost-side-kicker">SELECTED WELL / ${nn}</div>
      <h3 class="cost-side-title">${well.project}</h3>
      <p class="cost-side-well">${well.well}</p>
      <p class="cost-side-meta">${well.year} completion · ${purposeLabel(well.pc)}</p>
      <dl class="cost-side-rows">
        ${rows.map((r) => `<div class="cost-side-row"><dt>${r.label}</dt><dd>${r.value}</dd></div>`).join('')}
      </dl>`;
  }

  function statusLegendHtml(trendLabel) {
    return `
      <span class="leg"><i style="background:${STATUS.operating}"></i>Operating</span>
      <span class="leg"><i style="background:${STATUS.planned}"></i>Planned / in development</span>
      <span class="leg"><i style="background:${STATUS.inactive}"></i>Abandoned / concluded / unknown</span>
      <span class="leg"><svg width="12" height="12"><circle cx="6" cy="6" r="4" fill="${STATUS.inactive}"/></svg>Commercial</span>
      <span class="leg"><svg width="12" height="12"><rect x="2" y="2" width="8" height="8" fill="${STATUS.inactive}"/></svg>Research / test</span>
      <span class="leg"><svg width="12" height="12"><path d="M6 1 L11 6 L6 11 L1 6 Z" fill="${STATUS.inactive}"/></svg>Purpose unspecified</span>
      <span class="leg"><svg width="22" height="10"><line x1="0" y1="5" x2="22" y2="5" stroke="${STATUS.trend}" stroke-width="1.5" stroke-dasharray="4 3"/></svg>${trendLabel}</span>`;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sourceInfoHtml(source) {
    const text = String(source || '').trim();
    if (!text) return '';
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
    const yearChartId = 'tech-cost-year-chart';
    const depthChartId = 'tech-cost-depth-chart';

    container.innerHTML = `
      <section class="cost-focus-page">
        <div class="status-banner" data-tone="loading">Loading well cost data…</div>
        <div class="cost-focus-body" hidden>
          <div class="cost-chart-block" data-mode="year">
            <div class="cost-focus-header">
              <div class="cost-focus-heading">
                <h2 class="cost-focus-title egs-heading-with-info"><span>Drilling Cost Trends</span>${sourceInfoHtml(
                  'Well KPI / CATF drilling-cost estimates ($2024 per m MD) for geothermal wells completed since 2006 (data/cost-focus-wells.json). ROP on hover joined from CATF EGS Projects Data — Wells sheet when available. Data type: actual / reported / estimated.'
                )}</h2>
                <p class="cost-focus-lede">Shows reported geothermal drilling costs per meter of measured depth (MD), which includes both vertical and horizontal drilled sections, for wells completed since 2006, adjusted to 2024 USD. Each point represents an individual well; the dashed line shows the overall trend in the dataset, not a forecast. Hover over a point to view its reported cost and well details.</p>
              </div>
            </div>
            <div class="cost-legend">${statusLegendHtml('Linear direction')}</div>
            <div class="cost-focus-grid">
              <div class="cost-chart-wrap">
                <div id="${yearChartId}" style="width:100%;height:440px;"></div>
              </div>
              <aside class="cost-sidebar" data-role="sidebar-year" aria-live="polite">${emptySidebarHtml()}</aside>
            </div>
            <p class="cost-footer-note">Hover a point to inspect its reported values. Same-year wells are lightly separated on the time chart; the year in the panel is exact.</p>
          </div>

          <hr class="cost-chart-divider" />

          <div class="cost-chart-block" data-mode="depth">
            <div class="cost-focus-header">
              <div class="cost-focus-heading">
                <h2 class="cost-focus-title egs-heading-with-info"><span>Drilling Cost by Measured Depth</span>${sourceInfoHtml(
                  'Well KPI / CATF drilling-cost estimates ($2024 per well vs m MD) from data/cost-focus-wells.json. ROP on hover joined from CATF EGS Projects Data — Wells sheet when available. Data type: actual / reported / estimated.'
                )}</h2>
                <p class="cost-focus-lede">Shows estimated drilling cost for individual geothermal wells against measured depth (MD). The dashed line represents the average cost at each depth, providing a benchmark to compare wells of similar lengths. Points below the line are less expensive than average; points above it are more expensive. Hover over a point to view the well’s reported cost and details.</p>
              </div>
            </div>
            <div class="cost-legend">${statusLegendHtml('Avg cost at that depth')}</div>
            <div class="cost-focus-grid">
              <div class="cost-chart-wrap">
                <div id="${depthChartId}" style="width:100%;height:440px;"></div>
              </div>
              <aside class="cost-sidebar" data-role="sidebar-depth" aria-live="polite">${emptySidebarHtml()}</aside>
            </div>
            <p class="cost-footer-note">Hover a point to inspect its reported values. Below the dashed line = better-than-average cost at that depth; above = above-average cost.</p>
          </div>
        </div>
      </section>`;

    const status = container.querySelector('.status-banner');
    const body = container.querySelector('.cost-focus-body');
    const sidebarYear = container.querySelector('[data-role="sidebar-year"]');
    const sidebarDepth = container.querySelector('[data-role="sidebar-depth"]');

    let payload;
    try {
      const res = await fetch('data/cost-focus-wells.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      payload = await res.json();
    } catch (err) {
      status.dataset.tone = 'error';
      status.textContent = 'Could not load data/cost-focus-wells.json.';
      return;
    }

    status.remove();
    body.hidden = false;

    const wells = payload.wells;
    // Optional join: CATF Wells sheet ROP via egs-projects.json
    try {
      const egsRes = await fetch('data/egs-projects.json', { cache: 'no-store' });
      if (egsRes.ok) {
        const egs = await egsRes.json();
        enrichWellsWithRop(wells, egs.wells || []);
      }
    } catch (err) {
      /* ROP enrichment is best-effort; cost charts still work without it */
    }
    const theme = global.ChartTheme || ChartTheme;

    function buildTraces(modeName) {
      const fit = modeName === 'year' ? payload.fitYear : payload.fitDepth;
      const xs = [];
      const ys = [];
      const colors = [];
      const symbols = [];
      const customdata = [];
      const texts = [];

      wells.forEach((w, i) => {
        const x = modeName === 'year' ? w.year : w.depth;
        const y = modeName === 'year' ? w.cpm : w.cpw;
        if (x == null || y == null) return;
        let xPlot = x;
        if (modeName === 'year') {
          const peers = wells.filter((p) => p.year === w.year);
          const j = peers.indexOf(w);
          xPlot = x + ((j % 5) - 2) * 0.12;
        }
        xs.push(xPlot);
        ys.push(y);
        colors.push(statusColor(w.sc));
        symbols.push(symbolFor(w.pc));
        customdata.push(i);
        texts.push(`${w.project}<br>${w.well}<br>${w.year}<br>${formatCpm(w.cpm)}/m`);
      });

      return [
        {
          type: 'scatter',
          mode: 'markers',
          x: xs,
          y: ys,
          customdata,
          text: texts,
          hoverinfo: 'none',
          marker: {
            size: 11,
            color: colors,
            symbol: symbols,
            line: { color: '#ffffff', width: 1.2 },
            opacity: 0.95,
          },
          name: 'Wells',
          showlegend: false,
        },
        {
          type: 'scatter',
          mode: 'lines',
          x: [fit.x0, fit.x1],
          y: [fit.y0, fit.y1],
          line: { color: STATUS.trend, width: 1.6, dash: 'dash' },
          hoverinfo: 'skip',
          showlegend: false,
          name: 'Trend',
        },
      ];
    }

    async function drawChart(chartId, modeName, sidebarEl) {
      const fonts = theme.fonts;
      const colors = theme.colors;
      const traces = buildTraces(modeName);

      await theme.plot(chartId, traces, {
        margin: { l: 64, r: 20, t: 16, b: 52 },
        title: { text: '' },
        xaxis: {
          title: {
            text: modeName === 'year' ? 'Year drilled' : 'Measured depth (m MD)',
            font: { family: fonts.body, size: 12, color: colors.chathams },
          },
          range: modeName === 'year' ? [2005.5, 2026.5] : undefined,
          zeroline: false,
          tickfont: { family: fonts.body, size: 11, color: colors.chathams },
        },
        yaxis: {
          title: {
            text: modeName === 'year' ? 'Drilling cost ($2024 / m MD)' : 'Drilling cost / well ($M, $2024)',
            font: { family: fonts.body, size: 12, color: colors.chathams },
          },
          rangemode: 'tozero',
          zeroline: false,
          tickfont: { family: fonts.body, size: 11, color: colors.chathams },
        },
        hovermode: 'closest',
      });

      const chart = document.getElementById(chartId);
      if (window.Plotly) Plotly.Plots.resize(chart);

      function select(ev) {
        const p = ev.points && ev.points[0];
        if (!p || p.customdata == null) return;
        const well = wells[p.customdata];
        if (!well) return;
        sidebarEl.innerHTML = wellSidebarHtml(well, p.customdata);
      }

      chart.on('plotly_hover', select);
      chart.on('plotly_click', select);
    }

    await drawChart(yearChartId, 'year', sidebarYear);
    await drawChart(depthChartId, 'depth', sidebarDepth);
  }

  global.TechnicalSections = global.TechnicalSections || {};
  global.TechnicalSections.costFocus = mount;
})(window);
