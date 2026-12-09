#!/usr/bin/env node
// Pluck ecommerce agent starter (free preview endpoints).
//
// Zero dependencies, Node 22+. Give it a product URL and it returns:
//   - clean Markdown for the page        (GET /api/v1/url-markdown)
//   - Shopify/product facts             (GET /api/v1/shopify-extract)
//   - SEO + AI-readiness audit          (GET /api/v1/seo-meta-audit)
// and scores TikTok opening hooks      (GET /api/v1/score-hook).
//
// These are Pluck's free preview endpoints. Paid x402 endpoints (Base USDC or
// Tempo MPP) and the official MCP server are documented at https://plucklive.com/agents.
//
// Usage:
//   node pluck-ecommerce-agent.mjs https://plucklive.com/for/skincare
//   node pluck-ecommerce-agent.mjs https://your-shop.com --hook "Stop buying bitter matcha"

const BASE = 'https://plucklive.com';

async function getJson(path) {
  const res = await fetch(BASE + path, { headers: { accept: 'application/json' } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}: ${JSON.stringify(body).slice(0, 200)}`);
  return body;
}

export async function inspectProduct(url) {
  const q = encodeURIComponent(url);
  const [markdown, product, seo] = await Promise.all([
    getJson(`/api/v1/url-markdown?url=${q}`),
    getJson(`/api/v1/shopify-extract?url=${q}`),
    getJson(`/api/v1/seo-meta-audit?url=${q}`),
  ]);
  return {
    url,
    markdown: { title: markdown.title, headings: markdown.headings?.length ?? null, chars: (markdown.markdown || '').length },
    product: { title: product.title, brand: product.brand, priceUsd: product.priceUsd, currency: product.currency },
    seo: { score: seo.seoGeoScore, grade: seo.grade, titleLength: seo.title?.length, issues: seo.issues?.length ?? null },
  };
}

export async function scoreHook(hook) {
  return getJson(`/api/v1/score-hook?hook=${encodeURIComponent(hook)}`);
}

const invokedDirectly = process.argv[1] && process.argv[1].endsWith('pluck-ecommerce-agent.mjs');
if (invokedDirectly) {
  const url = process.argv[2];
  const hookFlag = process.argv.indexOf('--hook');
  if (!url) {
    console.error('Usage: node pluck-ecommerce-agent.mjs <product-url> [--hook "opening hook"]');
    process.exit(1);
  }
  const report = await inspectProduct(url);
  if (hookFlag > 0 && process.argv[hookFlag + 1]) report.hook = await scoreHook(process.argv[hookFlag + 1]);
  console.log(JSON.stringify(report, null, 2));
}
