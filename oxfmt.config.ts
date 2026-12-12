import { defineConfig } from 'oxfmt';

export default defineConfig({
  printWidth: 120,
  singleQuote: true,
  jsxSingleQuote: true,
  quoteProps: 'consistent',
  sortImports: true,
  sortTailwindcss: { stylesheet: './src/app/globals.css' },
  sortPackageJson: false,
  overrides: [
    { files: ['**/*.css'], options: { singleQuote: false } },
    { files: ['**/*.json'], options: { tabWidth: 4 } },
  ],
  ignorePatterns: ['.claude/', 'dist/', 'public/', 'src/components/ui/', 'src/messages/*.d.json.ts'],
});
