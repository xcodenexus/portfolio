import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import PlansTable from "@/components/lead-response/PlansTable";
import FinalCta from "@/components/ui/FinalCta";
import { Section } from "@/components/ui/Section";
import { CONTAINER, DISPLAY, LEAD } from "@/components/ui/layout";
import { PLANS_HEADLINE, PLANS_PUBLISHED, PLANS_SUBHEAD } from "@/content/lead-response";
import { whatsappLink } from "@/lib/site";
import { visitorCurrency } from "@/lib/visitor-currency";

// Until PLANS_PUBLISHED is true in src/content/lead-response.ts (prices approved), this page is a draft:
// a 404 on the live site, shown only on Vercel preview deployments and in local development, noindex,
// unlinked and left out of the sitemap.
export const metadata: Metadata = {
    title: { absolute: PLANS_PUBLISHED ? "Monthly plans | XcodeNexus" : "Monthly plans (draft) | XcodeNexus" },
    description: "Monthly plans for website care and the AI Lead Response System.",
    ...(PLANS_PUBLISHED ? {} : { robots: { index: false, follow: false } }),
};

/** Drafts are visible only where the owner reviews them. Fails closed: anywhere else they 404. */
function canShowDraft(): boolean {
    return process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
}

interface PlansRouteProps {
    searchParams: Promise<{ currency?: string | string[] }>;
}

export default async function PlansRoute({ searchParams }: PlansRouteProps) {
    if (!PLANS_PUBLISHED && !canShowDraft()) notFound();
    const { currency: override } = await searchParams;
    const currency = visitorCurrency((await headers()).get("x-vercel-ip-country"), override);
    return (
        <main>
            <header className="bg-paper px-6 pb-12 pt-32 md:pt-40">
                <div className={CONTAINER}>
                    <p className="mb-6 text-label text-muted">Monthly plans</p>
                    <h1 className={`max-w-4xl ${DISPLAY}`}>{PLANS_HEADLINE}</h1>
                    <p className={`mt-7 ${LEAD}`}>{PLANS_SUBHEAD}</p>
                </div>
            </header>
            <Section divided>
                <PlansTable currency={currency} />
            </Section>
            <FinalCta
                title="Not sure which plan fits?"
                text="Tell us what you have today and we will suggest the smallest plan that covers it."
                primary={{ href: whatsappLink("Hi XcodeNexus, I have a question about the monthly plans."), label: "Ask on WhatsApp", location: "plans_final_whatsapp", newTab: true, whatsapp: true }}
            />
        </main>
    );
}
