import { PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";
import { SOCIAL_URLS, CONTACT_EMAIL } from "@/lib/site";

export const PERSON_ID = `${PORTFOLIO_URL}/#person`;
export const SERVICE_ID = `${PORTFOLIO_URL}/#service`;
export const WEBSITE_ID = `${PORTFOLIO_URL}/#website`;
export const SOCIAL_PROFILES = [SOCIAL_URLS.github, SOCIAL_URLS.linkedin, SOCIAL_URLS.x];

/** Photo used for the Person. It is the hero photo on the homepage. */
export const PERSON_IMAGE = pageUrl("/pic.PNG");
export const LOGO_URL = pageUrl("/icon.svg");

/** Full Person entity. Put it on the homepage; other pages refer to it by @id. */
export const personNode = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Olakanla Olayide",
    jobTitle: "Full-Stack Developer",
    url: PORTFOLIO_URL,
    image: PERSON_IMAGE,
    sameAs: SOCIAL_PROFILES,
    worksFor: { "@id": SERVICE_ID },
};

/** Short Person reference for use as an author on pages other than the homepage. */
export const personRef = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Olakanla Olayide",
    url: PORTFOLIO_URL,
};

export const websiteNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "XcodeNexus",
    url: PORTFOLIO_URL,
    publisher: { "@id": SERVICE_ID },
};

export interface ServiceOffer {
    name: string;
    path: string;
}

export function professionalServiceNode(description: string, services: readonly ServiceOffer[]) {
    return {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: "XcodeNexus",
        url: PORTFOLIO_URL,
        logo: LOGO_URL,
        image: PERSON_IMAGE,
        email: CONTACT_EMAIL,
        description,
        areaServed: "Nigeria",
        founder: { "@id": PERSON_ID },
        sameAs: SOCIAL_PROFILES,
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Services",
            itemListElement: services.map((service) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: service.name, url: pageUrl(service.path) },
            })),
        },
    };
}

export interface Crumb {
    name: string;
    path: string;
}

/** Home > ... trail. The last crumb is the current page. */
export function breadcrumbJsonLd(trail: readonly Crumb[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: pageUrl(crumb.path),
        })),
    };
}

interface BookInput {
    name: string;
    description: string;
    path: string;
    cover: string;
    pages: number;
    selarUrl: string;
    priceAmount: string;
}

/** Ebooks are instant PDF downloads sold on Selar, and the author does not offer refunds on them. */
const EBOOK_RETURN_POLICY = {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "NG",
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
} as const;

/** Free, instant digital delivery, so shipping cost and delivery time are all zero. */
const EBOOK_SHIPPING_DETAILS = {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "NGN" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "NG" },
    deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
    },
} as const;

/** schema.org Book for an ebook sold on Selar. No ratings or reviews on purpose. */
export function bookJsonLd({ name, description, path, cover, pages, selarUrl, priceAmount }: BookInput) {
    return {
        "@type": "Book",
        name,
        description,
        url: pageUrl(path),
        author: personRef,
        bookFormat: "https://schema.org/EBook",
        numberOfPages: pages,
        inLanguage: "en",
        image: pageUrl(cover),
        offers: {
            "@type": "Offer",
            url: selarUrl,
            price: priceAmount,
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
            hasMerchantReturnPolicy: EBOOK_RETURN_POLICY,
            shippingDetails: EBOOK_SHIPPING_DETAILS,
        },
    };
}
