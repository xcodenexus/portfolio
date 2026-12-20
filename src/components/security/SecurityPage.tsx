import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
    PACKAGES,
    PROCESS_STEPS,
    REPORT_COVERAGE,
    SECURITY_FAQS,
    SECURITY_H1,
    SECURITY_INTRO,
    SECURITY_SAMPLE_REPORT_PATH,
    WHY_ME,
    WHY_NOW,
} from "@/content/security";
import { WHATSAPP_URL } from "@/lib/playbook-config";
import RequestForm from "./RequestForm";
import SecurityCheck from "./SecurityCheck";

const H2 = "text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight";
const SECTION = "py-24 px-6 lg:px-20";
const CONTAINER = "max-w-[1400px] mx-auto";
const REQUEST_HREF = "/security#request";
const WHATSAPP_CHAT = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like a free quick security check of my website.")}`;

function SectionHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <SectionLabel>{label}</SectionLabel>
            <h2 className={H2}>{title}</h2>
            {intro && <p className="mt-5 text-lg font-medium leading-relaxed text-gray-600">{intro}</p>}
        </Reveal>
    );
}

/** The /security landing page: hero, why now, packages, process, coverage, credentials, request form, FAQ, final call to action. */
export default function SecurityPage() {
    return (
        <>
            <header className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-20 pt-36 lg:px-20 lg:pt-44">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />
                <div className={`${CONTAINER} relative`}>
                    <SectionLabel tone="muted" className="mb-8">Website security</SectionLabel>
                    <h1 className="max-w-4xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                        {SECURITY_H1}
                    </h1>
                    <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-gray-600 md:text-lg">{SECURITY_INTRO}</p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                        <CtaLink href={REQUEST_HREF} location="security_hero" variant="onWhite" large className="w-full sm:w-auto">
                            Get a free quick check <ArrowUpRight size={18} strokeWidth={3} className="ml-2" aria-hidden="true" />
                        </CtaLink>
                        <CtaLink href={SECURITY_SAMPLE_REPORT_PATH} location="security_hero_sample" variant="ghost" large className="w-full sm:w-auto">
                            See a sample report
                        </CtaLink>
                    </div>
                </div>
            </header>

            <section aria-labelledby="instant-check" className="bg-white px-6 pb-0 pt-24 lg:px-20">
                <div className="mx-auto max-w-3xl">
                    <Reveal>
                        <SectionLabel>Free instant check</SectionLabel>
                        <h2 id="instant-check" className={H2}>Check your website now</h2>
                        <p className="mb-8 mt-5 text-lg font-medium leading-relaxed text-gray-600">
                            Paste your website address and get an A to F grade in seconds. It looks only at what any browser receives from
                            your site, so it is safe and nothing is stored.
                        </p>
                        <SecurityCheck />
                    </Reveal>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="Why now" title="Small sites get scanned too" />
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {WHY_NOW.map((point, idx) => (
                            <Reveal as="li" key={point.title} delay={idx * 0.08} className="rounded-sm border border-gray-100 bg-[#F8F7F2] p-8">
                                <h3 className="mb-3 text-xl font-black tracking-tight text-black">{point.title}</h3>
                                <p className="font-medium leading-relaxed text-gray-600">{point.text}</p>
                            </Reveal>
                        ))}
                    </ul>
                    {/* TODO(Olakanla): add 1-2 sourced facts here if you want them. */}
                </div>
            </section>

            <section id="packages" className={`${SECTION} bg-[#F8F7F2]`}>
                <div className={CONTAINER}>
                    <SectionHeader
                        label="Packages"
                        title="Start free, go deeper when you need to"
                        intro="Each step is optional. You can stop after the free quick check."
                    />
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {PACKAGES.map((pkg, idx) => {
                            const isFree = idx === 0;
                            return (
                                <Reveal as="li" key={pkg.name} delay={(idx % 4) * 0.08} className="flex">
                                    <div
                                        className={`flex w-full flex-col rounded-sm border bg-white p-8 ${
                                            isFree ? "border-accent shadow-xl shadow-accent/10" : "border-gray-100"
                                        }`}
                                    >
                                        {pkg.badge && (
                                            <span className="mb-4 w-fit rounded-full bg-[#F8F7F2] px-4 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">
                                                {pkg.badge}
                                            </span>
                                        )}
                                        <h3 className="text-2xl font-black tracking-tight text-black">{pkg.name}</h3>
                                        <p className="mt-4 font-medium leading-relaxed text-gray-600">{pkg.summary}</p>
                                        <ul className="mt-6 space-y-2">
                                            {pkg.includes.map((item) => (
                                                <li key={item} className="flex items-start gap-3 text-sm font-bold text-black">
                                                    <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-strong" aria-hidden="true" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <p className="mt-auto pt-8 text-xl font-black tracking-tight text-black">{pkg.priceLabel}</p>
                                        <CtaLink
                                            href={REQUEST_HREF}
                                            location={`security_package_${idx + 1}`}
                                            variant={isFree ? "onWhite" : "ghost"}
                                            compact
                                            className="mt-4 w-full"
                                        >
                                            {pkg.cta}
                                        </CtaLink>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="How it works" title="From request to a closed issue" />
                    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
                        {PROCESS_STEPS.map((step, idx) => (
                            <Reveal as="li" key={step.title} delay={idx * 0.08} className="rounded-sm border border-gray-100 bg-[#F8F7F2] p-8">
                                <span className="text-5xl font-black leading-none tracking-tighter text-accent-large">{idx + 1}</span>
                                <h3 className="mb-2 mt-5 text-lg font-black leading-snug tracking-tight text-black">{step.title}</h3>
                                <p className="font-medium leading-relaxed text-gray-600">{step.desc}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            <section className={`${SECTION} bg-[#F8F7F2]`}>
                <div className={CONTAINER}>
                    <SectionHeader label="The report" title="What the report covers" />
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {REPORT_COVERAGE.map((item, idx) => (
                            <Reveal as="li" key={item.title} delay={(idx % 3) * 0.08} className="rounded-sm border border-gray-100 bg-white p-8">
                                <h3 className="mb-3 text-xl font-black tracking-tight text-black">{item.title}</h3>
                                <p className="font-medium leading-relaxed text-gray-600">{item.text}</p>
                            </Reveal>
                        ))}
                    </ul>
                    <p className="mt-8 font-medium text-gray-600">
                        Want to see what a report looks like?{" "}
                        <Link href={SECURITY_SAMPLE_REPORT_PATH} className="font-black text-black underline underline-offset-4 hover:text-accent-strong">
                            Read the sample report
                        </Link>
                        .
                    </p>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="Why XcodeNexus" title="We build sites, and we test them" />
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {WHY_ME.map((point, idx) => (
                            <Reveal as="li" key={point} delay={idx * 0.08} className="flex gap-4 rounded-sm border border-gray-100 bg-[#F8F7F2] p-8">
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
                                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                                </span>
                                {/* TODO(Olakanla): add your TryHackMe profile link to the TryHackMe line. */}
                                <span className="font-medium leading-relaxed text-black">{point}</span>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section id="request" className={`${SECTION} scroll-mt-20 bg-[#F8F7F2]`}>
                <div className={`${CONTAINER} grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20`}>
                    <Reveal className="lg:col-span-5">
                        <SectionLabel>Free quick check</SectionLabel>
                        <h2 className={H2}>Request your free quick check</h2>
                        <p className="mt-5 text-lg font-medium leading-relaxed text-gray-600">
                            Send us your website address. We look only at what any visitor can see and send you a 1-page summary. We do not
                            need a password and we do not test anything intrusive.
                        </p>
                        <p className="mt-5 font-medium leading-relaxed text-gray-600">
                            Before we send anything, we will ask you to prove you own the site, so reports only go to the right person.
                        </p>
                    </Reveal>
                    <Reveal className="rounded-sm bg-white p-6 sm:p-10 lg:col-span-7">
                        <RequestForm />
                    </Reveal>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="FAQ" title="Questions, answered" />
                    <div className="max-w-3xl">
                        <Faq items={SECURITY_FAQS} />
                    </div>
                </div>
            </section>

            <section className="pb-dark px-6 py-24 text-center text-white lg:px-20 lg:py-32">
                <Reveal className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight md:text-5xl">Find the weak spots before someone else does</h2>
                    <p className="mt-5 text-lg font-medium text-gray-300">The quick check is free and takes nothing from you but your website address.</p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <CtaLink href={REQUEST_HREF} location="security_final" variant="onDark" large className="w-full sm:w-auto">
                            Get a free quick check
                        </CtaLink>
                        <CtaLink
                            href={WHATSAPP_CHAT}
                            location="security_final_whatsapp"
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
