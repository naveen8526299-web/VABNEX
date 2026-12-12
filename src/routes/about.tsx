import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Reveal, SectionHeading } from "@/components/site/Reveal";
import { CTA } from "@/components/site/Sections";
import { images, values } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Who VABNEX Innovations is, what we believe, and the vision and mission behind our work.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  const blocks = [
    [
      "Who We Are",
      "VABNEX Innovations is an emerging technology venture driven by curiosity, engineering, and the ambition to build meaningful solutions.",
    ],
    [
      "What We Believe",
      "That technology should be practical, accessible, reliable and built responsibly — for people, not just for its own sake.",
    ],
    [
      "Why We Build",
      "Because ideas only matter when they become something real. We build to turn ambition into impact.",
    ],
    [
      "Our Vision",
      "To build intelligent technologies and scalable solutions that help shape a smarter future.",
    ],
    [
      "Our Mission",
      "To transform ambitious ideas into practical, accessible, reliable, and impactful technology.",
    ],
  ];
  return (
    <>
      <PageHero
        eyebrow="About VABNEX"
        title="Beyond Technology. Towards Possibility."
        intro="We explore intelligent software, artificial intelligence, automation, and emerging technologies to turn ideas into practical experiences."
        image={images.hero}
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-2">
        {blocks.map(([t, d], i) => (
          <Reveal key={t} delay={i * 80} className={i === 3 ? "md:col-span-1" : ""}>
            <div className="card-border h-full rounded-2xl bg-card p-8">
              <h2 className="text-2xl font-semibold">{t}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="border-y border-border bg-deep py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Core values" title="What guides every decision." />
          <div className="mt-12 flex flex-wrap gap-3">
            {values.map((v) => (
              <span
                key={v}
                className="rounded-full border border-accent/30 px-6 py-3 font-display text-lg"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
