import { FileSearch } from "lucide-react";
import { SEVERITY_STYLE } from "@/components/security/severity";
import { REVIEW_DATE_LABEL, REVIEW_TARGET, SEVERITY_ORDER, countBySeverity } from "@/content/sample-report";

/** Widths of the redacted lines under the chips, so they look like text rather than bars. */
const REDACTED_LINES = ["w-11/12", "w-3/4", "w-5/6", "w-2/3"];

/**
 * The top of the sample report on a sheet of paper, cropped by the card. The counts come from the
 * report's own data, so they always match it. Rendered on the server: the report text stays off the client.
 */
export default function ReportPreview() {
    const host = new URL(REVIEW_TARGET).hostname.replace(/^www\./, "");
    const counts = SEVERITY_ORDER.map((severity) => ({ severity, count: countBySeverity(severity) }));
    return (
        <div className="relative h-full">
            <span
                aria-hidden="true"
                className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-lg border border-line bg-surface text-ink"
            >
                <FileSearch size={18} strokeWidth={1.5} />
            </span>
            <div className="absolute inset-x-6 top-6 -bottom-6 rounded-t-lg border border-line bg-surface p-4 shadow-xs sm:inset-x-10 sm:p-5">
                <p className="font-mono text-[10px] text-muted">Security review · Sample</p>
                <p className="mt-1 truncate text-sm font-medium text-ink">{host}</p>
                <p className="font-mono text-[10px] text-muted">{REVIEW_DATE_LABEL}</p>
                <ul aria-label="Findings by severity" className="mt-3 flex flex-wrap gap-1.5">
                    {counts.map(({ severity, count }) => (
                        <li key={severity} className={`rounded px-2 py-0.5 font-mono text-[10px] ${SEVERITY_STYLE[severity]}`}>
                            {count} {severity}
                        </li>
                    ))}
                </ul>
                <div aria-hidden="true" className="mt-4 space-y-2">
                    {REDACTED_LINES.map((width) => (
                        <span key={width} className={`block h-2 rounded-full bg-line ${width}`} />
                    ))}
                </div>
            </div>
        </div>
    );
}
