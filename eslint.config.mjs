import js from '@eslint/js';
import globals from 'globals';
export default [
  { ignores: ['docs/measurements.js', '.art/**', '.test/**'] },
  js.configs.recommended,
  { files: ['docs/*.js'], languageOptions: { sourceType: 'script', globals: globals.browser } },
  { files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs', globals: globals.node } },
];
