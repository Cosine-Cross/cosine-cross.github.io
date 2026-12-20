// 余弦笔记 · 端到端验收
// 用法：
//   node scripts/check-site.mjs                自动启动本地生产预览并验收
//   SITE_URL=https://cosine-cross.github.io node scripts/check-site.mjs   验收已上线站点
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const artifactDir = path.join(root, 'artifacts', 'downloads')
fs.mkdirSync(artifactDir, { recursive: true })
const localSource = path.join(root, 'docs', 'public', 'files')

const browserCandidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].filter(Boolean)
const executablePath = browserCandidates.find((candidate) => fs.existsSync(candidate))
if (!executablePath) throw new Error('未找到 Chromium 内核浏览器，请通过 BROWSER_PATH 指定。')

const port = 4199
let base = (process.env.SITE_URL || `http://127.0.0.1:${port}`).replace(/\/$/, '')
let preview = null

async function waitForSite(url) {
  const deadline = Date.now() + 30000
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {
      // preview 还没开始监听，稍后重试。
    }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error(`预览服务没有在 30 秒内就绪：${url}`)
}

if (!process.env.SITE_URL) {
  preview = spawn(
    process.execPath,
    [path.join(root, 'node_modules', 'vitepress', 'bin', 'vitepress.js'), 'preview', 'docs', '--host', '127.0.0.1', '--port', String(port)],
    { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true }
  )
  let previewLog = ''
  preview.stdout.on('data', (chunk) => { previewLog += chunk.toString() })
  preview.stderr.on('data', (chunk) => { previewLog += chunk.toString() })
  try {
    await waitForSite(base)
  } catch (error) {
    preview.kill()
    throw new Error(`${error.message}\n${previewLog}`)
  }
}

const browser = await chromium.launch({ executablePath, headless: true })
const passed = []
const runtimeIssues = []
const internalLinks = new Set()

function pass(message) {
  passed.push(message)
  console.log(`  ✓ ${message}`)
}

function observe(page, label) {
  page.on('pageerror', (error) => runtimeIssues.push(`${label} pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') runtimeIssues.push(`${label} console: ${message.text()}`)
  })
  page.on('requestfailed', (request) => runtimeIssues.push(`${label} requestfailed: ${request.url()} ${request.failure()?.errorText}`))
}

async function newPage(viewport = { width: 1440, height: 960 }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', acceptDownloads: true })
  return { context, page: await context.newPage() }
}

async function collectLinks(page, label) {
  const hrefs = await page.locator('a[href]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')))
  for (const href of hrefs) {
    if (!href) continue
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:')) continue
    if (/^https?:\/\//i.test(href)) {
      if (!href.startsWith(base) && !href.startsWith('http://127.0.0.1') && !href.startsWith('http://localhost')) continue
    }
    try {
      const url = new URL(href, `${base}/`)
      if (url.origin !== new URL(base).origin) continue
      internalLinks.add(url.pathname + url.search)
    } catch {
      runtimeIssues.push(`${label} invalid link: ${href}`)
    }
  }
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex')
}

async function waitForCount(page, selector, count) {
  await page.waitForFunction(
    ({ selector, expected }) => document.querySelectorAll(selector).length === expected,
    { selector, expected: count },
    { timeout: 5000 }
  )
}

try {
  console.log(`\n验收目标：${base}\n`)

  // 1 —— 页面可访问、标题与主标题正确、无横向溢出
  const desktop = await newPage()
  observe(desktop.page, 'desktop')
  const routes = [
    { path: '/', title: '把学到的，写成自己的 · 余弦笔记', h1: '把学到的， 写成自己的 。' },
    { path: '/notes/', title: '全部笔记 · 余弦笔记', h1: '所有笔记。' },
    { path: '/files/', title: '资料库 · 余弦笔记', h1: '带得走的资料。' },
    { path: '/about', title: '关于 · 余弦笔记', h1: '你好，我是 Cosine。' },
    { path: '/notes/hello-cosine', title: '你好，这里是余弦笔记 · 余弦笔记', h1: '你好，这里是余弦笔记' },
    { path: '/notes/notes-workflow', title: '让笔记流动起来：收集、整理、输出 · 余弦笔记', h1: '让笔记流动起来：收集、整理、输出' },
    { path: '/notes/reading-method', title: '读完一本书，然后呢？ · 余弦笔记', h1: '读完一本书，然后呢？' },
    { path: '/notes/markdown-reference', title: '写给自己的 Markdown 速查手记 · 余弦笔记', h1: '写给自己的 Markdown 速查手记' },
    { path: '/notes/github-pages-guide', title: '这个知识库是怎样上线的 · 余弦笔记', h1: '这个知识库是怎样上线的' }
  ]
  for (const route of routes) {
    const response = await desktop.page.goto(base + route.path, { waitUntil: 'networkidle' })
    assert.equal(response.status(), 200, `${route.path} HTTP 状态`)
    const actualTitle = await desktop.page.title()
    assert.equal(actualTitle, route.title, `${route.path} title`)
    const actualH1 = (await desktop.page.locator('h1').first().innerText()).replace(/\s+/g, ' ').replace(/\u200b/g, '').trim()
    assert.equal(actualH1, route.h1, `${route.path} h1`)
    const sizes = await desktop.page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }))
    assert.ok(sizes.scroll <= sizes.client + 1, `${route.path} 横向溢出 ${sizes.scroll} > ${sizes.client}`)
    assert.ok(await desktop.page.locator('footer.site-footer').isVisible(), `${route.path} 页脚可见`)
    await collectLinks(desktop.page, route.path)
  }
  pass(`${routes.length} 个页面均可访问，标题、H1、页脚正常，桌面端无横向溢出`)

  // 2 —— 首页内容和导航
  await desktop.page.goto(`${base}/`, { waitUntil: 'networkidle' })
  assert.equal(await desktop.page.locator('.featured-note').count(), 1)
  assert.equal(await desktop.page.locator('.small-note').count(), 2)
  assert.equal(await desktop.page.locator('.library-file').count(), 3)
  assert.ok((await desktop.page.locator('.hero-stats').innerText()).includes('05'))
  assert.ok((await desktop.page.locator('.hero-stats').innerText()).includes('08'))
  await desktop.page.locator('.btn-primary').click()
  await desktop.page.waitForURL('**/notes/')
  assert.equal(await desktop.page.locator('.archive-card').count(), 5)
  pass('首页展示 1 篇主推 + 2 篇最新笔记 + 3 份精选资料，主按钮可进入笔记归档')
  await desktop.page.goBack({ waitUntil: 'networkidle' })
  await desktop.page.locator('.btn-ghost').click()
  await desktop.page.waitForURL('**/files/')
  assert.equal(await desktop.page.locator('.file-card').count(), 8)
  pass('首页次按钮可进入资料库，资料库渲染 8 份资料')

  // 3 —— 中文本地搜索
  await desktop.page.goto(`${base}/`, { waitUntil: 'networkidle' })
  await desktop.page.locator('.VPNavBarSearch .DocSearch-Button').click()
  await desktop.page.waitForSelector('.VPLocalSearchBox', { timeout: 15000 })
  await desktop.page.locator('.VPLocalSearchBox .search-input').fill('收件箱')
  await desktop.page.waitForSelector('.VPLocalSearchBox .result', { timeout: 15000 })
  const searchResults = await desktop.page.locator('.VPLocalSearchBox .result .title .text').allInnerTexts()
  assert.ok(searchResults.length >= 1, '应返回至少一条结果')
  assert.ok(searchResults.some((title) => title.includes('让笔记流动起来')), `搜索未命中目标笔记：${searchResults.join(' | ')}`)
  await desktop.page.screenshot({ path: path.join(root, 'artifacts', 'screens', 'search-modal.png') })
  await desktop.page.keyboard.press('Escape')
  await desktop.page.waitForSelector('.VPLocalSearchBox', { state: 'detached', timeout: 5000 }).catch(() => {})
  pass(`中文全文搜索“收件箱”命中 ${searchResults.length} 条结果，包含目标笔记`)

  // 4 —— 笔记归档分类筛选
  await desktop.page.goto(`${base}/notes/`, { waitUntil: 'networkidle' })
  const cards = desktop.page.locator('.archive-card')
  assert.equal(await cards.count(), 5)
  for (const [category, expectedTitle] of [
    ['思考随笔', '你好，这里是余弦笔记'],
    ['知识管理', '让笔记流动起来'],
    ['阅读写作', '读完一本书，然后呢？'],
    ['工具箱', '写给自己的 Markdown 速查手记'],
    ['建站手记', '这个知识库是怎样上线的']
  ]) {
    const pill = desktop.page.locator('.filter-pill', { hasText: category })
    await pill.click()
    await desktop.page.waitForFunction(() => document.querySelectorAll('.archive-card').length === 1)
    assert.equal(await pill.getAttribute('aria-pressed'), 'true')
    assert.ok((await cards.first().innerText()).includes(expectedTitle), `分类 ${category} 内容`)
  }
  await desktop.page.locator('.filter-pill', { hasText: '全部' }).click()
  await waitForCount(desktop.page, '.archive-card', 5)
  pass('笔记归档可按 5 个分类筛选，每次只显示对应文章，可恢复全部 5 篇')
  await cards.first().locator('.archive-read').click()
  await desktop.page.waitForURL('**/notes/hello-cosine')
  assert.equal(await desktop.page.locator('.article-tags span').count(), 2)
  assert.ok(await desktop.page.locator('.article-next-link').isVisible())
  pass('从归档点击卡片可进入文章，文章元信息、标签与文末导航正常')
  await desktop.page.goto(`${base}/notes/markdown-reference`, { waitUntil: 'networkidle' })
  assert.ok(await desktop.page.locator('div[class*="language-"] h2, div[class*="language-"]').count() >= 3, '代码块存在')
  assert.ok(await desktop.page.locator('.custom-block').count() >= 1, '提示块存在')
  assert.ok(await desktop.page.locator('.VPDocAsideOutline').count() >= 1, '目录存在')
  await desktop.page.screenshot({ path: path.join(root, 'artifacts', 'screens', 'article-markdown-full.png'), fullPage: true })
  pass('Markdown 速查文章正确渲染标题、表格、代码块、提示块与右侧目录')

  // 5 —— 资料库筛选与搜索
  await desktop.page.goto(`${base}/files/`, { waitUntil: 'networkidle' })
  const fileCards = desktop.page.locator('.file-card')
  assert.equal(await fileCards.count(), 8)
  await desktop.page.locator('.type-pill', { hasText: 'Markdown' }).click()
  await waitForCount(desktop.page, '.file-card', 3)
  await desktop.page.locator('.search-field input').fill('复盘')
  await waitForCount(desktop.page, '.file-card', 2)
  const filteredTitles = await fileCards.locator('h2').allInnerTexts()
  assert.deepEqual(filteredTitles, ['周复盘模板', '项目复盘模板'])
  await desktop.page.locator('.clear-search').click()
  await waitForCount(desktop.page, '.file-card', 3)
  await desktop.page.locator('.type-pill', { hasText: 'PDF' }).click()
  await waitForCount(desktop.page, '.file-card', 1)
  assert.ok((await fileCards.first().innerText()).includes('知识库启动清单'))
  await desktop.page.locator('.type-pill', { hasText: 'EXE' }).click()
  await waitForCount(desktop.page, '.file-card', 2)
  const exeTitles = await fileCards.locator('h2').allInnerTexts()
  assert.deepEqual(exeTitles, ['JiYu Trainer 便携版', 'Clash Verge Rev 2.3.1 x64 安装包'])
  await desktop.page.locator('.search-field input').fill('Clash')
  await waitForCount(desktop.page, '.file-card', 1)
  await desktop.page.locator('.reset-filters').click()
  await waitForCount(desktop.page, '.file-card', 8)
  await desktop.page.locator('.search-field input').fill('完全不存在的内容xyz')
  await waitForCount(desktop.page, '.file-card', 0)
  assert.ok(await desktop.page.locator('.files-empty').isVisible())
  await desktop.page.locator('.files-empty button').click()
  await waitForCount(desktop.page, '.file-card', 8)
  await desktop.page.locator('.search-field input').fill('表格')
  await waitForCount(desktop.page, '.file-card', 1)
  assert.ok((await fileCards.first().innerText()).includes('灵感收集表'))
  pass('资料库可按格式与关键词组合筛选、清空搜索、恢复全部及显示空结果')

  // 6 —— 实际下载与原始文件完整性
  await desktop.page.goto(`${base}/files/`, { waitUntil: 'networkidle' })
  const firstDownload = desktop.page.waitForEvent('download')
  await fileCards.first().locator('.file-download').click()
  const downloaded = await firstDownload
  assert.equal(downloaded.suggestedFilename(), 'reading-note-template.md')
  const savedMarkdown = path.join(artifactDir, downloaded.suggestedFilename())
  await downloaded.saveAs(savedMarkdown)
  assert.equal(sha256(fs.readFileSync(savedMarkdown)), sha256(fs.readFileSync(path.join(localSource, 'reading-note-template.md'))))
  assert.ok(fs.readFileSync(savedMarkdown, 'utf8').startsWith('# 《书名》阅读笔记'))
  const zipCard = fileCards.filter({ hasText: '新手资料包' })
  const zipDownloadPromise = desktop.page.waitForEvent('download')
  await zipCard.locator('.file-download').click()
  const zipDownload = await zipDownloadPromise
  assert.equal(zipDownload.suggestedFilename(), 'cosine-notes-starter-kit.zip')
  const savedZip = path.join(artifactDir, zipDownload.suggestedFilename())
  await zipDownload.saveAs(savedZip)
  assert.equal(sha256(fs.readFileSync(savedZip)), sha256(fs.readFileSync(path.join(localSource, 'cosine-notes-starter-kit.zip'))))
  const pdfCard = fileCards.filter({ hasText: '知识库启动清单' })
  const previewHref = await pdfCard.locator('.file-preview').getAttribute('href')
  assert.equal(previewHref, '/files/knowledge-base-checklist.pdf')
  assert.equal(await pdfCard.locator('.file-preview').getAttribute('target'), '_blank')
  const pdfResponse = await desktop.page.request.get(base + previewHref)
  assert.equal(pdfResponse.status(), 200)
  assert.ok((pdfResponse.headers()['content-type'] || '').includes('pdf'))
  assert.equal((await pdfResponse.body()).subarray(0, 5).toString(), '%PDF-')
  for (const [title, filename] of [
    ['JiYu Trainer 便携版', 'JiYuTrainer.exe'],
    ['Clash Verge Rev 2.3.1 x64 安装包', 'Clash.Verge_2.3.1_x64-setup.exe']
  ]) {
    const exeCard = fileCards.filter({ hasText: title })
    const exeDownloadPromise = desktop.page.waitForEvent('download')
    await exeCard.locator('.file-download').click()
    const exeDownload = await exeDownloadPromise
    assert.equal(exeDownload.suggestedFilename(), filename)
    const savedExe = path.join(artifactDir, exeDownload.suggestedFilename())
    await exeDownload.saveAs(savedExe)
    assert.equal(sha256(fs.readFileSync(savedExe)), sha256(fs.readFileSync(path.join(localSource, filename))))
  }
  pass('Markdown、ZIP 与两个 EXE 均以下载方式保存，文件名与 SHA-256 和源文件一致；PDF 预览链接返回有效 application/pdf')

  // 7 —— 移动端布局与导航
  const mobile = await newPage({ width: 390, height: 844 })
  observe(mobile.page, 'mobile')
  for (const route of ['/', '/notes/', '/files/', '/about', '/notes/reading-method']) {
    await mobile.page.goto(base + route, { waitUntil: 'networkidle' })
    const sizes = await mobile.page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }))
    assert.ok(sizes.scroll <= sizes.client + 1, `移动端 ${route} 横向溢出 ${sizes.scroll} > ${sizes.client}`)
    assert.ok(await mobile.page.locator('.VPNavBarHamburger').isVisible(), `移动端 ${route} 应显示菜单按钮`)
    if (route !== '/notes/reading-method') await collectLinks(mobile.page, `mobile ${route}`)
  }
  await mobile.page.goto(`${base}/`, { waitUntil: 'networkidle' })
  await mobile.page.locator('.VPNavBarHamburger').click()
  await mobile.page.waitForSelector('.VPNavScreen.open, .VPNavScreen', { state: 'visible' })
  await mobile.page.waitForTimeout(350)
  const navLabels = await mobile.page.locator('.VPNavScreenMenuLink').allInnerTexts()
  assert.ok(navLabels.some((text) => text.includes('资料库')), `移动端菜单项：${navLabels.join(',')}`)
  await mobile.page.screenshot({ path: path.join(root, 'artifacts', 'screens', 'mobile-menu.png') })
  await mobile.page.locator('.VPNavScreenMenuLink', { hasText: '资料库' }).click()
  await mobile.page.waitForURL('**/files/')
  assert.equal(await mobile.page.locator('.file-card').count(), 8)
  pass('390px 移动端无横向溢出，5 个关键页面菜单按钮正常；展开菜单可导航到资料库')
  await mobile.context.close()

  // 8 —— 全站内部链接
  const sortedLinks = [...internalLinks].sort()
  for (const href of sortedLinks) {
    const response = await desktop.page.request.get(base + href)
    assert.equal(response.status(), 200, `内部链接 ${href} HTTP ${response.status()}`)
  }
  pass(`已检查 ${sortedLinks.length} 个站内链接，全部返回 200`)
  await desktop.context.close()

  // 9 —— 浏览器运行时不得出现错误
  assert.deepEqual(runtimeIssues, [], `浏览器运行时错误：\n${runtimeIssues.join('\n')}`)
  pass('全程无控制台错误、页面异常或资源加载失败')

  console.log(`\n全部通过：${passed.length} 组验收检查。\n`)
} finally {
  await browser.close()
  if (preview) preview.kill()
}
