import type { Metadata } from "next";
import PageShell from "@/components/playbook/PageShell";
import EbookLanding from "@/components/ebook/EbookLanding";
import { faqJsonLd } from "@/components/playbook/Faq";
import {
    FOR_YOU,
    FreeLessonSection,
    InsideSection,
    NOT_FOR_YOU,
    PreviewSection,
    ProblemSection,
    ResultsNote,
} from "@/components/playbook/ContentSections";
import { AuthorSection, PLAYBOOK_FAQS, PriceSection } from "@/components/playbook/CommerceSections";
import {
    COVER_IMAGE,
    OG_IMAGE_PLAYBOOK,
    PAGE_RATIO,
    PLAYBOOK_URL,
    PRICE_LABEL,
    PROMPT_LESSON_URL,
    PRODUCT_NAME,
    SELAR_URL,
    PRICE_AMOUNT,
    AI_GUIDE_URL,
    BUILD_WEBSITES_URL,
} from "@/lib/playbook-config";
import { bookJsonLd } from "@/lib/jsonld";
import { relatedLinks } from "@/lib/related";
import { ebookMetadata } from "@/lib/seo";

const HIGHLIGHTS = [
    "46 pages",
    "5 paths to a first client",
    "12 copy-ready prompts",
    "Outreach scripts",
    "Nigeria payout guide",
    "Scam-safety chapter",
    "30-day plan",
];

const TITLE = `${PRODUCT_NAME}: Your First AI Client`;
const DESCRIPTION =
    "Five paths to your first paying client using AI, with prompts, outreach scripts and a 30-day plan. 46-page PDF, instant download. " +
    PRICE_LABEL +
    ".";

export const metadata: Metadata = ebookMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PLAYBOOK_URL,
    ogImage: OG_IMAGE_PLAYBOOK,
    ogAlt: PRODUCT_NAME,
});

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        bookJsonLd({
            name: PRODUCT_NAME,
            description: DESCRIPTION,
            path: PLAYBOOK_URL,
            cover: COVER_IMAGE,
            pages: 46,
            selarUrl: SELAR_URL,
            priceAmount: PRICE_AMOUNT,
        }),
        faqJsonLd(PLAYBOOK_FAQS),
    ],
};

export default function AiSideHustlePlaybookPage() {
    return (
        <PageShell
            jsonLd={jsonLd}
            breadcrumb={{ name: PRODUCT_NAME, path: PLAYBOOK_URL }}
            related={relatedLinks([PROMPT_LESSON_URL, AI_GUIDE_URL, BUILD_WEBSITES_URL])}
        >
            <EbookLanding
                slug="playbook"
                selarUrl={SELAR_URL}
                priceLabel={PRICE_LABEL}
                cover={{ src: COVER_IMAGE, alt: "Cover of The AI Side Hustle Playbook", ratio: PAGE_RATIO }}
                badge="A 46-page PDF guide"
                title={
                    <>
                        Turn AI into your first <span className="text-accent-large">paying client.</span>
                    </>
                }
                promise="Five proven paths, with the prompts, scripts and checklists to do it."
                buyLabel={`Get the Playbook, ${PRICE_LABEL}`}
                heroNote="Instant PDF download via Selar"
                highlights={HIGHLIGHTS}
                secondaryCta={{ href: PROMPT_LESSON_URL, label: "Try the free prompt lesson first" }}
                whoFor={FOR_YOU}
                notFor={NOT_FOR_YOU}
                faqs={PLAYBOOK_FAQS}
                copy={{
                    whoFor: { label: "Is this for you?", title: "This is for you if..." },
                    notFor: { label: "Be honest with yourself", title: "This is not for you if..." },
                }}
                finalCta={{
                    heading: "Ready to find your first client?",
                    text: "Get the playbook and start with one path today.",
                }}
                startIndex={3}
                slots={{
                    afterHero: (
                        <>
                            <ProblemSection index={1} />
                            <InsideSection index={2} />
                            <PreviewSection index={3} />
                        </>
                    ),
                    beforeFaq: (
                        <>
                            <ResultsNote />
                            <FreeLessonSection />
                            <PriceSection />
                            <AuthorSection />
                        </>
                    ),
                }}
            />
        </PageShell>
    );
}
