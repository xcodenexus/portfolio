import type { Metadata } from "next";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import SectionLabel from "@/components/ui/SectionLabel";
import { buttonClass, TEXT_LINK } from "@/components/ui/button-styles";
import { WHATSAPP_CTA } from "@/lib/site";

export const metadata: Metadata = {
    title: { absolute: "Page not found | XcodeNexus" },
    robots: { index: false, follow: false },
};

/**
 * Our own 404, so unknown addresses keep the site's look. Next's built-in page switches to a
 * black background in dark mode, which also hid "CODE" in the logo.
 */
export default function NotFound() {
    return (
        <main className="bg-paper px-6 pb-24 pt-36 lg:pt-44">
            <div className="mx-auto max-w-3xl">
                <SectionLabel tone="muted" className="mb-8">404</SectionLabel>
                <h1 className="text-display text-ink">Page not found</h1>
                <p className="text-lead mt-6 max-w-[52ch]">
                    This address does not lead anywhere on our site. It may have moved, or the link may have a typo.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link href="/" className={buttonClass("primary", "lg")}>
                        Go to the homepage
                    </Link>
                    <a href={WHATSAPP_CTA.href} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "lg")}>
                        <WhatsAppIcon size={18} /> Ask us on WhatsApp
                    </a>
                </div>
                <p className="mt-8 text-sm text-muted">
                    Looking for our work?{" "}
                    <Link href="/#projects" className={TEXT_LINK}>
                        See the projects
                    </Link>
                </p>
            </div>
        </main>
    );
}
