Dashboard.registerTab({
  id: 'industry-comparison',
  label: 'Industry Comparison',
  title: 'Geothermal vs. Adjacent Industries',
  render(container) {
    const sources = ['Geothermal', 'Hydroelectric', 'Natural gas', 'Solar'];
    const sourceOptions = sources;
    const capacitySourceOrder = ['Geothermal', 'Hydroelectric', 'Natural gas', 'Solar'];
    const capacityBarGap = 0.6;
    const capacityPlotDomain = [0, 0.87];
    const capacityProjectDomain = [0.16, 0.2];
    const capacityErrorBarCapHalfWidth = 2;
    const atb2025SourceCitation = {
      source: 'National Laboratory of the Rockies. (2025). Data | electricity | 2025 | ATB | NLR. Nlr.Gov.',
      url: 'https://atb.nlr.gov/electricity/2025/data',
    };
    const eiaElectricitySourceCitation = {
      source: 'U.S. Energy Information Administration. (2024). EIA - electricity data. Eia.Gov.',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_6_07_b',
    };
    const fundingSourceCitation = {
      ...eiaElectricitySourceCitation,
      note: 'This information is based on data retrieved on November 25.',
    };
    const policySourceCitation = {
      source: 'NCSL State Energy Legislation Database.',
      url: 'https://www.ncsl.org/energy/state-energy-legislation-database',
    };
    const aman2015SourceCitation = {
      source: 'Aman, M.M, Solangi, K.H, Hossain, M.S, A., B., Jasmon, G.B, H., M., Bakar, A.H.A, & Kazi, S.N. (2015). A review of Safety, Health and Environmental (SHE) issues of solar energy system. Renewable and Sustainable Energy Reviews, 41, 1190–1204.',
      url: 'https://doi.org/10.1016/j.rser.2014.08.086',
    };
    const waterConsumptionSourceCitation = {
      source: 'Macknick, J., Newmark, R., Heath, G., & Hallett, K. C. (2012). Operational water consumption and withdrawal factors for electricity generating technologies: A review of existing literature. Environmental Research Letters, 7(4), 045802.',
      url: 'https://doi.org/10.1088/1748-9326/7/4/045802',
    };
    const egsLcoeSourceCitation = {
      source: 'Zayed Bin, S., & Sheng, J. J. (2026). A critical review of the techno-economic feasibility and sustainability of enhanced geothermal systems (EGS): Global insights and strategic pathways. Renewable and Sustainable Energy Reviews, 230, 116689.',
      url: 'https://doi.org/10.1016/j.rser.2025.116689',
    };
    const irenaPvCapacitySourceCitation = {
      source: 'International Renewable Energy Agency. (n.d.-a). Capacity and generation: Technologies.',
      url: 'https://www.irena.org/Data/View-data-by-topic/Capacity-and-Generation/Technologies',
    };
    const irenaPvLcoeSourceCitation = {
      source: 'International Renewable Energy Agency. (n.d.-b). Renewable power generation costs: Global trends.',
      url: 'https://www.irena.org/Data/View-data-by-topic/Costs/Global-Trends',
    };
    const irenaPvLcoeSupplementarySourceCitation = {
      source: 'International Renewable Energy Agency. (2024). Renewable power generation costs in 2023.',
      url: 'https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2024/Sep/IRENA_Renewable_power_generation_costs_in_2023.pdf',
    };
    const egs2021To2024SourceCitation = {
      source: 'Akindipe, D., Martinez Smith, F., Witter, E., Pauling, H., Oh, H., Podgorny, S., Rane, J., Harmon, J., Javed, S., Simpson, J., Shlosberg, D., Holt, E., Trainor-Guitton, W., Levine, A., Schmidt, B., & Pedersen, A. (2026). 2025 U.S. geothermal market report (NLR/TP-5700-91898). National Laboratory of the Rockies.',
      url: 'https://docs.nlr.gov/docs/fy26osti/91898.pdf',
    };
    const egs2030SourceCitation = {
      source: 'Blankenship, D., Gertler, C., Kamaludeen, M., O’Connor, M., & Porse, S. (2024). Pathways to commercial liftoff: Next-generation geothermal power. U.S. Department of Energy.',
      url: 'https://negpa.org/wp-content/uploads/2024/08/LIFTOFF_DOE_NextGen_Geothermal_v14.pdf',
    };
    const egs2030CapacitySourceCitation = {
      source: 'Anderson, A., & Witherbee, K. (2011, February 1). DOE GTP geothermal vision study plan. U.S. Department of Energy.',
      url: 'https://www.energy.gov/sites/prod/files/2014/02/f7/gtp_vision_study_plan.pdf',
    };
    const egs2035And2050SourceCitation = {
      source: 'Augustine, C., Fisher, S., Ho, J., Warren, I., & Witter, E. (2023). Enhanced Geothermal Shot analysis for the Geothermal Technologies Office (NREL/TP-5700-84822). National Renewable Energy Laboratory.',
      url: 'https://docs.nlr.gov/docs/fy23osti/84822.pdf',
    };
    const createKpi = config => ({
      chartType: 'bar',
      chartMode: '',
      sourceIndependent: false,
      egsSpecific: true,
      dataBySource: {},
      rangeData: [],
      learningCurveData: [],
      explanation: 'Explanation coming soon.',
      ...config,
    });
    const kpis = [
      createKpi({
        key: 'capacity',
        name: 'Capacity Factor',
        chartLabel: 'Source Utilization',
        chartType: 'capacity',
        explanation: '<strong>Why this matters:</strong> Capacity factor measures how much electricity a plant generates as a share of the maximum output it could provide.<br><strong>What the chart shows:</strong> Hydroelectricity, utility-scale solar PV, and natural gas have lower capacity factors than EGS. EIA reports a 65.9% capacity factor for geothermal overall, not EGS specifically. The National Laboratory of the Rockies sets an 80%–90% capacity-factor range benchmark for its EGS projections.',
        capacityProject: {
          name: 'Fervo Cape Station; Utah',
          value: 90,
          valueLabel: '90%',
          sourceCitation: {
            source: 'Fervo Cape Station; Utah (90%)',
            url: 'https://desertcommunityenergy.org/wp-content/uploads/2023/02/DCE_FervoEnergy_Cape_Generating_Engineering_Assessment-c1.pdf',
          },
        },
        dataBySource: {
          Geothermal: {
            benchmark: { value: '85% (range: 80%–90%)' },
            points: [{
              label: 'Geothermal (EGS)',
              value: 85,
              valueLabel: '85%',
              error: 5,
              sourceCitation: atb2025SourceCitation,
            }],
          },
          Hydroelectric: {
            benchmark: { value: '34.40%' },
            points: [{
              label: 'Hydro',
              value: 34.4,
              valueLabel: '34.4%',
              sourceCitation: eiaElectricitySourceCitation,
            }],
          },
          Solar: {
            benchmark: { value: '24.00%' },
            points: [{
              label: 'Solar PV',
              value: 24,
              valueLabel: '24%',
              sourceCitation: eiaElectricitySourceCitation,
            }],
          },
          'Natural gas': {
            benchmark: { value: '58.70%' },
            points: [{
              label: 'Natural Gas',
              value: 58.7,
              valueLabel: '58.7%',
              sourceCitation: eiaElectricitySourceCitation,
            }],
          },
        },
        purpose: 'Revenue potential and utilization',
        availability: 'Available annually through EIA',
        featured: true,
      }),
      createKpi({
        key: 'lcoe',
        name: 'Levelized Cost of Energy',
        chartLabel: 'LCOE Ranges',
        chartType: 'range',
        explanation: '<strong>Why this matters:</strong> Levelized cost of electricity measures the average cost of generating a unit of energy over a plant’s lifetime.<br><strong>What the chart shows:</strong> LCOEs vary with initial and operating expenses. Conventional geothermal has an LCOE of $67–$111 (Lazard) and a U.S. near-field baseline LCOE of $55–$80. Top-performing EGS projects can achieve very low LCOEs, outperforming other renewables.',
        benchmarkSource: 'Selected technology',
        dataBySource: {
          Geothermal: { benchmark: { value: 'Geothermal (EGS) · $35–$250/MWh' } },
          Hydroelectric: { benchmark: { value: 'Hydropower · $20–$190/MWh' } },
          'Natural gas': { benchmark: { value: 'Natural Gas · $51–$129/MWh' } },
          Solar: { benchmark: { value: 'Solar PV · $40–$98/MWh' } },
        },
        rangeAxisTitle: 'Levelized Cost ($/MWh)',
        rangePrefix: '$',
        rangeUnit: '/MWh',
        rangeData: [
          {
            technology: 'Geothermal (EGS)',
            source: 'Geothermal',
            lower: 35,
            upper: 250,
            sourceCitation: egsLcoeSourceCitation,
            lowerEndpoint: {
              description: 'Gonghe Basin, northwestern China',
              sourceCitation: {
                source: 'Gonghe Basin, northwestern China',
                url: 'https://www.sciencedirect.com/science/article/pii/S0959652622007417',
              },
            },
            upperEndpoint: {
              description: 'Upper bound reported by Sultan & Sheng (2026)',
              sourceCitation: egsLcoeSourceCitation,
            },
          },
          {
            technology: 'Hydropower',
            source: 'Hydroelectric',
            lower: 20,
            upper: 190,
            sourceCitation: {
              source: 'Kamil Kaygusuz, & Ebru Kolay. (2025). Levelized cost of hydropower projects for sustainable electricity generation. Journal of Engineering Research and Applied Science, 14(1), 86–94.',
              url: 'https://journaleras.com/index.php/jeras/article/view/395',
            },
          },
          {
            technology: 'Natural Gas',
            source: 'Natural gas',
            lower: 51,
            upper: 129,
            sourceCitation: {
              source: 'Lazard. (2026). Lazard’s levelized cost of energy analysis—Version 19.0. In Levelized Cost of Energy + (LCOE+).',
              url: 'https://www.lazard.com/media/kcfconhf/lazards-lcoeplus_vf.pdf',
            },
          },
          {
            technology: 'Solar PV',
            source: 'Solar',
            lower: 40,
            upper: 98,
            sourceCitation: {
              source: 'Lazard. (2026). Lazard’s levelized cost of energy analysis—Version 19.0. In Levelized Cost of Energy + (LCOE+).',
              url: 'https://www.lazard.com/media/kcfconhf/lazards-lcoeplus_vf.pdf',
            },
          },
        ],
        purpose: 'Cost competitiveness',
        availability: 'Reported as lower and upper estimates',
        featured: true,
      }),
      createKpi({
        key: 'capex',
        name: 'Capital Expenditure',
        chartLabel: '2026 Projection (2025 Report)',
        chartType: 'range',
        explanation: '<strong>Why this matters:</strong> Capital expenditure measures the money required to build a project and is important for investors and initial permitting.<br><strong>What the chart shows:</strong> EGS has higher initial costs than natural gas and solar projects, but costs are declining as more projects are developed.<br><strong>Cape Station (Fervo):</strong> Phase I cost was approximately US$7,000/kW; Phase II target is US$5,500/kW; the long-term target is US$3,000/kW.',
        sourceIndependent: true,
        benchmarkSource: '2025 report',
        rangeAxisTitle: 'Capital Expenditure ($)',
        rangePrefix: '$',
        rangeData: [
          {
            technology: 'Enhanced geothermal systems (EGS)',
            label: 'Geothermal (EGS)',
            source: 'Geothermal',
            lower: 8560,
            upper: 13544,
            sourceCitation: atb2025SourceCitation,
          },
          {
            technology: 'Hydropower',
            source: 'Hydroelectric',
            lower: 3834,
            upper: 17958,
            sourceCitation: atb2025SourceCitation,
          },
          {
            technology: 'Natural gas (combined cycle, no CCS)',
            label: 'Natural gas',
            source: 'Natural gas',
            lower: 1348,
            upper: 1562,
            sourceCitation: atb2025SourceCitation,
          },
          {
            technology: 'Utility-scale solar PV',
            label: 'Solar PV',
            source: 'Solar',
            lower: 1405,
            upper: 1405,
            sourceCitation: atb2025SourceCitation,
          },
        ],
        benchmark: { value: 'Overall range: $1,348–$17,958' },
        purpose: 'Upfront capital requirement',
        availability: 'Projected for 2026 based on a 2025 report',
        featured: true,
      }),
      createKpi({
        key: 'payback',
        name: 'Energy Payback Time',
        chartLabel: 'Energy Payback Time Ranges',
        chartType: 'range',
        egsSpecific: false,
        explanation: '<strong>Why this matters:</strong> Financial payback is project-dependent and not clearly outlined for EGS. The chart instead uses energy payback time (EPT), the years a project takes to make up the energy spent on its development.<br><strong>What the chart shows:</strong> General energy payback-time ranges by power source; EGS is not specified separately from geothermal. The cited review was published in 2015, with the underlying data believed to be from 2014. Newer technologies—especially fast-growing fields such as EGS—may have lower energy payback times.',
        sourceIndependent: true,
        benchmarkSource: '2015 peer-reviewed study',
        rangeAxisTitle: 'Energy Payback Time (years)',
        rangeUnit: ' years',
        rangeData: [
          {
            technology: 'Geothermal (general)',
            source: 'Geothermal',
            lower: 0.6,
            upper: 3.6,
            sourceCitation: aman2015SourceCitation,
          },
          {
            technology: 'Hydropower',
            source: 'Hydroelectric',
            lower: 0.1,
            upper: 3.5,
            sourceCitation: aman2015SourceCitation,
          },
          {
            technology: 'Natural gas',
            source: 'Natural gas',
            lower: 1.2,
            upper: 3.9,
            sourceCitation: aman2015SourceCitation,
          },
          {
            technology: 'Solar PV',
            source: 'Solar',
            lower: 0.2,
            upper: 8,
            sourceCitation: aman2015SourceCitation,
          },
        ],
        benchmark: { value: 'Overall range: 0.1–8 years' },
        purpose: 'Time to generate the energy invested in construction',
        availability: 'The cited review was published in 2015; underlying data is believed to be from 2014.',
        featured: true,
      }),
      createKpi({
        key: 'water-consumption',
        name: 'Water Consumption',
        chartLabel: 'Water Consumption Ranges',
        chartType: 'range',
        explanation: '<strong>Why this matters:</strong> Operational water consumption affects the resource and environmental footprint of electricity generation.<br><strong>What the chart shows:</strong> Water consumption varies by technology. EGS has a median consumption of 505 gal/MWh, conventional geothermal 270 gal/MWh, solar PV 1 gal/MWh, and natural gas combined-cycle towers 205 gal/MWh. Hydroelectric has a median of 4,491 gal/MWh; its wide range is included in the data table but omitted from the figure, consistent with the source.',
        sourceIndependent: true,
        benchmarkSource: '2012 peer-reviewed review',
        benchmark: { value: 'Overall range: 0–18,000 gal/MWh' },
        rangeAxisTitle: 'Water Consumption (gal/MWh)',
        rangeAxisMax: 800,
        rangeUnit: ' gal/MWh',
        chartNote: '<em>Hydropower’s full reported range is included in the table but omitted from the figure. The plotted range is scaled to 0–800 gal/MWh for readability.</em>',
        rangeData: [
          {
            technology: 'EGS (dry, EGS)',
            label: 'Geothermal (EGS)',
            source: 'Geothermal',
            method: 'Dry cooling; hydraulic stimulation',
            lower: 290,
            median: 505,
            upper: 720,
            sourceCitation: waterConsumptionSourceCitation,
          },
          {
            technology: 'Conventional geothermal (dry, binary)',
            label: 'Conventional geothermal',
            source: 'Geothermal',
            method: 'Dry cooling; outside water sources used for cooling',
            lower: 270,
            median: 270,
            upper: 270,
            sourceCitation: waterConsumptionSourceCitation,
          },
          {
            technology: 'PV Solar',
            label: 'Solar PV',
            source: 'Solar',
            method: 'No cooling; occasional panel washing',
            lower: 0,
            median: 1,
            upper: 5,
            sourceCitation: waterConsumptionSourceCitation,
          },
          {
            technology: 'Natural gas (tower, combined cycle)',
            label: 'Natural gas',
            source: 'Natural gas',
            method: 'Recirculating cooling',
            lower: 130,
            median: 205,
            upper: 300,
            sourceCitation: waterConsumptionSourceCitation,
          },
          {
            technology: 'Hydroelectric (in-stream & reservoir)',
            label: 'Hydroelectric',
            source: 'Hydroelectric',
            method: 'Wet; published estimates allocate all reservoir evaporation to power production. The full range is provided in tables but excluded from figures, which span approximately 0–1,200 gal/MWh.',
            lower: 1425,
            median: 4491,
            upper: 18000,
            sourceCitation: waterConsumptionSourceCitation,
            showInChart: false,
          },
        ],
        purpose: 'Environmental resource use',
        availability: 'Reported as median, minimum and maximum estimates',
        featured: true,
      }),
      createKpi({
        key: 'lifetime',
        name: 'Operating Lifetime',
        chartLabel: 'Lifetime by Technology',
        chartType: 'bar',
        egsSpecific: false,
        explanation: '<strong>Why this matters:</strong> Lifetime represents how long a plant can operate. This matters because operating costs are generally much lower than capital expenditures.<br><strong>What the chart shows:</strong> The chart presents lifetime estimates for various power sources. EGS is not specified separately from geothermal.',
        unit: 'years',
        yAxisTitle: 'Lifetime (years)',
        categoryOrder: ['Geothermal (general)', 'Hydro', 'Natural gas', 'PV'],
        dataBySource: {
          'Natural gas': {
            benchmark: { value: '30 years' },
            points: [{ label: 'Natural gas', value: 30, sourceCitation: aman2015SourceCitation }],
          },
          Solar: {
            benchmark: { value: '25 years' },
            points: [{ label: 'PV', value: 25, sourceCitation: aman2015SourceCitation }],
          },
          Hydroelectric: {
            benchmark: { value: '70 years' },
            points: [{ label: 'Hydro', value: 70, sourceCitation: aman2015SourceCitation }],
          },
          Geothermal: {
            benchmark: { value: '30 years' },
            points: [{
              label: 'Geothermal (general)',
              value: 30,
              sourceCitation: aman2015SourceCitation,
            }],
          },
        },
        purpose: 'Revenue potential over the asset life',
        availability: 'Geothermal lifetime is a general estimate that also applies to EGS.',
        featured: true,
      }),
      createKpi({
        key: 'funding',
        name: 'Resource & Funding Allocation',
        chartLabel: 'Federal Support by Technology (FY 2022)',
        chartType: 'stacked',
        egsSpecific: false,
        explanation: '<strong>Why this matters:</strong> Government spending is one of many possible funding measures and offers a comparable, evaluable basis across energy sources.<br><strong>What the chart shows:</strong> Geothermal federal support is lower than natural gas and petroleum, but higher than hydropower. EGS is not reported separately.<br><strong>2026 DOE announcement:</strong> More than <strong>$99 million</strong> was announced for 21 geothermal projects selected for award negotiations, five of which focused on EGS field tests.',
        stackedData: [
          {
            source: 'Geothermal',
            label: 'Geothermal<br>(General)',
            total: 353,
            subset: 45,
            rdShare: 12.7,
            sourceCitation: fundingSourceCitation,
          },
          {
            source: 'Hydroelectric',
            label: 'Hydropower',
            total: 41,
            subset: 31,
            rdShare: 75.6,
            sourceCitation: fundingSourceCitation,
          },
          {
            source: 'Natural gas',
            label: 'Natural Gas &<br>Petroleum Liquids',
            total: 2304,
            subset: 121,
            rdShare: 5.3,
            sourceCitation: fundingSourceCitation,
          },
          {
            source: 'Solar',
            label: 'Solar',
            total: 7522,
            subset: 94,
            rdShare: 1.3,
            sourceCitation: fundingSourceCitation,
          },
        ],
        stackedAxisTitle: 'Federal Support (Millions $)',
        stackedUnit: '$M',
        stackedRemainderLabel: 'Non-R&D federal support',
        stackedSubsetLabel: 'R&D share of federal support',
        stackedTotalLabel: 'Total federal support',
        purpose: 'Total federal support and research & development investment',
        availability: '2022 EIA data',
        featured: true,
      }),
      createKpi({
        key: 'policy',
        name: 'Policy Support',
        chartLabel: 'State Energy Legislation',
        chartType: 'stacked',
        explanation: '<strong>Why this matters:</strong> Policy influences permitting speeds, tax rebates, funding, and other conditions for energy development.<br><strong>What the chart shows:</strong> Counts 2026 state-level policies by power source. Five enacted bills can relate to EGS. Geothermal (EGS) has more proposed and enacted bills than hydropower, but remains behind solar and natural gas.',
        unit: 'bills',
        benchmarkSource: 'Selected technology',
        dataBySource: {
          Geothermal: {
            sourceLabel: 'Geothermal (EGS)',
            benchmark: { value: 'Geothermal (EGS) · Proposed: 32 · Enacted: 5' },
            points: [
              { label: 'Proposed', value: 32 },
              { label: 'Enacted', value: 5 },
            ],
          },
          Solar: {
            sourceLabel: 'Solar',
            benchmark: { value: 'Solar · Proposed: 603 · Enacted: 68' },
            points: [
              { label: 'Proposed', value: 603 },
              { label: 'Enacted', value: 68 },
            ],
          },
          'Natural gas': {
            sourceLabel: 'Natural Gas',
            benchmark: { value: 'Natural Gas · Proposed: 145 · Enacted: 15' },
            points: [
              { label: 'Proposed', value: 145 },
              { label: 'Enacted', value: 15 },
            ],
          },
          Hydroelectric: {
            sourceLabel: 'Hydro',
            benchmark: { value: 'Hydro · Proposed: 24 · Enacted: 3' },
            points: [
              { label: 'Proposed', value: 24 },
              { label: 'Enacted', value: 3 },
            ],
          },
        },
        stackedData: [
          {
            source: 'Geothermal',
            label: 'Geothermal (EGS)',
            total: 32,
            subset: 5,
            sourceCitation: policySourceCitation,
          },
          {
            source: 'Hydroelectric',
            label: 'Hydropower',
            total: 24,
            subset: 3,
            sourceCitation: policySourceCitation,
          },
          {
            source: 'Natural gas',
            label: 'Natural Gas',
            total: 145,
            subset: 15,
            sourceCitation: policySourceCitation,
          },
          {
            source: 'Solar',
            label: 'Solar',
            total: 603,
            subset: 68,
            sourceCitation: policySourceCitation,
          },
        ],
        stackedAxisTitle: 'Number of Bills',
        stackedUnit: 'bills',
        stackedRemainderLabel: 'Proposed, not enacted',
        stackedSubsetLabel: 'Enacted',
        stackedTotalLabel: 'Proposed total',
        purpose: 'State energy legislation activity',
        availability: 'Legislative records are public but fragmented',
      }),
      createKpi({
        key: 'learning-curve',
        name: 'EGS and PV Energy Learning Curves',
        chartLabel: 'Global PV History & U.S. EGS Projections · 2010–2050',
        chartType: 'learningCurve',
        sourceIndependent: true,
        benchmarkSource: 'PV + Geothermal (EGS)',
        benchmark: { value: 'PV 2023: 1,417,124 MW · $44/MWh | Geothermal (EGS) 2050: 90,520 MW · $45.9/MWh' },
        learningCurveData: [
          { year: 2010, capacity: 40222, lcoe: 460, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2011, capacity: 70954, lcoe: 343, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2012, capacity: 100249, lcoe: 256, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2013, capacity: 135745, lcoe: 197, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2014, capacity: 174249, lcoe: 177, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2015, capacity: 221748, lcoe: 132, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2016, capacity: 293547, lcoe: 116, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2017, capacity: 387273, lcoe: 91, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2018, capacity: 482035, lcoe: 77, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2019, capacity: 583752, lcoe: 67, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2020, capacity: 714816, lcoe: 60, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2021, capacity: 859555, lcoe: 52, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2022, capacity: 1051304, lcoe: 50, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation] },
          { year: 2023, capacity: 1417124, lcoe: 44, sourceCitation: [irenaPvCapacitySourceCitation, irenaPvLcoeSourceCitation, irenaPvLcoeSupplementarySourceCitation] },
        ],
        egsLearningCurveData: [
          { year: 2021, capacity: 0, lcoe: 480, sourceCitation: egs2021To2024SourceCitation },
          { year: 2022, capacity: 116, lcoe: 450, sourceCitation: egs2021To2024SourceCitation },
          { year: 2023, capacity: 116, lcoe: 340, sourceCitation: egs2021To2024SourceCitation },
          { year: 2024, capacity: 701, lcoe: 150, sourceCitation: egs2021To2024SourceCitation },
          {
            year: 2030,
            capacity: 1000,
            lcoe: 65,
            sourceCitation: [egs2030CapacitySourceCitation, egs2030SourceCitation],
          },
          { year: 2035, capacity: 38300, lcoe: 45.6, sourceCitation: egs2035And2050SourceCitation },
          { year: 2050, capacity: 90520, lcoe: 45.9, sourceCitation: egs2035And2050SourceCitation },
        ],
        purpose: 'Compare LCOE as cumulative capacity grows',
        availability: 'Historical global PV data and U.S. EGS past and projected data supplied through 2050',
        featured: true,
      }),
      createKpi({
        key: 'sentiment',
        name: 'Stakeholder Sentiment',
        chartType: 'sentiment',
        egsSpecific: false,
        explanation: '<strong>Why this matters:</strong> Public sentiment toward electricity sources helps identify concerns, inform policy initiatives, and guide development and investment, especially at location-dependent sites.<br><strong>What the chart shows:</strong> Geothermal is generally viewed favorably, though less so than solar and hydropower. The 72% figure includes conventional geothermal. A separate American EGS study reported +1.16 on a −3 to +3 scale; it cannot be converted to a comparable percentage, but suggests a generally positive view.<br><strong>EGS-specific study:</strong> Balog-Way, D., McComas, K., Lambert, C., Cousse, J., &amp; Trutnevyte, E. (2026). Public perceptions of enhanced geothermal systems: A cross-national study on affective imagery, familiarity, and support. <em>Energy Policy, 208</em>, 114917. <a href="https://doi.org/10.1016/j.enpol.2025.114917" target="_blank" rel="noopener">https://doi.org/10.1016/j.enpol.2025.114917</a>',
        benchmarkSource: 'Selected technology',
        dataBySource: {
          Geothermal: { benchmark: { value: '72% in favour' } },
          'Natural gas': { benchmark: { value: '38% in favour' } },
          Solar: { benchmark: { value: '83% in favour' } },
          Hydroelectric: { benchmark: { value: '80% in favour' } },
        },
        sentimentData: [
          {
            source: 'Geothermal',
            technology: 'Geothermal (general)',
            share: 72,
            sourceCitation: {
              source: 'Fraser, C. (2025). Voters support geothermal and nuclear energy development over fossil fuels.',
              url: 'https://www.filesforprogress.org/reports/dfp_nuclear_geothermal_report.pdf',
            },
          },
          { source: 'Hydroelectric', technology: 'Hydropower', share: 80 },
          {
            source: 'Natural gas',
            technology: 'Natural gas',
            share: 38,
            sourceCitation: {
              source: 'Krosnick, J., & Macinnis, B. (2024). American understanding of climate change.',
              url: 'https://media.rff.org/documents/Report_24-11.pdf',
            },
          },
          { source: 'Solar', technology: 'Solar', share: 83 },
        ],
        purpose: 'Public and local stakeholder support',
        availability: 'Survey data is available periodically',
      }),
    ];

    let selectedSource = sources[0];
    let themePromise;
    let renderVersion = 0;
    const chartClickHandlers = new WeakMap();
    const rangeLineClickHandlers = new WeakMap();

    container.innerHTML = `
      <div class="power-comparison-page">
        <section class="power-comparison-overview" aria-labelledby="power-comparison-overview-title">
          <p class="power-comparison-eyebrow">Overview</p>
          <h2 id="power-comparison-overview-title">Geothermal Industry Comparison</h2>
          <p class="power-comparison-intro">This tab provides insight into key KPIs for geothermal power, specifically for EGS unless otherwise indicated. Each KPI is explained further using the ⓘ feature, and by clicking the relevant data point, you can find the source used to collect the data.</p>
        </section>

        <section class="power-comparison-snapshot" aria-labelledby="power-snapshot-title">
          <div class="power-comparison-source-filter" role="group" aria-label="Filter by energy source">
            ${sourceOptions.map(source => `
              <button
                class="power-comparison-source-button ${source === selectedSource ? 'active' : ''}"
                type="button"
                data-source="${source}"
                aria-pressed="${source === selectedSource}"
              ><strong>${source === 'Geothermal' ? 'Geothermal (EGS)' : source}</strong></button>`).join('')}
          </div>

          <div class="power-comparison-section-head">
            <div>
              <p class="power-comparison-eyebrow">INVESTOR OVERVIEW</p>
              <h2 id="power-snapshot-title">Major KPI Snapshots</h2>
            </div>
            <span>Important metrics for investors: at a glance</span>
          </div>

          <div class="power-comparison-charts">
            ${kpis.map(kpi => `
              <article class="power-comparison-chart-card ${kpi.key === 'lcoe' ? 'power-comparison-lcoe' : ''} ${kpi.featured ? '' : 'power-comparison-kpi-card'}" data-kpi="${kpi.key}">
                <div class="power-comparison-chart-head">
                  <div>
                    <p>${kpi.chartLabel || 'KPI Comparison'}</p>
                    <div class="power-comparison-chart-title">
                      <h3>${kpi.name}</h3>
                      <span class="power-comparison-info-wrap">
                        <button class="power-comparison-info-button" type="button" aria-label="More about ${kpi.name}" aria-describedby="power-kpi-explanation-${kpi.key}">ⓘ</button>
                        <span class="power-comparison-info-tooltip" id="power-kpi-explanation-${kpi.key}" role="tooltip">${kpi.explanation}</span>
                      </span>
                    </div>
                  </div>
                </div>
                ${kpi.key === 'capacity' ? `
                  <div class="power-comparison-transmission" aria-hidden="true">
                    <svg viewBox="0 0 240 56" preserveAspectRatio="xMidYMid meet">
                      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2">
                        <path d="M0 13 C42 23 75 22 118 14 S194 9 240 19" />
                        <path d="M0 25 C44 33 77 32 118 25 S194 20 240 30" />
                        <path d="M0 38 C45 44 79 42 118 36 S192 32 240 41" />
                        <path d="M108 54 116 7 H124 L132 54 M104 19 H136 M106 31 H134 M108 43 H132" />
                        <path d="M116 19 128 31 112 43 128 54 M124 19 112 31 128 43 112 54" />
                        <path d="M0 54 H240" />
                      </g>
                    </svg>
                  </div>` : ''}
                ${kpi.key === 'lcoe' ? '<div class="power-comparison-transmission power-comparison-transmission--placeholder" aria-hidden="true"></div>' : ''}
                <div
                  id="power-kpi-chart-${kpi.key}"
                  class="power-comparison-chart ${kpi.chartType === 'range' ? 'power-comparison-range-chart' : ''} ${kpi.key === 'capex' ? 'power-comparison-capex-chart' : ''} ${kpi.key === 'payback' ? 'power-comparison-payback-chart' : ''} ${kpi.key === 'capacity' ? 'power-comparison-capacity-chart' : ''} ${kpi.key === 'sentiment' ? 'power-comparison-sentiment-chart' : ''} ${kpi.key === 'funding' ? 'power-comparison-funding-chart' : ''} ${kpi.key === 'policy' ? 'power-comparison-policy-chart' : ''} ${kpi.key === 'learning-curve' ? 'power-comparison-learning-curve-chart' : ''} ${kpi.featured ? '' : 'power-comparison-kpi-chart'}"
                  data-chart-type="${kpi.chartType}"
                  data-chart-mode="${kpi.chartMode}"
                  role="img"
                ></div>
                ${kpi.chartNote ? `<p class="power-comparison-chart-note">${kpi.chartNote}</p>` : ''}
                ${kpi.egsSpecific ? '' : '<p class="power-comparison-egs-caveat"><em>This data also encompasses conventional geothermal and is not specific to EGS.</em></p>'}
                ${kpi.rangeData.some(range => range.method) ? `
                  <details class="power-comparison-range-details">
                    <summary>Methods and Full Data</summary>
                    <div class="power-comparison-table-wrap">
                      <table>
                        <thead>
                          <tr><th scope="col">Technology</th><th scope="col">Method</th><th scope="col">Median (gal/MWh)</th><th scope="col">Min (gal/MWh)</th><th scope="col">Max (gal/MWh)</th></tr>
                        </thead>
                        <tbody>
                          ${kpi.rangeData.map(range => `
                            <tr>
                              <th scope="row">${range.technology}</th>
                              <td>${range.method}</td>
                              <td>${range.median.toLocaleString('en-US')}</td>
                              <td>${range.lower.toLocaleString('en-US')}</td>
                              <td>${range.upper.toLocaleString('en-US')}</td>
                            </tr>`).join('')}
                        </tbody>
                      </table>
                    </div>
                  </details>` : ''}
                <div class="power-comparison-kpi-detail"><small>BENCHMARK · <span data-benchmark-source="${kpi.key}"></span></small><strong data-benchmark-value="${kpi.key}"></strong></div>
                <div class="power-comparison-kpi-detail">${kpi.purpose}</div>
              </article>`).join('')}
          </div>
        </section>
        <button class="power-comparison-export" type="button">Export</button>
        <dialog class="power-comparison-source-dialog" aria-labelledby="power-source-dialog-title">
          <button class="power-comparison-source-dialog-close" type="button" aria-label="Close source details">×</button>
          <p class="power-comparison-eyebrow">DATA SOURCE</p>
          <h2 id="power-source-dialog-title">Source for Selected Data Point</h2>
          <dl>
            <dt>Data point</dt>
            <dd data-source-dialog-point></dd>
            <dt>Source</dt>
            <dd data-source-dialog-citation>Source details will be added when provided.</dd>
          </dl>
          <p class="power-comparison-source-dialog-note" data-source-dialog-note></p>
        </dialog>
      </div>`;

    const sourceDialog = container.querySelector('.power-comparison-source-dialog');
    const sourceDialogPoint = sourceDialog.querySelector('[data-source-dialog-point]');
    const sourceDialogCitation = sourceDialog.querySelector('[data-source-dialog-citation]');
    const sourceDialogNote = sourceDialog.querySelector('[data-source-dialog-note]');

    sourceDialog.querySelector('.power-comparison-source-dialog-close')
      .addEventListener('click', () => sourceDialog.close());
    sourceDialog.addEventListener('click', event => {
      if (event.target === sourceDialog) sourceDialog.close();
    });

    function getChartTheme() {
      return typeof ChartTheme === 'undefined' ? null : ChartTheme;
    }

    function getVisiblePoints(kpi) {
      const sourceNames = kpi.sourceIndependent
        ? ['Source-independent']
        : sources;

      return sourceNames.flatMap(source => {
        const sourceData = kpi.dataBySource[source];
        return (sourceData && Array.isArray(sourceData.points))
          ? sourceData.points.map(point => ({
              ...point,
              source,
              sourceLabel: sourceData.sourceLabel || source,
            }))
          : [];
      });
    }

    function formatBenchmark(kpi, points) {
      if (kpi.key === 'funding') {
        const funding = kpi.stackedData.find(item => item.source === selectedSource);
        if (!funding) return 'No data available.';
        return `Total federal support: $${funding.total.toLocaleString('en-US')}M\nOf which R&D: $${funding.subset.toLocaleString('en-US')}M (${funding.rdShare.toFixed(1)}%)`;
      }

      if (kpi.sourceIndependent) {
        return kpi.benchmark
          ? `${kpi.benchmark.value}${kpi.benchmark.unit ? ` ${kpi.benchmark.unit}` : ''}`
          : 'Awaiting data.';
      }

      const sourceData = kpi.dataBySource[selectedSource];
      if (!sourceData) return 'No data available.';
      if (sourceData.benchmark) {
        return `${sourceData.benchmark.value}${sourceData.benchmark.unit ? ` ${sourceData.benchmark.unit}` : ''}`;
      }

      const latestPoint = points[points.length - 1];
      return latestPoint
        ? `${latestPoint.value}${kpi.unit ? ` ${kpi.unit}` : ''}`
        : 'No data available.';
    }

    function getChartRangeData(kpi) {
      return kpi.rangeData.filter(range => range.showInChart !== false);
    }

    function getRangeSiteExample(kpi) {
      if (kpi.key !== 'lcoe') return null;
      const range = getChartRangeData(kpi).find(item => item.source === 'Geothermal');
      return range && range.lowerEndpoint ? { range, endpoint: range.lowerEndpoint } : null;
    }

    function formatClickedDataPoint(kpi, point) {
      if (kpi.chartType === 'range') {
        const siteExample = getRangeSiteExample(kpi);
        if (siteExample && point.data && point.data.name === siteExample.endpoint.description) {
          const value = `${kpi.rangePrefix || ''}${siteExample.range.lower.toLocaleString('en-US')}`;
          return `${siteExample.endpoint.description} · ${value}${kpi.rangeUnit || ''}`;
        }

        const range = getChartRangeData(kpi)[point.curveNumber];
        if (!range) return `${point.y}: ${point.x}`;
        const prefix = kpi.rangePrefix || '';
        const lower = `${prefix}${range.lower.toLocaleString('en-US')}`;
        const upper = `${prefix}${range.upper.toLocaleString('en-US')}`;
        const value = range.lower === range.upper ? lower : `${lower}–${upper}`;
        const upperPointIndex = typeof range.median === 'number' ? 2 : 1;
        const endpoint = point.pointNumber === 0
          ? range.lowerEndpoint
          : point.pointNumber === upperPointIndex
            ? range.upperEndpoint
            : null;
        if (endpoint) {
          const endpointValue = point.pointNumber === 0 ? range.lower : range.upper;
          return `${range.label || range.technology} · ${prefix}${endpointValue.toLocaleString('en-US')}${kpi.rangeUnit || ''} · ${endpoint.description}`;
        }
        return `${range.label || range.technology} · ${value}${kpi.rangeUnit || ''}`;
      }

      if (kpi.chartType === 'learningCurve') {
        const data = (point.curveNumber === 1 ? kpi.egsLearningCurveData : kpi.learningCurveData)[point.pointNumber];
        return data
          ? `${data.year} · ${data.capacity.toLocaleString('en-US')} MW · $${data.lcoe}/MWh`
          : `${point.x}: ${point.y}`;
      }

      if (kpi.chartType === 'capacity') {
        if (kpi.capacityProject && point.data.name === kpi.capacityProject.name) {
          return `${kpi.capacityProject.name} · ${kpi.capacityProject.valueLabel}`;
        }
        const data = getVisiblePoints(kpi).sort((a, b) => (
          capacitySourceOrder.indexOf(a.source) - capacitySourceOrder.indexOf(b.source)
        ))[point.pointNumber];
        return data ? `${data.label} · ${data.valueLabel}` : `${point.x}: ${point.y}`;
      }

      if (kpi.chartType === 'sentiment') {
        const data = kpi.sentimentData[point.curveNumber];
        return `${data.technology} · ${point.label}: ${point.value}%`;
      }

      if (kpi.chartType === 'stacked') {
        const data = kpi.stackedData[point.pointNumber];
        const value = Number(point.x).toLocaleString('en-US');
        const formattedValue = kpi.stackedUnit === '$M' ? `$${value}M` : `${value} bills`;
        return `${data.label} · ${point.data.name}: ${formattedValue}`;
      }

      if (kpi.chartType === 'bar') {
        return `${point.data.name} · ${point.x}: ${point.y}${kpi.unit ? ` ${kpi.unit}` : ''}`;
      }

      return `${point.data.name || kpi.name} · ${point.x}: ${point.y}`;
    }

    function showSourceDialog(kpi, point) {
      const citation = Array.isArray(point.customdata)
        ? point.customdata.length > 1
          ? kpi.chartType === 'range'
            ? point.customdata[0]
            : point.customdata[1]
          : point.customdata[0]
        : point.customdata;
      const range = kpi.chartType === 'range'
        ? getChartRangeData(kpi)[point.curveNumber]
        : null;
      sourceDialogPoint.textContent = formatClickedDataPoint(kpi, point);
      const citations = Array.isArray(citation) ? citation : citation ? [citation] : [];
      sourceDialogCitation.replaceChildren();
      if (citations.length === 0) {
        sourceDialogCitation.textContent = 'Source details will be added when provided.';
      }
      citations.forEach(source => {
        const entry = document.createElement('p');
        const sourceText = typeof source === 'string'
          ? source
          : source && (source.source || source.title);
        entry.textContent = sourceText || 'Source details will be added when provided.';

        if (source && typeof source === 'object' && typeof source.url === 'string'
          && /^https?:\/\//i.test(source.url)) {
          const link = document.createElement('a');
          link.href = source.url;
          link.target = '_blank';
          link.rel = 'noopener';
          link.textContent = 'Open source';
          entry.append(' ', link);
        }
        sourceDialogCitation.appendChild(entry);
      });
      sourceDialogNote.textContent = citation && typeof citation === 'object'
        ? range && range.method
          ? range.method
          : Array.isArray(citation)
            ? citation.map(source => source && source.note).filter(Boolean).join(' ')
            : citation.note || ''
        : '';

      if (!sourceDialog.open) sourceDialog.showModal();
    }

    function bindSourcePointClick(element, kpi) {
      const previousHandler = chartClickHandlers.get(element);
      if (previousHandler && typeof element.removeListener === 'function') {
        element.removeListener('plotly_click', previousHandler);
      }
      const previousLineHandler = rangeLineClickHandlers.get(element);
      if (previousLineHandler) {
        element.removeEventListener('click', previousLineHandler, true);
      }

      const handler = eventData => {
        const point = eventData && eventData.points && eventData.points[0];
        if (point) showSourceDialog(kpi, point);
      };

      element.on('plotly_click', handler);
      chartClickHandlers.set(element, handler);

      if (kpi.chartType === 'range') {
        const lineHandler = event => {
          if (event.button !== 0) return;

          const markers = element.querySelectorAll('.scatterlayer .trace .points .point');
          const clickedMarker = Array.from(markers).some(marker => {
            const bounds = marker.getBoundingClientRect();
            return event.clientX >= bounds.left - 4
              && event.clientX <= bounds.right + 4
              && event.clientY >= bounds.top - 4
              && event.clientY <= bounds.bottom + 4;
          });
          if (clickedMarker) return;

          const traces = Array.from(element.querySelectorAll('.scatterlayer .trace'));
          for (let curveNumber = 0; curveNumber < traces.length; curveNumber += 1) {
            const line = traces[curveNumber].querySelector('.js-line');
            if (!line) continue;

            const bounds = line.getBoundingClientRect();
            const withinLine = event.clientX >= bounds.left - 8
              && event.clientX <= bounds.right + 8
              && Math.abs(event.clientY - (bounds.top + bounds.bottom) / 2) <= 8;
            if (!withinLine) continue;

            const range = getChartRangeData(kpi)[curveNumber];
            if (!range) {
              const siteExample = getRangeSiteExample(kpi);
              const trace = element.data[curveNumber];
              if (!siteExample || !trace || trace.name !== siteExample.endpoint.description) return;
              showSourceDialog(kpi, {
                curveNumber,
                pointNumber: -1,
                data: { name: trace.name },
                x: siteExample.range.lower,
                y: siteExample.endpoint.description,
                customdata: siteExample.endpoint.sourceCitation || siteExample.range.sourceCitation || null,
              });
              return;
            }
            const citation = range.sourceCitation || null;
            showSourceDialog(kpi, {
              curveNumber,
              pointNumber: -1,
              customdata: kpi.key === 'lcoe' ? [citation, ''] : citation,
            });
            return;
          }
        };

        element.addEventListener('click', lineHandler, true);
        rangeLineClickHandlers.set(element, lineHandler);
      }
    }

    function createRangeTraces(kpi, theme) {
      const traces = getChartRangeData(kpi).map(range => {
        const color = range.source === selectedSource ? theme.colors.cobalt : theme.colors.cadet;
        const prefix = kpi.rangePrefix || '';
        const lower = `${prefix}${range.lower.toLocaleString('en-US')}`;
        const upper = `${prefix}${range.upper.toLocaleString('en-US')}`;
        const median = typeof range.median === 'number'
          ? `${prefix}${range.median.toLocaleString('en-US')}`
          : null;
        const isSingleValue = range.lower === range.upper;
        const x = typeof range.median === 'number'
          ? [range.lower, range.median, range.upper]
          : [range.lower, range.upper];
        const y = x.map(() => range.label || range.technology);
        const medianTemplate = median
          ? `<br>Median: ${median}${kpi.rangeUnit || ''}`
          : '';
        const methodTemplate = range.method ? `<br>Method: ${range.method}` : '';
        const text = kpi.key === 'water-consumption' && range.label === 'Solar PV'
          ? ['', median || '', '']
          : median ? [lower, median, upper] : (isSingleValue ? [lower, ''] : [lower, upper]);
        const textposition = kpi.key === 'payback'
          ? ['bottom right', 'top center']
          : kpi.key === 'water-consumption' && range.label === 'Solar PV'
            ? ['bottom center', 'middle right', 'bottom center']
            : kpi.key === 'lcoe'
              ? ['top center', 'top center']
              : median ? ['bottom center', 'top center', 'bottom center'] : ['bottom center', 'top center'];
        const hasEndpointDetails = Boolean(range.lowerEndpoint || range.upperEndpoint);
        return {
          type: 'scatter',
          mode: 'lines+markers+text',
          name: range.technology,
          x,
          y,
          text,
          textposition,
          textfont: { size: kpi.key === 'lcoe' ? 11 : 10 },
          line: { color, width: kpi.key === 'lcoe' ? 6 : 5 },
          marker: { color, size: kpi.key === 'lcoe' ? 9 : 7 },
          customdata: x.map((_, index) => {
            const endpoint = index === 0
              ? range.lowerEndpoint
              : index === x.length - 1
                ? range.upperEndpoint
                : null;
            const citation = endpoint && endpoint.sourceCitation
              ? endpoint.sourceCitation
              : range.sourceCitation || null;
            return kpi.key === 'lcoe'
              ? [citation, endpoint ? endpoint.description : '']
              : citation;
          }),
          hovertemplate: kpi.key === 'lcoe' && hasEndpointDetails
            ? `<b>${range.technology}</b><br>Endpoint: $%{x:,.0f}/MWh<br>Range: ${lower}–${upper}${kpi.rangeUnit || ''}<br>%{customdata[1]}<extra></extra>`
            : `<b>${range.technology}</b><br>${isSingleValue ? 'Value' : 'Range'}: ${isSingleValue ? lower : `${lower}–${upper}`}${kpi.rangeUnit || ''}${medianTemplate}${methodTemplate}<extra></extra>`,
        };
      });
      const siteExample = getRangeSiteExample(kpi);
      if (!siteExample) return traces;

      const { range, endpoint } = siteExample;
      const citation = endpoint.sourceCitation || range.sourceCitation || null;
      return traces.concat({
        type: 'scatter',
        mode: 'lines+markers',
        name: endpoint.description,
        x: [range.lower, range.lower],
        customdata: [citation, citation],
        line: { color: theme.colors.cobalt, width: 1.5 },
        marker: {
          color: [theme.colors.cobalt, theme.colors.accent],
          line: { color: theme.colors.cobalt, width: 1.5 },
          opacity: 1,
          size: [0, kpi.key === 'lcoe' ? 16 : 12],
          symbol: ['circle', 'diamond'],
        },
        yaxis: 'y2',
        hovertemplate: `<b>%{text}</b><br>Levelized cost: $%{x:,.0f}/MWh<extra></extra>`,
        y: [0, 0.5],
        text: [range.technology, endpoint.description],
        showlegend: false,
      });
    }

    function createLearningCurveTraces(kpi, theme) {
      const createTrace = (data, name, color, dash = 'solid', rescaleX = false, invertTextPosition = false) => ({
        type: 'scatter',
        mode: 'lines+markers+text',
        name,
        x: data.map((point, index) => {
          if (!rescaleX) return point.capacity;
          const minDisplayCapacity = 35000;
          const maxDisplayCapacity = 420000;
          const position = index / (data.length - 1);
          return minDisplayCapacity * Math.pow(maxDisplayCapacity / minDisplayCapacity, position);
        }),
        y: data.map(point => point.lcoe),
        text: data.map(point => String(point.year)),
        textposition: data.map((_, index) => (
          (index % 2 === 0) !== invertTextPosition ? 'top center' : 'bottom center'
        )),
        customdata: data.map(point => [point.capacity, point.sourceCitation || null]),
        textfont: { size: 9, color },
        line: { color, width: 2, dash },
        marker: { color, size: 6 },
        hovertemplate: '<b>%{text}</b><br>Cumulative capacity: %{customdata[0]:,.0f} MW<br>LCOE: $%{y:,.1f}/MWh<extra></extra>',
      });
      return [
        createTrace(kpi.learningCurveData, 'Historic Global PV Learning Curve', theme.colors.sky),
        createTrace(kpi.egsLearningCurveData, 'United States Past and Projected EGS Learning Curve', theme.colors.cobalt, 'dash', true, true),
      ];
    }

    function createCapacityTraces(kpi, points, theme) {
      const orderedPoints = points.slice().sort((a, b) => (
        capacitySourceOrder.indexOf(a.source) - capacitySourceOrder.indexOf(b.source)
      ));
      const egsSource = orderedPoints.find(point => point.error);
      const colors = orderedPoints.map(point => (
        point.source === selectedSource ? theme.colors.cobalt : theme.colors.cadet
      ));
      const traces = [{
        type: 'bar',
        name: 'Capacity factor',
        x: orderedPoints.map(point => point.label),
        y: orderedPoints.map(point => point.value),
        text: orderedPoints.map(point => (
          point.source === 'Geothermal' ? '' : point.valueLabel
        )),
        textposition: orderedPoints.map(point => (
          point.source === 'Geothermal' ? 'inside' : 'outside'
        )),
        insidetextanchor: 'middle',
        insidetextorientation: 'horizontal',
        textfont: {
          size: 10,
          color: orderedPoints.map(point => (
            point.source === 'Geothermal'
              ? selectedSource === 'Geothermal' ? '#ffffff' : theme.colors.cobalt
              : theme.colors.chathams
          )),
        },
        cliponaxis: false,
        marker: { color: colors },
        customdata: orderedPoints.map(point => point.sourceCitation || null),
        error_y: {
          type: 'data',
          array: orderedPoints.map(point => point.error || 0),
          visible: true,
          color: egsSource && egsSource.source === selectedSource
            ? theme.colors.cobalt
            : theme.colors.cadet,
          thickness: 1,
          width: 4,
        },
        hovertemplate: '<b>%{x}</b><br>Capacity factor: %{y:.1f}%<extra></extra>',
      }];
      if (kpi.capacityProject) {
        traces.push({
          type: 'scatter',
          mode: 'markers',
          name: kpi.capacityProject.name,
          x: [0.5],
          y: [kpi.capacityProject.value],
          xaxis: 'x2',
          customdata: [[kpi.capacityProject.name, kpi.capacityProject.sourceCitation]],
          marker: {
            color: theme.colors.accent,
            line: { color: theme.colors.cobalt, width: 1.5 },
            opacity: 1,
            size: 12,
            symbol: 'diamond',
          },
          hovertemplate: '<b>%{customdata[0]}</b><br>Capacity factor: %{y:.0f}%<extra></extra>',
        });
      }
      return traces;
    }

    function createSentimentChart(kpi, theme) {
      const domains = [
        { x: [0.05, 0.46], y: [0.56, 0.86], titleX: 0.255, titleY: 0.96 },
        { x: [0.54, 0.95], y: [0.56, 0.86], titleX: 0.745, titleY: 0.96 },
        { x: [0.05, 0.46], y: [0.06, 0.36], titleX: 0.255, titleY: 0.46 },
        { x: [0.54, 0.95], y: [0.06, 0.36], titleX: 0.745, titleY: 0.46 },
      ];

      return {
        traces: kpi.sentimentData.map((item, index) => ({
          type: 'pie',
          name: item.technology,
          labels: ['In favour', 'Other responses'],
          values: [item.share, 100 - item.share],
          sort: item.source !== 'Natural gas',
          direction: item.source === 'Natural gas' ? 'clockwise' : 'counterclockwise',
          customdata: [item.sourceCitation || null, item.sourceCitation || null],
          domain: { x: domains[index].x, y: domains[index].y },
          textinfo: 'percent',
          textposition: 'inside',
          textfont: { size: 10 },
          marker: {
            colors: [
              item.source === selectedSource ? theme.colors.cobalt : theme.colors.cadet,
              theme.colors.gridline,
            ],
            line: { color: '#ffffff', width: 1 },
          },
          hovertemplate: `<b>${item.technology}</b><br>%{label}: %{value}%<extra></extra>`,
        })),
        annotations: kpi.sentimentData.map((item, index) => ({
          x: domains[index].titleX,
          y: domains[index].titleY,
          xref: 'paper',
          yref: 'paper',
          xanchor: 'center',
          text: `${item.technology.replace(' (general)', '')}<br><b>${item.share}% in favour</b>`,
          showarrow: false,
          align: 'center',
          font: {
            size: 9,
            color: item.source === selectedSource ? theme.colors.cobalt : theme.colors.chathams,
          },
        })),
      };
    }

    function createStackedTraces(kpi, theme) {
      const isCurrency = kpi.stackedUnit === '$M';
      const isFunding = kpi.key === 'funding';
      const subsetLabel = kpi.stackedSubsetLabel || 'R&D investment';
      const remainderLabel = kpi.stackedRemainderLabel || 'Other federal support';
      const totalLabel = kpi.stackedTotalLabel || 'Total federal support';
      const valueTemplate = isCurrency ? '$%{x:,.0f}M' : '%{x:,.0f} bills';
      const totalTemplate = isCurrency ? '$%{customdata[0]:,.0f}M' : '%{customdata[0]:,.0f} bills';
      const customdata = kpi.stackedData.map(item => (
        isFunding
          ? [item.total, item.sourceCitation || null, item.subset, item.rdShare]
          : [item.total, item.sourceCitation || null]
      ));

      function getSeriesColors(isSubset) {
        return kpi.stackedData.map(item => {
          if (item.source === selectedSource) {
            return isSubset ? theme.colors.cobalt : theme.colors.sky;
          }
          return isSubset ? theme.colors.cadet : theme.colors.gridline;
        });
      }

      return [
        {
          type: 'bar',
          orientation: 'h',
          name: subsetLabel,
          x: kpi.stackedData.map(item => item.subset),
          y: kpi.stackedData.map(item => item.label),
          customdata,
          marker: { color: getSeriesColors(true) },
          hovertemplate: isFunding
            ? `<b>%{y}</b><br>R&D funding: $%{customdata[2]:,.0f}M<br>${totalLabel}: ${totalTemplate}<br>R&D share: %{customdata[3]:.1f}%<extra></extra>`
            : `<b>%{y}</b><br>${subsetLabel}: ${valueTemplate}<br>${totalLabel}: ${totalTemplate}<extra></extra>`,
        },
        {
          type: 'bar',
          orientation: 'h',
          name: remainderLabel,
          x: kpi.stackedData.map(item => item.total - item.subset),
          y: kpi.stackedData.map(item => item.label),
          customdata,
          marker: { color: getSeriesColors(false) },
          hovertemplate: isFunding
            ? `<b>%{y}</b><br>${remainderLabel}: ${valueTemplate}<br>${totalLabel}: ${totalTemplate}<br>R&D funding: $%{customdata[2]:,.0f}M<br>R&D share: %{customdata[3]:.1f}%<extra></extra>`
            : `<b>%{y}</b><br>${remainderLabel}: ${valueTemplate}<br>${totalLabel}: ${totalTemplate}<extra></extra>`,
        },
      ];
    }

    function createTraces(kpi, points, theme) {
      if (kpi.chartType === 'learningCurve') {
        return createLearningCurveTraces(kpi, theme);
      }

      if (kpi.chartType === 'capacity') {
        return createCapacityTraces(kpi, points, theme);
      }

      if (kpi.chartType === 'stacked') {
        return createStackedTraces(kpi, theme);
      }

      if (kpi.chartType === 'range') {
        return createRangeTraces(kpi, theme);
      }

      const groups = sources
        .map(source => ({
          source,
          points: points.filter(point => point.source === source),
        }))
        .filter(group => group.points.length);

      return groups.map(group => {
        const color = group.source === selectedSource ? theme.colors.cobalt : theme.colors.cadet;
        const sourceLabel = group.points[0].sourceLabel || group.source;
        if (kpi.chartType === 'scatter' && kpi.chartMode === 'lines+markers') {
          return {
            type: 'scatter',
            mode: 'lines+markers',
            name: group.source,
            x: group.points.map(point => point.date || point.label),
            y: group.points.map(point => point.value),
            customdata: group.points.map(point => point.sourceCitation || null),
            line: { color },
            marker: { color },
            hovertemplate: `<b>${group.source}</b><br>%{x}: %{y}${kpi.unit ? ` ${kpi.unit}` : ''}<extra></extra>`,
          };
        }

        if (kpi.chartType === 'scatter') {
          return {
            type: 'scatter',
            mode: 'markers',
            name: group.source,
            x: group.points.map(point => point.value),
            y: group.points.map(point => point.label || group.source),
            customdata: group.points.map(point => point.sourceCitation || null),
            marker: { color },
            hovertemplate: `<b>${group.source}</b><br>%{x}${kpi.unit ? ` ${kpi.unit}` : ''}<extra></extra>`,
          };
        }

        return {
          type: 'bar',
          name: sourceLabel,
          x: group.points.map(point => point.label || group.source),
          y: group.points.map(point => point.value),
          customdata: group.points.map(point => point.sourceCitation || null),
          text: group.points.map(point => `${point.value}${kpi.unit ? ` ${kpi.unit}` : ''}`),
          textposition: 'outside',
          cliponaxis: false,
          marker: { color },
          hovertemplate: `<b>${sourceLabel}</b><br>%{x}: %{y}${kpi.unit ? ` ${kpi.unit}` : ''}<extra></extra>`,
        };
      });
    }

    function renderKpiCharts() {
      const version = ++renderVersion;
      const chartGrid = container.querySelector('.power-comparison-charts');
      const learningCurveCard = chartGrid.querySelector('[data-kpi="learning-curve"]');
      chartGrid.classList.toggle('power-comparison-charts--solar', selectedSource === 'Solar');
      chartGrid.classList.toggle('power-comparison-charts--geothermal', selectedSource === 'Geothermal');
      learningCurveCard.hidden = selectedSource !== 'Solar' && selectedSource !== 'Geothermal';
      if (selectedSource === 'Solar') {
        chartGrid.prepend(learningCurveCard);
      } else {
        const orderedKpis = kpis.slice();
        if (selectedSource === 'Geothermal') {
          const sentimentIndex = orderedKpis.findIndex(kpi => kpi.key === 'sentiment');
          const [sentimentKpi] = orderedKpis.splice(sentimentIndex, 1);
          const learningCurveIndex = orderedKpis.findIndex(kpi => kpi.key === 'learning-curve');
          orderedKpis.splice(learningCurveIndex, 0, sentimentKpi);
        }
        orderedKpis.forEach(kpi => {
          chartGrid.append(chartGrid.querySelector(`[data-kpi="${kpi.key}"]`));
        });
      }

      const charts = kpis.map(kpi => ({
        kpi,
        element: container.querySelector(`#power-kpi-chart-${kpi.key}`),
        points: getVisiblePoints(kpi),
        hasRangeData: kpi.rangeData.length > 0,
        hasSentimentData: Array.isArray(kpi.sentimentData) && kpi.sentimentData.length > 0,
        hasStackedData: Array.isArray(kpi.stackedData) && kpi.stackedData.length > 0,
        hasLearningCurveData: (selectedSource === 'Solar' || selectedSource === 'Geothermal')
          && kpi.learningCurveData.length > 0,
      }));
      const chartsWithData = charts.filter(chart => (
        chart.points.length || chart.hasRangeData || chart.hasSentimentData
        || chart.hasStackedData || chart.hasLearningCurveData
      ));

      charts.forEach(({ kpi, element, points, hasRangeData, hasSentimentData, hasStackedData, hasLearningCurveData }) => {
        const sourceLabel = element.parentElement.querySelector(`[data-benchmark-source="${kpi.key}"]`);
        const benchmarkValue = element.parentElement.querySelector(`[data-benchmark-value="${kpi.key}"]`);
        sourceLabel.textContent = hasRangeData
        ? kpi.benchmarkSource || 'Technology ranges'
        : kpi.benchmarkSource || (kpi.sourceIndependent
          ? 'Source-independent'
          : selectedSource === 'Geothermal' && kpi.egsSpecific
            ? 'Geothermal (EGS)'
            : selectedSource);
        benchmarkValue.textContent = formatBenchmark(kpi, points);
        element.setAttribute('aria-label', `${kpi.name} chart for ${sourceLabel.textContent}`);

        if (!points.length && !hasRangeData && !hasSentimentData && !hasStackedData && !hasLearningCurveData) {
          if (element.classList.contains('js-plotly-plot') && typeof Plotly !== 'undefined') {
            Plotly.purge(element);
          }
          element.textContent = kpi.sourceIndependent
            ? 'Awaiting data.'
            : `No data available for ${selectedSource}`;
        } else if (!element.classList.contains('js-plotly-plot')
          || element.textContent === 'Awaiting data.'
          || element.textContent.startsWith('No data available for ')) {
          element.textContent = '';
        }
      });

      if (!chartsWithData.length) return;

      function drawCharts(theme) {
        if (version !== renderVersion) return;
        if (typeof Plotly === 'undefined') {
          console.error('Industry comparison charts could not load Plotly.');
          return;
        }

        chartsWithData.forEach(({ kpi, element, points }) => {
          const sentimentChart = kpi.chartType === 'sentiment'
            ? createSentimentChart(kpi, theme)
            : null;
          const geothermalCapacityPoint = points.find(point => point.source === 'Geothermal');
          const rangeSiteExample = getRangeSiteExample(kpi);
          const traces = sentimentChart
            ? sentimentChart.traces
            : createTraces(kpi, points, theme);
          const capacityChartMargin = { t: 18, r: 18, b: 56, l: 80 };
          const layout = {
            margin: kpi.key === 'capacity' || kpi.key === 'lcoe'
              ? capacityChartMargin
              : kpi.chartType === 'learningCurve'
                ? { t: 68, r: 24, b: 68, l: 66 }
                : kpi.chartType === 'sentiment'
                  ? { t: 28, r: 12, b: 12, l: 12 }
                  : kpi.chartType === 'range'
                    ? kpi.key === 'water-consumption'
                      ? { t: 18, r: 18, b: 60, l: 80 }
                      : kpi.key === 'payback'
                        ? { t: 28, r: 24, b: 76, l: 88 }
                      : { t: 24, r: 18, b: 68, l: 80 }
                    : kpi.key === 'funding'
                      ? { t: 44, r: 20, b: 72, l: 140 }
                : kpi.chartType === 'stacked'
                    ? { t: 16, r: 20, b: 72, l: kpi.key === 'policy' ? 80 : 175 }
                : { t: 18, r: 14, b: 48, l: 58 },
              showlegend: kpi.chartType === 'stacked' || kpi.chartType === 'learningCurve',
                ...(kpi.chartType === 'learningCurve'
                  ? { legend: { orientation: 'h', x: 0, y: 1.14, xanchor: 'left', yanchor: 'bottom', font: { size: 9 } } }
                  : kpi.chartType === 'stacked'
                    ? {
                        legend: {
                          traceorder: 'normal',
                          ...(kpi.key === 'funding'
                            ? { orientation: 'h', x: 0, y: 1.08, xanchor: 'left', yanchor: 'bottom', font: { size: 9 } }
                            : {}),
                        },
                      }
                    : {}),
              barmode: kpi.chartType === 'stacked' ? 'stack' : undefined,
            bargap: kpi.chartType === 'capacity' ? capacityBarGap : undefined,
            annotations: sentimentChart
              ? sentimentChart.annotations
              : kpi.key === 'capacity'
                ? [{
                    x: 'Geothermal (EGS)',
                    y: 80,
                    xref: 'x',
                    yref: 'y',
                    xanchor: 'center',
                    yanchor: 'middle',
                    text: '<b>85%</b>',
                    showarrow: false,
                    font: {
                      size: 12,
                      color: selectedSource === 'Geothermal' ? '#ffffff' : theme.colors.cobalt,
                    },
                  }]
                : kpi.key === 'funding'
                  ? kpi.stackedData.map(item => ({
                    x: item.total,
                    y: item.label,
                    xref: 'x',
                    yref: 'y',
                    xanchor: 'left',
                    yanchor: 'middle',
                    xshift: 4,
                    text: `$${item.total.toLocaleString('en-US')}M`,
                    showarrow: false,
                    font: {
                      size: 10,
                      color: item.source === selectedSource ? theme.colors.cobalt : theme.colors.cadet,
                    },
                  }))
                : undefined,
            shapes: kpi.chartType === 'capacity' && kpi.capacityProject && geothermalCapacityPoint
              ? [{
                  type: 'line',
                  xref: 'paper',
                  yref: 'y',
                  x0: capacityPlotDomain[0]
                    + ((capacityPlotDomain[1] - capacityPlotDomain[0]) / (points.length * 2))
                    + (capacityErrorBarCapHalfWidth / (element.clientWidth - capacityChartMargin.l - capacityChartMargin.r)),
                  x1: (capacityProjectDomain[0] + capacityProjectDomain[1]) / 2,
                  y0: kpi.capacityProject.value,
                  y1: kpi.capacityProject.value,
                  layer: 'below',
                  line: { color: theme.colors.cobalt, width: 1.5 },
                }]
              : undefined,
            xaxis: kpi.chartType === 'learningCurve'
              ? {
                    type: 'log',
                    title: { text: 'Cumulative Capacity (MW)', font: { size: 11 } },
                    range: [Math.log10(35000), Math.log10(1500000)],
                    tickmode: 'array',
                    tickvals: [50000, 100000, 500000, 1000000],
                    ticktext: ['50,000', '100,000', '500,000', '1,000,000'],
                    tickfont: { size: 10 },
                }
              : kpi.chartType === 'range'
              ? {
                    title: { text: kpi.rangeAxisTitle, font: { size: 11 } },
                  range: [0, kpi.rangeAxisMax || Math.max(...getChartRangeData(kpi).map(range => range.upper)) * 1.1],
                  tickprefix: kpi.rangePrefix || '',
                  tickfont: { size: 10 },
                  automargin: true,
                }
              : kpi.chartType === 'capacity'
                    ? { type: 'category', domain: capacityPlotDomain, tickfont: { size: 10 }, automargin: true }
                : kpi.chartType === 'stacked'
                      ? {
                          title: { text: kpi.stackedAxisTitle || 'Federal Support ($M)', font: { size: 11 } },
                          ...(kpi.key === 'funding'
                            ? { range: [0, Math.max(...kpi.stackedData.map(item => item.total)) * 1.25] }
                            : {}),
                          tickprefix: kpi.stackedUnit === '$M' ? '$' : undefined,
                          automargin: true,
                        }
                : kpi.categoryOrder
                  ? { type: 'category', categoryorder: 'array', categoryarray: kpi.categoryOrder, automargin: true }
              : kpi.chartType === 'scatter' && kpi.chartMode === 'markers'
                ? { title: kpi.unit ? { text: kpi.unit, font: { size: 11 } } : undefined }
                : {},
            ...(kpi.chartType === 'capacity'
              ? { xaxis2: {
                  type: 'linear',
                  anchor: 'y',
                  side: 'top',
                  domain: capacityProjectDomain,
                  range: [0, 1],
                  visible: false,
                  fixedrange: true,
                } }
              : {}),
            ...(rangeSiteExample
              ? { yaxis2: {
                  type: 'linear',
                  overlaying: 'y',
                  range: [getChartRangeData(kpi).length - 0.5, -0.5],
                  visible: false,
                  fixedrange: true,
                } }
              : {}),
            yaxis: kpi.chartType === 'learningCurve'
              ? {
                  type: 'log',
                  title: { text: 'LCOE (USD/MWh)', font: { size: 11 } },
                  range: [Math.log10(35), Math.log10(600)],
                  tickmode: 'array',
                  tickvals: [40, 60, 80, 100, 200, 400, 600],
                  ticktext: ['40', '60', '80', '100', '200', '400', '600'],
                  tickfont: { size: 10 },
                }
              : kpi.chartType === 'range'
              ? {
                  type: 'category',
                  categoryorder: 'array',
                  categoryarray: getChartRangeData(kpi).map(range => range.label || range.technology),
                  ...(rangeSiteExample
                    ? { range: [getChartRangeData(kpi).length - 0.5, -0.5] }
                    : { autorange: 'reversed' }),
                  tickfont: { size: 10 },
                  automargin: true,
                }
              : kpi.chartType === 'capacity'
                ? {
                    range: [0, 100],
                    dtick: 20,
                    ticksuffix: '%',
                    title: { text: 'Capacity Factor (%)', font: { size: 11 } },
                    tickfont: { size: 10 },
                    automargin: true,
                  }
              : kpi.chartType === 'stacked'
                ? {
                    type: 'category',
                    categoryorder: 'array',
                    categoryarray: kpi.stackedData.map(item => item.label),
                    autorange: 'reversed',
                    automargin: true,
                  }
              : kpi.yAxisTitle
                ? {
                    title: { text: kpi.yAxisTitle, font: { size: 11 } },
                    range: [0, Math.max(...points.map(point => point.value)) * 1.15],
                    rangemode: 'tozero',
                    automargin: true,
                  }
              : kpi.chartType === 'scatter' && kpi.chartMode === 'markers'
                ? { type: 'category', automargin: true }
                : {},
          };

          theme.plot(element, traces, layout, { displayModeBar: false })
            .then(() => {
              if (version === renderVersion) bindSourcePointClick(element, kpi);
            })
            .catch(error => console.error(`Chart rendering failed for ${kpi.name}:`, error));
        });
      }

      if (getChartTheme()) {
        drawCharts(getChartTheme());
        return;
      }

      if (!themePromise) {
        themePromise = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'js/chart-theme.js';
          script.onload = () => {
            const theme = getChartTheme();
            if (theme) resolve(theme);
            else reject(new Error('ChartTheme did not initialize.'));
          };
          script.onerror = () => reject(new Error('Could not load ChartTheme.'));
          document.head.appendChild(script);
        });
      }

      themePromise.then(drawCharts).catch(error => {
        console.error('Industry comparison charts could not load ChartTheme:', error);
      });
    }

    container.querySelectorAll('.power-comparison-source-button').forEach(button => {
      button.addEventListener('click', () => {
        selectedSource = button.dataset.source;
        container.querySelectorAll('.power-comparison-source-button').forEach(option => {
          const selected = option === button;
          option.classList.toggle('active', selected);
          option.setAttribute('aria-pressed', String(selected));
        });
        renderKpiCharts();
      });
    });

    renderKpiCharts();
    container.querySelector('.power-comparison-export').addEventListener('click', () => window.print());
  },
});
