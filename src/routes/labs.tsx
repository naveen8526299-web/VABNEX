import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Reveal";
import { CTA, LabShowcase, ProcessTimeline } from "@/components/site/Sections";
import { images } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/labs")({
  head: () =>
    pageHead(
      "Innovation Labs",
      "VABNEX Labs: research, experimentation, prototypes and emerging technologies.",
      "/labs",
    ),
  component: () => (
    <>
      <PageHero
        eyebrow="Innovation labs"
        title="Ideas Are Only the Beginning."
        intro="Our process for taking real-world challenges from first question to working prototype."
        image={images.robotics}
      />
      <ProcessTimeline />
      <LabShowcase />
      <CTA />
    </>
  ),
});
