import { $nodeSchema, $remark } from '@milkdown/kit/utils'
import remarkMath from 'remark-math'
import katex from 'katex'
import type { MilkdownPlugin } from '@milkdown/kit/ctx'

/**
 * Milkdown v8 官方暂未提供 v8 版 `@milkdown/plugin-math`（npm 上停在 7.5.9 且 peer 锁定 core ^7.2），
 * 这里基于 `@milkdown/kit/utils` 的 `$remark` / `$nodeSchema` 把经典数学插件干净移植到 v8：
 * - 使用叶子节点（`attrs.value`）存储公式源码，避免 contentDOM/textContent 混杂导致编辑异常；
 * - KaTeX `throwOnError: false`：用户输入半截公式时不抛 ParseError 打断整个编辑器渲染；
 * - 公式 DOM 上保留 `data-math-value` 供双击唤起编辑；
 * - 渲染在 ProseMirror 外部 / Markdown 导出回 `inlineMath` / `math` mdast 节点由 remark-math 序列化回 `$...$`。
 */
export const remarkMathPlugin = $remark('dubuqiRemarkMath', () => remarkMath as never)

const INLINE_TYPE = 'math_inline'
const BLOCK_TYPE = 'math_block'

export const mathInlineSchema = $nodeSchema(INLINE_TYPE, () => ({
  inline: true,
  group: 'inline',
  atom: true,
  selectable: true,
  attrs: {
    value: { default: '' },
  },
  parseDOM: [
    {
      tag: `span[data-type="${INLINE_TYPE}"]`,
      getAttrs: (dom) => {
        if (!(dom instanceof HTMLElement)) return { value: '' }
        return { value: dom.dataset.mathValue ?? dom.textContent ?? '' }
      },
    },
  ],
  toDOM: (node) => {
    const span = document.createElement('span')
    span.dataset.type = INLINE_TYPE
    span.dataset.mathValue = String(node.attrs.value ?? '')
    span.className = 'dubuqi-math-node dubuqi-math-inline'
    katex.render(String(node.attrs.value ?? ''), span, { throwOnError: false, displayMode: false })
    return span
  },
  parseMarkdown: {
    match: ({ type }) => type === 'inlineMath',
    runner: (state, node, type) => {
      state.addNode(type, { value: String(node.value ?? '') })
    },
  },
  toMarkdown: {
    match: (node) => node.type.name === INLINE_TYPE,
    runner: (state, node) => {
      state.addNode('inlineMath', undefined, String(node.attrs.value ?? ''))
    },
  },
}))

export const mathBlockSchema = $nodeSchema(BLOCK_TYPE, () => ({
  group: 'block',
  atom: true,
  isolating: true,
  defining: true,
  marks: '',
  attrs: {
    value: { default: '' },
  },
  parseDOM: [
    {
      tag: `div[data-type="${BLOCK_TYPE}"]`,
      preserveWhitespace: 'full',
      getAttrs: (dom) => {
        if (!(dom instanceof HTMLElement)) return { value: '' }
        return { value: dom.dataset.mathValue ?? dom.textContent ?? '' }
      },
    },
  ],
  toDOM: (node) => {
    const div = document.createElement('div')
    div.dataset.type = BLOCK_TYPE
    div.dataset.mathValue = String(node.attrs.value ?? '')
    div.className = 'dubuqi-math-node dubuqi-math-block'
    katex.render(String(node.attrs.value ?? ''), div, { throwOnError: false, displayMode: true })
    return div
  },
  parseMarkdown: {
    match: ({ type }) => type === 'math',
    runner: (state, node, type) => {
      state.addNode(type, { value: String(node.value ?? '') })
    },
  },
  toMarkdown: {
    match: (node) => node.type.name === BLOCK_TYPE,
    runner: (state, node) => {
      state.addNode('math', undefined, String(node.attrs.value ?? ''))
    },
  },
}))

export const mathPlugins: MilkdownPlugin[] = [
  ...remarkMathPlugin,
  ...mathInlineSchema,
  ...mathBlockSchema,
]
