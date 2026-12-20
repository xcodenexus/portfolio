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
        <div className="flex flex-col items-start gap-4 rounded-sm bg-[#F8F7F2] p-6">
            <p className="font-bold text-black">Demo offline. Chat with us on WhatsApp</p>
            <a
                href={WHATSAPP_CHAT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-black"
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
        <div className="flex flex-col overflow-hidden rounded-sm border border-gray-100 bg-white">
            <div className="flex items-center gap-3 bg-black px-5 py-4 text-white">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-strong" aria-hidden="true">
                    <Bot size={18} />
                </span>
                <p className="text-sm font-black uppercase tracking-[0.15em]">Ask XcodeNexus</p>
            </div>

            <div ref={logRef} className="flex h-80 flex-col gap-3 overflow-y-auto bg-[#F8F7F2] p-5" role="log" aria-live="polite" aria-label="Chat">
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
                                className="min-h-11 rounded-full border-2 border-black bg-white px-5 text-left text-sm font-bold text-black transition-colors hover:bg-black hover:text-white disabled:opacity-50"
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
                    <p role="alert" className="self-start rounded-2xl bg-white px-4 py-3 text-sm font-bold text-red-700">
                        {error}
                    </p>
                )}
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    void send(draft);
                }}
                className="flex items-center gap-3 border-t border-gray-100 p-4"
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
                    className="min-h-12 min-w-0 flex-1 rounded-sm bg-[#F8F7F2] px-4 font-medium text-black placeholder:text-gray-500 focus:ring-2 focus:ring-accent"
                />
                <button
                    type="submit"
                    disabled={isSending || isLimitReached || availability !== "online" || !draft.trim()}
                    aria-label="Send question"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white transition-colors hover:bg-black disabled:opacity-50"
                >
                    <Send size={18} aria-hidden="true" />
                </button>
            </form>

            <p className="border-t border-gray-100 px-5 py-3 text-xs font-medium leading-relaxed text-gray-600">
                {isLimitReached ? (
                    <>
                        Demo limit reached ({MAX_QUESTIONS} questions).{" "}
                        <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer" className="font-black text-black underline underline-offset-4">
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
