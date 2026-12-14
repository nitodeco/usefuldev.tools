'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { formatInstant, inZone, parseInstant, timeZones } from '@/lib/time-tools';

import { Choice, Field, Output, Tool, Result } from './Controls';

const UNITS = ['Seconds', 'Milliseconds', 'ISO 8601'];

export function TimestampTool() {
  const [unit, setUnit] = useState('Seconds');
  const [input, setInput] = useState(() => formatInstant(new Date(), 'Seconds'));
  const [zone, setZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);

  return (
    <Tool name='timestamp'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <Choice
          label='Input format'
          value={unit}
          options={UNITS}
          onChange={(nextUnit) => {
            setUnit(nextUnit);

            try {
              setInput(formatInstant(parseInstant(input, unit), nextUnit));
            } catch {
              setInput('');
            }
          }}
        />
        <Choice
          label='Display time zone'
          value={zone}
          options={timeZones.includes(zone) ? timeZones : [zone, ...timeZones]}
          onChange={setZone}
        />
      </div>
      <Field label='Timestamp or ISO date' value={input} onChange={setInput} />
      <Button className='self-start' variant='outline' onClick={() => setInput(formatInstant(new Date(), unit))}>
        Use current time
      </Button>
      <Result>
        {() => {
          const instant = parseInstant(input, unit);

          return (
            <>
              <Output label={zone} value={inZone(instant, zone)} />
              {UNITS.map((format) => (
                <Output key={format} label={format} value={formatInstant(instant, format)} />
              ))}
            </>
          );
        }}
      </Result>
    </Tool>
  );
}
