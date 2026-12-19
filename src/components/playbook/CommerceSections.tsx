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

const H2 = "text-3xl md:text-5xl font-black leading-[1.1] tracking-tight";

export function PriceSection() {
    return (
        <section className="bg-white px-6 py-24 lg:px-20">
            <Reveal className="relative mx-auto max-w-xl">
                <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent-strong px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-accent/20">
                    Instant PDF download via Selar
                </span>
                <div className="rounded-sm border border-gray-100 bg-[#F8F7F2] p-6 pt-12 text-center shadow-xl shadow-black/5 md:p-10 md:pt-14">
                    <h2 className={`${H2} text-black`}>Get the Playbook</h2>
                    <p className="mt-5 text-6xl font-black tracking-tighter text-accent-large">{PRICE_LABEL}</p>
                    <p className="mt-2 text-sm font-bold text-gray-500">One payment. No subscription.</p>
                    <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left font-medium text-black">
                        {YOU_GET.map((item) => (
                            <li key={item} className="flex gap-3">
                                <span aria-hidden="true" className="font-black text-accent">✓</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    <BuyButton location="price_box" large className="mt-10 w-full">
                        Get the Playbook
                    </BuyButton>
                    <p className="mt-4 text-sm font-medium text-gray-500">Payment is handled securely by Selar.</p>
                </div>
            </Reveal>
        </section>
    );
}

export function AuthorSection() {
    return (
        <section className="bg-[#F8F7F2] px-6 py-24 lg:px-20">
            <Reveal className="mx-auto flex max-w-3xl flex-col gap-6 rounded-sm border border-gray-100 bg-white p-8 md:flex-row md:items-center md:p-10">
                <span
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-full bg-black text-xl font-black text-accent"
                >
                    XN
                </span>
                <div>
                    <h2 className="text-3xl font-black leading-[1.1] tracking-tight text-black md:text-4xl">About the author</h2>
                    <p className="mt-3 font-black text-accent-strong">XcodeNexus: Build. Secure. Scale.</p>
                    <p className="mt-3 text-lg font-medium leading-relaxed text-gray-500">
                        I&apos;m a solo full-stack developer with a cybersecurity background. I build
                        websites and web apps for clients.
                    </p>
                    <a
                        href={PORTFOLIO_URL}
                        className="mt-5 inline-flex min-h-11 items-center text-[10px] font-black uppercase tracking-[0.2em] text-black underline decoration-accent decoration-2 underline-offset-8 hover:text-accent focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                        See my portfolio
                    </a>
                </div>
            </Reveal>
        </section>
    );
}
