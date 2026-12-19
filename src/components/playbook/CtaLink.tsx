"use client";

import { track } from "@vercel/analytics";
import { useHrefWithUtm } from "@/lib/selar";

type Variant = "onOrange" | "onWhite" | "onDark" | "ghost" | "light";

interface CtaLinkProps {
    /** Target URL (site-relative or absolute). The visitor's utm_* params are appended. */
    href: string;
    /** Where the button sits, sent with the click event (e.g. "ai_guide_step_1"). */
    location: string;
    variant?: Variant;
    large?: boolean;
    /** Smaller padding and text, for use inside bars. */
    compact?: boolean;
    /** Open in a new tab (for external destinations such as WhatsApp). */
    newTab?: boolean;
    /** Overrides the default rel ("noopener noreferrer") when newTab is set. */
    rel?: string;
    className?: string;
    children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
    /** Black pill, for use on orange surfaces. */
    onOrange: "bg-black text-white hover:bg-white hover:text-black focus-visible:outline-black",
    /** The homepage's main button: orange fill. */
    onWhite: "bg-accent-strong text-white hover:bg-black shadow-xl shadow-accent/20 focus-visible:outline-black",
    /** Orange fill that turns white on black sections. */
    onDark: "bg-accent-strong text-white hover:bg-white hover:text-black focus-visible:outline-white",
    /** The homepage's outlined button. */
    ghost: "border-2 border-black text-black hover:bg-black hover:text-white focus-visible:outline-black",
    light: "bg-white text-black border border-gray-100 hover:bg-black hover:text-white focus-visible:outline-black",
};

/** Internal call-to-action link: passes utm_* along and records a click event. */
export default function CtaLink({
    href,
    location,
    variant = "onWhite",
    large = false,
    compact = false,
    newTab = false,
    rel = "noopener noreferrer",
    className = "",
    children,
}: CtaLinkProps) {
    const target = useHrefWithUtm(href);
    const size = compact
        ? "min-h-11 px-5 py-2.5 text-xs"
        : large
          ? "min-h-14 px-10 py-5 text-sm"
          : "min-h-12 px-8 py-4 text-sm";

    return (
        <a
            href={target}
            onClick={() => track("cta_click", { location, target: href })}
            {...(newTab ? { target: "_blank", rel } : {})}
            className={`inline-flex items-center justify-center rounded-full font-black uppercase tracking-widest text-center transition-all focus-visible:outline-[3px] focus-visible:outline-offset-4 ${size} ${VARIANT_CLASSES[variant]} ${className}`}
        >
            {children}
        </a>
    );
}
