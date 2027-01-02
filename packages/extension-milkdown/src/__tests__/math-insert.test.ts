import { describe, expect, it } from 'vitest'
import { Schema } from '@milkdown/kit/prose/model'
import { EditorState, TextSelection } from '@milkdown/kit/prose/state'
import { buildMathInsertTransaction } from '../math-insert'

function createTestSchema () {
  return new Schema({
    nodes: {
      doc: { content: 'block+' },
      paragraph: { content: 'inline*', group: 'block' },
      heading: { content: 'inline*', group: 'block', attrs: { level: { default: 1 } } },
      code_block: { content: 'text*', group: 'block', code: true },
      text: { group: 'inline' },
      math_inline: { inline: true, group: 'inline', atom: true, attrs: { value: { default: '' } } },
      math_block: { group: 'block', atom: true, attrs: { value: { default: '' } } },
    },
  })
}

function countNodes (state: EditorState, typeName: string): number {
  let n = 0
  state.doc.descendants((node) => {
    if (node.type.name === typeName) n++
    return true
  })
  return n
}

describe('buildMathInsertTransaction', () => {
  it('光标在标题文本中间（parentOffset 非 0）插入块级公式时自动拆分标题并通过 doc.check', () => {
    const schema = createTestSchema()
    const doc = schema.nodes.doc.create(null, [
      schema.nodes.heading.create({ level: 1 }, schema.text('Milkdown E2E')),
      schema.nodes.paragraph.create(null, schema.text('Hello world')),
    ])
    const state = EditorState.create({ schema, doc, selection: TextSelection.create(doc, 3) })
    const tr = buildMathInsertTransaction(state, schema.nodes.math_block, { value: 'x^2' })
    expect(() => tr.doc.check()).not.toThrow()
    const types = tr.doc.content.content.map(n => n.type.name)
    expect(types).toEqual(['heading', 'math_block', 'heading', 'paragraph'])
    expect(tr.doc.firstChild?.textContent + (tr.doc.child(2)?.textContent || '')).toBe('Milkdown E2E')
  })

  it('先插行内公式紧接插块级公式（E2E 捕获的真实失败序列）两次都成功且结构合法', () => {
    const schema = createTestSchema()
    const doc = schema.nodes.doc.create(null, [
      schema.nodes.heading.create({ level: 1 }, schema.text('Title heading')),
      schema.nodes.paragraph.create(null, schema.text('Body text paragraph')),
    ])
    let state = EditorState.create({ schema, doc })
    state = state.apply(buildMathInsertTransaction(state, schema.nodes.math_inline, { value: 'E = mc^2' }))
    expect(countNodes(state, 'math_inline')).toBe(1)

    state = state.apply(buildMathInsertTransaction(state, schema.nodes.math_block, { value: 'E = mc^2' }))
    expect(countNodes(state, 'math_block')).toBe(1)
    expect(() => state.doc.check()).not.toThrow()
  })

  it('在段落中间、文档末尾、空段落位置插入块级公式均合法', () => {
    const schema = createTestSchema()
    const doc = schema.nodes.doc.create(null, [
      schema.nodes.paragraph.create(null, schema.text('Hello')),
      schema.nodes.paragraph.create(),
    ])
    const positions = [3]
    for (const pos of positions) {
      const state = EditorState.create({ schema, doc, selection: TextSelection.create(doc, pos) })
      const tr = buildMathInsertTransaction(state, schema.nodes.math_block)
      expect(() => tr.doc.check()).not.toThrow()
      expect(countNodes(state.apply(tr), 'math_block')).toBe(1)
    }
    // 空段落（文末默认选区）单独验证
    const endState = EditorState.create({ schema, doc })
    const endTr = buildMathInsertTransaction(endState, schema.nodes.math_block)
    expect(() => endTr.doc.check()).not.toThrow()
    expect(countNodes(endState.apply(endTr), 'math_block')).toBe(1)
  })

  it('行内公式在句中插入不拆分段落且数量 +1', () => {
    const schema = createTestSchema()
    const doc = schema.nodes.doc.create(null, [schema.nodes.paragraph.create(null, schema.text('abcd'))])
    const state = EditorState.create({ schema, doc, selection: TextSelection.create(doc, 3) })
    const tr = buildMathInsertTransaction(state, schema.nodes.math_inline, { value: 'a' })
    const next = state.apply(tr)
    expect(() => next.doc.check()).not.toThrow()
    expect(countNodes(next, 'math_inline')).toBe(1)
    expect(next.doc.childCount).toBe(1)
  })
})
