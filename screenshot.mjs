import puppeteer from 'puppeteer'

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })

page.on('pageerror', err => console.error('ERR:', err.message))

await page.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 30000 })
await page.waitForSelector('.hero-title', { timeout: 15000 }).catch(() => {})
await new Promise(r => setTimeout(r, 3000))

const base = 'C:/Users/Kevin/Pictures/Screenshots/'
const totalH = await page.evaluate(() => document.body.scrollHeight)
console.log(`Page height: ${totalH}px`)

const wait = ms => new Promise(r => setTimeout(r, ms))
const shot = async (file, pct) => {
  const y = Math.round(totalH * pct)
  await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)
  await wait(1800)
  await page.screenshot({ path: base + file })
  console.log(`${file} @ ${Math.round(pct*100)}%`)
}

// Hero
await page.screenshot({ path: base + 'v4-01-hero.png' }); console.log('hero')
// Stats section (after marquee)
await shot('v4-02-stats.png',         0.025)
// Impact - moment 1 (peak of first stat)
await shot('v4-03-impact-99.png',     0.08)
// Impact - moment 2
await shot('v4-04-impact-86k.png',    0.135)
// Impact - moment 3
await shot('v4-05-impact-2ms.png',    0.185)
// Impact - moment 4
await shot('v4-06-impact-30pct.png',  0.235)
// Gallery (product mockups)
await shot('v4-07-gallery.png',       0.30)
// StickyShowcase slide 1
await shot('v4-08-showcase1.png',     0.38)
// StickyShowcase slide 3
await shot('v4-09-showcase2.png',     0.46)
// UseCases - entering
await shot('v4-10-usecases1.png',     0.54)
// UseCases - scrolled right
await shot('v4-11-usecases2.png',     0.60)
// Integrations
await shot('v4-12-integrations.png',  0.68)
// Features
await shot('v4-13-features.png',      0.74)
// Live Feed
await shot('v4-14-livefeed.png',      0.80)
// Testimonials
await shot('v4-15-testimonials.png',  0.86)
// Process
await shot('v4-16-process.png',       0.91)
// CTA + Footer
await shot('v4-17-cta.png',           0.96)

await browser.close()
console.log('done')
