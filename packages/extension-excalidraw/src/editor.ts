import React, { useCallback, useEffect, useRef, useState } from 'react'
import * as ReactDOM from 'react-dom/client'
import {
  Excalidraw,
  Footer,
  exportToBlob,
  exportToSvg,
  getSceneVersion,
  loadFromBlob,
  loadLibraryFromBlob,
  serializeAsJSON,
} from '@excalidraw/excalidraw'
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import type { AppState, BinaryFiles, ExcalidrawImperativeAPI, LibraryItems } from '@excalidraw/excalidraw/types'
import '@excalidraw/excalidraw/index.css'

import { errorMessage, openExternalUrl, type HostCtx, type HostDoc, type LoggerLike } from './host'
import {
  buildHandwritingCss,
  EXCALIDRAW_CHANNEL,
  extractLibraryItems,
  isValidEmbeddableLink,
  LIBRARY_FILE,
  LIBRARY_RETURN_URL,
  SETTING_KEY_FONT_HANDWRITING,
  stripBase64DataUrlPrefix,
} from './excalidraw-core'
import { createExcalidrawI18n } from './i18n'

function getHostCtxForFrame (): HostCtx {
  const w = window as unknown as { opener?: Window | null, parent?: Window }
  const openerCtx = w.opener ? (w.opener as unknown as { ctx?: HostCtx }).ctx : undefined
  const parentCtx = w.parent ? (w.parent as unknown as { ctx?: HostCtx }).ctx : undefined
  const ctx = openerCtx || parentCtx
  if (!ctx) throw new Error('Host window.ctx is unavailable for Excalidraw editor')
  return ctx
}

interface EditorBridge {
  ctx: HostCtx
  doc: HostDoc
  logger: LoggerLike
  i18n: ReturnType<typeof createExcalidrawI18n>
  contentType: 'application/json' | 'image/svg+xml' | 'image/png'
  contentHash: string | undefined
  dirty: boolean
  currentSceneVersion: number
  savedSceneVersion: number
  lastLoadedVersion?: number
  saveImpl: () => Promise<boolean>
  autoSaveTimer: ReturnType<typeof setTimeout> | null
}

async function readScene (bridge: EditorBridge): Promise<unknown> {
  const isPng = bridge.doc.path.toLowerCase().endsWith('.png')
  const res = await bridge.ctx.api.readFile({ repo: bridge.doc.repo, path: bridge.doc.path }, isPng)
  bridge.contentHash = res.hash

  if (isPng) {
    bridge.contentType = 'image/png'
    const binary = Uint8Array.from(atob(stripBase64DataUrlPrefix(res.content)), c => c.charCodeAt(0))
    const blob = new Blob([binary], { type: 'image/png' })
    return loadFromBlob(blob, null, null)
  }

  if (bridge.doc.path.toLowerCase().endsWith('.excalidraw')) {
    bridge.contentType = 'application/json'
  } else {
    bridge.contentType = bridge.doc.path.toLowerCase().endsWith('.svg') ? 'image/svg+xml' : 'application/json'
  }

  const blob = new Blob([res.content || ''], { type: bridge.contentType })
  return loadFromBlob(blob, null, null)
}

async function writeScene (
  bridge: EditorBridge,
  type: string,
  elements: readonly ExcalidrawElement[],
  appState: Partial<AppState>,
  files: BinaryFiles,
): Promise<boolean> {
  appState.exportEmbedScene = true

  let content: string
  let isBase64: boolean
  if (type === 'image/svg+xml') {
    const svg = await exportToSvg({ elements, appState, files })
    content = svg.outerHTML
    isBase64 = false
  } else if (type === 'application/json') {
    content = serializeAsJSON(elements, appState, files, 'local')
    isBase64 = false
  } else if (type === 'image/png') {
    const blob = await exportToBlob({
      elements,
      appState,
      files,
      getDimensions (width: number, height: number) {
        const scale = appState.exportScale || 2
        return { width: width * scale, height: height * scale, scale }
      },
    })
    const buffer = await blob.arrayBuffer()
    const bytes = new Uint8Array(buffer)
    let binary = ''
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    }
    content = btoa(binary)
    isBase64 = true
  } else {
    throw new Error(`Unsupported content type: ${type}`)
  }

  const res = await bridge.ctx.api.writeFile(
    { repo: bridge.doc.repo, path: bridge.doc.path, contentHash: bridge.contentHash },
    content,
    isBase64,
  )
  bridge.contentHash = res.hash
  bridge.savedSceneVersion = bridge.currentSceneVersion
  setDirty(bridge, false)
  notifyOuter({ type: 'save-result', ok: true })
  return true
}


function notifyOuter (payload: Record<string, unknown>) {
  const target = window.opener || window.parent
  target?.postMessage({ channel: EXCALIDRAW_CHANNEL, direction: 'to-host', ...payload }, location.origin)
}

function setDirty (bridge: EditorBridge, next: boolean) {
  if (bridge.dirty === next) return
  bridge.dirty = next
  notifyOuter({ type: 'dirty', dirty: next })
  const cur = bridge.ctx.store.state.currentFile
  if (cur && cur.repo === bridge.doc.repo && cur.path === bridge.doc.path) {
    // 原地修改响应式 status，避免替换 currentFile 引用触发宿主隐藏 Monaco 的 changeFile 重置
    cur.status = next ? 'unsaved' : 'saved'
  }
}

function scheduleAutoSave (bridge: EditorBridge) {
  if (bridge.autoSaveTimer !== null) clearTimeout(bridge.autoSaveTimer)
  // `auto-save = 0` 表示用户关闭自动保存，不能用 `|| 4000` 把 0 吞掉；仅非有限值回退默认 4000ms。
  const rawDelay = Number(bridge.ctx.setting.getSetting('auto-save', 4000))
  const delay = Number.isFinite(rawDelay) ? rawDelay : 4000
  if (delay <= 0) return
  bridge.autoSaveTimer = setTimeout(() => {
    bridge.autoSaveTimer = null
    if (bridge.dirty) {
      void bridge.saveImpl().catch(error => bridge.logger.warn('auto save failed', error))
    }
  }, Math.max(1000, delay))
}

async function loadLibraryItems (bridge: EditorBridge): Promise<LibraryItems> {
  try {
    // 先用 existsUserFile 探测，文件不存在时直接返回空数组，不再产生服务端 ENOENT 异常
    const exists = await bridge.ctx.api.existsUserFile(LIBRARY_FILE)
    if (!exists) return []
    const res = await bridge.ctx.api.readUserFile(LIBRARY_FILE)
    if (!res.ok) return []
    const json: unknown = await res.json()
    return extractLibraryItems(json) as unknown as LibraryItems
  } catch (error) {
    bridge.logger.warn('load excalidraw library failed, fallback to empty library', error)
    return []
  }
}

function createApp (bridge: EditorBridge) {
  return function ExcalidrawHostApp () {
    const [initialData, setInitialData] = useState<unknown>(null)
    const [statusText, setStatusText] = useState(bridge.i18n.t('loading'))
    const [saving, setSaving] = useState(false)
    const [langCode, setLangCode] = useState(bridge.ctx.i18n.getCurrentLanguage())
    const apiRef = useRef<ExcalidrawImperativeAPI | null>(null)
    const prevLibraryJsonRef = useRef('')
    const bridgeRef = useRef(bridge)
    bridgeRef.current = bridge

    const saveFile = useCallback(async (
      type: string,
      elements: readonly ExcalidrawElement[],
      appState: Partial<AppState>,
      files: BinaryFiles,
    ): Promise<boolean> => {
      const b = bridgeRef.current
      if (b.currentSceneVersion === b.savedSceneVersion && b.currentSceneVersion !== -1 && !b.dirty) {
        return true
      }
      setSaving(true)
      setStatusText(bridgeRef.current.i18n.t('saving'))
      notifyOuter({ type: 'saving', saving: true })
      try {
        const ok = await writeScene(b, type, elements, appState, files)
        if (ok) {
          setStatusText(b.i18n.t('saved'))
        }
        return ok
      } catch (error) {
        b.logger.error('save scene failed', error)
        setStatusText(errorMessage(error))
        b.ctx.ui.useToast().show('warning', b.i18n.t('save-failed', errorMessage(error)), 6000)
        notifyOuter({ type: 'save-result', ok: false })
        return false
      } finally {
        setSaving(false)
        notifyOuter({ type: 'saving', saving: false })
      }
    }, [])

    bridge.saveImpl = async () => {
      if (!apiRef.current || !initialData) return false
      const api = apiRef.current
      return saveFile(
        bridge.contentType,
        api.getSceneElements(),
        api.getAppState(),
        api.getFiles(),
      )
    }

    useEffect(() => {
      const onLanguage = () => setLangCode(bridge.ctx.i18n.getCurrentLanguage())
      bridge.ctx.registerHook('I18N_CHANGE_LANGUAGE', onLanguage)

      const onSettingChanged = (payload: { changedKeys?: string[] } | undefined) => {
        if (payload?.changedKeys?.includes(SETTING_KEY_FONT_HANDWRITING)) {
          applyHandwritingFont(bridge.ctx, bridge.i18n)
        }
      }
      bridge.ctx.registerHook('SETTING_CHANGED', onSettingChanged)

      const onMessage = (evt: MessageEvent) => {
        if (evt.origin !== location.origin) return
        if (evt.source !== window.parent && evt.source !== window.opener) return
        const d = evt.data as { channel?: string, direction?: string, action?: string } | null
        if (d && d.channel === EXCALIDRAW_CHANNEL && d.direction === 'to-frame' && d.action === 'save') {
          void bridge.saveImpl().then(ok => notifyOuter({ type: 'save-result', ok }))
        }
      }
      window.addEventListener('message', onMessage)

      const onKeydown = (e: KeyboardEvent) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
          e.preventDefault()
          e.stopPropagation()
          void bridge.saveImpl()
        }
      }
      window.addEventListener('keydown', onKeydown, true)

      return () => {
        bridge.ctx.removeHook('I18N_CHANGE_LANGUAGE', onLanguage)
        bridge.ctx.removeHook('SETTING_CHANGED', onSettingChanged)
        window.removeEventListener('message', onMessage)
        window.removeEventListener('keydown', onKeydown, true)
        if (bridge.autoSaveTimer !== null) clearTimeout(bridge.autoSaveTimer)
      }
    }, [])

    useEffect(() => {
      let disposed = false
      void (async () => {
        try {
          const data = await readScene(bridge)
          if (disposed) return
          const elements = (data as { elements?: ExcalidrawElement[] }).elements || []
          bridge.lastLoadedVersion = getSceneVersion(elements)
          bridge.savedSceneVersion = bridge.lastLoadedVersion
          bridge.currentSceneVersion = bridge.lastLoadedVersion
          setInitialData(data)
          setStatusText('')

          const libraryItems = await loadLibraryItems(bridge)
          if (disposed || !apiRef.current) return
          prevLibraryJsonRef.current = JSON.stringify(libraryItems)
          await apiRef.current.updateLibrary({
            libraryItems,
            merge: false,
            openLibraryMenu: false,
          })
        } catch (error) {
          if (disposed) return
          bridge.logger.error('load scene failed', error)
          setStatusText(errorMessage(error))
          bridge.ctx.ui.useToast().show('warning', bridge.i18n.t('load-failed', errorMessage(error)), 8000)
        }
      })()
      return () => { disposed = true }
    }, [])

    const handleDeepLink = useCallback(async ({ url }: { url: string }) => {
      if (typeof url !== 'string' || !url.startsWith(LIBRARY_RETURN_URL)) return
      const hashIndex = url.indexOf('#addLibrary=')
      const libraryURL = decodeURIComponent(hashIndex >= 0 ? url.slice(hashIndex + '#addLibrary='.length) : '').replace(/&token=.+$/, '')
      if (!libraryURL || !apiRef.current) return
      try {
        const res = await bridge.ctx.api.proxyFetch(libraryURL, { timeout: 30_000 })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const blob = await res.blob()
        const libraryItems = await loadLibraryFromBlob(blob)
        await apiRef.current.updateLibrary({ libraryItems, merge: true, openLibraryMenu: true })
        bridge.ctx.ui.useToast().show('info', 'Library loaded', 3000)
      } catch (error) {
        bridge.logger.warn('load deep-link library failed', error)
        bridge.ctx.ui.useToast().show('warning', bridge.i18n.t('library-load-failed', errorMessage(error)), 5000)
      }
    }, [])

    useEffect(() => {
      bridge.ctx.registerHook('DEEP_LINK_OPEN', handleDeepLink)
      return () => { bridge.ctx.removeHook('DEEP_LINK_OPEN', handleDeepLink) }
    }, [handleDeepLink])

    if (!initialData) {
      return React.createElement('div', { className: 'excalidraw-boot-placeholder' }, statusText)
    }

    return React.createElement(
      'div',
      { className: 'excalidraw-canvas-wrap' },
      React.createElement(
        Excalidraw,
        {
          excalidrawAPI: (api: ExcalidrawImperativeAPI | null) => { apiRef.current = api },
          initialData,
          onChange: (elements: readonly ExcalidrawElement[]) => {
            const version = getSceneVersion(elements)
            if (bridge.currentSceneVersion === version) return
            bridge.currentSceneVersion = version
            const dirty = version !== bridge.savedSceneVersion
            if (dirty !== bridge.dirty) {
              setStatusText(dirty ? bridge.i18n.t('unsaved') : bridge.i18n.t('saved'))
              setDirty(bridge, dirty)
            } else {
              setStatusText(dirty ? bridge.i18n.t('unsaved') : bridge.i18n.t('saved'))
            }
            scheduleAutoSave(bridge)
          },
          langCode,
          onLibraryChange: (items: LibraryItems) => {
            const serialized = JSON.stringify(items)
            if (serialized === prevLibraryJsonRef.current) return
            prevLibraryJsonRef.current = serialized
            void bridge.ctx.api.writeUserFile(LIBRARY_FILE, serialized).catch(error => {
              bridge.logger.warn('save library failed', error)
              bridge.ctx.ui.useToast().show('warning', bridge.i18n.t('library-save-failed', errorMessage(error)), 5000)
            })
          },
          libraryReturnUrl: LIBRARY_RETURN_URL,
          validateEmbeddable: (link: string) => isValidEmbeddableLink(link, window.location.origin),
          UIOptions: {
            canvasActions: {
              loadScene: false,
            },
          },
        },
        React.createElement(Footer, {}, React.createElement(
          'div',
          { className: 'excalidraw-status-footer' },
          saving ? bridge.i18n.t('saving') : statusText,
        )),
      ),
    )
  }
}

function applyHandwritingFont (ctx: HostCtx, i18n: ReturnType<typeof createExcalidrawI18n>) {
  void i18n
  const styleId = 'dubuqi-excalidraw-font-style'
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null
  const css = buildHandwritingCss(ctx.setting.getSetting(SETTING_KEY_FONT_HANDWRITING, ''))
  if (!css) {
    styleEl?.remove()
    return
  }
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = styleId
    document.head.appendChild(styleEl)
  }
  styleEl.textContent = css
}

function installExternalLinkOpener () {
  const originalOpen = window.open.bind(window)
  window.open = ((url?: string | URL | null, _target?: string, _features?: string) => {
    if (typeof url !== 'string' || !url.trim()) return null
    const trimmed = url.trim()
    if (/^https?:\/\//i.test(trimmed)) {
      void openExternalUrl(trimmed)
      return null
    }
    if (/^(javascript|vbscript|data):/i.test(trimmed)) return null
    try {
      const parsed = new URL(trimmed, location.origin)
      if (parsed.origin !== location.origin) {
        void openExternalUrl(parsed.href)
        return null
      }
    } catch {
      return null
    }
    return originalOpen(trimmed, '_blank', 'noopener')
  }) as typeof window.open
}

function main () {
  const hostCtx = getHostCtxForFrame()
  const i18n = createExcalidrawI18n(hostCtx)
  const logger = hostCtx.utils.getLogger(`${__EXTENSION_ID__}.editor`)

  const params = new URLSearchParams(location.search)
  const repo = params.get('repo') || ''
  const path = params.get('path') || ''
  const name = params.get('name') || (path ? hostCtx.utils.path.basename(path) : '')

  if (!repo || !path) {
    throw new Error(i18n.t('open-file-only'))
  }

  document.title = `${name} - Excalidraw`

  const bridge: EditorBridge = {
    ctx: hostCtx,
    doc: { repo, path, name, type: 'file' },
    logger,
    i18n,
    contentType: path.toLowerCase().endsWith('.png') ? 'image/png' : path.toLowerCase().endsWith('.svg') ? 'image/svg+xml' : 'application/json',
    contentHash: undefined,
    dirty: false,
    currentSceneVersion: -1,
    savedSceneVersion: -1,
    saveImpl: async () => false,
    autoSaveTimer: null,
  }

  installExternalLinkOpener()
  applyHandwritingFont(hostCtx, i18n)

  const mountEl = document.getElementById('app')
  if (!mountEl) throw new Error('Missing #app container')
  const root = ReactDOM.createRoot(mountEl)
  const App = createApp(bridge)
  root.render(React.createElement(App))

  window.addEventListener('pagehide', () => {
    if (bridge.autoSaveTimer !== null) clearTimeout(bridge.autoSaveTimer)
  }, { once: true })
}

try {
  main()
} catch (error) {
  const pre = document.createElement('pre')
  pre.style.padding = '16px'
  pre.style.whiteSpace = 'pre-wrap'
  pre.textContent = errorMessage(error)
  document.body.appendChild(pre)
}
