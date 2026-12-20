import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

export interface RelatedItem {
    href: string;
    title: string;
    text: string;
}

/** Internal links to related pages, shown at the bottom of guide and ebook pages. */
export default function RelatedPages({ items }: { items: readonly RelatedItem[] }) {
    return (
        <section aria-labelledby="related-heading" className="bg-white px-6 py-20">
            <div className="mx-auto max-w-6xl">
                <SectionLabel>Keep learning</SectionLabel>
                <h2 id="related-heading" className="mb-10 text-ink text-h2">
                    Related pages
                </h2>
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {items.map((item) => (
                        <li key={item.href} className="relative flex flex-col rounded-2xl border border-line bg-paper p-8 transition-all hover:border-accent/40">
                            <h3 className="mb-3 text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
                            <p className="mb-6 flex-1 font-medium leading-relaxed text-muted">{item.text}</p>
                            <Link
                                href={item.href}
                                className="inline-flex min-h-11 items-center gap-3 text-sm font-medium after:absolute after:inset-0"
                            >
                                Read more
                                <span className="sr-only">: {item.title}</span>
                                <ArrowRight size={16} className="text-accent" aria-hidden />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
