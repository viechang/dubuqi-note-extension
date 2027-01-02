import type { HostCtx } from './host'

export interface FileIdentity {
  repo: string
  path: string
}

export const MILKDOWN_EDITOR_NAME = 'milkdown'
export const DEFAULT_SOURCE_EDITOR_NAME = 'default-markdown-editor'
export const LEGACY_DEFAULT_EDITOR_NAME = 'default'

export type SwitchIntent = 'wysiwyg' | 'source' | 'toggle'

export interface SwitchDecisionInput {
  intent: SwitchIntent
  isMarkdown: boolean
  currentEditor?: string
  availableEditorNames?: string[]
}

export interface SwitchDecision {
  ok: boolean
  reason?: 'not-markdown' | 'already-target'
  targetEditor?: string
}

/**
 * 切回源码时优先使用宿主注册的 Markdown 默认编辑器名（`default-markdown-editor`），
 * 使切换菜单的勾选态与 `displayName` 保持一致；找不到时回退宿主通用兜底名 `'default'`。
 */
export function resolveSourceEditorName (availableEditorNames: string[] = []): string {
  return availableEditorNames.includes(DEFAULT_SOURCE_EDITOR_NAME)
    ? DEFAULT_SOURCE_EDITOR_NAME
    : LEGACY_DEFAULT_EDITOR_NAME
}

/**
 * 把 `store.state.currentContent` 同步进常驻隐藏 Monaco（纯辅助，安全吞错）。
 * 当 Monaco 值已与 currentContent 一致时不重复 setValue，避免多余脏标记；值不同则返回 true 表示已写入。
 */
export function syncDefaultMonacoContent (ctx: Pick<HostCtx, 'editor' | 'store'>): boolean {
  try {
    if (typeof ctx.editor.getValue !== 'function' || typeof ctx.editor.setValue !== 'function') return false
    const currentContent = ctx.store.state.currentContent || ''
    if (ctx.editor.getValue() === currentContent) return false
    ctx.editor.setValue(currentContent)
    return true
  } catch {
    return false
  }
}

export function decideEditorSwitch (input: SwitchDecisionInput): SwitchDecision {
  if (!input.isMarkdown) return { ok: false, reason: 'not-markdown' }
  const current = input.currentEditor || ''
  const target = input.intent === 'toggle'
    ? (current === MILKDOWN_EDITOR_NAME ? resolveSourceEditorName(input.availableEditorNames) : MILKDOWN_EDITOR_NAME)
    : (input.intent === 'source' ? resolveSourceEditorName(input.availableEditorNames) : MILKDOWN_EDITOR_NAME)

  const goingWysiwyg = target === MILKDOWN_EDITOR_NAME
  if (goingWysiwyg && current === MILKDOWN_EDITOR_NAME) return { ok: false, reason: 'already-target' }
  if (!goingWysiwyg && current && current !== MILKDOWN_EDITOR_NAME && input.intent === 'source') {
    return { ok: false, reason: 'already-target' }
  }
  return { ok: true, targetEditor: target }
}

export interface TabMenuEntryLabels {
  open: string
  active: string
}

/** 构造标签页右键菜单中的 Milkdown 入口项（纯函数，非 Markdown 标签返回 null）。 */
export function buildTabMenuEntry (input: {
  isMarkdown: boolean
  isActiveTab: boolean
  currentEditor?: string
  labels: TabMenuEntryLabels
}): { type: 'normal', id: string, label: string, checked: boolean, icon: string } | null {
  if (!input.isMarkdown) return null
  const isActiveWysiwyg = input.isActiveTab && input.currentEditor === MILKDOWN_EDITOR_NAME
  return {
    type: 'normal',
    id: 'milkdown-wysiwyg',
    label: isActiveWysiwyg ? input.labels.active : input.labels.open,
    checked: isActiveWysiwyg,
    icon: 'pen-solid',
  }
}

export function getDocUri (doc: { repo?: string, path?: string } | null | undefined): string {
  if (!doc || !doc.repo || !doc.path) return ''
  return `${doc.repo}\u0000${doc.path}`
}

export interface ReloadDecisionInput {
  prevUri: string
  nextUri: string
  fileContent?: string
  currentContent: string
  lastEmittedMarkdown: string
  loadedFileContent?: string
}

/**
 * 判断当前编辑器实例是否需要重新创建装载内容：
 * - 文档身份（repo+path）变化 → 必须装载新文档；
 * - 同一文档但宿主 `file.content` 发生外部变化（例如其他窗口保存/外部磁盘修改），
 *   且不等于编辑器当前内容、最近一次发出的 Markdown、以及初始装载时的原始磁盘文本 → 外部更新，重新装载；
 * - 普通自动保存/序列化规范化差异（`file.content` 仍等于初始磁盘原文，或刚回写的规范化 Markdown）→ **不重载**，保留光标与滚动位置。
 */
export function shouldReloadEditor (input: ReloadDecisionInput): boolean {
  if (!input.nextUri) return false
  if (input.nextUri !== input.prevUri) return true
  const fc = input.fileContent
  if (fc === undefined) return false
  if (fc === input.currentContent || fc === input.lastEmittedMarkdown) return false
  // 编辑器打开/保存后尚未重载磁盘，file.content 仍是装载时的原文；Milkdown 序列化规范化差异不等于外部修改
  if (input.loadedFileContent !== undefined && fc === input.loadedFileContent) return false
  return true
}

/** 平台无关 POSIX 路径解析（用于 Markdown 图片相对路径计算，Windows/Linux 单测结果一致）。 */
export function normalizePosixPath (input: string): string {
  const isAbsolute = input.startsWith('/')
  const parts = input.split('/')
  const stack: string[] = []
  for (const part of parts) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (stack.length && stack[stack.length - 1] !== '..') stack.pop()
      else if (!isAbsolute) stack.push('..')
    } else {
      stack.push(part)
    }
  }
  const joined = stack.join('/')
  if (isAbsolute) return '/' + joined
  return joined || '.'
}

export function resolveRelativePosix (baseFilePath: string, relSrc: string): string {
  const cleanRel = (relSrc || '').trim()
  if (!cleanRel) return ''
  let decoded = cleanRel
  try {
    decoded = decodeURI(cleanRel)
  } catch {
    decoded = cleanRel
  }
  const baseDir = baseFilePath.includes('/')
    ? baseFilePath.slice(0, baseFilePath.lastIndexOf('/') + 1)
    : ''
  if (decoded.startsWith('/')) return normalizePosixPath(decoded)
  return normalizePosixPath(baseDir + decoded)
}

export function isAbsoluteOrProtocolSrc (src: string): boolean {
  const s = (src || '').trim()
  return !s || /^[a-z][a-z0-9+.-]*:/i.test(s) || s.startsWith('//')
}

export function resolveImageDisplaySrc (
  rawSrc: unknown,
  currentFile: FileIdentity | null | undefined,
  buildAttachmentUrl: (repo: string, absPath: string) => string,
): string {
  const src = typeof rawSrc === 'string' ? rawSrc.trim() : ''
  if (!src) return ''
  if (isAbsoluteOrProtocolSrc(src)) return src
  if (!currentFile) return src
  const resolvedPath = resolveRelativePosix(currentFile.path, src)
  return buildAttachmentUrl(currentFile.repo, resolvedPath)
}
