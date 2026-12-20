import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CtaLink from "@/components/playbook/CtaLink";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { CASE_STUDY_PROJECTS, getProjectBySlug, projectPath, projectSlug } from "@/data/project-pages";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

interface ProjectRouteProps {
    params: Promise<{ slug: string }>;
}

const MAX_DESCRIPTION_LENGTH = 155;

/** Cuts text at a word boundary so the meta description stays under the length Google shows. */
function truncate(text: string, max: number): string {
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export function generateStaticParams() {
    return CASE_STUDY_PROJECTS.map((project) => ({ slug: projectSlug(project.name) }));
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
    const project = getProjectBySlug((await params).slug);
    if (!project) return {};
    const title = `${project.name} case study | ${BRAND_NAME}`;
    const description = truncate(project.desc, MAX_DESCRIPTION_LENGTH);
    const url = pageUrl(projectPath(project));
    return {
        metadataBase: new URL(PORTFOLIO_URL),
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "article",
            url,
            title,
            description,
            siteName: BRAND_NAME,
            images: [{ url: project.image, alt: `Screenshot of the ${project.name} website` }],
        },
        twitter: { card: "summary_large_image", title, description, images: [project.image] },
    };
}

const H2 = "text-3xl md:text-4xl font-black text-black leading-[1.1] tracking-tight mb-6";

export default async function ProjectRoute({ params }: ProjectRouteProps) {
    const project = getProjectBySlug((await params).slug);
    if (!project) notFound();

    const path = projectPath(project);
    const slug = projectSlug(project.name);
    const hasLive = project.live !== "#";
    const hasCode = project.github !== "#";
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [breadcrumbJsonLd([{ name: "Projects", path: "/#projects" }, { name: project.name, path }])],
    };

    return (
        <main>
            <JsonLd data={jsonLd} />

            <header className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-12 pt-36 lg:px-20 lg:pt-44">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />
                <div className="relative mx-auto max-w-[1400px]">
                    <Link
                        href="/#projects"
                        className="mb-8 inline-flex min-h-11 items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-accent"
                    >
                        <ArrowLeft size={14} aria-hidden="true" /> All projects
                    </Link>
                    <SectionLabel tone="muted" className="mb-6">Case study</SectionLabel>
                    <h1 className="max-w-4xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                        {project.name}
                    </h1>
                </div>
            </header>

            <section className="bg-[#F8F7F2] px-6 pb-24 lg:px-20">
                <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1.4fr_1fr]">
                    <Reveal>
                        <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-gray-100 bg-white shadow-2xl shadow-black/10">
                            <Image
                                src={project.image}
                                alt={`Screenshot of the ${project.name} website`}
                                fill
                                sizes="(min-width: 1024px) 58vw, 100vw"
                                className="object-cover object-top"
                            />
                        </div>
                    </Reveal>

                    <div className="space-y-12">
                        <Reveal>
                            <h2 className={H2}>Overview</h2>
                            <p className="text-lg font-medium leading-relaxed text-gray-500">{project.desc}</p>
                        </Reveal>

                        {/* TODO(Olakanla): fill in `need` for this project in src/data/projects.ts to show what the client needed. */}
                        {project.need && (
                            <Reveal>
                                <h2 className={H2}>What the client needed</h2>
                                <p className="text-lg font-medium leading-relaxed text-gray-500">{project.need}</p>
                            </Reveal>
                        )}

                        {/* TODO(Olakanla): fill in `built` for this project in src/data/projects.ts. Until then the overview text is used. */}
                        <Reveal>
                            <h2 className={H2}>What we built</h2>
                            <p className="text-lg font-medium leading-relaxed text-gray-500">{project.built ?? project.desc}</p>
                        </Reveal>

                        {/* TODO(Olakanla): add real, measurable results in `result` in src/data/projects.ts. Nothing is shown until you do. */}
                        {project.result && project.result.trim() !== "" && (
                            <Reveal>
                                <h2 className={H2}>Result</h2>
                                <p className="border-l-2 border-accent pl-4 text-lg font-black leading-snug text-black">{project.result}</p>
                            </Reveal>
                        )}

                        <Reveal>
                            <h2 className={H2}>Stack</h2>
                            <ul className="flex flex-wrap gap-3">
                                {project.tech.map((tech) => (
                                    <li key={tech} className="rounded-sm bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        {(hasLive || hasCode) && (
                            <Reveal className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                                {hasLive && (
                                    <CtaLink href={project.live} location={`project_${slug}_live`} variant="onWhite" newTab className="w-full sm:w-auto">
                                        Visit the live site <ArrowUpRight size={16} strokeWidth={3} className="ml-2" aria-hidden="true" />
                                    </CtaLink>
                                )}
                                {hasCode && (
                                    <CtaLink href={project.github} location={`project_${slug}_code`} variant="ghost" newTab className="w-full sm:w-auto">
                                        <Github size={16} className="mr-2" aria-hidden="true" /> View the code
                                    </CtaLink>
                                )}
                            </Reveal>
                        )}
                    </div>
                </div>
            </section>

            <section className="pb-dark px-6 py-24 text-center text-white lg:px-20 lg:py-32">
                <Reveal className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight md:text-5xl">Want something like this?</h2>
                    <p className="mt-5 text-lg font-medium text-gray-400">Tell us what you need and we&apos;ll reply within 24 hours.</p>
                    <CtaLink href="/#contact" location={`project_${slug}_cta`} variant="onDark" large className="mt-10 w-full sm:w-auto">
                        Start a project
                    </CtaLink>
                </Reveal>
            </section>
        </main>
    );
}
