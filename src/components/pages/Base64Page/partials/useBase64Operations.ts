'use client';

import { useCallback, useState } from 'react';

import { useAnalytics } from '@/hooks/use-analytics';

import type { Base64FileInfo, Base64InputType, Base64Mode } from '../types';

const MAX_FILE_SIZE = 10 * 1_024 * 1_024; // 10MB

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const validateBase64 = (text: string): boolean => {
  if (!text) return true;

  try {
    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;

    if (!base64Regex.test(text)) return false;

    const decoded = atob(text);
    const reencoded = btoa(decoded);

    return reencoded === text;
  } catch {
    return false;
  }
};

const encodeToBase64 = (text: string): string => {
  if (!text) return '';

  try {
    return btoa(unescape(encodeURIComponent(text)));
  } catch (error) {
    console.error('Error encoding to Base64:', error);
    throw new Error('Failed to encode text');
  }
};

const decodeFromBase64 = (base64Text: string): string => {
  if (!base64Text) return '';

  try {
    return decodeURIComponent(escape(atob(base64Text)));
  } catch (error) {
    console.error('Error decoding from Base64:', error);
    throw new Error('Invalid Base64 format');
  }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.slice(reader.result.indexOf(',') + 1));
      } else {
        reject(new Error('Failed to read file as Base64'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsDataURL(file);
  });
};

const base64ToBlob = (base64: string, mimeType: string = 'application/octet-stream'): Blob => {
  const byteArray = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));

  return new Blob([byteArray], { type: mimeType });
};

const detectMimeType = (base64: string): string => {
  const signatures: Record<string, string> = {
    '/9j/': 'image/jpeg',
    'iVBORw0KGgo': 'image/png',
    'R0lGOD': 'image/gif',
    'UklGR': 'image/webp',
    'JVBERi0': 'application/pdf',
    'UEsDBB': 'application/zip',
    'UEsDBC': 'application/zip',
  };

  for (const [signature, mimeType] of Object.entries(signatures)) {
    if (base64.startsWith(signature)) {
      return mimeType;
    }
  }

  return 'application/octet-stream';
};

export const useBase64Operations = () => {
  const { track } = useAnalytics();

  const [mode, setMode] = useState<Base64Mode>('encode');
  const [inputType, setInputType] = useState<Base64InputType>('text');
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(true);
  const [error, setError] = useState<string | undefined>(undefined);
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [fileInfo, setFileInfo] = useState<Base64FileInfo | undefined>(undefined);

  const handleFileUpload = useCallback(
    async (file: File) => {
      setFileInfo(undefined);
      setOutputText('');

      if (file.size > MAX_FILE_SIZE) {
        setError('File is too large (max 10MB)');
        setIsValid(false);

        return;
      }

      setIsConverting(true);
      setError(undefined);

      try {
        const base64Result = mode === 'encode' ? await fileToBase64(file) : (await file.text()).replace(/\s/g, '');

        if (!base64Result || (mode === 'decode' && !validateBase64(base64Result))) {
          throw new Error(base64Result ? 'Invalid Base64 format' : 'File is empty');
        }

        setFileInfo({
          name: file.name,
          size: file.size,
          type: file.type,
          lastModified: file.lastModified,
        });

        setOutputText(base64Result);

        setIsValid(true);

        track('base64_file_uploaded', {
          mode,
          file_type: file.type,
          file_size: file.size,
          file_name_length: file.name.length,
        });
      } catch (uploadError) {
        const errorMessage = uploadError instanceof Error ? uploadError.message : 'Error reading file';

        setError(errorMessage);
        setIsValid(false);
      } finally {
        setIsConverting(false);
      }
    },
    [mode, track],
  );

  const downloadAsFile = useCallback(() => {
    if (!outputText || !isValid) return;

    try {
      let blob: Blob;
      let filename: string;

      if (mode === 'decode') {
        const mimeType = detectMimeType(outputText);

        blob = base64ToBlob(outputText, mimeType);

        const extensions: Record<string, string> = {
          'image/jpeg': '.jpg',
          'image/png': '.png',
          'image/gif': '.gif',
          'image/webp': '.webp',
          'application/pdf': '.pdf',
          'application/zip': '.zip',
          'text/plain': '.txt',
        };

        const extension = extensions[mimeType] || '';

        filename = `decoded-file${extension || '.bin'}`;
      } else {
        blob = new Blob([outputText], { type: 'text/plain' });
        filename = `${fileInfo?.name || 'encoded'}.base64.txt`;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      track('base64_file_downloaded', {
        mode,
        file_type: blob.type,
        file_size: blob.size,
        filename_length: filename.length,
      });
    } catch (downloadError) {
      setError(`Failed to download file: ${downloadError instanceof Error ? downloadError.message : 'Unknown error'}`);
    }
  }, [outputText, isValid, mode, fileInfo, track]);

  const convertText = useCallback(
    (value: string, conversionMode: Base64Mode) => {
      setError(undefined);
      setIsValid(true);

      if (!value) {
        setOutputText('');

        return;
      }

      try {
        const startTimeInMs = performance.now();

        if (conversionMode === 'decode' && !validateBase64(value)) {
          throw new Error('Invalid Base64 format');
        }

        const result = conversionMode === 'encode' ? encodeToBase64(value) : decodeFromBase64(value);
        setOutputText(result);
        track('base64_converted', {
          mode: conversionMode,
          input_type: 'text',
          input_length: value.length,
          output_length: result.length,
          time_ms: Math.round(performance.now() - startTimeInMs),
          has_file: false,
        });
      } catch (conversionError) {
        setError(conversionError instanceof Error ? conversionError.message : 'Conversion failed');
        setIsValid(false);
        setOutputText('');
      }
    },
    [track],
  );

  const clearAll = () => {
    setInputText('');
    setOutputText('');
    setError(undefined);
    setIsValid(true);
    setFileInfo(undefined);

    track('base64_cleared');
  };

  return {
    mode,
    setMode: (nextMode: Base64Mode) => {
      setMode(nextMode);

      if (inputType === 'text') {
        convertText(inputText, nextMode);
      } else {
        setFileInfo(undefined);
        convertText('', nextMode);
      }
    },
    inputType,
    setInputType: (nextType: Base64InputType) => {
      setInputType(nextType);
      setFileInfo(undefined);
      convertText(nextType === 'text' ? inputText : '', mode);
    },
    inputText,
    setInputText: (value: string) => {
      setInputText(value);
      convertText(value, mode);
    },
    outputText,
    isValid,
    error,
    isConverting,
    fileInfo,
    handleFileUpload,
    downloadAsFile,
    clearAll,
    formatFileSize,
  };
};
