import type { Severity } from "@/content/sample-report";

/** Badge colours for finding severities, shared by the sample report and its preview on the homepage. */
export const SEVERITY_STYLE: Record<Severity, string> = {
    Medium: "bg-orange-100 text-orange-900",
    Low: "bg-yellow-100 text-yellow-900",
    Info: "bg-gray-100 text-gray-800",
};
