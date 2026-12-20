import { PORTFOLIO_URL } from "@/lib/playbook-config";
import { CheckError, runSecurityCheck } from "./run";

export interface OwnGrade {
    grade: string;
    score: number;
}

const OWN_HOST = new URL(PORTFOLIO_URL).hostname;

/**
 * Runs the same passive check the public tool uses against our own site, so the homepage shows a real, computed grade.
 * Returns null when the check cannot run (offline build, site unreachable). The caller then shows nothing instead of guessing.
 */
export async function getOwnGrade(): Promise<OwnGrade | null> {
    try {
        const result = await runSecurityCheck(OWN_HOST);
        return { grade: result.grade, score: result.score };
    } catch (error) {
        if (!(error instanceof CheckError)) console.error("Own-site security check failed", error);
        return null;
    }
}
