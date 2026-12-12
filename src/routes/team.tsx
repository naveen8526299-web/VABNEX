import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Reveal";
import { TeamGrid } from "@/components/site/Sections";
import { images } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/team")({
  head: () => pageHead("Our Team", "The founding team of VABNEX Innovations.", "/team"),
  component: () => (
    <>
      <PageHero
        eyebrow="Our people"
        title="Driven by Curiosity. United by Innovation."
        intro="Our founding leadership roles. Member profiles will be published once each person confirms their details."
        image={images.lab}
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <TeamGrid />
        <div className="mt-14 text-center">
          <Link
            to="/careers"
            className="rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground hover:glow"
          >
            Become Part of Our Journey
          </Link>
        </div>
      </section>
    </>
  ),
});
