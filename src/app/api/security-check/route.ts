import { NextResponse } from "next/server";
import { parseTarget } from "@/lib/security-check/address";
import { CheckError, runSecurityCheck } from "@/lib/security-check/run";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CHECKS_PER_HOUR = 5;
const WINDOW_SECONDS = 3600;
const MAX_BODY_CHARS = 1000;

function json(body: Record<string, unknown>, status: number, extra: Record<string, string> = {}) {
    return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...extra } });
}

/** Free passive website check. Nothing about the request or the result is stored or logged. */
export async function POST(request: Request) {
    if (!request.headers.get("content-type")?.includes("application/json")) {
        return json({ error: "Send the address as JSON." }, 415);
    }
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return json({ error: "That request is too large." }, 413);

    let url: unknown;
    try {
        url = (JSON.parse(raw) as { url?: unknown }).url;
    } catch {
        return json({ error: "Send the address as JSON." }, 400);
    }
    if (typeof url !== "string") return json({ error: "Enter a website address, like example.com." }, 400);

    const target = parseTarget(url);
    if (!target.ok) return json({ error: target.error }, 400);

    const limit = await checkRateLimit("security-check", clientIp(request.headers), CHECKS_PER_HOUR, WINDOW_SECONDS);
    if (!limit.allowed) {
        return json(
            { error: `You have used all ${CHECKS_PER_HOUR} free checks for this hour. Please try again later, or ask us for a full review.`, retryAfter: limit.retryAfter },
            429,
            { "Retry-After": String(limit.retryAfter) },
        );
    }

    try {
        const result = await runSecurityCheck(target.host);
        return json({ ...result }, 200, { "X-RateLimit-Remaining": String(limit.remaining) });
    } catch (error) {
        if (error instanceof CheckError) {
            if (error.kind === "not-found") return json({ error: error.message }, 422);
            if (error.kind === "blocked") return json({ error: "That address is not allowed." }, 400);
            return json({ error: error.message }, 502);
        }
        return json({ error: "We could not check that site right now. Please try again." }, 502);
    }
}
