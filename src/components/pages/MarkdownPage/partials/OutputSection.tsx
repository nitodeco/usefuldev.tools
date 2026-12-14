import React from 'react';

import { CopyButton } from '@/components/molecules/CopyButton';

export type Props = {
  value: string;
  label: string;
  onCopy: () => void;
  copied: boolean;
};

export const OutputSection: React.FC<Props> = ({ value, label, onCopy, copied }) => {
  return (
    <div className='space-y-2'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <label className='text-sm font-medium text-foreground'>{label}</label>
        <CopyButton value={value} onCopy={onCopy} copied={copied} />
      </div>
      <textarea
        value={value}
        readOnly
        className='h-96 w-full resize-none rounded-lg border bg-muted/50 px-3 py-2 font-mono text-sm'
      />
    </div>
  );
};
