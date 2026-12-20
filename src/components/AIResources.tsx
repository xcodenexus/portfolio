"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEARN_LINKS, type LearnLink } from "@/lib/learn-links";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import BuildItYourself from "@/components/BuildItYourself";

const FREE_LINKS = LEARN_LINKS.filter((item) => item.kind === "free");
const EBOOK_LINKS = LEARN_LINKS.filter((item) => item.kind === "ebook");

const CARD =
    "relative flex flex-col bg-[#F8F7F2] border border-gray-100 rounded-sm hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 group has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent";

function CardBody({ item }: { item: LearnLink }) {
    return (
        <>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong mb-4">{item.tag}</span>
            <h3 className="text-xl font-black text-black tracking-tight mb-3 group-hover:text-accent transition-colors">
                {item.title}
            </h3>
            <p className="text-gray-500 font-medium leading-relaxed mb-8 flex-1">{item.desc}</p>
            <Link
                href={item.href}
                className="inline-flex min-h-11 items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] group-hover:gap-5 transition-all after:absolute after:inset-0 focus:outline-none"
            >
                {item.cta}
                <span className="sr-only">: {item.title}</span>
                <ArrowRight size={16} className="text-accent" aria-hidden />
            </Link>
        </>
    );
}

export default function AIResources() {
    return (
        <section id="learn" className="py-24 px-6 lg:px-20 bg-white border-b border-gray-100">
            <div className="max-w-[1400px] mx-auto">
                <Reveal className="mb-14 max-w-2xl">
                    <SectionLabel>Free guides and ebooks</SectionLabel>
                    <h2 className="text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight mb-6">Learn</h2>
                    <p className="text-gray-500 text-lg leading-relaxed font-medium">
                        We also teach. Start with the free pieces, and go deeper with an ebook if you want a full plan.
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Free resources: compact cards stacked in the first column */}
                    <div className="md:col-span-2 lg:col-span-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                        {FREE_LINKS.map((item, idx) => (
                            <Reveal key={item.href} delay={idx * 0.1} className={`${CARD} p-8`}>
                                <CardBody item={item} />
                            </Reveal>
                        ))}
                    </div>

                    {/* Ebooks: the cover is shown on every card */}
                    {EBOOK_LINKS.map((item, idx) => (
                        <Reveal
                            key={item.href}
                            delay={(idx + FREE_LINKS.length) * 0.1}
                            className={`${CARD} ${idx === EBOOK_LINKS.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
                        >
                            {item.cover && (
                                <div className="relative h-56 w-full overflow-hidden rounded-t-sm bg-white border-b border-gray-100">
                                    <Image
                                        src={item.cover.src}
                                        alt={item.cover.alt}
                                        fill
                                        sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 90vw"
                                        className="object-contain p-4 group-hover:scale-105 motion-reduce:group-hover:scale-100 transition-transform duration-500"
                                    />
                                </div>
                            )}
                            <div className="flex flex-1 flex-col p-8">
                                <CardBody item={item} />
                            </div>
                        </Reveal>
                    ))}
                </div>

                <BuildItYourself />
            </div>
        </section>
    );
}
