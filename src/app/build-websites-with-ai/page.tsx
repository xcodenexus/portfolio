import PageShell from "@/components/playbook/PageShell";
import EbookLanding from "@/components/ebook/EbookLanding";
import { faqJsonLd } from "@/components/playbook/Faq";
import {
    BUILD_WEBSITES_FAQS,
    BUILD_WEBSITES_INSIDE,
    BUILD_WEBSITES_NOTE,
    BUILD_WEBSITES_NOT_FOR,
    BUILD_WEBSITES_PROMISE,
    BUILD_WEBSITES_WHAT_YOU_LEARN,
    BUILD_WEBSITES_WHO_FOR,
} from "@/content/build-websites-with-ai";
import {
    BUILD_WEBSITES_COVER,
    BUILD_WEBSITES_FULL_TITLE,
    BUILD_WEBSITES_NAME,
    BUILD_WEBSITES_OG_IMAGE,
    BUILD_WEBSITES_PAGES,
    BUILD_WEBSITES_PRICE_AMOUNT,
    BUILD_WEBSITES_PRICE_LABEL,
    BUILD_WEBSITES_SELAR_URL,
    BUILD_WEBSITES_URL,
    AI_GUIDE_URL,
    PLAYBOOK_URL,
    PROMPT_LESSON_URL,
} from "@/lib/playbook-config";
import { bookJsonLd } from "@/lib/jsonld";
import { relatedLinks } from "@/lib/related";
import { ebookMetadata } from "@/lib/seo";

const TITLE = BUILD_WEBSITES_FULL_TITLE;
const DESCRIPTION = `A ${BUILD_WEBSITES_PAGES}-page beginner's guide to building real websites with AI. No coding needed. Learn how the internet works, how to prompt AI and find clients. ${BUILD_WEBSITES_PRICE_LABEL}.`;

export const metadata = ebookMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: BUILD_WEBSITES_URL,
    ogImage: BUILD_WEBSITES_OG_IMAGE,
    ogAlt: BUILD_WEBSITES_FULL_TITLE,
});

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        bookJsonLd({
            name: BUILD_WEBSITES_FULL_TITLE,
            description: DESCRIPTION,
            path: BUILD_WEBSITES_URL,
            cover: BUILD_WEBSITES_COVER,
            pages: BUILD_WEBSITES_PAGES,
            selarUrl: BUILD_WEBSITES_SELAR_URL,
            priceAmount: BUILD_WEBSITES_PRICE_AMOUNT,
        }),
        faqJsonLd(BUILD_WEBSITES_FAQS),
    ],
};

export default function BuildWebsitesWithAiPage() {
    return (
        <PageShell
            jsonLd={jsonLd}
            breadcrumb={{ name: BUILD_WEBSITES_NAME, path: BUILD_WEBSITES_URL }}
            related={relatedLinks([PROMPT_LESSON_URL, AI_GUIDE_URL, PLAYBOOK_URL])}
        >
            <EbookLanding
                slug="build_websites"
                selarUrl={BUILD_WEBSITES_SELAR_URL}
                priceLabel={BUILD_WEBSITES_PRICE_LABEL}
                cover={{
                    src: BUILD_WEBSITES_COVER,
                    alt: `Cover of ${BUILD_WEBSITES_FULL_TITLE}`,
                    ratio: "420 / 595",
                }}
                badge={`A ${BUILD_WEBSITES_PAGES}-page PDF guide`}
                title={
                    <>
                        {BUILD_WEBSITES_NAME}: <span className="text-accent-large">The Absolute Beginner&apos;s Guide.</span>
                    </>
                }
                promise={BUILD_WEBSITES_PROMISE}
                heroNote="No coding experience needed. Instant PDF download via Selar."
                whoFor={BUILD_WEBSITES_WHO_FOR}
                whatYouLearn={BUILD_WEBSITES_WHAT_YOU_LEARN}
                whatsInside={BUILD_WEBSITES_INSIDE}
                notFor={BUILD_WEBSITES_NOT_FOR}
                note={BUILD_WEBSITES_NOTE}
                faqs={BUILD_WEBSITES_FAQS}
                finalCta={{
                    heading: "Ready to build your first website?",
                    text: `${BUILD_WEBSITES_PRICE_LABEL}. Instant PDF download via Selar.`,
                }}
            />
        </PageShell>
    );
}
