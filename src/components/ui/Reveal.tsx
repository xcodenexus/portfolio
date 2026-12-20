import type { CSSProperties } from "react";
import { REVEAL_MAX_DELAY, REVEAL_STAGGER } from "@/lib/motion";

interface RevealProps {
    children: React.ReactNode;
    /** Position in a row of siblings: each one waits a little longer (capped). */
    index?: number;
    className?: string;
    as?: "div" | "li" | "section" | "article";
}

/**
 * The one scroll reveal used on every section: a gentle fade-up.
 * Plain markup, so it adds no client JavaScript of its own: the CSS in globals.css
 * does the animation and the single RevealObserver in the root layout starts it.
 */
export default function Reveal({ children, index = 0, className, as: Tag = "div" }: RevealProps) {
    const delay = Math.min(index * REVEAL_STAGGER, REVEAL_MAX_DELAY);
    const style = delay > 0 ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
    return (
        <Tag className={className} style={style} data-reveal="">
            {children}
        </Tag>
    );
}
