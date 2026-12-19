import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import {
    BUILD_WEBSITES_COVER,
    BUILD_WEBSITES_FULL_TITLE,
    BUILD_WEBSITES_PRICE_LABEL,
    BUILD_WEBSITES_SELAR_URL,
    BUILD_WEBSITES_URL,
} from "@/lib/playbook-config";

/** Strip that sits directly after Services, for visitors who would rather learn to build it themselves. */
export default function BuildItYourself() {
    return (
        <section aria-labelledby="build-it-yourself" className="py-20 px-6 lg:px-20 bg-white border-y border-gray-100">
            <Reveal className="max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
                    <div className="relative mx-auto md:mx-0 w-32 sm:w-40 shrink-0">
                        <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-sm border-2 border-accent" />
                        <div className="relative aspect-[420/595] overflow-hidden rounded-sm bg-[#F8F7F2] shadow-xl shadow-black/10">
                            <Image
                                src={BUILD_WEBSITES_COVER}
                                alt={`Cover of ${BUILD_WEBSITES_FULL_TITLE}`}
                                fill
                                sizes="160px"
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <SectionLabel className="mb-5 justify-center md:justify-start">Prefer to build it yourself?</SectionLabel>
                        <h2 id="build-it-yourself" className="text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight mb-5">
                            Start building your own website
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed font-medium max-w-2xl mx-auto md:mx-0">
                            A beginner&apos;s guide to building real websites with AI. No coding experience needed. {BUILD_WEBSITES_PRICE_LABEL}.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-x-8 gap-y-4">
                            <Link
                                href={BUILD_WEBSITES_URL}
                                className="inline-flex min-h-12 items-center gap-2 bg-accent-strong text-white px-10 py-5 rounded-full font-black text-sm tracking-widest uppercase hover:bg-black transition-all shadow-xl shadow-accent/20"
                            >
                                Start building your own website <ArrowUpRight size={18} strokeWidth={3} />
                            </Link>
                            <a
                                href={BUILD_WEBSITES_SELAR_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-2 text-black font-black text-xs tracking-[0.2em] uppercase hover:text-accent transition-colors group"
                            >
                                Get it on Selar
                                <ArrowUpRight size={16} strokeWidth={3} className="text-accent group-hover:translate-x-0.5 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
