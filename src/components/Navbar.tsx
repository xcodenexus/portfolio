"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { CONTACT_LINK, HIRE_LINK, SECTION_LINKS, SECURITY_LINK } from "@/lib/site";
import { LEARN_LINKS } from "@/lib/learn-links";
import Logo from "./Logo";

const SCROLL_THRESHOLD_PX = 50;

const NAV_LINK =
    "text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-accent transition-colors";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function LearnDropdown() {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: PointerEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div ref={wrapperRef} className="relative">
            <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls="learn-menu"
                onClick={() => setOpen((value) => !value)}
                className={`${NAV_LINK} ${FOCUS} inline-flex min-h-11 items-center gap-1.5 ${open ? "text-accent" : ""}`}
            >
                Learn
                <ChevronDown size={12} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <ul
                    id="learn-menu"
                    className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-sm border border-gray-100 bg-white p-2 shadow-xl shadow-black/10"
                >
                    {LEARN_LINKS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={`${FOCUS} flex min-h-11 items-center justify-between gap-3 rounded-sm px-4 py-3 text-sm font-bold normal-case tracking-normal text-black transition-colors hover:bg-[#F8F7F2] hover:text-accent`}
                            >
                                {item.navLabel}
                                {item.kind === "free" && (
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">Free</span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";
    // The homepage starts transparent over the hero. Every other page needs a solid bar.
    const isSolid = scrolled || !isHome;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = useCallback(() => setIsOpen(false), []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-20 ${
                isSolid ? "bg-white/90 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-6"
            }`}
        >
            <nav aria-label="Main" className="max-w-[1400px] mx-auto flex justify-between items-center">
                <Link href="/" aria-label="XCODE NEXUS, home" onClick={closeMenu} className={`${FOCUS} flex min-h-11 items-center`}>
                    <Logo />
                </Link>

                {/* Desktop */}
                <div className="hidden xl:flex gap-8 2xl:gap-10 items-center">
                    {SECTION_LINKS.map((link) => (
                        <Link key={link.name} href={link.href} className={`${NAV_LINK} ${FOCUS}`}>
                            {link.name}
                        </Link>
                    ))}
                    <Link href={SECURITY_LINK.href} className={`${NAV_LINK} ${FOCUS}`}>
                        {SECURITY_LINK.name}
                    </Link>
                    <LearnDropdown />
                    <Link href={CONTACT_LINK.href} className={`${NAV_LINK} ${FOCUS}`}>
                        {CONTACT_LINK.name}
                    </Link>
                    <Link
                        href={HIRE_LINK.href}
                        className="bg-accent-strong text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-lg shadow-accent/10"
                    >
                        {HIRE_LINK.name}
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((value) => !value)}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    className={`xl:hidden -mr-2 flex size-11 items-center justify-center text-foreground ${FOCUS}`}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </nav>

            {/* Mobile menu */}
            {isOpen && (
                <div
                    id="mobile-menu"
                    className="xl:hidden mt-3 -mx-6 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-gray-100 bg-white px-6 py-6"
                >
                    <ul className="flex flex-col">
                        {SECTION_LINKS.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="flex min-h-12 items-center text-sm font-black uppercase tracking-widest hover:text-accent transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href={SECURITY_LINK.href}
                                onClick={closeMenu}
                                className="flex min-h-12 items-center text-sm font-black uppercase tracking-widest hover:text-accent transition-colors"
                            >
                                {SECURITY_LINK.name}
                            </Link>
                        </li>
                        <li className="py-2">
                            <p className="flex min-h-12 items-center text-sm font-black uppercase tracking-widest">Learn</p>
                            <ul className="border-l-2 border-accent/30 pl-4">
                                {LEARN_LINKS.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={closeMenu}
                                            className="flex min-h-11 items-center text-sm font-bold text-gray-700 hover:text-accent transition-colors"
                                        >
                                            {item.navLabel}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </li>
                        <li>
                            <Link
                                href={CONTACT_LINK.href}
                                onClick={closeMenu}
                                className="flex min-h-12 items-center text-sm font-black uppercase tracking-widest hover:text-accent transition-colors"
                            >
                                {CONTACT_LINK.name}
                            </Link>
                        </li>
                    </ul>
                    <Link
                        href={HIRE_LINK.href}
                        onClick={closeMenu}
                        className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white hover:bg-black transition-all"
                    >
                        {HIRE_LINK.name}
                    </Link>
                </div>
            )}
        </header>
    );
}
