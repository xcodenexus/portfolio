import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SwipeRow from "@/components/home/SwipeRow";
import { TILE } from "@/components/ProjectTile";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SectionHeader } from "@/components/ui/Section";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { CONTAINER, SECTION, TAG } from "@/components/ui/layout";
import { SAMPLE_SITES_COPY as COPY, SAMPLE_SITES_INITIAL, sampleSiteLabel, type PublishedSampleSite } from "@/content/sample-sites";
import { WHATSAPP_CTA, whatsappLink } from "@/lib/site";

/** Card widths: a third of the container on desktop, half on tablets, 82% of the screen on phones. */
const DESKTOP_SIZES = "(min-width: 1024px) 370px, 50vw";
const MOBILE_SIZES = "82vw";

/** The laptop screenshot from tablet width up, the phone screenshot below it. */
function SampleShot({ site }: { site: PublishedSampleSite }) {
    const alt = `Screenshot of the top of a sample website for a ${site.trade.toLowerCase()} business${site.city ? ` in ${site.city}` : ""}`;
    const {
        props: { srcSet: desktopSrcSet },
    } = getImageProps({ alt, src: site.screenshots.desktop, width: 1280, height: 960, sizes: DESKTOP_SIZES });
    const { props: mobileProps } = getImageProps({ alt, src: site.screenshots.mobile, width: 780, height: 976, sizes: MOBILE_SIZES });
    return (
        <picture>
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes={DESKTOP_SIZES} />
            <img {...mobileProps} alt={alt} className="absolute inset-0 size-full object-cover object-top" />
        </picture>
    );
}

function SampleSiteCard({ site, extra }: { site: PublishedSampleSite; extra: boolean }) {
    const label = sampleSiteLabel(site);
    return (
        // Cards past the first few hide on tablets and up until "Show all" (SwipeRow sets data-collapsed on the list).
        <li className={`w-[82%] shrink-0 snap-start md:w-auto ${extra ? "md:group-data-[collapsed]/swipe:hidden" : ""}`}>
            <article className={TILE}>
                <div className="border-b border-line bg-paper">
                    {/* A thin browser bar over the screenshot */}
                    <div aria-hidden="true" className="flex h-6 items-center gap-1 border-b border-line bg-surface px-3">
                        <span className="size-1.5 rounded-full bg-line-strong" />
                        <span className="size-1.5 rounded-full bg-line-strong" />
                        <span className="size-1.5 rounded-full bg-line-strong" />
                    </div>
                    <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3]">
                        <SampleShot site={site} />
                        <span className={`absolute bottom-3 left-3 bg-surface ${TAG}`}>Sample design</span>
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
                <SwipeRow
                    count={sites.length}
                    label="Sample website designs"
                    initialCount={SAMPLE_SITES_INITIAL}
                    showAllLabel={`Show all ${sites.length} sample websites`}
                >
                    {sites.map((site, index) => (
                        <SampleSiteCard key={site.id} site={site} extra={index >= SAMPLE_SITES_INITIAL} />
                    ))}
                </SwipeRow>
                <p className="mt-8 text-sm text-muted">{COPY.note}</p>
                <div className="mt-8 flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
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
