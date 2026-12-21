import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { buttonClass } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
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
export default function Founder({ index }: { index: number }) {
    return (
        <section id="founder" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={`${CONTAINER} grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
                <Reveal className="lg:col-span-5">
                    <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-2xl border border-line bg-surface">
                        <Image
                            src="/pic.PNG"
                            alt="Olakanla Olayide, founder of XcodeNexus"
                            fill
                            sizes="(min-width: 1024px) 400px, 90vw"
                            className="object-cover"
                        />
                    </div>
                </Reveal>

                <Reveal className="lg:col-span-7">
                    <SectionLabel index={index}>The founder</SectionLabel>
                    <h2 className="text-h2 text-ink">Founded by Olakanla Olayide</h2>
                    <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-body">
                        <p>
                            My story with computers started in the early 2000s in rural Oyo State, where my father ran a computer shop. Around 2013 I
                            corrupted the Windows install on a family laptop, and bringing it back to life made me fall in love with computers.
                        </p>
                        <p>
                            At Federal Government College Ogbomoso I studied operating systems, networking and IoT in a Cisco ICT program. Today I
                            build websites and web apps, and I study how systems break so I can build them stronger.
                        </p>
                    </div>

                    <ul className="mt-7 flex flex-wrap gap-2" aria-label="Certifications and training">
                        {CERTIFICATIONS.map((item) => (
                            <li key={item} className={TAG}>
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Link href="/about" className={buttonClass("secondary", "md")}>
                            Read my story <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                        <ul className="flex gap-2">
                            {SOCIALS.map(({ Icon, href, label }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="flex size-11 items-center justify-center rounded-[10px] border border-line text-ink transition-colors hover:border-line-strong hover:bg-surface"
                                    >
                                        <Icon size={17} />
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
