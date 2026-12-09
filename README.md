# Pluck x402 Ecommerce Agent Starter

A tiny, runnable starter that turns any product URL into structured ecommerce intelligence using [Pluck](https://plucklive.com)'s free preview endpoints - clean Markdown, product facts, an SEO/AI-readiness score and a TikTok hook score. Zero dependencies, plain Node 22+ ESM.

Built as an open-source example for a Pluck Taskmarket bounty.

## Quick start

```bash
node pluck-ecommerce-agent.mjs https://plucklive.com/for/skincare --hook "Stop buying bitter matcha until you read this"
```

Output (captured live from plucklive.com on 2026-12-09, saved in `sample-output.json`):

```json
{
  "url": "https://plucklive.com/for/skincare",
  "markdown": { "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host", "headings": 3, "chars": 878 },
  "product": { "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host", "brand": "Plucklive", "priceUsd": 0, "currency": "USD" },
  "seo": { "score": 86, "grade": "B", "titleLength": 61, "issues": null },
  "hook": { "score": 1.78, "verdict": "strong", "engine": "gemini-decision-1", "latencyMs": 174 }
}
```

## What it calls

| Function | Pluck endpoint | Returns |
| --- | --- | --- |
| `inspectProduct(url)` | `GET /api/v1/url-markdown` | deterministic clean Markdown of the page |
| `inspectProduct(url)` | `GET /api/v1/shopify-extract` | Shopify/product facts: title, brand, price, currency |
| `inspectProduct(url)` | `GET /api/v1/seo-meta-audit` | SEO + AI/GEO readiness score and grade |
| `scoreHook(hook)` | `GET /api/v1/score-hook` | TikTok retention score 0-3 with per-class probabilities |

These preview endpoints are free. Pluck also exposes 16 pay-per-call x402 endpoints (Base USDC / Tempo MPP) for richer work: URL-to-Markdown, Shopify extract, SEO/GEO audit, TikTok hook scoring, competitor audit, product packs and more - see [https://plucklive.com/agents](https://plucklive.com/agents).

## Use it from an MCP client

Add Pluck's official MCP server to Claude Code:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Or paste into Claude Desktop / Cursor / Codex:

```json
{
  "mcpServers": {
    "pluck": { "url": "https://plucklive.com/api/mcp" }
  }
}
```

Official registry name: `com.plucklive/pluck`.

## Notes and limitations

- The preview endpoints are rate-limited by Pluck; treat failures as retryable and back off.
- `priceUsd` is 0 when the page is not a product page with a price - handle it.
- The hook scorer returns model probabilities, not a guarantee: it is a ranking signal.
- No API key is needed for these previews. Paid x402 calls need a wallet or a Pluck Pro key.

## License

MIT - see [LICENSE](LICENSE).
