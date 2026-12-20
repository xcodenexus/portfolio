"use client";

import { Download } from "lucide-react";

/** Opens the browser print dialog. Choosing "Save as PDF" there gives a PDF of the page. */
export default function PrintButton({ label = "Download as PDF" }: { label?: string }) {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-black"
        >
            <Download size={16} aria-hidden="true" /> {label}
        </button>
    );
}
