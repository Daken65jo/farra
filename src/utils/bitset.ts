/**
 * Compact 1-bit-per-UID Bitset serialized as Base64.
 * UIDs are 1-indexed positive integers (uid 1 maps to bit 0 of byte 0).
 */

function bytesToBase64(bytes: Uint8Array): string {
  if (bytes.length === 0) return '';
  if (typeof btoa === 'function') {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

function base64ToBytes(b64: string): Uint8Array {
  const cleaned = b64.trim();
  if (!cleaned) return new Uint8Array(0);
  if (typeof atob === 'function') {
    const binary = atob(cleaned);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  }
  return new Uint8Array(Buffer.from(cleaned, 'base64'));
}

function trimTrailingZeros(bytes: Uint8Array): Uint8Array {
  let end = bytes.length;
  while (end > 0 && bytes[end - 1] === 0) {
    end--;
  }
  return end === bytes.length ? bytes : bytes.slice(0, end);
}

export function encodeUidsToBase64Bitset(uids: Iterable<number>): string {
  let maxUid = 0;
  const validUids: number[] = [];
  for (const uid of uids) {
    if (Number.isInteger(uid) && uid > 0) {
      validUids.push(uid);
      if (uid > maxUid) maxUid = uid;
    }
  }
  if (maxUid === 0) return '';

  const byteLen = Math.ceil(maxUid / 8);
  const bytes = new Uint8Array(byteLen);
  for (const uid of validUids) {
    const bitIndex = uid - 1;
    bytes[bitIndex >>> 3] |= 1 << (bitIndex & 7);
  }
  return bytesToBase64(trimTrailingZeros(bytes));
}

export function decodeBase64BitsetToSet(base64: string): Set<number> {
  const result = new Set<number>();
  if (!base64 || !base64.trim()) return result;

  try {
    const bytes = base64ToBytes(base64);
    for (let byteIdx = 0; byteIdx < bytes.length; byteIdx++) {
      const byte = bytes[byteIdx];
      if (byte === 0) continue;
      for (let bit = 0; bit < 8; bit++) {
        if ((byte & (1 << bit)) !== 0) {
          result.add(byteIdx * 8 + bit + 1);
        }
      }
    }
  } catch {
    return new Set<number>();
  }

  return result;
}

export function hasUidInBitset(base64: string, uid: number): boolean {
  if (!Number.isInteger(uid) || uid <= 0 || !base64.trim()) return false;
  try {
    const bytes = base64ToBytes(base64);
    const bitIndex = uid - 1;
    const byteIdx = bitIndex >>> 3;
    if (byteIdx >= bytes.length) return false;
    return (bytes[byteIdx] & (1 << (bitIndex & 7))) !== 0;
  } catch {
    return false;
  }
}

export function addUidsToBitset(base64: string, uidsToAdd: Iterable<number>): string {
  const set = decodeBase64BitsetToSet(base64);
  for (const uid of uidsToAdd) {
    if (Number.isInteger(uid) && uid > 0) {
      set.add(uid);
    }
  }
  return encodeUidsToBase64Bitset(set);
}

export function clearUidsFromBitset(base64: string, uidsToClear: Iterable<number>): string {
  const set = decodeBase64BitsetToSet(base64);
  for (const uid of uidsToClear) {
    set.delete(uid);
  }
  return encodeUidsToBase64Bitset(set);
}

export function mergeBase64Bitsets(a: string, b: string): string {
  const merged = decodeBase64BitsetToSet(a);
  for (const uid of decodeBase64BitsetToSet(b)) {
    merged.add(uid);
  }
  return encodeUidsToBase64Bitset(merged);
}

export function countBitsInBitset(base64: string): number {
  return decodeBase64BitsetToSet(base64).size;
}
