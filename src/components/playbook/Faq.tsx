export interface FaqItem {
    q: string;
    a: string;
}

/** Accessible accordion built on native <details>/<summary>. No JavaScript. */
export default function Faq({ items }: { items: readonly FaqItem[] }) {
    return (
        <div className="divide-y divide-line border-y border-line">
            {items.map((item) => (
                <details key={item.q} className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-full border border-line font-mono text-base text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none"
                        >
                            +
                        </span>
                    </summary>
                    <p className="-mt-1 max-w-[65ch] pb-6 leading-relaxed text-body">{item.a}</p>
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
