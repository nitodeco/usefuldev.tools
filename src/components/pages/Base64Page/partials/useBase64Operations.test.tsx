import { act, createRef, useImperativeHandle, type Ref } from 'react';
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

type Converter = ReturnType<typeof useBase64Operations>;

const Harness = ({ ref }: { ref: Ref<Converter> }) => {
  const converter = useBase64Operations();
  useImperativeHandle(ref, () => converter);

  return null;
};

it('reads wrapped Base64 from a file, rejects invalid input and resets when changing modes', async () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const operations = createRef<Converter>();

  act(() => root.render(<Harness ref={operations} />));

  try {
    act(() => operations.current?.setInputType('file'));
    act(() => operations.current?.setMode('decode'));
    await act(() => operations.current?.handleFileUpload(new File(['AP8B\nAg=='], 'binary.b64')));
    expect(operations.current?.outputText).toBe('AP8BAg==');
    expect(operations.current?.isValid).toBe(true);
    act(() => operations.current?.setMode('encode'));
    expect(operations.current?.fileInfo).toBeUndefined();
    expect(operations.current?.outputText).toBe('');
    act(() => operations.current?.setMode('decode'));
    await act(() => operations.current?.handleFileUpload(new File(['%%%'], 'invalid.b64')));
    expect(operations.current?.isValid).toBe(false);
    expect(operations.current?.outputText).toBe('');
  } finally {
    act(() => root.unmount());
  }
});
