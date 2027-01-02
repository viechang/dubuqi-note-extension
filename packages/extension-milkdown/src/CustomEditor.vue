<template>
  <div class="milkdown-editor-wrapper">
    <div class="milkdown-toolbar">
      <span class="milkdown-status" :class="{ dirty: dirty }">{{ statusText }}</span>
      <div class="milkdown-toolbar-actions">
        <button type="button" class="btn small" :title="i18n.t('math-inline-title')" @click="insertMath('inline')">{{ i18n.t('math-inline') }}</button>
        <button type="button" class="btn small" :title="i18n.t('math-block-title')" @click="insertMath('block')">{{ i18n.t('math-block') }}</button>
        <button type="button" class="btn small" :title="i18n.t('save')" @click="saveNow">{{ i18n.t('save') }}</button>
        <button type="button" class="btn small" :title="i18n.t('source-editor-title')" @click="switchToSource">{{ i18n.t('source-editor') }}</button>
        <button type="button" class="btn small" :title="i18n.t('manage-extension-title')" @click="openExtensionManager">{{ i18n.t('manage-extension') }}</button>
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
      :iframeProps="{ width: '100%', height: '100%', style: 'height: 100%; width: 100%; display: block; border: 0;' }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { getExtensionBasePath, getHostCtx } from './host'
import { messages } from './i18n'

const MSG_CHANNEL = 'dubuqi-milkdown-channel'

const ctx = getHostCtx()
const i18n = ctx.i18n.createI18n<{ [K in keyof typeof messages.en]: string }>(messages, 'en')
const embedIFrame = ctx.embed.IFrame

const dirty = ref(false)
const remoteState = ref<'saved' | 'unsaved' | null>(null)

const html = computed(() => {
  const base = getExtensionBasePath(__EXTENSION_ID__)
  return [
    `<link rel="stylesheet" href="${base}/editor/style.css" />`,
    '<div id="editor" class="milkdown-host"></div>',
    `<script src="${base}/editor/index.js"><\/script>`,
  ].join('')
})

const statusText = computed(() => {
  if (dirty.value) return i18n.t('unsaved')
  return i18n.t('saved')
})

function postCommand (action: string) {
  const container = document.querySelector('.milkdown-editor-wrapper iframe') as HTMLIFrameElement | null
  container?.contentWindow?.postMessage({ channel: MSG_CHANNEL, action }, location.origin)
}

function insertMath (mode: 'inline' | 'block') {
  postCommand(mode === 'inline' ? 'insert-math-inline' : 'insert-math-block')
}

function saveNow () {
  postCommand('save')
  // 宿主保存走 triggerSave，由 editor 内显式 getMarkdown 同步后触发
}

function switchToSource () {
  ctx.editor.switchEditor('default')
}

function openExtensionManager () {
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

let stopWatch: (() => void) | null = null

onMounted(() => {
  stopWatch = ctx.lib.vue.watch(
    () => [ctx.store.state.currentContent, ctx.store.state.currentFile?.status, ctx.store.state.currentFile?.content],
    () => {
      remoteState.value = null
      updateDirtyFromStore()
    },
  )
  window.addEventListener('message', onIframeMessage)
})

onBeforeUnmount(() => {
  stopWatch?.()
  window.removeEventListener('message', onIframeMessage)
})
</script>

<style scoped>
.milkdown-editor-wrapper {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: var(--g-surface-elev, #fff);
}

.milkdown-toolbar {
  min-height: 32px;
  flex: 0 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 var(--m-space-3, 8px);
  border-bottom: 1px solid var(--g-border-subtle);
  background: var(--g-surface-panel, var(--g-surface-elev));
  font-size: var(--m-fs-caption, 12px);
  color: var(--g-text-secondary);
  box-sizing: border-box;
}

.milkdown-status.dirty {
  color: var(--g-color-accent-ink, var(--g-color-accent));
}

.milkdown-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.milkdown-embed-iframe {
  flex: 1;
  width: 100%;
  min-height: 0;
}
</style>
