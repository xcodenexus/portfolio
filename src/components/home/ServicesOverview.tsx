import Link from "next/link";
import { ArrowUpRight, Bot, Check } from "lucide-react";
import { TILE } from "@/components/ProjectTile";
import Reveal from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import { HOME_SERVICES, HOME_SERVICES_HEADER, type HomeServiceKey } from "@/content/home";

/** A rounded placeholder line in the small service pictures. */
function Bar({ className }: { className: string }) {
    return <span className={`block rounded-full ${className}`} />;
}

/** A window frame that rises from the bottom of the picture area. */
const FRAME = "absolute inset-x-6 bottom-0 top-6 overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-xs";

function WebsitePicture() {
    return (
        <div className={FRAME}>
            <div className="flex h-6 items-center gap-1 border-b border-line px-3">
                {[0, 1, 2].map((dot) => (
                    <span key={dot} className="size-1.5 rounded-full bg-line-strong" />
                ))}
                <Bar className="ml-3 h-2 w-28 bg-paper ring-1 ring-line" />
            </div>
            <div className="grid grid-cols-[1.3fr_1fr] gap-4 p-4">
                <div>
                    <Bar className="h-2.5 w-11/12 bg-ink" />
                    <Bar className="mt-1.5 h-2.5 w-2/3 bg-ink" />
                    <Bar className="mt-3 h-1.5 w-full bg-line-strong" />
                    <Bar className="mt-1 h-1.5 w-4/5 bg-line-strong" />
                    <div className="mt-3 flex gap-1.5">
                        <span className="h-5 w-16 rounded-md bg-ink" />
                        <span className="h-5 w-12 rounded-md border border-line-strong" />
                    </div>
                </div>
                <div className="rounded-lg bg-paper ring-1 ring-line" />
            </div>
        </div>
    );
}

/** Bar heights for the little chart (percent). */
const CHART = [35, 55, 45, 70, 60, 85];

function SoftwarePicture() {
    return (
        <div className={`${FRAME} flex`}>
            <div className="w-16 shrink-0 space-y-2 border-r border-line bg-paper p-3">
                <Bar className="h-1.5 w-full bg-ink" />
                <Bar className="h-1.5 w-4/5 bg-line-strong" />
                <Bar className="h-1.5 w-full bg-line-strong" />
                <Bar className="h-1.5 w-3/5 bg-line-strong" />
            </div>
            <div className="min-w-0 flex-1 p-4">
                <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((stat) => (
                        <div key={stat} className="rounded-md border border-line p-2">
                            <Bar className="h-1 w-2/3 bg-line-strong" />
                            <Bar className="mt-1.5 h-2 w-1/2 bg-ink" />
                        </div>
                    ))}
                </div>
                <div className="mt-3 flex h-14 items-end gap-1.5">
                    {CHART.map((height, index) => (
                        <span
                            key={index}
                            className={`flex-1 rounded-t-sm ${index === CHART.length - 1 ? "bg-ink" : "bg-ink/15"}`}
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function AutomationPicture() {
    return (
        <div className="absolute inset-x-6 top-5 space-y-2 text-[11.5px] leading-snug">
            <p className="ml-auto w-fit max-w-[78%] rounded-2xl rounded-br-md bg-ink px-3 py-2 text-white">Hi, are you open on Saturday?</p>
            <div className="flex items-end gap-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink">
                    <Bot size={13} />
                </span>
                <p className="w-fit max-w-[78%] rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2 text-ink">
                    Yes, 9 am to 4 pm. Want me to book you in?
                </p>
            </div>
            <span className="ml-8 inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted">
                <Check size={11} className="text-ink" /> Booked automatically
            </span>
        </div>
    );
}

function SecurityPicture() {
    return (
        <div className={`${FRAME} p-4`}>
            <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-paper font-mono text-lg text-ink">A</span>
                <div className="min-w-0 flex-1">
                    <Bar className="h-2 w-28 max-w-full bg-ink" />
                    <Bar className="mt-1.5 h-1.5 w-20 max-w-full bg-line-strong" />
                </div>
            </div>
            <ul className="mt-2.5 space-y-1 font-mono text-[10.5px] leading-4 text-muted">
                {["HTTPS", "Security headers", "Software updates"].map((row) => (
                    <li key={row} className="flex items-center justify-between border-t border-line pt-1">
                        {row}
                        <Check size={12} className="text-ink" />
                    </li>
                ))}
            </ul>
        </div>
    );
}

const PICTURES: Record<HomeServiceKey, () => React.ReactElement> = {
    websites: WebsitePicture,
    software: SoftwarePicture,
    automation: AutomationPicture,
    security: SecurityPicture,
};

/** The four services, each with a small picture of what it is, a line of text, three tags and a link. */
export default function ServicesOverview({ index }: { index: number }) {
    return (
        <section id="services" className={`relative border-t border-line bg-paper ${SECTION}`}>
            {/* Keeps old /#about links working. */}
            <span id="about" aria-hidden="true" className="absolute top-0" />

            <div className={CONTAINER}>
                <SectionHeader index={index} label={HOME_SERVICES_HEADER.label} title={HOME_SERVICES_HEADER.title} lead={HOME_SERVICES_HEADER.lead} />

                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {HOME_SERVICES.map((service, idx) => {
                        const Picture = PICTURES[service.key];
                        return (
                            <Reveal as="li" key={service.key} index={idx} className="group">
                                <article className={TILE}>
                                    <div aria-hidden="true" className="relative h-40 overflow-hidden border-b border-line bg-paper md:h-44">
                                        <Picture />
                                    </div>
                                    <div className="flex flex-1 flex-col p-6 md:p-7">
                                        <h3 className="text-h3 text-ink">{service.title}</h3>
                                        <p className="mt-2 leading-relaxed text-body">{service.text}</p>
                                        <ul aria-label="Includes" className="mt-5 flex flex-wrap gap-1.5">
                                            {service.includes.map((item) => (
                                                <li key={item} className={TAG}>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href={service.href} className={`${TEXT_LINK} mt-auto pt-5 text-[15px]`}>
                                            Learn more<span className="sr-only">: {service.title}</span>
                                            <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                                        </Link>
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
