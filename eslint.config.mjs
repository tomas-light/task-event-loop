import { defineConfig } from 'eslint/config';
import prettierConfig from 'eslint-config-prettier';

export default defineConfig(tsEslint.configs.recommended, {
  ...prettierConfig,
  files: ['**/*.{js}'],
  rules: {
    'no-console': 'off',
    ...prettierConfig.rules,
    quotes: [1, 'single', 'avoid-escape'],
    'spaced-comment': ['error', 'always'],
    curly: ['error', 'all'],
  },
});
