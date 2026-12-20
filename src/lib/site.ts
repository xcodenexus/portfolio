import { AUTOMATION_PATH } from "@/content/automation";
import { SECURITY_PATH } from "@/content/security";
import { WHATSAPP_URL } from "@/lib/playbook-config";

export interface NavLink {
    name: string;
    href: string;
}

export interface NavGroup {
    heading: string;
    links: readonly NavLink[];
}

/** The Services dropdown, grouped by pillar. Links are always absolute so they also work from subpages. */
export const SERVICE_GROUPS: readonly NavGroup[] = [
    {
        heading: "Build",
        links: [
            { name: "Business websites", href: "/services/business-websites" },
            { name: "Web apps", href: "/services/web-apps" },
        ],
    },
    { heading: "Secure", links: [{ name: "Security reviews", href: SECURITY_PATH }] },
    { heading: "Scale", links: [{ name: "AI automation", href: AUTOMATION_PATH }] },
];

export const SECURITY_CHECK_LINK: NavLink = { name: "Free security check", href: `${SECURITY_PATH}#check` };
export const WORK_LINK: NavLink = { name: "Work", href: "/#projects" };
export const ABOUT_LINK: NavLink = { name: "About", href: "/about" };
export const CONTACT_LINK: NavLink = { name: "Contact", href: "/#contact" };
export const START_PROJECT_LINK: NavLink = { name: "Start a project", href: "/#contact" };

export const CONTACT_EMAIL = "xcodenexus@gmail.com";
export const WHATSAPP_CHAT = WHATSAPP_URL;

export const SOCIAL_URLS = {
    github: "https://github.com/xcodenexus",
    linkedin: "https://www.linkedin.com/in/olakanlajohn/",
    x: "https://x.com/xcodenexus",
    whatsapp: WHATSAPP_URL,
} as const;
