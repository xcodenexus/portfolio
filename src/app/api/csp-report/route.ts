import { NextResponse } from "next/server";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 10_000;
const MAX_FIELD_CHARS = 200;
const MAX_REPORTS_PER_REQUEST = 20;
/** Reports per visitor per hour. A real page sends a handful; anything more is noise. */
const HOURLY_LIMIT = 60;

interface LegacyReport {
    "csp-report"?: Record<string, unknown>;
}

/** Strips control characters and caps the length, so a value can never fake or split a log line. */
function clean(value: unknown): string {
    return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, " ").slice(0, MAX_FIELD_CHARS) : "";
}

/** Keeps only the fields needed to fix the policy. No IP address or cookie is logged. */
function summarise(report: Record<string, unknown>): string {
    const pick = (...keys: string[]) => clean(keys.map((key) => report[key]).find((value) => typeof value === "string"));
    return JSON.stringify({
        csp: pick("effective-directive", "effectiveDirective", "violated-directive"),
        blocked: pick("blocked-uri", "blockedURL"),
        page: pick("document-uri", "documentURL"),
        sample: pick("script-sample", "sample"),
    });
}

/** Receives Content-Security-Policy violation reports from browsers and writes one JSON line per report to the log. */
export async function POST(request: Request) {
    const limit = await checkRateLimit("csp-report", clientIp(request.headers), HOURLY_LIMIT, 3600);
    if (!limit.allowed) return new NextResponse(null, { status: 429 });

    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return new NextResponse(null, { status: 413 });
    try {
        const parsed: unknown = JSON.parse(text);
        const reports = Array.isArray(parsed)
            ? parsed.map((entry) => (entry as { body?: Record<string, unknown> })?.body ?? {})
            : [(parsed as LegacyReport)?.["csp-report"] ?? {}];
        for (const report of reports.slice(0, MAX_REPORTS_PER_REQUEST)) console.warn(summarise(report));
    } catch {
        return new NextResponse(null, { status: 400 });
    }
    return new NextResponse(null, { status: 204 });
}
