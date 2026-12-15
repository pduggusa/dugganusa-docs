import test from 'node:test'; import assert from 'node:assert/strict';
import { azureHost, grade } from '../public/tryout/ai-tryout.mjs';
const h = (u) => azureHost(new URL(u));
test('the Azure token only goes to Azure AI hosts', () => {
  for (const u of ['https://a.openai.azure.com', 'https://a-b.services.ai.azure.com', 'https://a.cognitiveservices.azure.com/']) assert.ok(h(u), u);
  for (const u of ['https://api.anthropic.com', 'https://a.openai.azure.com.evil.example', 'https://evilopenai.azure.com', 'https://a.openai.azure.com@evil.example', 'https://x@a.openai.azure.com', 'https://a.openai.azure.com:8443', 'https://openai.azure.com']) assert.ok(!h(u), u);
});
test('grading', () => {
  const c = { verdict: ['safe'], next: ['close'] };
  assert.ok(grade(c, 'x {"verdict":"safe","next_step":"close"}').ok); assert.ok(!grade(c, 'sorry').ok); assert.ok(!grade(c, '', true).ok); assert.ok(grade({ ...c, planted: true }, '', true).ok);
});
