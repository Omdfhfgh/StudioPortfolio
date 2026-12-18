import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, projectSchema } from '../src/content/projects';
import { contactSchema } from '../src/lib/contact-schema';
import { galleryAlt } from '../src/lib/gallery';
import { NextRequest } from 'next/server';
import { enforceContactRateLimit, RateLimitUnavailable } from '../src/lib/security';
import { PayloadTooLarge, readJsonBody } from '../src/lib/request-body';

test('project catalog contains unique, valid localized case studies', () => {
  assert.ok(projects.length >= 5);
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  for (const project of projects) {
    assert.equal(projectSchema.safeParse(project).success, true);
    assert.ok(project.title.en.length > 0 && project.title.ar.length > 0);
    assert.ok(project.gallery.length >= 2);
  }
});

test('contact validation accepts a complete enquiry', () => {
  const result = contactSchema.safeParse({ name: 'Amina Example', email: 'amina@example.com', subject: 'A new product', type: 'product', message: 'We would like to discuss a focused product experience for our next release.' });
  assert.equal(result.success, true);
});

test('contact validation rejects unsafe or incomplete input', () => {
  const result = contactSchema.safeParse({ name: '<script>alert(1)</script>', email: 'bad', subject: 'x', type: 'product', message: 'short' });
  assert.equal(result.success, false);
});

test('request limit checks actual bytes without a Content-Length header', async () => {
  const valid = new Request('https://studio.example/api/contact', { method: 'POST', body: JSON.stringify({ message: 'مرحبا'.repeat(1000) }) });
  assert.deepEqual(await readJsonBody(valid), { message: 'مرحبا'.repeat(1000) });
  const oversized = new Request('https://studio.example/api/contact', { method: 'POST', body: 'x'.repeat(32_001) });
  assert.equal(oversized.headers.has('content-length'), false);
  await assert.rejects(() => readJsonBody(oversized), PayloadTooLarge);
  await assert.rejects(() => readJsonBody(new Request('https://studio.example', { method: 'POST', body: '{invalid' })), SyntaxError);
});

test('rate limiter uses one atomic Redis request and rejects excess or failed results', async (context) => {
  const keys = ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'RATE_LIMIT_SALT', 'TRUSTED_IP_HEADER'] as const;
  const original = keys.map((key) => process.env[key]);
  context.after(() => keys.forEach((key, index) => {
    if (original[index] === undefined) delete process.env[key];
    else process.env[key] = original[index];
  }));
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';
  process.env.RATE_LIMIT_SALT = 'test-salt-with-at-least-32-characters';
  process.env.TRUSTED_IP_HEADER = 'x-test-client-ip';
  const request = new NextRequest('https://studio.example/api/contact', { headers: { 'x-test-client-ip': '192.0.2.1' } });
  let result: unknown = 1;
  const fetchMock = context.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
    assert.equal(url, 'https://redis.example');
    const command = JSON.parse(String(options.body));
    assert.equal(command[0], 'EVAL');
    assert.match(command[1], /EXPIRE/);
    assert.equal(command[2], '1');
    assert.match(command[3], /^studio-contact-v1:[a-f0-9]{64}$/);
    assert.equal(command[4], '3600');
    assert.ok(!String(options.body).includes('192.0.2.1'));
    return Response.json({ result });
  });
  assert.equal(await enforceContactRateLimit(request), true);
  assert.equal(fetchMock.mock.callCount(), 1);
  result = 5;
  assert.equal(await enforceContactRateLimit(request), true);
  result = 6;
  assert.equal(await enforceContactRateLimit(request), false);
  result = null;
  await assert.rejects(() => enforceContactRateLimit(request), RateLimitUnavailable);
  fetchMock.mock.mockImplementation(async () => Response.json({ error: 'Unavailable' }, { status: 503 }));
  await assert.rejects(() => enforceContactRateLimit(request), RateLimitUnavailable);
  delete process.env.TRUSTED_IP_HEADER;
  await assert.rejects(() => enforceContactRateLimit(request), RateLimitUnavailable);
});

test('gallery descriptions never expose the internal slug', () => {
  const project = {
    slug: 'my-project',
    title: { en: 'My Project', ar: 'مشروعي' },
    gallery: [
      { alt: { en: 'my-project image', ar: 'صورة my-project' } },
      { alt: { en: 'A real description of the second image', ar: 'وصف حقيقي للصورة الثانية' } },
    ],
  };
  assert.equal(galleryAlt(project, 0, 'en'), 'Image 1 from My Project');
  assert.equal(galleryAlt(project, 0, 'ar'), 'صورة من مشروعي (١)');
  assert.equal(galleryAlt(project, 1, 'en'), 'A real description of the second image');
  for (const locale of ['en', 'ar'] as const) {
    for (let index = 0; index < project.gallery.length; index += 1) {
      assert.ok(!galleryAlt(project, index, locale).includes('my-project'));
    }
  }
});
