"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/button-styles";
import { CONTAINER, FIELD_INPUT, FIELD_LABEL, SECTION } from "@/components/ui/layout";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { CONTACT_EMAIL, WHATSAPP_CHAT } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

const LABEL = FIELD_LABEL;
const INPUT = FIELD_INPUT;

export default function Contact({ index }: { index: number }) {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");

        const form = e.currentTarget;

        try {
            const res = await fetch("https://formspree.io/f/xvzdgody", {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });

            if (res.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    return (
        <section id="contact" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader
                    index={index}
                    label="Get in touch"
                    title="Let's work together"
                    lead="WhatsApp is the fastest way to reach us. Prefer email or a form? Use the details below and we'll reply within 24 hours."
                />

                {/* Both columns start on the same top line. */}
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                    <ul className="divide-y divide-line border-y border-line lg:col-span-5">
                        <li className="flex items-center gap-4 py-5">
                            <WhatsAppIcon size={20} className="shrink-0 text-ink" />
                            <div className="min-w-0">
                                <p className="text-label text-muted">WhatsApp us</p>
                                <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-lg font-medium text-ink hover:underline hover:underline-offset-4">
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </li>
                        <li className="flex items-center gap-4 py-5">
                            <Mail size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-ink" />
                            <div className="min-w-0">
                                <p className="text-label text-muted">Email us</p>
                                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-lg font-medium text-ink hover:underline hover:underline-offset-4">
                                    {CONTACT_EMAIL}
                                </a>
                            </div>
                        </li>
                        <li className="flex items-center gap-4 py-5">
                            <MapPin size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-ink" />
                            <div>
                                <p className="text-label text-muted">Location</p>
                                <p className="flex min-h-11 items-center text-lg font-medium text-ink">Nigeria</p>
                            </div>
                        </li>
                    </ul>

                    <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
                        {status === "success" ? (
                            <div className="animate-fade-rise flex flex-col items-center justify-center gap-4 py-14 text-center">
                                <CheckCircle size={36} strokeWidth={1.5} aria-hidden="true" className="text-green-700" />
                                <h3 className="text-h3 text-ink">Message sent</h3>
                                <p className="max-w-xs leading-relaxed text-body">
                                    Thanks for reaching out. We&apos;ll get back to you as soon as possible.
                                </p>
                                <button type="button" onClick={() => setStatus("idle")} className={`${buttonClass("secondary", "sm")} mt-2`}>
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="name" className={LABEL}>Name</label>
                                        <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required className={INPUT} />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className={LABEL}>Email</label>
                                        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required className={INPUT} />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className={LABEL}>Subject</label>
                                    <input id="subject" name="subject" type="text" placeholder="Project inquiry" required className={INPUT} />
                                </div>
                                <div>
                                    <label htmlFor="message" className={LABEL}>Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell us about your project..."
                                        required
                                        className={`${INPUT} resize-none py-3`}
                                    />
                                </div>

                                {status === "error" && (
                                    <p role="alert" className="text-sm font-medium text-red-700">
                                        Something went wrong. Please try again or email directly.
                                    </p>
                                )}

                                <button type="submit" disabled={status === "loading"} className={`${buttonClass("primary", "lg")} w-full`}>
                                    {status === "loading" ? "Sending..." : (<>Send message <Send size={16} aria-hidden="true" /></>)}
                                </button>
                            </form>
                        )}
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
