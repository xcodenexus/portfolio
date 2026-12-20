import type { Metadata } from "next";
import Link from "next/link";
import CtaLink from "@/components/playbook/CtaLink";
import SectionLabel from "@/components/ui/SectionLabel";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SECURITY_AUTHORIZATION_PATH, SECURITY_PATH } from "@/content/security";
import { CONTACT_EMAIL } from "@/lib/site";
import { WHATSAPP_URL } from "@/lib/playbook-config";

export const metadata: Metadata = {
    title: { absolute: "Verify your website ownership | XcodeNexus" },
    description: "How to prove you own your website before a security review.",
    robots: { index: false, follow: false },
};

const CODE_EXAMPLE = "xcodenexus-verify=XXXX";

const RECORD_FIELDS = [
    { field: "Type", value: "TXT" },
    { field: "Name / Host", value: "@ (or leave it blank, or type your domain, depending on the panel)" },
    { field: "Value / Content", value: CODE_EXAMPLE },
    { field: "TTL", value: "Automatic, or the lowest option" },
] as const;

const PROVIDERS = [
    {
        name: "Whogohost",
        steps: "Log in to your client area, open your domain, then open its DNS management (or the Zone Editor if your plan uses cPanel). Add a new TXT record.",
    },
    {
        name: "Qservers",
        steps: "Log in to your client area and open DNS management for the domain, or open the Zone Editor in cPanel. Add a new TXT record.",
    },
    {
        name: "Namecheap",
        steps: "Domain List, then Manage next to your domain, then the Advanced DNS tab. Choose Add New Record and pick TXT Record.",
    },
    {
        name: "Cloudflare",
        steps: "Choose your domain, open DNS, then Records. Choose Add record, set the type to TXT.",
    },
    {
        name: "GoDaddy",
        steps: "My Products, then DNS next to your domain. Choose Add New Record and set the type to TXT.",
    },
    {
        name: "Any other provider",
        steps: "Look for DNS, DNS management, Zone Editor or Advanced DNS. Add a TXT record using the values above.",
    },
] as const;

const CARD = "rounded-sm border border-gray-100 bg-white p-6 sm:p-8";

export default function VerifyPage() {
    const whatsapp = `${WHATSAPP_URL}?text=${encodeURIComponent("Hi XcodeNexus, I've added the verification record to my domain.")}`;
    return (
        <main className="bg-[#F8F7F2] px-6 pb-24 pt-36 lg:px-20 lg:pt-44">
            <div className="mx-auto max-w-3xl">
                <SectionLabel tone="muted" className="mb-8">Website security</SectionLabel>
                <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-black md:text-5xl">Verify your website ownership</h1>
                <p className="mt-6 text-lg font-medium leading-relaxed text-gray-600">
                    Before we send you a security report, we need to know the site is yours. It takes about five minutes and nothing is
                    installed on your site.
                </p>

                <section className="mt-14" aria-labelledby="dns">
                    <h2 id="dns" className="text-2xl font-black tracking-tight text-black md:text-3xl">Option 1: add a TXT record</h2>
                    <ol className="mt-6 space-y-3 font-medium leading-relaxed text-gray-700">
                        <li className={CARD}>
                            <strong className="text-black">1. We send you a code.</strong> It looks like{" "}
                            <code className="rounded bg-[#F8F7F2] px-2 py-1 font-bold text-black">{CODE_EXAMPLE}</code>, with your own
                            characters in place of the Xs.
                        </li>
                        <li className={CARD}>
                            <strong className="text-black">2. Add it as a TXT record</strong> at the company where you manage your domain&apos;s DNS.
                            Use these values:
                            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
                                {RECORD_FIELDS.map((row) => (
                                    <div key={row.field} className="contents">
                                        <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">{row.field}</dt>
                                        <dd className="font-bold text-black">{row.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </li>
                        <li className={CARD}>
                            <strong className="text-black">3. Tell us it is added.</strong> Message us on WhatsApp or email{" "}
                            <a className="font-bold text-black underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                            DNS changes can take a few minutes, sometimes longer, to show up.
                        </li>
                        <li className={CARD}>
                            <strong className="text-black">4. We confirm, and you can delete the record.</strong> Once we have seen it, the
                            record has done its job and you can remove it.
                        </li>
                    </ol>
                </section>

                <section className="mt-14" aria-labelledby="providers">
                    <h2 id="providers" className="text-2xl font-black tracking-tight text-black md:text-3xl">Where to add it</h2>
                    <p className="mt-4 font-medium leading-relaxed text-gray-600">
                        Menu names change from time to time, so treat these as a guide. If you get stuck, message us and we will walk you
                        through it.
                    </p>
                    <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {PROVIDERS.map((provider) => (
                            <li key={provider.name} className={CARD}>
                                <h3 className="text-lg font-black tracking-tight text-black">{provider.name}</h3>
                                <p className="mt-2 font-medium leading-relaxed text-gray-600">{provider.steps}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-14" aria-labelledby="email">
                    <h2 id="email" className="text-2xl font-black tracking-tight text-black md:text-3xl">Option 2: reply from your own domain</h2>
                    <p className="mt-4 font-medium leading-relaxed text-gray-600">
                        If you cannot change DNS, reply to our email from an address on the domain you want reviewed, for example{" "}
                        <strong className="text-black">you@yourbusiness.com</strong>. A free Gmail or Yahoo address cannot prove you own a
                        domain, so it does not count for this.
                    </p>
                </section>

                <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                    <CtaLink href={whatsapp} location="security_verify_whatsapp" variant="onWhite" large newTab className="w-full sm:w-auto">
                        <WhatsAppIcon size={18} className="mr-2" /> Tell us on WhatsApp
                    </CtaLink>
                    <CtaLink href={SECURITY_PATH} location="security_verify_back" variant="ghost" large className="w-full sm:w-auto">
                        Back to website security
                    </CtaLink>
                </div>

                <p className="mt-10 text-sm font-medium leading-relaxed text-gray-600">
                    Before any review beyond the free quick check, we also agree the scope in writing. See the{" "}
                    <Link href={SECURITY_AUTHORIZATION_PATH} className="font-bold text-black underline underline-offset-4">
                        scope and authorization form
                    </Link>
                    .
                </p>
            </div>
        </main>
    );
}
