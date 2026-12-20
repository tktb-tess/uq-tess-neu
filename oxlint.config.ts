import { defineConfig, type OxlintConfig } from 'oxlint';

export default defineConfig({
  options: { typeAware: true, typeCheck: true },
} satisfies OxlintConfig);
