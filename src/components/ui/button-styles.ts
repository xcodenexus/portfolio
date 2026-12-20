/**
 * The site's button styles, shared by <a>, <Link> and <button> elements.
 * Sentence case, weight 500, 10px radius, no letter-spacing, no glow.
 */
export type ButtonVariant = "primary" | "secondary" | "secondaryDark" | "ink";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
    /** The one orange action in a view. */
    primary: "bg-accent-strong text-white hover:bg-[#9A3412]",
    /** Quiet bordered button for light surfaces. */
    secondary: "border border-line bg-surface text-ink hover:border-line-strong hover:bg-paper",
    /** Bordered button for the dark call-to-action block. */
    secondaryDark: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
    /** Solid ink, for orange or tinted surfaces. */
    ink: "bg-ink text-white hover:bg-ink-surface",
};

const SIZES: Record<ButtonSize, string> = {
    sm: "min-h-11 px-4 text-sm",
    md: "min-h-12 px-5 text-[15px]",
    lg: "min-h-12 px-6 text-base",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md"): string {
    return `${BASE} ${VARIANTS[variant]} ${SIZES[size]}`;
}

/** Inline text link with an arrow that nudges on hover ("View project ->"). */
export const TEXT_LINK =
    "group/link inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline-offset-4 hover:underline";
export const TEXT_LINK_ARROW = "transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transition-none";
