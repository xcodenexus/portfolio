import { Cog, Globe, ShieldCheck, type LucideIcon } from "lucide-react";
import { LEAD_RESPONSE_NAME, LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { SECURITY_PATH } from "@/content/security";

export interface PillarLink {
    label: string;
    href: string;
}

export interface Pillar {
    key: "build" | "secure" | "scale";
    label: string;
    title: string;
    text: string;
    bullets: readonly string[];
    links: readonly PillarLink[];
    Icon: LucideIcon;
}

/** The three pillars of the agency, shown on the homepage. */
export const PILLARS: readonly Pillar[] = [
    {
        key: "build",
        label: "Build",
        title: "Websites, web apps and online stores",
        text: "Fast, mobile-friendly products that fit how your business works.",
        bullets: ["Business websites", "Web apps and dashboards", "Online stores"],
        links: [
            { label: "Business websites", href: "/services/business-websites" },
            { label: "Web apps", href: "/services/web-apps" },
        ],
        Icon: Globe,
    },
    {
        key: "secure",
        label: "Secure",
        title: "Find the risks, then fix them",
        text: "We review how your site is exposed, give you a private report ranked by risk, and fix what we find.",
        bullets: ["Free instant security check", "Private security review", "Fixing, hardening and monitoring"],
        links: [{ label: "Website security", href: SECURITY_PATH }],
        Icon: ShieldCheck,
    },
    {
        key: "scale",
        label: "Scale",
        title: "Automation that saves you hours",
        text: "Hand the repeat work to bots and workflows, and keep people for the work that needs them.",
        bullets: ["WhatsApp and website chatbots", "Workflow automation", "AI document processing"],
        links: [{ label: LEAD_RESPONSE_NAME, href: LEAD_RESPONSE_PATH }],
        Icon: Cog,
    },
];
