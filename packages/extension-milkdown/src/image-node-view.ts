import type { Node as ProseNode } from '@milkdown/kit/prose/model'
import { resolveImageDisplaySrc } from './milkdown-core'
import type { FileIdentity } from './milkdown-core'

/**
 * 自定义 `image` 节点视图：
 * - ProseMirror 文档与保存回 Markdown 的 `src` 始终保留原始相对路径（不破坏用户 Markdown 源码）；
 * - 仅在 DOM `<img>` 展示层把相对路径解析为宿主附件 URL（避免在 `/embed/` 下解析成 `/embed/img/...` 404）。
 */
export function createImageNodeViewFactory (opts: {
  getCurrentFile: () => FileIdentity | null | undefined
  buildAttachmentUrl: (repo: string, path: string) => string
}) {
  return (node: ProseNode) => {
    const img = document.createElement('img')
    img.className = 'dubuqi-milkdown-image'

    const syncAttrs = (n: ProseNode) => {
      const rawSrc = String(n.attrs.src || '')
      const displaySrc = resolveImageDisplaySrc(rawSrc, opts.getCurrentFile(), opts.buildAttachmentUrl)
      if (img.getAttribute('src') !== displaySrc) img.setAttribute('src', displaySrc)
      img.setAttribute('alt', String(n.attrs.alt || ''))
      if (n.attrs.title) img.setAttribute('title', String(n.attrs.title))
      else img.removeAttribute('title')
      img.dataset.rawSrc = rawSrc
    }

    syncAttrs(node)

    return {
      dom: img,
      update (updated: ProseNode) {
        if (updated.type.name !== node.type.name) return false
        syncAttrs(updated)
        return true
      },
      ignoreMutation: () => true,
    }
  }
}
