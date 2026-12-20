"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SECURITY_VERIFY_PATH } from "@/content/security";
import { WHATSAPP_URL } from "@/lib/playbook-config";
import { FIELD_INPUT, FIELD_LABEL } from "@/components/ui/layout";

type Status = "idle" | "loading" | "success" | "error";

/** The same Formspree endpoint the homepage contact form uses. */
const FORM_ENDPOINT = "https://formspree.io/f/xvzdgody";

const FIELD = FIELD_INPUT;
const LABEL = FIELD_LABEL;

const WHATSAPP_QUICK_CHECK = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I'd like a free quick security check of my website.")}`;

/** Request form for the free quick check. Sends the request through the site's contact form (Formspree). */
export default function RequestForm() {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus("loading");
        const form = event.currentTarget;
        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });
            if (response.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    if (status === "success") {
        return (
            <div role="status" className="flex flex-col items-center gap-5 py-12 text-center">
                <span className="flex size-14 items-center justify-center rounded-full border border-line text-green-700">
                    <CheckCircle size={40} aria-hidden="true" />
                </span>
                <h3 className="text-h3 text-ink">Request received</h3>
                <p className="max-w-md leading-relaxed text-body">
                    Thanks. Next we will email you a short code. To keep reports from reaching the wrong person, we need you to prove
                    you own the site by adding that code as a temporary DNS record, or by replying from an email address on your domain.
                </p>
                <Link
                    href={SECURITY_VERIFY_PATH}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]"
                >
                    How ownership verification works
                </Link>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="min-h-11 text-sm font-medium text-ink underline-offset-4 hover:underline"
                >
                    Send another request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <input type="hidden" name="subject" value="Free security quick check request" />
            <input type="hidden" name="service" value="Website security: free quick check" />
            {/* Honeypot: real visitors never see or fill this. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                    <label htmlFor="sec-name" className={LABEL}>Name</label>
                    <input id="sec-name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={FIELD} />
                </div>
                <div>
                    <label htmlFor="sec-email" className={LABEL}>Email</label>
                    <input id="sec-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={FIELD} />
                </div>
            </div>

            <div>
                <label htmlFor="sec-website" className={LABEL}>Website address</label>
                <input id="sec-website" name="website" type="url" inputMode="url" required placeholder="https://yourwebsite.com" className={FIELD} />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                    <label htmlFor="sec-business" className={LABEL}>Business type</label>
                    <input id="sec-business" name="businessType" type="text" required placeholder="e.g. restaurant, online shop, clinic" className={FIELD} />
                </div>
                <div>
                    <label htmlFor="sec-phone" className={LABEL}>Phone or WhatsApp (optional)</label>
                    <input id="sec-phone" name="phone" type="tel" autoComplete="tel" placeholder="+234 ..." className={FIELD} />
                </div>
            </div>

            <label htmlFor="sec-ownership" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-body">
                <input
                    id="sec-ownership"
                    name="ownership"
                    type="checkbox"
                    value="yes"
                    required
                    className="mt-1 size-5 shrink-0 accent-[#C2410C]"
                />
                <span>I own or manage this website, or I have permission to request a review of it.</span>
            </label>

            {status === "error" && (
                <p role="alert" className="text-sm font-medium text-red-700">
                    Something went wrong. Please try again, or message us on WhatsApp.
                </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px] w-full sm:w-auto"
                >
                    {status === "loading" ? "Sending..." : (<>Get a free quick check <Send size={16} aria-hidden="true" /></>)}
                </button>
                <a
                    href={WHATSAPP_QUICK_CHECK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 border border-line bg-surface text-ink hover:border-line-strong hover:bg-paper min-h-12 px-5 text-[15px] w-full sm:w-auto"
                >
                    <WhatsAppIcon size={18} /> Or WhatsApp us
                </a>
            </div>
        </form>
    );
}
