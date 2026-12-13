import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  FlaskConical,
  GraduationCap,
  Linkedin,
  ShieldCheck,
  User,
} from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import {
  images,
  processSteps,
  projects,
  team,
  technologies,
  type ProjectStatus,
  type Tech,
} from "@/lib/content";
import { Reveal, SectionHeading } from "./Reveal";
import { SafeImage } from "./SafeImage";

const icons = {
  brain: Brain,
  code: Code2,
  bot: Bot,
  shield: ShieldCheck,
  flask: FlaskConical,
  grad: GraduationCap,
};

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`card-border group relative overflow-hidden rounded-2xl bg-card transition-transform duration-200 ${className ?? ""}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--accent) 14%, transparent), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}

export function TechCard({ t, i }: { t: Tech; i: number }) {
  const Icon = icons[t.icon];
  return (
    <Reveal delay={i * 80}>
      <TiltCard className="h-full p-8">
        <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-primary/40 to-accent/20 ring-1 ring-accent/30">
          <Icon className="h-7 w-7 text-accent" />
        </div>
        <h3 className="text-xl font-semibold">{t.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.short}</p>
        <Link
          to="/technologies/$slug"
          params={{ slug: t.slug }}
          className="relative mt-6 inline-flex items-center gap-2 text-sm text-accent"
        >
          Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </TiltCard>
    </Reveal>
  );
}

export function TechGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <SectionHeading
        eyebrow="Technology ecosystem"
        title="Six focus areas. One direction."
        intro="Planned technology focus areas we're exploring and building toward — not established subsidiaries."
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((t, i) => (
          <TechCard key={t.slug} t={t} i={i} />
        ))}
      </div>
    </section>
  );
}

export function ProcessTimeline() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-deep py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Innovation process" title="Ideas Are Only the Beginning." />
        <div className="relative mt-16">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-linear-to-r from-transparent via-accent/60 to-transparent lg:block" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map(([n, title, d], i) => (
              <Reveal key={n} delay={i * 100}>
                <li className="relative">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-background font-display text-sm text-accent glow">
                    {n}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
      {status}
    </span>
  );
}

export function ProjectGrid({ filterable = false }: { filterable?: boolean }) {
  const [stage, setStage] = useState<"All" | ProjectStatus>("All");
  const stages: readonly ("All" | ProjectStatus)[] = ["All", "Concept", "Research", "Prototype"];
  const visible = stage === "All" ? projects : projects.filter((p) => p.status === stage);

  return (
    <div>
      {filterable && (
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by stage"
        >
          {stages.map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={stage === s}
              onClick={() => setStage(s)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                stage === s
                  ? "bg-primary text-primary-foreground glow"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="card-border group block overflow-hidden rounded-2xl bg-card"
            >
              <div className="aspect-[16/9] overflow-hidden bg-linear-to-br from-secondary to-deep">
                <SafeImage
                  src={p.gallery[0]}
                  alt={`${p.name} concept visual`}
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{p.name}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{p.overview}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm text-accent">
                  Learn More{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function TeamGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((m, i) => (
        <Reveal key={m.role} delay={i * 80}>
          <div className="card-border h-full rounded-2xl bg-card p-7">
            <div className="flex aspect-[4/5] items-center justify-center rounded-xl bg-linear-to-br from-secondary to-deep ring-1 ring-border">
              <User className="h-16 w-16 text-muted-foreground/50" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-accent">{m.role}</p>
            <h3 className="mt-2 text-xl font-semibold">Name to be confirmed</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Profile, photograph and biography will be added once this member confirms their
              details.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {m.interests.map((x) => (
                <span
                  key={x}
                  className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                >
                  {x}
                </span>
              ))}
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Linkedin className="h-4 w-4" /> LinkedIn coming soon
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function LabShowcase() {
  const panels = [
    { label: "Neural network", top: "12%", left: "6%" },
    { label: "Robotics model", top: "58%", left: "12%" },
    { label: "Data streams", top: "20%", left: "64%" },
    { label: "Network mesh", top: "62%", left: "70%" },
  ];
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Innovation lab"
          title="Where prototypes take shape."
          intro="A look inside the kind of space we're building toward: workstations, holographic interfaces, robotics and AI visualisation."
        />
        <Reveal className="relative mt-14 aspect-[16/10] overflow-hidden rounded-3xl bg-linear-to-br from-secondary to-deep ring-1 ring-border md:aspect-[16/8]">
          <SafeImage
            src={images.lab}
            alt="Futuristic innovation laboratory with glass workstations and robotics"
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
          {panels.map((p, i) => (
            <div
              key={p.label}
              className="absolute hidden rounded-xl border border-accent/40 bg-deep/60 px-4 py-3 backdrop-blur-md sm:block animate-fade-up"
              style={{ top: p.top, left: p.left, animationDelay: `${i * 200}ms` }}
            >
              <div className="mb-2 h-1 w-16 overflow-hidden rounded bg-secondary">
                <div className="h-full bg-accent" style={{ width: `${40 + i * 15}%` }} />
              </div>
              <p className="text-xs uppercase tracking-widest text-silver">{p.label}</p>
            </div>
          ))}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <p className="max-w-md font-display text-2xl font-semibold md:text-3xl">
              VABNEX Labs — research, experiments and early prototypes.
            </p>
            <Link
              to="/labs"
              className="rounded-full border border-foreground/30 bg-background/40 px-6 py-3 text-sm backdrop-blur hover:bg-background/70"
            >
              Enter the Lab
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-linear-to-br from-primary/30 via-card to-deep p-10 text-center md:p-20">
        <div className="grid-bg absolute inset-0 opacity-30" />
        <h2 className="relative text-4xl font-semibold md:text-6xl">
          Have an Idea? Let's Build It.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-muted-foreground">
          Think Beyond. Build Better. Innovate the Future.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground hover:glow"
          >
            Let's Build Together
          </Link>
          <Link
            to="/careers"
            className="rounded-full border border-border px-8 py-3 hover:bg-secondary"
          >
            Join the Journey
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
