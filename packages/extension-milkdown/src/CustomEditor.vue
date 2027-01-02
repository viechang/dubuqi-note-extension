<template>
  <div ref="rootRef" class="milkdown-editor-wrapper" @keydown.esc.stop="onEscInWrapper">
    <div class="milkdown-toolbar">
      <div class="milkdown-toolbar-left">
        <span class="milkdown-mode-badge">Milkdown</span>
        <span class="milkdown-status" :class="{ dirty: dirty }">
          <i class="status-dot" aria-hidden="true" />{{ statusText }}
        </span>
      </div>
      <div class="milkdown-toolbar-actions">
        <button type="button" class="md-btn" @click="insertMath('inline')">{{ i18n.t('math-inline') }}</button>
        <button type="button" class="md-btn" @click="insertMath('block')">{{ i18n.t('math-block') }}</button>
        <span class="toolbar-sep" aria-hidden="true"></span>
        <button type="button" class="md-btn" :disabled="saving" @click="saveNow">{{ i18n.t('save') }}</button>
        <button type="button" class="md-btn primary" @click="switchToSource">{{ i18n.t('source-editor') }}</button>
        <button type="button" class="md-btn" @click="showAbout = true">{{ i18n.t('about-button') }}</button>
      </div>
    </div>
    <component
      :is="embedIFrame"
      class="milkdown-embed-iframe"
      :trusted="true"
      :html="html"
      :global-style="false"
      :trigger-parent-key-board-event="false"
      :auto-resize="false"
      :iframeProps="iframeProps"
    />

    <div v-if="showAbout" class="milkdown-about-backdrop" @click.self="showAbout = false">
      <div class="milkdown-about-card" role="dialog" aria-modal="true" :aria-label="i18n.t('about-title')">
        <div class="about-header">
          <img class="about-icon" :src="iconUrl" alt="" />
          <div class="about-title-wrap">
            <h2>{{ i18n.t('about-title') }}</h2>
            <span class="about-version">v{{ version }} · Milkdown 8.0</span>
          </div>
          <button type="button" class="about-close" aria-label="Close" @click="showAbout = false">×</button>
        </div>
        <div class="about-body">
          <p class="about-intro">{{ i18n.t('about-intro') }}</p>
          <h3>{{ i18n.t('about-entries-title') }}</h3>
          <ol class="about-entries">
            <li>{{ i18n.t('entry-1') }}</li>
            <li>{{ i18n.t('entry-2') }}</li>
            <li>{{ i18n.t('entry-3') }}</li>
            <li>{{ i18n.t('entry-4') }}</li>
          </ol>
          <p class="about-note">{{ i18n.t('entry-note') }}</p>
        </div>
        <div class="about-footer">
          <button type="button" class="md-btn" @click="openExtensionManager">{{ i18n.t('manage-extension') }}</button>
          <button type="button" class="md-btn primary" @click="showAbout = false">{{ i18n.t('close') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { getExtensionBasePath, getHostCtx } from './host'
import { createMilkdownI18n } from './i18n'
import { DEFAULT_SOURCE_EDITOR_NAME, syncDefaultMonacoContent } from './milkdown-core'

const MSG_CHANNEL = 'dubuqi-milkdown-channel'

const ctx = getHostCtx()
const i18n = createMilkdownI18n(ctx)
const embedIFrame = ctx.embed.IFrame
const version = __EXTENSION_VERSION__

const rootRef = ref<HTMLElement | null>(null)
const dirty = ref(false)
const saving = ref(false)
const showAbout = ref(false)
const remoteState = ref<'saved' | 'unsaved' | null>(null)

const basePath = getExtensionBasePath(__EXTENSION_ID__)
const iconUrl = `${basePath}/icon.svg`

// 不传 height 属性或内联 height style，统一由 CSS 类与 flex 布局接管尺寸，
// 避免 IFrame 组件默认 height="100px" 属性与内联百分比高度混用造成的高度塌陷。
const iframeProps = {}

const html = computed(() => {
  return [
    `<link rel="stylesheet" href="${basePath}/editor/style.css" />`,
    '<div id="editor" class="milkdown-host"></div>',
    `<script src="${basePath}/editor/index.js"><\/script>`,
  ].join('')
})

const statusText = computed(() => {
  if (dirty.value) return i18n.t('unsaved')
  return i18n.t('saved')
})

function getFrameEl (): HTMLIFrameElement | null {
  return rootRef.value?.querySelector('iframe') || null
}

function postCommand (action: string): boolean {
  const container = getFrameEl()
  if (!container?.contentWindow) return false
  container.contentWindow.postMessage({ channel: MSG_CHANNEL, action }, location.origin)
  return true
}

function insertMath (mode: 'inline' | 'block') {
  postCommand(mode === 'inline' ? 'insert-math-inline' : 'insert-math-block')
}

function saveNow () {
  if (saving.value) return
  saving.value = true
  postCommand('save')
  setTimeout(() => { saving.value = false }, 600)
}

function switchToSource () {
  // 先同步隐藏 Monaco 再切编辑器（按钮路径同样走同步，避免带着旧 Monaco 模型覆盖所见即所得新稿）
  syncDefaultMonacoContent(ctx)
  ctx.editor.switchEditor(DEFAULT_SOURCE_EDITOR_NAME)
  try {
    ctx.action.getActionHandler('editor.refresh-custom-editor')()
  } catch {
    // 忽略刷新动作未就绪的情况
  }
  ctx.workbench?.FileTabs?.refreshActionBtns?.()
  // 兜底二次同步：覆盖宿主切回默认编辑器异步装载模型的场景
  nextTick(() => {
    setTimeout(() => syncDefaultMonacoContent(ctx), 60)
  })
}

function openExtensionManager () {
  showAbout.value = false
  ctx.showExtensionManager(__EXTENSION_ID__)
}

const updateDirtyFromStore = () => {
  const file = ctx.store.state.currentFile
  if (!file) {
    dirty.value = false
    return
  }
  dirty.value = remoteState.value === 'unsaved' || file.status === 'unsaved' || ctx.store.state.currentContent !== (file.content || '')
}

const onIframeMessage = (event: MessageEvent) => {
  if (event.origin !== location.origin) return
  const data = event.data as { channel?: string, type?: string, dirty?: boolean } | null
  if (!data || data.channel !== MSG_CHANNEL || data.type !== 'dirty') return
  remoteState.value = data.dirty ? 'unsaved' : 'saved'
  dirty.value = data.dirty ? true : updateStoreCleanCheck()
}

function updateStoreCleanCheck (): boolean {
  const file = ctx.store.state.currentFile
  if (!file) return false
  return file.status === 'unsaved' || ctx.store.state.currentContent !== (file.content || '')
}

const onWindowKeydown = (event: KeyboardEvent) => {
  if (showAbout.value && event.key === 'Escape') {
    event.stopPropagation()
    showAbout.value = false
  }
}

function onEscInWrapper () {
  if (showAbout.value) showAbout.value = false
}

let stopWatch: (() => void) | null = null

onMounted(() => {
  stopWatch = ctx.lib.vue.watch(
    () => `${ctx.store.state.currentContent}\u0000${ctx.store.state.currentFile?.status || ''}\u0000${ctx.store.state.currentFile?.content || ''}`,
    () => {
      remoteState.value = null
      updateDirtyFromStore()
    },
  )
  window.addEventListener('message', onIframeMessage)
  window.addEventListener('keydown', onWindowKeydown, true)
})

onBeforeUnmount(() => {
  stopWatch?.()
  window.removeEventListener('message', onIframeMessage)
  window.removeEventListener('keydown', onWindowKeydown, true)
})
</script>

<style scoped>
.milkdown-editor-wrapper {
  /* 宿主 Layout.vue 的 .editor 容器为 position: relative; height: 100%。
     用 absolute inset:0 直接铺满编辑器 pane，彻底避开多层百分比高度与 flex-basis 解析断链。 */
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--g-surface-elev);
}

.milkdown-toolbar {
  flex: 0 0 var(--m-toolbar-h);
  min-height: var(--m-toolbar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-3);
  padding: 0 var(--m-space-3);
  border-bottom: 1px solid var(--g-border-default);
  background: var(--g-surface-panel, var(--g-surface-elev));
  font-size: var(--m-fs-caption);
  color: var(--g-text-secondary);
  box-sizing: border-box;
  user-select: none;
}

.milkdown-toolbar-left {
  display: flex;
  align-items: center;
  gap: var(--m-space-3);
  min-width: 0;
}

.milkdown-mode-badge {
  display: inline-flex;
  align-items: center;
  padding: 0 var(--m-space-2);
  height: var(--m-space-6);
  line-height: var(--m-space-6);
  border-radius: var(--m-radius-item);
  background: var(--g-surface-selected);
  color: var(--g-color-accent-ink, var(--g-color-accent));
  font-weight: 600;
  letter-spacing: 0.2px;
}

.milkdown-status {
  display: inline-flex;
  align-items: center;
  gap: var(--m-space-2);
  color: var(--g-text-tertiary);
  white-space: nowrap;
}

.milkdown-status .status-dot {
  width: var(--m-space-2);
  height: var(--m-space-2);
  border-radius: 50%;
  background: var(--g-text-tertiary);
}

.milkdown-status.dirty {
  color: var(--g-color-accent-ink, var(--g-color-accent));
}

.milkdown-status.dirty .status-dot {
  background: var(--g-color-accent);
}

.milkdown-toolbar-actions {
  display: flex;
  align-items: center;
  gap: var(--m-space-2);
}

.toolbar-sep {
  width: 1px;
  height: var(--m-space-5);
  background: var(--g-border-default);
  margin: 0 var(--m-space-1);
}

.md-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--m-space-7);
  padding: 0 var(--m-space-3);
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-control);
  background: var(--g-surface-elev);
  color: var(--g-text-primary);
  font-family: inherit;
  font-size: var(--m-fs-caption);
  line-height: 1;
  cursor: pointer;
  box-sizing: border-box;
  white-space: nowrap;
  transition: background-color var(--m-dur-fast) ease, border-color var(--m-dur-fast) ease;
}

.md-btn:hover:not(:disabled) {
  background: var(--g-surface-hover);
  border-color: var(--g-border-strong);
}

.md-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.md-btn.primary {
  border-color: var(--g-border-focus, var(--g-color-accent));
  color: var(--g-color-accent-ink, var(--g-color-accent));
  background: var(--g-surface-selected);
  font-weight: 600;
}

.md-btn:focus-visible {
  outline: 1px solid var(--g-border-focus);
  outline-offset: 1px;
}

.milkdown-embed-iframe {
  flex: 1 1 0;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 0;
  display: block;
  background: var(--g-surface-elev);
}

.milkdown-about-backdrop {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--g-text-primary) 22%, transparent);
  padding: var(--m-space-5);
  box-sizing: border-box;
}

.milkdown-about-card {
  width: 100%;
  max-width: 640px;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--g-surface-elev);
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-card);
  box-shadow: var(--g-shadow-float);
  overflow: hidden;
  color: var(--g-text-primary);
}

.about-header {
  display: flex;
  align-items: center;
  gap: var(--m-space-3);
  padding: var(--m-space-4) var(--m-space-4) var(--m-space-3);
  border-bottom: 1px solid var(--g-border-subtle);
}

.about-icon {
  width: var(--m-toolbar-h);
  height: var(--m-toolbar-h);
  flex: none;
}

.about-title-wrap {
  flex: 1;
  min-width: 0;
}

.about-title-wrap h2 {
  margin: 0;
  font-size: var(--m-fs-title, var(--m-fs-body));
  line-height: 1.3;
  color: var(--g-text-primary);
}

.about-version {
  font-size: var(--m-fs-caption);
  color: var(--g-text-tertiary);
}

.about-close {
  width: var(--m-space-7);
  height: var(--m-space-7);
  border: 0;
  border-radius: var(--m-radius-item);
  background: transparent;
  color: var(--g-text-secondary);
  font-size: var(--m-fs-body);
  cursor: pointer;
  line-height: 1;
}

.about-close:hover {
  background: var(--g-surface-hover);
  color: var(--g-text-primary);
}

.about-body {
  padding: var(--m-space-3) var(--m-space-4);
  overflow-y: auto;
  font-size: var(--m-fs-body);
  line-height: 1.65;
}

.about-intro {
  margin: 0 0 var(--m-space-3);
  color: var(--g-text-primary);
}

.about-body h3 {
  margin: 0 0 var(--m-space-2);
  font-size: var(--m-fs-body);
  color: var(--g-text-primary);
}

.about-entries {
  margin: 0 0 var(--m-space-3);
  padding-left: var(--m-space-6);
  color: var(--g-text-primary);
}

.about-entries li {
  margin-bottom: var(--m-space-2);
}

.about-note {
  margin: 0;
  padding: var(--m-space-2) var(--m-space-3);
  border-radius: var(--m-radius-item);
  background: var(--g-surface-sunken);
  color: var(--g-text-secondary);
  font-size: var(--m-fs-caption);
}

.about-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--m-space-2);
  padding: var(--m-space-3) var(--m-space-4);
  border-top: 1px solid var(--g-border-subtle);
}
</style>
