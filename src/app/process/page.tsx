import { processSteps } from "@/content/process";
import { pageMetadata } from "@/lib/seo";
import { LowPolyBackground } from "@/components/LowPolyBackground";
import { NotebookSection } from "@/components/NotebookSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ProcessPath } from "@/components/ProcessPath";
import { PngDoodle } from "@/components/PngDoodle";
import { Doodle } from "@/components/Doodle";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Our Process: 11 Steps from First Doodle to Final Archive",
  description:
    "How EventroneX plans events: consultation, concept, budget, venue, vendors, execution, on-site coordination, evaluation, reporting, follow-up and archive.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <LowPolyBackground className="overflow-hidden py-16 md:py-24" inner="relative">
        <div className="max-w-3xl rounded-2xl bg-paper/88 p-6 shadow-xl backdrop-blur-sm sm:p-10">
          <SectionHeading
            as="h1"
            title="Our workflow"
            className="mb-6 md:mb-8"
            intro="Eleven steps, one sketchbook. Scroll down and watch the plan come together, dot by dot."
          />
          <Doodle name="arrowDown" trigger="mount" delay={1} strokeWidth={4} className="h-20 w-10 text-ink" />
        </div>
        <PngDoodle name="birds" className="absolute right-8 top-6 hidden h-16 w-44 md:block" />
      </LowPolyBackground>

      <NotebookSection aria-label="The eleven steps" className="overflow-hidden">
        <ProcessPath steps={processSteps} className="mx-auto max-w-5xl" />
        <p className="hand-title mt-20 text-center text-4xl">…and then we plan the next one together.</p>
      </NotebookSection>

      <CtaBand title="Ready for step 01?" />
    </>
  );
}
