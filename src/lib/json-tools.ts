import { query, type JsonValue } from 'jsonpath-rfc9535';

function parseDocument(input: string, label: string): JsonValue {
  try {
    return JSON.parse(input);
  } catch {
    throw new Error(`${label} must contain valid JSON.`);
  }
}

function compareValues(before: JsonValue, after: JsonValue, path: string): object[] {
  if (before === after) {
    return [];
  }

  if (
    typeof before !== 'object' ||
    before === null ||
    typeof after !== 'object' ||
    after === null ||
    Array.isArray(before) !== Array.isArray(after)
  ) {
    return [{ path, change: 'changed', before, after }];
  }

  const original = new Map<string, JsonValue>(Object.entries(before));
  const updated = new Map<string, JsonValue>(Object.entries(after));

  return [...new Set([...original.keys(), ...updated.keys()])].flatMap((key) => {
    const pointer = path + '/' + key.replaceAll('~', '~0').replaceAll('/', '~1');
    const maybeBefore = original.get(key);
    const maybeAfter = updated.get(key);

    if (maybeBefore === undefined) {
      return [{ path: pointer, change: 'added', after: maybeAfter }];
    }

    if (maybeAfter === undefined) {
      return [{ path: pointer, change: 'removed', before: maybeBefore }];
    }

    return compareValues(maybeBefore, maybeAfter, pointer);
  });
}

export function diffJson(original: string, updated: string) {
  return compareValues(parseDocument(original, 'Original'), parseDocument(updated, 'Updated'), '');
}

export function queryJson(input: string, expression: string) {
  const documentValue = parseDocument(input, 'Document');

  try {
    return query(documentValue, expression);
  } catch {
    throw new Error('Invalid JSONPath. Start with $ and check your selectors.');
  }
}
