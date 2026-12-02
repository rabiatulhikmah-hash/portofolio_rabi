import { DEFAULT_SITE_URL, PAGE_SEO } from '../data/seo';

function setMetaAttr(selector, attrName, value) {
  const el = document.head?.querySelector(selector);
  if (el && value) {
    el.setAttribute(attrName, value);
  }
}

export function applyPageSeo(pageKey = 'home') {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const entry = PAGE_SEO[pageKey] || PAGE_SEO.home;
  const origin =
    window.location.origin && window.location.origin !== 'null'
      ? window.location.origin
      : DEFAULT_SITE_URL;
  const canonicalUrl = `${origin}${entry.path}`;

  document.title = entry.title;

  setMetaAttr('meta[name="description"]', 'content', entry.description);
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl);

  setMetaAttr('meta[property="og:title"]', 'content', entry.title);
  setMetaAttr('meta[property="og:description"]', 'content', entry.description);
  setMetaAttr('meta[property="og:type"]', 'content', entry.ogType);
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);

  setMetaAttr('meta[name="twitter:title"]', 'content', entry.title);
  setMetaAttr('meta[name="twitter:description"]', 'content', entry.description);
}
