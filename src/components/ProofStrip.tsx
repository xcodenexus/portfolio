import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Stat from "@/components/ui/Stat";
import { CONTAINER, SECTION } from "@/components/ui/layout";
import { SECURITY_CHECK_LINK } from "@/lib/site";
import { getOwnGrade } from "@/lib/security-check/own-grade";

interface Proof {
    value: string;
    caption: string;
    action?: { label: string; href: string };
}

/** Full class names, so Tailwind sees them: one column per figure on desktop, no orphans. */
const GRID: Record<number, string> = {
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
};

/** Credentials and facts. Nothing here is a claim we cannot back up: the grade is computed, the rest is our own record. */
export default async function ProofStrip({ index }: { index: number }) {
    const own = await getOwnGrade();

    const items: Proof[] = [
        { value: "40+", caption: "Projects delivered" },
        ...(own
            ? [
                  {
                      value: `Grade ${own.grade}`,
                      caption: "Our own site, re-checked with our free tool every few hours",
                      action: { label: "Check yours", href: SECURITY_CHECK_LINK.href },
                  },
              ]
            : []),
        { value: "OWASP Top 10", caption: "The standard our security reviews are built around" },
        // TODO(Olakanla): add your TryHackMe profile link here once you have it.
        { value: "Cisco", caption: "Cybersecurity, IT Essentials and IoT certifications, plus TryHackMe offensive security training" },
    ];

    return (
        <section aria-labelledby="proof-title" className={`bg-ink-surface text-white ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionLabel index={index} tone="onDark">Proof</SectionLabel>
                <h2 id="proof-title" className="max-w-3xl text-h2 text-white">Proof, not promises</h2>

                <ul className={`mt-14 grid border-t border-white/15 ${GRID[items.length] ?? GRID[4]}`}>
                    {items.map((item, idx) => (
                        <Reveal
                            as="li"
                            key={item.value}
                            index={idx}
                            className="border-b border-white/15 py-8 pr-6 md:border-b-0 md:border-l md:py-10 md:pl-8 md:first:border-l-0 md:first:pl-0 [&:nth-child(2n)]:pl-6 md:[&:nth-child(2n)]:pl-8"
                        >
                            <Stat value={item.value} caption={item.caption}>
                                {item.action && (
                                    <Link
                                        href={item.action.href}
                                        className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-medium text-white underline underline-offset-4 hover:text-accent"
                                    >
                                        {item.action.label}
                                    </Link>
                                )}
                            </Stat>
                        </Reveal>
                    ))}
                </ul>

                <p className="mt-8 text-sm text-gray-400">Many client projects are under NDA, so only some are shown here.</p>
            </div>
        </section>
    );
}
