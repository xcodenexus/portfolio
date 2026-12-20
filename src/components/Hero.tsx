"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import OwnGradeCard, { type HeroGrade } from "@/components/OwnGradeCard";
import SecurityCheck from "@/components/security/SecurityCheck";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER } from "@/components/ui/layout";
import { SECURITY_CHECK_LINK, START_PROJECT_LINK, WHATSAPP_CHAT, WORK_LINK } from "@/lib/site";

/** The tools we actually use to build client sites. */
const STACK = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];

/** Facts from the Build pillar and the contact section. */
const BUILD_POINTS = [
    "Websites, web apps and online stores",
    "A clear scope, price and timeline before anything starts",
    "A reply within 24 hours",
];

type Tab = "build" | "secure";
const TABS: readonly { key: Tab; label: string }[] = [
    { key: "build", label: "Build" },
    { key: "secure", label: "Secure" },
];

interface PathPanelProps {
    baseId: string;
    tab: Tab;
    onTabChange: (tab: Tab) => void;
}

/** One panel, two paths: a new project, or a site that already exists. */
function PathPanel({ baseId, tab, onTabChange: setTab }: PathPanelProps) {

    function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        const next: Tab = tab === "build" ? "secure" : "build";
        setTab(next);
        document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }

    return (
        <div className="rounded-2xl border border-line bg-surface p-2 shadow-xs">
            <div role="tablist" aria-label="How can we help?" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-1 rounded-[12px] bg-paper p-1">
                {TABS.map(({ key, label }) => {
                    const selected = tab === key;
                    return (
                        <button
                            key={key}
                            id={`${baseId}-tab-${key}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${key}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setTab(key)}
                            className={`min-h-11 rounded-[10px] text-[15px] font-medium transition-colors ${
                                selected ? "bg-surface text-ink shadow-xs ring-1 ring-line" : "text-muted hover:text-ink"
                            }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            <div
                id={`${baseId}-panel-build`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-build`}
                hidden={tab !== "build"}
                className="p-5 md:p-7"
            >
                <h2 className="text-h3 text-ink">Need a website or app?</h2>
                <ul className="mt-5 space-y-3">
                    {BUILD_POINTS.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-body">
                            <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
                            {point}
                        </li>
                    ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link href={START_PROJECT_LINK.href} className={TEXT_LINK}>
                        Start a project <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                    </Link>
                    <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                        <WhatsAppIcon size={16} /> WhatsApp us
                    </a>
                </div>
            </div>

            <div
                id={`${baseId}-panel-secure`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-secure`}
                hidden={tab !== "secure"}
                className="p-5 md:p-7"
            >
                <h2 className="text-h3 text-ink">Already have a website?</h2>
                <p className="mb-5 mt-3 leading-relaxed text-body">
                    Get a free A to F security grade in seconds. It only looks at what any visitor can see.
                </p>
                <SecurityCheck variant="compact" />
            </div>
        </div>
    );
}

interface HeroProps {
    /** Our own site's grade from the free checker. Null when the check could not run: the card is then left out. */
    ownGrade: HeroGrade | null;
}

export default function Hero({ ownGrade }: HeroProps) {
    const [tab, setTab] = useState<Tab>("build");
    const baseId = useId();

    /** Switch the panel to Secure and put the cursor in the website field. */
    function openChecker() {
        setTab("secure");
        requestAnimationFrame(() => {
            document.querySelector<HTMLInputElement>(`[id="${baseId}-panel-secure"] input`)?.focus();
        });
    }

    return (
        <section id="home" className="bg-paper px-6 pb-20 pt-32 md:pb-28 md:pt-32">
            <div className={CONTAINER}>
                {/* Rendered visible on the server; only the rise animates, so the headline never waits for JavaScript. */}
                <div className="animate-rise">
                    <p className="mb-6 text-label text-muted">XcodeNexus — Build. Secure. Scale.</p>
                    <h1 className="max-w-5xl text-display text-ink">We build, secure and automate the technology your business runs on.</h1>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-6">
                        <p className="text-lead max-w-[52ch]">
                            We are a tech agency in Nigeria. We build websites and web apps, find and fix the security risks in them, and automate
                            repeat work with chatbots and workflows.
                        </p>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                            <Link href={START_PROJECT_LINK.href} className={`${buttonClass("primary", "lg")} w-full sm:w-auto`}>
                                Start a project <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>
                            <Link href={SECURITY_CHECK_LINK.href} className={`${buttonClass("secondary", "lg")} w-full sm:w-auto`}>
                                Free security check
                            </Link>
                            <Link href={WORK_LINK.href} className={`${TEXT_LINK} text-[15px] sm:ml-3`}>
                                See our work <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                            </Link>
                        </div>
                        {ownGrade && <OwnGradeCard result={ownGrade} onCheckYours={openChecker} />}
                    </div>

                    <div className="lg:col-span-6">
                        <PathPanel baseId={baseId} tab={tab} onTabChange={setTab} />
                    </div>
                </div>

                <p className="mt-14 flex flex-wrap gap-x-2 gap-y-1 text-label text-muted">
                    <span>Built with</span>
                    {STACK.map((tool, index) => (
                        <span key={tool}>
                            {tool}
                            {index < STACK.length - 1 && <span aria-hidden="true"> ·</span>}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    );
}
