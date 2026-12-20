import { CONTAINER, H2, LEAD, SECTION } from "@/components/ui/layout";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

interface SectionProps {
    id?: string;
    /** Background: "paper" (default), "surface" (white) or "none" to inherit. */
    tone?: "paper" | "surface" | "none";
    /** Draw a hairline above the section. */
    divided?: boolean;
    className?: string;
    ariaLabel?: string;
    children: React.ReactNode;
}

const TONES = { paper: "bg-paper", surface: "bg-surface", none: "" } as const;

/** A page section with the standard padding and container. */
export function Section({ id, tone = "paper", divided = false, className = "", ariaLabel, children }: SectionProps) {
    return (
        <section id={id} aria-label={ariaLabel} className={`${SECTION} ${TONES[tone]} ${divided ? "border-t border-line" : ""} ${className}`}>
            <div className={CONTAINER}>{children}</div>
        </section>
    );
}

interface SectionHeaderProps {
    index?: number;
    label: string;
    title: React.ReactNode;
    lead?: React.ReactNode;
    className?: string;
}

/** Index label + H2 + optional lead paragraph. */
export function SectionHeader({ index, label, title, lead, className = "mb-12 md:mb-16" }: SectionHeaderProps) {
    return (
        <Reveal className={`max-w-3xl ${className}`}>
            <SectionLabel index={index}>{label}</SectionLabel>
            <h2 className={H2}>{title}</h2>
            {lead && <p className={`mt-5 ${LEAD}`}>{lead}</p>}
        </Reveal>
    );
}
