import { ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import FinalCta from "@/components/ui/FinalCta";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { BALANCED_GRID, balancedSpan } from "@/components/ui/grid";
import { CARD, CONTAINER, DISPLAY, H3, LEAD, TAG } from "@/components/ui/layout";
import {
    AUTOMATION_FAQS,
    AUTOMATION_H1,
    AUTOMATION_INTRO,
    AUTOMATION_OFFERS,
    AUTOMATION_PRICE_LABEL,
} from "@/content/automation";
import { WHATSAPP_URL } from "@/lib/playbook-config";
import AskAssistant from "./AskAssistant";
import SampleConversation from "./SampleConversation";
import OrderBotDemo from "./OrderBotDemo";
import WorkflowDemo from "./WorkflowDemo";

const CALL_HREF = "#book";
const WHATSAPP_CALL = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like to book a free automation call.")}`;

function DemoBadge({ children }: { children: React.ReactNode }) {
    return <span className={`mb-4 ${TAG}`}>{children}</span>;
}

function DemoIntro({ badge, title, children }: { badge: string; title: string; children: React.ReactNode }) {
    return (
        <>
            <DemoBadge>{badge}</DemoBadge>
            <h3 className="text-[1.625rem] font-medium leading-tight tracking-tight text-ink">{title}</h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-body">{children}</p>
        </>
    );
}

interface AutomationPageProps {
    /** True only when an AI provider is configured on the server (AI_API_KEY and AI_BASE_URL). */
    aiEnabled: boolean;
}

/** The /automation landing page (the "Scale" pillar): offers, three labelled demos, FAQ, call to action. */
export default function AutomationPage({ aiEnabled }: AutomationPageProps) {
    return (
        <>
            <header className="bg-paper px-6 pb-16 pt-32 md:pb-20 md:pt-40">
                <div className={CONTAINER}>
                    <p className="mb-6 text-label text-muted">Scale</p>
                    <h1 className={`max-w-5xl ${DISPLAY}`}>{AUTOMATION_H1}</h1>
                    <p className={`mt-7 ${LEAD}`}>{AUTOMATION_INTRO}</p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <CtaLink href="#demos" location="automation_hero_demos" variant="onWhite" large className="w-full sm:w-auto">
                            {aiEnabled ? "Try the live demos" : "Try the demos"} <ArrowUpRight size={18} aria-hidden="true" />
                        </CtaLink>
                        <CtaLink href={CALL_HREF} location="automation_hero_call" variant="ghost" large className="w-full sm:w-auto">
                            Book a free automation call
                        </CtaLink>
                    </div>
                </div>
            </header>

            <Section divided>
                <SectionHeader
                    index={1}
                    label="What we automate"
                    title="Hand over the repeat work"
                    lead={`Every offer is ${AUTOMATION_PRICE_LABEL.toLowerCase()}, because the work depends on your tools and your goals.`}
                />
                {/* TODO(Olakanla): add "from ₦___" starting prices to any offer if you want them shown. */}
                <ul className={BALANCED_GRID}>
                    {AUTOMATION_OFFERS.map((offer, idx) => (
                        <Reveal as="li" key={offer.title} index={idx % 3} className={balancedSpan(idx, AUTOMATION_OFFERS.length)}>
                            <div className={CARD}>
                                <h3 className={H3}>{offer.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{offer.text}</p>
                                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                                    {offer.examples.map((example) => (
                                        <li key={example} className="flex items-start gap-2.5 text-[15px] text-body">
                                            <Check size={16} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                                            {example}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-auto pt-8 font-mono text-sm text-muted">{AUTOMATION_PRICE_LABEL}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section id="demos" divided>
                <SectionHeader
                    index={2}
                    label="Demos"
                    title="See it working"
                    lead="Three small demos. Each one is labelled, so you know what is real and what is simulated."
                />

                <div className="space-y-20 md:space-y-24">
                    <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-5">
                            {aiEnabled ? (
                                <DemoIntro badge="Live AI demo" title="Ask XcodeNexus">
                                    A real AI assistant that answers from our own site content only. If it does not know, it says so and offers a person on
                                    WhatsApp. This is the kind of assistant we can set up for your business, trained on your information.
                                </DemoIntro>
                            ) : (
                                <DemoIntro badge="Sample conversation" title="Ask XcodeNexus">
                                    An example of the kind of assistant we set up for businesses: it answers from your own information, and hands over to
                                    a person on WhatsApp when it is not sure.
                                </DemoIntro>
                            )}
                        </div>
                        <div className="lg:col-span-7">{aiEnabled ? <AskAssistant /> : <SampleConversation />}</div>
                    </Reveal>

                    <Reveal className="border-t border-line pt-16 md:pt-20">
                        <DemoIntro badge="Simulated demo" title="WhatsApp order bot">
                            Tap the quick replies to order from a fictional kitchen, and watch the alert the owner would get.
                        </DemoIntro>
                        <div className="mt-8">
                            <OrderBotDemo />
                        </div>
                    </Reveal>

                    <Reveal className="border-t border-line pt-16 md:pt-20">
                        <DemoIntro badge="Visual demo" title="Enquiry to follow-up, automatically">
                            Fill in the fake form and see each step a workflow would run, with a mock of what it produces.
                        </DemoIntro>
                        <div className="mt-8">
                            <WorkflowDemo />
                        </div>
                    </Reveal>
                </div>
            </Section>

            <Section divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4">
                        <SectionHeader index={3} label="FAQ" title="Questions, answered" className="" />
                    </div>
                    <div className="lg:col-span-8">
                        <Faq items={AUTOMATION_FAQS} />
                    </div>
                </div>
            </Section>

            <FinalCta
                id="book"
                title="Book a free automation call"
                text="Tell us what takes up your time. We will tell you what can be automated, with what, and what it would cost."
                primary={{ href: WHATSAPP_CALL, label: "Book on WhatsApp", location: "automation_final_whatsapp", newTab: true, whatsapp: true }}
                secondary={{ href: "/#contact", label: "Use the contact form", location: "automation_final_form" }}
            />
        </>
    );
}
