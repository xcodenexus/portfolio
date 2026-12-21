"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, ChevronDown, Pause, Play, RotateCcw } from "lucide-react";
import { ChatBubble, ChatNote } from "@/components/home/PhoneMock";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buttonClass, TEXT_LINK, TEXT_LINK_ARROW } from "@/components/ui/button-styles";
import { TAG } from "@/components/ui/layout";
import { LEAD_RESPONSE_PATH } from "@/content/lead-response";
import { whatsappLink } from "@/lib/site";
import {
    FILM_BOOKING,
    FILM_CHAPTERS,
    FILM_END,
    FILM_LOG,
    FILM_MESSAGES,
    FILM_TAP_AT,
    MORNING_AT,
    MORNING_CARD_MS,
    type FilmMessage,
} from "@/components/lead-response/demo-film-script";

/** The most the clock moves in one frame, so a slow frame or a hidden tab never skips part of the story. */
const MAX_FRAME_MS = 100;
/** How long the finger-tap ring shows on "Book a visit". */
const TAP_MS = 900;

const WHATSAPP_AFTER_DEMO = whatsappLink("Hi XcodeNexus, I watched the Lead Response demo. Can you set it up for my business?");

function prefersReducedMotion(): boolean {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function chapterEnd(index: number): number {
    return index + 1 < FILM_CHAPTERS.length ? FILM_CHAPTERS[index + 1].start : FILM_END;
}

function activeChapterIndex(time: number): number {
    let active = 0;
    FILM_CHAPTERS.forEach((chapter, index) => {
        if (time >= chapter.start) active = index;
    });
    return active;
}

function formatClock(ms: number): string {
    const seconds = Math.floor(ms / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

interface FilmClock {
    time: number;
    playing: boolean;
    toggle: () => void;
    replay: () => void;
    jumpTo: (ms: number) => void;
}

/** A play head driven by animation frames. Stops by itself at the end. */
function useFilmClock(duration: number): FilmClock {
    const [time, setTime] = useState(0);
    // People who ask for less motion start on a still frame and press play themselves.
    const [playing, setPlaying] = useState(() => !prefersReducedMotion());
    const timeRef = useRef(0);

    useEffect(() => {
        if (!playing) return;
        let frame = 0;
        let last: number | null = null;
        const tick = (now: number) => {
            if (last !== null) {
                timeRef.current = Math.min(timeRef.current + Math.min(now - last, MAX_FRAME_MS), duration);
                setTime(timeRef.current);
                if (timeRef.current >= duration) {
                    setPlaying(false);
                    return;
                }
            }
            last = now;
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [playing, duration]);

    function jumpTo(ms: number) {
        timeRef.current = ms;
        setTime(ms);
        setPlaying(true);
    }

    return { time, playing, toggle: () => setPlaying((value) => !value), replay: () => jumpTo(0), jumpTo };
}

function TypingDots() {
    return (
        <li className="flex animate-fade-rise items-center gap-1 self-start rounded-2xl rounded-bl-md border border-line bg-surface px-3.5 py-3">
            {[0, 160, 320].map((delay) => (
                <span key={delay} className="size-1.5 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style={{ animationDelay: `${delay}ms` }} />
            ))}
        </li>
    );
}

function FilmLine({ message, tapping }: { message: FilmMessage; tapping: boolean }) {
    const { line } = message;
    if (line.from === "note") return <ChatNote className="animate-fade-rise">{line.text}</ChatNote>;
    return (
        <ChatBubble from={line.from} time={line.time} className="animate-fade-rise">
            {line.text}
            {line.link && (
                <span className="relative mt-2 flex items-center gap-1.5 rounded-lg border border-line bg-paper px-2.5 py-1.5 font-medium">
                    <CalendarCheck size={14} aria-hidden="true" /> {line.link}
                    {tapping && <span className="absolute left-1/2 top-1/2 -ml-5 -mt-5 size-10 animate-tap rounded-full bg-ink/25" />}
                </span>
            )}
        </ChatBubble>
    );
}

/** The customer's phone: the chat fills from the bottom, like a real one, and older lines fade out at the top. */
function FilmPhone({ time }: { time: number }) {
    const chapter = FILM_CHAPTERS[activeChapterIndex(time)];
    const shown = FILM_MESSAGES.filter((message) => time >= message.at);
    const typing = FILM_MESSAGES.some((message) => message.typingFrom !== undefined && time >= message.typingFrom && time < message.at);
    const tapping = time >= FILM_TAP_AT && time < FILM_TAP_AT + TAP_MS;

    return (
        <div className="w-[232px] rounded-[2rem] border border-line-strong bg-surface p-1.5 md:w-[272px]">
            <div className="flex h-[min(380px,48dvh)] flex-col overflow-hidden rounded-[1.6rem] border border-line bg-paper md:h-[min(480px,calc(100dvh-380px))]">
                <div className="flex items-center justify-between bg-surface px-5 pb-0.5 pt-2 font-mono text-[10px] text-ink">
                    <span>{chapter.clock}</span>
                    <span className="h-2 w-4 rounded-[3px] border border-ink/50 p-px">
                        <span className="block h-full w-3/4 rounded-[1px] bg-ink/70" />
                    </span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 pb-2.5 pt-1.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs text-white">Y</span>
                    <div className="min-w-0 leading-tight">
                        <p className="truncate text-sm font-medium text-ink">Your business</p>
                        <p className="truncate text-xs text-muted">{typing ? "typing…" : "online"}</p>
                    </div>
                </div>
                <ol className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden p-3.5 [mask-image:linear-gradient(to_bottom,transparent,#000_36px)]">
                    {shown.map((message) => (
                        <FilmLine key={message.at} message={message} tapping={tapping && Boolean(message.line.link)} />
                    ))}
                    {typing && <TypingDots />}
                </ol>
                <div className="border-t border-line bg-surface px-3 py-2.5">
                    <div className="flex h-8 items-center rounded-full border border-line bg-paper px-3 text-[11px] text-muted">Message</div>
                </div>
            </div>
        </div>
    );
}

/** The business owner's side: each step ticks off, then the booking appears. Space for it is kept, so nothing jumps. */
function FilmDashboard({ time }: { time: number }) {
    const reached = FILM_LOG.filter((entry) => time >= entry.at);
    const status = reached.length > 0 ? reached[reached.length - 1].status : "Waiting";
    const booked = time >= FILM_BOOKING.at;

    return (
        <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between gap-3">
                <p className="text-label text-muted">Your dashboard</p>
                <span key={status} className={`${TAG} animate-fade-rise`}>
                    {status}
                </span>
            </div>
            <ol className="mt-4 space-y-3">
                {FILM_LOG.map((entry) => {
                    const done = time >= entry.at;
                    return (
                        <li key={entry.label} className="flex items-center gap-3 text-[15px]">
                            <span
                                className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                                    done ? "border-ink bg-ink text-white" : "border-line-strong text-transparent"
                                }`}
                            >
                                <Check size={12} strokeWidth={3} />
                            </span>
                            <span className={done ? "text-ink" : "text-muted"}>{entry.label}</span>
                            <span className="ml-auto font-mono text-xs text-muted">{done ? entry.detail : ""}</span>
                        </li>
                    );
                })}
            </ol>
            <div
                className={`mt-5 flex items-center gap-4 rounded-xl border border-line bg-paper p-4 transition duration-500 motion-reduce:transition-none ${
                    booked ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
            >
                <CalendarCheck size={22} strokeWidth={1.5} className="shrink-0 text-ink" />
                <div className="min-w-0">
                    <p className="font-medium text-ink">
                        {FILM_BOOKING.day}, {FILM_BOOKING.time}
                    </p>
                    <p className="text-sm text-muted">{FILM_BOOKING.job}</p>
                </div>
            </div>
        </div>
    );
}

function EndCard({ showPageLink, onReplay }: { showPageLink: boolean; onReplay: () => void }) {
    return (
        <div className="absolute inset-0 z-10 grid animate-fade-rise place-items-center overflow-y-auto bg-paper p-6 text-center">
            <div className="max-w-md">
                <p className="text-2xl font-medium leading-tight text-ink md:text-[28px]">Every enquiry answered, even when you are asleep.</p>
                <p className="mt-3 leading-relaxed text-body">We set this up on your WhatsApp and website, with your prices and your rules.</p>
                <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
                    <a href={WHATSAPP_AFTER_DEMO} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "md")}>
                        <WhatsAppIcon size={16} /> Get a quote on WhatsApp
                    </a>
                    <button type="button" onClick={onReplay} className={buttonClass("secondary", "md")}>
                        <RotateCcw size={16} aria-hidden="true" /> Watch again
                    </button>
                </div>
                {showPageLink && (
                    <Link href={LEAD_RESPONSE_PATH} className={`${TEXT_LINK} mt-4 text-[15px]`}>
                        See how it works <ArrowUpRight size={16} aria-hidden="true" className={TEXT_LINK_ARROW} />
                    </Link>
                )}
            </div>
        </div>
    );
}

interface FilmControlsProps {
    clock: FilmClock;
}

/** Play or pause, the four steps as a progress bar (each one jumps there), and the time. */
function FilmControls({ clock }: FilmControlsProps) {
    const { time, playing } = clock;
    const ended = time >= FILM_END;
    const active = activeChapterIndex(time);

    return (
        <div className="mt-4 flex items-center gap-3 md:gap-5">
            <button
                type="button"
                onClick={ended ? clock.replay : clock.toggle}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-ink/85"
            >
                {ended ? (
                    <RotateCcw size={18} aria-hidden="true" />
                ) : playing ? (
                    <Pause size={18} aria-hidden="true" />
                ) : (
                    <Play size={18} aria-hidden="true" className="translate-x-px" />
                )}
                <span className="sr-only">{ended ? "Watch again" : playing ? "Pause the demo" : "Play the demo"}</span>
            </button>
            <ol aria-label="Steps" className="grid flex-1 grid-cols-4 gap-2">
                {FILM_CHAPTERS.map((chapter, index) => {
                    const progress = Math.min(1, Math.max(0, (time - chapter.start) / (chapterEnd(index) - chapter.start)));
                    const current = index === active && !ended;
                    return (
                        <li key={chapter.label}>
                            <button
                                type="button"
                                onClick={() => clock.jumpTo(chapter.start)}
                                aria-current={current ? "step" : undefined}
                                className="group block min-h-11 w-full text-left"
                            >
                                <span className="block h-1 overflow-hidden rounded-full bg-line">
                                    <span className="block h-full rounded-full bg-ink" style={{ width: `${progress * 100}%` }} />
                                </span>
                                <span className={`mt-2 block truncate font-mono text-[11px] group-hover:text-ink ${current ? "text-ink" : "text-muted"}`}>
                                    <span className="sr-only">Go to step {index + 1}: </span>
                                    {chapter.label}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
            <p className="hidden shrink-0 font-mono text-xs tabular-nums text-muted sm:block">
                {formatClock(time)} / {formatClock(FILM_END)}
            </p>
        </div>
    );
}

/** The whole story as text, for screen readers and for anyone who would rather read. */
function FilmTranscript() {
    return (
        <details className="group mt-3 border-t border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[15px] text-muted hover:text-ink [&::-webkit-details-marker]:hidden">
                <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                Read the demo as text
            </summary>
            <ol className="space-y-4 pb-2 pt-1 text-[15px] leading-relaxed text-body">
                {FILM_CHAPTERS.map((chapter, index) => {
                    const lines = FILM_MESSAGES.filter((message) => message.at >= chapter.start && message.at < chapterEnd(index));
                    return (
                        <li key={chapter.label}>
                            <p className="font-medium text-ink">
                                {index + 1}. {chapter.label}, {chapter.clock}
                            </p>
                            <p>{chapter.caption}</p>
                            <ul className="mt-1 space-y-1 text-muted">
                                {lines.map(({ line }) => (
                                    <li key={line.text}>
                                        {line.from === "note"
                                            ? `(${line.text})`
                                            : `${line.from === "customer" ? "Customer" : "Your assistant"}: ${line.text}${line.link ? ` [${line.link}]` : ""}`}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    );
                })}
            </ol>
        </details>
    );
}

interface DemoFilmProps {
    /** Show "See how it works" on the end card. Off on the Lead Response page itself. */
    showPageLink: boolean;
}

/**
 * The animated demo of the AI Lead Response System: a fictional late-night enquiry, answered,
 * followed up and booked. The stage is night until the morning follow-up, then turns to day.
 */
export default function DemoFilm({ showPageLink }: DemoFilmProps) {
    const clock = useFilmClock(FILM_END);
    const { time } = clock;
    const chapter = FILM_CHAPTERS[activeChapterIndex(time)];
    const night = time < MORNING_AT;
    const morningCard = time >= MORNING_AT && time < MORNING_AT + MORNING_CARD_MS;
    const ended = time >= FILM_END;

    return (
        <div>
            <p aria-live="polite" className="sr-only">
                {ended ? "End of the demo." : `${chapter.clock}. ${chapter.caption}`}
            </p>
            <div
                className={`relative overflow-hidden rounded-2xl transition-colors duration-[1600ms] ease-in-out motion-reduce:transition-none ${
                    night ? "bg-ink-surface" : "bg-paper"
                }`}
            >
                <div aria-hidden="true" className="grid grid-cols-1 items-center gap-5 px-5 pb-6 pt-5 md:grid-cols-12 md:gap-8 md:px-10 md:py-8">
                    <div className="min-h-[5.5rem] md:order-2 md:col-span-7 md:min-h-0">
                        <p className={`font-mono text-xs md:text-sm ${night ? "text-white/70" : "text-muted"}`}>{chapter.clock}</p>
                        <p
                            key={chapter.label}
                            className={`mt-2 animate-fade-rise text-lg font-medium leading-snug md:text-[26px] md:leading-tight ${night ? "text-white" : "text-ink"}`}
                        >
                            {chapter.caption}
                        </p>
                        <div className="mt-8 hidden md:block">
                            <FilmDashboard time={time} />
                        </div>
                    </div>
                    <div className="flex justify-center md:order-1 md:col-span-5">
                        <FilmPhone time={time} />
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-500 motion-reduce:transition-none ${
                        morningCard ? "opacity-100" : "opacity-0"
                    }`}
                >
                    <p className="rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-sm text-ink">Next morning, 9:00 am</p>
                </div>
                {ended && <EndCard showPageLink={showPageLink} onReplay={clock.replay} />}
            </div>
            <FilmControls clock={clock} />
            <FilmTranscript />
        </div>
    );
}
