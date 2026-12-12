import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { interestAreas } from "@/lib/content";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition focus:border-accent focus:ring-2 focus:ring-ring/40";
type Status = { kind: "idle" | "sending" | "done" | "error"; msg?: string };

async function submitSupabaseRow(
  insert: () => PromiseLike<{ error: unknown }>,
  errorMessage: string,
): Promise<string | null> {
  try {
    const { error } = await insert();
    return error ? errorMessage : null;
  } catch {
    return errorMessage;
  }
}

function useSpamGuard() {
  const started = useRef(Date.now());
  return (fd: FormData) =>
    String(fd.get("website") ?? "") === "" && Date.now() - started.current > 2500;
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block" htmlFor={name}>
      <span className="mb-2 block text-sm text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
const Honeypot = () => (
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    className="hidden"
    aria-hidden="true"
  />
);

function Result({ s }: { s: Status }) {
  if (s.kind === "done")
    return (
      <p role="status" className="rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm">
        {s.msg}
      </p>
    );
  if (s.kind === "error")
    return (
      <p role="alert" className="text-sm text-destructive">
        {s.msg}
      </p>
    );
  return null;
}

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  organization: z.string().trim().max(150),
  subject: z.string().trim().min(1, "Please add a subject").max(200),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(5000),
});

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const human = useSpamGuard();
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = contactSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    if (!human(fd)) {
      setStatus({ kind: "error", msg: "Please wait a moment and try again." });
      return;
    }
    setStatus({ kind: "sending" });
    const { organization, ...rest } = parsed.data;
    const errorMsg = await submitSupabaseRow(
      () =>
        supabase.from("contact_messages").insert({ ...rest, organization: organization || null }),
      "Your message couldn't be sent. Please try again.",
    );
    if (errorMsg) {
      setStatus({ kind: "error", msg: errorMsg });
      return;
    }
    form.reset();
    setStatus({
      kind: "done",
      msg: "Thank you — your message has been received. We'll get back to you.",
    });
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors["name"]}>
          <input id="name" name="name" className={field} autoComplete="name" />
        </Field>
        <Field label="Email" name="email" error={errors["email"]}>
          <input id="email" name="email" type="email" className={field} autoComplete="email" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Organization (optional)" name="organization">
          <input id="organization" name="organization" className={field} />
        </Field>
        <Field label="Subject" name="subject" error={errors["subject"]}>
          <input id="subject" name="subject" className={field} />
        </Field>
      </div>
      <Field label="Message" name="message" error={errors["message"]}>
        <textarea id="message" name="message" rows={6} className={field} />
      </Field>
      <SubmitButton sending={status.kind === "sending"}>Send Message</SubmitButton>
      <Result s={status} />
    </form>
  );
}

const careerSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  skills: z.string().trim().min(2, "Tell us your key skills").max(1000),
  area_of_interest: z.string().min(1, "Choose an area"),
  portfolio_url: z.union([
    z.literal(""),
    z.string().trim().url("Enter a full link, e.g. https://…").max(500),
  ]),
  message: z.string().trim().max(5000),
});

export function CareerForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const human = useSpamGuard();
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = careerSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    if (!human(fd)) {
      setStatus({ kind: "error", msg: "Please wait a moment and try again." });
      return;
    }
    setStatus({ kind: "sending" });
    const d = parsed.data;
    const errorMsg = await submitSupabaseRow(
      () =>
        supabase
          .from("career_applications")
          .insert({ ...d, portfolio_url: d.portfolio_url || null, message: d.message || null }),
      "Your application couldn't be sent. Please try again.",
    );
    if (errorMsg) {
      setStatus({ kind: "error", msg: errorMsg });
      return;
    }
    form.reset();
    setStatus({
      kind: "done",
      msg: "Thank you — your interest has been recorded. We'll reach out when a matching opportunity opens.",
    });
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors["name"]}>
          <input id="name" name="name" className={field} autoComplete="name" />
        </Field>
        <Field label="Email" name="email" error={errors["email"]}>
          <input id="email" name="email" type="email" className={field} autoComplete="email" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Area of interest" name="area_of_interest" error={errors["area_of_interest"]}>
          <select id="area_of_interest" name="area_of_interest" className={field} defaultValue="">
            <option value="" disabled>
              Select an area
            </option>
            {interestAreas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </Field>
        <Field
          label="Portfolio URL (optional)"
          name="portfolio_url"
          error={errors["portfolio_url"]}
        >
          <input
            id="portfolio_url"
            name="portfolio_url"
            type="url"
            className={field}
            placeholder="https://"
          />
        </Field>
      </div>
      <Field label="Skills" name="skills" error={errors["skills"]}>
        <input
          id="skills"
          name="skills"
          className={field}
          placeholder="e.g. Python, React, CAD, research"
        />
      </Field>
      <Field label="Message (optional)" name="message">
        <textarea id="message" name="message" rows={5} className={field} />
      </Field>
      <SubmitButton sending={status.kind === "sending"}>Submit Application</SubmitButton>
      <Result s={status} />
    </form>
  );
}

function SubmitButton({ sending, children }: { sending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className={cn(
        "rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:glow disabled:opacity-60",
      )}
    >
      {sending ? "Sending…" : children}
    </button>
  );
}
