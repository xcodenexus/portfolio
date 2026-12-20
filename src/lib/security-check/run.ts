import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import type net from "node:net";
import type { TLSSocket } from "node:tls";
import { isPublicAddress, parseTarget } from "./address";
import { evaluate, type Evaluation, type Observed } from "./evaluate";

/** Passive checks only: one GET to the homepage, one look at what plain http:// does, nothing else. */
const TOTAL_TIMEOUT_MS = 8000;
const MAX_REDIRECTS = 3;
const MAX_HTML_BYTES = 200 * 1024;
const USER_AGENT = "Mozilla/5.0 (compatible; XcodeNexusSecurityCheck/1.0; +https://www.xcodenexus.com.ng/security)";

const CERT_ERRORS = new Set([
    "CERT_HAS_EXPIRED",
    "CERT_NOT_YET_VALID",
    "DEPTH_ZERO_SELF_SIGNED_CERT",
    "SELF_SIGNED_CERT_IN_CHAIN",
    "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
    "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
    "ERR_TLS_CERT_ALTNAME_INVALID",
]);

export class CheckError extends Error {
    constructor(
        readonly kind: "not-found" | "blocked" | "unreachable",
        message: string,
    ) {
        super(message);
    }
}

/**
 * DNS lookup that refuses any address outside the public internet. It runs at connection time, so the address that
 * was checked is the address that is used (no gap for DNS rebinding).
 */
const safeLookup: net.LookupFunction = (hostname, options, callback) => {
    dns.lookup(hostname, { family: options.family, hints: options.hints, all: true }, (error, addresses) => {
        if (error) return callback(error, "", 0);
        if (addresses.length === 0 || addresses.some((entry) => !isPublicAddress(entry.address))) {
            const blocked = new Error("blocked_address") as NodeJS.ErrnoException;
            blocked.code = "BLOCKED_ADDRESS";
            return callback(blocked, "", 0);
        }
        if (options.all) return callback(null, addresses, undefined);
        return callback(null, addresses[0].address, addresses[0].family);
    });
};

interface Response {
    status: number;
    headers: Record<string, string | string[] | undefined>;
    body: string;
    tls?: { authorized: boolean; authorizationError?: string; validTo?: string };
    url: URL;
}

interface RequestOptions {
    rejectUnauthorized?: boolean;
    readBody: boolean;
    deadline: number;
}

function requestOnce(url: URL, { rejectUnauthorized = true, readBody, deadline }: RequestOptions): Promise<Response> {
    return new Promise((resolve, reject) => {
        const remaining = deadline - Date.now();
        if (remaining <= 0) return reject(new CheckError("unreachable", "The check took too long."));
        const isHttps = url.protocol === "https:";
        const transport = isHttps ? https : http;
        const request = transport.request(
            {
                host: url.hostname,
                port: isHttps ? 443 : 80,
                path: "/",
                method: "GET",
                lookup: safeLookup,
                headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml", "Accept-Encoding": "identity", Connection: "close" },
                ...(isHttps ? { rejectUnauthorized, servername: url.hostname } : {}),
            },
            (response) => {
                // Read the certificate now: once the body is cut off the socket is closed and it is no longer available.
                const socket = response.socket as TLSSocket;
                const tls: Response["tls"] = isHttps
                    ? {
                          authorized: socket.authorized,
                          authorizationError: socket.authorizationError?.toString(),
                          validTo: typeof socket.getPeerCertificate === "function" ? socket.getPeerCertificate().valid_to : undefined,
                      }
                    : undefined;
                const finish = (body: string) => {
                    clearTimeout(timer);
                    resolve({ status: response.statusCode ?? 0, headers: response.headers, body, url, tls });
                };
                if (!readBody) {
                    response.destroy();
                    return finish("");
                }
                const chunks: Buffer[] = [];
                let size = 0;
                response.on("data", (chunk: Buffer) => {
                    size += chunk.length;
                    chunks.push(chunk);
                    if (size >= MAX_HTML_BYTES) response.destroy(); // enough HTML; stop downloading
                });
                response.on("close", () => finish(Buffer.concat(chunks).subarray(0, MAX_HTML_BYTES).toString("utf8")));
                response.on("error", () => finish(Buffer.concat(chunks).subarray(0, MAX_HTML_BYTES).toString("utf8")));
            },
        );
        const timer = setTimeout(() => request.destroy(new CheckError("unreachable", "The site took too long to answer.")), remaining);
        request.on("error", (error) => {
            clearTimeout(timer);
            reject(error);
        });
        request.end();
    });
}

function isRedirect(status: number): boolean {
    return [301, 302, 303, 307, 308].includes(status);
}

/** Resolves a Location header and applies the same safety rules as the first URL. */
function nextUrl(current: URL, location: string): URL | null {
    let target: URL;
    try {
        target = new URL(location, current);
    } catch {
        return null;
    }
    const parsed = parseTarget(`${target.protocol}//${target.host}`);
    if (!parsed.ok || target.username || target.password) return null;
    return new URL(`${target.protocol}//${parsed.host}/`);
}

interface HomepageResult {
    response: Response;
    finalUrl: URL;
    verified: boolean;
    problem?: string;
}

/** GETs the HTTPS homepage and follows up to three redirects, re-checking every hop. */
async function fetchHomepage(host: string, deadline: number): Promise<HomepageResult> {
    let url = new URL(`https://${host}/`);
    let verified = true;
    let problem: string | undefined;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
        let response: Response;
        try {
            response = await requestOnce(url, { readBody: true, deadline, rejectUnauthorized: verified });
        } catch (error) {
            const code = (error as NodeJS.ErrnoException).code ?? "";
            if (url.protocol === "https:" && verified && CERT_ERRORS.has(code)) {
                // Look at the site anyway, so the other results are still useful, but record that the certificate is not trusted.
                verified = false;
                problem = certProblem(code);
                hop -= 1;
                continue;
            }
            throw error;
        }
        const location = response.headers.location;
        if (isRedirect(response.status) && typeof location === "string") {
            const next = nextUrl(url, location);
            if (!next) throw new CheckError("blocked", "The site redirects somewhere that cannot be checked.");
            url = next;
            continue;
        }
        return { response, finalUrl: url, verified, problem };
    }
    throw new CheckError("unreachable", "The site redirects too many times.");
}

function certProblem(code: string): string {
    switch (code) {
        case "CERT_HAS_EXPIRED":
            return "The certificate has expired.";
        case "CERT_NOT_YET_VALID":
            return "The certificate is not valid yet.";
        case "ERR_TLS_CERT_ALTNAME_INVALID":
            return "The certificate does not match this domain name.";
        case "DEPTH_ZERO_SELF_SIGNED_CERT":
        case "SELF_SIGNED_CERT_IN_CHAIN":
            return "The certificate is self-signed, so browsers will not trust it.";
        default:
            return "Browsers cannot verify the certificate chain.";
    }
}

async function checkHttpRedirect(host: string, deadline: number): Promise<Observed["httpRedirect"]> {
    try {
        const response = await requestOnce(new URL(`http://${host}/`), { readBody: false, deadline });
        const location = response.headers.location;
        if (isRedirect(response.status) && typeof location === "string" && /^https:\/\//i.test(new URL(location, response.url).toString())) return "redirects";
        return "no-redirect";
    } catch {
        return "unreachable";
    }
}

function daysUntil(validTo: string | undefined): number | null {
    if (!validTo) return null;
    const time = Date.parse(validTo);
    return Number.isNaN(time) ? null : Math.floor((time - Date.now()) / 86_400_000);
}

export interface SecurityCheckResult extends Evaluation {
    /** The hostname that was checked (after redirects). */
    host: string;
}

/**
 * Runs the passive checks for a hostname that has already passed parseTarget.
 * Throws CheckError for a name that does not exist, a blocked address or an unreachable site.
 */
export async function runSecurityCheck(host: string): Promise<SecurityCheckResult> {
    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    const redirectCheck = checkHttpRedirect(host, deadline);

    let page: HomepageResult | null = null;
    let httpsProblem: string | undefined;
    try {
        page = await fetchHomepage(host, deadline);
    } catch (error) {
        const code = (error as NodeJS.ErrnoException).code ?? "";
        if (code === "BLOCKED_ADDRESS") throw new CheckError("blocked", "That address is not allowed.");
        if (error instanceof CheckError && error.kind === "blocked") throw error;
        if (code === "ENOTFOUND" || code === "EAI_AGAIN") throw new CheckError("not-found", "We could not find that website. Check the spelling.");
        httpsProblem = error instanceof CheckError ? error.message : "The site did not answer over HTTPS.";
    }
    const httpRedirect = await redirectCheck;

    if (!page) {
        const observed: Observed = { httpsAvailable: false, httpsProblem, httpRedirect, tls: null, headers: {}, html: "" };
        return { host, ...evaluate(observed) };
    }

    const { response, finalUrl, verified, problem } = page;
    const finalIsHttps = finalUrl.protocol === "https:";
    const tls = response.tls;
    const daysLeft = daysUntil(tls?.validTo);
    const observed: Observed = {
        httpsAvailable: finalIsHttps,
        httpsProblem: finalIsHttps ? undefined : "The HTTPS address redirects visitors back to plain HTTP.",
        httpRedirect,
        tls: finalIsHttps
            ? { valid: verified && (tls?.authorized ?? false), daysLeft, problem: problem ?? (tls?.authorizationError ? certProblem(tls.authorizationError) : undefined) }
            : null,
        headers: response.headers,
        html: response.body,
    };
    return { host: finalUrl.hostname, ...evaluate(observed) };
}
