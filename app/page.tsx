import Link from "next/link";
import { caseStudies } from "@/lib/projects";
type PortfolioData = {
  name: string;
  headline: string;
  summary: string;
  focusAreas: string[];
  education: { school: string; degree: string }[];
  languages: string[];
  projects: {
    slug?: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
  }[];
  experience: {
    role: string;
    org: string;
    period: string;
    bullets: string[];
  }[];
  skills: string[];
  contact: {
    email: string;
    location: string;
    intro: string;
  };
};

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  dark?: boolean;
};

import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
  dark?: boolean;
};

type InfoCardProps = {
  label: string;
  value: string;
  muted?: boolean;
};

const portfolioData: PortfolioData = {
  name: "Yichen Zhu",
  headline: "Electrical & Electronic Engineering · Data & Optimisation",
  summary:
    "MSc Control and Optimisation graduate with a background in electrical and electronic engineering, combining technical analysis, engineering modelling, and clear cross-cultural communication.",
  focusAreas: [
    "Engineering analysis",
    "Optimisation",
    "Technical support",
    "Data-driven problem solving",
  ],
  education: [
    {
      school: "Imperial College London",
      degree: "MSc Control and Optimisation",
    },
    {
      school: "University of Sheffield",
      degree: "BEng Electrical and Electronic Engineering (First Class Honours)",
    },
  ],
  languages: ["Mandarin Chinese", "English", "French", "Romanian", "Latin"],
  projects: [
    ...caseStudies.map(({ slug, title, subtitle, description, tags }) => ({
      slug, title, subtitle, description, tags,
    })),
  ],
  experience: [
    {
      role: "Freelance Data Analyst",
      org: "Self-employed",
      period: "Nov 2025 – Present",
      bullets: [
        "Developed a Python-based workflow to extract and validate employment-history data from unstructured PDF documents.",
        "Designed confidence scoring and audit-ready outputs for structured analysis.",
      ],
    },
    {
      role: "International Engineering Ambassador",
      org: "University of Sheffield",
      period: "Apr 2022 – Jun 2023",
      bullets: [
        "Led campus tours and Open Day sessions for prospective students and families.",
        "Supported outreach events and lab demonstrations, strengthening public-facing communication.",
      ],
    },
    {
      role: "Field Application Engineer Intern",
      org: "Suzhou Lvson Electronics Technology Co., Ltd",
      period: "Jun 2021 – Sept 2021",
      bullets: [
        "Delivered technical presentations translating product specifications for sales teams.",
        "Supported meetings by interpreting between Mandarin- and English-speaking stakeholders.",
      ],
    },
  ],
  skills: [
    "Python",
    "SQL",
    "Excel",
    "Julia",
    "MATLAB",
    "C/C++",
    "LabVIEW",
    "LTSpice",
    "Optimisation",
    "Power Systems",
    "Data Analysis",
    "Technical Communication",
  ],
  contact: {
    email: "joanna.yc.zhu@gmail.com",
    location: "Cambridge, UK",
    intro:
      "I am interested in graduate and early-career opportunities across engineering, consulting, technical support, and data-focused roles.",
  },
};

function validatePortfolioData(data: PortfolioData | null | undefined): boolean {
  if (!data || typeof data !== "object") return false;
  if (!data.name || !data.summary) return false;
  if (!Array.isArray(data.projects) || !Array.isArray(data.experience)) return false;
  if (!Array.isArray(data.skills) || !Array.isArray(data.languages)) return false;
  return true;
}

function SectionTitle({ eyebrow, title, dark = false }: SectionTitleProps) {
  return (
    <div>
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${dark ? "text-slate-300" : "text-slate-500"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-2 text-3xl font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
    </div>
  );
}

function Pill({ children, dark = false }: PillProps) {
  return (
    <span
      className={
        dark
          ? "rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-100"
          : "rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
      }
    >
      {children}
    </span>
  );
}

function InfoCard({ label, value, muted = false }: InfoCardProps) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={muted ? "mt-1 text-sm text-slate-600" : "mt-1 font-medium text-slate-900"}>
        {value}
      </p>
    </div>
  );
}

export default function PortfolioWebsite() {
  const data: PortfolioData = portfolioData;

  if (!validatePortfolioData(data)) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-2xl font-semibold">Portfolio data unavailable</h1>
          <p className="mt-3 text-slate-600">
            The page could not be rendered because the portfolio content is incomplete.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              {data.headline}
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              {data.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {data.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/CV_Yichen_Zhu.pdf"
                download
                className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5"
              >
                Download CV
              </a>
              <a
                href="#projects"
                className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-200">
            <div className="space-y-4">
              <InfoCard
                label="Focus Areas"
                value={data.focusAreas.join(", ")}
              />
              <div>
                <p className="text-sm text-slate-500">Education</p>
                <div className="mt-2 space-y-2">
                  {data.education.map((item) => (
                    <div key={item.school + item.degree}>
                      <p className="font-medium text-slate-900">{item.school}</p>
                      <p className="text-sm text-slate-600">{item.degree}</p>
                    </div>
                  ))}
                </div>
              </div>
              <InfoCard label="Languages" value={data.languages.join(", ")} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900">About</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            I am interested in roles that sit at the intersection of engineering, modelling, and practical decision-making. My work has ranged from power-system resilience and instrumentation projects to product benchmarking, technical communication, and data analysis. I enjoy turning complex technical information into clear, useful insight.
          </p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <SectionTitle eyebrow="Selected Work" title="Projects" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {data.projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg"
            >
              <p className="text-sm text-slate-500">{project.subtitle}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Pill key={project.title + tag}>{tag}</Pill>
                ))}
              </div>
              {project.slug && (
                <div className="mt-auto pt-6">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900" aria-label={`Read case study: ${project.title}`}>
                    Read case study <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <SectionTitle eyebrow="Experience" title="Professional Highlights" />
            <div className="mt-8 space-y-8">
              {data.experience.map((item) => (
                <div key={item.role + item.org}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                    <p className="text-sm text-slate-500">{item.period}</p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-700">{item.org}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                    {item.bullets.map((bullet, index) => (
                      <li key={item.role + index}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-sm">
            <SectionTitle eyebrow="Toolkit" title="Skills" dark />
            <div className="mt-8 flex flex-wrap gap-3">
              {data.skills.map((skill) => (
                <Pill key={skill} dark>
                  {skill}
                </Pill>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <SectionTitle eyebrow="Contact" title="Let's connect" />
          <p className="mt-4 max-w-2xl leading-8 text-slate-600">
            {data.contact.intro}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoCard label="Email" value={data.contact.email} />
            <InfoCard label="Location" value={data.contact.location} />
          </div>
        </div>
      </section>
    </div>
  );
}
