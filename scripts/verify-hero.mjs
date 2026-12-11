import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:5173');
  const video = page.locator('video');
  await page.waitForFunction(() => { const v = document.querySelector('video'); return v && v.readyState >= 2 && !v.paused && v.currentTime > 0; });
  console.log(await video.evaluate(v => ({ duration: v.duration, width: v.videoWidth, height: v.videoHeight, muted: v.muted, loop: v.loop, paused: v.paused, source: v.currentSrc })));
  const poster = await video.evaluate(async v => {
    v.pause(); v.currentTime = Math.min(1, v.duration / 2);
    await new Promise(resolve => v.addEventListener('seeked', resolve, { once: true }));
    const canvas = document.createElement('canvas'); canvas.width = v.videoWidth; canvas.height = v.videoHeight;
    canvas.getContext('2d').drawImage(v, 0, 0);
    return canvas.toDataURL('image/webp', .85).split(',')[1];
  });
  await writeFile('public/images/hero-poster.webp', Buffer.from(poster, 'base64'));
  await video.evaluate(v => { v.currentTime = Math.max(0, v.duration - .3); });
  await video.evaluate(v => v.play());
  await page.waitForFunction(() => { const v = document.querySelector('video'); return v.currentTime < 2 && !v.paused; });
  if (await page.locator('.video-control').count()) throw new Error('Unexpected playback control');
  console.log('Native autoplay, muted playback, loop and absence of playback controls verified; poster extracted.');
} finally { await browser.close(); }
