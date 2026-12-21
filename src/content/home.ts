/** Homepage copy: the hero headline and subhead from the owner's "homepage and Lead Response offer copy" doc. */

export const HOME_TITLE = "Websites and software that bring you customers | XcodeNexus"; // 59 characters
export const HOME_DESCRIPTION =
    "We build websites, custom software and the AI that answers every enquiry for you, all secured from day one. Based in Nigeria.";

export const HERO_HEADLINE = "Websites and software that bring you customers.";
export const HERO_SUBHEAD =
    "We build high-performing websites, custom software and AI-powered automation that help your business attract customers, streamline operations and grow securely.";

export type HomeServiceKey = "websites" | "software" | "automation" | "security";

export interface HomeService {
    key: HomeServiceKey;
    title: string;
    text: string;
    /** Three things it covers, shown as tags. */
    includes: readonly string[];
    href: string;
}

/** The section under the hero. Every claim here is already on the linked page. */
export const HOME_SERVICES_HEADER = {
    label: "What we do",
    title: "Four services, one team",
    lead: "From your first website to AI that answers your customers, one team builds it, secures it and supports it.",
} as const;

export const HOME_SERVICES: readonly HomeService[] = [
    {
        key: "websites",
        title: "Website & web application development",
        text: "Fast, mobile-first websites, online stores and web apps that turn visitors into enquiries.",
        includes: ["Business websites", "Online stores", "Web apps"],
        href: "/services/business-websites",
    },
    {
        key: "software",
        title: "Custom software development",
        text: "Dashboards and internal tools shaped around how your business works, with logins and data when you need them.",
        includes: ["Dashboards", "Internal tools", "Logins and databases"],
        href: "/services/web-apps",
    },
    {
        key: "automation",
        title: "AI automation & AI agents",
        text: "AI that answers enquiries day and night, follows up and books customers, plus workflows that take repeat work off your team.",
        includes: ["WhatsApp and website chatbots", "Workflow automation", "AI document processing"],
        href: "/lead-response",
    },
    {
        key: "security",
        title: "Website security & technical support",
        text: "A free security check, a private review ranked by risk, then fixes, updates and monitoring so your site stays safe.",
        includes: ["Free security check", "Security review", "Fixes and monitoring"],
        href: "/security",
    },
];
