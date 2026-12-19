export interface FaqItem {
    q: string;
    a: string;
}

/** Accessible accordion built on native <details>/<summary>. No JavaScript. */
export default function Faq({ items }: { items: readonly FaqItem[] }) {
    return (
        <div className="space-y-3">
            {items.map((item) => (
                <details key={item.q} className="group rounded-sm border border-gray-100 bg-white p-5 open:border-accent">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 min-h-11 text-lg font-black text-black focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F8F7F2] text-xl text-accent transition-transform group-open:rotate-45"
                        >
                            +
                        </span>
                    </summary>
                    <p className="mt-3 font-medium text-gray-600">{item.a}</p>
                </details>
            ))}
        </div>
    );
}

export function faqJsonLd(items: readonly FaqItem[]) {
    return {
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
    };
}
