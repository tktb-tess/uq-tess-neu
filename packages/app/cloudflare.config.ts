import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'uq-tess-neu',
    compatibilityDate: '2026-12-05',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: false,
    previewUrls: false,
    observability: {
      logs: { enabled: true },
      issues: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      notFoundHandling: '404-page',
    },
    domains: ['tktb-tess.dev'],
  },
});
