import crypto from 'node:crypto';

interface Bucket {
  timestamps: number[];
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const store = new Map<string, Bucket>();

export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export function checkRateLimit(
  rawIp: string,
  now = Date.now(),
): { allowed: boolean; remaining: number } {
  const key = hashIp(rawIp || 'unknown');
  const existing = store.get(key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    store.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return { allowed: true, remaining: MAX_REQUESTS - recent.length };
}

export function resetRateLimitStore(): void {
  store.clear();
}
