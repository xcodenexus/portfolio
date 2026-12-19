"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { SOCIAL_URLS } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";
import XIcon from "./XIcon";

/** Only the tools actually used to build client sites. */
const STACK = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

const WHATSAPP_NUMBER = "2349033211222";
const WHATSAPP_MESSAGE = "Hi Olakanla, I'd like a website for my business.";
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function Hero() {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-32 pb-20 px-6 lg:px-20 overflow-hidden bg-[#F8F7F2]">
            <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-start">

                {/* Left Side Content. Only slides in (never starts invisible), so the text is readable before JS loads. */}
                <motion.div
                    initial={{ y: 30 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="z-10"
                >
                    <div className="flex items-center gap-2 mb-8 uppercase tracking-[0.2em] font-bold text-xs text-gray-500">
                        <span className="text-accent text-lg">✱</span> Olakanla Olayide, full-stack developer
                    </div>

                    <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black leading-[1.1] mb-8 tracking-tight text-black">
                        Fast, secure websites for businesses that want <span className="text-accent-large">more customers.</span>
                    </h1>

                    <p className="text-base md:text-lg text-gray-500 max-w-2xl mb-12 leading-relaxed font-medium">
                        I build modern websites and web apps with React and Next.js, with security built in from day one. Live in weeks, not months.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-8 gap-y-6 mb-16">
                        <motion.a
                            href="#contact"
                            whileHover={{ backgroundColor: "#000000" }}
                            className="bg-accent-strong text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase transition-all shadow-xl shadow-accent/20 inline-flex items-center gap-2"
                        >
                            Start A Project <ArrowUpRight size={18} strokeWidth={3} />
                        </motion.a>
                        <motion.a
                            href={WHATSAPP_CHAT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-black text-black px-8 py-[18px] rounded-full font-black text-sm tracking-widest uppercase inline-flex items-center gap-2 hover:bg-black hover:text-white transition-all"
                        >
                            <WhatsAppIcon size={18} /> WhatsApp Me
                        </motion.a>
                        <motion.a
                            href="#projects"
                            className="text-black font-black text-sm tracking-widest uppercase flex items-center gap-2 min-h-11 hover:text-accent transition-all group"
                        >
                            View Projects <ArrowUpRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        <motion.a
                            href="/about"
                            className="text-black font-black text-sm tracking-widest uppercase flex items-center gap-2 min-h-11 hover:text-accent transition-all group"
                        >
                            My Story <ArrowUpRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold uppercase tracking-widest text-black border-r border-gray-300 pr-8">Socials</span>
                            <div className="flex gap-4">
                                {[
                                    { Icon: Github, href: SOCIAL_URLS.github, label: "GitHub" },
                                    { Icon: Linkedin, href: SOCIAL_URLS.linkedin, label: "LinkedIn" },
                                    { Icon: XIcon, href: SOCIAL_URLS.x, label: "X" },
                                    { Icon: WhatsAppIcon, href: SOCIAL_URLS.whatsapp, label: "WhatsApp" },
                                ].map(({ Icon, href, label }) => (
                                    <motion.a
                                        key={href}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        whileHover={{ scale: 1.1, backgroundColor: "#000" }}
                                        className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-accent-strong transition-all"
                                    >
                                        <Icon size={16} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side Portrait */}
                <motion.div
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative flex justify-center items-center lg:pt-10"
                >
                    {/* Decorative Background Shape */}
                    <div className="absolute -z-10 w-[110%] h-[110%] flex items-center justify-center translate-x-10">
                        <svg width="600" height="600" viewBox="0 0 600 600" className="text-accent fill-current opacity-90 drop-shadow-2xl">
                            <rect x="270" y="50" width="60" height="500" rx="30" transform="rotate(45 300 300)" />
                            <rect x="270" y="50" width="60" height="500" rx="30" transform="rotate(-45 300 300)" />
                            <rect x="270" y="50" width="60" height="500" rx="30" transform="rotate(0 300 300)" />
                            <rect x="270" y="50" width="60" height="500" rx="30" transform="rotate(90 300 300)" />
                        </svg>
                    </div>

                    {/* Portrait Container: fixed aspect ratio, so there is no layout shift while it loads */}
                    <div className="relative w-full max-w-[420px] xl:max-w-[460px] aspect-[4/5] z-10">
                        {/* Offset accent frame so the photo card does not sit flat */}
                        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-accent" />
                        <Image
                            src="/pic.PNG"
                            alt="Olakanla Olayide"
                            fill
                            priority
                            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 420px, 90vw"
                            className="object-cover rounded-3xl drop-shadow-2xl"
                        />
                    </div>
                </motion.div>

                {/* Proof strip: full width under both columns */}
                <div className="lg:col-span-2 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Built with</p>
                    <ul className="flex flex-wrap lg:flex-nowrap gap-3">
                        {STACK.map((tool) => (
                            <li
                                key={tool}
                                className="flex items-center gap-2 bg-white border border-gray-100 rounded-full px-4 py-2 text-xs font-black tracking-wide text-black"
                            >
                                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                                {tool}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Background Section Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[35rem] font-black text-black/[0.015] select-none pointer-events-none uppercase tracking-tighter">
                Olayide
            </div>
        </section>
    );
}
