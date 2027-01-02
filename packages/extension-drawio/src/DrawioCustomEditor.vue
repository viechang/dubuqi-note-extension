<template>
  <div class="drawio-editor-shell">
    <div class="drawio-editor-bar">
      <span class="drawio-status" :class="{ dirty: dirty }">{{ statusLabel }}</span>
      <div class="drawio-bar-actions">
        <button type="button" class="btn small" :disabled="saving" @click="requestSave">{{ i18n.t('save') }}</button>
        <button type="button" class="btn small" @click="reload">{{ i18n.t('fit-height') }}</button>
        <button type="button" class="btn small" @click="openNewWindow">{{ i18n.t('edit-in-new-window') }}</button>
      </div>
    </div>
    <iframe
      v-if="editorUrl"
      ref="frameRef"
      :key="reloadKey"
      class="drawio-editor-frame"
      :src="editorUrl"
      title="Draw.io Editor"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { getHostCtx } from './host'
import { createDrawioI18n } from './i18n'
import { DRAWIO_CHANNEL } from './drawio-core'
import { buildDrawioEditorUrl, drawioEditorState } from './editor-state'

const ctx = getHostCtx()
const i18n = createDrawioI18n(ctx)
const frameRef = ref<HTMLIFrameElement | null>(null)
const reloadKey = ref(0)
const saving = ref(false)
const dirty = drawioEditorState.dirty

const currentDoc = computed(() => ctx.store.state.currentFile)
const editorUrl = computed(() => {
  const doc = currentDoc.value
  if (!doc || doc.type !== 'file') return ''
  return buildDrawioEditorUrl({ repo: doc.repo, path: doc.path, name: doc.name })
})

const statusLabel = computed(() => {
  if (saving.value) return i18n.t('saving')
  return dirty.value ? i18n.t('unsaved') : i18n.t('saved')
})

function postToFrame (payload: Record<string, unknown>) {
  frameRef.value?.contentWindow?.postMessage({ channel: DRAWIO_CHANNEL, direction: 'to-frame', ...payload }, location.origin)
}

function requestSave () {
  if (saving.value) return
  saving.value = true
  postToFrame({ action: 'save' })
}

function reload () {
  dirty.value = false
  saving.value = false
  reloadKey.value++
}

function openNewWindow () {
  if (editorUrl.value) ctx.env.openWindow(editorUrl.value, '_blank', { alwaysOnTop: false })
}

function onWindowMessage (event: MessageEvent) {
  if (event.origin !== location.origin) return
  if (!frameRef.value || event.source !== frameRef.value.contentWindow) return
  const data = event.data as { channel?: string, direction?: string, type?: string, dirty?: boolean, ok?: boolean } | null
  if (!data || data.channel !== DRAWIO_CHANNEL || data.direction !== 'to-host') return

  if (data.type === 'dirty' && typeof data.dirty === 'boolean') {
    dirty.value = data.dirty
  } else if (data.type === 'save-result') {
    saving.value = false
    if (data.ok) dirty.value = false
  }
}

onMounted(() => {
  dirty.value = false
  window.addEventListener('message', onWindowMessage)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onWindowMessage)
  dirty.value = false
})
</script>

<style scoped>
.drawio-editor-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: var(--g-surface-app);
}

.drawio-editor-bar {
  height: 30px;
  flex: 0 0 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--m-space-3, 8px);
  border-bottom: 1px solid var(--g-border-subtle);
  background: var(--g-surface-panel, var(--g-surface-elev));
  font-size: var(--m-fs-caption, 12px);
  color: var(--g-text-secondary);
  box-sizing: border-box;
}

.drawio-status.dirty {
  color: var(--g-color-accent-ink, var(--g-color-accent));
}

.drawio-bar-actions {
  display: flex;
  align-items: center;
  gap: var(--m-space-2, 4px);
}

.drawio-editor-frame {
  flex: 1;
  width: 100%;
  min-height: 0;
  border: 0;
  display: block;
}
</style>
