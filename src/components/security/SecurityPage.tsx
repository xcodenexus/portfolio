import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Steps from "@/components/ui/Steps";
import { BALANCED_GRID, balancedSpan } from "@/components/ui/grid";
import { CARD, CONTAINER, DISPLAY, H2, H3, LEAD, TAG } from "@/components/ui/layout";
import {
    PACKAGES,
    PRICING_NOTE,
    PROCESS_STEPS,
    REPORT_COVERAGE,
    REVIEW_DELIVERY,
    REVIEW_PRICE_TIERS,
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

const REQUEST_HREF = "/security#request";
const WHATSAPP_CHAT = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like a free quick security check of my website.")}`;

/** The /security landing page: hero, instant check, why now, packages, process, coverage, credentials, request form, FAQ, final call to action. */
export default function SecurityPage() {
    return (
        <>
            <header className="bg-paper px-6 pb-16 pt-32 md:pb-20 md:pt-40">
                <div className={CONTAINER}>
                    <p className="mb-6 text-label text-muted">Website security</p>
                    <h1 className={`max-w-5xl ${DISPLAY}`}>{SECURITY_H1}</h1>
                    <p className={`mt-7 ${LEAD}`}>{SECURITY_INTRO}</p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <CtaLink href={REQUEST_HREF} location="security_hero" variant="onWhite" large className="w-full sm:w-auto">
                            Get a free quick check <ArrowUpRight size={18} aria-hidden="true" />
                        </CtaLink>
                        <CtaLink href={SECURITY_SAMPLE_REPORT_PATH} location="security_hero_sample" variant="ghost" large className="w-full sm:w-auto">
                            See a sample report
                        </CtaLink>
                    </div>
                </div>
            </header>

            <Section ariaLabel="Check your website now" divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <SectionHeader
                            index={1}
                            label="Free instant check"
                            title="Check your website now"
                            lead="Paste your website address and get an A to F grade in seconds. It looks only at what any browser receives from your site, so it is safe and nothing is stored."
                            className=""
                        />
                    </div>
                    <Reveal className="lg:col-span-7 lg:pt-10">
                        <SecurityCheck />
                    </Reveal>
                </div>
            </Section>

            <Section divided>
                <SectionHeader index={2} label="Why now" title="Small sites get scanned too" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {WHY_NOW.map((point, idx) => (
                        <Reveal as="li" key={point.title} index={idx}>
                            <div className={CARD}>
                                <h3 className={H3}>{point.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{point.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
                {/* TODO(Olakanla): add 1-2 sourced facts here if you want them. */}
            </Section>

            <Section id="packages" divided>
                <SectionHeader
                    index={3}
                    label="Packages"
                    title="Start free, go deeper when you need to"
                    lead="Each step is optional. You can stop after the free quick check."
                />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {PACKAGES.map((pkg, idx) => {
                        const isRecommended = idx === 0;
                        return (
                            <Reveal as="li" key={pkg.name} index={idx}>
                                <div className={`${CARD} ${isRecommended ? "border-ink" : ""}`}>
                                    <div className={`mb-5 flex min-h-6 items-center ${pkg.badge ? "" : "max-md:hidden"}`}>
                                        {pkg.badge && <span className={TAG}>{pkg.badge}</span>}
                                    </div>
                                    <h3 className={H3}>{pkg.name}</h3>
                                    <p className="mt-3 leading-relaxed text-body">{pkg.summary}</p>
                                    <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                                        {pkg.includes.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5 text-[15px] text-body">
                                                <Check size={16} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto pt-8">
                                        <p className="font-mono text-base text-ink">{pkg.priceLabel}</p>
                                        {pkg.priceNote && <p className="mt-1.5 text-sm leading-relaxed text-muted">{pkg.priceNote}</p>}
                                    </div>
                                    <CtaLink
                                        href={REQUEST_HREF}
                                        location={`security_package_${idx + 1}`}
                                        variant={isRecommended ? "onWhite" : "ghost"}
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

                <Reveal className="mt-5 rounded-2xl border border-line bg-surface p-7 md:p-8">
                    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                        <h3 className={H3}>Security review: price by site size</h3>
                        <p className="text-sm text-muted">{REVIEW_DELIVERY}</p>
                    </div>
                    <dl className="mt-6 grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
                        {REVIEW_PRICE_TIERS.map((tier) => (
                            <div key={tier.site} className="py-4 md:px-6 md:first:pl-0 md:last:pr-0">
                                <dt className="text-[15px] text-body">{tier.site}</dt>
                                <dd className="mt-1.5">
                                    <span className="font-mono text-base text-ink">{tier.price}</span>
                                    {"detail" in tier && <span className="mt-1 block text-sm text-muted">{tier.detail}</span>}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
                <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-muted">{PRICING_NOTE}</p>
            </Section>

            <Section divided>
                <SectionHeader index={4} label="How it works" title="From request to a closed issue" />
                <Steps steps={PROCESS_STEPS} />
            </Section>

            <Section divided>
                <SectionHeader index={5} label="The report" title="What the report covers" />
                <ul className={BALANCED_GRID}>
                    {REPORT_COVERAGE.map((item, idx) => (
                        <Reveal as="li" key={item.title} index={idx % 4} className={balancedSpan(idx, REPORT_COVERAGE.length)}>
                            <div className={CARD}>
                                <h3 className={H3}>{item.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{item.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
                <p className="mt-8 text-body">
                    Want to see what a report looks like?{" "}
                    <Link href={SECURITY_SAMPLE_REPORT_PATH} className="font-medium text-ink underline underline-offset-4">
                        Read the sample report
                    </Link>
                    .
                </p>
            </Section>

            <Section divided>
                <SectionHeader index={6} label="Why XcodeNexus" title="We build sites, and we test them" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {WHY_ME.map((point, idx) => (
                        <Reveal as="li" key={point} index={idx}>
                            <div className={CARD}>
                                <Check size={20} aria-hidden="true" className="mb-4 text-ink" />
                                {/* TODO(Olakanla): add your TryHackMe profile link to the TryHackMe line. */}
                                <p className="leading-relaxed text-ink">{point}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section id="request" divided>
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                    <Reveal className="lg:col-span-5">
                        <SectionLabel index={7}>Free quick check</SectionLabel>
                        <h2 className={H2}>Request your free quick check</h2>
                        <p className={`mt-5 ${LEAD}`}>
                            Send us your website address. We look only at what any visitor can see and send you a 1-page summary. We do not
                            need a password and we do not test anything intrusive.
                        </p>
                        <p className="mt-5 leading-relaxed text-body">
                            Before we send anything, we will ask you to prove you own the site, so reports only go to the right person.
                        </p>
                    </Reveal>
                    <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
                        <RequestForm />
                    </Reveal>
                </div>
            </Section>

            <Section divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4">
                        <SectionHeader index={8} label="FAQ" title="Questions, answered" className="" />
                    </div>
                    <div className="lg:col-span-8">
                        <Faq items={SECURITY_FAQS} />
                    </div>
                </div>
            </Section>

            <FinalCta
                title="Find the weak spots before someone else does"
                text="The quick check is free and takes nothing from you but your website address."
                primary={{ href: REQUEST_HREF, label: "Get a free quick check", location: "security_final" }}
                secondary={{ href: WHATSAPP_CHAT, label: "WhatsApp us", location: "security_final_whatsapp", newTab: true, whatsapp: true }}
            />
        </>
    );
}
