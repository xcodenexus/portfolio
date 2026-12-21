"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEARN_LINKS, type LearnLink } from "@/lib/learn-links";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CARD_HOVER, CONTAINER, SECTION } from "@/components/ui/layout";

/**
 * Free resources take the first row (2 wide cards), ebooks the second (3 cards),
 * so no card is ever left alone on a row. Full class names so Tailwind sees them.
 */
function spanFor(item: LearnLink, isLast: boolean): string {
    const tablet = isLast ? "md:col-span-2" : "";
    return item.kind === "free" ? `${tablet} lg:col-span-3` : `${tablet} lg:col-span-2`;
}

/** Same frame for every card: the ebook's cover, or a typographic cover for the free pieces. */
function Cover({ item }: { item: LearnLink }) {
    if (item.cover) {
        return (
            <div className="relative h-52 border-b border-line bg-paper">
                <Image
                    src={item.cover.src}
                    alt={item.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                    className="object-contain p-5"
                />
            </div>
        );
    }
    return (
        <div aria-hidden="true" className="flex h-52 flex-col justify-between border-b border-line bg-paper p-6">
            <span className="text-label text-muted">{item.tag} · Free</span>
            <span className="max-w-[18ch] text-2xl font-medium leading-tight tracking-tight text-ink">{item.title}</span>
        </div>
    );
}

export default function AIResources({ index }: { index: number }) {
    return (
        <section id="learn" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="Free guides and ebooks"
                    title="Learn"
                    lead="We also teach. Start with the free pieces, and go deeper with an ebook if you want a full plan."
                />

                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
                    {LEARN_LINKS.map((item, idx) => (
                        <Reveal as="li" key={item.href} index={idx % 3} className={spanFor(item, idx === LEARN_LINKS.length - 1)}>
                            <article className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface ${CARD_HOVER}`}>
                                <Cover item={item} />
                                <div className="flex flex-1 flex-col p-6 md:p-7">
                                    <p className="mb-2 text-label text-muted">{item.tag}</p>
                                    <h3 className="text-h3 text-ink">{item.title}</h3>
                                    <p className="mt-2 flex-1 leading-relaxed text-body">{item.desc}</p>
                                    {/* The link covers the whole card, so the cover is clickable too. */}
                                    <Link href={item.href} className={`${TEXT_LINK} mt-5 text-[15px] after:absolute after:inset-0`}>
                                        {item.cta}
                                        <span className="sr-only">: {item.title}</span>
                                        <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                                    </Link>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
