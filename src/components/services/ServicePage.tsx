import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import ProjectTile from "@/components/ProjectTile";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import Steps from "@/components/ui/Steps";
import { BALANCED_GRID, balancedSpan } from "@/components/ui/grid";
import { CARD, CONTAINER, DISPLAY, H3, LEAD } from "@/components/ui/layout";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";
import type { ServiceContent } from "@/content/services";
import { getProjectByName } from "@/data/project-pages";
import { WHATSAPP_URL } from "@/lib/playbook-config";
function whatsappLink(service: ServiceContent): string {
    const text = `Hi XcodeNexus, I'd like to talk about: ${service.title.toLowerCase()}.`;
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

/** Facts that hold for every build project, taken from the FAQ answers. */
const AT_A_GLANCE = [
    { label: "Timeline", value: "Weeks, not months" },
    { label: "Price", value: "Quoted once we agree the scope" },
    { label: "First reply", value: "Within 24 hours" },
] as const;

/** One service landing page: hero, audience, what is included, steps, projects, FAQ and a call to action. */
export default function ServicePage({ service }: { service: ServiceContent }) {
    const projects = service.projectNames.flatMap((name) => {
        const project = getProjectByName(name);
        return project ? [project] : [];
    });
    const whatsapp = whatsappLink(service);

    return (
        <>
            <header className="bg-paper px-6 pb-16 pt-32 md:pb-20 md:pt-40">
                <div className={`${CONTAINER} grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16`}>
                    <div className="lg:col-span-7">
                        <nav aria-label="Breadcrumb" className="mb-6">
                            <ol className="flex flex-wrap items-center gap-2 text-label text-muted">
                                <li>
                                    <Link href="/#services" className="inline-flex min-h-11 items-center hover:text-ink">Services</Link>
                                </li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-ink">Build</li>
                            </ol>
                        </nav>
                        <h1 className={DISPLAY}>{service.h1}</h1>
                        <p className={`mt-7 ${LEAD}`}>{service.intro}</p>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <CtaLink href={whatsapp} location={`service_${service.slug}_hero_whatsapp`} variant="onWhite" large newTab className="w-full sm:w-auto">
                                <WhatsAppIcon size={18} /> Chat on WhatsApp
                            </CtaLink>
                            <CtaLink href="/#contact" location={`service_${service.slug}_hero`} variant="ghost" large className="w-full sm:w-auto">
                                Use the contact form <ArrowUpRight size={18} aria-hidden="true" />
                            </CtaLink>
                        </div>
                    </div>

                    {/* At a glance: what is included and how the project runs */}
                    <aside aria-label="At a glance" className="rounded-2xl border border-line bg-surface p-7 md:p-8 lg:col-span-5 lg:mt-14">
                        <p className="mb-4 text-label text-muted">At a glance</p>
                        <p className="text-h3 text-ink">{service.promise}</p>
                        <ul className="mt-5 space-y-2.5 border-b border-line pb-6">
                            {service.includes.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-body">
                                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <dl className="mt-5 space-y-3">
                            {AT_A_GLANCE.map(({ label, value }) => (
                                <div key={label} className="flex items-baseline justify-between gap-4">
                                    <dt className="text-label text-muted">{label}</dt>
                                    <dd className="text-right text-[15px] font-medium text-ink">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </div>
            </header>

            <Section divided>
                <SectionHeader index={1} label="Audience" title="Who it's for" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {service.audience.map((item, idx) => (
                        <Reveal as="li" key={item} index={idx}>
                            <div className={CARD}>
                                <Check size={20} aria-hidden="true" className="mb-4 text-ink" />
                                <p className="leading-relaxed text-ink">{item}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section divided>
                <SectionHeader index={2} label="What's included" title="What you get" />
                <ul className={BALANCED_GRID}>
                    {service.included.map((item, idx) => (
                        <Reveal as="li" key={item.title} index={idx % 3} className={balancedSpan(idx, service.included.length)}>
                            <div className={CARD}>
                                <h3 className={H3}>{item.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{item.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section divided>
                <SectionHeader index={3} label="How it works" title="From idea to launch" />
                <Steps steps={HOW_IT_WORKS_STEPS} />
            </Section>

            {projects.length > 0 && (
                <Section divided>
                    <SectionHeader index={4} label="Selected work" title="Related projects" />
                    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project, idx) => (
                            <ProjectTile key={project.name} project={project} index={idx} />
                        ))}
                    </ul>
                </Section>
            )}

            <Section divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4">
                        <SectionHeader index={projects.length > 0 ? 5 : 4} label="FAQ" title="Questions, answered" className="" />
                    </div>
                    <div className="lg:col-span-8">
                        <Faq items={service.faqs} />
                    </div>
                </div>
            </Section>

            <FinalCta
                title="Ready to start your project?"
                text="Tell us what you need and we'll reply within 24 hours."
                primary={{ href: whatsapp, label: "Chat on WhatsApp", location: `service_${service.slug}_final_whatsapp`, newTab: true, whatsapp: true }}
                secondary={{ href: "/#contact", label: "Use the contact form", location: `service_${service.slug}_final` }}
            />
        </>
    );
}
