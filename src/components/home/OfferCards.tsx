import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CARD, CARD_HOVER, CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import { HOME_OFFERS, type HomeOffer } from "@/content/home";

function OfferLink({ cta }: { cta: HomeOffer["cta"] }) {
    const content = (
        <>
            {cta.label} <ArrowUpRight size={16} className={TEXT_LINK_ARROW} aria-hidden="true" />
        </>
    );
    const className = `${TEXT_LINK} text-[15px]`;
    if (cta.external) {
        return (
            <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
            </a>
        );
    }
    return (
        <Link href={cta.href} className={className}>
            {content}
        </Link>
    );
}

/** Four equal offers under the hero. The Lead Response System comes first and is the only one tagged. */
export default function OfferCards({ index }: { index: number }) {
    return (
        <section id="services" className={`relative border-t border-line bg-paper ${SECTION}`}>
            {/* Keeps old /#about links working. */}
            <span id="about" aria-hidden="true" className="absolute top-0" />

            <div className={CONTAINER}>
                <SectionHeader index={index} label="What we do" title="Four ways we help" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {HOME_OFFERS.map((offer, idx) => (
                        <Reveal as="li" key={offer.title} index={idx}>
                            <div className={`${CARD} ${CARD_HOVER} lg:p-6 ${offer.tag ? "border-line-strong" : ""}`}>
                                <div className="mb-6 min-h-7">{offer.tag && <span className={TAG}>{offer.tag}</span>}</div>
                                <h3 className="text-h3 text-ink">{offer.title}</h3>
                                {offer.tagline && <p className="mt-2 font-medium text-ink">{offer.tagline}</p>}
                                <p className="mt-3 leading-relaxed text-body">{offer.text}</p>
                                <div className="mt-auto pt-6">
                                    <OfferLink cta={offer.cta} />
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
