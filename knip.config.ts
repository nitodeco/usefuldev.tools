import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  rules: {
    devDependencies: 'off',
  },
  workspaces: {
    '.': {
      entry: ['./src/**/*.{ts,tsx,js,jsx}'],
      project: ['./src/**/*.{ts,tsx,js,jsx,css}', './*.{ts,tsx,js,jsx,mjs}'],
    },
  },
};

export default config;
