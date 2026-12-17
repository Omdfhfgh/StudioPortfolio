import { chromium } from '@playwright/test';
const base='http://127.0.0.1:3100';
const b = await chromium.launch();
for (const [theme, cookie] of [['dark', null], ['light', 'light']]) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => sessionStorage.setItem('studio-intro-seen','1'));
  if (cookie) await ctx.addCookies([{ name: 'kodar-theme', value: cookie, url: base }]);
  const p = await ctx.newPage();
  await p.goto(base+'/ar', { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `/downloads/shots/kodar-home-ar-${theme}.png`, fullPage: true });
  console.log(theme, 'ok');
  await ctx.close();
}
await b.close();
