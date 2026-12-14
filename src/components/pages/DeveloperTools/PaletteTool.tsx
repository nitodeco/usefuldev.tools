'use client';

import { useState } from 'react';

import { getPalette } from '@/lib/design-tools';

import { ColorField } from './ColorField';
import { Field, Output, Tool, Result } from './Controls';

export function PaletteTool() {
  const [base, setBase] = useState('#4f46e5');
  const [prefix, setPrefix] = useState('brand');

  return (
    <Tool name='palette'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <ColorField label='Base color' value={base} onChange={setBase} />
        <Field label='Variable prefix' value={prefix} onChange={setPrefix} />
      </div>
      <Result>
        {() => {
          const { shades, css } = getPalette(base, prefix);

          return (
            <>
              <div className='grid grid-cols-3 gap-2 sm:grid-cols-6'>
                {shades.map(({ hex, level }) => (
                  <div className='space-y-1' key={level}>
                    <div className='h-16 rounded-lg border' style={{ backgroundColor: hex }} />
                    <p className='text-sm font-semibold'>{level}</p>
                    <code className='text-xs'>{hex}</code>
                  </div>
                ))}
              </div>
              <Output label='CSS variables' value={css} />
            </>
          );
        }}
      </Result>
    </Tool>
  );
}
