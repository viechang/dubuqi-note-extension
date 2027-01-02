/**
 * Dubuqi Note 3.93 宿主接口与运行辅助（本文件由仓库根 `scripts/sync-host-baseline.mjs` 从模板统一同步，请勿手改副本）。
 *
 * 为什么不用 `@yank-note/runtime-api` 的 `ctx` 类型或基类：
 * - runtime-api 的类型仍声明已被宿主删除的 `i18n.$$t`、`env.nodeRequire`、`getElectronRemote` 和 `proxyRequest`，
 *   按它的类型写代码能通过编译却在 P3 宿主运行时报错；
 * - runtime-api 的 `BaseCustomEditor` / `BaseCustomEditorContent` 仍在 `openWindow` 传 `webSecurity: false`、
 *   调用 `nodeRequire('@electron/remote')`，并在模块顶层固化 `globalThis.ctx`（在 `/embed/` 与独立窗口易拿到 undefined）；
 * - `ctx.lib` 已移除 `domtoimage` / `turndown` / `juice`（懒加载改造），YN_LIBS 中这些键也已失效。
 *
 * 本模块只依赖 `window.ctx`（主窗口）或 `window.parent.ctx`（trusted `/embed/` 同源预览）与 `__YN_BRIDGE__` 窄桥。
 */
import type { Component, Ref, VNode } from 'vue'
import type { MarkdownIt, Token } from 'markdown-it'

export type HostLanguage = 'en' | 'zh-CN' | 'zh-TW' | 'ru'

export interface LoggerLike {
  debug: (...args: unknown[]) => void
  info: (...args: unknown[]) => void
  warn: (...args: unknown[]) => void
  error: (...args: unknown[]) => void
}

export interface StorageLike {
  get<T>(key: string, defaultValue: T): T
  get<T>(key: string): T | undefined
  set(key: string, value: unknown): boolean
  remove(key: string): boolean
}

export interface PathLike {
  join: (...parts: string[]) => string
  dirname: (p: string) => string
  basename: (p: string, ext?: string) => string
  resolve: (...parts: string[]) => string
  extname?: (p: string) => string
}

export type DeflateFn = (data: Uint8Array, options?: { level?: number }) => Uint8Array

export interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
}

export type Debounced<F extends (...args: never[]) => void> = ((...args: Parameters<F>) => void) & {
  cancel: () => void
  flush: () => void
}

export interface LodashLike {
  debounce: <F extends (...args: never[]) => void>(fn: F, wait?: number, options?: DebounceOptions) => Debounced<F>
}

export interface FileStatLike {
  mtime: number
  birthtime?: number
  size: number
}

export interface PathItemLike {
  repo: string
  path: string
}

export interface HostDoc extends PathItemLike {
  name: string
  type: 'file' | 'dir' | `__${string}`
  content?: string
  contentHash?: string
  status?: 'loaded' | 'save-failed' | 'saved' | 'unsaved'
  plain?: boolean
  writeable?: boolean
  extra?: unknown
}

export interface PathItemWithType extends PathItemLike {
  type: string
  name?: string
}

export interface FileReadResultLike {
  content: string
  hash: string
  stat?: FileStatLike
}

export interface ApiResultLike<T = unknown> {
  status: 'ok' | 'error'
  message: string
  data: T
}

/** 与宿主 `support/api.ts` 的 `proxyFetch` 完整对齐（sse/idleTimeout/stream/jsonBody/timeout/proxy）。 */
export interface ProxyFetchOptions {
  method?: string
  headers?: HeadersInit
  body?: BodyInit | Record<string, unknown> | null
  timeout?: number
  idleTimeout?: number
  proxy?: string
  jsonBody?: boolean
  sse?: boolean
  stream?: boolean
  redirect?: RequestRedirect
  signal?: AbortSignal | null
}

export interface HostApi {
  proxyFetch: (url: string | URL | Request, init?: ProxyFetchOptions) => Promise<Response>
  readFile: (file: PathItemLike, asBase64?: boolean) => Promise<FileReadResultLike>
  writeFile: (file: { repo: string, path: string, contentHash?: string }, content?: string, asBase64?: boolean) => Promise<{ hash: string, stat: FileStatLike }>
  existsFile: (file: PathItemLike) => Promise<boolean>
  readUserFile: (name: string) => Promise<Response>
  existsUserFile: (name: string) => Promise<boolean>
  writeUserFile: (name: string, data: string, asBase64?: boolean) => Promise<ApiResultLike<{ path: string }>>
  upload: (repo: string, fileBase64Url: string, filePath: string, ifExists?: 'rename' | 'overwrite' | 'skip' | 'error') => Promise<ApiResultLike<{ path: string, hash: string }>>
}

export interface ScopedI18n<T extends Record<string, unknown>> {
  t: (path: keyof T & string, ...args: string[]) => string
  $t: Ref<(path: keyof T & string, ...args: string[]) => string>
}

export interface HostI18n {
  createI18n: <T extends Record<string, unknown>>(data: Partial<Record<HostLanguage, T>>, defaultLanguage?: HostLanguage) => ScopedI18n<T>
  t: (path: string, ...args: string[]) => string
  getCurrentLanguage: () => HostLanguage
}

export interface SettingPropertySchema {
  title?: string
  description?: string
  type?: string
  defaultValue?: unknown
  format?: string
  minimum?: number
  maximum?: number
  step?: number
  group?: string
  required?: boolean
  options?: Record<string, unknown>
  openDialogOptions?: {
    properties?: string[]
    filters?: Array<{ name: string, extensions: string[] }>
  }
  suggestions?: Array<{ label: string, value: unknown }>
  [key: string]: unknown
}

export interface SettingSchemaLike {
  groups: Array<{ value: string, label: string }>
  properties: Record<string, SettingPropertySchema>
  required?: string[]
}

export interface HostAction {
  name: string
  description: string
  keys?: Array<string | number>
  forUser?: boolean
  forMcp?: boolean
  mcpDescription?: string
  handler: (...args: never[]) => unknown
  when?: () => boolean
}

export type MarkdownRuleOutput = VNode | VNode[] | string | null | undefined | { node: VNode, parent: VNode }

export interface RenderEnvLike {
  source?: string
  bMarks?: number[]
  file?: HostDoc
  [key: string]: unknown
}

export interface MarkdownRuleArgs {
  tokens: Token[]
  idx: number
  env: RenderEnvLike
  fallback: () => MarkdownRuleOutput
}

export interface SimpleCompletionItem {
  label: string
  kind?: number
  language?: string
  insertText: string
  detail?: string
  block?: boolean
  surroundSelection?: string | ((snippet: string, selection: SelectionLike, model: TextModelLike) => string | undefined)
  command?: { id: string, title: string, tooltip?: string, arguments?: unknown[] }
}

export interface PositionLike {
  lineNumber: number
  column: number
}

export interface RangeLike {
  startLineNumber: number
  startColumn: number
  endLineNumber: number
  endColumn: number
}

export interface SelectionLike extends RangeLike {
  isEmpty?: () => boolean
}

export interface TextModelLike {
  getValue: () => string
  getValueInRange: (range: RangeLike) => string
  getLineCount: () => number
  getLineMaxColumn: (line: number) => number
  getLineContent: (line: number) => string
}

export interface CodeEditorLike {
  focus: () => void
  getModel: () => TextModelLike | null
  getPosition: () => PositionLike | null
  getSelection: () => SelectionLike | null
  getAction: (id: string) => { run: () => Promise<void> | void } | null
  executeEdits: (source: string | null, edits: Array<{ range: RangeLike, text: string }>) => void
  onDidChangeCursorPosition?: (listener: (e: unknown) => void) => { dispose: () => void }
  onDidChangeModelContent?: (listener: (e: unknown) => void) => { dispose: () => void }
}

export interface CancellationTokenLike {
  readonly isCancellationRequested: boolean
  onCancellationRequested: (listener: () => void) => { dispose: () => void }
}

export interface InlineCompletionItemLike {
  insertText: string | { snippet: string }
  range: RangeLike
  text?: string
}

export interface InlineCompletionContextLike {
  triggerKind: number
}

export interface InlineCompletionsProviderLike {
  freeInlineCompletions?: () => void
  handleItemDidShow?: () => void
  provideInlineCompletions: (
    model: TextModelLike,
    position: PositionLike,
    context: InlineCompletionContextLike,
    token: CancellationTokenLike,
  ) => Promise<{ items: InlineCompletionItemLike[] }>
}

export interface MonacoLike {
  Range: new (startLineNumber: number, startColumn: number, endLineNumber: number, endColumn: number) => RangeLike
  languages: {
    InlineCompletionTriggerKind: { Explicit: number }
    registerInlineCompletionsProvider: (languageId: string, provider: InlineCompletionsProviderLike) => { dispose: () => void }
  }
}

export interface MonacoLanguageLike {
  tokenizer: {
    root: unknown[]
    [key: string]: unknown
  }
  [key: string]: unknown
}

export interface CustomEditorDefinition {
  name: string
  displayName: string
  hiddenPreview?: boolean
  supportNonNormalFile?: boolean
  when: (ctx: { doc?: HostDoc | null }) => boolean | Promise<boolean>
  component: Component | null
  getIsDirty?: () => boolean | Promise<boolean>
}

export interface DocTypeDefinition {
  id: string
  displayName: string
  extension: [string, ...string[]]
  plain?: boolean
  buildNewContent: (filename: string) => string | Blob | { base64Content: string }
}

export interface DocCategoryDefinition {
  category: string
  displayName: string
  types: DocTypeDefinition[]
}

export interface ContextMenuItem {
  id?: string
  type: 'normal' | 'separator'
  label?: string
  checked?: boolean
  icon?: string
  ellipsis?: boolean
  hidden?: boolean
  disabled?: boolean
  accent?: boolean
  order?: number
  onClick?: (...args: never[]) => unknown
  [key: string]: unknown
}

export interface TreeNodeLike extends PathItemLike {
  type: string
  name: string
}

export interface StatusMenuItem {
  id: string
  type: 'normal'
  title: string
  tips?: string
  subTitle?: string
  disabled?: boolean
  hidden?: boolean
  checked?: boolean
  order?: number
  ellipsis?: boolean
  onClick?: (item: StatusMenuItem) => void
}

export interface StatusMenu {
  id: string
  title?: string | Component
  tips?: string
  icon?: string
  hidden?: boolean
  position: 'left' | 'right'
  order?: number
  list?: StatusMenuItem[]
  onClick?: (menu: StatusMenu) => void
}

export type StatusMenus = Record<string, StatusMenu | undefined>

export interface ToastLike {
  show: (type: 'info' | 'warning', message: string, duration?: number) => void
  hide?: () => void
}

export interface ModalInputOptions {
  title?: string
  content?: string
  hint?: string | Component
  component?: VNode
  value?: string
  placeholder?: string
  select?: boolean
  modalWidth?: string
}

export interface ModalLike {
  input: (params: ModalInputOptions) => Promise<string | null>
  confirm: (params: { title?: string, content: string }) => Promise<boolean>
  alert?: (params: { title?: string, content: string }) => Promise<boolean>
}

export interface BuildSrcOptions {
  globalStyle?: boolean
  triggerParentKeyBoardEvent?: boolean
  sandboxed?: boolean
  theme?: string
  palette?: string
}

export interface AppBridgeLike {
  version?: number
  dialog?: {
    readImageDataUrl?: (filePath: string) => Promise<string>
    chooseAndReadText?: (options: { title?: string, filters?: Array<{ name: string, extensions: string[] }> }) => Promise<{ filePath: string, fileName: string, content: string } | null>
    confirmDiscardChanges?: (options: { title?: string, message: string, confirmLabel?: string, cancelLabel?: string }) => Promise<boolean>
  }
  shell?: {
    openExternal?: (url: string) => Promise<void>
    openPath?: (targetPath: string) => Promise<void>
    showItemInFolder?: (targetPath: string) => Promise<void>
  }
  extension?: {
    getUserDataPath?: () => Promise<string>
    openInSublimeMerge?: (request: { repo: string, path: string, type: 'file' | 'dir' }) => Promise<void>
  }
}

export interface HostUtils {
  getLogger: (scope: string) => LoggerLike
  storage: StorageLike
  path: PathLike
  sleep: (ms: number) => Promise<void>
  strToBase64: (s: string) => string
  downloadContent: (filename: string, content: Blob | ArrayBuffer | string, type?: string) => void
  downloadDataURL: (filename: string, dataURL: string) => void
}

export interface HostLib {
  vue: typeof import('vue')
  lodash: LodashLike
  pako: { deflate: DeflateFn }
  semver: { satisfies: (version: string, range: string) => boolean }
}

export interface HostStoreState {
  currentContent: string
  currentFile?: HostDoc | null
  currentRepo?: { name: string, path: string } | null
  showEditor: boolean
  presentation: boolean
  showXterm: boolean
  editor?: string
}

export interface HostCtx {
  lib: HostLib
  components: {
    SvgIcon: Component
    GroupTabs: Component
    Mask: Component
    Tabs: Component
    QuickFilter: Component
    IndexStatus: Component
    XTerm: Component
  }
  api: HostApi
  i18n: HostI18n
  setting: {
    getSetting<T>(key: string, defaultValue: T): T
    getSetting<T = unknown>(key: string): T
    setSetting: (key: string, value: unknown) => Promise<unknown>
    changeSchema: (fn: (schema: SettingSchemaLike) => void) => void
    showSettingPanel?: (key?: string) => void
  }
  action: {
    registerAction: (action: HostAction) => HostAction
    removeAction?: (name: string) => void
    getActionHandler: (name: string) => (...args: unknown[]) => unknown
  }
  keybinding: {
    CtrlCmd: string
    Alt: string
    Shift: string
    Cmd: string
    Meta: string
    getKeysLabel: (idOrKeys: string | Array<string | number>) => string
  }
  doc: {
    isMarkdownFile: (doc: PathItemWithType) => boolean
    switchDoc: (file: HostDoc, options?: Record<string, unknown>) => Promise<void> | void
    registerDocCategory: (category: DocCategoryDefinition) => void
    createCurrentDocChecker: () => { check: () => boolean, changed: () => boolean, throwErrorIfChanged: () => void }
  }
  editor: {
    registerCustomEditor: (editor: CustomEditorDefinition, override?: boolean) => void
    switchEditor: (name: string) => void
    getValue?: () => string
    setValue?: (value: string) => void
    isDefault?: () => boolean
    triggerSave: () => void
    getEditor: () => CodeEditorLike
    getMonaco: () => MonacoLike
    whenEditorReady: () => Promise<{ editor: CodeEditorLike, monaco: MonacoLike }>
    tapSimpleCompletionItems: (tapper: (items: SimpleCompletionItem[]) => void) => void
    tapMarkdownMonarchLanguage?: (tapper: (mdLanguage: MonacoLanguageLike) => void) => void
  }
  markdown: {
    registerPlugin: (plugin: (md: MarkdownIt) => void) => void
  }
  view: {
    registerPreviewer: (previewer: { name: string, component: Component, when?: (env: RenderEnvLike) => boolean | Promise<boolean> }) => void
    getRenderEnv: () => RenderEnvLike | undefined
    tapContextMenus: (tapper: (items: ContextMenuItem[], e: MouseEvent) => void) => void
  }
  tree: {
    refreshTree: () => void
    tapContextMenus: (tapper: (items: ContextMenuItem[], node: TreeNodeLike) => void) => void
  }
  workbench: {
    FileTabs: {
      tapTabContextMenus: (tapper: (items: ContextMenuItem[], tab: { payload?: { file?: HostDoc } }) => void) => void
      removeTabContextMenuTapper?: (tapper: (items: ContextMenuItem[], tab: { payload?: { file?: HostDoc } }) => void) => void
      refreshActionBtns?: () => void
    }
  }
  statusBar: {
    tapMenus: (tapper: (menus: StatusMenus) => void) => void
    refreshMenu: () => void
  }
  store: {
    state: HostStoreState
    watch: typeof import('vue').watch
  }
  theme: {
    getColorScheme: () => string
    addStyles: (css: string) => void
  }
  base: {
    getAttachmentURL: (doc: HostDoc, opts?: { origin: boolean }) => string
    upload: (file: File, belongDoc: PathItemLike, name?: string, ifExists?: 'rename' | 'overwrite' | 'skip' | 'error') => Promise<string>
  }
  embed: {
    buildSrc: (html: string, title?: string, opts?: boolean | BuildSrcOptions) => string
    IFrame: Component
  }
  env: {
    isElectron: boolean
    isMacOS: boolean
    isWindows: boolean
    openWindow: (url: string, target?: string, options?: Record<string, unknown>) => Window | null
  }
  args: {
    FLAG_MAS: boolean
    FLAG_DEMO: boolean
    FLAG_READONLY: boolean
    DOM_ATTR_NAME: {
      ONLY_CHILD: string
      ORIGIN_SRC: string
      LOCAL_IMAGE: string
      UI_ACTION: string
    }
  }
  utils: HostUtils
  storage: StorageLike
  ui: {
    useToast: () => ToastLike
    useModal: () => ModalLike
  }
  registerHook: (name: string, fn: (...args: never[]) => unknown, once?: boolean) => void
  removeHook: (name: string, fn: (...args: never[]) => unknown) => void
  triggerHook: (name: string, data?: unknown) => unknown
  showPremium: () => void
  getPremium: () => boolean
  showExtensionManager: (id?: string) => void
  getPluginApi: <T = unknown>(name: string) => T
  version: string
}

export interface HostPlugin {
  name: string
  register?: (ctx: HostCtx) => unknown
}

/** 注册扩展入口：直接调用宿主挂在 window 上的 registerPlugin（不捕获模块加载期的 globalThis.ctx）。 */
export function registerPlugin (plugin: HostPlugin): void {
  const fn = (globalThis as unknown as { registerPlugin?: (p: HostPlugin) => void }).registerPlugin
  if (typeof fn !== 'function') {
    throw new Error('Dubuqi Note registerPlugin bridge is not available')
  }
  fn(plugin)
}

/** 主窗口上下文（延迟读取，组件 setup / register 阶段调用，避免模块顶层时序竞态）。 */
export function getHostCtx (): HostCtx {
  const ctx = (globalThis as unknown as { ctx?: HostCtx }).ctx
  if (!ctx) throw new Error('Dubuqi Note window.ctx is not ready')
  return ctx
}

/** trusted `/embed/` 预览页同源访问主窗口上下文（无 sandbox、script-src 'self' 下始终可用）。 */
export function getParentHostCtx (win: Window = window): HostCtx {
  const parentRef = win.parent as unknown as { ctx?: HostCtx } | undefined
  const parentCtx = parentRef?.ctx
  if (!parentCtx) throw new Error('Host window.ctx is not accessible from embed frame')
  return parentCtx
}

export function getBridge (): AppBridgeLike | undefined {
  return (globalThis as unknown as { __YN_BRIDGE__?: AppBridgeLike }).__YN_BRIDGE__
}

/** 经宿主窄桥打开外部链接（主进程 checkExternalUrl 白名单校验）；Web 浏览器模式回退 window.open。 */
export async function openExternalUrl (url: string): Promise<void> {
  const bridge = getBridge()
  if (bridge?.shell?.openExternal) {
    await bridge.shell.openExternal(url)
    return
  }
  window.open(url, '_blank', 'noopener')
}

/** 主程序安全 UI 动作属性（等价宿主 `support/safe-ui-link.ts` 的 `uiActionAttrs`，纯数据属性、零脚本 URL）。 */
export function uiActionAttrs (action: { type: 'premium' } | { type: 'extension', value: string } | { type: 'setting', value: string }): Record<string, string> {
  const value = action.type === 'premium' ? 'premium' : `${action.type}:${action.value}`
  return { href: '#', 'data-yn-action': value }
}

export function getExtensionBasePath (id?: string): string {
  const extId = id ?? (typeof __EXTENSION_ID__ !== 'undefined' ? __EXTENSION_ID__ : '')
  return '/extensions/' + extId.replace(/\//g, '$')
}

export function errorMessage (error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  return String(error)
}

/**
 * 包装宿主 markdown-it 规则，使类型签名支持主程序 `markdown-render-vnode` 允许的 VNode 返回值。
 * `as unknown as string` 是宿主 `compat/markdown-vnode.ts` `asMarkdownRule` 同款边界类型适配，不含 `any`。
 */
export function wrapMarkdownRule (
  md: MarkdownIt,
  ruleName: 'fence' | 'link_open' | 'bullet_list_open',
  handler: (args: MarkdownRuleArgs) => MarkdownRuleOutput,
): void {
  const prev = md.renderer.rules[ruleName]
  const prevBound = prev ? prev.bind(md.renderer) : undefined
  md.renderer.rules[ruleName] = function (tokens, idx, options, env, slf) {
    return handler({
      tokens,
      idx,
      env: env as unknown as RenderEnvLike,
      fallback: () => {
        const result = prevBound
          ? prevBound(tokens, idx, options, env, slf)
          : slf.renderToken(tokens, idx, options)
        return result as unknown as MarkdownRuleOutput
      },
    }) as unknown as string
  }
}

/**
 * 注册/更新插件专属设置分组（对应新版设置面板左侧导航「扩展」分区下的一个独立入口）。
 * - 按 `value` 去重（保留首次出现的位置）；
 * - 已存在时同步刷新 `label`，使 `I18N_CHANGE_LANGUAGE` 后重跑 `applySchema` 能更新分组文案；
 * - 绝不触碰其它插件的分组。
 */
export function ensureSettingGroup (schema: SettingSchemaLike, value = 'plugin', label = 'Plugin'): void {
  const next: Array<{ value: string, label: string }> = []
  let merged = false
  for (const group of schema.groups) {
    if (group.value !== value) {
      next.push(group)
    } else if (!merged) {
      next.push({ ...group, value, label })
      merged = true
    }
  }
  if (!merged) next.push({ value, label })
  schema.groups = next
}
