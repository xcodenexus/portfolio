import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECURITY_PATH } from "@/content/security";

/** Slim strip under the hero that points to the security review page. */
export default function SecurityBanner() {
    return (
        <aside aria-label="Website security reviews" className="bg-black px-6 py-3 text-white lg:px-20">
            <Link
                href={SECURITY_PATH}
                className="mx-auto flex min-h-11 max-w-[1400px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-bold tracking-wide hover:text-gray-300 focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
            >
                <span className="rounded-full bg-accent-strong px-3 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-white">New</span>
                <span>Website security reviews.</span>
                <span className="inline-flex items-center gap-1 font-black underline underline-offset-4">
                    Get a free quick check <ArrowRight size={14} aria-hidden="true" />
                </span>
            </Link>
        </aside>
    );
}
