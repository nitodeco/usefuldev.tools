import chroma from 'chroma-js';

import { hexToRgba, rgbaToHex } from './color';

export function opaqueHex(input: string) {
  const rgba = hexToRgba(input);

  if (rgba.a !== 1) {
    throw new Error('Use an opaque 3- or 6-digit HEX color.');
  }

  return rgbaToHex(rgba);
}

export function getContrast(foreground: string, background: string) {
  const ratio = chroma.contrast(opaqueHex(foreground), opaqueHex(background));
  const thresholds = [
    { label: 'AA normal text', minimum: 4.5 },
    { label: 'AA large text', minimum: 3 },
    { label: 'AAA normal text', minimum: 7 },
    { label: 'AAA large text', minimum: 4.5 },
  ];

  return { ratio, checks: thresholds.map(({ label, minimum }) => ({ label, minimum, isPassing: ratio >= minimum })) };
}

const SHADE_LEVELS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const BASE_LEVEL = 500;

export function getPalette(input: string, prefix: string) {
  if (!/^[a-z][a-z0-9-]*$/i.test(prefix)) {
    throw new Error('Start the variable name with a letter and use only letters, numbers and hyphens.');
  }

  const base = opaqueHex(input);
  const shades = SHADE_LEVELS.map((level) => ({
    level,
    hex:
      level === BASE_LEVEL
        ? base
        : chroma
            .mix(base, level < BASE_LEVEL ? 'white' : 'black', Math.abs(level - BASE_LEVEL) / BASE_LEVEL, 'oklab')
            .hex(),
  }));

  return {
    shades,
    css: [':root {', ...shades.map(({ level, hex }) => `  --${prefix}-${level}: ${hex};`), '}'].join('\n'),
  };
}

export type Stop = { id: number; color: string; position: number };

export function getGradient(kind: string, angle: number, stops: Stop[]) {
  const direction = kind === 'radial' ? 'circle' : kind === 'conic' ? `from ${angle}deg` : `${angle}deg`;
  const colors = stops
    .toSorted((first, second) => first.position - second.position)
    .map(({ color, position }) => `${rgbaToHex(hexToRgba(color), true)} ${position}%`);

  return `${kind}-gradient(${direction}, ${colors.join(', ')})`;
}
