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

// These summaries are drawn only from the existing public homepage.
export const caseStudies: CaseStudy[] = [
  {
    slug: "power-distribution-planning",
    title: "Extreme Weather Planning for Power Distribution Grids",
    subtitle: "MSc Project · Imperial College London",
    description: "Explored planning approaches for extreme weather events on the power system distribution grid, combining optimisation and engineering decision-making.",
    tags: ["Optimisation", "Power Systems", "Resilience"],
    role: "MSc project",
    highlights: [],
    problem: "Planning for extreme weather events in power distribution grids.",
    contributions: [],
    approach: [],
    results: [],
    limitations: [],
    figures: [],
    sources: [],
  },
  {
    slug: "dam-temperature-monitoring",
    title: "Temperature Monitoring System for Diode Area Melting",
    subtitle: "BEng Final-Year Project · University of Sheffield",
    description: "Developed a temperature monitoring system based on a two-colour photodiode and LabVIEW, demonstrating a lower-data alternative to high-resolution infrared sensing.",
    tags: ["LabVIEW", "Java", "Instrumentation", "Electronics"],
    role: "BEng final-year project",
    highlights: [],
    problem: "Temperature monitoring for diode area melting.",
    contributions: [],
    approach: [],
    results: [],
    limitations: [],
    figures: [],
    sources: [],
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
