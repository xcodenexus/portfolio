import { SectionHeader } from "@/components/ui/Section";
import Steps from "@/components/ui/Steps";
import { CONTAINER, SECTION } from "@/components/ui/layout";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";

/** One four-step process for all three pillars. */
export default function HowWeWork() {
    return (
        <section id="process" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={4}
                    label="How we work"
                    title="The same four steps for every project"
                    lead="Whether it is a website, a security review or an automation."
                />
                <Steps steps={HOW_IT_WORKS_STEPS} />
            </div>
        </section>
    );
}
