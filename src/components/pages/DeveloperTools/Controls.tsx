import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';

import { CopyButton } from '@/components/molecules/CopyButton';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { copyToClipboard } from '@/lib/copy';

type ToolName = 'palette' | 'contrast' | 'gradient' | 'timestamp' | 'cron' | 'json-diff' | 'jwt';

export function Tool({ name, children }: { name: ToolName; children: ReactNode }) {
  const translate = useTranslations('tools');

  return (
    <div className='container mx-auto max-w-4xl space-y-6 md:p-6'>
      <header className='space-y-2'>
        <h1 className='text-3xl font-bold tracking-tight'>{translate(`${name}.title`)}</h1>
        <p className='text-muted-foreground'>{translate(`${name}.description`)}</p>
      </header>
      <Card className='ph-no-capture min-w-0 gap-5 p-4 sm:p-6'>{children}</Card>
    </div>
  );
}

export function Output({ label, value }: { label: string; value: string }) {
  const [isCopied, setCopied] = useState(false);

  return (
    <section className='min-w-0 space-y-2'>
      <div className='flex items-center justify-between gap-2'>
        <h2 className='font-medium'>{label}</h2>
        <CopyButton key={value} value={value} copied={isCopied} onCopy={() => copyToClipboard(value, setCopied)} />
      </div>
      <pre className='max-h-96 overflow-auto rounded-lg bg-muted p-3 text-sm wrap-anywhere whitespace-pre-wrap'>
        {value}
      </pre>
    </section>
  );
}

export type FieldProps = { label: string; value: string; onChange: (value: string) => void };

export function Choice({ label, value, onChange, options }: FieldProps & { options: readonly string[] }) {
  return (
    <label className='grid min-w-0 gap-2 text-sm font-medium'>
      {label}
      <select
        className='h-10 w-full min-w-0 rounded-md border bg-background px-2 text-base'
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function Editor({ label, value, onChange }: FieldProps) {
  return (
    <label className='grid min-w-0 gap-2 text-sm font-medium'>
      {label}
      <textarea
        autoComplete='off'
        autoCapitalize='off'
        spellCheck={false}
        rows={7}
        className='ph-no-capture min-w-0 rounded-md border bg-transparent p-3 font-mono text-base'
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function Field({ label, value, onChange }: FieldProps) {
  return (
    <label className='grid min-w-0 gap-2 text-sm font-medium'>
      {label}
      <Input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function Result({ children }: { children: () => ReactNode }) {
  try {
    return children();
  } catch (error) {
    return (
      <p role='alert' className='wrap-anywhere text-destructive'>
        {error instanceof Error ? error.message : 'Invalid input'}
      </p>
    );
  }
}
