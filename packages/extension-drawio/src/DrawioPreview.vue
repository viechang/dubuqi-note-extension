<template>
  <div class="drawio-preview-wrap">
    <div class="drawio-preview-bar">
      <button type="button" class="btn small" :title="i18n.t('edit-with-drawio')" v-if="fileLike" @click="editInDrawio">{{ i18n.t('edit-with-drawio') }}</button>
    </div>
    <p v-if="errorText" class="drawio-error">{{ errorText }}</p>
    <component
      :is="embedIFrame"
      v-else-if="html"
      :trusted="true"
      :html="html"
      :global-style="false"
      :debounce="250"
    />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { errorMessage, getExtensionBasePath, getHostCtx } from './host'
import {
  buildViewerHtml,
  clampDrawioPageIndex,
  getDrawioFileKind,
  resolveDrawioViewerSource,
} from './drawio-core'
import { createDrawioI18n } from './i18n'

const props = withDefaults(defineProps<{
  content?: string
  repo?: string
  path?: string
  name?: string
  page?: number
  sourceMap?: [number, number]
}>(), {
  content: '',
  repo: '',
  path: '',
  name: '',
  page: 1,
  sourceMap: undefined,
})

const ctx = getHostCtx()
const i18n = createDrawioI18n(ctx)
const logger = ctx.utils.getLogger(`${__EXTENSION_ID__}.preview`)
const embedIFrame = ctx.embed.IFrame

const html = ref('')
const errorText = ref('')
const fileLike = ref(false)

let seq = 0

async function build () {
  const current = ++seq
  errorText.value = ''
  html.value = ''

  let raw = props.content || ''
  try {
    if (!raw && props.repo && props.path) {
      const isPng = getDrawioFileKind(props.path) === 'png'
      const res = await ctx.api.readFile({ repo: props.repo, path: props.path }, isPng)
      if (current !== seq) return
      const resolved = resolveDrawioViewerSource(isPng ? '' : res.content, isPng, isPng ? res.content : undefined)
      html.value = buildViewerHtml(getExtensionBasePath(__EXTENSION_ID__), {
        ...(resolved.kind === 'xml' ? { xml: resolved.value } : { url: resolved.value }),
        page: clampDrawioPageIndex(props.page || 1),
      })
      fileLike.value = true
      return
    }

    if (!raw.trim()) {
      errorText.value = 'Empty diagram content'
      return
    }

    const resolved = resolveDrawioViewerSource(raw)
    html.value = buildViewerHtml(getExtensionBasePath(__EXTENSION_ID__), {
      ...(resolved.kind === 'xml' ? { xml: resolved.value } : { url: resolved.value }),
      page: clampDrawioPageIndex(props.page || 1),
    })
    fileLike.value = false
  } catch (error) {
    if (current !== seq) return
    logger.warn('build drawio preview failed', error)
    errorText.value = i18n.t('load-failed', errorMessage(error))
  }
}

function editInDrawio () {
  if (!props.repo || !props.path) return
  const name = props.name || ctx.utils.path.basename(props.path)
  void ctx.doc.switchDoc({ repo: props.repo, path: props.path, name, type: 'file' })
  ctx.editor.switchEditor('drawio')
}

watch(() => [props.content, props.repo, props.path, props.page], () => { void build() }, { immediate: true })

onBeforeUnmount(() => {
  seq++
})
</script>

<style scoped>
.drawio-preview-wrap {
  position: relative;
  width: 100%;
}

.drawio-preview-bar {
  display: flex;
  justify-content: flex-end;
  padding: 2px 0;
}

.drawio-preview-wrap:hover .drawio-preview-bar {
  opacity: 1;
}

.drawio-error {
  color: var(--g-color-danger);
  font-size: var(--m-fs-small, 13px);
}
</style>
