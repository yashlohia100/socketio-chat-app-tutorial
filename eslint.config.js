import globals from 'globals';
import pluginJs from '@eslint/js';

export default [
  pluginJs.configs.recommended,
  {
    rules: { 'no-unused-vars': 'warn' },
    languageOptions: { globals: globals.node },
  },
];
