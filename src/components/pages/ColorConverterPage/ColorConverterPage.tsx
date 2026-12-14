'use client';

import { useTranslations } from 'next-intl';
import React, { useId, useState } from 'react';

import { Button } from '@/components/atoms/Button';
import { ColorWheel } from '@/components/molecules/ColorPicker';
import { CopyButton } from '@/components/molecules/CopyButton';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { HSL, OKLCH, RGBA } from '@/lib/color';
import {
  formatHSL,
  formatOKLCH,
  formatRGB,
  formatRGBA,
  hexToRgba,
  hslToRgba,
  oklchClipped,
  oklchToRgba,
  rgbaToHex,
  rgbaToHsl,
  rgbaToOklch,
  round,
} from '@/lib/color';
import { copyToClipboard } from '@/lib/copy';

type PickerModel = 'hsl' | 'oklch' | 'rgb';

export const ColorConverterPage: React.FC = () => {
  const tx = useTranslations();

  const [model, setModel] = useState<PickerModel>('hsl');
  const [alpha, setAlpha] = useState<number>(1);

  const [color, setColor] = useState<HSL | OKLCH | RGBA>({ h: 200, s: 60, l: 50 });
  const rgb = 'r' in color ? color : 's' in color ? hslToRgba(color) : oklchToRgba(color);
  const hsl = 's' in color ? color : rgbaToHsl(rgb);
  const oklch = 'c' in color ? color : rgbaToOklch(rgb);
  const currentRgba = { ...rgb, a: alpha };
  const currentHex = rgbaToHex(currentRgba, true);
  const asRGB = formatRGB(currentRgba);
  const asRGBA = formatRGBA(currentRgba);
  const asHSL = formatHSL({ ...hsl, a: alpha });
  const asOKLCH = formatOKLCH({ ...oklch, a: alpha });
  const isClipped = 'c' in color && oklchClipped(color);

  const wheelLabel = tx('tools.color.channels.hue');

  const [copied, setCopied] = useState<{ [k: string]: boolean }>({});
  const onCopy = (key: string, text: string) => copyToClipboard(text, (v) => setCopied((s) => ({ ...s, [key]: v })));

  return (
    <div className='container mx-auto max-w-6xl space-y-8 md:p-6'>
      <div className='space-y-2'>
        <h1 className='text-3xl font-bold tracking-tight'>{tx('tools.color.title')}</h1>
        <p className='text-muted-foreground'>{tx('tools.color.description')}</p>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Card className='space-y-4 p-4'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <div className='flex items-center gap-3'>
              <Badge variant='secondary'>{tx('tools.color.model.label')}</Badge>
              <Select value={model} onValueChange={(v: PickerModel) => setModel(v)}>
                <SelectTrigger aria-label={tx('tools.color.model.label')} className='w-26 sm:w-40'>
                  <SelectValue placeholder={tx('tools.color.model.placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='hsl'>{tx('tools.color.model.options.hsl')}</SelectItem>
                  <SelectItem value='oklch'>{tx('tools.color.model.options.oklch')}</SelectItem>
                  <SelectItem value='rgb'>{tx('tools.color.model.options.rgb')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex items-center gap-2'>
              <div
                className='h-8 w-8 rounded border'
                style={{ backgroundColor: asRGBA }}
                aria-label={tx('tools.color.preview')}
              ></div>
            </div>
          </div>

          <div className='flex flex-col items-center gap-4'>
            <ColorWheel
              hue={model === 'oklch' ? oklch.h : hsl.h}
              onChange={(hue) => setColor(model === 'oklch' ? { ...oklch, h: hue } : { ...hsl, h: hue })}
              thickness={20}
              ariaLabel={wheelLabel}
            />

            {model === 'hsl' && (
              <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2'>
                <ChannelControl
                  label={tx('tools.color.channels.saturation')}
                  value={hsl.s}
                  min={0}
                  max={100}
                  step={1}
                  onChange={(value) => setColor({ ...hsl, s: value })}
                />
                <ChannelControl
                  label={tx('tools.color.channels.lightness')}
                  value={hsl.l}
                  min={0}
                  max={100}
                  step={1}
                  onChange={(value) => setColor({ ...hsl, l: value })}
                />
              </div>
            )}
            {model === 'oklch' && (
              <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2'>
                <ChannelControl
                  label={tx('tools.color.channels.luminance')}
                  value={oklch.l}
                  min={0}
                  max={1}
                  step={0.005}
                  onChange={(value) => setColor({ ...oklch, l: value })}
                />
                <ChannelControl
                  label={tx('tools.color.channels.chroma')}
                  value={oklch.c}
                  min={0}
                  max={0.4}
                  step={0.005}
                  onChange={(value) => setColor({ ...oklch, c: value })}
                />
              </div>
            )}
            {model === 'rgb' && (
              <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-3'>
                <ChannelControl
                  label={tx('tools.color.channels.red')}
                  value={rgb.r}
                  min={0}
                  max={255}
                  step={1}
                  onChange={(value) => setColor({ ...rgb, r: Math.round(value) })}
                />
                <ChannelControl
                  label={tx('tools.color.channels.green')}
                  value={rgb.g}
                  min={0}
                  max={255}
                  step={1}
                  onChange={(value) => setColor({ ...rgb, g: Math.round(value) })}
                />
                <ChannelControl
                  label={tx('tools.color.channels.blue')}
                  value={rgb.b}
                  min={0}
                  max={255}
                  step={1}
                  onChange={(value) => setColor({ ...rgb, b: Math.round(value) })}
                />
              </div>
            )}
            <div className='w-full'>
              <ChannelControl
                label={tx('tools.color.channels.alpha')}
                value={alpha}
                min={0}
                max={1}
                step={0.01}
                onChange={setAlpha}
              />
            </div>

            <HexInput
              key={currentHex}
              hex={currentHex}
              onApply={(rgba) => {
                setColor(rgba);
                setAlpha(rgba.a ?? 1);
              }}
            />

            <div className='w-full space-y-3'>
              <div className='text-sm font-medium'>{tx('tools.color.direct.title')}</div>
              {model === 'hsl' && (
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
                  <NumberField
                    label={tx('tools.color.channels.hue')}
                    value={hsl.h}
                    min={0}
                    max={360}
                    step={1}
                    onChange={(value) => setColor({ ...hsl, h: value })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.saturation')}
                    value={hsl.s}
                    min={0}
                    max={100}
                    step={1}
                    onChange={(value) => setColor({ ...hsl, s: value })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.lightness')}
                    value={hsl.l}
                    min={0}
                    max={100}
                    step={1}
                    onChange={(value) => setColor({ ...hsl, l: value })}
                  />
                </div>
              )}
              {model === 'oklch' && (
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
                  <NumberField
                    label={tx('tools.color.channels.luminance')}
                    value={oklch.l}
                    min={0}
                    max={1}
                    step={0.005}
                    onChange={(value) => setColor({ ...oklch, l: value })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.chroma')}
                    value={oklch.c}
                    min={0}
                    max={0.4}
                    step={0.005}
                    onChange={(value) => setColor({ ...oklch, c: value })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.hue')}
                    value={oklch.h}
                    min={0}
                    max={360}
                    step={1}
                    onChange={(value) => setColor({ ...oklch, h: value })}
                  />
                </div>
              )}
              {model === 'rgb' && (
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
                  <NumberField
                    label={tx('tools.color.channels.red')}
                    value={rgb.r}
                    min={0}
                    max={255}
                    step={1}
                    onChange={(value) => setColor({ ...rgb, r: Math.round(value) })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.green')}
                    value={rgb.g}
                    min={0}
                    max={255}
                    step={1}
                    onChange={(value) => setColor({ ...rgb, g: Math.round(value) })}
                  />
                  <NumberField
                    label={tx('tools.color.channels.blue')}
                    value={rgb.b}
                    min={0}
                    max={255}
                    step={1}
                    onChange={(value) => setColor({ ...rgb, b: Math.round(value) })}
                  />
                </div>
              )}
            </div>
          </div>
        </Card>

        <Card className='space-y-4 p-4 transition-colors' style={{ backgroundColor: asRGBA }}>
          {isClipped && (
            <div className='rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900'>
              {tx('tools.color.warnings.oklchClipped')}
            </div>
          )}
          <div className='space-y-3'>
            <FormatRow
              label={tx('tools.color.outputs.hex')}
              value={currentHex}
              onCopy={() => onCopy('hex', currentHex)}
              copied={!!copied.hex}
            />
            <FormatRow
              label={tx('tools.color.outputs.rgb')}
              value={asRGB}
              onCopy={() => onCopy('rgb', asRGB)}
              copied={!!copied.rgb}
            />
            <FormatRow
              label={tx('tools.color.outputs.rgba')}
              value={asRGBA}
              onCopy={() => onCopy('rgba', asRGBA)}
              copied={!!copied.rgba}
            />
            <FormatRow
              label={tx('tools.color.outputs.hsl')}
              value={asHSL}
              onCopy={() => onCopy('hsl', asHSL)}
              copied={!!copied.hsl}
            />
            <FormatRow
              label={tx('tools.color.outputs.oklch')}
              value={asOKLCH}
              onCopy={() => onCopy('oklch', asOKLCH)}
              copied={!!copied.oklch}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

const ChannelControl: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step = 1, onChange }) => {
  return (
    <div className='space-y-1'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <span className='text-sm text-muted-foreground'>{label}</span>
        <span className='text-xs tabular-nums'>{round(value, 4)}</span>
      </div>
      <input
        type='range'
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className='h-8 w-full accent-primary'
      />
    </div>
  );
};

const FormatRow: React.FC<{ label: string; value: string; onCopy: () => void; copied: boolean }> = ({
  label,
  value,
  onCopy,
  copied,
}) => (
  <div className='flex items-center gap-3 rounded-lg border bg-card p-2 text-card-foreground sm:p-3'>
    <Badge variant='secondary' className='text-xs'>
      {label}
    </Badge>
    <code className='flex-1 font-mono text-sm break-all'>{value}</code>
    <CopyButton value={value} onCopy={onCopy} copied={copied} />
  </div>
);

const NumberField: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step = 1, onChange }) => {
  const inputId = useId();
  const [maybeDraft, setDraft] = useState<string>();

  return (
    <div className='space-y-1'>
      <label htmlFor={inputId} className='text-sm text-muted-foreground'>
        {label}
      </label>
      <Input
        id={inputId}
        type='number'
        inputMode='decimal'
        value={maybeDraft ?? round(value, 6)}
        min={min}
        max={max}
        step={step}
        onBlur={() => setDraft(undefined)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.currentTarget.blur();
          }
        }}
        onChange={({ currentTarget: { value: draft, valueAsNumber } }) => {
          setDraft(draft);

          if (Number.isFinite(valueAsNumber)) {
            onChange(Math.min(Math.max(valueAsNumber, min), max));
          }
        }}
      />
    </div>
  );
};

const HexInput = ({ hex, onApply }: { hex: string; onApply: (rgba: RGBA) => void }) => {
  const tx = useTranslations('tools.color.inputs');
  const [draft, setDraft] = useState(hex);
  const [maybeError, setError] = useState<string>();

  const applyHex = (input: string) => {
    try {
      const rgba = hexToRgba(input);

      setDraft(rgbaToHex(rgba, true));
      setError(undefined);
      onApply(rgba);
    } catch {
      setDraft(input);
      setError(tx('invalid'));
    }
  };

  return (
    <form
      className='w-full space-y-2'
      onSubmit={(event) => {
        event.preventDefault();

        if (draft !== hex) {
          applyHex(draft);
        }
      }}
    >
      <label htmlFor='hex' className='text-sm text-muted-foreground'>
        {tx('hex')}
      </label>
      <div className='grid grid-cols-2 gap-2 sm:flex'>
        <Input
          className='col-span-2'
          id='hex'
          value={draft}
          aria-invalid={Boolean(maybeError)}
          onChange={(event) => {
            setDraft(event.target.value);
            setError(undefined);
          }}
          onBlur={(event) => {
            if (draft !== hex && !event.currentTarget.form?.contains(event.relatedTarget)) {
              applyHex(draft);
            }
          }}
        />
        <Button type='submit'>{tx('apply')}</Button>
        <Button
          type='button'
          variant='outline'
          onClick={async () => {
            try {
              applyHex(await navigator.clipboard.readText());
            } catch {
              setError(tx('pasteError'));
            }
          }}
        >
          {tx('paste')}
        </Button>
      </div>
      {maybeError && (
        <p role='alert' className='text-sm text-destructive'>
          {maybeError}
        </p>
      )}
    </form>
  );
};
