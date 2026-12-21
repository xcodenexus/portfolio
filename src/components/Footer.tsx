import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { SECURITY_PATH, SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import { LEARN_LINKS } from "@/lib/learn-links";
import { ABOUT_LINK, CONTACT_EMAIL, CONTACT_LINK, SECURITY_CHECK_LINK, SOCIAL_URLS, WHATSAPP_CHAT, WORK_LINK } from "@/lib/site";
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

const COLUMN_TITLE = "text-label text-muted mb-4";
const FOOTER_LINK = "inline-flex min-h-11 items-center text-sm text-body transition-colors hover:text-ink";

interface FooterColumn {
    title: string;
    links: readonly { name: string; href: string }[];
}

/** Services, Learn and Company. Contact is rendered separately because it has external links. */
const COLUMNS: readonly FooterColumn[] = [
    {
        title: "Services",
        links: [
            { name: "Business websites", href: "/services/business-websites" },
            { name: "Web apps", href: "/services/web-apps" },
            { name: "Security reviews", href: SECURITY_PATH },
            { name: SECURITY_CHECK_LINK.name, href: SECURITY_CHECK_LINK.href },
            { name: "AI Lead Response System", href: LEAD_RESPONSE_PATH },
        ],
    },
    { title: "Learn", links: LEARN_LINKS.map((item) => ({ name: item.navLabel, href: item.href })) },
    {
        title: "Company",
        links: [
            { name: ABOUT_LINK.name, href: ABOUT_LINK.href },
            { name: "Our work", href: WORK_LINK.href },
            { name: "Sample security report", href: SECURITY_SAMPLE_REPORT_PATH },
            { name: "Automation demos", href: `${LEAD_RESPONSE_PATH}#demos` },
            { name: "Get a quote", href: `${LEAD_RESPONSE_PATH}#book` },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="border-t border-line bg-paper px-6 pb-28 pt-16 md:pt-20 lg:pb-10">
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Logo />
                        <p className="mt-4 max-w-[28ch] text-sm text-muted">Build. Secure. Scale. A web, security and automation studio in Nigeria.</p>
                        <ul className="mt-6 flex gap-2">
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

                    <div>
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

                <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
                    © {new Date().getFullYear()} Olakanla Olayide. All rights reserved. Built with Next.js & Framer Motion.
                </p>
            </div>
        </footer>
    );
}
