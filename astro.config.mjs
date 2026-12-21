// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteUrl = process.env.SITE_URL || 'https://www.hdk-wangen.de';
const rawBase = process.env.SITE_BASE || '/';
const normalizedBase =
  rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

/**
 * Rewrites root-relative internal paths (href="/...", src="/...", data-lightbox-src="/...")
 * when building for a subpath preview (e.g. GitHub Pages /hdk-wangen/), while leaving
 * root-domain builds (hdk-wangen.de) completely untouched.
 */
function prefixBasePaths(base) {
  return {
    name: 'prefix-base-paths',
    hooks: {
      'astro:build:done': ({ dir }) => {
        if (base === '/') return;
        const distDir = fileURLToPath(dir);
        const prefix = base.replace(/\/+$/, '');

        const walk = (current) => {
          for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
            const full = path.join(current, entry.name);
            if (entry.isDirectory()) {
              walk(full);
            } else if (entry.name.endsWith('.html')) {
              let html = fs.readFileSync(full, 'utf8');
              html = html.replace(
                /(href|src|data-lightbox-src)="(\/(?!\/)[^"]*)"/g,
                (match, attr, val) => {
                  if (val === prefix || val.startsWith(`${prefix}/`)) {
                    return match;
                  }
                  return `${attr}="${prefix}${val}"`;
                }
              );
              fs.writeFileSync(full, html, 'utf8');
            }
          }
        };
        walk(distDir);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  base: normalizedBase,
  trailingSlash: 'always',
  integrations: [sitemap(), prefixBasePaths(normalizedBase)],
  build: {
    format: 'directory',
  },
});
