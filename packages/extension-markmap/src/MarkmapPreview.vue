<template>
  <div class="markmap-preview-root">
    <p v-if="img" class="markmap-export-img"><img :src="img" alt="Markmap" /></p>
    <div :class="['markmap-preview', fence ? 'is-fence' : 'is-full', { hidden: !!img }]">
      <div class="markmap-preview-action">
        <button type="button" class="btn small" title="SVG" @click="downloadSvg">SVG</button>
        <button type="button" class="btn small" title="PNG" @click="downloadPng">PNG</button>
        <button type="button" class="btn small" :title="i18n.t('reload')" @click="reloadFrame">{{ i18n.t('reload') }}</button>
        <button type="button" class="btn small" :title="i18n.t('open-in-new-window')" @click="openNewWindow">{{ i18n.t('open-in-new-window') }}</button>
      </div>
      <iframe
        v-if="srcUrl"
        ref="iframeRef"
        class="markmap-iframe"
        :src="srcUrl"
        frameborder="0"
        title="Markmap"
        @load="onIframeLoad"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { errorMessage, getHostCtx } from './host'
import type { HostDoc } from './host'
import type { MarkdownIt } from 'markdown-it'
import type { Markmap } from 'markmap-view'
import type { ITransformHooks, Transformer } from 'markmap-lib'
import {
  buildHTML,
  getLinkApi,
  getWikiLinksApi,
  serializeSvgForExport,
  waitForMarkmapReady,
  type ReadyPollToken,
} from './helper'
import { createMarkmapI18n } from './i18n'

const RULE_NAME = 'wiki-links'

interface D3Like {
  zoomIdentity: {
    scale: (k: number) => unknown
  }
}

interface MarkmapWindow extends Window {
  __markmapReady?: boolean
  __markmapBootstrapped?: boolean
  markmap?: {
    Markmap: { create: (el: string, opts: Record<string, unknown>, root: unknown) => Markmap }
    Transformer: new (plugins: unknown[]) => Transformer
    builtInPlugins: unknown[]
    Toolbar: { create: (mm: Markmap) => { el: HTMLElement, showBrand: boolean } }
    globalCSS?: string
  }
  transformer?: Transformer
  mm?: Markmap
  d3?: D3Like
  markdown?: { enable: (names: string[], ignoreInvalid?: boolean) => void, disable: (names: string[], ignoreInvalid?: boolean) => void }
}

const props = withDefaults(defineProps<{
  file?: HostDoc | null
  source: string
  fence?: boolean
}>(), {
  file: undefined,
  fence: true,
})

const ctx = getHostCtx()
const i18n = createMarkmapI18n(ctx)
const logger = ctx.utils.getLogger(`${__EXTENSION_ID__}.preview`)

const img = ref('')
const srcUrl = ref('')
const iframeRef = ref<HTMLIFrameElement | null>(null)

let bootToken: ReadyPollToken | null = null
let winOpenTimer: ReturnType<typeof setInterval> | null = null
let winOpenTimeout: ReturnType<typeof setTimeout> | null = null

function cancelPendingBoot () {
  if (bootToken) bootToken.cancelled = true
  bootToken = null
}

function buildFrameSrc (): string {
  const html = buildHTML()
  return ctx.embed.buildSrc(html, 'Markmap', { globalStyle: false })
}

function init () {
  cancelPendingBoot()
  srcUrl.value = ''
  ctx.lib.vue.nextTick(() => {
    srcUrl.value = buildFrameSrc()
  })
}

function reloadFrame () {
  init()
}

function clearNewWindowTimers () {
  if (winOpenTimer !== null) {
    clearInterval(winOpenTimer)
    winOpenTimer = null
  }
  if (winOpenTimeout !== null) {
    clearTimeout(winOpenTimeout)
    winOpenTimeout = null
  }
}

function openNewWindow () {
  const html = buildHTML()
  const url = ctx.embed.buildSrc(html, 'Markmap', { globalStyle: false })
  const win = ctx.env.openWindow(url, '_blank', { alwaysOnTop: false })
  if (!win) return

  clearNewWindowTimers()
  let opened = false
  winOpenTimer = setInterval(() => {
    if (opened) return
    try {
      if (win.closed) {
        clearNewWindowTimers()
        return
      }
      const target = win as unknown as MarkmapWindow
      if (target.document?.readyState === 'complete' && target.__markmapReady && target.document.getElementById('markmap')) {
        opened = true
        clearNewWindowTimers()
        void bootstrapWindow(target).catch(e => logger.warn('init new-window markmap failed', e))
      }
    } catch {
      // 窗口导航切换期间短暂不可访问，下轮重试
    }
  }, 120)
  winOpenTimeout = setTimeout(clearNewWindowTimers, 20000)
}

function render (win?: Window) {
  const target = (win || iframeRef.value?.contentWindow) as MarkmapWindow | null
  if (!target || !target.transformer || !target.markmap?.Markmap) return

  const content = props.source || ''
  if (target.markdown) {
    const enableWikiLinks = ctx.setting.getSetting('render.md-wiki-links', true)
    if (enableWikiLinks) target.markdown.enable([RULE_NAME], true)
    else target.markdown.disable([RULE_NAME], true)
  }

  try {
    const { root } = target.transformer.transform(content)
    const mm = target.mm
    if (mm) {
      void mm.setData(root)
    } else {
      const created = target.markmap.Markmap.create('#markmap', { duration: 200 }, root)
      const toolbarObj = target.markmap.Toolbar.create(created)
      const toolbar = toolbarObj.el
      toolbarObj.showBrand = false
      toolbar.style.position = 'fixed'
      toolbar.style.top = '6px'
      toolbar.style.left = '6px'
      toolbar.style.zIndex = '100'
      target.document.body.appendChild(toolbar)
      target.mm = created
    }
  } catch (error) {
    logger.warn('markmap render failed', error)
  }
}

type InlineRuleFn = Parameters<MarkdownIt['inline']['ruler']['after']>[2]

async function bootstrapWindow (target: MarkmapWindow): Promise<void> {
  if (target.__markmapBootstrapped) return
  if (!target.markmap?.Transformer || !target.markmap?.Markmap) return
  target.__markmapBootstrapped = true

  const markmap = target.markmap
  const linkApi = getLinkApi(ctx)
  const wikiLinksApi = getWikiLinksApi(ctx)

  const linkPlugin = {
    name: 'dubuqi-link-bridge',
    transform (hooks: ITransformHooks) {
      hooks.parser.tap((md: MarkdownIt) => {
        target.markdown = md as unknown as MarkmapWindow['markdown']
        if (linkApi) {
          md.core.ruler.push('convert-relative-path', (state) => {
            state.env = {
              ...state.env,
              file: {
                name: props.file?.name,
                repo: props.file?.repo,
                path: props.file?.path,
              },
            }
            linkApi.mdRuleConvertLink(state)
          })
        }
        if (wikiLinksApi) {
          md.inline.ruler.after('link', RULE_NAME, wikiLinksApi.mdRuleWikiLinks as unknown as InlineRuleFn)
        }
      })
      return {}
    },
  }

  const transformer = new markmap.Transformer([
    ...markmap.builtInPlugins,
    linkPlugin,
  ])
  target.transformer = transformer

  transformer.hooks.retransform.tap(() => {
    render(target)
  })

  render(target)

  target.addEventListener('click', (e: Event) => {
    const el = e.target as HTMLElement | null
    const anchor = el?.closest?.('a') as HTMLAnchorElement | null
    if (anchor && anchor.tagName === 'A') {
      const currentLinkApi = getLinkApi(ctx)
      if (currentLinkApi?.htmlHandleLink(anchor)) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
  }, true)
}

async function onWindowReady (win: MarkmapWindow, token: ReadyPollToken): Promise<void> {
  const ok = await waitForMarkmapReady(win, token)
  if (!ok || token.cancelled) return
  await bootstrapWindow(win)
}

const onIframeLoad = () => {
  const win = iframeRef.value?.contentWindow as MarkmapWindow | null
  if (!win) return
  if (bootToken) bootToken.cancelled = true
  const token: ReadyPollToken = { cancelled: false }
  bootToken = token
  void onWindowReady(win, token).catch(error => logger.warn('markmap bootstrap failed', error))
}

async function prepareExport (fun: (el: SVGSVGElement) => Promise<void>): Promise<void> {
  const win = iframeRef.value?.contentWindow as MarkmapWindow | null
  if (!win || !win.mm) throw new Error('Markmap is not ready yet')
  const mm = win.mm
  const d3 = win.d3
  if (!d3) throw new Error('d3 is not loaded')

  const p = d3.zoomIdentity.scale(1)
  await mm.svg.transition().duration(0).call(mm.zoom.transform, p).end().catch(() => 0)

  const svgNode = mm.svg.node() as SVGSVGElement
  if (!svgNode) throw new Error('SVG node missing')
  const style = svgNode.getAttribute('style') || ''
  const { x, y, width, height } = svgNode.getBBox()
  const exportHeight = Math.max(10, height + 20)
  const exportWidth = Math.max(10, width + 20)
  svgNode.setAttribute('width', String(exportWidth))
  svgNode.setAttribute('height', String(exportHeight))
  svgNode.setAttribute('viewBox', `${x - 10} ${y - 10} ${exportWidth} ${exportHeight}`)
  svgNode.removeAttribute('style')

  const prevDuration = mm.options.duration
  try {
    await fun(svgNode)
  } finally {
    svgNode.removeAttribute('width')
    svgNode.removeAttribute('height')
    svgNode.removeAttribute('viewBox')
    svgNode.setAttribute('style', style)
    mm.options.duration = 0
    await mm.fit().catch(() => undefined)
    mm.options.duration = prevDuration
  }
}

async function getSvg (): Promise<string> {
  let svgText = ''
  await prepareExport(async (el) => {
    const win = iframeRef.value?.contentWindow as MarkmapWindow | null
    const globalCss = String(win?.markmap?.globalCSS || '')
    svgText = serializeSvgForExport(el, globalCss)
  })
  return svgText
}

async function downloadSvg () {
  try {
    const svg = await getSvg()
    ctx.utils.downloadContent('markmap.svg', svg, 'image/svg+xml')
  } catch (error) {
    logger.warn('export svg failed', error)
    ctx.ui.useToast().show('warning', i18n.t('export-svg-failed') + ': ' + errorMessage(error), 5000)
  }
}

/** 原生 Canvas 将 SVG 光栅化为 PNG（宿主已移除 ctx.lib.domtoimage，原生方案零依赖、矢量清晰）。 */
async function svgToPngDataUrl (svgText: string, scale = 2): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const parser = new DOMParser().parseFromString(svgText, 'image/svg+xml')
    const rootEl = parser.documentElement
    const width = Number.parseFloat(rootEl.getAttribute('width') || '') || 800
    const height = Number.parseFloat(rootEl.getAttribute('height') || '') || 600

    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const image = new Image()
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(width * scale))
        canvas.height = Math.max(1, Math.round(height * scale))
        const context = canvas.getContext('2d')
        if (!context) throw new Error('Canvas 2D context unavailable')
        context.fillStyle = '#ffffff'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        const dataUrl = canvas.toDataURL('image/png')
        URL.revokeObjectURL(url)
        resolve(dataUrl)
      } catch (err) {
        URL.revokeObjectURL(url)
        reject(err instanceof Error ? err : new Error(String(err)))
      }
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to rasterize SVG'))
    }
    image.src = url
  })
}

async function downloadPng () {
  try {
    const svg = await getSvg()
    const dataUrl = await svgToPngDataUrl(svg, 2)
    ctx.utils.downloadDataURL('markmap.png', dataUrl)
  } catch (error) {
    logger.warn('export png failed', error)
    ctx.ui.useToast().show('warning', i18n.t('export-png-failed'), 5000)
  }
}

async function beforeExport () {
  if (!props.fence) return
  try {
    const svg = await getSvg()
    img.value = 'data:image/svg+xml;base64,' + ctx.utils.strToBase64(svg)
  } catch (error) {
    logger.warn('beforeExport snapshot failed', error)
    // 导出前快照失败不能静默吞掉：否则导出的 HTML/PDF 里思维导图会变成空白占位，向上抛出由宿主导出流程反馈用户。
    throw error
  }
}

async function afterExport () {
  img.value = ''
}

function changedSetting (payload: { changedKeys?: string[] } | undefined) {
  if (payload?.changedKeys?.includes('render.md-wiki-links')) render()
}

watch(() => props.source, () => {
  render()
})

onMounted(() => {
  init()
  ctx.registerHook('EXPORT_BEFORE_PREPARE', beforeExport)
  ctx.registerHook('EXPORT_AFTER_PREPARE', afterExport)
  ctx.registerHook('SETTING_CHANGED', changedSetting)
})

onBeforeUnmount(() => {
  cancelPendingBoot()
  clearNewWindowTimers()
  ctx.removeHook('EXPORT_BEFORE_PREPARE', beforeExport)
  ctx.removeHook('EXPORT_AFTER_PREPARE', afterExport)
  ctx.removeHook('SETTING_CHANGED', changedSetting)
})
</script>

<style>
.markmap-preview {
  transform: translateX(0);
  position: relative;
  background: #fff;
  width: 100%;
  border: 1px solid var(--g-border-subtle, transparent);
  border-radius: var(--m-radius-card, 8px);
  box-sizing: border-box;
}

.markmap-preview.is-fence {
  height: 320px;
  margin-bottom: var(--m-space-3, 8px);
}

.markmap-preview-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.markmap-preview.is-full {
  flex: 1 1 0;
  min-height: 0;
  height: auto;
  border: 0;
  border-radius: 0;
}

.markmap-preview.hidden {
  display: none;
}

.markmap-preview-action {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 100;
  padding: 6px;
  box-sizing: border-box;
  opacity: 0;
  transition: opacity 0.15s;
}

.markmap-preview:hover > .markmap-preview-action,
.markmap-preview-action:focus-within {
  opacity: 1;
}

.markmap-iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.markmap-export-img {
  margin: 0;
}
</style>
