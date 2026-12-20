/**
 * Results of a passive, read-only review of https://www.xcodenexus.com.ng, run on REVIEW_DATE.
 * Everything here was observed from outside, with plain HTTP requests, a TLS handshake and DNS lookups.
 * If the site's headers change, re-run the checks and update this file and REVIEW_DATE.
 */
export const REVIEW_DATE = "2026-12-20";
export const REVIEW_DATE_LABEL = "20 December 2026";
export const REVIEW_TARGET = "https://www.xcodenexus.com.ng";

export type Severity = "Medium" | "Low" | "Info";

export interface Finding {
    id: string;
    title: string;
    severity: Severity;
    evidence: string;
    fix: string;
}

export const FINDINGS: readonly Finding[] = [
    {
        id: "F-01",
        title: "No Content-Security-Policy header",
        severity: "Medium",
        evidence:
            "The response headers for the home page contain no content-security-policy header. The page loads scripts from third-party services (analytics and live chat), so a policy would limit what a compromised or injected script could do.",
        fix: "Add a Content-Security-Policy in the site's header settings. Start in report-only mode, list the third-party sources the site really uses, then switch it to enforcing.",
    },
    {
        id: "F-02",
        title: "No protection against being shown inside another site's frame",
        severity: "Low",
        evidence:
            "The response has neither an x-frame-options header nor a frame-ancestors rule (which would live in a Content-Security-Policy). Another website could embed the pages in a frame.",
        fix: "Send X-Frame-Options: DENY, or the equivalent frame-ancestors 'none' directive in the Content-Security-Policy from F-01.",
    },
    {
        id: "F-03",
        title: "X-Content-Type-Options header missing",
        severity: "Low",
        evidence: "The response has no x-content-type-options header, so browsers may try to guess the type of a file instead of trusting the declared one.",
        fix: "Send X-Content-Type-Options: nosniff on every response.",
    },
    {
        id: "F-04",
        title: "No Referrer-Policy header",
        severity: "Low",
        evidence: "The response has no referrer-policy header, so browsers fall back to their default about how much of a page address they pass to other sites.",
        fix: "Send Referrer-Policy: strict-origin-when-cross-origin, or a stricter value.",
    },
    {
        id: "F-05",
        title: "No Permissions-Policy header",
        severity: "Low",
        evidence: "The response has no permissions-policy header, so nothing tells the browser to switch off features the site does not use, such as camera, microphone or location.",
        fix: "Send a Permissions-Policy that turns off the browser features the site does not need.",
    },
    {
        id: "F-06",
        title: "HTML pages answer cross-origin requests from any website",
        severity: "Info",
        evidence: "The home page response includes access-control-allow-origin: *. For a fully public page this is not harmful by itself.",
        fix: "Confirm that no private or per-user data is ever served from this domain. If it is not needed, restrict the header to the origins that need it.",
    },
    {
        id: "F-07",
        title: "HSTS does not cover subdomains and is not preload-ready",
        severity: "Info",
        evidence: "The strict-transport-security header is present with max-age=63072000 (two years), but it has no includeSubDomains or preload directive.",
        fix: "Once every subdomain works over HTTPS, add includeSubDomains. Add preload only if you want to be listed in browsers' preload lists.",
    },
    {
        id: "F-08",
        title: "No security.txt contact file",
        severity: "Info",
        evidence: "A request for /.well-known/security.txt returned HTTP 403, so there is no published place for researchers to report a problem.",
        fix: "Publish a security.txt file with a contact address, so anyone who finds a problem knows where to send it.",
    },
];

export interface PassedCheck {
    area: string;
    result: string;
}

export const PASSED: readonly PassedCheck[] = [
    {
        area: "HTTPS enforced",
        result: "Requests to http:// are redirected to https:// with a permanent (308) redirect, and so is the bare domain xcodenexus.com.ng, which goes to the www address.",
    },
    {
        area: "TLS setup",
        result: "The connection negotiated TLS 1.3. TLS 1.0 and 1.1 were refused. The certificate is issued by Let's Encrypt, covers www.xcodenexus.com.ng, and is valid from 19 December 2026 to 19 March 2027.",
    },
    {
        area: "Visible software versions",
        result: "The server header says only \"Vercel\", which names the hosting platform and gives no version number. There is no x-powered-by header and no generator tag in the page source.",
    },
    {
        area: "Cookies",
        result: "The server sent no Set-Cookie header, so there are no server cookies to check for the Secure, HttpOnly or SameSite flags. Third-party scripts such as analytics and chat set their own browser cookies, and those were outside this passive check.",
    },
    {
        area: "robots.txt and sitemap",
        result: "robots.txt allows crawling and only points to the sitemap. It does not list any private paths. The sitemap contains only public pages.",
    },
    {
        area: "Exposed files and admin pages",
        result: "Nine common sensitive addresses were requested once each (such as /.env, /.git/config, /admin, /wp-admin and /phpinfo.php). None returned content: the answers were 404 or 403.",
    },
    {
        area: "Mixed content",
        result: "The home page source contains no plain http:// resource links.",
    },
];

export const NEXT_STEPS = [
    "Add the missing security headers in F-01 to F-05. They are small changes, made in one place, and they remove most of the findings.",
    "Check that nothing private is served from this domain (F-06), and decide whether you want HSTS on subdomains (F-07).",
    "Publish a security.txt file (F-08).",
    "Re-run the same checks after the changes to confirm each finding is closed.",
] as const;

export const SEVERITY_ORDER: readonly Severity[] = ["Medium", "Low", "Info"];

export function countBySeverity(severity: Severity): number {
    return FINDINGS.filter((finding) => finding.severity === severity).length;
}
