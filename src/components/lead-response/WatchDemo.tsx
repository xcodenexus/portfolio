"use client";

import { useEffect, useId, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { X } from "lucide-react";
import DemoFilm from "@/components/lead-response/DemoFilm";

interface WatchDemoProps {
    /** Classes for the button that opens the demo. */
    className: string;
    /** Where the button is, for analytics, e.g. "home_hero". */
    location: string;
    /** Show "See how it works" on the end card. Off on the Lead Response page itself. */
    showPageLink?: boolean;
    children: React.ReactNode;
}

/**
 * A button that opens the animated Lead Response demo in a dialog. The demo only exists while the dialog is
 * open, so nothing runs in the background. Escape, the close button or a click outside closes it.
 */
export default function WatchDemo({ className, location, showPageLink = true, children }: WatchDemoProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!open || !dialog) return;
        dialog.showModal();
        // Keep the page behind still while the demo is open.
        document.documentElement.classList.add("overflow-hidden");
        return () => document.documentElement.classList.remove("overflow-hidden");
    }, [open]);

    function openDemo() {
        setOpen(true);
        track("demo_open", { location });
    }

    return (
        <>
            <button type="button" aria-haspopup="dialog" onClick={openDemo} className={className}>
                {children}
            </button>
            <dialog
                ref={dialogRef}
                aria-labelledby={titleId}
                onClose={() => setOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-ink/70 md:m-auto md:h-fit md:max-h-[calc(100dvh-48px)] md:w-[min(1040px,calc(100vw-48px))]"
            >
                {open && (
                    <div className="flex h-full flex-col overflow-y-auto bg-surface p-4 md:h-auto md:rounded-2xl md:p-6">
                        <div className="mb-4 flex items-start justify-between gap-4">
                            <div>
                                <h2 id={titleId} className="text-h3 text-ink">
                                    How the AI Lead Response System works
                                </h2>
                                <p className="mt-1 text-sm text-muted">A 40-second demo with a fictional business.</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => dialogRef.current?.close()}
                                className="grid size-11 shrink-0 place-items-center rounded-[10px] border border-line text-ink transition-colors hover:border-line-strong"
                            >
                                <X size={18} aria-hidden="true" />
                                <span className="sr-only">Close the demo</span>
                            </button>
                        </div>
                        <DemoFilm showPageLink={showPageLink} />
                    </div>
                )}
            </dialog>
        </>
    );
}
