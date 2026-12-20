import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'

// 部署到 <用户名>.github.io 时使用根路径；如果以后部署到项目仓库，
// 只需在构建时设置 VITEPRESS_BASE=/仓库名/ 即可。
const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '余弦笔记',
  titleTemplate: ':title · 余弦笔记',
  description:
    '余弦笔记是 Cosine 的个人知识库。这里记录学习、思考与创造，也开放分享可以直接下载的笔记模板与资料。',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#f7f3e9' }],
    ['meta', { name: 'author', content: 'Cosine' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: '余弦笔记' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  cleanUrls: true,
  // docs/public 里的 Markdown 是可下载的原始模板，不应被当作文章渲染。
  srcExclude: ['public/**'],
  appearance: false,
  lastUpdated: false,
  sitemap: {
    hostname: 'https://cosine-cross.github.io'
  },
  markdown: {
    image: { lazyLoading: true },
    config(md) {
      // 让笔记中的 - [ ] / - [x] 显示为可读的任务清单（静态页面中不可编辑）。
      md.use(taskLists, { label: true, labelAfter: true })
    }
  },
  themeConfig: {
    logo: {
      src: '/logo.svg',
      alt: '余弦笔记的标志：深绿色方块中的余弦曲线'
    },
    siteTitle: '余弦笔记',
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: '资料库', link: '/files/' },
      { text: '关于', link: '/about' }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    externalLinkIcon: true,
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        translations: {
          button: {
            buttonText: '搜索笔记与资料',
            buttonAriaLabel: '搜索笔记与资料'
          },
          modal: {
            noResultsText: '没有找到相关内容，换个关键词试试',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/Cosine-Cross',
        ariaLabel: '在 GitHub 上关注 Cosine-Cross'
      }
    ]
  }
})
