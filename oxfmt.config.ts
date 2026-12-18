import { defineConfig, type OxfmtConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: [],
  useTabs: false,
  tabWidth: 2,
  singleQuote: true,
  sortPackageJson: true,
  sortImports: true,
  sortTailwindcss: true,
  astro: true,
  svelte: true,
} satisfies OxfmtConfig);
