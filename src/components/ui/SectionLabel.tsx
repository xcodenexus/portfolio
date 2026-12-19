interface SectionLabelProps {
    children: React.ReactNode;
    /** "accent" colours the whole label orange. "muted" keeps the text grey and only the ✱ orange. */
    tone?: "accent" | "muted" | "onDark";
    className?: string;
}

const TONES = {
    accent: "text-accent-strong",
    muted: "text-gray-500",
    onDark: "text-accent",
} as const;

/** Small uppercase section label with the orange ✱ marker. */
export default function SectionLabel({ children, tone = "accent", className = "mb-6" }: SectionLabelProps) {
    return (
        <p className={`flex items-center gap-2 uppercase tracking-[0.2em] font-bold text-xs ${TONES[tone]} ${className}`}>
            <span aria-hidden="true" className="text-lg leading-none text-accent">✱</span>
            {children}
        </p>
    );
}
