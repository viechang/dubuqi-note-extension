<template>
  <div v-if="active" class="snippet-overlay" @mousedown.self="onOverlayMouseDown">
    <div class="ext-container" role="dialog" :aria-label="i18n.t('snippet_title')">
      <div class="panel-header">
        <h3>{{ i18n.t('snippet_title') }}</h3>
        <button type="button" class="icon-close" :title="i18n.t('close_tip')" :aria-label="i18n.t('close_tip')" @click="closePane">×</button>
      </div>
      <p class="snippet-desc">{{ i18n.t('snippet_desc') }}</p>

      <div class="toolbar">
        <input
          v-model="search"
          type="text"
          class="search-input"
          :placeholder="i18n.t('search_placeholder')"
          :aria-label="i18n.t('search_placeholder')"
        />
      </div>

      <div class="snippet-list-wrap">
        <div class="snippet-row header-row">
          <div class="col-trigger description">{{ i18n.t('trigger_desc') }}</div>
          <div class="col-content description">{{ i18n.t('content_desc') }}</div>
          <div class="col-op" aria-hidden="true"></div>
        </div>

        <div v-if="loading" class="empty-state">…</div>
        <div v-else-if="!rows.length" class="empty-state">{{ i18n.t('empty_tips') }}</div>
        <div v-else-if="!filteredRows.length" class="empty-state">{{ i18n.t('no_match_tips') }}</div>

        <div v-for="row in filteredRows" :key="row.key" class="snippet-row">
          <div class="col-trigger">
            <input
              v-model="row.trigger"
              type="text"
              :aria-label="i18n.t('title_label')"
              :placeholder="i18n.t('title_label')"
              @input="scheduleSave"
            />
          </div>
          <div class="col-content">
            <textarea
              v-model="row.content"
              rows="2"
              class="content-input"
              :aria-label="i18n.t('content_label')"
              :placeholder="i18n.t('content_label')"
              @input="scheduleSave"
            />
          </div>
          <div class="col-op">
            <button
              type="button"
              class="del-btn"
              :title="i18n.t('del_tip')"
              :aria-label="i18n.t('del_tip')"
              @click="delRow(row.key)"
            >×</button>
          </div>
        </div>
      </div>

      <div class="operation-bar">
        <div class="left-actions">
          <button type="button" class="btn" @click="addNew">{{ i18n.t('btn_new') }}</button>
          <button type="button" class="btn primary" :disabled="saving" @click="saveNow">{{ i18n.t('btn_save') }}</button>
        </div>
        <div class="right-actions">
          <span v-if="dirty" class="dirty-hint">●</span>
          <button type="button" class="btn" @click="closePane">{{ i18n.t('btn_close') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { getHostCtx } from '../host'
import type { SnippetItem, SnippetManager } from '../snippet'
import { createSnippetI18n } from '../i18n'

interface EditRow extends SnippetItem {
  key: number
}

const props = defineProps<{
  manager: SnippetManager
  active: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const ctx = getHostCtx()
const i18n = createSnippetI18n(ctx)
const logger = ctx.utils.getLogger(`${__EXTENSION_ID__}.panel`)

const rows = ref<EditRow[]>([])
const search = ref('')
const loading = ref(true)
const saving = ref(false)
const dirty = ref(false)

let rowKeySeq = 1
let saveTimer: ReturnType<typeof setTimeout> | null = null

const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return rows.value
  return rows.value.filter(r => r.trigger.toLowerCase().includes(q) || r.content.toLowerCase().includes(q))
})

function loadFromManager () {
  rows.value = props.manager.getSnippets().map(item => ({
    key: rowKeySeq++,
    trigger: item.trigger,
    content: item.content,
  }))
  dirty.value = false
}

const addNew = () => {
  rows.value.push({ key: rowKeySeq++, trigger: '', content: '' })
  dirty.value = true
  scheduleSave()
}

async function flushSave (): Promise<boolean> {
  if (saveTimer !== null) {
    clearTimeout(saveTimer)
    saveTimer = null
  }
  saving.value = true
  const ok = await props.manager.update(rows.value.map(({ trigger, content }) => ({ trigger, content })))
  saving.value = false
  if (ok) {
    dirty.value = false
  } else {
    ctx.ui.useToast().show('warning', i18n.t('save_failed'), 5000)
  }
  return ok
}

function scheduleSave () {
  dirty.value = true
  if (saveTimer !== null) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = null
    void flushSave().catch(error => logger.warn('auto-save failed', error))
  }, 400)
}

const delRow = (key: number) => {
  rows.value = rows.value.filter(r => r.key !== key)
  scheduleSave()
}

async function saveNow () {
  await flushSave()
}

async function closePane () {
  if (dirty.value || saveTimer !== null) {
    await flushSave().catch(error => logger.warn('flush save before close failed', error))
  }
  emit('close')
}

function onOverlayMouseDown () {
  void closePane()
}

function onKeydownCapture (e: KeyboardEvent) {
  if (!props.active || e.key !== 'Escape') return
  e.stopPropagation()
  e.preventDefault()
  void closePane()
}

onMounted(async () => {
  try {
    await props.manager.whenReady()
  } finally {
    loading.value = false
    loadFromManager()
  }
  window.addEventListener('keydown', onKeydownCapture, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydownCapture, true)
  if (saveTimer !== null) {
    clearTimeout(saveTimer)
    saveTimer = null
    void props.manager.update(rows.value.map(({ trigger, content }) => ({ trigger, content }))).catch(error => logger.warn('unmount save failed', error))
  }
})
</script>

<style lang="scss" scoped>
.snippet-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 80px;
  background: var(--g-color-scrim, transparent);
}

.ext-container {
  box-sizing: border-box;
  width: 680px;
  max-width: 92vw;
  max-height: 78vh;
  display: flex;
  flex-direction: column;
  padding: var(--m-space-4, 12px);
  background: var(--g-surface-elev);
  color: var(--g-text-primary);
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-card, 8px);
  box-shadow: var(--g-shadow-popover);
  font-size: var(--m-fs-body, 14px);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  h3 {
    margin: 0;
    font-size: var(--m-fs-body, 14px);
    font-weight: 600;
    line-height: 1.4;
  }
}

.icon-close {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: var(--m-radius-item, 6px);
  background: transparent;
  color: var(--g-text-secondary);
  font-size: var(--m-fs-heading, 18px);
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: var(--g-surface-hover);
    color: var(--g-text-primary);
  }
}

.snippet-desc {
  margin: 4px 0 var(--m-space-3, 8px);
  font-size: var(--m-fs-caption, 12px);
  color: var(--g-text-secondary);
}

.toolbar {
  margin-bottom: var(--m-space-3, 8px);
}

.search-input,
.col-trigger input,
.content-input {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-control, 6px);
  background: var(--g-surface-sunken);
  color: var(--g-text-primary);
  font-size: var(--m-fs-body, 14px);
  padding: 4px 8px;

  &:focus {
    outline: none;
    border-color: var(--g-border-focus, var(--g-color-accent));
    box-shadow: var(--g-shadow-focus);
  }
}

.search-input {
  height: var(--m-control-h, 32px);
}

.snippet-list-wrap {
  flex: 1;
  overflow-y: auto;
  border-top: 1px solid var(--g-border-subtle);
  padding-top: var(--m-space-2, 4px);
}

.snippet-row {
  display: flex;
  align-items: flex-start;
  gap: var(--m-space-3, 8px);
  margin-bottom: var(--m-space-2, 6px);
}

.header-row {
  margin-bottom: var(--m-space-1, 4px);
}

.col-trigger {
  flex: 0 0 160px;
  min-width: 0;
}

.col-content {
  flex: 1;
  min-width: 0;
}

.col-op {
  flex: 0 0 26px;
  width: 26px;
}

.content-input {
  resize: vertical;
  min-height: 34px;
  line-height: 1.4;
  font-family: inherit;
}

.del-btn {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: var(--m-radius-item, 6px);
  background: transparent;
  color: var(--g-text-secondary);
  font-size: var(--m-fs-body, 14px);
  cursor: pointer;

  &:hover {
    background: var(--g-color-danger-soft);
    color: var(--g-color-danger);
  }
}

.description {
  font-size: var(--m-fs-caption, 12px);
  color: var(--g-text-tertiary);
  padding: 2px 8px;
}

.empty-state {
  padding: 18px 8px 16px;
  text-align: center;
  font-size: var(--m-fs-small, 13px);
  color: var(--g-text-tertiary);
}

.operation-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--m-space-3, 8px);
  border-top: 1px solid var(--g-border-subtle);
}

.left-actions,
.right-actions {
  display: flex;
  align-items: center;
  gap: var(--m-space-2, 6px);
}

.dirty-hint {
  color: var(--g-color-accent);
  font-size: var(--m-fs-caption, 12px);
}

button.btn {
  min-height: var(--m-btn-h, 30px);
  padding: 0 12px;
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-control, 6px);
  background: var(--g-surface-sunken);
  color: var(--g-text-primary);
  cursor: pointer;
  font-size: var(--m-fs-small, 13px);

  &:hover:not(:disabled) {
    background: var(--g-surface-hover);
  }

  &.primary {
    background: var(--g-color-accent-solid);
    border-color: var(--g-color-accent-solid);
    color: var(--g-text-on-solid, #fff);

    &:hover:not(:disabled) {
      background: var(--g-color-accent-hover);
    }
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
}
</style>
