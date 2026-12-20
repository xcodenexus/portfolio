import { NextResponse, type NextRequest } from "next/server";

/**
 * Sets a nonce-based Content-Security-Policy on every page.
 *
 * Scripts: only our own files and scripts carrying this request's nonce run. 'strict-dynamic' lets those trusted scripts
 * load what they need (Google Analytics, Smartsupp, Vercel Analytics), so no 'unsafe-inline' for scripts.
 * Styles: 'unsafe-inline' is needed because the animations set inline style attributes, which a nonce cannot cover.
 *
 * Next.js reads the nonce from the request header and adds it to its own scripts. That only happens while rendering,
 * so pages are rendered per request instead of at build time.
 */

/** true: the browser only reports violations. false: it blocks them. */
const REPORT_ONLY = false;

const IS_DEV = process.env.NODE_ENV === "development";

const SMARTSUPP = ["https://*.smartsupp.com", "https://*.smartsuppchat.com", "https://*.smartsuppcdn.com"];
// Google's list for GA4, including the Google Signals hosts (google.com, the local google.com.ng, doubleclick).
const GOOGLE_ANALYTICS = [
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
    "https://*.g.doubleclick.net",
    "https://*.google.com",
    "https://*.google.com.ng",
];

function buildPolicy(nonce: string): string {
    const directives: Record<string, string[]> = {
        "default-src": ["'self'"],
        "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(IS_DEV ? ["'unsafe-eval'"] : [])],
        "style-src": ["'self'", "'unsafe-inline'", ...SMARTSUPP],
        "img-src": ["'self'", "data:", "blob:", ...GOOGLE_ANALYTICS, ...SMARTSUPP],
        "font-src": ["'self'", "data:", ...SMARTSUPP],
        "connect-src": ["'self'", "https://formspree.io", ...GOOGLE_ANALYTICS, ...SMARTSUPP, "wss://*.smartsupp.com", "wss://*.smartsuppchat.com"],
        "frame-src": SMARTSUPP,
        "media-src": ["'self'", ...SMARTSUPP],
        "worker-src": ["'self'", "blob:"],
        "object-src": ["'none'"],
        "base-uri": ["'self'"],
        "form-action": ["'self'", "https://formspree.io"],
        "frame-ancestors": ["'none'"],
    };
    const policy = Object.entries(directives).map(([name, values]) => `${name} ${values.join(" ")}`);
    // Browsers post violations here; they show up in the server log as "[csp] ...".
    policy.push("report-uri /api/csp-report");
    // Ignored (with a console warning) in report-only mode, so only sent when enforcing.
    if (!REPORT_ONLY && !IS_DEV) policy.push("upgrade-insecure-requests");
    return policy.join("; ");
}

export function proxy(request: NextRequest) {
    const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
    const policy = buildPolicy(nonce);

    // Next.js looks for the nonce in this request header (never sent to the browser).
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-nonce", nonce);
    requestHeaders.set("Content-Security-Policy", policy);

    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set(REPORT_ONLY ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy", policy);
    return response;
}

export const config = {
    matcher: [
        {
            // Pages only: skip API routes, static files, image optimisation and metadata files.
            source: "/((?!api|_next/static|_next/image|_vercel|og/|favicon.ico|icon.svg|robots.txt|sitemap.xml|.*\\.(?:png|PNG|jpg|jpeg|webp|svg|ico|pdf)$).*)",
            missing: [
                { type: "header", key: "next-router-prefetch" },
                { type: "header", key: "purpose", value: "prefetch" },
            ],
        },
    ],
};
