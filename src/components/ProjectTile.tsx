import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectPath } from "@/data/project-pages";
import type { Project } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CARD_HOVER, TAG } from "@/components/ui/layout";

const MAX_SUMMARY_WORDS = 20;
const MAX_TAGS = 3;

/** Card frame shared by project, offer and resource tiles. */
export const TILE = `flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface ${CARD_HOVER}`;

/** The card summary: the text before an em dash if that is short enough, else the first 20 words. The full text stays on the case study. */
export function summarize(text: string, maxWords = MAX_SUMMARY_WORDS): string {
    const lead = text.split(" — ")[0].trim();
    const words = lead.split(/\s+/);
    if (words.length <= maxWords) return lead.endsWith(".") ? lead : `${lead}.`;
    return `${words.slice(0, maxWords).join(" ").replace(/[,;:.]$/, "")}…`;
}

/** A client project: 16:10 screenshot, title, one-line summary, up to three tags, link to the case study. */
export default function ProjectTile({ project, index }: { project: Project; index: number }) {
    return (
        <Reveal as="li" index={index} className="group">
            <article className={TILE}>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
                    <Image
                        src={project.image}
                        alt={`${project.name} website screenshot`}
                        fill
                        sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="text-h3 text-ink">{project.name}</h3>
                    <p className="mt-2 leading-relaxed text-body">{summarize(project.desc)}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                        {project.tech.slice(0, MAX_TAGS).map((t) => (
                            <li key={t} className={TAG}>
                                {t}
                            </li>
                        ))}
                    </ul>
                    <Link href={projectPath(project)} className={`${TEXT_LINK} mt-auto pt-5 text-[15px]`}>
                        View project<span className="sr-only">: {project.name}</span>
                        <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                    </Link>
                </div>
            </article>
        </Reveal>
    );
}
