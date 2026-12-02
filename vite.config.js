import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { DEFAULT_SITE_URL, PAGE_SEO } from './src/data/seo.js';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function resolveSiteUrl() {
  const candidates = [
    process.env.VITE_SITE_URL,
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    DEFAULT_SITE_URL,
  ];
  const raw = candidates.find((val) => typeof val === 'string' && val.trim().length > 0);
  const withProto = /^https?:\/\//i.test(raw) ? raw.trim() : `https://${raw.trim()}`;
  return withProto.replace(/\/+$/, '');
}

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaContent(html, selectorAttr, selectorVal, nextVal) {
  const escaped = escapeHtmlAttr(nextVal);
  const pattern = new RegExp(
    `(<meta\\b[^>]*\\b${selectorAttr}="${selectorVal}"[^>]*\\bcontent=")[^"]*(")`,
    'i',
  );
  return html.replace(pattern, (_, prefix, suffix) => `${prefix}${escaped}${suffix}`);
}

function buildRouteHtml(baseHtml, siteUrl, entry) {
  const canonicalUrl = `${siteUrl}${entry.path}`;
  const titleHtml = escapeHtmlAttr(entry.title);

  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    () => `<title>${titleHtml}</title>`,
  );
  html = html.replace(
    /(<link\b[^>]*\brel="canonical"[^>]*\bhref=")[^"]*(")/i,
    (_, prefix, suffix) => `${prefix}${escapeHtmlAttr(canonicalUrl)}${suffix}`,
  );
  html = replaceMetaContent(html, 'name', 'description', entry.description);
  html = replaceMetaContent(html, 'property', 'og:type', entry.ogType);
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaContent(html, 'property', 'og:title', entry.title);
  html = replaceMetaContent(html, 'property', 'og:description', entry.description);
  html = replaceMetaContent(html, 'name', 'twitter:title', entry.title);
  html = replaceMetaContent(html, 'name', 'twitter:description', entry.description);
  return html;
}

function seoSitePlugin() {
  const siteUrl = resolveSiteUrl();
  const distDir = path.resolve(ROOT_DIR, 'dist');

  return {
    name: 'portfolio-seo-generator',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
    closeBundle() {
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf-8');

      // Emit pre-populated static HTML entrypoints for clean subpage URLs
      const subpages = ['about', 'certificates'];
      for (const pageKey of subpages) {
        const entry = PAGE_SEO[pageKey];
        const routeHtml = buildRouteHtml(baseHtml, siteUrl, entry);
        fs.writeFileSync(path.join(distDir, `${pageKey}.html`), routeHtml, 'utf-8');
      }

      // Emit dynamic robots.txt & sitemap.xml matched to resolved production URL
      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

      const todayIso = new Date().toISOString().split('T')[0];
      const urlEntries = Object.entries(PAGE_SEO)
        .map(([key, entry]) => {
          const priority = key === 'home' ? '1.0' : key === 'about' ? '0.9' : '0.8';
          return [
            '  <url>',
            `    <loc>${siteUrl}${entry.path}</loc>`,
            `    <lastmod>${todayIso}</lastmod>`,
            `    <priority>${priority}</priority>`,
            '  </url>',
          ].join('\n');
        })
        .join('\n');

      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        urlEntries,
        '</urlset>',
        '',
      ].join('\n');
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoSitePlugin()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replaceAll('\\', '/');
          if (!normalized.includes('node_modules')) return undefined;
          if (
            normalized.includes('node_modules/react/') ||
            normalized.includes('node_modules/react-dom/') ||
            normalized.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (
            normalized.includes('node_modules/framer-motion/') ||
            normalized.includes('node_modules/motion-dom/') ||
            normalized.includes('node_modules/motion-utils/')
          ) {
            return 'vendor-motion';
          }
          if (normalized.includes('node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
          return undefined;
        },
      },
    },
  },
});
