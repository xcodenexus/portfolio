import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import AutomationPage from "@/components/automation/AutomationPage";
import { faqJsonLd } from "@/components/playbook/Faq";
import {
    AUTOMATION_FAQS,
    AUTOMATION_META_DESCRIPTION,
    AUTOMATION_META_TITLE,
    AUTOMATION_PATH,
} from "@/content/automation";
import { breadcrumbJsonLd, SERVICE_ID } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

const PAGE_URL = pageUrl(AUTOMATION_PATH);
const OG_IMAGE = "/og/automation.jpg"; // 1200x630

export const metadata: Metadata = {
    metadataBase: new URL(PORTFOLIO_URL),
    title: { absolute: AUTOMATION_META_TITLE },
    description: AUTOMATION_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        type: "website",
        url: PAGE_URL,
        title: AUTOMATION_META_TITLE,
        description: AUTOMATION_META_DESCRIPTION,
        siteName: BRAND_NAME,
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "AI automation and chatbots by XcodeNexus" }],
    },
    twitter: {
        card: "summary_large_image",
        title: AUTOMATION_META_TITLE,
        description: AUTOMATION_META_DESCRIPTION,
        images: [OG_IMAGE],
    },
};

// Service + FAQPage + BreadcrumbList. No ratings or reviews, on purpose.
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "AI automation and chatbots",
            description: AUTOMATION_META_DESCRIPTION,
            url: PAGE_URL,
            areaServed: "Nigeria",
            provider: { "@id": SERVICE_ID },
            offers: {
                "@type": "Offer",
                name: "Free automation call",
                url: `${PAGE_URL}#book`,
                price: "0",
                priceCurrency: "NGN",
            },
        },
        faqJsonLd(AUTOMATION_FAQS),
        breadcrumbJsonLd([{ name: "AI automation", path: AUTOMATION_PATH }]),
    ],
};

export default function AutomationRoute() {
    // Read on the server per request. Without a provider the page shows a scripted sample and never calls /api/assistant.
    const aiEnabled = Boolean(process.env.AI_API_KEY && process.env.AI_BASE_URL);
    return (
        <main>
            <JsonLd data={jsonLd} />
            <AutomationPage aiEnabled={aiEnabled} />
        </main>
    );
}
