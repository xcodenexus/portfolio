import type { FaqItem } from "@/components/playbook/Faq";
import { BUILD_WEBSITES_PAGES, REFUND_TEXT } from "@/lib/playbook-config";

export const BUILD_WEBSITES_PROMISE =
    "How the internet works, how websites are made, how to talk to AI, how to stay safe online, and how to build and sell your first website, explained from zero.";

export const BUILD_WEBSITES_WHO_FOR: readonly string[] = [
    "Complete beginners. The book assumes you know nothing about computers, the internet or coding.",
    "Anyone who wants to build a real website with AI, for themselves or for a business.",
    "People who want to learn the real technical words, so they can talk confidently with clients and developers.",
];

export const BUILD_WEBSITES_WHAT_YOU_LEARN: readonly string[] = [
    "Computer basics, explained from zero.",
    "How the internet works: DNS, domains, hosting, URLs, HTTP and HTTPS.",
    "Frontend, backend, API and database, explained with a restaurant comparison.",
    "How to use AI as a tutor, and keep learning when you get stuck.",
    "How to write prompts with a role, context, task, details and format.",
    "How to spot AI slop and avoid it.",
    "How to use Lovable and Bolt within their free limits.",
    "How to build a WhatsApp-order website, step by step.",
    "How to find clients with AI-written outreach.",
    "How to stay safe online.",
];

export const BUILD_WEBSITES_INSIDE: readonly string[] = [
    "Start here: the learner's mindset",
    "Your computer: the basics",
    "How the internet works",
    "What makes a website",
    "Your learning best friends",
    "Talking to AI: prompts and context",
    "AI slop and how to avoid it",
    "Your builders: Lovable and Bolt",
    "Build your first website",
    "Finding clients with AI's help",
    "Staying safe online",
    "Your first 14 days",
    "Glossary",
    "Check yourself questions at the end of every chapter",
];

export const BUILD_WEBSITES_NOT_FOR: readonly string[] = [
    "Anyone who wants guaranteed income. No book can promise that.",
    "Anyone looking for an advanced coding course. This book starts from zero.",
    "Anyone looking for a no-work shortcut. You still have to practise, build and reach out to clients.",
];

export const BUILD_WEBSITES_NOTE =
    "AI tools change often, and free plans and limits can change too, so check each tool's current limits before you start. This is educational content. It makes no income promises and is not legal, tax or financial advice.";

export const BUILD_WEBSITES_FAQS: readonly FaqItem[] = [
    {
        q: "What format is it?",
        a: `A ${BUILD_WEBSITES_PAGES}-page PDF. It opens on a phone, tablet or laptop, and you can print it if you like.`,
    },
    {
        q: "How does delivery work?",
        a: "You pay on Selar and the download is available straight after payment. Selar also sends a copy to the email you used at checkout.",
    },
    {
        q: "Do I need any coding experience?",
        a: "No. The book is written for complete beginners, and every new word is explained the first time it appears.",
    },
    {
        q: "What about refunds and support?",
        a: `${REFUND_TEXT} For questions about the book itself, message me on WhatsApp.`,
    },
];
