"use client";

import { useEffect, useRef, useState } from "react";
import { BellRing, RotateCcw } from "lucide-react";

interface MenuItem {
    id: string;
    name: string;
    price: number;
}

const MENU: readonly MenuItem[] = [
    { id: "jollof", name: "Jollof rice and chicken", price: 3500 },
    { id: "fried", name: "Fried rice and plantain", price: 3200 },
    { id: "moimoi", name: "Moi moi (2 wraps)", price: 1200 },
    { id: "zobo", name: "Zobo drink", price: 800 },
];
const AREAS = ["Ikeja", "Yaba", "Lekki", "Surulere"] as const;
const BUSINESS = "Mama Tee's Kitchen (fictional)";

type Step = "menu" | "area" | "summary" | "sent";
type Line = { from: "bot" | "me"; text: string };

const naira = (amount: number): string => `₦${amount.toLocaleString("en-NG")}`;

const GREETING: Line[] = [{ from: "bot", text: `Welcome to Mama Tee's Kitchen! 🍛 What would you like to order today? Tap the items below.` }];

/** A scripted, deterministic WhatsApp-style order flow for a fictional business. Nothing is sent anywhere. */
export default function OrderBotDemo() {
    const [step, setStep] = useState<Step>("menu");
    const [lines, setLines] = useState<readonly Line[]>(GREETING);
    const [cart, setCart] = useState<readonly MenuItem[]>([]);
    const [area, setArea] = useState("");
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
    }, [lines]);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    function addItem(item: MenuItem) {
        setCart([...cart, item]);
        setLines([...lines, { from: "me", text: item.name }, { from: "bot", text: `Added ${item.name} (${naira(item.price)}). Anything else, or shall we choose a delivery area?` }]);
    }

    function chooseArea(chosen: string) {
        setArea(chosen);
        setStep("summary");
        const items = cart.map((item) => `• ${item.name} ${naira(item.price)}`).join("\n");
        setLines([
            ...lines,
            { from: "me", text: chosen },
            { from: "bot", text: `Here is your order:\n${items}\nDelivery to ${chosen}\nTotal: ${naira(total)}\n\nShall I send it to the kitchen?` },
        ]);
    }

    function confirm() {
        setStep("sent");
        setLines([...lines, { from: "me", text: "Yes, send it" }, { from: "bot", text: "Done! Your order has been sent. Mama Tee will confirm shortly. Thank you! 🙏" }]);
    }

    function reset() {
        setStep("menu");
        setLines(GREETING);
        setCart([]);
        setArea("");
    }

    const quickReply = "min-h-11 rounded-full border border-[#128C7E] bg-white px-4 text-sm font-bold text-[#075E54] transition-colors hover:bg-[#128C7E] hover:text-white";

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4 text-white">
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/20 text-sm font-semibold" aria-hidden="true">
                        M
                    </span>
                    <p className="text-sm font-semibold">{BUSINESS}</p>
                </div>
                <div ref={logRef} className="flex h-80 flex-col gap-2 overflow-y-auto bg-[#ECE5DD] p-4" role="log" aria-label="Simulated chat">
                    {lines.map((line, index) => (
                        <p
                            key={`${index}-${line.from}`}
                            className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-sm font-medium leading-relaxed text-ink shadow-sm ${
                                line.from === "me" ? "self-end bg-[#DCF8C6]" : "self-start bg-white"
                            }`}
                        >
                            {line.text}
                        </p>
                    ))}
                </div>
                <div className="flex flex-wrap gap-2 border-t border-line bg-white p-4">
                    {step === "menu" && (
                        <>
                            {MENU.map((item) => (
                                <button key={item.id} type="button" onClick={() => addItem(item)} className={quickReply}>
                                    {item.name} {naira(item.price)}
                                </button>
                            ))}
                            {cart.length > 0 && (
                                <button type="button" onClick={() => setStep("area")} className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]">
                                    Choose delivery area
                                </button>
                            )}
                        </>
                    )}
                    {step === "area" &&
                        AREAS.map((place) => (
                            <button key={place} type="button" onClick={() => chooseArea(place)} className={quickReply}>
                                {place}
                            </button>
                        ))}
                    {step === "summary" && (
                        <button type="button" onClick={confirm} className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-accent-strong text-white hover:bg-[#9A3412] min-h-12 px-5 text-[15px]">
                            Yes, send it
                        </button>
                    )}
                    {step === "sent" && (
                        <button type="button" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-[10px] font-medium text-center transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 border border-line bg-surface text-ink hover:border-line-strong hover:bg-paper min-h-12 px-5 text-[15px]">
                            <RotateCcw size={16} aria-hidden="true" /> Start again
                        </button>
                    )}
                </div>
            </div>

            <div className="flex flex-col rounded-2xl border border-line bg-white p-6">
                <p className="flex items-center gap-2 text-label text-gray-600">
                    <BellRing size={14} aria-hidden="true" /> What the owner sees
                </p>
                {step === "sent" ? (
                    <div role="status" className="mt-5 rounded-2xl border-2 border-accent-strong bg-paper p-5">
                        <p className="text-lg font-semibold tracking-tight text-ink">New order received</p>
                        <ul className="mt-3 space-y-1 text-sm font-medium text-gray-700">
                            {cart.map((item, index) => (
                                <li key={`${item.id}-${index}`}>
                                    {item.name} <span className="font-semibold">{naira(item.price)}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-sm font-semibold text-ink">Deliver to: {area}</p>
                        <p className="text-sm font-semibold text-ink">Total: {naira(total)}</p>
                    </div>
                ) : (
                    <p className="mt-5 font-medium leading-relaxed text-gray-600">
                        When a customer confirms an order, the owner gets an alert like this with the items, the area and the total. Place an order in the chat to see it.
                    </p>
                )}
                <p className="mt-auto pt-6 text-xs font-medium leading-relaxed text-gray-600">
                    Simulated demo with a fictional business. Real bots run on the official WhatsApp Business platform.
                </p>
            </div>
        </div>
    );
}
