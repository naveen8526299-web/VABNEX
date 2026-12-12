import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/site/Forms";
import { PageHero } from "@/components/site/Reveal";
import { images } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("Contact", "Have an idea? Get in touch with VABNEX Innovations.", "/contact"),
  component: () => (
    <>
      <PageHero
        eyebrow="Contact"
        title="Have an Idea? Let's Build It."
        intro="Tell us what you're thinking about — collaboration, research, or a question about our work."
        image={images.secure}
      />
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1fr_2fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <Mail className="h-5 w-5 text-accent" />
            <p className="mt-3 text-sm font-medium">Official email</p>
            <p className="text-sm text-muted-foreground">To be confirmed</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <MapPin className="h-5 w-5 text-accent" />
            <p className="mt-3 text-sm font-medium">Business address</p>
            <p className="text-sm text-muted-foreground">To be confirmed</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm font-medium">Social</p>
            <p className="mt-1 text-sm text-muted-foreground">
              LinkedIn, Instagram, GitHub and YouTube links will be added once confirmed.
            </p>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <ContactForm />
        </div>
      </section>
    </>
  ),
});
