import { defineConfig } from 'eslint/config'
import tseslint from '@electron-toolkit/eslint-config-ts'
import eslintConfigPrettier from '@electron-toolkit/eslint-config-prettier'

export default defineConfig(
  { ignores: ['**/node_modules', '**/dist', '**/out', 'build/**/*.cjs'] },
  tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    // Only src/main/platform.ts reads the platform (see "macOS and Windows" in src/main/README.md).
    files: ['src/**/*.ts'],
    ignores: ['src/main/platform.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        {
          object: 'process',
          property: 'platform',
          message: 'Import IS_MAC or IS_WINDOWS from src/main/platform.ts instead.'
        }
      ]
    }
  }
)
