import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, MessageCircle, Receipt } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { HOW_IT_WORKS_STEPS } from "@/content/how-it-works";
import type { ServiceContent } from "@/content/services";
import { getProjectByName, projectPath } from "@/data/project-pages";
import { WHATSAPP_URL } from "@/lib/playbook-config";

const H2 = "text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight";
const SECTION = "py-24 px-6 lg:px-20";
const CONTAINER = "max-w-[1400px] mx-auto";
const CARD = "bg-white p-8 rounded-sm border border-gray-100";

function whatsappLink(service: ServiceContent): string {
    const text = `Hi XcodeNexus, I'd like to talk about: ${service.title.toLowerCase()}.`;
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

/** Facts that hold for every build project, taken from the FAQ answers. */
const AT_A_GLANCE = [
    { Icon: Clock, label: "Timeline", value: "Weeks, not months" },
    { Icon: Receipt, label: "Price", value: "Quoted once we agree the scope" },
    { Icon: MessageCircle, label: "First reply", value: "Within 24 hours" },
] as const;

function SectionHeader({ label, title }: { label: string; title: string }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <SectionLabel>{label}</SectionLabel>
            <h2 className={H2}>{title}</h2>
        </Reveal>
    );
}

/** One service landing page: hero, audience, what is included, steps, projects, FAQ and a call to action. */
export default function ServicePage({ service }: { service: ServiceContent }) {
    const projects = service.projectNames.flatMap((name) => {
        const project = getProjectByName(name);
        return project ? [project] : [];
    });
    const whatsapp = whatsappLink(service);

    return (
        <>
            <header className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-20 pt-36 lg:px-20 lg:pt-44">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />
                <div className={`${CONTAINER} relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16`}>
                  <div className="lg:col-span-7">
                    <nav aria-label="Breadcrumb" className="mb-8">
                        <ol className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-600">
                            <li>
                                <Link href="/#services" className="inline-flex min-h-11 items-center hover:text-accent-strong">Services</Link>
                            </li>
                            <li aria-hidden="true" className="text-accent">✱</li>
                            <li aria-current="page" className="text-black">Build</li>
                        </ol>
                    </nav>
                    <h1 className="max-w-4xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl">
                        {service.h1}
                    </h1>
                    <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-gray-600 md:text-lg">{service.intro}</p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                        <CtaLink href="/#contact" location={`service_${service.slug}_hero`} variant="onWhite" large className="w-full sm:w-auto">
                            Start a project <ArrowUpRight size={18} strokeWidth={3} className="ml-2" aria-hidden="true" />
                        </CtaLink>
                        <CtaLink href={whatsapp} location={`service_${service.slug}_hero_whatsapp`} variant="ghost" large newTab className="w-full sm:w-auto">
                            <WhatsAppIcon size={18} className="mr-2" /> WhatsApp us
                        </CtaLink>
                    </div>
                  </div>

                  {/* At a glance: what is included and how the project runs */}
                  <aside aria-label="At a glance" className="rounded-sm border border-gray-100 bg-white p-8 shadow-xl shadow-black/5 lg:col-span-5 lg:p-10">
                      <p className="mb-5 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">At a glance</p>
                      <p className="mb-6 text-2xl font-black tracking-tight text-black">{service.promise}</p>
                      <ul className="space-y-3 border-b border-gray-100 pb-6">
                          {service.includes.map((item) => (
                              <li key={item} className="flex items-start gap-3 font-bold text-black">
                                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
                                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                                  </span>
                                  {item}
                              </li>
                          ))}
                      </ul>
                      <ul className="mt-6 space-y-4">
                          {AT_A_GLANCE.map(({ Icon, label, value }) => (
                              <li key={label} className="flex items-center gap-4">
                                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F8F7F2] text-accent">
                                      <Icon size={18} aria-hidden="true" />
                                  </span>
                                  <p>
                                      <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">{label}</span>
                                      <span className="block font-bold text-black">{value}</span>
                                  </p>
                              </li>
                          ))}
                      </ul>
                  </aside>
                </div>
            </header>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="Audience" title="Who it's for" />
                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {service.audience.map((item, idx) => (
                            <Reveal as="li" key={item} delay={idx * 0.08} className="flex gap-4 rounded-sm border border-gray-100 bg-[#F8F7F2] p-6">
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
                                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                                </span>
                                <span className="font-medium leading-relaxed text-black">{item}</span>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section className={`${SECTION} bg-[#F8F7F2]`}>
                <div className={CONTAINER}>
                    <SectionHeader label="What's included" title="What you get" />
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {service.included.map((item, idx) => (
                            <Reveal as="li" key={item.title} delay={(idx % 3) * 0.08} className={CARD}>
                                <h3 className="mb-3 text-xl font-black tracking-tight text-black">{item.title}</h3>
                                <p className="font-medium leading-relaxed text-gray-500">{item.text}</p>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="How it works" title="From idea to launch" />
                    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {HOW_IT_WORKS_STEPS.map((step, idx) => (
                            <Reveal as="li" key={step.title} delay={idx * 0.08} className="rounded-sm border border-gray-100 bg-[#F8F7F2] p-8">
                                <span className="text-5xl font-black leading-none tracking-tighter text-accent-large">{idx + 1}</span>
                                <h3 className="mb-2 mt-5 text-lg font-black leading-snug tracking-tight text-black">{step.title}</h3>
                                <p className="font-medium leading-relaxed text-gray-500">{step.desc}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {projects.length > 0 && (
                <section className={`${SECTION} bg-[#F8F7F2]`}>
                    <div className={CONTAINER}>
                        <SectionHeader label="Selected work" title="Related projects" />
                        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {projects.map((project, idx) => (
                                <Reveal
                                    as="li"
                                    key={project.name}
                                    delay={idx * 0.1}
                                    className="group relative flex flex-col overflow-hidden rounded-sm border border-gray-100 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                >
                                    <div className="relative aspect-video overflow-hidden">
                                        <Image
                                            src={project.image}
                                            alt={`Screenshot of the ${project.name} website`}
                                            fill
                                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:group-hover:scale-100"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col p-8">
                                        <h3 className="mb-3 text-2xl font-black tracking-tight text-black">{project.name}</h3>
                                        <p className="mb-6 line-clamp-3 flex-1 font-medium leading-relaxed text-gray-500">{project.desc}</p>
                                        <Link
                                            href={projectPath(project)}
                                            className="inline-flex min-h-11 items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] after:absolute after:inset-0"
                                        >
                                            View project<span className="sr-only">: {project.name}</span>
                                            <ArrowRight size={16} className="text-accent" aria-hidden />
                                        </Link>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="FAQ" title="Questions, answered" />
                    <div className="max-w-3xl">
                        <Faq items={service.faqs} />
                    </div>
                </div>
            </section>

            <section className="pb-dark px-6 py-24 text-center text-white lg:px-20 lg:py-32">
                <Reveal className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight md:text-5xl">Ready to start your project?</h2>
                    <p className="mt-5 text-lg font-medium text-gray-400">Tell us what you need and we&apos;ll reply within 24 hours.</p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <CtaLink href="/#contact" location={`service_${service.slug}_final`} variant="onDark" large className="w-full sm:w-auto">
                            Start a project
                        </CtaLink>
                        <CtaLink
                            href={whatsapp}
                            location={`service_${service.slug}_final_whatsapp`}
                            variant="ghost"
                            large
                            newTab
                            className="w-full !border-white/60 !text-white hover:!bg-white hover:!text-black sm:w-auto"
                        >
                            <WhatsAppIcon size={18} className="mr-2" /> WhatsApp us
                        </CtaLink>
                    </div>
                </Reveal>
            </section>
        </>
    );
}
