const MS_PER_SECOND = 1_000;
const ISO_INSTANT = /^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/i;

export function parseInstant(input: string, unit: string) {
  const value = input.trim();
  const isIso = unit === 'ISO 8601';
  const [, maybeDate] = ISO_INSTANT.exec(value) ?? [];

  if (isIso) {
    if (
      !maybeDate ||
      !Number.isFinite(Date.parse(maybeDate)) ||
      !new Date(maybeDate).toISOString().startsWith(maybeDate)
    ) {
      throw new Error('Use an ISO date and time with Z or an offset, such as 2026-01-01T12:00:00+01:00.');
    }
  } else if (!(unit === 'Seconds' ? /^-?\d+(?:\.\d{1,3})?$/ : /^-?\d+$/).test(value)) {
    throw new Error('Enter a Unix timestamp in the selected unit.');
  }

  const instant = isIso
    ? new Date(value)
    : new Date(unit === 'Seconds' ? Math.round(Number(value) * MS_PER_SECOND) : Number(value));

  if (!Number.isFinite(instant.getTime())) {
    throw new Error('Enter a valid date within the supported range.');
  }

  return instant;
}

export function formatInstant(instant: Date, unit: string) {
  if (unit === 'ISO 8601') {
    return instant.toISOString();
  }

  return String(unit === 'Seconds' ? instant.getTime() / MS_PER_SECOND : instant.getTime());
}

export function inZone(instant: Date, timeZone: string) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
    timeZoneName: 'shortOffset',
  }).format(instant);
}

export const timeZones = ['UTC', ...Intl.supportedValuesOf('timeZone').filter((zone) => zone !== 'UTC')];
