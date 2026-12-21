import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const server = spawn('python3', ['-m','http.server','8765','--bind','127.0.0.1'], {stdio:'ignore'});
const base = 'http://127.0.0.1:8765';
const routes = ['/', '/coast/', '/sea/', '/river/', '/lake/', '/legal/', '/account-deletion/', '/privacy.html', '/termini.html', '/support.html', '/faq.html', '/abbonamenti.html'];
const errors = [];
let browser;
try {
  for (let i=0; i<30; i++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  await mkdir('screenshots', {recursive:true});
  browser = await chromium.launch({headless:true});
  for (const [label, viewport] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
    const context = await browser.newContext({viewport, reducedMotion:'reduce'});
    for (const route of routes) {
      const page = await context.newPage();
      page.on('pageerror', e => errors.push(label+' '+route+' JS: '+e.message));
      page.on('response', r => {if(r.url().startsWith(base) && r.status()>=400) errors.push(label+' '+route+' HTTP '+r.status()+': '+r.url());});
      const response = await page.goto(base+route, {waitUntil:'domcontentloaded'});
      if (!response?.ok()) errors.push(label+' '+route+' navigation failed');
      await page.locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
      await page.waitForLoadState('load');
      const metrics = await page.evaluate(()=>({
        width:document.documentElement.clientWidth,
        scrollWidth:document.documentElement.scrollWidth,
        broken:[...document.images].filter(img=>!img.complete || !img.naturalWidth).map(img=>img.getAttribute('src'))
      }));
      if (metrics.scrollWidth > metrics.width+2) errors.push(label+' '+route+' horizontal overflow: '+metrics.scrollWidth);
      if (metrics.broken.length) errors.push(label+' '+route+' broken images: '+metrics.broken.join(', '));
      const filename = route==='/'?'home':route.replace(/^\/|\/$/g,'').replace(/[^a-z0-9-]/gi,'-');
      await page.screenshot({path:'screenshots/'+label+'-'+filename+'.png',fullPage:true,animations:'disabled'});
      if(route==='/'){
        const email=page.locator('#newsletter-email');
        await email.fill('test@example.com');
        assert.equal(await page.locator('.p-newsform').evaluate(form=>form.checkValidity()),false);
        await page.locator('[name=newsletter_consent]').check();
        assert.equal(await page.locator('.p-newsform').evaluate(form=>form.checkValidity()),true);
      }
      if(route==='/faq.html'){
        const first=page.locator('.faq-question').first();
        await first.click();
        assert.equal(await first.evaluate(el=>el.parentElement.classList.contains('open')),true);
      }
      await page.close();
    }
    await context.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Browser checks passed: 24 page/viewport combinations.');
} finally {
  await browser?.close();
  server.kill();
}
