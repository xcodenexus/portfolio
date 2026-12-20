"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AlertTriangle, CheckCircle2, Search, XCircle } from "lucide-react";
import type { CheckResult, CheckStatus, Evaluation, Grade } from "@/lib/security-check/evaluate";

type Variant = "full" | "compact";

interface CheckResponse extends Evaluation {
    host: string;
}

type State =
    | { phase: "idle" }
    | { phase: "loading" }
    | { phase: "error"; message: string }
    | { phase: "done"; result: CheckResponse };

/** The same Formspree endpoint the homepage contact form uses. */
const FORM_ENDPOINT = "https://formspree.io/f/xvzdgody";
const DISCLAIMER = "This checks only basic public settings. A good grade does not mean a site is fully secure.";

const GRADE_STYLE: Record<Grade, string> = {
    A: "bg-green-700 text-white",
    B: "bg-lime-700 text-white",
    C: "bg-yellow-600 text-black",
    D: "bg-orange-700 text-white",
    F: "bg-red-700 text-white",
};

const STATUS_LABEL: Record<CheckStatus, string> = { pass: "Pass", warn: "Warning", fail: "Fail" };
const STATUS_TEXT: Record<CheckStatus, string> = { pass: "text-green-800", warn: "text-yellow-800", fail: "text-red-800" };

function StatusIcon({ status }: { status: CheckStatus }) {
    const common = { size: 20, "aria-hidden": true, className: `mt-0.5 shrink-0 ${STATUS_TEXT[status]}` } as const;
    if (status === "pass") return <CheckCircle2 {...common} />;
    if (status === "warn") return <AlertTriangle {...common} />;
    return <XCircle {...common} />;
}

function summaryText(result: CheckResponse): string {
    const lines = result.checks.map((check) => `- ${STATUS_LABEL[check.status]}: ${check.title}. ${check.explanation}`);
    return [`Free security check for ${result.host}: grade ${result.grade} (${result.score}/100)`, ...lines, "", DISCLAIMER].join("\n");
}

function EmailSummary({ result }: { result: CheckResponse }) {
    const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus("loading");
        const form = event.currentTarget;
        const data = new FormData(form);
        data.set("subject", `Security check summary request for ${result.host}`);
        data.set("message", summaryText(result));
        try {
            const response = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
            setStatus(response.ok ? "sent" : "error");
        } catch {
            setStatus("error");
        }
    }

    if (status === "sent") {
        return <p role="status" className="font-bold text-green-800">Thanks. We will email this summary to you.</p>;
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Email me this summary</p>
            <input type="hidden" name="_gotcha" />
            <label className="sr-only" htmlFor="check-email">Your email address</label>
            <input
                id="check-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="min-h-12 w-full rounded-sm border border-gray-200 bg-white px-4 font-medium text-black placeholder:text-gray-500"
            />
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-medium leading-relaxed text-black">
                <input name="consent" type="checkbox" value="yes" required className="mt-1 size-5 shrink-0 accent-[#C2410C]" />
                <span>I agree that XcodeNexus may email me this summary and follow up about it.</span>
            </label>
            {status === "error" && <p role="alert" className="text-xs font-bold text-red-700">Something went wrong. Please try again.</p>}
            <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-black px-8 text-xs font-black uppercase tracking-[0.2em] text-black transition-all hover:bg-black hover:text-white disabled:opacity-70"
            >
                {status === "loading" ? "Sending..." : "Email me this summary"}
            </button>
        </form>
    );
}

function Results({ result }: { result: CheckResponse }) {
    return (
        <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-5">
                <span
                    aria-label={`Grade ${result.grade}`}
                    className={`flex size-24 shrink-0 items-center justify-center rounded-sm text-6xl font-black ${GRADE_STYLE[result.grade]}`}
                >
                    {result.grade}
                </span>
                <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Result for</p>
                    <p className="break-all text-xl font-black tracking-tight text-black">{result.host}</p>
                    <p className="mt-1 font-bold text-gray-700">Score {result.score} out of 100</p>
                </div>
            </div>

            {result.skippedNote && <p className="font-medium text-gray-700">{result.skippedNote}</p>}

            <ul className="space-y-3">
                {result.checks.map((check: CheckResult) => (
                    <li key={check.id} className="flex gap-3 rounded-sm border border-gray-100 bg-white p-4">
                        <StatusIcon status={check.status} />
                        <div className="min-w-0">
                            <p className="font-black text-black">
                                {check.title} <span className={`ml-1 text-[10px] uppercase tracking-[0.2em] ${STATUS_TEXT[check.status]}`}>{STATUS_LABEL[check.status]}</span>
                            </p>
                            <p className="mt-1 font-medium leading-relaxed text-gray-700">{check.explanation}</p>
                            {check.fix && <p className="mt-1 text-sm font-medium leading-relaxed text-gray-600"><strong className="text-black">Fix:</strong> {check.fix}</p>}
                        </div>
                    </li>
                ))}
            </ul>

            <p className="rounded-sm border-2 border-black bg-white p-4 text-sm font-bold text-black">{DISCLAIMER}</p>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                    href="/security#request"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-black"
                >
                    Get the full private review
                </Link>
            </div>

            <div className="rounded-sm bg-white p-5">
                <EmailSummary result={result} />
            </div>
        </div>
    );
}

/** URL box plus results for the free passive security check (API route: /api/security-check). */
export default function SecurityCheck({ variant = "full" }: { variant?: Variant }) {
    const [state, setState] = useState<State>({ phase: "idle" });
    const inputId = useId();
    const compact = variant === "compact";

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const url = String(new FormData(event.currentTarget).get("url") ?? "");
        setState({ phase: "loading" });
        try {
            const response = await fetch("/api/security-check", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
            });
            const body = (await response.json()) as CheckResponse & { error?: string };
            if (!response.ok) return setState({ phase: "error", message: body.error ?? "Something went wrong. Please try again." });
            setState({ phase: "done", result: body });
        } catch {
            setState({ phase: "error", message: "We could not reach the checker. Please try again." });
        }
    }

    const loading = state.phase === "loading";

    return (
        <div id="check" className="scroll-mt-24">
            <form onSubmit={handleSubmit} className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`}>
                <label htmlFor={inputId} className="sr-only">Website address</label>
                <input
                    id={inputId}
                    name="url"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    required
                    placeholder="yourwebsite.com"
                    className="min-h-14 w-full flex-1 rounded-sm border border-gray-200 bg-white px-5 font-medium text-black placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-accent/20 transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70"
                >
                    <Search size={16} aria-hidden="true" /> {loading ? "Checking..." : "Check my site"}
                </button>
            </form>

            <div aria-live="polite">
                {loading && <p className="mt-6 font-bold text-gray-700">Checking the site. This takes a few seconds.</p>}
                {state.phase === "error" && <p role="alert" className="mt-6 font-bold text-red-700">{state.message}</p>}
                {state.phase === "done" && <Results result={state.result} />}
            </div>

            {state.phase !== "done" && !compact && <p className="mt-4 text-sm font-medium text-gray-600">{DISCLAIMER}</p>}
        </div>
    );
}
