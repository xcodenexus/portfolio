import Image from "next/image";
import { Check, X } from "lucide-react";
import Faq, { type FaqItem } from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { BALANCED_GRID, balancedSpan } from "@/components/ui/grid";
import { CARD, CONTAINER, DISPLAY, H3, LEAD, TAG } from "@/components/ui/layout";

export interface EbookCover {
    src: string;
    alt: string;
    /** CSS aspect-ratio of the cover, e.g. "1 / 1" or "420 / 595". Stops layout shift while it loads. */
    ratio: string;
}

type SectionKey = "whoFor" | "whatYouLearn" | "whatsInside" | "notFor" | "faqs";

export interface EbookLandingProps {
    /** Short key used in analytics event names, e.g. "build_websites". */
    slug: string;
    selarUrl: string;
    priceLabel: string;
    cover: EbookCover;
    /** Small label above the headline, e.g. "A 41-page PDF guide". */
    badge: string;
    /** The h1. Can include a highlighted span. */
    title: React.ReactNode;
    subtitle?: string;
    promise: string;
    /** Button text. Defaults to "Get it on Selar". */
    buyLabel?: string;
    /** Small print under the hero button. */
    heroNote?: string;
    /** Short facts shown as chips under the hero, e.g. "46 pages". */
    highlights?: readonly string[];
    /** Secondary hero link, e.g. a free lesson. */
    secondaryCta?: { href: string; label: string };
    whoFor?: readonly string[];
    whatYouLearn?: readonly string[];
    whatsInside?: readonly string[];
    notFor?: readonly string[];
    note?: string;
    faqs?: readonly FaqItem[];
    finalCta: { heading: string; text: string };
    /** Overrides the default label and heading of a section, for books that word them differently. */
    copy?: Partial<Record<SectionKey, { label: string; title: string }>>;
    /** Extra page-specific sections. They keep their own markup but should use the homepage look. */
    slots?: {
        afterHero?: React.ReactNode;
        afterInside?: React.ReactNode;
        beforeFaq?: React.ReactNode;
    };
    /** How many numbered sections the afterHero slot already shows, so the index labels carry on from there. */
    startIndex?: number;
}

/** Card grid with an icon per item: used for "who it is for", "what you will learn" and "who it is not for". */
function IconCards({ items, icon }: { items: readonly string[]; icon: "check" | "cross" }) {
    const Icon = icon === "check" ? Check : X;
    return (
        <ul className={BALANCED_GRID}>
            {items.map((item, idx) => (
                <Reveal as="li" key={item} index={idx % 3} className={balancedSpan(idx, items.length)}>
                    <div className={`${CARD} gap-4`}>
                        <Icon size={20} aria-hidden="true" className={icon === "check" ? "text-ink" : "text-muted"} />
                        <p className="leading-relaxed text-ink">{item}</p>
                    </div>
                </Reveal>
            ))}
        </ul>
    );
}

/** The contents list: numbered rows between hairlines, two columns on wide screens. */
function InsideList({ items }: { items: readonly string[] }) {
    return (
        <ol className="grid grid-cols-1 border-t border-line md:grid-cols-2 md:gap-x-12">
            {items.map((item, idx) => (
                <Reveal as="li" key={item} index={idx % 4} className="flex items-baseline gap-5 border-b border-line py-4">
                    <span className="w-6 shrink-0 font-mono text-xs text-muted">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="font-medium leading-snug text-ink">{item}</span>
                </Reveal>
            ))}
        </ol>
    );
}

/**
 * The layout for every ebook page: hero with cover, price and Selar button, who it is for,
 * what you will learn, what is inside, who it is not for, a note, questions and a final call to action.
 * Add a new ebook by passing its text and Selar link, nothing else.
 */
export default function EbookLanding({
    slug,
    selarUrl,
    priceLabel,
    cover,
    badge,
    title,
    subtitle,
    promise,
    buyLabel = "Get it on Selar",
    heroNote = "Instant PDF download via Selar.",
    secondaryCta,
    highlights,
    whoFor,
    whatYouLearn,
    whatsInside,
    notFor,
    note,
    faqs,
    finalCta,
    copy,
    slots,
    startIndex = 0,
}: EbookLandingProps) {
    const text = (key: SectionKey, label: string, title: string) => copy?.[key] ?? { label, title };
    const whoForCopy = text("whoFor", "Audience", "Who it is for");
    const learnCopy = text("whatYouLearn", "Outcomes", "What you will learn");
    const insideCopy = text("whatsInside", "Contents", "What's inside");
    const notForCopy = text("notFor", "Be honest with yourself", "Who it is not for");
    const faqCopy = text("faqs", "FAQ", "Questions, answered");

    // Index labels count only the sections this page actually shows.
    let sectionIndex = startIndex;
    const next = () => ++sectionIndex;

    return (
        <>
            {/* Hero */}
            <section className="bg-paper px-6 pb-20 pt-32 md:pb-28 md:pt-40">
                <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-12 lg:gap-16`}>
                    <div className="lg:col-span-7">
                        <p className="mb-6 text-label text-muted">{badge}</p>
                        <h1 className={`max-w-[18ch] ${DISPLAY}`}>{title}</h1>
                        {subtitle && <p className="mt-5 text-xl font-medium text-ink">{subtitle}</p>}
                        <p className={`mt-5 ${LEAD}`}>{promise}</p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                            <CtaLink href={selarUrl} location={`${slug}_hero`} variant="onWhite" large newTab rel="noopener" className="w-full sm:w-auto">
                                {buyLabel}
                            </CtaLink>
                            {secondaryCta && (
                                <CtaLink href={secondaryCta.href} location={`${slug}_hero_secondary`} variant="ghost" large className="w-full sm:w-auto">
                                    {secondaryCta.label}
                                </CtaLink>
                            )}
                        </div>
                        <p className="mt-4 text-sm text-muted">
                            <span className="font-mono text-base text-ink">{priceLabel}</span>
                            <span aria-hidden="true"> · </span>
                            {heroNote}
                        </p>
                        {highlights && (
                            <ul className="mt-7 flex max-w-xl flex-wrap gap-1.5">
                                {highlights.map((item) => (
                                    <li key={item} className={TAG}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="lg:col-span-5">
                        <div
                            className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-line bg-surface shadow-xs md:max-w-[320px]"
                            style={{ aspectRatio: cover.ratio }}
                        >
                            <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 768px) 320px, 260px" className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {slots?.afterHero}

            {whoFor && (
                <Section divided>
                    <SectionHeader index={next()} label={whoForCopy.label} title={whoForCopy.title} />
                    <IconCards items={whoFor} icon="check" />
                </Section>
            )}

            {whatYouLearn && (
                <Section divided>
                    <SectionHeader index={next()} label={learnCopy.label} title={learnCopy.title} />
                    <IconCards items={whatYouLearn} icon="check" />
                </Section>
            )}

            {whatsInside && (
                <Section divided>
                    <SectionHeader index={next()} label={insideCopy.label} title={insideCopy.title} />
                    <InsideList items={whatsInside} />
                </Section>
            )}

            {slots?.afterInside}

            {notFor && (
                <Section divided>
                    <SectionHeader index={next()} label={notForCopy.label} title={notForCopy.title} />
                    <IconCards items={notFor} icon="cross" />
                </Section>
            )}

            {note && (
                <section className="border-t border-line bg-paper px-6 py-16 md:py-20">
                    <Reveal className={CONTAINER}>
                        <aside className="max-w-3xl rounded-2xl border border-line bg-surface p-7 md:p-8">
                            <h2 className={H3}>A note before you buy</h2>
                            <p className="mt-3 leading-relaxed text-body">{note}</p>
                        </aside>
                    </Reveal>
                </section>
            )}

            {slots?.beforeFaq}

            {faqs && faqs.length > 0 && (
                <Section divided>
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-4">
                            <SectionHeader index={next()} label={faqCopy.label} title={faqCopy.title} className="" />
                        </div>
                        <div className="lg:col-span-8">
                            <Faq items={faqs} />
                        </div>
                    </div>
                </Section>
            )}

            <FinalCta
                title={finalCta.heading}
                text={finalCta.text}
                primary={{ href: selarUrl, label: buyLabel, location: `${slug}_final_cta`, newTab: true, rel: "noopener" }}
            >
                <p className="mt-5 font-mono text-sm text-gray-400">{priceLabel}</p>
            </FinalCta>
        </>
    );
}
