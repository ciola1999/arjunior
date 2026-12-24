import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 60 * 60 * 1000;
const PER_IP_LIMIT = 3;
const GLOBAL_LIMIT = 15;

export interface RateLimitResult {
  allowed: boolean;
  reason?: "ip" | "global";
  retryAfterSeconds: number;
}

interface LimiterClients {
  ip: Ratelimit;
  global: Ratelimit;
}

let cachedClients: LimiterClients | null = null;

function getUpstashClients(): LimiterClients | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim();
  if (!url || !token) return null;

  if (!cachedClients) {
    const redis = new Redis({ url, token });
    cachedClients = {
      ip: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(PER_IP_LIMIT, "1 h"),
        prefix: "arjunior:rl:ip",
      }),
      global: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(GLOBAL_LIMIT, "1 h"),
        prefix: "arjunior:rl:global",
      }),
    };
  }

  return cachedClients;
}

// ponytail: Single-instance in-memory sliding window fallback for local dev/tests when Upstash Redis env vars are unset. Production deployments must configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for distributed limits.
const memoryIpHits = new Map<string, number[]>();
let memoryGlobalHits: number[] = [];

function pruneTimestamps(list: number[], cutoff: number): number[] {
  return list.filter((ts) => ts > cutoff);
}

export function resetMemoryRateLimiterForTests() {
  memoryIpHits.clear();
  memoryGlobalHits = [];
}

export function checkMemoryRateLimit(
  ip: string,
  nowMs: number = Date.now(),
): RateLimitResult {
  const cutoff = nowMs - WINDOW_MS;
  memoryGlobalHits = pruneTimestamps(memoryGlobalHits, cutoff);

  if (memoryGlobalHits.length >= GLOBAL_LIMIT) {
    const oldest = memoryGlobalHits[0] ?? nowMs;
    return {
      allowed: false,
      reason: "global",
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((oldest + WINDOW_MS - nowMs) / 1000),
      ),
    };
  }

  const currentIpHits = pruneTimestamps(memoryIpHits.get(ip) ?? [], cutoff);
  if (currentIpHits.length >= PER_IP_LIMIT) {
    const oldest = currentIpHits[0] ?? nowMs;
    memoryIpHits.set(ip, currentIpHits);
    return {
      allowed: false,
      reason: "ip",
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((oldest + WINDOW_MS - nowMs) / 1000),
      ),
    };
  }

  currentIpHits.push(nowMs);
  memoryIpHits.set(ip, currentIpHits);
  memoryGlobalHits.push(nowMs);

  return { allowed: true, retryAfterSeconds: 0 };
}

export async function checkContactRateLimit(
  ip: string,
): Promise<RateLimitResult> {
  const clients = getUpstashClients();
  if (!clients) {
    return checkMemoryRateLimit(ip);
  }

  const globalRes = await clients.global.limit("site");
  if (!globalRes.success) {
    return {
      allowed: false,
      reason: "global",
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((globalRes.reset - Date.now()) / 1000),
      ),
    };
  }

  const ipRes = await clients.ip.limit(ip);
  if (!ipRes.success) {
    return {
      allowed: false,
      reason: "ip",
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((ipRes.reset - Date.now()) / 1000),
      ),
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}
