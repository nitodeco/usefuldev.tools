import { expect, it } from 'vitest';

import { getContrast, getGradient, getPalette } from './design-tools';

it('evaluates the actual contrast ratio before rounding', () => {
  expect(getContrast('000', '#fff').ratio).toBe(21);
  expect(getContrast('#777', '#fff').checks.map((check) => check.isPassing)).toEqual([false, true, false, false]);
  expect(getContrast('#767676', '#fff').checks.at(0)?.isPassing).toBe(true);
  expect(() => getContrast('0000', 'fff')).toThrow();
});

it('keeps the input color at level 500 and produces valid variable names', () => {
  const { css, shades } = getPalette('#ABC', 'primary-2');
  expect(shades).toHaveLength(11);
  expect(css).toContain('--primary-2-500: #aabbcc;');
  expect(() => getPalette('abc', 'bad name')).toThrow();
});

it('orders stops without changing the controls and preserves transparency', () => {
  const stops = [
    { id: 1, color: '000', position: 100 },
    { id: 2, color: 'fff8', position: 0 },
  ];
  expect(getGradient('conic', 90, stops)).toBe('conic-gradient(from 90deg, #ffffff88 0%, #000000 100%)');
  expect(getGradient('radial', 0, stops)).toContain('radial-gradient(circle,');
  expect(getGradient('linear', 180, stops)).toContain('linear-gradient(180deg,');
  expect(stops.at(0)?.position).toBe(100);
});
