import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServicePage from "@/components/services/ServicePage";
import { faqJsonLd } from "@/components/playbook/Faq";
import { SERVICES, getService, servicePath } from "@/content/services";
import { breadcrumbJsonLd, SERVICE_ID } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

interface ServiceRouteProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
    const service = getService((await params).slug);
    if (!service) return {};
    const url = pageUrl(servicePath(service.slug));
    return {
        metadataBase: new URL(PORTFOLIO_URL),
        title: { absolute: service.metaTitle },
        description: service.metaDescription,
        alternates: { canonical: url },
        openGraph: {
            type: "website",
            url,
            title: service.metaTitle,
            description: service.metaDescription,
            siteName: BRAND_NAME,
            images: [{ url: service.ogImage, width: 1200, height: 630, alt: service.h1 }],
        },
        twitter: {
            card: "summary_large_image",
            title: service.metaTitle,
            description: service.metaDescription,
            images: [service.ogImage],
        },
    };
}

export default async function ServiceRoute({ params }: ServiceRouteProps) {
    const service = getService((await params).slug);
    if (!service) notFound();

    const path = servicePath(service.slug);
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: service.title,
                description: service.metaDescription,
                url: pageUrl(path),
                areaServed: "Nigeria",
                provider: { "@id": SERVICE_ID },
            },
            faqJsonLd(service.faqs),
            breadcrumbJsonLd([{ name: "Services", path: "/#services" }, { name: service.title, path }]),
        ],
    };

    return (
        <main>
            <JsonLd data={jsonLd} />
            <ServicePage service={service} />
        </main>
    );
}
