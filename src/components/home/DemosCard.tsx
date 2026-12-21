"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { DEMO_KITCHEN, DEMO_MENU, FICTIONAL, SAMPLE_ASSISTANT_MESSAGES, WORKFLOW_STEPS, naira } from "@/components/automation/demo-data";
import PhoneMock, { ChatBubble } from "@/components/home/PhoneMock";
import { TILE } from "@/components/ProjectTile";
import Reveal from "@/components/ui/Reveal";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { TAG } from "@/components/ui/layout";

type DemoKey = "assistant" | "order" | "workflow";

const TABS: readonly { key: DemoKey; label: string; srPrefix?: string }[] = [
    { key: "assistant", label: "AI assistant" },
    { key: "order", label: "Order bot", srPrefix: "WhatsApp " },
    { key: "workflow", label: "Workflow" },
];

/** The order shown in the order-bot preview: the first dish and the drink from the demo's menu. */
const ORDER = [DEMO_MENU[0], DEMO_MENU[DEMO_MENU.length - 1]];
const ORDER_TOTAL = ORDER.reduce((sum, item) => sum + item.price, 0);

/** A phone cut off by the bottom of the card, like the top of a real chat. */
const CROPPED_PHONE = "absolute left-1/2 top-5 w-[190px] -translate-x-1/2 sm:w-[210px]";

function AssistantPreview() {
    const [question, answer] = SAMPLE_ASSISTANT_MESSAGES;
    return (
        <PhoneMock compact title="Ask XcodeNexus" subtitle="AI assistant" className={CROPPED_PHONE}>
            <ChatBubble compact from="customer">
                {question.text}
            </ChatBubble>
            <ChatBubble compact from="business">
                {answer.text}
            </ChatBubble>
        </PhoneMock>
    );
}

function OrderPreview() {
    return (
        <PhoneMock compact title={DEMO_KITCHEN} subtitle={`Order bot ${FICTIONAL}`} className={CROPPED_PHONE}>
            <ChatBubble compact from="customer">
                {ORDER.map((item) => item.name).join(" and ")}, please
            </ChatBubble>
            <ChatBubble compact from="business">
                {ORDER.map((item) => `${item.name} ${naira(item.price)}`).join("\n")}
                {`\nTotal: ${naira(ORDER_TOTAL)}. Send it to the kitchen?`}
            </ChatBubble>
        </PhoneMock>
    );
}

/** The workflow's steps, all done. Starts below the "Demo" pill, so the first step is never covered. */
function WorkflowPreview() {
    return (
        <ol className="absolute inset-x-6 top-12 space-y-1.5 sm:inset-x-10">
            {WORKFLOW_STEPS.map((step) => (
                <li key={step.title} className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[12px] text-ink sm:py-2">
                    <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white">
                        <Check size={12} strokeWidth={3} />
                    </span>
                    {step.title}
                </li>
            ))}
        </ol>
    );
}

function DemoPreview({ demo }: { demo: DemoKey }) {
    if (demo === "assistant") return <AssistantPreview />;
    if (demo === "order") return <OrderPreview />;
    return <WorkflowPreview />;
}

interface DemosCardProps {
    href: string;
    index: number;
}

/** The demos card under the projects: a small preview that switches with three tabs (hover, tap or arrow keys). */
export default function DemosCard({ href, index }: DemosCardProps) {
    const [active, setActive] = useState<DemoKey>("order");
    const baseId = useId();

    /** Arrow keys move between tabs (wrapping); Home and End jump to the first and last. */
    function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        const current = TABS.findIndex((tab) => tab.key === active);
        const target: Record<string, number> = {
            ArrowRight: (current + 1) % TABS.length,
            ArrowLeft: (current - 1 + TABS.length) % TABS.length,
            Home: 0,
            End: TABS.length - 1,
        };
        if (!(event.key in target)) return;
        event.preventDefault();
        const next = TABS[target[event.key]].key;
        setActive(next);
        document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }

    return (
        <Reveal as="li" index={index}>
            <article className={TILE}>
                <div
                    id={`${baseId}-panel`}
                    role="tabpanel"
                    tabIndex={0}
                    aria-labelledby={`${baseId}-tab-${active}`}
                    className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper"
                >
                    <span className={`absolute left-4 top-4 z-10 bg-surface ${TAG}`}>Demo</span>
                    <DemoPreview demo={active} />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="mb-2 text-label text-muted">Automation</p>
                    <h3 className="text-h3 text-ink">Automation demos</h3>
                    <div role="tablist" aria-label="Preview a demo" onKeyDown={onKeyDown} className="-ml-2.5 mt-2 flex flex-wrap">
                        {TABS.map((tab) => {
                            const selected = tab.key === active;
                            return (
                                <button
                                    key={tab.key}
                                    id={`${baseId}-tab-${tab.key}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    aria-controls={`${baseId}-panel`}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActive(tab.key)}
                                    onMouseEnter={() => setActive(tab.key)}
                                    className={`min-h-11 px-2.5 font-mono text-xs underline-offset-4 transition-colors ${
                                        selected ? "text-ink underline" : "text-muted hover:text-ink"
                                    }`}
                                >
                                    {tab.srPrefix && <span className="sr-only">{tab.srPrefix}</span>}
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                    <p className="mt-1 leading-relaxed text-body">
                        Try an AI assistant, a WhatsApp order bot and a workflow, each clearly labelled as a demo.
                    </p>
                    <Link href={href} className={`${TEXT_LINK} mt-auto pt-5 text-[15px]`}>
                        Try the demos<span className="sr-only">: Automation demos</span>
                        <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                    </Link>
                </div>
            </article>
        </Reveal>
    );
}
