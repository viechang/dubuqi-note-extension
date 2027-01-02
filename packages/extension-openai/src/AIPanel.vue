<template>
  <div class="openai-assistant-root">
    <button
      v-if="!open"
      type="button"
      class="ai-launcher"
      :title="i18n.t('open-panel')"
      :aria-label="i18n.t('open-panel')"
      @click="emit('update:open', true)"
    >
      <SvgIcon :name="logoIconSvg" class="launcher-icon" />
    </button>

    <section v-else class="panel-card" :class="{ loading }" role="dialog" :aria-label="i18n.t('open-panel')" @keydown.esc.stop="onEscClose">
      <header class="panel-head">
        <GroupTabs
          size="small"
          :model-value="setting.type"
          :tabs="typeTabs"
          class="mode-tabs"
          @update:model-value="onTypeChange"
        />
        <div class="head-actions">
          <button type="button" class="icon-btn" :title="i18n.t('settings-btn')" :aria-label="i18n.t('settings-btn')" @click="openSettings">
            <SvgIcon name="cog" class="head-icon" />
          </button>
          <button type="button" class="icon-btn" :title="i18n.t('hide-panel')" :aria-label="i18n.t('hide-panel')" @click="closePanel">
            <SvgIcon name="chevron-down" class="head-icon" />
          </button>
        </div>
      </header>

      <div class="panel-body">
        <div class="row">
          <label class="label" for="openai-token-field">{{ i18n.t('token-label') }}</label>
          <div class="field">
            <input id="openai-token-field" v-model="tokenDraft" type="password" :placeholder="i18n.t('token-placeholder')" autocomplete="off" @change="onTokenCommit" />
          </div>
        </div>

        <template v-if="setting.type === 'chat'">
          <div class="row row-top">
            <label class="label label-top" for="openai-sys-field">{{ i18n.t('system-label') }}</label>
            <div class="field">
              <textarea id="openai-sys-field" v-model="setting.chatSystem" rows="2" class="ctx-input" />
              <select v-if="setting.chatSystemHistory.length" class="history-select" aria-label="System history" value="" @change="onPickChatSystemHistory">
                <option value="" disabled>History...</option>
                <option v-for="item in setting.chatSystemHistory" :key="item" :value="item">{{ item }}</option>
              </select>
            </div>
          </div>
          <div class="row row-top">
            <label class="label label-top" for="openai-input-field">{{ i18n.t('user-label') }}</label>
            <div class="field">
              <textarea id="openai-input-field" v-model="setting.input" rows="4" class="ctx-input" :placeholder="i18n.t('panel-placeholder')" />
            </div>
          </div>
        </template>

        <template v-else-if="setting.type === 'edit'">
          <div class="row row-top">
            <label class="label label-top" for="openai-edit-input">{{ i18n.t('user-label') }}</label>
            <div class="field">
              <textarea id="openai-edit-input" v-model="setting.input" rows="3" class="ctx-input" />
            </div>
          </div>
          <div class="row row-top">
            <label class="label label-top" for="openai-instruction-field">{{ i18n.t('instruction-label') }}</label>
            <div class="field">
              <textarea id="openai-instruction-field" v-model="setting.instruction" rows="2" class="ctx-input" placeholder="e.g. Translate to English / 润色并精简" />
              <select v-if="setting.instructionHistory.length" class="history-select" aria-label="Instruction history" value="" @change="onPickInstructionHistory">
                <option value="" disabled>History...</option>
                <option v-for="item in setting.instructionHistory" :key="item" :value="item">{{ item }}</option>
              </select>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="row row-top">
            <label class="label label-top" for="openai-prefix-field">{{ i18n.t('prefix-label') }}</label>
            <div class="field"><textarea id="openai-prefix-field" v-model="setting.prefix" rows="2" class="ctx-input mono" /></div>
          </div>
          <div class="row row-top">
            <label class="label label-top" for="openai-suffix-field">{{ i18n.t('suffix-label') }}</label>
            <div class="field"><textarea id="openai-suffix-field" v-model="setting.suffix" rows="2" class="ctx-input mono" /></div>
          </div>
        </template>

        <div class="row">
          <label class="label" for="openai-model-field">{{ i18n.t('model-label') }}</label>
          <div class="field model-field">
            <input id="openai-model-field" v-model="activeModel" type="text" list="openai-model-datalist" placeholder="gpt-4o-mini" />
            <datalist id="openai-model-datalist">
              <option v-for="m in modelOptions" :key="m" :value="m" />
            </datalist>
            <button type="button" class="btn small" :disabled="fetchingModels" :title="i18n.t('fetch-models')" @click="onFetchModels">
              {{ fetchingModels ? i18n.t('fetching-models') : i18n.t('fetch-models') }}
            </button>
          </div>
        </div>

        <details class="advanced-block">
          <summary>Params</summary>
          <div class="row">
            <label class="label" for="openai-max-tokens">{{ i18n.t('max-tokens') }}</label>
            <div class="field"><input id="openai-max-tokens" v-model.number="setting.maxTokens" type="number" min="-1" step="1" /></div>
          </div>
          <div class="row">
            <label class="label" for="openai-temp">{{ i18n.t('temperature') }}</label>
            <div class="field"><input id="openai-temp" v-model.number="setting.temperature" type="number" min="0" max="2" step="0.1" /></div>
          </div>
          <div class="row">
            <label class="label" for="openai-top-p">{{ i18n.t('top-p') }}</label>
            <div class="field"><input id="openai-top-p" v-model.number="setting.topP" type="number" min="0" max="1" step="0.05" /></div>
          </div>
          <div class="row">
            <label class="label">{{ i18n.t('penalties') }}</label>
            <div class="field penalty-pair">
              <input v-model.number="setting.presencePenalty" type="number" min="-2" max="2" step="0.1" aria-label="Presence penalty" />
              <input v-model.number="setting.frequencyPenalty" type="number" min="-2" max="2" step="0.1" aria-label="Frequency penalty" />
            </div>
          </div>
          <div class="row">
            <label class="label" for="openai-stop">{{ i18n.t('stop-seq') }}</label>
            <div class="field"><input id="openai-stop" v-model="setting.stopSequences" type="text" placeholder='e.g. ["\n"]' /></div>
          </div>
          <div class="row row-top">
            <label class="label label-top" for="openai-extra-json">{{ i18n.t('extra-params-label') }}</label>
            <div class="field"><textarea id="openai-extra-json" v-model="setting.extraParamsJson" rows="2" class="ctx-input mono" placeholder='{"max_completion_tokens": 1024}' /></div>
          </div>
        </details>

        <textarea
          v-model="resultText"
          class="result-area"
          rows="5"
          readonly
          :placeholder="i18n.t('panel-placeholder')"
          :aria-label="i18n.t('panel-placeholder')"
        />
      </div>

      <footer class="panel-foot">
        <div class="foot-left">
          <button v-if="!loading" type="button" class="btn primary" :title="i18n.t('submit')" @click="onSubmit">{{ i18n.t('submit') }}</button>
          <button v-else type="button" class="btn danger" :title="i18n.t('stop')" @click="onCancel">{{ i18n.t('stop') }}</button>
        </div>
        <div class="foot-right">
          <button type="button" class="btn" :disabled="!resultText.trim()" :title="i18n.t('insert')" @click="onInsert">
            {{ insertLabel }}
          </button>
          <button type="button" class="btn" :disabled="!resultText.trim()" :title="i18n.t('copy')" @click="onCopy">
            {{ i18n.t('copy') }}
          </button>
        </div>
      </footer>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { errorMessage, getHostCtx } from './host'
import type { OpenAIService } from './openai'
import { presetModels, type OpenAIMode } from './openai-core'
import { messages } from './i18n'

const props = defineProps<{
  service: OpenAIService
  open: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const ctx = getHostCtx()
const i18n = ctx.i18n.createI18n<{ [K in keyof typeof messages.en]: string }>(messages, 'en')
const logger = ctx.utils.getLogger(`${__EXTENSION_ID__}.panel`)

const { SvgIcon, GroupTabs } = ctx.components
const { setting, loading, resultText, availableModels, fetchingModels } = props.service

const logoIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 51 51"><path fill="currentColor" transform="scale(0.89)" transform-origin="center" d="M47.21,20.92a12.65,12.65,0,0,0-1.09-10.38A12.78,12.78,0,0,0,32.36,4.41,12.82,12.82,0,0,0,10.64,9a12.65,12.65,0,0,0-8.45,6.13,12.78,12.78,0,0,0,1.57,15A12.64,12.64,0,0,0,4.84,40.51a12.79,12.79,0,0,0,13.77,6.13,12.65,12.65,0,0,0,9.53,4.25A12.8,12.8,0,0,0,40.34,42a12.66,12.66,0,0,0,8.45-6.13A12.8,12.8,0,0,0,47.21,20.92ZM28.14,47.57a9.46,9.46,0,0,1-6.08-2.2l.3-.17,10.1-5.83a1.68,1.68,0,0,0,.83-1.44V23.69l4.27,2.47a.15.15,0,0,1,.08.11v11.8A9.52,9.52,0,0,1,28.14,47.57ZM7.72,38.85a9.45,9.45,0,0,1-1.13-6.37l.3.18L17,38.49a1.63,1.63,0,0,0,1.65,0L31,31.37V36.3a.17.17,0,0,1-.07.13L20.7,42.33A9.51,9.51,0,0,1,7.72,38.85Zm-2.66-22a9.48,9.48,0,0,1,5-4.17v12a1.62,1.62,0,0,0,.82,1.43L23.17,33.2,18.9,35.67a.16.16,0,0,1-.15,0L8.54,29.78A9.52,9.52,0,0,1,5.06,16.8ZM40.14,25,27.81,17.84l4.26-2.46a.16.16,0,0,1,.15,0l10.21,5.9A9.5,9.5,0,0,1,41,38.41v-12A1.67,1.67,0,0,0,40.14,25Zm4.25-6.39-.3-.18L34,12.55a1.64,1.64,0,0,0-1.66,0L20,19.67V14.74a.14.14,0,0,1,.06-.13L30.27,8.72a9.51,9.51,0,0,1,14.12,9.85ZM17.67,27.35,13.4,24.89a.17.17,0,0,1-.08-.12V13a9.51,9.51,0,0,1,15.59-7.3l-.3.17-10.1,5.83a1.68,1.68,0,0,0-.83,1.44Zm2.32-5,5.5-3.17L31,22.35v6.34l-5.49,3.17L20,28.69Z"></path></svg>'

const typeTabs = computed(() => [
  { label: 'Chat', value: 'chat' },
  { label: 'Edit', value: 'edit' },
  { label: 'Completion', value: 'completion' },
])

const tokenDraft = ref(props.service.getToken())

const activeModel = computed<string>({
  get: () => {
    if (setting.type === 'chat') return setting.chatModel
    if (setting.type === 'edit') return setting.editModel
    return setting.model
  },
  set: (v: string) => {
    if (setting.type === 'chat') setting.chatModel = v
    else if (setting.type === 'edit') setting.editModel = v
    else setting.model = v
  },
})

const modelOptions = computed(() => {
  const merged = new Set<string>([...presetModels, ...availableModels.value])
  if (activeModel.value.trim()) merged.add(activeModel.value.trim())
  return Array.from(merged)
})

const hasSelection = () => {
  try {
    const selection = ctx.editor.getEditor().getSelection()
    return !!selection && !(selection.isEmpty ? selection.isEmpty() : (selection.startLineNumber === selection.endLineNumber && selection.startColumn === selection.endColumn))
  } catch {
    return false
  }
}

const insertLabel = computed(() => hasSelection() ? i18n.t('replace-selection') : i18n.t('insert'))

function onTypeChange (value: string) {
  if (value === 'chat' || value === 'edit' || value === 'completion') {
    setting.type = value as OpenAIMode
  }
}

function onTokenCommit () {
  props.service.setToken(tokenDraft.value)
  tokenDraft.value = props.service.getToken()
}

function onPickChatSystemHistory (e: Event) {
  const value = (e.target as HTMLSelectElement).value
  if (value) setting.chatSystem = value
}

function onPickInstructionHistory (e: Event) {
  const value = (e.target as HTMLSelectElement).value
  if (value) setting.instruction = value
}

function syncContextFromEditor () {
  try {
    const editor = ctx.editor.getEditor()
    const model = editor.getModel()
    const position = editor.getPosition()
    if (!model || !position) return
    const monaco = ctx.editor.getMonaco()

    const prefixText = model.getValueInRange(new monaco.Range(1, 1, position.lineNumber, position.column))
    const maxLine = model.getLineCount()
    const suffixText = model.getValueInRange(new monaco.Range(position.lineNumber, position.column, maxLine, model.getLineMaxColumn(maxLine)))
    setting.prefix = prefixText.slice(-Math.max(1, setting.prefixLength))
    setting.suffix = suffixText.slice(0, setting.suffixLength)

    const selection = editor.getSelection()
    if (selection) {
      const selectedText = model.getValueInRange(selection)
      if (selectedText) setting.input = selectedText
    }
  } catch (error) {
    logger.debug('sync context from editor skipped', error)
  }
}

function openPanelAndSync () {
  syncContextFromEditor()
}

function closePanel () {
  emit('update:open', false)
}

function onEscClose () {
  if (loading.value) {
    props.service.cancel()
  } else {
    closePanel()
  }
}

function openSettings () {
  ctx.setting.showSettingPanel?.('plugin.editor-openai.base-url')
}

async function onSubmit () {
  syncContextFromEditor()
  // Chat 优先使用面板的 User 输入；若 User 为空而编辑器有选区，syncContextFromEditor 已把选区填入 input。
  try {
    await props.service.runPanel()
  } catch {
    // 错误提示与 401 凭证弹窗已由 service.runPanel 统一处理；此处仅吞掉拒绝避免未处理 Promise。
  }
}

function onCancel () {
  props.service.cancel()
}

async function onFetchModels () {
  try {
    const models = await props.service.listModels()
    ctx.ui.useToast().show('info', i18n.t('models-loaded', String(models.length)), 3000)
  } catch (error) {
    logger.warn('fetch models failed', error)
    ctx.ui.useToast().show('warning', i18n.t('models-failed', errorMessage(error)), 5000)
  }
}

function onInsert () {
  const text = resultText.value
  if (!text) {
    ctx.ui.useToast().show('warning', i18n.t('no-result'), 2500)
    return
  }
  try {
    const editor = ctx.editor.getEditor()
    const selection = editor.getSelection()
    const position = editor.getPosition()
    if (!position) return
    const RangeCtor = ctx.editor.getMonaco().Range
    const range = selection && hasSelection()
      ? new RangeCtor(selection.startLineNumber, selection.startColumn, selection.endLineNumber, selection.endColumn)
      : new RangeCtor(position.lineNumber, position.column, position.lineNumber, position.column)
    editor.executeEdits(__EXTENSION_ID__, [{ range, text }])
    editor.focus()
  } catch (error) {
    logger.warn('insert result failed', error)
    ctx.ui.useToast().show('warning', errorMessage(error), 4000)
  }
}

async function onCopy () {
  const text = resultText.value
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    ctx.ui.useToast().show('info', i18n.t('copied'), 2000)
  } catch (error) {
    logger.warn('clipboard write failed', error)
    ctx.ui.useToast().show('warning', errorMessage(error), 3000)
  }
}

watch(() => props.open, (val) => {
  if (val) nextTick(openPanelAndSync)
})

const cursorListener = ctx.editor.getEditor().onDidChangeCursorPosition?.(() => {
  if (props.open) syncContextFromEditor()
})

onMounted(() => {
  ctx.registerHook('GLOBAL_KEYDOWN', onGlobalKeydown)
})

function onGlobalKeydown (event: KeyboardEvent) {
  if (!props.open) return
  if (event.key === 'Escape') {
    onEscClose()
  }
}

onBeforeUnmount(() => {
  props.service.cancel()
  props.service.flushSettings()
  cursorListener?.dispose()
  ctx.removeHook('GLOBAL_KEYDOWN', onGlobalKeydown)
})
</script>

<style lang="scss" scoped>
.openai-assistant-root {
  position: fixed;
  right: 24px;
  bottom: 36px;
  z-index: 2048;
  font-size: var(--m-fs-body, 14px);
  color: var(--g-text-primary);
  font-family: var(--default-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
}

.ai-launcher {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-circle, 50%);
  background: var(--g-surface-elev);
  box-shadow: var(--g-shadow-popover);
  color: var(--g-color-accent);
  cursor: pointer;

  &:hover {
    background: var(--g-surface-hover);
  }
}

.launcher-icon {
  width: 20px;
  height: 20px;
}

.panel-card {
  width: 420px;
  max-width: 92vw;
  max-height: 78vh;
  display: flex;
  flex-direction: column;
  background: var(--g-surface-elev);
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-card, 8px);
  box-shadow: var(--g-shadow-popover);
  overflow: hidden;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-2, 4px);
  padding: var(--m-space-3, 8px) var(--m-space-4, 12px) 0;
  border-bottom: 1px solid var(--g-border-subtle);
}

.mode-tabs {
  margin-bottom: var(--m-space-2, 4px);
}

.head-actions {
  display: flex;
  align-items: center;
  align-self: center;
  gap: 2px;
}

.icon-btn {
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: var(--m-radius-item, 4px);
  background: transparent;
  color: var(--g-text-secondary);
  cursor: pointer;

  &:hover {
    background: var(--g-surface-hover);
    color: var(--g-text-primary);
  }
}

.head-icon {
  width: 14px;
  height: 14px;
}

.panel-body {
  padding: var(--m-space-3, 8px) var(--m-space-4, 12px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--m-space-2, 6px);
}

.row {
  display: flex;
  align-items: baseline;
  gap: var(--m-space-3, 8px);
}

.row-top {
  align-items: flex-start;
}

.label {
  flex: 0 0 104px;
  font-size: var(--m-fs-small, 13px);
  color: var(--g-text-secondary);
  line-height: 1.4;
}

.label-top {
  padding-top: 6px;
}

.field {
  flex: 1;
  min-width: 0;
}

.model-field {
  display: flex;
  align-items: center;
  gap: var(--m-space-2, 6px);
  input {
    flex: 1;
    min-width: 0;
  }
}

input[type='text'],
input[type='password'],
input[type='number'],
select,
textarea {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-control, 6px);
  background: var(--g-surface-sunken);
  color: var(--g-text-primary);
  font-size: var(--m-fs-small, 13px);
  line-height: 1.4;
  padding: 4px 8px;

  &:focus {
    outline: none;
    border-color: var(--g-border-focus, var(--g-color-accent));
    box-shadow: var(--g-shadow-focus);
  }
}

input[type='text'],
input[type='password'],
input[type='number'],
select {
  height: var(--m-control-h, 32px);
}

.ctx-input {
  resize: vertical;
}

.mono {
  font-family: var(--font-mono, ui-monospace, Consolas, monospace);
}

.history-select {
  margin-top: 4px;
}

.penalty-pair {
  display: flex;
  gap: var(--m-space-2, 6px);
}

.advanced-block {
  border-top: 1px solid var(--g-border-subtle);
  padding-top: 4px;
  summary {
    cursor: pointer;
    font-size: var(--m-fs-caption, 12px);
    color: var(--g-text-tertiary);
    margin-bottom: 4px;
  }
}

.result-area {
  width: 100%;
  resize: vertical;
  font-family: inherit;
}

.panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-2, 6px);
  padding: var(--m-space-3, 8px) var(--m-space-4, 12px);
  border-top: 1px solid var(--g-border-subtle);
  background: var(--g-surface-elev);
}

.foot-left,
.foot-right {
  display: flex;
  align-items: center;
  gap: var(--m-space-2, 6px);
}

button.btn {
  min-height: var(--m-btn-h, 30px);
  padding: 0 10px;
  border: 1px solid var(--g-border-default);
  border-radius: var(--m-radius-control, 6px);
  background: var(--g-surface-sunken);
  color: var(--g-text-primary);
  font-size: var(--m-fs-small, 13px);
  cursor: pointer;

  &.small {
    min-height: var(--m-btn-h-sm, 26px);
    padding: 0 8px;
    white-space: nowrap;
  }

  &:hover:not(:disabled) {
    background: var(--g-surface-hover);
  }

  &.primary {
    background: var(--g-color-accent-solid);
    border-color: var(--g-color-accent-solid);
    color: #ffffff;
    &:hover:not(:disabled) {
      background: var(--g-color-accent-hover);
    }
  }

  &.danger {
    color: var(--g-color-danger);
    border-color: var(--g-color-danger-border);
    background: var(--g-color-danger-soft);
  }

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
}
</style>
