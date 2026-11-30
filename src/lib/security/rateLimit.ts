interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_MAX_REQUESTS = 10;

const buckets = new Map<string, RateLimitBucket>();

function pruneExpiredBuckets(now: number) {
  if (buckets.size < 500) return;
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

/**
 * In-memory fixed-window rate limiter keyed by client IP.
 * Note: State is per Node.js process and resets on server restart; multi-instance
 * or serverless production deployments should enforce edge/WAF or Redis rate limits.
 */
export function checkRateLimit(
  clientKey: string,
  options?: { maxRequests?: number; windowMs?: number; now?: number }
): RateLimitResult {
  const now = options?.now ?? Date.now();
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const maxRequests = options?.maxRequests ?? DEFAULT_MAX_REQUESTS;

  pruneExpiredBuckets(now);

  const existing = buckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    buckets.set(clientKey, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function extractClientIp(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return "unknown";
}

export function getRateLimitInfo(): {
  mode: "in-memory-per-process";
  distributedAcrossInstances: false;
  windowSeconds: number;
  maxRequestsPerWindow: number;
} {
  return {
    mode: "in-memory-per-process",
    distributedAcrossInstances: false,
    windowSeconds: DEFAULT_WINDOW_MS / 1000,
    maxRequestsPerWindow: DEFAULT_MAX_REQUESTS,
  };
}

export function resetRateLimitsForTest() {
  buckets.clear();
}
