import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";

/** One four-step process for all three pillars. */
export default function HowWeWork() {
    const steps = HOW_IT_WORKS_STEPS;
    return (
        <section id="process" className="bg-[#F8F7F2] px-6 py-28 lg:px-20 lg:py-32">
            <div className="mx-auto max-w-[1400px]">
                <Reveal className="mb-14 max-w-3xl">
                    <SectionLabel tone="muted" className="mb-8">How we work</SectionLabel>
                    <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-black md:text-6xl">The same four steps for every project</h2>
                    <p className="mt-6 text-lg font-medium leading-relaxed text-gray-500">Whether it is a website, a security review or an automation.</p>
                </Reveal>

                <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-6">
                    {steps.map((step, idx) => {
                        const isLast = idx === steps.length - 1;
                        return (
                            <Reveal as="li" key={step.title} delay={idx * 0.1} className="flex gap-5 lg:flex-col">
                                {/* Number plus connector: a vertical rail on phones, a horizontal line on desktop */}
                                <div className="flex flex-col items-center lg:flex-row lg:gap-4">
                                    <span className="w-10 shrink-0 text-5xl font-black leading-none tracking-tighter text-accent-large lg:w-auto lg:text-6xl">
                                        {idx + 1}
                                    </span>
                                    {!isLast && (
                                        <span aria-hidden="true" className="mt-3 min-h-6 w-px flex-1 bg-accent/30 lg:mt-0 lg:h-px lg:min-h-0 lg:w-auto" />
                                    )}
                                </div>
                                <div className="mb-8 flex-1 rounded-sm border border-gray-100 bg-white p-6 lg:mb-0 lg:mt-5">
                                    <h3 className="mb-2 text-lg font-black leading-snug tracking-tight text-black">{step.title}</h3>
                                    <p className="font-medium leading-relaxed text-gray-500">{step.desc}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
