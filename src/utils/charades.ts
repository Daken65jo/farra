import { z } from 'zod';

export const payloadSchema = z
  .object({
    w: z.string().trim().min(1).max(100),
    c: z.string().trim().min(1).max(100),
    h: z.string().max(180).optional(),
  })
  .strict();

export type CharadesPayload = z.infer<typeof payloadSchema>;

export function encodeCharadesPayload(payload: CharadesPayload): string {
  const bytes = new TextEncoder().encode(JSON.stringify(payloadSchema.parse(payload)));
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
}

export function decodeCharadesPayload(data: string | null): CharadesPayload | null {
  if (!data || data.length > 3000 || !/^[A-Za-z0-9_-]+$/.test(data)) return null;
  try {
    const binary = atob(data.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return payloadSchema.parse(JSON.parse(json));
  } catch {
    return null;
  }
}

export function revealUrl(payload: CharadesPayload) {
  return (
    window.location.origin +
    window.location.pathname +
    '#/reveal?d=' +
    encodeCharadesPayload(payload)
  );
}
