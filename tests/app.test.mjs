import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { renderToStaticMarkup } from 'react-dom/server';

test('renders every section and preserves working project links', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: App } = await server.ssrLoadModule('/src/App.tsx');
    const html = renderToStaticMarkup(App());
    for (const id of ['main', 'work', 'about', 'experience', 'contact']) {
      assert.match(html, new RegExp(`id="${id}"`));
    }
    for (const project of ['The Ark', 'PurpleMerit', 'Portfolio']) {
      assert.match(html, new RegExp(project));
    }
    assert.match(html, /purplemerit-assignment-xi\.vercel\.app/);
    assert.match(html, /github\.com\/yashwantvijay\/Portfolio/);
    assert.doesNotMatch(html, /href=""/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.match(html, /aria-label="Open menu"/);
    assert.match(html, /Professional work · details available on request/);
  } finally {
    await server.close();
  }
});
