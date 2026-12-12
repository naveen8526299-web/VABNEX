import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";
import { CTA, StatusBadge } from "@/components/site/Sections";
import { projects } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead(loaderData.project.name, loaderData.project.overview, `/projects/${params.slug}`)
      : { meta: [{ title: "Not found — VABNEX" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
      <h1 className="text-4xl font-semibold">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-block text-accent">
        Back to projects
      </Link>
    </div>
  ),
  errorComponent: () => <div className="pt-40 text-center">Something went wrong.</div>,
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  useEffect(() => {
    setActive(0);
  }, [p.slug]);
  const rows = [
    ["Problem being addressed", p.problem],
    ["Proposed solution", p.solution],
  ];
  return (
    <>
      <PageHero eyebrow={p.tagline} title={p.name} intro={p.overview} image={p.gallery[0]} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-2xl bg-linear-to-br from-secondary to-deep ring-1 ring-border">
            <SafeImage
              src={p.gallery[active]}
              alt={`${p.name} gallery image ${active + 1}`}
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="mt-4 flex gap-3" role="tablist" aria-label="Gallery">
            {p.gallery.map((g, i) => (
              <button
                key={g + i}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Show image ${i + 1}`}
                onClick={() => setActive(i)}
                className={`w-28 overflow-hidden rounded-lg bg-linear-to-br from-secondary to-deep ring-2 transition ${active === i ? "ring-accent" : "ring-transparent opacity-60 hover:opacity-100"}`}
              >
                <SafeImage
                  src={g}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Gallery images are illustrative concept visuals, not product photos.
          </p>
          <div className="mt-12 space-y-10">
            {rows.map(([t, d]) => (
              <div key={t}>
                <h2 className="text-2xl font-semibold">{t}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit space-y-8 rounded-2xl border border-border bg-card p-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Status</p>
            <div className="mt-3">
              <StatusBadge status={p.status} />
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Technology stack
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-secondary px-3 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Link
            to="/contact"
            className="block rounded-full bg-primary py-3 text-center text-sm font-medium text-primary-foreground hover:glow"
          >
            Collaborate on this
          </Link>
          <Link to="/projects" className="block text-center text-sm text-accent">
            ← All projects
          </Link>
        </aside>
      </section>
      <CTA />
    </>
  );
}
