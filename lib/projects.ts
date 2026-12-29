export type ProjectFigure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  role: string;
  highlights: { value: string; label: string }[];
  problem: string;
  contributions: string[];
  approach: { title: string; detail: string }[];
  results: string[];
  limitations: string[];
  figures: ProjectFigure[];
  sources: { label: string; href?: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "power-distribution-planning",
    title: "Extreme Weather Planning for Power Distribution Grids",
    subtitle: "MSc research project · Imperial College London",
    description: "Modelled hurricane damage and used two-stage optimisation to compare cost-effective investment in grid hardening and backup generation.",
    tags: ["Julia", "JuMP", "MATLAB", "Stochastic optimisation", "Power systems"],
    role: "Individual MSc research project",
    highlights: [
      { value: "33 buses", label: "IEEE test feeder" },
      { value: "900", label: "Modelled hurricane scenarios" },
      { value: "2 stages", label: "Planning and post-event decisions" },
    ],
    problem: "How should a distribution network operator invest before an extreme weather event when the location and extent of damage are uncertain? The aim was to minimise investment and expected post-event costs, rather than simply harden every line or minimise load shedding at any cost.",
    contributions: [
      "Generated hurricane wind and line-damage scenarios and modelled them on the IEEE 33-bus distribution feeder.",
      "Formulated the two-stage planning problem and implemented the optimisation in Julia using JuMP, distinguishing first-stage investments from scenario-dependent operation and repair.",
      "Compared investment strategies and examined the sensitivity of the preferred decisions to hurricane occurrence and load-shedding costs.",
    ],
    approach: [
      { title: "Generate scenarios", detail: "Simulated three hurricane paths over a coastal network and used a wind-field and land-decay model to generate a damage scenario set." },
      { title: "Formulate the decision", detail: "Modelled line hardening and backup distributed generation (DG) siting as investments; used network power-flow constraints and post-event repair, operation and load-shedding decisions." },
      { title: "Compare alternatives", detail: "Evaluated optimal planning against doing nothing, hardening all lines and forcing backup DG investment. Analysed investment, repair and load-shedding costs." },
    ],
    results: [
      "At an assumed annual hurricane occurrence of 0.2, selectively hardening lines was more economical than hardening every line. The optimiser did not select backup DG under that case's cost assumptions.",
      "Forcing a backup DG at bus 3 increased investment by $38,080 while avoiding only about $3,000 in load-shedding costs in that modelled case.",
      "The cost advantage of optimised planning over doing nothing increased as the assumed hurricane occurrence rose from 0.2 to 0.25.",
      "When bus 24 was treated as a critical load with 100 times the base load-shedding penalty, the model selected both nearby line hardening and backup DG. This illustrated how load priority alters the investment decision.",
    ],
    limitations: [
      "The results depend on the assumed hurricane distribution, damage model, investment costs and load-shedding penalties; they are not a forecast for an actual utility.",
      "The IEEE 33-bus feeder is a benchmark, not an operational network. The study focused on economic planning rather than independently validating a resilience metric.",
    ],
    figures: [
      { src: "/projects/grid-plan.webp", width: 833, height: 457, alt: "IEEE 33-bus feeder diagram with selected hardened lines shown in blue", caption: "Optimal investment at an assumed annual hurricane occurrence of 0.2. The blue lines show selected hardening decisions (MSc dissertation, Fig. 3.2)." },
      { src: "/projects/grid-cost-comparison.webp", width: 860, height: 508, alt: "Line chart comparing overall modelled cost for doing nothing and optimal planning at three annual hurricane occurrence values", caption: "The cost gap between no investment and optimised planning widens with assumed annual hurricane occurrence (MSc dissertation, Fig. 3.16)." },
    ],
    sources: [
      { label: "Distribution System Planning Against Extreme Weather Events — MSc dissertation, numerical results and conclusions" },
      { label: "Optimisation code on GitHub", href: "https://github.com/Joanna-yc-zhu/MSc-Project-Optimisation" },
      { label: "Scenario generation code on GitHub", href: "https://github.com/Joanna-yc-zhu/MSc-Project-Senario-generation" },
    ],
  },
  {
    slug: "dam-temperature-monitoring",
    title: "Temperature Monitoring System for Diode Area Melting",
    subtitle: "BEng final-year project · University of Sheffield",
    description: "Investigated fibre-optic two-colour photodiode thermometry as a lower-data approach to monitoring cooling during metal additive manufacturing.",
    tags: ["LabVIEW", "MATLAB", "Instrumentation", "Electronics", "Signal processing"],
    role: "Individual BEng research project",
    highlights: [
      { value: "2 channels", label: "Optical detector outputs" },
      { value: "4", label: "Experimental datasets" },
      { value: "131 K/s", label: "Estimated average cooling rate" },
    ],
    problem: "Cooling behaviour matters in diode area melting (DAM) of Inconel 718. I investigated whether a fibre-coupled two-colour detector could provide useful temperature information without collecting full infrared camera images.",
    contributions: [
      "Designed a protective enclosure for the existing signal-conditioning circuit and fibre, taking account of the fibre bend radius and laboratory connections.",
      "Adapted BNC output connections and investigated instrument communication using NI VISA, LabVIEW and a Keithley 3706 data-acquisition system when the intended cRIO was unavailable.",
      "Collected experimental channel voltages, processed the data in MATLAB and derived a voltage-ratio temperature model to estimate cooling behaviour.",
    ],
    approach: [
      { title: "Integrate the hardware", detail: "Combined the existing two-colour photodiode circuit with an enclosure, fibre routing and instrument connections." },
      { title: "Acquire and process signals", detail: "Collected four datasets with stationary and moving laser-head configurations. Used moving-average processing to reduce errors from sequential channel sampling." },
      { title: "Estimate temperature", detail: "Derived an approximate relationship between the voltage ratio and temperature, using an assumed maximum temperature of 1550 K and ambient endpoint of 300 K." },
    ],
    results: [
      "A cooling curve was estimated from the stationary-head experiment, giving an average cooling rate of approximately 131 K/s.",
      "The moving-head datasets exhibited channel noise and spikes, revealing a key challenge for reliable temperature estimation.",
      "The fibre-coupled arrangement demonstrated a practical way to collect two electrical signals rather than full camera image streams.",
    ],
    limitations: [
      "The temperature model was based on assumed reference temperatures, not independent furnace calibration. The cooling-rate estimate is therefore not a validated measurement of absolute temperature.",
      "The final acquisition method did not demonstrate real-time simultaneous sampling; instrument integration and noise require further work.",
      "A useful next experiment would compare the detector against a calibrated temperature reference and improve synchronisation and shielding.",
    ],
    figures: [
      { src: "/projects/dam-setup.webp", width: 689, height: 546, alt: "Laboratory power supply, protective circuit enclosure and connection hardware on a bench", caption: "Experimental hardware and enclosure used in the project (final report, Fig. 3a)." },
      { src: "/projects/dam-temperature.webp", width: 672, height: 488, alt: "Two channel voltages and calculated temperature over time during a stationary-head cooling experiment", caption: "Estimated temperature from the stationary-head experiment. The temperature curve is model-derived, not independently calibrated (final report, Fig. 4)." },
      { src: "/projects/dam-voltage.webp", width: 666, height: 504, alt: "Two detector voltage signals and their ratio showing fluctuations in the moving-head experiment", caption: "A moving-head experiment illustrates signal variability and noise (final report, Fig. 6)." },
    ],
    sources: [{ label: "Temperature monitoring for diode area melting — BEng final report and interim report" }],
  },
  {
    slug: "product-benchmarking-tool",
    title: "Product Benchmarking Tool",
    subtitle: "Field Application Engineer Internship · Suzhou Lvson Electronics",
    description: "Built a comparison tool to benchmark competing products on specifications and pricing, helping communicate technical advantages in commercial discussions.",
    tags: ["Excel", "Product Analysis", "Technical Communication"],
    role: "Field application engineer internship",
    highlights: [],
    problem: "Comparing competing products on specifications and pricing.",
    contributions: [],
    approach: [],
    results: [],
    limitations: [],
    figures: [],
    sources: [],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((project) => project.slug === slug);
}
