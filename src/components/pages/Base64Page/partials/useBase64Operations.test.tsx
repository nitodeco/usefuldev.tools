import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { useBase64Operations } from './useBase64Operations';

vi.mock('@/hooks/use-analytics', () => ({ useAnalytics: () => ({ track: vi.fn() }) }));

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const Operations = () => {
  const { setInputText, setMode, setInputType, outputText, error, clearAll } = useBase64Operations();

  return (
    <>
      <button id='encode' onClick={() => setInputText('hello')}>
        Encode
      </button>
      <button id='decode' onClick={() => setMode('decode')}>
        Decode
      </button>
      <button id='valid' onClick={() => setInputText('aGVsbG8=')}>
        Valid
      </button>
      <button id='file' onClick={() => setInputType('file')}>
        File
      </button>
      <button id='text' onClick={() => setInputType('text')}>
        Text
      </button>
      <button id='clear' onClick={clearAll}>
        Clear
      </button>
      <output>{error ?? outputText}</output>
    </>
  );
};

it('recomputes Base64 on mode changes and clears stale output and errors', () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  act(() => root.render(<Operations />));

  try {
    for (const [action, expected] of Object.entries({
      encode: 'aGVsbG8=',
      decode: 'Invalid Base64 format',
      valid: 'hello',
      file: '',
      text: 'hello',
      clear: '',
    })) {
      act(() => container.querySelector<HTMLButtonElement>(`#${action}`)?.click());
      expect(container.querySelector('output')?.textContent).toBe(expected);
    }
  } finally {
    act(() => root.unmount());
  }
});
