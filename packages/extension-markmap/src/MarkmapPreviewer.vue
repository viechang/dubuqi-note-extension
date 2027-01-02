<template>
  <div class="markmap-preview-wrapper">
    <MarkmapPreview :source="source" :file="file || undefined" :fence="false" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { getHostCtx } from './host'
import type { HostDoc } from './host'
import MarkmapPreview from './MarkmapPreview.vue'

const ctx = getHostCtx()
const source = ref('')
const file = shallowRef<HostDoc | null>()

function render () {
  const env = ctx.view.getRenderEnv()
  source.value = env?.source || ''
  file.value = env?.file || null
}

onMounted(() => {
  render()
  ctx.registerHook('VIEW_RENDERED', render)
})

onBeforeUnmount(() => {
  ctx.removeHook('VIEW_RENDERED', render)
})
</script>

<style scoped>
.markmap-preview-wrapper {
  transform: translateX(0);
  display: flex;
  align-items: stretch;
  flex-direction: column;
  height: 100%;
  background: var(--g-surface-elev, #fff);
}
</style>
