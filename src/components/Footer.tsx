import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { AUTOMATION_PATH } from "@/content/automation";
import { SECURITY_PATH, SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import { LEARN_LINKS } from "@/lib/learn-links";
import { CONTACT_EMAIL, CONTACT_LINK, SECURITY_CHECK_LINK, SOCIAL_URLS, WHATSAPP_CHAT, WORK_LINK } from "@/lib/site";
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

interface FooterColumn {
    title: string;
    links: readonly { name: string; href: string }[];
}

/** One column per pillar, then Learn. Contact is rendered separately because it has external links. */
const COLUMNS: readonly FooterColumn[] = [
    {
        title: "Build",
        links: [
            { name: "Business websites", href: "/services/business-websites" },
            { name: "Web apps", href: "/services/web-apps" },
            { name: "Our work", href: WORK_LINK.href },
        ],
    },
    {
        title: "Secure",
        links: [
            { name: SECURITY_CHECK_LINK.name, href: SECURITY_CHECK_LINK.href },
            { name: "Security reviews", href: SECURITY_PATH },
            { name: "Sample security report", href: SECURITY_SAMPLE_REPORT_PATH },
        ],
    },
    {
        title: "Scale",
        links: [
            { name: "AI automation", href: AUTOMATION_PATH },
            { name: "Live demos", href: `${AUTOMATION_PATH}#demos` },
            { name: "Book a free call", href: `${AUTOMATION_PATH}#book` },
        ],
    },
    { title: "Learn", links: LEARN_LINKS.map((item) => ({ name: item.navLabel, href: item.href })) },
];

export default function Footer() {
    return (
        <footer className="py-20 px-6 lg:px-20 border-t border-gray-100 bg-[#F8F7F2]">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col gap-8 pb-12 md:flex-row md:items-end md:justify-between">
                    <div>
                        <Logo />
                        <p className="mt-6 text-2xl font-black tracking-tight text-black">Build. Secure. Scale.</p>
                    </div>
                    <ul className="flex gap-3">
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

                <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-gray-200 pt-12 lg:grid-cols-5">
                    {COLUMNS.map((column) => (
                        <nav key={column.title} aria-label={column.title}>
                            <p className={COLUMN_TITLE}>{column.title}</p>
                            <ul>
                                {column.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className={FOOTER_LINK}>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    {/* Contact */}
                    <div className="col-span-2 lg:col-span-1">
                        <p className={COLUMN_TITLE}>Contact</p>
                        <ul>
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
                            <li>
                                <Link href={CONTACT_LINK.href} className={FOOTER_LINK}>
                                    Contact form
                                </Link>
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
