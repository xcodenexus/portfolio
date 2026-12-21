import { LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { SECURITY_CHECK_LINK, WORK_LINK, whatsappLink } from "@/lib/site";

/** Homepage copy, from the owner's "homepage and Lead Response offer copy" doc. */

export const HOME_TITLE = "Websites and software that bring you customers | XcodeNexus"; // 59 characters
export const HOME_DESCRIPTION =
    "We build websites, custom software and the AI that answers every enquiry for you, all secured from day one. Based in Nigeria.";

export const HERO_HEADLINE = "Websites and software that bring you customers.";
export const HERO_SUBHEAD =
    "We build your website, your custom software and the AI that answers every enquiry for you, all secured from day one.";
/** TODO(Olakanla): add "See the 3-minute demo" as the primary hero button once the video is recorded. */
export const HERO_TRUST = ["40+ projects delivered", "Reply within 24 hours", "Security built into every build"] as const;

export interface HomeOffer {
    title: string;
    tagline?: string;
    text: string;
    cta: { label: string; href: string; external?: boolean };
    /** Shown as a small tag on the card. Only the first card has one. */
    tag?: string;
}

export const HOME_OFFERS: readonly HomeOffer[] = [
    {
        title: "AI Lead Response System",
        tag: "Start here",
        tagline: "Never lose a lead again.",
        text: "Every enquiry from your website, WhatsApp and Instagram answered fast, followed up automatically and turned into a booking.",
        cta: { label: "See how it works", href: LEAD_RESPONSE_PATH },
    },
    {
        title: "Websites and software",
        text: "Fast websites, web apps and online stores that turn visits into WhatsApp chats, calls and bookings. Add the Lead Response System on top when you are ready.",
        cta: { label: "See our websites and apps", href: WORK_LINK.href },
    },
    {
        title: "Custom software",
        text: "Dashboards and internal systems for bookings, staff, jobs, invoices or applicants, built around how your business runs.",
        cta: {
            label: "Tell us what you need",
            href: whatsappLink("Hi XcodeNexus, I'd like to talk about custom software for my business."),
            external: true,
        },
    },
    {
        title: "Security review",
        text: "Not sure how safe your website or app is? Get a fixed-price review, or run the free security check first and see a sample report. Every build we ship also includes a security checklist (OWASP Top 10 aligned).",
        cta: { label: "Run the free security check", href: SECURITY_CHECK_LINK.href },
    },
];

export const FINAL_CTA_TEXT =
    "Send us a message on WhatsApp and we will show you how many enquiries your business could be losing.";
