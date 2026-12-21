import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CARD, CARD_HOVER, CONTAINER, SECTION } from "@/components/ui/layout";
import { PILLARS } from "@/content/pillars";

/** The three pillars: Build, Secure, Scale. */
export default function Pillars({ index }: { index: number }) {
    return (
        <section id="services" className={`relative border-t border-line bg-paper ${SECTION}`}>
            {/* Keeps old /#about links working. */}
            <span id="about" aria-hidden="true" className="absolute top-0" />

            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="What we do"
                    title="Three ways we help"
                    lead="Most businesses need a site that works, a site that is safe, and less manual work behind it. We cover all three, so you deal with one team."
                />

                <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {PILLARS.map(({ key, label, title, text, bullets, links, Icon }, idx) => (
                        <Reveal as="li" key={key} index={idx}>
                            <div className={`${CARD} ${CARD_HOVER}`}>
                                <div className="mb-8 flex items-center justify-between">
                                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-ink" />
                                    <span className="text-label text-muted">{label}</span>
                                </div>
                                <h3 className="text-h3 text-ink">{title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{text}</p>
                                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                                    {bullets.map((bullet) => (
                                        <li key={bullet} className="text-[15px] text-body">
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-6">
                                    {links.map((link) => (
                                        <Link key={link.href} href={link.href} className={`${TEXT_LINK} text-[15px]`}>
                                            {link.label} <ArrowUpRight size={16} className={TEXT_LINK_ARROW} aria-hidden="true" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
