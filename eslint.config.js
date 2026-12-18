const parser = require('@typescript-eslint/parser');

module.exports = [
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      '**/docs/**',
      'packages/fetch-openapi/test/**/output.js',
    ],
  },
  {
    files: ['packages/**/*.{js,ts}'],
    languageOptions: { parser },
    rules: {
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'no-dupe-keys': 'error',
      'no-fallthrough': 'error',
      'no-redeclare': 'error',
      'no-unreachable': 'error',
      'no-unsafe-finally': 'error',
      eqeqeq: ['error', 'smart'],
    },
  },
];
