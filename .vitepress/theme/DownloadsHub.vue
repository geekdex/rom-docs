<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

interface BuildArtifact {
  name: string
  role: string
  size: string
  sha256: string
}

interface ReleaseBuild {
  id: string
  version: string
  android: string
  date: string
  type: 'UNOFFICIAL'
  channel: 'Beta' | 'Stable'
  latest?: boolean
  rom: BuildArtifact
  images: BuildArtifact[]
  changelog: string[]
}

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const cloudMirrors = [
  {
    label: 'Google Drive',
    url: 'https://drive.google.com/drive/folders/1yAdASkv3YEpUjLqBQg8HpSWphm9mdSQL?usp=sharing',
  },
]

const releases = computed<ReleaseBuild[]>(() => [
  {
    id: '20270101',
    version: '24.0',
    android: 'Android 17',
    date: '2027-01-01',
    type: 'UNOFFICIAL',
    channel: 'Beta',
    latest: true,
    rom: {
      name: 'lineage-24.0-20270101-UNOFFICIAL-NX712J.zip',
      role: isEn.value ? 'Full ROM ZIP (Step 3 adb sideload)' : '完整刷机包（第 3 步 adb sideload）',
      size: '2.2 GB (2,346,531,304 B)',
      sha256: '31ff6971dcd1e48cdc0224698fb80bc4846ce8543b2134768d8e015b0ec16e0e',
    },
    images: [
      {
        name: 'recovery.img',
        role: 'LineageOS Recovery',
        size: '100 MB',
        sha256: 'ea7e0153ad496a4e930f7d3ca8a08e306fe2885839b7b6e55d881eb9ffeeac58',
      },
      {
        name: 'boot.img',
        role: isEn.value ? 'Kernel boot image' : '内核启动镜像',
        size: '96 MB',
        sha256: 'e69063dbc3c65f5a3183e1d52786961312ff35bb15f8a09430ae1c753d23a66d',
      },
      {
        name: 'vendor_boot.img',
        role: isEn.value ? 'Vendor boot image' : 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '0833091db9c685393ab40c86c3c65e65b352cbc6c49fb2f8dadb90002aea5fd7',
      },
      {
        name: 'dtbo.img',
        role: isEn.value ? 'Device tree overlay image' : '设备树覆盖镜像',
        size: '24 MB',
        sha256: '71dfa3463815374c55a0d9d2450f2eb65d36dc29a8c4fe2750ef03f2e9841116',
      },
      {
        name: 'init_boot.img',
        role: isEn.value ? 'Generic ramdisk' : '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '57c4e11a3e75c8ecf8730682274d237c8f412831171f0e9bd2009d2b8c34fc56',
      },
      {
        name: 'vbmeta.img',
        role: isEn.value ? 'AVB verification metadata' : 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'a6b8003cf180590e7c64c722710bb6f8921a46d40b9b9fbaadb44ee4de75b074',
      },
      {
        name: 'vbmeta_system.img',
        role: isEn.value ? 'System AVB metadata' : 'System AVB 元数据',
        size: '64 KB',
        sha256: '203aa92ff8750b83b4033d699dd3e953fb1e5d1cde6ce63c590c47d3a2537512',
      },
    ],
    changelog: isEn.value
      ? [
          'Fixed auto-brightness so screen brightness now adjusts smoothly to ambient light using stock calibration',
          'Fixed the glowing under-display front camera area in 16:9 mode (automatically masked black only while the front camera is active, with no permanent cutout)',
          'Fixed rear multi-camera switching so ultrawide (.5x), main (1x), periscope telephoto (2.3x), and front cameras all work for photos and video',
          'Enabled native 4K video recording on all three rear cameras (ultrawide, main, and telephoto)',
          'Enabled native 60fps video recording on the main and telephoto cameras (1080p / 4K 60fps; ultrawide and front stay at up to 30fps per hardware limits)',
          'Improved video recording and playback stability across all lenses with verified audio, video, and lens switching',
        ]
      : [
          '修复自动亮度不生效的问题，现在屏幕亮度会跟随环境光自动调节，亮度曲线与原厂保持一致',
          '修复拍照切换到 16:9 比例时屏下前摄区域发亮、像素点明显的问题（仅在打开前摄时自动遮黑该区域，平时无挖孔）',
          '修复后置只能使用主摄的问题，现在可正常切换超广角（.5x）、主摄（1x）、潜望长焦（2.3x）和前置共 4 颗镜头拍照与录像',
          '新增原生 4K 视频录制支持（超广角、主摄、长焦均已支持）',
          '新增原生 60 帧流畅视频录制支持（主摄与长焦支持 1080p / 4K 60fps；超广角与前摄按硬件实际能力保持最高 30fps）',
          '优化视频录制与回放稳定性，全部镜头均已真机实测通过，声音、画面与切换无闪退',
        ],
  },
  {
    id: '20261231',
    version: '24.0',
    android: 'Android 17',
    date: '2026-12-31',
    type: 'UNOFFICIAL',
    channel: 'Beta',
    rom: {
      name: 'lineage-24.0-20261231-UNOFFICIAL-NX712J.zip',
      role: isEn.value ? 'Full ROM ZIP (Step 3 adb sideload)' : '完整刷机包（第 3 步 adb sideload）',
      size: '2.2 GB (2,346,512,688 B)',
      sha256: 'ca2868e8e3245bdab6676079e7f05d0971c04077cb394b7ca4b085e6db5acd1f',
    },
    images: [
      {
        name: 'recovery.img',
        role: 'LineageOS Recovery',
        size: '100 MB',
        sha256: '75be397fc38e4f1e6f02d9f3e27388ad79fcdd34db64485a0ec7c4ca2dc711f8',
      },
      {
        name: 'boot.img',
        role: isEn.value ? 'Kernel boot image' : '内核启动镜像',
        size: '96 MB',
        sha256: 'e69063dbc3c65f5a3183e1d52786961312ff35bb15f8a09430ae1c753d23a66d',
      },
      {
        name: 'vendor_boot.img',
        role: isEn.value ? 'Vendor boot image' : 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '0833091db9c685393ab40c86c3c65e65b352cbc6c49fb2f8dadb90002aea5fd7',
      },
      {
        name: 'dtbo.img',
        role: isEn.value ? 'Device tree overlay image' : '设备树覆盖镜像',
        size: '24 MB',
        sha256: '71dfa3463815374c55a0d9d2450f2eb65d36dc29a8c4fe2750ef03f2e9841116',
      },
      {
        name: 'init_boot.img',
        role: isEn.value ? 'Generic ramdisk' : '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '57c4e11a3e75c8ecf8730682274d237c8f412831171f0e9bd2009d2b8c34fc56',
      },
      {
        name: 'vbmeta.img',
        role: isEn.value ? 'AVB verification metadata' : 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'b39e2d1c3862c3df87a57565948f33e5fc573feee5737d4dbdd3752829beb77f',
      },
      {
        name: 'vbmeta_system.img',
        role: isEn.value ? 'System AVB metadata' : 'System AVB 元数据',
        size: '64 KB',
        sha256: '2d68935cad67487c6a7cfc5da4ba112af31ff23af97e672406ab83ebd72d8636',
      },
    ],
    changelog: isEn.value
      ? [
          'Full build from the latest LineageOS 24.0 (Android 17) source tree, verified to boot cleanly on real hardware',
          'Supports dual-SIM 5G, VoNR / VoLTE calls, SMS, and mobile data with working earpiece, speakerphone, and microphone',
          'Fixed in-display fingerprint enrollment and unlock with accurate positioning and automatic HBM turn-off',
          'Fixed battery level reading 0% in Recovery and FastbootD',
          'Calibrated battery usage statistics for accurate screen-on time and app drain attribution',
          'Includes Wi-Fi, camera, stereo speakers, vibration motor, and built-in connectivity checks',
          'Upgrade note: if upgrading from an older build without wiping data and calls fail, clear the carrier config cache and reboot',
        ]
      : [
          '基于最新 LineageOS 24.0（Android 17）源码完整构建，已通过真机刷入验证，启动稳定无闪退',
          '支持双卡 5G、高清语音通话（VoNR / VoLTE）、短信与移动数据，通话听筒、免提与麦克风均正常',
          '修复屏下指纹识别与解锁，录入位置准确、锁屏图标显示正常，解锁后高亮自动熄灭',
          '修复 Recovery 与 FastbootD 刷机模式下电量显示为 0 的问题，现可读取真实电量',
          '校准电池耗电统计数据，亮屏时间与应用耗电归因更准确',
          '整合 Wi-Fi、相机、双扬声器外放、震动马达及国内网络状态检测（避免 Wi-Fi 叹号提示）',
          '升级提醒：若从更早期版本保留数据升级（脏刷）后遇到通话异常，需清理运营商配置缓存后重启手机',
        ],
  },
])

const expandedIds = ref<Record<string, boolean>>({})

const copiedKey = ref<string>('')
let copyTimer: ReturnType<typeof setTimeout> | null = null

function toggleRelease(id: string) {
  expandedIds.value[id] = !expandedIds.value[id]
}

function shortHash(hash: string) {
  return `${hash.slice(0, 8)}…${hash.slice(-6)}`
}

async function copyText(key: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const el = document.createElement('textarea')
    el.value = text
    el.style.position = 'fixed'
    el.style.opacity = '0'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
  }
  copiedKey.value = key
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedKey.value = ''
  }, 1800)
}

function buildSha256Sums(release: ReleaseBuild) {
  const lines = [
    ...release.images.map((item) => `${item.sha256}  ${item.name}`),
    `${release.rom.sha256}  ${release.rom.name}`,
  ]
  return lines.join('\n')
}
</script>

<template>
  <div class="nl-dl-list">
    <div class="nl-dl-banner">
      <div class="nl-dl-banner-copy">
        <strong>{{ isEn ? 'ROM & Images Download Folder' : '刷机包与配套镜像总目录' }}</strong>
        <span v-if="isEn">
          This list shows release notes and SHA256 checksums. Download all files from the matching <code>lineage-24.0-DATE-UNOFFICIAL/</code> folder on Google Drive.
        </span>
        <span v-else>
          以下列表仅用于查看版本信息、更新日志与 SHA256 校验值；所有文件均在 Google Drive 对应的 <code>lineage-24.0-日期-UNOFFICIAL/</code> 目录中下载。
        </span>
      </div>
      <div class="nl-link-pills">
        <a
          v-for="mirror in cloudMirrors"
          :key="mirror.label"
          :href="mirror.url"
          target="_blank"
          rel="noopener noreferrer"
          class="nl-pill-link is-ready"
        >
          {{ mirror.label }} ↗
        </a>
      </div>
    </div>

    <section
      v-for="rel in releases"
      :key="rel.id"
      class="nl-rel-card"
      :class="{ 'is-open': expandedIds[rel.id] }"
    >
      <button
        type="button"
        class="nl-rel-header"
        :aria-expanded="!!expandedIds[rel.id]"
        @click="toggleRelease(rel.id)"
      >
        <div class="nl-rel-title-row">
          <span class="nl-rel-version">LineageOS {{ rel.version }}</span>
          <span class="nl-rel-date">{{ rel.date }}</span>
          <span class="nl-rel-badge nl-badge-muted">{{ rel.android }}</span>
          <span class="nl-rel-badge nl-badge-warn">{{ rel.channel }}</span>
          <span class="nl-rel-badge nl-badge-muted">{{ rel.type }}</span>
          <span v-if="rel.latest" class="nl-rel-badge nl-badge-latest">{{ isEn ? 'Latest' : '最新' }}</span>
        </div>
        <div class="nl-rel-header-right">
          <span class="nl-rel-count">
            {{ isEn ? `1 ROM + ${rel.images.length} images` : `1 刷机包 + ${rel.images.length} 分区镜像` }}
          </span>
          <span class="nl-rel-chevron" aria-hidden="true">▾</span>
        </div>
      </button>

      <div v-show="expandedIds[rel.id]" class="nl-rel-body">
        <div class="nl-rom-box">
          <div class="nl-rom-meta">
            <span class="nl-artifact-role">{{ rel.rom.role }}</span>
            <h3 class="nl-rom-name">{{ rel.rom.name }}</h3>
            <div class="nl-artifact-sub">
              <span>{{ rel.rom.size }}</span>
              <span class="nl-sep">·</span>
              <button
                type="button"
                class="nl-hash-btn"
                :title="`${isEn ? 'Click to copy full SHA256' : '点击复制完整 SHA256'}：${rel.rom.sha256}`"
                @click="copyText(`${rel.id}-rom`, rel.rom.sha256)"
              >
                <code>SHA256: {{ shortHash(rel.rom.sha256) }}</code>
                <span class="nl-hash-state">
                  {{ copiedKey === `${rel.id}-rom` ? (isEn ? 'Copied' : '已复制') : (isEn ? 'Copy' : '复制') }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div class="nl-images-head">
          <span v-if="isEn" class="nl-sub-title">Matching partition images (<code>images/</code> · Step 2, must match ROM version)</span>
          <span v-else class="nl-sub-title">同版本配套镜像（<code>images/</code> · 第 2 步刷入，必须与上方刷机包同版本）</span>
          <button
            type="button"
            class="nl-copy-all-btn"
            @click="copyText(`${rel.id}-sums`, buildSha256Sums(rel))"
          >
            {{
              copiedKey === `${rel.id}-sums`
                ? (isEn ? 'Copied all SHA256SUMS' : '已复制全部 SHA256SUMS')
                : (isEn ? 'Copy all SHA256SUMS' : '复制全部 SHA256SUMS')
            }}
          </button>
        </div>

        <div class="nl-img-list" role="table" :aria-label="isEn ? 'Matching partition images' : '同版本配套镜像列表'">
          <div class="nl-img-list-head" role="row">
            <span role="columnheader">{{ isEn ? 'Image File' : '镜像文件' }}</span>
            <span role="columnheader" class="nl-col-right">{{ isEn ? 'SHA256 Checksum' : 'SHA256 校验值' }}</span>
          </div>
          <div v-for="img in rel.images" :key="img.name" class="nl-img-row" role="row">
            <div class="nl-img-row-info" role="cell">
              <span class="nl-img-name">{{ img.name }}</span>
              <span class="nl-img-role">{{ img.role }} · {{ img.size }}</span>
            </div>

            <div class="nl-img-row-hash nl-col-right" role="cell">
              <button
                type="button"
                class="nl-hash-btn"
                :title="`${isEn ? 'Click to copy full SHA256' : '点击复制完整 SHA256'}：${img.sha256}`"
                @click="copyText(`${rel.id}-${img.name}`, img.sha256)"
              >
                <code>{{ shortHash(img.sha256) }}</code>
                <span class="nl-hash-state">
                  {{ copiedKey === `${rel.id}-${img.name}` ? (isEn ? 'Copied' : '已复制') : (isEn ? 'Copy' : '复制') }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <details class="nl-changelog" open>
          <summary>
            {{
              isEn
                ? `Changelog for ${rel.date} (${rel.changelog.length} items)`
                : `查看 ${rel.date} 版本更新内容（${rel.changelog.length} 项）`
            }}
          </summary>
          <ul>
            <li v-for="line in rel.changelog" :key="line">{{ line }}</li>
          </ul>
        </details>
      </div>
    </section>
  </div>
</template>
