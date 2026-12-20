"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { BellRing, CalendarClock, Check, FileText, Table2 } from "lucide-react";

const STEP_DELAY_MS = 900;
const STEPS = [
    { title: "Form received", icon: FileText },
    { title: "Row added to Google Sheet", icon: Table2 },
    { title: "WhatsApp alert to the owner", icon: BellRing },
    { title: "Follow-up reminder scheduled", icon: CalendarClock },
] as const;

const FIELD = "w-full min-h-12 rounded-2xl border-none bg-paper px-4 font-medium text-ink placeholder:text-muted focus:ring-2 focus:ring-accent";

interface Enquiry {
    name: string;
    need: string;
}

/** A visual walk-through of a form-to-follow-up workflow. Nothing is sent, stored or connected to anything. */
export default function WorkflowDemo() {
    const reduceMotion = useReducedMotion();
    const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
    const [done, setDone] = useState(0);
    const timers = useRef<number[]>([]);

    useEffect(() => {
        const pending = timers.current;
        return () => pending.forEach((id) => window.clearTimeout(id));
    }, []);

    function run(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const need = String(data.get("need") ?? "").trim();
        if (!name || !need) return;
        timers.current.forEach((id) => window.clearTimeout(id));
        setEnquiry({ name, need });
        if (reduceMotion) {
            setDone(STEPS.length);
            return;
        }
        setDone(1);
        timers.current = STEPS.slice(1).map((_, index) => window.setTimeout(() => setDone(index + 2), STEP_DELAY_MS * (index + 1)));
    }

    function reset() {
        timers.current.forEach((id) => window.clearTimeout(id));
        setEnquiry(null);
        setDone(0);
    }

    const mock = (index: number): string => {
        if (!enquiry) return "";
        if (index === 0) return `${enquiry.name}: ${enquiry.need}`;
        if (index === 1) return `New row: | ${enquiry.name} | ${enquiry.need} | New |`;
        if (index === 2) return `"New enquiry from ${enquiry.name}: ${enquiry.need}"`;
        return `Reminder: follow up with ${enquiry.name} in 2 days`;
    };

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <form onSubmit={run} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6">
                <p className="text-label text-gray-600">A fake enquiry form</p>
                <div>
                    <label htmlFor="wf-name" className="mb-2 block text-label text-gray-600">
                        Name
                    </label>
                    <input id="wf-name" name="name" required maxLength={60} placeholder="e.g. Ada" autoComplete="off" className={FIELD} />
                </div>
                <div>
                    <label htmlFor="wf-need" className="mb-2 block text-label text-gray-600">
                        What do you need?
                    </label>
                    <input id="wf-need" name="need" required maxLength={100} placeholder="e.g. A website for my bakery" autoComplete="off" className={FIELD} />
                </div>
                <div className="flex flex-wrap gap-3">
                    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]">
                        Run the workflow
                    </button>
                    {enquiry && (
                        <button type="button" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 border border-line bg-surface text-ink hover:border-line-strong hover:bg-paper min-h-12 px-5 text-[15px]">
                            Reset
                        </button>
                    )}
                </div>
                <p className="mt-auto text-xs font-medium leading-relaxed text-gray-600">Visual demo. Nothing is sent.</p>
            </form>

            <ol className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6" aria-live="polite">
                {STEPS.map((step, index) => {
                    const isDone = index < done;
                    const Icon = step.icon;
                    return (
                        <li
                            key={step.title}
                            className={`rounded-2xl border p-4 transition-colors ${isDone ? "border-accent-strong bg-[#F8F7F2]" : "border-gray-100 bg-white"}`}
                        >
                            <div className="flex items-center gap-3">
                                <span
                                    className={`flex size-9 shrink-0 items-center justify-center rounded-full ${isDone ? "bg-accent-strong text-white" : "bg-gray-100 text-gray-500"}`}
                                    aria-hidden="true"
                                >
                                    {isDone ? <Check size={16} strokeWidth={3} /> : <Icon size={16} />}
                                </span>
                                <p className={`text-sm font-semibold tracking-tight ${isDone ? "text-black" : "text-gray-600"}`}>
                                    {index + 1}. {step.title}
                                    <span className="sr-only">{isDone ? " (done)" : " (waiting)"}</span>
                                </p>
                            </div>
                            {isDone && <p className="mt-3 break-words rounded-md bg-white px-3 py-2 font-mono text-xs text-gray-700">{mock(index)}</p>}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
