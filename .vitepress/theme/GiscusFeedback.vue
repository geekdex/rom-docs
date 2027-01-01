<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { giscusConfig, isGiscusConfigured } from '../config/giscus'

const props = withDefaults(
  defineProps<{
    /**
     * 每台机型唯一且稳定的讨论标识（mapping="specific"），
     * 避免未来调整文档路径时丢失历史评论。
     */
    term: string
    /** 页面展示的机型名称 */
    device: string
    /** 可选：自定义 Issues 标签，用于直达对应机型 Issue 列表 */
    issueLabel?: string
  }>(),
  {
    issueLabel: '',
  },
)

const { isDark, lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const containerRef = ref<HTMLElement | null>(null)
const status = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')

const configured = computed(() => isGiscusConfigured(giscusConfig))
const giscusTheme = computed(() =>
  isDark.value ? giscusConfig.darkTheme : giscusConfig.lightTheme,
)

const repoUrl = computed(() => `https://github.com/${giscusConfig.repo}`)
const discussionsUrl = computed(() => `${repoUrl.value}/discussions`)
const issuesUrl = computed(() => {
  const base = `${repoUrl.value}/issues`
  if (!props.issueLabel) return base
  return `${base}?q=${encodeURIComponent(`is:issue label:${props.issueLabel}`)}`
})
const newIssueUrl = computed(() => {
  const params = new URLSearchParams()
  if (props.issueLabel) params.set('labels', props.issueLabel)
  params.set('title', `[${props.device}] `)
  return `${repoUrl.value}/issues/new?${params.toString()}`
})

function sendThemeMessage() {
  const iframe = containerRef.value?.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  if (!iframe?.contentWindow) return
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: giscusTheme.value } } },
    'https://giscus.app',
  )
}

function mountGiscus() {
  if (typeof window === 'undefined' || !configured.value) return
  const el = containerRef.value
  if (!el) return

  status.value = 'loading'
  el.innerHTML = ''

  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'

  script.setAttribute('data-repo', giscusConfig.repo)
  script.setAttribute('data-repo-id', giscusConfig.repoId)
  script.setAttribute('data-category', giscusConfig.category)
  script.setAttribute('data-category-id', giscusConfig.categoryId)
  script.setAttribute('data-mapping', 'specific')
  script.setAttribute('data-term', props.term)
  script.setAttribute('data-strict', '0')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', 'top')
  script.setAttribute('data-theme', giscusTheme.value)
  script.setAttribute('data-lang', isEn.value ? 'en' : giscusConfig.lang)
  script.setAttribute('data-loading', 'lazy')

  script.addEventListener('load', () => {
    status.value = 'ready'
  })
  script.addEventListener('error', () => {
    status.value = 'error'
  })

  el.appendChild(script)
}

onMounted(() => {
  if (configured.value) {
    mountGiscus()
  }
})

watch(isDark, () => {
  sendThemeMessage()
})

watch(
  () => props.term,
  async () => {
    if (!configured.value) return
    await nextTick()
    mountGiscus()
  },
)
</script>

<template>
  <section class="nl-feedback" aria-label="社区反馈与讨论">
    <div class="nl-feedback-actions">
      <a class="nl-fb-btn nl-fb-btn-primary" :href="newIssueUrl" target="_blank" rel="noopener noreferrer">
        {{ isEn ? 'Submit Bug Issue' : '提交结构化 Bug Issue' }}
      </a>
      <a class="nl-fb-btn" :href="issuesUrl" target="_blank" rel="noopener noreferrer">
        {{ isEn ? 'View Device Issues' : '查看机型 Issue' }}
      </a>
      <a class="nl-fb-btn" :href="discussionsUrl" target="_blank" rel="noopener noreferrer">
        {{ isEn ? 'GitHub Discussions' : '前往 GitHub Discussions' }}
      </a>
    </div>

    <div v-if="!configured" class="nl-feedback-notice">
      <p class="nl-feedback-notice-title">
        {{ isEn ? 'Giscus comments are not yet bound' : 'Giscus 评论区尚未完成绑定' }}
      </p>
      <p v-if="isEn" class="nl-feedback-notice-desc">
        Currently pointing to <code>{{ giscusConfig.repo }}</code>, but <code>repoId</code> and <code>categoryId</code> are not configured yet. You can use the buttons above to open GitHub Discussions or Issues directly.
      </p>
      <p v-else class="nl-feedback-notice-desc">
        当前已指向仓库 <code>{{ giscusConfig.repo }}</code>，但尚未填写
        <code>repoId</code> 与 <code>categoryId</code>。你可以先通过上方按钮直接前往
        GitHub Discussions / Issues 反馈。
      </p>
      <p v-if="isEn" class="nl-feedback-notice-desc nl-feedback-notice-muted">
        Maintainers: enable <strong>Discussions</strong>, install the
        <a href="https://github.com/apps/giscus" target="_blank" rel="noopener noreferrer">giscus GitHub App</a>,
        then get IDs from <a href="https://giscus.app" target="_blank" rel="noopener noreferrer">giscus.app</a>
        and put them in <code>.vitepress/config/giscus.ts</code>.
      </p>
      <p v-else class="nl-feedback-notice-desc nl-feedback-notice-muted">
        维护者请在仓库开启 <strong>Discussions</strong> 并安装
        <a href="https://github.com/apps/giscus" target="_blank" rel="noopener noreferrer">giscus GitHub App</a>
        后，前往
        <a href="https://giscus.app/zh-CN" target="_blank" rel="noopener noreferrer">giscus.app</a>
        获取 ID，填入 <code>.vitepress/config/giscus.ts</code>（或通过构建环境变量
        <code>VITE_GISCUS_REPO_ID</code> / <code>VITE_GISCUS_CATEGORY_ID</code> 注入）。
      </p>
    </div>

    <template v-else>
      <div v-if="status === 'loading'" class="nl-feedback-status">
        {{ isEn ? 'Loading GitHub Discussions comments…' : '正在加载 GitHub Discussions 评论区…' }}
      </div>

      <div v-if="status === 'error'" class="nl-feedback-notice">
        <p class="nl-feedback-notice-title">
          {{ isEn ? 'Failed to load comments' : '评论区加载失败' }}
        </p>
        <p v-if="isEn" class="nl-feedback-notice-desc">
          Could not reach <code>giscus.app</code>. Please use
          <a :href="discussionsUrl" target="_blank" rel="noopener noreferrer">GitHub Discussions</a>
          or <a :href="newIssueUrl" target="_blank" rel="noopener noreferrer">submit an Issue</a> directly.
        </p>
        <p v-else class="nl-feedback-notice-desc">
          当前网络可能无法访问 <code>giscus.app</code>。你可以直接前往
          <a :href="discussionsUrl" target="_blank" rel="noopener noreferrer">GitHub Discussions</a>
          或
          <a :href="newIssueUrl" target="_blank" rel="noopener noreferrer">提交 Issue</a>
          参与讨论与反馈。
        </p>
        <button type="button" class="nl-fb-btn nl-fb-retry" @click="mountGiscus">
          {{ isEn ? 'Retry' : '重试加载' }}
        </button>
      </div>

      <div ref="containerRef" class="nl-giscus-container" />
    </template>
  </section>
</template>

<style scoped>
.nl-feedback {
  margin-top: 16px;
}

.nl-feedback-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.nl-fb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  color: var(--nl-text);
  background: var(--nl-surface-subtle);
  border: 1px solid var(--nl-border);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.nl-fb-btn:hover {
  border-color: var(--nl-border-strong);
  color: var(--vp-c-brand-1);
}

.nl-fb-btn-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.nl-fb-btn-primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #ffffff;
}

.nl-feedback-notice {
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--nl-surface-subtle);
  border: 1px solid var(--nl-border);
}

.nl-feedback-notice-title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--nl-text);
}

.nl-feedback-notice-desc {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--nl-text);
}

.nl-feedback-notice-desc:last-of-type {
  margin-bottom: 0;
}

.nl-feedback-notice-muted {
  color: var(--nl-text-muted);
  font-size: 13px;
}

.nl-feedback-status {
  padding: 14px 16px;
  border-radius: 10px;
  font-size: 14px;
  color: var(--nl-text-muted);
  background: var(--nl-surface-subtle);
  border: 1px dashed var(--nl-border);
  margin-bottom: 12px;
}

.nl-fb-retry {
  margin-top: 12px;
}

.nl-giscus-container {
  min-height: 160px;
}
</style>
