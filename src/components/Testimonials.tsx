"use client";

import { getApprovedTestimonials } from "@/data/testimonials";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

/** Renders nothing at all unless at least one testimonial is approved. */
export default function Testimonials() {
    const items = getApprovedTestimonials();
    if (items.length === 0) return null;

    const columns = items.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

    return (
        <section id="feedback" className="bg-[#F8F7F2] px-6 py-24 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <SectionLabel>Client feedback</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight mb-12">
                What clients say
            </h2>

            <ul className={`grid grid-cols-1 gap-6 ${columns}`}>
                {items.map((item, idx) => (
                    <Reveal
                        as="li"
                        key={`${item.label}-${idx}`}
                        delay={idx * 0.1}
                        className="bg-white rounded-sm border border-gray-100 p-10"
                    >
                        <figure className="flex h-full flex-col">
                            <span aria-hidden="true" className="block h-12 text-8xl font-black leading-[0.8] text-accent-large select-none">
                                &ldquo;
                            </span>
                            <blockquote className="text-xl md:text-2xl text-black font-medium leading-relaxed mb-8 flex-1">
                                {item.quote}
                            </blockquote>
                            <figcaption className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">
                                {item.label}
                            </figcaption>
                        </figure>
                    </Reveal>
                ))}
            </ul>

            <p className="mt-8 text-sm text-gray-600 font-medium">
                Some clients prefer to stay anonymous. Their words are shared with their permission.
            </p>
          </div>
        </section>
    );
}
