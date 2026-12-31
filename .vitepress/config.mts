import { defineConfig } from 'vitepress'

// 部署在独立子域名 https://rom.algs.tech 根路径，默认使用 '/'
const base = process.env.VITEPRESS_BASE || '/'
const hostname = 'https://rom.algs.tech'
const normalizedBase = base.endsWith('/') ? base : `${base}/`
const siteUrl = `${hostname}${normalizedBase}`

const siteTitle = 'Nubia LineageOS'
const siteTitleSuffix = ' · 努比亚非官方社区适配'
const siteDescription =
  '努比亚机型 LineageOS 非官方社区适配与文档中心。提供 Nubia Z50 Ultra (NX712J) LineageOS 24.0 (Android 17) 的适配状态、Bootloader 解锁、Recovery 刷入、系统安装与校验下载。'
const siteKeywords =
  'Nubia LineageOS, 努比亚 Z50 Ultra, NX712J, PQ82A11, LineageOS 24.0, Android 17, Bootloader 解锁, 9008 EDL, LineageOS Recovery, 努比亚刷机教程'

function pagePathToUrl(relativePath: string): string {
  const cleaned = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  return `${siteUrl}${cleaned}`
}

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: siteTitle,
  titleTemplate: `:title | ${siteTitle}`,
  description: siteDescription,
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: false,
  srcExclude: ['README.md', 'files/**', 'tools/**'],

  sitemap: {
    hostname,
    transformItems(items) {
      return items.map((item) => ({
        ...item,
        url: item.url.startsWith('/') ? item.url : `${normalizedBase}${item.url}`,
      }))
    },
  },

  transformHead({ pageData }) {
    const canonical = pagePathToUrl(pageData.relativePath)
    const ogImage = `${siteUrl}images/nx712j-device.jpg`
    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { name: 'twitter:image', content: ogImage }],
    ]
  },

  head: [
    ['meta', { name: 'keywords', content: siteKeywords }],
    ['meta', { name: 'author', content: 'Nubia LineageOS Community' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
    ['meta', { property: 'og:site_name', content: `${siteTitle}${siteTitleSuffix}` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'text/plain', href: `${normalizedBase}llms.txt`, title: 'LLM Context' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteTitle,
        alternateName: 'Nubia LineageOS 非官方社区适配',
        url: siteUrl,
        description: siteDescription,
        inLanguage: 'zh-CN',
        publisher: {
          '@type': 'Organization',
          name: 'Nubia LineageOS Community',
        },
      }),
    ],
  ],

  themeConfig: {
    siteTitle: 'Nubia LineageOS',

    // 精简顶部导航，避免重复入口
    nav: [
      { text: '首页', link: '/' },
      { text: 'Z50 Ultra', link: '/devices/nx712j/' },
    ],

    sidebar: {
      '/devices/nx712j/': [
        {
          text: 'Nubia Z50 Ultra (NX712J)',
          items: [
            { text: '机型概览与功能状态', link: '/devices/nx712j/' },
            { text: '下载与更新日志', link: '/devices/nx712j/downloads' },
          ],
        },
        {
          text: '安装教程',
          items: [
            { text: '刷机工具准备', link: '/devices/nx712j/tools-setup' },
            { text: '第 1 步：解锁 Bootloader', link: '/devices/nx712j/unlock-bootloader' },
            { text: '第 2 步：刷入 Recovery', link: '/devices/nx712j/flash-recovery' },
            { text: '第 3 步：安装 LineageOS', link: '/devices/nx712j/install-os' },
          ],
        },
        {
          text: '帮助与反馈',
          items: [
            { text: '常见问题', link: '/devices/nx712j/faq' },
            { text: '问题反馈与讨论', link: '/devices/nx712j/feedback' },
          ],
        },
      ],
      '/devices/': [
        {
          text: '适配机型',
          items: [
            { text: 'Nubia Z50 Ultra (NX712J)', link: '/devices/nx712j/' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清空搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新',
    },

    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',

    footer: {
      message: '业余非官方（UNOFFICIAL）社区适配，刷机有风险、后果自负，操作前请务必备份数据与原厂分区。',
      copyright: 'Nubia LineageOS Community',
    },
  },
})
