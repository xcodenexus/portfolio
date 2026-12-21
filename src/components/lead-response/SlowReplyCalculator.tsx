"use client";

import { useId, useState } from "react";
import { FIELD_INPUT, FIELD_LABEL } from "@/components/ui/layout";

const MAX_ENQUIRIES = 100_000;
const MAX_JOB_VALUE = 1_000_000_000;

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

/** Reads a number from a field (spaces, commas and ₦ allowed, decimals kept), or null when it is empty, negative or not a number. */
function parseAmount(value: string, max: number): number | null {
    const cleaned = value.replace(/[\s,₦]/g, "");
    if (cleaned === "") return null;
    const amount = Number(cleaned);
    if (!Number.isFinite(amount) || amount < 0) return null;
    return Math.min(amount, max);
}

/** Works only from what the visitor types: no averages, no figures of our own. */
export default function SlowReplyCalculator() {
    const id = useId();
    // Empty until the visitor types: the result is never worked out from numbers of ours.
    const [enquiries, setEnquiries] = useState("");
    const [lostPercent, setLostPercent] = useState("");
    const [jobValue, setJobValue] = useState("");

    const enquiriesCount = parseAmount(enquiries, MAX_ENQUIRIES);
    const percent = parseAmount(lostPercent, 100);
    const value = parseAmount(jobValue, MAX_JOB_VALUE);
    const lostCustomers = enquiriesCount !== null && percent !== null ? Math.round((enquiriesCount * percent) / 100) : null;
    const lostValue = lostCustomers !== null && value !== null ? lostCustomers * value : null;

    return (
        <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <p className="text-label text-muted">Try your own numbers</p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                    <label htmlFor={`${id}-enquiries`} className={FIELD_LABEL}>
                        Enquiries a month
                    </label>
                    <input
                        id={`${id}-enquiries`}
                        inputMode="numeric"
                        placeholder="e.g. 30"
                        value={enquiries}
                        onChange={(event) => setEnquiries(event.target.value)}
                        className={FIELD_INPUT}
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-lost`} className={FIELD_LABEL}>
                        Share lost (%)
                    </label>
                    <input
                        id={`${id}-lost`}
                        inputMode="decimal"
                        placeholder="e.g. 33"
                        value={lostPercent}
                        onChange={(event) => setLostPercent(event.target.value)}
                        className={FIELD_INPUT}
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-value`} className={FIELD_LABEL}>
                        Average job value (₦)
                    </label>
                    <input
                        id={`${id}-value`}
                        inputMode="decimal"
                        placeholder="e.g. 50000"
                        value={jobValue}
                        onChange={(event) => setJobValue(event.target.value)}
                        className={FIELD_INPUT}
                    />
                </div>
            </div>

            <div aria-live="polite" className="mt-6 border-t border-line pt-5">
                {lostCustomers === null ? (
                    <p className="text-body">Enter your enquiries and the share you think you lose.</p>
                ) : (
                    <p className="text-lg text-ink">
                        That is about <span className="font-mono">{lostCustomers}</span> {lostCustomers === 1 ? "customer" : "customers"} a month
                        {lostValue !== null ? (
                            <>
                                , or about <span className="font-mono">{naira.format(Math.round(lostValue))}</span> of work.
                            </>
                        ) : (
                            "."
                        )}
                    </p>
                )}
                <p className="mt-2 text-sm text-muted">Worked out only from the numbers you enter. Nothing is sent or stored.</p>
            </div>
        </div>
    );
}
