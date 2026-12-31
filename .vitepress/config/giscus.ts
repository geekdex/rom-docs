export interface GiscusConfig {
  /** GitHub 仓库（格式：owner/repo） */
  repo: `${string}/${string}`
  /** GitHub 仓库 ID（在 https://giscus.app/zh-CN 获取） */
  repoId: string
  /** Discussions 分类名称（建议在仓库新建“设备反馈”或“Feedback”分类） */
  category: string
  /** Discussions 分类 ID（在 https://giscus.app/zh-CN 获取） */
  categoryId: string
  /** giscus 主题（亮/暗模式自动同步） */
  lightTheme: string
  darkTheme: string
  /** 界面语言 */
  lang: string
}

// 优先读取构建环境变量（适合 CI/CD），否则使用下方默认值
const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {}

export const giscusConfig: GiscusConfig = {
  repo: (env.VITE_GISCUS_REPO as `${string}/${string}`) || 'geekdex/rom-docs',
  repoId: env.VITE_GISCUS_REPO_ID || 'R_kgDOWoghrg',
  category: env.VITE_GISCUS_CATEGORY || 'Announcements',
  categoryId: env.VITE_GISCUS_CATEGORY_ID || 'DIC_kwDOWoghrs4DOzwm',
  lightTheme: 'light',
  darkTheme: 'dark_dimmed',
  lang: 'zh-CN',
}

export function isGiscusConfigured(config: GiscusConfig = giscusConfig): boolean {
  return Boolean(config.repo && config.repoId && config.category && config.categoryId)
}
