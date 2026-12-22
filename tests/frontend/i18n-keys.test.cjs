const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const messages = JSON.parse(fs.readFileSync('public/assets/i18n/en.json', 'utf8'));
const files = [
    ...fs.readdirSync('app/Views').filter((name) => name.endsWith('.php')).map((name) => path.join('app/Views', name)),
    ...['public/assets/js', 'public/assets/js/components', 'public/assets/js/profile'].flatMap((directory) => fs.readdirSync(directory)
        .filter((name) => name.endsWith('.js') && !/\.(min|prod)\.js$/.test(name)).map((name) => path.join(directory, name))),
];

test('every translation key used by the interface exists', () => {
    const missing = [];
    for (const file of files) {
        const source = fs.readFileSync(file, 'utf8');
        for (const [, key] of source.matchAll(/(?<![\w$])t\(\s*'([a-z0-9_]+)'/g)) {
            // A trailing underscore marks a prefix completed at runtime.
            if (!key.endsWith('_') && !(key in messages)) missing.push(`${file}: ${key}`);
        }
    }
    assert.deepEqual(missing, []);
});
