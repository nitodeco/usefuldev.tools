import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      {
        test: {
          include: ['src/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        test: {
          include: ['src/**/*.test.tsx'],
          environment: 'jsdom',
        },
      },
    ],
  },
  resolve: {
    tsconfigPaths: true,
  },
});
