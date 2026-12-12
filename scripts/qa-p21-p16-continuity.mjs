import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/Users/wendylin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';

const base = process.env.WEM_QA_BASE || 'https://www.weglobalmarketing.com';
const share = process.env.WEM_QA_SHARE || '';
const out = process.env.WEM_QA_OUT || '/tmp/wem-p21-p16-qa';
const staticMode = process.env.WEM_QA_STATIC === '1';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
if (share) {
  const page = await browser.newPage();
  await page.goto(share, { waitUntil: 'networkidle' });
  await page.close();
}

const routes = [
  ['/blog/us-audience-creator-casting', 'p21-en'],
  ['/blog/us-audience-creator-casting?lang=zh', 'p21-zh'],
  ['/ko/blog/us-audience-creator-casting', 'p21-ko'],
  ['/blog/tiktok-cross-channel-measurement', 'p16-en'],
  ['/blog/tiktok-cross-channel-measurement?lang=zh', 'p16-zh'],
  ['/ko/blog/tiktok-cross-channel-measurement', 'p16-ko'],
];
const viewports = [
  ['desktop', { width: 1440, height: 1000 }],
  ['mobile', { width: 390, height: 844 }],
];
const results = [];
const href = (route) => {
  if (!staticMode) return base + route;
  const [pathname, query = ''] = route.split('?');
  const mapped = pathname === '/blog' ? '/blog.html' : pathname === '/ko/blog' ? '/ko/blog.html' : pathname + '.html';
  return base + mapped + (query ? `?${query}` : '');
};

for (const [viewportName, viewport] of viewports) {
  const context = await browser.newContext({ viewport });
  for (const [route, name] of routes) {
    const page = await context.newPage();
    const response = await page.goto(href(route), { waitUntil: 'networkidle' });
    const record = await page.evaluate(() => {
      const visibleArticle = [...document.querySelectorAll('article.article')].find((el) => getComputedStyle(el).display !== 'none');
      const images = [...(visibleArticle?.querySelectorAll('img') || [])].map((img) => ({ src: img.getAttribute('src'), width: img.naturalWidth, complete: img.complete }));
      return {
        title: document.title,
        lang: document.documentElement.lang,
        canonical: document.querySelector('link[rel=canonical]')?.href || '',
        h1: visibleArticle?.querySelector('h1')?.textContent?.trim() || '',
        undefinedHeadings: [...document.querySelectorAll('h2')].filter((el) => el.textContent.trim() === 'undefined').length,
        faqCount: visibleArticle?.querySelectorAll('section h3').length || 0,
        ctaVisible: !![...document.querySelectorAll('.cta')].find((el) => getComputedStyle(el).display !== 'none'),
        footerVisible: !![...document.querySelectorAll('footer')].find((el) => getComputedStyle(el).display !== 'none'),
        images,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    const screenshot = path.join(out, `${name}-${viewportName}.png`);
    await page.screenshot({ path: screenshot, fullPage: true });
    results.push({ route, name, viewport: viewportName, status: response?.status(), screenshot, ...record });
    await page.close();
  }
  await context.close();
}

const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
for (const route of ['/blog', '/ko/blog']) {
  const page = await context.newPage();
  const response = await page.goto(href(route), { waitUntil: 'networkidle' });
  const viewAll = page.getByText(/View all .* articles/i);
  if (route === '/blog' && await viewAll.count()) await viewAll.first().click();
  const text = await page.locator('body').innerText();
  results.push({ route, status: response?.status(), hasP21: /Creator Casting|创作者选角|크리에이터 캐스팅/.test(text), hasP16: /Off-Platform|站外|오프라인/.test(text) });
  await page.close();
}
await context.close();
await browser.close();

const failed = results.filter((r) => r.status !== 200 || r.undefinedHeadings || r.overflow || r.images?.some((img) => !img.complete || img.width === 0) || (r.route === '/blog' || r.route === '/ko/blog') && (!r.hasP21 || !r.hasP16));
const report = { base, generatedAt: new Date().toISOString(), status: failed.length ? 'failed' : 'passed', failed, results };
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exitCode = failed.length ? 1 : 0;
