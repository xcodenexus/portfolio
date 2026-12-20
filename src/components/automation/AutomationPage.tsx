import { ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
    AUTOMATION_FAQS,
    AUTOMATION_H1,
    AUTOMATION_INTRO,
    AUTOMATION_OFFERS,
    AUTOMATION_PRICE_LABEL,
} from "@/content/automation";
import { WHATSAPP_URL } from "@/lib/playbook-config";
import AskAssistant from "./AskAssistant";
import OrderBotDemo from "./OrderBotDemo";
import WorkflowDemo from "./WorkflowDemo";

const H2 = "text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight";
const SECTION = "py-24 px-6 lg:px-20";
const CONTAINER = "max-w-[1400px] mx-auto";
const CALL_HREF = "#book";
const WHATSAPP_CALL = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like to book a free automation call.")}`;

function SectionHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <SectionLabel>{label}</SectionLabel>
            <h2 className={H2}>{title}</h2>
            {intro && <p className="mt-5 text-lg font-medium leading-relaxed text-gray-600">{intro}</p>}
        </Reveal>
    );
}

function DemoBadge({ children }: { children: React.ReactNode }) {
    return (
        <span className="mb-4 inline-block rounded-full bg-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white">
            {children}
        </span>
    );
}

/** The /automation landing page (the "Scale" pillar): offers, three labelled demos, FAQ, call to action. */
export default function AutomationPage() {
    return (
        <>
            <header className="relative overflow-hidden bg-[#F8F7F2] px-6 pb-20 pt-36 lg:px-20 lg:pt-44">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/10" />
                <div className={`${CONTAINER} relative`}>
                    <SectionLabel tone="muted" className="mb-8">Scale</SectionLabel>
                    <h1 className="max-w-4xl text-[2.5rem] font-black leading-[1.1] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                        {AUTOMATION_H1}
                    </h1>
                    <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-gray-600 md:text-lg">{AUTOMATION_INTRO}</p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                        <CtaLink href="#demos" location="automation_hero_demos" variant="onWhite" large className="w-full sm:w-auto">
                            Try the live demos <ArrowUpRight size={18} strokeWidth={3} className="ml-2" aria-hidden="true" />
                        </CtaLink>
                        <CtaLink href={CALL_HREF} location="automation_hero_call" variant="ghost" large className="w-full sm:w-auto">
                            Book a free automation call
                        </CtaLink>
                    </div>
                </div>
            </header>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="What we automate" title="Hand over the repeat work" intro={`Every offer is ${AUTOMATION_PRICE_LABEL.toLowerCase()}, because the work depends on your tools and your goals.`} />
                    {/* TODO(Olakanla): add "from ₦___" starting prices to any offer if you want them shown. */}
                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {AUTOMATION_OFFERS.map((offer, idx) => (
                            <Reveal as="li" key={offer.title} delay={(idx % 3) * 0.08} className="flex">
                                <div className="flex w-full flex-col rounded-sm border border-gray-100 bg-[#F8F7F2] p-8">
                                    <h3 className="text-2xl font-black tracking-tight text-black">{offer.title}</h3>
                                    <p className="mt-4 font-medium leading-relaxed text-gray-600">{offer.text}</p>
                                    <ul className="mt-6 space-y-2">
                                        {offer.examples.map((example) => (
                                            <li key={example} className="flex items-start gap-3 text-sm font-bold text-black">
                                                <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-strong" aria-hidden="true" />
                                                {example}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-auto pt-8 text-lg font-black tracking-tight text-black">{AUTOMATION_PRICE_LABEL}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section id="demos" className={`${SECTION} scroll-mt-20 bg-[#F8F7F2]`}>
                <div className={CONTAINER}>
                    <SectionHeader label="Live demos" title="See it working" intro="Three small demos. Each one is labelled, so you know what is real and what is simulated." />

                    <div className="space-y-20">
                        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                            <div className="lg:col-span-5">
                                <DemoBadge>Live AI demo</DemoBadge>
                                <h3 className="text-3xl font-black leading-tight tracking-tight text-black">Ask XcodeNexus</h3>
                                <p className="mt-4 font-medium leading-relaxed text-gray-600">
                                    A real AI assistant that answers from our own site content only. If it does not know, it says so and offers a person on WhatsApp. This is the
                                    kind of assistant we can set up for your business, trained on your information.
                                </p>
                            </div>
                            <div className="lg:col-span-7">
                                <AskAssistant />
                            </div>
                        </Reveal>

                        <Reveal>
                            <DemoBadge>Simulated demo</DemoBadge>
                            <h3 className="text-3xl font-black leading-tight tracking-tight text-black">WhatsApp order bot</h3>
                            <p className="mb-8 mt-4 max-w-2xl font-medium leading-relaxed text-gray-600">
                                Tap the quick replies to order from a fictional kitchen, and watch the alert the owner would get.
                            </p>
                            <OrderBotDemo />
                        </Reveal>

                        <Reveal>
                            <DemoBadge>Visual demo</DemoBadge>
                            <h3 className="text-3xl font-black leading-tight tracking-tight text-black">Enquiry to follow-up, automatically</h3>
                            <p className="mb-8 mt-4 max-w-2xl font-medium leading-relaxed text-gray-600">
                                Fill in the fake form and see each step a workflow would run, with a mock of what it produces.
                            </p>
                            <WorkflowDemo />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className={`${SECTION} bg-white`}>
                <div className={CONTAINER}>
                    <SectionHeader label="FAQ" title="Questions, answered" />
                    <div className="max-w-3xl">
                        <Faq items={AUTOMATION_FAQS} />
                    </div>
                </div>
            </section>

            <section id="book" className="pb-dark scroll-mt-20 px-6 py-24 text-center text-white lg:px-20 lg:py-32">
                <Reveal className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight md:text-5xl">Book a free automation call</h2>
                    <p className="mt-5 text-lg font-medium text-gray-300">
                        Tell us what takes up your time. We will tell you what can be automated, with what, and what it would cost.
                    </p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <CtaLink href={WHATSAPP_CALL} location="automation_final_whatsapp" variant="onDark" large newTab className="w-full sm:w-auto">
                            <WhatsAppIcon size={18} className="mr-2" /> Book on WhatsApp
                        </CtaLink>
                        <CtaLink
                            href="/#contact"
                            location="automation_final_form"
                            variant="ghost"
                            large
                            className="w-full !border-white/60 !text-white hover:!bg-white hover:!text-black sm:w-auto"
                        >
                            Use the contact form
                        </CtaLink>
                    </div>
                </Reveal>
            </section>
        </>
    );
}
