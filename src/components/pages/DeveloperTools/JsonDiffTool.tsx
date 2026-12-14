'use client';

import { useState } from 'react';

import { diffJson, queryJson } from '@/lib/json-tools';

import { Choice, Editor, Field, Output, Tool, Result } from './Controls';

const EXAMPLE = JSON.stringify(
  {
    items: [
      { name: 'Indigo', price: 12 },
      { name: 'Rose', price: 8 },
    ],
  },
  null,
  2,
);

export function JsonDiffTool() {
  const [mode, setMode] = useState('Compare');
  const [original, setOriginal] = useState(EXAMPLE);
  const [updated, setUpdated] = useState(EXAMPLE.replace('12', '15'));
  const [expression, setExpression] = useState('$.items[*].name');
  const isQuery = mode === 'JSONPath';

  return (
    <Tool name='json-diff'>
      <Choice label='Mode' value={mode} onChange={setMode} options={['Compare', 'JSONPath']} />
      <div className={isQuery ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        <Editor label={isQuery ? 'Document' : 'Original'} value={original} onChange={setOriginal} />
        {isQuery ? (
          <Field label='JSONPath expression' value={expression} onChange={setExpression} />
        ) : (
          <Editor label='Updated' value={updated} onChange={setUpdated} />
        )}
      </div>
      <Result>
        {() => {
          const results = isQuery ? queryJson(original, expression) : diffJson(original, updated);

          return (
            <Output
              label={`${isQuery ? 'Matches' : 'Changes'} (${results.length})`}
              value={JSON.stringify(results, null, 2)}
            />
          );
        }}
      </Result>
      <p className='text-sm text-muted-foreground'>
        {isQuery
          ? 'Try $.items[0], $..price or $.items[?@.price < 10].'
          : 'Changes use JSON Pointer paths. Object key order is ignored. Arrays are compared by index.'}
      </p>
    </Tool>
  );
}
