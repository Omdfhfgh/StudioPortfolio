export class PayloadTooLarge extends Error {}

// Count bytes while streaming; Content-Length is optional and cannot be trusted.
export async function readJsonBody(request: Request, limit = 32_000): Promise<unknown> {
  if (Number(request.headers.get('content-length')) > limit) throw new PayloadTooLarge();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Missing request body');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new PayloadTooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text);
  } finally {
    reader.releaseLock();
  }
}
