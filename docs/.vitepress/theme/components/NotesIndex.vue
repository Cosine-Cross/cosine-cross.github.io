<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as notes } from '../../data/notes.data'
import { accentStyle, formatDate } from '../utils'

const activeCategory = ref('全部')

const categories = computed(() => {
  const counts = new Map<string, number>()
  for (const note of notes) {
    counts.set(note.category, (counts.get(note.category) || 0) + 1)
  }
  return [
    { name: '全部', count: notes.length },
    ...Array.from(counts, ([name, count]) => ({ name, count }))
  ]
})

const filteredNotes = computed(() => {
  if (activeCategory.value === '全部') return notes
  return notes.filter((note) => note.category === activeCategory.value)
})

const totalMinutes = computed(() => notes.reduce((sum, note) => sum + note.readingMinutes, 0))
const starter = computed(() => notes.find((note) => note.featured) || notes[notes.length - 1])

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function selectCategory(name: string) {
  activeCategory.value = name
}
</script>

<template>
  <div class="notes-archive">
    <header class="archive-hero">
      <div class="archive-hero-deco" aria-hidden="true">
        <span class="deco-circle"></span>
        <span class="deco-line"></span>
        <span class="deco-word">notes</span>
        <span class="deco-dots"></span>
      </div>

      <div class="archive-container">
        <nav class="archive-crumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span aria-hidden="true">/</span>
          <span>笔记</span>
        </nav>

        <div class="archive-hero-grid">
          <div class="archive-heading">
            <div class="archive-eyebrow"><span></span>NOTE ARCHIVE <i>/</i> SINCE 2026</div>
            <h1>所有<span class="heading-em">笔记</span><i>。</i></h1>
          </div>

          <div class="archive-intro">
            <p>思考的存档处。这里收留认真写下的长一点的笔记：关于如何学习、如何整理，也关于怎样把想法做成看得见的东西。</p>
            <div class="archive-numbers">
              <div class="archive-number">
                <strong>{{ pad(notes.length) }}</strong>
                <span>篇笔记</span>
              </div>
              <div class="archive-number">
                <strong>{{ totalMinutes }}</strong>
                <span>分钟总阅读</span>
              </div>
              <div class="archive-number">
                <strong>{{ pad(categories.length - 1) }}</strong>
                <span>个分类</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section class="archive-body">
      <div class="archive-container">
        <div class="archive-toolbar">
          <div class="category-filters" role="group" aria-label="按分类筛选笔记">
            <button
              v-for="category in categories"
              :key="category.name"
              type="button"
              class="filter-pill"
              :class="{ active: activeCategory === category.name }"
              :aria-pressed="activeCategory === category.name"
              @click="selectCategory(category.name)"
            >
              {{ category.name }}
              <span>{{ pad(category.count) }}</span>
            </button>
          </div>
          <div class="sort-hint">
            <span class="sort-dot"></span>
            最新发布优先
          </div>
        </div>

        <div class="archive-grid" aria-live="polite">
          <a
            v-for="(note, index) in filteredNotes"
            :key="note.url"
            class="archive-card"
            :href="withBase(note.url)"
            :style="accentStyle(note.accent)"
          >
            <span class="card-edge" aria-hidden="true"></span>
            <div class="archive-card-head">
              <span class="archive-index">{{ pad(index + 1) }}</span>
              <span class="archive-category"><i></i>{{ note.category }}</span>
            </div>

            <div class="archive-card-body">
              <h2>{{ note.title }}</h2>
              <p>{{ note.description }}</p>
              <div class="archive-tags">
                <span v-for="tag in note.tags" :key="tag"># {{ tag }}</span>
              </div>
            </div>

            <div class="archive-card-foot">
              <div class="archive-meta">
                <time :datetime="note.date">{{ formatDate(note.date) }}</time>
                <i></i>
                <span>{{ note.readingMinutes }} 分钟阅读</span>
              </div>
              <span class="archive-read">阅读笔记 <i aria-hidden="true">→</i></span>
            </div>
          </a>
        </div>

        <div v-if="filteredNotes.length === 0" class="archive-empty">
          <span>✳</span>
          <p>这个分类里还没有笔记。</p>
          <button type="button" @click="selectCategory('全部')">回到全部笔记</button>
        </div>

        <aside v-if="starter" class="archive-starter">
          <div class="starter-mark" aria-hidden="true">✳</div>
          <div class="starter-copy">
            <span>第一次来？从这里开始</span>
            <h3>《{{ starter.title }}》</h3>
          </div>
          <a :href="withBase(starter.url)">读这一篇 <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.notes-archive {
  overflow: hidden;
  background: var(--page-bg);
}

.archive-container {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

/* ---------- Hero ---------- */
.archive-hero {
  position: relative;
  padding: 42px 0 78px;
  overflow: hidden;
  background:
    radial-gradient(circle at 84% 21%, rgba(242, 185, 102, 0.22), transparent 22%),
    linear-gradient(180deg, #f1ecdf 0%, #f6f1e5 100%);
  border-bottom: 1px solid var(--line);
}

.archive-hero-deco {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.deco-circle {
  position: absolute;
  top: 105px;
  right: 16%;
  width: 125px;
  height: 125px;
  border-radius: 50%;
  border: 1px solid rgba(214, 147, 59, 0.3);
}

.deco-circle::after {
  content: '';
  position: absolute;
  top: 15px;
  right: 15px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.84;
}

.deco-line {
  position: absolute;
  top: 163px;
  right: 7%;
  width: 125px;
  height: 30px;
  border-top: 1.5px solid rgba(23, 62, 51, 0.25);
  border-radius: 50%;
  transform: rotate(-12deg);
}

.deco-word {
  position: absolute;
  right: -10px;
  bottom: -43px;
  font-family: var(--font-display);
  font-size: clamp(8rem, 17vw, 14rem);
  font-style: italic;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.06em;
  color: rgba(23, 62, 51, 0.047);
  white-space: nowrap;
}

.deco-dots {
  position: absolute;
  right: 10%;
  bottom: 38px;
  width: 88px;
  height: 68px;
  background-image: radial-gradient(rgba(23, 62, 51, 0.3) 1.4px, transparent 1.4px);
  background-size: 13px 13px;
  opacity: 0.5;
}

.archive-crumb {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.73rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.archive-crumb a {
  color: var(--muted) !important;
  text-decoration: none !important;
  transition: color 0.22s ease;
}

.archive-crumb a:hover {
  color: var(--accent-dark) !important;
}

.archive-crumb > span[aria-hidden] {
  opacity: 0.46;
}

.archive-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.76fr);
  align-items: end;
  gap: 60px;
  margin-top: 64px;
}

.archive-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 19px;
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.17em;
  color: var(--ink-soft);
}

.archive-eyebrow > span {
  width: 26px;
  height: 2px;
  background: var(--accent);
}

.archive-eyebrow i {
  color: var(--accent);
  font-style: normal;
}

.archive-heading h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.55rem, 6.9vw, 5.8rem);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.055em;
  color: var(--ink);
}

.heading-em {
  position: relative;
  color: var(--accent-dark);
}

.heading-em::after {
  content: '';
  position: absolute;
  right: 1%;
  bottom: 0.04em;
  left: 0;
  height: 0.18em;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'%3E%3Cpath d='M2 5 Q14 0 26 5 T50 5 T74 5 T98 4' fill='none' stroke='%23e9ad50' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center / 100% 100% no-repeat;
}

.archive-heading h1 > i {
  color: var(--accent);
  font-style: normal;
}

.archive-intro {
  padding-bottom: 7px;
}

.archive-intro > p {
  max-width: 28em;
  margin: 0;
  font-size: 0.97rem;
  line-height: 1.96;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.archive-numbers {
  display: flex;
  align-items: center;
  gap: 31px;
  margin-top: 30px;
}

.archive-number {
  display: flex;
  align-items: baseline;
  gap: 7px;
}

.archive-number strong {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 500;
  line-height: 1;
  color: var(--ink);
}

.archive-number span {
  font-size: 0.7rem;
  letter-spacing: 0.035em;
  color: var(--muted);
}

/* ---------- Body ---------- */
.archive-body {
  padding: 46px 0 98px;
}

.archive-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 34px;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 39px;
  padding: 0 15px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 253, 247, 0.52);
  color: var(--ink-soft);
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 550;
  letter-spacing: 0.025em;
  cursor: pointer;
  transition: background-color 0.24s ease, color 0.24s ease, border-color 0.24s ease, transform 0.24s ease;
}

.filter-pill span {
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-style: italic;
  opacity: 0.65;
}

.filter-pill:hover {
  border-color: var(--line-strong);
  color: var(--ink);
  background: var(--paper-light);
  transform: translateY(-1px);
}

.filter-pill.active {
  border-color: var(--forest);
  background: var(--forest);
  color: #fbf5e8;
  box-shadow: 0 9px 17px -12px rgba(23, 62, 51, 0.75);
}

.filter-pill:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.filter-pill.active span {
  color: #f3cc8c;
  opacity: 1;
}

.sort-hint {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 8px;
  font-size: 0.72rem;
  letter-spacing: 0.055em;
  color: var(--muted);
  white-space: nowrap;
}

.sort-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}

.archive-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 23px;
}

.archive-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 344px;
  padding: 31px 33px 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 23px;
  background: var(--paper-light);
  color: var(--ink) !important;
  text-decoration: none !important;
  box-shadow: 0 18px 35px -32px rgba(23, 62, 51, 0.48);
  transition: transform 0.34s var(--ease-out), box-shadow 0.34s ease, border-color 0.34s ease;
}

.archive-card::before {
  content: '';
  position: absolute;
  right: -55px;
  bottom: -55px;
  width: 163px;
  height: 163px;
  border-radius: 50%;
  background: var(--note-soft);
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 0.38s ease, transform 0.45s var(--ease-out);
  pointer-events: none;
}

.archive-card:hover {
  transform: translateY(-6px);
  border-color: color-mix(in srgb, var(--note-accent) 42%, var(--line));
  box-shadow: 0 26px 44px -30px rgba(23, 62, 51, 0.38);
}

.archive-card:hover::before {
  opacity: 0.62;
  transform: scale(1);
}

.card-edge {
  position: absolute;
  top: 31px;
  bottom: 27px;
  left: 0;
  width: 3px;
  border-radius: 0 4px 4px 0;
  background: var(--note-accent);
  transform: scaleY(0.2);
  transform-origin: top;
  transition: transform 0.35s var(--ease-out);
}

.archive-card:hover .card-edge {
  transform: scaleY(1);
}

.archive-card-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.archive-index {
  font-family: var(--font-display);
  font-size: 1.57rem;
  font-style: italic;
  font-weight: 450;
  line-height: 1;
  color: var(--note-accent);
}

.archive-category {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border-radius: 999px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.7rem;
  font-weight: 650;
  letter-spacing: 0.06em;
}

.archive-category i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--note-accent);
}

.archive-card-body {
  position: relative;
  z-index: 1;
  margin: 25px 0 25px;
}

.archive-card-body h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.55rem, 2.3vw, 1.93rem);
  font-weight: 750;
  line-height: 1.45;
  letter-spacing: -0.028em;
  color: var(--ink);
  text-wrap: balance;
  transition: color 0.25s ease;
}

.archive-card:hover .archive-card-body h2 {
  color: var(--note-ink);
}

.archive-card-body p {
  max-width: 31em;
  margin: 13px 0 0;
  font-size: 0.88rem;
  line-height: 1.88;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.archive-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  margin-top: 18px;
}

.archive-tags span {
  font-size: 0.69rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.archive-card-foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-top: auto;
  padding-top: 19px;
  border-top: 1px dashed var(--line-strong);
}

.archive-meta {
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-style: italic;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.archive-meta i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
}

.archive-read {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.74rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  color: var(--note-ink);
  white-space: nowrap;
}

.archive-read i {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.78rem;
  font-style: normal;
  transition: transform 0.28s var(--ease-out), background-color 0.28s ease, color 0.28s ease;
}

.archive-card:hover .archive-read i {
  transform: translateX(3px);
  background: var(--note-accent);
  color: #fffaf0;
}

.archive-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
  padding: 58px 20px;
  border: 1px dashed var(--line-strong);
  border-radius: 22px;
  text-align: center;
  color: var(--muted);
}

.archive-empty > span {
  color: var(--accent);
  font-size: 1.4rem;
}

.archive-empty p {
  margin: 0;
  font-size: 0.91rem;
}

.archive-empty button {
  margin-top: 7px;
  padding: 8px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--paper-light);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.77rem;
  cursor: pointer;
}

.archive-starter {
  display: flex;
  align-items: center;
  gap: 19px;
  margin-top: 37px;
  padding: 22px 25px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: rgba(255, 252, 244, 0.6);
}

.starter-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  background: var(--soft-coral);
  color: var(--accent-dark);
  font-size: 1.27rem;
}

.starter-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.starter-copy span {
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.starter-copy h3 {
  margin: 0;
  overflow: hidden;
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 650;
  line-height: 1.5;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ink);
}

.archive-starter > a {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 7px;
  margin-left: auto;
  padding: 10px 17px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--ink) !important;
  font-size: 0.77rem;
  font-weight: 650;
  letter-spacing: 0.025em;
  text-decoration: none !important;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, gap 0.25s ease;
}

.archive-starter > a:hover {
  gap: 11px;
  border-color: var(--forest);
  background: var(--forest);
  color: #fff9ed !important;
}

@media (max-width: 960px) {
  .archive-hero-grid {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-top: 48px;
  }

  .archive-intro > p {
    max-width: 36em;
  }

  .archive-heading h1 {
    font-size: clamp(3.6rem, 9.5vw, 5.1rem);
  }

  .deco-word {
    bottom: -25px;
  }
}

@media (max-width: 760px) {
  .archive-container {
    width: calc(100% - 40px);
  }

  .archive-hero {
    padding: 31px 0 49px;
  }

  .archive-hero-grid {
    margin-top: 41px;
  }

  .archive-heading h1 {
    font-size: clamp(3.24rem, 16vw, 4.2rem);
  }

  .archive-intro > p {
    font-size: 0.9rem;
    line-height: 1.9;
  }

  .archive-numbers {
    gap: 22px;
    margin-top: 25px;
  }

  .archive-number {
    align-items: flex-start;
    flex-direction: column;
    gap: 5px;
  }

  .archive-number strong {
    font-size: 1.55rem;
  }

  .archive-body {
    padding: 31px 0 68px;
  }

  .archive-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 17px;
    margin-bottom: 24px;
  }

  .category-filters {
    gap: 7px;
  }

  .filter-pill {
    min-height: 36px;
    padding: 0 12px;
    font-size: 0.76rem;
  }

  .archive-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .archive-card {
    min-height: 0;
    padding: 25px 24px 22px;
    border-radius: 20px;
  }

  .archive-card-body {
    margin: 21px 0 23px;
  }

  .archive-card-body h2 {
    font-size: 1.52rem;
  }

  .archive-card-body p {
    font-size: 0.86rem;
    line-height: 1.86;
  }

  .archive-card-foot {
    padding-top: 16px;
  }

  .archive-starter {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 26px;
    padding: 19px;
  }

  .starter-copy {
    flex: 1;
    padding-top: 1px;
  }

  .starter-copy h3 {
    max-width: 240px;
    font-size: 1.02rem;
    white-space: normal;
  }

  .archive-starter > a {
    margin-left: 62px;
  }
}
</style>
