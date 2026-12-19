import Image from "next/image";
import { Check, X } from "lucide-react";
import Faq, { type FaqItem } from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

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
}

const H2 = "text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight";
const SECTION = "py-24 px-6 lg:px-20";
const CONTAINER = "max-w-[1400px] mx-auto";
const CARD = "bg-white p-6 rounded-sm border border-gray-100";

function SectionHeader({ label, title }: { label: string; title: string }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <SectionLabel>{label}</SectionLabel>
            <h2 className={H2}>{title}</h2>
        </Reveal>
    );
}

/** Card grid with an icon per item: used for "who it is for", "what you will learn" and "who it is not for". */
function IconCards({ items, icon }: { items: readonly string[]; icon: "check" | "cross" }) {
    const Icon = icon === "check" ? Check : X;
    const badge = icon === "check" ? "bg-accent text-white" : "bg-black text-white";
    return (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
                <Reveal as="li" key={item} delay={(idx % 3) * 0.08} className={`${CARD} flex gap-4`}>
                    <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${badge}`}>
                        <Icon size={16} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="font-medium leading-relaxed text-black">{item}</span>
                </Reveal>
            ))}
        </ul>
    );
}

function InsideGrid({ items }: { items: readonly string[] }) {
    return (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, idx) => (
                <Reveal as="li" key={item} delay={(idx % 4) * 0.06} className={`${CARD} flex items-start gap-3 hover:border-accent/40 transition-colors`}>
                    <span aria-hidden="true" className="text-lg leading-tight text-accent">✱</span>
                    <span className="font-bold leading-snug text-black">{item}</span>
                </Reveal>
            ))}
        </ul>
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
}: EbookLandingProps) {
    const text = (key: SectionKey, label: string, title: string) => copy?.[key] ?? { label, title };
    const whoForCopy = text("whoFor", "Audience", "Who it is for");
    const learnCopy = text("whatYouLearn", "Outcomes", "What you will learn");
    const insideCopy = text("whatsInside", "Contents", "What's inside");
    const notForCopy = text("notFor", "Be honest with yourself", "Who it is not for");
    const faqCopy = text("faqs", "FAQ", "Questions, answered");

    return (
        <>
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-24 pt-36 lg:px-20 lg:pt-44">
                <div className={`${CONTAINER} grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]`}>
                    <div className="relative z-10">
                        <SectionLabel tone="muted" className="mb-8">{badge}</SectionLabel>
                        <h1 className="mb-6 text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                            {title}
                        </h1>
                        {subtitle && <p className="mb-4 text-lg font-black text-black md:text-xl">{subtitle}</p>}
                        <p className="mb-8 max-w-2xl text-base font-medium leading-relaxed text-gray-500 md:text-lg">{promise}</p>

                        <p className="mb-6 text-5xl font-black tracking-tighter text-accent">{priceLabel}</p>

                        <div className="flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
                            <CtaLink href={selarUrl} location={`${slug}_hero`} variant="onWhite" large newTab rel="noopener" className="w-full sm:w-auto">
                                {buyLabel}
                            </CtaLink>
                            {secondaryCta && (
                                <CtaLink href={secondaryCta.href} location={`${slug}_hero_secondary`} variant="ghost" large className="w-full sm:w-auto">
                                    {secondaryCta.label}
                                </CtaLink>
                            )}
                        </div>
                        <p className="mt-5 max-w-xl text-sm font-bold text-gray-500">{heroNote}</p>
                        {highlights && (
                            <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
                                {highlights.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2 text-xs font-black text-black"
                                    >
                                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Cover, with an offset orange frame so it does not sit flat */}
                    <div className="relative mx-auto w-full max-w-[280px] md:max-w-[340px]">
                        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm border-2 border-accent" />
                        <div
                            className="relative overflow-hidden rounded-sm bg-white shadow-2xl shadow-black/20"
                            style={{ aspectRatio: cover.ratio }}
                        >
                            <Image
                                src={cover.src}
                                alt={cover.alt}
                                fill
                                priority
                                sizes="(min-width: 768px) 340px, 280px"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {slots?.afterHero}

            {whoFor && (
                <section className={`${SECTION} bg-white`}>
                    <div className={CONTAINER}>
                        <SectionHeader label={whoForCopy.label} title={whoForCopy.title} />
                        <IconCards items={whoFor} icon="check" />
                    </div>
                </section>
            )}

            {whatYouLearn && (
                <section className={`${SECTION} bg-[#F8F7F2]`}>
                    <div className={CONTAINER}>
                        <SectionHeader label={learnCopy.label} title={learnCopy.title} />
                        <IconCards items={whatYouLearn} icon="check" />
                    </div>
                </section>
            )}

            {whatsInside && (
                <section className={`${SECTION} bg-white`}>
                    <div className={CONTAINER}>
                        <SectionHeader label={insideCopy.label} title={insideCopy.title} />
                        <InsideGrid items={whatsInside} />
                    </div>
                </section>
            )}

            {slots?.afterInside}

            {notFor && (
                <section className={`${SECTION} bg-[#F8F7F2]`}>
                    <div className={CONTAINER}>
                        <SectionHeader label={notForCopy.label} title={notForCopy.title} />
                        <IconCards items={notFor} icon="cross" />
                    </div>
                </section>
            )}

            {note && (
                <section className="bg-white px-6 py-16 lg:px-20">
                    <Reveal className={`${CONTAINER}`}>
                        <aside className="max-w-3xl rounded-sm border border-gray-100 border-l-8 border-l-accent bg-[#F8F7F2] p-8">
                            <h2 className="text-xl font-black tracking-tight text-black">A note before you buy</h2>
                            <p className="mt-3 font-medium leading-relaxed text-gray-600">{note}</p>
                        </aside>
                    </Reveal>
                </section>
            )}

            {slots?.beforeFaq}

            {faqs && faqs.length > 0 && (
                <section className={`${SECTION} bg-[#F8F7F2]`}>
                    <div className={`${CONTAINER}`}>
                        <SectionHeader label={faqCopy.label} title={faqCopy.title} />
                        <div className="max-w-3xl">
                            <Faq items={faqs} />
                        </div>
                    </div>
                </section>
            )}

            {/* Final call to action */}
            <section className="pb-dark px-6 py-24 text-center text-white lg:px-20 lg:py-32">
                <Reveal className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight md:text-5xl">{finalCta.heading}</h2>
                    <p className="mt-5 text-lg font-medium text-gray-400">{finalCta.text}</p>
                    <CtaLink href={selarUrl} location={`${slug}_final_cta`} variant="onDark" large newTab rel="noopener" className="mt-10 w-full sm:w-auto">
                        {buyLabel}
                    </CtaLink>
                </Reveal>
            </section>
        </>
    );
}
