import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead("Terms and Conditions", "Terms for using the VABNEX Innovations website.", "/terms"),
  component: () => (
    <article className="mx-auto max-w-3xl space-y-6 px-6 pt-36 pb-24 leading-relaxed text-muted-foreground">
      <h1 className="text-5xl font-semibold text-foreground">Terms and Conditions</h1>
      <p>This is a draft and should be reviewed before launch.</p>
      <h2 className="text-2xl font-semibold text-foreground">Use of this website</h2>
      <p>
        Content on this site describes our areas of interest, concepts and prototypes. It is
        provided for information only and does not represent commercial products or offers.
      </p>
      <h2 className="text-2xl font-semibold text-foreground">Intellectual property</h2>
      <p>
        The VABNEX name, logo and site content belong to VABNEX Innovations unless stated otherwise.
      </p>
    </article>
  ),
});
