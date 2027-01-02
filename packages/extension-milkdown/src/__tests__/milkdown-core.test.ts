import { describe, expect, it } from 'vitest'
import {
  buildTabMenuEntry,
  decideEditorSwitch,
  getDocUri,
  isAbsoluteOrProtocolSrc,
  normalizePosixPath,
  resolveImageDisplaySrc,
  resolveRelativePosix,
  resolveSourceEditorName,
  shouldReloadEditor,
  syncDefaultMonacoContent,
} from '../milkdown-core'

describe('milkdown-core pure helpers', () => {
  it('builds stable doc uri and detects missing fields', () => {
    expect(getDocUri({ repo: 'r', path: '/a/b.md' })).toBe('r\u0000/a/b.md')
    expect(getDocUri(null)).toBe('')
    expect(getDocUri({ repo: '', path: '/a.md' })).toBe('')
  })

  it('does NOT reload editor on autosave object refresh, DOES reload on switch or external edit', () => {
    const uriA = getDocUri({ repo: 'r', path: 'a.md' })
    const uriB = getDocUri({ repo: 'r', path: 'b.md' })

    // 自动保存后：currentFile 引用变化且 file.content 变为刚回写的 Markdown → 不重载（保留光标）
    expect(shouldReloadEditor({
      prevUri: uriA,
      nextUri: uriA,
      fileContent: '# edited',
      currentContent: '# edited',
      lastEmittedMarkdown: '# edited',
    })).toBe(false)

    // 切换文件 → 重载
    expect(shouldReloadEditor({
      prevUri: uriA,
      nextUri: uriB,
      fileContent: 'other',
      currentContent: '# edited',
      lastEmittedMarkdown: '# edited',
    })).toBe(true)

    // 同文件外部修改（既非当前内容也非刚回写也非初始装载文本） → 重载
    expect(shouldReloadEditor({
      prevUri: uriA,
      nextUri: uriA,
      fileContent: 'external edit from disk',
      currentContent: '# edited',
      lastEmittedMarkdown: '# edited',
      loadedFileContent: '# original',
    })).toBe(true)
  })

  it('does NOT mistake Milkdown serialization normalization for an external disk edit', () => {
    const uriA = getDocUri({ repo: 'r', path: 'a.md' })
    const rawDisk = '# Title\n\n$E=mc^2$'
    const normalized = '# Title\n\n$E = mc^2$\n'
    // 初始装载后 Milkdown 规范化产生与磁盘原文不同的序列化文本，但 file.content 仍是磁盘原文 → 不重载
    expect(shouldReloadEditor({
      prevUri: uriA,
      nextUri: uriA,
      fileContent: rawDisk,
      currentContent: normalized,
      lastEmittedMarkdown: normalized,
      loadedFileContent: rawDisk,
    })).toBe(false)
  })

  it('resolves relative paths across Windows/POSIX segment forms deterministically', () => {
    expect(normalizePosixPath('/notes/a/../b/./c.md')).toBe('/notes/b/c.md')
    expect(normalizePosixPath('a/b/../../c.md')).toBe('c.md')
    expect(resolveRelativePosix('/docs/guide/readme.md', './img/a.png')).toBe('/docs/guide/img/a.png')
    expect(resolveRelativePosix('/docs/guide/readme.md', '../assets/pic.png')).toBe('/docs/assets/pic.png')
    expect(resolveRelativePosix('readme.md', 'img/a.png')).toBe('img/a.png')
  })

  it('resolves image display src without mutating protocol urls', () => {
    const build = (repo: string, p: string) => `/api/attachment?repo=${repo}&path=${encodeURIComponent(p)}`
    expect(isAbsoluteOrProtocolSrc('https://cdn.x/a.png')).toBe(true)
    expect(isAbsoluteOrProtocolSrc('data:image/png;base64,AAA')).toBe(true)
    expect(isAbsoluteOrProtocolSrc('img/a.png')).toBe(false)
    const file = { repo: 'main', path: '/notes/doc.md' }
    expect(resolveImageDisplaySrc('./pic.png', file, build)).toContain(encodeURIComponent('/notes/pic.png'))
    expect(resolveImageDisplaySrc('https://example.com/p.png', file, build)).toBe('https://example.com/p.png')
  })
})

describe('milkdown entry helpers', () => {
  it('resolves source editor name preferring registered markdown editor', () => {
    expect(resolveSourceEditorName(['milkdown', 'default-markdown-editor'])).toBe('default-markdown-editor')
    expect(resolveSourceEditorName(['milkdown'])).toBe('default')
  })

  it('decides toggle/wysiwyg/source switch targets and rejects non-markdown', () => {
    expect(decideEditorSwitch({ intent: 'toggle', isMarkdown: false, currentEditor: 'milkdown' })).toEqual({ ok: false, reason: 'not-markdown' })
    expect(decideEditorSwitch({ intent: 'toggle', isMarkdown: true, currentEditor: 'default-markdown-editor', availableEditorNames: ['default-markdown-editor'] }))
      .toEqual({ ok: true, targetEditor: 'milkdown' })
    expect(decideEditorSwitch({ intent: 'toggle', isMarkdown: true, currentEditor: 'milkdown', availableEditorNames: ['default-markdown-editor', 'milkdown'] }))
      .toEqual({ ok: true, targetEditor: 'default-markdown-editor' })
    expect(decideEditorSwitch({ intent: 'wysiwyg', isMarkdown: true, currentEditor: 'milkdown' })).toEqual({ ok: false, reason: 'already-target' })
    expect(decideEditorSwitch({ intent: 'source', isMarkdown: true, currentEditor: 'default-markdown-editor', availableEditorNames: ['default-markdown-editor'] }))
      .toEqual({ ok: false, reason: 'already-target' })
  })

  it('builds tab context menu entries only for markdown with active state', () => {
    const labels = { open: '使用 Milkdown', active: 'Milkdown 所见即所得' }
    expect(buildTabMenuEntry({ isMarkdown: false, isActiveTab: true, currentEditor: 'default', labels })).toBeNull()
    const normal = buildTabMenuEntry({ isMarkdown: true, isActiveTab: true, currentEditor: 'default-markdown-editor', labels })
    expect(normal).toMatchObject({ id: 'milkdown-wysiwyg', label: '使用 Milkdown', checked: false })
    const active = buildTabMenuEntry({ isMarkdown: true, isActiveTab: true, currentEditor: 'milkdown', labels })
    expect(active).toMatchObject({ id: 'milkdown-wysiwyg', label: 'Milkdown 所见即所得', checked: true })
    const otherTab = buildTabMenuEntry({ isMarkdown: true, isActiveTab: false, currentEditor: 'milkdown', labels })
    expect(otherTab).toMatchObject({ label: '使用 Milkdown', checked: false })
  })
})

describe('syncDefaultMonacoContent', () => {
  it('Monaco 值与 currentContent 不一致时写入最新值并返回 true', () => {
    let monacoVal = '# old content'
    const ctx = {
      store: { state: { currentContent: '# latest wysiwyg' } },
      editor: { getValue: () => monacoVal, setValue: (v: string) => { monacoVal = v } },
    } as never
    expect(syncDefaultMonacoContent(ctx)).toBe(true)
    expect(monacoVal).toBe('# latest wysiwyg')
  })

  it('Monaco 值已一致时不重复 setValue 并返回 false', () => {
    let calls = 0
    const ctx = {
      store: { state: { currentContent: '# same' } },
      editor: { getValue: () => '# same', setValue: () => { calls++ } },
    } as never
    expect(syncDefaultMonacoContent(ctx)).toBe(false)
    expect(calls).toBe(0)
  })

  it('读写桥抛错时安全吞错并返回 false', () => {
    const ctx = {
      store: { state: { currentContent: 'x' } },
      editor: { getValue: () => { throw new Error('monaco gone') }, setValue: () => {} },
    } as never
    expect(syncDefaultMonacoContent(ctx)).toBe(false)
  })
})
