import React from 'react';

import { CopyButton } from '@/components/molecules/CopyButton';

export type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  onCopy: () => void;
  copied: boolean;
};

export const InputSection: React.FC<Props> = ({ value, onChange, placeholder, label, onCopy, copied }) => {
  return (
    <div className='space-y-2'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <label className='text-sm font-medium text-foreground'>{label}</label>
        <CopyButton value={value} onCopy={onCopy} copied={copied} />
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className='h-96 w-full resize-none rounded-lg border px-3 py-2 font-mono text-sm focus:ring-2 focus:ring-primary focus:outline-none'
      />
    </div>
  );
};
