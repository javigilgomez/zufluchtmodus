import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://127.0.0.1:4321';
const OUT = '/workspace/zufluchtmodus/qa-desktop';
fs.mkdirSync(OUT, { recursive: true });

const homeWidths = [1440, 1280, 1024, 768, 390, 360];
const otherPages = [
  { path: '/vorsorge/', slug: 'vorsorge' },
  { path: '/notfall/', slug: 'notfall' },
  { path: '/rechner/notvorrat-rechner/', slug: 'rechner-notvorrat' },
  { path: '/vorsorge/wasser/prepper/', slug: 'vorsorge-wasser-prepper' },
];

const auditSrc = () => {
  const overflowAudit = () => {
    const vw = document.documentElement.clientWidth;
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1.5 || r.left < -1.5) {
        const style = getComputedStyle(el);
        if (style.position === 'fixed' || style.position === 'sticky') {
          if (r.right <= vw + 8 && r.left >= -8) continue;
        }
        offenders.push({
          tag: el.tagName.toLowerCase(),
          class: (el.className && String(el.className).slice(0, 120)) || '',
          id: el.id || '',
          left: Math.round(r.left),
          right: Math.round(r.right),
          w: Math.round(r.width),
          text: (el.innerText || '').trim().slice(0, 80),
        });
        if (offenders.length >= 25) break;
      }
    }
    return {
      clientWidth: vw,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      scrollOverflow: document.documentElement.scrollWidth > vw + 1,
      bodyOverflow: document.body.scrollWidth > vw + 1,
      offenders,
    };
  };

  const pillars = document.querySelector('.pillars');
  const kids = pillars ? [...pillars.children].map((el) => ({
    tag: el.tagName.toLowerCase(),
    class: String(el.className),
    href: el.getAttribute('href') || '',
    childCount: el.children.length,
  })) : [];
  const cards = [...document.querySelectorAll('.pillars > a.path')];
  const heights = cards.map((c) => Math.round(c.getBoundingClientRect().height));
  const tops = cards.map((c) => Math.round(c.getBoundingClientRect().top));
  const prep = document.querySelector('.path--prep');
  const badges = prep ? [...prep.querySelectorAll('.badge')].map((b) => {
    const rects = [...b.getClientRects()];
    return {
      text: b.textContent.trim(),
      tag: b.tagName.toLowerCase(),
      href: b.getAttribute('href'),
      lines: rects.length,
      width: Math.round(b.getBoundingClientRect().width),
      height: Math.round(b.getBoundingClientRect().height),
      nowrap: getComputedStyle(b).whiteSpace,
      insideCard: !!(prep && prep.contains(b)),
    };
  }) : [];
  const nestedAnchors = prep ? [...prep.querySelectorAll('a')].map((a) => a.href) : [];
  const header = document.querySelector('header.site');
  const hr = header ? header.getBoundingClientRect() : null;
  const pr = pillars ? pillars.getBoundingClientRect() : null;
  const lis = prep ? [...prep.querySelectorAll('li')].map((li) => ({
    text: li.innerText.replace(/\s+/g, ' ').trim(),
    listStyle: getComputedStyle(li).listStyleType,
    inPath: !!li.closest('.path'),
  })) : [];
  return {
    pillarChildCount: kids.length,
    pillarChildren: kids,
    cardCount: cards.length,
    cardHeights: heights,
    cardTops: tops,
    equalHeight: heights.length === 3 && Math.max(...heights) - Math.min(...heights) <= 1,
    alignedTops: tops.length <= 1 || Math.max(...tops) - Math.min(...tops) <= 1,
    badges,
    nestedAnchorsInsidePrepCard: nestedAnchors,
    lis,
    headerBottom: hr ? Math.round(hr.bottom) : null,
    pillarsTop: pr ? Math.round(pr.top) : null,
    cardsOverlapHeader: !!(hr && pr && pr.top < hr.bottom - 2 && pr.bottom > hr.top),
    overflow: overflowAudit(),
  };
};

const overflowOnly = () => {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > vw + 1.5 || r.left < -1.5) {
      const style = getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'sticky') {
        if (r.right <= vw + 8 && r.left >= -8) continue;
      }
      offenders.push({
        tag: el.tagName.toLowerCase(),
        class: (el.className && String(el.className).slice(0, 120)) || '',
        id: el.id || '',
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
        text: (el.innerText || '').trim().slice(0, 80),
      });
      if (offenders.length >= 25) break;
    }
  }
  return {
    clientWidth: vw,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    scrollOverflow: document.documentElement.scrollWidth > vw + 1,
    bodyOverflow: document.body.scrollWidth > vw + 1,
    offenders,
  };
};

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const report = { home: {}, pages: {} };

async function newCtx(opts) {
  const ctx = await browser.newContext({ locale: 'de-DE', colorScheme: 'light', ...opts });
  await ctx.addInitScript(() => {
    try { localStorage.setItem('zm-consent-v1', JSON.stringify({ v: 1, analytics: false, ads: false, ts: Date.now() })); } catch {}
  });
  return ctx;
}

async function settle(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); })));
  });
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => { const c = document.querySelector('.cookie'); if (c) c.style.display = 'none'; });
}

for (const width of homeWidths) {
  const isMobile = width <= 430;
  const height = width <= 430 ? 844 : 900;
  const ctx = await newCtx({
    viewport: { width, height },
    deviceScaleFactor: isMobile ? 2 : 1,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await settle(page);
  const audit = await page.evaluate(auditSrc);
  const file = path.join(OUT, `home-${width}.png`);
  await page.screenshot({ path: file, fullPage: true });
  const crop = path.join(OUT, `home-pillars-${width}.png`);
  if (await page.locator('.pillars').count()) {
    await page.locator('.pillars').screenshot({ path: crop });
  }
  report.home[width] = { file, crop, ...audit };
  console.log('HOME', width, 'children', audit.pillarChildCount, 'heights', audit.cardHeights.join('/'), 'eq', audit.equalHeight, 'align', audit.alignedTops, 'overflow', audit.overflow.scrollOverflow, 'badges', audit.badges.map(b => `${b.text}:${b.lines}l/${b.nowrap}`).join(', '), 'overlapHdr', audit.cardsOverlapHeader);
  await ctx.close();
}

for (const p of otherPages) {
  const ctx = await newCtx({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
  await settle(page);
  const audit = await page.evaluate(overflowOnly);
  const badges = await page.evaluate(() => [...document.querySelectorAll('.badge')].map((b) => ({
    text: b.textContent.trim().replace(/\s+/g, ' '),
    lines: b.getClientRects().length,
    nowrap: getComputedStyle(b).whiteSpace,
  })));
  const file = path.join(OUT, `${p.slug}-1280.png`);
  await page.screenshot({ path: file, fullPage: true });
  report.pages[p.slug] = { file, path: p.path, overflow: audit, badges };
  const wrapping = badges.filter(b => b.lines > 1);
  console.log('PAGE', p.slug, 'overflow', audit.scrollOverflow, 'offenders', audit.offenders.length, 'badgeWrap', wrapping.length, wrapping.map(b => b.text).join('|'));
  await ctx.close();
}

fs.writeFileSync(path.join(OUT, 'audit.json'), JSON.stringify(report, null, 2));
console.log('WROTE', path.join(OUT, 'audit.json'));
await browser.close();
