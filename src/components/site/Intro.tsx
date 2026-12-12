import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";

/** Short cinematic intro shown once per session; skippable and off for reduced motion. */
export function Intro() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const skipTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (
      sessionStorage.getItem("vx-intro") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("vx-intro", "1");
    const t1 = setTimeout(() => setLeaving(true), 2200);
    const t2 = setTimeout(() => setShow(false), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [show]);

  useEffect(() => {
    return () => {
      if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    };
  }, []);

  if (!show) return null;

  const skip = () => {
    setLeaving(true);
    if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    skipTimerRef.current = setTimeout(() => setShow(false), 400);
  };
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-deep transition-opacity duration-500 ${leaving ? "opacity-0" : "opacity-100"}`}
    >
      <div className="relative">
        <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-primary/30 blur-3xl" />
        <LogoMark className="h-24 w-24 animate-fade-up" />
      </div>
      <p
        className="mt-8 font-display text-sm uppercase tracking-[0.4em] text-silver animate-fade-up"
        style={{ animationDelay: "400ms" }}
      >
        Building the Next Generation.
      </p>
      <button
        type="button"
        onClick={skip}
        className="absolute bottom-8 right-8 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
      >
        Skip intro
      </button>
    </div>
  );
}
