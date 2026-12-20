<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as notes } from '../../data/notes.data'
import { accentStyle, formatChineseDate } from '../utils'

const { frontmatter } = useData()
const current = computed(() => notes.find((note) => note.title === frontmatter.value.title))
const accent = computed(() => frontmatter.value.accent || 'coral')
</script>

<template>
  <div v-if="frontmatter.article" class="article-meta" :style="accentStyle(accent)">
    <nav class="article-crumb" aria-label="面包屑导航">
      <a :href="withBase('/')">首页</a>
      <span aria-hidden="true">/</span>
      <a :href="withBase('/notes/')">笔记</a>
      <span aria-hidden="true">/</span>
      <span class="article-crumb-current">{{ frontmatter.category }}</span>
    </nav>

    <div class="article-meta-row">
      <span class="article-category"><i></i>{{ frontmatter.category }}</span>
      <span class="article-meta-sep" aria-hidden="true"></span>
      <time :datetime="frontmatter.date">{{ formatChineseDate(frontmatter.date) }}</time>
      <span class="article-meta-sep" aria-hidden="true"></span>
      <span>约 {{ current?.readingMinutes || 3 }} 分钟阅读</span>
    </div>

    <p v-if="frontmatter.description" class="article-deck">{{ frontmatter.description }}</p>
  </div>
</template>

<style scoped>
.article-meta {
  margin-bottom: 36px;
  padding-bottom: 29px;
  border-bottom: 1px solid var(--line);
}

.article-crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-bottom: 24px;
  font-size: 0.73rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.article-crumb a {
  color: var(--muted) !important;
  text-decoration: none !important;
  transition: color 0.22s ease;
}

.article-crumb a:hover {
  color: var(--note-ink, var(--accent-dark)) !important;
}

.article-crumb > span[aria-hidden] {
  opacity: 0.45;
}

.article-crumb-current {
  color: var(--note-ink, var(--accent-dark));
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 11px;
  font-family: var(--font-sans);
  font-size: 0.79rem;
  letter-spacing: 0.03em;
  color: var(--ink-soft);
}

.article-category {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--note-soft);
  color: var(--note-ink);
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.055em;
}

.article-category i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--note-accent);
}

.article-meta-sep {
  display: inline-block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--muted);
  opacity: 0.65;
}

.article-deck {
  margin: 20px 0 0 !important;
  padding-left: 17px;
  border-left: 2px solid var(--note-accent);
  font-family: var(--font-serif);
  font-size: 1.13rem;
  font-weight: 500;
  line-height: 1.9;
  letter-spacing: 0.005em;
  color: var(--ink-soft);
}
</style>
