interface SectionLabelProps {
    children: React.ReactNode;
    /** Position of the section on its page: shown as "01 — Label". */
    index?: number;
    /** "onDark" for the dark call-to-action block. */
    tone?: "muted" | "onDark";
    className?: string;
}

const TONES = {
    muted: "text-muted",
    onDark: "text-gray-400",
} as const;

/** Small mono index label above a section heading, e.g. "02 — Proof". */
export default function SectionLabel({ children, index, tone = "muted", className = "mb-5" }: SectionLabelProps) {
    return (
        <p className={`text-label ${TONES[tone]} ${className}`}>
            {index !== undefined && (
                <>
                    <span>{String(index).padStart(2, "0")}</span>
                    <span aria-hidden="true"> — </span>
                    <span className="sr-only">: </span>
                </>
            )}
            {children}
        </p>
    );
}
