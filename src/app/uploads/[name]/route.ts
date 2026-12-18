import { promises as fs } from 'node:fs';
import path from 'node:path';

export const runtime = 'nodejs';

const types: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', avif: 'image/avif', gif: 'image/gif' };

/**
 * Admin uploads are written after the server starts, and a production Next server serves
 * `public/` from the listing it built at boot. Reading the file here makes an upload visible
 * the moment it is saved, in development and in a production build alike.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const match = /^([a-z0-9][a-z0-9-]*)\.([a-z0-9]+)$/i.exec(name);
  const extension = match?.[2].toLowerCase();
  if (!match || !extension || !(extension in types)) return new Response('Not found', { status: 404 });
  try {
    const bytes = await fs.readFile(path.join(process.cwd(), 'public', 'uploads', name));
    return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': types[extension], 'Cache-Control': 'public, max-age=31536000, immutable' } });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
