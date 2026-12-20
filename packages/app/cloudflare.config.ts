import { defineConfig, bindings, type CloudflareConfig } from 'cf/config';

export default defineConfig((_env): CloudflareConfig => {
  return {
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
      env: {
        SITE_NAME: bindings.text('悠久肆方体'),
        BASE_URL: bindings.text('https://tktb-tess.dev'),
      },
      assets: {
        notFoundHandling: '404-page',
      },
      domains: ['tktb-tess.dev', 'www.tktb-tess.dev'],
    },
  };
});
