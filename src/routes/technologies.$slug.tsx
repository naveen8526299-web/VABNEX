import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Reveal";
import { CTA } from "@/components/site/Sections";
import { technologies } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/technologies/$slug")({
  loader: ({ params }) => {
    const tech = technologies.find((t) => t.slug === params.slug);
    if (!tech) throw notFound();
    return { tech };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead(loaderData.tech.name, loaderData.tech.short, `/technologies/${params.slug}`)
      : { meta: [{ title: "Not found — VABNEX" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
      <h1 className="text-4xl font-semibold">Area not found</h1>
      <Link to="/technologies" className="mt-6 inline-block text-accent">
        Back to technologies
      </Link>
    </div>
  ),
  errorComponent: () => <div className="pt-40 text-center">Something went wrong.</div>,
  component: TechPage,
});

function TechPage() {
  const { tech } = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="Planned focus area"
        title={tech.name}
        intro={tech.description}
        image={tech.image}
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-2xl font-semibold">What we're exploring</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tech.areas.map((a) => (
            <div key={a} className="card-border rounded-2xl bg-card p-6 font-display text-lg">
              {a}
            </div>
          ))}
        </div>
        <Link to="/technologies" className="mt-12 inline-block text-sm text-accent hover:underline">
          ← All focus areas
        </Link>
      </section>
      <CTA />
    </>
  );
}
