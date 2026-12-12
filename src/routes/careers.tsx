import { createFileRoute } from "@tanstack/react-router";
import { CareerForm } from "@/components/site/Forms";
import { PageHero, Reveal } from "@/components/site/Reveal";
import { images, interestAreas } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "Careers",
      "Join VABNEX Innovations — register your interest in AI, software, design, robotics, research and more.",
      "/careers",
    ),
  component: Careers,
});

function Careers() {
  const tracks = [
    ["Join Our Team", "Register your interest for future roles as they are confirmed."],
    ["Student Innovator Program", "For students who want to learn by building real concepts."],
    ["Collaborate With Us", "Researchers, builders and organisations with shared goals."],
    ["Internship Opportunities", "Hands-on experience, announced when available."],
  ];
  return (
    <>
      <PageHero
        eyebrow="Careers & collaboration"
        title="Build What Comes Next."
        intro="We welcome curious people across technology and business. There are no confirmed open positions right now — register your interest and we'll reach out when opportunities open."
        image={images.robotics}
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <a href="#apply" className="card-border block h-full rounded-2xl bg-card p-7">
                <h2 className="text-lg font-semibold">{t}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-2">
          {interestAreas.map((a) => (
            <span
              key={a}
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground"
            >
              {a}
            </span>
          ))}
        </div>
      </section>
      <section id="apply" className="border-t border-border bg-deep py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-4xl font-semibold">Register your interest</h2>
          <p className="mt-3 mb-10 text-muted-foreground">
            Tell us about yourself and the area you'd like to work in.
          </p>
          <CareerForm />
        </div>
      </section>
    </>
  );
}
