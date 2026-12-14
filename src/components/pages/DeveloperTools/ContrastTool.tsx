'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { getContrast, opaqueHex } from '@/lib/design-tools';

import { ColorField } from './ColorField';
import { Tool, Result } from './Controls';

export function ContrastTool() {
  const [foreground, setForeground] = useState('#4338ca');
  const [background, setBackground] = useState('#ffffff');

  return (
    <Tool name='contrast'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <ColorField label='Text' value={foreground} onChange={setForeground} />
        <ColorField label='Background' value={background} onChange={setBackground} />
      </div>
      <Button
        variant='outline'
        className='self-start'
        onClick={() => {
          setForeground(background);
          setBackground(foreground);
        }}
      >
        Swap colors
      </Button>
      <Result>
        {() => {
          const { ratio, checks } = getContrast(foreground, background);

          return (
            <>
              <div
                className='space-y-2 rounded-lg border p-6'
                style={{ backgroundColor: opaqueHex(background), color: opaqueHex(foreground) }}
              >
                <p className='text-3xl font-bold'>{ratio.toFixed(2)}:1</p>
                <p>Preview of normal text on this background.</p>
              </div>
              <div className='grid gap-3 sm:grid-cols-2'>
                {checks.map(({ label, minimum, isPassing }) => (
                  <div key={label} className='flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3'>
                    <span>
                      {label} · {minimum}:1
                    </span>
                    <strong className={isPassing ? 'text-emerald-700 dark:text-emerald-400' : 'text-destructive'}>
                      {isPassing ? 'Pass' : 'Fail'}
                    </strong>
                  </div>
                ))}
              </div>
              <p className='text-sm text-muted-foreground'>
                Large text starts at 18 pt, or 14 pt when bold. Results use the unrounded ratio.
              </p>
            </>
          );
        }}
      </Result>
    </Tool>
  );
}
