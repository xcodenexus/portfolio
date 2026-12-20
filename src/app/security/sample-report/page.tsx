import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CtaLink from "@/components/playbook/CtaLink";
import SectionLabel from "@/components/ui/SectionLabel";
import { SECURITY_PATH, SECURITY_SAMPLE_REPORT_PATH } from "@/content/security";
import {
    FINDINGS,
    NEXT_STEPS,
    PASSED,
    REVIEW_DATE_LABEL,
    REVIEW_TARGET,
    SEVERITY_ORDER,
    countBySeverity,
    type Severity,
} from "@/content/sample-report";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { BRAND_NAME, PORTFOLIO_URL, pageUrl } from "@/lib/playbook-config";

const TITLE = "Sample Website Security Report | XcodeNexus";
const DESCRIPTION =
    "See what a website security report looks like: a real, passive review of our own site, with findings ranked by risk, evidence and fixes.";
const PAGE_URL = pageUrl(SECURITY_SAMPLE_REPORT_PATH);
const OG_IMAGE = "/og/service-website-security.jpg";

export const metadata: Metadata = {
    metadataBase: new URL(PORTFOLIO_URL),
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        type: "website",
        url: PAGE_URL,
        title: TITLE,
        description: DESCRIPTION,
        siteName: BRAND_NAME,
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Sample website security report" }],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        breadcrumbJsonLd([
            { name: "Security", path: SECURITY_PATH },
            { name: "Sample report", path: SECURITY_SAMPLE_REPORT_PATH },
        ]),
    ],
};

const SEVERITY_STYLE: Record<Severity, string> = {
    Medium: "bg-orange-100 text-orange-900",
    Low: "bg-yellow-100 text-yellow-900",
    Info: "bg-gray-100 text-gray-800",
};

function SeverityBadge({ severity }: { severity: Severity }) {
    return (
        <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] ${SEVERITY_STYLE[severity]}`}>
            {severity}
        </span>
    );
}

const H2 = "text-2xl font-black tracking-tight text-black md:text-3xl";

export default function SampleReportPage() {
    return (
        <main className="bg-[#F8F7F2] px-6 pb-24 pt-36 lg:px-20 lg:pt-44">
            <JsonLd data={jsonLd} />
            <div className="mx-auto max-w-[1100px]">
                <SectionLabel tone="muted" className="mb-8">Sample report</SectionLabel>
                <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-black md:text-5xl lg:text-6xl">
                    What a website security report looks like
                </h1>
                <p
                    role="note"
                    className="mt-8 rounded-sm border-2 border-black bg-white p-4 text-sm font-black uppercase tracking-[0.12em] text-black"
                >
                    Sample report based on a passive review of our own website.
                </p>
                <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-gray-600">
                    This is a real review of our own site, {REVIEW_TARGET.replace("https://", "")}, which we own and have authorised. Nothing
                    here is made up. A client report follows the same layout, with the client&apos;s details kept private and shown only to
                    them.
                </p>

                <section className="mt-14" aria-labelledby="summary">
                    <h2 id="summary" className={H2}>Executive summary</h2>
                    <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { term: "Reviewed", detail: REVIEW_TARGET.replace("https://", "") },
                            { term: "Date", detail: REVIEW_DATE_LABEL },
                            { term: "Method", detail: "Passive, read-only checks from outside" },
                            { term: "Result", detail: `${FINDINGS.length} findings, ${PASSED.length} checks passed` },
                        ].map((item) => (
                            <div key={item.term} className="rounded-sm border border-gray-100 bg-white p-6">
                                <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">{item.term}</dt>
                                <dd className="mt-2 font-black text-black">{item.detail}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-6 max-w-3xl font-medium leading-relaxed text-gray-700">
                        The site is served over HTTPS with a current TLS setup and does not expose its software versions or any sensitive
                        files that we could see. The main gap is that the browser-protection headers are missing. None of the findings is
                        critical or high. By severity:{" "}
                        {SEVERITY_ORDER.map((severity, index) => (
                            <span key={severity}>
                                {index > 0 && ", "}
                                <strong>{countBySeverity(severity)} {severity.toLowerCase()}</strong>
                            </span>
                        ))}
                        .
                    </p>
                    <p className="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-gray-600">
                        What we looked at: HTTP response headers, the HTTPS and TLS setup, robots.txt and the sitemap, visible software
                        versions, cookies, and a handful of common sensitive addresses. We did not log in, submit forms or test for
                        vulnerabilities, so this is a quick check and not a full review.
                    </p>
                </section>

                <section className="mt-14" aria-labelledby="findings">
                    <h2 id="findings" className={H2}>Findings</h2>

                    {/* Table from tablet width up */}
                    <div className="mt-6 hidden overflow-hidden rounded-sm border border-gray-100 bg-white md:block">
                        <table className="w-full table-fixed border-collapse text-left text-sm">
                            <caption className="sr-only">Findings, ranked by severity, with evidence and how to fix each one</caption>
                            <thead className="bg-black text-white">
                                <tr>
                                    <th scope="col" className="w-[22%] px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Finding</th>
                                    <th scope="col" className="w-[10%] px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Severity</th>
                                    <th scope="col" className="w-[34%] px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Evidence</th>
                                    <th scope="col" className="w-[34%] px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em]">Fix</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FINDINGS.map((finding) => (
                                    <tr key={finding.id} className="border-t border-gray-100 align-top">
                                        <th scope="row" className="px-5 py-5 font-black text-black">
                                            <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">{finding.id}</span>
                                            {finding.title}
                                        </th>
                                        <td className="px-5 py-5"><SeverityBadge severity={finding.severity} /></td>
                                        <td className="px-5 py-5 font-medium leading-relaxed text-gray-700">{finding.evidence}</td>
                                        <td className="px-5 py-5 font-medium leading-relaxed text-gray-700">{finding.fix}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Cards on phones, so nothing scrolls sideways */}
                    <ul className="mt-6 space-y-4 md:hidden">
                        {FINDINGS.map((finding) => (
                            <li key={finding.id} className="rounded-sm border border-gray-100 bg-white p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">{finding.id}</span>
                                    <SeverityBadge severity={finding.severity} />
                                </div>
                                <h3 className="mt-3 text-lg font-black tracking-tight text-black">{finding.title}</h3>
                                <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Evidence</p>
                                <p className="mt-1 font-medium leading-relaxed text-gray-700">{finding.evidence}</p>
                                <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Fix</p>
                                <p className="mt-1 font-medium leading-relaxed text-gray-700">{finding.fix}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-14" aria-labelledby="passed">
                    <h2 id="passed" className={H2}>Passed</h2>
                    <p className="mt-3 font-medium text-gray-600">No issue found in these areas.</p>
                    <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {PASSED.map((check) => (
                            <li key={check.area} className="flex gap-4 rounded-sm border border-gray-100 bg-white p-6">
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
                                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                                </span>
                                <div>
                                    <h3 className="font-black text-black">{check.area}: Passed</h3>
                                    <p className="mt-1 font-medium leading-relaxed text-gray-700">{check.result}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-14" aria-labelledby="next">
                    <h2 id="next" className={H2}>Next steps</h2>
                    <ol className="mt-6 list-decimal space-y-3 pl-6 font-medium leading-relaxed text-gray-700">
                        {NEXT_STEPS.map((step) => (
                            <li key={step}>{step}</li>
                        ))}
                    </ol>
                </section>

                <div className="mt-14 rounded-sm bg-black p-8 text-white sm:p-10">
                    <h2 className="text-2xl font-black tracking-tight md:text-3xl">Want this for your website?</h2>
                    <p className="mt-3 max-w-2xl font-medium leading-relaxed text-gray-300">
                        The free quick check looks at the same kind of things and sends you a 1-page summary. It needs nothing but your
                        website address.
                    </p>
                    <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                        <CtaLink href="/security#request" location="sample_report_cta" variant="onDark" large className="w-full sm:w-auto">
                            Get a free quick check
                        </CtaLink>
                    </div>
                </div>

                <p className="mt-8 text-sm font-medium text-gray-600">
                    <Link href={SECURITY_PATH} className="font-bold text-black underline underline-offset-4">
                        Back to website security
                    </Link>
                </p>
            </div>
        </main>
    );
}
