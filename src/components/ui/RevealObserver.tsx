"use client";

import { useEffect } from "react";
import { REVEAL_ROOT_MARGIN } from "@/lib/motion";

const PENDING = "[data-reveal]:not([data-revealed])";

function reveal(element: Element): void {
    element.setAttribute("data-revealed", "");
}

/**
 * Starts every <Reveal> once it comes near the viewport. One observer for the whole
 * site instead of one animation component per element, which keeps hydration light.
 * Elements added later (route changes, "More projects", tab panels) are picked up too.
 */
export default function RevealObserver() {
    useEffect(() => {
        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(PENDING).forEach(reveal);
            return;
        }

        const intersection = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    reveal(entry.target);
                    intersection.unobserve(entry.target);
                }
            },
            { rootMargin: REVEAL_ROOT_MARGIN },
        );

        const observeWithin = (root: ParentNode) => root.querySelectorAll(PENDING).forEach((el) => intersection.observe(el));
        observeWithin(document);

        const mutations = new MutationObserver((records) => {
            for (const record of records) {
                record.addedNodes.forEach((node) => {
                    if (!(node instanceof Element)) return;
                    if (node.matches(PENDING)) intersection.observe(node);
                    observeWithin(node);
                });
            }
        });
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            intersection.disconnect();
            mutations.disconnect();
        };
    }, []);

    return null;
}
