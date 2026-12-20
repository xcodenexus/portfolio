import { ArrowUpRight } from "lucide-react";
import CtaLink from "@/components/playbook/CtaLink";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/ui/Reveal";
import { CONTAINER } from "@/components/ui/layout";

interface CtaAction {
    href: string;
    label: string;
    /** Sent with the click event. */
    location: string;
    newTab?: boolean;
    rel?: string;
    /** Show the WhatsApp icon (for wa.me links). */
    whatsapp?: boolean;
}

interface FinalCtaProps {
    title: React.ReactNode;
    text?: React.ReactNode;
    primary: CtaAction;
    secondary?: CtaAction;
    /** Extra content under the buttons, e.g. a price note. */
    children?: React.ReactNode;
    id?: string;
}

/** The one dark call-to-action block, used at the end of every page. */
export default function FinalCta({ title, text, primary, secondary, children, id }: FinalCtaProps) {
    return (
        <section id={id} className="bg-paper px-6 pb-24 md:pb-32">
            <Reveal className={`${CONTAINER} rounded-2xl bg-ink-surface px-7 py-14 text-white md:px-14 md:py-20`}>
                <h2 className="max-w-3xl text-h2 text-white">{title}</h2>
                {text && <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-gray-300">{text}</p>}
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <CtaLink href={primary.href} location={primary.location} variant="onDark" large newTab={primary.newTab} rel={primary.rel} className="w-full sm:w-auto">
                        {primary.whatsapp && <WhatsAppIcon size={18} />}
                        {primary.label}
                        {!primary.whatsapp && <ArrowUpRight size={18} aria-hidden="true" />}
                    </CtaLink>
                    {secondary && (
                        <CtaLink
                            href={secondary.href}
                            location={secondary.location}
                            variant="ghostDark"
                            large
                            newTab={secondary.newTab}
                            rel={secondary.rel}
                            className="w-full sm:w-auto"
                        >
                            {secondary.whatsapp && <WhatsAppIcon size={18} />}
                            {secondary.label}
                        </CtaLink>
                    )}
                </div>
                {children}
            </Reveal>
        </section>
    );
}
