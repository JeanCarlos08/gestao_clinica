const LIMITERS = new Map<string, { count: number; firstAttempt: number }>();

export function getLimiter(key: string, options: { max: number; windowMs: number }): {
  allowed: boolean;
  resetAt: number;
  remaining: number;
} {
  const now = Date.now();
  const record = LIMITERS.get(key) || { count: 0, firstAttempt: now };

  if (now - record.firstAttempt > options.windowMs) {
    record.count = 0;
    record.firstAttempt = now;
  }

  record.count++;
  LIMITERS.set(key, record);

  return {
    allowed: record.count <= options.max,
    resetAt: record.firstAttempt + options.windowMs,
    remaining: Math.max(0, options.max - record.count),
  };
}

export function resetLimiter(key: string): void {
  LIMITERS.delete(key);
}

export function getRemaining(key: string): number {
  const record = LIMITERS.get(key);
  return record ? Math.max(0, (record as any).count) : 0;
}