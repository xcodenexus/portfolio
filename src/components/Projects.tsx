"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, FileSearch, Workflow, type LucideIcon } from "lucide-react";
import { FEATURED_PROJECTS, MORE_PROJECTS } from "@/data/projects";
import ProjectTile, { TILE } from "@/components/ProjectTile";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER, SECTION } from "@/components/ui/layout";
import { AUTOMATION_PATH } from "@/content/automation";
import { SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";

interface OfferCardProps {
    Icon: LucideIcon;
    kicker: string;
    title: string;
    text: string;
    href: string;
    cta: string;
    index: number;
}

/** Something we offer rather than a client project: same size as a project card, an icon instead of a screenshot. */
function OfferCard({ Icon, kicker, title, text, href, cta, index }: OfferCardProps) {
    return (
        <Reveal as="li" index={index}>
            <article className={TILE}>
                <div className="flex aspect-[16/10] items-center justify-center border-b border-line bg-paper">
                    <Icon size={36} strokeWidth={1.25} aria-hidden="true" className="text-ink" />
                </div>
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

/** The open slot: a dashed card the same size as the others. */
function OpenSlotCard() {
    return (
        <Reveal as="li" index={2} className="md:col-span-2 lg:col-span-1">
            <article className="flex h-full min-h-[22rem] flex-col justify-end rounded-2xl border border-dashed border-line-strong p-6 md:p-7">
                <p className="mb-2 text-label text-muted">Open slot</p>
                <h3 className="text-h3 text-ink">Your project could be next</h3>
                <p className="mt-2 leading-relaxed text-body">Tell us the idea and we will tell you how we would ship it: scope, stack and timeline.</p>
                <a href="#contact" className={`${TEXT_LINK} pt-5 text-[15px]`}>
                    Start a project <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                </a>
            </article>
        </Reveal>
    );
}

export default function Projects() {
    const [showMore, setShowMore] = useState(false);
    const projects = showMore ? [...FEATURED_PROJECTS, ...MORE_PROJECTS] : FEATURED_PROJECTS;

    return (
        <section id="projects" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={3}
                    label="Work"
                    title="Take a look at our projects"
                    lead="Websites and web apps built for real businesses, with performance and security in mind. Many client projects are under NDA, so only some are shown here."
                />

                {/* 6 projects + 2 offers + open slot = 3 full rows. Expanded: 10 + 2 = 4 full rows (the open slot steps aside). */}
                <ul id="project-grid" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, idx) => (
                        <ProjectTile key={project.name} project={project} index={idx % 3} />
                    ))}
                    <OfferCard
                        Icon={FileSearch}
                        kicker="Security"
                        title="Sample security report"
                        text="A real, redacted report from a passive review of our own website: findings ranked by severity, with fixes."
                        href={SECURITY_SAMPLE_REPORT_PATH}
                        cta="Read the report"
                        index={0}
                    />
                    <OfferCard
                        Icon={Workflow}
                        kicker="Automation"
                        title="Automation demos"
                        text="Try an AI assistant, a WhatsApp order bot and a workflow, each clearly labelled as a demo."
                        href={`${AUTOMATION_PATH}#demos`}
                        cta="Try the demos"
                        index={1}
                    />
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
