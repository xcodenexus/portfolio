import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ScrollToTop from "@/components/ScrollToTop";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/ui/RevealObserver";
import { PORTFOLIO_URL } from "@/lib/playbook-config";
import GoogleAnalyticsEvents from "@/components/GoogleAnalyticsEvents";
import "./globals.css";
// The shared pb-* surfaces (black call-to-action bands, accent cards) are used across the site, not just on the guides.
import "@/components/playbook/pb.css";

// Self-hosted by next/font at build time, so no font host needs to be allowed in the Content-Security-Policy.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const GA_MEASUREMENT_ID = "G-KGVZPSNXC7";
const SMARTSUPP_KEY = "9493ecafa61c11c304e8d1290bd4370a6ee5e1ce";

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_URL),
  title: "XcodeNexus | Web, Security and AI Automation in Nigeria",
  description: "XcodeNexus builds websites and web apps, runs website security reviews, and automates work with chatbots and workflows. Based in Nigeria.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Set per request by src/proxy.ts. Our own inline scripts must carry it to pass the Content-Security-Policy.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {/* Google Analytics 4. Loaded after the page is idle so it does not block the first interaction. */}
        <Script
          id="ga-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
          nonce={nonce}
        />
        <Script id="ga-init" strategy="lazyOnload" nonce={nonce}>
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
        <ScrollToTop />
        <GoogleAnalyticsEvents />
        <Navbar />
        {children}
        <Footer />
        <RevealObserver />
        <Analytics />
        <SpeedInsights />

        {/* Smartsupp Live Chat.
            NOTE: the id must not be "smartsupp" — an element id becomes a window
            property, so window.smartsupp would resolve to this script element and
            the snippet's own window.smartsupp guard would skip loading the chat. */}
        <Script id="smartsupp-live-chat" strategy="lazyOnload" nonce={nonce}>
          {`var _smartsupp = _smartsupp || {};
_smartsupp.key = '${SMARTSUPP_KEY}';
window.smartsupp||(function(d) {
  var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
  s=d.getElementsByTagName('script')[0];c=d.createElement('script');
  c.type='text/javascript';c.charset='utf-8';c.async=true;
  c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
})(document);`}
        </Script>
        {/* Without JavaScript the reveal animation never runs, so show everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <noscript>
          Powered by <a href="https://www.smartsupp.com" target="_blank" rel="noopener noreferrer">Smartsupp</a>
        </noscript>
      </body>
    </html>
  );
}
