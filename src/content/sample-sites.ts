/**
 * Sample business websites we designed as demos (static sites on Netlify), for the
 * "Sample websites" block on the homepage. They are NOT client work: never count them in
 * "40+ projects", never show them as projects or testimonials, never call them clients.
 *
 * A card appears only when `ready` is true AND it has a `screenshot` and a `description`.
 * The block stays hidden until at least one card is ready. Set `ready` only after ALL of these:
 * - the site shows a fictional business name, phone and address, or the real business agreed in writing;
 * - it has no copied Google reviews or named reviewers, and no photos you do not have the rights to;
 * - it shows a visible "Sample design" banner and has a noindex tag;
 * - you have checked it on a phone, all the way to the bottom;
 * - the tags below are true for that site.
 * If its Netlify project name contains the real business's name, rename the project first and update `url`.
 * Screenshots: a phone-width capture, cropped to 4:5, saved as public/samples/<id>.jpg.
 */

export interface SampleSite {
    /** Also the screenshot file name. Never a real business's name. */
    id: string;
    /** Shown on the card. The trade, never the business's name. */
    trade: string;
    city?: string;
    /** One line about the design. Empty until someone has looked at the site properly. */
    description: string;
    url: string;
    /** e.g. "/samples/cleaning-ibadan.jpg". Null until captured. */
    screenshot: string | null;
    tags: readonly string[];
    ready: boolean;
}

const DEFAULT_TAGS = ["Mobile first", "WhatsApp button", "Fast"] as const;

/** The shortlist from the 21 Dec 2026 plan. TODO(Olakanla): approve each one (see the checklist above). */
export const SAMPLE_SITES: readonly SampleSite[] = [
    {
        id: "cleaning-ibadan",
        trade: "Cleaning and fumigation",
        city: "Ibadan",
        description: "Dark navy design with a bold headline, WhatsApp and call buttons.",
        url: "https://klinit-cleaning-fumigation-ibadan.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "cleaning-lagos",
        trade: "Cleaning and fumigation",
        city: "Lagos",
        description: "Purple and gold design with clear services, three steps and a WhatsApp button.",
        url: "https://bright-jalebi-989435.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "cleaning-pest-control-abuja",
        trade: "Cleaning and pest control",
        city: "Abuja",
        description: "Bold hero with a photo and two buttons.",
        url: "https://incomparable-dango-3302e6.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "pest-control-abuja",
        trade: "Pest control",
        city: "Abuja",
        description: "Bold hero with a photo and two buttons.",
        url: "https://leafy-custard-905195.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "movers-lagos-1",
        trade: "House and office moving",
        city: "Lagos",
        description: "Bold hero with a photo and two buttons.",
        url: "https://glittering-kringle-abe35a.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "movers-lagos-2",
        trade: "House and office moving",
        city: "Lagos",
        description: "Bold hero with a photo and two buttons.",
        url: "https://polite-malasada-c00a66.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "solar-lagos",
        trade: "Solar and inverters",
        city: "Lagos",
        description: "",
        url: "https://teesolarinverters.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "solar-abuja",
        trade: "Solar and electrical",
        city: "Abuja",
        description: "",
        url: "https://ornate-sunburst-7ea03f.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "shortlets",
        trade: "Furnished shortlets",
        description: "Large editorial headline with floating WhatsApp and call buttons.",
        url: "https://amorah-realty-shortlets.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "furniture-ogbomosho",
        trade: "Furniture and interiors",
        city: "Ogbomosho",
        description: "",
        url: "https://dapofurnitures.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "sofa-cleaning-lekki",
        trade: "Sofa and floor cleaning",
        city: "Lekki",
        description: "",
        url: "https://idyllic-profiterole-acdc85.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
    {
        id: "spa-abuja",
        trade: "Spa",
        city: "Abuja",
        description: "",
        url: "https://stellar-pasca-c2d3ad.netlify.app",
        screenshot: null,
        tags: DEFAULT_TAGS,
        ready: false,
    },
];

export type PublishedSampleSite = SampleSite & { screenshot: string };

function isPublishable(site: SampleSite): site is PublishedSampleSite {
    return site.ready && site.screenshot !== null && site.description.trim() !== "";
}

/** The cards that may be shown. Empty today, so the block is hidden. */
export const PUBLISHED_SAMPLE_SITES: readonly PublishedSampleSite[] = SAMPLE_SITES.filter(isPublishable);

export const SAMPLE_SITES_COPY = {
    label: "Sample websites",
    title: "Simple websites for service businesses",
    lead: "These are demo designs we built to show what a fast, mobile-first business website can look like. Pick a style, and we build yours.",
    note: "Demo designs, not real client sites. Business names, photos and contact details are placeholders.",
    ctaText: "Want your business here? Send us a message on WhatsApp.",
} as const;

export function sampleSiteLabel(site: SampleSite): string {
    return site.city ? `${site.trade}, ${site.city}` : site.trade;
}
