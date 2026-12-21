import { BellRing, CalendarClock, FileText, Table2 } from "lucide-react";

/**
 * Fictional data shared by the demos on /lead-response and their small previews on the homepage,
 * so both always show the same thing.
 */

export interface MenuItem {
    id: string;
    name: string;
    price: number;
}

export const DEMO_MENU: readonly MenuItem[] = [
    { id: "jollof", name: "Jollof rice and chicken", price: 3500 },
    { id: "fried", name: "Fried rice and plantain", price: 3200 },
    { id: "moimoi", name: "Moi moi (2 wraps)", price: 1200 },
    { id: "zobo", name: "Zobo drink", price: 800 },
];
export const DEMO_AREAS = ["Ikeja", "Yaba", "Lekki", "Surulere"] as const;
export const DEMO_KITCHEN = "Mama Tee's Kitchen";
export const FICTIONAL = "(fictional)";

export const naira = (amount: number): string => `₦${amount.toLocaleString("en-NG")}`;

export const WORKFLOW_STEPS = [
    { title: "Form received", icon: FileText },
    { title: "Row added to Google Sheet", icon: Table2 },
    { title: "WhatsApp alert to the owner", icon: BellRing },
    { title: "Follow-up reminder scheduled", icon: CalendarClock },
] as const;

export interface AssistantMessage {
    from: "visitor" | "assistant";
    text: string;
}

/** A fixed example of what an assistant like "Ask XcodeNexus" says. Every answer repeats facts already published on the site. */
export const SAMPLE_ASSISTANT_MESSAGES: readonly AssistantMessage[] = [
    { from: "visitor", text: "Can you build a website for my shop?" },
    {
        from: "assistant",
        text: "Yes. We build business websites, web apps and online stores. You get a clear scope, price and timeline before anything starts, and we reply within 24 hours.",
    },
    { from: "visitor", text: "How do I know if my current site is secure?" },
    {
        from: "assistant",
        text: "Start with our free security check on the Security page. It grades your site A to F from public settings only. For a deeper look, we offer a private review once you verify you own the site.",
    },
];
