"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
    ABOUT_LINK,
    CONTACT_LINK,
    SECURITY_CHECK_LINK,
    SERVICE_GROUPS,
    START_PROJECT_LINK,
    WORK_LINK,
} from "@/lib/site";
import { LEARN_LINKS } from "@/lib/learn-links";
import Logo from "./Logo";

const SCROLL_THRESHOLD_PX = 50;

const NAV_LINK =
    "text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-accent transition-colors";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const MENU_ITEM = `${FOCUS} flex min-h-11 items-center justify-between gap-3 rounded-sm px-4 py-3 text-sm font-bold normal-case tracking-normal text-black transition-colors hover:bg-[#F8F7F2] hover:text-accent`;
const MOBILE_LINK = "flex min-h-12 items-center text-sm font-black uppercase tracking-widest hover:text-accent transition-colors";
const MOBILE_SUBLINK = "flex min-h-11 items-center text-sm font-bold text-gray-700 hover:text-accent transition-colors";

interface DropdownProps {
    label: string;
    /** The menu's contents. Rendered inside a <ul>. */
    children: (close: () => void) => React.ReactNode;
}

/** A button that opens a small menu. Closes on outside click, Escape, or choosing a link. */
function Dropdown({ label, children }: DropdownProps) {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const menuId = useId();
    const close = useCallback(() => setOpen(false), []);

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
                aria-controls={menuId}
                onClick={() => setOpen((value) => !value)}
                className={`${NAV_LINK} ${FOCUS} inline-flex min-h-11 items-center gap-1.5 ${open ? "text-accent" : ""}`}
            >
                {label}
                <ChevronDown size={12} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <ul
                    id={menuId}
                    className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-sm border border-gray-100 bg-white p-2 shadow-xl shadow-black/10"
                >
                    {children(close)}
                </ul>
            )}
        </div>
    );
}

function ServicesDropdown() {
    return (
        <Dropdown label="Services">
            {(close) =>
                SERVICE_GROUPS.map((group) => (
                    <li key={group.heading}>
                        <p className="px-4 pb-1 pt-3 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">{group.heading}</p>
                        <ul>
                            {group.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} onClick={close} className={MENU_ITEM}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))
            }
        </Dropdown>
    );
}

function LearnDropdown() {
    return (
        <Dropdown label="Learn">
            {(close) =>
                LEARN_LINKS.map((item) => (
                    <li key={item.href}>
                        <Link href={item.href} onClick={close} className={MENU_ITEM}>
                            {item.navLabel}
                            {item.kind === "free" && (
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">Free</span>
                            )}
                        </Link>
                    </li>
                ))
            }
        </Dropdown>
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
    const flatLinks = [SECURITY_CHECK_LINK, WORK_LINK];
    const trailingLinks = [ABOUT_LINK, CONTACT_LINK];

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
                    <ServicesDropdown />
                    {flatLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={`${NAV_LINK} ${FOCUS}`}>
                            {link.name}
                        </Link>
                    ))}
                    <LearnDropdown />
                    {trailingLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={`${NAV_LINK} ${FOCUS}`}>
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href={START_PROJECT_LINK.href}
                        className="bg-accent-strong text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-lg shadow-accent/10"
                    >
                        {START_PROJECT_LINK.name}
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
                        <li className="py-2">
                            <p className={MOBILE_LINK}>Services</p>
                            <ul className="border-l-2 border-accent/30 pl-4">
                                {SERVICE_GROUPS.flatMap((group) =>
                                    group.links.map((link) => (
                                        <li key={link.href}>
                                            <Link href={link.href} onClick={closeMenu} className={MOBILE_SUBLINK}>
                                                {link.name}
                                                <span className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-accent-strong">{group.heading}</span>
                                            </Link>
                                        </li>
                                    )),
                                )}
                            </ul>
                        </li>
                        {flatLinks.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} onClick={closeMenu} className={MOBILE_LINK}>
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        <li className="py-2">
                            <p className={MOBILE_LINK}>Learn</p>
                            <ul className="border-l-2 border-accent/30 pl-4">
                                {LEARN_LINKS.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href} onClick={closeMenu} className={MOBILE_SUBLINK}>
                                            {item.navLabel}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </li>
                        {trailingLinks.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} onClick={closeMenu} className={MOBILE_LINK}>
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link
                        href={START_PROJECT_LINK.href}
                        onClick={closeMenu}
                        className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-accent-strong px-8 text-xs font-black uppercase tracking-[0.2em] text-white hover:bg-black transition-all"
                    >
                        {START_PROJECT_LINK.name}
                    </Link>
                </div>
            )}
        </header>
    );
}
