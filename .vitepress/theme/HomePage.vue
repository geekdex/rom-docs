<script setup lang="ts">
import { withBase } from 'vitepress'
import PhoneShowcase from './PhoneShowcase.vue'

const highlights = [
  {
    index: '01',
    title: '真机实测为准',
    desc: '功能状态均基于真机测试、ADB/Fastboot 输出与内核日志记录，未验证项明确标注。',
  },
  {
    index: '02',
    title: '完整步骤与排查',
    desc: '覆盖环境准备、9008 备份、解锁 BL、刷入 Recovery、安装系统与异常恢复全流程。',
  },
  {
    index: '03',
    title: '校验与可复现',
    desc: '刷机镜像与解锁文件均附带 SHA256 校验值；开发文档记录编译命令与补丁清单。',
  },
]

const deviceSpecs = [
  { label: '机型代号', value: 'NX712J / PQ82A11' },
  { label: '芯片平台', value: 'Snapdragon 8 Gen 2 (kalama)' },
  { label: '适配版本', value: 'LineageOS 24.0 (Android 17)' },
  { label: '原厂基线', value: 'Android 15 (AQ3A.240812.002)' },
]

const latestBuild = {
  date: '2027-01-01',
  file: 'lineage-24.0-20270101-UNOFFICIAL-NX712J.zip',
}

const workingFeatures = [
  '120Hz 高刷显示、触摸屏与自动亮度',
  'Wi-Fi（2.4GHz / 5GHz 连接稳定，网络状态检测正常）',
  '蓝牙（开启与设备扫描正常）',
  '全部 4 颗摄像头（.5x 超广角 / 1x 主摄 / 2.3x 潜望长焦 / 屏下前摄）',
  '16:9 拍照时屏下前摄区域自动遮黑（平时无挖孔）',
  '原生 4K 30 帧录像（后置三摄）与 1080p / 4K 60 帧录像（主摄与长焦）',
  '双扬声器外放、麦克风与震动马达',
  '屏下指纹录入与解锁',
  '硬件传感器与电池耗电统计',
  'Recovery / FastbootD 真实电量显示',
  '双卡 5G、高清通话（VoNR / VoLTE）、短信与移动数据',
]
</script>

<template>
  <div class="nl-home">
    <!-- 合并后的顶部介绍区：居中标题 + 三栏原则（去掉冗余配图） -->
    <section class="nl-hero nl-hero-centered">
      <div class="nl-hero-bg" aria-hidden="true"></div>
      <div class="nl-container nl-hero-inner">
        <span class="nl-eyebrow">UNOFFICIAL COMMUNITY</span>
        <h1 class="nl-hero-title">
          Nubia <span class="nl-gradient-text">LineageOS</span>
        </h1>
        <p class="nl-hero-lead">
          为努比亚手机打造的纯净、开放、透明的非官方 LineageOS 社区适配站。
          <br class="nl-br-desktop" />
          所有步骤与功能状态基于真机验证，提供可校验的镜像与完整刷机文档。
        </p>

        <div class="nl-hero-actions">
          <a class="nl-btn nl-btn-primary" href="#devices">
            查看支持机型
            <span aria-hidden="true">↓</span>
          </a>
          <a class="nl-btn nl-btn-ghost" :href="withBase('/devices/nx712j/')">
            Z50 Ultra 详情
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="nl-hero-meta">
          <span><strong>1</strong> 款在维护机型</span>
          <span class="nl-dot" aria-hidden="true"></span>
          <span><strong>LineageOS 24.0</strong> · Android 17</span>
          <span class="nl-dot" aria-hidden="true"></span>
          <span><strong>Beta</strong> 测试阶段</span>
        </div>

        <div class="nl-principles" aria-label="站点原则">
          <article v-for="item in highlights" :key="item.index" class="nl-principle-card">
            <span class="nl-principle-index">{{ item.index }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 唯一视觉焦点：机型列表（当前仅 Z50 Ultra） -->
    <section id="devices" class="nl-section nl-devices">
      <div class="nl-container">
        <div class="nl-devices-head">
          <span class="nl-section-label">支持机型</span>
          <h2 class="nl-section-title">机型列表</h2>
          <p class="nl-section-desc">当前仅开放已完成真机启动与核心功能验证的机型，后续如有新增适配将同步更新。</p>
        </div>

        <article class="nl-device-card">
          <div class="nl-device-media nl-device-media-stage">
            <PhoneShowcase />
          </div>

          <div class="nl-device-body">
            <div class="nl-device-top">
              <span class="nl-status-badge">
                <span class="nl-status-dot" aria-hidden="true"></span>
                Beta 测试版
              </span>
              <span class="nl-code-pill">NX712J</span>
            </div>

            <h3 class="nl-device-name">Nubia Z50 Ultra</h3>
            <div class="nl-device-features-box" aria-label="功能适配状态">
              <p class="nl-device-features-label">已真机验证正常</p>
              <ul class="nl-device-features">
                <li v-for="feat in workingFeatures" :key="feat">{{ feat }}</li>
              </ul>
              <p class="nl-device-features-label nl-device-features-label-pending">待验证 / 说明</p>
              <ul class="nl-device-features nl-device-features-pending">
                <li>待验证：NFC 刷卡、红外遥控、GPS 室外定位、高功率快充</li>
                <li>当前 SELinux 状态为 <code>permissive</code></li>
              </ul>
            </div>

            <dl class="nl-spec-grid">
              <div v-for="spec in deviceSpecs" :key="spec.label" class="nl-spec-item">
                <dt>{{ spec.label }}</dt>
                <dd>{{ spec.value }}</dd>
              </div>
              <div class="nl-spec-item nl-spec-item-full">
                <dt>最新构建</dt>
                <dd class="nl-spec-build">
                  <span>
                    <strong>{{ latestBuild.date }}</strong>
                    <span class="nl-spec-build-file"> · {{ latestBuild.file }}</span>
                  </span>
                  <a class="nl-spec-link" :href="withBase('/devices/nx712j/downloads')">查看更新 →</a>
                </dd>
              </div>
            </dl>

            <div class="nl-device-actions">
              <a class="nl-btn nl-btn-primary" :href="withBase('/devices/nx712j/')">
                进入机型页
                <span aria-hidden="true">→</span>
              </a>
              <a class="nl-btn nl-btn-ghost" :href="withBase('/devices/nx712j/tools-setup')">
                安装教程
              </a>
              <a class="nl-btn nl-btn-ghost" :href="withBase('/devices/nx712j/downloads')">
                下载与校验
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- 底部使用提示与免责声明 -->
    <section class="nl-section nl-disclaimer-wrap">
      <div class="nl-container">
        <div class="nl-disclaimer">
          <p class="nl-disclaimer-title">使用提示与免责声明</p>
          <p>
            本站为个人业余时间维护的非官方（<code>UNOFFICIAL</code>）社区适配项目，与努比亚、中兴或任何厂商及运营商均无关联，所有教程与镜像均免费、按原样提供，不附带任何担保。
          </p>
          <p>
            解锁 Bootloader 与刷机操作会清空手机全部数据，并存在设备变砖、功能异常或影响官方保修等风险，<strong>不建议没有刷机经验的朋友尝试</strong>。本站不提供原厂回滚固件，操作前请务必自行备份个人资料、原厂关键分区并准备好回滚条件；因参考本站内容或使用相关文件产生的一切后果由操作者本人承担，与作者本人无关。若在操作中遇到问题，作者会在力所能及的范围内尽量提供排查建议，但不作修复承诺。
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
