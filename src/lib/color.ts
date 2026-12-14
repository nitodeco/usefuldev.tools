import chroma from 'chroma-js';

export type RGBA = { r: number; g: number; b: number; a?: number };
export type HSL = { h: number; s: number; l: number; a?: number };
export type OKLCH = { l: number; c: number; h: number; a?: number };

export const clamp = (x: number, min: number, max: number) => Math.min(Math.max(x, min), max);

export const round = (x: number, digits = 4) => {
  const p = Math.pow(10, digits);

  return Math.round(x * p) / p;
};

export function hexToRgba(hex: string): RGBA {
  const digits = hex.trim().replace(/^#/, '');

  if (!/^(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(digits)) {
    throw new Error('Invalid hex color');
  }

  const [r, g, b, a] = chroma(`#${digits}`).rgba();

  return { r, g, b, a };
}

export function rgbaToHex({ r, g, b, a }: RGBA, includeAlpha = false): string {
  const alpha = a == null ? 1 : a;
  const color = chroma.rgb(r, g, b, alpha);

  return includeAlpha && alpha < 1 ? color.hex('rgba') : color.hex('rgb');
}

export function rgbaToHsl({ r, g, b, a }: RGBA): HSL {
  const color = chroma.rgb(r, g, b);
  const [h, s, l] = color.hsl();

  return {
    h: round(isNaN(h) ? 0 : h, 2),
    s: round(isNaN(s) ? 0 : s * 100, 2),
    l: round(l * 100, 2),
    a,
  };
}

export function hslToRgba({ h, s, l, a }: HSL): RGBA {
  const color = chroma.hsl(h, s / 100, l / 100);
  const [r, g, b] = color.rgb();

  return { r: Math.round(r), g: Math.round(g), b: Math.round(b), a };
}

export function rgbaToOklch({ r, g, b, a }: RGBA): OKLCH {
  const color = chroma.rgb(r, g, b);
  const [l, c, h] = color.oklch();

  return {
    l: clamp(round(l, 6), 0, 1),
    c: r === g && g === b ? 0 : round(c, 6),
    h: round(isNaN(h) ? 0 : h, 4),
    a,
  };
}

export function oklchToRgba({ l, c, h, a }: OKLCH): RGBA {
  const color = chroma.oklch(l, c, h);
  const [r, g, b] = color.rgb();

  return {
    r: clamp(Math.round(r), 0, 255),
    g: clamp(Math.round(g), 0, 255),
    b: clamp(Math.round(b), 0, 255),
    a,
  };
}

const GAMUT_ROUNDING_TOLERANCE = 0.000_05;

export function oklchClipped({ l, c, h }: OKLCH): boolean {
  const color = chroma.oklch(l, c, h);

  if (!color.clipped()) {
    return false;
  }

  const [lightness, greenRed, blueYellow] = color.oklab();
  const hueInRadians = (h * Math.PI) / 180;

  return (
    Math.hypot(lightness - l, greenRed - c * Math.cos(hueInRadians), blueYellow - c * Math.sin(hueInRadians)) >
    GAMUT_ROUNDING_TOLERANCE
  );
}

export const formatRGB = ({ r, g, b }: RGBA) => {
  const r_clamped = clamp(Math.round(r), 0, 255);
  const g_clamped = clamp(Math.round(g), 0, 255);
  const b_clamped = clamp(Math.round(b), 0, 255);

  return `rgb(${r_clamped}, ${g_clamped}, ${b_clamped})`;
};

export const formatRGBA = ({ r, g, b, a }: RGBA) => {
  const alpha = a ?? 1;
  const r_clamped = clamp(Math.round(r), 0, 255);
  const g_clamped = clamp(Math.round(g), 0, 255);
  const b_clamped = clamp(Math.round(b), 0, 255);

  return `rgba(${r_clamped}, ${g_clamped}, ${b_clamped}, ${round(alpha, 4)})`;
};

const formatAlpha = (alpha = 1) => (alpha < 1 ? ` / ${round(alpha, 4)}` : '');

export const formatHSL = ({ h, s, l, a }: HSL) => `hsl(${round(h)} ${round(s)}% ${round(l)}%${formatAlpha(a)})`;

export const formatOKLCH = ({ l, c, h, a }: OKLCH) =>
  `oklch(${round(l, 6)} ${round(c, 6)} ${round(h)}${formatAlpha(a)})`;
