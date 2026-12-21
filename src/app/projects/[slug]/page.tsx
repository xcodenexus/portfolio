import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CtaLink from "@/components/playbook/CtaLink";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { CONTAINER, DISPLAY, TAG } from "@/components/ui/layout";
import { CASE_STUDY_PROJECTS, getProjectBySlug, projectPath, projectSlug } from "@/data/project-pages";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";
import { whatsappLink } from "@/lib/site";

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

const H2_SMALL = "mb-4 text-[1.625rem] font-medium leading-tight tracking-tight text-ink";
const PROSE = "text-lg leading-relaxed text-body";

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

    // Only show "What we built" when it says something the overview does not.
    const built = project.built?.trim();
    const showBuilt = Boolean(built && built !== project.desc.trim());

    return (
        <main>
            <JsonLd data={jsonLd} />

            <header className="bg-paper px-6 pb-12 pt-32 md:pt-40">
                <div className={CONTAINER}>
                    <Link href="/#projects" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink">
                        <ArrowLeft size={14} aria-hidden="true" /> All projects
                    </Link>
                    <p className="mb-5 text-label text-muted">Case study</p>
                    <h1 className={`max-w-4xl ${DISPLAY}`}>{project.name}</h1>
                </div>
            </header>

            <section className="bg-paper px-6 pb-24 md:pb-32">
                <div className={CONTAINER}>
                    <Reveal>
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface">
                            <Image
                                src={project.image}
                                alt={`Screenshot of the ${project.name} website`}
                                fill
                                
                                sizes="(min-width: 1200px) 1152px, 100vw"
                                className="object-cover object-top"
                            />
                        </div>
                    </Reveal>

                    <div className="mt-14 grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
                        {/* Meta: stack and links. TODO(Olakanla): add client type and year to src/data/projects.ts if you want them shown here. */}
                        <Reveal as="section" className="lg:col-span-4">
                            <h2 className="mb-3 text-label text-muted">Stack</h2>
                            <ul className="flex flex-wrap gap-1.5">
                                {project.tech.map((tech) => (
                                    <li key={tech} className={TAG}>
                                        {tech}
                                    </li>
                                ))}
                            </ul>

                            {(hasLive || hasCode) && (
                                <div className="mt-8 flex flex-col gap-3">
                                    {hasLive && (
                                        <CtaLink href={project.live} location={`project_${slug}_live`} variant="onWhite" newTab className="w-full">
                                            Visit the live site <ArrowUpRight size={16} aria-hidden="true" />
                                        </CtaLink>
                                    )}
                                    {hasCode && (
                                        <CtaLink href={project.github} location={`project_${slug}_code`} variant="ghost" newTab className="w-full">
                                            <Github size={16} aria-hidden="true" /> View the code
                                        </CtaLink>
                                    )}
                                </div>
                            )}
                        </Reveal>

                        <div className="space-y-12 lg:col-span-8">
                            <Reveal as="section">
                                <h2 className={H2_SMALL}>Overview</h2>
                                <p className={PROSE}>{project.desc}</p>
                            </Reveal>

                            {/* TODO(Olakanla): fill in `need` for this project in src/data/projects.ts to show what the client needed. */}
                            {project.need && (
                                <Reveal as="section">
                                    <h2 className={H2_SMALL}>What the client needed</h2>
                                    <p className={PROSE}>{project.need}</p>
                                </Reveal>
                            )}

                            {/* TODO(Olakanla): fill in `built` for this project in src/data/projects.ts. Until then only the overview is shown. */}
                            {showBuilt && (
                                <Reveal as="section">
                                    <h2 className={H2_SMALL}>What we built</h2>
                                    <p className={PROSE}>{built}</p>
                                </Reveal>
                            )}

                            {/* TODO(Olakanla): add real, measurable results in `result` in src/data/projects.ts. Nothing is shown until you do. */}
                            {project.result && project.result.trim() !== "" && (
                                <Reveal as="section">
                                    <h2 className={H2_SMALL}>Result</h2>
                                    <p className="border-l border-line-strong pl-4 text-lg font-medium leading-snug text-ink">{project.result}</p>
                                </Reveal>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <FinalCta
                title="Want something like this?"
                text="Tell us what you need and we'll reply within 24 hours."
                primary={{ href: whatsappLink("Hi XcodeNexus, I'd like something like this."), label: "Chat on WhatsApp", location: `project_${slug}_cta_whatsapp`, newTab: true, whatsapp: true }}
                secondary={{ href: "/#contact", label: "Use the contact form", location: `project_${slug}_cta` }}
            />
        </main>
    );
}
