/** Fetches public web pages and images for /api/preview. Never connects to a private or reserved address. */
import dns from 'node:dns';
import https from 'node:https';
import type { IncomingMessage } from 'node:http';
import { BlockList, isIP, type LookupFunction } from 'node:net';

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

/** IPv4 blocks that are not public, from the IANA special-purpose address registry. */
const SPECIAL_IPV4 = new BlockList();
for (const [network, prefix] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.88.99.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 4],
  ['240.0.0.0', 4],
] as const) {
  SPECIAL_IPV4.addSubnet(network, prefix, 'ipv4');
}

// Public IPv6 is 2000::/3. That leaves out loopback, private, link-local, multicast, NAT64, and IPv4-mapped addresses.
const GLOBAL_IPV6 = new BlockList();
GLOBAL_IPV6.addSubnet('2000::', 3, 'ipv6');
const SPECIAL_IPV6 = new BlockList();
SPECIAL_IPV6.addSubnet('2001::', 23, 'ipv6'); // Protocol assignments, with Teredo.
SPECIAL_IPV6.addSubnet('2001:db8::', 32, 'ipv6'); // Documentation.
SPECIAL_IPV6.addSubnet('2002::', 16, 'ipv6'); // 6to4, which holds an IPv4 address.
SPECIAL_IPV6.addSubnet('3fff::', 20, 'ipv6'); // Documentation.

export function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return !SPECIAL_IPV4.check(address, 'ipv4');
  return family === 6 && GLOBAL_IPV6.check(address, 'ipv6') && !SPECIAL_IPV6.check(address, 'ipv6');
}

/** An https URL on the default port, with a host name and no credentials. The URL parser turns every spelling of an IP into an IP. */
export function isPublicUrl(raw: string): boolean {
  if (!URL.canParse(raw)) return false;
  const { protocol, port, username, password, hostname } = new URL(raw);
  const host = hostname.replace(/^\[|\]$/g, '');
  return protocol === 'https:' && !port && !username && !password && isIP(host) === 0 && host.replace(/\.$/, '').includes('.');
}

/**
 * Checks the address that the socket connects to. A check before the request is not enough,
 * because a host name can resolve to another address the second time.
 */
export const publicLookup: LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, '');
    if (addresses.length === 0 || !addresses.every(({ address }) => isPublicAddress(address))) {
      return callback(new Error(`${hostname} does not resolve to a public address`), '');
    }
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

function get(url: string, headers: Record<string, string>, signal: AbortSignal): Promise<IncomingMessage> {
  return new Promise((resolve, reject) => {
    https.get(url, { headers, signal, lookup: publicLookup, agent: false }, resolve).on('error', reject);
  });
}

/** Follows up to three redirects, and checks each address. The caller must read or destroy the body. */
export async function publicFetch(
  url: string,
  headers: Record<string, string>,
  signal: AbortSignal,
): Promise<{ res: IncomingMessage; finalUrl: string } | null> {
  let current = url;
  for (let hop = 0; hop <= 3; hop++) {
    if (!isPublicUrl(current)) return null;
    const res = await get(current, headers, signal);
    const status = res.statusCode ?? 0;
    if (status >= 200 && status < 300) return { res, finalUrl: current };
    res.destroy();
    const { location } = res.headers;
    if (!REDIRECT_STATUSES.has(status) || !location || !URL.canParse(location, current)) return null;
    current = new URL(location, current).href;
  }
  return null;
}

/** The body up to `maxBytes`. A longer body is cut when `truncate` is set, and is null otherwise. */
export async function readCapped(res: IncomingMessage, maxBytes: number, truncate = false): Promise<Buffer | null> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of res as AsyncIterable<Buffer>) {
    chunks.push(chunk);
    total += chunk.length;
    // Leaving the loop closes the connection.
    if (total > maxBytes) return truncate ? Buffer.concat(chunks).subarray(0, maxBytes) : null;
  }
  return Buffer.concat(chunks);
}
