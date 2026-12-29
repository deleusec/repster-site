// Renders the still image of each 3D scene from the site's own code, plus the share image.
// Usage: npm run posters [name...]
import { writeFileSync } from 'node:fs';
import { dev } from 'astro';
import { chromium } from 'playwright-core';

const SHOTS = { 'plate-wide': ['plate', 2160, 1440], 'plate-tall': ['plate', 1170, 1170], icon: ['icon', 1600, 1280] };
const PHONES = { 'phone-wide': ['phone', 2880, 1800], 'phone-tall': ['phone', 1170, 1650] };
const LANGUAGES = { en: '/', fr: '/fr' };
const only = process.argv.slice(2), wanted = (n) => !only.length || only.includes(n);

const server = await dev({ logLevel: 'error', server: { port: 4399 } });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--use-angle=gl-egl', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  page.on('pageerror', (e) => console.error(e.message));
  const open = (path) => page.goto(`http://localhost:${server.address.port}${path}`, { waitUntil: 'networkidle' });
  const images = [];
  const render = async (name, shot, folder = '') => {
    if (!wanted(name)) return;
    const url = await page.evaluate(async (a) => (await import('/src/scripts/scene/index.ts')).still(...a), shot);
    images.push([folder + name, Buffer.from(url.split(',')[1], 'base64')]);
  };
  // the phone shows the app in the language of the page
  for (const [lang, path] of Object.entries(LANGUAGES)) {
    await open(path);
    for (const [name, shot] of Object.entries(PHONES)) await render(name, shot, `${lang}/`);
  }
  for (const [name, shot] of Object.entries(SHOTS)) await render(name, shot);
  // written at the end: a changed asset makes the dev server reload the page
  for (const [name, data] of images) { writeFileSync(`src/assets/images/${name}.jpg`, data); console.log(name); }
  if (images.length) await page.waitForTimeout(2000); // let that reload pass before the screenshots
  if (wanted('share')) for (const [lang, path] of Object.entries(LANGUAGES)) {
    await open(path);
    await page.screenshot({ path: `public/share-${lang}.jpg`, type: 'jpeg', quality: 88 });
    console.log(`share-${lang}`);
  }
} finally {
  await browser.close();
  await server.stop();
}
