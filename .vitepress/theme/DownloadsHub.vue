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
    id: '20261230-r2',
    version: '24.0',
    android: 'Android 17',
    date: '2026-12-30 (r2)',
    type: 'UNOFFICIAL',
    channel: 'Beta',
    latest: true,
    rom: {
      name: 'lineage-24.0-20261230-UNOFFICIAL-NX712J.zip',
      role: '完整刷机包（第 3 步 adb sideload）',
      size: '2.2 GB (2,345,528,074 B)',
      sha256: 'c2dc2d239efe0af369d6fd15ccfa8875f7c13db112ae1a26ac832473ea3bd455',
    },
    images: [
      {
        name: 'recovery.img',
        role: 'LineageOS Recovery',
        size: '100 MB',
        sha256: '293116b2091613e7bbd1c9f653dc2a4ccdf4b3b4b9af0b1906c54f91dabe93c0',
      },
      {
        name: 'boot.img',
        role: '内核启动镜像',
        size: '96 MB',
        sha256: 'a2d6471c01300b211a3c79693c39b88a3e89c2fc49252c467a6d779d8cfc0d87',
      },
      {
        name: 'vendor_boot.img',
        role: 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '7674dc10bc90ad617387352ca8c28a29e9d00a03f64a6d617d4b84aeebefda07',
      },
      {
        name: 'dtbo.img',
        role: '设备树覆盖镜像',
        size: '24 MB',
        sha256: '9577efd8bba2a5cc3b45f5add4ba66025dfd70954f22c14b6e4f210c0b2abc91',
      },
      {
        name: 'init_boot.img',
        role: '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '88c7379b0ea841d003f64391448cf347f0f8e1f38982b9624d14673e9a9bf707',
      },
      {
        name: 'vbmeta.img',
        role: 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'ac04f11cbd8ffacb1fe01d13e9f4941146f8519e22f6112b1dd247fda4a39257',
      },
      {
        name: 'vbmeta_system.img',
        role: 'System AVB 元数据',
        size: '64 KB',
        sha256: '907a2b36dee9e84df43148b7f9d9d2941afdcf3638c41ed4e6e7d83a3d20c0d4',
      },
    ],
    changelog: [
      '新增双卡 DSDS、5G NR_SA 与 Qualcomm IMS / VoNR 完整栈（实测中国广电 46015 n41 + 中国联通 46001 n78 同时在网与 IMS 注册）',
      '集成原厂 QtiTelephonyService.apk（com.qualcomm.qti.telephonyservice）及 MODIFY_AUDIO_ROUTING 权限白名单，修复通话完全无声问题（听筒/免提/静音/话筒均已真机人耳确认正常）',
      '集成原厂 ims.apk 与 zte-ims-shim，并添加 TelephonyResTarget / CarrierConfigResTarget 开启 VoLTE、VoNR、VT、WFC 与 UT',
      '新增电池使用情况与功耗配置 power_profile.xml（源自原厂并迁移至 Android 17 格式），修复亮屏时间与耗电归因丢失问题',
      '固化显示 VINTF 片段：vendor.qti.hardware.display.composer-service.xml 显式加入 PRODUCT_PACKAGES，防止增量重编丢失卡 logo',
      '新增 vendor SELinux 基础策略（sepolicy/vendor/，保持 Permissive 模式）',
      '脏刷提醒：若从旧版无 CarrierConfigResTarget 的系统脏刷升级，需清理 /data/user_de/0/com.android.phone/files/carrierconfig-*.xml 缓存',
    ],
  },
  {
    id: '20261230',
    version: '24.0',
    android: 'Android 17',
    date: '2026-12-30',
    type: 'UNOFFICIAL',
    channel: 'Beta',
    rom: {
      name: 'lineage-24.0-20261230-UNOFFICIAL-NX712J.zip',
      role: '完整刷机包（第 3 步 adb sideload）',
      size: '2.2 GB (2,344,828,924 B)',
      sha256: '5cd4c991fc921c7af16b190f668bb60eeafa41dcec52531a9d7710d4e0fc0dc3',
    },
    images: [
      {
        name: 'recovery.img',
        role: 'LineageOS Recovery',
        size: '100 MB',
        sha256: '3d042afb4449e86222ae944686ee1f390b88cceeeb3657990762595a9e1028eb',
      },
      {
        name: 'boot.img',
        role: '内核启动镜像',
        size: '96 MB',
        sha256: 'a2d6471c01300b211a3c79693c39b88a3e89c2fc49252c467a6d779d8cfc0d87',
      },
      {
        name: 'vendor_boot.img',
        role: 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '7674dc10bc90ad617387352ca8c28a29e9d00a03f64a6d617d4b84aeebefda07',
      },
      {
        name: 'dtbo.img',
        role: '设备树覆盖镜像',
        size: '24 MB',
        sha256: '9577efd8bba2a5cc3b45f5add4ba66025dfd70954f22c14b6e4f210c0b2abc91',
      },
      {
        name: 'init_boot.img',
        role: '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '88c7379b0ea841d003f64391448cf347f0f8e1f38982b9624d14673e9a9bf707',
      },
      {
        name: 'vbmeta.img',
        role: 'AVB 校验元数据',
        size: '64 KB',
        sha256: '689e1dbc524868f2313727433b252c21b0f2e71af16fbe6b0d6f618543fe8bbb',
      },
      {
        name: 'vbmeta_system.img',
        role: 'System AVB 元数据',
        size: '64 KB',
        sha256: '9359da39b2203a08761f12d437be8b0d3750f1febd29a4bca77e7dddb3cec07c',
      },
    ],
    changelog: [
      '修复 Goodix gf95xx 光学屏下指纹：对齐原厂传感器坐标 558|1810|94、修复锁屏图标弧形黑块（pixel_pitch=63.463）、修复录入完成后 HBM 高亮常亮',
      '修复 Recovery / FastbootD 电量读取：挂载 modem 分区并设置 firmware_class.path=/firmware/image，按 remoteproc*/name 动态匹配启动 ADSP（实测 battery-voltage / battery-soc 上报真实值）',
      '精简国内 Captive Portal 检测 RRO：移除 connect.rom.miui.com，仅保留 www.google.cn/generate_204 与 connectivitycheck.gstatic.cn/generate_204',
      '修复 DEVICE_MANIFEST_FILE 中重复声明 vendor.qti.hardware.display.composer-service.xml 导致的 VINTF 校验冲突',
    ],
  },
  {
    id: '20261228',
    version: '24.0',
    android: 'Android 17',
    date: '2026-12-28',
    type: 'UNOFFICIAL',
    channel: 'Beta',
    rom: {
      name: 'lineage-24.0-20261228-UNOFFICIAL-NX712J.zip',
      role: '完整刷机包（第 3 步 adb sideload）',
      size: '2.2 GB (2,344,383,130 B)',
      sha256: 'c09797359c75b0cd1c591acf9078f9afa900c3356f18dd5a7fa33fe8068be0d7',
    },
    images: [
      {
        name: 'recovery.img',
        role: 'LineageOS Recovery',
        size: '100 MB',
        sha256: '2cb31b4555f82cbae4cccdafd61cb1630cb79f896f15c2d4c5efaf62cd49c0f4',
      },
      {
        name: 'boot.img',
        role: '内核启动镜像',
        size: '96 MB',
        sha256: 'a2d6471c01300b211a3c79693c39b88a3e89c2fc49252c467a6d779d8cfc0d87',
      },
      {
        name: 'vendor_boot.img',
        role: 'Vendor 启动镜像',
        size: '96 MB',
        sha256: '7674dc10bc90ad617387352ca8c28a29e9d00a03f64a6d617d4b84aeebefda07',
      },
      {
        name: 'dtbo.img',
        role: '设备树覆盖镜像',
        size: '24 MB',
        sha256: '9577efd8bba2a5cc3b45f5add4ba66025dfd70954f22c14b6e4f210c0b2abc91',
      },
      {
        name: 'init_boot.img',
        role: '通用 Ramdisk',
        size: '8.0 MB',
        sha256: '88c7379b0ea841d003f64391448cf347f0f8e1f38982b9624d14673e9a9bf707',
      },
      {
        name: 'vbmeta.img',
        role: 'AVB 校验元数据',
        size: '64 KB',
        sha256: 'c715eed9e48a23228a15b8d434a2051152d8e96c73a8929671ed5a4933aaa5e7',
      },
      {
        name: 'vbmeta_system.img',
        role: 'System AVB 元数据',
        size: '64 KB',
        sha256: '3d1e82a1c3a3023771312df07b5b0dfd335789c18e0e015b57084168d26a2fbf',
      },
    ],
    changelog: [
      '完成首次全量打包：lineage-24.0-20261228-UNOFFICIAL-NX712J.zip',
      '修复 vendor.qti.hardware.display.composer-service.xml 重复 VINTF 声明',
      'Wi-Fi（2.4GHz / 5GHz 扫描与自动回连、出厂 MAC 正常）',
      '相机与 MediaCodecList 死锁修复（前后摄、预览、拍照、手电筒正常）',
      '双扬声器外放静音修复（艾为 aw882xx SmartPA）与麦克风录音正常',
      '震动马达触发内核 Panic 修复（vibrator/trigger = none）',
      '26 个 vendor ELF 统一切换至 libtinyxml2_1.so',
      '内置国内 Captive Portal 检测 RRO（www.google.cn/generate_204）',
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
