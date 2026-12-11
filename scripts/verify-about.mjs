import { chromium } from '@playwright/test';
const browser = await chromium.launch();
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 await page.goto('http://127.0.0.1:5173');
 await page.locator('#about').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>{const v=document.querySelector('.about-video');return v && v.readyState>=2 && !v.paused && v.currentTime>0;});
 console.log(await page.locator('.about-video').evaluate(v=>({duration:v.duration,width:v.videoWidth,height:v.videoHeight,muted:v.muted,loop:v.loop,controls:v.controls,source:v.currentSrc})));
 await page.locator('.about-video').evaluate(v=>{v.currentTime=v.duration-.3;});
 await page.waitForFunction(()=>{const v=document.querySelector('.about-video');return v.currentTime<2&&!v.paused;});
 await page.locator('#contact').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.about-video').paused);
 console.log(await page.locator('#contact .contact-links a').evaluateAll(links=>links.map(a=>({name:a.getAttribute('aria-label'),href:a.getAttribute('href'),text:a.textContent}))));
 await page.waitForTimeout(1000);
 await page.locator('#contact').screenshot({path:'test-results/contact-icons.png'});
 console.log('Native About autoplay, mute, loop and off-screen pause verified.');
} finally {await browser.close();}
