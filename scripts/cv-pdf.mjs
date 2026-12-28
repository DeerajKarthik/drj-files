/**
 * Print the built /cv page to public/SK-Deeraj-CV.pdf with a local Chrome.
 * Run `npm run cv` after editing src/data/cv.ts or publications.ts, then commit the PDF.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const candidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];
const chrome = candidates.find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH to its location.');

const port = 4387;
const server = spawn(process.execPath, ['node_modules/astro/astro.js', 'preview', '--port', String(port)], { stdio: 'ignore' });
const url = `http://localhost:${port}/cv/`;

try {
  for (let i = 0; ; i++) {
    const up = await fetch(url).then((r) => r.ok, () => false);
    if (up) break;
    if (i > 50) throw new Error('The preview server did not start.');
    await new Promise((r) => setTimeout(r, 200));
  }
  execFileSync(
    chrome,
    ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=4000', '--print-to-pdf=public/SK-Deeraj-CV.pdf', url],
    { stdio: 'ignore' },
  );
  console.log('Wrote public/SK-Deeraj-CV.pdf');
} finally {
  server.kill();
}
