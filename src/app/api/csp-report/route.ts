import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_CHARS = 10_000;

interface LegacyReport {
    "csp-report"?: Record<string, unknown>;
}

/** Keeps only the fields needed to fix the policy. No IP address or cookie is read or logged. */
function summarise(report: Record<string, unknown>): string {
    const pick = (...keys: string[]) => keys.map((key) => report[key]).find((value) => typeof value === "string") ?? "";
    const directive = pick("effective-directive", "effectiveDirective", "violated-directive");
    const blocked = pick("blocked-uri", "blockedURL");
    const page = pick("document-uri", "documentURL");
    const sample = pick("script-sample", "sample");
    return `[csp] ${directive} blocked=${blocked} page=${page}${sample ? ` sample=${String(sample).slice(0, 60)}` : ""}`;
}

/** Receives Content-Security-Policy violation reports from browsers and writes one short line per report to the log. */
export async function POST(request: Request) {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return new NextResponse(null, { status: 413 });
    try {
        const parsed: unknown = JSON.parse(text);
        const reports = Array.isArray(parsed)
            ? parsed.map((entry) => (entry as { body?: Record<string, unknown> }).body ?? {})
            : [(parsed as LegacyReport)["csp-report"] ?? {}];
        for (const report of reports.slice(0, 20)) console.warn(summarise(report));
    } catch {
        return new NextResponse(null, { status: 400 });
    }
    return new NextResponse(null, { status: 204 });
}
