import { ArrowRight } from "lucide-react";
import { TAG } from "@/components/ui/layout";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";

/** Our own site's result from the free checker, prepared on the server (see app/page.tsx). */
export interface HeroGrade {
    grade: string;
    host: string;
    passed: number;
    total: number;
    /** Ids of the checks that passed. */
    passedIds: readonly string[];
    /** "2 hours ago", already worded on the server so it cannot differ after hydration. */
    checkedAgo: string;
}

/** Short names for the passing checks worth showing, in the order we show them. */
const HIGHLIGHTS: readonly { id: string; label: string }[] = [
    { id: "tls", label: "Valid TLS" },
    { id: "hsts", label: "HSTS" },
    { id: "csp", label: "CSP" },
    { id: "framing", label: "Clickjacking protection" },
    { id: "http-redirect", label: "HTTPS redirect" },
    { id: "nosniff", label: "No MIME sniffing" },
];
const MAX_HIGHLIGHTS = 4;

interface OwnGradeCardProps {
    result: HeroGrade;
    /** Opens the checker so the visitor can grade their own site. */
    onCheckYours: () => void;
}

/** The hero's signature: the real grade our own free tool gives our own site. */
export default function OwnGradeCard({ result, onCheckYours }: OwnGradeCardProps) {
    const highlights = HIGHLIGHTS.filter((item) => result.passedIds.includes(item.id)).slice(0, MAX_HIGHLIGHTS);
    return (
        <div className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-xs md:p-6 lg:max-w-md">
            <div className="flex items-center gap-5">
                <p
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-xl border border-line bg-paper font-mono text-4xl text-ink"
                >
                    {result.grade}
                </p>
                <div className="min-w-0">
                    <p className="text-label text-muted">Our own site, graded by our free checker</p>
                    <p className="mt-1 truncate font-medium text-ink">
                        <span className="sr-only">Grade {result.grade} for </span>
                        {result.host}
                    </p>
                    <p className="mt-0.5 flex items-start gap-2 text-sm text-muted">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-green-700" />
                        <span>
                            {result.passed} of {result.total} checks passed{" "}
                            <span className="whitespace-nowrap">· {result.checkedAgo}</span>
                        </span>
                    </p>
                </div>
            </div>

            {highlights.length > 0 && (
                <ul aria-label="Some of the checks it passed" className="mt-5 flex flex-wrap gap-1.5">
                    {highlights.map((item) => (
                        <li key={item.id} className={TAG}>
                            {item.label}
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <p className="text-xs text-muted">Public settings only, nothing intrusive.</p>
                <button type="button" onClick={onCheckYours} className={`${TEXT_LINK} text-[15px]`}>
                    Check your site <ArrowRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                </button>
            </div>
        </div>
    );
}
