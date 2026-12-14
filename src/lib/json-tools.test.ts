import { expect, it } from 'vitest';

import { diffJson, queryJson } from './json-tools';

it('compares by key and escapes pointer paths', () => {
  expect(diffJson('{"a":1,"b":2}', '{"b":2,"a":1}')).toEqual([]);
  expect(diffJson('{"a/b~":[null,1]}', '{"a/b~":[false],"c":0}')).toEqual([
    { path: '/a~1b~0/0', change: 'changed', before: null, after: false },
    { path: '/a~1b~0/1', change: 'removed', before: 1 },
    { path: '/c', change: 'added', after: 0 },
  ]);
  expect(diffJson('[]', '{}')).toHaveLength(1);
});

it('supports filters and distinguishes no matches from invalid expressions', () => {
  expect(queryJson('[{"price":4},{"price":8}]', '$[?@.price < 5].price')).toEqual([4]);
  expect(queryJson('{}', '$.absent')).toEqual([]);
  expect(() => queryJson('{}', '$[')).toThrow();
  expect(() => diffJson('{', '{}')).toThrow();
});
