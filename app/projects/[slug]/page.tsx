import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  return project ? { title: `${project.title} | Yichen Zhu`, description: project.description } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <Link href="/" className="hover:text-slate-900 hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#projects" className="hover:text-slate-900 hover:underline">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-slate-900">Case study</span>
        </nav>

        <header className="rounded-[2rem] bg-slate-900 p-7 text-white sm:p-10">
          <p className="text-sm font-semibold text-slate-300">{project.subtitle}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{project.description}</p>
          <p className="mt-5 text-sm text-slate-300">{project.role}</p>
          <ul aria-label="Technical skills" className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => <li key={tag} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white">{tag}</li>)}
          </ul>
        </header>

        {project.highlights.length > 0 && (
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {project.highlights.map(({ value, label }) => (
            <div key={label} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="mt-2 text-2xl font-bold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>

        )}
        <div className="mt-10 space-y-8">
          {project.contributions.length > 0 && (
          <section aria-labelledby="problem" className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200 sm:p-9">
            <h2 id="problem" className="text-2xl font-semibold">Engineering challenge</h2>
            <p className="mt-4 leading-8 text-slate-600">{project.problem}</p>
            <h3 className="mt-8 text-xl font-semibold">My contribution</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-600">
              {project.contributions.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          )}
          {(project.approach.length > 0) && (
          <section aria-labelledby="method" className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200 sm:p-9">
            <h2 id="method" className="text-2xl font-semibold">Technical approach</h2>
            <ol className="mt-5 grid gap-4 md:grid-cols-3">
              {project.approach.map(({ title, detail }, index) => (
                <li key={title} className="rounded-2xl bg-slate-50 p-5">
                  <p aria-hidden="true" className="text-sm font-semibold text-slate-500">Step {index + 1}</p>
                  <h3 className="mt-2 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{detail}</p>
                </li>
              ))}
            </ol>
          </section>
          )}

          {(project.results.length > 0 || project.figures.length > 0) && (
          <section aria-labelledby="results" className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200 sm:p-9">
            <h2 id="results" className="text-2xl font-semibold">Results and findings</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-600">
              {project.results.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {project.figures.length > 0 && (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {project.figures.map((figure) => (
                  <figure key={figure.src} className="overflow-hidden rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-center bg-white p-3">
                      <Image src={figure.src} width={figure.width} height={figure.height} alt={figure.alt} className="h-auto w-full object-contain" sizes="(max-width: 767px) 90vw, 450px" />
                    </div>
                    <figcaption className="border-t border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">{figure.caption} <a href={figure.src} target="_blank" rel="noreferrer" className="mt-2 block font-medium text-slate-900 underline underline-offset-4">View full figure (opens in a new tab)</a></figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
          )}

          {(project.limitations.length > 0) && (
          <section aria-labelledby="limitations" className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200 sm:p-9">
            <h2 id="limitations" className="text-2xl font-semibold">Limitations and next steps</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-600">
              {project.limitations.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          )}

          {(project.sources.length > 0) && (
          <section aria-labelledby="sources" className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200 sm:p-9">
            <h2 id="sources" className="text-xl font-semibold">Project references</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              {project.sources.map(({ label, href }) => <li key={label}>{href ? <a href={href} className="font-medium text-slate-900 underline underline-offset-4">{label}</a> : label}</li>)}
            </ul>
          </section>
          )}
        </div>

        <nav aria-label="Other projects" className="mt-10 border-t border-slate-200 pt-8">
          <h2 className="text-lg font-semibold">Explore more projects</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {caseStudies.filter(({ slug }) => slug !== project.slug).map((other) => (
              <Link key={other.slug} href={`/projects/${other.slug}`} className="rounded-2xl bg-white p-5 font-medium text-slate-900 ring-1 ring-slate-200 transition hover:ring-slate-500">{other.title} <span aria-hidden="true">→</span></Link>
            ))}
          </div>
          <Link href="/#projects" className="mt-6 inline-block text-sm font-semibold text-slate-700 underline underline-offset-4">Back to all projects</Link>
        </nav>
      </div>
    </main>
  );
}
