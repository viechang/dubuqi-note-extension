<template>
  <div class="kroki-block" v-bind="attrs || {}">
    <p v-if="!premium" class="kroki-notice">
      <span class="kroki-notice-text">{{ i18n.t('premium-tip') }}</span>
      <button type="button" class="btn small kroki-upgrade-btn" @click="openPremium">{{ i18n.t('premium-action') }}</button>
    </p>

    <div v-else class="kroki-body" :class="{ 'is-loading': status === 'loading', 'is-error': status === 'error' }">
      <p v-if="status === 'error'" class="kroki-error" :title="errorDetail" role="alert">
        <span class="kroki-error-text">{{ i18n.t('load-failed') }}<template v-if="errorBrief">（{{ errorBrief }}）</template></span>
        <button type="button" class="btn small" @click="retry">{{ i18n.t('retry') }}</button>
      </p>
      <p v-else-if="status === 'loading' && !imgSrc" class="kroki-loading">
        <span>{{ i18n.t('loading') }}</span>
      </p>
      <img
        v-if="imgSrc"
        class="kroki-img"
        :src="imgSrc"
        :alt="type + ' diagram'"
        :style="{ opacity: status === 'loading' ? 0.55 : 1 }"
        :[onlyChildAttr]="'true'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { errorMessage, getHostCtx } from './host'
import {
  buildKrokiUrl,
  bytesToBase64,
  defaultKrokiImgUrl,
  settingKeyKrokiUrl,
  SimpleLruCache,
} from './kroki-core'
import { createKrokiI18n } from './i18n'

const props = defineProps<{
  type: string
  code: string
  attrs?: Record<string, unknown>
}>()

const ctx = getHostCtx()
const i18n = createKrokiI18n(ctx)
const logger = ctx.utils.getLogger(`${__EXTENSION_ID__}.preview`)
const onlyChildAttr = ctx.args.DOM_ATTR_NAME.ONLY_CHILD

const cache = new SimpleLruCache<string>(60)
const premium = ref(ctx.getPremium())
const status = ref<'loading' | 'ready' | 'error'>('loading')
const imgSrc = ref('')
const errorBrief = ref('')
const errorDetail = ref('')

let seq = 0
let timer: ReturnType<typeof setTimeout> | null = null
let controller: AbortController | null = null

function openPremium () {
  ctx.showPremium()
}

async function loadNow (): Promise<void> {
  const current = ++seq
  controller?.abort()
  const abort = new AbortController()
  controller = abort

  if (!premium.value) return

  const template = ctx.setting.getSetting(settingKeyKrokiUrl, defaultKrokiImgUrl)
  const built = buildKrokiUrl(template, props.type, props.code, (data, opts) => ctx.lib.pako.deflate(data, opts))
  if (!built.ok) {
    if (current !== seq) return
    status.value = 'error'
    errorBrief.value = i18n.t(built.reason === 'template' ? 'invalid-template' : 'invalid-type', props.type)
    errorDetail.value = errorBrief.value
    return
  }

  const cached = cache.get(built.url)
  if (cached) {
    if (current !== seq) return
    imgSrc.value = cached
    status.value = 'ready'
    errorBrief.value = ''
    errorDetail.value = ''
    return
  }

  status.value = 'loading'
  try {
    const res = await ctx.api.proxyFetch(built.url, {
      method: 'GET',
      timeout: 30_000,
      signal: abort.signal,
    })
    if (abort.signal.aborted || current !== seq) return

    const bodyText = await res.text()
    if (abort.signal.aborted || current !== seq) return

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}: ${bodyText.slice(0, 300)}`)
    }
    if (!bodyText.includes('<svg')) {
      throw new Error(`Unexpected Kroki response (not SVG): ${bodyText.slice(0, 200)}`)
    }

    const dataUrl = 'data:image/svg+xml;base64,' + bytesToBase64(new TextEncoder().encode(bodyText))
    cache.set(built.url, dataUrl)
    imgSrc.value = dataUrl
    status.value = 'ready'
    errorBrief.value = ''
    errorDetail.value = ''
  } catch (error) {
    if (abort.signal.aborted || current !== seq) return
    if (error instanceof Error && error.name === 'AbortError') return
    logger.warn('kroki diagram render failed', { type: props.type, error })
    const message = errorMessage(error)
    status.value = 'error'
    const httpMatch = message.match(/HTTP\s+(\d{3})/)
    errorBrief.value = httpMatch ? i18n.t('http-error', httpMatch[1]) : message.slice(0, 120)
    errorDetail.value = message
  }
}

function scheduleLoad (): void {
  if (timer !== null) clearTimeout(timer)
  timer = setTimeout(() => {
    timer = null
    void loadNow()
  }, 300)
}

function retry (): void {
  void loadNow()
}

watch(() => [props.code, props.type] as const, scheduleLoad)

const onPremiumChange = () => {
  const next = ctx.getPremium()
  if (next !== premium.value) {
    premium.value = next
    if (next) scheduleLoad()
  }
}

const onSettingChange = (payload: { changedKeys?: string[] } | undefined) => {
  if (payload?.changedKeys?.includes(settingKeyKrokiUrl)) scheduleLoad()
}

onMounted(() => {
  void loadNow()
  ctx.registerHook('PREMIUM_STATUS_CHANGED', onPremiumChange)
  ctx.registerHook('SETTING_CHANGED', onSettingChange)
})

onBeforeUnmount(() => {
  seq++
  if (timer !== null) clearTimeout(timer)
  controller?.abort()
  ctx.removeHook('PREMIUM_STATUS_CHANGED', onPremiumChange)
  ctx.removeHook('SETTING_CHANGED', onSettingChange)
})
</script>

<style scoped>
.kroki-block {
  margin: 8px 0;
}

.kroki-body {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.kroki-img {
  max-width: 100%;
  transition: opacity 0.15s ease;
}

.kroki-loading,
.kroki-notice,
.kroki-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  font-size: var(--m-fs-small, 13px);
  color: var(--g-text-secondary);
  background: var(--g-surface-sunken, transparent);
  border: 1px solid var(--g-border-subtle);
  border-radius: var(--m-radius-item, 6px);
  width: fit-content;
  max-width: 100%;
}

.kroki-notice-text {
  color: var(--g-text-primary);
}
</style>
