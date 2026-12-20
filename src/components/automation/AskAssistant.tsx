"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/playbook-config";

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

type Availability = "checking" | "online" | "offline";

const MAX_QUESTIONS = 10;
const MAX_CHARS = 500;
const SUGGESTIONS = ["What services do you offer?", "How does a security review work?", "How much does a website cost?"] as const;
const WHATSAPP_CHAT = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I have a question.")}`;

function OfflineNotice() {
    return (
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-paper p-6">
            <p className="font-semibold text-ink">Demo offline. Chat with us on WhatsApp</p>
            <a
                href={WHATSAPP_CHAT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]"
            >
                <WhatsAppIcon size={18} /> WhatsApp us
            </a>
        </div>
    );
}

/** "Ask XcodeNexus": a live AI demo that answers only from the site's own information. Conversations are never stored. */
export default function AskAssistant() {
    const [availability, setAvailability] = useState<Availability>("checking");
    const [messages, setMessages] = useState<readonly ChatMessage[]>([]);
    const [draft, setDraft] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState("");
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let isActive = true;
        fetch("/api/assistant", { cache: "no-store" })
            .then((response) => (response.ok ? response.json() : { enabled: false }))
            .then((data: { enabled?: boolean }) => isActive && setAvailability(data.enabled ? "online" : "offline"))
            .catch(() => isActive && setAvailability("offline"));
        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
    }, [messages, isSending]);

    const questionsAsked = messages.filter((message) => message.role === "user").length;
    const isLimitReached = questionsAsked >= MAX_QUESTIONS;

    async function send(text: string) {
        const content = text.trim();
        if (!content || isSending || isLimitReached) return;
        const next: readonly ChatMessage[] = [...messages, { role: "user", content }];
        setMessages(next);
        setDraft("");
        setError("");
        setIsSending(true);
        try {
            const response = await fetch("/api/assistant", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: next }),
            });
            const data = (await response.json()) as { reply?: string; error?: string; offline?: boolean };
            if (data.offline) {
                setAvailability("offline");
            } else if (response.ok && data.reply) {
                setMessages([...next, { role: "assistant", content: data.reply }]);
            } else {
                setError(data.error ?? "Something went wrong. Please try again.");
            }
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsSending(false);
        }
    }

    if (availability === "offline") return <OfflineNotice />;

    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex items-center gap-3 bg-ink-surface px-5 py-4 text-white">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-strong" aria-hidden="true">
                    <Bot size={18} />
                </span>
                <p className="text-sm font-mono">Ask XcodeNexus</p>
            </div>

            <div ref={logRef} className="flex h-80 flex-col gap-3 overflow-y-auto bg-paper p-5" role="log" aria-live="polite" aria-label="Chat">
                {messages.length === 0 && (
                    <div className="flex flex-col items-start gap-2">
                        <p className="mb-1 text-sm font-medium text-gray-600">
                            Hi, I&apos;m a demo assistant. I only know about XcodeNexus. Try one of these:
                        </p>
                        {SUGGESTIONS.map((suggestion) => (
                            <button
                                key={suggestion}
                                type="button"
                                onClick={() => send(suggestion)}
                                disabled={availability !== "online"}
                                className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 border border-line bg-surface text-ink hover:border-line-strong hover:bg-paper min-h-12 px-5 text-[15px]"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}
                {messages.map((message, index) => (
                    <p
                        key={`${index}-${message.role}`}
                        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm font-medium leading-relaxed ${
                            message.role === "user" ? "self-end bg-black text-white" : "self-start bg-white text-black"
                        }`}
                    >
                        {message.content}
                    </p>
                ))}
                {isSending && <p className="self-start rounded-2xl bg-white px-4 py-3 text-sm font-medium text-gray-600">Thinking…</p>}
                {error && (
                    <p role="alert" className="self-start rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-red-700">
                        {error}
                    </p>
                )}
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    void send(draft);
                }}
                className="flex items-center gap-3 border-t border-line p-4"
            >
                <label htmlFor="assistant-input" className="sr-only">
                    Your question
                </label>
                <input
                    id="assistant-input"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={MAX_CHARS}
                    disabled={isLimitReached || availability !== "online"}
                    placeholder={isLimitReached ? "Demo limit reached" : "Ask about our services…"}
                    autoComplete="off"
                    className="min-h-12 min-w-0 flex-1 rounded-2xl bg-paper px-4 font-medium text-ink placeholder:text-muted focus:ring-2 focus:ring-accent"
                />
                <button
                    type="submit"
                    disabled={isSending || isLimitReached || availability !== "online" || !draft.trim()}
                    aria-label="Send question"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white transition-colors hover:bg-ink-surface disabled:opacity-50"
                >
                    <Send size={18} aria-hidden="true" />
                </button>
            </form>

            <p className="border-t border-line px-5 py-3 text-xs font-medium leading-relaxed text-gray-600">
                {isLimitReached ? (
                    <>
                        Demo limit reached ({MAX_QUESTIONS} questions).{" "}
                        <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
                            Continue on WhatsApp
                        </a>
                        .
                    </>
                ) : (
                    "Live AI demo. It answers only from our own site content, can make mistakes, and nothing you type is stored."
                )}
            </p>
        </div>
    );
}
