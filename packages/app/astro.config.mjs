// @ts-check
import cloudflare from '@astrojs/cloudflare';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';
import { transformerNotationDiff } from '@shikijs/transformers';
import tailwindcss from '@tailwindcss/vite';
import * as P from '@uq-tess/plugin';
import { defineConfig } from 'astro/config';

const mdProcessor = unified({
  remarkPlugins: [P.remarkMath, P.remarkDirective, [P.remarkToc, { heading: '目次' }]],
  remarkRehype: {
    handlers: {
      table: P.tableHandler,
      textDirective: P.tdHandler,
    },
  },
  rehypePlugins: [
    P.rehypeKatex,
    rehypeHeadingIds,
    [
      P.rehypeAutolinkHeadings,
      {
        behavior: 'wrap',
        properties: { className: ['auto-link'] },
      },
    ],
  ],
});

/** @type {import('astro').ViteUserConfig} */
const viteConfig = {
  plugins: [tailwindcss()],
  // build: { minify: 'oxc' },
};

export default defineConfig({
  adapter: cloudflare(),
  output: 'static',
  site: 'https://tktb-tess.dev',
  integrations: [
    svelte(),
    sitemap({
      serialize: (item) => {
        item.changefreq = ChangeFreqEnum.WEEKLY;
        item.lastmod = new Date().toISOString();
        const { pathname } = new URL(item.url);
        item.priority = pathname === '/' ? 1 : 0.8;
        return item;
      },
    }),
  ],
  vite: viteConfig,
  server: { port: 8000 },
  build: { inlineStylesheets: 'never' },
  markdown: {
    processor: mdProcessor,
    shikiConfig: {
      theme: 'github-dark',
      transformers: [transformerNotationDiff()],
    },
  },
});
