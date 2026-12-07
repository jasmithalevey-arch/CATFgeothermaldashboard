window.ComparisonSections = window.ComparisonSections || {};

window.ComparisonSections.global = function(container) {
    const pageHeading = container.closest('[role="tabpanel"]')?.querySelector('.panel-title');
    if (pageHeading) pageHeading.style.textAlign = 'center';

    const chartRow = document.createElement('div');
    chartRow.style.display = 'flex';
    chartRow.style.flexDirection = 'column';
    chartRow.style.alignItems = 'flex-start';
    chartRow.style.gap = '2rem';
    chartRow.style.width = '100%';

    const sectionHeadingFontSize = 'clamp(14px, 2.64vw, 24px)';

    const chartColumn = document.createElement('div');
    chartColumn.style.width = '100%';
    chartColumn.style.minWidth = '0';
    chartColumn.style.display = 'flex';
    chartColumn.style.flexDirection = 'column';
    chartColumn.style.gap = '0.5rem';
    chartColumn.style.overflowX = 'auto';

    const chartHeading = document.createElement('h2');
    chartHeading.textContent = 'EGS Potential vs. Current Capacity';
    chartHeading.style.width = '100%';
    chartHeading.style.boxSizing = 'border-box';
    chartHeading.style.margin = '0';
    chartHeading.style.fontFamily = ChartTheme.fonts.display;
    chartHeading.style.fontSize = sectionHeadingFontSize;
    chartHeading.style.fontWeight = 'normal';
    chartHeading.style.lineHeight = '1.2';
    chartHeading.style.textAlign = 'center';
    chartHeading.style.whiteSpace = 'nowrap';
    chartHeading.style.color = 'var(--chathams)';

    const chartDescription = document.createElement('p');
    chartDescription.textContent = 'This graph allows for comparison between the EGS potential and current geothermal and EGS capacities in countries that lead in geothermal generation. To find more information on a variable, hover over it in the legend. To remove a variable for a better comparison, click on it in the legend';
    chartDescription.style.margin = '0.75rem 0';
    chartDescription.style.fontFamily = ChartTheme.fonts.body;
    chartDescription.style.fontSize = '1rem';
    chartDescription.style.lineHeight = '1.5';
    chartDescription.style.color = 'var(--chathams)';

    const chart = document.createElement('div');
    chart.id = 'global-capacity-generation-chart';
    chart.style.width = '100%';
    chart.style.height = '1050px';
    chart.style.minWidth = '1400px';
    chartColumn.append(chartHeading, chartDescription, chart);

    const mapColumn = document.createElement('div');
    mapColumn.style.width = '100%';
    mapColumn.style.minWidth = '0';
    mapColumn.style.display = 'flex';
    mapColumn.style.flexDirection = 'column';
    mapColumn.style.gap = '0.5rem';

    const mapHeading = document.createElement('div');
    mapHeading.textContent = 'Global EGS Deployment';
    mapHeading.style.marginTop = '0';
    mapHeading.style.fontFamily = ChartTheme.fonts.display;
    mapHeading.style.fontSize = sectionHeadingFontSize;
    mapHeading.style.fontWeight = 'normal';
    mapHeading.style.lineHeight = '1.2';
    mapHeading.style.textAlign = 'center';
    mapHeading.style.color = 'var(--chathams)';

    const mapDescription = document.createElement('p');
    mapDescription.textContent = "This interactive map allows for a comparison of EGS projects and resource temperature across countries that are or have in the past attempted to deploy EGS. To find and compare a country's EGS details—including amount and phases of EGS projects, EGS and geothermal capacity, and project highlights—click on the country.";
    mapDescription.style.margin = '0.75rem 0';
    mapDescription.style.fontFamily = ChartTheme.fonts.body;
    mapDescription.style.fontSize = '1rem';
    mapDescription.style.lineHeight = '1.5';
    mapDescription.style.color = 'var(--chathams)';

    const mapFrame = document.createElement('div');
    mapFrame.style.position = 'relative';
    mapFrame.style.containerType = 'inline-size';
    mapFrame.style.width = '100%';
    mapFrame.style.aspectRatio = '1472 / 720';
    mapFrame.style.overflow = 'hidden';
    mapFrame.style.borderRadius = '12px';
    mapFrame.style.backgroundColor = 'var(--chathams)';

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
    worldMap.style.objectFit = 'contain';
    worldMap.style.pointerEvents = 'none';
    worldMap.alt = 'Global temperature at 3 km across the world';
    worldMap.src = 'assets/global-temperature-at-3km-overlay.jpeg';
    mapFrame.append(worldMapBase, worldMap);

    const mapLegend = document.createElement('div');
    mapLegend.setAttribute('role', 'group');
    mapLegend.setAttribute('aria-label', 'Subsurface Temperature at 3000 meters');
    mapLegend.style.position = 'absolute';
    mapLegend.style.left = 'clamp(4px, 1cqw, 12px)';
    mapLegend.style.bottom = 'clamp(4px, 1cqw, 12px)';
    mapLegend.style.zIndex = '10';
    mapLegend.style.display = 'flex';
    mapLegend.style.flexDirection = 'column';
    mapLegend.style.alignItems = 'flex-start';
    mapLegend.style.gap = 'clamp(0.15rem, 0.6cqw, 0.45rem)';
    mapLegend.style.width = 'clamp(110px, 20cqw, 248px)';
    mapLegend.style.maxWidth = 'calc(100% - 24px)';
    mapLegend.style.fontSize = 'clamp(0.55rem, 1.2cqw, 1rem)';
    mapLegend.style.lineHeight = '1.2';
    mapLegend.style.boxSizing = 'border-box';
    mapLegend.style.padding = 'clamp(0.25rem, 0.8cqw, 0.75rem)';
    mapLegend.style.border = '1px solid rgba(255,255,255,0.55)';
    mapLegend.style.borderRadius = 'clamp(4px, 1cqw, 15px)';
    mapLegend.style.backgroundColor = '#153171';
    mapLegend.style.color = '#ffffff';
    mapLegend.style.boxShadow = '0 2px 8px rgba(0,0,0,0.25)';

    const mapLegendTitle = document.createElement('strong');
    mapLegendTitle.textContent = 'Subsurface Temperature at 3000 meters';
    mapLegendTitle.style.width = '100%';
    mapLegendTitle.style.fontSize = 'clamp(0.65rem, 1.4cqw, 1.1rem)';
    mapLegend.appendChild(mapLegendTitle);

    const mapLegendItems = document.createElement('div');
    mapLegendItems.style.display = 'flex';
    mapLegendItems.style.flexDirection = 'column';
    mapLegendItems.style.alignItems = 'flex-start';
    mapLegendItems.style.gap = 'clamp(0.1rem, 0.35cqw, 0.25rem)';
    mapLegendItems.style.fontSize = 'clamp(0.55rem, 1.15cqw, 1rem)';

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
      item.style.gap = 'clamp(0.1rem, 0.3cqw, 0.225rem)';
      item.style.whiteSpace = 'nowrap';

      const swatch = document.createElement('span');
      swatch.setAttribute('aria-hidden', 'true');
      swatch.style.display = 'inline-block';
      swatch.style.width = 'clamp(0.5rem, 1cqw, 1.2rem)';
      swatch.style.height = 'clamp(0.5rem, 1cqw, 1.2rem)';
      swatch.style.backgroundColor = color;
      swatch.style.border = '1px solid currentColor';

      const text = document.createElement('span');
      text.textContent = label;
      item.append(swatch, text);
      mapLegendItems.appendChild(item);
    });
    mapLegend.appendChild(mapLegendItems);
    mapFrame.appendChild(mapLegend);

    const sampleMapLabel = document.createElement('div');
    sampleMapLabel.id = 'global-map-sample-label';
    sampleMapLabel.textContent = 'Sample Map';
    sampleMapLabel.style.position = 'absolute';
    sampleMapLabel.style.top = '50%';
    sampleMapLabel.style.left = '50%';
    sampleMapLabel.style.transform = 'translate(-50%, -50%)';
    sampleMapLabel.style.zIndex = '20';
    sampleMapLabel.style.padding = '0.75rem 1.25rem';
    sampleMapLabel.style.border = '1px solid #ffffff';
    sampleMapLabel.style.backgroundColor = '#808080';
    sampleMapLabel.style.color = '#ffffff';
    sampleMapLabel.style.fontWeight = '700';
    sampleMapLabel.style.fontSize = 'clamp(1.25rem, 2vw, 2rem)';
    sampleMapLabel.style.whiteSpace = 'nowrap';
    sampleMapLabel.style.pointerEvents = 'none';
    mapFrame.appendChild(sampleMapLabel);

    const mapSourceLine = document.createElement('div');
    mapSourceLine.style.display = 'flex';
    mapSourceLine.style.alignItems = 'center';
    mapSourceLine.style.gap = '0.35rem';
    mapSourceLine.style.fontSize = '0.78rem';

    const mapSourceInfo = document.createElement('button');
    mapSourceInfo.type = 'button';
    mapSourceInfo.textContent = 'i';
    mapSourceInfo.title = 'Source information: Beardsmore, 2019';
    mapSourceInfo.setAttribute('aria-label', 'Source information: Beardsmore, 2019');
    mapSourceInfo.style.width = '1.2rem';
    mapSourceInfo.style.height = '1.2rem';
    mapSourceInfo.style.flex = '0 0 1.2rem';
    mapSourceInfo.style.padding = '0';
    mapSourceInfo.style.border = '1px solid currentColor';
    mapSourceInfo.style.borderRadius = '50%';
    mapSourceInfo.style.background = 'transparent';
    mapSourceInfo.style.color = 'var(--muted)';
    mapSourceInfo.style.font = '600 0.75rem/1 var(--font-body)';
    mapSourceInfo.style.cursor = 'help';

    const mapSourceLink = document.createElement('a');
    mapSourceLink.href = 'https://www.researchgate.net/publication/359023741_Summary_of_process_and_data_sources_used_to_develop_global_ground_temperature_and_EGS_Potential_maps_and_tables';
    mapSourceLink.target = '_blank';
    mapSourceLink.rel = 'noopener';
    mapSourceLink.textContent = 'Beardsmore, 2019';
    mapSourceLink.style.color = 'var(--muted)';
    mapSourceLine.append(mapSourceInfo, mapSourceLink);

    const taskForceSourceLine = document.createElement('div');
    taskForceSourceLine.style.display = 'flex';
    taskForceSourceLine.style.alignItems = 'center';
    taskForceSourceLine.style.gap = '0.35rem';
    taskForceSourceLine.style.fontSize = '0.78rem';

    const taskForceInfo = mapSourceInfo.cloneNode(true);
    taskForceInfo.title = 'Source information: Clean Air Task Force';
    taskForceInfo.setAttribute('aria-label', 'Source information: Clean Air Task Force');

    const taskForceLabel = document.createElement('span');
    taskForceLabel.textContent = 'Clean Air Task Force';
    taskForceLabel.style.color = 'var(--muted)';
    taskForceSourceLine.append(taskForceInfo, taskForceLabel);

    mapColumn.append(mapHeading, mapDescription, mapFrame, mapSourceLine, taskForceSourceLine);

    chartRow.append(chartColumn, mapColumn);
    container.appendChild(chartRow);

    const sourceNote = document.createElement('div');
    sourceNote.className = 'source-note';
    sourceNote.style.width = '100%';
    sourceNote.style.boxSizing = 'border-box';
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
      sourceLine.style.minWidth = '0';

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
      link.style.minWidth = '0';
      link.style.overflowWrap = 'anywhere';
      sourceLine.append(sourceInfo, link);
      sourceLinks.appendChild(sourceLine);
    });

    sourceNote.appendChild(sourceLinks);
    chartColumn.appendChild(sourceNote);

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
        values: [0.03, 0, 0.063, 0, 0, 0, 0, 0, 0, 0],
        labels: ['0.03', '0', '0.063', '0', '0', '0', '0', '0', '0', '0'],
        color: '#c8ebf5',
        description: 'Current installed EGS capacity',
      },
    ];

    const globalCountryData = [
      {
        country: 'USA', iso3: 'USA', egsCapacity: '29.6', geothermalCapacity: '-',
        totalCapacity: '0.002', projectCount: '29',
        projectStatus: 'Operational: 6, Abandoned: 10, Concluded: 4, Under Development: 5, Proposed: 3, Unknown: 1',
        highlight: 'Cape Station, located in Beaver County, Utah, is the largest and most ambitious commercial EGS project, with up to 320 wells and a planned capacity of 900 MWe. 100 MWe is planned to come online in 2027.',
      },
      {
        country: 'Austria', iso3: 'AUT', egsCapacity: '1', geothermalCapacity: '-',
        totalCapacity: '0.003', projectCount: '1', projectStatus: 'Operational: 1',
        highlight: 'Altheim, located in Upper Austria, is their only EGS project. It contains two wells and began operation in 2001 and has a power output of 1 MW.',
      },
      {
        country: 'Philippines', iso3: 'PHL', egsCapacity: '63.27', geothermalCapacity: '-',
        totalCapacity: '0.19', projectCount: '5', projectStatus: 'Operational: 5',
        highlight: 'Leyte, located in Leyte, is an enhanced hydrothermal plant, with stimulated injection wells, adding 42 MWe to an existing 60 MWe plant.',
      },
      {
        country: 'Germany', iso3: 'DEU', egsCapacity: '5.59', geothermalCapacity: '-',
        totalCapacity: '0.002', projectCount: '14',
        projectStatus: 'Operational: 3, Abandoned: 5, Concluded: 4, Proposed: 1, Under Development: 1',
        highlight: "Insheim, located in Rheinland-Pfal, is Germany's biggest operational EGS plant, with a power output of 4.8 MWe.",
      },
      {
        country: 'Switzerland', iso3: 'CHE', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '3', projectStatus: 'Abandoned: 2, Under Development: 1',
        highlight: 'Haute Sorne, located in Jura, is the only EGS plant, and is currently under development. It has a planned power cap of less than 5 MWe.',
      },
      {
        country: 'El Salvador', iso3: 'SLV', egsCapacity: '2', geothermalCapacity: '-',
        totalCapacity: '0.06', projectCount: '1', projectStatus: 'Operational: 1',
        highlight: 'Berlin, located in Usulutan, was a project that stimulated one well at an existing hydrothermal plant, adding less than 2 MWe power capacity.',
      },
      {
        country: 'Australia', iso3: 'AUS', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '13',
        projectStatus: 'Abandoned: 11, Concluded: 1, Unknown: 1',
        highlight: 'Cooper Basin, also known as the Habanero Geothermal Project, was Australia\'s first testing of EGS as a commercial power source. However, it was cancelled first due to mechanical failures in the testing phase and a lack of funding in the commercial phase.',
      },
      {
        country: 'France', iso3: 'FRA', egsCapacity: '3.7', geothermalCapacity: '-',
        totalCapacity: '0.002', projectCount: '6',
        projectStatus: 'Operational: 3, Under Development: 1, Concluded: 1, Abandoned: 1',
        highlight: "Soultz-sous-Forêts, located in Alsace, was France's first commercial EGS plant. With 4 wells and a power output of 1.7 MWe, it began development in 1986, becoming operational in 2016.",
      },
      {
        country: 'UK', iso3: 'GBR', egsCapacity: '3', geothermalCapacity: '-',
        totalCapacity: '0.00003', projectCount: '6',
        projectStatus: 'Operational: 2, Proposed: 2, Abandoned: 1, Concluded: 1',
        highlight: "United Downs, located in Cornwall, England, is the UK's first commercial geothermal plant producing power, heat, and lithium. It went online in early 2026 with a power output of 3 MWe.",
      },
      {
        country: 'Sweden', iso3: 'SWE', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '1', projectStatus: 'Concluded: 1',
        highlight: 'Fjallbacka, located in Uddevalla, was an early research test project led by the University of Technology, Gothenburg from 1984-1995 that demonstrated moderate success.',
      },
      {
        country: 'China', iso3: 'CHN', egsCapacity: '-', geothermalCapacity: '26',
        totalCapacity: '0.0007', projectCount: '2',
        projectStatus: 'Proposed: 1, Under Development: 1',
        highlight: 'Gonghe EGS, located in northeast Qinghai-Tibet, was the successful demonstration of around 2 MWe of power to the grid. It comprised 6 EGS wells which were drilled to 4000 meters and had a power cap of 1.5 MWe.',
      },
      {
        country: 'Iceland', iso3: 'ISL', egsCapacity: '-', geothermalCapacity: '788',
        totalCapacity: '0.26', projectCount: '5', projectStatus: 'Operational: 4, Abandoned: 1',
        highlight: 'Reykjanes, located in Suournes, was the deepening of an existing well to 4659 meters in order to create superhot EGS below a hydrothermal reservoir. Although it was abandoned, it did reach bottom hole temperatures of 500 degrees celsius.',
      },
      {
        country: 'Japan', iso3: 'JPN', egsCapacity: '-', geothermalCapacity: '600',
        totalCapacity: '0.3', projectCount: '5',
        projectStatus: 'Operational: 1, Concluded: 3, Abandoned: 1',
        highlight: "Hijiori, located in Yamagata, was Japan's first EGS plant, operational from 1985 to 2003. With 3 production wells, it had a 130 kWe power output.",
      },
      {
        country: 'Lithuania', iso3: 'LTU', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '1', projectStatus: 'Concluded: 1',
        highlight: "Klaipeda, Lithuania's only EGS plant, was operational from 2014 to 2017, and was used for district heating. However, after the company declared bankruptcy, the project was cancelled.",
      },
      {
        country: 'Italy', iso3: 'ITA', egsCapacity: '-', geothermalCapacity: '772',
        totalCapacity: '0.56', projectCount: '1', projectStatus: 'Operational: 1',
        highlight: 'Lardarello, located in Tuscany, is used for EGS stimulation tests. It is important because the site is also used for other super hot rock projects, with temperatures up to 514 degrees Celsius at 2900 meters.',
      },
      {
        country: 'Canada', iso3: 'CAN', egsCapacity: '-', geothermalCapacity: '6',
        totalCapacity: '0.004', projectCount: '2', projectStatus: 'Proposed: 2',
        highlight: 'Latitude 53 Hinton, located in Alberta, is a proposed 10 MWe direct-use commercial plant. Construction was expected to begin in 2025.',
      },
      {
        country: 'Czech Republic', iso3: 'CZE', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '1', projectStatus: 'Under Development: 1',
        highlight: 'Litomerice, located in Usti nad Labem, consists of several different projects, including an EGS demo, thermal storage, and district heating. It is currently under development and planning on becoming operational in 2026.',
      },
      {
        country: 'Mexico', iso3: 'MEX', egsCapacity: '-', geothermalCapacity: '999',
        totalCapacity: '0.92', projectCount: '3',
        projectStatus: 'Operational: 2, Proposed: 1',
        highlight: 'Los Humeros SHR, located in the Los Humeros Volcanic Complex (one of the main super hot geothermal fields in Mexico), is a project researching around 30 existing wells and the possibility of a super hot rock plant.',
      },
      {
        country: 'Hungary', iso3: 'HUN', egsCapacity: '-', geothermalCapacity: '3',
        totalCapacity: '0.02', projectCount: '2',
        projectStatus: 'Under Development: 1, Abandoned: 1',
        highlight: 'South Hungarian EGS (SHEGSDP), was the plan for the first EGS in Hungary, but was suspended because they did not receive EU funding.',
      },
      {
        country: 'Indonesia', iso3: 'IDN', egsCapacity: '-', geothermalCapacity: '2744',
        totalCapacity: '2.77%', projectCount: '1', projectStatus: 'Operational: 1',
        highlight: 'Salak, located in West Java, is a long project focused on stimulation of wells. Various levels of success have been reported.',
      },
      {
        country: 'South Korea', iso3: 'KOR', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '1', projectStatus: 'Abandoned: 1',
        highlight: 'Pohang EGS, located in North Gyeongsang, was a demo project that was abandoned in 2017 due to seismicity.',
      },
      {
        country: 'Turkey', iso3: 'TUR', egsCapacity: '-', geothermalCapacity: '1758',
        totalCapacity: '1.41', projectCount: '1', projectStatus: 'Proposed: 1',
        highlight: 'SDS Dikili EGS is the only proposed pilot EGS in Turkey, but has been in planning since 2010.',
      },
      {
        country: 'Finland', iso3: 'FIN', egsCapacity: '-', geothermalCapacity: '0',
        totalCapacity: '0', projectCount: '1', projectStatus: 'Abandoned: 1',
        highlight: 'ST1 Otaniemi, located in Espoo, was a commercial pilot for EGS district heat that was cancelled due to minimal fluid flow.',
      },
    ];

    const traces = series.map(({ name, values, labels, color }) => ({
      type: 'bar',
      orientation: 'v',
      name,
      x: countries,
      y: values,
      text: labels,
      textposition: 'outside',
      textfont: { color: '#000000', size: 11 },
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

    const openCountryPopups = new Map();
    let topPopupZIndex = 20;

    const bringCountryPopupToFront = popup => {
      topPopupZIndex += 1;
      popup.style.zIndex = String(topPopupZIndex);
    };

    const makeCountryPopupDraggable = popup => {
      const handle = popup.querySelector('.project-popup-title');
      handle.classList.add('project-popup-drag-handle');
      let drag = null;

      handle.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        bringCountryPopupToFront(popup);
        const frameRect = mapFrame.getBoundingClientRect();
        const popupRect = popup.getBoundingClientRect();
        drag = {
          pointerId: event.pointerId,
          offsetX: event.clientX - popupRect.left,
          offsetY: event.clientY - popupRect.top,
          frameRect,
          popupRect,
        };
        handle.setPointerCapture(event.pointerId);
        popup.classList.add('is-dragging');
        event.preventDefault();
      });

      handle.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        const left = Math.min(
          drag.frameRect.width - 40,
          Math.max(-drag.popupRect.width + 40, event.clientX - drag.frameRect.left - drag.offsetX),
        );
        const top = Math.min(
          drag.frameRect.height - 40,
          Math.max(0, event.clientY - drag.frameRect.top - drag.offsetY),
        );
        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;
        popup.style.right = 'auto';
      });

      const stopDragging = event => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        drag = null;
        popup.classList.remove('is-dragging');
      };
      handle.addEventListener('pointerup', stopDragging);
      handle.addEventListener('pointercancel', stopDragging);
    };

    const openCountryPopup = (country, clickEvent) => {
      const existingPopup = openCountryPopups.get(country.iso3);
      if (existingPopup) {
        bringCountryPopupToFront(existingPopup);
        return;
      }

      const popup = document.createElement('aside');
      popup.className = 'project-popup';
      popup.setAttribute('aria-live', 'polite');
      popup.innerHTML = `
        <button class="project-popup-close" type="button" aria-label="Close country details">&times;</button>
        <h2 class="project-popup-title"></h2>
        <div class="project-popup-grid"></div>`;
      popup.style.width = 'min(460px, 72%)';
      popup.style.maxHeight = 'calc(100% - 1.5rem)';
      popup.style.padding = '.9rem 1rem 1rem';
      popup.style.bottom = 'auto';

      mapFrame.appendChild(popup);
      openCountryPopups.set(country.iso3, popup);
      bringCountryPopupToFront(popup);

      popup.querySelector('.project-popup-title').textContent = country.country;
      const grid = popup.querySelector('.project-popup-grid');
      grid.style.gap = '.8rem 1rem';
      grid.style.paddingTop = '.8rem';
      const fields = [
        ['EGS Capacity (MWe)', country.egsCapacity],
        ['Geothermal Capacity (MWe)', country.geothermalCapacity],
        ['% Total Capacity', country.totalCapacity],
        ['# EGS Projects', country.projectCount],
        ['Project Status Distribution', country.projectStatus],
        ['Project Highlight', country.highlight],
      ].filter(([, value]) => value !== '-');

      fields.forEach(([label, value]) => {
        const field = document.createElement('div');
        field.className = 'project-popup-field';
        if (label === 'Project Highlight') field.style.gridColumn = '1 / -1';

        const fieldLabel = document.createElement('span');
        fieldLabel.textContent = label;
        const fieldValue = document.createElement('strong');
        fieldValue.textContent = value;
        field.append(fieldLabel, fieldValue);
        grid.appendChild(field);
      });

      const frameRect = mapFrame.getBoundingClientRect();
      const popupRect = popup.getBoundingClientRect();
      const offset = ((openCountryPopups.size - 1) % 5) * 60;
      const clickX = clickEvent ? clickEvent.clientX - frameRect.left : frameRect.width / 2;
      const clickY = clickEvent ? clickEvent.clientY - frameRect.top : frameRect.height / 2;
      let left = clickX + 12 + offset;
      let top = clickY + 12 + offset;
      if (left + popupRect.width > frameRect.width) left = clickX - popupRect.width - 12 + offset;
      if (top + popupRect.height > frameRect.height) top = clickY - popupRect.height - 12 + offset;
      popup.style.left = `${Math.max(0, Math.min(frameRect.width - popupRect.width, left))}px`;
      popup.style.top = `${Math.max(0, Math.min(frameRect.height - popupRect.height, top))}px`;
      popup.style.right = 'auto';

      popup.querySelector('.project-popup-close').addEventListener('click', () => {
        openCountryPopups.delete(country.iso3);
        popup.remove();
      });
      popup.addEventListener('pointerdown', () => bringCountryPopupToFront(popup));
      makeCountryPopupDraggable(popup);
    };

    ChartTheme.plot(chart, traces, {
      barmode: 'group',
      bargap: 0.2,
      bargroupgap: 0.08,
      margin: { t: 40, r: 40, b: 210, l: 100 },
      legend: { orientation: 'h', x: 0, xanchor: 'left', y: -0.1, yanchor: 'top' },
      xaxis: {
        title: { text: 'Country', standoff: 50 },
        tickangle: -45,
        tickfont: { size: 15 },
        automargin: true,
      },
      yaxis: {
        title: { text: 'Capacity (GWe)', standoff: 25 },
        rangemode: 'tozero',
        automargin: true,
      },
      uniformtext: { mode: 'show', minsize: 11 },
    }).then(() => {
      addLegendDescriptions();
      chart.on('plotly_afterplot', addLegendDescriptions);
    });

    ChartTheme.plot(worldMapBase, [{
      type: 'choropleth',
      locationmode: 'ISO-3',
      locations: globalCountryData.map(({ iso3 }) => iso3),
      z: globalCountryData.map(() => 1),
      zmin: 0,
      zmax: 1,
      colorscale: [[0, '#eeeeee'], [1, '#eeeeee']],
      showscale: false,
      showlegend: false,
      hoverinfo: 'none',
      marker: { line: { color: '#eeeeee', width: 0 } },
    }], {
      dragmode: false,
      margin: { t: 0, r: 0, b: 0, l: 0 },
      paper_bgcolor: '#153171',
      plot_bgcolor: '#153171',
      geo: {
        scope: 'world',
        resolution: 50,
        projection: { type: 'equirectangular' },
        bgcolor: '#153171',
        showland: true,
        landcolor: '#eeeeee',
        showcountries: true,
        countrycolor: '#000000',
        showcoastlines: true,
        coastlinecolor: '#000000',
        showframe: false,
      },
    }, { displayModeBar: false, scrollZoom: false, doubleClick: false }).then(() => {
      const countriesByCode = new Map(globalCountryData.map(country => [country.iso3, country]));
      worldMapBase.on('plotly_click', event => {
        const country = countriesByCode.get(event.points[0]?.location);
        if (country) openCountryPopup(country, event.event);
      });
    });

};
