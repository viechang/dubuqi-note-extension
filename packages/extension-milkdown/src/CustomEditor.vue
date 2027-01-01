<template>
  <div v-if="html" class="milkdown-editor-wrapper">
    <div class="milkdown-tips-bar">
      <span>{{ i18n.t('tips') }}</span>
      <button type="button" class="btn small" @click.prevent="openExtensionManager">{{ i18n.t('disable') }}</button>
    </div>
    <IFrame
      globalStyle
      triggerParentKeyBoardEvent
      :trusted="true"
      :html="html"
      :iframeProps="{ width: '100%', height: 'calc(100% - 32px)', border: 'none' }"
    />
  </div>
</template>

<script lang="ts" setup>
import { ctx, getExtensionBasePath } from '@yank-note/runtime-api'

const { ref, watchEffect } = ctx.lib.vue
const html = ref('')
const IFrame = ctx.embed.IFrame

const i18n = ctx.i18n.createI18n({
  'zh-CN': {
    tips: '实验性质扩展，使用有风险。',
    disable: '禁用',
  },
  en: {
    tips: 'Experimental extension, use at your own risk.',
    disable: 'Disable',
  },
})

function openExtensionManager () {
  ctx.showExtensionManager(__EXTENSION_ID__)
}

watchEffect(() => {
  const file = ctx.store.state.currentFile
  if (file && ctx.doc.isMarkdownFile(file)) {
    const base = getExtensionBasePath(__EXTENSION_ID__)
    // P3 适配：
    // - trusted: true（同源无 sandbox /embed/），不再依赖默认不透明沙箱下为 null 的 contentDocument；
    // - 样式与脚本全部通过 <link> / 外链 <script src> 交给 /embed/ 装载器顺序加载，零内联可执行脚本；
    // - embed-boot.js 在 editor/index.js 前执行，把宿主 window.parent.ctx 挂到 iframe 全局（editor/index.js 读 globalThis.ctx）；
    // - 禁用入口由外层 Vue 普通按钮渲染，去除被 CSP script-src 拦截的 javascript: 链接。
    html.value = `
      <link rel="stylesheet" href="${base}/editor/style.css" />
      <div id="editor"></div>
      <script src="${base}/editor/embed-boot.js"><\/script>
      <script src="${base}/editor/index.js"><\/script>
    `
  } else {
    html.value = ''
  }
})
</script>

<style scoped>
.milkdown-editor-wrapper {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.milkdown-tips-bar {
  height: 28px;
  flex: 0 0 28px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 8px;
  font-size: 12px;
  color: var(--g-color-40);
  box-sizing: border-box;
}
</style>
