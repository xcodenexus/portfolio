"use client";

import { getApprovedTestimonials } from "@/data/testimonials";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { CARD, CONTAINER, SECTION } from "@/components/ui/layout";

/** Renders nothing at all unless at least one testimonial is approved. */
export default function Testimonials({ index }: { index: number }) {
    const items = getApprovedTestimonials();
    if (items.length === 0) return null;

    const columns = items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

    return (
        <section id="feedback" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader index={index} label="Client feedback" title="What clients say" />

                <ul className={`grid grid-cols-1 gap-5 ${columns}`}>
                    {items.map((item, idx) => (
                        <Reveal as="li" key={`${item.label}-${idx}`} index={idx}>
                            <figure className={CARD}>
                                <span aria-hidden="true" className="block h-8 select-none font-serif text-5xl leading-none text-muted/50">
                                    &ldquo;
                                </span>
                                <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-ink">{item.quote}</blockquote>
                                {/* Clients asked not to be named: the stored label is the only attribution. */}
                                <figcaption className="mt-8 border-t border-line pt-4 text-label text-muted">{item.label}</figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </ul>

                <p className="mt-6 text-sm text-muted">Some clients prefer to stay anonymous. Their words are shared with their permission.</p>
            </div>
        </section>
    );
}
