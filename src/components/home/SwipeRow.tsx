"use client";

import { useId, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button-styles";

/** Gap between cards on phones, in pixels: matches gap-4 below. */
const GAP_PX = 16;

interface SwipeRowProps {
    count: number;
    label: string;
    /**
     * Tablets and up show only this many cards until "Show all" is pressed. The cards after it hide themselves
     * with `md:group-data-[collapsed]/swipe:hidden`. Phones always swipe through every card.
     */
    initialCount?: number;
    /** The "Show all" button text, e.g. "Show all 8 sample websites". */
    showAllLabel?: string;
    /** The cards, as <li> elements sized `w-[82%] shrink-0 snap-start md:w-auto`. */
    children: React.ReactNode;
}

/**
 * Phones: a swipe row where the next card peeks in, with dots that follow the scroll.
 * Tablet and up: a plain grid, no dots, optionally starting with only the first few cards.
 */
export default function SwipeRow({ count, label, initialCount, showAllLabel = "Show all", children }: SwipeRowProps) {
    const listRef = useRef<HTMLUListElement>(null);
    const listId = useId();
    const [active, setActive] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const collapsed = initialCount !== undefined && count > initialCount && !expanded;

    function onScroll() {
        const list = listRef.current;
        const first = list?.firstElementChild;
        if (!list || !(first instanceof HTMLElement)) return;
        const step = first.offsetWidth + GAP_PX;
        setActive(Math.min(count - 1, Math.round(list.scrollLeft / step)));
    }

    /** Shows every card, then moves focus to the first new one, because the button it came from goes away. */
    function showAll() {
        setExpanded(true);
        requestAnimationFrame(() => {
            listRef.current?.children[initialCount ?? 0]?.querySelector<HTMLElement>("a, button")?.focus();
        });
    }

    return (
        <>
            <ul
                id={listId}
                ref={listRef}
                onScroll={onScroll}
                aria-label={label}
                data-collapsed={collapsed ? "" : undefined}
                // relative: keeps absolutely positioned children (like sr-only text) inside the scroll box, so they cannot widen the page.
                className="group/swipe relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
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
            {collapsed && (
                <div className="mt-8 hidden justify-center md:flex">
                    <button type="button" aria-controls={listId} aria-expanded="false" onClick={showAll} className={buttonClass("secondary", "md")}>
                        {showAllLabel}
                    </button>
                </div>
            )}
        </>
    );
}
