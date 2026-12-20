import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { SECURITY_CHECK_LINK } from "@/lib/site";
import { getOwnGrade } from "@/lib/security-check/own-grade";

interface Proof {
    value: string;
    caption: string;
    action?: { label: string; href: string };
}

/** Credentials and facts. Nothing here is a claim we cannot back up: the grade is computed, the rest is our own record. */
export default async function ProofStrip() {
    const own = await getOwnGrade();

    const items: Proof[] = [
        { value: "Cisco", caption: "Cybersecurity, IT Essentials and IoT certifications" },
        // TODO(Olakanla): add your TryHackMe profile link here once you have it.
        { value: "TryHackMe", caption: "Hands-on offensive security training" },
        { value: "OWASP Top 10", caption: "The standard our security reviews are built around" },
        ...(own
            ? [
                  {
                      value: `Grade ${own.grade}`,
                      caption: "Our own site, re-checked with our free tool every few hours",
                      action: { label: "Check yours", href: SECURITY_CHECK_LINK.href },
                  },
              ]
            : []),
        // TODO(Olakanla): confirm the "30+" project count is still right.
        { value: "30+", caption: "Projects delivered" },
    ];

    return (
        <section aria-label="Credentials and proof" className="bg-black px-6 py-16 text-white lg:px-20">
            <div className="mx-auto max-w-[1400px]">
                <SectionLabel tone="onDark" className="mb-8">Proof, not promises</SectionLabel>
                <ul className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))" }}>
                    {items.map((item, idx) => (
                        <Reveal as="li" key={item.value} delay={idx * 0.06} className="flex">
                            <div className="flex w-full flex-col rounded-sm border border-white/15 bg-white/5 p-6">
                                <p className="text-2xl font-black tracking-tight text-white">{item.value}</p>
                                <p className="mt-2 text-sm font-medium leading-relaxed text-gray-300">{item.caption}</p>
                                {item.action && (
                                    <Link
                                        href={item.action.href}
                                        className="mt-auto inline-flex min-h-11 items-center pt-3 text-[10px] font-black uppercase tracking-[0.2em] text-accent underline underline-offset-4 hover:text-white"
                                    >
                                        {item.action.label}
                                    </Link>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
