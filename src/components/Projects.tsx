"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { FEATURED_PROJECTS, MORE_PROJECTS } from "@/data/projects";
import ProjectTile, { TILE } from "@/components/ProjectTile";
import DemosCard from "@/components/home/DemosCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import { LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import { whatsappLink } from "@/lib/site";

interface OfferCardProps {
    /** Fills the top of the card, where a project card has its screenshot. */
    preview: React.ReactNode;
    kicker: string;
    title: string;
    text: string;
    href: string;
    cta: string;
    index: number;
}

/** Something we offer rather than a client project: same size as a project card, a preview instead of a screenshot. */
function OfferCard({ preview, kicker, title, text, href, cta, index }: OfferCardProps) {
    return (
        <Reveal as="li" index={index}>
            <article className={TILE}>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">{preview}</div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="mb-2 text-label text-muted">{kicker}</p>
                    <h3 className="text-h3 text-ink">{title}</h3>
                    <p className="mt-2 leading-relaxed text-body">{text}</p>
                    <Link href={href} className={`${TEXT_LINK} mt-auto pt-5 text-[15px]`}>
                        {cta}<span className="sr-only">: {title}</span>
                        <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                    </Link>
                </div>
            </article>
        </Reveal>
    );
}

const OPEN_SLOT_STEPS = ["Scope", "Stack", "Timeline"];
const OPEN_SLOT_WHATSAPP = whatsappLink("Hi XcodeNexus, I have a project idea I'd like to talk about.");

/** The open slot: a dashed card the same size as the others, with an empty phone waiting for your project. */
function OpenSlotCard() {
    return (
        <Reveal as="li" index={2} className="md:col-span-2 lg:col-span-1">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-line-strong">
                {/* Spans two columns on tablets, so it is wider there and keeps the same height as the cards above. */}
                <div
                    aria-hidden="true"
                    className="flex aspect-[16/10] items-center justify-center gap-6 border-b border-dashed border-line-strong md:aspect-[32/10] lg:aspect-[16/10]"
                >
                    <span className="grid h-32 w-20 place-items-center rounded-2xl border-2 border-dashed border-line-strong text-muted">
                        <Plus size={22} strokeWidth={1.5} />
                    </span>
                    <span className="flex flex-col items-start gap-2">
                        {OPEN_SLOT_STEPS.map((step) => (
                            <span key={step} className={`bg-surface ${TAG}`}>
                                {step}
                            </span>
                        ))}
                    </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="mb-2 text-label text-muted">Open slot</p>
                    <h3 className="text-h3 text-ink">Your project could be next</h3>
                    <p className="mt-2 leading-relaxed text-body">Tell us the idea and we will tell you how we would ship it: scope, stack and timeline.</p>
                    <a href={OPEN_SLOT_WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${TEXT_LINK} mt-auto pt-5 text-[15px]`}>
                        <WhatsAppIcon size={16} /> Start a project<span className="sr-only"> on WhatsApp</span>
                    </a>
                </div>
            </article>
        </Reveal>
    );
}

interface ProjectsProps {
    index: number;
    /** The sample report preview, rendered on the server so the report text stays off the client. */
    reportPreview: React.ReactNode;
}

export default function Projects({ index, reportPreview }: ProjectsProps) {
    const [showMore, setShowMore] = useState(false);
    const projects = showMore ? [...FEATURED_PROJECTS, ...MORE_PROJECTS] : FEATURED_PROJECTS;

    return (
        <section id="projects" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="Work"
                    title="Systems and sites we have built"
                    lead="Websites and web apps built for real businesses, with performance and security in mind. Many client projects are under NDA, so only some are shown here."
                />

                {/* 6 projects + 2 offers + open slot = 3 full rows. Expanded: 10 + 2 = 4 full rows (the open slot steps aside). */}
                <ul id="project-grid" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, idx) => (
                        <ProjectTile key={project.name} project={project} index={idx % 3} />
                    ))}
                    <OfferCard
                        preview={reportPreview}
                        kicker="Security"
                        title="Sample security report"
                        text="A real, redacted report from a passive review of our own website: findings ranked by severity, with fixes."
                        href={SECURITY_SAMPLE_REPORT_PATH}
                        cta="Read the report"
                        index={0}
                    />
                    <DemosCard href={`${LEAD_RESPONSE_PATH}#demos`} index={1} />
                    {!showMore && <OpenSlotCard />}
                </ul>

                <div className="mt-10 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowMore((open) => !open)}
                        aria-expanded={showMore}
                        aria-controls="project-grid"
                        className={buttonClass("secondary", "md")}
                    >
                        {showMore ? "Show fewer projects" : "More projects"}
                        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${showMore ? "rotate-180" : ""}`} />
                    </button>
                </div>
            </div>
        </section>
    );
}
