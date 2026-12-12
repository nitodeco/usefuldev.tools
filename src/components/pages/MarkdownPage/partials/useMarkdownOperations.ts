import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAnalytics } from '@/hooks/use-analytics';
import { htmlToMarkdown, markdownToHtml } from '@/lib/markdown';

import type { ConversionMode } from '../types';

export const useMarkdownOperations = () => {
  const { track } = useAnalytics();
  const [markdownInput, setMarkdownInput] = useState<string>('');
  const [htmlInput, setHtmlInput] = useState<string>('');
  const [mode, setMode] = useState<ConversionMode>('markdown-to-html');
  const convertedOutput = useMemo(
    () => (mode === 'markdown-to-html' ? markdownToHtml(markdownInput) : htmlToMarkdown(htmlInput)),
    [mode, markdownInput, htmlInput],
  );

  const clearAll = useCallback(() => {
    setMarkdownInput('');
    setHtmlInput('');
    track('markdown_cleared');
  }, [track]);

  useEffect(() => {
    if (mode === 'html-to-markdown' && htmlInput) {
      track('html_to_markdown_converted', { html_length: htmlInput.length, markdown_length: convertedOutput.length });
    }
  }, [mode, htmlInput, convertedOutput, track]);

  return {
    markdownInput,
    htmlInput,
    mode,
    convertedOutput,
    handleMarkdownChange: setMarkdownInput,
    handleHtmlChange: setHtmlInput,
    handleModeChange: setMode,
    clearAll,
  };
};
