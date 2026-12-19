import {
    AI_GUIDE_URL,
    BUILD_WEBSITES_COVER,
    BUILD_WEBSITES_FULL_TITLE,
    BUILD_WEBSITES_PAGES,
    BUILD_WEBSITES_PRICE_LABEL,
    BUILD_WEBSITES_URL,
    COVER_IMAGE,
    PLAYBOOK_URL,
    PROMPT_LESSON_URL,
    SELL_PDF_COVER,
    SELL_PDF_PAGES,
    SELL_PDF_PRICE_LABEL,
    SELL_PDF_URL,
} from "@/lib/playbook-config";

export interface LearnCover {
    src: string;
    alt: string;
}

export interface LearnLink {
    kind: "free" | "ebook";
    tag: string;
    title: string;
    desc: string;
    href: string;
    cta: string;
    /** Label used in the navbar Learn dropdown and the footer. */
    navLabel: string;
    /** Shown on every ebook card. Free resources have no cover. */
    cover?: LearnCover;
}

/** Every learning resource, in the order shown in the navbar, the homepage and the footer. */
export const LEARN_LINKS: readonly LearnLink[] = [
    {
        kind: "free",
        tag: "Free lesson",
        title: "How to write better prompts",
        desc: "A 10-minute lesson with a live prompt builder. No signup.",
        href: PROMPT_LESSON_URL,
        cta: "Take the free lesson",
        navLabel: "Free prompt lesson",
    },
    {
        kind: "free",
        tag: "Guide",
        title: "AI, explained simply",
        desc: "What AI really is, what it can't do, and how to make the most of it.",
        href: AI_GUIDE_URL,
        cta: "Read the AI guide",
        navLabel: "AI explained simply",
    },
    {
        kind: "ebook",
        tag: "Ebook",
        title: "The AI Side Hustle Playbook",
        desc: "A 46-page guide to your first AI client. ₦8,500, instant PDF download.",
        href: PLAYBOOK_URL,
        cta: "See the ebook",
        navLabel: "The AI Side Hustle Playbook",
        cover: { src: COVER_IMAGE, alt: "Cover of The AI Side Hustle Playbook" },
    },
    {
        kind: "ebook",
        tag: "Ebook",
        title: "Sell Your PDF",
        desc: `A ${SELL_PDF_PAGES}-page guide to making and selling digital products in Nigeria. ${SELL_PDF_PRICE_LABEL}, instant PDF download.`,
        href: SELL_PDF_URL,
        cta: "See the ebook",
        navLabel: "Sell Your PDF",
        cover: { src: SELL_PDF_COVER, alt: "Cover of Sell Your PDF" },
    },
    {
        kind: "ebook",
        tag: "Ebook",
        title: "Build Websites with AI",
        desc: `A ${BUILD_WEBSITES_PAGES}-page beginner's guide to building real websites with AI. No coding experience needed. ${BUILD_WEBSITES_PRICE_LABEL}, instant PDF download.`,
        href: BUILD_WEBSITES_URL,
        cta: "See the ebook",
        navLabel: "Build Websites with AI",
        cover: { src: BUILD_WEBSITES_COVER, alt: `Cover of ${BUILD_WEBSITES_FULL_TITLE}` },
    },
];
