Dashboard.registerTab({
  id: 'global-capacity-generation',
  label: 'Global Comparison',
  title: 'Global Comparison',
  render(container) {
    const chart = document.createElement('div');
    chart.id = 'global-capacity-generation-chart';
    chart.style.width = '50%';
    chart.style.height = '1200px';
    container.appendChild(chart);

    const sourceNote = document.createElement('div');
    sourceNote.className = 'source-note';
    sourceNote.style.width = '50%';
    sourceNote.style.display = 'grid';
    sourceNote.style.gap = '0.2rem';

    const sourceLinks = document.createElement('div');
    sourceLinks.style.display = 'grid';
    sourceLinks.style.gap = '0.2rem';
    [
      {
        text: 'A critical review of the techno-economic feasibility and sustainability of enhanced geothermal systems (EGS): Global insights and strategic pathways, Sultan et al (2026)',
        href: 'https://www.sciencedirect.com/science/article/pii/S1364032125013620',
      },
      {
        text: 'From hot rock to useful energy: A global estimate of enhanced geothermal systems potential, Aghahosseini et al (2020)',
        href: 'https://www.sciencedirect.com/science/article/pii/S0306261920312551',
      },
    ].forEach(({ text, href }) => {
      const sourceLine = document.createElement('div');
      sourceLine.style.display = 'flex';
      sourceLine.style.alignItems = 'flex-start';
      sourceLine.style.gap = '0.5rem';

      const sourceInfo = document.createElement('button');
      sourceInfo.type = 'button';
      sourceInfo.textContent = 'i';
      sourceInfo.title = text;
      sourceInfo.setAttribute('aria-label', `Source information: ${text}`);
      sourceInfo.style.width = '1.2rem';
      sourceInfo.style.height = '1.2rem';
      sourceInfo.style.flex = '0 0 1.2rem';
      sourceInfo.style.padding = '0';
      sourceInfo.style.border = '1px solid currentColor';
      sourceInfo.style.borderRadius = '50%';
      sourceInfo.style.background = 'transparent';
      sourceInfo.style.color = 'var(--muted)';
      sourceInfo.style.font = '600 0.75rem/1 var(--font-body)';
      sourceInfo.style.cursor = 'help';

      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = text;
      link.style.color = 'var(--muted)';
      sourceLine.append(sourceInfo, link);
      sourceLinks.appendChild(sourceLine);
    });

    sourceNote.appendChild(sourceLinks);
    container.appendChild(sourceNote);

    const countries = [
      'U.S.',
      'Indonesia',
      'Mexico',
      'Iceland',
      'Turkey',
      'Japan',
      'Italy',
      'New Zealand',
      'Kenya',
      'Philippines',
    ];

    const series = [
      {
        name: '2050 EGS Capacity (GWe)',
        values: [5774, 3275, 1050, 718, 686, 503, 388, 361, 325, 257],
        labels: ['5774', '3275', '1050', '718', '686', '503', '388', '361', '325', '257'],
        color: '#0b4f8a',
        description: 'Potential EGS Capacity with economic and water constraints',
      },
      {
        name: 'Installed Geothermal Capacity (GWe)',
        values: [3.937, 2.653, 0.985, 0.786, 1.734, 0.601, 0.976, 1.207, 0.916, 1.984],
        labels: ['3.937', '2.653', '0.985', '0.786', '1.734', '0.601', '0.976', '1.207', '0.916', '1.984'],
        color: '#0090c1',
        description: 'Current installed geothermal capacity across all geothermal technologies',
      },
      {
        name: 'Installed EGS Capacity (GWe)',
        values: [0.0296, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        labels: ['0.0296', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
        color: '#c8ebf5',
        description: 'Current installed EGS capacity',
      },
    ];

    const traces = series.map(({ name, values, labels, color }) => ({
      type: 'bar',
      orientation: 'h',
      name,
      x: values,
      y: countries,
      text: labels,
      textposition: 'outside',
      textfont: { color: '#000000', size: 14 },
      marker: { color },
      cliponaxis: false,
      hoverinfo: 'skip',
    }));

    const addLegendDescriptions = () => {
      const legendItems = chart.querySelectorAll('.legend .traces');
      if (legendItems.length !== series.length) {
        console.error('Unable to attach hover descriptions to all chart legend items.');
        return;
      }

      legendItems.forEach((item, index) => {
        const previousTitle = item.querySelector('title');
        if (previousTitle) previousTitle.remove();
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = series[index].description;
        item.prepend(title);
        item.setAttribute('aria-label', `${series[index].name}: ${series[index].description}`);
      });
    };

    ChartTheme.plot(chart, traces, {
      title: {
        text: 'EGS Development Potential vs. Existing Geothermal<br>and EGS Capacity Across Top 10 Geothermal Countries',
      },
      barmode: 'group',
      bargap: 0.2,
      bargroupgap: 0.08,
      margin: { t: 120, r: 80, b: 170, l: 140 },
      legend: { orientation: 'h', x: 0, xanchor: 'left', y: -0.1, yanchor: 'top' },
      xaxis: { title: { text: 'Capacity (GWe)', standoff: 25 }, rangemode: 'tozero' },
      yaxis: {
        title: { text: 'Country', standoff: 25 },
        tickfont: { size: 15 },
        autorange: 'reversed',
        automargin: true,
      },
      uniformtext: { mode: 'show', minsize: 14 },
    }).then(() => {
      addLegendDescriptions();
      chart.on('plotly_afterplot', addLegendDescriptions);
    });

  },
});