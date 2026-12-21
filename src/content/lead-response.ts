import type { FaqItem } from "@/components/playbook/Faq";

/**
 * Copy for the AI Lead Response System: the homepage offer and the /lead-response page.
 * Source of truth: the owner's doc "XcodeNexus homepage and Lead Response offer copy".
 * Owner decisions (21 Dec 2026): no "under a minute" claim until the demo proves it, and no week numbers on setup.
 */

export const LEAD_RESPONSE_PATH = "/lead-response";
export const LEAD_RESPONSE_NAME = "AI Lead Response System";

/** <title>, under 60 characters. */
export const LEAD_RESPONSE_META_TITLE = "AI Lead Response System for Businesses | XcodeNexus";
/** Under 160 characters. */
export const LEAD_RESPONSE_META_DESCRIPTION =
    "Every enquiry from your website, WhatsApp and Instagram answered fast, followed up automatically and turned into a booking. Built in Nigeria.";

export const LEAD_RESPONSE_H1 = "The AI Lead Response System";
export const LEAD_RESPONSE_SUBHEAD = "Every enquiry answered fast, followed up automatically, and turned into a booking.";

/** The homepage problem strip, in three parts: what happens, the point, and what most businesses do. */
export const PROBLEM = {
    setup: "A customer messages three businesses.",
    point: "The first to reply usually wins.",
    detail: "Most small businesses reply hours later, or forget to follow up at all.",
} as const;

/** The four steps, shown on the homepage. */
export const LEAD_RESPONSE_STEPS = [
    { title: "Capture", desc: "Enquiries from your website, WhatsApp and Instagram land in one place." },
    // "Under a minute" stays off the site until the demo proves it.
    { title: "Reply straight away", desc: "The customer gets a helpful answer straight away, day or night." },
    { title: "Follow up", desc: "Automatic messages for 7 to 14 days until they book or say no." },
    { title: "Book", desc: "A booking link in the reply, and the booking lands in your calendar." },
] as const;

/** The homepage teaser for the system (section under the offer cards). */
export const LEAD_RESPONSE_TEASER = {
    label: "AI automation",
    title: "Every enquiry answered, even when you are asleep",
    lead: "The AI Lead Response System replies fast, follows up, and books the customer, all inside your rules.",
    /** Built-in features, from the old "Scale" card. */
    features: ["WhatsApp and website chatbots", "Workflow automation", "AI document processing"],
} as const;

export interface ExampleChatLine {
    from: "customer" | "business" | "note";
    text: string;
    time?: string;
    /** Shown as a booking link inside a business message. Not a real link. */
    link?: string;
}

/** A labelled, fictional example: a late-night price question, a reply straight away, a follow-up next morning, a booking. */
export const EXAMPLE_CONVERSATION: readonly ExampleChatLine[] = [
    { from: "customer", text: "Hi, how much is a deep clean for a 3-bedroom flat?", time: "11:42 pm" },
    {
        from: "business",
        text: "Hi, thanks for your message! Deep cleans are priced by size and condition. Which area are you in, and which day suits you?",
        time: "11:42 pm",
    },
    { from: "note", text: "Next morning" },
    { from: "business", text: "Good morning! Still need the flat cleaned this week? Pick a time that suits you:", link: "Book a visit", time: "9:00 am" },
    { from: "customer", text: "Booked for Saturday, 10 am. Thanks!", time: "9:16 am" },
    { from: "note", text: "New booking added to your calendar" },
];

export type RaceResult = "won" | "late" | "silent";

export interface RaceLane {
    name: string;
    behaviour: string;
    outcome: string;
    result: RaceResult;
    /** Where the lane's line stops, in minutes after the enquiry: the booking, the late reply, or the end of the axis. */
    endsAt: number;
    /** The time of a late reply, shown next to it. */
    endLabel?: string;
}

export interface ReplyRaceExample {
    enquiry: string;
    /** The axis runs from the enquiry (11:42 pm) to 3 pm the next day. */
    spanMinutes: number;
    /** 6 am, where the shaded night ends. */
    nightEndsAt: number;
    booking: { at: number; label: string };
    axis: { start: string; end: string };
    lanes: readonly RaceLane[];
    note: string;
}

/**
 * Under the problem strip: the example enquiry sent to three fictional businesses, on one time axis.
 * Business A follows the example conversation (reply at 11:42 pm, booked at 9:16 am). Labelled as an example, no statistics.
 */
export const REPLY_RACE: ReplyRaceExample = {
    enquiry: EXAMPLE_CONVERSATION[0].text,
    spanMinutes: 918,
    nightEndsAt: 378,
    booking: { at: 574, label: "9:16 am" },
    axis: { start: "11:42 pm", end: "3 pm" },
    lanes: [
        { name: "Business A", behaviour: "Replies straight away", outcome: "Booked", result: "won", endsAt: 574 },
        { name: "Business B", behaviour: "Replies hours later", outcome: "Too late", result: "late", endsAt: 683, endLabel: "11:05 am" },
        { name: "Business C", behaviour: "Forgets to follow up", outcome: "No reply", result: "silent", endsAt: 918 },
    ],
    note: "Example. The customer, businesses and times are fictional.",
};

export const SLOW_REPLY = {
    title: "The cost of a slow reply",
    text: "If you get 30 enquiries a month and lose even a third to slow or missing replies, that is 10 customers walking away.",
} as const;

export const WHAT_YOU_GET = [
    "One inbox for every enquiry: website form, WhatsApp, Instagram.",
    "A fast, on-brand first reply, 24 hours a day.",
    "Automatic follow-up for 7 to 14 days, stopped the moment they book.",
    "Booking links inside the conversation.",
    "A simple dashboard: who enquired, how fast you replied, who is still open.",
    "A monthly report so you can see it working.",
] as const;

export interface LeadResponseFeature {
    title: string;
    text: string;
    examples: readonly string[];
}

/** Chatbots, automation and AI document processing: part of the system, not separate services (moved from /automation). */
export const LEAD_RESPONSE_FEATURES: readonly LeadResponseFeature[] = [
    {
        title: "WhatsApp replies and order bots",
        text: "Answers common questions and takes orders on WhatsApp, and alerts you the moment an order or booking comes in.",
        examples: ["Order and FAQ bots", "Alerts to the owner", "Quick-reply menus"],
    },
    {
        title: "AI website assistant",
        text: "A chat assistant on your website that answers from your own business information and hands over to a person when it is unsure.",
        examples: ["Answers from your own content", "Human handover", "Works on any website"],
    },
    {
        title: "Workflow automation",
        text: "Connects the tools you already use, so enquiries land in a sheet, alerts go out and reminders are scheduled on their own.",
        examples: ["Form to Google Sheets", "WhatsApp or email alerts", "Follow-up reminders"],
    },
    {
        title: "AI document processing",
        text: "Turns invoices and receipts into clean rows in a spreadsheet, so nobody has to type them in.",
        examples: ["Invoices", "Receipts", "Spreadsheet export"],
    },
    {
        title: "Custom AI tools and integrations",
        text: "A tool built around how your business works, or a link between systems you already have.",
        examples: ["Custom internal tools", "Connect existing systems", "API integrations"],
    },
];

/** Setup, without week numbers until a first client proves the timing. */
export const SETUP_STEPS = [
    { title: "Learn", desc: "We learn your services, prices and common questions, and agree the replies with you." },
    { title: "Build and test", desc: "We build it, connect your channels and test it with you." },
    { title: "Go live", desc: "We watch it, tune it and hand you the dashboard." },
] as const;

export const WHAT_IT_IS_NOT =
    "A generic chatbot. It answers inside your rules, hands over to you when it should, and you can see every conversation.";

export const WHO_IT_IS_FOR =
    "Cleaning, fumigation, solar, AC, CCTV, property and facility management, real estate, and other service businesses that already get enquiries.";

export const LEAD_RESPONSE_FAQS: readonly FaqItem[] = [
    {
        q: "Do I need a new website?",
        a: "No. It works with your current one. If your site is slow or has no booking, we can fix that first.",
    },
    {
        q: "Who pays for the AI, SMS and messaging costs?",
        a: "You do, at cost, so there are no surprises.",
    },
    {
        q: "What if the AI cannot answer?",
        a: "It tells the customer you will reply, and alerts you. It answers only from your approved information and never guesses.",
    },
    {
        q: "Is it secure?",
        a: "Yes. It is built to the same security checklist as every XcodeNexus project.",
    },
    {
        q: "What tools do you use?",
        a: "It depends on the job. For chat, we use the official WhatsApp Business platform or a chat widget on your site. For workflows we connect tools you already use, such as Google Sheets, email and WhatsApp. For AI answers we use a language model that is given only your own business information. We pick the simplest option that does the job and tell you what we chose.",
    },
    {
        q: "What happens to our data and privacy?",
        a: "We only use the information needed for the job, and we agree with you in writing what is shared. We never put client passwords or customers' personal details into third-party AI tools. Tell us early if your data is sensitive and we will design around it.",
    },
    {
        q: "Does WhatsApp charge for the messages?",
        a: "Bots on the official WhatsApp Business platform need your business to be verified with Meta, and Meta may charge its own messaging fees. Those fees are set by Meta and change, so check Meta's current pricing for your use.",
    },
];

/** Shown where the system has no published price yet. */
export const LEAD_RESPONSE_PRICE_LABEL = "Quoted after a short call";

/**
 * Monthly plans. Proposals at ₦1,400 per $1: NOT approved yet.
 * While false, the plans section is not shown on /lead-response, /plans is not linked anywhere, not in the sitemap and noindex.
 * NGN and USD are priced separately (not a conversion): Nigerian visitors see only NGN, everyone else only USD.
 * TODO(Olakanla): approve or change the prices below, then set this to true.
 */
export const PLANS_PUBLISHED = false;
export const PLANS_PATH = "/plans";

export interface MonthlyPlan {
    name: string;
    forWho: string;
    includes: string;
    ngn: string;
    usd: string;
}

export const PLANS_HEADLINE = "Your system, kept running.";
export const PLANS_SUBHEAD = "Every build comes with a monthly plan, so it stays fast, secure and working.";

export const MONTHLY_PLANS: readonly MonthlyPlan[] = [
    {
        name: "Care",
        forWho: "Website only",
        includes: "Hosting, updates, security patches, uptime checks, 1 small change a month",
        ngn: "₦30,000",
        usd: "$79",
    },
    {
        name: "Respond",
        forWho: "Lead Response, 1 to 2 channels",
        includes: "Monitoring, reply and follow-up tuning, monthly report, support",
        ngn: "₦60,000",
        usd: "$200",
    },
    {
        name: "Respond Plus",
        forWho: "Lead Response, all channels",
        includes: "Everything in Respond, plus more channels, extra follow-up sequences, 3 small changes",
        ngn: "₦100,000",
        usd: "$300",
    },
    {
        name: "Grow",
        forWho: "Website + Lead Response bundle",
        includes: "Everything in Respond Plus, plus website care, monthly improvements and a strategy call",
        ngn: "₦150,000",
        usd: "$450",
    },
];

export const PLANS_FINE_PRINT =
    "Third-party costs (AI, SMS, messaging, ad spend) are billed at cost. 3-month minimum, billed in advance.";
