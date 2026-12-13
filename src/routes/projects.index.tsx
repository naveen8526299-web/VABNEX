import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Reveal";
import { CTA, ProjectGrid } from "@/components/site/Sections";
import { images } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead(
      "Projects",
      "Concepts, research and prototypes from VABNEX Innovations, each clearly marked with its current status.",
      "/projects",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Projects & prototypes"
        title="From concept to prototype."
        intro="Each project is marked honestly with its current stage: Concept, Research, Prototype, In Development or Completed."
        image={images.lab}
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <ProjectGrid filterable />
      </section>
      <CTA />
    </>
  ),
});
