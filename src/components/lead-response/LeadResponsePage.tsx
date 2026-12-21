import { ArrowDown, Check, Play, X } from "lucide-react";
import AskAssistant from "@/components/automation/AskAssistant";
import OrderBotDemo from "@/components/automation/OrderBotDemo";
import SampleConversation from "@/components/automation/SampleConversation";
import WorkflowDemo from "@/components/automation/WorkflowDemo";
import Faq from "@/components/playbook/Faq";
import CtaLink from "@/components/playbook/CtaLink";
import WatchDemo from "@/components/lead-response/WatchDemo";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import FinalCta from "@/components/ui/FinalCta";
import { buttonClass } from "@/components/ui/button-styles";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import Steps from "@/components/ui/Steps";
import { BALANCED_GRID, balancedSpan } from "@/components/ui/grid";
import { CARD, CONTAINER, DISPLAY, H3, LEAD, TAG } from "@/components/ui/layout";
import {
    LEAD_RESPONSE_FAQS,
    LEAD_RESPONSE_FEATURES,
    LEAD_RESPONSE_H1,
    LEAD_RESPONSE_SUBHEAD,
    PLANS_HEADLINE,
    PLANS_PUBLISHED,
    PLANS_SUBHEAD,
    SETUP_STEPS,
    SLOW_REPLY,
    WHAT_IT_IS_NOT,
    WHAT_YOU_GET,
    WHO_IT_IS_FOR,
} from "@/content/lead-response";
import { START_PROJECT_LINK, whatsappLink } from "@/lib/site";
import type { PlanCurrency } from "@/lib/visitor-currency";
import PlansTable from "./PlansTable";
import SlowReplyCalculator from "./SlowReplyCalculator";

const WHATSAPP_QUOTE = whatsappLink("Hi XcodeNexus, I'd like a quote for the AI Lead Response System.");

function DemoIntro({ badge, title, children }: { badge: string; title: string; children: React.ReactNode }) {
    return (
        <>
            <span className={`mb-4 ${TAG}`}>{badge}</span>
            <h3 className="text-[1.625rem] font-medium leading-tight tracking-tight text-ink">{title}</h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-body">{children}</p>
        </>
    );
}

interface LeadResponsePageProps {
    /** True only when an AI provider is configured on the server (AI_API_KEY and AI_BASE_URL). */
    aiEnabled: boolean;
    /** Which currency the (unpublished) plans would show this visitor. */
    currency: PlanCurrency;
}

/** /lead-response: the offer, the cost of slow replies, what is included, demos, setup, fit, FAQ and a WhatsApp call to action. */
export default function LeadResponsePage({ aiEnabled, currency }: LeadResponsePageProps) {
    let sectionIndex = 0;
    const next = () => ++sectionIndex;

    return (
        <>
            <header className="bg-paper px-6 pb-16 pt-32 md:pb-20 md:pt-40">
                <div className={CONTAINER}>
                    <p className="mb-6 text-label text-muted">Start here</p>
                    <h1 className={`max-w-4xl ${DISPLAY}`}>{LEAD_RESPONSE_H1}</h1>
                    <p className={`mt-7 ${LEAD}`}>{LEAD_RESPONSE_SUBHEAD}</p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <CtaLink href={WHATSAPP_QUOTE} location="lead_response_hero_whatsapp" variant="onWhite" large newTab className="w-full sm:w-auto">
                            <WhatsAppIcon size={18} /> Get a quote on WhatsApp
                        </CtaLink>
                        <WatchDemo location="lead_response_hero" showPageLink={false} className={`${buttonClass("secondary", "lg")} w-full sm:w-auto`}>
                            <Play size={18} aria-hidden="true" /> Watch the demo
                        </WatchDemo>
                        <CtaLink href="#demos" location="lead_response_hero_demos" variant="ghost" large className="w-full sm:w-auto">
                            Try the demos <ArrowDown size={18} aria-hidden="true" />
                        </CtaLink>
                    </div>
                </div>
            </header>

            <Section divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <SectionHeader index={next()} label="Why it matters" title={SLOW_REPLY.title} className="mb-6" />
                        <p className="text-lead">{SLOW_REPLY.text}</p>
                    </div>
                    <Reveal className="lg:col-span-7">
                        <SlowReplyCalculator />
                    </Reveal>
                </div>
            </Section>

            <Section divided>
                <SectionHeader index={next()} label="Included" title="What you get" />
                <ul className={BALANCED_GRID}>
                    {WHAT_YOU_GET.map((item, idx) => (
                        <Reveal as="li" key={item} index={idx % 3} className={balancedSpan(idx, WHAT_YOU_GET.length)}>
                            <div className={`${CARD} gap-4`}>
                                <Check size={20} aria-hidden="true" className="text-ink" />
                                <p className="leading-relaxed text-ink">{item}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section divided>
                <SectionHeader
                    index={next()}
                    label="Built in"
                    title="Chatbots and automation, as part of one system"
                    lead="These are features of the Lead Response System, not separate services. We switch on the ones your business needs."
                />
                <ul className={BALANCED_GRID}>
                    {LEAD_RESPONSE_FEATURES.map((feature, idx) => (
                        <Reveal as="li" key={feature.title} index={idx % 3} className={balancedSpan(idx, LEAD_RESPONSE_FEATURES.length)}>
                            <div className={CARD}>
                                <h3 className={H3}>{feature.title}</h3>
                                <p className="mt-3 leading-relaxed text-body">{feature.text}</p>
                                <ul className="mt-auto space-y-2.5 border-t border-line pt-5">
                                    {feature.examples.map((example) => (
                                        <li key={example} className="flex items-start gap-2.5 text-[15px] text-body">
                                            <Check size={16} className="mt-1 shrink-0 text-ink" aria-hidden="true" />
                                            {example}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </Section>

            <Section id="demos" divided>
                <SectionHeader
                    index={next()}
                    label="Demos"
                    title="See the parts working"
                    lead="Three small demos. Each one is labelled, so you know what is real and what is simulated."
                />
                <div className="space-y-20 md:space-y-24">
                    <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-5">
                            {aiEnabled ? (
                                <DemoIntro badge="Live AI demo" title="Ask XcodeNexus">
                                    A real AI assistant that answers from our own site content only. If it does not know, it says so and offers a person on
                                    WhatsApp. This is the kind of first reply we set up for your business, trained on your information.
                                </DemoIntro>
                            ) : (
                                <DemoIntro badge="Sample conversation" title="Ask XcodeNexus">
                                    An example of the first reply we set up for businesses: it answers from your own information, and hands over to a person
                                    on WhatsApp when it is not sure.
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
                            Fill in the fake form and see each step the system would run, with a mock of what it produces.
                        </DemoIntro>
                        <div className="mt-8">
                            <WorkflowDemo />
                        </div>
                    </Reveal>
                </div>
            </Section>

            <Section divided>
                <SectionHeader index={next()} label="Setup" title="How we set it up" />
                <Steps steps={SETUP_STEPS} />
            </Section>

            <Section divided>
                <SectionHeader index={next()} label="Fit" title="Is it right for you?" />
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Reveal as="li">
                        <div className={CARD}>
                            <X size={20} aria-hidden="true" className="text-muted" />
                            <h3 className={`mt-5 ${H3}`}>What it is not</h3>
                            <p className="mt-3 leading-relaxed text-body">{WHAT_IT_IS_NOT}</p>
                        </div>
                    </Reveal>
                    <Reveal as="li" index={1}>
                        <div className={CARD}>
                            <Check size={20} aria-hidden="true" className="text-ink" />
                            <h3 className={`mt-5 ${H3}`}>Who it is for</h3>
                            <p className="mt-3 leading-relaxed text-body">{WHO_IT_IS_FOR}</p>
                        </div>
                    </Reveal>
                </ul>
            </Section>

            {PLANS_PUBLISHED && (
                <Section id="plans" divided>
                    <SectionHeader index={next()} label="Monthly plans" title={PLANS_HEADLINE} lead={PLANS_SUBHEAD} />
                    <PlansTable currency={currency} />
                </Section>
            )}

            <Section divided>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4">
                        <SectionHeader index={next()} label="FAQ" title="Questions people ask" className="" />
                    </div>
                    <div className="lg:col-span-8">
                        <Faq items={LEAD_RESPONSE_FAQS} />
                    </div>
                </div>
            </Section>

            <FinalCta
                id="book"
                title="See what it would look like for your business"
                text="Send us a message on WhatsApp and we will show you how many enquiries your business could be losing."
                primary={{ href: WHATSAPP_QUOTE, label: "Get a quote on WhatsApp", location: "lead_response_final_whatsapp", newTab: true, whatsapp: true }}
                secondary={{ href: START_PROJECT_LINK.href, label: "Use the contact form", location: "lead_response_final_form" }}
            />
        </>
    );
}
