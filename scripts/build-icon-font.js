#!/usr/bin/env node

// Reduces the Remix Icon font and stylesheet to the icons the application uses.
// Run `npm run build:icons` after using a new `ri-*` class.

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const cssPath = 'public/assets/css/remixicon.css';
const fontPath = 'public/assets/fonts/remixicon.woff2';

function sourceFiles(directory) {
  return fs.readdirSync(path.join(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const relative = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) return entry.name === 'compiled' ? [] : sourceFiles(relative);
    return /\.(php|js|json)$/.test(entry.name) && !entry.name.endsWith('.min.js') ? [relative] : [];
  });
}

/** Every `ri-*` class named in the application sources. Class names must be written out in full. */
function usedIcons() {
  const icons = new Set();
  for (const file of ['app', 'public/assets/js', 'resources'].flatMap(sourceFiles)) {
    for (const [name] of fs.readFileSync(path.join(root, file), 'utf8').matchAll(/(?<![\w-])ri-[a-z0-9]+(?:-[a-z0-9]+)*/g)) icons.add(name);
  }
  return [...icons].sort();
}

async function build() {
  const subsetFont = require('subset-font');
  const source = path.join(root, 'node_modules/remixicon/fonts');
  const css = fs.readFileSync(path.join(source, 'remixicon.css'), 'utf8');
  const glyphs = new Map([...css.matchAll(/^\.(ri-[a-z0-9-]+):before \{ content: "\\([a-f0-9]+)"; \}$/gm)].map((m) => [m[1], m[2]]));
  const helpers = [...css.matchAll(/^\.ri-(?:lg|xl|xxs|xs|sm|fw|\d+x) \{.*\}$/gm)].map((m) => m[0]);
  const helperNames = new Set(helpers.map((rule) => rule.slice(1, rule.indexOf(' '))));
  const icons = usedIcons().filter((name) => !helperNames.has(name));
  const unknown = icons.filter((name) => !glyphs.has(name));
  if (unknown.length) throw new Error(`Remix Icon has no ${unknown.join(', ')}`);

  // Project stylesheets may also draw an icon directly through `content`.
  const known = new Set(glyphs.values());
  const direct = ['app.css', 'app-experience.css', 'ui.css'].flatMap((file) => [...fs.readFileSync(path.join(root, 'public/assets/css', file), 'utf8')
    .matchAll(/content: "\\([a-f0-9]{4})"/g)].map((m) => m[1])).filter((code) => known.has(code));
  const codes = new Set([...icons.map((name) => glyphs.get(name)), ...direct]);
  const text = [...codes].map((code) => String.fromCodePoint(parseInt(code, 16))).join('');
  const font = await subsetFont(fs.readFileSync(path.join(source, 'remixicon.woff2')), text, { targetFormat: 'woff2' });
  // A browser that kept the font of an older version would show gaps for new icons.
  const fontVersion = crypto.createHash('sha256').update(font).digest('hex').slice(0, 8);

  const banner = css.slice(0, css.indexOf('*/') + 2);
  const output = `${banner}
/* Reduced to the icons in use by scripts/build-icon-font.js. Do not edit. */
@font-face {
  font-family: "remixicon";
  src: url("../fonts/remixicon.woff2?v=${fontVersion}") format("woff2");
  font-display: swap;
}

[class^="ri-"], [class*=" ri-"] {
  font-family: 'remixicon' !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

${helpers.join('\n')}

${icons.map((name) => `.${name}:before { content: "\\${glyphs.get(name)}"; }`).join('\n')}
`;
  fs.writeFileSync(path.join(root, cssPath), output);
  fs.writeFileSync(path.join(root, fontPath), font);

  const manifestPath = path.join(__dirname, 'vendor-assets.json');
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  for (const file of [cssPath, fontPath]) {
    const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex');
    manifest = manifest.replace(new RegExp(`("${file}": ")[a-f0-9]{64}`), `$1${hash}`);
  }
  fs.writeFileSync(manifestPath, manifest);
  process.stdout.write(`Icon font: ${icons.length} of ${glyphs.size} icons, ${font.length} bytes.\n`);
}

module.exports = { usedIcons, cssPath };
if (require.main === module) build().catch((error) => { process.stderr.write(`${error.message}\n`); process.exit(1); });
