/**
 * Single place to edit everything shared by the three pages:
 *   /aisidehustleplaybook, /how-to-write-better-prompts and /ai
 */

export const SELAR_URL = "https://selar.com/8339444mw9";
export const PRICE_LABEL = "₦8,500";
/** Numeric price for structured data (Product JSON-LD). Keep in sync with PRICE_LABEL. */
export const PRICE_AMOUNT = "8500";
export const PRICE_CURRENCY = "NGN";

export const WHATSAPP_URL = "https://wa.me/2349033211222";
/** Canonical host. Use this everywhere instead of typing the domain. */
export const PORTFOLIO_URL = "https://www.xcodenexus.com.ng";
/** The contact form section on the portfolio homepage. */
export const CONTACT_URL = `${PORTFOLIO_URL}/#contact`;
/** WhatsApp chat with a pre-filled message, used on the /ai page. */
export const WHATSAPP_AI_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Hi Olakanla, I read your AI guide and I'd like to talk about a project.",
)}`;

export const PLAYBOOK_URL = "/aisidehustleplaybook";
export const PROMPT_LESSON_URL = "/how-to-write-better-prompts";
export const AI_GUIDE_URL = "/ai";
export const SELL_PDF_URL = "/sell-your-pdf";
export const BUILD_WEBSITES_URL = "/build-websites-with-ai";

/** ISO date. Shown as "Last updated" and used for Article dateModified. */
export const LAST_UPDATED = "2026-11-18";
/** ISO date of the last site-wide content update, used as lastModified in the sitemap. */
export const SITE_LAST_MODIFIED = "2026-12-19";
export const DATE_PUBLISHED = "2026-11-17";

export const PRODUCT_NAME = "The AI Side Hustle Playbook";
export const BRAND_NAME = "XcodeNexus";

/** Images live in /public/aisidehustleplaybook/ (cover + previews) and /public/og/. */
const ASSET_BASE = "/aisidehustleplaybook";
export const COVER_IMAGE = `${ASSET_BASE}/cover.webp`;
export const OG_IMAGE_PLAYBOOK = `${ASSET_BASE}/og.jpg`; // 1200x630
export const OG_IMAGE_LESSON = "/og/prompt-lesson.jpg"; // 1200x630
export const OG_IMAGE_AI = "/og/ai-guide.jpg"; // 1200x630


/** "Sell Your PDF" is a separate book from the Playbook, with its own Selar link and assets. */
export const SELL_PDF_SELAR_URL = "https://selar.com/26k22275q1";
export const SELL_PDF_NAME = "Sell Your PDF";
export const SELL_PDF_FULL_TITLE =
    "Sell Your PDF: The Nigerian Creator's Guide to Making and Selling Digital Products";
export const SELL_PDF_PRICE_LABEL = "₦8,500";
/** Numeric price for structured data. Keep in sync with SELL_PDF_PRICE_LABEL. Selar converts it for foreign visitors. */
export const SELL_PDF_PRICE_AMOUNT = "8500";
export const SELL_PDF_PAGES = 51;
export const SELL_PDF_COVER = "/sell-your-pdf/cover.webp"; // 800x800
export const SELL_PDF_OG_IMAGE = "/sell-your-pdf/og.jpg"; // 1200x630

/** "Build Websites with AI" is a third book, with its own Selar link and assets. */
export const BUILD_WEBSITES_SELAR_URL = "https://selar.com/9417i7u282";
export const BUILD_WEBSITES_NAME = "Build Websites with AI";
export const BUILD_WEBSITES_FULL_TITLE = "Build Websites with AI: The Absolute Beginner's Guide";
export const BUILD_WEBSITES_PRICE_LABEL = "₦5,000";
/** Numeric price for structured data. Keep in sync with BUILD_WEBSITES_PRICE_LABEL. */
export const BUILD_WEBSITES_PRICE_AMOUNT = "5000";
export const BUILD_WEBSITES_PAGES = 41;
export const BUILD_WEBSITES_COVER = "/build-websites-with-ai/cover.webp"; // 800x1131 (A4)
export const BUILD_WEBSITES_OG_IMAGE = "/build-websites-with-ai/og.jpg"; // 1200x630

/** Aspect ratio of the PDF pages (A5-style), used to avoid layout shift. */
export const PAGE_RATIO = "420 / 595";

export const PREVIEW_IMAGES = [
    { src: `${ASSET_BASE}/preview-1.webp`, alt: "Contents page of The AI Side Hustle Playbook", label: "Contents" },
    { src: `${ASSET_BASE}/preview-2.webp`, alt: "The delivery workflow page from Path A", label: "Delivery workflow" },
    { src: `${ASSET_BASE}/preview-3.webp`, alt: "A copy-this-prompt page from Path B", label: "Copy-ready prompts" },
    { src: `${ASSET_BASE}/preview-4.webp`, alt: "Outreach scripts page", label: "Outreach scripts" },
];

/** Instant digital downloads: all sales are final. Keep in step with the return policy in lib/jsonld.ts. */
export const REFUND_TEXT =
    "Because this is an instant digital download, all sales are final and there are no refunds. If you have trouble downloading your file, message me on WhatsApp and I'll sort it out.";

export function pageUrl(path: string): string {
    return `${PORTFOLIO_URL}${path}`;
}

export function isLinkSet(url: string): boolean {
    return url !== "" && url !== "TODO";
}
