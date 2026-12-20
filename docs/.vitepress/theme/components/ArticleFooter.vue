<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { accentStyle, formatChineseDate } from '../utils'

const { frontmatter } = useData()
const tags = computed<string[]>(() => {
  const value = frontmatter.value.tags
  return Array.isArray(value) ? value.map(String) : []
})
</script>

<template>
  <div v-if="frontmatter.article" class="article-end" :style="accentStyle(frontmatter.accent || 'coral')">
    <div class="article-end-head">
      <div class="article-end-info">
        <span class="article-end-label">写于 {{ formatChineseDate(frontmatter.date) }}</span>
        <div v-if="tags.length" class="article-tags" aria-label="文章标签">
          <span v-for="tag in tags" :key="tag"># {{ tag }}</span>
        </div>
      </div>
      <a class="article-back" :href="withBase('/notes/')">
        <span aria-hidden="true">←</span>
        <span>返回全部笔记</span>
      </a>
    </div>

    <div class="article-next">
      <div class="article-next-copy">
        <span class="article-next-kicker">顺便看看</span>
        <h3>把这些想法，变成手边的工具。</h3>
        <p>阅读、复盘与项目模板，都可以在资料库里直接下载。</p>
      </div>
      <a class="article-next-link" :href="withBase('/files/')">
        <span>逛逛资料库</span>
        <i aria-hidden="true">→</i>
      </a>
    </div>
  </div>
</template>

<style scoped>
.article-end {
  margin-top: 62px;
}

.article-end-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 25px;
  padding: 27px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.article-end-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.article-end-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.article-tags span {
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.72rem;
  font-weight: 550;
  letter-spacing: 0.025em;
}

.article-back {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 9px;
  padding-bottom: 3px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: var(--ink) !important;
  text-decoration: none !important;
  border-bottom: 1px solid transparent;
  transition: color 0.24s ease, border-color 0.24s ease, gap 0.24s ease;
}

.article-back:hover {
  gap: 13px;
  color: var(--note-ink) !important;
  border-bottom-color: var(--note-accent);
}

.article-next {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  margin-top: 26px;
  padding: 30px 32px;
  overflow: hidden;
  border-radius: 20px;
  background:
    radial-gradient(circle at 100% 0, rgba(236, 174, 91, 0.17), transparent 36%),
    var(--forest);
  color: #f9f2e5;
}

.article-next::after {
  content: '';
  position: absolute;
  right: 21%;
  bottom: -65px;
  width: 170px;
  height: 170px;
  border: 1px solid rgba(249, 242, 229, 0.08);
  border-radius: 50%;
  pointer-events: none;
}

.article-next-copy {
  position: relative;
  z-index: 1;
}

.article-next-kicker {
  display: block;
  margin-bottom: 7px;
  font-size: 0.64rem;
  font-weight: 650;
  letter-spacing: 0.16em;
  color: #f0c581;
}

.article-next-copy h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.29rem;
  font-weight: 650;
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #fbf5e8;
}

.article-next-copy p {
  margin: 7px 0 0;
  font-size: 0.78rem;
  line-height: 1.75;
  color: rgba(249, 242, 229, 0.61);
}

.article-next-link {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 9px;
  padding: 11px 16px;
  border-radius: 999px;
  background: #f3c781;
  color: var(--forest) !important;
  font-size: 0.78rem;
  font-weight: 650;
  letter-spacing: 0.035em;
  text-decoration: none !important;
  transition: transform 0.25s var(--ease-out), background-color 0.25s ease;
}

.article-next-link:hover {
  transform: translateY(-2px);
  background: #ffdc9e;
}

.article-next-link i {
  font-style: normal;
  transition: transform 0.25s ease;
}

.article-next-link:hover i {
  transform: translateX(3px);
}

@media (max-width: 640px) {
  .article-end {
    margin-top: 45px;
  }

  .article-end-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 21px;
    padding: 23px 0;
  }

  .article-next {
    align-items: flex-start;
    flex-direction: column;
    gap: 21px;
    padding: 26px 23px;
    border-radius: 18px;
  }

  .article-next-copy h3 {
    font-size: 1.2rem;
  }
}
</style>
