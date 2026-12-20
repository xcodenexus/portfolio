import type { FaqItem } from "@/components/playbook/Faq";

export const AUTOMATION_PATH = "/automation";

/** <title>, under 60 characters. */
export const AUTOMATION_META_TITLE = "AI Automation and Chatbots in Nigeria | XcodeNexus";
/** Under 160 characters. */
export const AUTOMATION_META_DESCRIPTION =
    "WhatsApp bots, AI website assistants and workflow automation for Nigerian businesses. Try three live demos, then book a free automation call.";

export const AUTOMATION_H1 = "AI automation and chatbots for Nigerian businesses";
export const AUTOMATION_INTRO =
    "We take the repeat work out of your day: answering the same questions, copying orders into a sheet, chasing follow-ups. Try the demos below, then tell us what you would like to hand over.";

export interface AutomationOffer {
    title: string;
    text: string;
    examples: readonly string[];
}

export const AUTOMATION_OFFERS: readonly AutomationOffer[] = [
    {
        title: "WhatsApp automation",
        text: "Bots that take orders and answer common questions on WhatsApp, and alert you the moment an order comes in.",
        examples: ["Order and FAQ bots", "Order alerts to the owner", "Quick-reply menus"],
    },
    {
        title: "AI website assistant",
        text: "A chat assistant on your website that answers from your own business information and hands over to a person when it is unsure.",
        examples: ["Answers from your own content", "Human handover", "Works on any website"],
    },
    {
        title: "Workflow automation",
        text: "Connect the tools you already use so the boring steps happen on their own.",
        examples: ["Form to Google Sheets", "WhatsApp or email alerts", "Follow-up reminders"],
    },
    {
        title: "AI document processing",
        text: "Turn invoices and receipts into clean rows in a spreadsheet, so nobody has to type them in.",
        examples: ["Invoices", "Receipts", "Spreadsheet export"],
    },
    {
        title: "Custom AI tools and integrations",
        text: "A tool built around how your business works, or a link between systems you already have.",
        examples: ["Custom internal tools", "Connect existing systems", "API integrations"],
    },
];
// TODO(Olakanla): add "from ₦___" starting prices to the offers above if you want them shown. Every offer currently says "Quoted per project".

export const AUTOMATION_PRICE_LABEL = "Quoted per project";

export const AUTOMATION_FAQS: readonly FaqItem[] = [
    {
        q: "What tools do you use?",
        a: "It depends on the job. For chat, we use the official WhatsApp Business platform or a chat widget on your site. For workflows we connect tools you already use, such as Google Sheets, email and WhatsApp. For AI answers we use a language model that is given only your own business information. We pick the simplest option that does the job and tell you what we chose.",
    },
    {
        q: "What happens to our data and privacy?",
        a: "We only use the information needed for the job, and we agree with you in writing what is shared. We never put client passwords or customers' personal details into third-party AI tools. Tell us early if your data is sensitive and we will design around it.",
    },
    {
        q: "What if the AI does not know an answer?",
        a: "It says so, and hands the chat over to a person. Our assistants are set up to answer only from your approved information and to offer a human whenever they are unsure, instead of guessing.",
    },
    {
        q: "Does a WhatsApp bot cost extra to run?",
        a: "Bots on the official WhatsApp Business platform need your business to be verified with Meta, and Meta may charge its own messaging fees on top of our work. Those fees are set by Meta and change, so check Meta's current pricing for your use.",
    },
    {
        q: "How much does automation cost?",
        a: "Every project is quoted per project, because the work depends on what you want to automate and which tools are involved. Book a free call and we will give you a clear scope and price.",
    },
];
