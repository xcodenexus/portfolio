import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { SOCIAL_URLS } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";
import XIcon from "./XIcon";

const CERTIFICATIONS = ["Cisco Cybersecurity", "Cisco IT Essentials", "Cisco IoT", "TryHackMe offensive security training"];

const SOCIALS = [
    { Icon: Github, href: SOCIAL_URLS.github, label: "GitHub" },
    { Icon: Linkedin, href: SOCIAL_URLS.linkedin, label: "LinkedIn" },
    { Icon: XIcon, href: SOCIAL_URLS.x, label: "X" },
    { Icon: WhatsAppIcon, href: SOCIAL_URLS.whatsapp, label: "WhatsApp" },
] as const;

/** The founder, in the first person. The only part of the homepage that says "I". */
export default function Founder() {
    return (
        <section id="founder" className="overflow-hidden bg-white px-6 py-28 lg:px-20 lg:py-32">
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
                <Reveal className="lg:col-span-5">
                    <div className="relative mx-auto w-full max-w-[420px]">
                        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-accent" />
                        <div className="relative aspect-[4/5]">
                            <Image
                                src="/pic.PNG"
                                alt="Olakanla Olayide, founder of XcodeNexus"
                                fill
                                sizes="(min-width: 1024px) 420px, 90vw"
                                className="rounded-3xl object-cover drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </Reveal>

                <Reveal className="lg:col-span-7">
                    <SectionLabel tone="muted" className="mb-8">The founder</SectionLabel>
                    <h2 className="mb-8 text-4xl font-black leading-[1.1] tracking-tight text-black md:text-6xl">Founded by Olakanla Olayide</h2>
                    <div className="max-w-2xl space-y-5 text-lg font-medium leading-relaxed text-gray-500">
                        <p>
                            My story with computers started in the early 2000s in rural Oyo State, where my father ran a computer shop. Around 2013 I
                            corrupted the Windows install on a family laptop, and bringing it back to life made me fall in love with computers.
                        </p>
                        <p>
                            At Federal Government College Ogbomoso I studied operating systems, networking and IoT in a Cisco ICT program. Today I
                            build websites and web apps, and I study how systems break so I can build them stronger.
                        </p>
                    </div>

                    <ul className="mt-8 flex flex-wrap gap-3">
                        {CERTIFICATIONS.map((item) => (
                            <li key={item} className="rounded-full border border-gray-100 bg-[#F8F7F2] px-4 py-2 text-xs font-black tracking-wide text-black">
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                        <Link
                            href="/about"
                            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-black px-8 py-3 text-sm font-black uppercase tracking-widest text-black transition-all hover:bg-black hover:text-white"
                        >
                            Read my story <ArrowUpRight size={18} strokeWidth={3} aria-hidden="true" />
                        </Link>
                        <ul className="flex gap-3">
                            {SOCIALS.map(({ Icon, href, label }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="flex size-11 items-center justify-center rounded-full bg-black text-white transition-all hover:bg-accent-strong"
                                    >
                                        <Icon size={16} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
