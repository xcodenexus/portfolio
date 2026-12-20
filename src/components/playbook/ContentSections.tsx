import Image from "next/image";
import {
    AI_GUIDE_URL,
    PAGE_RATIO,
    PREVIEW_IMAGES,
    PROMPT_LESSON_URL,
} from "@/lib/playbook-config";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { CONTAINER, TAG } from "@/components/ui/layout";
import CtaLink from "./CtaLink";

const PATHS = [
    { id: "A", title: "AI-assisted freelancing", promise: "Use AI to deliver writing, design or admin work faster, and pitch it with confidence." },
    { id: "B", title: "AI chatbots for small businesses", promise: "Set up a simple chatbot that answers customer questions, then offer it as a service." },
    { id: "C", title: "AI-built websites for local businesses", promise: "Build a clean one-page site for a local business and show it to the owner." },
    { id: "D", title: "AI digital products", promise: "Create and package a small digital product that people can download." },
    { id: "E", title: "Faceless content and affiliate income", promise: "Make content without showing your face, and learn how affiliate links work." },
];

const EXTRAS = [
    "12 copy-ready prompts",
    "Outreach scripts",
    "Nigeria payout guide (Payoneer, Grey, local payments)",
    "A scam-safety chapter",
    "A 30-day plan",
];

const MISSING = [
    { n: "1", label: "An offer", note: "Something clear that a person can say yes to." },
    { n: "2", label: "Proof", note: "A small piece of work that shows you can deliver." },
    { n: "3", label: "A first client", note: "A real person who pays you for it." },
];

export const FOR_YOU = [
    "You are a beginner who wants clear, practical steps.",
    "You have a phone or laptop and an internet connection.",
    "You are ready to put in the hours, even small ones each day.",
    "You are comfortable messaging business owners to offer your help.",
];

export const NOT_FOR_YOU = [
    "You want money overnight. This is not a get-rich-quick scheme.",
    "You want a guaranteed income. No one can promise that, and we don't.",
    "You are not willing to reach out to people or do the work.",
    "You want an advanced coding course.",
];

const H2 = "text-h2";
const SECTION = "border-t border-line bg-paper px-6 py-24 md:py-32";

export function ProblemSection({ index }: { index?: number }) {
    return (
        <section className={SECTION}>
            <div className={CONTAINER}>
                <SectionLabel index={index}>The honest problem</SectionLabel>
                <h2 className={`${H2} max-w-2xl text-ink`}>Tools are not your problem.</h2>
                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-body">
                    <p>Most &quot;make money with AI&quot; guides give you a list of tools.</p>
                    <p>
                        But beginners don&apos;t fail for lack of tools. They fail for lack of an
                        offer, proof and a first client.
                    </p>
                </div>

                <ol className="mt-12 grid gap-5 md:grid-cols-3">
                    {MISSING.map((item, idx) => (
                        <Reveal as="li" key={item.n} index={idx} className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 md:p-8">
                            <span className="font-mono text-xs text-muted">{item.n.padStart(2, "0")}</span>
                            <p className="mt-5 text-h3 text-ink">{item.label}</p>
                            <p className="mt-2 leading-relaxed text-body">{item.note}</p>
                        </Reveal>
                    ))}
                </ol>
                <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink">
                    This playbook starts there. You get a clear offer to sell, a way to build
                    proof of your work, and scripts to reach your first client.
                </p>
            </div>
        </section>
    );
}

export function InsideSection({ index }: { index?: number }) {
    return (
        <section className={SECTION}>
            <div className={CONTAINER}>
                <Reveal className="mb-12 max-w-2xl">
                    <SectionLabel index={index}>What&apos;s inside</SectionLabel>
                    <h2 className={`${H2} text-ink`}>Five paths. Pick the one that fits you.</h2>
                </Reveal>

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {PATHS.map((path, idx) => (
                        <Reveal
                            as="li"
                            key={path.id}
                            index={idx % 3}
                            className="pb-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 md:p-8"
                        >
                            <span aria-hidden="true" className="pb-letter">{path.id}</span>
                            <p className="text-label text-muted">Path {path.id}</p>
                            <h3 className="mt-3 text-h3 text-ink">{path.title}</h3>
                            <p className="mt-3 leading-relaxed text-body">{path.promise}</p>
                        </Reveal>
                    ))}
                    <Reveal as="li" index={2} className="flex h-full items-center rounded-2xl border border-ink p-7 md:p-8">
                        <p className="text-h3 text-ink">
                            Start with one path, not all five.
                        </p>
                    </Reveal>
                </ul>

                <h3 className="mt-16 text-h3 text-ink">Plus these extras</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                    {EXTRAS.map((extra) => (
                        <li
                            key={extra}
                            className={TAG}
                        >
                            {extra}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export function PreviewSection({ index }: { index?: number }) {
    return (
        <section className={SECTION}>
            <div className={CONTAINER}>
                <SectionLabel index={index}>A look inside</SectionLabel>
                <h2 className={`${H2} text-ink`}>Real pages from the book</h2>
                <p className="mt-4 text-lead">Swipe to see them.</p>
            </div>
            <div
                role="region"
                aria-label="Sample pages from the ebook"
                tabIndex={0}
                className={`${CONTAINER} mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-6 `}
            >
                {PREVIEW_IMAGES.map((image) => (
                    <figure key={image.src} className="w-56 shrink-0 snap-center md:w-64">
                        <div
                            className="pb-card relative overflow-hidden rounded-2xl border border-line bg-white"
                            style={{ aspectRatio: PAGE_RATIO }}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                loading="lazy"
                                sizes="(min-width: 768px) 256px, 224px"
                                className="object-cover"
                            />
                        </div>
                        <figcaption className="mt-3 text-center text-label text-muted">
                            {image.label}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}

export function ResultsNote() {
    return (
        <section className="border-t border-line bg-paper px-6 py-12">
            <p className={`${CONTAINER} text-lg font-medium text-ink`}>
                Results depend on your effort, your skills and your market. There are no income promises.
            </p>
        </section>
    );
}

export function FreeLessonSection() {
    return (
        <section className="bg-paper px-6 pb-24 md:pb-32">
            <Reveal className="mx-auto max-w-6xl rounded-2xl border border-line bg-surface p-7 md:p-12">
                <SectionLabel>Not sure yet?</SectionLabel>
                <h2 className={`${H2} max-w-xl text-ink`}>Start with the free prompt lesson.</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
                    Learn the R-C-T-F method and try the prompt builder. It takes about 10
                    minutes, and there is nothing to sign up for.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <CtaLink href={PROMPT_LESSON_URL} location="playbook_free_lesson" variant="onWhite" large>
                        Take the free lesson
                    </CtaLink>
                    <CtaLink
                        href={AI_GUIDE_URL}
                        location="playbook_ai_guide"
                        variant="ghost"
                        large
                    >
                        New to AI? Read the beginner&apos;s guide
                    </CtaLink>
                </div>
            </Reveal>
        </section>
    );
}
