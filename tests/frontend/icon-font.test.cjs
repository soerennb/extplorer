const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { usedIcons, cssPath } = require('../../scripts/build-icon-font.js');

test('the reduced icon font contains every icon the application uses', () => {
  const css = fs.readFileSync(path.resolve(__dirname, '../..', cssPath), 'utf8');
  const missing = usedIcons().filter((name) => !css.includes(`.${name}:before {`) && !css.includes(`.${name} {`));
  assert.deepEqual(missing, [], 'run `npm run build:icons`');
});
