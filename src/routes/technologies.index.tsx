import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Reveal";
import { CTA, TechCard } from "@/components/site/Sections";
import { images, technologies } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/technologies/")({
  head: () =>
    pageHead(
      "Technology Ecosystem",
      "The planned technology focus areas of VABNEX Innovations: AI, software, robotics, security, labs and learning.",
      "/technologies",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Technology ecosystem"
        title="Six areas we're building toward."
        intro="These are planned technology focus areas and interests for future development — not established commercial divisions."
        image={images.ai}
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((t, i) => (
          <TechCard key={t.slug} t={t} i={i} />
        ))}
      </section>
      <CTA />
    </>
  ),
});
