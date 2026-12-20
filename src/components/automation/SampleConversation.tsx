import { Sparkles } from "lucide-react";
import CtaLink from "@/components/playbook/CtaLink";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/playbook-config";

interface Message {
    from: "visitor" | "assistant";
    text: string;
}

/**
 * A fixed, scripted example of what an assistant like "Ask XcodeNexus" says. Every answer
 * repeats facts already published on the site. Shown while no AI provider is configured,
 * so the page never calls /api/assistant and never shows an "offline" message.
 */
const MESSAGES: readonly Message[] = [
    { from: "visitor", text: "Can you build a website for my shop?" },
    {
        from: "assistant",
        text: "Yes. We build business websites, web apps and online stores. You get a clear scope, price and timeline before anything starts, and we reply within 24 hours.",
    },
    { from: "visitor", text: "How do I know if my current site is secure?" },
    {
        from: "assistant",
        text: "Start with our free security check on the Security page. It grades your site A to F from public settings only. For a deeper look, we offer a private review once you verify you own the site.",
    },
];

const WHATSAPP_CHAT = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like an assistant like this for my business.")}`;

export default function SampleConversation() {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
                <p className="flex items-center gap-2 font-medium text-ink">
                    <Sparkles size={16} aria-hidden="true" /> Ask XcodeNexus
                </p>
                <span className="text-label text-muted">Example — not a live AI</span>
            </div>
            <ol className="flex flex-col gap-3 bg-paper p-5" aria-label="Example conversation">
                {MESSAGES.map((message) => (
                    <li
                        key={message.text}
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                            message.from === "visitor" ? "self-end bg-ink text-white" : "self-start border border-line bg-surface text-ink"
                        }`}
                    >
                        <span className="sr-only">{message.from === "visitor" ? "Visitor: " : "Assistant: "}</span>
                        {message.text}
                    </li>
                ))}
            </ol>
            <div className="flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-medium text-ink">Want an assistant like this for your business?</p>
                <CtaLink href={WHATSAPP_CHAT} location="automation_sample_whatsapp" variant="onWhite" compact newTab className="shrink-0">
                    <WhatsAppIcon size={16} /> Chat on WhatsApp
                </CtaLink>
            </div>
        </div>
    );
}
