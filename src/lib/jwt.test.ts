import { expect, it } from 'vitest';

import { decodeJwt } from './jwt';

it('decodes UTF-8 claims and numeric dates including zero', () => {
  const payload = Buffer.from(JSON.stringify({ name: 'Möhn', exp: 0 })).toString('base64url');
  const { header, claims, times } = decodeJwt(`Bearer eyJhbGciOiJub25lIn0.${payload}.`);

  expect(header.alg).toBe('none');
  expect(claims.name).toBe('Möhn');
  expect(times).toEqual([{ key: 'exp', instant: new Date(0) }]);
});

it.each(['invalid', 'e30.e30.bad.extra', 'e30.W10.sig', 'e30.%.sig'])('rejects malformed token %s', (token) => {
  expect(() => decodeJwt(token)).toThrow();
});
