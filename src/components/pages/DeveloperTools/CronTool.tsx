'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { getRuns } from '@/lib/cron';
import { inZone, timeZones } from '@/lib/time-tools';

import { Choice, Field, Output, Tool, Result } from './Controls';

const FIELDS = ['Minute (0–59)', 'Hour (0–23)', 'Day (1–31)', 'Month (1–12)', 'Weekday (0–7)'];
const EXPRESSION_BY_PRESET = {
  'Every 15 minutes': '*/15 * * * *',
  'Hourly': '0 * * * *',
  'Weekdays at 09:00': '0 9 * * 1-5',
  'Monthly': '0 0 1 * *',
};

export function CronTool() {
  const [fields, setFields] = useState(() => EXPRESSION_BY_PRESET['Weekdays at 09:00'].split(' '));
  const [zone, setZone] = useState('UTC');
  const [start, setStart] = useState(() => new Date());
  const expression = fields.join(' ');

  return (
    <Tool name='cron'>
      <div className='flex flex-wrap gap-2'>
        {Object.entries(EXPRESSION_BY_PRESET).map(([label, preset]) => (
          <Button variant='outline' key={label} onClick={() => setFields(preset.split(' '))}>
            {label}
          </Button>
        ))}
      </div>
      <div className='grid grid-cols-2 gap-3 md:grid-cols-5'>
        {FIELDS.map((label, index) => (
          <Field
            key={label}
            label={label}
            value={fields.at(index) ?? ''}
            onChange={(value) => setFields(fields.map((field, position) => (index === position ? value : field)))}
          />
        ))}
      </div>
      <p className='text-sm text-muted-foreground'>
        Use * for every value, 1-5 for a range, 1,3 for a list or */5 for a step. Sunday is 0 or 7.
      </p>
      <Choice label='Schedule time zone' value={zone} options={timeZones} onChange={setZone} />
      <Result>
        {() => {
          const runs = getRuns(expression, zone, start);

          return (
            <>
              <Output label='Cron expression' value={expression} />
              <Output label='Next five runs' value={runs.map((run) => inZone(run, zone)).join('\n')} />
              <Button variant='outline' onClick={() => setStart(new Date())}>
                Refresh runs
              </Button>
            </>
          );
        }}
      </Result>
    </Tool>
  );
}
