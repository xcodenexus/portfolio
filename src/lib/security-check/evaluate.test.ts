import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cookieIssues, evaluate, findGenerator, findMixedContent, gradeFor, type Observed } from "./evaluate.ts";

const GOOD: Observed = {
    httpsAvailable: true,
    httpRedirect: "redirects",
    tls: { valid: true, daysLeft: 60 },
    headers: {
        "strict-transport-security": "max-age=31536000; includeSubDomains",
        "content-security-policy": "default-src 'self'; frame-ancestors 'none'",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy": "camera=()",
    },
    html: "<html><head></head><body>ok</body></html>",
};

const statusOf = (observed: Observed, id: string) => evaluate(observed).checks.find((check) => check.id === id)?.status;

describe("evaluate", () => {
    it("gives a clean site an A", () => {
        const evaluation = evaluate(GOOD);
        assert.equal(evaluation.grade, "A");
        assert.equal(evaluation.score, 100);
        assert.ok(evaluation.checks.every((check) => check.status === "pass"));
    });

    it("fails the header checks that are missing", () => {
        const observed: Observed = { ...GOOD, headers: { "strict-transport-security": "max-age=63072000" } };
        assert.equal(statusOf(observed, "csp"), "fail");
        assert.equal(statusOf(observed, "framing"), "fail");
        assert.equal(statusOf(observed, "nosniff"), "fail");
        assert.equal(statusOf(observed, "hsts"), "pass");
        assert.equal(evaluate(observed).grade, "D");
    });

    it("accepts frame-ancestors in place of X-Frame-Options", () => {
        assert.equal(statusOf(GOOD, "framing"), "pass");
        const withXfo: Observed = { ...GOOD, headers: { ...GOOD.headers, "content-security-policy": undefined, "x-frame-options": "DENY" } };
        assert.equal(statusOf(withXfo, "framing"), "pass");
    });

    it("warns on short HSTS and unsafe CSP", () => {
        const observed: Observed = { ...GOOD, headers: { ...GOOD.headers, "strict-transport-security": "max-age=300", "content-security-policy": "script-src 'self' 'unsafe-inline'" } };
        assert.equal(statusOf(observed, "hsts"), "warn");
        assert.equal(statusOf(observed, "csp"), "warn");
    });

    it("flags version disclosure and generator versions", () => {
        const observed: Observed = { ...GOOD, headers: { ...GOOD.headers, server: "nginx/1.18.0", "x-powered-by": "PHP/7.4" }, html: '<meta name="generator" content="WordPress 5.8">' };
        assert.equal(statusOf(observed, "versions"), "warn");
        assert.equal(statusOf(observed, "generator"), "warn");
        assert.equal(statusOf({ ...GOOD, headers: { ...GOOD.headers, server: "Vercel" } }, "versions"), "pass");
    });

    it("fails when HTTPS does not work and skips the rest", () => {
        const evaluation = evaluate({ ...GOOD, httpsAvailable: false, httpsProblem: "Connection refused.", tls: null });
        assert.equal(evaluation.grade, "F");
        assert.deepEqual(evaluation.checks.map((check) => check.id), ["https", "http-redirect", "tls"]);
        assert.ok(evaluation.skippedNote);
    });

    it("reports certificate problems", () => {
        assert.equal(statusOf({ ...GOOD, tls: { valid: false, daysLeft: null, problem: "expired" } }, "tls"), "fail");
        assert.equal(statusOf({ ...GOOD, tls: { valid: true, daysLeft: 5 } }, "tls"), "warn");
    });
});

describe("helpers", () => {
    it("finds missing cookie flags", () => {
        const issues = cookieIssues(["a=1; Secure; HttpOnly; SameSite=Lax", "b=2; Path=/"]);
        assert.deepEqual(issues[0].missing, []);
        assert.deepEqual(issues[1].missing, ["Secure", "HttpOnly", "SameSite"]);
    });

    it("finds mixed content but ignores ordinary links", () => {
        const html = '<img src="http://a.test/x.png"><a href="http://b.test">link</a><link rel="stylesheet" href="http://c.test/s.css"><script src="https://ok.test/a.js"></script>';
        assert.deepEqual(findMixedContent(html), ["http://a.test/x.png", "http://c.test/s.css"]);
    });

    it("reads the generator tag in either attribute order", () => {
        assert.equal(findGenerator('<meta content="Hugo 0.1" name="generator">'), "Hugo 0.1");
        assert.equal(findGenerator("<html></html>"), undefined);
    });

    it("maps scores to grades", () => {
        assert.deepEqual([95, 85, 75, 65, 10].map(gradeFor), ["A", "B", "C", "D", "F"]);
    });
});
