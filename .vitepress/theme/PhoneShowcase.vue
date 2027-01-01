<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const slides = computed(() => [
  {
    id: 'home',
    label: isEn.value ? 'Home' : '桌面',
    caption: isEn.value ? 'Clean Trebuchet Home' : '纯净 Trebuchet 桌面',
    src: '/images/devices/nx712j/homescreen.png',
    alt: isEn.value
      ? 'Nubia Z50 Ultra running LineageOS 24.0 home screen'
      : 'Nubia Z50 Ultra 运行 LineageOS 24.0 的桌面主屏截图',
    glow: 'radial-gradient(circle, rgba(56, 189, 248, 0.38) 0%, rgba(79, 70, 229, 0.12) 60%, transparent 75%)',
  },
  {
    id: 'drawer',
    label: isEn.value ? 'Apps' : '应用',
    caption: isEn.value ? 'Minimal App Drawer' : '精简内置应用抽屉',
    src: '/images/devices/nx712j/app-drawer.png',
    alt: isEn.value
      ? 'Nubia Z50 Ultra running LineageOS 24.0 app drawer'
      : 'Nubia Z50 Ultra 运行 LineageOS 24.0 的应用抽屉截图',
    glow: 'radial-gradient(circle, rgba(99, 102, 241, 0.38) 0%, rgba(56, 189, 248, 0.14) 60%, transparent 75%)',
  },
  {
    id: 'about',
    label: isEn.value ? 'System' : '系统',
    caption: 'Android 17 · NX712J',
    src: '/images/devices/nx712j/about-android17.png',
    alt: isEn.value
      ? 'Nubia Z50 Ultra running LineageOS 24.0 Android 17 about phone screen'
      : 'Nubia Z50 Ultra 运行 LineageOS 24.0 Android 17 的系统版本信息截图',
    glow: 'radial-gradient(circle, rgba(16, 185, 129, 0.30) 0%, rgba(79, 70, 229, 0.14) 60%, transparent 75%)',
  },
])

const activeIndex = ref(0)
const isPaused = ref(false)
const isZoomed = ref(false)
const INTERVAL_MS = 3800
let timer: ReturnType<typeof setInterval> | null = null
let touchStartX = 0
let savedOverflow = ''

function startTimer() {
  stopTimer()
  timer = setInterval(() => {
    if (!isPaused.value && !isZoomed.value) {
      activeIndex.value = (activeIndex.value + 1) % slides.value.length
    }
  }, INTERVAL_MS)
}

function stopTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function selectSlide(idx: number) {
  activeIndex.value = (idx + slides.value.length) % slides.value.length
  if (!isZoomed.value) {
    startTimer()
  }
}

function openZoom() {
  isZoomed.value = true
}

function closeZoom() {
  isZoomed.value = false
}

function handleKeydown(e: KeyboardEvent) {
  if (!isZoomed.value) return
  if (e.key === 'Escape') {
    closeZoom()
  } else if (e.key === 'ArrowRight') {
    selectSlide(activeIndex.value + 1)
  } else if (e.key === 'ArrowLeft') {
    selectSlide(activeIndex.value - 1)
  }
}

function handleTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0]?.clientX ?? 0
}

function handleTouchEnd(e: TouchEvent) {
  const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX
  if (Math.abs(deltaX) > 42) {
    selectSlide(deltaX < 0 ? activeIndex.value + 1 : activeIndex.value - 1)
  }
}

watch(isZoomed, (open) => {
  if (typeof document === 'undefined') return
  if (open) {
    savedOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = savedOverflow
    startTimer()
  }
})

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!prefersReduced) {
      startTimer()
    }
  }
})

onBeforeUnmount(() => {
  stopTimer()
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  if (typeof document !== 'undefined' && isZoomed.value) {
    document.body.style.overflow = savedOverflow
  }
})
</script>

<template>
  <div
    class="nl-phone-stage"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
  >
    <!-- 随屏幕切换的柔和背光 -->
    <div
      class="nl-phone-glow"
      :style="{ background: slides[activeIndex].glow }"
      aria-hidden="true"
    ></div>

    <!-- 可点击放大的 Z50 Ultra 方正直角真全面屏机身 -->
    <button
      type="button"
      class="nl-phone-trigger"
      aria-label="点击放大预览 Nubia Z50 Ultra 当前屏幕截图"
      @click="openZoom"
    >
      <div class="nl-phone-chassis">
        <div class="nl-phone-btn nl-btn-vol" aria-hidden="true"></div>
        <div class="nl-phone-btn nl-btn-slider" aria-hidden="true"></div>
        <div class="nl-phone-btn nl-btn-power" aria-hidden="true"></div>
        <div class="nl-phone-earpiece" aria-hidden="true"></div>
        <div class="nl-phone-screen">
          <Transition name="nl-screen-swap">
            <img
              :key="slides[activeIndex].id"
              :src="withBase(slides[activeIndex].src)"
              :alt="slides[activeIndex].alt"
              class="nl-screen-img"
              loading="lazy"
              decoding="async"
            />
          </Transition>
        </div>
      </div>

      <span class="nl-zoom-hint">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
        </svg>
        {{ isEn ? 'Click to zoom' : '点击放大预览' }}
      </span>
    </button>

    <!-- 底部切换胶囊 -->
    <div class="nl-phone-controls" role="tablist" aria-label="切换系统截图">
      <button
        v-for="(slide, idx) in slides"
        :key="slide.id"
        type="button"
        role="tab"
        :aria-selected="activeIndex === idx"
        class="nl-phone-tab"
        :class="{ 'is-active': activeIndex === idx }"
        @click="selectSlide(idx)"
      >
        <span>{{ slide.label }}</span>
        <span
          v-if="activeIndex === idx"
          class="nl-tab-progress"
          :class="{ 'is-paused': isPaused || isZoomed }"
          aria-hidden="true"
        ></span>
      </button>
    </div>

    <p class="nl-phone-caption">{{ slides[activeIndex].caption }} · {{ isEn ? 'Real Device' : '真机实拍' }}</p>

    <!-- 放大预览弹窗（整机边框 + 当前截图一同放大，支持 H5 左右滑动与 ESC 关闭） -->
    <Teleport to="body">
      <Transition name="nl-zoom-modal">
        <div
          v-if="isZoomed"
          class="nl-zoom-overlay"
          role="dialog"
          aria-modal="true"
          :aria-label="`${slides[activeIndex].caption} 放大预览`"
          @click.self="closeZoom"
        >
          <button
            type="button"
            class="nl-zoom-close"
            aria-label="关闭放大预览"
            @click="closeZoom"
          >
            ✕
          </button>

          <div
            class="nl-zoom-stage"
            @click.self="closeZoom"
            @touchstart.passive="handleTouchStart"
            @touchend.passive="handleTouchEnd"
          >
            <button
              type="button"
              class="nl-zoom-nav nl-zoom-prev"
              aria-label="上一张截图"
              @click="selectSlide(activeIndex - 1)"
            >
              ‹
            </button>

            <div class="nl-zoom-phone-wrap">
              <div class="nl-phone-chassis nl-phone-chassis-zoom">
                <div class="nl-phone-btn nl-btn-vol" aria-hidden="true"></div>
                <div class="nl-phone-btn nl-btn-slider" aria-hidden="true"></div>
                <div class="nl-phone-btn nl-btn-power" aria-hidden="true"></div>
                <div class="nl-phone-earpiece" aria-hidden="true"></div>
                <div class="nl-phone-screen">
                  <Transition name="nl-screen-swap">
                    <img
                      :key="`zoom-${slides[activeIndex].id}`"
                      :src="withBase(slides[activeIndex].src)"
                      :alt="slides[activeIndex].alt"
                      class="nl-screen-img"
                    />
                  </Transition>
                </div>
              </div>
            </div>

            <button
              type="button"
              class="nl-zoom-nav nl-zoom-next"
              aria-label="下一张截图"
              @click="selectSlide(activeIndex + 1)"
            >
              ›
            </button>
          </div>

          <div class="nl-zoom-footer">
            <div class="nl-phone-controls nl-zoom-controls" role="tablist" aria-label="放大模式下切换截图">
              <button
                v-for="(slide, idx) in slides"
                :key="`z-${slide.id}`"
                type="button"
                role="tab"
                :aria-selected="activeIndex === idx"
                class="nl-phone-tab"
                :class="{ 'is-active': activeIndex === idx }"
                @click="selectSlide(idx)"
              >
                <span>{{ slide.label }}</span>
              </button>
            </div>
            <p class="nl-zoom-meta">{{ slides[activeIndex].caption }} · {{ isEn ? 'Swipe or press Esc to close' : '可左右滑动或按 Esc 关闭' }}</p>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
