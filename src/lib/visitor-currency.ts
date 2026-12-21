export type PlanCurrency = "NGN" | "USD";

/**
 * NGN for visitors in Nigeria, USD for everyone else. The country comes from Vercel's
 * x-vercel-ip-country request header. Without it (local development) we assume Nigeria,
 * where most visitors are. A "currency" query value overrides it, so both views can be checked.
 */
export function visitorCurrency(country: string | null, override?: string | string[]): PlanCurrency {
    const forced = (Array.isArray(override) ? override[0] : override)?.toUpperCase();
    if (forced === "NGN" || forced === "USD") return forced;
    if (!country) return "NGN";
    return country.toUpperCase() === "NG" ? "NGN" : "USD";
}
