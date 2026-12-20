"use client";

import { track } from "@vercel/analytics";
import { useHrefWithUtm } from "@/lib/selar";

import { buttonClass, type ButtonVariant } from "@/components/ui/button-styles";

/** Old names are kept so existing pages keep working. */
type Variant = "onOrange" | "onWhite" | "onDark" | "ghost" | "light" | "ghostDark";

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

const VARIANT_MAP: Record<Variant, ButtonVariant> = {
    onOrange: "ink",
    onWhite: "primary",
    onDark: "primary",
    ghost: "secondary",
    light: "secondary",
    ghostDark: "secondaryDark",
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
    const size = compact ? "sm" : large ? "lg" : "md";

    return (
        <a
            href={target}
            onClick={() => track("cta_click", { location, target: href })}
            {...(newTab ? { target: "_blank", rel } : {})}
            className={`${buttonClass(VARIANT_MAP[variant], size)} ${className}`}
        >
            {children}
        </a>
    );
}
