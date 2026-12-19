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
        <section aria-labelledby="related-heading" className="bg-white px-6 py-20 lg:px-20">
            <div className="mx-auto max-w-[1400px]">
                <SectionLabel>Keep learning</SectionLabel>
                <h2 id="related-heading" className="mb-10 text-3xl font-black leading-[1.1] tracking-tight text-black md:text-5xl">
                    Related pages
                </h2>
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {items.map((item) => (
                        <li key={item.href} className="relative flex flex-col rounded-sm border border-gray-100 bg-[#F8F7F2] p-8 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5">
                            <h3 className="mb-3 text-xl font-black tracking-tight text-black">{item.title}</h3>
                            <p className="mb-6 flex-1 font-medium leading-relaxed text-gray-500">{item.text}</p>
                            <Link
                                href={item.href}
                                className="inline-flex min-h-11 items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] after:absolute after:inset-0"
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
