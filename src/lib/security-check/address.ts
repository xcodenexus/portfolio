/**
 * Address and URL safety for the security check tool. This file has no imports, so it can be tested
 * on its own. Everything here exists to stop the tool being used to reach private networks (SSRF).
 */

const IPV4_PATTERN = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;

/** [network, prefix length] pairs for IPv4 ranges that are not public internet addresses. */
const RESERVED_IPV4: ReadonlyArray<readonly [number, number]> = [
    [0x00000000, 8], // "this" network
    [0x0a000000, 8], // 10.0.0.0/8 private
    [0x64400000, 10], // 100.64.0.0/10 carrier-grade NAT
    [0x7f000000, 8], // loopback
    [0xa9fe0000, 16], // 169.254.0.0/16 link-local (includes cloud metadata 169.254.169.254)
    [0xac100000, 12], // 172.16.0.0/12 private
    [0xc0000000, 24], // 192.0.0.0/24 protocol assignments
    [0xc0000200, 24], // 192.0.2.0/24 documentation
    [0xc0586300, 24], // 192.88.99.0/24 6to4 relay
    [0xc0a80000, 16], // 192.168.0.0/16 private
    [0xc6120000, 15], // 198.18.0.0/15 benchmarking
    [0xc6336400, 24], // 198.51.100.0/24 documentation
    [0xcb007100, 24], // 203.0.113.0/24 documentation
    [0xe0000000, 4], // 224.0.0.0/4 multicast
    [0xf0000000, 4], // 240.0.0.0/4 reserved, includes broadcast
];

function ipv4ToNumber(ip: string): number | null {
    const match = IPV4_PATTERN.exec(ip);
    if (!match) return null;
    const octets = match.slice(1).map(Number);
    if (octets.some((octet) => octet > 255)) return null;
    return ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
}

export function isPublicIPv4(ip: string): boolean {
    const value = ipv4ToNumber(ip);
    if (value === null) return false;
    return !RESERVED_IPV4.some(([network, prefix]) => {
        const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
        return (value & mask) >>> 0 === network;
    });
}

/** Expands an IPv6 address into eight 16-bit groups, or returns null if it is not valid. */
function expandIPv6(address: string): number[] | null {
    let text = address.toLowerCase().split("%")[0]; // drop any zone id
    // An IPv4 tail such as ::ffff:1.2.3.4 becomes two hex groups.
    const tail = /(\d{1,3}(?:\.\d{1,3}){3})$/.exec(text);
    if (tail) {
        const v4 = ipv4ToNumber(tail[1]);
        if (v4 === null) return null;
        text = `${text.slice(0, tail.index)}${(v4 >>> 16).toString(16)}:${(v4 & 0xffff).toString(16)}`;
    }
    const halves = text.split("::");
    if (halves.length > 2) return null;
    const parse = (part: string): number[] | null => {
        if (part === "") return [];
        const groups = part.split(":");
        const values = groups.map((group) => (/^[0-9a-f]{1,4}$/.test(group) ? parseInt(group, 16) : NaN));
        return values.some(Number.isNaN) ? null : values;
    };
    const head = parse(halves[0]);
    const rest = halves.length === 2 ? parse(halves[1]) : [];
    if (!head || !rest) return null;
    if (halves.length === 1) return head.length === 8 ? head : null;
    const missing = 8 - head.length - rest.length;
    if (missing < 1) return null;
    return [...head, ...new Array<number>(missing).fill(0), ...rest];
}

export function isPublicIPv6(ip: string): boolean {
    const groups = expandIPv6(ip);
    if (!groups) return false;
    // IPv4-mapped (::ffff:a.b.c.d): judge by the embedded IPv4 address.
    if (groups.slice(0, 5).every((g) => g === 0) && groups[5] === 0xffff) {
        const v4 = `${groups[6] >>> 8}.${groups[6] & 0xff}.${groups[7] >>> 8}.${groups[7] & 0xff}`;
        return isPublicIPv4(v4);
    }
    // Only global unicast (2000::/3) can be public. That already excludes ::1, fc00::/7, fe80::/10, ff00::/8 and 64:ff9b::/96.
    if (groups[0] < 0x2000 || groups[0] > 0x3fff) return false;
    if (groups[0] === 0x2001 && groups[1] === 0x0db8) return false; // documentation
    if (groups[0] === 0x2001 && groups[1] === 0x0000) return false; // Teredo
    if (groups[0] === 0x2002) return false; // 6to4, embeds an IPv4 address
    return true;
}

/** True only for an address (IPv4 or IPv6) that belongs on the public internet. */
export function isPublicAddress(ip: string): boolean {
    return ip.includes(":") ? isPublicIPv6(ip) : isPublicIPv4(ip);
}

const BLOCKED_SUFFIXES = [".localhost", ".local", ".internal", ".lan", ".home.arpa", ".localdomain", ".corp", ".intranet"];
const HOSTNAME_PATTERN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;
const MAX_INPUT_LENGTH = 300;

export type ParsedTarget = { ok: true; host: string } | { ok: false; error: string };

/**
 * Turns whatever the visitor typed into a safe public hostname. Only http and https are accepted, only the default
 * ports, and never an IP address, "localhost" or an internal-looking name. The path and query are dropped, because the
 * tool only ever looks at the homepage.
 */
export function parseTarget(input: string): ParsedTarget {
    const text = input.trim();
    if (text.length === 0 || text.length > MAX_INPUT_LENGTH) return { ok: false, error: "Enter a website address, like example.com." };
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;
    let url: URL;
    try {
        url = new URL(withScheme);
    } catch {
        return { ok: false, error: "That does not look like a website address." };
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") {
        return { ok: false, error: "Only http and https website addresses can be checked." };
    }
    if (url.username || url.password) return { ok: false, error: "Remove the username and password from the address." };
    if (url.port !== "") return { ok: false, error: "Only standard web addresses (no custom port) can be checked." };

    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    if (host.startsWith("[") || host.includes(":")) return { ok: false, error: "IP addresses cannot be checked. Enter a website name." };
    if (IPV4_PATTERN.test(host)) return { ok: false, error: "IP addresses cannot be checked. Enter a website name." };
    if (host === "localhost" || BLOCKED_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
        return { ok: false, error: "Only public websites can be checked." };
    }
    if (!HOSTNAME_PATTERN.test(host) || host.length > 253) return { ok: false, error: "That does not look like a website address." };
    const lastLabel = host.slice(host.lastIndexOf(".") + 1);
    if (/^\d+$/.test(lastLabel)) return { ok: false, error: "IP addresses cannot be checked. Enter a website name." };
    return { ok: true, host };
}
