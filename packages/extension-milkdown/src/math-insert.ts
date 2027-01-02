import type { Node as ProseNode, NodeType } from '@milkdown/kit/prose/model'
import type { EditorState, Transaction } from '@milkdown/kit/prose/state'
import { insertPoint } from '@milkdown/kit/prose/transform'

/**
 * 构造插入公式节点的 ProseMirror 事务（纯函数，无 DOM 依赖，可在 Node 中直接单测）。
 *
 * 背景（2027-01-02 由宿主 E2E 套件捕获的真实缺陷）：
 * - prosemirror-transform 的 `insertPoint` 只在光标紧贴父节点首尾（parentOffset 为 0 或 content.size）时才返回插入位置；
 *   当用户在段落或标题文本中间点击「块级公式」时 insertPoint 直接返回 null（No valid insertion point for math_block）。
 * - `tr.replaceSelectionWith(node, false)` 会自动按 ProseMirror 节点匹配规则拆分当前 textblock，
 *   把块级公式放到合法的 block 层级；随后用 `tr.doc.check()` 校验 schema 合法性，异常时回退 insertPoint / 文档末尾。
 */
export function buildMathInsertTransaction (
  state: EditorState,
  nodeType: NodeType,
  attrs: Record<string, unknown> = { value: 'E = mc^2' },
): Transaction {
  const node: ProseNode = nodeType.create(attrs)
  try {
    const tr = state.tr.replaceSelectionWith(node, false).scrollIntoView()
    tr.doc.check()
    return tr
  } catch {
    const fromPos = Math.min(Math.max(0, state.selection.from), state.doc.content.size)
    const fallbackPos = insertPoint(state.doc, fromPos, nodeType)
    const pos = fallbackPos ?? state.doc.content.size
    const tr = state.tr.insert(pos, node).scrollIntoView()
    tr.doc.check()
    return tr
  }
}
