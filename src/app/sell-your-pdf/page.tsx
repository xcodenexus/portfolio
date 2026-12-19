import PageShell from "@/components/playbook/PageShell";
import EbookLanding from "@/components/ebook/EbookLanding";
import { faqJsonLd } from "@/components/playbook/Faq";
import {
    HONEST_NOTE,
    NOT_FOR,
    SELL_PDF_FAQS,
    SELL_PDF_PROMISE,
    WHAT_YOU_LEARN,
    WHATS_INSIDE,
    WHO_FOR,
} from "@/content/sell-your-pdf";
import {
    SELL_PDF_COVER,
    SELL_PDF_FULL_TITLE,
    SELL_PDF_NAME,
    SELL_PDF_OG_IMAGE,
    SELL_PDF_PAGES,
    SELL_PDF_PRICE_AMOUNT,
    SELL_PDF_PRICE_LABEL,
    SELL_PDF_SELAR_URL,
    SELL_PDF_URL,
    AI_GUIDE_URL,
    BUILD_WEBSITES_URL,
    PLAYBOOK_URL,
} from "@/lib/playbook-config";
import { bookJsonLd } from "@/lib/jsonld";
import { relatedLinks } from "@/lib/related";
import { ebookMetadata } from "@/lib/seo";

const TITLE = `${SELL_PDF_NAME}: Selling Digital Products in Nigeria`;
const DESCRIPTION = `Pick a niche, build a PDF with AI and sell it on Selar, Gumroad or Stan Store. A ${SELL_PDF_PAGES}-page guide for Nigerian creators. ${SELL_PDF_PRICE_LABEL}, instant download.`;

export const metadata = ebookMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: SELL_PDF_URL,
    ogImage: SELL_PDF_OG_IMAGE,
    ogAlt: SELL_PDF_FULL_TITLE,
});

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        bookJsonLd({
            name: SELL_PDF_FULL_TITLE,
            description: DESCRIPTION,
            path: SELL_PDF_URL,
            cover: SELL_PDF_COVER,
            pages: SELL_PDF_PAGES,
            selarUrl: SELL_PDF_SELAR_URL,
            priceAmount: SELL_PDF_PRICE_AMOUNT,
        }),
        faqJsonLd(SELL_PDF_FAQS),
    ],
};

export default function SellYourPdfPage() {
    return (
        <PageShell
            jsonLd={jsonLd}
            breadcrumb={{ name: SELL_PDF_NAME, path: SELL_PDF_URL }}
            related={relatedLinks([AI_GUIDE_URL, PLAYBOOK_URL, BUILD_WEBSITES_URL])}
        >
            <EbookLanding
                slug="sellpdf"
                selarUrl={SELL_PDF_SELAR_URL}
                priceLabel={SELL_PDF_PRICE_LABEL}
                cover={{ src: SELL_PDF_COVER, alt: `Cover of ${SELL_PDF_FULL_TITLE}`, ratio: "1 / 1" }}
                badge={`A ${SELL_PDF_PAGES}-page PDF guide`}
                title={<>{SELL_PDF_NAME}<span className="text-accent-large">.</span></>}
                subtitle="The Nigerian Creator's Guide to Making and Selling Digital Products"
                promise={SELL_PDF_PROMISE}
                heroNote="Instant PDF download via Selar. Visitors outside Nigeria see the price converted at checkout."
                whoFor={WHO_FOR}
                whatYouLearn={WHAT_YOU_LEARN}
                whatsInside={WHATS_INSIDE}
                notFor={NOT_FOR}
                note={HONEST_NOTE}
                faqs={SELL_PDF_FAQS}
                finalCta={{
                    heading: "Ready to create and sell your own PDF product?",
                    text: `${SELL_PDF_PRICE_LABEL}. Instant PDF download via Selar.`,
                }}
            />
        </PageShell>
    );
}
