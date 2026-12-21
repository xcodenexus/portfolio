/** A calm phone frame and chat bubbles for illustrations. Uses the site's own chat style, not a messaging app's. */

interface PhoneMockProps {
    /** Name in the chat header, e.g. "Your business". */
    title: string;
    subtitle?: string;
    /** Smaller text and padding, for card previews. */
    compact?: boolean;
    className?: string;
    children: React.ReactNode;
}

export default function PhoneMock({ title, subtitle, compact = false, className = "", children }: PhoneMockProps) {
    return (
        <div className={`rounded-[2rem] border border-line-strong bg-surface p-1.5 shadow-xs ${className}`}>
            <div className="overflow-hidden rounded-[1.6rem] border border-line bg-paper">
                <div className={`flex items-center gap-2.5 border-b border-line bg-surface ${compact ? "px-3 py-2" : "px-4 py-3"}`}>
                    <span
                        aria-hidden="true"
                        className={`grid shrink-0 place-items-center rounded-full bg-ink font-mono text-white ${compact ? "size-5 text-[9px]" : "size-8 text-xs"}`}
                    >
                        {title.charAt(0)}
                    </span>
                    <div className="min-w-0 leading-tight">
                        <p className={`truncate font-medium text-ink ${compact ? "text-[11px]" : "text-sm"}`}>{title}</p>
                        {subtitle && <p className={`truncate text-muted ${compact ? "text-[9px]" : "text-xs"}`}>{subtitle}</p>}
                    </div>
                </div>
                <ol className={`flex flex-col ${compact ? "gap-1.5 p-2.5" : "gap-2.5 p-3.5"}`}>{children}</ol>
            </div>
        </div>
    );
}

interface ChatBubbleProps {
    from: "customer" | "business";
    time?: string;
    compact?: boolean;
    className?: string;
    children: React.ReactNode;
}

export function ChatBubble({ from, time, compact = false, className = "", children }: ChatBubbleProps) {
    const isCustomer = from === "customer";
    return (
        <li
            className={`max-w-[85%] whitespace-pre-line rounded-2xl leading-snug ${compact ? "px-2.5 py-1.5 text-[10px]" : "px-3.5 py-2.5 text-[13px]"} ${
                isCustomer ? "self-end rounded-br-md bg-ink text-white" : "self-start rounded-bl-md border border-line bg-surface text-ink"
            } ${className}`}
        >
            <span className="sr-only">{isCustomer ? "Customer: " : "Business: "}</span>
            {children}
            {time && (
                <span className={`mt-1 block text-right font-mono ${compact ? "text-[8px]" : "text-[10px]"} ${isCustomer ? "text-white/70" : "text-muted"}`}>
                    <span className="sr-only">, </span>
                    {time}
                </span>
            )}
        </li>
    );
}

/** A centred note between messages, e.g. "Next morning". */
export function ChatNote({ compact = false, className = "", children }: { compact?: boolean; className?: string; children: React.ReactNode }) {
    return (
        <li className={`self-center rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-muted ${compact ? "text-[8px]" : "text-[10px]"} ${className}`}>
            {children}
        </li>
    );
}
