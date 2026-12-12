import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How VABNEX Innovations handles information you share with us.",
      "/privacy",
    ),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-6 px-6 pt-36 pb-24 leading-relaxed text-muted-foreground">
      <h1 className="text-5xl font-semibold text-foreground">Privacy Policy</h1>
      <p>This is a draft policy and should be reviewed before launch.</p>
      <h2 className="text-2xl font-semibold text-foreground">What we collect</h2>
      <p>
        When you use our contact or careers forms, we store the details you enter (such as name,
        email, and message) so we can respond to you.
      </p>
      <h2 className="text-2xl font-semibold text-foreground">How we use it</h2>
      <p>
        We use this information only to reply to your enquiry or application. We do not sell your
        information.
      </p>
      <h2 className="text-2xl font-semibold text-foreground">Your choices</h2>
      <p>You can ask us to view or delete your information at any time using the contact page.</p>
    </article>
  ),
});
