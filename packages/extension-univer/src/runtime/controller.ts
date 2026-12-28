export interface RuntimeLabels {
  savedAt: string
  save: string
  chart: string
  loaded: string
  saving: string
  unsaved: string
  saveFailed: string
  discardTitle: string
  discardMessage: string
  discardConfirm: string
  discardCancel: string
}

export interface UniverEmbedConfig {
  repo: string
  path: string
  editable: boolean
  locale: string
  labels: RuntimeLabels
  isElectron?: boolean
  theme?: string
}

export type SupportedLocale = 'en-US' | 'zh-CN' | 'zh-TW' | 'ru-RU'

export interface EmbedFileResponse {
  hash?: string
  content?: string
}

export interface EmbedApiLike {
  readFile: (args: { repo: string, path: string }) => Promise<EmbedFileResponse>
  writeFile: (args: Record<string, unknown>, content: string) => Promise<unknown>
}

export interface EmbedContextLike {
  api?: EmbedApiLike
  args?: { FLAG_DEMO?: boolean }
}

export interface ReadyEmbedContext extends EmbedContextLike {
  api: EmbedApiLike
}

export interface BeforeUnloadEventLike {
  returnValue?: unknown
}

export interface KeyboardEventLike {
  code?: string
  ctrlKey?: boolean
  metaKey?: boolean
  stopPropagation?: () => void
  preventDefault?: () => void
}

export interface MediaQueryListLike {
  matches?: boolean
  addEventListener?: (name: string, handler: () => void) => void
  removeEventListener?: (name: string, handler: () => void) => void
}

export interface ObserverLike {
  observe?: (...args: unknown[]) => void
  disconnect: () => void
}

export interface RuntimeWindowLike {
  embedCtx?: EmbedContextLike
  alert?: (message: string) => void
  __YN_BRIDGE__?: {
    dialog?: {
      confirmDiscardChanges: (options: Record<string, string>) => Promise<boolean>
    }
    window?: {
      close: () => Promise<void>
    }
  }
  onbeforeunload?: ((evt?: BeforeUnloadEventLike | null) => unknown) | null
  top?: unknown
  navigator?: { userAgent?: string }
  addEventListener?: (name: string, handler: (event: KeyboardEventLike) => void) => void
  removeEventListener?: (name: string, handler: (event: KeyboardEventLike) => void) => void
  matchMedia?: (query: string) => MediaQueryListLike
  MutationObserver?: new (callback: () => void) => ObserverLike
}

export interface DocumentLike {
  documentElement?: {
    getAttribute?: (name: string) => string | null
  }
}

export function resolveLocale (locale?: string): SupportedLocale {
  const normalized = String(locale || '').toLowerCase()
  if (normalized === 'zh-cn' || normalized === 'zh' || normalized.startsWith('zh-hans')) {
    return 'zh-CN'
  }
  if (normalized === 'zh-tw' || normalized === 'zh-hk' || normalized.startsWith('zh-hant')) {
    return 'zh-TW'
  }
  if (normalized === 'ru' || normalized === 'ru-ru') {
    return 'ru-RU'
  }
  return 'en-US'
}

export function resolveDarkMode (theme: string | null | undefined, prefersDark: boolean): boolean {
  if (theme === 'dark') {
    return true
  }
  if (theme === 'light') {
    return false
  }
  return !!prefersDark
}

function defaultSleep (ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

export interface WaitEmbedContextOptions {
  attempts?: number
  interval?: number
  sleep?: (ms: number) => Promise<void>
}

export async function waitForEmbedContext (
  win: RuntimeWindowLike | undefined | null,
  options: WaitEmbedContextOptions = {},
): Promise<ReadyEmbedContext> {
  const attempts = options.attempts ?? 400
  const interval = options.interval ?? 25
  const sleep = options.sleep ?? defaultSleep
  for (let index = 0; index < attempts; index++) {
    if (win && win.embedCtx && win.embedCtx.api) {
      return win.embedCtx as ReadyEmbedContext
    }
    await sleep(interval)
  }
  throw new Error('Embed bridge unavailable')
}

export function createEmbedBridge (
  win: RuntimeWindowLike | undefined | null,
  repo: string,
  path: string,
  options: WaitEmbedContextOptions = {},
) {
  let hash = ''

  const getContext = () => waitForEmbedContext(win, options)

  const readFile = async (): Promise<string> => {
    const embedCtx = await getContext()
    const targetRepo = embedCtx.args?.FLAG_DEMO ? 'help' : repo
    const result = await embedCtx.api.readFile({ repo: targetRepo, path })
    hash = typeof result?.hash === 'string' ? result.hash : ''
    return typeof result?.content === 'string' ? result.content : ''
  }

  const writeFile = async (content: string) => {
    const embedCtx = await getContext()
    try {
      return await embedCtx.api.writeFile({ repo, path, contentHash: hash }, content)
    } catch (error) {
      if (repo !== '__help__') {
        try {
          const message = error instanceof Error ? error.message : String(error)
          if (typeof win?.alert === 'function') {
            win.alert(message)
          }
        } catch {
          // alert 不可用时忽略，错误仍会向上抛出。
        }
      }
      throw error
    }
  }

  return {
    readFile,
    writeFile,
    getHash: () => hash,
    setHash: (value: string) => { hash = value },
  }
}

export function createStatusController (element: { textContent: string | null } | null | undefined, labels: RuntimeLabels) {
  const getStatus = () => element?.textContent || ''
  const setStatus = (text: string) => {
    if (element) {
      element.textContent = text
    }
  }
  const saved = () => {
    const status = getStatus()
    return status.startsWith(labels.savedAt) || status === labels.loaded
  }
  const markLoaded = () => setStatus(labels.loaded)
  const markUnsaved = () => {
    if (!saved()) {
      return
    }
    setStatus(labels.unsaved)
  }
  return { getStatus, setStatus, saved, markLoaded, markUnsaved }
}

export interface SaveControllerOptions {
  bridge: Pick<ReturnType<typeof createEmbedBridge>, 'readFile' | 'writeFile'>
  status: ReturnType<typeof createStatusController>
  labels: RuntimeLabels
  getContent: () => Promise<string> | string
  onSaved?: () => void
  now?: () => Date
}

export function createSaveController (options: SaveControllerOptions) {
  let saving = false
  const save = async (): Promise<boolean> => {
    if (saving) {
      return false
    }
    saving = true
    const { bridge, status, labels, getContent, onSaved } = options
    status.setStatus(`${labels.saving}...`)
    try {
      const content = await getContent()
      await bridge.writeFile(content)
      const date = options.now ? options.now() : new Date()
      status.setStatus(`${labels.savedAt}: ${date.toLocaleString()}`)
      await bridge.readFile()
      onSaved?.()
      return true
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      status.setStatus(`${labels.saveFailed}: ${message}`)
      return false
    } finally {
      saving = false
    }
  }
  return { save, isSaving: () => saving }
}

export interface CloseGuardOptions {
  win: RuntimeWindowLike
  saved: () => boolean
  isElectron: boolean
  labels: RuntimeLabels
  schedule?: (fn: () => void) => void
}

export function setupCloseGuard (options: CloseGuardOptions) {
  const { win, saved, isElectron, labels } = options
  const schedule = options.schedule || ((fn: () => void) => { setTimeout(fn, 0) })

  if (isElectron) {
    let closeWindow = false
    let checkingClose = false
    win.onbeforeunload = (evt?: BeforeUnloadEventLike | null) => {
      if (saved() || closeWindow) {
        return null
      }

      if (!evt || win !== win.top) {
        return true
      }

      const bridge = win.__YN_BRIDGE__
      if (!bridge || !bridge.dialog || !bridge.window) {
        return true
      }

      evt.returnValue = true

      if (checkingClose) {
        return true
      }
      checkingClose = true

      schedule(async () => {
        try {
          const discard = await bridge.dialog!.confirmDiscardChanges({
            title: labels.discardTitle,
            message: labels.discardMessage,
            confirmLabel: labels.discardConfirm,
            cancelLabel: labels.discardCancel,
          })
          if (discard) {
            closeWindow = true
            await bridge.window!.close()
          }
        } finally {
          checkingClose = false
        }
      })

      return true
    }
  } else {
    win.onbeforeunload = () => (saved() ? null : true)
  }

  return () => {
    win.onbeforeunload = null
  }
}

export function setupSaveShortcut (win: RuntimeWindowLike, save: () => void) {
  const handler = (event: KeyboardEventLike) => {
    const userAgent = win?.navigator?.userAgent || globalThis.navigator?.userAgent || ''
    const isMacOS = /macintosh|mac os x/i.test(userAgent)
    const ctrl = isMacOS ? event.metaKey : event.ctrlKey
    if (ctrl && event.code === 'KeyS') {
      save()
      event.stopPropagation?.()
      event.preventDefault?.()
    }
  }
  win.addEventListener?.('keydown', handler)
  return () => win.removeEventListener?.('keydown', handler)
}

export interface DirtyTrackerOptions {
  getSnapshotHash: () => string
  onDirty: () => void
  debounceMs?: number
}

export function createDirtyTracker (options: DirtyTrackerOptions) {
  const debounceMs = options.debounceMs ?? 120
  let baseline = options.getSnapshotHash()
  let dirty = false
  let timer: ReturnType<typeof setTimeout> | null = null

  const check = () => {
    timer = null
    if (dirty) {
      return
    }
    const current = options.getSnapshotHash()
    if (current !== baseline) {
      dirty = true
      options.onDirty()
    }
  }

  const schedule = () => {
    if (timer !== null) {
      return
    }
    timer = setTimeout(check, debounceMs)
  }

  const flush = () => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    check()
  }

  const reset = () => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    baseline = options.getSnapshotHash()
    dirty = false
  }

  return {
    schedule,
    flush,
    reset,
    isDirty: () => dirty,
    dispose: () => {
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }
    },
  }
}

export interface ThemeSyncOptions {
  doc: DocumentLike | undefined
  win: RuntimeWindowLike
  applyDark: (dark: boolean) => void
}

export function createThemeSync (options: ThemeSyncOptions) {
  const { doc, win, applyDark } = options
  const getPrefersDark = () => {
    try {
      return !!win?.matchMedia?.('(prefers-color-scheme: dark)')?.matches
    } catch {
      return false
    }
  }
  const apply = () => {
    const theme = doc?.documentElement?.getAttribute?.('app-theme')
    applyDark(resolveDarkMode(theme, getPrefersDark()))
  }

  apply()

  let observer: ObserverLike | null = null
  if (doc?.documentElement && typeof win?.MutationObserver === 'function') {
    observer = new win.MutationObserver(apply)
    observer?.observe?.(doc.documentElement, { attributes: true, attributeFilter: ['app-theme'] })
  }

  let mediaQuery: MediaQueryListLike | null = null
  let mediaHandler: (() => void) | null = null
  try {
    mediaQuery = win?.matchMedia?.('(prefers-color-scheme: dark)') || null
    if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
      mediaHandler = apply
      mediaQuery.addEventListener('change', mediaHandler)
    }
  } catch {
    mediaQuery = null
  }

  return () => {
    observer?.disconnect()
    if (mediaQuery && mediaHandler && typeof mediaQuery.removeEventListener === 'function') {
      mediaQuery.removeEventListener('change', mediaHandler)
    }
  }
}

export function createDefaultLabels (): RuntimeLabels {
  return {
    savedAt: 'Saved at',
    save: 'Save',
    chart: 'Insert Chart',
    loaded: 'Loaded',
    saving: 'Saving',
    unsaved: 'Unsaved',
    saveFailed: 'Save Failed!',
    discardTitle: 'Unsaved changes',
    discardMessage: 'This spreadsheet has unsaved changes. Closing the window will discard them. Continue?',
    discardConfirm: 'Discard changes',
    discardCancel: 'Cancel',
  }
}
