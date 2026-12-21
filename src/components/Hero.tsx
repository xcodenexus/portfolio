import OwnGradeCard, { type HeroGrade } from "@/components/OwnGradeCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buttonClass } from "@/components/ui/button-styles";
import { CONTAINER } from "@/components/ui/layout";
import { HERO_HEADLINE, HERO_SUBHEAD, HERO_TRUST } from "@/content/home";
import { SECURITY_CHECK_LINK, WHATSAPP_CTA } from "@/lib/site";

interface HeroProps {
    /** Our own site's grade from the free checker. Null when the check could not run: the card is then left out. */
    ownGrade: HeroGrade | null;
}

export default function Hero({ ownGrade }: HeroProps) {
    return (
        <section id="home" className="bg-paper px-6 pb-20 pt-32 md:pb-28">
            <div className={CONTAINER}>
                {/* Rendered visible on the server; only the rise animates, so the headline never waits for JavaScript. */}
                <div className="animate-rise">
                    <p className="mb-6 text-label text-muted">XcodeNexus — Build. Secure. Scale.</p>
                    <h1 className="max-w-5xl text-display text-ink">{HERO_HEADLINE}</h1>
                </div>

                <div className="mt-10 grid grid-cols-1 items-start gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <p className="text-lead max-w-[52ch]">{HERO_SUBHEAD}</p>
                        <div className="mt-9">
                            <a
                                href={WHATSAPP_CTA.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${buttonClass("primary", "lg")} w-full sm:w-auto`}
                            >
                                <WhatsAppIcon size={18} /> {WHATSAPP_CTA.name}
                            </a>
                        </div>
                        <ul aria-label="Why businesses work with us" className="mt-8 flex flex-wrap gap-x-2 gap-y-1 text-label text-muted">
                            {HERO_TRUST.map((point, index) => (
                                <li key={point}>
                                    {point}
                                    {index < HERO_TRUST.length - 1 && <span aria-hidden="true"> ·</span>}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {ownGrade && (
                        <div className="lg:col-span-5 lg:justify-self-end">
                            <OwnGradeCard result={ownGrade} checkHref={SECURITY_CHECK_LINK.href} />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
