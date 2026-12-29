import { clearHits, recordHit, retryAfter } from "./rateLimit";

/**
 * Limits failed admin sign-in attempts (VAPT JCP-008), per client IP and per
 * account, using the shared rate limiter in ./rateLimit.ts.
 */

const WINDOW_MS = 15 * 60 * 1000;
/** Failed attempts allowed per client IP in the window. */
const MAX_PER_IP = 10;
/** Failed attempts allowed per account in the window (all IPs together). */
const MAX_PER_ACCOUNT = 30;

const ipKey = (ip: string) => `login:ip:${ip}`;
const accountKey = (email: string) => `login:acct:${email}`;

/** Seconds to wait before trying again, or 0 when the attempt may proceed. */
export async function loginRetryAfter(ip: string, email: string): Promise<number> {
  const [byIp, byAccount] = await Promise.all([
    retryAfter(ipKey(ip), MAX_PER_IP, WINDOW_MS),
    retryAfter(accountKey(email), MAX_PER_ACCOUNT, WINDOW_MS),
  ]);
  return Math.max(byIp, byAccount);
}

/** Records one failed attempt against the IP and the account. */
export async function recordLoginFailure(ip: string, email: string): Promise<void> {
  await Promise.all([recordHit(ipKey(ip), WINDOW_MS), recordHit(accountKey(email), WINDOW_MS)]);
}

/** Clears the IP's failures after a successful sign-in. */
export async function clearLoginFailures(ip: string): Promise<void> {
  await clearHits(ipKey(ip));
}
