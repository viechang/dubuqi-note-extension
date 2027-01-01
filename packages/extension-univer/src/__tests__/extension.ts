import * as path from 'path'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  attachEmbedContext,
  buildUniverEmbedHtml,
  createEmbedContext,
  createExtensionPlugin,
  isSupportedUniverPath,
} from '../index'
import { readUniverEmbedConfig } from '../shared/embed-config'

function createMockCtx (overrides: Record<string, any> = {}) {
  const state: Record<string, any> = {
    modalInput: undefined,
    modalConfirm: false,
    toasts: [],
    writes: [],
    opened: [],
    menus: [],
    hooks: new Map<string, Function>(),
    markdownPlugin: null as Function | null,
    refreshed: 0,
  }

  const ctx: any = {
    theme: { getThemeName: () => 'dark' },
    args: {
      FLAG_DEMO: false,
      FLAG_READONLY: false,
      DOM_ATTR_NAME: { ORIGIN_HREF: 'origin-href' },
    },
    api: {
      readFile: vi.fn(async ({ repo, path: filePath }: any) => ({
        hash: `hash-${repo}-${filePath}`,
        content: '[]',
      })),
      writeFile: vi.fn(async (file: any, content: string) => {
        state.writes.push({ file, content })
        return { status: 'ok' }
      }),
    },
    components: {
      Mask: { name: 'Mask', render: () => null },
    },
    embed: {
      IFrame: { name: 'IFrame', render: () => null },
      buildSrc: (html: string, title?: string, globalStyle?: boolean) => `src:${title}:${globalStyle}:${html.length}`,
    },
    env: {
      isElectron: true,
      openWindow: vi.fn((url: string) => {
        state.opened.push(url)
        return { document: { readyState: 'complete' } }
      }),
    },
    i18n: {
      getCurrentLanguage: () => 'zh-CN',
      t: (key: string) => `app:${key}`,
      createI18n: () => ({
        t: (key: string) => `ext:${key}`,
      }),
    },
    lib: {
      vue: {
        defineComponent: (options: any) => options,
        h: (type: any, props?: any, children?: any) => ({ type, props, children }),
        ref: (value: any) => ({ value }),
        watch: vi.fn(),
      },
    },
    store: {
      state: { currentFile: { repo: 'repo', path: '/docs/note.md' } },
    },
    tree: {
      tapContextMenus: (fn: Function) => { state.menus.push(fn) },
      refreshTree: () => { state.refreshed++ },
    },
    doc: {
      registerDocCategory: vi.fn(),
    },
    editor: {
      registerCustomEditor: vi.fn(),
    },
    ui: {
      useModal: () => ({
        input: vi.fn(async () => state.modalInput),
        confirm: vi.fn(async () => state.modalConfirm),
      }),
      useToast: () => ({
        show: (...args: any[]) => { state.toasts.push(args) },
      }),
    },
    utils: {
      path: {
        dirname: (filePath: string) => path.posix.dirname(filePath),
        join: (...parts: string[]) => path.posix.join(...parts),
      },
      getLogger: () => ({ debug: vi.fn(), error: vi.fn() }),
    },
    registerHook: (name: string, handler: Function) => { state.hooks.set(name, handler) },
    markdown: {
      registerPlugin: (fn: Function) => { state.markdownPlugin = fn },
    },
    ...overrides,
  }

  return { ctx, state }
}

function createMarkdown () {
  const md: any = {
    renderer: {
      rules: {
        link_open: vi.fn(() => 'link-fallback'),
      },
    },
  }
  return md
}

function linkToken (attrs: Record<string, string | null>) {
  return {
    attrGet: (name: string) => attrs[name] ?? null,
  }
}

describe('Univer extension plugin', () => {
  beforeEach(() => {
    vi.useRealTimers()
  })

  it('recognizes supported Univer and legacy Luckysheet paths', () => {
    expect(isSupportedUniverPath('/a/b.univer')).toBe(true)
    expect(isSupportedUniverPath('/a/b.UNIVER')).toBe(true)
    expect(isSupportedUniverPath('/a/b.luckysheet')).toBe(true)
    expect(isSupportedUniverPath('/a/b.md')).toBe(false)
    expect(isSupportedUniverPath('')).toBe(false)
    expect(isSupportedUniverPath(null)).toBe(false)
  })

  it('builds embed html with runtime assets, config and localized labels', () => {
    const { ctx } = createMockCtx()
    const html = buildUniverEmbedHtml(ctx, 'repo', '/docs/sheet.univer', true)
    expect(html).toContain('/extensions/@viechang$extension-univer/univer/runtime.css')
    expect(html).toContain('/extensions/@viechang$extension-univer/univer/runtime.js')
    expect(html).toContain('<script type="application/json" id="univer-embed-config">')
    expect(html).not.toContain('<script>window.__UNIVER_EMBED_CONFIG__')
    // 除 JSON 数据块与同源外链脚本外，不得存在任何可执行内联 script（严格 script-src 'self' 会拦截）
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/json")[^>]*>/i)
    const configBlock = /<script type="application\/json" id="univer-embed-config">([\s\S]*?)<\/script>/.exec(html)
    expect(configBlock).not.toBeNull()
    expect(readUniverEmbedConfig({ getElementById: (id) => id === 'univer-embed-config' ? { textContent: configBlock?.[1] } : null })).toMatchObject({
      repo: 'repo',
      path: '/docs/sheet.univer',
      editable: true,
    })
    expect(html).toContain('"repo":"repo"')
    expect(html).toContain('"path":"/docs/sheet.univer"')
    expect(html).toContain('"editable":true')
    expect(html).toContain('"isElectron":true')
    expect(html).toContain('"theme":"dark"')
    expect(html).toContain('"savedAt":"ext:saved-at"')
    expect(html).toContain('"save":"app:save"')
    expect(html).toContain('"loaded":"app:file-status.loaded"')
    expect(html).toContain('"discardTitle":"app:discard-changes-dialog.title"')
    expect(html).toContain('univer-info-bar')
    expect(html).not.toContain('univer-info-bar" hidden')

    const readonly = buildUniverEmbedHtml(ctx, 'repo', '/docs/sheet.univer', false)
    expect(readonly).toContain('"editable":false')
    expect(readonly).toContain('univer-info-bar" hidden')

    const unsafe = buildUniverEmbedHtml(ctx, 'repo', '/docs/<script>.univer', true)
    expect(unsafe).toContain('\\u003cscript>')
    expect(unsafe).not.toContain('"path":"/docs/<script>')

    expect(buildUniverEmbedHtml(ctx, 'repo', '/docs/sheet.md', true)).toBe('Error: support univer file only')
  })

  it('creates embed context bridge with hash tracking and demo repo override', async () => {
    const { ctx, state } = createMockCtx()
    const bridge = createEmbedContext(ctx, 'repo', '/sheet.univer')
    await expect(bridge.api.readFile()).resolves.toMatchObject({ hash: 'hash-repo-/sheet.univer' })
    expect(ctx.api.readFile).toHaveBeenCalledWith({ repo: 'repo', path: '/sheet.univer' })

    await bridge.api.writeFile(null, '{"a":1}')
    expect(ctx.api.writeFile).toHaveBeenCalledWith({
      repo: 'repo',
      path: '/sheet.univer',
      contentHash: 'hash-repo-/sheet.univer',
    }, '{"a":1}')

    const demo = createMockCtx({ args: { ...ctx.args, FLAG_DEMO: true } })
    const demoBridge = createEmbedContext(demo.ctx, 'repo', '/demo.univer')
    await demoBridge.api.readFile()
    expect(demo.ctx.api.readFile).toHaveBeenCalledWith({ repo: 'help', path: '/demo.univer' })

    const failingCtx = createMockCtx()
    failingCtx.ctx.api.writeFile = vi.fn(async () => { throw new Error('disk full') })
    const failingBridge = createEmbedContext(failingCtx.ctx, 'repo', '/x.univer')
    await failingBridge.api.readFile()
    await expect(failingBridge.api.writeFile(null, 'x')).rejects.toThrow('disk full')
    expect(failingCtx.state.writes).toEqual([])
    expect(state.writes).toHaveLength(1)
  })

  it('attaches embed context to opened windows once document is complete', async () => {
    const win: any = { document: { readyState: 'loading' } }
    const bridge = { api: {}, args: {} } as any
    attachEmbedContext(win, bridge)
    expect(win.embedCtx).toBeUndefined()
    win.document.readyState = 'complete'
    await new Promise(resolve => setTimeout(resolve, 70))
    expect(win.embedCtx).toBe(bridge)
  })

  it('registers markdown renderer, tree hook and create-file context menu', async () => {
    const { ctx, state } = createMockCtx()
    const plugin = createExtensionPlugin(ctx)
    expect(plugin.name).toBe('@viechang/extension-univer')
    plugin.register(ctx)

    const md = createMarkdown()
    state.markdownPlugin!(md)
    const nextToken = { type: 'text', content: 'Univer' }
    const result: any = md.renderer.rules.link_open([linkToken({ 'link-type': 'univer', href: './sheet.univer' }), nextToken], 0, {}, {}, {})
    expect(result.type.name).toBe('univer-sheet')
    expect(result.props).toEqual({ repo: 'repo', path: '/docs/sheet.univer' })
    expect(nextToken.content).toBe('')

    const legacyNext = { type: 'text', content: 'Legacy' }
    const legacyResult: any = md.renderer.rules.link_open([linkToken({ 'link-type': 'luckysheet', href: '/abs.luckysheet' }), legacyNext], 0, {}, {}, {})
    expect(legacyResult.props).toEqual({ repo: 'repo', path: '/abs.luckysheet' })
    expect(legacyNext.content).toBe('')

    expect(md.renderer.rules.link_open([linkToken({ 'link-type': 'other', href: 'a.md' })], 0, {}, {}, {})).toBe('link-fallback')
    expect(md.renderer.rules.link_open([linkToken({ 'link-type': 'univer', href: 'https://example.com/a.univer' })], 0, {}, {}, {})).toBe('link-fallback')
    const previousFile = ctx.store.state.currentFile
    ctx.store.state.currentFile = null
    expect(md.renderer.rules.link_open([linkToken({ 'link-type': 'univer', href: 'a.univer' })], 0, {}, {}, {})).toBe('link-fallback')
    ctx.store.state.currentFile = previousFile

    // 实际 DOM_ATTR_NAME.ORIGIN_HREF 未定义时仍能读取 href，并解码中文文件名
    const originalOriginName = ctx.args.DOM_ATTR_NAME.ORIGIN_HREF
    ctx.args.DOM_ATTR_NAME.ORIGIN_HREF = undefined
    const chineseResult: any = md.renderer.rules.link_open([
      linkToken({ 'link-type': 'luckysheet', href: './%E8%A1%A8%E6%A0%BC.luckysheet' }),
    ], 0, {}, {}, {})
    expect(chineseResult.props).toEqual({ repo: 'repo', path: '/docs/表格.luckysheet' })
    ctx.args.DOM_ATTR_NAME.ORIGIN_HREF = originalOriginName

    const treeHook = state.hooks.get('TREE_NODE_SELECT')!
    expect(await treeHook({ node: { repo: 'repo', path: '/x.md' } })).toBe(false)
    expect(await treeHook({ node: { repo: 'repo', path: '/x.univer' } })).toBe(true)
    expect(await treeHook({ node: { repo: 'repo', path: '/x.luckysheet' } })).toBe(true)
    expect(state.opened).toHaveLength(2)
    expect(state.opened[0]).toContain('src:ext:edit-sheet:false:')

    expect(state.menus).toHaveLength(1)

    // 注册文档分类与自定义编辑器，供「创建文件」弹窗和标签页打开使用
    expect(ctx.doc.registerDocCategory).toHaveBeenCalledTimes(1)
    const category = (ctx.doc.registerDocCategory as any).mock.calls[0][0]
    expect(category.category).toBe('univer')
    expect(category.types).toHaveLength(1)
    expect(category.types[0]).toMatchObject({ extension: ['.univer'], plain: true })
    expect(JSON.parse(category.types[0].buildNewContent())).toHaveLength(1)

    expect(ctx.editor.registerCustomEditor).toHaveBeenCalledTimes(1)
    const customEditor = (ctx.editor.registerCustomEditor as any).mock.calls[0][0]
    expect(customEditor).toMatchObject({ name: 'univer-editor', hiddenPreview: true })
    expect(customEditor.when({ doc: { path: '/a.univer' } })).toBe(true)
    expect(customEditor.when({ doc: { path: '/a.md' } })).toBe(false)

    const menus: any[] = []
    state.menus[0](menus, { type: 'file', repo: 'repo', path: '/a.md' })
    expect(menus).toHaveLength(0)

    // 有标准「新建 ▸」（id: create）子菜单时注入到其子菜单中，且不污染根菜单尾部
    const createSubmenu = {
      id: 'create',
      type: 'normal',
      label: '新建',
      children: [
        { id: 'create-doc', type: 'normal' },
        { id: 'create-dir', type: 'normal' },
        { type: 'separator' },
        { id: 'add-item', type: 'normal' },
      ] as any[],
    }
    const dirMenus: any[] = [createSubmenu]
    state.menus[0](dirMenus, { type: 'dir', repo: 'repo', path: '/docs' })
    expect(dirMenus).toHaveLength(1)
    expect(createSubmenu.children).toHaveLength(5)
    expect(createSubmenu.children[2]).toMatchObject({ id: 'create-univer', type: 'normal', label: 'ext:create-dialog-title' })
    expect(createSubmenu.children[3]).toEqual({ type: 'separator' })

    const createUniverItem = createSubmenu.children[2]

    // 取消输入不写文件
    state.modalInput = undefined
    await createUniverItem.onClick()
    expect(state.writes).toHaveLength(0)

    // 默认文件名自动补 .univer 后缀并写文件、打开新窗口、刷新文件树
    state.modalInput = 'new-sheet'
    await createUniverItem.onClick()
    expect(state.writes).toHaveLength(1)
    expect(state.writes[0].file).toMatchObject({ repo: 'repo', path: '/docs/new-sheet.univer', type: 'file', contentHash: 'new' })
    expect(JSON.parse(state.writes[0].file.content)).toHaveLength(1)
    expect(state.refreshed).toBe(1)
    expect(state.opened).toHaveLength(3)

    // 已带 .univer 后缀不重复追加
    state.modalInput = 'budget.univer'
    await createUniverItem.onClick()
    expect(state.writes[1].file.path).toBe('/docs/budget.univer')

    // 旧后缀也保持兼容
    state.modalInput = 'legacy.luckysheet'
    await createUniverItem.onClick()
    expect(state.writes[2].file.path).toBe('/docs/legacy.luckysheet')

    // 写文件失败时提示错误
    ctx.api.writeFile = vi.fn(async () => { throw new Error('permission denied') })
    state.modalInput = 'fail.univer'
    await createUniverItem.onClick()
    expect(state.toasts.at(-1)).toEqual(['warning', 'permission denied'])

    // 找不到 create 子菜单时回退到根级菜单项，但不额外推入分隔线
    const fallbackMenus: any[] = []
    state.menus[0](fallbackMenus, { type: 'dir', repo: 'repo', path: '/docs' })
    expect(fallbackMenus).toHaveLength(1)
    expect(fallbackMenus[0].id).toBe('create-univer')
  })

  it('does not register create-file menu when readonly', () => {
    const { ctx, state } = createMockCtx({
      args: { FLAG_DEMO: false, FLAG_READONLY: true, DOM_ATTR_NAME: { ORIGIN_HREF: 'origin-href' } },
    })
    const plugin = createExtensionPlugin(ctx)
    plugin.register(ctx)
    const menus: any[] = []
    state.menus[0](menus, { type: 'dir', repo: 'repo', path: '/docs' })
    expect(menus).toHaveLength(0)
  })
})
