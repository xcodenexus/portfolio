import Hero from "@/components/Hero";
import About from "@/components/About";
import SecurityBanner from "@/components/SecurityBanner";
import BuildItYourself from "@/components/BuildItYourself";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import AIResources from "@/components/AIResources";
import Contact from "@/components/Contact";
import type { Metadata } from "next";
import { SERVICES, servicePath } from "@/content/services";
import { personNode, professionalServiceNode, websiteNode } from "@/lib/jsonld";
import { PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

const TITLE = "Web Developer in Nigeria | Secure Websites | XcodeNexus";
const DESCRIPTION =
  "Olakanla Olayide builds fast, secure websites and web apps with React and Next.js. Security built in from day one. Live in weeks, not months. Based in Nigeria.";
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
      SERVICES.map((service) => ({ name: service.title, path: servicePath(service.slug) })),
    ),
    personNode,
  ],
};

// Without JavaScript, scroll-reveal sections would stay invisible. This makes them readable.
const NO_JS_VISIBLE = '[style*="opacity:0"]{opacity:1!important;transform:none!important}';

export default function Home() {
  return (
    <main className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_JS_VISIBLE }} />
        </noscript>
        <Hero />
        <SecurityBanner />
        <About />
        <BuildItYourself />
        <Skills />
        <Projects />
        <AIResources />
        <Contact />
      </main>
  );
}
