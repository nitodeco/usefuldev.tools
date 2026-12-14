import { expect, it } from 'vitest';

import { getRuns } from './cron';

it('keeps weekday schedules at local time across daylight saving changes', () => {
  const runs = getRuns('0 9 * * 1-5', 'Europe/Zagreb', new Date('2025-03-28T07:59:00Z'));

  expect(runs).toHaveLength(5);
  expect(runs.at(0)?.toISOString()).toBe('2025-03-28T08:00:00.000Z');
  expect(runs.at(1)?.toISOString()).toBe('2025-03-31T07:00:00.000Z');
});

it.each(['* * *', '61 * * * *', '0 0 31 2 *', '*/0 * * * *'])('rejects invalid schedules %s', (expression) => {
  expect(() => getRuns(expression, 'UTC', new Date())).toThrow();
});
