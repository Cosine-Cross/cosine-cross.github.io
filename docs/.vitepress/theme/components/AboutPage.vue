<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <div class="about-page">
    <header class="about-hero">
      <div class="about-hero-dots" aria-hidden="true"></div>
      <div class="about-container">
        <nav class="about-crumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span aria-hidden="true">/</span>
          <span>关于</span>
        </nav>

        <div class="about-hero-grid">
          <div class="about-title-block">
            <div class="about-eyebrow"><span></span>ABOUT THIS GARDEN <i>/</i> HELLO THERE</div>
            <h1>你好，我是<br /><span class="about-name">Cosine</span><i>。</i></h1>
            <p class="about-lead">
              一个喜欢把东西弄明白，再认真写下来的开发者。这里是我的公开笔记本，也是我愿意和你分享的小小资料室。
            </p>
            <div class="about-actions">
              <a class="about-btn about-btn-dark" :href="withBase('/notes/')">读读我的笔记 <span aria-hidden="true">→</span></a>
              <a class="about-btn about-btn-line" :href="withBase('/files/')">看看资料库</a>
            </div>
          </div>

          <div class="about-art" aria-hidden="true">
            <div class="about-art-disc"></div>
            <div class="about-art-ring"></div>
            <svg class="about-wave" viewBox="0 0 430 310" fill="none">
              <path d="M12 169C54 169 57 66 111 66C171 66 165 232 230 232C295 232 301 85 372 85C398 85 415 99 426 118" stroke="#173e33" stroke-width="4.5" stroke-linecap="round" />
              <path d="M12 186C54 186 57 83 111 83C171 83 165 249 230 249C295 249 301 102 372 102C398 102 415 116 426 135" stroke="#173e33" stroke-width="1.4" stroke-linecap="round" opacity=".28" />
              <circle cx="330" cy="72" r="11" fill="#e2643f" />
            </svg>
            <div class="about-art-note">
              <span>stay curious.</span>
              <small>— Cosine</small>
            </div>
            <div class="about-stamp">
              <span>WRITE</span>
              <i>✦</i>
              <span>BUILD</span>
              <i>✦</i>
              <span>SHARE</span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Story -->
    <section class="about-story">
      <div class="about-container about-story-grid">
        <div class="story-side">
          <span class="story-no">01 / WHY</span>
          <h2>为什么叫<br />「余弦笔记」？</h2>
          <div class="story-side-rule"></div>
          <span class="story-side-en">a curve of learning</span>
        </div>
        <div class="story-prose">
          <p class="story-opening">
            余弦，是数学里一条有起有落的曲线。它让我想到学习本身：有高峰，也有低谷；有时觉得自己懂了，有时又推倒重来。
          </p>
          <p>
            但每一次回落，都在为下一次上升蓄力。这个小小的知识库，就是想把这些真实的起伏留下来——不只收藏最后的答案，也记下中间的过程与疑问。
          </p>
          <blockquote>
            <span aria-hidden="true">“</span>
            把学到的写下来，<br />它才真正开始属于你。
          </blockquote>
          <p>
            网站叫「余弦笔记」，也希望它像余弦曲线一样，持续延伸。今天是一篇短短的笔记，明天可能是读过的书、做过的小项目，或者一份终于整理好的模板。
          </p>
        </div>
      </div>
    </section>

    <!-- Principles -->
    <section class="about-principles">
      <div class="about-container">
        <header class="principles-head">
          <div>
            <div class="about-eyebrow"><span></span>02 <i>/</i> PRINCIPLES</div>
            <h2>我相信的三件小事。</h2>
          </div>
          <p>它们决定了这里写什么，也决定了什么会被留下来。</p>
        </header>

        <div class="principle-grid">
          <article class="principle-card principle-dark">
            <div class="principle-top"><span class="principle-no">01</span><span class="principle-glyph">✎</span></div>
            <h3>写下来，<br />才算真正拥有。</h3>
            <p>读过和收藏都只是借来的知识。只有用自己的语言讲清楚，它才会长成思考的一部分。</p>
            <div class="principle-foot">WRITE TO THINK <span>→</span></div>
          </article>

          <article class="principle-card principle-light">
            <div class="principle-top"><span class="principle-no">02</span><span class="principle-glyph">◎</span></div>
            <h3>少一点囤积，<br />多一点消化。</h3>
            <p>不追求把每个角落都填满。定期回看、连接与删减，让留下来的每一条都真的有用。</p>
            <div class="principle-foot">LESS, BUT BETTER <span>→</span></div>
          </article>

          <article class="principle-card principle-warm">
            <div class="principle-top"><span class="principle-no">03</span><span class="principle-glyph">✳</span></div>
            <h3>开放分享，<br />让知识流动。</h3>
            <p>笔记公开可读，资料开放下载。如果这里的某句话或某份模板帮到了你，它就多了一点价值。</p>
            <div class="principle-foot">SHARE AND GROW <span>→</span></div>
          </article>
        </div>
      </div>
    </section>

    <!-- What you'll find -->
    <section class="about-find">
      <div class="about-container">
        <div class="find-panel">
          <div class="find-intro">
            <span class="find-kicker">START EXPLORING</span>
            <h2>这里目前有<br />这些好东西。</h2>
            <p>内容会慢慢长大。不着急，一次只把一件小事写清楚。</p>
          </div>
          <div class="find-links">
            <a class="find-card" :href="withBase('/notes/')">
              <span class="find-icon">✎</span>
              <span class="find-copy"><strong>笔记</strong><small>关于学习、整理与创造的长短思考</small></span>
              <span class="find-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="find-card" :href="withBase('/files/')">
              <span class="find-icon find-icon-gold">↓</span>
              <span class="find-copy"><strong>资料库</strong><small>可以直接下载的模板、清单、工具与安装包</small></span>
              <span class="find-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="find-card" href="https://github.com/Cosine-Cross" target="_blank" rel="noopener noreferrer">
              <span class="find-icon find-icon-coral">⌘</span>
              <span class="find-copy"><strong>GitHub</strong><small>在 Cosine-Cross 查看这个知识库的源代码</small></span>
              <span class="find-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  overflow: hidden;
  background: var(--page-bg);
}

.about-container {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

.about-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.165em;
  color: var(--ink-soft);
}

.about-eyebrow > span {
  width: 27px;
  height: 2px;
  background: var(--accent);
}

.about-eyebrow i {
  color: var(--accent);
  font-style: normal;
}

/* ---------- Hero ---------- */
.about-hero {
  position: relative;
  padding: 43px 0 88px;
  overflow: hidden;
  background:
    radial-gradient(circle at 86% 35%, rgba(238, 188, 107, 0.22), transparent 23%),
    linear-gradient(180deg, #f1ecdf 0%, #f7f3e9 100%);
  border-bottom: 1px solid var(--line);
}

.about-hero-dots {
  position: absolute;
  top: 46px;
  right: 5%;
  width: 130px;
  height: 110px;
  background-image: radial-gradient(rgba(23, 62, 51, 0.2) 1.4px, transparent 1.4px);
  background-size: 15px 15px;
  opacity: 0.55;
  -webkit-mask-image: linear-gradient(135deg, black, transparent 92%);
  mask-image: linear-gradient(135deg, black, transparent 92%);
}

.about-crumb {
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

.about-crumb a {
  color: var(--muted) !important;
  text-decoration: none !important;
  transition: color 0.22s ease;
}

.about-crumb a:hover {
  color: var(--accent-dark) !important;
}

.about-crumb > span[aria-hidden] {
  opacity: 0.46;
}

.about-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.07fr) minmax(0, 0.93fr);
  align-items: center;
  gap: 58px;
  margin-top: 67px;
}

.about-title-block .about-eyebrow {
  margin-bottom: 21px;
}

.about-title-block h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.15rem, 5.9vw, 5.15rem);
  font-weight: 800;
  line-height: 1.23;
  letter-spacing: -0.047em;
  color: var(--ink);
}

.about-name {
  position: relative;
  font-family: var(--font-display);
  font-size: 1.1em;
  font-style: italic;
  font-weight: 500;
  letter-spacing: -0.035em;
  color: var(--accent-dark);
}

.about-name::after {
  content: '';
  position: absolute;
  right: 0.02em;
  bottom: 0.035em;
  left: 0.04em;
  height: 0.15em;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'%3E%3Cpath d='M2 5 Q14 0 26 5 T50 5 T74 5 T98 4' fill='none' stroke='%23e9ad50' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center / 100% 100% no-repeat;
}

.about-title-block h1 > i {
  color: var(--accent);
  font-style: normal;
}

.about-lead {
  max-width: 32em;
  margin: 30px 0 0;
  font-size: 1.02rem;
  line-height: 2;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.about-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 33px;
}

.about-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 49px;
  padding: 0 21px;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 650;
  letter-spacing: 0.035em;
  text-decoration: none !important;
  transition: transform 0.27s var(--ease-out), background-color 0.27s ease, box-shadow 0.27s ease, border-color 0.27s ease;
}

.about-btn:hover {
  transform: translateY(-3px);
}

.about-btn-dark {
  color: #fff9ed !important;
  background: var(--forest);
  box-shadow: 0 13px 23px -16px rgba(23, 62, 51, 0.84);
}

.about-btn-dark:hover {
  background: var(--forest-light);
}

.about-btn-dark span {
  color: var(--gold);
  font-size: 1rem;
  transition: transform 0.25s ease;
}

.about-btn-dark:hover span {
  transform: translateX(4px);
}

.about-btn-line {
  border: 1px solid var(--line-strong);
  background: rgba(255, 253, 247, 0.46);
  color: var(--ink) !important;
}

.about-btn-line:hover {
  border-color: var(--ink);
  background: var(--paper-light);
}

/* ---------- About art ---------- */
.about-art {
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 400px;
  justify-self: end;
}

.about-art-disc {
  position: absolute;
  top: 12px;
  right: 11px;
  width: 346px;
  height: 346px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 67% 28%, rgba(255, 244, 214, 0.86), transparent 28%),
    linear-gradient(140deg, #f4e6c6, #efd6a6);
  box-shadow: inset -23px -20px 43px rgba(190, 136, 64, 0.14), 0 30px 40px -33px rgba(89, 73, 43, 0.28);
}

.about-art-disc::before {
  content: '';
  position: absolute;
  inset: 27px;
  border: 1px dashed rgba(122, 92, 44, 0.24);
  border-radius: 50%;
}

.about-art-ring {
  position: absolute;
  top: -3px;
  right: -11px;
  width: 413px;
  height: 413px;
  border-radius: 50%;
  border: 1px solid rgba(23, 62, 51, 0.137);
  clip-path: polygon(0 0, 71% 0, 71% 100%, 0 100%);
}

.about-wave {
  position: absolute;
  top: 65px;
  left: -28px;
  width: 462px;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 2px 0 rgba(255, 248, 222, 0.65));
}

.about-art-note {
  position: absolute;
  right: 22px;
  bottom: 12px;
  display: flex;
  align-items: baseline;
  gap: 7px;
  padding: 12px 19px 13px;
  border: 1px solid rgba(23, 62, 51, 0.1);
  border-radius: 15px;
  background: #fffdf7;
  box-shadow: 0 18px 27px -19px rgba(35, 53, 43, 0.46);
  transform: rotate(-4deg);
}

.about-art-note span {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-style: italic;
  font-weight: 500;
  color: var(--ink);
}

.about-art-note small {
  font-size: 0.63rem;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.about-stamp {
  position: absolute;
  top: 3px;
  left: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 102px;
  height: 106px;
  border-radius: 50%;
  background: var(--forest);
  color: #f8dfb1;
  font-family: var(--font-display);
  font-size: 0.69rem;
  font-style: italic;
  letter-spacing: 0.085em;
  line-height: 1.15;
  box-shadow: inset 0 0 0 4px var(--forest), inset 0 0 0 5px rgba(248, 223, 177, 0.32), 0 15px 23px -15px rgba(23, 62, 51, 0.54);
  transform: rotate(-13deg);
}

.about-stamp i {
  color: #e78b68;
  font-size: 0.54rem;
  font-style: normal;
}

/* ---------- Story ---------- */
.about-story {
  padding: 106px 0 112px;
}

.about-story-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.71fr) minmax(0, 1.29fr);
  gap: 95px;
  align-items: start;
}

.story-side {
  position: sticky;
  top: 110px;
}

.story-no {
  display: inline-block;
  margin-bottom: 20px;
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-style: italic;
  font-weight: 500;
  letter-spacing: 0.07em;
  color: var(--accent-dark);
}

.story-side h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2rem, 3.2vw, 2.77rem);
  font-weight: 750;
  line-height: 1.45;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.story-side-rule {
  width: 56px;
  height: 3px;
  margin-top: 27px;
  background: var(--gold);
  border-radius: 999px;
}

.story-side-en {
  display: block;
  margin-top: 15px;
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-style: italic;
  color: var(--muted);
}

.story-prose > p {
  margin: 0 0 22px;
  font-family: var(--font-serif);
  font-size: 1.055rem;
  line-height: 2.08;
  letter-spacing: 0.008em;
  color: var(--ink-soft);
  text-wrap: pretty;
}

.story-prose .story-opening {
  margin-bottom: 25px;
  color: var(--ink);
  font-size: 1.13rem;
  font-weight: 550;
}

.story-prose .story-opening::first-letter {
  float: left;
  margin: 0.085em 0.12em 0 0;
  font-family: var(--font-serif);
  font-size: 3.88em;
  font-weight: 800;
  line-height: 0.86;
  color: var(--accent-dark);
}

.story-prose blockquote {
  position: relative;
  margin: 36px 0 31px;
  padding: 27px 29px 28px 34px;
  border-left: 3px solid var(--accent);
  border-radius: 0 16px 16px 0;
  background: linear-gradient(to right, rgba(245, 230, 202, 0.56), rgba(250, 242, 224, 0.24));
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 2.3vw, 1.72rem);
  font-weight: 650;
  line-height: 1.76;
  letter-spacing: -0.015em;
  color: var(--forest);
  quotes: none;
}

.story-prose blockquote span {
  position: absolute;
  top: 5px;
  left: 12px;
  font-family: var(--font-display);
  font-size: 3.7rem;
  font-style: italic;
  font-weight: 500;
  line-height: 1;
  color: var(--accent);
  opacity: 0.22;
}

/* ---------- Principles ---------- */
.about-principles {
  padding: 85px 0 97px;
  background: var(--paper-deep);
}

.principles-head {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 24px 45px;
  margin-bottom: 46px;
}

.principles-head .about-eyebrow {
  margin-bottom: 17px;
  color: var(--accent-dark);
}

.principles-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2.15rem, 3.8vw, 3.16rem);
  font-weight: 750;
  line-height: 1.35;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.principles-head > p {
  max-width: 21em;
  margin: 0 0 7px;
  font-size: 0.86rem;
  line-height: 1.9;
  color: var(--muted);
}

.principle-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 21px;
}

.principle-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 389px;
  padding: 30px 29px 27px;
  overflow: hidden;
  border-radius: 24px;
  transition: transform 0.36s var(--ease-out), box-shadow 0.36s ease;
}

.principle-card:hover {
  transform: translateY(-6px);
}

.principle-dark {
  background:
    radial-gradient(circle at 97% 4%, rgba(240, 184, 100, 0.17), transparent 34%),
    var(--forest);
  color: #fbf5e8;
  box-shadow: 0 26px 39px -29px rgba(23, 62, 51, 0.62);
}

.principle-light {
  border: 1px solid rgba(23, 62, 51, 0.095);
  background: #fbf6ea;
  box-shadow: 0 22px 35px -32px rgba(59, 56, 36, 0.36);
}

.principle-warm {
  border: 1px solid rgba(163, 77, 46, 0.1);
  background:
    radial-gradient(circle at 100% 100%, rgba(231, 147, 92, 0.19), transparent 39%),
    #f8e5d7;
  box-shadow: 0 22px 35px -32px rgba(118, 65, 42, 0.32);
}

.principle-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.principle-no {
  font-family: var(--font-display);
  font-size: 1.58rem;
  font-style: italic;
  font-weight: 450;
  line-height: 1;
}

.principle-dark .principle-no {
  color: #f2c682;
}

.principle-light .principle-no {
  color: var(--accent-dark);
}

.principle-warm .principle-no {
  color: #a5432a;
}

.principle-glyph {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  font-size: 1.1rem;
  line-height: 1;
}

.principle-dark .principle-glyph {
  background: rgba(249, 240, 219, 0.09);
  color: #f2c682;
}

.principle-light .principle-glyph {
  background: #edf0e2;
  color: #557545;
}

.principle-warm .principle-glyph {
  background: rgba(255, 248, 235, 0.55);
  color: #b64d2f;
}

.principle-card h3 {
  margin: 39px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.46rem, 2.3vw, 1.81rem);
  font-weight: 700;
  line-height: 1.52;
  letter-spacing: -0.025em;
}

.principle-dark h3 {
  color: #fbf5e9;
}

.principle-card p {
  margin: 17px 0 0;
  font-size: 0.87rem;
  line-height: 1.95;
  color: var(--muted);
}

.principle-dark p {
  color: rgba(248, 242, 230, 0.66);
}

.principle-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 22px;
  border-top: 1px solid rgba(23, 62, 51, 0.11);
  font-family: var(--font-sans);
  font-size: 0.59rem;
  font-weight: 650;
  letter-spacing: 0.16em;
}

.principle-dark .principle-foot {
  border-top-color: rgba(249, 242, 227, 0.14);
  color: #f2c682;
}

.principle-light .principle-foot {
  color: #5e744e;
}

.principle-warm .principle-foot {
  border-top-color: rgba(132, 66, 43, 0.14);
  color: #a5432a;
}

.principle-foot span {
  font-family: var(--font-sans);
  font-size: 0.94rem;
  font-weight: 500;
  line-height: 1;
  transition: transform 0.28s var(--ease-out);
}

.principle-card:hover .principle-foot span {
  transform: translateX(4px);
}

/* ---------- Explore ---------- */
.about-find {
  padding: 87px 0 101px;
}

.find-panel {
  display: grid;
  grid-template-columns: minmax(0, 0.76fr) minmax(0, 1.24fr);
  align-items: center;
  gap: 64px;
}

.find-kicker {
  display: inline-block;
  margin-bottom: 16px;
  font-family: var(--font-sans);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.165em;
  color: var(--accent-dark);
}

.find-intro h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(2rem, 3.3vw, 2.8rem);
  font-weight: 750;
  line-height: 1.46;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.find-intro p {
  max-width: 20em;
  margin: 17px 0 0;
  font-size: 0.87rem;
  line-height: 1.9;
  color: var(--muted);
}

.find-links {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.find-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 17px 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: rgba(255, 253, 247, 0.64);
  color: var(--ink) !important;
  text-decoration: none !important;
  transition: transform 0.3s var(--ease-out), border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
}

.find-card:hover {
  transform: translateX(5px);
  border-color: var(--line-strong);
  background: var(--paper-light);
  box-shadow: 0 19px 27px -27px rgba(23, 62, 51, 0.4);
}

.find-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #dcece2;
  color: #28604e;
  font-size: 1.2rem;
}

.find-icon-gold {
  background: #f8e9c7;
  color: #a47528;
}

.find-icon-coral {
  background: #f8dfd1;
  color: #b04e2f;
  font-size: 1rem;
}

.find-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.find-copy strong {
  font-family: var(--font-serif);
  font-size: 1.07rem;
  font-weight: 700;
  letter-spacing: -0.005em;
  color: var(--ink);
}

.find-copy small {
  font-size: 0.76rem;
  line-height: 1.6;
  color: var(--muted);
}

.find-arrow {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--ink-soft);
  font-size: 0.85rem;
  transition: transform 0.28s var(--ease-out), background-color 0.28s ease, color 0.28s ease, border-color 0.28s ease;
}

.find-card:hover .find-arrow {
  transform: translate(2px, -2px);
  border-color: var(--accent);
  background: var(--accent);
  color: white;
}

@media (max-width: 1040px) {
  .about-hero-grid {
    gap: 30px;
  }

  .about-art {
    max-width: 445px;
  }

  .about-art-disc {
    right: 0;
    width: 310px;
    height: 310px;
  }

  .about-art-ring {
    width: 371px;
    height: 371px;
    right: -3px;
  }

  .about-wave {
    top: 63px;
    left: -31px;
    width: 420px;
  }

  .about-stamp {
    left: -2px;
    width: 91px;
    height: 94px;
    font-size: 0.6rem;
  }

  .about-art-note {
    right: 1px;
    bottom: 18px;
  }

  .about-story-grid {
    gap: 60px;
  }

  .principle-card {
    padding-right: 24px;
    padding-left: 24px;
  }

  .find-panel {
    gap: 40px;
  }
}

@media (max-width: 870px) {
  .about-hero-grid {
    grid-template-columns: 1fr;
    gap: 27px;
    margin-top: 47px;
  }

  .about-title-block {
    max-width: 650px;
  }

  .about-art {
    justify-self: center;
    width: 100%;
    max-width: 460px;
    height: 370px;
  }

  .about-art-disc {
    right: 22px;
  }

  .about-art-ring {
    right: 0;
  }

  .about-art-note {
    right: 0;
  }

  .about-stamp {
    left: 9px;
  }

  .about-story {
    padding: 75px 0 81px;
  }

  .about-story-grid {
    grid-template-columns: 1fr;
    gap: 31px;
  }

  .story-side {
    position: static;
  }

  .story-side h2 {
    font-size: 2.2rem;
  }

  .story-side h2 br {
    display: none;
  }

  .story-side-rule {
    margin-top: 20px;
  }

  .story-side-en {
    display: none;
  }

  .principles-head {
    grid-template-columns: 1fr;
    gap: 17px;
  }

  .principles-head > p {
    max-width: 32em;
    margin-bottom: 0;
  }

  .principle-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .principle-card {
    min-height: 318px;
    padding: 27px 28px 25px;
  }

  .principle-card h3 {
    margin-top: 29px;
    font-size: 1.7rem;
  }

  .principle-card h3 br {
    display: none;
  }

  .principle-card p {
    max-width: 34em;
  }

  .find-panel {
    grid-template-columns: 1fr;
    gap: 31px;
  }

  .find-intro p {
    max-width: 32em;
  }
}

@media (max-width: 600px) {
  .about-container {
    width: calc(100% - 40px);
  }

  .about-hero {
    padding: 31px 0 54px;
  }

  .about-hero-dots {
    top: 30px;
    right: 3%;
    opacity: 0.35;
  }

  .about-hero-grid {
    margin-top: 42px;
    gap: 26px;
  }

  .about-title-block .about-eyebrow {
    margin-bottom: 16px;
    font-size: 0.6rem;
    letter-spacing: 0.12em;
  }

  .about-title-block h1 {
    font-size: clamp(3rem, 15vw, 4rem);
  }

  .about-lead {
    margin-top: 23px;
    font-size: 0.94rem;
    line-height: 1.94;
  }

  .about-actions {
    gap: 10px;
    margin-top: 27px;
  }

  .about-btn {
    min-height: 46px;
    padding: 0 17px;
    font-size: 0.79rem;
  }

  .about-art {
    height: 313px;
    max-width: 350px;
    margin-top: 2px;
  }

  .about-art-disc {
    top: 13px;
    right: 8px;
    width: 255px;
    height: 255px;
  }

  .about-art-disc::before {
    inset: 20px;
  }

  .about-art-ring {
    top: 0;
    right: -9px;
    width: 298px;
    height: 298px;
  }

  .about-wave {
    top: 43px;
    left: -28px;
    width: 352px;
  }

  .about-stamp {
    top: 9px;
    left: 0;
    width: 80px;
    height: 83px;
    gap: 2px;
    font-size: 0.53rem;
  }

  .about-stamp i {
    font-size: 0.46rem;
  }

  .about-art-note {
    right: 3px;
    bottom: 13px;
    padding: 9px 13px;
    border-radius: 12px;
  }

  .about-art-note span {
    font-size: 1.06rem;
  }

  .about-art-note small {
    font-size: 0.56rem;
  }

  .about-story {
    padding: 59px 0 66px;
  }

  .about-story-grid {
    gap: 25px;
  }

  .story-no {
    margin-bottom: 14px;
    font-size: 0.82rem;
  }

  .story-side h2 {
    font-size: 1.95rem;
    line-height: 1.45;
  }

  .story-side h2 br {
    display: inline;
  }

  .story-side-rule {
    width: 44px;
    margin-top: 17px;
  }

  .story-prose > p {
    font-size: 0.99rem;
    line-height: 2.02;
  }

  .story-prose .story-opening {
    font-size: 1.05rem;
  }

  .story-prose blockquote {
    margin: 29px 0 25px;
    padding: 23px 19px 23px 25px;
    border-radius: 0 13px 13px 0;
    font-size: 1.27rem;
  }

  .about-principles {
    padding: 59px 0 64px;
  }

  .principles-head {
    margin-bottom: 30px;
  }

  .principles-head .about-eyebrow {
    margin-bottom: 14px;
    font-size: 0.6rem;
  }

  .principles-head h2 {
    font-size: 2.08rem;
  }

  .principles-head > p {
    font-size: 0.84rem;
  }

  .principle-card {
    min-height: 0;
    padding: 25px 23px 22px;
    border-radius: 21px;
  }

  .principle-card h3 {
    margin-top: 27px;
    font-size: 1.51rem;
    line-height: 1.5;
  }

  .principle-card h3 br {
    display: inline;
  }

  .principle-card p {
    margin-top: 13px;
    font-size: 0.86rem;
    line-height: 1.9;
  }

  .principle-foot {
    margin-top: 25px;
    padding-top: 17px;
    font-size: 0.55rem;
  }

  .about-find {
    padding: 63px 0 71px;
  }

  .find-panel {
    gap: 26px;
  }

  .find-kicker {
    margin-bottom: 12px;
    font-size: 0.6rem;
  }

  .find-intro h2 {
    font-size: 2.02rem;
  }

  .find-intro p {
    margin-top: 13px;
    font-size: 0.85rem;
  }

  .find-card {
    gap: 12px;
    padding: 13px 13px;
    border-radius: 16px;
  }

  .find-icon {
    width: 41px;
    height: 41px;
    border-radius: 12px;
    font-size: 1.08rem;
  }

  .find-copy strong {
    font-size: 0.99rem;
  }

  .find-copy small {
    font-size: 0.69rem;
    line-height: 1.55;
  }

  .find-arrow {
    width: 29px;
    height: 29px;
    font-size: 0.79rem;
  }
}
</style>
