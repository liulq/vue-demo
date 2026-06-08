import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import tseslint from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import vueParser from 'vue-eslint-parser'
import prettierConfig from 'eslint-config-prettier'
import { fileURLToPath } from 'node:url'

export default [
  // 全局忽略
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '*.local',
      '*.log*'
    ]
  },

  // 基础 JS 推荐规则
  js.configs.recommended,

  // Prettier 兼容配置（关闭与 Prettier 冲突的规则）
  prettierConfig,

  // Vue 文件配置
  ...pluginVue.configs['flat/recommended'],

  // TypeScript 文件配置
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': tseslint
    },
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports' }
      ]
    }
  },

  // Vue + TypeScript 文件配置
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: null,
        extraFileExtensions: ['.vue'],
        ecmaFeatures: {
          jsx: false
        }
      },
      globals: {
        defineOptions: 'readonly'
      }
    }
  },

  // 自定义规则
  {
    rules: {
      // Vue 规则
      'vue/multi-word-component-names': 'off',
      'vue/no-v-html': 'off',
      'vue/require-default-prop': 'off',
      'vue/require-explicit-emits': 'warn',
      'vue/no-setup-props-reactivity-loss': 'warn',
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/html-self-closing': [
        'warn',
        {
          html: { void: 'always', normal: 'always', component: 'always' },
          svg: 'always',
          math: 'always'
        }
      ],
      'vue/component-api-style': ['error', ['script-setup']],

      // JS/TS 通用规则
      'no-unused-vars': 'off',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'warn',
      'no-constant-condition': 'warn',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForInStatement',
          message: 'for..in 循环会遍历原型链，建议使用 Object.keys() 或 for..of'
        }
      ],
      'prefer-const': ['error', { destructuring: 'all' }],
      'no-var': 'error',
      'eqeqeq': ['error', 'always', { null: 'ignore' }],
      'curly': ['error', 'multi-line'],
      'dot-notation': 'warn'
    }
  }
]
