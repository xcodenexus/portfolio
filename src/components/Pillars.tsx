import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { PILLARS } from "@/content/pillars";

/** The three pillars: Build, Secure, Scale. */
export default function Pillars() {
    return (
        <section id="services" className="relative bg-white px-6 py-28 lg:px-20 lg:py-32">
            {/* Keeps old /#about links working. */}
            <span id="about" aria-hidden="true" className="absolute top-0" />

            <div className="mx-auto max-w-[1400px]">
                <Reveal className="mb-16 max-w-3xl">
                    <SectionLabel tone="muted" className="mb-8">What we do</SectionLabel>
                    <h2 className="mb-6 text-4xl font-black leading-[1.1] tracking-tight text-black md:text-6xl">Three ways we help</h2>
                    <p className="text-lg font-medium leading-relaxed text-gray-500">
                        Most businesses need a site that works, a site that is safe, and less manual work behind it. We cover all three, so you deal with one team.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {PILLARS.map(({ key, label, title, text, bullets, links, Icon }, idx) => (
                        <Reveal as="li" key={key} delay={idx * 0.1} className="flex">
                            <div className="flex w-full flex-col rounded-sm border border-gray-100 bg-[#F8F7F2] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-10">
                                <span className="mb-6 flex size-12 items-center justify-center rounded-full bg-white text-accent">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">{label}</p>
                                <h3 className="mb-3 text-2xl font-black tracking-tight text-black">{title}</h3>
                                <p className="mb-6 font-medium leading-relaxed text-gray-500">{text}</p>
                                <ul className="mb-8 space-y-2">
                                    {bullets.map((bullet) => (
                                        <li key={bullet} className="flex items-start gap-3 text-sm font-bold text-black">
                                            <span aria-hidden="true" className="leading-tight text-accent">✱</span> {bullet}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1">
                                    {links.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="inline-flex min-h-11 items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-black transition-colors hover:text-accent"
                                        >
                                            {link.label} <ArrowUpRight size={14} strokeWidth={3} className="text-accent" aria-hidden="true" />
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
