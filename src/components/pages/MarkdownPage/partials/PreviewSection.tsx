import React from 'react';

interface PreviewSectionProps {
  html: string;
  label: string;
}

export const PreviewSection: React.FC<PreviewSectionProps> = ({ html, label }) => {
  return (
    <div className='space-y-2'>
      <label className='text-sm font-medium text-foreground'>{label}</label>
      <div
        className='prose prose-sm dark:prose-invert h-96 w-full max-w-none overflow-auto rounded-lg border bg-background px-4 py-3'
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};
