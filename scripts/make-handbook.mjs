// 重新生成《知识库启动清单》PDF。
// 用法：node scripts/make-handbook.mjs
// 需要本机已安装 Microsoft Edge（或通过 BROWSER_PATH 指定 Chromium 内核浏览器）。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const html = path.join(root, 'scripts', 'handbook.html')
const output = path.join(root, 'docs', 'public', 'files', 'knowledge-base-checklist.pdf')

const browserCandidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
].filter(Boolean)

const executablePath = browserCandidates.find((candidate) => fs.existsSync(candidate))
if (!executablePath) {
  throw new Error('未找到 Edge 或 Chrome，请设置 BROWSER_PATH 后重试。')
}

const browser = await chromium.launch({ executablePath, headless: true })
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(html).href, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({
    path: output,
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false
  })
  console.log(`已生成 ${path.relative(root, output)}（${fs.statSync(output).size} 字节）`)
} finally {
  await browser.close()
}
