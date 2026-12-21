/**
 * Sample business websites we designed as demos (static sites on Netlify), for the
 * "Sample websites" block on the homepage. They are NOT client work: never count them in
 * "40+ projects", never show them as projects or testimonials, never call them clients.
 *
 * A card appears only when `ready` is true AND it has `screenshots` and a `description`.
 * The block stays hidden until at least one card is ready. Set `ready` only when:
 * - the business named on the demo agreed to it being shown (the owner confirmed this for this shortlist on 21 Dec 2026);
 * - every image on the demo loads, all the way to the bottom (some demos link photos from Google Maps that have expired);
 * - it has been checked on a phone;
 * - the tags are true for that site.
 * Screenshots, captured fresh from the top of the page with the host's "Powered by Netlify" badge removed:
 * public/samples/<id>-desktop.jpg (a 1280x960 laptop view) and public/samples/<id>-mobile.jpg (the top 390x488 of a phone view, at 2x).
 */

export interface SampleSiteScreenshots {
    /** 1280x960 (4:3), shown from tablet width up. */
    desktop: string;
    /** 780x976 (4:5), shown on phones. */
    mobile: string;
}

export interface SampleSite {
    /** Also the screenshot file name. */
    id: string;
    /** Shown on the card. The trade, never the business's name. */
    trade: string;
    city?: string;
    /** One line about the design. Empty until someone has looked at the site properly. */
    description: string;
    url: string;
    /** Null until captured. */
    screenshots: SampleSiteScreenshots | null;
    tags: readonly string[];
    ready: boolean;
    /** Why a card is still hidden, for whoever picks it up next. */
    hold?: string;
}

/** "Fast" only for demos that scored 90+ for mobile performance in Lighthouse (21 Dec 2026). Every demo has call and WhatsApp buttons. */
const FAST_TAGS = ["Mobile first", "WhatsApp button", "Fast"] as const;
const CALL_TAGS = ["Mobile first", "WhatsApp button", "Call button"] as const;

function screenshotsFor(id: string): SampleSiteScreenshots {
    return { desktop: `/samples/${id}-desktop.jpg`, mobile: `/samples/${id}-mobile.jpg` };
}

/** The shortlist from the 21 Dec 2026 plan, in display order: one of each trade first. */
export const SAMPLE_SITES: readonly SampleSite[] = [
    {
        id: "cleaning-ibadan",
        trade: "Cleaning and fumigation",
        city: "Ibadan",
        description: "Dark navy design with a bold headline, a full-height photo, and WhatsApp and call buttons.",
        url: "https://klinit-cleaning-fumigation-ibadan.netlify.app",
        screenshots: screenshotsFor("cleaning-ibadan"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "solar-lagos",
        trade: "Solar and inverters",
        city: "Lagos",
        description: "Dark design with orange highlights, a sales chat button and a scrolling strip of products.",
        url: "https://teesolarinverters.netlify.app",
        screenshots: screenshotsFor("solar-lagos"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "shortlets",
        trade: "Furnished shortlets",
        city: "Abuja and Lagos",
        description: "Large editorial headline, a photo of the apartment, and floating WhatsApp and call buttons.",
        url: "https://amorah-realty-shortlets.netlify.app",
        screenshots: screenshotsFor("shortlets"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "movers-lagos-2",
        trade: "House and office moving",
        city: "Lagos",
        description: "Deep green and amber design with a quote button and the main kinds of move laid out first.",
        url: "https://polite-malasada-c00a66.netlify.app",
        screenshots: screenshotsFor("movers-lagos-2"),
        tags: FAST_TAGS,
        ready: true,
    },
    {
        id: "spa-abuja",
        trade: "Spa",
        city: "Abuja",
        description: "Calm dark design with a serif headline, a photo grid and a WhatsApp booking button.",
        url: "https://stellar-pasca-c2d3ad.netlify.app",
        screenshots: screenshotsFor("spa-abuja"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "furniture-ogbomosho",
        trade: "Furniture and interiors",
        city: "Ogbomosho",
        description: "Dark design with red highlights, a photo of a finished room and a call button up front.",
        url: "https://dapofurnitures.netlify.app",
        screenshots: screenshotsFor("furniture-ogbomosho"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "pest-control-abuja",
        trade: "Pest control",
        city: "Abuja",
        description: "Navy and lime design with call and WhatsApp buttons, and the services in four cards.",
        url: "https://leafy-custard-905195.netlify.app",
        screenshots: screenshotsFor("pest-control-abuja"),
        tags: CALL_TAGS,
        ready: true,
    },
    {
        id: "solar-abuja",
        trade: "Solar and electrical",
        city: "Abuja",
        description: "Warm, light design with an installation photo, a quote button and delivery details.",
        url: "https://ornate-sunburst-7ea03f.netlify.app",
        screenshots: screenshotsFor("solar-abuja"),
        tags: FAST_TAGS,
        ready: true,
    },
    {
        id: "cleaning-lagos",
        trade: "Cleaning and fumigation",
        city: "Lagos",
        description: "Purple and gold design with clear services, three steps and a WhatsApp button.",
        url: "https://bright-jalebi-989435.netlify.app",
        screenshots: null,
        tags: CALL_TAGS,
        ready: false,
        hold: "1 photo further down the page is linked from Google Maps and no longer loads. Host it with the site, then capture screenshots.",
    },
    {
        id: "cleaning-pest-control-abuja",
        trade: "Cleaning and pest control",
        city: "Abuja",
        description: "",
        url: "https://incomparable-dango-3302e6.netlify.app",
        screenshots: null,
        tags: CALL_TAGS,
        ready: false,
        hold: "3 photos further down the page are linked from Google Maps and no longer load.",
    },
    {
        id: "movers-lagos-1",
        trade: "House and office moving",
        city: "Lagos",
        description: "",
        url: "https://glittering-kringle-abe35a.netlify.app",
        screenshots: null,
        tags: CALL_TAGS,
        ready: false,
        hold: "1 photo further down the page is linked from Google Maps and no longer loads.",
    },
    {
        id: "sofa-cleaning-lekki",
        trade: "Sofa and floor cleaning",
        city: "Lekki",
        description: "",
        url: "https://idyllic-profiterole-acdc85.netlify.app",
        screenshots: null,
        tags: CALL_TAGS,
        ready: false,
        hold: "The main photo and 4 others are linked from Google Maps and no longer load, so the top of the page is empty.",
    },
];

export type PublishedSampleSite = SampleSite & { screenshots: SampleSiteScreenshots };

function isPublishable(site: SampleSite): site is PublishedSampleSite {
    return site.ready && site.screenshots !== null && site.description.trim() !== "";
}

/** The cards that may be shown, in order. */
export const PUBLISHED_SAMPLE_SITES: readonly PublishedSampleSite[] = SAMPLE_SITES.filter(isPublishable);

/** How many cards show on tablets and up before "Show all". Phones swipe through every card. */
export const SAMPLE_SITES_INITIAL = 6;

export const SAMPLE_SITES_COPY = {
    label: "Sample websites",
    title: "Simple websites for service businesses",
    lead: "These are demo designs we built to show what a mobile-first business website can look like. Pick a style, and we build yours.",
    note: "Sample designs, not client projects.",
    ctaText: "Want your business here? Send us a message on WhatsApp.",
} as const;

export function sampleSiteLabel(site: SampleSite): string {
    return site.city ? `${site.trade}, ${site.city}` : site.trade;
}
