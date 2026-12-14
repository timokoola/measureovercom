import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { alternatesForPath, lastmodForPath } from './src/data/formats/paths.ts';

const UTF8_CANARY = '<!-- utf8-canary: tamaño píxeles ¿cuánto? ¡folio! mått på för -->';

/** Puts a raw UTF-8 sentence in the sitemap so a bad encoding pass fails the check. */
function sitemapUtf8Canary() {
  return {
    name: 'sitemap-utf8-canary',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const names = await readdir(root);
        for (const name of names) {
          if (!/^sitemap-\d+\.xml$/.test(name)) continue;
          const full = join(root, name);
          const xml = await readFile(full, 'utf8');
          if (xml.includes('utf8-canary')) continue;
          const marked = xml.replace(/^(<\?xml[^>]*\?>)/, `$1\n${UTF8_CANARY}`);
          if (marked === xml) throw new Error(`sitemap ${name} has no XML declaration to anchor the UTF-8 canary`);
          await writeFile(full, marked, 'utf8');
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://measureover.com',
  integrations: [
    mdx(),
    preact(),
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const alternates = alternatesForPath(path);
        if (alternates?.length) {
          item.links = alternates.map((alt) => ({ lang: alt.hreflang, url: alt.href }));
        }
        const lastmod = lastmodForPath(path);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
    sitemapUtf8Canary(),
  ],
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    // Tailwind v4 ships as a Vite plugin; @astrojs/tailwind is deprecated.
    plugins: [tailwindcss()],
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
