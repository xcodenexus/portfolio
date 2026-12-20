import { NextResponse } from "next/server";
import { SYSTEM_PROMPT } from "@/content/assistant-knowledge";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_USER_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 500;
const MAX_HISTORY = 21; // 10 questions, 10 answers, plus the one being asked
const MAX_OUTPUT_TOKENS = 500;
const HOURLY_LIMIT = 20;
const WINDOW_SECONDS = 3600;
const DAY_SECONDS = 86_400;
/** Everyone together, per day: a ceiling on spend that spoofed or rotating addresses cannot get around. Override with AI_DAILY_CAP. */
const DEFAULT_DAILY_CAP = 500;
const UPSTREAM_TIMEOUT_MS = 20_000;

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

interface AiConfig {
    baseUrl: string;
    apiKey: string;
    model: string;
}

const NO_STORE = { "Cache-Control": "no-store" };

function aiConfig(): AiConfig | null {
    const baseUrl = process.env.AI_BASE_URL?.trim();
    const apiKey = process.env.AI_API_KEY?.trim();
    const model = process.env.AI_MODEL?.trim();
    return baseUrl && apiKey && model ? { baseUrl: baseUrl.replace(/\/$/, ""), apiKey, model } : null;
}

/** Keeps only plain user/assistant text from the browser. Anything else (such as a "system" message) is dropped. */
function parseMessages(body: unknown): ChatMessage[] | null {
    if (typeof body !== "object" || body === null) return null;
    const raw = (body as { messages?: unknown }).messages;
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_HISTORY) return null;

    const messages: ChatMessage[] = [];
    for (const item of raw) {
        if (typeof item !== "object" || item === null) return null;
        const { role, content } = item as { role?: unknown; content?: unknown };
        if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
        const text = content.trim();
        if (!text || text.length > MAX_MESSAGE_CHARS) return null;
        messages.push({ role, content: text });
    }
    const userCount = messages.filter((message) => message.role === "user").length;
    if (messages[messages.length - 1].role !== "user" || userCount > MAX_USER_MESSAGES) return null;
    return messages;
}

/** Tells the page whether the demo is switched on, without exposing any setting. */
export async function GET() {
    return NextResponse.json({ enabled: aiConfig() !== null }, { headers: NO_STORE });
}

export async function POST(request: Request) {
    const config = aiConfig();
    if (!config) {
        return NextResponse.json({ offline: true, error: "Demo offline." }, { status: 503, headers: NO_STORE });
    }

    if (!request.headers.get("content-type")?.includes("application/json")) {
        return NextResponse.json({ error: "Send JSON." }, { status: 415, headers: NO_STORE });
    }
    const text = await request.text();
    if (text.length > 20_000) {
        return NextResponse.json({ error: "That request is too large." }, { status: 413, headers: NO_STORE });
    }
    let body: unknown;
    try {
        body = JSON.parse(text);
    } catch {
        return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: NO_STORE });
    }
    const messages = parseMessages(body);
    if (!messages) {
        return NextResponse.json(
            { error: `Keep each message under ${MAX_MESSAGE_CHARS} characters. A demo chat is limited to ${MAX_USER_MESSAGES} questions.` },
            { status: 400, headers: NO_STORE },
        );
    }

    const limit = await checkRateLimit("assistant", clientIp(request.headers), HOURLY_LIMIT, WINDOW_SECONDS);
    if (!limit.allowed) {
        return NextResponse.json(
            { error: "You have used the demo a lot this hour. Please try again later, or chat with us on WhatsApp." },
            { status: 429, headers: { ...NO_STORE, "Retry-After": String(limit.retryAfter) } },
        );
    }

    const dailyCap = Number(process.env.AI_DAILY_CAP) > 0 ? Number(process.env.AI_DAILY_CAP) : DEFAULT_DAILY_CAP;
    const global = await checkRateLimit("assistant-global", "all", dailyCap, DAY_SECONDS);
    if (!global.allowed) {
        return NextResponse.json(
            { error: "The demo has reached its daily limit. Please try again tomorrow, or chat with us on WhatsApp." },
            { status: 429, headers: { ...NO_STORE, "Retry-After": String(global.retryAfter) } },
        );
    }

    try {
        const upstream = await fetch(`${config.baseUrl}/chat/completions`, {
            method: "POST",
            headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: config.model,
                max_tokens: MAX_OUTPUT_TOKENS,
                temperature: 0.3,
                stream: false,
                messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
            }),
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        });
        if (!upstream.ok) {
            return NextResponse.json({ error: "The assistant is unavailable right now." }, { status: 502, headers: NO_STORE });
        }
        const data = (await upstream.json()) as { choices?: Array<{ message?: { content?: unknown } }> };
        const reply = data.choices?.[0]?.message?.content;
        if (typeof reply !== "string" || !reply.trim()) {
            return NextResponse.json({ error: "The assistant is unavailable right now." }, { status: 502, headers: NO_STORE });
        }
        return NextResponse.json({ reply: reply.trim() }, { headers: NO_STORE });
    } catch {
        return NextResponse.json({ error: "The assistant is unavailable right now." }, { status: 502, headers: NO_STORE });
    }
}
