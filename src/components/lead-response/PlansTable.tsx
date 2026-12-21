import { Check } from "lucide-react";
import { CARD, H3, TAG } from "@/components/ui/layout";
import { MONTHLY_PLANS, PLANS_FINE_PRINT } from "@/content/lead-response";
import type { PlanCurrency } from "@/lib/visitor-currency";

interface PlansTableProps {
    /** NGN for visitors in Nigeria, USD for everyone else. Never both, because they are priced separately. */
    currency: PlanCurrency;
}

/** The four monthly plans as equal cards, in one currency only. */
export default function PlansTable({ currency }: PlansTableProps) {
    return (
        <>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {MONTHLY_PLANS.map((plan) => (
                    <li key={plan.name}>
                        <div className={CARD}>
                            <span className={`self-start ${TAG}`}>{plan.forWho}</span>
                            <h3 className={`mt-5 ${H3}`}>{plan.name}</h3>
                            <p className="mt-3 flex items-start gap-2.5 text-[15px] leading-relaxed text-body">
                                <Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-ink" />
                                {plan.includes}
                            </p>
                            <p className="mt-auto pt-8 font-mono text-base text-ink">
                                {currency === "NGN" ? plan.ngn : plan.usd}
                                <span className="text-muted"> / month</span>
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
            <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-muted">{PLANS_FINE_PRINT}</p>
        </>
    );
}
