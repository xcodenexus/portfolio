import type { FaqItem } from "@/components/playbook/Faq";

export const SECURITY_PATH = "/security";
export const SECURITY_VERIFY_PATH = "/security/verify";
export const SECURITY_AUTHORIZATION_PATH = "/security/authorization";
export const SECURITY_SAMPLE_REPORT_PATH = "/security/sample-report";

/** <title>, under 60 characters. */
export const SECURITY_META_TITLE = "Website Security Review in Nigeria | XcodeNexus";
/** Under 160 characters. */
export const SECURITY_META_DESCRIPTION =
    "Find out what puts your website at risk. Get a private report ranked by risk, and fixes if you want them. Start with a free quick check. Based in Nigeria.";

export const SECURITY_H1 = "Find out what puts your website at risk, then get it fixed.";
export const SECURITY_INTRO =
    "We review how your website or web app is exposed to attackers, give you a private report ranked by risk, and can fix the issues for you.";

export const WHY_NOW = [
    {
        title: "Attacks are cheaper to run",
        text: "AI tools make it cheaper for attackers to scan huge numbers of websites at once, so a small site is no longer too small to be noticed.",
    },
    {
        title: "Most sites are never checked",
        text: "Most small business websites are never looked at again after launch. Software ages, settings drift and nobody notices.",
    },
    {
        title: "A breach costs more than a check",
        text: "A breach can cost you customer trust, money and data. Finding the weak spots first is the cheaper path.",
    },
] as const;
// TODO(Olakanla): add 1-2 sourced facts to the "Why now" section if you want them. No statistics are shown until you give a source.

export interface SecurityPackage {
    name: string;
    badge?: string;
    summary: string;
    includes: readonly string[];
    /** Shown in mono under the card. */
    priceLabel: string;
    /** A short muted line under the price, e.g. the price range or how fixes are quoted. */
    priceNote?: string;
    cta: string;
}

export const PACKAGES: readonly SecurityPackage[] = [
    {
        name: "Free quick check",
        badge: "Start here",
        summary:
            "An instant A–F grade of your site's public security settings. Nothing is stored. We look only at what any visitor can already see: no testing, no login and nothing intrusive.",
        includes: [
            "HTTPS and certificate setup",
            "Security headers",
            "Visibly outdated software",
            "Exposed pages or information",
            "A 1-page summary of what we found",
        ],
        priceLabel: "Free",
        cta: "Get a free quick check",
    },
    {
        name: "Security review",
        badge: "One-time",
        summary:
            "A hands-on review of your website after you confirm you own it. You get a private, plain-English report ranked by risk, plus a call to walk you through it.",
        includes: [
            "Ownership check and written permission before any testing",
            "Manual review of security settings, SSL, headers and exposed files",
            "Login, form and admin area checks",
            "Outdated software, plugins and themes",
            "Private report ranked by risk, with clear fix steps",
            "30-minute walkthrough call",
        ],
        priceLabel: "From ₦100,000",
        priceNote: "See prices by site size below.",
        cta: "Ask about a review",
    },
    {
        name: "Fix and harden",
        summary:
            "We fix the issues in your report, then re-check them to confirm they're closed. Fixes are quoted after the review, so you only pay for what your site needs.",
        includes: ["Fixes for the issues in your report", "A re-check of each fix", "Notes on what changed"],
        priceLabel: "Quoted from your report",
        priceNote: "For small sites, fixes usually cost about half to two-thirds of the review price.",
        cta: "Ask about fixes",
    },
    {
        name: "Monthly monitoring",
        badge: "Ongoing",
        summary: "Ongoing checks so new problems are caught early.",
        includes: [
            "Monthly re-check of your security grade and settings",
            "Uptime and SSL expiry alerts",
            "Software and plugin update reminders",
            "Short monthly summary in plain English",
        ],
        priceLabel: "From ₦25,000/month",
        priceNote: "₦25,000 – ₦40,000/month depending on site size. Pay yearly and get 2 months free.",
        cta: "Ask about monitoring",
    },
];

/** Security review prices by site size, shown under the packages. */
export const REVIEW_PRICE_TIERS = [
    { site: "Small business website (no logins or payments)", price: "₦100,000 – ₦150,000" },
    { site: "Site with logins, payments or a store", price: "₦200,000 – ₦350,000" },
    { site: "Custom web app or API", price: "From ₦400,000", detail: "Quoted after a short scoping call" },
] as const satisfies readonly { site: string; price: string; detail?: string }[];

export const REVIEW_DELIVERY = "Typical delivery: 3–7 working days, depending on size.";

export const PRICING_NOTE =
    "Prices are a guide. Every review starts with a short call to confirm scope, and we only test sites you own or have written permission to test.";

export const PROCESS_STEPS = [
    { title: "Request a check", desc: "Send us your website address and your email." },
    {
        title: "Prove you own the site",
        desc: "Add a temporary DNS record that we send you, or reply from an email address on your domain.",
    },
    { title: "Agree the scope in writing", desc: "We write down what we will test and what we will not." },
    { title: "We review the site", desc: "We go through the site and send you your private report." },
    { title: "Optional: fixes", desc: "We fix the issues and confirm that they are closed." },
] as const;

export const REPORT_COVERAGE = [
    { title: "Server and domain settings", text: "How the domain and server are set up, and what they reveal to outsiders." },
    { title: "HTTPS and certificates", text: "Whether connections are encrypted properly and the certificate is healthy." },
    { title: "Security headers", text: "The browser protections your site does, or does not, switch on." },
    { title: "Software and plugin versions", text: "Visibly outdated software, themes and plugins that attackers look for." },
    { title: "Exposed files and admin pages", text: "Backups, config files and login pages that should not be public." },
    { title: "Forms and login handling", text: "How forms, logins and sessions deal with bad or hostile input." },
    {
        title: "Authenticated and active testing",
        text: "Only with your written permission: testing against the OWASP Top 10, the most common web vulnerabilities.",
    },
] as const;

export const WHY_ME = [
    "We build websites and we test their security, so we can explain a problem clearly and fix it, not just list it.",
    "Our founder holds Cisco certifications in Cybersecurity, IT Essentials and IoT.",
    "We train in offensive security on TryHackMe.",
] as const;
// TODO(Olakanla): add your TryHackMe profile link next to the TryHackMe line in the "Why XcodeNexus" section.

export const SECURITY_FAQS: readonly FaqItem[] = [
    {
        q: "Do you need my password?",
        a: "No. The free quick check and the review from the outside never need a password. Anything that needs access is agreed with you in writing first.",
    },
    {
        q: "Will this break my site?",
        a: "The free quick check is read-only. Any active testing is scheduled with you and stays inside the scope we agreed in writing.",
    },
    {
        q: "Why do I need to verify ownership?",
        a: "So that nobody can order a report on a site that is not theirs.",
    },
    {
        q: "Is this a guarantee my site can't be hacked?",
        a: "No. A review reduces your risk, but it cannot guarantee protection against every incident.",
    },
    {
        q: "Can you fix what you find?",
        a: "Yes. The Fix and harden package covers the fixes, and we re-check each one afterwards.",
    },
    {
        q: "Who sees my report?",
        a: "Only you. We send it to you privately.",
    },
];
