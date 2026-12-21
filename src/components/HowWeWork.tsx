import { SectionHeader } from "@/components/ui/Section";
import Steps from "@/components/ui/Steps";
import { CONTAINER, SECTION } from "@/components/ui/layout";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";

/** One four-step process for all three pillars. */
export default function HowWeWork({ index }: { index: number }) {
    return (
        <section id="process" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="How we work"
                    title="The same four steps for every project"
                    lead="Whether it is a website, custom software, a security review or the Lead Response System."
                />
                <Steps steps={HOW_IT_WORKS_STEPS} />
            </div>
        </section>
    );
}
