import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import {
  CTA,
  LabShowcase,
  ProcessTimeline,
  ProjectGrid,
  TeamGrid,
  TechGrid,
} from "@/components/site/Sections";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SafeImage } from "@/components/site/SafeImage";
import { images, values } from "@/lib/content";
import { pageHead } from "@/lib/seo";

const HeroScene = lazy(() => import("@/components/site/HeroScene"));

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Engineering the Future",
      "VABNEX Innovations — an emerging technology venture in AI, software, robotics and emerging technologies. Building the Next Generation.",
      "/",
    ),
  component: Index,
});

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useCan3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (gl) {
      setOk(true);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }, []);
  return ok;
}

function Hero() {
  const can3D = useCan3D();
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <SafeImage
        src={images.hero}
        alt=""
        fetchPriority="high"
        width={1600}
        height={900}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30" />
      <div className="grid-bg absolute inset-0 opacity-30" />
      <div className="absolute inset-0 opacity-45 md:left-1/3 md:opacity-100" aria-hidden="true">
        <ClientOnly>
          {can3D && (
            <SceneErrorBoundary>
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            </SceneErrorBoundary>
          )}
        </ClientOnly>
      </div>
      <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-6 pt-28 pb-16">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-accent animate-fade-up">
          Building the Next Generation.
        </p>
        <h1 className="text-[2.5rem] font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl animate-fade-up">
          ENGINEERING
          <br />
          <span className="text-gradient">THE FUTURE.</span>
        </h1>
        <p
          className="mt-8 max-w-xl text-lg text-muted-foreground animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          Transforming ambitious ideas into intelligent technologies, innovative products, and
          solutions for the next generation.
        </p>
        <div
          className="pointer-events-auto mt-10 flex flex-wrap gap-3 animate-fade-up"
          style={{ animationDelay: "350ms" }}
        >
          <Link
            to="/about"
            className="rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground transition hover:glow"
          >
            Explore Our Vision
          </Link>
          <Link
            to="/technologies"
            className="rounded-full border border-foreground/25 bg-background/30 px-8 py-3.5 backdrop-blur transition hover:bg-background/60"
          >
            Discover Innovation
          </Link>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        Scroll
      </div>
    </section>
  );
}

function About() {
  const items = [
    ["Who We Are", "An emerging technology venture driven by curiosity and engineering."],
    ["What We Believe", "Technology should be practical, accessible, reliable and responsible."],
    ["Why We Build", "To turn ambitious ideas into experiences that create real-world impact."],
  ];
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-2 lg:items-center">
      <div>
        <SectionHeading
          eyebrow="About VABNEX"
          title="Beyond Technology. Towards Possibility."
          intro="VABNEX Innovations is an emerging technology venture driven by curiosity, engineering, and the ambition to build meaningful solutions. We explore intelligent software, artificial intelligence, automation, and emerging technologies to turn ideas into practical experiences."
        />
        <div className="mt-10 space-y-6">
          {items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100} className="border-l-2 border-accent/50 pl-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
        <Link to="/about" className="mt-10 inline-block text-sm text-accent hover:underline">
          Read our vision and mission →
        </Link>
      </div>
      <Reveal className="relative">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-linear-to-br from-secondary to-deep ring-1 ring-border">
          <SafeImage
            src={images.ai}
            alt="AI research environment with holographic neural network"
            loading="lazy"
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card/90 p-6 backdrop-blur md:block">
          <p className="text-xs uppercase tracking-widest text-accent">Core values</p>
          <p className="mt-2 max-w-60 text-sm text-muted-foreground">{values.join(" · ")}</p>
        </div>
      </Reveal>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <About />
      <TechGrid />
      <ProcessTimeline />
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Projects & prototypes" title="Concepts we're working on." />
          <Link to="/projects" className="text-sm text-accent hover:underline">
            All projects →
          </Link>
        </div>
        <div className="mt-14">
          <ProjectGrid />
        </div>
      </section>
      <LabShowcase />
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHeading eyebrow="Our people" title="Driven by Curiosity. United by Innovation." />
        <div className="mt-14">
          <TeamGrid />
        </div>
        <Link
          to="/careers"
          className="mt-10 inline-block rounded-full border border-border px-7 py-3 text-sm hover:bg-secondary"
        >
          Become Part of Our Journey
        </Link>
      </section>
      <CTA />
    </>
  );
}
