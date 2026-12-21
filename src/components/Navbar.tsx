"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
    ABOUT_LINK,
    CONTACT_LINK,
    SECURITY_CHECK_LINK,
    SERVICE_GROUPS,
    WHATSAPP_CTA,
    WORK_LINK,
} from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";
import { LEARN_LINKS } from "@/lib/learn-links";
import { buttonClass } from "@/components/ui/button-styles";
import Logo from "./Logo";

const SCROLL_THRESHOLD_PX = 8;

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong";
const NAV_LINK = `${FOCUS} inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-muted transition-colors hover:text-ink`;
const MENU_ITEM = `${FOCUS} flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-paper`;
const MOBILE_LINK = `${FOCUS} flex min-h-12 items-center text-xl font-medium text-ink`;
const MOBILE_GROUP = "pt-6 pb-2 text-label text-muted";
const MOBILE_SUBLINK = `${FOCUS} flex min-h-11 items-center text-base font-medium text-body hover:text-ink`;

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
                className={`${NAV_LINK} gap-1.5 ${open ? "text-ink" : ""}`}
            >
                {label}
                <ChevronDown size={14} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <ul
                    id={menuId}
                    className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-line bg-surface p-2 shadow-xs"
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
                        <p className="px-3 pb-1 pt-3 text-label text-muted">{group.heading}</p>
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
                                <span className="text-label text-muted">Free</span>
                            )}
                        </Link>
                    </li>
                ))
            }
        </Dropdown>
    );
}

/** Shown as "Security check" in the header; the footer keeps the longer name. */
const NAV_SECURITY_LINK = { ...SECURITY_CHECK_LINK, name: "Security check" };

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Stop the page behind the sheet from scrolling while it is open. Every link in it closes it.
    useEffect(() => {
        if (!isOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen]);

    const closeMenu = useCallback(() => setIsOpen(false), []);
    const flatLinks = [NAV_SECURITY_LINK, WORK_LINK];

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b px-6 transition-colors duration-200 ${
                // No blur while the menu is open: backdrop-filter would make the header the containing
                // block for the fixed sheet below, squashing it into the 64px bar.
                isOpen
                    ? "border-line bg-paper"
                    : scrolled
                      ? "border-line bg-paper/85 backdrop-blur-md"
                      : "border-transparent bg-paper"
            }`}
        >
            <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between md:h-[4.5rem]">
                <Link href="/" aria-label="XCODE NEXUS, home" onClick={closeMenu} className={`${FOCUS} flex min-h-11 items-center rounded-md`}>
                    <Logo />
                </Link>

                {/* Desktop */}
                <div className="hidden items-center gap-7 lg:flex">
                    <ServicesDropdown />
                    {flatLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={NAV_LINK}>
                            {link.name}
                        </Link>
                    ))}
                    <LearnDropdown />
                    <Link href={ABOUT_LINK.href} className={NAV_LINK}>
                        {ABOUT_LINK.name}
                    </Link>
                    <a href={WHATSAPP_CTA.href} target="_blank" rel="noopener noreferrer" className={`${buttonClass("primary", "sm")} ${FOCUS}`}>
                        <WhatsAppIcon size={16} /> {WHATSAPP_CTA.name}
                    </a>
                </div>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((value) => !value)}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    className={`-mr-2 flex size-11 items-center justify-center rounded-md text-ink lg:hidden ${FOCUS}`}
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile: full-screen sheet under the bar */}
            {isOpen && (
                <div
                    id="mobile-menu"
                    className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-line bg-paper px-6 pb-10 md:top-[4.5rem] lg:hidden"
                >
                    <div className="mx-auto max-w-6xl">
                        <p className={MOBILE_GROUP}>Services</p>
                        <ul>
                            {SERVICE_GROUPS.flatMap((group) =>
                                group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} onClick={closeMenu} className={MOBILE_SUBLINK}>
                                            {link.name}
                                            <span className="ml-2 text-label text-muted">{group.heading}</span>
                                        </Link>
                                    </li>
                                )),
                            )}
                        </ul>
                        <ul className="mt-4 border-t border-line pt-2">
                            {[...flatLinks, ABOUT_LINK, CONTACT_LINK].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} onClick={closeMenu} className={MOBILE_LINK}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className={`${MOBILE_GROUP} mt-4 border-t border-line`}>Learn</p>
                        <ul>
                            {LEARN_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} onClick={closeMenu} className={MOBILE_SUBLINK}>
                                        {item.navLabel}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <a
                            href={WHATSAPP_CTA.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenu}
                            className={`${buttonClass("primary", "lg")} mt-8 w-full`}
                        >
                            <WhatsAppIcon size={18} /> {WHATSAPP_CTA.name}
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
