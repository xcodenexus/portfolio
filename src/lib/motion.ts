/**
 * Shared scroll-reveal settings: the one reveal used on every section.
 *
 * Opacity 0 -> 1 and a 12px rise, 0.4s ease-out, once (the CSS lives in
 * app/globals.css). The reveal starts a little before the element enters the
 * viewport, so nothing is still faded when the visitor reaches it. "Reduce
 * motion" visitors get the fade without the movement, and the <noscript> rule
 * in the root layout keeps content visible when JavaScript does not run.
 */

/** How far below the viewport an element may still be when it starts to reveal. */
export const REVEAL_ROOT_MARGIN = "0px 0px 120px 0px";

/** Stagger between siblings, and the most any one item waits (seconds). */
export const REVEAL_STAGGER = 0.06;
export const REVEAL_MAX_DELAY = 0.24;
