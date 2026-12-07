import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const restrict = (...groups) => ({
  'no-restricted-imports': [
    'error',
    {
      patterns: groups.map((group) => ({
        group: [`@/${group}`, `@/${group}/*`, `**/${group}/**`],
        message: `This layer must not import from src/${group}.`,
      })),
    },
  ],
})

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/client/**/*.{ts,tsx}', 'src/main.tsx', 'src/setup-tests.ts'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  { files: ['src/server/**/*.ts', '*.config.{js,ts}'], languageOptions: { globals: globals.node } },
  { files: ['src/client/**/*.{ts,tsx}'], rules: restrict('server') },
  { files: ['src/server/**/*.ts'], rules: restrict('client') },
  { files: ['src/shared/**/*.ts'], rules: restrict('client', 'server') },
  {
    // MUI module augmentation intentionally declares empty interfaces.
    files: ['src/client/styles/theme/theme.types.ts'],
    rules: { '@typescript-eslint/no-empty-object-type': 'off' },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
)
