import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isPublicAddress, parseTarget } from "./address.ts";

describe("isPublicAddress", () => {
    it("rejects private, loopback, link-local and reserved IPv4 addresses", () => {
        for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.169.254", "0.0.0.0", "100.64.0.1", "224.0.0.1", "255.255.255.255", "198.18.0.1"]) {
            assert.equal(isPublicAddress(ip), false, ip);
        }
    });

    it("accepts public IPv4 addresses", () => {
        for (const ip of ["8.8.8.8", "1.1.1.1", "172.32.0.1", "216.198.79.1", "93.184.216.34"]) {
            assert.equal(isPublicAddress(ip), true, ip);
        }
    });

    it("rejects loopback, unique-local, link-local and mapped private IPv6 addresses", () => {
        for (const ip of ["::1", "::", "fc00::1", "fd12:3456::1", "fe80::1", "ff02::1", "::ffff:127.0.0.1", "::ffff:10.0.0.1", "::ffff:169.254.169.254", "2001:db8::1", "64:ff9b::7f00:1", "2002:7f00:1::1"]) {
            assert.equal(isPublicAddress(ip), false, ip);
        }
    });

    it("accepts public IPv6 addresses", () => {
        for (const ip of ["2606:4700:4700::1111", "2001:4860:4860::8888", "::ffff:8.8.8.8"]) {
            assert.equal(isPublicAddress(ip), true, ip);
        }
    });

    it("rejects text that is not an address", () => {
        assert.equal(isPublicAddress("not-an-ip"), false);
        assert.equal(isPublicAddress("999.1.1.1"), false);
    });
});

describe("parseTarget", () => {
    it("accepts a bare domain and normalises it to the hostname", () => {
        assert.deepEqual(parseTarget("Example.com/some/path?x=1"), { ok: true, host: "example.com" });
        assert.deepEqual(parseTarget("https://www.example.com/"), { ok: true, host: "www.example.com" });
        assert.deepEqual(parseTarget("http://example.com"), { ok: true, host: "example.com" });
    });

    it("rejects localhost and internal names", () => {
        for (const text of ["http://localhost", "localhost", "http://app.localhost", "printer.local", "db.internal"]) {
            assert.equal(parseTarget(text).ok, false, text);
        }
    });

    it("rejects IP addresses in every notation", () => {
        for (const text of ["http://127.0.0.1", "http://169.254.169.254/latest/meta-data", "http://10.0.0.5", "http://[::1]/", "http://2130706433/", "http://0x7f.0.0.1/", "http://0177.0.0.1/", "192.168.1.1"]) {
            assert.equal(parseTarget(text).ok, false, text);
        }
    });

    it("rejects other schemes, credentials and custom ports", () => {
        for (const text of ["ftp://example.com", "file:///etc/passwd", "javascript:alert(1)", "https://user:pw@example.com", "https://example.com:8080", ""]) {
            assert.equal(parseTarget(text).ok, false, text);
        }
    });

    it("rejects very long input", () => {
        assert.equal(parseTarget(`${"a".repeat(400)}.com`).ok, false);
    });
});
