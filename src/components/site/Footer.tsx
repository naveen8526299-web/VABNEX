import { Link } from "@tanstack/react-router";
import { navLinks, technologies } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-deep">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            An emerging technology venture exploring AI, software, automation and emerging
            technologies. Building the Next Generation.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Navigate</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Technology areas</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {technologies.map((t) => (
              <li key={t.slug}>
                <Link
                  to="/technologies/$slug"
                  params={{ slug: t.slug }}
                  className="hover:text-foreground"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Connect</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Official email, address and social links (LinkedIn, Instagram, GitHub, YouTube) will
            appear here once confirmed.
          </p>
          <Link to="/contact" className="mt-4 inline-block text-sm text-accent hover:underline">
            Send us a message →
          </Link>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} VABNEX Innovations. Think Beyond. Build Better. Innovate
            the Future.
          </p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
