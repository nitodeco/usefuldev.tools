const SEGMENT = /^[A-Za-z0-9_-]+$/;
const MS_PER_SECOND = 1_000;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function decodeSegment(encoded: string) {
  const binary = atob(encoded.replaceAll('-', '+').replaceAll('_', '/'));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  const parsed: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));

  if (!isObject(parsed)) {
    throw new Error('Expected a JSON object.');
  }

  return parsed;
}

export function decodeJwt(token: string) {
  const [header, payload, signature, maybeExtra] = token
    .trim()
    .replace(/^Bearer\s+/i, '')
    .split('.');

  if (
    !header ||
    !payload ||
    signature === undefined ||
    maybeExtra !== undefined ||
    !SEGMENT.test(header) ||
    !SEGMENT.test(payload) ||
    (signature !== '' && !SEGMENT.test(signature))
  ) {
    throw new Error('Expected a three-part token with a header, payload and signature.');
  }

  try {
    const decodedHeader = decodeSegment(header);
    const claims = decodeSegment(payload);
    const times = Object.entries(claims).flatMap(([key, value]) => {
      if (!['iat', 'nbf', 'exp'].includes(key) || typeof value !== 'number') {
        return [];
      }

      const instant = new Date(value * MS_PER_SECOND);

      return Number.isFinite(instant.getTime()) ? [{ key, instant }] : [];
    });

    return { header: decodedHeader, claims, times };
  } catch {
    throw new Error('The header and payload must be Base64URL-encoded UTF-8 JSON objects.');
  }
}
