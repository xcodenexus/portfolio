"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import SecurityCheck from "@/components/security/SecurityCheck";
import { START_PROJECT_LINK, WORK_LINK } from "@/lib/site";

/** The tools we actually use to build client sites. */
const STACK = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

const PATH_CARD = "flex flex-col rounded-sm border border-gray-100 bg-white p-8 shadow-xl shadow-black/5 lg:p-10";
const PATH_LABEL = "mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong";
const PATH_TITLE = "text-2xl font-black tracking-tight text-black md:text-3xl";

export default function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-20 pt-32 lg:px-20 lg:pt-40">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />

            <div className="relative mx-auto w-full max-w-[1400px]">
                {/* Only slides in (never starts invisible), so the text is readable before JS loads. */}
                <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
                    <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                        <span className="text-lg text-accent">✱</span> XcodeNexus · Build. Secure. Scale.
                    </div>

                    <h1 className="mb-8 max-w-5xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                        We build, secure and automate <span className="text-accent-large">the technology your business runs on.</span>
                    </h1>

                    <p className="mb-14 max-w-2xl text-base font-medium leading-relaxed text-gray-500 md:text-lg">
                        We are a tech agency in Nigeria. We build websites and web apps, find and fix the security risks in them, and automate
                        repeat work with chatbots and workflows.
                    </p>
                </motion.div>

                {/* Two paths: a new project, or a site that already exists */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className={PATH_CARD}>
                        <p className={PATH_LABEL}>Build</p>
                        <h2 className={PATH_TITLE}>Need a website or app?</h2>
                        <p className="mb-8 mt-4 font-medium leading-relaxed text-gray-600">
                            Tell us the idea. You get a clear scope, price and timeline before anything starts.
                        </p>
                        <div className="mt-auto flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
                            <Link
                                href={START_PROJECT_LINK.href}
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-10 py-5 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-accent/20 transition-all hover:bg-black"
                            >
                                Start a project <ArrowUpRight size={18} strokeWidth={3} aria-hidden="true" />
                            </Link>
                            <Link
                                href={WORK_LINK.href}
                                className="group inline-flex min-h-11 items-center gap-2 text-sm font-black uppercase tracking-widest text-black transition-all hover:text-accent"
                            >
                                See our work <ArrowUpRight size={18} strokeWidth={3} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>

                    <div className={PATH_CARD}>
                        <p className={PATH_LABEL}>Secure</p>
                        <h2 className={PATH_TITLE}>Already have a website?</h2>
                        <p className="mb-6 mt-4 font-medium leading-relaxed text-gray-600">
                            Get a free A to F security grade in seconds. It only looks at what any visitor can see.
                        </p>
                        <div className="mt-auto">
                            <SecurityCheck variant="compact" />
                        </div>
                    </div>
                </div>

                <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold text-gray-600">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Built with</span>
                    {STACK.map((tool, index) => (
                        <span key={tool} className="inline-flex items-center gap-3">
                            {tool}
                            {index < STACK.length - 1 && <span aria-hidden="true" className="size-1 rounded-full bg-accent" />}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    );
}
