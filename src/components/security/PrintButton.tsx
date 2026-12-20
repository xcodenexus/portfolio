"use client";

import { Download } from "lucide-react";

/** Opens the browser print dialog. Choosing "Save as PDF" there gives a PDF of the page. */
export default function PrintButton({ label = "Download as PDF" }: { label?: string }) {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]"
        >
            <Download size={16} aria-hidden="true" /> {label}
        </button>
    );
}
