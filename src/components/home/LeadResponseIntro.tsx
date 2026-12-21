import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Play } from "lucide-react";
import PhoneMock, { ChatBubble, ChatNote } from "@/components/home/PhoneMock";
import ReplyRace from "@/components/home/ReplyRace";
import WatchDemo from "@/components/lead-response/WatchDemo";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SectionHeader } from "@/components/ui/Section";
import Steps from "@/components/ui/Steps";
import { buttonClass } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import {
    EXAMPLE_CONVERSATION,
    LEAD_RESPONSE_PATH,
    LEAD_RESPONSE_STEPS,
    LEAD_RESPONSE_TEASER,
    PROBLEM,
} from "@/content/lead-response";
import { whatsappLink } from "@/lib/site";

const WHATSAPP_ASK = whatsappLink("Hi XcodeNexus, I'd like to know more about the AI Lead Response System.");

/** A fictional late-night enquiry, answered, followed up and booked. Labelled as an example. */
function ExampleConversation() {
    return (
        <figure className="mx-auto w-full max-w-[300px]">
            <PhoneMock title="Your business" subtitle="AI Lead Response System">
                {EXAMPLE_CONVERSATION.map((line) =>
                    line.from === "note" ? (
                        <ChatNote key={line.text}>{line.text}</ChatNote>
                    ) : (
                        <ChatBubble key={line.text} from={line.from} time={line.time}>
                            {line.text}
                            {line.link && (
                                <span className="mt-2 flex items-center gap-1.5 rounded-lg border border-line bg-paper px-2.5 py-1.5 font-medium">
                                    <CalendarCheck size={14} aria-hidden="true" /> {line.link}
                                </span>
                            )}
                        </ChatBubble>
                    ),
                )}
            </PhoneMock>
            <div className="mt-5 flex justify-center">
                <WatchDemo location="home_teaser_phone" className={buttonClass("secondary", "md")}>
                    <Play size={16} aria-hidden="true" /> Watch the demo
                </WatchDemo>
            </div>
            <figcaption className="mt-4 text-center text-label text-muted">Example conversation. Fictional business and times.</figcaption>
        </figure>
    );
}

/** The problem, shown as a race between three businesses, then the Lead Response System: an example chat, the four steps and what is built in. */
export default function LeadResponseIntro({ index }: { index: number }) {
    return (
        <>
            <section aria-labelledby="problem-title" className="border-t border-line bg-surface px-6 py-20 md:py-28">
                <div className={CONTAINER}>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
                        <div className="lg:col-span-7">
                            <p className="text-lead">{PROBLEM.setup}</p>
                            <h2 id="problem-title" className="mt-2 text-h2 text-ink">
                                {PROBLEM.point}
                            </h2>
                        </div>
                        <p className="max-w-[44ch] leading-relaxed text-body lg:col-span-5 lg:pb-1">{PROBLEM.detail}</p>
                    </div>
                    <ReplyRace className="mt-10 md:mt-14" />
                </div>
            </section>

            <section id="lead-response" className={`border-t border-line bg-paper ${SECTION}`}>
                <div className={CONTAINER}>
                    {/* Phones: heading, chat, steps. Desktop: chat on the left, everything else on the right. */}
                    <div className="grid grid-cols-1 gap-10 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-10 lg:p-12">
                        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
                            <SectionHeader
                                index={index}
                                label={LEAD_RESPONSE_TEASER.label}
                                title={LEAD_RESPONSE_TEASER.title}
                                lead={LEAD_RESPONSE_TEASER.lead}
                                className=""
                            />
                        </div>

                        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
                            <ExampleConversation />
                        </div>

                        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
                            <Steps steps={LEAD_RESPONSE_STEPS} vertical />
                            <ul aria-label="Built in" className="mt-8 flex flex-wrap gap-2">
                                {LEAD_RESPONSE_TEASER.features.map((feature) => (
                                    <li key={feature} className={TAG}>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <Link href={LEAD_RESPONSE_PATH} className={`${buttonClass("primary", "lg")} w-full sm:w-auto`}>
                                    See how it works <ArrowUpRight size={18} aria-hidden="true" />
                                </Link>
                                <a
                                    href={WHATSAPP_ASK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${buttonClass("secondary", "lg")} w-full sm:w-auto`}
                                >
                                    <WhatsAppIcon size={18} /> Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
