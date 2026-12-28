import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createDefaultLabels,
  createDirtyTracker,
  createEmbedBridge,
  createSaveController,
  createStatusController,
  createThemeSync,
  resolveDarkMode,
  resolveLocale,
  setupCloseGuard,
  setupSaveShortcut,
  waitForEmbedContext,
} from '../runtime/controller'

const labels = createDefaultLabels()

function createStatusElement () {
  return { textContent: '' }
}

function createBridgeWindow (overrides: Record<string, any> = {}) {
  const embedCtx: any = {
    api: {
      readFile: vi.fn(async ({ repo, path }: any) => ({ hash: `hash:${repo}:${path}`, content: '[]' })),
      writeFile: vi.fn(async () => ({ status: 'ok' })),
    },
    args: { FLAG_DEMO: false },
    ...overrides.embedCtx,
  }
  const win: any = {
    embedCtx,
    alert: vi.fn(),
    ...overrides.win,
  }
  return { win, embedCtx }
}

describe('Univer runtime controller', () => {
  beforeEach(() => {
    vi.useRealTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('resolves locales and dark mode', () => {
    expect(resolveLocale('zh-CN')).toBe('zh-CN')
    expect(resolveLocale('zh')).toBe('zh-CN')
    expect(resolveLocale('zh-TW')).toBe('zh-TW')
    expect(resolveLocale('zh-HK')).toBe('zh-TW')
    expect(resolveLocale('ru')).toBe('ru-RU')
    expect(resolveLocale('en')).toBe('en-US')
    expect(resolveLocale(undefined)).toBe('en-US')

    expect(resolveDarkMode('dark', false)).toBe(true)
    expect(resolveDarkMode('light', true)).toBe(false)
    expect(resolveDarkMode('system', true)).toBe(true)
    expect(resolveDarkMode('system', false)).toBe(false)
    expect(resolveDarkMode(null, true)).toBe(true)
  })

  it('waits for the embed context and fails after the retry budget', async () => {
    const win: any = { embedCtx: null }
    const sleep = vi.fn(async () => {
      win.embedCtx = { api: { readFile: vi.fn() } }
    })
    await expect(waitForEmbedContext(win, { attempts: 3, interval: 5, sleep })).resolves.toBe(win.embedCtx)
    expect(sleep).toHaveBeenCalledTimes(1)

    await expect(waitForEmbedContext({}, { attempts: 2, interval: 1, sleep: async () => {} })).rejects.toThrow('Embed bridge unavailable')
  })

  it('reads and writes files through the embed bridge with content hash', async () => {
    const { win, embedCtx } = createBridgeWindow()
    const bridge = createEmbedBridge(win, 'repo', '/a.univer')

    await expect(bridge.readFile()).resolves.toBe('[]')
    expect(embedCtx.api.readFile).toHaveBeenCalledWith({ repo: 'repo', path: '/a.univer' })
    expect(bridge.getHash()).toBe('hash:repo:/a.univer')

    await bridge.writeFile('{"x":1}')
    expect(embedCtx.api.writeFile).toHaveBeenCalledWith({
      repo: 'repo',
      path: '/a.univer',
      contentHash: 'hash:repo:/a.univer',
    }, '{"x":1}')

    // demo 模式固定从 help 仓库读取
    const demo = createBridgeWindow({ embedCtx: { args: { FLAG_DEMO: true } } })
    const demoBridge = createEmbedBridge(demo.win, 'repo', '/demo.univer')
    await demoBridge.readFile()
    expect(demo.embedCtx.api.readFile).toHaveBeenCalledWith({ repo: 'help', path: '/demo.univer' })

    // 写入失败会 alert 并继续抛出；__help__ 仓库不弹窗
    embedCtx.api.writeFile = vi.fn(async () => { throw new Error('write failed') })
    await expect(bridge.writeFile('x')).rejects.toThrow('write failed')
    expect(win.alert).toHaveBeenCalledWith('write failed')

    const help = createBridgeWindow()
    help.embedCtx.api.writeFile = vi.fn(async () => { throw new Error('help readonly') })
    const helpBridge = createEmbedBridge(help.win, '__help__', '/help.univer')
    await expect(helpBridge.writeFile('x')).rejects.toThrow('help readonly')
    expect(help.win.alert).not.toHaveBeenCalled()
  })

  it('tracks status transitions and saved state', () => {
    const element = createStatusElement()
    const status = createStatusController(element, labels)

    expect(status.getStatus()).toBe('')
    expect(status.saved()).toBe(false)
    status.markLoaded()
    expect(status.getStatus()).toBe('Loaded')
    expect(status.saved()).toBe(true)

    status.markUnsaved()
    expect(status.getStatus()).toBe('Unsaved')
    expect(status.saved()).toBe(false)

    status.setStatus(`${labels.savedAt}: 2026/1/1`)
    expect(status.saved()).toBe(true)

    const nullStatus = createStatusController(null, labels)
    nullStatus.setStatus('x')
    expect(nullStatus.getStatus()).toBe('')
  })

  it('saves content, refreshes status and reports failures', async () => {
    const element = createStatusElement()
    const status = createStatusController(element, labels)
    const { win, embedCtx } = createBridgeWindow()
    const bridge = createEmbedBridge(win, 'repo', '/a.univer')
    await bridge.readFile()
    const onSaved = vi.fn()
    const save = createSaveController({
      bridge,
      status,
      labels,
      getContent: () => '{"content":1}',
      onSaved,
      now: () => new Date('2026-12-24T00:00:00.000Z'),
    })

    await expect(save.save()).resolves.toBe(true)
    expect(embedCtx.api.writeFile).toHaveBeenCalledWith({
      repo: 'repo',
      path: '/a.univer',
      contentHash: 'hash:repo:/a.univer',
    }, '{"content":1}')
    expect(status.getStatus()).toBe(`${labels.savedAt}: ${new Date('2026-12-24T00:00:00.000Z').toLocaleString()}`)
    expect(status.saved()).toBe(true)
    expect(onSaved).toHaveBeenCalledTimes(1)
    expect(save.isSaving()).toBe(false)

    // 保存失败时保留错误信息
    embedCtx.api.writeFile = vi.fn(async () => { throw new Error('disk full') })
    await expect(save.save()).resolves.toBe(false)
    expect(status.getStatus()).toBe(`${labels.saveFailed}: disk full`)
    expect(save.isSaving()).toBe(false)

    // 并发保存只执行一次
    let resolveContent!: (value: string) => void
    const pending = new Promise<string>(resolve => { resolveContent = resolve })
    const concurrentWin = createBridgeWindow().win
    const concurrentBridge = createEmbedBridge(concurrentWin, 'repo', '/a.univer')
    await concurrentBridge.readFile()
    const concurrent = createSaveController({
      bridge: concurrentBridge,
      status,
      labels,
      getContent: () => pending,
    })
    const first = concurrent.save()
    const second = await concurrent.save()
    expect(second).toBe(false)
    resolveContent('done')
    await expect(first).resolves.toBe(true)
  })

  it('guards unsaved changes on window close for electron and browser', async () => {
    const callbacks: Array<() => void> = []
    const win: any = { top: null }
    win.top = win
    const close = vi.fn()
    const confirmDiscardChanges = vi.fn(async () => true)
    win.__YN_BRIDGE__ = { dialog: { confirmDiscardChanges }, window: { close } }
    let saved = true
    setupCloseGuard({
      win,
      saved: () => saved,
      isElectron: true,
      labels,
      schedule: fn => callbacks.push(fn),
    })

    expect(win.onbeforeunload(null)).toBeNull()

    saved = false
    const event = { returnValue: false }
    expect(win.onbeforeunload(event)).toBe(true)
    expect(event.returnValue).toBe(true)
    expect(callbacks).toHaveLength(1)
    // 确认弹窗期间重复触发不会叠加弹窗
    expect(win.onbeforeunload({ returnValue: false })).toBe(true)
    expect(callbacks).toHaveLength(1)

    callbacks[0]()
    await Promise.resolve()
    await Promise.resolve()
    expect(confirmDiscardChanges).toHaveBeenCalledWith({
      title: labels.discardTitle,
      message: labels.discardMessage,
      confirmLabel: labels.discardConfirm,
      cancelLabel: labels.discardCancel,
    })
    expect(close).toHaveBeenCalledTimes(1)
    // 选择放弃后再次关闭不再拦截
    expect(win.onbeforeunload({ returnValue: false })).toBeNull()

    // 非顶层 iframe 不弹出确认，只返回 true 让宿主决定
    const iframeWin: any = { top: {} }
    saved = false
    setupCloseGuard({ win: iframeWin, saved: () => saved, isElectron: true, labels })
    expect(iframeWin.onbeforeunload({})).toBe(true)

    // 缺少桥接接口时直接拦截
    const noBridgeWin: any = { top: null }
    noBridgeWin.top = noBridgeWin
    setupCloseGuard({ win: noBridgeWin, saved: () => false, isElectron: true, labels })
    expect(noBridgeWin.onbeforeunload({})).toBe(true)

    // 浏览器环境使用原生 beforeunload 返回值
    const browserWin: any = {}
    saved = true
    setupCloseGuard({ win: browserWin, saved: () => saved, isElectron: false, labels })
    expect(browserWin.onbeforeunload()).toBeNull()
    saved = false
    expect(browserWin.onbeforeunload()).toBe(true)
  })

  it('binds Ctrl/Cmd+S save shortcut', () => {
    const listeners = new Map<string, Function>()
    const win: any = {
      navigator: { userAgent: 'Windows' },
      addEventListener: vi.fn((name: string, fn: Function) => listeners.set(name, fn)),
      removeEventListener: vi.fn((name: string) => listeners.delete(name)),
    }
    const save = vi.fn()
    const dispose = setupSaveShortcut(win, save)
    const handler = listeners.get('keydown')!
    const event = { code: 'KeyS', ctrlKey: true, metaKey: false, preventDefault: vi.fn(), stopPropagation: vi.fn() }
    handler(event)
    expect(save).toHaveBeenCalledTimes(1)
    expect(event.preventDefault).toHaveBeenCalled()
    expect(event.stopPropagation).toHaveBeenCalled()

    handler({ code: 'KeyS', ctrlKey: false, metaKey: false, preventDefault: vi.fn(), stopPropagation: vi.fn() })
    expect(save).toHaveBeenCalledTimes(1)

    dispose()
    expect(win.removeEventListener).toHaveBeenCalledWith('keydown', handler)

    // macOS 使用 Meta 键
    const macListeners = new Map<string, Function>()
    const macWin: any = {
      navigator: { userAgent: 'Macintosh' },
      addEventListener: vi.fn((name: string, fn: Function) => macListeners.set(name, fn)),
      removeEventListener: vi.fn(),
    }
    setupSaveShortcut(macWin, save)
    macListeners.get('keydown')!({ code: 'KeyS', ctrlKey: false, metaKey: true, preventDefault: vi.fn(), stopPropagation: vi.fn() })
    expect(save).toHaveBeenCalledTimes(2)
  })

  it('marks dirty only when snapshot hash changes and resets baseline', () => {
    vi.useFakeTimers()
    let hash = 'a'
    const onDirty = vi.fn()
    const tracker = createDirtyTracker({
      getSnapshotHash: () => hash,
      onDirty,
      debounceMs: 100,
    })
    expect(tracker.isDirty()).toBe(false)
    tracker.schedule()
    tracker.schedule()
    vi.advanceTimersByTime(100)
    expect(onDirty).not.toHaveBeenCalled()

    hash = 'b'
    tracker.schedule()
    vi.advanceTimersByTime(100)
    expect(onDirty).toHaveBeenCalledTimes(1)
    expect(tracker.isDirty()).toBe(true)

    // 已标记后不会重复触发
    hash = 'c'
    tracker.schedule()
    vi.advanceTimersByTime(100)
    expect(onDirty).toHaveBeenCalledTimes(1)

    tracker.reset()
    expect(tracker.isDirty()).toBe(false)
    hash = 'd'
    tracker.flush()
    expect(onDirty).toHaveBeenCalledTimes(2)
    tracker.dispose()
  })

  it('syncs theme from host attribute and media query', () => {
    const listeners: Function[] = []
    let observerCallback: Function | null = null
    const doc = {
      documentElement: {
        attr: 'system',
        getAttribute: vi.fn((name: string) => name === 'app-theme' ? doc.documentElement.attr : null),
      },
    }
    const mediaQuery = {
      matches: true,
      addEventListener: vi.fn((_name: string, fn: Function) => listeners.push(fn)),
      removeEventListener: vi.fn(),
    }
    const win: any = {
      matchMedia: vi.fn(() => mediaQuery),
      MutationObserver: class {
        constructor (fn: Function) { observerCallback = fn }
        observe = vi.fn()
        disconnect = vi.fn()
      },
    }
    const applyDark = vi.fn()
    const dispose = createThemeSync({ doc, win, applyDark })

    expect(applyDark).toHaveBeenLastCalledWith(true)
    doc.documentElement.attr = 'light'
    observerCallback!()
    expect(applyDark).toHaveBeenLastCalledWith(false)
    doc.documentElement.attr = 'dark'
    mediaQuery.matches = false
    listeners[0]()
    expect(applyDark).toHaveBeenLastCalledWith(true)

    dispose()
    expect(mediaQuery.removeEventListener).toHaveBeenCalled()
  })
})
