/**
 * Shared Plotly chart styling for the CATF EGS dashboard.
 * Import / use via window.ChartTheme from any tab.
 */
(function (global) {
  const COLORS = {
    brandA: "#3B6FB6",
    brandB: "#012149",
    brandC: "#5BC2E7",
    brandF: "#89D4F0",
    accentEgs: "#3B6FB6",
    accentShr: "#012149",
    accentClgs: "#5BC2E7",
    muted: "#5A6B7D",
    faint: "#A8B5C4",
    grid: "#E8EEF4",
    paper: "#FFFFFF",
    plot: "#FFFFFF",
  };

  const SEQUENCE = [
    COLORS.brandB,
    COLORS.brandA,
    COLORS.brandC,
    COLORS.brandF,
    "#4A7FC4",
    "#A8B5C4",
  ];

  const baseLayout = {
    font: {
      family: '"Source Sans 3", "Segoe UI", sans-serif',
      color: COLORS.brandB,
      size: 13,
    },
    paper_bgcolor: COLORS.paper,
    plot_bgcolor: COLORS.plot,
    margin: { l: 56, r: 24, t: 36, b: 48 },
    colorway: SEQUENCE,
    hoverlabel: {
      bgcolor: COLORS.brandB,
      bordercolor: COLORS.brandB,
      font: { family: '"Source Sans 3", sans-serif', color: "#fff", size: 12 },
    },
    legend: {
      orientation: "h",
      yanchor: "bottom",
      y: 1.02,
      xanchor: "left",
      x: 0,
      font: { size: 12, color: COLORS.muted },
    },
    xaxis: {
      gridcolor: COLORS.grid,
      zerolinecolor: COLORS.grid,
      linecolor: COLORS.grid,
      tickfont: { color: COLORS.muted, size: 11 },
      title: { font: { size: 12, color: COLORS.muted } },
    },
    yaxis: {
      gridcolor: COLORS.grid,
      zerolinecolor: COLORS.grid,
      linecolor: COLORS.grid,
      tickfont: { color: COLORS.muted, size: 11 },
      title: { font: { size: 12, color: COLORS.muted } },
    },
  };

  const config = {
    displayModeBar: false,
    responsive: true,
  };

  function layout(overrides) {
    return deepMerge(baseLayout, overrides || {});
  }

  function deepMerge(a, b) {
    if (!b) return JSON.parse(JSON.stringify(a));
    const out = Array.isArray(a) ? a.slice() : { ...a };
    Object.keys(b).forEach((k) => {
      if (
        b[k] &&
        typeof b[k] === "object" &&
        !Array.isArray(b[k]) &&
        typeof a[k] === "object" &&
        a[k] !== null &&
        !Array.isArray(a[k])
      ) {
        out[k] = deepMerge(a[k], b[k]);
      } else {
        out[k] = b[k];
      }
    });
    return out;
  }

  global.ChartTheme = {
    COLORS,
    SEQUENCE,
    baseLayout,
    config,
    layout,
  };
})(window);
