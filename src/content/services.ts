import type { FaqItem } from "@/components/playbook/Faq";
import { SECURITY_META_DESCRIPTION, SECURITY_META_TITLE, SECURITY_PATH } from "@/content/security";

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
                a: "It depends on the scope: the number of pages, whether you need a booking form or online payments, and how much content and design work is involved. Send us the idea and you get a clear scope, price and timeline before anything starts.",
            },
            {
                q: "How long does it take?",
                a: "Live in weeks, not months. A simple site is faster than one with many pages or custom features, and we share progress as we build.",
            },
            {
                q: "What do I need to give you?",
                a: "A short description of your business, your logo and brand colours if you have them, the text and photos you want on the site, and examples of sites you like. If you do not have some of these, tell us and we will work it out.",
            },
            {
                q: "Do I need to buy hosting and a domain?",
                a: "A live website needs a domain name and hosting. We can advise on the options and help you set them up, so you know what you are paying for and who owns what.",
            },
            {
                q: "Will you maintain the site after launch?",
                a: "Yes. We stay on after launch for fixes and updates, so you are not left on your own.",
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
                a: "It depends on the scope: what the app does, how many screens it has, and whether it needs accounts, a database or payments. We send you a clear scope, price and timeline before we start.",
            },
            {
                q: "How long does it take to build?",
                a: "Weeks, not months. Smaller tools are quicker, and bigger apps can be built in stages so you can start using the first version early. We share progress as we go.",
            },
            {
                q: "What do I need to bring?",
                a: "A clear description of the problem you want to solve and who will use the app. Sketches, screenshots of similar tools and any existing data or documents all help.",
            },
            {
                q: "Who owns the code, and where does it run?",
                a: "Hosting and a domain are needed to put the app online. We can advise on the options and help you set them up. Agree ownership of the code and accounts with us in the scope before work starts.",
            },
            {
                q: "Do you maintain the app after launch?",
                a: "Yes. We stay on after launch for fixes and updates, and we can plan new features as the app grows.",
            },
        ],
        ogImage: "/og/service-web-apps.jpg",
    },
    {
        slug: "website-security",
        title: "Security review",
        footerLabel: "Security",
        promise: "Find out what puts your site at risk, then get it fixed.",
        includes: ["Free quick check", "Private report ranked by risk", "Fixes and a re-check"],
        // The full page lives at /security (see src/content/security.ts). These fields are kept for the homepage card and footer.
        metaTitle: SECURITY_META_TITLE,
        metaDescription: SECURITY_META_DESCRIPTION,
        h1: "Find out what puts your website at risk, then get it fixed.",
        intro: "",
        audience: [],
        included: [],
        projectNames: [],
        faqs: [],
        ogImage: "/og/service-website-security.jpg",
    },
];

export function getService(slug: string): ServiceContent | undefined {
    return SERVICES.find((service) => service.slug === slug);
}

export function servicePath(slug: ServiceSlug): string {
    // The security service has its own landing page at /security.
    if (slug === "website-security") return SECURITY_PATH;
    return `/services/${slug}`;
}
