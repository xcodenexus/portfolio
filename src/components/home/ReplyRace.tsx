import type { CSSProperties, ReactNode } from "react";
import { Check, Moon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { TAG } from "@/components/ui/layout";
import { REPLY_RACE, type RaceLane } from "@/content/lead-response";

/** How long a line takes to cross the whole axis, and the pause after the block appears (ms). Every line moves at the same speed. */
const RACE_MS = 2400;
const START_DELAY_MS = 500;

/** Phones: name and result above each track. Tablets up: one row per business, so the night band and the booking line join up. */
const LANE_GRID = "grid grid-cols-[1fr_auto] items-center gap-x-4 md:grid-cols-[10.5rem_1fr_6.5rem]";

const WON_CHIP = "inline-flex items-center rounded-md bg-accent-strong px-2 py-0.5 font-mono text-xs text-white";

/** Where a time sits on the axis, as a percentage of its width. */
function percent(minutesAfterEnquiry: number): number {
    return (minutesAfterEnquiry / REPLY_RACE.spanMinutes) * 100;
}

const BOOKED_AT = percent(REPLY_RACE.booking.at);
const NIGHT_ENDS = percent(REPLY_RACE.nightEndsAt);

/** When a line that stops at `position` gets there (ms). */
function arrival(position: number): number {
    return START_DELAY_MS + (position / 100) * RACE_MS;
}

/** The CSS variables read by the race animations in globals.css. */
function timing(delayMs: number, durationMs = 0): CSSProperties {
    return { "--race-delay": `${Math.round(delayMs)}ms`, "--race-duration": `${Math.round(durationMs)}ms` } as CSSProperties;
}

/** Keeps hyphenated words such as "3-bedroom" on one line. Geist has no non-breaking hyphen, so a span does it. */
function keepHyphenatedWords(text: string): ReactNode[] {
    return text.split(/(\S+-\S+)/).map((part, index) =>
        part.includes("-") ? (
            <span key={index} className="whitespace-nowrap">
                {part}
            </span>
        ) : (
            part
        ),
    );
}

/** Read after the result by screen readers, since the tracks are hidden from them. */
function resultDetail(lane: RaceLane): string {
    if (lane.result === "won") return ` at ${REPLY_RACE.booking.label}`;
    if (lane.result === "late") return `: replied at ${lane.endLabel}, after the customer booked`;
    return "";
}

/** One business's line: the enquiry arrives on the left, time runs to the right. */
function Track({ lane, labelNight }: { lane: RaceLane; labelNight: boolean }) {
    const end = percent(lane.endsAt);
    const draw = timing(START_DELAY_MS, (end / 100) * RACE_MS);
    const arrives = timing(arrival(end));
    const won = lane.result === "won";
    const fades = lane.result === "silent" ? "[mask-image:linear-gradient(to_right,#000_45%,transparent)]" : "";

    return (
        <div aria-hidden="true" className="relative col-span-2 row-start-2 mt-3 h-6 md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0 md:h-16">
            {/* Overnight, shaded on tablets and up, where the rows join into one band */}
            <span className="absolute inset-y-0 left-0 hidden bg-ink/[0.03] md:block" style={{ width: `${NIGHT_ENDS}%` }}>
                {labelNight && (
                    <span className="absolute left-3 top-1.5 inline-flex items-center gap-1 whitespace-nowrap text-label text-muted">
                        <Moon size={11} /> Overnight
                    </span>
                )}
            </span>

            {/* The moment the customer books */}
            <span className="race-fade absolute inset-y-0 border-l border-dashed border-ink/30" style={{ left: `${BOOKED_AT}%`, ...timing(arrival(BOOKED_AT)) }} />

            {won ? (
                <span className="race-draw absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-accent-strong" style={{ width: `${end}%`, ...draw }} />
            ) : (
                <span
                    className={`race-draw absolute left-0 top-1/2 -translate-y-1/2 border-t-2 border-dotted border-muted/45 ${fades}`}
                    style={{ width: `${end}%`, ...draw }}
                />
            )}

            {/* The enquiry arrives: answered on the spot by A, left waiting by the others */}
            <span
                className={`absolute left-0 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                    won ? "bg-accent-strong" : "border-2 border-muted/60 bg-paper"
                }`}
            />

            {won && (
                <span
                    className="race-pop absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-strong text-white"
                    style={{ left: `${end}%`, ...arrives }}
                >
                    <Check size={14} strokeWidth={3} />
                </span>
            )}

            {lane.result === "late" && (
                <>
                    <span className="race-pop absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted" style={{ left: `${end}%`, ...arrives }} />
                    <span className="race-fade absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-3 text-label text-muted" style={{ left: `${end}%`, ...arrives }}>
                        {lane.endLabel}
                    </span>
                </>
            )}
        </div>
    );
}

function Lane({ lane, first }: { lane: RaceLane; first: boolean }) {
    return (
        <li className={`${LANE_GRID} py-4 md:py-0`}>
            <p className="col-start-1 row-start-1 min-w-0 leading-snug">
                <span className="block font-medium text-ink">{lane.name}</span>
                <span className="block text-sm text-muted">{lane.behaviour}</span>
            </p>
            <p className="race-pop col-start-2 row-start-1 justify-self-end md:col-start-3" style={timing(arrival(percent(lane.endsAt)))}>
                <span className={lane.result === "won" ? WON_CHIP : TAG}>
                    {lane.outcome}
                    <span className="sr-only">{resultDetail(lane)}</span>
                </span>
            </p>
            <Track lane={lane} labelNight={first} />
        </li>
    );
}

/** Times under the tracks. */
function Axis() {
    return (
        <div aria-hidden="true" className={`${LANE_GRID} mt-2`}>
            <div className="relative col-span-2 h-5 whitespace-nowrap text-label text-muted md:col-span-1 md:col-start-2">
                <span className="absolute left-0 top-0">{REPLY_RACE.axis.start}</span>
                <span className="race-fade absolute top-0 -translate-x-1/2 text-ink" style={{ left: `${BOOKED_AT}%`, ...timing(arrival(BOOKED_AT)) }}>
                    {REPLY_RACE.booking.label}
                </span>
                <span className="absolute right-0 top-0">{REPLY_RACE.axis.end}</span>
            </div>
        </div>
    );
}

/**
 * The same late-night enquiry, sent to three fictional businesses on one time axis. Once the block is revealed the
 * lines move forward together, and only the business that replied first gets the booking. The animation is CSS
 * (globals.css), started by the site's one RevealObserver; without it the race shows its final state.
 */
export default function ReplyRace({ className = "" }: { className?: string }) {
    return (
        <Reveal className={`rounded-2xl border border-line bg-paper p-5 sm:p-8 md:p-10 ${className}`}>
            <figure>
                {/* Lined up with the start of the tracks on tablets and up: the message lands on all three at once */}
                <div className="md:ml-[11.5rem]">
                    <p className="w-fit max-w-[30ch] rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3 leading-snug text-ink shadow-xs">
                        {keepHyphenatedWords(REPLY_RACE.enquiry)}
                    </p>
                    <p className="mt-2 text-label text-muted">Sent to all three at {REPLY_RACE.axis.start}</p>
                </div>

                {/* Its own reveal, so on phones the race starts when the lanes scroll into view, not the bubble */}
                <Reveal className="reply-race">
                    <ol aria-label="What each business did" className="mt-6 divide-y divide-line md:mt-8 md:divide-y-0">
                        {REPLY_RACE.lanes.map((lane, index) => (
                            <Lane key={lane.name} lane={lane} first={index === 0} />
                        ))}
                    </ol>
                    <Axis />
                </Reveal>

                <figcaption className="mt-6 text-sm text-muted">{REPLY_RACE.note}</figcaption>
            </figure>
        </Reveal>
    );
}
