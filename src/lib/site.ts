import { WHATSAPP_URL } from "@/lib/playbook-config";

/** Section links on the homepage. Always absolute so they also work from subpages. */
export const SECTION_LINKS = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Projects", href: "/#projects" },
    { name: "Skills", href: "/#skills" },
] as const;

export const SECURITY_LINK = { name: "Security", href: "/security" } as const;
export const CONTACT_LINK = { name: "Contact", href: "/#contact" } as const;
export const HIRE_LINK = { name: "Hire me", href: "/#contact" } as const;

export const CONTACT_EMAIL = "xcodenexus@gmail.com";
export const WHATSAPP_CHAT = WHATSAPP_URL;

export const SOCIAL_URLS = {
    github: "https://github.com/xcodenexus",
    linkedin: "https://www.linkedin.com/in/olakanlajohn/",
    x: "https://x.com/xcodenexus",
    whatsapp: WHATSAPP_URL,
} as const;
