/** Shared layout and type classes, so every page uses the same rhythm. */

/** Page container: max-w-6xl with 24px gutters. */
export const CONTAINER = "mx-auto w-full max-w-6xl";
/** Vertical rhythm of a section (plus side gutters). */
export const SECTION = "px-6 py-24 md:py-32";
/** Hairline between two sections on the same background. */
export const SECTION_DIVIDED = `${SECTION} border-t border-line`;

export const DISPLAY = "text-display text-ink";
export const H2 = "text-h2 text-ink";
export const H3 = "text-h3 text-ink";
export const LEAD = "text-lead max-w-[65ch]";
export const BODY = "text-body max-w-[65ch]";

/** White card: hairline border, 16px radius, equal heights in a row. */
export const CARD = "flex h-full flex-col rounded-2xl border border-line bg-surface p-7 md:p-8";
/** Card that reacts to hover (when the whole card is a link). */
export const CARD_HOVER = "transition-colors duration-200 hover:border-line-strong";

/** Mono tag/chip: no fill, hairline border, 6px radius. */
export const TAG = "inline-flex items-center rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted";

/** Form field label and input: sentence case, 48px tall, 10px radius, hairline border. */
export const FIELD_LABEL = "mb-2 block text-sm font-medium text-ink";
export const FIELD_INPUT =
    "block min-h-12 w-full rounded-[10px] border border-line bg-surface px-4 text-base text-ink placeholder:text-muted transition-colors hover:border-line-strong focus:border-line-strong";
