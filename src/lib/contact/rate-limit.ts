export const CONTACT_RATE_LIMIT = {
  windowMs: 60_000,
  maxHits: 5,
} as const;

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + CONTACT_RATE_LIMIT.windowMs });
    return false;
  }

  bucket.count += 1;
  return bucket.count > CONTACT_RATE_LIMIT.maxHits;
}
