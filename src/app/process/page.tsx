import { processSteps } from "@/content/process";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProcessPath } from "@/components/ProcessPath";
import { CtaBand } from "@/components/CtaBand";
import { SplitText } from "@/components/fx/SplitText";

export const metadata = pageMetadata({
  title: "Our Process: 11 Steps from First Doodle to Final Archive",
  description:
    "How EventroneX plans events: consultation, concept, budget, venue, vendors, execution, on-site coordination, evaluation, reporting, follow-up and archive.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        kicker="Process — 11 steps"
        title="Our *workflow*"
        intro="Eleven steps, one sketchbook. Scroll down and watch the plan come together, dot by dot."
        marquee="Eleven steps, one sketchbook"
      />

      <section aria-label="The eleven steps" className="grid-bg relative overflow-hidden py-24 md:py-32">
        <div className="shell">
          <ProcessPath steps={processSteps} className="mx-auto max-w-5xl" />
          <SplitText
            as="p"
            text="…and then we plan the *next one* together."
            className="display mx-auto mt-28 max-w-4xl text-center text-5xl sm:text-7xl"
          />
        </div>
      </section>

      <CtaBand title="Ready for step 01?" />
    </>
  );
}
