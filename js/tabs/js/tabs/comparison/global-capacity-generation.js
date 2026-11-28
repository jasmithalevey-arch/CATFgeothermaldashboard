Dashboard.registerTab({
  id: 'global-capacity-generation',
  label: 'Global Comparison',
  title: 'Global Comparison',
  render(container) {
    const chartRow = document.createElement('div');
    chartRow.style.display = 'flex';
    chartRow.style.alignItems = 'flex-start';
    chartRow.style.width = '100%';

    const chart = document.createElement('div');
    chart.id = 'global-capacity-generation-chart';
    chart.style.width = '50%';
    chart.style.height = '1200px';
    chart.style.minWidth = '0';

    const mapColumn = document.createElement('div');
    mapColumn.style.width = '50%';
    mapColumn.style.minWidth = '0';
    mapColumn.style.display = 'flex';
    mapColumn.style.flexDirection = 'column';
    mapColumn.style.gap = '0.5rem';

    const mapFrame = document.createElement('div');
    mapFrame.style.position = 'relative';
    mapFrame.style.width = '100%';
    mapFrame.style.aspectRatio = '2 / 1';
    mapFrame.style.overflow = 'hidden';

    const worldMapBase = document.createElement('div');
    worldMapBase.id = 'global-capacity-generation-map-base';
    worldMapBase.style.position = 'absolute';
    worldMapBase.style.inset = '0';

    const worldMap = document.createElement('img');
    worldMap.id = 'global-capacity-generation-map';
    worldMap.style.position = 'absolute';
    worldMap.style.inset = '0';
    worldMap.style.width = '100%';
    worldMap.style.height = '100%';
    worldMap.style.objectFit = 'fill';
    worldMap.alt = 'Global temperature at 3 km for the selected countries, with the original color distribution';
    worldMap.src = 'assets/global-temperature-selected-countries.png';
    mapFrame.append(worldMapBase, worldMap);

    const mapLegend = document.createElement('div');
    mapLegend.setAttribute('role', 'group');
    mapLegend.setAttribute('aria-label', 'Temperature at 3 km');
    mapLegend.style.display = 'flex';
    mapLegend.style.flexDirection = 'column';
    mapLegend.style.gap = '0.25rem';
    mapLegend.style.width = '100%';
    mapLegend.style.fontSize = '0.7rem';

    const mapLegendTitle = document.createElement('strong');
    mapLegendTitle.textContent = 'Temperature at 3 km';
    mapLegendTitle.style.textAlign = 'center';
    mapLegend.appendChild(mapLegendTitle);

    const mapLegendItems = document.createElement('div');
    mapLegendItems.style.display = 'flex';
    mapLegendItems.style.flexWrap = 'wrap';
    mapLegendItems.style.alignItems = 'center';
    mapLegendItems.style.justifyContent = 'space-between';
    mapLegendItems.style.gap = '0.25rem';

    [
      { label: '-25 °C', color: '#316fab' },
      { label: '0 °C', color: '#73a7ca' },
      { label: '25 °C', color: '#bad4e4' },
      { label: '50 °C', color: '#f7f7f7' },
      { label: '75 °C', color: '#edc2ac' },
      { label: '100 °C', color: '#d77566' },
      { label: '125 °C', color: '#b9262a' },
    ].forEach(({ label, color }) => {
      const item = document.createElement('div');
      item.style.display = 'flex';
      item.style.alignItems = 'center';
      item.style.gap = '0.15rem';
      item.style.whiteSpace = 'nowrap';

      const swatch = document.createElement('span');
      swatch.setAttribute('aria-hidden', 'true');
      swatch.style.display = 'inline-block';
      swatch.style.width = '0.65rem';
      swatch.style.height = '0.55rem';
      swatch.style.backgroundColor = color;
      swatch.style.border = '1px solid currentColor';

      const text = document.createElement('span');
      text.textContent = label;
      item.append(swatch, text);
      mapLegendItems.appendChild(item);
    });
    mapLegend.appendChild(mapLegendItems);

    mapColumn.append(mapFrame, mapLegend);

    chartRow.append(chart, mapColumn);
    container.appendChild(chartRow);

    const sourceNote = document.createElement('div');
    sourceNote.className = 'source-note';
    sourceNote.style.width = '100%';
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

    ChartTheme.plot(worldMapBase, [{
      type: 'scattergeo',
      lon: [],
      lat: [],
      mode: 'markers',
      showlegend: false,
      hoverinfo: 'skip',
    }], {
      margin: { t: 0, r: 0, b: 0, l: 0 },
      geo: {
        scope: 'world',
        projection: { type: 'equirectangular' },
        showland: true,
        landcolor: '#eeeeee',
        showcountries: true,
        countrycolor: '#000000',
        showcoastlines: true,
        coastlinecolor: '#000000',
        showframe: false,
      },
    }, { staticPlot: true, displayModeBar: false });

  },
});