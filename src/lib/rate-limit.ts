import { createHash } from "node:crypto";

/**
 * Fixed-window rate limiter keyed by a hash of the visitor's IP address (the raw address is never stored or logged).
 *
 * With Upstash Redis (or Vercel KV) configured it is shared by every serverless instance. Without it, it falls back to
 * an in-memory counter that only works inside one running instance: on serverless each cold start begins at zero and
 * parallel instances count separately, so it is a best-effort brake, not a guarantee.
 */
export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    /** Seconds until the visitor can try again. */
    retryAfter: number;
    backend: "redis" | "memory";
}

const MEMORY_LIMIT = 5000;
const memory = new Map<string, { count: number; resetAt: number }>();

function redisConfig(): { url: string; token: string } | null {
    const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
    return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

/**
 * The visitor's address, from headers the platform sets rather than ones a visitor can forge. On Vercel,
 * `x-vercel-forwarded-for` (and `x-real-ip`) are written by the platform. If neither is present, the rightmost
 * `x-forwarded-for` hop is used, because that is the one our own proxy appended; the leftmost can be supplied by the client.
 */
export function clientIp(headers: Headers): string {
    const platform = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip")?.trim();
    if (platform) return platform;
    const hops = headers.get("x-forwarded-for")?.split(",").map((hop) => hop.trim()).filter(Boolean) ?? [];
    return hops[hops.length - 1] || "unknown";
}

function bucketKey(scope: string, ip: string): string {
    return `rl:${scope}:${createHash("sha256").update(`${scope}|${ip}`).digest("hex").slice(0, 32)}`;
}

function memoryCheck(key: string, limit: number, windowSeconds: number): RateLimitResult {
    const now = Date.now();
    if (memory.size > MEMORY_LIMIT) {
        for (const [entryKey, entry] of memory) if (entry.resetAt <= now) memory.delete(entryKey);
    }
    const existing = memory.get(key);
    const entry = existing && existing.resetAt > now ? existing : { count: 0, resetAt: now + windowSeconds * 1000 };
    entry.count += 1;
    memory.set(key, entry);
    return { allowed: entry.count <= limit, remaining: Math.max(0, limit - entry.count), retryAfter: Math.ceil((entry.resetAt - now) / 1000), backend: "memory" };
}

async function redisCheck(config: { url: string; token: string }, key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
    const response = await fetch(`${config.url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, String(windowSeconds), "NX"], ["TTL", key]]),
        signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) throw new Error(`rate limit store answered ${response.status}`);
    const rows = (await response.json()) as Array<{ result?: number }>;
    const count = Number(rows[0]?.result ?? 0);
    const ttl = Number(rows[2]?.result ?? windowSeconds);
    return { allowed: count <= limit, remaining: Math.max(0, limit - count), retryAfter: ttl > 0 ? ttl : windowSeconds, backend: "redis" };
}

/** Counts one use of `scope` by this visitor and says whether it is still inside the limit. */
export async function checkRateLimit(scope: string, ip: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
    const key = bucketKey(scope, ip);
    const config = redisConfig();
    if (config) {
        try {
            return await redisCheck(config, key, limit, windowSeconds);
        } catch {
            // The shared store is down: fall back to the local counter rather than blocking everyone.
        }
    }
    return memoryCheck(key, limit, windowSeconds);
}
