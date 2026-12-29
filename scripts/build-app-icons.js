/** Draws the PNG icons of the installed web app from favicon.svg. Run `npm run build:app-icons` after changing the logo. */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');

const root = path.resolve(__dirname, '..');
/** Systems cut maskable icons to their own shape: everything important stays in the inner 80 %. */
const ICONS = [
    { file: 'app-192.png', size: 192, logo: 1 },
    { file: 'app-512.png', size: 512, logo: 1 },
    { file: 'app-maskable-512.png', size: 512, logo: 0.8, background: '#ffffff' },
    { file: 'apple-touch-icon.png', size: 180, logo: 0.95, background: '#ffffff' }
];

(async () => {
    const logo = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(root, 'public/favicon.svg')).toString('base64');
    const browser = await chromium.launch();
    try {
        for (const { file, size, logo: scale, background = 'transparent' } of ICONS) {
            const page = await browser.newPage({ viewport: { width: size, height: size } });
            await page.setContent(`<style>body{margin:0;height:100vh;display:grid;place-items:center;background:${background}}img{width:${scale * 100}%;height:${scale * 100}%}</style><img src="${logo}">`);
            await page.locator('img').evaluate((image) => image.decode());
            await page.screenshot({ path: path.join(root, 'public/assets/icons', file), omitBackground: true });
            await page.close();
        }
    } finally { await browser.close(); }
})();
