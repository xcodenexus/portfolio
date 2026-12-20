import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd } from "@/components/playbook/Faq";
import SecurityPage from "@/components/security/SecurityPage";
import {
    SECURITY_FAQS,
    SECURITY_META_DESCRIPTION,
    SECURITY_META_TITLE,
    SECURITY_PATH,
} from "@/content/security";
import { breadcrumbJsonLd, SERVICE_ID } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

const PAGE_URL = pageUrl(SECURITY_PATH);
const OG_IMAGE = "/og/service-website-security.jpg"; // 1200x630

export const metadata: Metadata = {
    metadataBase: new URL(PORTFOLIO_URL),
    title: { absolute: SECURITY_META_TITLE },
    description: SECURITY_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        type: "website",
        url: PAGE_URL,
        title: SECURITY_META_TITLE,
        description: SECURITY_META_DESCRIPTION,
        siteName: BRAND_NAME,
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Website security review by XcodeNexus" }],
    },
    twitter: {
        card: "summary_large_image",
        title: SECURITY_META_TITLE,
        description: SECURITY_META_DESCRIPTION,
        images: [OG_IMAGE],
    },
};

// Service + FAQPage + BreadcrumbList. No ratings or reviews, on purpose.
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "Website security review",
            description: SECURITY_META_DESCRIPTION,
            url: PAGE_URL,
            areaServed: "Nigeria",
            provider: { "@id": SERVICE_ID },
            offers: {
                "@type": "Offer",
                name: "Free quick check",
                url: `${PAGE_URL}#request`,
                price: "0",
                priceCurrency: "NGN",
            },
        },
        faqJsonLd(SECURITY_FAQS),
        breadcrumbJsonLd([{ name: "Security", path: SECURITY_PATH }]),
    ],
};

export default function SecurityRoute() {
    return (
        <main>
            <JsonLd data={jsonLd} />
            <SecurityPage />
        </main>
    );
}
