// astro.config.mjs — the one settings file for the whole site.
// `site` is your real address (GitHub Pages for now; change it if you buy geethavan.com).
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://geethavanr.github.io',
  // Lets notes write math between $$ ... $$ (rendered with KaTeX).
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
});
