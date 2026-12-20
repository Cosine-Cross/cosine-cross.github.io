<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as files } from '../../data/files.data'
import { accentStyle } from '../utils'

const query = ref('')
const activeType = ref('全部')

const types = computed(() => {
  const counts = new Map<string, number>()
  for (const file of files) {
    counts.set(file.type, (counts.get(file.type) || 0) + 1)
  }
  return [
    { name: '全部', count: files.length },
    ...Array.from(counts, ([name, count]) => ({ name, count }))
  ]
})

const filteredFiles = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return files.filter((file) => {
    const matchesType = activeType.value === '全部' || file.type === activeType.value
    if (!matchesType) return false
    if (!keyword) return true
    const haystack = [
      file.title,
      file.description,
      file.category,
      file.type,
      file.ext,
      ...file.tags
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(keyword)
  })
})

const hasFilters = computed(() => Boolean(query.value.trim()) || activeType.value !== '全部')

function selectType(name: string) {
  activeType.value = name
}

function resetFilters() {
  query.value = ''
  activeType.value = '全部'
}
</script>

<template>
  <div class="library-page">
    <!-- Dark editorial header -->
    <header class="library-hero">
      <div class="library-hero-bg" aria-hidden="true">
        <div class="hero-arc hero-arc-one"></div>
        <div class="hero-arc hero-arc-two"></div>
        <div class="hero-dots"></div>
        <div class="hero-glow"></div>
      </div>

      <div class="library-container">
        <nav class="library-crumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span aria-hidden="true">/</span>
          <span>资料库</span>
        </nav>

        <div class="library-hero-grid">
          <div class="library-hero-copy">
            <div class="library-eyebrow"><span></span>OPEN LIBRARY <i>/</i> FREE DOWNLOADS</div>
            <h1>带得走的<span>资料<i>。</i></span></h1>
            <p class="library-hero-lead">
              这里放着真正用得上的东西：笔记模板、复盘清单和小工具。无需登录，点开就能下载。
            </p>
            <div class="library-hero-meta">
              <div><strong>{{ files.length }}</strong><span>份开放资料</span></div>
              <i></i>
              <div><strong>{{ types.length - 1 }}</strong><span>种文件格式</span></div>
              <i></i>
              <div><strong>0</strong><span>元，自由取用</span></div>
            </div>
          </div>

          <!-- Decorative library card -->
          <div class="library-pass-wrap" aria-hidden="true">
            <div class="pass-shadow"></div>
            <div class="library-pass">
              <div class="pass-top">
                <span>COSINE NOTES</span>
                <span>LIBRARY PASS · Nº 001</span>
              </div>
              <div class="pass-title">开放取阅</div>
              <div class="pass-sub">OPEN TO EVERYONE</div>
              <div class="pass-rule"></div>
              <div class="pass-checks">
                <span><i>✓</i> 无需注册</span>
                <span><i>✓</i> 开放格式</span>
                <span><i>✓</i> 自由保存</span>
              </div>
              <div class="pass-bottom">
                <span>EST. 2026</span>
                <svg viewBox="0 0 106 24" fill="none"><path d="M2 17C13 3 20 3 30 14C40 25 48 25 60 11C69 1 78 1 87 13C92 19 98 16 104 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
              </div>
              <div class="pass-punch"></div>
            </div>
            <div class="pass-sticker">FREE<br /><strong>↓</strong></div>
            <div class="pass-tag">PDF · MD · CSV · ZIP</div>
          </div>
        </div>
      </div>
    </header>

    <!-- Library -->
    <section class="library-collection">
      <div class="library-container">
        <div class="library-toolbar">
          <label class="search-field">
            <span class="search-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" width="19" height="19"><circle cx="10.8" cy="10.8" r="6.6" stroke="currentColor" stroke-width="1.8" /><path d="M16 16L21 21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
            </span>
            <input
              v-model="query"
              type="search"
              autocomplete="off"
              spellcheck="false"
              placeholder="搜索资料名称、类型或标签…"
              aria-label="搜索资料"
            />
            <button v-if="query" type="button" class="clear-search" aria-label="清空搜索关键词" @click="query = ''">×</button>
            <span v-else class="search-hint">SEARCH</span>
          </label>

          <div class="type-filters" role="group" aria-label="按文件格式筛选">
            <button
              v-for="type in types"
              :key="type.name"
              type="button"
              class="type-pill"
              :class="{ active: activeType === type.name }"
              :aria-pressed="activeType === type.name"
              @click="selectType(type.name)"
            >
              {{ type.name }}
              <span>{{ type.count }}</span>
            </button>
          </div>
        </div>

        <div class="result-meta" aria-live="polite">
          <span v-if="hasFilters">
            筛选结果：找到 <strong>{{ filteredFiles.length }}</strong> 份资料
          </span>
          <span v-else>
            全部资料 <strong>{{ filteredFiles.length }}</strong> 份，按推荐顺序排列
          </span>
          <span class="result-line"></span>
          <button v-if="hasFilters" type="button" class="reset-filters" @click="resetFilters">清除筛选 ×</button>
          <span v-else class="result-tip"><i></i> 点击下载即可保存到本地</span>
        </div>

        <div v-if="filteredFiles.length" class="files-grid">
          <article
            v-for="file in filteredFiles"
            :key="file.file"
            class="file-card"
            :style="accentStyle(file.tone)"
          >
            <div class="file-card-head">
              <div class="file-badge" aria-hidden="true"><span>{{ file.ext }}</span></div>
              <div class="file-card-labels">
                <span class="file-category"><i></i>{{ file.category }}</span>
                <span class="file-version">{{ file.version }}</span>
              </div>
            </div>

            <div class="file-card-body">
              <h2>{{ file.title }}</h2>
              <p>{{ file.description }}</p>
              <div class="file-tags" aria-label="资料标签">
                <span v-for="tag in file.tags" :key="tag"># {{ tag }}</span>
              </div>
            </div>

            <div class="file-card-foot">
              <div class="file-meta">
                <span class="file-type">{{ file.type }}</span>
                <i aria-hidden="true"></i>
                <span>{{ file.size }}</span>
              </div>
              <div class="file-actions">
                <a
                  v-if="file.preview"
                  class="file-action file-preview"
                  :href="withBase(file.url)"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  在线预览 <span aria-hidden="true">↗</span>
                </a>
                <a
                  class="file-action file-download"
                  :href="withBase(file.url)"
                  :download="file.file"
                  :aria-label="`下载 ${file.title}（${file.type}，${file.size}）`"
                >
                  <svg viewBox="0 0 20 20" fill="none" width="15" height="15" aria-hidden="true"><path d="M10 2.5v10.2M5.6 8.7L10 13.1l4.4-4.4M3 16.8h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  <span>下载</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="files-empty">
          <div class="empty-art" aria-hidden="true">
            <span>?</span>
          </div>
          <h3>没有找到这份资料</h3>
          <p>换一个更短的关键词，或者清除筛选条件再试试看。</p>
          <button type="button" @click="resetFilters">清除筛选，查看全部资料</button>
        </div>

        <!-- Usage guide -->
        <section class="library-guide" aria-labelledby="guide-title">
          <div class="guide-head">
            <div class="guide-eyebrow"><span>HOW TO USE</span> 使用小贴士</div>
            <h2 id="guide-title">拿到文件之后。</h2>
            <p>模板不是标准答案，它只是一个更容易开始的起点。</p>
          </div>
          <div class="guide-steps">
            <div class="guide-step">
              <span class="guide-number">01</span>
              <h3>下载</h3>
              <p>点击卡片右侧的下载按钮。PDF 可以点“在线预览”先看看再决定。</p>
            </div>
            <div class="guide-step">
              <span class="guide-number">02</span>
              <h3>打开</h3>
              <p>Markdown 用任意文本编辑器或笔记软件；CSV 用表格软件；PDF 可直接打印。</p>
            </div>
            <div class="guide-step">
              <span class="guide-number">03</span>
              <h3>变成自己的</h3>
              <p>删掉不需要的问题，添上自己的语言。用得顺手，才算真正拥有。</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<style scoped>
.library-page {
  overflow: hidden;
  background: var(--page-bg);
}

.library-container {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

/* ---------- Dark hero ---------- */
.library-hero {
  position: relative;
  padding: 43px 0 86px;
  overflow: hidden;
  background:
    radial-gradient(circle at 87% 15%, rgba(237, 167, 88, 0.17), transparent 27%),
    #163a30;
  color: #f9f3e6;
}

.library-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  top: -130px;
  right: 6%;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(239, 160, 86, 0.19), transparent 67%);
}

.hero-arc {
  position: absolute;
  border: 1px solid rgba(247, 240, 224, 0.07);
  border-radius: 50%;
}

.hero-arc-one {
  top: -90px;
  right: 8%;
  width: 380px;
  height: 380px;
}

.hero-arc-two {
  top: -19px;
  right: 12.5%;
  width: 235px;
  height: 235px;
}

.hero-dots {
  position: absolute;
  top: 38px;
  left: 33px;
  width: 105px;
  height: 92px;
  background-image: radial-gradient(rgba(247, 236, 211, 0.23) 1.4px, transparent 1.4px);
  background-size: 14px 14px;
  transform: rotate(5deg);
}

.library-crumb {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.73rem;
  letter-spacing: 0.055em;
  color: rgba(248, 241, 225, 0.47);
}

.library-crumb a {
  color: rgba(248, 241, 225, 0.68) !important;
  text-decoration: none !important;
  transition: color 0.22s ease;
}

.library-crumb a:hover {
  color: #fff8e8 !important;
}

.library-crumb > span[aria-hidden] {
  opacity: 0.5;
}

.library-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.13fr) minmax(0, 0.87fr);
  align-items: center;
  gap: 70px;
  margin-top: 57px;
}

.library-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #efd09d;
}

.library-eyebrow > span {
  width: 27px;
  height: 2px;
  background: #ed8a67;
}

.library-eyebrow i {
  color: #ed8a67;
  font-style: normal;
}

.library-hero h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.45rem, 6.6vw, 5.65rem);
  font-weight: 780;
  line-height: 1.2;
  letter-spacing: -0.05em;
  color: #fbf6e9;
}

.library-hero h1 > span {
  color: #f4c17c;
  font-style: italic;
  white-space: nowrap;
}

.library-hero h1 i {
  color: #ef815e;
  font-style: normal;
}

.library-hero-lead {
  max-width: 34em;
  margin: 29px 0 0;
  font-size: 1.01rem;
  line-height: 1.98;
  color: rgba(249, 243, 232, 0.69);
  text-wrap: pretty;
}

.library-hero-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 36px;
}

.library-hero-meta > div {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.library-hero-meta strong {
  font-family: var(--font-display);
  font-size: 1.56rem;
  font-weight: 500;
  line-height: 1;
  color: #f7d094;
}

.library-hero-meta span {
  font-size: 0.74rem;
  letter-spacing: 0.03em;
  color: rgba(249, 243, 232, 0.55);
}

.library-hero-meta > i {
  width: 1px;
  height: 22px;
  background: rgba(248, 241, 226, 0.16);
}

/* ---------- Library pass illustration ---------- */
.library-pass-wrap {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 391px;
  height: 328px;
}

.pass-shadow {
  position: absolute;
  inset: 18px -2px -9px 17px;
  border-radius: 22px;
  background: #0b241c;
  opacity: 0.5;
  transform: rotate(-5.3deg);
  filter: blur(3px);
}

.library-pass {
  position: absolute;
  top: 1px;
  left: 0;
  display: flex;
  flex-direction: column;
  width: 365px;
  height: 295px;
  padding: 25px 29px 21px 40px;
  overflow: hidden;
  border-radius: 21px;
  background-color: #f8efd9;
  background-image: radial-gradient(rgba(122, 98, 55, 0.16) 0.8px, transparent 0.8px);
  background-size: 7px 7px;
  color: var(--ink);
  box-shadow:
    0 28px 39px -24px rgba(0, 0, 0, 0.55),
    inset 0 0 0 1px rgba(255, 255, 255, 0.42);
  transform: rotate(3.8deg);
  animation: pass-float 7s ease-in-out infinite;
}

.pass-top,
.pass-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-sans);
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #717060;
}

.pass-title {
  margin-top: 28px;
  font-family: var(--font-serif);
  font-size: 2.82rem;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: 0.01em;
  color: var(--forest);
}

.pass-sub {
  margin-top: 3px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-style: italic;
  letter-spacing: 0.19em;
  color: #a36c42;
}

.pass-rule {
  width: 100%;
  margin: 17px 0 13px;
  border-top: 1px dashed rgba(23, 62, 51, 0.27);
}

.pass-checks {
  display: flex;
  gap: 16px;
  font-size: 0.69rem;
  font-weight: 550;
  letter-spacing: 0.025em;
  color: #314b42;
}

.pass-checks span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.pass-checks i {
  display: grid;
  place-items: center;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--forest);
  color: #f9efd8;
  font-size: 0.5rem;
  font-style: normal;
}

.pass-bottom {
  margin-top: auto;
  color: #a36c42;
}

.pass-bottom svg {
  width: 95px;
  color: var(--accent);
}

.pass-punch {
  position: absolute;
  top: 50%;
  left: 14px;
  width: 11px;
  height: 11px;
  margin-top: -5px;
  border-radius: 50%;
  background: #163a30;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.36), 0 1px 0 rgba(255, 255, 255, 0.48);
}

.pass-sticker {
  position: absolute;
  right: -10px;
  bottom: -13px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 89px;
  height: 89px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff7e7;
  font-family: var(--font-sans);
  font-size: 0.55rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.14em;
  box-shadow: inset 0 0 0 4px var(--accent), inset 0 0 0 5px rgba(255, 248, 232, 0.42), 0 12px 19px -12px rgba(0, 0, 0, 0.6);
  transform: rotate(11deg);
}

.pass-sticker strong {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 500;
  line-height: 0.96;
}

.pass-tag {
  position: absolute;
  bottom: 7px;
  left: -23px;
  z-index: 2;
  padding: 9px 15px;
  border-radius: 999px;
  background: #214e40;
  color: #f6d298;
  font-family: var(--font-sans);
  font-size: 0.57rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  box-shadow: 0 11px 17px -12px rgba(0, 0, 0, 0.67);
  transform: rotate(-5deg);
}

@keyframes pass-float {
  0%, 100% { transform: rotate(3.8deg) translateY(0); }
  50% { transform: rotate(3.1deg) translateY(-7px); }
}

/* ---------- Toolbar ---------- */
.library-collection {
  padding: 42px 0 105px;
}

.library-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}

.search-field {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 330px;
  max-width: 395px;
  min-height: 47px;
  padding: 0 14px 0 44px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper-light);
  transition: border-color 0.24s ease, box-shadow 0.24s ease;
}

.search-field:focus-within {
  border-color: var(--forest);
  box-shadow: 0 0 0 3px rgba(28, 88, 70, 0.09);
}

.search-icon {
  position: absolute;
  left: 16px;
  display: grid;
  place-items: center;
  color: var(--muted);
}

.search-field input {
  width: 100%;
  min-width: 0;
  height: 45px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.83rem;
  line-height: normal;
  -webkit-appearance: none;
  appearance: none;
}

.search-field input::placeholder {
  color: #8a958d;
  opacity: 1;
}

.search-field input::-webkit-search-cancel-button {
  display: none;
}

.search-hint {
  flex: none;
  margin-left: 7px;
  padding: 4px 7px;
  border: 1px solid var(--line);
  border-radius: 5px;
  font-family: var(--font-sans);
  font-size: 0.52rem;
  font-weight: 650;
  letter-spacing: 0.11em;
  color: var(--muted);
}

.clear-search {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin-left: 4px;
  border: 0;
  border-radius: 50%;
  background: var(--paper-deep);
  color: var(--ink-soft);
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}

.clear-search:hover {
  background: var(--soft-coral);
  color: var(--accent-dark);
}

.type-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 7px;
}

.type-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 0 13px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 253, 247, 0.5);
  color: var(--ink-soft);
  font-family: var(--font-sans);
  font-size: 0.76rem;
  font-weight: 550;
  letter-spacing: 0.025em;
  cursor: pointer;
  transition: background-color 0.23s ease, color 0.23s ease, border-color 0.23s ease, transform 0.23s ease;
}

.type-pill span {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-style: italic;
  opacity: 0.64;
}

.type-pill:hover {
  border-color: var(--line-strong);
  color: var(--ink);
  background: var(--paper-light);
  transform: translateY(-1px);
}

.type-pill.active {
  border-color: var(--forest);
  background: var(--forest);
  color: #fbf5e8;
  box-shadow: 0 8px 15px -11px rgba(23, 62, 51, 0.72);
}

.type-pill.active span {
  color: #f3cc8c;
  opacity: 1;
}

.type-pill:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.result-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
  font-size: 0.75rem;
  letter-spacing: 0.025em;
  color: var(--muted);
}

.result-meta strong {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-style: italic;
  font-weight: 500;
  color: var(--ink);
}

.result-line {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.result-tip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}

.result-tip i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #3e9678;
}

.reset-filters {
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--line-strong);
  background: transparent;
  color: var(--accent-dark);
  font-family: var(--font-sans);
  font-size: 0.73rem;
  font-weight: 550;
  cursor: pointer;
}

.reset-filters:hover {
  border-bottom-color: var(--accent-dark);
}

/* ---------- Files grid ---------- */
.files-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 23px;
  margin-top: 29px;
}

.file-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 350px;
  padding: 29px 30px 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 23px;
  background: var(--paper-light);
  box-shadow: 0 18px 34px -32px rgba(23, 62, 51, 0.44);
  transition: transform 0.34s var(--ease-out), box-shadow 0.34s ease, border-color 0.34s ease;
}

.file-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 4px;
  background: linear-gradient(to right, var(--note-accent), color-mix(in srgb, var(--note-accent) 30%, transparent) 26%, transparent 60%);
  opacity: 0.76;
}

.file-card::after {
  content: '';
  position: absolute;
  right: -72px;
  bottom: -78px;
  width: 195px;
  height: 195px;
  border: 1px solid var(--note-soft);
  border-radius: 50%;
  pointer-events: none;
  transition: transform 0.45s var(--ease-out), border-color 0.35s ease;
}

.file-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--note-accent) 39%, var(--line));
  box-shadow: 0 25px 40px -29px rgba(23, 62, 51, 0.36);
}

.file-card:hover::after {
  transform: scale(1.27);
  border-color: color-mix(in srgb, var(--note-accent) 28%, transparent);
}

.file-card-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.file-badge {
  position: relative;
  display: grid;
  place-items: center;
  width: 65px;
  height: 77px;
  border: 1px solid color-mix(in srgb, var(--note-accent) 21%, transparent);
  border-radius: 10px 21px 10px 10px;
  background: var(--note-soft);
  color: var(--note-ink);
  box-shadow: 0 11px 17px -13px var(--note-accent);
}

.file-badge::after {
  content: '';
  position: absolute;
  top: -1px;
  right: -1px;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 19px 19px 0;
  border-color: transparent var(--page-bg) transparent transparent;
  border-top-right-radius: 4px;
  opacity: 0.84;
}

.file-badge span {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.045em;
  transform: translate(-1px, 1px);
}

.file-card-labels {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}

.file-category {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.68rem;
  font-weight: 650;
  letter-spacing: 0.055em;
}

.file-category i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--note-accent);
}

.file-version {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-style: italic;
  letter-spacing: 0.035em;
  color: var(--muted);
}

.file-card-body {
  position: relative;
  z-index: 1;
  margin: 23px 0 23px;
}

.file-card-body h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.48rem, 2.25vw, 1.85rem);
  font-weight: 750;
  line-height: 1.42;
  letter-spacing: -0.03em;
  color: var(--ink);
  text-wrap: balance;
}

.file-card-body p {
  max-width: 29em;
  margin: 11px 0 0;
  font-size: 0.87rem;
  line-height: 1.88;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.file-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 12px;
  margin-top: 17px;
}

.file-tags span {
  font-size: 0.69rem;
  font-weight: 500;
  letter-spacing: 0.035em;
  color: var(--muted);
}

.file-card-foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 17px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px dashed var(--line-strong);
}

.file-meta {
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-style: italic;
  letter-spacing: 0.025em;
  color: var(--muted);
  white-space: nowrap;
}

.file-meta .file-type {
  font-family: var(--font-sans);
  font-size: 0.68rem;
  font-style: normal;
  font-weight: 650;
  letter-spacing: 0.075em;
  color: var(--note-ink);
  text-transform: uppercase;
}

.file-meta > i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.7;
}

.file-actions {
  display: flex;
  align-items: center;
  gap: 13px;
}

.file-action {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  text-decoration: none !important;
  white-space: nowrap;
  cursor: pointer;
}

.file-preview {
  padding: 6px 1px;
  border-bottom: 1px solid transparent;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: var(--ink-soft) !important;
  transition: color 0.23s ease, border-color 0.23s ease;
}

.file-preview:hover {
  color: var(--note-ink) !important;
  border-bottom-color: var(--note-accent);
}

.file-preview span {
  font-size: 0.7rem;
}

.file-download {
  min-height: 39px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--forest);
  color: #fff9ee !important;
  font-size: 0.76rem;
  font-weight: 650;
  letter-spacing: 0.045em;
  box-shadow: 0 10px 16px -12px rgba(23, 62, 51, 0.79);
  transition: transform 0.25s var(--ease-out), background-color 0.25s ease, box-shadow 0.25s ease;
}

.file-download:hover {
  transform: translateY(-2px);
  background: #245e4e;
  box-shadow: 0 13px 20px -12px rgba(23, 62, 51, 0.68);
}

.file-download:hover svg {
  animation: download-bounce 0.55s ease;
}

.file-download:focus-visible,
.file-preview:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 999px;
}

@keyframes download-bounce {
  0%, 100% { transform: translateY(0); }
  48% { transform: translateY(3px); }
}

/* ---------- Empty state ---------- */
.files-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 29px;
  padding: 62px 24px 67px;
  border: 1px dashed var(--line-strong);
  border-radius: 23px;
  background: rgba(255, 252, 244, 0.35);
  text-align: center;
}

.empty-art {
  position: relative;
  display: grid;
  place-items: center;
  width: 67px;
  height: 78px;
  margin-bottom: 19px;
  border-radius: 10px 21px 10px 10px;
  background: var(--paper-deep);
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-style: italic;
  transform: rotate(-4deg);
}

.empty-art::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  border-style: solid;
  border-width: 0 19px 19px 0;
  border-color: transparent var(--page-bg) transparent transparent;
}

.files-empty h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.38rem;
  font-weight: 700;
  color: var(--ink);
}

.files-empty p {
  margin: 10px 0 0;
  font-size: 0.85rem;
  line-height: 1.8;
  color: var(--muted);
}

.files-empty button {
  margin-top: 21px;
  padding: 10px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--paper-light);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.77rem;
  font-weight: 550;
  cursor: pointer;
  transition: background-color 0.23s ease, color 0.23s ease;
}

.files-empty button:hover {
  border-color: var(--forest);
  background: var(--forest);
  color: #fff9ed;
}

/* ---------- Guide ---------- */
.library-guide {
  display: grid;
  grid-template-columns: 0.72fr 1.28fr;
  gap: 55px;
  margin-top: 79px;
  padding-top: 55px;
  border-top: 1px solid var(--line);
}

.guide-eyebrow {
  display: flex;
  align-items: center;
  gap: 11px;
  font-size: 0.68rem;
  font-weight: 550;
  letter-spacing: 0.07em;
  color: var(--muted);
}

.guide-eyebrow span {
  padding: 4px 8px;
  border-radius: 999px;
  background: var(--soft-coral);
  color: var(--accent-dark);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-style: italic;
  font-weight: 500;
  letter-spacing: 0.055em;
}

.guide-head h2 {
  margin: 17px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.9rem, 3vw, 2.5rem);
  font-weight: 750;
  line-height: 1.38;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.guide-head p {
  margin: 13px 0 0;
  font-size: 0.85rem;
  line-height: 1.85;
  color: var(--muted);
}

.guide-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
}

.guide-step {
  position: relative;
  padding: 24px 19px 23px;
  border: 1px solid var(--line);
  border-radius: 17px;
  background: rgba(255, 253, 247, 0.58);
}

.guide-number {
  display: inline-block;
  padding-bottom: 4px;
  border-bottom: 2px solid var(--gold);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  line-height: 1;
  color: var(--accent-dark);
}

.guide-step h3 {
  margin: 15px 0 0;
  font-family: var(--font-serif);
  font-size: 1.09rem;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.guide-step p {
  margin: 10px 0 0;
  font-size: 0.78rem;
  line-height: 1.87;
  color: var(--muted);
}

@media (max-width: 1080px) {
  .library-hero-grid {
    gap: 36px;
  }

  .library-pass-wrap {
    max-width: 357px;
  }

  .library-pass {
    width: 344px;
    padding-right: 22px;
    padding-left: 36px;
  }

  .library-toolbar {
    gap: 15px;
  }
}

@media (max-width: 930px) {
  .library-hero-grid {
    grid-template-columns: 1fr;
    gap: 44px;
    margin-top: 43px;
  }

  .library-pass-wrap {
    justify-self: start;
    max-width: 391px;
    margin-left: 15px;
  }

  .library-hero {
    padding-bottom: 75px;
  }

  .library-pass {
    width: 365px;
    padding-right: 29px;
    padding-left: 40px;
  }

  .library-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .search-field {
    flex-basis: auto;
    width: 100%;
    max-width: 100%;
  }

  .type-filters {
    justify-content: flex-start;
  }

  .library-guide {
    grid-template-columns: 1fr;
    gap: 29px;
    margin-top: 58px;
    padding-top: 43px;
  }

  .guide-head p {
    max-width: 35em;
  }
}

@media (max-width: 740px) {
  .library-container {
    width: calc(100% - 40px);
  }

  .library-hero {
    padding: 32px 0 60px;
  }

  .library-hero-grid {
    margin-top: 39px;
    gap: 41px;
  }

  .library-eyebrow {
    margin-bottom: 17px;
    font-size: 0.6rem;
    letter-spacing: 0.125em;
  }

  .library-hero h1 {
    font-size: clamp(3.04rem, 15.4vw, 4rem);
  }

  .library-hero-lead {
    margin-top: 23px;
    font-size: 0.93rem;
    line-height: 1.92;
  }

  .library-hero-meta {
    flex-wrap: wrap;
    gap: 15px 17px;
    margin-top: 27px;
  }

  .library-hero-meta > div {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .library-hero-meta strong {
    font-size: 1.44rem;
  }

  .library-hero-meta span {
    font-size: 0.65rem;
  }

  .library-hero-meta > i {
    height: 37px;
  }

  .library-pass-wrap {
    width: min(100%, 340px);
    max-width: 340px;
    height: 286px;
    margin-left: 9px;
  }

  .library-pass {
    width: 302px;
    height: 257px;
    padding: 21px 20px 17px 32px;
    border-radius: 18px;
  }

  .pass-top {
    font-size: 0.42rem;
  }

  .pass-title {
    margin-top: 22px;
    font-size: 2.25rem;
  }

  .pass-sub {
    font-size: 0.6rem;
  }

  .pass-rule {
    margin: 13px 0 10px;
  }

  .pass-checks {
    gap: 10px;
    font-size: 0.58rem;
  }

  .pass-checks i {
    width: 13px;
    height: 13px;
    font-size: 0.43rem;
  }

  .pass-bottom {
    font-size: 0.45rem;
  }

  .pass-bottom svg {
    width: 74px;
  }

  .pass-sticker {
    right: -7px;
    bottom: -14px;
    width: 75px;
    height: 75px;
    font-size: 0.47rem;
  }

  .pass-sticker strong {
    font-size: 1.37rem;
  }

  .pass-tag {
    left: -9px;
    bottom: 1px;
    padding: 8px 12px;
    font-size: 0.48rem;
  }

  .library-collection {
    padding: 29px 0 72px;
  }

  .type-filters {
    gap: 5px;
    flex-wrap: nowrap;
    width: 100%;
    overflow-x: auto;
    padding-bottom: 3px;
    scrollbar-width: none;
  }

  .type-filters::-webkit-scrollbar {
    display: none;
  }

  .type-pill {
    flex: none;
    min-height: 35px;
    padding: 0 11px;
    font-size: 0.73rem;
  }

  .result-meta {
    flex-wrap: wrap;
    gap: 9px 12px;
    margin-top: 19px;
    padding-bottom: 16px;
    font-size: 0.71rem;
  }

  .result-line {
    display: none;
  }

  .result-tip {
    white-space: normal;
  }

  .files-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 22px;
  }

  .file-card {
    min-height: 0;
    padding: 25px 23px 21px;
    border-radius: 20px;
  }

  .file-badge {
    width: 58px;
    height: 70px;
  }

  .file-badge span {
    font-size: 1.02rem;
  }

  .file-card-body {
    margin: 20px 0 21px;
  }

  .file-card-body h2 {
    font-size: 1.52rem;
  }

  .file-card-body p {
    font-size: 0.86rem;
    line-height: 1.86;
  }

  .file-card-foot {
    padding-top: 16px;
  }

  .file-meta {
    gap: 7px;
    font-size: 0.77rem;
  }

  .file-meta .file-type {
    font-size: 0.62rem;
  }

  .file-download {
    min-height: 37px;
    padding: 0 14px;
  }

  .file-actions {
    gap: 11px;
  }

  .file-preview {
    font-size: 0.69rem;
  }

  .library-guide {
    margin-top: 47px;
    padding-top: 36px;
  }

  .guide-steps {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .guide-step {
    display: grid;
    grid-template-columns: 40px 1fr;
    column-gap: 13px;
    padding: 20px 19px;
  }

  .guide-number {
    grid-row: span 2;
    justify-self: start;
    margin-top: 4px;
    font-size: 1.18rem;
  }

  .guide-step h3 {
    margin-top: 0;
    font-size: 1.05rem;
  }

  .guide-step p {
    grid-column: 2;
    margin-top: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .library-pass {
    animation: none;
  }
}
</style>
