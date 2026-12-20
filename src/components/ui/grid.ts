/**
 * Column spans that never leave a card alone on its last row.
 * Full class names, so Tailwind sees them.
 *
 * Desktop uses a 12-column grid: rows of 3 (span 4), and when the count does
 * not divide by 3, the first row holds 4 cards (span 3) or 2 cards (span 6).
 * Tablet uses 2 columns and widens the last card when the count is odd.
 */
export const BALANCED_GRID = "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12";

export function balancedSpan(index: number, count: number): string {
    const tablet = count % 2 === 1 && index === count - 1 ? "md:col-span-2" : "";
    const rem = count % 3;
    let desktop = "lg:col-span-4";
    if (rem === 1 && count >= 4 && index < 4) desktop = "lg:col-span-3"; // 4 + 3 + 3 ...
    if (rem === 2 && index < 2) desktop = "lg:col-span-6"; // 2 + 3 + 3 ...
    if (count === 1) desktop = "lg:col-span-12";
    return `${tablet} ${desktop}`;
}
