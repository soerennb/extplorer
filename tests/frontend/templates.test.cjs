const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { compile } = require('@vue/compiler-dom');

const js = 'public/assets/js/';
/** Names a template reads from its component; a name that is missing there ends the whole view. */
const usedNames = (template) => {
    const { code } = compile(template, { mode: 'module', prefixIdentifiers: true });
    return [...new Set([...code.matchAll(/_ctx\.([A-Za-z_]\w*)/g)].map(([, name]) => name))];
};
const lastReturn = (source) => {
    const start = [...source.matchAll(/^ *return \{/gm)].pop().index;
    return source.slice(start, source.indexOf('};', start));
};
const words = (source) => new Set(source.replace(/\/\/.*$/gm, '').match(/[A-Za-z_]\w*/g));
const missing = (template, source) => {
    const provided = words(source);
    return usedNames(template).filter((name) => !provided.has(name));
};

for (const file of fs.readdirSync(js + 'components')) {
    test(`${file} provides every name its template uses`, () => {
        const source = fs.readFileSync(js + 'components/' + file, 'utf8');
        const start = source.indexOf('template: `') + 'template: `'.length;
        const end = source.slice(start).search(/(?<!\\)`/) + start;
        const code = source.slice(0, start) + source.slice(end);
        const properties = code.match(/props: (\{[\s\S]*?\}|\[[^\]]*\]),\n/)?.[1] || '';
        const provided = /\bsetup\(/.test(code) ? properties + lastReturn(code)
            : code + (code.includes('mixins: [AdminShared]') ? fs.readFileSync(js + 'admin-shared.js', 'utf8') : '');
        assert.deepEqual(missing(source.slice(start, end), provided), []);
    });
}

for (const [script, view] of [['app.js', 'app_template.php'], ['shared.js', 'shared_template.php']]) {
    test(`${script} provides every name ${view} uses`, () => {
        const template = fs.readFileSync('app/Views/' + view, 'utf8').replace(/<\?(php|=)[\s\S]*?\?>/g, '');
        assert.deepEqual(missing(template, lastReturn(fs.readFileSync(js + script, 'utf8'))), []);
    });
}
