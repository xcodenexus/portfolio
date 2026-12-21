"use client";

import { useRef, useState } from "react";

/** Gap between cards on phones, in pixels: matches gap-4 below. */
const GAP_PX = 16;

interface SwipeRowProps {
    count: number;
    label: string;
    /** The cards, as <li> elements sized `w-[82%] shrink-0 snap-start md:w-auto`. */
    children: React.ReactNode;
}

/**
 * Phones: a swipe row where the next card peeks in, with dots that follow the scroll.
 * Tablet and up: a plain grid, no dots.
 */
export default function SwipeRow({ count, label, children }: SwipeRowProps) {
    const listRef = useRef<HTMLUListElement>(null);
    const [active, setActive] = useState(0);

    function onScroll() {
        const list = listRef.current;
        const first = list?.firstElementChild;
        if (!list || !(first instanceof HTMLElement)) return;
        const step = first.offsetWidth + GAP_PX;
        setActive(Math.min(count - 1, Math.round(list.scrollLeft / step)));
    }

    return (
        <>
            <ul
                ref={listRef}
                onScroll={onScroll}
                aria-label={label}
                // relative: keeps absolutely positioned children (like sr-only text) inside the scroll box, so they cannot widen the page.
                className="relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
            >
                {children}
            </ul>
            {count > 1 && (
                <div aria-hidden="true" className="mt-5 flex justify-center gap-1.5 md:hidden">
                    {Array.from({ length: count }, (_, idx) => (
                        <span key={idx} className={`h-1.5 rounded-full transition-all ${idx === active ? "w-5 bg-ink" : "w-1.5 bg-line-strong"}`} />
                    ))}
                </div>
            )}
        </>
    );
}
