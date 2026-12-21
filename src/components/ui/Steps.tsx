import Reveal from "@/components/ui/Reveal";

interface Step {
    title: string;
    desc: string;
}

/** Full class names, so Tailwind sees them. */
const COLUMNS: Record<number, string> = {
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
    5: "md:grid-cols-5",
};

interface StepsProps {
    steps: readonly Step[];
    /** Keep the phone layout (a vertical list) at every width, e.g. inside a narrow column. */
    vertical?: boolean;
}

/**
 * Numbered steps joined by a hairline: a vertical list on phones, one aligned
 * row on desktop. Numbers are mono and muted; all text is fully opaque.
 */
export default function Steps({ steps, vertical = false }: StepsProps) {
    if (vertical) return <VerticalSteps steps={steps} />;
    const last = steps.length - 1;
    const fourUp = steps.length === 4;
    return (
        <ol className={`grid grid-cols-1 gap-x-8 ${COLUMNS[steps.length] ?? "md:grid-cols-3"} ${fourUp ? "md:gap-y-12" : ""}`}>
            {steps.map((step, idx) => (
                <Reveal as="li" key={step.title} index={idx} className="relative flex gap-5 pb-10 last:pb-0 md:block md:pb-0">
                    <div className="relative flex shrink-0 flex-col items-center md:mb-6 md:flex-row md:items-center">
                        <StepNumber idx={idx} />
                        {idx !== last && (
                            <>
                                {/* Phones: a rail down to the next step */}
                                <span aria-hidden="true" className="absolute left-1/2 top-8 -bottom-10 w-px -translate-x-1/2 bg-line md:hidden" />
                                {/* Desktop: a line across to the next step (not across a row break on the 2-column tablet layout) */}
                                <span
                                    aria-hidden="true"
                                    className={`ml-3 hidden h-px flex-1 bg-line md:block ${fourUp && idx % 2 === 1 ? "md:hidden lg:block" : ""}`}
                                    style={{ marginRight: "-2rem" }}
                                />
                            </>
                        )}
                    </div>
                    <div className="min-w-0 pt-1 md:pt-0">
                        <h3 className="text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                        <p className="mt-2 leading-relaxed text-body">{step.desc}</p>
                    </div>
                </Reveal>
            ))}
        </ol>
    );
}

function StepNumber({ idx }: { idx: number }) {
    return (
        <span className="flex size-8 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs text-muted">
            {String(idx + 1).padStart(2, "0")}
        </span>
    );
}

/** The phone layout at every width: numbers down the left, joined by a rail. */
function VerticalSteps({ steps }: { steps: readonly Step[] }) {
    const last = steps.length - 1;
    return (
        <ol>
            {steps.map((step, idx) => (
                <Reveal as="li" key={step.title} index={idx} className="relative flex gap-5 pb-8 last:pb-0">
                    <div className="relative flex shrink-0 flex-col items-center">
                        <StepNumber idx={idx} />
                        {idx !== last && <span aria-hidden="true" className="absolute left-1/2 top-8 -bottom-8 w-px -translate-x-1/2 bg-line" />}
                    </div>
                    <div className="min-w-0 pt-1">
                        <h3 className="text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-body">{step.desc}</p>
                    </div>
                </Reveal>
            ))}
        </ol>
    );
}
