import { unstable_cache } from "next/cache";
import { PORTFOLIO_URL } from "@/lib/playbook-config";
import { runSecurityCheck } from "./run";

export interface OwnGrade {
    grade: string;
    score: number;
}

const OWN_HOST = new URL(PORTFOLIO_URL).hostname;
/** How long a computed grade is reused. Short enough that a header change shows up the same day. */
const CACHE_SECONDS = 6 * 3600;

/** Cached for six hours. A failed check throws, and errors are not cached, so the next request simply tries again. */
const cachedOwnGrade = unstable_cache(
    async (): Promise<OwnGrade> => {
        const result = await runSecurityCheck(OWN_HOST);
        return { grade: result.grade, score: result.score };
    },
    ["own-site-security-grade", "v2"],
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
