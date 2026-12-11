// server/src/lib/clientIp.ts
import type { Request } from 'express';

/**
 * The visitor's IP address.
 *
 * In production the browser calls the Vercel site, and Vercel rewrites /api/*
 * to this server. Express's `req.ip` then names a Vercel proxy, not the
 * visitor, so everyone would share one rate-limit bucket. Vercel puts the
 * visitor's address in `x-vercel-forwarded-for`, so prefer that.
 *
 * Anyone calling this server directly can set that header, so it is only good
 * for fair sharing between ordinary visitors, not as a security boundary.
 */
export function clientIp(req: Request): string {
  const header = req.headers['x-vercel-forwarded-for'];
  const first = (Array.isArray(header) ? header[0] : header)?.split(',')[0]?.trim();
  return first || req.ip || 'unknown';
}
