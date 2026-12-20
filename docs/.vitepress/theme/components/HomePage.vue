<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as notes } from '../../data/notes.data'
import { data as files } from '../../data/files.data'
import { accentStyle, formatDate } from '../utils'

const latestNotes = computed(() => notes.slice(0, 3))
const featuredNote = computed(() => latestNotes.value[0])
const sideNotes = computed(() => latestNotes.value.slice(1))
const featuredFiles = computed(() => files.filter((file) => file.featured).slice(0, 3))
const totalMinutes = computed(() => notes.reduce((total, note) => total + note.readingMinutes, 0))

const topics = ['知识管理', '阅读方法', '建站手记', '效率工具', '复盘模板', '持续写作']

function pad(value: number): string {
  return String(value).padStart(2, '0')
}
</script>

<template>
  <div class="home-shell">
    <!-- Opening spread -->
    <section class="hero-section">
      <div class="page-container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow hero-eyebrow">
            <span class="eyebrow-dash"></span>
            <span>PERSONAL KNOWLEDGE BASE</span>
            <span class="eyebrow-sep">/</span>
            <span>EST. 2026</span>
          </div>

          <h1 class="hero-title">
            把学到的，<br />
            写成<span class="hero-mark">自己的<svg class="hero-underline" viewBox="0 0 262 20" fill="none" aria-hidden="true"><path d="M4 14C56 3 145 1 257 8" stroke="currentColor" stroke-width="6" stroke-linecap="round" /></svg></span><span class="hero-period">。</span>
          </h1>

          <p class="hero-lead">
            这里是我的<strong>公开笔记本</strong>，也是一个可以带走资料的小小书库。记录学习、思考与创造，把零散的想法整理成随时可以回来的地方。
          </p>

          <div class="hero-actions">
            <a class="btn btn-primary" :href="withBase('/notes/')">
              <span>开始阅读</span>
              <span class="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a class="btn btn-ghost" :href="withBase('/files/')">
              <span class="btn-plus" aria-hidden="true">＋</span>
              <span>逛逛资料库</span>
            </a>
          </div>

          <div class="hero-stats" aria-label="知识库数据">
            <div class="stat">
              <strong>{{ pad(notes.length) }}</strong>
              <span>篇原创笔记</span>
            </div>
            <i class="stat-divider" aria-hidden="true"></i>
            <div class="stat">
              <strong>{{ pad(files.length) }}</strong>
              <span>份开放资料</span>
            </div>
            <i class="stat-divider" aria-hidden="true"></i>
            <div class="stat">
              <strong>∞</strong>
              <span>持续生长</span>
            </div>
          </div>
        </div>

        <!-- Editorial still life built entirely with HTML & CSS -->
        <div class="hero-art" aria-hidden="true">
          <div class="art-glow"></div>
          <div class="art-dots"></div>
          <div class="paper-back"></div>

          <div class="notebook">
            <div class="tape"></div>
            <div class="binder-holes">
              <span v-for="n in 8" :key="n"></span>
            </div>
            <div class="notebook-head">
              <span class="notebook-no">NOTE Nº 001</span>
              <span class="notebook-series">cosine notes</span>
            </div>
            <div class="notebook-body">
              <div class="note-kicker"><i></i> 今天写下的</div>
              <div class="note-quote">
                把零散的想法，<br />
                养成<span>自己的知识。</span>
              </div>
              <div class="note-list">
                <div class="note-check">
                  <span class="check-box">✓</span>
                  <span class="check-title">收集</span>
                  <span class="check-desc">捕捉值得留下的念头</span>
                </div>
                <div class="note-check">
                  <span class="check-box">✓</span>
                  <span class="check-title">连接</span>
                  <span class="check-desc">让新旧知识彼此照见</span>
                </div>
                <div class="note-check">
                  <span class="check-box">✓</span>
                  <span class="check-title">分享</span>
                  <span class="check-desc">写出来，才算真的懂得</span>
                </div>
              </div>
            </div>
            <div class="notebook-foot">
              <span>VOL. 01 · WINTER 2026</span>
              <span class="signature">cos.</span>
            </div>
          </div>

          <div class="float-file">
            <span class="float-file-icon">PDF</span>
            <span class="float-file-text">
              <strong>知识库启动清单</strong>
              <small>1 页纸 · 可下载</small>
            </span>
            <span class="float-file-dl">↓</span>
          </div>

          <div class="float-chip"><span>✎</span> Markdown 可编辑</div>

          <div class="art-sticker">
            <span>OPEN</span>
            <strong>NOTES</strong>
            <i>✦</i>
          </div>
        </div>
      </div>
    </section>

    <!-- Moving topic ribbon -->
    <div class="topic-ribbon" aria-label="在这里可以读到：知识管理、阅读方法、建站手记、效率工具、复盘模板与持续写作">
      <div class="ribbon-track">
        <div v-for="copy in 2" :key="copy" class="ribbon-group" :aria-hidden="copy === 2">
          <template v-for="topic in topics" :key="topic">
            <span class="ribbon-topic">{{ topic }}</span>
            <span class="ribbon-star">✦</span>
          </template>
        </div>
      </div>
    </div>

    <!-- Recent notes -->
    <section class="section notes-section">
      <div class="page-container">
        <header class="section-head">
          <div class="section-heading">
            <div class="eyebrow section-eyebrow"><span class="eyebrow-number">01</span> RECENT NOTES</div>
            <h2 class="section-title">最近写下的<span class="accent-dot">.</span></h2>
          </div>
          <p class="section-lead">
            一些关于学习、工具与思考的记录。<br />
            不追热点，只写下真正想明白的事。
          </p>
          <a class="text-link" :href="withBase('/notes/')">
            <span>全部笔记</span>
            <span class="text-link-count">{{ pad(notes.length) }} 篇</span>
            <span class="text-link-arrow" aria-hidden="true">→</span>
          </a>
        </header>

        <div class="home-notes-grid">
          <a
            v-if="featuredNote"
            class="featured-note"
            :href="withBase(featuredNote.url)"
            :style="accentStyle(featuredNote.accent)"
          >
            <svg class="featured-wave" viewBox="0 0 560 190" fill="none" aria-hidden="true">
              <path d="M0 116C54 116 57 51 112 51C175 51 163 146 230 146C298 146 301 27 378 27C448 27 441 107 508 107C538 107 548 86 560 69" stroke="currentColor" stroke-width="2" />
              <path d="M0 134C54 134 57 69 112 69C175 69 163 164 230 164C298 164 301 45 378 45C448 45 441 125 508 125C538 125 548 104 560 87" stroke="currentColor" stroke-width="1" opacity=".55" />
            </svg>

            <div class="featured-top">
              <span class="featured-pill"><i></i>{{ featuredNote.category }}</span>
              <span class="featured-serial">01 <small>/ {{ pad(notes.length) }}</small></span>
            </div>

            <div class="featured-content">
              <h3>{{ featuredNote.title }}</h3>
              <p>{{ featuredNote.description }}</p>
            </div>

            <div class="featured-foot">
              <div class="featured-meta">
                <time :datetime="featuredNote.date">{{ formatDate(featuredNote.date) }}</time>
                <span class="meta-dot"></span>
                <span>{{ featuredNote.readingMinutes }} 分钟阅读</span>
              </div>
              <span class="featured-arrow" aria-hidden="true">→</span>
            </div>
          </a>

          <div class="side-notes">
            <a
              v-for="(note, index) in sideNotes"
              :key="note.url"
              class="small-note"
              :href="withBase(note.url)"
              :style="accentStyle(note.accent)"
            >
              <div class="small-note-top">
                <span class="small-note-index">{{ pad(index + 2) }}</span>
                <span class="small-note-category"><i></i>{{ note.category }}</span>
              </div>
              <div class="small-note-content">
                <h3>{{ note.title }}</h3>
                <p>{{ note.description }}</p>
              </div>
              <div class="small-note-foot">
                <div class="small-note-meta">
                  <time :datetime="note.date">{{ formatDate(note.date) }}</time>
                  <span class="meta-dot"></span>
                  <span>{{ note.readingMinutes }} 分钟</span>
                </div>
                <span class="small-note-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          </div>
        </div>

        <p class="notes-footnote">
          <span class="footnote-mark">✳</span>
          目前共 {{ notes.length }} 篇笔记，完整阅读大约需要 {{ totalMinutes }} 分钟。
          <a :href="withBase('/notes/')">挑一篇慢慢读 →</a>
        </p>
      </div>
    </section>

    <!-- File library feature -->
    <section class="section library-section">
      <div class="page-container">
        <div class="library-panel">
          <div class="library-grid-pattern" aria-hidden="true"></div>
          <div class="library-orbit library-orbit-one" aria-hidden="true"></div>
          <div class="library-orbit library-orbit-two" aria-hidden="true"></div>

          <div class="library-copy">
            <div class="eyebrow section-eyebrow light"><span class="eyebrow-number">02</span> OPEN LIBRARY</div>
            <h2 class="library-title">能带走的，<br />不只是<span>灵感。</span></h2>
            <p class="library-lead">
              模板、清单、工具与安装包，都是我愿意分享的实用资源。没有门槛，也不用登录，点一下就能保存到你的设备里。
            </p>
            <div class="library-actions">
              <a class="btn btn-coral" :href="withBase('/files/')">
                <span>打开资料库</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </a>
              <span class="library-count"><strong>{{ pad(files.length) }}</strong> 份资料 · 持续补充</span>
            </div>
          </div>

          <div class="library-files">
            <div class="library-files-label">
              <span>精选下载</span>
              <span>FILE / FORMAT / SIZE</span>
            </div>
            <a
              v-for="(file, index) in featuredFiles"
              :key="file.file"
              class="library-file"
              :href="withBase(file.url)"
              :download="file.file"
              :style="accentStyle(file.tone)"
            >
              <span class="library-file-index">{{ pad(index + 1) }}</span>
              <span class="library-file-icon">{{ file.ext }}</span>
              <span class="library-file-text">
                <strong>{{ file.title }}</strong>
                <small>{{ file.category }} · {{ file.type }} · {{ file.size }}</small>
              </span>
              <span class="library-file-dl" aria-hidden="true">↓</span>
            </a>
            <a class="library-more" :href="withBase('/files/')">
              <span>浏览全部 {{ files.length }} 份资料</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Quiet manifesto -->
    <section class="manifesto-section">
      <div class="page-container manifesto">
        <span class="manifesto-quote" aria-hidden="true">“</span>
        <p class="manifesto-text">
          写作不是把知道的复述一遍，<br />
          而是借由文字，<span>把自己想明白。</span>
        </p>
        <div class="manifesto-sign">
          <span class="manifesto-line"></span>
          余弦手记
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-shell {
  overflow: hidden;
}

.page-container {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

/* ---------- Eyebrow ---------- */
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--ink-soft);
  text-transform: uppercase;
}

.hero-eyebrow {
  margin-bottom: 30px;
}

.eyebrow-dash {
  display: inline-block;
  width: 34px;
  height: 2px;
  background: var(--accent);
}

.eyebrow-sep {
  color: var(--accent);
}

/* ---------- Hero ---------- */
.hero-section {
  position: relative;
  padding: 86px 0 100px;
  background:
    radial-gradient(circle at 83% 26%, rgba(244, 191, 113, 0.24), transparent 25%),
    radial-gradient(circle at 8% 82%, rgba(120, 170, 149, 0.13), transparent 24%);
}

.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(23, 62, 51, 0.11) 0.8px, transparent 0.8px);
  background-size: 23px 23px;
  -webkit-mask-image: linear-gradient(to right, black, transparent 44%);
  mask-image: linear-gradient(to right, black, transparent 44%);
  opacity: 0.36;
  pointer-events: none;
}

.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  align-items: center;
  gap: 46px;
}

.hero-copy {
  padding-bottom: 8px;
}

.hero-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.4rem, 6.1vw, 5.45rem);
  font-weight: 800;
  line-height: 1.19;
  letter-spacing: -0.045em;
  color: var(--ink);
}

.hero-mark {
  position: relative;
  display: inline-block;
  color: var(--accent-dark);
  white-space: nowrap;
}

.hero-underline {
  position: absolute;
  left: 2%;
  bottom: -0.09em;
  width: 98%;
  height: 0.2em;
  color: var(--gold);
  overflow: visible;
}

.hero-period {
  color: var(--ink);
}

.hero-lead {
  max-width: 35em;
  margin: 36px 0 0;
  font-size: 1.08rem;
  line-height: 2;
  letter-spacing: 0.015em;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.hero-lead strong {
  position: relative;
  color: var(--ink);
  font-weight: 700;
  background: linear-gradient(transparent 63%, rgba(240, 184, 93, 0.44) 63%);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 39px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 54px;
  padding: 0 24px;
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 0.94rem;
  font-weight: 650;
  letter-spacing: 0.035em;
  text-decoration: none !important;
  transition: transform 0.28s var(--ease-out), box-shadow 0.28s ease, background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease;
}

.btn:hover {
  transform: translateY(-3px);
}

.btn-primary {
  padding-right: 9px;
  color: #fffaf0 !important;
  background: var(--forest);
  box-shadow: 0 14px 28px -15px rgba(23, 62, 51, 0.85);
}

.btn-primary:hover {
  background: var(--forest-light);
  box-shadow: 0 18px 30px -15px rgba(23, 62, 51, 0.72);
}

.btn-arrow {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  color: var(--forest);
  background: var(--gold-soft);
  font-size: 1.1rem;
  transition: transform 0.28s var(--ease-out), background-color 0.28s ease;
}

.btn:hover .btn-arrow {
  transform: translateX(3px) rotate(-7deg);
  background: var(--gold);
}

.btn-ghost {
  color: var(--ink) !important;
  border: 1px solid var(--line-strong);
  background: rgba(255, 253, 247, 0.45);
}

.btn-ghost:hover {
  border-color: var(--ink);
  background: var(--paper-light);
}

.btn-plus {
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--accent-dark);
  font-size: 0.94rem;
  line-height: 1;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 45px;
}

.stat {
  display: flex;
  align-items: baseline;
  gap: 9px;
  white-space: nowrap;
}

.stat strong {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.stat span {
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.stat-divider {
  width: 1px;
  height: 22px;
  background: var(--line-strong);
}

/* ---------- Hero art ---------- */
.hero-art {
  position: relative;
  width: 100%;
  max-width: 520px;
  height: 550px;
  justify-self: end;
}

.art-glow {
  position: absolute;
  top: -8px;
  right: -3px;
  width: 184px;
  height: 184px;
  border-radius: 50%;
  background: linear-gradient(145deg, #f8c77f, #ed8b62);
  opacity: 0.9;
  box-shadow: inset -14px -16px 34px rgba(196, 88, 53, 0.2);
}

.art-glow::after {
  content: '';
  position: absolute;
  inset: 18px;
  border: 1px dashed rgba(255, 248, 230, 0.55);
  border-radius: 50%;
}

.art-dots {
  position: absolute;
  top: 38px;
  left: -3px;
  width: 96px;
  height: 104px;
  background-image: radial-gradient(var(--forest) 1.6px, transparent 1.6px);
  background-size: 15px 15px;
  opacity: 0.26;
}

.paper-back {
  position: absolute;
  top: 68px;
  left: 67px;
  width: 384px;
  height: 448px;
  border-radius: 20px;
  background-color: #d4e3d8;
  background-image: radial-gradient(rgba(23, 62, 51, 0.24) 1px, transparent 1px);
  background-size: 16px 16px;
  border: 1px solid rgba(23, 62, 51, 0.12);
  box-shadow: 12px 22px 40px -26px rgba(23, 44, 36, 0.42);
  transform: rotate(-7.3deg);
}

.notebook {
  position: absolute;
  top: 27px;
  left: 58px;
  display: flex;
  flex-direction: column;
  width: 390px;
  height: 490px;
  padding: 33px 34px 25px 63px;
  border-radius: 8px 17px 17px 8px;
  background-color: #fffdf6;
  background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 38px, rgba(23, 62, 51, 0.052) 39px);
  box-shadow:
    0 2px 1px rgba(255, 255, 255, 0.8) inset,
    0 34px 60px -25px rgba(30, 52, 42, 0.48),
    0 12px 22px -16px rgba(30, 52, 42, 0.28);
  transform: rotate(2.2deg);
  animation: notebook-float 7s ease-in-out infinite;
}

.notebook::after {
  content: '';
  position: absolute;
  inset: 8px 8px 8px 9px;
  border: 1px solid rgba(23, 62, 51, 0.075);
  border-radius: 3px 12px 12px 3px;
  pointer-events: none;
}

.tape {
  position: absolute;
  top: -18px;
  left: 132px;
  z-index: 2;
  width: 120px;
  height: 36px;
  background: rgba(239, 188, 104, 0.82);
  box-shadow: 0 4px 8px rgba(93, 65, 24, 0.1);
  transform: rotate(-3.5deg);
  clip-path: polygon(4% 0, 100% 2%, 97% 21%, 100% 42%, 96% 63%, 99% 83%, 95% 100%, 0 97%, 3% 76%, 0 57%, 4% 37%, 1% 18%);
}

.binder-holes {
  position: absolute;
  top: 47px;
  bottom: 45px;
  left: 17px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.binder-holes span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--page-bg);
  box-shadow: inset 1px 2px 3px rgba(23, 62, 51, 0.22), 0 1px 0 rgba(255, 255, 255, 0.9);
}

.notebook-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px dashed rgba(23, 62, 51, 0.25);
  font-family: var(--font-sans);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.notebook-series {
  font-family: var(--font-display);
  font-size: 0.76rem;
  font-weight: 500;
  font-style: italic;
  letter-spacing: 0.04em;
  text-transform: lowercase;
  color: var(--accent-dark);
}

.notebook-body {
  flex: 1;
  padding-top: 26px;
}

.note-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.68rem;
  font-weight: 650;
  letter-spacing: 0.13em;
  color: var(--accent-dark);
}

.note-kicker i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

.note-quote {
  margin-top: 11px;
  font-family: var(--font-serif);
  font-size: 1.8rem;
  font-weight: 750;
  line-height: 1.56;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.note-quote span {
  background: linear-gradient(transparent 62%, rgba(239, 183, 95, 0.48) 62%, rgba(239, 183, 95, 0.48) 91%, transparent 91%);
  padding: 0 2px;
}

.note-list {
  display: grid;
  gap: 10px;
  margin-top: 24px;
}

.note-check {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.4;
}

.check-box {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: var(--forest);
  color: #fffaf0;
  font-size: 0.66rem;
  line-height: 1;
}

.check-title {
  font-size: 0.77rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--ink);
}

.check-desc {
  margin-left: 2px;
  font-size: 0.72rem;
  color: var(--muted);
}

.notebook-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px dashed rgba(23, 62, 51, 0.17);
  font-family: var(--font-sans);
  font-size: 0.52rem;
  font-weight: 650;
  letter-spacing: 0.15em;
  color: var(--muted);
}

.signature {
  margin-bottom: -7px;
  font-family: var(--font-display);
  font-size: 1.62rem;
  font-style: italic;
  font-weight: 500;
  letter-spacing: -0.03em;
  color: var(--accent-dark);
}

.float-file {
  position: absolute;
  left: -20px;
  bottom: 6px;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 302px;
  padding: 12px 13px;
  border: 1px solid rgba(23, 62, 51, 0.1);
  border-radius: 16px;
  background: #fffdf7;
  box-shadow: 0 20px 32px -16px rgba(30, 52, 42, 0.38);
  transform: rotate(-3.2deg);
  animation: file-float 6s ease-in-out infinite;
}

.float-file-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 46px;
  height: 50px;
  border-radius: 9px 15px 9px 9px;
  background: #f9dace;
  color: #9c4026;
  font-family: var(--font-display);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.035em;
}

.float-file-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.float-file-text strong {
  font-size: 0.82rem;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--ink);
}

.float-file-text small {
  font-size: 0.66rem;
  color: var(--muted);
}

.float-file-dl {
  display: grid;
  place-items: center;
  flex: none;
  width: 31px;
  height: 31px;
  border-radius: 50%;
  background: var(--forest);
  color: #fff9ed;
  font-size: 0.88rem;
}

.float-chip {
  position: absolute;
  right: -15px;
  bottom: 80px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 15px;
  border: 1px solid rgba(255, 250, 240, 0.17);
  border-radius: 999px;
  background: var(--forest);
  color: #fff9ed;
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 550;
  letter-spacing: 0.03em;
  box-shadow: 0 16px 24px -14px rgba(23, 62, 51, 0.72);
  transform: rotate(4.5deg);
  animation: chip-float 6.5s ease-in-out infinite;
}

.float-chip span {
  color: var(--gold);
  font-size: 0.88rem;
}

.art-sticker {
  position: absolute;
  top: 4px;
  right: 1px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff8e8;
  font-family: var(--font-sans);
  line-height: 1.08;
  box-shadow: 0 14px 22px -13px rgba(173, 62, 31, 0.7), inset 0 0 0 4px var(--accent), inset 0 0 0 5px rgba(255, 248, 232, 0.45);
  transform: rotate(10deg);
}

.art-sticker span {
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.19em;
  margin-bottom: 4px;
}

.art-sticker strong {
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-weight: 650;
  letter-spacing: 0.045em;
}

.art-sticker i {
  position: absolute;
  top: 11px;
  right: 21px;
  font-style: normal;
  font-size: 0.6rem;
  color: var(--gold-soft);
}

@keyframes notebook-float {
  0%, 100% { transform: rotate(2.2deg) translateY(0); }
  50% { transform: rotate(1.65deg) translateY(-8px); }
}

@keyframes file-float {
  0%, 100% { transform: rotate(-3.2deg) translateY(0); }
  50% { transform: rotate(-2.4deg) translateY(-7px); }
}

@keyframes chip-float {
  0%, 100% { transform: rotate(4.5deg) translateY(0); }
  50% { transform: rotate(3.5deg) translateY(-6px); }
}

/* ---------- Ribbon ---------- */
.topic-ribbon {
  position: relative;
  overflow: hidden;
  padding: 16px 0;
  background: var(--forest);
  color: #f8f2e4;
  transform: rotate(-0.8deg) scale(1.015);
  box-shadow: 0 12px 24px -20px rgba(23, 62, 51, 0.7);
}

.ribbon-track {
  display: flex;
  width: max-content;
  animation: ribbon-move 32s linear infinite;
}

.topic-ribbon:hover .ribbon-track {
  animation-play-state: paused;
}

.ribbon-group {
  display: flex;
  align-items: center;
  flex: none;
}

.ribbon-topic {
  padding: 0 26px;
  font-family: var(--font-serif);
  font-size: 0.96rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  white-space: nowrap;
}

.ribbon-star {
  color: var(--gold);
  font-size: 0.74rem;
}

@keyframes ribbon-move {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* ---------- Shared section ---------- */
.section {
  position: relative;
  padding: 112px 0;
}

.section-head {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 24px 40px;
  margin-bottom: 48px;
}

.section-heading {
  grid-column: 1;
}

.section-eyebrow {
  margin-bottom: 18px;
  color: var(--accent-dark);
}

.eyebrow-number {
  display: inline-grid;
  place-items: center;
  height: 24px;
  padding: 0 8px;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.section-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.2rem, 4vw, 3.35rem);
  font-weight: 750;
  line-height: 1.28;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.accent-dot {
  color: var(--accent);
}

.section-lead {
  grid-column: 2;
  grid-row: 1;
  align-self: end;
  margin: 0 0 7px;
  font-size: 0.9rem;
  line-height: 1.9;
  color: var(--muted);
}

.text-link {
  grid-column: 2;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  justify-self: end;
  margin-bottom: 2px;
  font-size: 0.83rem;
  font-weight: 650;
  letter-spacing: 0.03em;
  color: var(--ink) !important;
  text-decoration: none !important;
}

.text-link-count {
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--paper-deep);
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 0.76rem;
}

.text-link-arrow {
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--accent-dark);
  transition: transform 0.25s var(--ease-out), background-color 0.25s ease, color 0.25s ease;
}

.text-link:hover .text-link-arrow {
  transform: translateX(4px);
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}

/* ---------- Notes ---------- */
.notes-section {
  background: var(--page-bg);
}

.notes-section .section-lead {
  display: block;
}

.notes-section .text-link {
  display: none;
}

.home-notes-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.16fr) minmax(0, 0.84fr);
  gap: 24px;
  align-items: stretch;
}

.featured-note {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 488px;
  padding: 38px 38px 32px;
  overflow: hidden;
  border-radius: 26px;
  color: #f9f3e6 !important;
  background:
    radial-gradient(circle at 93% 8%, rgba(232, 175, 87, 0.17), transparent 26%),
    var(--forest);
  text-decoration: none !important;
  box-shadow: 0 30px 48px -37px rgba(23, 62, 51, 0.8);
  transition: transform 0.38s var(--ease-out), box-shadow 0.38s ease;
}

.featured-note::before {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255, 250, 239, 0.1);
  border-radius: inherit;
  pointer-events: none;
}

.featured-note:hover {
  transform: translateY(-6px);
  box-shadow: 0 38px 55px -35px rgba(23, 62, 51, 0.72);
}

.featured-wave {
  position: absolute;
  right: -22px;
  bottom: 47px;
  width: 108%;
  height: auto;
  color: rgba(247, 211, 145, 0.3);
  pointer-events: none;
}

.featured-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.featured-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 13px;
  border: 1px solid rgba(255, 247, 231, 0.16);
  border-radius: 999px;
  background: rgba(255, 247, 231, 0.08);
  color: #f9edda;
  font-size: 0.72rem;
  font-weight: 550;
  letter-spacing: 0.08em;
}

.featured-pill i,
.small-note-category i {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--note-accent, var(--accent));
}

.featured-pill i {
  background: var(--gold);
}

.featured-serial {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-style: italic;
  font-weight: 400;
  color: #f2c780;
}

.featured-serial small {
  font-family: var(--font-sans);
  font-size: 0.68rem;
  font-style: normal;
  letter-spacing: 0.06em;
  color: rgba(249, 243, 230, 0.56);
}

.featured-content {
  position: relative;
  z-index: 1;
  margin: auto 0;
  padding: 48px 0 36px;
}

.featured-content h3 {
  max-width: 11.5em;
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.1rem, 3.6vw, 2.9rem);
  font-weight: 700;
  line-height: 1.37;
  letter-spacing: -0.035em;
  color: #fbf5e9;
  text-wrap: balance;
}

.featured-content p {
  max-width: 32em;
  margin: 22px 0 0;
  font-size: 0.94rem;
  line-height: 1.95;
  color: rgba(248, 243, 231, 0.72);
  text-wrap: pretty;
}

.featured-foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 22px;
  border-top: 1px solid rgba(249, 243, 230, 0.15);
}

.featured-meta,
.small-note-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 0.91rem;
  font-style: italic;
  letter-spacing: 0.03em;
  color: rgba(249, 243, 230, 0.68);
}

.meta-dot {
  display: inline-block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}

.featured-arrow {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--forest);
  font-family: var(--font-sans);
  font-size: 1.15rem;
  transition: transform 0.32s var(--ease-out), background-color 0.32s ease;
}

.featured-note:hover .featured-arrow {
  transform: rotate(-12deg) scale(1.06);
  background: #f8d591;
}

.side-notes {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.small-note {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 27px 29px 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 23px;
  background: var(--paper-light);
  color: var(--ink) !important;
  text-decoration: none !important;
  box-shadow: 0 18px 30px -29px rgba(23, 62, 51, 0.4);
  transition: transform 0.32s var(--ease-out), border-color 0.32s ease, box-shadow 0.32s ease;
}

.small-note::before {
  content: '';
  position: absolute;
  top: 0;
  left: 29px;
  width: 44px;
  height: 3px;
  border-radius: 0 0 4px 4px;
  background: var(--note-accent);
  transition: width 0.32s var(--ease-out);
}

.small-note:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--note-accent) 46%, var(--line));
  box-shadow: 0 24px 35px -27px rgba(23, 62, 51, 0.45);
}

.small-note:hover::before {
  width: 88px;
}

.small-note-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.small-note-index {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-style: italic;
  line-height: 1;
  color: var(--note-accent);
}

.small-note-category {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.small-note-content {
  margin-top: 17px;
}

.small-note-content h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.26rem, 1.8vw, 1.48rem);
  font-weight: 700;
  line-height: 1.48;
  letter-spacing: -0.025em;
  color: var(--ink);
  transition: color 0.25s ease;
}

.small-note:hover .small-note-content h3 {
  color: var(--note-ink);
}

.small-note-content p {
  display: -webkit-box;
  margin: 9px 0 0;
  overflow: hidden;
  font-size: 0.83rem;
  line-height: 1.8;
  color: var(--muted);
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.small-note-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 17px;
}

.small-note-meta {
  font-size: 0.82rem;
  color: var(--muted);
}

.small-note-arrow {
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--note-ink);
  font-size: 0.86rem;
  transition: transform 0.28s var(--ease-out), background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease;
}

.small-note:hover .small-note-arrow {
  transform: translate(2px, -2px);
  border-color: var(--note-accent);
  background: var(--note-accent);
  color: #fffdf6;
}

.notes-footnote {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin: 35px 0 0;
  font-size: 0.8rem;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.footnote-mark {
  color: var(--accent);
  font-size: 0.9rem;
}

.notes-footnote a {
  margin-left: 4px;
  font-weight: 600;
  color: var(--accent-dark) !important;
  text-decoration: none !important;
  border-bottom: 1px solid color-mix(in srgb, var(--accent-dark) 38%, transparent);
}

.notes-footnote a:hover {
  border-bottom-color: var(--accent-dark);
}

/* ---------- Library feature ---------- */
.library-section {
  padding-top: 20px;
  padding-bottom: 20px;
}

.library-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.02fr);
  align-items: center;
  gap: 64px;
  padding: 75px 68px;
  overflow: hidden;
  border-radius: 32px;
  background:
    radial-gradient(circle at 7% 12%, rgba(238, 172, 88, 0.13), transparent 28%),
    radial-gradient(circle at 95% 93%, rgba(104, 175, 153, 0.16), transparent 29%),
    #163a30;
  box-shadow: 0 40px 60px -44px rgba(23, 62, 51, 0.68);
}

.library-grid-pattern {
  position: absolute;
  top: -36px;
  right: -32px;
  width: 265px;
  height: 220px;
  background-image: radial-gradient(rgba(248, 242, 228, 0.2) 1.2px, transparent 1.2px);
  background-size: 17px 17px;
  transform: rotate(8deg);
  pointer-events: none;
}

.library-orbit {
  position: absolute;
  border: 1px solid rgba(247, 239, 222, 0.08);
  border-radius: 50%;
  pointer-events: none;
}

.library-orbit-one {
  right: -115px;
  bottom: -195px;
  width: 460px;
  height: 460px;
}

.library-orbit-two {
  right: -50px;
  bottom: -124px;
  width: 330px;
  height: 330px;
}

.library-copy,
.library-files {
  position: relative;
  z-index: 1;
}

.section-eyebrow.light {
  color: #f1c680;
}

.library-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.3rem, 4vw, 3.6rem);
  font-weight: 720;
  line-height: 1.36;
  letter-spacing: -0.04em;
  color: #fbf5e8;
}

.library-title span {
  position: relative;
  color: #f5c37d;
  font-style: italic;
}

.library-title span::after {
  content: '';
  position: absolute;
  right: 0.1em;
  bottom: 0.04em;
  left: 0.02em;
  height: 0.17em;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'%3E%3Cpath d='M2 5 Q14 0 26 5 T50 5 T74 5 T98 4' fill='none' stroke='%23e77550' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center / 100% 100% no-repeat;
  opacity: 0.82;
}

.library-lead {
  max-width: 29em;
  margin: 25px 0 0;
  font-size: 0.96rem;
  line-height: 1.95;
  color: rgba(247, 241, 228, 0.7);
  text-wrap: pretty;
}

.library-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  margin-top: 36px;
}

.btn-coral {
  padding-right: 9px;
  color: #fffaf2 !important;
  background: var(--accent);
  box-shadow: 0 15px 25px -16px rgba(5, 19, 15, 0.7);
}

.btn-coral:hover {
  background: #ec7451;
}

.btn-coral .btn-arrow {
  background: rgba(255, 250, 242, 0.16);
  color: #fffaf2;
}

.btn-coral:hover .btn-arrow {
  background: #fff9ee;
  color: var(--accent-dark);
}

.library-count {
  font-size: 0.78rem;
  letter-spacing: 0.035em;
  color: rgba(249, 243, 231, 0.56);
}

.library-count strong {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  font-weight: 500;
  color: #f5c37d;
}

.library-files {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.library-files-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 3px 8px;
  font-family: var(--font-sans);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: rgba(247, 240, 226, 0.44);
}

.library-file {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 16px 15px 16px 17px;
  border: 1px solid rgba(255, 248, 234, 0.07);
  border-radius: 18px;
  background: #fffbf1;
  color: var(--ink) !important;
  text-decoration: none !important;
  box-shadow: 0 13px 23px -17px rgba(0, 0, 0, 0.52);
  transition: transform 0.3s var(--ease-out), background-color 0.3s ease, box-shadow 0.3s ease;
}

.library-file:nth-of-type(2) {
  background: #fbf5e8;
}

.library-file:nth-of-type(3) {
  background: #fffdf8;
}

.library-file:hover {
  transform: translateX(5px) rotate(-0.45deg);
  background: #ffffff;
  box-shadow: 0 18px 28px -17px rgba(0, 0, 0, 0.55);
}

.library-file-index {
  display: none;
}

.library-file-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 52px;
  border-radius: 9px 16px 9px 9px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.035em;
}

.library-file-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.library-file-text strong {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.library-file-text small {
  overflow: hidden;
  font-size: 0.68rem;
  letter-spacing: 0.025em;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--muted);
}

.library-file-dl {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--ink);
  font-size: 0.93rem;
  transition: background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease, transform 0.28s ease;
}

.library-file:hover .library-file-dl {
  border-color: var(--accent);
  background: var(--accent);
  color: white;
  transform: translateY(2px);
}

.library-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  align-self: center;
  margin-top: 9px;
  padding: 7px 10px;
  font-size: 0.78rem;
  font-weight: 550;
  letter-spacing: 0.04em;
  color: #f5c787 !important;
  text-decoration: none !important;
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s ease, gap 0.25s ease;
}

.library-more:hover {
  gap: 13px;
  border-bottom-color: rgba(245, 199, 135, 0.5);
}

/* ---------- Manifesto ---------- */
.manifesto-section {
  padding: 124px 0 132px;
}

.manifesto {
  position: relative;
  max-width: 920px;
  text-align: center;
}

.manifesto-quote {
  display: block;
  height: 52px;
  font-family: var(--font-display);
  font-size: 6.6rem;
  font-weight: 500;
  line-height: 1;
  color: var(--accent);
  opacity: 0.9;
}

.manifesto-text {
  margin: 24px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.68rem, 3.2vw, 2.65rem);
  font-weight: 650;
  line-height: 1.72;
  letter-spacing: -0.018em;
  color: var(--ink);
}

.manifesto-text span {
  color: var(--accent-dark);
  background: linear-gradient(transparent 68%, rgba(240, 184, 93, 0.36) 68%);
}

.manifesto-sign {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  margin-top: 29px;
  font-family: var(--font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.manifesto-line {
  width: 34px;
  height: 1px;
  background: var(--accent);
}

/* ---------- Responsive ---------- */
@media (max-width: 1080px) {
  .hero-grid {
    gap: 24px;
  }

  .notebook {
    left: 42px;
  }

  .paper-back {
    left: 51px;
  }

  .float-file {
    left: -10px;
  }

  .library-panel {
    gap: 42px;
    padding: 64px 48px;
  }
}

@media (max-width: 960px) {
  .hero-section {
    padding: 64px 0 72px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-copy {
    max-width: 660px;
  }

  .hero-art {
    justify-self: center;
    margin-top: 26px;
  }

  .section {
    padding: 86px 0;
  }

  .home-notes-grid {
    grid-template-columns: 1fr;
  }

  .featured-note {
    min-height: 420px;
  }

  .featured-content h3 {
    max-width: none;
  }

  .side-notes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
  }

  .library-panel {
    grid-template-columns: 1fr;
    gap: 46px;
    padding: 58px 46px;
  }

  .library-copy {
    max-width: 570px;
  }

  .library-files {
    max-width: 600px;
  }
}

@media (max-width: 680px) {
  .page-container {
    width: calc(100% - 40px);
  }

  .hero-section {
    padding: 43px 0 58px;
  }

  .hero-eyebrow {
    margin-bottom: 23px;
    font-size: 0.63rem;
    letter-spacing: 0.12em;
  }

  .eyebrow-dash {
    width: 23px;
  }

  .hero-title {
    font-size: clamp(2.92rem, 14.2vw, 4rem);
    line-height: 1.24;
  }

  .hero-lead {
    margin-top: 25px;
    font-size: 0.99rem;
    line-height: 1.95;
  }

  .hero-actions {
    margin-top: 30px;
    gap: 11px;
  }

  .btn {
    min-height: 50px;
    padding: 0 19px;
    font-size: 0.88rem;
  }

  .btn-primary {
    padding-right: 7px;
  }

  .btn-arrow {
    width: 36px;
    height: 36px;
  }

  .hero-stats {
    gap: 14px;
    margin-top: 36px;
  }

  .stat {
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }

  .stat strong {
    font-size: 1.6rem;
  }

  .stat span {
    font-size: 0.66rem;
    letter-spacing: 0.02em;
  }

  .stat-divider {
    height: 37px;
  }

  .hero-art {
    width: min(100%, 430px);
    height: 476px;
    margin-top: 19px;
  }

  .art-glow {
    right: 0;
    width: 139px;
    height: 139px;
  }

  .art-dots {
    top: 26px;
    left: 2px;
    width: 73px;
    height: 85px;
    background-size: 13px 13px;
  }

  .notebook {
    top: 23px;
    left: 50%;
    width: 319px;
    height: 412px;
    margin-left: -166px;
    padding: 28px 25px 21px 52px;
  }

  .paper-back {
    top: 53px;
    left: 50%;
    width: 313px;
    height: 378px;
    margin-left: -177px;
  }

  .tape {
    top: -16px;
    left: 108px;
    width: 97px;
    height: 31px;
  }

  .binder-holes {
    top: 38px;
    bottom: 36px;
    left: 14px;
  }

  .binder-holes span {
    width: 12px;
    height: 12px;
  }

  .notebook-head {
    padding-bottom: 11px;
    font-size: 0.5rem;
  }

  .notebook-series {
    font-size: 0.68rem;
  }

  .notebook-body {
    padding-top: 19px;
  }

  .note-kicker {
    font-size: 0.6rem;
  }

  .note-quote {
    margin-top: 8px;
    font-size: 1.49rem;
  }

  .note-list {
    gap: 7px;
    margin-top: 17px;
  }

  .check-box {
    width: 16px;
    height: 16px;
    font-size: 0.58rem;
  }

  .check-title {
    font-size: 0.7rem;
  }

  .check-desc {
    font-size: 0.63rem;
  }

  .notebook-foot {
    font-size: 0.46rem;
  }

  .signature {
    font-size: 1.4rem;
  }

  .art-sticker {
    top: 7px;
    right: -1px;
    width: 79px;
    height: 79px;
  }

  .art-sticker strong {
    font-size: 0.86rem;
  }

  .art-sticker span {
    font-size: 0.48rem;
  }

  .float-file {
    left: -2px;
    bottom: 4px;
    width: 248px;
    gap: 9px;
    padding: 10px;
  }

  .float-file-icon {
    width: 38px;
    height: 42px;
    font-size: 0.66rem;
  }

  .float-file-text strong {
    font-size: 0.72rem;
  }

  .float-file-text small {
    font-size: 0.6rem;
  }

  .float-file-dl {
    width: 27px;
    height: 27px;
    font-size: 0.76rem;
  }

  .float-chip {
    right: -2px;
    bottom: 69px;
    padding: 8px 11px;
    font-size: 0.62rem;
  }

  .topic-ribbon {
    padding: 13px 0;
  }

  .ribbon-topic {
    padding: 0 19px;
    font-size: 0.85rem;
  }

  .section {
    padding: 70px 0;
  }

  .section-head {
    display: block;
    margin-bottom: 31px;
  }

  .section-eyebrow {
    margin-bottom: 14px;
  }

  .section-title {
    font-size: 2.3rem;
  }

  .section-lead {
    margin-top: 17px;
    font-size: 0.86rem;
  }

  .featured-note {
    min-height: 410px;
    padding: 29px 25px 25px;
    border-radius: 22px;
  }

  .featured-serial {
    font-size: 1.17rem;
  }

  .featured-content {
    padding: 36px 0 29px;
  }

  .featured-content h3 {
    font-size: 2rem;
  }

  .featured-content p {
    margin-top: 16px;
    font-size: 0.88rem;
    line-height: 1.86;
  }

  .featured-arrow {
    width: 41px;
    height: 41px;
  }

  .side-notes {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .small-note {
    padding: 23px 23px 21px;
    border-radius: 20px;
  }

  .small-note::before {
    left: 23px;
  }

  .small-note-content {
    margin-top: 13px;
  }

  .small-note-content h3 {
    font-size: 1.32rem;
  }

  .small-note-foot {
    padding-top: 13px;
  }

  .notes-footnote {
    flex-wrap: wrap;
    margin-top: 26px;
    font-size: 0.75rem;
    line-height: 1.8;
    text-align: center;
  }

  .library-section {
    padding: 18px 0;
  }

  .library-panel {
    gap: 37px;
    padding: 43px 24px 35px;
    border-radius: 26px;
  }

  .library-title {
    font-size: 2.4rem;
  }

  .library-lead {
    margin-top: 19px;
    font-size: 0.9rem;
    line-height: 1.88;
  }

  .library-actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 17px;
    margin-top: 28px;
  }

  .library-file {
    gap: 11px;
    padding: 13px 12px;
    border-radius: 15px;
  }

  .library-file-icon {
    width: 42px;
    height: 46px;
    font-size: 0.73rem;
  }

  .library-file-text strong {
    font-size: 0.92rem;
  }

  .library-file-text small {
    font-size: 0.62rem;
  }

  .library-file-dl {
    width: 32px;
    height: 32px;
    font-size: 0.82rem;
  }

  .library-files-label {
    font-size: 0.56rem;
  }

  .manifesto-section {
    padding: 82px 0 90px;
  }

  .manifesto-text {
    margin-top: 16px;
    font-size: 1.56rem;
    line-height: 1.75;
  }

  .manifesto-sign {
    margin-top: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .notebook,
  .float-file,
  .float-chip,
  .ribbon-track {
    animation: none;
  }
}
</style>
