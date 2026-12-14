import { Cron } from 'croner';

const FIELD_COUNT = 5;
const RUN_COUNT = 5;

export function getRuns(expression: string, timezone: string, start: Date) {
  const fields = expression.trim().split(/\s+/);

  if (fields.length !== FIELD_COUNT || fields.some((field) => !/^[\d*,/-]+$/.test(field))) {
    throw new Error('Enter five numeric cron fields using spaces, commas, ranges, * or steps.');
  }

  const runs = new Cron(fields.join(' '), { timezone, mode: '5-part' }).nextRuns(RUN_COUNT, start);

  if (!runs.length) {
    throw new Error('This schedule has no upcoming runs.');
  }

  return runs;
}
