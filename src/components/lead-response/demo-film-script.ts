import { EXAMPLE_CONVERSATION, type ExampleChatLine } from "@/content/lead-response";

/**
 * The script of the animated demo ("Watch the demo"): the site's fictional example conversation,
 * played out over about 40 seconds in the four steps shown on the site. Times are milliseconds from the start.
 */

export interface FilmChapter {
    /** Shown under the progress bar. */
    label: string;
    start: number;
    /** The time on the customer's phone during this step. */
    clock: string;
    caption: string;
}

export const FILM_CHAPTERS: readonly FilmChapter[] = [
    { label: "Capture", start: 0, clock: "11:42 pm", caption: "A customer asks how much a deep clean costs. You are asleep." },
    { label: "Reply", start: 9000, clock: "11:42 pm", caption: "Your assistant answers straight away, with your prices and your rules." },
    { label: "Follow up", start: 19000, clock: "9:00 am", caption: "No reply overnight, so it follows up in the morning." },
    { label: "Book", start: 30000, clock: "9:16 am", caption: "They pick a time, and the booking lands in your calendar." },
];

/** The end card shows from here, and the clock stops. */
export const FILM_END = 42000;

/** The stage turns from night to day as the follow-up step starts. */
export const MORNING_AT = FILM_CHAPTERS[2].start;

/** How long the "Next morning" title card stays up. */
export const MORNING_CARD_MS = 1800;

export interface FilmMessage {
    line: ExampleChatLine;
    at: number;
    /** When the business's "typing" dots start, before a reply. */
    typingFrom?: number;
}

/** When each line of EXAMPLE_CONVERSATION appears, in the same order. */
const LINE_TIMES: readonly { at: number; typingFrom?: number }[] = [
    { at: 1800 },
    { at: 12000, typingFrom: 9600 },
    { at: 19600 },
    { at: 23000, typingFrom: 21000 },
    { at: 32500 },
    { at: 33800 },
];

export const FILM_MESSAGES: readonly FilmMessage[] = EXAMPLE_CONVERSATION.map((line, index) => ({
    line,
    ...(LINE_TIMES[index] ?? { at: FILM_END }),
}));

/** The customer taps "Book a visit" in the follow-up message. */
export const FILM_TAP_AT = 30800;

export interface FilmLogEntry {
    at: number;
    label: string;
    detail: string;
    /** The lead's status once this has happened. */
    status: string;
}

/** What the business owner sees on their dashboard, one line per step. */
export const FILM_LOG: readonly FilmLogEntry[] = [
    { at: 2600, label: "Enquiry captured", detail: "WhatsApp, 11:42 pm", status: "New lead" },
    { at: 12500, label: "Answered", detail: "11:42 pm", status: "Answered" },
    { at: 23500, label: "Followed up", detail: "9:00 am", status: "Following up" },
    { at: 34200, label: "Booked", detail: "9:16 am", status: "Booked" },
];

export const FILM_BOOKING = { at: 34200, day: "Saturday", time: "10:00 am", job: "Deep clean, 3-bedroom flat" } as const;
