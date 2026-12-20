<script setup lang="ts">
import { withBase } from 'vitepress'

const year = 2026

function scrollToTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-glow" aria-hidden="true"></div>
    <div class="footer-container">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-logo-link" :href="withBase('/')" aria-label="余弦笔记首页">
            <img :src="withBase('/logo.svg')" width="48" height="48" alt="" />
            <span class="footer-logo-text">
              <strong>余弦笔记</strong>
              <small>COSINE NOTES</small>
            </span>
          </a>
          <p>收藏想法，也分享资料。<br />让每一条笔记，都有下一次被用到的机会。</p>
          <div class="footer-motto"><span>✳</span> 保持好奇，持续写作</div>
        </div>

        <div class="footer-columns">
          <div class="footer-col">
            <div class="footer-col-title">探索</div>
            <a :href="withBase('/')">首页</a>
            <a :href="withBase('/notes/')">全部笔记</a>
            <a :href="withBase('/files/')">资料库</a>
            <a :href="withBase('/about')">关于本站</a>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">找到我</div>
            <a href="https://github.com/Cosine-Cross" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
            <a :href="withBase('/notes/github-pages-guide')">建站手记</a>
            <a :href="withBase('/notes/markdown-reference')">Markdown 速查</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ year }} 余弦笔记 · 由 Cosine 认真维护</span>
        <span class="footer-built">用 VitePress 构建 <i>·</i> 在 GitHub Pages 上生长</span>
        <a class="footer-top-link" :href="withBase('/')" @click.prevent="scrollToTop">回到顶部 ↑</a>
      </div>
    </div>
    <div class="footer-watermark" aria-hidden="true">cosine notes</div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  overflow: hidden;
  padding: 82px 0 0;
  background:
    radial-gradient(circle at 9% 8%, rgba(227, 106, 72, 0.12), transparent 24%),
    #122f27;
  color: #f7f1e4;
}

.site-footer-glow {
  position: absolute;
  top: -190px;
  right: -145px;
  width: 500px;
  height: 500px;
  border: 1px solid rgba(246, 237, 220, 0.055);
  border-radius: 50%;
  pointer-events: none;
}

.site-footer-glow::before,
.site-footer-glow::after {
  content: '';
  position: absolute;
  border: 1px solid rgba(246, 237, 220, 0.055);
  border-radius: 50%;
}

.site-footer-glow::before {
  inset: 62px;
}

.site-footer-glow::after {
  inset: 128px;
}

.footer-container {
  position: relative;
  z-index: 1;
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  gap: 60px;
  padding-bottom: 53px;
}

.footer-brand {
  max-width: 420px;
}

.footer-logo-link {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  color: #f9f4e9 !important;
  text-decoration: none !important;
}

.footer-logo-link img {
  border-radius: 15px;
  box-shadow: 0 0 0 1px rgba(255, 248, 236, 0.13);
}

.footer-logo-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.footer-logo-text strong {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.035em;
}

.footer-logo-text small {
  font-family: var(--font-sans);
  font-size: 0.55rem;
  font-weight: 650;
  letter-spacing: 0.23em;
  color: #e8bf80;
}

.footer-brand p {
  margin: 24px 0 0;
  font-size: 0.9rem;
  line-height: 1.95;
  color: rgba(247, 241, 228, 0.62);
}

.footer-motto {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 23px;
  padding: 7px 13px;
  border: 1px solid rgba(247, 240, 225, 0.1);
  border-radius: 999px;
  font-size: 0.67rem;
  letter-spacing: 0.07em;
  color: rgba(247, 241, 228, 0.67);
}

.footer-motto span {
  color: #f0a07e;
  font-size: 0.78rem;
}

.footer-columns {
  display: flex;
  gap: 92px;
  padding-right: 35px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13px;
  min-width: 95px;
}

.footer-col-title {
  margin-bottom: 8px;
  font-size: 0.68rem;
  font-weight: 650;
  letter-spacing: 0.17em;
  color: #edc386;
}

.footer-col a {
  position: relative;
  font-size: 0.84rem;
  letter-spacing: 0.035em;
  color: rgba(247, 241, 228, 0.72) !important;
  text-decoration: none !important;
  transition: color 0.23s ease, transform 0.23s ease;
}

.footer-col a::before {
  content: '';
  position: absolute;
  left: -13px;
  top: 50%;
  width: 4px;
  height: 4px;
  margin-top: -2px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transform: scale(0.3);
  transition: opacity 0.23s ease, transform 0.23s ease;
}

.footer-col a:hover {
  color: #fff7e9 !important;
  transform: translateX(4px);
}

.footer-col a:hover::before {
  opacity: 1;
  transform: scale(1);
}

.footer-col a span {
  display: inline-block;
  margin-left: 3px;
  color: #edc386;
  font-size: 0.78rem;
}

.footer-bottom {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px 28px;
  padding: 25px 0 29px;
  border-top: 1px solid rgba(247, 240, 225, 0.105);
  font-size: 0.7rem;
  letter-spacing: 0.035em;
  color: rgba(247, 241, 228, 0.43);
}

.footer-built {
  margin-left: auto;
}

.footer-built i {
  padding: 0 5px;
  font-style: normal;
  color: #e8bf80;
}

.footer-top-link {
  color: rgba(247, 241, 228, 0.67) !important;
  text-decoration: none !important;
  transition: color 0.23s ease;
}

.footer-top-link:hover {
  color: #fff9eb !important;
}

.footer-watermark {
  position: absolute;
  right: -12px;
  bottom: -31px;
  font-family: var(--font-display);
  font-size: clamp(7rem, 15.2vw, 13.5rem);
  font-style: italic;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.055em;
  white-space: nowrap;
  color: rgba(247, 240, 226, 0.032);
  user-select: none;
  pointer-events: none;
}

@media (max-width: 800px) {
  .site-footer {
    padding-top: 61px;
  }

  .footer-top {
    gap: 40px;
    padding-bottom: 39px;
  }

  .footer-columns {
    gap: 36px;
    padding-right: 0;
  }
}

@media (max-width: 640px) {
  .footer-container {
    width: calc(100% - 40px);
  }

  .footer-top {
    flex-direction: column;
    gap: 38px;
  }

  .footer-columns {
    gap: 65px;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
    padding-top: 22px;
    line-height: 1.65;
  }

  .footer-built {
    margin-left: 0;
  }

  .footer-top-link {
    margin-top: 6px;
  }

  .footer-watermark {
    bottom: -9px;
    font-size: 6.2rem;
    opacity: 0.8;
  }
}
</style>
