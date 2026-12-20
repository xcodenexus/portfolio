import { unstable_cache } from "next/cache";
import { PORTFOLIO_URL } from "@/lib/playbook-config";
import { runSecurityCheck } from "./run";

export interface OwnGrade {
    grade: string;
    score: number;
    /** How many checks passed, out of how many ran. */
    passed: number;
    total: number;
    /** Ids of the checks that passed, in the tool's own order. */
    passedIds: string[];
    /** When this result was computed (ISO time). */
    checkedAt: string;
}

const OWN_HOST = new URL(PORTFOLIO_URL).hostname;
/** How long a computed grade is reused. Short enough that a header change shows up the same day. */
const CACHE_SECONDS = 6 * 3600;

/** Cached for six hours. A failed check throws, and errors are not cached, so the next request simply tries again. */
const cachedOwnGrade = unstable_cache(
    async (): Promise<OwnGrade> => {
        const result = await runSecurityCheck(OWN_HOST);
        const passedIds = result.checks.filter((check) => check.status === "pass").map((check) => check.id);
        return {
            grade: result.grade,
            score: result.score,
            passed: passedIds.length,
            total: result.checks.length,
            passedIds,
            checkedAt: new Date().toISOString(),
        };
    },
    ["own-site-security-grade", "v3"],
    { revalidate: CACHE_SECONDS },
);

/**
 * Runs the same passive check the public tool uses against our own site, so the homepage shows a real, computed grade.
 * Returns null when the check cannot run (offline, site unreachable). The caller then shows nothing instead of guessing.
 */
export async function getOwnGrade(): Promise<OwnGrade | null> {
    try {
        return await cachedOwnGrade();
    } catch {
        return null;
    }
}

/** "within the last hour", "2 hours ago": how long ago the cached grade was computed. */
export function checkedAgo(checkedAt: string, now: number = Date.now()): string {
    const hours = Math.floor((now - new Date(checkedAt).getTime()) / 3_600_000);
    if (!Number.isFinite(hours) || hours < 1) return "within the last hour";
    return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
}
