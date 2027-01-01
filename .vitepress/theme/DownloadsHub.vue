<script setup lang="ts">
import { ref } from 'vue'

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

const cloudMirrors = [
  {
    label: 'Google Drive',
    url: 'https://drive.google.com/drive/folders/1yAdASkv3YEpUjLqBQg8HpSWphm9mdSQL?usp=sharing',
  },
]

const releases: ReleaseBuild[] = [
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
      role: '完整刷机包（第 3 步 adb sideload）',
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
        role: '内核启动镜像',
        size: '96 MB',
        sha256: 'e69063dbc3c65f5a3183e1d52786961312ff35bb15f8a09430ae1c753d23a66d',
      },
      {
        name: 'vendor_boot.img',
        role: 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '0833091db9c685393ab40c86c3c65e65b352cbc6c49fb2f8dadb90002aea5fd7',
      },
      {
        name: 'dtbo.img',
        role: '设备树覆盖镜像',
        size: '24 MB',
        sha256: '71dfa3463815374c55a0d9d2450f2eb65d36dc29a8c4fe2750ef03f2e9841116',
      },
      {
        name: 'init_boot.img',
        role: '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '57c4e11a3e75c8ecf8730682274d237c8f412831171f0e9bd2009d2b8c34fc56',
      },
      {
        name: 'vbmeta.img',
        role: 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'a6b8003cf180590e7c64c722710bb6f8921a46d40b9b9fbaadb44ee4de75b074',
      },
      {
        name: 'vbmeta_system.img',
        role: 'System AVB 元数据',
        size: '64 KB',
        sha256: '203aa92ff8750b83b4033d699dd3e953fb1e5d1cde6ce63c590c47d3a2537512',
      },
    ],
    changelog: [
      '修复屏幕自动亮度未生效：从原厂 Android 15 framework-res.apk 提取完整 8 档环境光 / 9 档亮度与 49 点背光-尼特样条曲线写入 FrameworksResTarget，真机光感自动调光已生效',
      '修复 16:9 取景时屏下前摄像素点发光问题：新增轻量持久化系统服务 Nx712jUdcMask（system_ext），仅在前摄打开时于摄像头区域绘制纯黑 #000000 圆形遮罩，支持四方向旋转且无常驻挖孔',
      '修复后置多摄仅能调用 1x 主摄的问题：在 camxoverridesettings.txt 启用 legacy 枚举（multiCameraEnable=FALSE、multiCameraUseLegacyTables=1）',
      '修复 legacy 相机枚举下的折叠屏空指针崩溃：对 com.qti.chi.override.so 偏移 0x3218dc 做最小指令补丁，跳过非折叠直板机不适用的逻辑相机检查',
      '新增 ApertureResTarget 覆盖配置（config_enableAuxCameras=true），Aperture 完整开放 .5x 超广角 / 1x 主摄 / 2.3x 潜望长焦切换与前置屏下镜头（4/4 摄全部实测预览与全分辨率 JPEG 拍照通过）',
      '启用原生 60fps 视频录制：在 ApertureResTarget 中为硬件真实支持的 1x 主摄（0）与 2.3x 长焦（3）开放 sd|hd|fhd|uhd @ 60fps，屏蔽不支持高速模式的 .5x 与前摄虚假 60fps',
      '启用原生 4K（2160p）视频录制配置：在 init.qcom.rc 增加 ro.media.xml_variant.profiles=${vendor.media.target_variant}，使系统加载含 4K 的 /vendor/etc/media_profiles_kalama.xml',
      '真机录像实测通过（立体声 AAC 48kHz、0 崩溃）：1x 4K@30fps（30.01fps）、1x 4K@60fps（60.01fps）、.5x 4K@30fps（30.13fps）、2.3x 4K@30fps（29.95fps）、2.3x 4K@60fps（60.01fps）及 1080p/720p@60fps 均正常出片',
      '镜像内 dump.erofs 预检通过：composer-service.xml、FrameworksResTarget.apk 与 ApertureResTarget.apk 均已正确打入 vendor.img',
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
      role: '完整刷机包（第 3 步 adb sideload）',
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
        role: '内核启动镜像',
        size: '96 MB',
        sha256: 'e69063dbc3c65f5a3183e1d52786961312ff35bb15f8a09430ae1c753d23a66d',
      },
      {
        name: 'vendor_boot.img',
        role: 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '0833091db9c685393ab40c86c3c65e65b352cbc6c49fb2f8dadb90002aea5fd7',
      },
      {
        name: 'dtbo.img',
        role: '设备树覆盖镜像',
        size: '24 MB',
        sha256: '71dfa3463815374c55a0d9d2450f2eb65d36dc29a8c4fe2750ef03f2e9841116',
      },
      {
        name: 'init_boot.img',
        role: '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '57c4e11a3e75c8ecf8730682274d237c8f412831171f0e9bd2009d2b8c34fc56',
      },
      {
        name: 'vbmeta.img',
        role: 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'b39e2d1c3862c3df87a57565948f33e5fc573feee5737d4dbdd3752829beb77f',
      },
      {
        name: 'vbmeta_system.img',
        role: 'System AVB 元数据',
        size: '64 KB',
        sha256: '2d68935cad67487c6a7cfc5da4ba112af31ff23af97e672406ab83ebd72d8636',
      },
    ],
    changelog: [
      '基于最新 LineageOS 24.0（Android 17，CP2A.260605.016）上游源码全量重编，已清理陈旧打包缓存并通过 dump.erofs 镜像内预检',
      '真机验收通过：FastbootD 刷入 7 个启动链镜像 + adb sideload 升级切槽至 _a，sys.boot_completed=1，surfaceflinger / composer 运行正常，0 循环重启、0 崩溃',
      '整合双卡 DSDS、5G NR_SA 与 Qualcomm IMS / VoNR 完整栈及 QtiTelephonyService.apk（通话音频与短信/数据正常）',
      '整合 Goodix gf95xx 光学屏下指纹修复（坐标 558|1810|94、pixel_pitch=63.463、HBM 自动关闭）',
      '整合 Recovery / FastbootD 电量读取修复（动态加载 ADSP + firmware_class.path）与原厂功耗配置 power_profile.xml',
      '整合显示 VINTF 片段固化、Wi-Fi、相机、双扬声器（aw882xx）、震动马达（aw8692x）、26 个 vendor ELF libtinyxml2_1 隔离与国内网络连通性检测 RRO',
      '脏刷提醒：若从早期无 CarrierConfigResTarget 的系统脏刷升级，需清理 /data/user_de/0/com.android.phone/files/carrierconfig-*.xml 缓存',
    ],
  },
]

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
    <!-- 网盘总下载入口 -->
    <div class="nl-dl-banner">
      <div class="nl-dl-banner-copy">
        <strong>刷机包与配套镜像总目录</strong>
        <span>以下列表仅用于查看版本信息、更新日志与 SHA256 校验值；所有文件均在 Google Drive 对应的 <code>lineage-24.0-日期-UNOFFICIAL/</code> 目录中下载。</span>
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
      <!-- 版本头部 -->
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
          <span v-if="rel.latest" class="nl-rel-badge nl-badge-latest">最新</span>
        </div>
        <div class="nl-rel-header-right">
          <span class="nl-rel-count">1 刷机包 + {{ rel.images.length }} 分区镜像</span>
          <span class="nl-rel-chevron" aria-hidden="true">▾</span>
        </div>
      </button>

      <!-- 展开后的产物清单 -->
      <div v-show="expandedIds[rel.id]" class="nl-rel-body">
        <!-- 主产物：完整刷机包 -->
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
                :title="`点击复制完整 SHA256：${rel.rom.sha256}`"
                @click="copyText(`${rel.id}-rom`, rel.rom.sha256)"
              >
                <code>SHA256: {{ shortHash(rel.rom.sha256) }}</code>
                <span class="nl-hash-state">
                  {{ copiedKey === `${rel.id}-rom` ? '已复制' : '复制' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- 同版本配套镜像（recovery / boot / vendor_boot / dtbo / init_boot / vbmeta*） -->
        <div class="nl-images-head">
          <span class="nl-sub-title">同版本配套镜像（<code>images/</code> · 第 2 步刷入，必须与上方刷机包同版本）</span>
          <button
            type="button"
            class="nl-copy-all-btn"
            @click="copyText(`${rel.id}-sums`, buildSha256Sums(rel))"
          >
            {{ copiedKey === `${rel.id}-sums` ? '已复制全部 SHA256SUMS' : '复制全部 SHA256SUMS' }}
          </button>
        </div>

        <div class="nl-img-list" role="table" aria-label="同版本配套镜像列表">
          <div class="nl-img-list-head" role="row">
            <span role="columnheader">镜像文件</span>
            <span role="columnheader" class="nl-col-right">SHA256 校验值</span>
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
                :title="`点击复制完整 SHA256：${img.sha256}`"
                @click="copyText(`${rel.id}-${img.name}`, img.sha256)"
              >
                <code>{{ shortHash(img.sha256) }}</code>
                <span class="nl-hash-state">
                  {{ copiedKey === `${rel.id}-${img.name}` ? '已复制' : '复制' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- 本版本更新日志 -->
        <details class="nl-changelog" open>
          <summary>查看 {{ rel.date }} 版本更新内容（{{ rel.changelog.length }} 项）</summary>
          <ul>
            <li v-for="line in rel.changelog" :key="line">{{ line }}</li>
          </ul>
        </details>
      </div>
    </section>
  </div>
</template>
