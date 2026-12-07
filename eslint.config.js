import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

// eslint-plugin-react-hooks v7 turned on the React-Compiler-era ruleset
// (static-components, set-state-in-effect, immutability, ...). Keep the
// previous lint contract (rules-of-hooks + exhaustive-deps) until the code
// is ready for them — removing this override opts into the full set.
const hookRulesParity = Object.fromEntries(
  Object.entries(reactHooks.configs.flat['recommended-latest'].rules).map(
    ([rule, severity]) => [
      rule,
      /^react-hooks\/(rules-of-hooks|exhaustive-deps)$/.test(rule)
        ? severity
        : 'off',
    ],
  ),
)

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
    },
    rules: hookRulesParity,
  },
])
