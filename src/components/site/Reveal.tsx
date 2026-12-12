import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="text-4xl font-semibold leading-tight md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string | undefined;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-36 pb-20">
      {image && (
        <SafeImage
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          fetchPriority="high"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/70 to-background" />
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent animate-fade-up">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] md:text-7xl animate-fade-up">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-up">{intro}</p>
      </div>
    </section>
  );
}
