import { defineConfig } from 'vitepress'

// Deployed at root of custom subdomain https://rom.algs.tech
const base = process.env.VITEPRESS_BASE || '/'
const hostname = 'https://rom.algs.tech'
const normalizedBase = base.endsWith('/') ? base : `${base}/`
const siteUrl = `${hostname}${normalizedBase}`

const siteTitle = 'Nubia LineageOS'
const zhDescription =
  '努比亚机型 LineageOS 非官方社区适配与文档中心。提供 Nubia Z50 Ultra (NX712J) LineageOS 24.0 (Android 17) 的适配状态、Bootloader 解锁、Recovery 刷入、系统安装与校验下载。'
const enDescription =
  'Unofficial LineageOS community ports and documentation hub for Nubia smartphones. Verified device status, Bootloader unlocking, LineageOS Recovery flashing, installation guides, and checksummed downloads for Nubia Z50 Ultra (NX712J).'
const zhKeywords =
  'Nubia LineageOS, 努比亚 Z50 Ultra, NX712J, PQ82A11, LineageOS 24.0, Android 17, Bootloader 解锁, 9008 EDL, LineageOS Recovery, 努比亚刷机教程'
const enKeywords =
  'Nubia LineageOS, Nubia Z50 Ultra, NX712J, PQ82A11, LineageOS 24.0, Android 17, Bootloader unlock, 9008 EDL, LineageOS Recovery, custom ROM guide'

function cleanPagePath(relativePath: string): string {
  return relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
}

function pagePathToUrl(relativePath: string): string {
  return `${siteUrl}${cleanPagePath(relativePath)}`
}

export default defineConfig({
  base,
  title: siteTitle,
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: false,
  srcExclude: ['README.md', 'files/**', 'tools/**'],

  sitemap: {
    hostname,
    transformItems(items) {
      return items.map((item) => {
        const raw = item.url.startsWith('/') ? item.url : `/${item.url}`
        const isEn = raw === '/en/' || raw === '/en' || raw.startsWith('/en/')
        const zhPath = isEn ? (raw.replace(/^\/en/, '') || '/') : raw
        const enPath = zhPath === '/' ? '/en/' : `/en${zhPath}`
        return {
          ...item,
          url: item.url.startsWith('/') ? item.url : `${normalizedBase}${item.url}`,
          links: [
            { lang: 'zh-CN', url: `${hostname}${zhPath}` },
            { lang: 'en', url: `${hostname}${enPath}` },
            { lang: 'x-default', url: `${hostname}${zhPath}` },
          ],
        }
      })
    },
  },

  transformHead({ pageData }) {
    const isEn = pageData.relativePath.startsWith('en/')
    const canonical = pagePathToUrl(pageData.relativePath)
    const ogImage = `${siteUrl}images/nx712j-device.jpg`
    const zhRel = isEn ? pageData.relativePath.replace(/^en\//, '') : pageData.relativePath
    const enRel = isEn ? pageData.relativePath : `en/${pageData.relativePath}`
    const zhUrl = pagePathToUrl(zhRel)
    const enUrl = pagePathToUrl(enRel)

    const head: Array<[string, Record<string, string>] | [string, Record<string, string>, string]> = [
      ['link', { rel: 'canonical', href: canonical }],
      ['link', { rel: 'alternate', hreflang: 'zh-CN', href: zhUrl }],
      ['link', { rel: 'alternate', hreflang: 'en', href: enUrl }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: zhUrl }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { property: 'og:locale', content: isEn ? 'en_US' : 'zh_CN' }],
      ['meta', { property: 'og:locale:alternate', content: isEn ? 'zh_CN' : 'en_US' }],
      ['meta', { name: 'twitter:image', content: ogImage }],
      [
        'link',
        {
          rel: 'alternate',
          type: 'text/plain',
          href: `${normalizedBase}${isEn ? 'llms-en.txt' : 'llms.txt'}`,
          title: isEn ? 'LLM Context (English)' : 'LLM Context (中文)',
        },
      ],
      [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteTitle,
          alternateName: isEn
            ? 'Nubia LineageOS Unofficial Community Ports'
            : 'Nubia LineageOS 非官方社区适配',
          url: isEn ? `${siteUrl}en/` : siteUrl,
          description: isEn ? enDescription : zhDescription,
          inLanguage: isEn ? 'en' : 'zh-CN',
          publisher: {
            '@type': 'Organization',
            name: 'Nubia LineageOS Community',
          },
        }),
      ],
    ]
    return head
  },

  head: [
    ['meta', { name: 'author', content: 'Nubia LineageOS Community' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  locales: {
    root: {
      label: '中文',
      lang: 'zh-CN',
      title: siteTitle,
      titleTemplate: `:title | ${siteTitle}`,
      description: zhDescription,
      head: [
        ['meta', { name: 'keywords', content: zhKeywords }],
        ['meta', { property: 'og:site_name', content: `${siteTitle} · 努比亚非官方社区适配` }],
      ],
      themeConfig: {
        siteTitle: 'Nubia LineageOS',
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
              items: [{ text: 'Nubia Z50 Ultra (NX712J)', link: '/devices/nx712j/' }],
            },
          ],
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
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '外观',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        footer: {
          message: '业余非官方（UNOFFICIAL）社区适配，刷机有风险、后果自负，操作前请务必备份数据与原厂分区。',
          copyright: 'Nubia LineageOS Community',
        },
      },
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: siteTitle,
      titleTemplate: `:title | ${siteTitle}`,
      description: enDescription,
      head: [
        ['meta', { name: 'keywords', content: enKeywords }],
        ['meta', { property: 'og:site_name', content: `${siteTitle} · Unofficial Community Ports` }],
      ],
      themeConfig: {
        siteTitle: 'Nubia LineageOS',
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Z50 Ultra', link: '/en/devices/nx712j/' },
        ],
        sidebar: {
          '/en/devices/nx712j/': [
            {
              text: 'Nubia Z50 Ultra (NX712J)',
              items: [
                { text: 'Overview & Status', link: '/en/devices/nx712j/' },
                { text: 'Downloads & Changelog', link: '/en/devices/nx712j/downloads' },
              ],
            },
            {
              text: 'Installation Guide',
              items: [
                { text: 'Prepare Tools', link: '/en/devices/nx712j/tools-setup' },
                { text: 'Step 1: Unlock Bootloader', link: '/en/devices/nx712j/unlock-bootloader' },
                { text: 'Step 2: Flash Recovery', link: '/en/devices/nx712j/flash-recovery' },
                { text: 'Step 3: Install LineageOS', link: '/en/devices/nx712j/install-os' },
              ],
            },
            {
              text: 'Help & Feedback',
              items: [
                { text: 'FAQ', link: '/en/devices/nx712j/faq' },
                { text: 'Feedback & Discussion', link: '/en/devices/nx712j/feedback' },
              ],
            },
          ],
          '/en/devices/': [
            {
              text: 'Supported Devices',
              items: [{ text: 'Nubia Z50 Ultra (NX712J)', link: '/en/devices/nx712j/' }],
            },
          ],
        },
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next',
        },
        lastUpdated: {
          text: 'Last updated',
        },
        langMenuLabel: 'Switch language',
        darkModeSwitchLabel: 'Appearance',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        footer: {
          message: 'Unofficial community port maintained in spare time. Flashing carries risk — back up your data and stock partitions before proceeding.',
          copyright: 'Nubia LineageOS Community',
        },
      },
    },
  },

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '未找到相关内容',
                resetButtonTitle: '清空搜索',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
          en: {
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search docs' },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Clear search',
                footer: { selectText: 'Select', navigateText: 'Navigate', closeText: 'Close' },
              },
            },
          },
        },
      },
    },
  },
})
