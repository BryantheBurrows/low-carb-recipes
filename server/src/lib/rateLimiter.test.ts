import { describe, expect, it } from 'vitest';
import type { Request } from 'express';
import { clientIp } from './clientIp.js';
import { HttpError } from './httpError.js';
import { RateLimiter } from './rateLimiter.js';

describe('RateLimiter', () => {
  it('allows up to the limit per key, then throws a 429', () => {
    const limiter = new RateLimiter(2, 1000, 'slow down');
    limiter.hit('a', 0);
    limiter.hit('a', 0);
    limiter.hit('b', 0); // separate bucket
    let error: unknown;
    try {
      limiter.hit('a', 0);
    } catch (err) {
      error = err;
    }
    expect(error).toBeInstanceOf(HttpError);
    expect((error as HttpError).status).toBe(429);
    expect((error as HttpError).code).toBe('rate_limited');
  });

  it('starts a new window after the old one ends', () => {
    const limiter = new RateLimiter(1, 1000, 'slow down');
    limiter.hit('a', 0);
    expect(() => limiter.hit('a', 500)).toThrow('slow down');
    expect(() => limiter.hit('a', 1000)).not.toThrow();
  });
});

describe('clientIp', () => {
  const req = (headers: Record<string, string>, ip?: string) => ({ headers, ip }) as unknown as Request;

  it("prefers Vercel's forwarded visitor address over the proxy's", () => {
    expect(clientIp(req({ 'x-vercel-forwarded-for': '203.0.113.9' }, '76.76.21.1'))).toBe('203.0.113.9');
    expect(clientIp(req({ 'x-vercel-forwarded-for': '203.0.113.9, 10.0.0.1' }))).toBe('203.0.113.9');
  });

  it('falls back to req.ip, then a shared bucket', () => {
    expect(clientIp(req({}, '198.51.100.4'))).toBe('198.51.100.4');
    expect(clientIp(req({}))).toBe('unknown');
  });
});
