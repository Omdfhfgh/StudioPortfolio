import { createHmac } from 'node:crypto';
import type { NextRequest } from 'next/server';

export class RateLimitUnavailable extends Error {}
type RedisResult = { result?: unknown; error?: string };
const windowSeconds = 3600;
const maxRequests = 5;
const incrementWithExpiry = `
local count = redis.call('INCR', KEYS[1])
if redis.call('TTL', KEYS[1]) < 0 then
  redis.call('EXPIRE', KEYS[1], ARGV[1])
end
return count
`;

function clientHash(request: NextRequest): string {
  const secret = process.env.RATE_LIMIT_SALT;
  const trustedHeader = process.env.TRUSTED_IP_HEADER;
  if (!secret || secret.length < 32 || !trustedHeader || !/^[a-z0-9-]{3,64}$/i.test(trustedHeader)) throw new RateLimitUnavailable();
  // Do not trust arbitrary forwarded IPs. Only consult the explicitly configured, proxy-overwritten header.
  const address = request.headers.get(trustedHeader)?.split(',')[0]?.trim();
  if (!address || address.length > 64) throw new RateLimitUnavailable();
  return createHmac('sha256', secret).update(address).digest('hex');
}

export async function enforceContactRateLimit(request: NextRequest) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !url.startsWith('https://')) throw new RateLimitUnavailable();
  const digest = clientHash(request);
  const key = `studio-contact-v1:${digest}`;
  const command = async (...args: string[]) => {
    const response = await fetch(url, {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(4000),
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
    if (!response.ok) throw new RateLimitUnavailable();
    const data = await response.json() as RedisResult;
    if (data.error) throw new RateLimitUnavailable();
    return data.result;
  };
  // A single atomic command prevents a failed expiry request leaving a permanent lockout.
  const count = Number(await command('EVAL', incrementWithExpiry, '1', key, String(windowSeconds)));
  if (!Number.isSafeInteger(count) || count < 1) throw new RateLimitUnavailable();
  return count <= maxRequests;
}
