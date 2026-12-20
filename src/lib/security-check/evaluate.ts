/**
 * Turns what we observed about a site into graded checks. Pure functions, no network, so it can be tested alone.
 * The tool only ever looks at what any browser receives from the homepage.
 */

export type CheckStatus = "pass" | "warn" | "fail";

export interface CheckResult {
    id: string;
    title: string;
    status: CheckStatus;
    /** One plain-English line about what was found. */
    explanation: string;
    /** A short fix. Empty when the check passed. */
    fix: string;
}

export type Grade = "A" | "B" | "C" | "D" | "F";

export interface Observed {
    /** True when the HTTPS homepage answered and the final page is served over HTTPS. */
    httpsAvailable: boolean;
    httpsProblem?: string;
    /** What happened when plain http:// was requested. */
    httpRedirect: "redirects" | "no-redirect" | "unreachable";
    tls: { valid: boolean; daysLeft: number | null; problem?: string } | null;
    /** Lower-case header names. `set-cookie` is an array. */
    headers: Record<string, string | string[] | undefined>;
    /** First part of the homepage HTML. */
    html: string;
}

interface Definition {
    id: string;
    title: string;
    weight: number;
    run: (o: Observed) => Omit<CheckResult, "id" | "title">;
}

const SIX_MONTHS_SECONDS = 15_552_000;

function header(o: Observed, name: string): string | undefined {
    const value = o.headers[name];
    return Array.isArray(value) ? value.join(", ") : value;
}

const result = (status: CheckStatus, explanation: string, fix = ""): Omit<CheckResult, "id" | "title"> => ({ status, explanation, fix });

/** Pulls one directive's value out of a Content-Security-Policy. */
function cspDirective(csp: string, name: string): string | undefined {
    for (const part of csp.split(";")) {
        const [directive, ...rest] = part.trim().split(/\s+/);
        if (directive?.toLowerCase() === name) return rest.join(" ");
    }
    return undefined;
}

export interface CookieIssue {
    name: string;
    missing: string[];
}

export function cookieIssues(setCookies: readonly string[]): CookieIssue[] {
    return setCookies.map((raw) => {
        const [pair, ...attrs] = raw.split(";").map((part) => part.trim());
        const names = attrs.map((attr) => attr.split("=")[0].toLowerCase());
        const missing: string[] = [];
        if (!names.includes("secure")) missing.push("Secure");
        if (!names.includes("httponly")) missing.push("HttpOnly");
        if (!names.includes("samesite")) missing.push("SameSite");
        return { name: pair.split("=")[0] || "(unnamed)", missing };
    });
}

/** Mixed content: http:// files loaded by an https page. Plain links to other sites are not counted. */
export function findMixedContent(html: string): string[] {
    const found: string[] = [];
    const resource = /<(script|img|iframe|source|video|audio|embed)\b[^>]*?\bsrc\s*=\s*["'](http:\/\/[^"']+)["']/gi;
    const stylesheet = /<link\b(?=[^>]*\brel\s*=\s*["']?stylesheet)[^>]*?\bhref\s*=\s*["'](http:\/\/[^"']+)["']/gi;
    for (const match of html.matchAll(resource)) found.push(match[2]);
    for (const match of html.matchAll(stylesheet)) found.push(match[1]);
    return found;
}

export function findGenerator(html: string): string | undefined {
    const forward = /<meta\b[^>]*\bname\s*=\s*["']generator["'][^>]*\bcontent\s*=\s*["']([^"']*)["']/i.exec(html);
    const backward = /<meta\b[^>]*\bcontent\s*=\s*["']([^"']*)["'][^>]*\bname\s*=\s*["']generator["']/i.exec(html);
    return (forward ?? backward)?.[1]?.trim() || undefined;
}

const DEFINITIONS: readonly Definition[] = [
    {
        id: "https",
        title: "HTTPS is available",
        weight: 15,
        run: (o) =>
            o.httpsAvailable
                ? result("pass", "The site loads over an encrypted HTTPS connection.")
                : result("fail", o.httpsProblem ?? "The site did not load over HTTPS.", "Install a certificate (most hosts offer a free one) and serve the whole site over HTTPS."),
    },
    {
        id: "http-redirect",
        title: "HTTP redirects to HTTPS",
        weight: 8,
        run: (o) => {
            if (o.httpRedirect === "redirects") return result("pass", "Visitors who type the plain http:// address are sent to the secure version.");
            if (o.httpRedirect === "unreachable") return result("warn", "Nothing answered on the plain http:// address, so people who type it may get an error.", "Answer on port 80 with a permanent redirect to the https:// address.");
            return result("fail", "The plain http:// address loads without sending visitors to HTTPS.", "Add a permanent (301 or 308) redirect from http:// to https://.");
        },
    },
    {
        id: "tls",
        title: "TLS certificate is valid",
        weight: 10,
        run: (o) => {
            if (!o.tls) return result("fail", "The certificate could not be checked because HTTPS did not work.", "Fix HTTPS first, then check again.");
            if (!o.tls.valid) return result("fail", o.tls.problem ?? "The certificate is not trusted by browsers.", "Replace it with a valid certificate that matches your domain name.");
            if (o.tls.daysLeft !== null && o.tls.daysLeft < 0) return result("fail", "The certificate has expired.", "Renew the certificate now.");
            if (o.tls.daysLeft !== null && o.tls.daysLeft < 14) return result("warn", `The certificate expires in ${o.tls.daysLeft} days.`, "Renew it soon, and set up automatic renewal.");
            return result("pass", o.tls.daysLeft === null ? "The certificate is valid." : `The certificate is valid and expires in ${o.tls.daysLeft} days.`);
        },
    },
    {
        id: "hsts",
        title: "HSTS (Strict-Transport-Security)",
        weight: 8,
        run: (o) => {
            const value = header(o, "strict-transport-security");
            if (!value) return result("fail", "The site does not tell browsers to always use HTTPS.", "Send Strict-Transport-Security: max-age=31536000; includeSubDomains.");
            const maxAge = Number(/max-age\s*=\s*"?(\d+)/i.exec(value)?.[1] ?? 0);
            if (maxAge < SIX_MONTHS_SECONDS) return result("warn", "HSTS is on, but its lifetime is short.", "Raise max-age to at least 15552000 (six months), ideally 31536000 (one year).");
            return result("pass", "Browsers are told to always use HTTPS for this site.");
        },
    },
    {
        id: "csp",
        title: "Content-Security-Policy",
        weight: 12,
        run: (o) => {
            const value = header(o, "content-security-policy");
            if (!value) return result("fail", "No Content-Security-Policy, so the browser has no list of allowed script sources.", "Add a Content-Security-Policy. Start in report-only mode, then enforce it.");
            if (/'unsafe-eval'/i.test(value) || /(^|;)\s*script-src[^;]*'unsafe-inline'/i.test(value)) {
                return result("warn", "A Content-Security-Policy is set, but it allows unsafe scripts, which weakens it.", "Remove 'unsafe-inline' and 'unsafe-eval' from script-src, using nonces or hashes instead.");
            }
            return result("pass", "A Content-Security-Policy limits where scripts can load from.");
        },
    },
    {
        id: "framing",
        title: "Clickjacking protection",
        weight: 8,
        run: (o) => {
            const xfo = header(o, "x-frame-options");
            const csp = header(o, "content-security-policy");
            const ancestors = csp ? cspDirective(csp, "frame-ancestors") : undefined;
            if (ancestors !== undefined || (xfo && /deny|sameorigin/i.test(xfo))) return result("pass", "Other websites cannot show your pages inside a frame.");
            return result("fail", "Other websites could show your pages inside a hidden frame.", "Send X-Frame-Options: DENY, or a frame-ancestors rule in your Content-Security-Policy.");
        },
    },
    {
        id: "nosniff",
        title: "X-Content-Type-Options",
        weight: 6,
        run: (o) =>
            /nosniff/i.test(header(o, "x-content-type-options") ?? "")
                ? result("pass", "Browsers are told not to guess file types.")
                : result("fail", "Browsers may guess file types instead of trusting the declared one.", "Send X-Content-Type-Options: nosniff."),
    },
    {
        id: "referrer",
        title: "Referrer-Policy",
        weight: 5,
        run: (o) => {
            const value = header(o, "referrer-policy");
            if (!value) return result("fail", "No rule about how much of your page address is shared with other sites.", "Send Referrer-Policy: strict-origin-when-cross-origin.");
            if (/unsafe-url|no-referrer-when-downgrade/i.test(value)) return result("warn", "The referrer rule shares full page addresses with other sites.", "Use strict-origin-when-cross-origin or stricter.");
            return result("pass", "A referrer rule limits what is shared with other sites.");
        },
    },
    {
        id: "permissions",
        title: "Permissions-Policy",
        weight: 4,
        run: (o) =>
            header(o, "permissions-policy")
                ? result("pass", "Browser features such as camera and location are limited by policy.")
                : result("fail", "Nothing switches off browser features the site does not use, such as camera or location.", "Send a Permissions-Policy that disables the features you do not need."),
    },
    {
        id: "cookies",
        title: "Cookie flags",
        weight: 10,
        run: (o) => {
            const raw = o.headers["set-cookie"];
            const cookies = Array.isArray(raw) ? raw : raw ? [raw] : [];
            if (cookies.length === 0) return result("pass", "The homepage sets no cookies.");
            const issues = cookieIssues(cookies).filter((issue) => issue.missing.length > 0);
            if (issues.length === 0) return result("pass", "Every cookie set by the homepage has Secure, HttpOnly and SameSite.");
            const label = issues.map((issue) => `${issue.name} (missing ${issue.missing.join(", ")})`).join("; ");
            const noSecure = issues.some((issue) => issue.missing.includes("Secure"));
            return result(noSecure ? "fail" : "warn", `Some cookies are missing safety flags: ${label}.`, "Add Secure, HttpOnly and SameSite to every cookie.");
        },
    },
    {
        id: "versions",
        title: "Software version disclosure",
        weight: 6,
        run: (o) => {
            const server = header(o, "server");
            const poweredBy = header(o, "x-powered-by");
            const leaks = [server && /\d+\.\d+/.test(server) ? `Server: ${server}` : null, poweredBy ? `X-Powered-By: ${poweredBy}` : null].filter(Boolean);
            return leaks.length === 0
                ? result("pass", "The server does not announce its software or version.")
                : result("warn", `The server announces what it runs (${leaks.join(", ")}), which helps attackers pick known exploits.`, "Hide or remove the Server version and X-Powered-By headers.");
        },
    },
    {
        id: "generator",
        title: "Generator tag",
        weight: 4,
        run: (o) => {
            const generator = findGenerator(o.html);
            if (!generator) return result("pass", "The page does not advertise a CMS or its version.");
            if (/\d+\.\d+/.test(generator)) return result("warn", `The page advertises "${generator}", including a version number.`, "Remove the generator meta tag and keep the software up to date.");
            return result("pass", `The page names its CMS ("${generator}") but not a version.`);
        },
    },
    {
        id: "mixed-content",
        title: "Mixed content",
        weight: 4,
        run: (o) => {
            const found = findMixedContent(o.html);
            return found.length === 0
                ? result("pass", "No insecure http:// files were found on the homepage.")
                : result("fail", `The secure page loads ${found.length} file(s) over plain http://, which browsers may block or flag.`, "Change every http:// resource address to https://.");
        },
    },
];

export function gradeFor(score: number): Grade {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

export interface Evaluation {
    grade: Grade;
    /** 0 to 100. */
    score: number;
    checks: CheckResult[];
    /** Set when later checks were skipped because HTTPS did not work. */
    skippedNote?: string;
}

const TRANSPORT_IDS = new Set(["https", "http-redirect", "tls"]);

export function evaluate(observed: Observed): Evaluation {
    const usable = observed.httpsAvailable;
    const defs = usable ? DEFINITIONS : DEFINITIONS.filter((definition) => TRANSPORT_IDS.has(definition.id));
    const checks = defs.map(({ id, title, run }) => ({ id, title, ...run(observed) }));
    const total = defs.reduce((sum, definition) => sum + definition.weight, 0);
    const earned = defs.reduce((sum, definition, index) => {
        const status = checks[index].status;
        return sum + (status === "pass" ? definition.weight : status === "warn" ? definition.weight / 2 : 0);
    }, 0);
    if (!usable) {
        return { grade: "F", score: Math.round((earned / 100) * 100), checks, skippedNote: "The other checks were skipped because the site did not work over HTTPS." };
    }
    const score = Math.round((earned / total) * 100);
    return { grade: gradeFor(score), score, checks };
}
