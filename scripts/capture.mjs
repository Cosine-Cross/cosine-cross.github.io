// 本地预览截图：node scripts/capture.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'artifacts', 'screens')
fs.mkdirSync(out, { recursive: true })
const base = process.env.SITE_URL || 'http://127.0.0.1:4173'
const candidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean)
const executablePath = candidates.find((candidate) => fs.existsSync(candidate))
const browser = await chromium.launch({ executablePath, headless: true })
const issues = []

async function capture(name, url, viewport, options = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('pageerror', (err) => issues.push(`${name} pageerror: ${err.message}`))
  page.on('console', (msg) => { if (msg.type() === 'error') issues.push(`${name} console: ${msg.text()}`) })
  const response = await page.goto(base + url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
  if (options.full !== false) {
    await page.screenshot({ path: path.join(out, `${name}-full.png`), fullPage: true })
  }
  await page.screenshot({ path: path.join(out, `${name}-fold.png`), fullPage: false })
  const metrics = await page.evaluate(() => ({
    title: document.title,
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
    h1: document.querySelector('h1')?.innerText?.replace(/\s+/g, ' ').trim(),
    font: getComputedStyle(document.body).fontFamily
  }))
  console.log(name, response?.status(), JSON.stringify(metrics))
  if (metrics.scrollWidth > metrics.width + 1) issues.push(`${name}: horizontal overflow ${metrics.scrollWidth} > ${metrics.width}`)
  await context.close()
}

await capture('home', '/', { width: 1440, height: 1000 })
await capture('notes', '/notes/', { width: 1440, height: 1000 })
await capture('files', '/files/', { width: 1440, height: 1000 })
await capture('article', '/notes/notes-workflow', { width: 1440, height: 1000 })
await capture('about', '/about', { width: 1440, height: 1000 })
await capture('mobile-home', '/', { width: 390, height: 844 })
await capture('mobile-files', '/files/', { width: 390, height: 844 })
await capture('mobile-article', '/notes/notes-workflow', { width: 390, height: 844 })
await browser.close()
if (issues.length) {
  console.log('\nISSUES:\n' + issues.join('\n'))
  process.exitCode = 1
} else {
  console.log('\nNo console errors, page errors, or horizontal overflow detected.')
}
