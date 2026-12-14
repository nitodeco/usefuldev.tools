import { expect, it } from 'vitest';

import { formatInstant, parseInstant, inZone } from './time-tools';

it('preserves milliseconds, dates before 1970 and explicit offsets', () => {
  const instant = parseInstant('1970-01-01T00:59:59.999+01:00', 'ISO 8601');

  expect(formatInstant(instant, 'Seconds')).toBe('-0.001');
  expect(parseInstant('-1', 'Milliseconds')).toEqual(instant);
  expect(parseInstant('-0.001', 'Seconds')).toEqual(instant);
  expect(inZone(instant, 'Asia/Kolkata')).toContain('05:29:59.999');
});

it.each(['2025-02-29T00:00Z', '2025-01-01T12:00', 'invalid'])('rejects invalid or ambiguous dates %s', (input) => {
  expect(() => parseInstant(input, 'ISO 8601')).toThrow();
});
