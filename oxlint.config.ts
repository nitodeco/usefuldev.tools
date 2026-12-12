import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['typescript', 'unicorn', 'oxc', 'react', 'jsx-a11y', 'nextjs', 'import'],
  options: { typeAware: true },
  categories: { correctness: 'error', perf: 'error' },
  rules: {
    'no-unused-vars': [
      'warn',
      { args: 'all', argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
    ],
    'no-debugger': 'error',
    'eqeqeq': ['error', 'always', { null: 'ignore' }],
    'prefer-const': 'error',
    'import/no-duplicates': 'error',
    'import/no-cycle': 'error',
    'typescript/consistent-type-imports': 'error',
    'typescript/no-misused-promises': ['error', { checksVoidReturn: { attributes: false } }],
    'typescript/no-unsafe-type-assertion': 'error',
    'typescript/no-explicit-any': 'warn',
    'typescript/no-non-null-assertion': 'warn',
    'react/set-state-in-effect': 'warn',
    'jsx-a11y/prefer-tag-over-role': 'warn',
    'react/jsx-no-target-blank': 'error',
    'react/no-array-index-key': 'warn',
  },
  ignorePatterns: ['dist/', 'src/components/ui/', 'src/messages/*.d.json.ts'],
});
