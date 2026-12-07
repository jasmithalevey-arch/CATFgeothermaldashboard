Dashboard.registerTab({
  id: 'project-map',
  label: 'Project Map',
  title: 'US Geothermal Project Tracker',
  render(container) {
    container.innerHTML = `
      <p class="project-map-description">This map aggregates data on different aspects of geothermal energy to evaluate EGS’s prevalence in the United States. It includes map layers which allow the visualization and comparison of many metrics. Some metrics include locations of large planned data centers which require firm energy sources like geothermal, the amount of EGS projects per state, the distribution of geothermal resources, and more. Expand the side-bar to view and toggle on these layers, as well as filter projects by certain characteristics. To view individual project details (including CAPEX, number of wells, and investors), simply click on the project circle.</p>
      <div class="project-map-shell">
        <div id="project-map-chart" class="project-map-chart" role="img" aria-label="Map of United States geothermal projects"></div>
        <div class="project-map-temperature-status" role="status" aria-live="polite">Loading resource temperature layer…</div>
        <div class="project-map-size-legend" aria-label="Project capacity circle sizes">
          <strong>Capacity <span>(MW)</span></strong>
          <div class="project-map-size-entry" data-size-capacity=""><i></i><span>No data</span></div>
          <div class="project-map-size-entry" data-size-capacity="2.5"><i></i><span>&lt;5</span></div>
          <div class="project-map-size-entry" data-size-capacity="15"><i></i><span>5–24.9</span></div>
          <div class="project-map-size-entry" data-size-capacity="37.5"><i></i><span>25–49.9</span></div>
          <div class="project-map-size-entry" data-size-capacity="75"><i></i><span>50–99.9</span></div>
          <div class="project-map-size-entry" data-size-capacity="300"><i></i><span>100–499</span></div>
          <div class="project-map-size-entry" data-size-capacity="2000"><i></i><span>500+</span></div>
        </div>
        <aside class="project-map-sidebar" aria-label="Map layers">
          <button class="project-map-sidebar-toggle" type="button" aria-expanded="true" aria-label="Collapse map layers">
            <span class="project-map-sidebar-chevron" aria-hidden="true">&#8249;</span>
          </button>
          <div class="project-map-sidebar-content">
            <h2>
              <button class="project-map-section-toggle" type="button" aria-expanded="true" aria-label="Collapse Map layers">
                <span>Map Layers</span>
                <span class="project-map-section-chevron" aria-hidden="true">&#8963;</span>
              </button>
            </h2>
            <section class="project-map-layer-section" aria-label="State concentration map layer">
              <label class="project-map-layer-row">
                <span>
                  <strong><i class="project-map-layer-dot"></i>State Concentration <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: This layer visualizes which states have a higher concentration of EGS projecta across time, identifying patterns in the most attractive geographical areas for new projects" data-tooltip="This layer visualizes which states have a higher concentration of EGS projecta across time, identifying patterns in the most attractive geographical areas for new projects">i</span></strong>
                  <small>Projects per state</small>
                </span>
                <input id="state-concentration-toggle" type="checkbox" checked>
                <span class="project-map-switch" aria-hidden="true"></span>
              </label>
              <div class="project-map-concentration-legend" aria-label="State concentration range">
                <div><i style="background:#eeeeee"></i><span>No data</span></div>
                <div><i style="background:#abb8c3"></i><span>1</span></div>
                <div><i style="background:#94a8b8"></i><span>2-3</span></div>
                <div><i style="background:#6f899c"></i><span>4-6</span></div>
                <div><i style="background:#4d687e"></i><span>7+</span></div>
              </div>
            </section>
            <section class="project-map-layer-section" aria-label="Federal funding per state map layer">
              <label class="project-map-layer-row">
                <span>
                  <strong><i class="project-map-layer-dot" style="background:#0090c1"></i>Federal Funding <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: The DOE allocates a specific amount of money to research, development, and operation of geothermal plants across the country This layer visualizes which states have recieved the most funding from 2017 to the present, illustrating which projects or areas are prioritized most by the federal government" data-tooltip="The DOE allocates a specific amount of money to research, development, and operation of geothermal plants across the country This layer visualizes which states have recieved the most funding from 2017 to the present, illustrating which projects or areas are prioritized most by the federal government">i</span></strong>
                  <small>Amount of money obligated to geothermal energy spending per state (millions of USD)</small>
                </span>
                <input id="state-spending-toggle" type="checkbox" checked>
                <span class="project-map-switch" aria-hidden="true"></span>
              </label>
              <div class="project-map-concentration-legend" aria-label="State spending range">
                <div><i style="background:#eeeeee"></i><span>0</span></div>
                <div><i style="background:#b3d7e3"></i><span>0.1-10</span></div>
                <div><i style="background:#77bfd8"></i><span>10-50</span></div>
                <div><i style="background:#3ca8cc"></i><span>50-100</span></div>
                <div><i style="background:#0090c1"></i><span>100+</span></div>
              </div>
              <a class="project-map-layer-source" href="https://efifoundation.org/energy-innovation-project/data/?division=projects&projects.technologies=Geothermal" target="_blank" rel="noopener noreferrer">
                <span class="project-map-source-info" aria-hidden="true">i</span>
                <span>EFI Foundation</span>
              </a>
            </section>
            <section class="project-map-layer-section" aria-label="Data Center Distribution map layer">
              <label class="project-map-layer-row">
                <span>
                  <strong><i class="project-map-layer-dot" style="background:#54278f"></i>Data Center Distribution <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: Large data centers require significant amounts of energy around the clock for cooling and to sustain high computing hardware This makes geothermal, a firm energy source, a great clean energy candidate for powering these centers This layer visualizes where large data centers with capacities above 2000 MW are in development, and allows a side-by-side comparison to locations of EGS projects and different resource temperatures" data-tooltip="Large data centers require significant amounts of energy around the clock for cooling and to sustain high computing hardware This makes geothermal, a firm energy source, a great clean energy candidate for powering these centers This layer visualizes where large data centers with capacities above 2000 MW are in development, and allows a side-by-side comparison to locations of EGS projects and different resource temperatures">i</span></strong>
                  <small>Distribution of large 2000+ MW capacity data centers currently under development</small>
                </span>
                <input id="data-center-distribution-toggle" type="checkbox" checked>
                <span class="project-map-switch" aria-hidden="true"></span>
              </label>
              <a class="project-map-layer-source" href="https://maps.nlr.gov/geothermal-energy-atlas/data-viewer/data-library/layers?vL=6949e0d434aceb7f7d7a5d3b" target="_blank" rel="noopener noreferrer">
                <span class="project-map-source-info" aria-hidden="true">i</span>
                <span>NLR, Geothermal Energy Atlas, 2025</span>
              </a>
            </section>
            <section class="project-map-layer-section" aria-label="Resource temperature map layer">
              <label class="project-map-layer-row">
                <span>
                  <strong><i class="project-map-layer-dot" style="background:#d85a30"></i>Resource Temperature <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: This layer visualizes where the best geothermal resources lie in the United States through temperature at a depth of 3000 meters, which is usually the depth at which EGS wells are drilled Higher temperatures (shown in deep red) convey better resources and will likely result in higher well capacity" data-tooltip="This layer visualizes where the best geothermal resources lie in the United States through temperature at a depth of 3000 meters, which is usually the depth at which EGS wells are drilled Higher temperatures (shown in deep red) convey better resources and will likely result in higher well capacity">i</span></strong>
                  <small>Temperature (°C) at 3000 m depth</small>
                </span>
                <input id="resource-temperature-toggle" type="checkbox" checked>
                <span class="project-map-switch" aria-hidden="true"></span>
              </label>
              <div class="project-map-temperature-legend" aria-label="Resource temperature gradient">
                <div class="project-map-temperature-gradient">
                  <i style="left:0%"></i>
                  <i style="left:25%"></i>
                  <i style="left:50%"></i>
                  <i style="left:75%"></i>
                  <i style="left:100%"></i>
                </div>
                <div class="project-map-temperature-scale"><span>57°C</span><span>122°C</span><span>188°C</span><span>253°C</span><span>318°C</span></div>
              </div>
              <a class="project-map-layer-source" href="https://doi.org/10.15121/2324793" target="_blank" rel="noopener noreferrer">
                <span class="project-map-source-info" aria-hidden="true">i</span>
                <span>Stanford Thermal Earth Model for the Conterminous United States, 2024</span>
              </a>
            </section>
            <section class="project-map-filter-section">
              <button class="project-map-filter-heading" type="button" aria-label="Project Status" aria-expanded="true" aria-controls="project-status-filter">
                <span>Project Status <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: This function allows filtering of projects based on their current status To see the reasoning behind a project's cancellation (if available), click on the specific project on the map" data-tooltip="This function allows filtering of projects based on their current status To see the reasoning behind a project's cancellation (if available), click on the specific project on the map">i</span></span><span class="project-map-filter-chevron" aria-hidden="true">&#8963;</span>
              </button>
              <small class="project-map-filter-subtitle">Current stage in lifecycle</small>
              <div id="project-status-filter" class="project-map-filter-content"></div>
            </section>
            <section class="project-map-filter-section">
              <button class="project-map-filter-heading" type="button" aria-label="Primary Purpose" aria-expanded="true" aria-controls="primary-purpose-filter">
                <span>Primary Purpose <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: EGS projects can be made for specific uses, including research, demonstrations, and commercialization Use this filter to see the distribution of projects in each category" data-tooltip="EGS projects can be made for specific uses, including research, demonstrations, and commercialization Use this filter to see the distribution of projects in each category">i</span></span><span class="project-map-filter-chevron" aria-hidden="true">&#8963;</span>
              </button>
              <small class="project-map-filter-subtitle">Core project objective</small>
              <div id="primary-purpose-filter" class="project-map-filter-content"></div>
            </section>
            <section class="project-map-filter-section">
              <button class="project-map-filter-heading" type="button" aria-label="Resource Temperature" aria-expanded="true" aria-controls="temperature-histogram-filter">
                <span>Resource Temperature <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: Each project was made at a specific site This data shows what the temperature of the site was at the specified depth each individual project was drilled to Click on different ranges in the histogram below to filter by ranges of temperatures" data-tooltip="Each project was made at a specific site This data shows what the temperature of the site was at the specified depth each individual project was drilled to Click on different ranges in the histogram below to filter by ranges of temperatures">i</span></span><span class="project-map-filter-chevron" aria-hidden="true">&#8963;</span>
              </button>
              <small class="project-map-filter-unit">°C</small>
              <small class="project-map-filter-subtitle">Temperature of project resource</small>
              <div id="temperature-histogram-filter" class="project-map-filter-content"></div>
            </section>
            <section class="project-map-filter-section">
              <button class="project-map-filter-heading" type="button" aria-label="Maximum Measured Depth" aria-expanded="true" aria-controls="depth-histogram-filter">
                <span>Maximum Measured Depth <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: This metric represents the entire length of the wellbore (or the well itself), which differs from vertical depth, as the well may not be perfectly vertical This roughly correlates to the resource temperature the project will reach, impacting its capacity Higher depths indicate higher temperatures Click on different ranges in the histogram below to filter by ranges of distances" data-tooltip="This metric represents the entire length of the wellbore (or the well itself), which differs from vertical depth, as the well may not be perfectly vertical This roughly correlates to the resource temperature the project will reach, impacting its capacity Higher depths indicate higher temperatures Click on different ranges in the histogram below to filter by ranges of distances">i</span></span><span class="project-map-filter-chevron" aria-hidden="true">&#8963;</span>
              </button>
              <div id="depth-histogram-filter" class="project-map-filter-content"></div>
            </section>
            <section class="project-map-filter-section">
              <button class="project-map-filter-heading" type="button" aria-label="Capacity" aria-expanded="true" aria-controls="capacity-histogram-filter">
                <span>Capacity <span class="project-map-layer-info project-map-source-info" role="img" tabindex="0" aria-label="Layer information: Capacity indicates the size of the plant by quantifying the amount of energy it is able to produce This is influenced by many factors, including resource temperature, well depth, and number of wells Higher plant capacities can also influence costs This metric is also visualized by the radii of the project circles on the map Click on different ranges in the histogram below to filter by ranges of capacities" data-tooltip="Capacity indicates the size of the plant by quantifying the amount of energy it is able to produce This is influenced by many factors, including resource temperature, well depth, and number of wells Higher plant capacities can also influence costs This metric is also visualized by the radii of the project circles on the map Click on different ranges in the histogram below to filter by ranges of capacities">i</span></span><span class="project-map-filter-chevron" aria-hidden="true">&#8963;</span>
              </button>
              <div id="capacity-histogram-filter" class="project-map-filter-content"></div>
            </section>
          </div>
        </aside>
      </div>
      <p class="source-note">Source: Clean Air Task Force</p>`;

    const temperatureStyles = document.createElement('style');
    temperatureStyles.textContent = `
      .project-map-temperature-legend { margin-top: .35rem; }
      .project-map-sidebar-content h2 {
        padding-bottom: 0;
        border-bottom: 0;
      }
      .project-map-description {
        width: 100%;
        margin: 0 0 1.25rem;
        color: var(--muted);
        font-size: 1rem;
        line-height: 1.6;
      }
      .project-map-temperature-gradient {
        position: relative;
        height: 10px;
        border-radius: 999px;
        background: linear-gradient(90deg, #fff6a4 0%, #ffd65a 25%, #f5a65b 50%, #e78b32 75%, #d85a30 90%, #b71c1c 100%);
      }
      .project-map-temperature-gradient i {
        position: absolute;
        top: -2px;
        width: 2px;
        height: 14px;
        border-radius: 1px;
        background: var(--chathams);
        transform: translateX(-1px);
      }
      .project-map-temperature-scale {
        display: flex;
        justify-content: space-between;
        margin-top: .25rem;
        color: rgba(255,255,255,.65);
        font-size: .58rem;
      }
      .project-map-filter-subtitle {
        display: block;
        margin-top: .3rem;
        color: rgba(255,255,255,.48);
        font-size: .68rem;
        line-height: 1.4;
      }
      .project-map-filter-unit {
        display: block;
        margin-top: .3rem;
        color: rgba(255,255,255,.48);
        font-size: .65rem;
        line-height: 1;
        text-align: left;
      }
      .project-map-filter-section {
        margin: 0 -1rem;
        padding: .9rem 1rem;
        border-top: 1px solid rgba(86,191,238,.16);
        border-bottom: 0;
      }
      .project-map-layer-section {
        margin: 0 0 .55rem;
        padding: .65rem .7rem;
        border: 1px solid rgba(86,191,238,.18);
        border-radius: 10px;
        background: rgba(7,20,38,.22);
      }
      .project-map-layer-source {
        display: flex;
        align-items: flex-start;
        gap: .4rem;
        margin-top: .55rem;
        color: rgba(255,255,255,.42);
        font-size: .58rem;
        line-height: 1.4;
        text-decoration: none;
      }
      .project-map-layer-source:hover,
      .project-map-layer-source:focus-visible {
        color: rgba(255,255,255,.88);
        text-decoration: underline;
      }
      .project-map-source-info {
        display: inline-flex;
        flex: 0 0 13px;
        align-items: center;
        justify-content: center;
        width: 13px;
        height: 13px;
        border: 1px solid currentColor;
        border-radius: 50%;
        font: italic 600 9px/1 Georgia, serif;
      }
      .project-map-layer-info {
        margin-left: .3rem;
        cursor: help;
      }
      .project-map-layer-tooltip {
        position: fixed;
        z-index: 1000;
        width: 250px;
        max-width: calc(100vw - 24px);
        max-height: calc(100vh - 24px);
        padding: .55rem .65rem;
        border: 1px solid rgba(255,255,255,.2);
        border-radius: 6px;
        background: var(--chathams);
        box-shadow: 0 4px 14px rgba(0,0,0,.35);
        color: #fff;
        font: 400 .68rem/1.45 var(--font-body);
        white-space: normal;
        overflow-y: auto;
        visibility: hidden;
        pointer-events: none;
      }
      #resource-temperature-toggle:checked + .project-map-switch { background: #d85a30; }
      #data-center-distribution-toggle:checked + .project-map-switch { background: #54278f; }
      #state-spending-toggle:checked + .project-map-switch { background: #0090c1; }`;
    container.appendChild(temperatureStyles);

    container.querySelectorAll('.project-map-layer-info').forEach(info => {
      let tooltip;
      const showTooltip = () => {
        if (tooltip) return;
        tooltip = document.createElement('div');
        tooltip.className = 'project-map-layer-tooltip';
        tooltip.setAttribute('role', 'tooltip');
        tooltip.textContent = info.dataset.tooltip;
        document.body.appendChild(tooltip);

        const iconBounds = info.getBoundingClientRect();
        const tooltipBounds = tooltip.getBoundingClientRect();
        const left = Math.max(12, Math.min(
          iconBounds.right - tooltipBounds.width,
          window.innerWidth - tooltipBounds.width - 12
        ));
        let top = iconBounds.bottom + 8;
        if (top + tooltipBounds.height > window.innerHeight - 12) {
          top = iconBounds.top - tooltipBounds.height - 8;
        }
        top = Math.max(12, Math.min(top, window.innerHeight - tooltipBounds.height - 12));
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
        tooltip.style.visibility = 'visible';
      };
      const hideTooltip = () => {
        tooltip?.remove();
        tooltip = null;
      };

      info.addEventListener('mouseenter', showTooltip);
      info.addEventListener('mouseleave', hideTooltip);
      info.addEventListener('focus', showTooltip);
      info.addEventListener('blur', hideTooltip);
      info.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
      });
    });

    const projects = [
      { name: 'Baca', lat: 35.90, lon: -106.50, purpose: 'Demo', wells: '2', capacity: 50, capex: '$38', drilling: 'Not Publicly Disclosed', temp: '232-282', investors: 'US DOE, Union', depth: '1776', status: 'Abandoned', dates: '1981-1981', reason: 'Unproductive hydrothermal' },
      { name: 'Beowawe', lat: 40.55, lon: -116.62, purpose: 'Research', wells: '1', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: '197', investors: 'US DOE', depth: '2198', status: 'Abandoned', dates: '1983-1983', reason: 'Early unsuccessful stimulation test' },
      { name: 'Bradys Hot Springs', lat: 39.80, lon: -119.01, purpose: 'Demo', wells: '1', capacity: 15, capex: '$589.29', drilling: 'Not Publicly Disclosed', temp: '204', investors: 'US DOE', depth: '1527', status: 'Concluded', dates: '2008-present' },
      { name: 'Cape Station', lat: 38.50, lon: -112.90, purpose: 'Commercial', wells: '320', capacity: 400, capex: '$7,000', drilling: '4.8', temp: '220', investors: 'Capricorn, Breakthrough Energy, Ventures, CalSTRS, Congruent Ventures, CPP Investments, DCVC, Devon Energy, Galvanize Climate Solutions, Liberty', depth: '4251', status: 'In Development', dates: '2027-' },
      { name: 'Chevron New Energies EGS', lat: 38.30, lon: -122.50, purpose: 'Demo', wells: 'Not Publicly Disclosed', capacity: 20, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE, Chevron', depth: '6000', status: 'Proposed', dates: '2035-' },
      { name: 'Clear Lake', lat: 39.00, lon: -122.00, purpose: 'Demo', wells: 'Not Publicly Disclosed', capacity: 50, capex: 'Not Publicly Disclosed', drilling: '30.7 (per well?)', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: '4911', status: 'Abandoned', dates: '1996-1996', reason: 'Unknown' },
      { name: 'Corsac Station', lat: 39.60, lon: -118.90, purpose: 'Commercial', wells: 'Not Publicly Disclosed', capacity: 150, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: 'Not Publicly Disclosed', status: 'Proposed', dates: '2026-' },
      { name: 'Coso (FORGE)', lat: 36.00, lon: -117.79, purpose: 'Research; Commercial', wells: '2', capacity: null, capex: '4425-4802', drilling: 'Not Publicly Disclosed', temp: '250-300', investors: 'US DOE', depth: '2580', status: 'Abandoned', dates: '2002-2015', reason: 'Stuck equipment led to abandonment of stimulation efforts' },
      { name: 'CUBO', lat: 42.44, lon: -76.45, purpose: 'Commercial', wells: '1', capacity: null, capex: '2800-1400', drilling: 'Not Publicly Disclosed', temp: '80', investors: 'US DOE, Cornell University', depth: '2984', status: 'In Development', dates: '2035-' },
      { name: 'Desert Peak', lat: 39.75, lon: -118.95, purpose: 'Commercial', wells: '1', capacity: 1.7, capex: '$6000', drilling: '8.1', temp: '210', investors: 'US DOE', depth: '1765', status: 'Operating', dates: '2010-present' },
      { name: 'East Mesa', lat: 32.78, lon: -115.26, purpose: 'Research', wells: '1', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: '160-175', investors: 'US DOE', depth: '2227', status: 'Concluded', dates: '1980-1981' },
      { name: 'Fenton Hill I&2', lat: 35.88, lon: -106.67, purpose: 'Research', wells: '8', capacity: 60, capex: '1800', drilling: '9.8*', temp: '135-300', investors: 'US DOE, IEA', depth: '4572', status: 'Concluded', dates: '1974-1980 (I), 1979 - 1996 (II)' },
      { name: 'Geysers/Unocal', lat: 38.79, lon: -122.76, purpose: 'Research', wells: '1', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: '2691', status: 'Abandoned', dates: '1981-1981', reason: 'Unsuccessful stimulation' },
      { name: 'Kit Station (Nevada)', lat: 40.00, lon: -118.00, purpose: 'Commercial', wells: 'Not Publicly Disclosed', capacity: 7.09, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: 'Not Publicly Disclosed', status: 'Proposed', dates: '2027-' },
      { name: 'Mazama', lat: 43.75, lon: -121.31, purpose: 'Demo', wells: '2', capacity: 15, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE', depth: '4800', status: 'In Development', dates: '2024-' },
      { name: 'Milford (FORGE)', lat: 38.50, lon: -112.88, purpose: 'Research', wells: 'Not Publicly Disclosed', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: '175-230', investors: 'US DOE', depth: '3854', status: 'Operating', dates: '2015-' },
      { name: 'Naknek', lat: 58.75, lon: -156.90, purpose: 'Demo', wells: 'Not Publicly Disclosed', capacity: 25, capex: '$2914.64', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE', depth: '3471', status: 'Abandoned', dates: '2008-2011', reason: 'Lack of funding and drilling issues' },
      { name: 'New York Canyon', lat: 40.18, lon: -118.47, purpose: 'Commercial', wells: 'Not Publicly Disclosed', capacity: 70, capex: '$287.71', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE', depth: 'Not Publicly Disclosed', status: 'Abandoned', dates: '2009-2012', reason: 'Insufficient water' },
      { name: 'Newberry/Altarock (FORGE)', lat: 43.72, lon: -121.23, purpose: 'Demo', wells: '1', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE', depth: '3067', status: 'Abandoned', dates: '2010-2015', reason: 'Lack of funding' },
      { name: 'NW Geysers/Calpine', lat: 38.79, lon: -122.72, purpose: 'Demo', wells: '3', capacity: 5.8, capex: '$3241.4', drilling: 'Not Publicly Disclosed', temp: '400', investors: 'US DOE, Calpine', depth: '3396', status: 'Operating', dates: '2008-present' },
      { name: 'Obsidian', lat: 43.39, lon: -121.12, purpose: 'Commercial', wells: '6', capacity: 50, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: '365', investors: 'Not Publicly Disclosed', depth: '4900', status: 'In Development', dates: '2025-' },
      { name: 'Poplar Dome', lat: 48.16, lon: -105.19, purpose: 'Commercial', wells: 'Not Publicly Disclosed', capacity: null, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: '135-250', investors: 'Not Publicly Disclosed', depth: 'Not Publicly Disclosed', status: 'Abandoned', dates: '2006-2006', reason: 'Unknown' },
      { name: 'Project Blanford', lat: null, lon: null, purpose: 'Commercial', wells: 'Not Publicly Disclosed', capacity: 10.8, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: 'Not Publicly Disclosed', status: 'Not Publicly Disclosed', dates: '' },
      { name: 'Project Red', lat: 41.00, lon: -118.14, purpose: 'Commercial', wells: '2', capacity: 1.4, capex: 'Not Publicly Disclosed', drilling: '12.2', temp: 'Not Publicly Disclosed', investors: 'Devon Energy, Canada Pension Plan Investment Board (CPP Investments), Liberty Energy, Macquarie, Grantham Foundation', depth: '3420', status: 'Operating', dates: '2023-present' },
      { name: 'Raft River EGS', lat: 42.10, lon: -113.38, purpose: 'Demo', wells: '1', capacity: 15.5, capex: '$868.74', drilling: '1.4', temp: '300', investors: 'US DOE', depth: '1808', status: 'Operating', dates: '2012-present' },
      { name: 'SE Geysers', lat: 38.75, lon: -122.70, purpose: 'Demo', wells: 'Not Publicly Disclosed', capacity: 2.5, capex: 'Not Publicly Disclosed', drilling: '9.5', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: '1341', status: 'Abandoned', dates: '2008-2009', reason: 'Drilling difficulty, wellbore collapse, and seismicity risks' },
      { name: 'Soda Lake', lat: 39.56, lon: -118.84, purpose: 'Commercial', wells: '4', capacity: 26.5, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'Not Publicly Disclosed', depth: '2741', status: 'Operating', dates: '2011-present' },
      { name: 'St. Johns Dome', lat: 34.30, lon: -109.02, purpose: 'Research', wells: 'Not Publicly Disclosed', capacity: 2, capex: 'Not Publicly Disclosed', drilling: 'Not Publicly Disclosed', temp: 'Not Publicly Disclosed', investors: 'US DOE', depth: '1981', status: 'In Development', dates: '2010-' }
    ];

    const dataCenters = [
      { lat: 39.090676, lon: -77.635704, name: 'Loudoun County, VA', capacity: 6349.4 },
      { lat: 33.349039, lon: -112.491512, name: 'Maricopa County, AZ', capacity: 5966 },
      { lat: 39.447022, lon: -119.529332, name: 'Storey County, NV', capacity: 5495 },
      { lat: 38.701591, lon: -77.477671, name: 'Prince William County, VA', capacity: 5159 },
      { lat: 32.429927, lon: -97.832257, name: 'Hood County, TX', capacity: 5000 },
      { lat: 40.651957, lon: -79.087568, name: 'Indiana County, PA', capacity: 4500 },
      { lat: 41.590578, lon: -88.428788, name: 'Kendall County, IL', capacity: 3103 },
      { lat: 43.365652, lon: -87.594464, name: 'Ozaukee County, WI', capacity: 3000 },
      { lat: 32.766573, lon: -96.777764, name: 'Dallas County, TX', capacity: 2911.2 },
      { lat: 37.760101, lon: -77.490955, name: 'Hanover County, VA', capacity: 2415 },
      { lat: 38.486039, lon: -77.955821, name: 'Culpeper County, VA', capacity: 2258 },
      { lat: 35.246767, lon: -80.832731, name: 'Mecklenburg County, NC', capacity: 2188 },
      { lat: 44.671895, lon: -93.06544, name: 'Dakota County, MN', capacity: 2037 },
      { lat: 41.895429, lon: -87.646141, name: 'Cook County, IL', capacity: 2001.8 },
      { lat: 34.529201, lon: -100.207575, name: 'Childress County, TX', capacity: 2000 },
      { lat: 32.41777, lon: -91.763505, name: 'Richland Parish, LA', capacity: 2000 },
      { lat: 32.74282, lon: -100.402168, name: 'Fisher County, TX', capacity: 2000 }
    ];


    const located = projects.filter(project => project.lat != null && project.lon != null);
    const knownCapacity = located.filter(project => project.capacity != null).map(project => project.capacity);
    const minCapacity = Math.min(...knownCapacity);
    const maxCapacity = Math.max(...knownCapacity, ...dataCenters.map(dataCenter => dataCenter.capacity));
    const sizeFor = capacity => {
      if (capacity == null) return 24;
      const ratio = maxCapacity === minCapacity ? 0.5 : (Math.sqrt(capacity) - Math.sqrt(minCapacity)) / (Math.sqrt(maxCapacity) - Math.sqrt(minCapacity));
      return 18 + ratio * 50;
    };
    const projectSizes = located.map(project => sizeFor(project.capacity));
    container.querySelectorAll('.project-map-size-entry').forEach(entry => {
      const capacity = entry.dataset.sizeCapacity === '' ? null : Number(entry.dataset.sizeCapacity);
      const diameter = sizeFor(capacity);
      const circle = entry.querySelector('i');
      circle.style.width = `${diameter}px`;
      circle.style.height = `${diameter}px`;
    });
    const statusNames = ['Proposed', 'In Development', 'Operational', 'Completed', 'Abandoned', 'Not disclosed'];
    const purposeNames = ['Demo', 'Research', 'Commercial'];
    const selectedStatuses = new Set(statusNames);
    const selectedPurposes = new Set(purposeNames);
    const histogramBins = {
      temperature: [
        { label: '<150', min: -Infinity, max: 150 },
        { label: '150-199', min: 150, max: 200 },
        { label: '200-249', min: 200, max: 250 },
        { label: '250-299', min: 250, max: 300 },
        { label: '300-349', min: 300, max: 350 },
        { label: '350+', min: 350, max: Infinity }
      ],
      depth: [
        { label: '<2k', min: -Infinity, max: 2000 },
        { label: '2-3k', min: 2000, max: 3000 },
        { label: '3-4k', min: 3000, max: 4000 },
        { label: '4-5k', min: 4000, max: 5000 },
        { label: '5k+', min: 5000, max: Infinity }
      ],
      capacity: [
        { label: '<5', min: -Infinity, max: 5 },
        { label: '5-24.9', min: 5, max: 25 },
        { label: '25-49.9', min: 25, max: 50 },
        { label: '50-99.9', min: 50, max: 100 },
        { label: '100-499', min: 100, max: 500 },
        { label: '500+', min: 500, max: Infinity }
      ]
    };
    const selectedHistogramBins = {
      temperature: new Set(),
      depth: new Set(),
      capacity: new Set()
    };
    const temperatureFor = project => {
      const values = (project.temp.match(/\d+(?:\.\d+)?/g) || []).map(Number);
      return values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
    };
    const depthFor = project => {
      const depth = Number(project.depth);
      return Number.isFinite(depth) ? depth : null;
    };
    const metricFor = {
      temperature: temperatureFor,
      depth: depthFor,
      capacity: project => project.capacity
    };
    const statusFor = project => ({
      Operating: 'Operational',
      Concluded: 'Completed',
      'Not Publicly Disclosed': 'Not disclosed'
    }[project.status] || project.status);

    const buildCheckboxFilter = (panelId, values, selectedValues) => {
      const panel = container.querySelector(`#${panelId}`);
      panel.innerHTML = `
        <button class="project-map-select-all" type="button">Select all</button>
        <div class="project-map-checkbox-list">
          ${values.map((value, index) => `
            <label>
              <span>${value}</span>
              <input type="checkbox" value="${value}" checked aria-label="${value}" data-filter-index="${index}">
            </label>`).join('')}
        </div>`;
      const checkboxes = [...panel.querySelectorAll('input[type="checkbox"]')];
      checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', () => {
          if (checkbox.checked) selectedValues.add(values[index]);
          else selectedValues.delete(values[index]);
          updateProjectMarkers();
        });
      });
      panel.querySelector('.project-map-select-all').addEventListener('click', () => {
        const allSelected = checkboxes.every(checkbox => checkbox.checked);
        checkboxes.forEach((checkbox, index) => {
          checkbox.checked = !allSelected;
          if (allSelected) selectedValues.delete(values[index]);
          else selectedValues.add(values[index]);
        });
        updateProjectMarkers();
      });
    };

    const buildHistogram = (key, panelId, unit, description) => {
      const bins = histogramBins[key];
      const metric = metricFor[key];
      const counts = bins.map(bin => located.filter(project => {
        const value = metric(project);
        return value != null && value >= bin.min && value < bin.max;
      }).length);
      const maxCount = Math.max(1, ...counts);
      const panel = container.querySelector(`#${panelId}`);
      panel.innerHTML = `
        ${unit ? `<div class="project-map-histogram-unit">${unit}</div>` : ''}
        ${description ? `<p class="project-map-histogram-description">${description}</p>` : ''}
        <div class="project-map-histogram" data-bin-count="${bins.length}" role="group" aria-label="${panelId.replace(/-/g, ' ')}">
          ${bins.map((bin, index) => `
            <button class="project-map-histogram-bin" type="button" aria-pressed="false" data-bin-index="${index}">
              <span class="project-map-histogram-count">${counts[index]}</span>
              <span class="project-map-histogram-bar-wrap"><i style="height:${Math.max(4, counts[index] / maxCount * 76)}px"></i></span>
              <span class="project-map-histogram-label">${bin.label}</span>
            </button>`).join('')}
        </div>
        <p class="project-map-histogram-hint">Select one or more bars to highlight matching projects</p>`;
      panel.querySelectorAll('.project-map-histogram-bin').forEach(button => {
        button.addEventListener('click', () => {
          const index = Number(button.dataset.binIndex);
          if (selectedHistogramBins[key].has(index)) selectedHistogramBins[key].delete(index);
          else selectedHistogramBins[key].add(index);
          button.setAttribute('aria-pressed', String(selectedHistogramBins[key].has(index)));
          button.classList.toggle('is-selected', selectedHistogramBins[key].has(index));
          updateProjectMarkers();
        });
      });
    };

    container.querySelectorAll('.project-map-filter-heading').forEach(button => {
      button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!expanded));
        button.parentElement.querySelectorAll('.project-map-filter-subtitle, .project-map-filter-unit, .project-map-filter-content').forEach(sectionPart => {
          sectionPart.hidden = expanded;
        });
        button.querySelector('.project-map-filter-chevron').innerHTML = expanded ? '&#8964;' : '&#8963;';
      });
    });

    buildCheckboxFilter('project-status-filter', statusNames, selectedStatuses);
    buildCheckboxFilter('primary-purpose-filter', purposeNames, selectedPurposes);
    buildHistogram('temperature', 'temperature-histogram-filter', '', '');
    buildHistogram('depth', 'depth-histogram-filter', 'METERS', 'Maximum total length of wellbore across wells in the project');
    buildHistogram('capacity', 'capacity-histogram-filter', 'MW', 'Maximum possible electricity generation a plant can produce at a given moment');

    function updateProjectMarkers() {
      const activeHistogramKeys = Object.keys(selectedHistogramBins)
        .filter(key => selectedHistogramBins[key].size > 0);
      const sizes = [];
      const colors = [];
      located.forEach((project, index) => {
        const purposes = project.purpose.split(/;\s*/);
        const passesFacets = selectedStatuses.has(statusFor(project))
          && purposes.some(purpose => selectedPurposes.has(purpose));
        const passesHistograms = activeHistogramKeys.every(key => {
          const value = metricFor[key](project);
          return value != null && [...selectedHistogramBins[key]].some(binIndex => {
            const bin = histogramBins[key][binIndex];
            return value >= bin.min && value < bin.max;
          });
        });
        const highlighted = passesFacets && activeHistogramKeys.length > 0 && passesHistograms;
        sizes.push(passesFacets ? projectSizes[index] + (highlighted ? 8 : 0) : 0);
        colors.push(`rgba(11,79,138,${highlighted ? 1 : 0.5})`);
      });
      const chart = container.querySelector('#project-map-chart');
      if (chart.data) {
        Plotly.restyle(chart, {
          'marker.size': [sizes],
          'marker.color': [colors]
        }, [projectTraceIndex]);
      }
    }

    const theme = window.ChartTheme;
    const chathams = theme ? theme.colors.chathams : '#153171';
    const cadet = theme ? theme.colors.cadet : '#ABB8C3';
    const accent = theme ? theme.colors.accent : '#FFDE8D';
    const bodyFont = theme ? theme.fonts.body : 'Montserrat, system-ui, sans-serif';

    const trace = {
      type: 'scattergeo',
      mode: 'markers',
      lat: located.map(project => project.lat),
      lon: located.map(project => project.lon),
      text: located.map(project => project.name),
      customdata: located,
      marker: {
        size: projectSizes,
        color: located.map(() => 'rgba(11,79,138,0.5)'),
        opacity: 1,
        line: { width: 0 }
      },
      hovertext: located.map(project => `${project.name}<br>Capacity: ${project.capacity == null ? 'N/A' : `${project.capacity.toLocaleString(undefined, { maximumFractionDigits: 3 })} MW`}`),
      hovertemplate: '<b>%{hovertext}</b><extra></extra>',
      showlegend: false
    };

    const legendEntries = [
      { label: '≤ 10 MW', size: 18 },
      { label: '10–25 MW', size: 26 },
      { label: '25–100 MW', size: 36 },
      { label: '100–400 MW', size: 46 },
      { label: '> 400 MW', size: 68 }
    ];
    const legendTraces = legendEntries.map(entry => ({
      type: 'scattergeo',
      mode: 'markers',
      lat: [null],
      lon: [null],
      name: entry.label,
      marker: { size: entry.size, color: '#0b4f8a', opacity: 0.5, line: { width: 0 } },
      showlegend: false,
      hoverinfo: 'skip'
    }));

    const concentration = {
      AK: 1, AL: 0, AR: 0, AZ: 0,
      CA: 7, CO: 0, CT: 0, DE: 0, FL: 0, GA: 0, HI: 0,
      ID: 1, IL: 0, IN: 0, IA: 0, KS: 0, KY: 0, LA: 0,
      ME: 0, MD: 0, MA: 0, MI: 0, MN: 0, MS: 0, MO: 0, MT: 1,
      NE: 0, NV: 8, NH: 0, NJ: 0, NM: 3, NY: 1, NC: 0, ND: 0,
      OH: 0, OK: 0, OR: 3, PA: 0, RI: 0, SC: 0, SD: 0, TN: 0, TX: 0,
      UT: 2, VT: 0, VA: 0, WA: 0, WV: 0, WI: 0, WY: 0
    };
    const stateSpending = {
      HI: 0, AK: 4.8, WA: 21.3, OR: 1.5, CA: 10.9, NV: 24.8, ID: 0.8379,
      AZ: 80.4, UT: 316.2, MT: 1.3, WY: 0, NM: 4.5, CO: 3.7, ND: 0,
      SD: 1.1, NE: 0, TX: 37.4, OK: 14.5, KS: 0, MN: 4.8, IA: 0,
      AR: 1.2, MO: 2.4, LA: 0, MS: 0, WI: 2.5, IL: 2.6, AL: 0,
      TN: 0.7383, IN: 0, KY: 0, MI: 14.5, GA: 0.2065, OH: 2.3,
      FL: 119.1, SC: 52.2, WV: 0.5315, NC: 9.1, VA: 4, PA: 4.5,
      MD: 0, DE: 0, NY: 13.4, NJ: 1.6, CT: 2.5, VT: 0, MA: 12.2,
      RI: 0, NH: 0, ME: 0
    };
    const concentrationLocations = Object.keys(concentration);
    const concentrationCategory = count => {
      if (count === 0) return 0;
      if (count === 1) return 1;
      if (count <= 3) return 2;
      if (count <= 6) return 3;
      return 4;
    };
    const concentrationValues = concentrationLocations.map(state => concentrationCategory(concentration[state]));

    const concentrationTrace = {
      type: 'choropleth',
      locationmode: 'USA-states',
      locations: concentrationLocations,
      z: concentrationValues,
      text: concentrationLocations.map(state => `${concentration[state]} project${concentration[state] === 1 ? '' : 's'}`),
      colorscale: [
        [0, '#eeeeee'],
        [0.199, '#eeeeee'],
        [0.2, '#abb8c3'],
        [0.399, '#abb8c3'],
        [0.4, '#94a8b8'],
        [0.599, '#94a8b8'],
        [0.6, '#6f899c'],
        [0.799, '#6f899c'],
        [0.8, '#4d687e'],
        [1, '#4d687e']
      ],
      zmin: 0,
      zmax: 4,
      showscale: false,
      marker: { line: { color: '#ffffff', width: 0.8 } },
      hovertemplate: '<b>%{location}</b><br>%{text}<extra></extra>',
      visible: true
    };

    const spendingLocations = Object.keys(stateSpending);
    const spendingCategory = value => {
      if (value === 0) return 0;
      if (value <= 10) return 1;
      if (value < 50) return 2;
      if (value < 100) return 3;
      return 4;
    };
    const spendingColors = ['#eeeeee', '#b3d7e3', '#77bfd8', '#3ca8cc', '#0090c1'];
    const spendingValues = spendingLocations.map(state => spendingCategory(stateSpending[state]));
    const stateSpendingTrace = {
      type: 'choropleth',
      locationmode: 'USA-states',
      locations: spendingLocations,
      z: spendingValues,
      text: spendingLocations.map(state => `$${stateSpending[state]} million obligated`),
      colorscale: spendingColors.flatMap((color, index) => {
        const start = index / spendingColors.length;
        const end = (index + 1) / spendingColors.length;
        return [[start, color], [index === spendingColors.length - 1 ? 1 : end - 0.001, color]];
      }),
      zmin: 0,
      zmax: spendingColors.length - 1,
      showscale: false,
      marker: { line: { color: '#ffffff', width: 0.8 } },
      hovertemplate: '<b>%{location}</b><br>%{text}<extra></extra>',
      visible: true
    };

    const temperatureTrace = {
      type: 'scattergeo',
      mode: 'markers',
      lat: [],
      lon: [],
      marker: { size: 4 },
      hoverinfo: 'skip',
      showlegend: false,
      visible: false
    };

    const dataCenterTrace = {
      type: 'scattergeo',
      mode: 'markers',
      lat: dataCenters.map(dataCenter => dataCenter.lat),
      lon: dataCenters.map(dataCenter => dataCenter.lon),
      customdata: dataCenters,
      marker: {
        size: dataCenters.map(dataCenter => sizeFor(dataCenter.capacity)),
        color: '#54278f',
        opacity: 0.5,
        line: { width: 0 }
      },
      hovertext: dataCenters.map(dataCenter => `${dataCenter.name}<br>${dataCenter.capacity.toLocaleString()} MW`),
      hovertemplate: '<b>%{hovertext}</b><extra></extra>',
      showlegend: false,
      visible: true
    };

    const layout = {
      margin: { t: 0, r: 0, b: 0, l: 0 },
      paper_bgcolor: chathams,
      plot_bgcolor: chathams,
      font: { family: bodyFont, color: '#ffffff', size: 13 },
      geo: {
        scope: 'usa',
        domain: { x: [0, 1], y: [0, 1] },
        projection: { type: 'albers usa', scale: 1.2 },
        center: { lat: 39, lon: -98 },
        fitbounds: false,
        lonaxis: { range: [-125, -66] },
        lataxis: { range: [24, 51] },
        bgcolor: chathams,
        lakecolor: chathams,
        oceancolor: chathams,
        landcolor: '#eeeeee',
        showsubunits: true,
        subunitcolor: cadet,
        subunitwidth: 0.8,
        showcountries: false,
        countrycolor: '#eeeeee',
        showland: true
      },
      legend: {
        title: { text: 'CAPACITY (MW)' },
        orientation: 'h',
        x: 0.5,
        xanchor: 'center',
        y: -0.16,
        yanchor: 'top',
        traceorder: 'normal',
        bgcolor: 'rgba(21,49,113,0.96)',
        bordercolor: 'rgba(255,255,255,0.12)',
        borderwidth: 1,
        font: { family: bodyFont, color: '#ffffff', size: 11 }
      },
      hoverlabel: { bgcolor: chathams, bordercolor: accent, font: { family: bodyFont, color: '#ffffff' } }
    };

    const mapTraces = [concentrationTrace, stateSpendingTrace, temperatureTrace, trace, ...legendTraces, dataCenterTrace];
    const concentrationTraceIndex = mapTraces.indexOf(concentrationTrace);
    const stateSpendingTraceIndex = mapTraces.indexOf(stateSpendingTrace);
    const projectTraceIndex = mapTraces.indexOf(trace);
    const dataCenterTraceIndex = mapTraces.indexOf(dataCenterTrace);
    let temperatureLayerVisible = container.querySelector('#resource-temperature-toggle').checked;
    const plot = (showConcentration = true) => {
      concentrationTrace.visible = showConcentration;
      if (typeof ChartTheme !== 'undefined' && ChartTheme.plot) {
        return ChartTheme.plot(document.getElementById('project-map-chart'), mapTraces, layout, { responsive: true, displaylogo: false, scrollZoom: true });
      }
      return Plotly.newPlot(document.getElementById('project-map-chart'), mapTraces, layout, { responsive: true, displaylogo: false, scrollZoom: true });
    };
    const plotPromise = plot(true);

    const sidebar = container.querySelector('.project-map-sidebar');
    const sidebarToggle = container.querySelector('.project-map-sidebar-toggle');
    sidebarToggle.addEventListener('click', () => {
      const collapsed = sidebar.classList.toggle('is-collapsed');
      sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
      sidebarToggle.setAttribute('aria-label', collapsed ? 'Expand map layers' : 'Collapse map layers');
      sidebarToggle.querySelector('.project-map-sidebar-chevron').innerHTML = collapsed ? '&#8250;' : '&#8249;';
    });

    const sectionToggle = container.querySelector('.project-map-section-toggle');
    const layerSections = container.querySelectorAll('.project-map-layer-section');
    sectionToggle.addEventListener('click', () => {
      const expanded = sectionToggle.getAttribute('aria-expanded') === 'true';
      sectionToggle.setAttribute('aria-expanded', String(!expanded));
      sectionToggle.setAttribute('aria-label', expanded ? 'Expand Map layers' : 'Collapse Map layers');
      layerSections.forEach(section => {
        section.hidden = expanded;
      });
      sectionToggle.querySelector('.project-map-section-chevron').innerHTML = expanded ? '&#8964;' : '&#8963;';
    });

    container.querySelector('#state-concentration-toggle').addEventListener('change', event => {
      concentrationTrace.visible = event.target.checked;
      Plotly.restyle(document.getElementById('project-map-chart'), { visible: [event.target.checked] }, [concentrationTraceIndex]);
    });

    container.querySelector('#state-spending-toggle').addEventListener('change', event => {
      stateSpendingTrace.visible = event.target.checked;
      Plotly.restyle(document.getElementById('project-map-chart'), { visible: [event.target.checked] }, [stateSpendingTraceIndex]);
    });

    container.querySelector('#resource-temperature-toggle').addEventListener('change', event => {
      temperatureLayerVisible = event.target.checked;
      if (temperatureImage) {
        temperatureImage.style.visibility = temperatureLayerVisible ? 'visible' : 'hidden';
      }
      if (temperatureLayerVisible) scheduleTemperatureRender();
      else {
        temperatureRenderId += 1;
        temperatureTooltip.hidden = true;
      }
    });

    container.querySelector('#data-center-distribution-toggle').addEventListener('change', event => {
      dataCenterTrace.visible = event.target.checked;
      Plotly.restyle(document.getElementById('project-map-chart'), { visible: [event.target.checked] }, [dataCenterTraceIndex]);
    });

    const shell = container.querySelector('.project-map-shell');
    const openPopups = new Map();
    let topZIndex = 20;
    const mapChart = container.querySelector('#project-map-chart');
    let mapDragMoved = false;
    let mapDragResetTimer = null;
    let mapDragStart = null;

    mapChart.addEventListener('pointerdown', event => {
      mapDragMoved = false;
      mapDragStart = { x: event.clientX, y: event.clientY };
      if (mapDragResetTimer) window.clearTimeout(mapDragResetTimer);
    });
    mapChart.addEventListener('pointermove', event => {
      if (!mapDragStart) return;
      if (Math.abs(event.clientX - mapDragStart.x) > 4 || Math.abs(event.clientY - mapDragStart.y) > 4) {
        mapDragMoved = true;
      }
    });
    mapChart.addEventListener('pointerup', () => {
      if (mapDragMoved) {
        mapDragResetTimer = window.setTimeout(() => {
          mapDragMoved = false;
          mapDragStart = null;
        }, 200);
      } else {
        mapDragStart = null;
      }
    });
    mapChart.addEventListener('pointerleave', () => {
      mapDragStart = null;
    });

    const formatCoordinates = (lat, lon) => {
      const northSouth = lat >= 0 ? 'N' : 'S';
      const eastWest = lon >= 0 ? 'E' : 'W';
      return `${Math.abs(lat).toFixed(2)}° ${northSouth}, ${Math.abs(lon).toFixed(2)}° ${eastWest}`;
    };

    const bringToFront = popup => {
      topZIndex += 1;
      popup.style.zIndex = String(topZIndex);
    };

    const makeDraggable = popup => {
      const handle = popup.querySelector('.project-popup-title');
      handle.classList.add('project-popup-drag-handle');
      let drag = null;

      handle.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        bringToFront(popup);
        const shellRect = shell.getBoundingClientRect();
        const popupRect = popup.getBoundingClientRect();
        drag = {
          pointerId: event.pointerId,
          offsetX: event.clientX - popupRect.left,
          offsetY: event.clientY - popupRect.top,
          shellRect,
          popupRect
        };
        handle.setPointerCapture(event.pointerId);
        popup.classList.add('is-dragging');
        event.preventDefault();
      });

      handle.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        const left = Math.min(
          drag.shellRect.width - 40,
          Math.max(-drag.popupRect.width + 40, event.clientX - drag.shellRect.left - drag.offsetX)
        );
        const top = Math.min(
          drag.shellRect.height - 40,
          Math.max(0, event.clientY - drag.shellRect.top - drag.offsetY)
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

    const openPopup = project => {
      let popup = openPopups.get(project.name);
      if (popup) {
        bringToFront(popup);
        return;
      }

      popup = document.createElement('aside');
      popup.className = 'project-popup';
      popup.setAttribute('aria-live', 'polite');
      popup.innerHTML = `
        <button class="project-popup-close" type="button" aria-label="Close project details">&times;</button>
        <h2 class="project-popup-title"></h2>
        <span class="project-popup-status"></span>
        <div class="project-popup-grid"></div>`;

      popup.style.width = '300px';
      popup.style.maxHeight = '58%';
      popup.style.padding = '.75rem 1rem 1rem';

      const offset = (openPopups.size % 5) * 18;
      popup.style.top = `${16 + offset}px`;
      popup.style.right = `${16 + offset}px`;
      popup.style.left = 'auto';
      shell.appendChild(popup);
      openPopups.set(project.name, popup);
      bringToFront(popup);

      popup.querySelector('.project-popup-close').addEventListener('click', () => {
        openPopups.delete(project.name);
        popup.remove();
      });
      popup.addEventListener('pointerdown', () => bringToFront(popup));
      makeDraggable(popup);

      const title = popup.querySelector('.project-popup-title');
      title.textContent = project.name;
      title.style.fontSize = '1rem';
      title.style.marginBottom = '.25rem';
      const status = popup.querySelector('.project-popup-status');
      status.textContent = project.status;
      status.className = 'project-popup-status';
      status.classList.add(project.status === 'Operating' ? 'is-operating' : 'is-default');
      status.style.marginBottom = '.6rem';
      status.style.padding = '.15rem .5rem';
      status.style.fontSize = '.68rem';
      const grid = popup.querySelector('.project-popup-grid');
      grid.style.gridTemplateColumns = '1fr';
      grid.style.gap = '.55rem';
      grid.style.paddingTop = '.65rem';

      const fields = [
        ['Coordinates', formatCoordinates(project.lat, project.lon)],
        ['Primary Purpose', project.purpose],
        ['Capacity', project.capacity == null ? 'N/A' : `${project.capacity.toLocaleString(undefined, { maximumFractionDigits: 3 })} MW`],
        ['# of Wells', project.wells],
        ['CAPEX ($/kW)', project.capex],
        ['Drilling Cost / Well', project.drilling],
        ['Resource Temperature', project.temp === 'Not Publicly Disclosed' ? project.temp : `${project.temp} °C`],
        ['Maximum Depth', project.depth === 'Not Publicly Disclosed' ? project.depth : `${project.depth} m`],
        ['Date Range', project.dates || 'Not Publicly Disclosed'],
        ['Investors', project.investors],
        ['Reason for Abandonment', project.reason || 'Not Applicable']
      ];
      popup.querySelector('.project-popup-grid').innerHTML = fields.map(([label, value]) => `
        <div class="project-popup-field">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>`).join('');
    };

    const openTemperaturePopup = (temperature, lat, lon, clickEvent) => {
      const key = `temperature-${lat}-${lon}`;
      let popup = openPopups.get(key);
      if (popup) {
        bringToFront(popup);
        return;
      }

      popup = document.createElement('aside');
      popup.className = 'project-popup';
      popup.setAttribute('aria-live', 'polite');
      popup.innerHTML = `
        <button class="project-popup-close" type="button" aria-label="Close temperature details">&times;</button>
        <h2 class="project-popup-title">Resource Temperature</h2>
        <div class="project-popup-grid">
          <div class="project-popup-field"><span>Temperature</span><strong>${Number(temperature).toFixed(2)} °C</strong></div>
          <div class="project-popup-field"><span>Coordinates</span><strong>${formatCoordinates(lat, lon)}</strong></div>
        </div>`;
      popup.style.width = '220px';
      popup.style.maxHeight = '40%';
      popup.style.padding = '.75rem 1rem';
      popup.style.top = '0';
      popup.style.right = 'auto';
      popup.style.left = '0';
      shell.appendChild(popup);
      const shellRect = shell.getBoundingClientRect();
      const popupRect = popup.getBoundingClientRect();
      const clickX = clickEvent && Number.isFinite(clickEvent.clientX)
        ? clickEvent.clientX - shellRect.left
        : shellRect.width / 2;
      const clickY = clickEvent && Number.isFinite(clickEvent.clientY)
        ? clickEvent.clientY - shellRect.top
        : shellRect.height / 2;
      popup.style.left = `${Math.max(12, Math.min(shellRect.width - popupRect.width - 12, clickX + 14))}px`;
      popup.style.top = `${Math.max(12, Math.min(shellRect.height - popupRect.height - 12, clickY - popupRect.height / 2))}px`;
      openPopups.set(key, popup);
      bringToFront(popup);
      popup.querySelector('.project-popup-close').addEventListener('click', () => {
        openPopups.delete(key);
        popup.remove();
      });
      popup.addEventListener('pointerdown', () => bringToFront(popup));
      const title = popup.querySelector('.project-popup-title');
      title.style.fontSize = '1rem';
      title.style.marginBottom = '.25rem';
      const grid = popup.querySelector('.project-popup-grid');
      grid.style.gridTemplateColumns = '1fr';
      grid.style.gap = '.55rem';
      grid.style.paddingTop = '.65rem';
      makeDraggable(popup);
    };

    const openDataCenterPopup = (dataCenter, clickEvent) => {
      const key = `data-center-${dataCenter.name}`;
      let popup = openPopups.get(key);
      if (popup) {
        bringToFront(popup);
        return;
      }

      popup = document.createElement('aside');
      popup.className = 'project-popup';
      popup.setAttribute('aria-live', 'polite');
      popup.innerHTML = `
        <button class="project-popup-close" type="button" aria-label="Close data center details">&times;</button>
        <h2 class="project-popup-title"></h2>
        <div class="project-popup-grid">
          <div class="project-popup-field"><span>Capacity</span><strong></strong></div>
        </div>`;
      popup.querySelector('.project-popup-title').textContent = dataCenter.name;
      popup.querySelector('.project-popup-field strong').textContent = `${dataCenter.capacity.toLocaleString()} MW`;
      popup.style.width = '260px';
      popup.style.maxHeight = '40%';
      popup.style.padding = '.75rem 1rem';
      popup.style.top = '0';
      popup.style.right = 'auto';
      popup.style.left = '0';
      shell.appendChild(popup);
      const shellRect = shell.getBoundingClientRect();
      const popupRect = popup.getBoundingClientRect();
      const clickX = clickEvent && Number.isFinite(clickEvent.clientX)
        ? clickEvent.clientX - shellRect.left
        : shellRect.width / 2;
      const clickY = clickEvent && Number.isFinite(clickEvent.clientY)
        ? clickEvent.clientY - shellRect.top
        : shellRect.height / 2;
      popup.style.left = `${Math.max(12, Math.min(shellRect.width - popupRect.width - 12, clickX + 14))}px`;
      popup.style.top = `${Math.max(12, Math.min(shellRect.height - popupRect.height - 12, clickY - popupRect.height / 2))}px`;
      const title = popup.querySelector('.project-popup-title');
      title.style.fontSize = '1rem';
      title.style.marginBottom = '.25rem';
      const grid = popup.querySelector('.project-popup-grid');
      grid.style.gridTemplateColumns = '1fr';
      grid.style.gap = '.55rem';
      grid.style.paddingTop = '.65rem';
      openPopups.set(key, popup);
      bringToFront(popup);
      popup.querySelector('.project-popup-close').addEventListener('click', () => {
        openPopups.delete(key);
        popup.remove();
      });
      popup.addEventListener('pointerdown', () => bringToFront(popup));
      makeDraggable(popup);
    };

    const temperatureStatus = container.querySelector('.project-map-temperature-status');
    const temperatureTooltip = document.createElement('div');
    temperatureTooltip.className = 'project-map-temperature-tooltip';
    temperatureTooltip.hidden = true;
    shell.appendChild(temperatureTooltip);

    let temperaturePoints = null;
    let temperatureHitGrid = null;
    let temperatureHitWidth = 0;
    let temperatureHitHeight = 0;
    let temperaturePixelRatio = 1;
    let temperatureImageGroup = null;
    let temperatureImage = null;
    let temperatureImageUrl = null;
    let temperatureRenderId = 0;
    let temperatureRedrawQueued = false;

    const reportTemperatureError = error => {
      console.error('Could not load or render the resource temperature layer.', error);
      temperatureStatus.hidden = false;
      temperatureStatus.setAttribute('role', 'alert');
      temperatureStatus.textContent = `Resource temperature layer failed: ${error instanceof Error ? error.message : String(error)}`;
    };

    const loadTemperaturePoints = async () => {
      const response = await fetch('data/project-map-temperature.bin');
      if (!response.ok) throw new Error(`HTTP ${response.status} while loading temperature data.`);

      const buffer = await response.arrayBuffer();
      if (buffer.byteLength < 16) throw new Error('Temperature data file is incomplete.');
      // PMT1 stores a point count and millidegree origins, followed by uint16 coordinate offsets and int16 centidegrees.
      const view = new DataView(buffer);
      const signature = String.fromCharCode(...new Uint8Array(buffer, 0, 4));
      if (signature !== 'PMT1') throw new Error('Temperature data file has an unsupported format.');

      const count = view.getUint32(4, true);
      if (!count || buffer.byteLength !== 16 + count * 6) {
        throw new Error('Temperature data file has an invalid point count.');
      }
      return {
        view,
        count,
        latitudeOrigin: view.getInt32(8, true),
        longitudeOrigin: view.getInt32(12, true)
      };
    };

    const temperatureColorStops = [
      { position: 0, color: [255, 246, 164] },
      { position: 0.25, color: [255, 214, 90] },
      { position: 0.5, color: [245, 166, 91] },
      { position: 0.75, color: [231, 139, 50] },
      { position: 0.9, color: [216, 90, 48] },
      { position: 1, color: [183, 28, 28] }
    ];
    const temperatureColorPalette = Array.from({ length: 26101 }, (_, index) => {
      const position = index / 26100;
      let upperIndex = 1;
      while (temperatureColorStops[upperIndex].position < position) upperIndex += 1;
      const lower = temperatureColorStops[upperIndex - 1];
      const upper = temperatureColorStops[upperIndex];
      const fraction = (position - lower.position) / (upper.position - lower.position);
      const channels = lower.color.map((channel, channelIndex) =>
        Math.round(channel + (upper.color[channelIndex] - channel) * fraction)
      );
      return `rgb(${channels.join(',')})`;
    });

    const drawTemperatureLayer = () => {
      if (!temperaturePoints || !temperatureLayerVisible) return;

      try {
        const chartWidth = Math.ceil(mapChart._fullLayout.width);
        const chartHeight = Math.ceil(mapChart._fullLayout.height);
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.ceil(chartWidth * pixelRatio);
        const pixelHeight = Math.ceil(chartHeight * pixelRatio);
        const canvas = document.createElement('canvas');
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas rendering is unavailable.');

        const hitGrid = new Uint32Array(pixelWidth * pixelHeight);
        const projection = mapChart._fullLayout.geo._subplot.projection;
        const { view, count, latitudeOrigin, longitudeOrigin } = temperaturePoints;
        const markerRadius = 2 * pixelRatio;
        const hitRadius = Math.ceil(markerRadius);
        context.globalAlpha = 0.72;

        for (let index = 0; index < count; index += 1) {
          const offset = 16 + index * 6;
          const latitude = (latitudeOrigin + view.getUint16(offset, true)) / 1000;
          const longitude = (longitudeOrigin + view.getUint16(offset + 2, true)) / 1000;
          const temperature = view.getInt16(offset + 4, true);
          const point = projection([longitude, latitude]);
          if (!point) continue;

          const x = point[0] * pixelRatio;
          const y = point[1] * pixelRatio;
          context.fillStyle = temperatureColorPalette[Math.max(0, Math.min(26100, temperature - 5700))];
          context.beginPath();
          context.arc(x, y, markerRadius, 0, Math.PI * 2);
          context.fill();

          const centerX = Math.round(x);
          const centerY = Math.round(y);
          if (centerX < 0 || centerY < 0 || centerX >= pixelWidth || centerY >= pixelHeight) continue;
          for (let dy = -hitRadius; dy <= hitRadius; dy += 1) {
            for (let dx = -hitRadius; dx <= hitRadius; dx += 1) {
              if (dx * dx + dy * dy > markerRadius * markerRadius) continue;
              const hitX = centerX + dx;
              const hitY = centerY + dy;
              if (hitX >= 0 && hitY >= 0 && hitX < pixelWidth && hitY < pixelHeight) {
                hitGrid[hitY * pixelWidth + hitX] = index + 1;
              }
            }
          }
        }

        temperatureHitGrid = hitGrid;
        temperatureHitWidth = pixelWidth;
        temperatureHitHeight = pixelHeight;
        temperaturePixelRatio = pixelRatio;
        const renderId = ++temperatureRenderId;
        canvas.toBlob(blob => {
          if (renderId !== temperatureRenderId || !temperatureLayerVisible) return;
          if (!blob) {
            reportTemperatureError(new Error('Could not create the temperature map image.'));
            return;
          }

          const scatterLayer = mapChart.querySelector('.layer.frontplot .scatterlayer');
          if (!scatterLayer) {
            reportTemperatureError(new Error('Could not find the temperature map layer.'));
            return;
          }

          const imageUrl = URL.createObjectURL(blob);
          if (!temperatureImageGroup || temperatureImageGroup.parentNode !== scatterLayer) {
            temperatureImageGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            temperatureImageGroup.setAttribute('class', 'project-map-temperature-layer');
            temperatureImageGroup.style.pointerEvents = 'none';
          }
          scatterLayer.insertBefore(temperatureImageGroup, scatterLayer.firstElementChild);
          if (!temperatureImage) {
            temperatureImage = document.createElementNS('http://www.w3.org/2000/svg', 'image');
            temperatureImage.setAttribute('class', 'project-map-temperature-raster');
            temperatureImage.setAttribute('x', '0');
            temperatureImage.setAttribute('y', '0');
            temperatureImage.style.pointerEvents = 'none';
          }
          if (temperatureImage.parentNode !== temperatureImageGroup) temperatureImageGroup.appendChild(temperatureImage);
          temperatureImage.setAttribute('width', String(mapChart._fullLayout.width));
          temperatureImage.setAttribute('height', String(mapChart._fullLayout.height));
          temperatureImage.setAttribute('href', imageUrl);
          temperatureImage.style.visibility = 'visible';
          if (temperatureImageUrl) URL.revokeObjectURL(temperatureImageUrl);
          temperatureImageUrl = imageUrl;
          temperatureStatus.hidden = true;
        }, 'image/png');
      } catch (error) {
        reportTemperatureError(error);
      }
    };

    function scheduleTemperatureRender() {
      if (!temperaturePoints || !temperatureLayerVisible || temperatureRedrawQueued) return;
      temperatureRedrawQueued = true;
      window.requestAnimationFrame(() => {
        temperatureRedrawQueued = false;
        drawTemperatureLayer();
      });
    }

    const temperatureIndexAtPointer = event => {
      if (!temperatureHitGrid) return -1;
      const svg = mapChart.querySelector('svg.main-svg');
      const transform = svg?.getScreenCTM();
      if (!svg || !transform) return -1;
      const pointer = svg.createSVGPoint();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const chartPoint = pointer.matrixTransform(transform.inverse());
      const x = Math.round(chartPoint.x * temperaturePixelRatio);
      const y = Math.round(chartPoint.y * temperaturePixelRatio);
      if (x < 0 || y < 0 || x >= temperatureHitWidth || y >= temperatureHitHeight) return -1;
      return temperatureHitGrid[y * temperatureHitWidth + x] - 1;
    };

    const temperaturePointAtIndex = index => {
      const offset = 16 + index * 6;
      return {
        latitude: (temperaturePoints.latitudeOrigin + temperaturePoints.view.getUint16(offset, true)) / 1000,
        longitude: (temperaturePoints.longitudeOrigin + temperaturePoints.view.getUint16(offset + 2, true)) / 1000,
        temperature: temperaturePoints.view.getInt16(offset + 4, true) / 100
      };
    };

    const updateTemperatureTooltip = event => {
      if (!temperatureLayerVisible || event.target.closest?.('.trace.scattergeo .point')) {
        temperatureTooltip.hidden = true;
        return;
      }
      const index = temperatureIndexAtPointer(event);
      if (index < 0) {
        temperatureTooltip.hidden = true;
        return;
      }

      const point = temperaturePointAtIndex(index);
      temperatureTooltip.textContent = `Resource Temperature\n${point.temperature.toFixed(2)} °C`;
      temperatureTooltip.hidden = false;
      const shellBounds = shell.getBoundingClientRect();
      const tooltipBounds = temperatureTooltip.getBoundingClientRect();
      const left = Math.max(8, Math.min(
        event.clientX - shellBounds.left + 12,
        shellBounds.width - tooltipBounds.width - 8
      ));
      const top = Math.max(8, Math.min(
        event.clientY - shellBounds.top + 12,
        shellBounds.height - tooltipBounds.height - 8
      ));
      temperatureTooltip.style.left = `${left}px`;
      temperatureTooltip.style.top = `${top}px`;
    };

    mapChart.on('plotly_relayout', scheduleTemperatureRender);
    new ResizeObserver(scheduleTemperatureRender).observe(mapChart);
    mapChart.addEventListener('pointermove', updateTemperatureTooltip);
    mapChart.addEventListener('pointerleave', () => {
      temperatureTooltip.hidden = true;
    });
    mapChart.addEventListener('click', event => {
      if (mapDragMoved || !temperatureLayerVisible || event.target.closest?.('.trace.scattergeo .point')) return;
      const index = temperatureIndexAtPointer(event);
      if (index < 0) return;
      const point = temperaturePointAtIndex(index);
      openTemperaturePopup(point.temperature, point.latitude, point.longitude, event);
    });

    Promise.all([plotPromise, loadTemperaturePoints()])
      .then(([, points]) => {
        temperaturePoints = points;
        if (temperatureLayerVisible) scheduleTemperatureRender();
        else temperatureStatus.hidden = true;
      })
      .catch(reportTemperatureError);

    mapChart.on('plotly_click', event => {
      if (mapDragMoved) return;
      const point = event.points[0];
      if (point.curveNumber === dataCenterTraceIndex) {
        openDataCenterPopup(point.customdata, event.event);
        return;
      }
      const project = point.customdata;
      if (!project) return;
      openPopup(project);
    });
  }
});
