import { PORTFOLIO_URL, PRICE_LABEL, REFUND_TEXT } from "@/lib/playbook-config";
import Reveal from "@/components/ui/Reveal";
import BuyButton from "./BuyButton";
import { type FaqItem } from "./Faq";

const YOU_GET = [
    "The full 46-page PDF",
    "Five paths to your first client",
    "12 copy-ready prompts",
    "Outreach scripts",
    "Nigeria payout guide (Payoneer, Grey, local payments)",
    "A scam-safety chapter",
    "A 30-day plan",
];

export const PLAYBOOK_FAQS: readonly FaqItem[] = [
    {
        q: "Do I need experience?",
        a: "No. The playbook is written for beginners. If you can use a phone or laptop and follow steps, you can start.",
    },
    {
        q: "Do I need money to start?",
        a: "You don't need a big budget. The playbook focuses on free or low-cost tools. You will need data and a phone or laptop. Some optional tools have paid plans.",
    },
    {
        q: "Is it only for Nigeria?",
        a: "No. The ideas work anywhere. The payout guide covers options for Nigerians (Payoneer, Grey and local payments), and the examples are written with Nigerian readers in mind.",
    },
    {
        q: "Which path should I choose?",
        a: "Pick the one that matches your skills and how you like to work. Start with one path, not all five.",
    },
    {
        q: "Is income guaranteed?",
        a: "No. Results depend on your effort, your skills and your market. This is educational content, not a promise of income.",
    },
    {
        q: "What format is it?",
        a: "A 46-page PDF. You get an instant download after payment on Selar. It works on a phone, tablet or laptop.",
    },
    {
        q: "What about refunds?",
        a: REFUND_TEXT,
    },
];

const H2 = "text-h2";

export function PriceSection() {
    return (
        <section className="border-t border-line bg-paper px-6 py-24 md:py-32">
            <Reveal className="mx-auto max-w-xl">
                <div className="rounded-2xl border border-ink bg-surface p-7 text-center md:p-10">
                    <p className="mb-5 text-label text-muted">Instant PDF download via Selar</p>
                    <h2 className={`${H2} text-ink`}>Get the Playbook</h2>
                    <p className="mt-5 font-mono text-3xl font-medium text-ink">{PRICE_LABEL}</p>
                    <p className="mt-2 text-sm text-muted">One payment. No subscription.</p>
                    <ul className="mx-auto mt-8 max-w-sm space-y-2.5 border-t border-line pt-6 text-left text-body">
                        {YOU_GET.map((item) => (
                            <li key={item} className="flex gap-3">
                                <span aria-hidden="true" className="text-ink">✓</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    <BuyButton location="price_box" large className="mt-10 w-full">
                        Get the Playbook
                    </BuyButton>
                    <p className="mt-4 text-sm text-muted">Payment is handled securely by Selar.</p>
                </div>
            </Reveal>
        </section>
    );
}

export function AuthorSection() {
    return (
        <section className="border-t border-line bg-paper px-6 py-24 md:py-32">
            <Reveal className="mx-auto flex max-w-3xl flex-col gap-6 rounded-2xl border border-line bg-surface p-7 md:flex-row md:items-center md:p-10">
                <span
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-full border border-line font-mono text-lg text-ink"
                >
                    XN
                </span>
                <div>
                    <h2 className="text-ink text-h2">About the author</h2>
                    <p className="mt-3 text-label text-muted">XcodeNexus: Build. Secure. Scale.</p>
                    <p className="mt-3 text-lg leading-relaxed text-body">
                        I&apos;m a solo full-stack developer with a cybersecurity background. I build
                        websites and web apps for clients.
                    </p>
                    <a
                        href={PORTFOLIO_URL}
                        className="mt-5 inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4"
                    >
                        See my portfolio
                    </a>
                </div>
            </Reveal>
        </section>
    );
}
