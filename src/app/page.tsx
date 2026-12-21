import Hero from "@/components/Hero";
import OfferCards from "@/components/home/OfferCards";
import LeadResponseIntro from "@/components/home/LeadResponseIntro";
import ReportPreview from "@/components/home/ReportPreview";
import SampleSites from "@/components/home/SampleSites";
import HowWeWork from "@/components/HowWeWork";
import Testimonials from "@/components/Testimonials";
import Projects from "@/components/Projects";
import AIResources from "@/components/AIResources";
import Contact from "@/components/Contact";
import FinalCta from "@/components/ui/FinalCta";
import type { Metadata } from "next";
import type { HeroGrade } from "@/components/OwnGradeCard";
import { checkedAgo, getOwnGrade } from "@/lib/security-check/own-grade";
import { FINAL_CTA_TEXT, HOME_DESCRIPTION, HOME_TITLE } from "@/content/home";
import { LEAD_RESPONSE_NAME, LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { PUBLISHED_SAMPLE_SITES } from "@/content/sample-sites";
import { whatsappLink } from "@/lib/site";
import { SERVICES, servicePath } from "@/content/services";
import { personNode, professionalServiceNode, websiteNode } from "@/lib/jsonld";
import { PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

const TITLE = HOME_TITLE;
const DESCRIPTION = HOME_DESCRIPTION;
const OG_IMAGE = pageUrl("/og/home.jpg"); // 1200x630. Replace public/og/home.jpg to change the share image.

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PORTFOLIO_URL },
  openGraph: {
    type: "website",
    url: PORTFOLIO_URL,
    siteName: "XCODE NEXUS",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// Person + ProfessionalService + WebSite structured data. No ratings or reviews, on purpose.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    websiteNode,
    professionalServiceNode(
      DESCRIPTION,
      [
        ...SERVICES.map((service) => ({ name: service.title, path: servicePath(service.slug) })),
        { name: LEAD_RESPONSE_NAME, path: LEAD_RESPONSE_PATH },
      ],
    ),
    personNode,
  ],
};

/** Numbered sections, in page order. The sample websites only appear (and take a number) once a site is approved. */
const SECTION_ORDER = [
  "offers",
  "lead-response",
  "work",
  ...(PUBLISHED_SAMPLE_SITES.length > 0 ? ["samples"] : []),
  "feedback",
  "process",
  "learn",
  "contact",
];
const sectionIndex = (key: string): number => SECTION_ORDER.indexOf(key) + 1;

/** Our own site's grade for the hero card, worded on the server. */
async function heroGrade(): Promise<HeroGrade | null> {
  const own = await getOwnGrade();
  if (!own) return null;
  return {
    grade: own.grade,
    host: new URL(PORTFOLIO_URL).hostname.replace(/^www\./, ""),
    passed: own.passed,
    total: own.total,
    passedIds: own.passedIds,
    checkedAgo: checkedAgo(own.checkedAt),
  };
}

export default async function Home() {
  const ownGrade = await heroGrade();
  return (
    <main className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Hero ownGrade={ownGrade} />
        <OfferCards index={sectionIndex("offers")} />
        <LeadResponseIntro index={sectionIndex("lead-response")} />
        <Projects index={sectionIndex("work")} reportPreview={<ReportPreview />} />
        <SampleSites index={sectionIndex("samples")} sites={PUBLISHED_SAMPLE_SITES} />
        <Testimonials index={sectionIndex("feedback")} />
        <HowWeWork index={sectionIndex("process")} />
        <AIResources index={sectionIndex("learn")} />
        <Contact index={sectionIndex("contact")} />
        <FinalCta
          title="Find out what slow replies are costing you"
          text={FINAL_CTA_TEXT}
          primary={{
            href: whatsappLink("Hi XcodeNexus, I'd like to see how many enquiries my business could be losing."),
            label: "Chat on WhatsApp",
            location: "home_final_whatsapp",
            newTab: true,
            whatsapp: true,
          }}
        />
      </main>
  );
}
