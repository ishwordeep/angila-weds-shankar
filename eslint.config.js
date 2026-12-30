import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  { ignores: ['dist', 'brag-output'] },
  js.configs.recommended,
  ...vue.configs['flat/recommended'],
  prettier,
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  // The only v-html source is our own SVG artwork, bundled at build time.
  { rules: { 'vue/no-v-html': 'off' } },
]
