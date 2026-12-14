'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { getGradient, type Stop } from '@/lib/design-tools';

import { ColorField } from './ColorField';
import { Choice, Output, Tool, Result } from './Controls';

const MIN_STOPS = 2;
const MAX_STOPS = 10;
const INITIAL_STOPS: Stop[] = [
  { id: 1, color: '#4338ca', position: 0 },
  { id: 2, color: '#ec4899', position: 100 },
];

export function GradientTool() {
  const [kind, setKind] = useState('linear');
  const [angle, setAngle] = useState(120);
  const [stops, setStops] = useState(INITIAL_STOPS);

  return (
    <Tool name='gradient'>
      <div className='grid gap-4 sm:grid-cols-2'>
        <Choice label='Gradient type' options={['linear', 'radial', 'conic']} value={kind} onChange={setKind} />
        {kind !== 'radial' && (
          <label className='grid gap-2 text-sm font-medium'>
            Angle · {angle}°
            <input
              type='range'
              min={0}
              max={360}
              value={angle}
              onChange={(event) => setAngle(event.target.valueAsNumber)}
            />
          </label>
        )}
      </div>
      <Result>
        {() => {
          const gradient = getGradient(kind, angle, stops);

          return (
            <>
              <div className='h-48 rounded-lg border' style={{ backgroundImage: gradient }} />
              <Output label='CSS' value={`background: ${gradient};`} />
            </>
          );
        }}
      </Result>
      {stops.map(({ id, color, position }, index) => (
        <div key={id} className='grid items-end gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_auto]'>
          <ColorField
            label={`Stop ${index + 1}`}
            value={color}
            onChange={(value) => setStops(stops.map((stop) => (stop.id === id ? { ...stop, color: value } : stop)))}
          />
          <label className='grid gap-2 text-sm'>
            Position · {position}%
            <input
              type='range'
              className='h-10 w-full'
              min={0}
              max={100}
              value={position}
              onChange={({ currentTarget: { valueAsNumber } }) =>
                setStops(stops.map((stop) => (stop.id === id ? { ...stop, position: valueAsNumber } : stop)))
              }
            />
          </label>
          <Button
            variant='outline'
            disabled={stops.length <= MIN_STOPS}
            onClick={() => setStops(stops.filter((stop) => stop.id !== id))}
          >
            Remove
          </Button>
        </div>
      ))}
      <Button
        disabled={stops.length >= MAX_STOPS}
        onClick={() =>
          setStops([...stops, { id: Math.max(...stops.map((stop) => stop.id)) + 1, color: '#14b8a6', position: 50 }])
        }
      >
        Add color stop
      </Button>
    </Tool>
  );
}
