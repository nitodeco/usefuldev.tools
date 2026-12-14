import { useId } from 'react';

import { Input } from '@/components/ui/input';
import { hexToRgba, rgbaToHex } from '@/lib/color';

import type { FieldProps } from './Controls';

function pickerValue(input: string) {
  try {
    return rgbaToHex(hexToRgba(input));
  } catch {
    return '#000000';
  }
}

export function ColorField({ label, value, onChange }: FieldProps) {
  const inputId = useId();

  return (
    <div className='min-w-0 space-y-2'>
      <label className='block text-sm font-medium' htmlFor={inputId}>
        {label}
      </label>
      <div className='flex items-center gap-2'>
        <input
          type='color'
          aria-label={`Pick ${label}`}
          className='size-10 shrink-0 cursor-pointer rounded border'
          value={pickerValue(value)}
          onChange={(event) => onChange(event.target.value)}
        />
        <Input
          id={inputId}
          className='font-mono'
          autoCapitalize='off'
          spellCheck={false}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}
