/**
 * Shared scroll-reveal settings.
 *
 * The positive bottom margin starts each animation ~200px BEFORE the element
 * scrolls into view, so content is already visible by the time you reach it
 * instead of leaving blank gaps while it fades in.
 */
export const REVEAL_VIEWPORT = { once: true, margin: "0px 0px 200px 0px" } as const;

/**
 * The one reveal used on every section: a gentle fade-up. It starts at 35%
 * opacity (never fully invisible) so content stays readable before JavaScript
 * runs. MotionProvider switches the movement off for "reduce motion" visitors.
 */
export const REVEAL_INITIAL = { opacity: 0.35, y: 24 } as const;
export const REVEAL_ANIMATE = { opacity: 1, y: 0 } as const;
export const REVEAL_TRANSITION = { duration: 0.6, ease: "easeOut" } as const;
