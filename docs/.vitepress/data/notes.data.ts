import { createContentLoader } from 'vitepress'

export interface NoteSummary {
  title: string
  url: string
  description: string
  date: string
  category: string
  tags: string[]
  readingMinutes: number
  featured: boolean
  accent: string
}

export default createContentLoader('notes/*.md', {
  includeSrc: true,
  transform(raw): NoteSummary[] {
    return raw
      .filter((page) => page.url !== '/notes/' && Boolean(page.frontmatter.date))
      .map((page) => {
        const fm = page.frontmatter as Record<string, any>
        const text = (page.src || '')
          .replace(/^---[\s\S]*?---/, '')
          .replace(/```[\s\S]*?```/g, '')
          .replace(/<[^>]+>/g, '')
          .replace(/[#>*_`\-[\]()!|:]/g, ' ')
        const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length
        const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
        const readingMinutes = Math.max(1, Math.round(cjk / 360 + words / 200))

        return {
          title: String(fm.title || page.url),
          url: page.url,
          description: String(fm.description || ''),
          date: String(fm.date),
          category: String(fm.category || '笔记'),
          tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
          readingMinutes,
          featured: Boolean(fm.featured),
          accent: String(fm.accent || 'coral')
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }
})
