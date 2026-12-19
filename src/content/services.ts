import type { FaqItem } from "@/components/playbook/Faq";

export type ServiceSlug = "business-websites" | "web-apps" | "website-security";

export interface ServiceContent {
    slug: ServiceSlug;
    /** Homepage card title. */
    title: string;
    /** Short label for the footer. */
    footerLabel: string;
    promise: string;
    includes: readonly string[];
    /** <title>, under 60 characters. */
    metaTitle: string;
    /** Under 160 characters. */
    metaDescription: string;
    h1: string;
    intro: string;
    audience: readonly string[];
    included: readonly { title: string; text: string }[];
    /** Names of projects in src/data/projects.ts that show this kind of work. */
    projectNames: readonly string[];
    faqs: readonly FaqItem[];
    ogImage: string;
}

export const SERVICES: readonly ServiceContent[] = [
    {
        slug: "business-websites",
        title: "Business website",
        footerLabel: "Business websites",
        promise: "A fast, mobile-friendly site that helps customers find you and contact you.",
        includes: ["Design and build", "SEO basics", "Contact or booking form"],
        metaTitle: "Business Website Design in Nigeria | XcodeNexus",
        metaDescription:
            "Fast, mobile-friendly business websites built with React and Next.js, with SEO basics and a contact or booking form. Based in Nigeria. Get a quote.",
        h1: "Business website design in Nigeria",
        intro:
            "For shop owners, service businesses, restaurants and professionals who want a website that loads fast, works on every phone and makes it easy for customers to contact them.",
        audience: [
            "Small businesses with no website, or one that is slow or hard to use on a phone",
            "Service providers who want customers to request a quote or book online",
            "Owners moving off a website builder to a site they fully control",
        ],
        included: [
            { title: "Design and build", text: "A clean, modern design built with React and Next.js, made to match your brand." },
            { title: "Mobile-first", text: "Layouts that work on every phone, tablet and laptop, with fast load times." },
            { title: "SEO basics", text: "Clear page titles and descriptions, a sitemap and a structure search engines can read." },
            { title: "Contact or booking form", text: "A form or WhatsApp link so customers can reach you in one tap." },
            { title: "Security built in", text: "Secure by default, with security built in from day one." },
            { title: "Launch support", text: "Help getting the site live, and fixes and updates after launch." },
        ],
        projectNames: ["Agape Comfort Care", "Apex Roofing Co.", "Northline Plumbing"],
        faqs: [
            {
                q: "How much does a business website cost?",
                a: "It depends on the scope: the number of pages, whether you need a booking form or online payments, and how much content and design work is involved. Send me the idea and you get a clear scope, price and timeline before anything starts.",
            },
            {
                q: "How long does it take?",
                a: "Live in weeks, not months. A simple site is faster than one with many pages or custom features, and I share progress as I build.",
            },
            {
                q: "What do I need to give you?",
                a: "A short description of your business, your logo and brand colours if you have them, the text and photos you want on the site, and examples of sites you like. If you do not have some of these, tell me and we will work it out.",
            },
            {
                q: "Do I need to buy hosting and a domain?",
                a: "A live website needs a domain name and hosting. I can advise on the options and help you set them up, so you know what you are paying for and who owns what.",
            },
            {
                q: "Will you maintain the site after launch?",
                a: "Yes. I stay on after launch for fixes and updates, so you are not left on your own.",
            },
        ],
        ogImage: "/og/service-business-websites.jpg",
    },
    {
        slug: "web-apps",
        title: "Web app or custom build",
        footerLabel: "Web apps",
        promise: "A custom tool, dashboard or online store built to fit how your business works.",
        includes: ["React/Next.js build", "Database and login if needed", "Launch support"],
        metaTitle: "Custom Web App Development in Nigeria | XcodeNexus",
        metaDescription:
            "Custom web apps, dashboards and online stores built with React and Next.js, with a database and login where needed. Based in Nigeria. Get a quote.",
        h1: "Web app and custom software development in Nigeria",
        intro:
            "For businesses and founders who need more than a brochure site: a custom tool, a dashboard, an online store or a product idea built to fit how the business actually works.",
        audience: [
            "Businesses that run on spreadsheets or manual steps and want a proper tool",
            "Founders who want a first version of a product built and launched quickly",
            "Shops that want an online store with cart and checkout",
        ],
        included: [
            { title: "React and Next.js build", text: "A modern front end that is fast, responsive and easy to extend." },
            { title: "Database and login if needed", text: "User accounts and stored data when your app needs them." },
            { title: "Dashboards and tools", text: "Internal tools and dashboards shaped around your workflow." },
            { title: "Online stores", text: "Product browsing, cart and checkout for shops that want to sell online." },
            { title: "Security built in", text: "Secure by default, with security built in from day one." },
            { title: "Launch support", text: "Help taking the app live, then fixes and updates as you learn from real users." },
        ],
        projectNames: ["Dwellora", "SoleMate", "Xremova"],
        faqs: [
            {
                q: "How much does a web app cost?",
                a: "It depends on the scope: what the app does, how many screens it has, and whether it needs accounts, a database or payments. I send you a clear scope, price and timeline before I start.",
            },
            {
                q: "How long does it take to build?",
                a: "Weeks, not months. Smaller tools are quicker, and bigger apps can be built in stages so you can start using the first version early. I share progress as I go.",
            },
            {
                q: "What do I need to bring?",
                a: "A clear description of the problem you want to solve and who will use the app. Sketches, screenshots of similar tools and any existing data or documents all help.",
            },
            {
                q: "Who owns the code, and where does it run?",
                a: "Hosting and a domain are needed to put the app online. I can advise on the options and help you set them up. Agree ownership of the code and accounts with me in the scope before work starts.",
            },
            {
                q: "Do you maintain the app after launch?",
                a: "Yes. I stay on after launch for fixes and updates, and we can plan new features as the app grows.",
            },
        ],
        ogImage: "/og/service-web-apps.jpg",
    },
    {
        slug: "website-security",
        title: "Security check and hardening",
        footerLabel: "Website security",
        promise: "Protect your site or app from common attacks.",
        includes: ["Review against common vulnerabilities (OWASP Top 10)", "Fixes", "Advice"],
        metaTitle: "Website Security Audit & Hardening in Nigeria | XcodeNexus",
        metaDescription:
            "A website security review against the OWASP Top 10, with fixes and clear advice, to protect your site or web app from common attacks. Based in Nigeria.",
        h1: "Website security audit and hardening in Nigeria",
        intro:
            "For owners of websites and web apps who want to know how exposed they are, and have the common weak spots found and fixed before someone else finds them.",
        audience: [
            "Businesses whose site handles customer details, logins or payments",
            "Owners who have noticed suspicious activity, like attempts to get into the site",
            "Anyone about to launch who wants a second pair of eyes on the security",
        ],
        included: [
            { title: "OWASP Top 10 review", text: "Your site or app is checked against the most common web vulnerabilities." },
            { title: "Fixes", text: "The problems found are fixed, not just listed in a report." },
            { title: "Clear advice", text: "Plain-language advice on what was found and how to stay safe going forward." },
            { title: "Hardening", text: "Tightening the setup so the common attacks have less to work with." },
        ],
        projectNames: ["Agape Comfort Care"],
        faqs: [
            {
                q: "How much does a security check cost?",
                a: "It depends on the size of the site or app and how much needs fixing. Tell me what you have and I send you a clear scope, price and timeline.",
            },
            {
                q: "How long does a security review take?",
                a: "It depends on the scope. I share what I find as I go, and fixes follow in the same engagement.",
            },
            {
                q: "What do you need from me?",
                a: "The address of the site or access to the app, a description of what it does, and any areas you are most worried about. I will tell you exactly what access I need and agree it with you first.",
            },
            {
                q: "Can you fix a site that has already been attacked?",
                a: "I can help with the review and fixes. If you suspect an attack, contact me early with what you have noticed so we can look at it quickly.",
            },
            {
                q: "Will you keep checking after the fixes?",
                a: "I stay on for follow-up fixes and advice, and we can agree a regular check if you want one.",
            },
        ],
        ogImage: "/og/service-website-security.jpg",
    },
];

export function getService(slug: string): ServiceContent | undefined {
    return SERVICES.find((service) => service.slug === slug);
}

export function servicePath(slug: ServiceSlug): string {
    return `/services/${slug}`;
}
