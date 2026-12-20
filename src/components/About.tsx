"use client";

import { ArrowUpRight, Globe, LayoutDashboard, ShieldCheck, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";
import { SERVICES, servicePath, type ServiceSlug } from "@/content/services";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const SERVICE_ICONS: Record<ServiceSlug, LucideIcon> = {
    "business-websites": Globe,
    "web-apps": LayoutDashboard,
    "website-security": ShieldCheck,
};

const steps = HOW_IT_WORKS_STEPS;

/** The security review is the featured offer, so it comes first. */
const OFFERS = [...SERVICES].sort((a, b) => Number(b.slug === "website-security") - Number(a.slug === "website-security"));

const strengths = ["AI-assisted workflow, faster delivery", "Security-first builds"];

export default function About() {
    return (
        <section id="services" className="relative py-32 px-6 lg:px-20 bg-[#F8F7F2]">
            {/* Keeps old /#about links working after the section was renamed to "services". */}
            <span id="about" aria-hidden="true" className="absolute top-0" />

            <div className="max-w-[1400px] mx-auto">
                {/* Intro: heading on the left, proof and call to action on the right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 lg:items-end mb-16">
                    <div className="lg:col-span-7">
                        <SectionLabel tone="muted" className="mb-8">What I can do</SectionLabel>
                        <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1] text-black tracking-tight">
                            What can I <br />
                            do for you
                        </h2>
                        <p className="text-lg text-gray-500 leading-relaxed font-medium max-w-xl">
                            I specialize in building high-performance web applications using modern technologies and AI-assisted workflows. My focus is on websites that load fast, work on every phone, and stay secure.
                        </p>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="grid grid-cols-2 gap-8 mb-8">
                            <div>
                                <p className="text-4xl font-black text-black mb-2 tracking-tighter">30+</p>
                                <p className="text-xs font-bold text-gray-600 uppercase tracking-widest leading-loose">Projects <br /> completed</p>
                            </div>
                            <div>
                                <p className="text-4xl font-black text-black mb-2 tracking-tighter">7+</p>
                                <p className="text-xs font-bold text-gray-600 uppercase tracking-widest leading-loose">Years of <br /> experience</p>
                            </div>
                        </div>

                        <ul className="space-y-3">
                            {strengths.map((item) => (
                                <li key={item} className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-black">
                                    <span className="text-accent text-lg leading-none">✱</span> {item}
                                </li>
                            ))}
                        </ul>

                        <a
                            href="#contact"
                            className="mt-8 inline-flex min-h-12 items-center gap-2 bg-accent-strong text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase hover:bg-black transition-all shadow-xl shadow-accent/20"
                        >
                            Start A Project <ArrowUpRight size={18} strokeWidth={3} />
                        </a>
                    </div>
                </div>

                {/* The three offers sit in one row, so there is no empty column beside them */}
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {OFFERS.map((offer, idx) => {
                        const featured = offer.slug === "website-security";
                        return (
                        <Reveal as="li" key={offer.title} delay={idx * 0.1} className="flex">
                            <div className={`flex w-full flex-col bg-white p-8 rounded-sm border ${featured ? "border-accent shadow-xl shadow-accent/10" : "border-gray-100"} hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300`}>
                                {featured && (
                                    <span className="mb-4 w-fit rounded-full bg-[#F8F7F2] px-4 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">New</span>
                                )}
                                <span className="mb-6 flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                                    {(() => { const Icon = SERVICE_ICONS[offer.slug]; return <Icon size={22} aria-hidden="true" />; })()}
                                </span>
                                <h3 className="text-xl sm:text-2xl font-black text-black mb-3 tracking-tight">{offer.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed mb-6">{offer.promise}</p>

                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-3">Includes</p>
                                <ul className="space-y-2 mb-8">
                                    {offer.includes.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-sm font-bold text-black">
                                            <span className="text-accent leading-tight">✱</span> {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2">
                                    <a
                                        href={featured ? "/security#request" : "#contact"}
                                        className="inline-flex min-h-11 w-fit items-center gap-2 border border-black text-black px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent-strong hover:text-white hover:border-accent transition-all"
                                    >
                                        {featured ? "Free quick check" : "Get a quote"} <ArrowUpRight size={14} strokeWidth={3} />
                                    </a>
                                    <Link
                                        href={servicePath(offer.slug)}
                                        className="inline-flex min-h-11 items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-black hover:text-accent transition-colors"
                                    >
                                        Learn more<span className="sr-only"> about {offer.title}</span> <ArrowUpRight size={14} strokeWidth={3} className="text-accent" />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                        );
                    })}
                </ul>

                {/* How it works */}
                <div className="mt-28">
                    <SectionLabel tone="muted" className="mb-10">How it works</SectionLabel>
                    <ol className="grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-6">
                        {steps.map((step, idx) => {
                            const isLast = idx === steps.length - 1;
                            return (
                                <Reveal as="li" key={step.title} delay={idx * 0.1} className="flex gap-5 lg:flex-col">
                                    {/* Number plus connector: a vertical rail on phones, a horizontal line on desktop */}
                                    <div className="flex flex-col items-center lg:flex-row lg:gap-4">
                                        <span className="w-10 shrink-0 text-5xl lg:w-auto lg:text-6xl font-black text-accent-large leading-none tracking-tighter">
                                            {idx + 1}
                                        </span>
                                        {!isLast && (
                                            <span
                                                aria-hidden="true"
                                                className="mt-3 min-h-6 w-px flex-1 bg-accent/30 lg:mt-0 lg:h-px lg:min-h-0 lg:w-auto"
                                            />
                                        )}
                                    </div>
                                    <div className="mb-8 flex-1 bg-white p-6 rounded-sm border border-gray-100 lg:mb-0 lg:mt-5">
                                        <h3 className="text-lg font-black text-black tracking-tight leading-snug mb-2">{step.title}</h3>
                                        <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
