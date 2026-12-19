import PageShell from "@/components/playbook/PageShell";
import { ClosingBlock, HeroCtas, SellPdfStrip } from "@/components/ai/AuthorCtas";
import Faq, { faqJsonLd } from "@/components/playbook/Faq";
import {
    AuthorExample,
    BestHabits,
    FullPlan,
    GoodAndBad,
    Myths,
    NextFewYears,
    SellPdfOffer,
    StartToday,
    TableOfContents,
    WhatAiIs,
    WhyNigeria,
} from "@/components/ai/AiGuide";
import {
    AI_FAQS,
    GUIDE_SUBHEAD,
    GUIDE_TITLE,
    READING_MINUTES,
} from "@/content/ai-guide";
import {
    AI_GUIDE_URL,
    BUILD_WEBSITES_URL,
    LAST_UPDATED,
    OG_IMAGE_AI,
    PLAYBOOK_URL,
    PROMPT_LESSON_URL,
} from "@/lib/playbook-config";
import { relatedLinks } from "@/lib/related";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

const SEO = {
    title: "AI, Explained Simply: What It Is and How to Use It",
    description:
        "A plain-English guide to AI: what it is, what it is good and bad at, the myths to drop, and simple habits to make the most of it. About an 8-minute read.",
    path: AI_GUIDE_URL,
    image: OG_IMAGE_AI,
};

export const metadata = buildMetadata(SEO);

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [articleJsonLd(SEO, `PT${READING_MINUTES}M`), faqJsonLd(AI_FAQS)],
};

const updatedLabel = new Date(LAST_UPDATED).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

export default function AiGuidePage() {
    return (
        <PageShell
            jsonLd={jsonLd}
            breadcrumb={{ name: GUIDE_TITLE, path: AI_GUIDE_URL }}
            related={relatedLinks([PROMPT_LESSON_URL, BUILD_WEBSITES_URL, PLAYBOOK_URL])}
        >
            <header className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-12 pt-36 lg:px-20 lg:pt-44">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />
                <div className="relative mx-auto max-w-[1400px]">
                    <p className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                        <span aria-hidden="true" className="text-lg leading-none text-accent">✱</span>
                        The beginner&apos;s guide
                    </p>
                    <h1 className="max-w-4xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                        {GUIDE_TITLE}
                    </h1>
                    <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-gray-500 md:text-lg">
                        {GUIDE_SUBHEAD}
                    </p>
                    <HeroCtas />
                </div>
            </header>

            <div className="mx-auto max-w-[1400px] px-6 lg:px-20">
                <p className="flex flex-wrap gap-x-4 gap-y-1 py-5 text-sm font-semibold text-gray-500">
                    <span>
                        Last updated: <time dateTime={LAST_UPDATED}>{updatedLabel}</time>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{READING_MINUTES} min read</span>
                </p>

                <SellPdfStrip />

                <div className="pb-10 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
                    <TableOfContents />
                    <article className="max-w-3xl">
                        <WhatAiIs />
                        <GoodAndBad />
                        <Myths />
                        <NextFewYears />
                        <BestHabits />
                        <AuthorExample />
                        <WhyNigeria />
                        <StartToday />
                        <FullPlan />
                        <SellPdfOffer />
                        <section id="faq" className="py-12 md:py-14">
                            <h2 className="scroll-mt-24 mb-6 text-3xl font-extrabold tracking-tight md:text-4xl">
                                Questions
                            </h2>
                            <Faq items={AI_FAQS} />
                        </section>
                        <ClosingBlock />
                    </article>
                </div>
            </div>
        </PageShell>
    );
}