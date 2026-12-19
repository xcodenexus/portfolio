"use client";

import { motion } from "framer-motion";
import {
    REVEAL_ANIMATE,
    REVEAL_INITIAL,
    REVEAL_TRANSITION,
    REVEAL_VIEWPORT,
} from "@/lib/motion";

interface RevealProps {
    children: React.ReactNode;
    /** Seconds to wait, for staggering cards in a row. */
    delay?: number;
    className?: string;
    as?: "div" | "li" | "section" | "article";
}

/** The one scroll reveal used on every section: a gentle fade-up. */
export default function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
    const Tag = motion[as];
    return (
        <Tag
            initial={REVEAL_INITIAL}
            whileInView={REVEAL_ANIMATE}
            viewport={REVEAL_VIEWPORT}
            transition={{ ...REVEAL_TRANSITION, delay }}
            className={className}
        >
            {children}
        </Tag>
    );
}
