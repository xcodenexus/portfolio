import type { Metadata } from "next";
import PrintButton from "@/components/security/PrintButton";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
    title: { absolute: "Security review scope and authorization | XcodeNexus" },
    description: "The written scope and authorization agreed before any security review beyond the free quick check.",
    robots: { index: false, follow: false },
};

const BLANK = "border-b border-black/60 inline-block min-w-[14rem] align-baseline";

interface Section {
    title: string;
    body: React.ReactNode;
}

const SECTIONS: readonly Section[] = [
    {
        title: "1. The parties",
        body: (
            <>
                <p>
                    <strong>Reviewer:</strong> XcodeNexus, founded by Olakanla Olayide ({CONTACT_EMAIL}).
                </p>
                <p className="mt-3">
                    <strong>Client (the person or business asking for the review):</strong>
                </p>
                <p className="mt-2">Name: <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-2">Business: <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-2">Email: <span className={BLANK}>&nbsp;</span></p>
            </>
        ),
    },
    {
        title: "2. Systems in scope",
        body: (
            <>
                <p>Only the systems listed here may be tested. This list is filled in for each client.</p>
                <p className="mt-2">Website address(es): <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-2">Other systems (for example an admin area or an API): <span className={BLANK}>&nbsp;</span></p>
            </>
        ),
    },
    {
        title: "3. What is out of scope",
        body: (
            <p>
                Anything not listed in section 2 is out of scope. That includes other websites or servers you share hosting with,
                systems run by other companies (such as your payment provider, your domain registrar or your email provider), and any
                system you do not own or manage.
            </p>
        ),
    },
    {
        title: "4. Testing window",
        body: (
            <>
                <p>Testing happens only inside this window. Outside it, we do not test.</p>
                <p className="mt-2">From (date and time): <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-2">Until (date and time): <span className={BLANK}>&nbsp;</span></p>
            </>
        ),
    },
    {
        title: "5. Allowed and not-allowed methods",
        body: (
            <>
                <p className="font-bold">Allowed:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                    <li>Looking at what a visitor can see: pages, headers, certificates, visible software versions.</li>
                    <li>Checking for exposed files and pages that should not be public.</li>
                    <li>
                        Testing forms and logins against common web weaknesses (the OWASP Top 10), only if section 2 says so and the
                        client has agreed to it in writing.
                    </li>
                </ul>
                <p className="mt-4 font-bold">Not allowed:</p>
                <ul className="mt-2 list-disc space-y-1 pl-6">
                    <li>Denial-of-service testing, or anything meant to overload or take the site down.</li>
                    <li>Social engineering, such as phishing you, your staff or your customers.</li>
                    <li>
                        Reading, copying or keeping real customer data beyond the minimum needed to prove that an issue exists.
                    </li>
                    <li>Testing anything outside the scope in section 2 or outside the window in section 4.</li>
                </ul>
            </>
        ),
    },
    {
        title: "6. Data handling and confidentiality",
        body: (
            <>
                <p>
                    Everything we learn about your systems and your findings is confidential. We share it only with you, and we store
                    it only as long as we need it to do the work and support you afterwards.
                </p>
                <p className="mt-3">
                    We may use AI-assisted tools on non-sensitive technical data, such as headers, version numbers and configuration
                    notes. We never enter your passwords, secret keys or your customers&apos; personal data into third-party AI tools.
                </p>
            </>
        ),
    },
    {
        title: "7. Report delivery",
        body: (
            <p>
                You receive a private report by email, with each finding ranked by severity, the evidence for it and the steps to fix
                it. The report goes only to the client email address in section 1 unless you tell us in writing to send it elsewhere.
            </p>
        ),
    },
    {
        title: "8. No guarantee",
        body: (
            <p>
                A security review reduces risk. It cannot promise that your systems are free of weaknesses or that they cannot be
                attacked. New problems can appear after the review.
            </p>
        ),
    },
    {
        title: "9. Confirmation of authority",
        body: (
            <>
                <p>
                    By signing, the person below confirms that they own the systems in section 2 or have the right to authorise
                    testing of them, and that they agree to this scope.
                </p>
                <p className="mt-4">Name: <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-3">Role: <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-3">Signature: <span className={BLANK}>&nbsp;</span></p>
                <p className="mt-3">Date: <span className={BLANK}>&nbsp;</span></p>
            </>
        ),
    },
];

export default function AuthorizationPage() {
    return (
        <main className="bg-[#F8F7F2] px-6 pb-24 pt-36 text-black print:bg-white print:p-0 lg:px-20 lg:pt-44">
            <div className="mx-auto max-w-3xl">
                <div className="no-print mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-bold text-gray-600">Read this, fill it in with us, then confirm it before any review beyond the free quick check.</p>
                    <PrintButton />
                </div>

                <p
                    role="note"
                    className="mb-10 rounded-sm border-2 border-black bg-white p-4 text-sm font-black uppercase tracking-[0.15em]"
                >
                    This template is not legal advice.
                </p>

                <h1 className="text-4xl font-black leading-[1.1] tracking-tight md:text-5xl">Security review: scope and authorization</h1>
                <p className="mt-6 text-lg font-medium leading-relaxed text-gray-700">
                    This page says what we will test, what we will not, and that the person asking has the right to ask. Nothing beyond
                    the free quick check starts until it is filled in and confirmed.
                </p>

                <div className="mt-12 space-y-10">
                    {SECTIONS.map((section) => (
                        <section key={section.title} className="break-inside-avoid font-medium leading-relaxed text-gray-800">
                            <h2 className="mb-3 text-xl font-black tracking-tight text-black md:text-2xl">{section.title}</h2>
                            {section.body}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
