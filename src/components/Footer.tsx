import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import { SERVICES, servicePath } from "@/content/services";
import { LEARN_LINKS } from "@/lib/learn-links";
import { CONTACT_EMAIL, CONTACT_LINK, SECTION_LINKS, SOCIAL_URLS, WHATSAPP_CHAT } from "@/lib/site";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import XIcon from "./XIcon";

const SOCIALS = [
    { Icon: Github, href: SOCIAL_URLS.github, label: "GitHub" },
    { Icon: Linkedin, href: SOCIAL_URLS.linkedin, label: "LinkedIn" },
    { Icon: XIcon, href: SOCIAL_URLS.x, label: "X" },
    { Icon: WhatsAppIcon, href: SOCIAL_URLS.whatsapp, label: "WhatsApp" },
] as const;

/** Split at the "@" so the address can only wrap there on very small screens. */
const CONTACT_EMAIL_PARTS = [CONTACT_EMAIL.split("@")[0], `@${CONTACT_EMAIL.split("@")[1]}`] as const;

const COLUMN_TITLE = "text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-5";
const FOOTER_LINK =
    "inline-flex min-h-11 items-center text-sm font-bold text-black hover:text-accent transition-colors";

export default function Footer() {
    return (
        <footer className="py-20 px-6 lg:px-20 border-t border-gray-100 bg-[#F8F7F2]">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-4">
                        <Logo />
                        <p className="mt-6 max-w-xs text-gray-500 font-medium leading-relaxed">
                            Fast, secure websites for businesses.
                        </p>
                        <ul className="mt-8 flex gap-3">
                            {SOCIALS.map(({ Icon, href, label }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="text-black hover:text-accent hover:-translate-y-1 transition-all bg-white w-11 h-11 rounded-full flex items-center justify-center shadow-sm border border-gray-100"
                                    >
                                        <Icon size={18} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Explore */}
                    <nav aria-label="Explore" className="lg:col-span-2">
                        <p className={COLUMN_TITLE}>Explore</p>
                        <ul className="space-y-0">
                            {[...SECTION_LINKS, CONTACT_LINK].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className={FOOTER_LINK}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className={`${COLUMN_TITLE} mt-8`}>Services</p>
                        <ul className="space-y-0">
                            {SERVICES.map((service) => (
                                <li key={service.slug}>
                                    <Link href={servicePath(service.slug)} className={FOOTER_LINK}>
                                        {service.footerLabel}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href={SECURITY_SAMPLE_REPORT_PATH} className={FOOTER_LINK}>
                                    Sample security report
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Learn */}
                    <nav aria-label="Learn" className="lg:col-span-3">
                        <p className={COLUMN_TITLE}>Learn</p>
                        <ul className="space-y-0">
                            {LEARN_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={FOOTER_LINK}>
                                        {item.navLabel}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div className="col-span-2 lg:col-span-3">
                        <p className={COLUMN_TITLE}>Contact</p>
                        <ul className="space-y-0">
                            <li>
                                <a href={`mailto:${CONTACT_EMAIL}`} className={`${FOOTER_LINK} lg:whitespace-nowrap`}>
                                    {CONTACT_EMAIL_PARTS[0]}<wbr />{CONTACT_EMAIL_PARTS[1]}
                                </a>
                            </li>
                            <li>
                                <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK}>
                                    WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <p className="mt-16 pt-8 border-t border-gray-200 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] text-center md:text-left">
                    © {new Date().getFullYear()} Olakanla Olayide. All rights reserved. <br className="md:hidden" />
                    <span className="hidden md:inline"> | </span>
                    Built with Next.js & Framer Motion.
                </p>
            </div>
        </footer>
    );
}
