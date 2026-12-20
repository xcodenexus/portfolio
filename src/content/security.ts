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
    /** Shown on the card. */
    priceLabel: string;
    cta: string;
}

export const PACKAGES: readonly SecurityPackage[] = [
    {
        name: "Free quick check",
        badge: "Start here",
        summary: "We look only at what any visitor can already see. No testing, no login and nothing intrusive.",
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
        summary: "A full review after we have verified that you own the domain and we have agreed the scope in writing.",
        includes: [
            "A private PDF report",
            "Every finding ranked by severity",
            "Evidence for each finding",
            "Step-by-step fixes your developer can follow",
        ],
        // TODO(Olakanla): price ₦___
        priceLabel: "Price on request",
        cta: "Ask about a review",
    },
    {
        name: "Fix and harden",
        summary: "We fix the issues from the report, then re-check them to confirm they are closed.",
        includes: ["Fixes for the issues in your report", "A re-check of each fix", "Notes on what changed"],
        priceLabel: "Quoted after the review",
        cta: "Ask about fixes",
    },
    {
        name: "Monthly monitoring",
        badge: "Ongoing",
        summary: "Recurring checks, with a short update and alert summary sent to you every month.",
        includes: ["Recurring security checks", "Monthly update summary", "Alerts when something needs attention"],
        // TODO(Olakanla): price ₦___/month
        priceLabel: "Price on request",
        cta: "Ask about monitoring",
    },
];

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
