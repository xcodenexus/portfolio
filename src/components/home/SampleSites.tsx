import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SwipeRow from "@/components/home/SwipeRow";
import { TILE } from "@/components/ProjectTile";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SectionHeader } from "@/components/ui/Section";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import { SAMPLE_SITES_COPY as COPY, sampleSiteLabel, type PublishedSampleSite } from "@/content/sample-sites";
import { WHATSAPP_CTA, whatsappLink } from "@/lib/site";

function SampleSiteCard({ site }: { site: PublishedSampleSite }) {
    const label = sampleSiteLabel(site);
    return (
        <li className="w-[82%] shrink-0 snap-start md:w-auto">
            <article className={TILE}>
                <div className="border-b border-line bg-paper">
                    {/* A thin browser bar over the screenshot */}
                    <div aria-hidden="true" className="flex h-6 items-center gap-1 border-b border-line bg-surface px-3">
                        <span className="size-1.5 rounded-full bg-line-strong" />
                        <span className="size-1.5 rounded-full bg-line-strong" />
                        <span className="size-1.5 rounded-full bg-line-strong" />
                    </div>
                    <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3]">
                        <Image
                            src={site.screenshot}
                            alt={`Sample website design for a ${label.toLowerCase()} business, phone view`}
                            fill
                            loading="lazy"
                            sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 82vw"
                            className="object-cover object-top"
                        />
                        <span className={`absolute left-3 top-3 bg-surface ${TAG}`}>Sample design</span>
                    </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-label text-muted">{label}</h3>
                    <p className="mt-2 leading-relaxed text-body">{site.description}</p>
                    <ul aria-label="Features" className="mt-4 flex flex-wrap gap-1.5">
                        {site.tags.map((tag) => (
                            <li key={tag} className={TAG}>
                                {tag}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-auto flex flex-col gap-2 pt-6">
                        <a href={site.url} target="_blank" rel="noopener noreferrer" className={`${buttonClass("secondary", "md")} w-full`}>
                            View demo<span className="sr-only">: {label} (opens in a new tab)</span>
                        </a>
                        <a
                            href={whatsappLink(`Hi XcodeNexus, I'd like a website like your ${site.trade.toLowerCase()} sample design.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${buttonClass("ink", "md")} w-full`}
                        >
                            Get one like this<span className="sr-only"> on WhatsApp</span>
                        </a>
                    </div>
                </div>
            </article>
        </li>
    );
}

interface SampleSitesProps {
    index: number;
    sites: readonly PublishedSampleSite[];
}

/** Demo designs for service businesses, kept apart from real client work. Hidden while no site is ready. */
export default function SampleSites({ index, sites }: SampleSitesProps) {
    if (sites.length === 0) return null;
    return (
        <section id="samples" className={`border-t border-line bg-paper ${SECTION}`}>
            <div className={CONTAINER}>
                <SectionHeader index={index} label={COPY.label} title={COPY.title} lead={COPY.lead} />
                <SwipeRow count={sites.length} label="Sample website designs">
                    {sites.map((site) => (
                        <SampleSiteCard key={site.id} site={site} />
                    ))}
                </SwipeRow>
                <p className="mt-8 text-sm text-muted">{COPY.note}</p>
                <div className="mt-8 flex flex-col gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
                    <p className="font-medium text-ink">{COPY.ctaText}</p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                        <a href={WHATSAPP_CTA.href} target="_blank" rel="noopener noreferrer" className={`${buttonClass("primary", "md")} w-full sm:w-auto`}>
                            <WhatsAppIcon size={16} /> {WHATSAPP_CTA.name}
                        </a>
                        <Link href="#projects" className={`${TEXT_LINK} text-[15px]`}>
                            See real client work <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
