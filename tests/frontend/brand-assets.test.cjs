const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { OUTPUTS } = require('../../scripts/build-brand-assets.js');

const root = path.resolve(__dirname, '../..');

test('generated brand assets are up to date with scripts/build-brand-assets.js', () => {
    for (const [relative, build] of Object.entries(OUTPUTS)) {
        const file = path.join(root, relative);
        assert.ok(fs.existsSync(file), `${relative} is missing; run npm run build:brand`);
        assert.equal(fs.readFileSync(file, 'utf8'), build(), `${relative} is stale; run npm run build:brand`);
    }
});

test('animated logos keep a reduced-motion path and need no external resources', () => {
    for (const relative of Object.keys(OUTPUTS).filter((name) => name.endsWith('.svg'))) {
        const svg = fs.readFileSync(path.join(root, relative), 'utf8');
        assert.match(svg, /prefers-reduced-motion: reduce/, relative);
        assert.doesNotMatch(svg, /<script|href="http|@import/i, relative);
    }
    const css = fs.readFileSync(path.join(root, 'public/assets/css/brand-logo.css'), 'utf8');
    assert.match(css, /prefers-reduced-motion: reduce/);
});

test('inline logo partial uses no inline style or event handler attributes (CSP)', () => {
    const partial = fs.readFileSync(path.join(root, 'app/Views/partials/brand_logo.php'), 'utf8');
    assert.doesNotMatch(partial, /\sstyle=|<style|\son[a-z]+=/i);
});
