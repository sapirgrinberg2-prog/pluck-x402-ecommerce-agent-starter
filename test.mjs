// Zero-dependency smoke tests for the starter (node --test).
import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectProduct, scoreHook } from './pluck-ecommerce-agent.mjs';

test('inspectProduct returns the documented shape', async () => {
  const report = await inspectProduct('https://plucklive.com/for/skincare');
  assert.equal(report.url, 'https://plucklive.com/for/skincare');
  assert.equal(typeof report.markdown.title, 'string');
  assert.ok(report.markdown.title.length > 0);
  assert.equal(typeof report.product.brand, 'string');
  assert.equal(typeof report.seo.score, 'number');
  assert.ok(report.seo.score >= 0 && report.seo.score <= 100);
});

test('scoreHook returns a 0-3 score with a verdict', async () => {
  const result = await scoreHook('Stop buying bitter matcha until you read this');
  assert.equal(typeof result.score, 'number');
  assert.ok(result.score >= 0 && result.score <= 3);
  assert.equal(typeof result.verdict, 'string');
  assert.ok(result.probabilities && typeof result.probabilities === 'object');
});
