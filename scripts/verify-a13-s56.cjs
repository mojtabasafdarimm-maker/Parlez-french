// Comprehensive E2E Playwright verification for A1.3 Séances 5–6 & Devoir EN/Y (v38)
const http = require('http');
const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const publicDir = path.resolve(__dirname, '../public');
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let reqPath = req.url.split('?')[0].split('#')[0];
      if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
      const filePath = path.join(publicDir, reqPath);
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('Not found');
        } else {
          res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream' });
          res.end(data);
        }
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

(async () => {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({
    headless: true,
    channel: process.env.PARLEZ_BROWSER_CHANNEL || 'msedge'
  });

  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => typeof state !== 'undefined');
    assert.equal(errors.length, 0, 'Errors on load: ' + errors.join('; '));

    // 1. Audit all 42 A1.3 Séances 5–6 cards: unique scenes, non-null SVGs, 100% phonetics, no answer text on vocab fronts
    const audit = await page.evaluate(() => {
      const s56 = state.cards.filter(c => c.lesson === 'A1.3 · Séances 5–6');
      const seenScenes = {};
      for (const c of state.cards) {
        (seenScenes[c.scene] = seenScenes[c.scene] || []).push(c.id);
      }
      const dupScenes = Object.entries(seenScenes).filter(([, ids]) => ids.length > 1);
      const missingSvg = [];
      const missingPhon = [];
      const leakedText = [];
      for (const c of s56) {
        const svg = sceneSVG(c.scene);
        if (!svg) missingSvg.push(c.id);
        const ph = cardPhonetic(c);
        if (!ph.word || (c.frenchExample && !ph.example)) missingPhon.push(c.id);
        if (c.kind !== 'grammar' && svg) {
          const textMatches = [...svg.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map(m => m[1]);
          for (const t of textMatches) {
            if (/[a-zA-Zéèêëàâîïôùûç]{3,}/.test(t)) leakedText.push({ id: c.id, text: t });
          }
        }
      }
      const structCount = Object.keys(window.ParlezGrammarStructures || {}).length;
      return { count: s56.length, dupScenes, missingSvg, missingPhon, leakedText, structCount };
    });

    console.log('A1.3 S5–6 cards count:', audit.count, '| Total structures:', audit.structCount);
    assert.equal(audit.count, 42, 'Expected 42 A1.3 Séances 5–6 cards');
    assert.equal(audit.dupScenes.length, 0, 'Duplicate scenes: ' + JSON.stringify(audit.dupScenes));
    assert.equal(audit.missingSvg.length, 0, 'Missing SVGs: ' + JSON.stringify(audit.missingSvg));
    assert.equal(audit.missingPhon.length, 0, 'Missing phonetics: ' + JSON.stringify(audit.missingPhon));
    assert.equal(audit.leakedText.length, 0, 'Answer text leaked on vocab front SVGs: ' + JSON.stringify(audit.leakedText));
    assert.equal(audit.structCount, 29, 'Expected 29 grammar structures');
    console.log('✓ 42 cards, 42 unique SVGs, 0 text leaks, 100% phonetics, 29 structures verified');

    // 2. Verify Vocab Tab has A1.3 · Séances 5–6 deck and practice works
    await page.locator('.bottom-nav [data-view="vocab"]').click();
    await page.waitForTimeout(200);
    const deckBtn = page.locator('[data-start-deck="A1.3 · Séances 5–6"]').first();
    assert.equal(await deckBtn.count(), 1, 'A1.3 · Séances 5–6 deck must appear in Vocab tab');
    await deckBtn.click();
    await page.waitForTimeout(200);
    assert.equal(await page.locator('.answer').count(), 0, 'Answer hidden on front');
    await page.locator('[data-action="vocab-reveal"]').click();
    await page.waitForTimeout(200);
    assert.equal(await page.locator('.answer').count(), 1, 'Answer revealed on back');
    await page.locator('[data-action="exit-vocab-session"]').click();
    await page.waitForTimeout(150);
    console.log('✓ A1.3 · Séances 5–6 Vocab deck session verified');

    // 3. Verify all 4 new Grammar Structure modals open cleanly
    for (const sId of ['pronom_y', 'pronom_en', 'pronoms_toniques', 'sante_corps']) {
      await page.evaluate((id) => window.openGrammarStructureModal(id), sId);
      await page.waitForTimeout(200);
      assert.ok(await page.locator('.gflash-modal-dialog').isVisible(), `Modal must open for ${sId}`);
      const rows = await page.locator('.gflash-modal-dialog table tbody tr').count();
      assert.ok(rows >= 4, `Modal ${sId} should have >= 4 rows, got ${rows}`);
      await page.locator('.gflash-modal-dialog button:has-text("✕")').click();
      await page.waitForTimeout(150);
    }
    console.log('✓ All 4 new Grammar Structure modals verified');

    // 4. Verify new Sentence Builder topics & solving a Pronom EN vs Y showdown card
    await page.locator('.bottom-nav [data-view="grammar"]').click();
    await page.waitForTimeout(250);
    for (const topicId of ['pronom_y', 'pronom_en', 'en_vs_y', 'pronoms_toniques', 'sante_corps']) {
      await page.selectOption('#gflash-topic-select', topicId);
      await page.waitForTimeout(180);
      const txt = await page.locator('#grammar-flashcards-root').textContent();
      assert.ok(txt.includes('Step 1 of'), `Topic ${topicId} must show purposeful chain Step 1`);
    }
    // Solve Step 1 of pronom_y ("Oui, nous y allons chaque été.")
    await page.selectOption('#gflash-topic-select', 'pronom_y');
    await page.waitForTimeout(200);
    for (const w of ['Oui,', 'nous', 'y', 'allons', 'chaque', 'été']) {
      await page.locator(`button[data-gflash-select]:text-is("${w}")`).first().click();
      await page.waitForTimeout(30);
    }
    await page.locator('button[data-gflash-action="check-sentence"]').click();
    await page.waitForTimeout(200);
    const resTxt = await page.locator('#grammar-flashcards-root').textContent();
    assert.ok(resTxt.includes('Sentence Flawlessly Built') || resTxt.includes('Bravo'), 'Pronom Y challenge must evaluate as correct');
    console.log('✓ All 5 new Sentence Builder topics & interactive solve verified');

    // 5. Verify new Grammar Study Tables sections (pronom_y, pronom_en, sante)
    await page.locator('button[data-grammar-subview="study"]').click();
    await page.waitForTimeout(250);
    for (const [sec, id, snippet] of [
      ['pronom_y', '#gt-pronom-y', 'Vas-y'],
      ['pronom_en', '#gt-pronom-en', 'J’en ai marre'],
      ['sante', '#gt-sante', 'fait mal au genou']
    ]) {
      await page.locator(`button[data-gt-section="${sec}"]`).click();
      await page.waitForTimeout(180);
      assert.ok(await page.locator(id).isVisible(), `Study section ${sec} must be visible`);
      const html = await page.locator(id).innerHTML();
      assert.ok(html.includes(snippet), `Section ${sec} must include "${snippet}"`);
    }
    console.log('✓ All 3 new Grammar Study Tables sections verified');

    // 6. Responsive check (320, 375, 390, 430, 1280) with zero horizontal overflow
    await page.locator('button[data-gt-section="all"]').click();
    await page.waitForTimeout(150);
    for (const width of [320, 375, 390, 430, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(100);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      assert.equal(overflow, false, `Horizontal overflow at ${width}px`);
    }
    console.log('✓ Zero horizontal overflow verified across 320, 375, 390, 430, 1280 px');

    assert.equal(errors.length, 0, 'Console/page errors detected: ' + errors.join('; '));
    console.log('\n✅ ALL A1.3 SÉANCES 5–6 & DEVOIR EN/Y E2E TESTS PASSED 100%!');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => {
  console.error('❌ VERIFY A1.3 S5–6 FAILED:', err);
  process.exit(1);
});
