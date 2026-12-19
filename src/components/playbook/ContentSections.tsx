import Image from "next/image";
import {
    AI_GUIDE_URL,
    PAGE_RATIO,
    PREVIEW_IMAGES,
    PROMPT_LESSON_URL,
} from "@/lib/playbook-config";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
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

const H2 = "text-3xl md:text-5xl font-black leading-[1.1] tracking-tight";
const CONTAINER = "mx-auto w-full max-w-[1400px]";

export function ProblemSection() {
    return (
        <section className="pb-dark px-6 py-24 text-white lg:px-20">
            <div className={CONTAINER}>
                <SectionLabel>The honest problem</SectionLabel>
                <h2 className={`${H2} max-w-2xl`}>Tools are not your problem.</h2>
                <div className="mt-6 max-w-2xl space-y-4 text-lg font-medium text-gray-400">
                    <p>Most &quot;make money with AI&quot; guides give you a list of tools.</p>
                    <p>
                        But beginners don&apos;t fail for lack of tools. They fail for lack of an
                        offer, proof and a first client.
                    </p>
                </div>

                <ol className="mt-12 grid gap-4 md:grid-cols-3">
                    {MISSING.map((item, idx) => (
                        <Reveal as="li" key={item.n} delay={idx * 0.1} className="rounded-sm border border-gray-800 bg-white/5 p-8">
                            <span className="text-5xl font-black leading-none tracking-tighter text-accent">{item.n}</span>
                            <p className="mt-5 text-xl font-black tracking-tight">{item.label}</p>
                            <p className="mt-2 font-medium text-gray-400">{item.note}</p>
                        </Reveal>
                    ))}
                </ol>
                <p className="mt-10 max-w-2xl text-lg font-medium text-gray-300">
                    This playbook starts there. You get a clear offer to sell, a way to build
                    proof of your work, and scripts to reach your first client.
                </p>
            </div>
        </section>
    );
}

export function InsideSection() {
    return (
        <section className="bg-white px-6 py-24 lg:px-20">
            <div className={CONTAINER}>
                <Reveal className="mb-12 max-w-2xl">
                    <SectionLabel>What&apos;s inside</SectionLabel>
                    <h2 className={`${H2} text-black`}>Five paths. Pick the one that fits you.</h2>
                </Reveal>

                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {PATHS.map((path, idx) => (
                        <Reveal
                            as="li"
                            key={path.id}
                            delay={(idx % 3) * 0.1}
                            className="pb-card relative overflow-hidden rounded-sm border border-gray-100 bg-[#F8F7F2] p-8"
                        >
                            <span aria-hidden="true" className="pb-letter">{path.id}</span>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">Path {path.id}</p>
                            <h3 className="mt-3 text-xl font-black tracking-tight text-black">{path.title}</h3>
                            <p className="mt-3 font-medium leading-relaxed text-gray-500">{path.promise}</p>
                        </Reveal>
                    ))}
                    <Reveal as="li" delay={0.2} className="flex items-center rounded-sm bg-accent-strong p-8 text-white">
                        <p className="text-xl font-black leading-snug tracking-tight">
                            Start with one path, not all five.
                        </p>
                    </Reveal>
                </ul>

                <h3 className="mt-16 text-2xl font-black tracking-tight text-black">Plus these extras</h3>
                <ul className="mt-5 flex flex-wrap gap-3">
                    {EXTRAS.map((extra) => (
                        <li
                            key={extra}
                            className="flex items-center gap-2 rounded-full border border-gray-200 bg-[#F8F7F2] px-5 py-2.5 text-sm font-bold text-black"
                        >
                            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                            {extra}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export function PreviewSection() {
    return (
        <section className="bg-[#F8F7F2] px-6 py-24 lg:px-20">
            <div className={CONTAINER}>
                <SectionLabel>A look inside</SectionLabel>
                <h2 className={`${H2} text-black`}>Real pages from the book</h2>
                <p className="mt-4 text-lg font-medium text-gray-500">Swipe to see them.</p>
            </div>
            <div
                role="region"
                aria-label="Sample pages from the ebook"
                tabIndex={0}
                className={`${CONTAINER} mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-6 focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent`}
            >
                {PREVIEW_IMAGES.map((image) => (
                    <figure key={image.src} className="w-56 shrink-0 snap-center md:w-64">
                        <div
                            className="pb-card relative overflow-hidden rounded-sm border border-gray-100 bg-white shadow-lg shadow-black/5"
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
                        <figcaption className="mt-3 text-center text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">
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
        <section className="bg-[#F8F7F2] px-6 pb-4 lg:px-20">
            <p className={`${CONTAINER} text-lg font-black tracking-tight text-black`}>
                Results depend on your effort, your skills and your market. There are no income promises.
            </p>
        </section>
    );
}

export function FreeLessonSection() {
    return (
        <section className="bg-[#F8F7F2] px-6 py-24 lg:px-20">
            <Reveal className="pb-dark mx-auto max-w-[1400px] overflow-hidden rounded-sm p-8 text-white md:p-14">
                <SectionLabel>Not sure yet?</SectionLabel>
                <h2 className={`${H2} max-w-xl`}>Start with the free prompt lesson.</h2>
                <p className="mt-5 max-w-xl text-lg font-medium text-gray-400">
                    Learn the R-C-T-F method and try the prompt builder. It takes about 10
                    minutes, and there is nothing to sign up for.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <CtaLink href={PROMPT_LESSON_URL} location="playbook_free_lesson" variant="onDark" large>
                        Take the free lesson
                    </CtaLink>
                    <CtaLink
                        href={AI_GUIDE_URL}
                        location="playbook_ai_guide"
                        variant="ghost"
                        className="!border-white/60 !text-white hover:!bg-white hover:!text-black"
                    >
                        New to AI? Read the beginner&apos;s guide
                    </CtaLink>
                </div>
            </Reveal>
        </section>
    );
}
