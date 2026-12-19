"use client";

import { useEffect } from "react";

/** Starts each fresh page load at the top, unless the URL points at a section (e.g. /#contact). */
export default function ScrollToTop() {
    useEffect(() => {
        if (window.location.hash) return;
        window.scrollTo(0, 0);
    }, []);
    return null;
}
