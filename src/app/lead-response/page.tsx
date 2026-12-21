import type { Metadata } from "next";
import { headers } from "next/headers";
import JsonLd from "@/components/JsonLd";
import LeadResponsePage from "@/components/lead-response/LeadResponsePage";
import { faqJsonLd } from "@/components/playbook/Faq";
import {
    LEAD_RESPONSE_FAQS,
    LEAD_RESPONSE_META_DESCRIPTION,
    LEAD_RESPONSE_META_TITLE,
    LEAD_RESPONSE_NAME,
    LEAD_RESPONSE_PATH,
} from "@/content/lead-response";
import { breadcrumbJsonLd, SERVICE_ID } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";
import { visitorCurrency } from "@/lib/visitor-currency";

const PAGE_URL = pageUrl(LEAD_RESPONSE_PATH);
const OG_IMAGE = "/og/lead-response.jpg"; // 1200x630

export const metadata: Metadata = {
    metadataBase: new URL(PORTFOLIO_URL),
    title: { absolute: LEAD_RESPONSE_META_TITLE },
    description: LEAD_RESPONSE_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        type: "website",
        url: PAGE_URL,
        title: LEAD_RESPONSE_META_TITLE,
        description: LEAD_RESPONSE_META_DESCRIPTION,
        siteName: BRAND_NAME,
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "The AI Lead Response System by XcodeNexus" }],
    },
    twitter: {
        card: "summary_large_image",
        title: LEAD_RESPONSE_META_TITLE,
        description: LEAD_RESPONSE_META_DESCRIPTION,
        images: [OG_IMAGE],
    },
};

// Service + FAQPage + BreadcrumbList. No offer or price (quoted per business, plans not approved yet), no ratings or reviews.
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: LEAD_RESPONSE_NAME,
            description: LEAD_RESPONSE_META_DESCRIPTION,
            url: PAGE_URL,
            areaServed: "Nigeria",
            provider: { "@id": SERVICE_ID },
        },
        faqJsonLd(LEAD_RESPONSE_FAQS),
        breadcrumbJsonLd([{ name: LEAD_RESPONSE_NAME, path: LEAD_RESPONSE_PATH }]),
    ],
};

export default async function LeadResponseRoute() {
    // Read on the server per request. Without a provider the page shows a scripted sample and never calls /api/assistant.
    const aiEnabled = Boolean(process.env.AI_API_KEY && process.env.AI_BASE_URL);
    const currency = visitorCurrency((await headers()).get("x-vercel-ip-country"));
    return (
        <main>
            <JsonLd data={jsonLd} />
            <LeadResponsePage aiEnabled={aiEnabled} currency={currency} />
        </main>
    );
}
